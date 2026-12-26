# -*- coding: utf-8 -*-
"""作品集首页"""

def build(g):
    parts = []
    parts.append(g['p']('我们是「咩都有小组」（Omni-here Art Group），一个流动于粤港澳大湾区的艺术小组。我们的日常，是在珠三角一带的具体生活中，琢磨「社区」怎么自然而然地长出来，人们又是怎么在「一起玩」中成为朋友的。'))
    parts.append(g['p']('2023 年 12 月于广州美术学院组建起，以佛山顺德均安沙头社区为圆心，研究辐射周边地区；在顺德沙头、左滩、中国澳门新美安与广州、阳江、杭州等地，以艺术驻地的形式重返熟人社会，围绕居民「怎么玩」进行参与式观察，用一种轻松的姿态探索与理解周遭。'))
    parts.append('<div class="hero">' + g['img']('a18',19,'咩都有小组成员（左起）：刘婷欣、魏蓝、李润坚、何毅婷') + '</div>')
    parts.append(g['h']('作品主线'))
    parts.append(g['p']('六条主线，按驻地计划与创作脉络组织。每条主线先有一页总述，点进卡片是具体的项目。'))
    cards = []
    for L in g['LINES']:
        thumb = L['hero']
        cards.append('<a class="line-card" href="line-%d.html">%s<div class="line-card-body">'
                     '<div class="num">主线 %02d · %s</div><h3>%s</h3><p>%s</p></div></a>' % (
            L['id'], g['img'](thumb[0], thumb[1]), L['id'],
            g['html'].escape(L['meta'][0][1]), g['html'].escape(L['title']),
            g['html'].escape(L['lead'][:88] + ('…' if len(L['lead']) > 88 else ''))))
    parts.append('<div class="line-list">%s</div>' % ''.join(cards))
    parts.append(g['h']('独立收录'))
    parts.append(g['card']('「春日星茶」茶包装设计',
        '今年 3 月受邀为扬州孤独症儿童家庭、残障儿童家庭、残障成年人群与爱心志愿者共同采摘分制的春季茶设计包装；300 盒义卖售罄。',
        '2026.5.25 · 委托设计', 'p24.html', ('a25',1)))
    parts.append('<div class="related"><h3>关于小组</h3><ul>'
                 '<li><a href="about.html">现有成员简介（6 人）与小组简历</a></li>'
                 '<li><a href="line-1.html">从主线一开始阅读 →</a></li></ul></div>')
    crumb = '咩都有小组 · 作品集'
    body = ''.join(parts)
    g['write']('index.html', g['shell']('咩都有 · 作品集', '中文审看稿 · 2023—2026', crumb, body, active='home'))
