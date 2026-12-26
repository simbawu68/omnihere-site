# -*- coding: utf-8 -*-
"""Generate English mirror pages under /en/ from the final Chinese HTML pages.

- Uses exact text-node + alt translation maps from en_trans.py
- Rewrites internal links to /en/... and asset src to /assets/...
- Applies admin edit overlays from .build/data/edits/en/<page>.json
- Injects the 中 / EN one-click switch into both Chinese and English nav bars
"""
import os, re, json, html
from html.parser import HTMLParser

try:
    from en_trans import TRANS, ALT_TRANS
except Exception:
    TRANS, ALT_TRANS = {}, {}

HAN = re.compile(r'[\u4e00-\u9fff]')
PAGES = (['index.html'] + ['line-%d.html' % i for i in range(1, 7)]
         + ['p%02d.html' % i for i in range(1, 25)] + ['about.html'])
TITLE_SUFFIX = ' · 咩都有小组作品集'
EN_TITLE_SUFFIX = ' · Omni-here Art Group'


def en_href_for(base):
    return '/en/' if base == 'index.html' else '/en/' + base[:-5]


def zh_href_for(base):
    return '/' if base == 'index.html' else '/' + base[:-5]


def switch_html(is_en, base):
    if is_en:
        return ('<span class="lang-sw"><a href="%s">中</a>'
                '<span>/</span><span>EN</span></span>' % zh_href_for(base))
    return ('<span class="lang-sw"><span>中</span><span>/</span>'
            '<a href="%s">EN</a></span>' % en_href_for(base))


def inject_switch(doc, sw, base=None):
    start = doc.find('<span class="lang-sw">')
    if start >= 0:
        close_nav = doc.find('</nav>', start)
        if close_nav >= 0:
            doc = doc[:start] + doc[close_nav:]
    idx = doc.find('</nav>')
    if idx < 0:
        return doc
    return doc[:idx] + sw + doc[idx:]


class EnRenderer(HTMLParser):
    def __init__(self, base_name):
        super().__init__(convert_charrefs=True)
        self.base_name = base_name
        self.out = []
        self.skip = 0          # inside style / script
        self.in_title = False
        self.title_buf = []
        self.missing_text = []
        self.missing_alt = []

    def handle_decl(self, decl):
        self.out.append('<!%s>' % decl)

    def handle_comment(self, data):
        self.out.append('<!--%s-->' % data)

    def handle_starttag(self, tag, attrs):
        self._tag(tag, attrs, close=False)

    def handle_startendtag(self, tag, attrs):
        self._tag(tag, attrs, close=True)

    def _tag(self, tag, attrs, close=False):
        if tag in ('style', 'script'):
            self.skip += 1
        if tag == 'title':
            self.in_title = True
            self.title_buf = []
        out_attrs = []
        for k, v in attrs:
            if v is None:
                out_attrs.append(' %s' % k)
                continue
            if tag == 'html' and k == 'lang':
                v = 'en'
            elif k == 'alt' and HAN.search(v):
                if v in ALT_TRANS:
                    v = ALT_TRANS[v]
                elif v in TRANS:
                    v = TRANS[v]
                else:
                    self.missing_alt.append(v)
            elif k == 'href' and v:
                if v in PAGES:
                    v = en_href_for(v)
                elif v == 'admin.html':
                    v = '/admin'
            elif k == 'src' and v.startswith('assets/'):
                v = '/' + v
            out_attrs.append(' %s="%s"' % (k, html.escape(v, quote=True)))
        self.out.append('<%s%s%s>' % (tag, ''.join(out_attrs), '/' if close else ''))

    def handle_endtag(self, tag):
        if tag in ('style', 'script') and self.skip:
            self.skip -= 1
        if tag == 'title':
            self.in_title = False
            raw = ''.join(self.title_buf)
            if raw.endswith(TITLE_SUFFIX):
                base = raw[:-len(TITLE_SUFFIX)]
                en_base = TRANS.get(base, base)
            else:
                en_base = TRANS.get(raw, raw)
            self.out.append(html.escape(en_base, quote=False) + EN_TITLE_SUFFIX)
        self.out.append('</%s>' % tag)

    def handle_data(self, data):
        if self.in_title:
            self.title_buf.append(data)
            return
        if self.skip or not data.strip():
            if self.skip:
                self.out.append(data)
            else:
                self.out.append(data)
            return
        key = data.strip()
        if key in TRANS:
            lead = data[:len(data) - len(data.lstrip())]
            tail = data[len(data.rstrip()):]
            self.out.append(html.escape(lead + TRANS[key] + tail, quote=False))
        elif HAN.search(key):
            self.missing_text.append(key)
            self.out.append(html.escape(data, quote=False))
        else:
            self.out.append(html.escape(data, quote=False))


def render_en_page(zh_doc, base_name):
    r = EnRenderer(base_name)
    r.feed(zh_doc)
    r.close()
    doc = ''.join(r.out)
    doc = inject_switch(doc, switch_html(True, base_name))
    # apply admin edits saved from English pages
    edir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                        'data', 'edits', 'en')
    efile = os.path.join(edir, base_name[:-5] + '.json')
    if os.path.exists(efile):
        try:
            d = json.load(open(efile, encoding='utf-8'))
            if d.get('main') is not None:
                doc = re.sub(r'<main>[\s\S]*?</main>',
                             lambda m: '<main>' + d['main'] + '</main>', doc, count=1)
            if d.get('title'):
                t = html.escape(d['title'])
                doc = re.sub(r'<title>[\s\S]*?</title>', lambda m: '<title>' + t + '</title>', doc, count=1)
        except Exception:
            pass
    return doc, r.missing_text, r.missing_alt


def build(out_dir):
    en_dir = os.path.join(out_dir, 'en')
    os.makedirs(en_dir, exist_ok=True)
    all_missing_t, all_missing_a = [], []
    for base in PAGES:
        p = os.path.join(out_dir, base)
        if not os.path.exists(p):
            continue
        zh = open(p, encoding='utf-8').read()
        zh_with_sw = inject_switch(zh, switch_html(False, base))
        if zh_with_sw != zh:
            open(p, 'w', encoding='utf-8').write(zh_with_sw)
        en_doc, mt, ma = render_en_page(zh, base)
        open(os.path.join(en_dir, base), 'w', encoding='utf-8').write(en_doc)
        all_missing_t.extend(mt)
        all_missing_a.extend(ma)
    return sorted(set(all_missing_t)), sorted(set(all_missing_a))


if __name__ == '__main__':
    HERE = os.path.dirname(os.path.abspath(__file__))
    OUT = os.path.dirname(os.path.dirname(HERE))
    mt, ma = build(OUT)
    print('en pages built:', len(PAGES), 'missing text keys:', len(mt), 'missing alts:', len(ma))
