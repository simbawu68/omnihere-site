import { useCallback, useEffect, useRef, useState } from 'react'
import MdEditor, { type MdEditorHandle } from '@/components/MdEditor'
import { buildFrontMatter, parseFrontMatter } from '@/lib/markdown'

const TOKEN_KEY = 'omni_admin_token'
type Tab = 'posts' | 'about' | 'contact'
type Lang = 'zh' | 'en'

interface EditorState {
  file: string | null
  sha?: string
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  tags: string
  thumb: string
  lang: Lang
  order: number
  body: string
}

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str)
  let bin = ''
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(bin)
}
function b64ToText(b64: string): string {
  return new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\n/g, '')), (c) => c.charCodeAt(0)))
}
function fileToBase64(file: File): Promise<string> {
  return new Promise((res, rej) => {
    const r = new FileReader()
    r.onload = () => res((r.result as string).split(',')[1])
    r.onerror = rej
    r.readAsDataURL(file)
  })
}
function slugify(title: string): string {
  return title.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'untitled'
}
function today(): string {
  const d = new Date(), p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

async function gh<T = unknown>(key: string, path: string, init?: RequestInit): Promise<T> {
  const res = await fetch('/api/' + path, {
    ...init,
    headers: { 'x-admin-key': key, ...(init?.headers ?? {}) },
  })
  if (!res.ok) {
    const text = await res.text()
    if (res.status === 401) throw new Error('密码错误 / Wrong password')
    throw new Error(res.status + ': ' + text.slice(0, 300))
  }
  return res.json() as Promise<T>
}
async function getJson<T>(key: string, path: string): Promise<{ data: T; sha: string }> {
  const f = await gh<{ content: string; sha: string }>(key, 'contents/' + path)
  return { data: JSON.parse(b64ToText(f.content)) as T, sha: f.sha }
}
async function putText(key: string, path: string, text: string, sha: string | undefined, message: string): Promise<string | undefined> {
  const body: Record<string, string> = { message, content: utf8ToBase64(text) }
  if (sha) body.sha = sha
  const res = await gh<{ content?: { sha?: string } }>(key, 'contents/' + path, { method: 'PUT', body: JSON.stringify(body) })
  return res.content?.sha
}
async function uploadFile(key: string, path: string, file: File): Promise<void> {
  await gh(key, 'contents/' + path, { method: 'PUT', body: JSON.stringify({ message: 'Upload ' + path, content: await fileToBase64(file) }) })
}

const INDEX_PATH = 'content/posts/_index.json'
interface PostMeta { title: string; date: string; tags: string; lang?: string; order?: number; slug?: string }
async function loadIndex(key: string): Promise<{ index: { posts: Record<string, PostMeta> }; sha: string } | null> {
  try {
    const { data, sha } = await getJson<{ posts: Record<string, PostMeta> }>(key, INDEX_PATH)
    if (!data || typeof data.posts !== 'object') return null
    return { index: data, sha }
  } catch { return null }
}
async function updateIndex(key: string, mutate: (idx: { posts: Record<string, PostMeta> }) => void): Promise<void> {
  const cur = await loadIndex(key)
  const idx = cur?.index ?? { posts: {} }
  mutate(idx)
  await putText(key, INDEX_PATH, JSON.stringify(idx, null, 2), cur?.sha, 'Update post index')
}

function parsePost(raw: string, file: string): EditorState {
  const { meta, body } = parseFrontMatter(raw)
  return {
    file,
    slug: file.replace(/\.md$/, ''),
    title: meta.title ?? '',
    excerpt: meta.excerpt ?? '',
    date: meta.date ?? today(),
    category: meta.categories ?? '',
    tags: meta.tags ?? '',
    thumb: meta.thumb ?? '',
    lang: meta.lang === 'en' ? 'en' : 'zh',
    order: parseInt(meta.order ?? '999', 10) || 999,
    body,
  }
}
function buildMarkdown(e: EditorState): string {
  return buildFrontMatter({
    title: e.title, date: e.date, categories: e.category, tags: e.tags,
    thumb: e.thumb, lang: e.lang, slug: e.slug.replace(/\.en$/, ''),
    order: String(e.order), excerpt: e.excerpt,
  }, e.body)
}

function Status({ text }: { text: string }) {
  if (!text) return null
  const err = /fail|error|wrong|错误|失败/i.test(text)
  return <p className={'mb-6 px-4 py-3 text-sm ' + (err ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-800')}>{text}</p>
}
function Btn({ onClick, children, primary, disabled }: { onClick: () => void; children: React.ReactNode; primary?: boolean; disabled?: boolean }) {
  return <button onClick={onClick} disabled={disabled}
    className={(primary ? 'bg-black text-white ' : 'border border-neutral-300 ') + 'px-4 py-2 text-sm disabled:opacity-50'}>{children}</button>
}
const inputCls = 'w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black bg-white'
const labelCls = 'mb-1 block text-xs font-semibold uppercase tracking-wider text-neutral-500'

export default function Admin() {
  const [pwd, setPwd] = useState(() => localStorage.getItem(TOKEN_KEY) ?? '')
  const [pwdInput, setPwdInput] = useState('')
  const [authed, setAuthed] = useState(false)
  const [tab, setTab] = useState<Tab>('posts')
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  const login = useCallback(async (key: string) => {
    setBusy(true); setStatus('')
    try {
      await gh(key, '')
      localStorage.setItem(TOKEN_KEY, key)
      setPwd(key); setAuthed(true)
    } catch (e) {
      setStatus('登录失败：' + (e as Error).message)
      localStorage.removeItem(TOKEN_KEY)
    } finally { setBusy(false) }
  }, [])
  useEffect(() => { if (pwd) login(pwd) }, [pwd, login])

  if (!authed) {
    return (
      <div className="mx-auto max-w-md px-6 py-24">
        <h1 className="mb-2 text-2xl font-bold">咩都有 · 后台登录</h1>
        <p className="mb-6 text-sm text-neutral-500">输入后台密码（只保存在本机浏览器）。密码对应 Cloudflare Pages 的 ADMIN_PASSWORD。</p>
        <input type="password" value={pwdInput} onChange={(e) => setPwdInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && login(pwdInput)} placeholder="Password" className={inputCls + ' mb-3'} />
        <Btn primary onClick={() => login(pwdInput)} disabled={busy || !pwdInput}>{busy ? '登录中…' : '登录'}</Btn>
        {status && <p className="mt-4 text-sm text-red-600">{status}</p>}
      </div>
    )
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'posts', label: '推文' }, { key: 'about', label: '关于' }, { key: 'contact', label: '联系' },
  ]
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">咩都有 · 内容后台</h1>
        <button onClick={() => { localStorage.removeItem(TOKEN_KEY); setAuthed(false); setPwd('') }}
          className="border border-neutral-300 px-4 py-2 text-sm">退出</button>
      </div>
      <div className="mb-8 flex gap-1 border-b border-neutral-200">
        {tabs.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={'px-4 py-2 text-sm ' + (tab === t.key ? 'border-b-2 border-black font-semibold' : 'text-neutral-500 hover:text-black')}>
            {t.label}
          </button>
        ))}
      </div>
      {tab === 'posts' && <PostsTab pwd={pwd} />}
      {tab === 'about' && <JsonMdTab pwd={pwd} file="src/data/about.json" keys={['about_md', 'about_md_en']} labels={['关于 · 中文', 'About · English']} />}
      {tab === 'contact' && <JsonMdTab pwd={pwd} file="src/data/contact.json" keys={['body_md', 'body_md_en']} labels={['联系 · 中文', 'Contact · English']} />}
    </div>
  )
}

function JsonMdTab({ pwd, file, keys, labels }: {
  pwd: string; file: string; keys: string[]; labels: string[]
}) {
  const [data, setData] = useState<Record<string, string> | null>(null)
  const [sha, setSha] = useState('')
  const [active, setActive] = useState(0)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const editorRef = useRef<MdEditorHandle | null>(null)

  useEffect(() => {
    getJson<Record<string, string>>(pwd, file)
      .then((r) => { setData(r.data); setSha(r.sha) })
      .catch((e) => setMsg('读取失败：' + (e as Error).message))
  }, [pwd, file])

  const save = async () => {
    if (!data) return
    setBusy(true); setMsg('')
    try {
      const nextSha = await putText(pwd, file, JSON.stringify(data, null, 2), sha, 'Update ' + file)
      if (nextSha) setSha(nextSha)
      setMsg('已保存并发布，约 30 秒后生效')
    } catch (e) { setMsg('保存失败：' + (e as Error).message) }
    finally { setBusy(false) }
  }
  if (!data) return <p className="text-sm text-neutral-500">{msg || '加载中…'}</p>
  const k = keys[active]
  return (
    <div>
      <div className="mb-4 flex gap-2">
        {labels.map((l, i) => (
          <button key={l} onClick={() => setActive(i)}
            className={'border px-3 py-1.5 text-sm ' + (active === i ? 'border-black bg-black text-white' : 'border-neutral-300')}>{l}</button>
        ))}
      </div>
      <Status text={msg} />
      <MdEditor key={k} value={data[k] ?? ''} onChange={(v) => setData({ ...data, [k]: v })} onReady={(h) => { editorRef.current = h }} height={400} />
      <div className="mt-5"><Btn primary onClick={save} disabled={busy}>{busy ? '保存中…' : '保存并发布'}</Btn></div>
    </div>
  )
}

interface PostRow { name: string; sha: string; title: string; date: string; lang: string; base: string; order: number }

function PostsTab({ pwd }: { pwd: string }) {
  const [list, setList] = useState<PostRow[]>([])
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const [editor, setEditor] = useState<EditorState | null>(null)

  const loadPosts = useCallback(async () => {
    const data = await gh<{ name: string; sha: string }[]>(pwd, 'contents/content/posts')
    const files = data.filter((f) => f.name.endsWith('.md') && !f.name.startsWith('_'))
    const cached = await loadIndex(pwd)
    const idx = cached?.index.posts ?? {}
    const rows: PostRow[] = []
    for (const f of files) {
      const slug = f.name.replace(/\.md$/, '')
      const base = slug.replace(/\.en$/, '')
      if (idx[slug]) {
        rows.push({ name: f.name, sha: f.sha, title: idx[slug].title || slug, date: idx[slug].date || '', lang: idx[slug].lang || (slug.endsWith('.en') ? 'en' : 'zh'), base, order: idx[slug].order ?? 999 })
      } else {
        const d = await gh<{ content: string }>(pwd, 'contents/content/posts/' + f.name)
        const p = parsePost(b64ToText(d.content), f.name)
        rows.push({ name: f.name, sha: f.sha, title: p.title, date: p.date, lang: p.lang, base, order: p.order })
      }
    }
    rows.sort((a, b) => a.base.localeCompare(b.base) || a.lang.localeCompare(b.lang))
    setList(rows)
  }, [pwd])

  useEffect(() => { loadPosts().catch((e) => setStatus('加载失败：' + (e as Error).message)) }, [loadPosts])

  const openPost = async (name: string) => {
    setBusy(true); setStatus('')
    try {
      const d = await gh<{ content: string; sha: string }>(pwd, 'contents/content/posts/' + name)
      setEditor({ ...parsePost(b64ToText(d.content), name), sha: d.sha })
    } catch (e) { setStatus('读取失败：' + (e as Error).message) }
    finally { setBusy(false) }
  }
  const remove = async (name: string, sha: string) => {
    if (!confirm('确定删除 ' + name + '？')) return
    setBusy(true)
    try {
      await gh(pwd, 'contents/content/posts/' + name, { method: 'DELETE', body: JSON.stringify({ message: 'Delete ' + name, sha }) })
      await updateIndex(pwd, (idx) => { delete idx.posts[name.replace(/\.md$/, '')] })
      setStatus('已删除 ' + name)
      await loadPosts()
    } catch (e) { setStatus('删除失败：' + (e as Error).message) }
    finally { setBusy(false) }
  }

  const createPair = (p: PostRow) => {
    const other: Lang = p.lang === 'zh' ? 'en' : 'zh'
    setEditor({ file: null, slug: p.base, title: '', excerpt: '', date: p.date, category: '', tags: '', thumb: '', lang: other, order: p.order, body: '' })
  }

  if (editor) {
    return <PostEditor pwd={pwd} editor={editor} setEditor={setEditor}
      onDone={async (msg) => { setEditor(null); setStatus(msg); await loadPosts() }} />
  }
  return (
    <div>
      <p className="mb-4 text-xs leading-relaxed text-neutral-500">中英文用同一个 slug 配对（如 <code>xxx.md</code> 与 <code>xxx.en.md</code>）：配对后，网站右上角「中 / EN」会在当前文章直接切到对应语言版本。</p>
      <div className="mb-5 flex gap-2">
        <Btn primary onClick={() => setEditor({ file: null, slug: '', title: '', excerpt: '', date: today(), category: '', tags: '', thumb: '', lang: 'zh', order: list.length / 2 + 1, body: '' })}>+ 新增中文推文</Btn>
        <Btn onClick={() => setEditor({ file: null, slug: '', title: '', excerpt: '', date: today(), category: '', tags: '', thumb: '', lang: 'en', order: list.length / 2 + 1, body: '' })}>+ New English post</Btn>
      </div>
      <Status text={status} />
      {busy && <p className="mb-4 text-sm text-neutral-400">处理中…</p>}
      <ul className="divide-y divide-neutral-200">
        {list.map((p) => {
          const paired = list.some((x) => x.base === p.base && x.lang !== p.lang)
          return (
            <li key={p.name} className="flex items-center justify-between py-3 gap-3">
              <span className="text-sm truncate">
                <span className={'mr-2 inline-block px-1.5 py-0.5 text-[10px] font-bold ' + (p.lang === 'en' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700')}>
                  {p.lang === 'en' ? 'EN' : '中'}
                </span>
                <span className={'mr-2 inline-block px-1.5 py-0.5 text-[10px] ' + (paired ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-800')}>
                  {paired ? '已配对' : (p.lang === 'zh' ? '缺英文版' : '缺中文版')}
                </span>
                {p.title}
                <span className="ml-2 text-xs text-neutral-400">{p.date} · {p.name}</span>
              </span>
              <span className="flex shrink-0 gap-3 text-sm">
                {!paired && <button onClick={() => createPair(p)} className="text-amber-700 hover:underline">+ {p.lang === 'zh' ? '英文版' : '中文版'}</button>}
                <button onClick={() => openPost(p.name)} className="text-blue-600 hover:underline">编辑</button>
                <button onClick={() => remove(p.name, p.sha)} className="text-red-600 hover:underline">删除</button>
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function PostEditor({ pwd, editor, setEditor, onDone }: {
  pwd: string; editor: EditorState; setEditor: React.Dispatch<React.SetStateAction<EditorState | null>>; onDone: (msg: string) => Promise<void>
}) {
  const [dirs, setDirs] = useState<string[]>([])
  const [dir, setDir] = useState('p1')
  const [images, setImages] = useState<string[]>([])
  const [imgWidth, setImgWidth] = useState('100%')
  const [imgAlign, setImgAlign] = useState('center')
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const editorRef = useRef<MdEditorHandle | null>(null)

  useEffect(() => {
    gh<{ name: string; type: string }[]>(pwd, 'contents/assets/img')
      .then((arr) => setDirs(arr.filter((x) => x.type === 'dir').map((x) => x.name).sort()))
      .catch(() => {})
  }, [pwd])

  useEffect(() => {
    if (!dir) return
    gh<{ name: string; type: string }[]>(pwd, 'contents/assets/img/' + dir)
      .then((arr) => setImages(arr.filter((x) => x.type === 'file' && /\.(jpe?g|png|gif|webp)$/i.test(x.name)).map((x) => x.name)))
      .catch(() => setImages([]))
  }, [pwd, dir])

  const upload = async (files: FileList) => {
    setBusy(true); setStatus('')
    try {
      for (const f of Array.from(files)) {
        const safe = f.name.replace(/[^a-zA-Z0-9._-]/g, '_')
        const path = 'assets/img/uploads/' + Date.now() + '-' + safe
        await uploadFile(pwd, path, f)
        setStatus('已上传 ' + path)
      }
      setDir('uploads')
    } catch (e) { setStatus('上传失败：' + (e as Error).message) }
    finally { setBusy(false); if (fileRef.current) fileRef.current.value = '' }
  }

  const insertImage = (name: string) => {
    const url = '/assets/img/' + dir + '/' + name
    const title = [imgWidth !== '100%' ? imgWidth : '', imgAlign !== 'center' ? imgAlign : ''].filter(Boolean).join(' ')
    const snippet = '\n\n![](' + url + (title ? ' "' + title + '"' : '') + ')\n'
    if (editorRef.current) editorRef.current.insert(snippet)
    else setEditor((p) => (p ? { ...p, body: p.body + snippet } : p))
  }

  const publish = async () => {
    if (!editor.title.trim()) { setStatus('请填写标题'); return }
    setBusy(true); setStatus('')
    try {
      const base = editor.slug.trim() || slugify(editor.title)
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(base)) {
        setStatus('slug 只能用小写字母、数字和连字符'); setBusy(false); return
      }
      const slug = editor.lang === 'en' && !base.endsWith('.en') ? base + '.en' : base
      const fileName = slug + '.md'
      const md = buildMarkdown({ ...editor, slug })
      await putText(pwd, 'content/posts/' + fileName, md, editor.sha, (editor.file ? 'Update ' : 'Add ') + fileName)
      await updateIndex(pwd, (idx) => {
        if (editor.file && editor.file !== fileName) delete idx.posts[editor.file.replace(/\.md$/, '')]
        idx.posts[slug] = { title: editor.title, date: editor.date, tags: editor.tags, lang: editor.lang, order: editor.order, slug: base }
      })
      await onDone('已发布《' + editor.title + '》，约 30 秒后生效：https://omnihere.art/blog/' + slug)
    } catch (e) { setStatus('保存失败：' + (e as Error).message); setBusy(false) }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold">{editor.file ? '编辑推文' : '新增推文'}</h2>
        <Btn onClick={() => setEditor(null)}>返回列表（不保存改动）</Btn>
      </div>
      <Status text={status} />

      {editor.file && <p className="mb-2 text-xs text-amber-700">已发布文章的语言由文件名决定；要建对应的另一语言版本，请回列表点「+ 英文版 / + 中文版」。</p>}
      <div className="mb-4 flex gap-2">
        {(['zh', 'en'] as Lang[]).map((l) => (
          <button key={l} disabled={!!editor.file} onClick={() => setEditor({ ...editor, lang: l })}
            className={'border px-3 py-1.5 text-sm disabled:opacity-50 ' + (editor.lang === l ? 'border-black bg-black text-white' : 'border-neutral-300')}>
            {l === 'zh' ? '中文版' : 'English'}
          </button>
        ))}
      </div>

      <label className={labelCls}>标题 / Title</label>
      <input value={editor.title} onChange={(e) => setEditor({ ...editor, title: e.target.value })} className={inputCls + ' mb-4'} />

      <label className={labelCls}>摘要 / Excerpt</label>
      <input value={editor.excerpt} onChange={(e) => setEditor({ ...editor, excerpt: e.target.value })} className={inputCls + ' mb-4'} />

      <div className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div><label className={labelCls}>日期</label><input type="date" value={editor.date} onChange={(e) => setEditor({ ...editor, date: e.target.value })} className={inputCls} /></div>
        <div><label className={labelCls}>分类</label><input value={editor.category} onChange={(e) => setEditor({ ...editor, category: e.target.value })} className={inputCls} /></div>
        <div><label className={labelCls}>排序</label><input type="number" value={editor.order} onChange={(e) => setEditor({ ...editor, order: +e.target.value })} className={inputCls} /></div>
        <div><label className={labelCls}>slug</label><input value={editor.slug} onChange={(e) => setEditor({ ...editor, slug: e.target.value.toLowerCase().replace(/[^a-z0-9.-]/g, '-') })} className={inputCls} /></div>
      </div>

      <label className={labelCls}>标签 / Tags（逗号分隔，发布时归类）</label>
      <input value={editor.tags} onChange={(e) => setEditor({ ...editor, tags: e.target.value })} className={inputCls + ' mb-4'} placeholder="例如：工作室, 回顾" />

      <label className={labelCls}>封面图路径（留空自动取正文首图）</label>
      <input value={editor.thumb} onChange={(e) => setEditor({ ...editor, thumb: e.target.value })} className={inputCls + ' mb-4'} placeholder="/assets/img/p1/01.png" />

      <label className={labelCls}>图片库 · 点缩略图插入到正文光标处</label>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <select value={dir} onChange={(e) => setDir(e.target.value)} className="border border-neutral-300 bg-white px-2 py-1.5 text-sm">
          {dirs.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <span className="text-xs text-neutral-500">宽度</span>
        <select value={imgWidth} onChange={(e) => setImgWidth(e.target.value)} className="border border-neutral-300 bg-white px-2 py-1.5 text-sm">
          {['100%', '75%', '50%', '40%', '25%'].map((w) => <option key={w} value={w}>{w}</option>)}
        </select>
        <span className="text-xs text-neutral-500">位置</span>
        <select value={imgAlign} onChange={(e) => setImgAlign(e.target.value)} className="border border-neutral-300 bg-white px-2 py-1.5 text-sm">
          <option value="left">左对齐</option><option value="center">居中</option><option value="right">右对齐</option>
        </select>
        <input ref={fileRef} type="file" accept="image/*" multiple onChange={(e) => e.target.files && upload(e.target.files)} className="ml-auto text-xs" />
      </div>
      <div className="mb-5 grid max-h-72 grid-cols-5 gap-2 overflow-auto border border-neutral-200 p-2 sm:grid-cols-8">
        {images.map((name) => (
          <button key={name} type="button" onClick={() => insertImage(name)} title={name}
            className="relative aspect-square overflow-hidden border border-neutral-200 hover:border-black">
            <img src={'/assets/img/' + dir + '/' + name} alt={name} loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <label className={labelCls + ' mb-0'}>正文 · 左栏 Markdown（可直接混写 HTML5 标签） / 右栏实时 HTML5 成品</label>
        <button type="button" onClick={() => editorRef.current?.insert('\n\n<div>\n  \n</div>\n')}
          className="border border-neutral-300 px-2.5 py-1 text-xs hover:border-black">+ 插入 HTML5 块</button>
      </div>
      <div className="mb-6">
        <MdEditor value={editor.body} onChange={(v) => setEditor((p) => (p ? { ...p, body: v } : p))} onReady={(h) => { editorRef.current = h }} height={560} />
      </div>

      <div className="flex gap-3">
        <Btn primary onClick={publish} disabled={busy}>{busy ? '保存中…' : '保存并发布'}</Btn>
      </div>
      <p className="mt-3 text-xs text-neutral-400">发布直接写入 GitHub 仓库，Cloudflare 约 30 秒后更新线上。</p>
    </div>
  )
}
