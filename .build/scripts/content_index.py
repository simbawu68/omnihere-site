# -*- coding: utf-8 -*-
"""作品集首页"""


def build(g):
    parts = []
    sections = g['SECTIONS']
    all_projs = g['PROJECTS_ALL']
    parts.append('<!--SECTION_CARDS-->' + g['section_chips_html'](sections, 'zh') + '<!--/SECTION_CARDS-->')
    parts.append(g['h']('全部项目'))
    parts.append('<!--PROJECT_CARDS-->' + g['project_cards_inner'](all_projs, 'zh') + '<!--/PROJECT_CARDS-->')
    crumb = '项目'
    body = ''.join(parts)
    g['write']('index.html', g['shell']('咩都有小组', '', crumb, body, active='home'))
