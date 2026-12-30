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
.nav-links{display:flex;align-items:center;gap:24px;font-size:14px;color:var(--muted)}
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
.hero{margin:0 0 34px;border-radius:0;overflow:hidden;background:#eee9df;box-shadow:0 12px 36px rgba(45,35,20,.08)}
.hero img{width:100%;max-height:640px;object-fit:cover}
figure{margin:26px 0}
figure img{border-radius:0;background:#eee9df;width:100%}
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
.video video{width:100%;border-radius:0;background:#1b1a18}
.video.placeholder .ph-inner{aspect-ratio:16/9;border:1px dashed #c9c0b1;border-radius:0;
display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:var(--muted);background:#f2eee6}
.ph-icon{font-size:26px;color:var(--red)}
.video.placeholder small{font-size:12px}
.proj-list{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px 18px;margin:20px 0}
.proj-card{display:block;background:var(--card);border:1px solid var(--line);border-radius:0;
overflow:hidden;transition:transform .2s,border-color .2s,box-shadow .2s}
.proj-card:hover{transform:translateY(-3px);border-color:#d8b5a8;box-shadow:0 10px 26px rgba(45,35,20,.08)}
.proj-card figure{margin:0;width:100%;aspect-ratio:4/3;overflow:hidden;background:#eee9df}
.proj-card figure img{width:100%;height:100%;object-fit:cover;object-position:center 22%;border-radius:0}
.proj-card-body{padding:12px 14px 14px}
.proj-meta{font-size:11.5px;color:var(--muted);letter-spacing:.02em;margin-bottom:4px;line-height:1.45}
.proj-card h3{font-size:15px;margin:0;line-height:1.45;font-weight:700}
.proj-card p{display:none}
.more{display:none}
.proj-toolbar{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:36px 0 6px}
.proj-toolbar h2{margin:0}
.proj-reset{font:inherit;font-size:13px;color:var(--red);background:var(--red-soft);border:0;
border-radius:99px;padding:6px 14px;cursor:pointer}
.proj-reset:hover{background:#f6dcd4}
td strong{font-weight:700;color:var(--ink)}
.line-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin:26px 0}
.line-card{display:block;background:var(--card);border:1px solid var(--line);border-radius:0;overflow:hidden;transition:.2s}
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
.member .portrait{width:86px;height:86px;flex:none;border-radius:50%;overflow:hidden;background:#eee9df}
.member .portrait figure{margin:0;width:100%;height:100%}
.member .portrait img{width:100%;height:100%;object-fit:cover;object-position:center 25%;border-radius:50%}
main img{border-radius:0}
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

.home-page main{max-width:1080px}
.sec-strip-wrap{position:relative;margin:6px 0 4px}
.sec-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:14px;align-items:start;margin:8px 0 0;padding-top:6px}
.sec-item{position:relative;display:block;width:100%;background:none;border:0;padding:0;margin:0;
font:inherit;color:inherit;cursor:pointer;text-align:center;-webkit-tap-highlight-color:transparent}
.sec-sq{display:block;width:100%;aspect-ratio:1/1;border-radius:0;overflow:hidden;background:#eee9df;
border:1px solid var(--line);box-shadow:0 3px 12px rgba(45,35,20,.06);
transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease}
.sec-sq img{width:100%;height:100%;object-fit:cover;border-radius:0;display:block}
.sec-item:hover .sec-sq,.sec-item:focus-visible .sec-sq{transform:scale(1.09);
box-shadow:0 12px 26px rgba(45,35,20,.18);border-color:#d8b5a8}
.sec-item:focus-visible{outline:none}
.sec-item.active .sec-sq{transform:scale(1.04);border-color:var(--red);
box-shadow:0 0 0 3px var(--red),0 10px 24px rgba(197,69,44,.18)}
.sec-cap{display:block;margin-top:8px;font-size:13.5px;font-weight:650;color:var(--ink);letter-spacing:.02em;text-align:center}
.sec-item.active .sec-cap{color:var(--red)}
.sec-tip{display:block;position:absolute;bottom:calc(100% + 10px);left:50%;z-index:80;
width:214px;max-width:214px;padding:10px 13px;text-align:left;line-height:1.45;
background:#fffdf9;border:1px solid var(--line);border-radius:10px;box-shadow:0 12px 30px rgba(30,25,15,.16);
opacity:0;visibility:hidden;pointer-events:none;
transform:translateX(-50%) translateY(4px);transition:opacity .18s ease,transform .18s ease,visibility .18s ease}
.sec-item:hover .sec-tip,.sec-item:focus-visible .sec-tip{opacity:1;visibility:visible;transform:translateX(-50%) translateY(0)}
.sec-item:first-child .sec-tip{left:0;transform:translateX(0) translateY(4px)}
.sec-item:first-child:hover .sec-tip,.sec-item:first-child:focus-visible .sec-tip{transform:translateX(0) translateY(0)}
.sec-item:last-child .sec-tip{left:auto;right:0;transform:translateX(0) translateY(4px)}
.sec-item:last-child:hover .sec-tip,.sec-item:last-child:focus-visible .sec-tip{transform:translateX(0) translateY(0)}
.tip-num{display:none}
.tip-title{display:block;font-size:13.5px;font-weight:700;color:var(--ink);line-height:1.42}
.tip-time{display:block;font-size:11.5px;color:var(--muted);margin-top:4px}
.sec-panels{margin:0}
.sec-panel[hidden]{display:none}
.sec-panel{display:flex;gap:22px;align-items:flex-start;background:var(--card);border:1px solid var(--line);
border-left:4px solid var(--red);border-radius:14px;padding:20px 22px;margin:18px 0 6px;
box-shadow:0 8px 24px rgba(45,35,20,.05)}
.sec-panel-fig{display:block;width:196px;height:196px;flex:none;border-radius:0;overflow:hidden;background:#eee9df}
.sec-panel-fig img{width:100%;height:100%;object-fit:cover;border-radius:0;display:block}
.sec-panel-txt{flex:1;min-width:0}
.sec-panel-kicker{font-size:12.5px;color:var(--red);font-weight:700;letter-spacing:.04em}
.sec-panel-title{font-size:23px;line-height:1.4;margin:4px 0 8px}
.sec-panel-lead{font-size:15px;line-height:1.8;color:#3d3831;margin:0 0 14px}
.sec-panel-actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:6px}
.sec-go{display:inline-block;font-size:14px;font-weight:600;color:#fff;background:var(--red);
padding:7px 16px;border-radius:99px}
.sec-go:hover{background:#ab3620}
.sec-reset-btn{font:inherit;font-size:13px;color:var(--muted);background:#f3efe6;border:0;
border-radius:99px;padding:7px 14px;cursor:pointer}
.sec-reset-btn:hover{color:var(--red);background:var(--red-soft)}
.contact-wrap{position:relative}
.contact-btn{background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer}
.contact-btn:hover,.contact-btn[aria-expanded="true"]{color:var(--red)}
.contact-panel{display:none;position:absolute;right:0;top:36px;width:264px;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 32px rgba(30,25,15,.13);padding:10px;z-index:60;color:var(--ink)}
.contact-panel.open{display:block}
.contact-panel a.c-item{display:flex;align-items:center;gap:10px;padding:8px 8px;border-radius:8px;font-size:14px}
.contact-panel a.c-item:hover{background:#f3efe6}
.c-ico{width:26px;height:26px;flex:none;display:flex;align-items:center;justify-content:center}
.wx-box{margin-top:6px;padding:10px 8px 4px;border-top:1px solid var(--line);display:flex;gap:12px;align-items:center}
.wx-box img{width:104px;height:104px;border-radius:0;object-fit:contain;background:#fff}
.wx-t{font-size:14px;margin:4px 0 2px}
.wx-box small{display:block;color:var(--muted);font-size:12px;line-height:1.4}

.src{font-size:12.5px;color:var(--muted);margin-top:26px;padding-top:14px;border-top:1px solid var(--line)}
.src a{color:var(--teal)}
@media(max-width:960px){
 .sec-strip{grid-template-columns:repeat(4,minmax(0,1fr))}
 .proj-list{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media(max-width:720px){
 h1{font-size:29px}.nav-links{gap:14px}.line-list,.members,.gallery.pair,.gallery.trio{grid-template-columns:1fr}
 .proj-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
 .proj-card-body{padding:9px 10px 11px}
 .proj-card h3{font-size:13.5px}
 .sec-strip{gap:12px}
 .sec-tip{display:none}
 .sec-panel{flex-direction:column;padding:16px}
 .sec-panel-fig{width:160px;height:160px}
 .sec-panel-title{font-size:20px}
 .brand small{display:none}
 .nav-links{gap:12px;font-size:13px}
}
@media(max-width:540px){
 .sec-strip{grid-template-columns:repeat(3,minmax(0,1fr))}
}
'''

JS = r'''
document.addEventListener('click',function(e){
 var btn=e.target.closest('#contact-btn');
 var panel=document.getElementById('contact-panel');
 if(btn&&panel){
  e.preventDefault();e.stopPropagation();
  var open=panel.classList.toggle('open');
  btn.setAttribute('aria-expanded',open?'true':'false');
  return;
 }
 if(panel&&panel.classList.contains('open')&&!e.target.closest('.contact-wrap')){
  panel.classList.remove('open');
  if(btn)btn.setAttribute('aria-expanded','false');
 }
 var im=e.target.closest('main figure img');
 if(!im||im.closest('a'))return;
 var box=document.createElement('div');
 box.style.cssText='position:fixed;inset:0;background:rgba(18,16,14,.9);z-index:99;display:flex;align-items:center;justify-content:center;padding:24px;cursor:zoom-out';
 var big=document.createElement('img'); big.src=im.src;
 big.style.cssText='max-width:96%;max-height:94%;object-fit:contain;border-radius:0';
 box.appendChild(big); box.onclick=function(){document.body.removeChild(box)};
 document.body.appendChild(box);
});
document.addEventListener('keydown',function(e){
 if(e.key==='Escape'){var p=document.getElementById('contact-panel');if(p)p.classList.remove('open');}
});
(function(){
 function initHomeSec(){
  var strip=document.getElementById('sec-strip');
  if(!strip)return;
  var heading=document.getElementById('proj-list-heading');
  if(heading)heading.setAttribute('data-default-label',heading.textContent);
  var defaultLabel=heading?heading.textContent:'';
  var resetBtn=document.getElementById('proj-reset');
  var items=Array.prototype.slice.call(strip.querySelectorAll('.sec-item'));
  var panels=Array.prototype.slice.call(document.querySelectorAll('.sec-panel'));
  var cards=Array.prototype.slice.call(document.querySelectorAll('.proj-list .proj-card[data-section]'));
  function clearAll(){
   items.forEach(function(b){b.classList.remove('active');b.setAttribute('aria-expanded','false');});
   panels.forEach(function(p){p.hidden=true;});
   cards.forEach(function(c){c.style.display='';});
   if(heading)heading.textContent=defaultLabel;
   if(resetBtn)resetBtn.hidden=true;
  }
  function selectSec(sid){
   items.forEach(function(b){
    var on=b.getAttribute('data-sec')===String(sid);
    b.classList.toggle('active',on);
    b.setAttribute('aria-expanded',on?'true':'false');
   });
   var foundTitle='';
   panels.forEach(function(p){
    var on=p.getAttribute('data-sec')===String(sid);
    p.hidden=!on;
    if(on){var t=p.querySelector('.sec-panel-title');if(t)foundTitle=t.textContent;}
   });
   cards.forEach(function(c){
    c.style.display=(c.getAttribute('data-section')===String(sid))?'':'none';
   });
   if(heading)heading.textContent=foundTitle||defaultLabel;
   if(resetBtn)resetBtn.hidden=false;
  }
  items.forEach(function(b){
   b.addEventListener('click',function(e){
    e.preventDefault();
    var sid=b.getAttribute('data-sec');
    if(b.classList.contains('active'))clearAll();
    else selectSec(sid);
   });
  });
  document.querySelectorAll('[data-sec-reset], #proj-reset').forEach(function(r){
   r.addEventListener('click',function(e){e.preventDefault();clearAll();});
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')clearAll();});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initHomeSec);
 else initHomeSec();
})();
'''

XHS_ICON = ('<span class="c-ico"><svg width="24" height="24" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#ff2442"/>'
            '<text x="12" y="16.5" text-anchor="middle" font-size="12.5" font-weight="700" fill="#fff" font-family="sans-serif">红</text></svg></span>')
IG_ICON = ('<span class="c-ico"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d64578" stroke-width="2">'
           '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/>'
           '<circle cx="17.5" cy="6.5" r="1.2" fill="#d64578" stroke="none"/></svg></span>')
WX_ICON = ('<span class="c-ico"><svg width="24" height="24" viewBox="0 0 24 24" fill="#07c160">'
           '<path d="M9.5 4C5.4 4 2 6.7 2 10c0 1.9 1 3.5 2.6 4.6L4 16.8l2.5-1.2c.9.3 1.9.4 3 .4h.4c-.2-.5-.4-1.1-.4-1.7 0-3.3 3.1-6 7-6h.4C16.4 5.9 13.2 4 9.5 4zm-2.6 4.6c-.6 0-1.1-.5-1.1-1.1s.5-1.1 1.1-1.1 1.1.5 1.1 1.1-.5 1.1-1.1 1.1zm5.2 0c-.6 0-1.1-.5-1.1-1.1s.5-1.1 1.1-1.1 1.1.5 1.1 1.1-.5 1.1-1.1 1.1zM16.5 11c-3.6 0-6.5 2.3-6.5 5.1s2.9 5.1 6.5 5.1c.8 0 1.6-.1 2.3-.3l2.2 1-.5-1.8c1.2-.9 2-2.1 2-3.6 0-2.9-2.9-5.5-6-5.5zm-2.2 4c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9zm4.4 0c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z"/></svg></span>')

CONTACT = ('<span class="contact-wrap"><button type="button" class="contact-btn" id="contact-btn" aria-expanded="false">联系我们</button>'
           '<div class="contact-panel" id="contact-panel">'
           '<a class="c-item" href="https://www.xiaohongshu.com/user/profile/6003b45a0000000001003d13" target="_blank" rel="noopener">'
           + XHS_ICON + '<span>小红书</span></a>'
           '<a class="c-item" href="https://www.instagram.com/omnihere_artgroup/" target="_blank" rel="noopener">'
           + IG_ICON + '<span>Instagram</span></a>'
           '<div class="wx-box"><div>' + WX_ICON + '<div class="wx-t">微信公众号</div><small>咩都有工作室</small></div>'
           '<img src="assets/wechat-qr.jpg" alt="咩都有工作室微信公众号二维码"></div>'
           '</div></span>')

NAV = ('<header><div class="nav"><a class="brand" href="index.html">咩都有 <small>OMNI-HERE ART GROUP</small></a>'
       '<nav class="nav-links"><a href="index.html" id="nav-home">项目</a>'
       '<a href="about.html" id="nav-about">成员与简历</a>'
       + CONTACT + '</nav></div></header>')

FOOT = ('<footer><span>咩都有小组 · Omni-here Art Group</span>'
        '<span><a href="admin.html" style="color:inherit;text-decoration:underline">后台编辑</a></span></footer>')


TRACK_JS = """
(function(){
 try{
  if(/^\\/(admin|api)(\\/|$|\\.)/.test(location.pathname))return;
  if(/bot|crawler|spider|HeadlessChrome/i.test(navigator.userAgent))return;
  var payload=JSON.stringify({p:location.pathname,r:document.referrer||''});
  if(navigator.sendBeacon){navigator.sendBeacon('/api/track',new Blob([payload],{type:'text/plain'}));}
  else{fetch('/api/track',{method:'POST',headers:{'Content-Type':'text/plain'},body:payload,keepalive:true}).catch(function(){});}
 }catch(e){}
})();
"""

def shell(title, kicker, crumb, body, active='home', src=''):
    nav = NAV.replace('id="nav-%s"' % active, 'id="nav-%s" class="on"' % active) if active else NAV
    src_html = ('<div class="src">原文出处：%s</div>' % src) if src else ''
    kicker_html = ('<div class="kicker">' + html.escape(kicker) + '</div>') if kicker else ''
    return ('<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">'
            '<meta name="google-site-verification" content="UQguJjVxWf3ZyXlSeh6_WrV0P_0QK9Rfj7qErKhIZS8">'
            '<link rel="icon" type="image/svg+xml" href="/mie.svg"><link rel="icon" href="/favicon.ico" sizes="any">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>' + html.escape(title) + ' · 咩都有小组</title><style>' + CSS + '</style></head><body>'
            + nav + '<main><div class="crumb">' + crumb + '</div>'
            + kicker_html + body + src_html + '</main>' + FOOT
            + '<script>' + JS + TRACK_JS + '</script></body></html>')

def write(name, content):
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
        f.write(content)

# 由内容模块调用
import catalog as catmod

SEC_CARDS_RE = re.compile(r'<!--SECTION_CARDS-->[\s\S]*?<!--/SECTION_CARDS-->')
PROJ_CARDS_RE = re.compile(r'<!--PROJECT_CARDS-->[\s\S]*?<!--/PROJECT_CARDS-->')
SEC_PROJS_RE = re.compile(r'<!--SECTION_PROJECTS-->[\s\S]*?<!--/SECTION_PROJECTS-->')


CARD_IMG_POS = {
    'p23': 'center 8%',
    'p05': 'center 8%',
    'p11': 'center 6%',
    'p08': 'center 8%',
    'p10': 'left center',
}


def _thumb_fig(thumb, pair=None, lang='zh', pos=''):
    t = thumb or ''
    if not t and pair:
        t = IMG_MAP.get((pair[0], pair[1]), '')
    if t:
        src = t if (lang != 'en' or t.startswith('/')) else '/' + t
        st = (' style="object-position:%s"' % html.escape(pos, quote=True)) if pos else ''
        return '<figure><img src="%s" loading="lazy" alt=""%s></figure>' % (html.escape(src, quote=True), st)
    return ''


SECTION_SHORT = {
    1: ('沙头村', 'Shatou Village'),
    2: ('左滩', 'Zuotan'),
    3: ('新美安', 'San Mei On'),
    4: ('发酵', 'Fermentation'),
    5: ('玩乐', 'Play'),
    6: ('蝴蝶', 'Butterfly'),
    7: ('其他', 'Others'),
}


def sec_short_label(S, lang='zh'):
    sid = int(S.get('id', 0))
    if lang == 'zh':
        return S.get('short_zh') or SECTION_SHORT.get(sid, (None, None))[0] or S.get('title', '')
    return (S.get('short_en') or SECTION_SHORT.get(sid, (None, None))[1]
            or S.get('title_en') or S.get('title', ''))


def home_section_order(sections):
    normal = [S for S in sections if not (int(S.get('id', 0)) == 7 or S.get('title') == '独立收录')]
    ind = [S for S in sections if int(S.get('id', 0)) == 7 or S.get('title') == '独立收录']
    normal.sort(key=lambda S: str(S.get('start') or ''), reverse=True)
    ind.sort(key=lambda S: int(S.get('id', 0)))
    return normal + ind


def section_chips_html(sections, lang='zh', i18n=None):
    i18n = i18n or {}
    items, panels = [], []
    for S in home_section_order(sections):
        sid = int(S['id'])
        title = S['title'] if lang == 'zh' else (S.get('title_en') or i18n.get(S['title'], S['title']))
        lead = S.get('lead', '') if lang == 'zh' else (S.get('lead_en') or i18n.get(S.get('lead', ''), S.get('lead', '')))
        short_t = sec_short_label(S, lang)
        cov = S.get('cover') or S.get('thumb', '')
        cov_src = cov
        if cov and lang == 'en' and not cov.startswith('/'):
            cov_src = '/' + cov
        rz = S.get('range_zh', '')
        rlabel = rz if lang == 'zh' else (S.get('range_en') or i18n.get(rz, rz) or rz)
        href = S['page'] if lang == 'zh' else '/en/' + S['page']
        go_txt = '进入板块详情 →' if lang == 'zh' else 'Enter section →'
        reset_txt = '显示全部项目' if lang == 'zh' else 'Show all projects'
        items.append(
            '<button type="button" class="sec-item" data-sec="%d" aria-expanded="false" aria-label="%s">'
            '<span class="sec-sq"><img src="%s" alt="%s"></span>'
            '<span class="sec-cap">%s</span>'
            '<span class="sec-tip" role="tooltip">'
            '<span class="tip-title">%s</span>%s</span></button>' % (
                sid, html.escape(title, quote=True), html.escape(cov_src, quote=True), html.escape(title, quote=True),
                html.escape(short_t), html.escape(title),
                ('<span class="tip-time">%s</span>' % html.escape(rlabel)) if rlabel else ''))
        kicker_html = ('<div class="sec-panel-kicker">%s</div>' % html.escape(rlabel)) if rlabel else ''
        panels.append(
            '<div class="sec-panel" data-sec="%d" hidden>'
            '<span class="sec-panel-fig"><img src="%s" alt="%s"></span>'
            '<div class="sec-panel-txt">%s'
            '<h3 class="sec-panel-title">%s</h3>%s'
            '<div class="sec-panel-actions"><a class="sec-go" href="%s">%s</a>'
            '<button type="button" class="sec-reset-btn" data-sec-reset>%s</button></div></div></div>' % (
                sid, html.escape(cov_src, quote=True), html.escape(title, quote=True),
                kicker_html, html.escape(title),
                ('<p class="sec-panel-lead">%s</p>' % html.escape(lead)) if lead else '',
                html.escape(href, quote=True), go_txt, reset_txt))
    return '<div class="sec-strip-wrap"><div class="sec-strip" id="sec-strip">%s</div><div class="sec-panels">%s</div></div>' % (
        ''.join(items), ''.join(panels))


def project_cards_inner(projs, lang='zh', i18n=None):
    i18n = i18n or {}
    out = []
    for P in projs:
        title = P['title'] if lang == 'zh' else i18n.get(P['title'], P.get('title_en') or P['title'])
        sec_t = P.get('section_title', '') if lang == 'zh' else (P.get('section_title_en') or i18n.get(P.get('section_title', ''), P.get('section_title', '')))
        cd = P.get('card_date', '')
        meta = (cd + ' · ' + sec_t) if cd and sec_t else (cd or sec_t)
        th = _thumb_fig(P.get('thumb', ''), None, lang, pos=CARD_IMG_POS.get(P.get('id', ''), ''))
        href = P.get('page', P['id'] + '.html')
        if lang == 'en':
            href = '/en/' + href
        sid = P.get('section_id') or (P['line'][0] if P.get('line') else '')
        out.append('<a class="proj-card" href="%s" data-section="%s">%s<div class="proj-card-body">'
                   '<div class="proj-meta">%s</div><h3>%s</h3></div></a>' % (
            html.escape(href, quote=True), html.escape(str(sid), quote=True), th, html.escape(meta), html.escape(title)))
    return '<div class="proj-list">%s</div>' % ''.join(out)


def build():
    import content_lines, content_projects, content_about, content_index
    cat = catmod.load_catalog()
    G = globals()
    G['catmod'] = catmod
    G['CATALOG'] = cat
    G['LINES'] = content_lines.LINES
    G['PROJECT_DATA'] = content_projects.PROJECTS
    sections = catmod.unified_sections(G['LINES'], cat)
    # compute per-section project counts and meta overrides
    all_projs = catmod.unified_projects(content_projects.PROJECTS, G['LINES'], cat, resolve_thumb=lambda a, i: IMG_MAP.get((a, i), ''))
    line_ov = {P['id']: P['line'] for P in all_projs}
    G['PROJECT_DATA'] = [dict(P, line=line_ov.get(P['id'], P['line'])) for P in content_projects.PROJECTS]
    for S in sections:
        sid = S['id']
        sec_ps = [p for p in all_projs if p['line'][0] == sid]
        S['projects_sorted'] = sec_ps
        meta = []
        has_time = False
        for k, v in S['meta']:
            if k == '时间':
                v = catmod.section_date_label(sid, cat, v)
                has_time = True
            elif k == '项目':
                v = '%d 个' % len(sec_ps)
            meta.append((k, v))
        if S.get('is_extra') and not has_time and S.get('start'):
            meta.insert(0, ('时间', catmod.fmt_range(S['start'], S.get('end', 'present'))))
            for i, (k, v) in enumerate(meta):
                if k == '项目':
                    meta[i] = ('项目', '%d 个' % len(sec_ps))
        S['meta_out'] = meta
        if not S.get('thumb') and S.get('hero'):
            S['thumb'] = IMG_MAP.get((S['hero'][0], S['hero'][1]), '')
        sd = cat.get('section_dates', {}).get(str(sid)) or {}
        if sd.get('start'):
            S['start'] = sd['start']
        if sd.get('end'):
            S['end'] = sd['end']
        default_zh_time = next((v for k, v in S['meta'] if k == '时间'), '')
        S['short_zh'] = S.get('short_zh') or (cat.get('extra_short') or {}).get(str(sid), {}).get('zh', '')
        S['short_en'] = S.get('short_en') or (cat.get('extra_short') or {}).get(str(sid), {}).get('en', '')
        S['range_zh'] = catmod.section_date_label(sid, cat, default_zh_time) or default_zh_time
        if S.get('start'):
            S['range_en'] = catmod.fmt_range(S['start'], S.get('end') or 'present', 'Present')
        else:
            S['range_en'] = ''
        cov_rel = 'assets/sec-covers/sec-%02d.jpg' % sid if not S.get('is_extra') else ''
        if cov_rel and os.path.exists(os.path.join(OUT, cov_rel.replace('/', os.sep))):
            S['cover'] = cov_rel
        else:
            S['cover'] = S.get('thumb', '')
    G['SECTIONS'] = sections
    G['SEC_BY_ID'] = {S['id']: S for S in sections}
    G['PROJECTS_ALL'] = all_projs
    G['TITLES'] = {P['id']: P['title'] for P in all_projs}
    content_index.build(G)
    content_lines.build(G)
    content_projects.build(G)
    build_extra_pages(G, all_projs, sections)
    content_about.build(G)
    apply_edits()
    refresh_zh_cards(OUT, sections, all_projs, cat)
    lib = sorted(set(IMG_MAP.values()))
    if cat.get('extra_sections') or cat.get('extra_projects'):
        for es in cat.get('extra_sections', []):
            if es.get('thumb'):
                lib.append(es['thumb'])
        for ep in cat.get('extra_projects', []):
            if ep.get('thumb'):
                lib.append(ep['thumb'])
    lib = sorted(set(lib))
    with open(os.path.join(OUT, 'image-library.json'), 'w', encoding='utf-8') as f:
        json.dump(lib, f, ensure_ascii=False, indent=0)
    import build_en
    mt, ma = build_en.build(OUT, sections=sections, all_projs=all_projs, cat=cat)
    merged_i18n = dict(build_en.TRANS)
    for k, v in (cat.get('i18n') or {}).items():
        if v:
            merged_i18n[k] = v
    cards_index = {
        'sections': [{
            'id': S['id'], 'page': S['page'],
            'title_zh': S['title'], 'title_en': (S.get('title_en') or merged_i18n.get(S['title'], S['title'])),
            'short_zh': sec_short_label(S, 'zh'), 'short_en': sec_short_label(S, 'en'),
            'lead_zh': S.get('lead', ''), 'lead_en': (S.get('lead_en') or merged_i18n.get(S.get('lead', ''), S.get('lead', ''))),
            'thumb': S.get('thumb', ''),
            'cover': S.get('cover', '') or S.get('thumb', ''),
            'range_zh': S.get('range_zh', ''),
            'range_en': S.get('range_en', ''),
            'start': S.get('start', ''),
            'end': S.get('end', ''),
        } for S in sections],
        'projects': [{
            'id': P['id'], 'page': P['id'] + '.html', 'section_id': P['line'][0],
            'section_title_zh': P.get('section_title', ''),
            'section_title_en': merged_i18n.get(P.get('section_title', ''), P.get('section_title', '')),
            'card_date': P.get('card_date', ''), 'sort_date': P.get('sort_date', ''),
            'title_zh': P['title'],
            'title_en': (P.get('title_en') if P.get('is_extra') and P.get('title_en') else merged_i18n.get(P['title'], P['title'])),
            'desc_zh': P.get('desc') or P.get('lead', ''),
            'desc_en': (P.get('desc_en') if P.get('is_extra') and P.get('desc_en') else merged_i18n.get(P.get('desc') or P.get('lead', ''), '')),
            'thumb': P.get('thumb', ''),
        } for P in all_projs],
    }
    with open(os.path.join(OUT, 'catalog-cards.json'), 'w', encoding='utf-8') as f:
        json.dump(cards_index, f, ensure_ascii=False)
    if mt or ma:
        print('WARNING missing EN translations:', len(mt), len(ma))
        for x in mt[:10]:
            print('  missing text:', x[:100])
    pages = [f for f in os.listdir(OUT) if f.endswith('.html') and f != 'admin.html' and f != '作品集梳理方案.html']
    print('generated:', len(pages), 'zh pages +', len(mt) >= 0 and len(os.listdir(os.path.join(OUT, 'en'))) or 0, 'en pages in', OUT)


def text_to_paras_py(txt):
    txt = (txt or '').strip()
    if not txt:
        return ''
    if '<' in txt:
        return txt
    paras = re.split(r'\n\s*\n', txt)
    return ''.join('<p>' + p.strip().replace('\n', '<br>') + '</p>' for p in paras if p.strip())


def build_extra_pages(g, all_projs, sections):
    for S in sections:
        if not S.get('is_extra'):
            continue
        parts = []
        if S.get('lead'):
            parts.append(g['p'](S['lead']))
        parts.append('<div class="meta">' + ''.join('<span><b>%s</b> %s</span>' % (k, html.escape(str(v))) for k, v in S.get('meta_out', [])) + '</div>')
        if S.get('thumb'):
            parts.append('<div class="hero">' + _thumb_fig(S['thumb']) + '</div>')
        if S.get('is_extra') and S.get('body_zh'):
            parts.append('<!--EXTRA_BODY--><div class="extra-body">' + text_to_paras_py(S['body_zh']) + '</div><!--/EXTRA_BODY-->')
        else:
            for idx, (hd, txt) in enumerate(S.get('overview', []), 1):
                if txt:
                    parts.append(g['h']('%02d / %s' % (idx, hd)))
                    parts.append(g['p'](txt))
        parts.append('<section class="sec-projects"><h2>收录项目</h2><!--SECTION_PROJECTS-->'
                     + project_cards_inner(S.get('projects_sorted', []))
                     + '<!--/SECTION_PROJECTS--></section>')
        crumb = '<a href="index.html">板块</a> / ' + html.escape(S['title'])
        write(S['page'], g['shell'](S['title'], '', crumb, ''.join(parts), active='home'))
    for P in [x for x in all_projs if x.get('is_extra')]:
        sid = P['line'][0]
        sec_page = 'line-%d.html' % sid
        sec_title = P.get('section_title', '')
        parts = []
        if P.get('lead'):
            parts.append('<p class="lead">%s</p>' % html.escape(P['lead']))
        if P.get('meta'):
            parts.append('<div class="meta">' + ''.join('<span><b>%s</b> %s</span>' % (html.escape(str(k)), html.escape(str(v))) for k, v in P['meta']) + '</div>')
        if P.get('thumb'):
            parts.append('<div class="hero">' + _thumb_fig(P['thumb']) + '</div>')
        if P.get('body_zh'):
            parts.append('<!--EXTRA_BODY--><div class="extra-body">' + text_to_paras_py(P['body_zh']) + '</div><!--/EXTRA_BODY-->')
        sibs = [x for x in all_projs if x['line'][0] == sid and x['id'] != P['id']][:4]
        if sibs:
            parts.append('<div class="related"><h3>相关项目</h3><ul>' + ''.join(
                '<li><a href="%s">%s</a></li>' % (x['id'] + '.html', html.escape(x['title'])) for x in sibs) + '</ul></div>')
        crumb = '<a href="index.html">项目</a> / <a href="%s">%s</a> / %s' % (sec_page, html.escape(sec_title), html.escape(P['title']))
        write(P['id'] + '.html', g['shell'](P['title'], '项目', crumb, ''.join(parts), active='home'))


def refresh_zh_cards(out_dir, sections, all_projs, cat):
    # homepage section chips + all projects
    hp = os.path.join(out_dir, 'index.html')
    if os.path.exists(hp):
        doc = open(hp, encoding='utf-8').read()
        doc = SEC_CARDS_RE.sub(lambda m: '<!--SECTION_CARDS-->' + section_chips_html(sections, 'zh') + '<!--/SECTION_CARDS-->', doc, count=1)
        doc = PROJ_CARDS_RE.sub(lambda m: '<!--PROJECT_CARDS-->' + project_cards_inner(all_projs, 'zh') + '<!--/PROJECT_CARDS-->', doc, count=1)
        write('index.html', doc)
    for S in sections:
        sp = os.path.join(out_dir, S['page'])
        if not os.path.exists(sp):
            continue
        doc = open(sp, encoding='utf-8').read()
        block = '<!--SECTION_PROJECTS-->' + project_cards_inner(S.get('projects_sorted', []), 'zh') + '<!--/SECTION_PROJECTS-->'
        doc = SEC_PROJS_RE.sub(lambda m: block, doc, count=1)
        doc = re.sub(r'<section class="sec-projects"[^>]*>',
                     '<section class="sec-projects" data-sec-id="%d">' % S['id'], doc, count=1)
        doc = re.sub(r'(<span><b>项目</b>)\s*\d+\s*个(</span>)',
                     lambda m: m.group(1) + str(len(S.get('projects_sorted', []))) + ' 个' + m.group(2), doc, count=1)
        write(S['page'], doc)
    # Project page breadcrumb section links always follow current section assignment
    sec_by_id = {S['id']: S for S in sections}
    for P in all_projs:
        sid = P.get('section_id') or P['line'][0]
        S = sec_by_id.get(int(sid))
        if not S:
            continue
        pp = os.path.join(out_dir, P.get('page') or (P['id'] + '.html'))
        if not os.path.exists(pp):
            continue
        doc = open(pp, encoding='utf-8').read()
        new_doc = re.sub(
            r'(<div class="crumb">[\s\S]*?<a href=")line-\d+\.html(">)[^<]*(</a>)',
            lambda m: m.group(1) + 'line-%d.html' % S['id'] + m.group(2) + html.escape(S['title']) + m.group(3),
            doc, count=1)
        if new_doc != doc:
            write(os.path.basename(pp), new_doc)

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
