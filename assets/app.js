/* ============================================================
   OMNIHERE · 前端渲染引擎
   - hash 路由：#/ 首页 · #/post/<slug> 文章 · #/about · #/contact
   - 编辑模式：#/edit 前缀，渲染同一套成品页并挂载编辑标记
   - 语言：zh / en，存 localStorage
   ============================================================ */

(function () {
  'use strict';

  var D = window.OMNI;
  var LANG_KEY = 'omni_lang';
  var lastFullRoute = '';

  function getLang() {
    try {
      var l = localStorage.getItem(LANG_KEY);
      if (l === 'zh' || l === 'en') return l;
    } catch (e) {}
    return 'zh';
  }

  function setLang(l) {
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    render();
    if (window.OMNI_EDITOR) window.OMNI_EDITOR.syncUI();
  }

  function t(obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    var l = getLang();
    return obj[l] != null && obj[l] !== '' ? obj[l] : (obj.zh != null ? obj.zh : '');
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function isEdit() {
    return (location.hash || '').indexOf('#/edit') === 0;
  }

  // 编辑模式下的链接自动带 #/edit 前缀，保证始终在成品页里点选编辑
  function route(path) {
    var p = path || '#/';
    return isEdit() ? '#/edit' + (p === '#/' ? '' : p) : p;
  }

  function viewHash() {
    var h = location.hash || '#/';
    return isEdit() ? (h.slice(6) || '#/') : h;
  }

  // 可编辑属性：编辑模式挂载数据绑定路径
  function ea(path) {
    return isEdit() ? ' contenteditable="true" data-edit="' + esc(path) + '" spellcheck="false"' : '';
  }

  // 取文章封面：优先使用显式指定的 cover，否则自动取正文第一张图
  function coverOf(p) {
    if (p && p.cover) return p.cover;
    var body = (p && p.body && (p.body.zh || p.body.en)) || '';
    var m = String(body).match(/<img[^>]+src=["']([^"']+)["']/i);
    return m ? m[1] : '';
  }

  // 提取某篇文章正文里的所有图片路径（供封面选择器使用）
  function imagesOf(p) {
    var out = [];
    var body = (p && p.body && (p.body.zh || '') + ' ' + (p.body.en || '')) || '';
    var re = /<img[^>]+src=["']([^"']+)["']/gi, m;
    while ((m = re.exec(body))) {
      if (out.indexOf(m[1]) < 0) out.push(m[1]);
    }
    return out;
  }

  // 全部站点图片（来自 content.js，不扫描磁盘）
  function allImages() {
    var out = [];
    D.posts.forEach(function (p) { imagesOf(p).forEach(function (src) { if (out.indexOf(src) < 0) out.push(src); }); });
    return out;
  }

  function placeholder(p, idx) {
    return '<div class="tile-placeholder"><span class="ph-big">' + String(idx + 1).padStart(2, '0')
      + '</span><span class="ph-small">' + (isEdit() ? '点击图片指定封面' : 'Image') + '</span></div>';
  }

  // ---------- 顶部 / 页脚 ----------
  function renderShell() {
    var l = getLang(), s = D.site;
    document.getElementById('brand-name').textContent = t(s.name);
    document.getElementById('brand-sub').textContent = t(s.tagline);
    document.getElementById('nav-index').textContent = t(s.nav.index);
    document.getElementById('nav-about').textContent = t(s.nav.about);
    document.getElementById('nav-contact').textContent = t(s.nav.contact);
    document.getElementById('foot-left').textContent = t(s.footer);
    document.getElementById('foot-right').textContent = 'omnihere.art';
    document.getElementById('edit-entry').textContent = isEdit() ? '退出编辑' : '编辑';
    document.getElementById('edit-entry').href = isEdit() ? '#/' : '#/edit';
    document.getElementById('btn-zh').className = l === 'zh' ? 'active' : '';
    document.getElementById('btn-en').className = l === 'en' ? 'active' : '';
    document.documentElement.lang = l;
    document.title = t(s.name) + ' · omnihere.art';

    var vh = viewHash();
    var active = vh.indexOf('#/post') === 0 || vh === '#/' ? 'nav-index'
      : vh === '#/about' ? 'nav-about'
      : vh === '#/contact' ? 'nav-contact' : '';
    ['nav-index', 'nav-about', 'nav-contact'].forEach(function (id) {
      document.getElementById(id).className = id === active ? 'active' : '';
    });
    document.body.classList.toggle('editing', isEdit());
  }

  // ---------- 首页：胶片条 + 自适应宫格 ----------
  function renderIndex() {
    var l = getLang();
    var enName = D.site.name.en;
    var zhName = D.site.name.zh;
    var showcase = D.posts.filter(function (p) { return coverOf(p); }).slice(0, 4);
    var strip = showcase.map(function (p) {
      var i = D.posts.indexOf(p);
      return '<a href="' + esc(route('#/post/' + p.slug)) + '">'
        + '<img src="' + esc(coverOf(p)) + '" alt="">'
        + '<span class="strip-tag">' + esc(t(p.category)) + ' · ' + String(i + 1).padStart(2, '0') + '</span>'
        + '</a>';
    }).join('');

    var tiles = D.posts.map(function (p, i) {
      var cover = coverOf(p);
      var coverAttr = isEdit() ? ' data-cover="' + i + '"' : '';
      var media = cover
        ? '<img src="' + esc(cover) + '" alt="' + esc(t(p.title)) + '">'
        : placeholder(p, i);
      return '<a class="tile" href="' + esc(route('#/post/' + p.slug)) + '">'
        + '<div class="tile-media"' + coverAttr + '>'
        + '<span class="tile-num">' + String(i + 1).padStart(2, '0') + '</span>'
        + '<span class="tile-cat">' + esc(t(p.category)) + '</span>'
        + media
        + '<span class="tile-overlay"><span>' + esc(t(p.title)) + '</span><span class="tile-arrow">↗</span></span>'
        + '</div>'
        + '<div class="tile-info">'
        + '<div class="tile-title"' + ea('post.' + i + '.title.' + l) + '>' + esc(t(p.title)) + '</div>'
        + '<div class="tile-date">' + esc(p.date) + ' · ' + esc(t(p.category)) + '</div>'
        + '</div>'
        + '</a>';
    }).join('');

    var label = l === 'en' ? 'Index' : '索引';
    var hint = l === 'en'
      ? String(D.posts.length) + ' entries · click an image to open'
      : String(D.posts.length) + ' 篇 · 点击图片进入';

    return '<section class="hero">'
      + '<div class="hero-top">'
      + '<div><h1' + ea('site.name.' + l) + '>' + esc(t(D.site.name)) + '</h1>'
      + '<div class="hero-en"' + ea('site.name.' + (l === 'zh' ? 'en' : 'zh')) + '>' + esc(l === 'zh' ? enName : zhName) + '</div></div>'
      + '<div class="hero-side"><span class="hero-count">' + label + ' / ' + D.posts.length + '</span>'
      + '<span' + ea('site.tagline.' + l) + '>' + esc(t(D.site.tagline)) + '</span></div>'
      + '</div>'
      + (strip ? '<div class="filmstrip">' + strip + '</div>' : '')
      + '</section>'
      + '<div class="index-bar"><span>' + label + ' &nbsp;·&nbsp; ' + String(D.posts.length).padStart(2, '0') + '</span><span class="hint">' + hint + '</span></div>'
      + '<div class="grid">' + tiles + '</div>';
  }

  // ---------- 文章页 ----------
  function renderPost(slug) {
    var p = null, idx = -1;
    for (var i = 0; i < D.posts.length; i++) {
      if (D.posts[i].slug === slug) { p = D.posts[i]; idx = i; break; }
    }
    if (!p) return renderIndex();
    var l = getLang();
    var cover = coverOf(p);
    var prev = idx > 0 ? D.posts[idx - 1] : null;
    var next = idx < D.posts.length - 1 ? D.posts[idx + 1] : null;

    return '<article class="post-page">'
      + '<a class="back-link" href="' + esc(route('#/')) + '">← ' + esc(t(D.site.nav.index)) + '</a>'
      + '<div class="post-meta"><span class="cat"' + ea('post.' + idx + '.category.' + l) + '>' + esc(t(p.category)) + '</span>'
      + '<span class="date">' + esc(p.date) + '</span></div>'
      + '<h1 class="post-title"' + ea('post.' + idx + '.title.' + l) + '>' + esc(t(p.title)) + '</h1>'
      + (t(p.excerpt) ? '<div class="post-sub"' + ea('post.' + idx + '.excerpt.' + l) + '>' + esc(t(p.excerpt)) + '</div>' : '')
      + (cover ? '<div class="post-hero"><img src="' + esc(cover) + '" alt="' + esc(t(p.title)) + '"' + (isEdit() ? ' data-cover="' + idx + '"' : '') + '></div>' : '')
      + '<div class="post-body-wrap"><div class="body"' + ea('post.' + idx + '.body.' + l) + '>' + t(p.body) + '</div></div>'
      + '<nav class="post-nav">'
      + (prev ? '<a href="' + esc(route('#/post/' + prev.slug)) + '"><div class="nav-label">← ' + (l === 'en' ? 'Previous' : '上一篇') + '</div><div class="nav-title">' + esc(t(prev.title)) + '</div></a>' : '<span></span>')
      + (next ? '<a href="' + esc(route('#/post/' + next.slug)) + '"><div class="nav-label">' + (l === 'en' ? 'Next' : '下一篇') + ' →</div><div class="nav-title">' + esc(t(next.title)) + '</div></a>' : '<span></span>')
      + '</nav>'
      + '</article>';
  }

  // ---------- 关于 / 联系 ----------
  function renderPage(key) {
    var data = D[key], l = getLang();
    var imgs = allImages().filter(function (_, i) { return i % 9 === 0; }).slice(0, 3);
    return '<section class="page-page">'
      + '<h1 class="page-title"' + ea(key + '.title.' + l) + '>' + esc(t(data.title)) + '</h1>'
      + (imgs.length ? '<div class="page-strip">' + imgs.map(function (src) { return '<img src="' + esc(src) + '" alt="">'; }).join('') + '</div>' : '')
      + '<div class="body"' + ea(key + '.body.' + l) + '>' + t(data.body) + '</div>'
      + '</section>';
  }

  function render() {
    renderShell();
    var vh = viewHash();
    var main = document.getElementById('main');
    if (vh.indexOf('#/post/') === 0) {
      main.innerHTML = renderPost(vh.slice('#/post/'.length));
    } else if (vh === '#/about') {
      main.innerHTML = renderPage('about');
    } else if (vh === '#/contact') {
      main.innerHTML = renderPage('contact');
    } else {
      main.innerHTML = renderIndex();
    }
    var fullRoute = location.hash || '#/';
    if (fullRoute !== lastFullRoute) { window.scrollTo(0, 0); lastFullRoute = fullRoute; }
    if (window.OMNI_EDITOR) window.OMNI_EDITOR.syncUI();
  }

  window.OMNI_APP = {
    D: D, getLang: getLang, setLang: setLang, t: t, esc: esc,
    isEdit: isEdit, route: route, viewHash: viewHash,
    coverOf: coverOf, imagesOf: imagesOf, allImages: allImages,
    render: render
  };

  window.addEventListener('hashchange', render);
  window.addEventListener('DOMContentLoaded', function () {
    document.getElementById('btn-zh').addEventListener('click', function () { setLang('zh'); });
    document.getElementById('btn-en').addEventListener('click', function () { setLang('en'); });
    render();
  });
})();
