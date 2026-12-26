# -*- coding: utf-8 -*-
"""Catalog data shared by generator and admin: section dates, dynamic sections/projects, card builders."""
import os, json, html

HERE = os.path.dirname(os.path.abspath(__file__))
BUILD_DIR = os.path.dirname(HERE)
CAT_FILE = os.path.join(BUILD_DIR, 'data', 'catalog.json')

# Sortable start/primary dates (YYYY-MM-DD) for the 24 base projects; newest first on homepage
PROJECT_SORT_DATES = {
    'p01': '2024-04-01', 'p02': '2024-03-23', 'p03': '2024-06-05', 'p04': '2025-01-15',
    'p05': '2025-08-09', 'p06': '2025-01-17', 'p07': '2025-05-05', 'p08': '2025-05-24',
    'p09': '2025-06-07', 'p10': '2025-05-22', 'p11': '2025-10-02', 'p12': '2025-12-20',
    'p13': '2026-02-15', 'p14': '2026-07-06', 'p15': '2026-08-29', 'p16': '2026-09-19',
    'p17': '2026-10-20', 'p18': '2026-08-29', 'p19': '2026-12-06', 'p20': '2025-08-23',
    'p21': '2026-01-09', 'p22': '2026-09-19', 'p23': '2026-09-28', 'p24': '2026-05-25',
}

# Compact date labels shown on project cards (before the section title)
PROJECT_CARD_DATES = {
    'p01': '2024.4', 'p02': '2024.3', 'p03': '2024.6', 'p04': '2025.1',
    'p05': '2025.8', 'p06': '2025.1', 'p07': '2025.5', 'p08': '2025.5',
    'p09': '2025.6', 'p10': '2025.5—8', 'p11': '2025.10', 'p12': '2025.12',
    'p13': '2026.2—3', 'p14': '2026.7', 'p15': '2026.8', 'p16': '2026.9',
    'p17': '2026.10', 'p18': '2026.8—10', 'p19': '2026.12', 'p20': '2025.8',
    'p21': '2026.1', 'p22': '2026.9', 'p23': '2026.9', 'p24': '2026.5',
}


def load_catalog():
    if os.path.exists(CAT_FILE):
        try:
            return json.load(open(CAT_FILE, encoding='utf-8'))
        except Exception:
            pass
    return {'section_dates': {}, 'extra_sections': [], 'extra_projects': [], 'i18n': {}}


def save_catalog(cat):
    os.makedirs(os.path.dirname(CAT_FILE), exist_ok=True)
    with open(CAT_FILE, 'w', encoding='utf-8') as f:
        json.dump(cat, f, ensure_ascii=False, indent=2)


def fmt_month(m):
    # '2024-03' or '2024.3' -> '2024.3'
    s = str(m).strip().replace('-', '.')
    parts = s.split('.')
    if len(parts) >= 2 and parts[1].isdigit():
        return '%s.%d' % (parts[0], int(parts[1]))
    return s


def fmt_date(iso):
    # '2026-12-06' -> '2026.12.6'
    s = str(iso).strip()
    parts = s.replace('/', '-').split('-')
    if len(parts) >= 3 and parts[1].isdigit() and parts[2].isdigit():
        return '%s.%d.%d' % (parts[0], int(parts[1]), int(parts[2]))
    return s


def fmt_range(start, end, present_label='至今'):
    a = fmt_month(start)
    if str(end).lower() == 'present' or end == '':
        return a + '—' + present_label
    b = fmt_month(end)
    if a == b:
        return a
    ya, yb = a.split('.')[0], b.split('.')[0]
    if ya == yb and '.' in b:
        b = b.split('.')[1]
    return a + '—' + b


def section_date_label(sec_id, cat, default_label=''):
    sd = cat.get('section_dates', {}).get(str(sec_id))
    if sd:
        return fmt_range(sd.get('start', ''), sd.get('end', 'present'))
    return default_label


def default_sec_thumb(L):
    return L['hero']


def unified_sections(base_lines, cat):
    secs = []
    for L in base_lines:
        d = dict(L)
        d['page'] = 'line-%d.html' % L['id']
        d['is_extra'] = False
        d['thumb'] = cat.get('img_paths', {}).get(str(L['id']), '')
        secs.append(d)
    for es in cat.get('extra_sections', []):
        meta = []
        if es.get('start'):
            meta.append(('时间', fmt_range(es['start'], es.get('end', 'present'))))
        if es.get('place'):
            meta.append(('地点', es['place']))
        meta.append(('项目', '0 个'))
        thumb = es.get('thumb', '')
        d = dict(
            id=int(es['id']), title=es['title_zh'], title_en=es.get('title_en') or es['title_zh'],
            lead=es.get('lead_zh', ''), lead_en=es.get('lead_en') or es.get('lead_zh', ''),
            meta=meta, hero_thumb=thumb, thumb=thumb, page='line-%s.html' % es['id'],
            overview=[], body_zh=es.get('body_zh', '') or es.get('overview_zh', ''), body_en=es.get('body_en', ''),
            projects=[], related=[], is_extra=True, start=es.get('start', ''), end=es.get('end', 'present'),
        )
        secs.append(d)
    return secs


def unified_projects(base_projects, base_lines, cat, resolve_thumb=None):
    sec_titles = {L['id']: L['title'] for L in base_lines}
    sec_titles.update({int(es['id']): es['title_zh'] for es in cat.get('extra_sections', [])})
    # Section membership overrides edited from the admin UI (pid -> section_id).
    # Every consumer (home cards/filter, section pages, project crumbs) derives from section_id here.
    ps_ov = cat.get('project_sections') or {}
    out = []
    for P in base_projects:
        d = dict(P)
        sid = int(ps_ov.get(str(P['id']), P['line'][0]))
        sec_t = sec_titles.get(sid, P['line'][1])
        d['desc'] = P['lead']
        d['page'] = P['id'] + '.html'
        d['section_id'] = sid
        d['line'] = (sid, sec_t)
        d['sort_date'] = PROJECT_SORT_DATES.get(P['id'], '2024-01-01')
        d['card_date'] = PROJECT_CARD_DATES.get(P['id'], '')
        d['section_title'] = sec_t
        d['thumb'] = resolve_thumb(P['hero'][0], P['hero'][1]) if resolve_thumb else ''
        d['is_extra'] = False
        out.append(d)
    for ep in cat.get('extra_projects', []):
        sid = int(ps_ov.get(str(ep['id']), ep.get('section_id', 1)))
        thumb = ep.get('thumb', '')
        d = dict(
            id=ep['id'], section_id=sid, title=ep['title_zh'], title_en=ep.get('title_en') or ep['title_zh'],
            desc=ep.get('desc_zh', ''), desc_en=ep.get('desc_en') or ep.get('desc_zh', ''),
            lead=ep.get('desc_zh', ''), meta=[('时间', fmt_date(ep.get('date', '')))],
            line=(sid, sec_titles.get(sid, '')), page=ep['id'] + '.html',
            thumb=thumb, hero_thumb=thumb, sort_date=ep.get('date', '2024-01-01'),
            card_date=fmt_date(ep.get('date', '')), section_title=sec_titles.get(sid, ''),
            blocks=ep.get('blocks_zh') or [], body_zh=ep.get('body_zh', ''), body_en=ep.get('body_en', ''),
            related=[], is_extra=True, date_iso=ep.get('date', ''),
        )
        out.append(d)
    out.sort(key=lambda x: (x.get('sort_date', ''), x['id']), reverse=True)
    return out


def card_html(g_img, title, desc, meta, href, thumb, thumb_pair=None):
    if thumb_pair:
        th = g_img(thumb_pair[0], thumb_pair[1])
    elif thumb:
        src = thumb if thumb.startswith('/') else thumb
        th = '<figure><img src="%s" loading="lazy" alt=""></figure>' % html.escape(src, quote=True)
    else:
        th = ''
    return ('<a class="proj-card" href="%s">%s<div class="proj-card-body">'
            '<div class="proj-meta">%s</div><h3>%s</h3><p>%s</p>'
            '<span class="more">进入项目 →</span></div></a>') % (
        html.escape(href, quote=True), th, html.escape(meta), html.escape(title), html.escape(desc))
