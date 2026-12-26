# -*- coding: utf-8 -*-
"""Generate 640x640 square section covers for homepage section strip.

Crops are hand-picked focal boxes on representative photos/graphics of each section
so icons show a clear subject instead of a whole poster shrunk to tiny lines.
Requires Pillow only to regenerate; build_portfolio.py just references the outputs.
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
OUT_DIR = os.path.join(ROOT, 'assets', 'sec-covers')

COVERS = {
    1: ('assets/articles/a03/img_09.jpg', 0.48, 0.55, 1.0),   # 沙头版画工作坊现场
    2: ('assets/articles/a09/img_35.png', 0.50, 0.40, 0.85),   # 左滩江边蓝色布行为
    3: ('assets/articles/a19/img_09.jpg', 0.50, 0.46, 0.80),   # 新美安垂直村落楼宇
    4: ('assets/articles/a26/img_01.jpg', 0.58, 0.44, 0.62),   # 发酵酒瓶插画海报
    5: ('assets/articles/a18/img_09.jpg', 0.50, 0.36, 0.82),   # 阳江公园鼓聚小孩
    6: ('assets/articles/a32/img_37.png', 0.38, 0.50, 1.00),   # 蝴蝶马赛克特写
    7: ('assets/articles/a25/img_14.jpg', 0.52, 0.50, 0.85),   # 春日星茶包装
}


def sqbox(w, h, cx, cy, size_frac):
    s = min(w, h) * size_frac
    x0 = max(0, min(w - s, cx * w - s / 2))
    y0 = max(0, min(h - s, cy * h - s / 2))
    return (int(round(x0)), int(round(y0)), int(round(x0 + s)), int(round(y0 + s)))


def main():
    from PIL import Image
    os.makedirs(OUT_DIR, exist_ok=True)
    for sid, (src, cx, cy, sf) in sorted(COVERS.items()):
        p = os.path.join(ROOT, src.replace('/', os.sep))
        im = Image.open(p).convert('RGB')
        crop = im.crop(sqbox(im.size[0], im.size[1], cx, cy, sf)).resize((640, 640), Image.LANCZOS)
        out = os.path.join(OUT_DIR, 'sec-%02d.jpg' % sid)
        crop.save(out, quality=90, optimize=True)
        print('saved', out, os.path.getsize(out))


if __name__ == '__main__':
    main()
