/* ============================================================
   OMNIHERE · 前端渲染
   - hash 路由：#/ 首页, #/post/<slug> 文章, #/about, #/contact
   - 语言：zh / en，存 localStorage，右上角切换
   ============================================================ */

(function () {
  'use strict';

  var D = window.OMNI;
  var LANG_KEY = 'omni_lang';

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
  }

  // 取当前语言的文本
  function t(obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    var l = getLang();
    return obj[l] != null ? obj[l] : (obj.zh != null ? obj.zh : '');
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // ---------- 顶部 / 页脚 ----------
  function renderShell() {
    var l = getLang();
    var s = D.site;
    document.getElementById('brand-name').textContent = t(s.name);
    document.getElementById('brand-sub').textContent = t(s.tagline);
    document.getElementById('nav-index').textContent = t(s.nav.index);
    document.getElementById('nav-about').textContent = t(s.nav.about);
    document.getElementById('nav-contact').textContent = t(s.nav.contact);
    document.getElementById('foot-left').textContent = t(s.footer);
    document.getElementById('foot-right').textContent = 'omnihere.art';
    document.getElementById('btn-zh').className = l === 'zh' ? 'active' : '';
    document.getElementById('btn-en').className = l === 'en' ? 'active' : '';
    document.documentElement.lang = l;
    document.title = t(s.name) + ' · omnihere.art';

    // 当前导航高亮
    var hash = location.hash || '#/';
    var active = hash.indexOf('#/post') === 0 || hash === '#/' ? 'nav-index'
      : hash === '#/about' ? 'nav-about'
      : hash === '#/contact' ? 'nav-contact' : '';
    ['nav-index', 'nav-about', 'nav-contact'].forEach(function (id) {
      document.getElementById(id).className = id === active ? 'active' : '';
    });
  }

  // ---------- 首页索引 ----------
  function renderIndex() {
    var rows = D.posts.map(function (p, i) {
      var num = String(i + 1).padStart(2, '0');
      return '<a class="row" href="#/post/' + esc(p.slug) + '">'
        + '<span class="num">' + num + '</span>'
        + '<span><span class="item-title">' + esc(t(p.title)) + '</span>'
        + '<span class="item-meta">' + esc(t(p.category)) + ' — ' + esc(t(p.excerpt)) + '</span></span>'
        + '<span class="item-date">' + esc(p.date) + '</span>'
        + '</a>';
    }).join('');

    return '<section class="intro">'
      + '<h1>' + esc(t(D.site.name)) + '</h1>'
      + '<div class="tagline">' + esc(t(D.site.tagline)) + '</div>'
      + '<div class="rule"></div>'
      + '</section>'
      + '<div class="section-label">Index &nbsp;·&nbsp; ' + D.posts.length + '</div>'
      + '<div class="list">' + rows + '</div>';
  }

  // ---------- 文章页 ----------
  function renderPost(slug) {
    var p = null;
    for (var i = 0; i < D.posts.length; i++) {
      if (D.posts[i].slug === slug) { p = D.posts[i]; break; }
    }
    if (!p) return renderIndex();

    return '<article class="post">'
      + '<a class="back" href="#/">← ' + esc(t(D.site.back)) + '</a>'
      + '<div class="post-head">'
      + '<div class="post-cat">' + esc(t(p.category)) + '</div>'
      + '<h1>' + esc(t(p.title)) + '</h1>'
      + '<div class="post-date">' + esc(p.date) + '</div>'
      + '<div class="post-rule"></div>'
      + '</div>'
      + '<div class="body">' + t(p.body) + '</div>'
      + '</article>';
  }

  // ---------- 关于 / 联系 ----------
  function renderPage(key) {
    var data = D[key];
    return '<section class="page">'
      + '<h1>' + esc(t(data.title)) + '</h1>'
      + '<div class="body">' + t(data.body) + '</div>'
      + '</section>';
  }

  function render() {
    renderShell();
    var hash = location.hash || '#/';
    var main = document.getElementById('main');
    if (hash.indexOf('#/post/') === 0) {
      main.innerHTML = renderPost(hash.slice('#/post/'.length));
    } else if (hash === '#/about') {
      main.innerHTML = renderPage('about');
    } else if (hash === '#/contact') {
      main.innerHTML = renderPage('contact');
    } else {
      main.innerHTML = renderIndex();
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  window.addEventListener('DOMContentLoaded', function () {
    document.getElementById('btn-zh').addEventListener('click', function () { setLang('zh'); });
    document.getElementById('btn-en').addEventListener('click', function () { setLang('en'); });
    render();
  });
})();
