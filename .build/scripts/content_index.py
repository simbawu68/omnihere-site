# -*- coding: utf-8 -*-
"""作品集首页"""


def build(g):
    parts = []
    sections = g['SECTIONS']
    all_projs = g['PROJECTS_ALL']
    parts.append('<!--SECTION_CARDS-->' + g['section_chips_html'](sections, 'zh') + '<!--/SECTION_CARDS-->')
    parts.append('<div class="proj-toolbar"><h2 id="proj-list-heading">全部项目</h2>'
                 '<button type="button" class="proj-reset" id="proj-reset" hidden>显示全部项目</button></div>')
    parts.append('<!--PROJECT_CARDS-->' + g['project_cards_inner'](all_projs, 'zh') + '<!--/PROJECT_CARDS-->')
    crumb = '板块'
    body = ''.join(parts)
    doc = g['shell']('咩都有小组', '', crumb, body, active='home')
    doc = doc.replace('<body>', '<body class="home-page">', 1)
    g['write']('index.html', doc)
