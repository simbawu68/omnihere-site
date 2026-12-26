# -*- coding: utf-8 -*-
"""生成「咩都有小组」中文作品集静态页面（供审看，不部署）"""
import os, json, html, re

HERE = os.path.dirname(os.path.abspath(__file__))
BUILD_DIR = os.path.dirname(HERE)
ROOT = os.path.dirname(BUILD_DIR)
OUT = os.environ.get('PORTFOLIO_OUT') or ROOT
ART = os.path.join(BUILD_DIR, 'data', 'articles')

# 建立每篇文章的图片序号 -> 本地相对路径 的映射
IMG_MAP = {}
for fn in os.listdir(ART):
    if not fn.endswith('.json'):
        continue
    o = json.load(open(os.path.join(ART, fn), encoding='utf-8'))
    n = 0
    for it in o['items']:
        if it['type'] == 'img':
            n += 1
            loc = it.get('local') or ''
            if os.path.exists(os.path.join(OUT, loc)):
                IMG_MAP[(fn[:-5], n)] = loc

def img(aid, idx, caption='', layout=''):
    key = (aid, idx)
    if key not in IMG_MAP:
        return ''
    src = IMG_MAP[key]
    cap = '<figcaption>%s</figcaption>' % html.escape(caption) if caption else ''
    cls = (' class="%s"' % layout) if layout else ''
    return '<figure%s><img src="%s" loading="lazy" alt="%s">%s</figure>' % (
        cls, src, html.escape(caption or '咩都有小组项目图片'), cap)

def gallery(aid, idxs, caption='', layout='pair'):
    figs = [img(aid, i) for i in idxs]
    figs = [f for f in figs if f]
    if not figs:
        return ''
    return '<div class="gallery %s">%s</div>%s' % (
        layout, ''.join(figs),
        '<p class="fig-note">%s</p>' % html.escape(caption) if caption else '')

def video(fn, caption=''):
    p = os.path.join(ROOT, 'assets', 'videos', fn)
    if not os.path.exists(p):
        return ''
    return ('<figure class="video"><video controls preload="metadata" playsinline '
            'src="assets/videos/%s"></video>%s</figure>') % (
        fn, '<figcaption>%s</figcaption>' % html.escape(caption) if caption else '')

def placeholder(title, note='视频播放地址待补'):
    return ('<figure class="video placeholder"><div class="ph-inner">'
            '<span class="ph-icon">▶</span><strong>%s</strong><small>%s</small>'
            '</div></figure>') % (html.escape(title), html.escape(note))

def p(txt):
    return '<p>%s</p>' % txt

def h(txt, level=2):
    return '<h%d>%s</h%d>' % (level, txt, level)

def quote(txt, src=''):
    return '<blockquote>%s%s</blockquote>' % (txt, '<cite>——%s</cite>' % html.escape(src) if src else '')

def card(title, desc, meta, href, thumb=None):
    th = img(thumb[0], thumb[1]) if thumb else ''
    return ('<a class="proj-card" href="%s">%s<div class="proj-card-body">'
            '<div class="proj-meta">%s</div><h3>%s</h3><p>%s</p>'
            '<span class="more">进入项目 →</span></div></a>') % (
        href, th, html.escape(meta), html.escape(title), html.escape(desc))

CSS = r'''
:root{--paper:#f8f6f0;--card:#fffdf9;--ink:#211e1a;--muted:#6b655c;--line:#e6e0d5;
--red:#c5452c;--red-soft:#faeae5;--teal:#1b767c;--teal-soft:#e5f2f1;--max:960px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);
font:16px/1.9 -apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;
-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
img,video{max-width:100%;display:block}
header{position:sticky;top:0;z-index:20;background:rgba(248,246,240,.94);backdrop-filter:blur(8px);
border-bottom:1px solid var(--line)}
.nav{max-width:var(--max);margin:0 auto;padding:0 26px;height:62px;display:flex;align-items:center;justify-content:space-between}
.brand{display:flex;align-items:baseline;gap:10px;font-weight:700;font-size:19px;letter-spacing:.04em}
.brand small{font-size:11px;font-weight:500;color:var(--muted);letter-spacing:.08em}
.nav-links{display:flex;gap:24px;font-size:14px;color:var(--muted)}
.nav-links a:hover,.nav-links a.on{color:var(--red)}
main{max-width:var(--max);margin:0 auto;padding:38px 26px 90px}
.crumb{font-size:13px;color:var(--muted);margin-bottom:26px}
.crumb a:hover{color:var(--red)}
.kicker{display:inline-block;font-size:12px;letter-spacing:.12em;color:var(--red);font-weight:700;
background:var(--red-soft);padding:4px 12px;border-radius:99px;margin-bottom:14px}
.kicker.teal{color:var(--teal);background:var(--teal-soft)}
h1{font-size:38px;line-height:1.32;margin:0 0 14px;letter-spacing:-.02em;font-weight:750}
h2{font-size:23px;line-height:1.45;margin:44px 0 14px;padding-left:14px;border-left:4px solid var(--red)}
h3{font-size:18px;margin:0 0 6px;line-height:1.45}
.lead{font-size:18px;line-height:1.85;color:#3d3831;margin:0 0 24px}
.meta{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:13px;color:var(--muted);
border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:12px 0;margin:22px 0 30px}
.meta b{color:var(--ink);font-weight:600}
.hero{margin:0 0 34px;border-radius:12px;overflow:hidden;background:#eee9df;box-shadow:0 12px 36px rgba(45,35,20,.08)}
.hero img{width:100%;max-height:640px;object-fit:cover}
figure{margin:26px 0}
figure img{border-radius:8px;background:#eee9df;width:100%}
figcaption{font-size:13px;color:var(--muted);margin-top:8px;text-align:center;line-height:1.6}
.gallery{display:grid;gap:14px;margin:26px 0}
.gallery.pair{grid-template-columns:repeat(2,minmax(0,1fr))}
.gallery.trio{grid-template-columns:repeat(3,minmax(0,1fr))}
.gallery figure{margin:0}
.fig-note{font-size:13px;color:var(--muted);text-align:center;margin:-12px 0 26px}
.wide{grid-column:1/-1}
blockquote{margin:28px 0;padding:18px 24px;background:var(--card);border-left:4px solid var(--teal);
border-radius:0 8px 8px 0;color:#3d3831;font-size:15.5px}
blockquote cite{display:block;text-align:right;font-size:13px;color:var(--muted);font-style:normal;margin-top:8px}
.video{margin:30px 0}
.video video{width:100%;border-radius:8px;background:#1b1a18}
.video.placeholder .ph-inner{aspect-ratio:16/9;border:1px dashed #c9c0b1;border-radius:8px;
display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:var(--muted);background:#f2eee6}
.ph-icon{font-size:26px;color:var(--red)}
.video.placeholder small{font-size:12px}
.proj-list{display:grid;gap:16px;margin:26px 0}
.proj-card{display:grid;grid-template-columns:210px 1fr;background:var(--card);
border:1px solid var(--line);border-radius:12px;overflow:hidden;transition:.2s}
.proj-card:hover{transform:translateY(-2px);border-color:#d8b5a8;box-shadow:0 10px 26px rgba(45,35,20,.07)}
.proj-card figure{margin:0;height:100%}
.proj-card img{width:100%;height:100%;object-fit:cover;border-radius:0}
.proj-card-body{padding:16px 20px}
.proj-meta{font-size:12px;color:var(--muted);letter-spacing:.04em;margin-bottom:4px}
.proj-card p{font-size:14px;color:var(--muted);margin:6px 0 10px;line-height:1.7}
.more{font-size:13px;color:var(--red);font-weight:600}
.line-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin:26px 0}
.line-card{display:block;background:var(--card);border:1px solid var(--line);border-radius:12px;overflow:hidden;transition:.2s}
.line-card:hover{transform:translateY(-2px);border-color:#d8b5a8;box-shadow:0 10px 26px rgba(45,35,20,.07)}
.line-card figure{margin:0;height:190px;overflow:hidden}
.line-card img{width:100%;height:100%;object-fit:cover;border-radius:0}
.line-card-body{padding:16px 20px}
.line-card .num{font-size:12px;color:var(--red);font-weight:700;letter-spacing:.1em}
.line-card p{font-size:14px;color:var(--muted);margin:6px 0 0}
.related{margin:48px 0 0;padding:22px 24px;background:var(--card);border:1px solid var(--line);border-radius:12px}
.related h3{margin:0 0 10px;font-size:15px;color:var(--muted)}
.related ul{margin:0;padding-left:20px;font-size:14px}
.related li{margin:4px 0}
.related a{color:var(--teal)}
.related a:hover{text-decoration:underline}
.pager{display:flex;justify-content:space-between;gap:16px;margin-top:26px;font-size:14px}
.pager a{color:var(--red);font-weight:600}
.members{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin:24px 0}
.member{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px 22px}
.member .top{display:flex;gap:16px;align-items:flex-start}
.member .portrait{width:86px;height:86px;flex:none;border-radius:8px;overflow:hidden;background:#eee9df}
.member .portrait img{width:100%;height:100%;object-fit:cover;border-radius:0}
.member h3{margin:0 0 2px;font-size:19px}
.member .role{font-size:12px;color:var(--red);font-weight:600;line-height:1.5}
.member p{font-size:14px;margin:10px 0 0;line-height:1.8}
.member .nick{font-size:12.5px;color:var(--muted);border-top:1px dashed var(--line);padding-top:8px;margin-top:12px}
table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--line);
border-radius:10px;overflow:hidden;font-size:14px;margin:18px 0}
th,td{padding:12px 14px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
th{background:#f0ebe0;font-weight:600;width:110px;white-space:nowrap}
td ul{margin:0;padding-left:18px}
td li{margin:6px 0;line-height:1.75}
footer{border-top:1px solid var(--line);margin-top:60px;padding:26px 0 10px;font-size:13px;color:var(--muted);
display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px}
.lang-sw{display:inline-flex;gap:6px;align-items:center;margin-left:4px;padding-left:12px;border-left:1px solid var(--line);font-size:13px;color:var(--muted)}
.lang-sw span{color:var(--ink);font-weight:600}
.lang-sw a:hover{color:var(--red)}
.note{font-size:13px;color:var(--muted)}
.src{font-size:12.5px;color:var(--muted);margin-top:26px;padding-top:14px;border-top:1px solid var(--line)}
.src a{color:var(--teal)}
@media(max-width:720px){
 h1{font-size:29px}.nav-links{gap:14px}.line-list,.members,.gallery.pair,.gallery.trio{grid-template-columns:1fr}
 .proj-card{grid-template-columns:1fr}.proj-card figure{height:190px}
 .brand small{display:none}
}
'''

JS = r'''
document.addEventListener('click',function(e){
 var im=e.target.closest('main figure img'); if(!im) return;
 var box=document.createElement('div');
 box.style.cssText='position:fixed;inset:0;background:rgba(18,16,14,.9);z-index:99;display:flex;align-items:center;justify-content:center;padding:24px;cursor:zoom-out';
 var big=document.createElement('img'); big.src=im.src;
 big.style.cssText='max-width:96%;max-height:94%;object-fit:contain;border-radius:4px';
 box.appendChild(big); box.onclick=function(){document.body.removeChild(box)};
 document.body.appendChild(box);
});
'''

NAV = ('<header><div class="nav"><a class="brand" href="index.html">咩都有 <small>OMNI-HERE ART GROUP</small></a>'
       '<nav class="nav-links"><a href="index.html" id="nav-home">首页</a>'
       '<a href="line-1.html" id="nav-works">作品主线</a>'
       '<a href="about.html" id="nav-about">成员与简历</a></nav></div></header>')

FOOT = ('<footer><span>咩都有小组 · Omni-here Art Group · 作品集（中文审看稿）</span>'
        '<span><a href="admin.html" style="color:inherit;text-decoration:underline">后台编辑</a> · 基于公众号推文整理 · 2023—2026</span></footer>')

def shell(title, kicker, crumb, body, active='works', src=''):
    nav = NAV.replace('id="nav-%s"' % active, 'id="nav-%s" class="on"' % active)
    src_html = ('<div class="src">原文出处：%s</div>' % src) if src else ''
    return ('<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>' + html.escape(title) + ' · 咩都有小组作品集</title><style>' + CSS + '</style></head><body>'
            + nav + '<main><div class="crumb">' + crumb + '</div><div class="kicker">'
            + html.escape(kicker) + '</div>' + body + src_html + '</main>' + FOOT
            + '<script>' + JS + '</script></body></html>')

def write(name, content):
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
        f.write(content)

# 由内容模块调用
def build():
    import content_lines, content_projects, content_about, content_index
    G = globals()
    G['LINES'] = content_lines.LINES
    G['PROJECT_DATA'] = content_projects.PROJECTS
    G['TITLES'] = {P['id']: P['title'] for P in content_projects.PROJECTS}
    content_index.build(G)
    content_lines.build(G)
    content_projects.build(G)
    content_about.build(G)
    apply_edits()
    lib = sorted(set(IMG_MAP.values()))
    with open(os.path.join(OUT, 'image-library.json'), 'w', encoding='utf-8') as f:
        json.dump(lib, f, ensure_ascii=False, indent=0)
    import build_en
    build_en.build(OUT)
    pages = [f for f in os.listdir(OUT) if f.endswith('.html') and f != 'admin.html' and f != '作品集梳理方案.html']
    print('generated:', len(pages), 'zh pages + 32 en pages in', OUT)

def apply_edits():
    edir = os.path.join(BUILD_DIR, 'data', 'edits')
    if not os.path.isdir(edir):
        return
    for fn in sorted(os.listdir(edir)):
        if not fn.endswith('.json'):
            continue
        page = fn[:-5] + '.html'
        target = os.path.join(OUT, page)
        if not os.path.exists(target):
            continue
        try:
            data = json.load(open(os.path.join(edir, fn), encoding='utf-8'))
        except Exception:
            continue
        doc = open(target, encoding='utf-8').read()
        if data.get('main') is not None:
            doc = re.sub(r'<main>[\s\S]*?</main>', lambda m: '<main>' + data['main'] + '</main>', doc, count=1)
        if data.get('title'):
            t = html.escape(data['title'])
            doc = re.sub(r'<title>[\s\S]*?</title>', lambda m: '<title>' + t + '</title>', doc, count=1)
        write(page, doc)

if __name__ == '__main__':
    build()
