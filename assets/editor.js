/* ============================================================
   OMNIHERE · 可视化编辑器（#/edit）
   富文本能力：自托管 TinyMCE 7 Inline（字号 / 标题 / 粗体 / 链接 /
   列表 / 撤销重做 / 选中图片删除与设为封面）
   状态能力：完整快照撤回栈 + 放弃修改退出 + GitHub API 保存发布
   ============================================================ */

(function () {
  'use strict';

  var APP = window.OMNI_APP;
  var D = APP.D;
  var REPO = 'simbawu68/omnihere-site';
  var BRANCH = 'main';
  var CONTENT_PATH = 'assets/content.js';
  var VENDOR = 'assets/vendor/tinymce';
  var TOKEN_KEY = 'omni_gh_token';

  var baseline = '';          // 进入编辑模式时的已发布快照
  var currentState = '';      // 当前已提交快照
  var undoStack = [], redoStack = [];
  var drawerOpen = false, busy = false, tmLoading = false, tmReady = false;
  var selectedIdx = 0, pickerState = null, inputTimer = null;

  // ---------- 基础工具 ----------
  function esc(s) { return APP.esc(s); }
  function t(o) { return APP.t(o); }
  function getToken() { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; } }
  function setToken(v) { try { if (v) localStorage.setItem(TOKEN_KEY, v); else localStorage.removeItem(TOKEN_KEY); } catch (e) {} }
  function isDirty() { return currentState !== baseline; }

  function toast(msg, ms) {
    var old = document.querySelector('.toast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, ms || 3000);
  }

  function setStatus(msg, dirtyFlag) {
    var el = document.getElementById('eb-status');
    if (el) { el.textContent = msg; el.className = 'eb-status' + (dirtyFlag ? ' dirty' : ''); }
  }
  function syncStatus() {
    if (!APP.isEdit()) return;
    if (busy) setStatus('处理中…', true);
    else if (isDirty()) setStatus('● 未保存 · ' + undoStack.length + ' 步可撤回', true);
    else setStatus(getToken() ? '✓ 已同步（无未保存修改）' : '需连接 GitHub 才能保存', false);
    var u = document.getElementById('eb-undo'), r = document.getElementById('eb-redo');
    if (u) u.disabled = !undoStack.length;
    if (r) r.disabled = !redoStack.length;
  }

  // ---------- 状态快照 / 撤回 / 放弃 ----------
  function destroyEditors() {
    if (window.tinymce) { try { window.tinymce.remove(); } catch (e) {} }
  }

  function writePath(path, value) {
    var parts = path.split('.');
    try {
      if (parts[0] === 'post') {
        var obj = D.posts[parseInt(parts[1], 10)];
        if (!obj) return;
        var rest = parts.slice(2);
        if (rest.length === 2) obj[rest[0]][rest[1]] = value;
        else obj[rest[0]] = value;
      } else {
        var key = parts[0], field = parts[1], lang = parts[2];
        if (lang) D[key][field][lang] = value;
        else D[key][field] = value;
      }
    } catch (e) { console.error('writePath', path, e); }
  }

  function commit() {
    var s = JSON.stringify(D);
    if (s === currentState) { syncStatus(); return; }
    undoStack.push(currentState);
    if (undoStack.length > 80) undoStack.shift();
    redoStack = [];
    currentState = s;
    syncStatus();
  }

  function restoreState(s) {
    destroyEditors();
    var obj = JSON.parse(s);
    Object.keys(D).forEach(function (k) { delete D[k]; });
    Object.assign(D, obj);
    currentState = s;
    APP.render();
    syncStatus();
  }

  function undo() {
    if (!undoStack.length) return;
    redoStack.push(currentState);
    restoreState(undoStack.pop());
    toast('已撤回');
  }
  function redo() {
    if (!redoStack.length) return;
    undoStack.push(currentState);
    restoreState(redoStack.pop());
    toast('已重做');
  }

  function discardAndExit() {
    if (isDirty() && !confirm('放弃所有未保存的修改并退出编辑？此操作无法恢复。')) return;
    destroyEditors();
    restoreState(baseline);
    undoStack = []; redoStack = [];
    dirtyReset();
    location.hash = '#/';
    toast('已放弃修改，回到浏览模式');
  }
  function dirtyReset() { currentState = baseline; syncStatus(); }

  // ---------- TinyMCE 加载与初始化 ----------
  function loadTinyMCE(cb) {
    if (window.tinymce) { tmReady = true; cb(); return; }
    if (tmLoading) return;
    tmLoading = true;
    var s = document.createElement('script');
    s.src = VENDOR + '/tinymce.min.js';
    s.onload = function () { tmLoading = false; tmReady = true; cb(); };
    s.onerror = function () { tmLoading = false; toast('富文本编辑器加载失败'); };
    document.head.appendChild(s);
  }

  function initEditors() {
    if (!APP.isEdit() || !window.tinymce) return;
    destroyEditors();
    if (!document.querySelector('[data-edit]')) return;

    var common = {
      inline: true,
      base_url: VENDOR,
      skin: 'oxide',
      skin_url: VENDOR + '/skins/ui/oxide',
      content_css: VENDOR + '/skins/content/default/content.min.css',
      icons_url: VENDOR + '/icons/default/icons.min.js',
      model_url: VENDOR + '/models/dom/model.min.js',
      plugins: 'undo redo blocks bold italic underline link lists image code',
      menubar: false,
      branding: false,
      promotion: false,
      license_key: 'gpl',
      toolbar_mode: 'floating',
      fontsize_formats: '12px 14px 16px 18px 20px 24px 30px 36px 48px',
      setup: function (ed) {
        // 自定义图片按钮：删除当前选中的图片 / 设为封面
        ed.ui.registry.addButton('omniDelImg', {
          text: '删除图片', icon: 'remove',
          onAction: function () {
            var node = ed.selection.getNode();
            if (!node || node.nodeName !== 'IMG') { toast('请先点选一张图片'); return; }
            var fig = node.parentNode && node.parentNode.nodeName === 'FIGURE' ? node.parentNode : null;
            if (fig && fig.querySelectorAll('img').length === 1) fig.parentNode.removeChild(fig);
            else node.parentNode.removeChild(node);
            var path = ed.getElement().getAttribute('data-edit');
            writePath(path, ed.getContent());
            commit();
            APP.render();
            toast('图片已删除，可点「撤回」恢复');
          }
        });
        ed.ui.registry.addButton('omniSetCover', {
          text: '设为封面', icon: 'image',
          onAction: function () {
            var node = ed.selection.getNode();
            if (!node || node.nodeName !== 'IMG') { toast('请先点选一张图片'); return; }
            var src = node.getAttribute('src');
            var path = ed.getElement().getAttribute('data-edit') || '';
            var m = path.match(/^post\.(\d+)\./);
            if (m && src) {
              D.posts[+m[1]].cover = src;
              commit();
              APP.render();
              toast('已设为封面，可点「撤回」恢复');
            }
          }
        });
        // 编辑内容变更：写入数据模型并防抖提交快照
        var debounce = null;
        function sync() {
          var path = ed.getElement().getAttribute('data-edit');
          if (path) writePath(path, ed.getContent());
          clearTimeout(debounce);
          debounce = setTimeout(commit, 1200);
        }
        ed.on('blur', function () {
          var path = ed.getElement().getAttribute('data-edit');
          if (path) writePath(path, ed.getContent());
          clearTimeout(debounce);
          commit();
        });
        ed.on('input Change undo redo', sync);
      }
    };

    tinymce.init(Object.assign({}, common, {
      selector: '[data-edit-rich]',
      toolbar: 'undo redo | blocks fontsize | bold italic underline | bullist numlist | link image | omniSetCover omniDelImg | code removeformat',
      block_formats: 'Paragraph=p; Heading 2=h2; Heading 3=h3; Quote=blockquote',
      image_caption: true,
      images_file_types: 'jpeg,jpg,png,gif,webp',
      automatic_uploads: false
    }));

    tinymce.init(Object.assign({}, common, {
      selector: '[data-edit]:not([data-edit-rich])',
      toolbar: 'undo redo | fontsize | bold italic | removeformat'
    }));
  }

  // ---------- 顶部工具栏 ----------
  function renderBar() {
    var bar = document.getElementById('editor-bar');
    if (!APP.isEdit()) {
      bar.innerHTML = '';
      document.body.style.removeProperty('--editor-bar-h');
      return;
    }
    document.body.style.setProperty('--editor-bar-h', '50px');
    var l = APP.getLang();
    bar.innerHTML = '<div class="editor-bar">'
      + '<span class="eb-title">可视化编辑</span>'
      + '<button type="button" data-act="lang" data-lang="zh" class="' + (l === 'zh' ? 'on' : '') + '">中文</button>'
      + '<button type="button" data-act="lang" data-lang="en" class="' + (l === 'en' ? 'on' : '') + '">EN</button>'
      + '<span class="eb-sep"></span>'
      + '<button type="button" id="eb-undo" data-act="undo" title="撤回 (Ctrl+Z)">↶ 撤回</button>'
      + '<button type="button" id="eb-redo" data-act="redo" title="重做 (Ctrl+Shift+Z)">↷ 重做</button>'
      + '<span class="eb-sep"></span>'
      + '<button type="button" data-act="drawer" class="' + (drawerOpen ? 'on' : '') + '">目录与字段</button>'
      + '<button type="button" data-act="upload">上传图片</button>'
      + '<button type="button" data-act="discard">放弃修改</button>'
      + '<button type="button" data-act="save" class="primary">保存并发布</button>'
      + '<span id="eb-status" class="eb-status"></span>'
      + '</div>';
    syncStatus();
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

    var fields = p ? '<div style="margin-bottom:14px">'
      + '<div class="edit-field"><label>标题 · ' + (l === 'zh' ? '中文' : 'English') + '</label><input data-f="title.' + l + '" value="' + esc(p.title[l] || '') + '"></div>'
      + '<div class="edit-field"><label>摘要 · ' + (l === 'zh' ? '中文' : 'English') + '</label><textarea data-f="excerpt.' + l + '">' + esc(p.excerpt[l] || '') + '</textarea></div>'
      + '<div class="edit-field"><label>分类 · ' + (l === 'zh' ? '中文' : 'English') + '</label><input data-f="category.' + l + '" value="' + esc(p.category[l] || '') + '"></div>'
      + '<div class="edit-field"><label>日期 / Date</label><input data-f="date" value="' + esc(p.date || '') + '"></div>'
      + '<div class="edit-field"><label>链接 slug</label><input data-f="slug" value="' + esc(p.slug || '') + '"></div>'
      + '<div class="edit-field"><label>封面图（也可直接点首页图片）</label><button type="button" class="el-btn" data-picker="' + selectedIdx + '" style="padding:7px 10px;width:100%;text-align:left">'
      + (p.cover ? esc(p.cover) : '自动取正文第一张图 · 点击指定') + '</button></div>'
      + '</div>' : '';

    panel.innerHTML = '<aside class="edit-drawer">'
      + '<div class="edit-drawer-head"><span>文章目录 · ' + D.posts.length + '</span><button type="button" data-act="drawer">×</button></div>'
      + '<div class="edit-drawer-body">'
      + '<div class="edit-actions"><button type="button" data-act="add">+ 新增文章</button><button type="button" data-act="discard">放弃修改</button></div>'
      + '<ul class="edit-list">' + list + '</ul>'
      + '<div style="height:18px"></div>' + fields
      + '</div></aside>';
  }

  function syncUI() {
    if (!APP.isEdit()) { destroyEditors(); renderBar(); renderDrawer(); return; }
    renderBar();
    renderDrawer();
    loadTinyMCE(initEditors);
  }

  // ---------- 弹窗统一开关 ----------
  function showModal(html) {
    document.getElementById('modal-root').innerHTML = html;
    document.body.classList.add('modal-open');
    if (window.tinymce) {
      try {
        var eds = window.tinymce.editors || [];
        for (var i = 0; i < eds.length; i++) eds[i].blur();
      } catch (e) {}
    }
  }

  function closeModal() {
    document.getElementById('modal-root').innerHTML = '';
    document.body.classList.remove('modal-open');
    pickerState = null;
    window.__afterToken = null;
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
    if (!p) { closeModal(); return; }
    var all = APP.allImages(), own = APP.imagesOf(p);
    var imgs = st.mode === 'all' ? all : own;
    var shown = imgs.slice(0, 120);
    var grid = shown.map(function (src) {
      return '<div class="picker-item ' + (src === st.sel ? 'sel' : '') + '" data-pick-img="' + esc(src) + '">'
        + '<img src="' + esc(src) + '" alt="" loading="lazy"><span class="pi-name">' + esc(src.split('/').pop()) + '</span></div>';
    }).join('');
    showModal('<div class="modal-back" data-modal-back="1">'
      + '<div class="modal">'
      + '<div class="modal-head"><span>指定封面 · ' + esc(t(p.title) || p.slug) + '</span><button type="button" data-close-modal="1" title="关闭">×</button></div>'
      + '<div class="modal-body">'
      + '<div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">'
      + '<button type="button" class="el-btn" data-pick-mode="post" style="padding:6px 12px;' + (st.mode === 'post' ? 'border-color:var(--accent);color:var(--accent)' : '') + '">本文图片 (' + own.length + ')</button>'
      + '<button type="button" class="el-btn" data-pick-mode="all" style="padding:6px 12px;' + (st.mode === 'all' ? 'border-color:var(--accent);color:var(--accent)' : '') + '">全站图片 (' + all.length + ')</button>'
      + '<button type="button" class="el-btn" data-pick-upload="1" style="padding:6px 12px">↑ 上传新图</button>'
      + '</div>'
      + (grid ? '<div class="picker-grid">' + grid + '</div>' + (imgs.length > shown.length ? '<p style="color:var(--muted);font-size:11px;margin-top:10px">仅显示前 ' + shown.length + ' 张，共 ' + imgs.length + ' 张</p>' : '')
        : '<p style="color:var(--muted);font-size:12px">本文暂无图片，可切换「全站图片」或上传新图。</p>')
      + '</div>'
      + '<div class="modal-foot"><span>当前：' + (p.cover ? esc(p.cover) : '自动（正文首图）') + '</span>'
      + '<span style="display:flex;gap:8px"><button type="button" class="ghost" data-clear-cover="1">恢复自动</button>'
      + '<button type="button" data-close-modal="1">取消</button></span></div>'
      + '</div></div>');
  }

  // ---------- GitHub Token 弹窗 ----------
  function openTokenModal(callback) {
    showModal('<div class="modal-back" data-modal-back="1">'
      + '<div class="modal" style="max-width:540px">'
      + '<div class="modal-head"><span>连接 GitHub 以保存发布</span><button type="button" data-close-modal="1" title="关闭">×</button></div>'
      + '<div class="modal-body">'
      + '<div class="token-note">静态站保存 = 把修改直接提交到 <code>' + REPO + '</code>，Cloudflare 自动更新线上。<br>'
      + '请在 GitHub → Settings → Developer settings → Personal access tokens 创建有 <code>Contents: Read and write</code> 权限的 Token，粘贴到下方。<br>'
      + 'Token 只存在本机浏览器，不会写进网站代码。</div>'
      + '<div class="edit-field"><label>Personal Access Token</label><input type="password" id="gh-token-input" placeholder="ghp_... / github_pat_..." value="' + esc(getToken()) + '"></div>'
      + '</div>'
      + '<div class="modal-foot"><button type="button" class="ghost" data-close-modal="1">取消</button><button type="button" data-save-token="1">保存并继续</button></div>'
      + '</div></div>');
    window.__afterToken = callback;
  }

  // ---------- GitHub API ----------
  function toBase64(str) {
    var bytes = new TextEncoder().encode(str), bin = '';
    for (var i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode.apply(null, Array.prototype.slice.call(bytes, i, i + 8192));
    return btoa(bin);
  }
  function ghHeaders() {
    return { 'Authorization': 'Bearer ' + getToken(), 'Accept': 'application/vnd.github+json', 'Content-Type': 'application/json' };
  }
  function serializeContent() {
    return '/* OMNIHERE · 站点内容数据（由 #/edit 可视化编辑器维护） */\nwindow.OMNI = ' + JSON.stringify(D, null, 2) + ';\n';
  }
  async function api(method, path, body) {
    var res = await fetch('https://api.github.com/repos/' + REPO + path, {
      method: method, headers: ghHeaders(), body: body ? JSON.stringify(body) : undefined
    });
    var data = null;
    try { data = await res.json(); } catch (e) {}
    if (!res.ok) throw new Error((data && (data.message || data.error)) || ('HTTP ' + res.status));
    return data;
  }

  async function saveToGitHub() {
    if (busy) return;
    if (!getToken()) { openTokenModal(saveToGitHub); return; }
    busy = true; syncStatus();
    try {
      var cur = await api('GET', '/contents/' + CONTENT_PATH + '?ref=' + BRANCH);
      var stamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
      await api('PUT', '/contents/' + CONTENT_PATH, {
        message: 'Update site content via visual editor (' + stamp + ')',
        content: toBase64(serializeContent()), sha: cur.sha, branch: BRANCH
      });
      baseline = JSON.stringify(D);
      currentState = baseline;
      undoStack = []; redoStack = [];
      toast('已发布 ✓ · Cloudflare 约 30 秒后生效');
    } catch (e) {
      toast('保存失败：' + e.message, 6000);
      if (/Bad credentials|401/.test(e.message)) { setToken(''); openTokenModal(saveToGitHub); }
    } finally { busy = false; syncStatus(); }
  }

  async function uploadImage(file, asCover, idx) {
    if (busy) return;
    if (!getToken()) { openTokenModal(function () { uploadImage(file, asCover, idx); }); return; }
    busy = true; syncStatus();
    try {
      var safe = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      var path = 'assets/img/uploads/' + Date.now() + '-' + safe;
      var dataUrl = await new Promise(function (res, rej) {
        var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = rej; r.readAsDataURL(file);
      });
      await api('PUT', '/contents/' + path, { message: 'Upload image: ' + safe, content: dataUrl.split(',')[1], branch: BRANCH });
      if (asCover) {
        D.posts[idx].cover = path;
        commit(); closeModal(); APP.render();
        toast('已上传并设为封面，请点「保存并发布」');
      } else {
        var pi = currentPostIdx(); if (pi < 0) pi = selectedIdx;
        var l = APP.getLang();
        D.posts[pi].body[l] += '\n<figure><img src="' + path + '" alt=""><figcaption></figcaption></figure>';
        commit(); APP.render();
        toast('已插入当前文章，请点「保存并发布」');
      }
    } catch (e) { toast('上传失败：' + e.message, 6000); }
    finally { busy = false; syncStatus(); }
  }

  // ---------- 事件委托 ----------
  function onClick(e) {
    if (!APP.isEdit()) return;
    var t = e.target;
    var modalRoot = document.getElementById('modal-root');
    var modalOpen = modalRoot && modalRoot.firstChild;

    // 弹窗打开时：只响应弹窗内部点击；点遮罩空白处关闭
    if (modalOpen) {
      if (!t.closest || !t.closest('.modal')) {
        if (t.closest && t.closest('[data-modal-back]')) closeModal();
        return;
      }
    }

    // 点击成品页上的可编辑文字时，阻止外层链接跳转，让 TinyMCE 正常接管
    if (t.closest && t.closest('[data-edit]') && !t.closest('.tox')) { e.preventDefault(); return; }
    var el = t.closest('[data-act],[data-pick],[data-edit-post],[data-move],[data-del],[data-picker],[data-pick-img],[data-pick-mode],[data-pick-upload],[data-clear-cover],[data-save-token],[data-close-modal],[data-modal-back],[data-cover]');
    if (!el) return;
    if (el.hasAttribute('data-close-modal')) { closeModal(); return; }
    if (el.hasAttribute('data-modal-back')) { if (t === el) closeModal(); return; }

    var act = el.getAttribute('data-act');
    if (act === 'lang') { APP.setLang(el.getAttribute('data-lang')); return; }
    if (act === 'undo') { undo(); return; }
    if (act === 'redo') { redo(); return; }
    if (act === 'discard') { discardAndExit(); return; }
    if (act === 'drawer') { drawerOpen = !drawerOpen; renderDrawer(); renderBar(); return; }
    if (act === 'save') { saveToGitHub(); return; }
    if (act === 'upload') {
      var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
      inp.onchange = function () { if (inp.files[0]) uploadImage(inp.files[0], false); };
      inp.click(); return;
    }
    if (act === 'add') {
      var slug = 'post-' + Date.now().toString(36);
      D.posts.push({ slug: slug, date: new Date().toISOString().slice(0, 10), cover: '',
        category: { zh: '未分类', en: 'Uncategorized' },
        title: { zh: '新文章', en: 'New Post' }, excerpt: { zh: '', en: '' },
        body: { zh: '<p></p>', en: '<p></p>' } });
      selectedIdx = D.posts.length - 1;
      commit();
      location.hash = '#/edit/post/' + slug;
      return;
    }
    if (el.hasAttribute('data-pick')) {
      selectedIdx = +el.getAttribute('data-pick');
      renderDrawer();
      location.hash = '#/edit/post/' + D.posts[selectedIdx].slug;
      return;
    }
    if (el.hasAttribute('data-edit-post')) {
      var ei = +el.getAttribute('data-edit-post');
      e.preventDefault(); e.stopPropagation();
      selectedIdx = ei;
      location.hash = '#/edit/post/' + D.posts[ei].slug;
      return;
    }
    if (el.hasAttribute('data-move')) {
      var i = +el.getAttribute('data-move'), dir = +el.getAttribute('data-dir'), j = i + dir;
      if (j >= 0 && j < D.posts.length) {
        var tmp = D.posts[i]; D.posts[i] = D.posts[j]; D.posts[j] = tmp;
        selectedIdx = j; commit(); APP.render();
      }
      return;
    }
    if (el.hasAttribute('data-del')) {
      var di = +el.getAttribute('data-del');
      if (confirm('确定删除《' + (t(D.posts[di].title) || D.posts[di].slug) + '》？可点「撤回」恢复。')) {
        D.posts.splice(di, 1); selectedIdx = Math.max(0, di - 1); commit(); APP.render();
      }
      return;
    }
    if (el.hasAttribute('data-picker')) { openPicker(+el.getAttribute('data-picker'), 'post'); return; }
    if (el.hasAttribute('data-pick-img')) {
      D.posts[pickerState.idx].cover = el.getAttribute('data-pick-img');
      commit(); closeModal(); APP.render(); toast('封面已指定，可点「撤回」恢复'); return;
    }
    if (el.hasAttribute('data-pick-mode')) { pickerState.mode = el.getAttribute('data-pick-mode'); renderPicker(); return; }
    if (el.hasAttribute('data-pick-upload')) {
      var fi = document.createElement('input'); fi.type = 'file'; fi.accept = 'image/*';
      fi.onchange = function () { if (fi.files[0]) uploadImage(fi.files[0], true, pickerState.idx); };
      fi.click(); return;
    }
    if (el.hasAttribute('data-clear-cover')) {
      D.posts[pickerState.idx].cover = '';
      commit(); closeModal(); APP.render(); toast('已恢复自动封面'); return;
    }
    if (el.hasAttribute('data-save-token')) {
      var v = document.getElementById('gh-token-input').value.trim();
      var cb = window.__afterToken || null;
      setToken(v); closeModal(); syncStatus();
      if (cb) cb(); else toast('Token 已保存到本机');
      return;
    }
    if (el.hasAttribute('data-cover')) {
      e.preventDefault(); e.stopPropagation();
      openPicker(+el.getAttribute('data-cover'), 'post'); return;
    }
  }

  function onInput(e) {
    if (!APP.isEdit()) return;
    var el = e.target.closest ? e.target.closest('.edit-field [data-f]') : null;
    if (!el) return;
    var p = D.posts[selectedIdx];
    if (!p) return;
    var f = el.getAttribute('data-f'), v = el.value;
    if (f.indexOf('.') >= 0) { var a = f.split('.'); p[a[0]][a[1]] = v; }
    else p[f] = v;
    clearTimeout(inputTimer);
    inputTimer = setTimeout(commit, 600);
  }

  function onKeydown(e) {
    if (!APP.isEdit()) return;
    if (e.key === 'Escape' && document.getElementById('modal-root').firstChild) { closeModal(); return; }
    if (!(e.ctrlKey || e.metaKey)) return;
    var k = e.key.toLowerCase();
    if (k === 'z' && !e.shiftKey) {
      // 在 TinyMCE 编辑区内交给 TinyMCE 自己处理
      if (window.tinymce && window.tinymce.activeEditor && window.tinymce.activeEditor.hasFocus()) return;
      if (document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) return;
      e.preventDefault(); undo();
    } else if ((k === 'z' && e.shiftKey) || k === 'y') {
      if (window.tinymce && window.tinymce.activeEditor && window.tinymce.activeEditor.hasFocus()) return;
      e.preventDefault(); redo();
    }
  }

  document.addEventListener('click', onClick);
  document.addEventListener('input', onInput);
  document.addEventListener('change', onInput);
  document.addEventListener('keydown', onKeydown);
  window.addEventListener('beforeunload', function (e) {
    if (APP.isEdit() && isDirty()) { e.preventDefault(); e.returnValue = ''; }
  });

  window.OMNI_EDITOR = { syncUI: syncUI, save: saveToGitHub, openTokenModal: openTokenModal };
  document.addEventListener('DOMContentLoaded', function () {
    baseline = JSON.stringify(D);
    currentState = baseline;
    setTimeout(syncUI, 0);
  });
})();
