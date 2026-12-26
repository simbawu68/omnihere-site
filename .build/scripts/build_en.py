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
TITLE_SUFFIX = ' · 咩都有小组'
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
                if v == 'admin.html':
                    v = '/admin'
                elif re.match(r'^(?:index|line-\d+|p\d+)\.html$', v):
                    v = en_href_for(v)
            elif k == 'href' and re.match(r'^/(?:index|line-\d+|p\d+)\.html$', v):
                v = '/en' + (v if v != '/index.html' else '/')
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
        m_cnt = re.match(r'^(\d+) 个$', key)
        m_sec = re.match(r'^板块 (\d+)$', key)
        m_cmeta = re.match(r'^(\d{4}\.\d+(?:\.\d+)?(?:[—–-][\d.]+)?) · (.+)$', key)
        lead = data[:len(data) - len(data.lstrip())]
        tail = data[len(data.rstrip()):]
        if key in TRANS:
            self.out.append(html.escape(lead + TRANS[key] + tail, quote=False))
        elif m_cnt:
            n = int(m_cnt.group(1))
            en = str(n) + (' project' if n == 1 else ' projects')
            self.out.append(html.escape(lead + en + tail, quote=False))
        elif m_sec:
            self.out.append(html.escape(lead + 'Section ' + m_sec.group(1) + tail, quote=False))
        elif m_cmeta and m_cmeta.group(2) in TRANS:
            self.out.append(html.escape(lead + m_cmeta.group(1) + ' · ' + TRANS[m_cmeta.group(2)] + tail, quote=False))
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


def build(out_dir, sections=None, all_projs=None, cat=None):
    import catalog as catmod
    cat = cat if cat is not None else catmod.load_catalog()
    extra_i18n = cat.get('i18n', {})
    for k, v in extra_i18n.items():
        if v:
            TRANS[k] = v
    # dynamic list of base zh pages present in out_dir
    zh_files = []
    for fn in os.listdir(out_dir):
        if fn == 'about.html' or re.match(r'^(?:index|line-\d+|p\d+)\.html$', fn):
            if os.path.isfile(os.path.join(out_dir, fn)):
                zh_files.append(fn)
    def sort_key(fn):
        if fn == 'index.html': return (0, 0)
        if fn.startswith('line-'): return (1, int(fn[5:-5]))
        if fn.startswith('p'): return (3, int(fn[1:-5]))
        return (4, 0)
    zh_files = sorted(set(zh_files), key=sort_key)
    en_dir = os.path.join(out_dir, 'en')
    os.makedirs(en_dir, exist_ok=True)
    all_missing_t, all_missing_a = [], []

    import build_portfolio as bp
    import content_about as ca
    merged_map = dict(TRANS)
    for k, v in extra_i18n.items():
        if v:
            merged_map[k] = v
    # section titles/desc for extras also in sections dicts
    if sections:
        for S in sections:
            if S.get('is_extra'):
                if S.get('title_en'): merged_map[S['title']] = S['title_en']
                if S.get('lead_en') and S.get('lead'): merged_map[S['lead']] = S['lead_en']
    if all_projs:
        for P in all_projs:
            if P.get('is_extra'):
                if P.get('title_en'): merged_map[P['title']] = P['title_en']
                if P.get('desc_en') and P.get('desc'): merged_map[P['desc']] = P['desc_en']

    sec_cards_re = re.compile(r'<!--SECTION_CARDS-->[\s\S]*?<!--/SECTION_CARDS-->')
    proj_cards_re = re.compile(r'<!--PROJECT_CARDS-->[\s\S]*?<!--/PROJECT_CARDS-->')
    sec_projs_re = re.compile(r'<!--SECTION_PROJECTS-->[\s\S]*?<!--/SECTION_PROJECTS-->')

    # extra section & project body translations on extra pages (not in base TRANS blocks)
    def apply_extra_body_translation(doc, base):
        if all_projs and base.startswith('p'):
            pid = base[:-5]
            ep = next((x for x in all_projs if x['id'] == pid and x.get('is_extra')), None)
            if ep is not None and ep.get('body_en'):
                # replace body between hero and related if body_en provided
                return doc
        return doc

    for base in zh_files:
        p = os.path.join(out_dir, base)
        zh = open(p, encoding='utf-8').read()
        zh_with_sw = inject_switch(zh, switch_html(False, base))
        if zh_with_sw != zh:
            open(p, 'w', encoding='utf-8').write(zh_with_sw)
        en_doc, _, _ = render_en_page(zh, base)
        # apply extra section/project English body draft if provided (unless visual edit overlay exists)
        extra_body_en = None
        if sections and base.startswith('line-'):
            sid = int(base[5:-5])
            es = next((x for x in cat.get('extra_sections', []) if int(x['id']) == sid), None)
            if es is not None and es.get('body_en'):
                extra_body_en = es['body_en']
        if all_projs and base.startswith('p'):
            ep = next((x for x in all_projs if x['id'] == base[:-5] and x.get('is_extra')), None)
            if ep is not None and ep.get('body_en'):
                extra_body_en = ep['body_en']
        if extra_body_en:
            edir2 = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data', 'edits', 'en')
            if not os.path.exists(os.path.join(edir2, base[:-5] + '.json')):
                body_html_en = extra_body_en if '<' in extra_body_en else ''.join('<p>%s</p>' % html.escape(p.strip()).replace('\n', '<br>') for p in re.split(r'\n\s*\n', extra_body_en) if p.strip())
                b_html = '<!--EXTRA_BODY--><div class="extra-body">' + body_html_en + '</div><!--/EXTRA_BODY-->'
                en_doc = re.sub(r'<!--EXTRA_BODY-->[\s\S]*?<!--/EXTRA_BODY-->', lambda m: b_html, en_doc, count=1)
        # replace CV table with English version that mirrors <strong> name emphasis
        if base == 'about.html':
            edir_about = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'data', 'edits', 'en', 'about.json')
            if not os.path.exists(edir_about):
                en_doc = re.sub(r'<table>[\s\S]*?</table>',
                                lambda m: ca.cv_table_html(merged_map, 'en'), en_doc, count=1)
        # refresh catalog-driven card blocks in English
        if sections:
            if base == 'index.html':
                en_doc = sec_cards_re.sub(
                    lambda m: '<!--SECTION_CARDS-->' + bp.section_chips_html(sections, 'en', merged_map) + '<!--/SECTION_CARDS-->',
                    en_doc, count=1)
                en_doc = proj_cards_re.sub(lambda m: '<!--PROJECT_CARDS-->' + bp.project_cards_inner(all_projs or [], 'en', merged_map) + '<!--/PROJECT_CARDS-->', en_doc, count=1)
            elif base.startswith('line-'):
                S = next((x for x in sections if x['page'] == base), None)
                if S is not None:
                    en_doc = sec_projs_re.sub(lambda m: '<!--SECTION_PROJECTS-->' + bp.project_cards_inner(S.get('projects_sorted') or [], 'en', merged_map) + '<!--/SECTION_PROJECTS-->', en_doc, count=1)
        open(os.path.join(en_dir, base), 'w', encoding='utf-8').write(en_doc)
        rchk = EnRenderer(base)
        rchk.feed(en_doc)
        rchk.close()
        all_missing_t.extend(rchk.missing_text)
        all_missing_a.extend(rchk.missing_alt)
    return sorted(set(all_missing_t)), sorted(set(all_missing_a))


if __name__ == '__main__':
    HERE = os.path.dirname(os.path.abspath(__file__))
    OUT = os.path.dirname(os.path.dirname(HERE))
    mt, ma = build(OUT)
    print('en pages built:', len(PAGES), 'missing text keys:', len(mt), 'missing alts:', len(ma))
