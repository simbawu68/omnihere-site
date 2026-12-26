/* ============================================================
   OMNIHERE · 成品页可视化编辑器（#/edit）
   - 直接在成品页上点选文字修改（contenteditable）
   - 侧栏提供文章目录、字段编辑、排序、增删
   - 封面指定 / 图片上传 / GitHub API 保存发布
   - Token 仅存本机 localStorage，不写入站点代码
   ============================================================ */

(function () {
  'use strict';

  var APP = window.OMNI_APP;
  var D = APP.D;
  var REPO = 'simbawu68/omnihere-site';
  var BRANCH = 'main';
  var CONTENT_PATH = 'assets/content.js';
  var TOKEN_KEY = 'omni_gh_token';
  var dirty = false, drawerOpen = false, inlineOn = true, busy = false;
  var selectedIdx = 0, pickerState = null;

  // ---------- 工具 ----------
  function esc(s) { return APP.esc(s); }
  function t(o) { return APP.t(o); }
  function getToken() { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } }
  function setToken(v) { try { if (v) localStorage.setItem(TOKEN_KEY, v); else localStorage.removeItem(TOKEN_KEY); } catch (e) {} }

  function toast(msg, ms) {
    var old = document.querySelector('.toast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, ms || 3200);
  }

  function markDirty() {
    if (!dirty) {
      dirty = true;
      setStatus('有未保存的修改', true);
    }
  }
  function setStatus(msg, isDirty) {
    var el = document.getElementById('eb-status');
    if (el) { el.textContent = msg; el.className = 'eb-status' + (isDirty ? ' dirty' : ''); }
  }

  // 把 data-edit 路径写回数据模型
  function applyEdit(path, value) {
    var parts = path.split('.');
    var obj = D;
    try {
      if (parts[0] === 'post') {
        var idx = parseInt(parts[1], 10);
        obj = D.posts[idx];
        if (!obj) return;
        var rest = parts.slice(2);
        if (rest.length === 2) obj[rest[0]][rest[1]] = value;
        else obj[rest[0]] = value;
      } else {
        var key = parts[0], field = parts[1], lang = parts[2];
        if (lang) obj[key][field][lang] = value;
        else obj[key][field] = value;
      }
      markDirty();
    } catch (e) { console.error('applyEdit', path, e); }
  }

  // ---------- 顶部工具栏 ----------
  function renderBar() {
    var bar = document.getElementById('editor-bar');
    if (!APP.isEdit()) { bar.innerHTML = ''; document.body.style.removeProperty('--editor-bar-h'); return; }
    var l = APP.getLang();
    document.body.style.setProperty('--editor-bar-h', '50px');
    bar.innerHTML = '<div class="editor-bar">'
      + '<span class="eb-title">可视化编辑 <em>OMNI</em></span><span class="eb-sep"></span>'
      + '<button type="button" data-act="lang" data-lang="zh" class="' + (l === 'zh' ? 'on' : '') + '">编辑中文</button>'
      + '<button type="button" data-act="lang" data-lang="en" class="' + (l === 'en' ? 'on' : '') + '">Edit EN</button>'
      + '<span class="eb-sep"></span>'
      + '<button type="button" data-act="inline" class="' + (inlineOn ? 'on' : '') + '">页面直接改</button>'
      + '<button type="button" data-act="drawer" class="' + (drawerOpen ? 'on' : '') + '">目录与字段</button>'
      + '<button type="button" data-act="upload">上传图片</button>'
      + '<button type="button" data-act="save" class="primary">保存并发布</button>'
      + '<span id="eb-status" class="eb-status' + (dirty ? ' dirty' : '') + '">' + (dirty ? '有未保存的修改' : (getToken() ? '已连接 GitHub' : '需设置 GitHub Token')) + '</span>'
      + '</div>';
  }

  // ---------- 侧栏：目录与字段 ----------
  function currentPostIdx() {
    var vh = APP.viewHash();
    if (vh.indexOf('#/post/') !== 0) return -1;
    var slug = vh.slice('#/post/'.length);
    for (var i = 0; i < D.posts.length; i++) if (D.posts[i].slug === slug) return i;
    return -1;
  }

  function renderDrawer() {
    var panel = document.getElementById('editor-panel');
    if (!APP.isEdit() || !drawerOpen) { panel.innerHTML = ''; return; }
    var l = APP.getLang(), ci = currentPostIdx();
    if (ci >= 0) selectedIdx = ci;
    var p = D.posts[selectedIdx];

    var list = D.posts.map(function (x, i) {
      return '<li class="' + (i === selectedIdx ? 'sel' : '') + '">'
        + '<span class="el-idx">' + String(i + 1).padStart(2, '0') + '</span>'
        + '<span class="el-name" data-pick="' + i + '">' + esc(t(x.title) || '(无标题)') + '</span>'
        + '<button type="button" class="el-btn" data-move="' + i + '" data-dir="-1" title="上移">↑</button>'
        + '<button type="button" class="el-btn" data-move="' + i + '" data-dir="1" title="下移">↓</button>'
        + '<button type="button" class="el-btn" data-del="' + i + '" title="删除">×</button>'
        + '</li>';
    }).join('');

    var fields = p ? '<div class="edit-list" style="border:0;margin-bottom:14px">'
      + '<div class="edit-field"><label>标题 · ' + (l === 'zh' ? '中文' : 'English') + '</label><input data-f="title.' + l + '" value="' + esc(p.title[l] || '') + '"></div>'
      + '<div class="edit-field"><label>摘要 · ' + (l === 'zh' ? '中文' : 'English') + '</label><textarea data-f="excerpt.' + l + '">' + esc(p.excerpt[l] || '') + '</textarea></div>'
      + '<div class="edit-field"><label>分类 · ' + (l === 'zh' ? '中文' : 'English') + '</label><input data-f="category.' + l + '" value="' + esc(p.category[l] || '') + '"></div>'
      + '<div class="edit-field"><label>日期 / Date</label><input data-f="date" value="' + esc(p.date || '') + '"></div>'
      + '<div class="edit-field"><label>链接 slug</label><input data-f="slug" value="' + esc(p.slug || '') + '"></div>'
      + '<div class="edit-field"><label>封面图</label><button type="button" class="el-btn" data-picker="' + selectedIdx + '" style="padding:7px 10px;width:100%;text-align:left">'
      + (p.cover ? esc(p.cover) : '自动取正文首图 · 点击指定') + '</button></div>'
      + '</div>' : '';

    panel.innerHTML = '<aside class="edit-drawer">'
      + '<div class="edit-drawer-head"><span>文章目录 · ' + D.posts.length + '</span><button type="button" data-act="drawer">×</button></div>'
      + '<div class="edit-drawer-body">'
      + '<div class="edit-actions"><button type="button" data-act="add">+ 新增文章</button><button type="button" data-act="save">保存并发布</button></div>'
      + '<ul class="edit-list">' + list + '</ul>'
      + '<div style="height:18px"></div>' + fields
      + '</div></aside>';
  }

  function syncUI() {
    if (!APP.isEdit()) {
      renderBar(); renderDrawer();
      return;
    }
    bodyEditable();
    renderBar();
    renderDrawer();
  }

  function bodyEditable() {
    if (!APP.isEdit() || !inlineOn) {
      document.querySelectorAll('[data-edit]').forEach(function (el) { el.removeAttribute('contenteditable'); });
    } else {
      document.querySelectorAll('[data-edit]').forEach(function (el) { el.setAttribute('contenteditable', 'true'); });
    }
  }

  // ---------- 封面选择器 ----------
  function openPicker(idx, mode) {
    var p = D.posts[idx];
    if (!p) return;
    pickerState = { idx: idx, mode: mode || 'post', sel: p.cover || '' };
    renderPicker();
  }

  function renderPicker() {
    var st = pickerState, p = D.posts[st.idx];
    var imgs = st.mode === 'all' ? APP.allImages() : APP.imagesOf(p);
    var root = document.getElementById('modal-root');
    var grid = imgs.map(function (src) {
      return '<div class="picker-item ' + (src === st.sel ? 'sel' : '') + '" data-pick-img="' + esc(src) + '">'
        + '<img src="' + esc(src) + '" alt=""><span class="pi-name">' + esc(src.split('/').pop()) + '</span></div>';
    }).join('');
    root.innerHTML = '<div class="modal-back" data-close-modal="1">'
      + '<div class="modal" onclick="event.stopPropagation()">'
      + '<div class="modal-head"><span>指定封面 · ' + esc(t(p.title) || p.slug) + '</span><button type="button" data-close-modal="1">×</button></div>'
      + '<div class="modal-body">'
      + '<div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">'
      + '<button type="button" class="el-btn" data-pick-mode="post" style="padding:6px 12px;' + (st.mode === 'post' ? 'border-color:var(--accent);color:var(--accent)' : '') + '">本文图片 (' + APP.imagesOf(p).length + ')</button>'
      + '<button type="button" class="el-btn" data-pick-mode="all" style="padding:6px 12px;' + (st.mode === 'all' ? 'border-color:var(--accent);color:var(--accent)' : '') + '">全站图片 (' + APP.allImages().length + ')</button>'
      + '<button type="button" class="el-btn" data-pick-upload="1" style="padding:6px 12px">↑ 上传新图</button>'
      + '</div>'
      + (grid ? '<div class="picker-grid">' + grid + '</div>' : '<p style="color:var(--muted);font-size:12px">当前文章还没有图片，可切换到「全站图片」或上传新图。</p>')
      + '</div>'
      + '<div class="modal-foot"><span>当前：' + (p.cover ? esc(p.cover) : '自动（正文首图）') + '</span>'
      + '<span style="display:flex;gap:8px"><button type="button" class="ghost" data-clear-cover="1">恢复自动</button>'
      + '<button type="button" data-apply-cover="' + st.sel + '">确定</button></span></div>'
      + '</div></div>';
  }

  function closeModal() {
    document.getElementById('modal-root').innerHTML = '';
    pickerState = null;
  }

  // ---------- GitHub Token 弹窗 ----------
  function openTokenModal(callback) {
    var root = document.getElementById('modal-root');
    root.innerHTML = '<div class="modal-back" data-close-modal="1">'
      + '<div class="modal" style="max-width:540px" onclick="event.stopPropagation()">'
      + '<div class="modal-head"><span>连接 GitHub 以保存发布</span><button type="button" data-close-modal="1">×</button></div>'
      + '<div class="modal-body">'
      + '<div class="token-note">这个静态站没有传统服务器，保存 = 直接把修改提交到 <code>' + REPO + '</code>，Cloudflare 会自动更新线上页面。<br>'
      + '请在 GitHub → Settings → Developer settings → Personal access tokens 创建一个有 <code>Contents: Read and write</code> 权限的 Token（仓库 <code>omnihere-site</code>），粘贴到下方。<br>'
      + 'Token 只保存在这台电脑的浏览器里，不会写进网站文件。</div>'
      + '<div class="edit-field"><label>Personal Access Token</label><input type="password" id="gh-token-input" placeholder="ghp_... / github_pat_..." value="' + esc(getToken()) + '"></div>'
      + '</div>'
      + '<div class="modal-foot"><span></span><button type="button" data-save-token="1">保存并继续</button></div>'
      + '</div></div>';
    window.__afterToken = callback;
  }

  // ---------- base64 (UTF-8 安全) ----------
  function toBase64(str) {
    var bytes = new TextEncoder().encode(str);
    var bin = '';
    for (var i = 0; i < bytes.length; i += 8192) {
      bin += String.fromCharCode.apply(null, Array.prototype.slice.call(bytes, i, i + 8192));
    }
    return btoa(bin);
  }

  function ghHeaders() {
    return { 'Authorization': 'Bearer ' + getToken(), 'Accept': 'application/vnd.github+json', 'Content-Type': 'application/json' };
  }

  function serializeContent() {
    return '/* OMNIHERE · 站点内容数据（由 #/edit 可视化编辑器维护） */\nwindow.OMNI = '
      + JSON.stringify(D, null, 2) + ';\n';
  }

  async function api(method, path, body) {
    var res = await fetch('https://api.github.com/repos/' + REPO + path, {
      method: method, headers: ghHeaders(),
      body: body ? JSON.stringify(body) : undefined
    });
    var data = null;
    try { data = await res.json(); } catch (e) {}
    if (!res.ok) throw new Error((data && (data.message || data.error)) || ('HTTP ' + res.status));
    return data;
  }

  async function saveToGitHub() {
    if (busy) return;
    var token = getToken();
    if (!token) { openTokenModal(saveToGitHub); return; }
    busy = true;
    setStatus('正在保存…', true);
    try {
      var cur = await api('GET', '/contents/' + CONTENT_PATH + '?ref=' + BRANCH);
      var d = new Date();
      var stamp = d.toISOString().slice(0, 16).replace('T', ' ');
      await api('PUT', '/contents/' + CONTENT_PATH, {
        message: 'Update site content via visual editor (' + stamp + ')',
        content: toBase64(serializeContent()),
        sha: cur.sha,
        branch: BRANCH
      });
      dirty = false;
      setStatus('已发布 ✓ · Cloudflare 约 30 秒后生效', false);
      toast('已保存到 GitHub，线上即将更新');
    } catch (e) {
      setStatus('保存失败：' + e.message, true);
      toast('保存失败：' + e.message, 6000);
      if (/Bad credentials|401/.test(e.message)) { setToken(''); openTokenModal(saveToGitHub); }
    } finally { busy = false; }
  }

  async function uploadImage(file, asCover, idx) {
    if (busy) return;
    var token = getToken();
    if (!token) { openTokenModal(function () { uploadImage(file, asCover, idx); }); return; }
    busy = true;
    setStatus('上传图片中…', true);
    try {
      var safe = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      var path = 'assets/img/uploads/' + Date.now() + '-' + safe;
      var dataUrl = await new Promise(function (res, rej) {
        var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = rej; r.readAsDataURL(file);
      });
      var b64 = dataUrl.split(',')[1];
      await api('PUT', '/contents/' + path, {
        message: 'Upload image: ' + safe, content: b64, branch: BRANCH
      });
      if (asCover) {
        D.posts[idx].cover = path;
        markDirty();
        closeModal();
        toast('已上传并设为封面，请点「保存并发布」');
      } else {
        var pi = currentPostIdx();
        if (pi < 0) pi = selectedIdx;
        var l = APP.getLang();
        D.posts[pi].body[l] += '\n<figure><img src="' + path + '" alt=""><figcaption></figcaption></figure>';
        markDirty();
        toast('图片已插入当前文章，请点「保存并发布」');
      }
      APP.render();
    } catch (e) {
      toast('上传失败：' + e.message, 6000);
    } finally { busy = false; }
  }

  // ---------- 事件委托 ----------
  function onClick(e) {
    if (!APP.isEdit()) return;
    // 在成品页上点文字进入编辑时，阻止外层链接跳转
    if (e.target.closest && e.target.closest('[data-edit]')) { e.preventDefault(); return; }
    var el = e.target.closest('[data-act],[data-pick],[data-move],[data-del],[data-picker],[data-pick-img],[data-pick-mode],[data-pick-upload],[data-apply-cover],[data-clear-cover],[data-save-token],[data-close-modal],[data-cover]');
    if (!el) return;

    if (el.hasAttribute('data-close-modal')) { closeModal(); return; }

    var act = el.getAttribute('data-act');
    if (act === 'lang') { APP.setLang(el.getAttribute('data-lang')); return; }
    if (act === 'inline') { inlineOn = !inlineOn; bodyEditable(); renderBar(); return; }
    if (act === 'drawer') { drawerOpen = !drawerOpen; renderDrawer(); renderBar(); return; }
    if (act === 'save') { saveToGitHub(); return; }
    if (act === 'upload') {
      var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
      inp.onchange = function () { if (inp.files[0]) uploadImage(inp.files[0], false); };
      inp.click(); return;
    }
    if (act === 'add') {
      var n = D.posts.length + 1;
      var slug = 'post-' + Date.now().toString(36);
      D.posts.push({ slug: slug, date: new Date().toISOString().slice(0, 10), cover: '',
        category: { zh: '未分类', en: 'Uncategorized' }, title: { zh: '新文章 ' + n, en: 'New Post ' + n },
        excerpt: { zh: '', en: '' }, body: { zh: '<p></p>', en: '<p></p>' } });
      selectedIdx = D.posts.length - 1;
      markDirty();
      location.hash = '#/edit/post/' + slug;
      return;
    }

    if (el.hasAttribute('data-pick')) { selectedIdx = +el.getAttribute('data-pick'); renderDrawer(); return; }
    if (el.hasAttribute('data-move')) {
      var i = +el.getAttribute('data-move'), dir = +el.getAttribute('data-dir'), j = i + dir;
      if (j >= 0 && j < D.posts.length) {
        var tmp = D.posts[i]; D.posts[i] = D.posts[j]; D.posts[j] = tmp;
        selectedIdx = j; markDirty(); APP.render();
      }
      return;
    }
    if (el.hasAttribute('data-del')) {
      var di = +el.getAttribute('data-del');
      if (confirm('确定删除《' + (t(D.posts[di].title) || D.posts[di].slug) + '》？删除后可点「保存并发布」前刷新页面撤销。')) {
        D.posts.splice(di, 1); selectedIdx = Math.max(0, di - 1); markDirty(); APP.render();
      }
      return;
    }
    if (el.hasAttribute('data-picker')) { openPicker(+el.getAttribute('data-picker'), 'post'); return; }
    if (el.hasAttribute('data-pick-img')) {
      var src = el.getAttribute('data-pick-img');
      pickerState.sel = src;
      D.posts[pickerState.idx].cover = src;
      markDirty(); closeModal(); APP.render();
      toast('封面已指定，请点「保存并发布」');
      return;
    }
    if (el.hasAttribute('data-pick-mode')) { pickerState.mode = el.getAttribute('data-pick-mode'); renderPicker(); return; }
    if (el.hasAttribute('data-pick-upload')) {
      var fi = document.createElement('input'); fi.type = 'file'; fi.accept = 'image/*';
      fi.onchange = function () { if (fi.files[0]) uploadImage(fi.files[0], true, pickerState.idx); };
      fi.click(); return;
    }
    if (el.hasAttribute('data-apply-cover')) {
      D.posts[pickerState.idx].cover = el.getAttribute('data-apply-cover') || '';
      markDirty(); closeModal(); APP.render(); return;
    }
    if (el.hasAttribute('data-clear-cover')) {
      D.posts[pickerState.idx].cover = '';
      markDirty(); closeModal(); APP.render(); return;
    }
    if (el.hasAttribute('data-save-token')) {
      var v = document.getElementById('gh-token-input').value.trim();
      setToken(v); closeModal(); renderBar();
      if (window.__afterToken) { var cb = window.__afterToken; window.__afterToken = null; cb(); }
      else toast('Token 已保存到本机');
      return;
    }
    // 点击成品页封面图 → 打开封面指定器
    if (el.hasAttribute('data-cover')) {
      e.preventDefault(); e.stopPropagation();
      openPicker(+el.getAttribute('data-cover'), 'post');
      return;
    }
  }

  function onFocusOut(e) {
    var el = e.target.closest ? e.target.closest('[data-edit]') : null;
    if (!el || !APP.isEdit()) return;
    var path = el.getAttribute('data-edit');
    var val = /\.body\.(zh|en)$/.test(path) ? el.innerHTML : el.textContent.trim();
    applyEdit(path, val);
  }

  function onInput(e) {
    if (!APP.isEdit()) return;
    var el = e.target.closest ? e.target.closest('.edit-field [data-f]') : null;
    if (!el) return;
    var idx = selectedIdx, p = D.posts[idx];
    if (!p) return;
    var f = el.getAttribute('data-f'), v = el.value;
    if (f.indexOf('.') >= 0) { var a = f.split('.'); p[a[0]][a[1]] = v; }
    else p[f] = v;
    markDirty();
  }

  function onPaste(e) {
    var el = e.target.closest ? e.target.closest('[data-edit]') : null;
    if (!el || !APP.isEdit()) return;
    e.preventDefault();
    var text = (e.clipboardData || window.clipboardData).getData('text/plain');
    document.execCommand('insertText', false, text);
  }

  document.addEventListener('click', onClick);
  document.addEventListener('focusout', onFocusOut);
  document.addEventListener('input', onInput);
  document.addEventListener('paste', onPaste);
  window.addEventListener('hashchange', function () { setTimeout(syncUI, 0); });
  window.addEventListener('beforeunload', function (e) {
    if (dirty) { e.preventDefault(); e.returnValue = ''; }
  });

  window.OMNI_EDITOR = { syncUI: syncUI, save: saveToGitHub, openTokenModal: openTokenModal };
  document.addEventListener('DOMContentLoaded', function () { setTimeout(syncUI, 0); });
})();
