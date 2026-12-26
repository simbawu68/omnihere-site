# 咩都有小组 · Omni-here Art Group

纯静态中文作品集站点（Cloudflare Pages 直接托管仓库根目录，构建命令为空、输出目录 `/`）。

- 线上页面：`index.html`、`line-1.html` ~ `line-6.html`、`p01.html` ~ `p24.html`、`about.html`
- 后台编辑：`admin.html`（直接改页面文字/图片、上传新图到 `assets/uploads/`，一次 Git commit 发布）
  - 后台保存时同时写入 HTML 与 `.build/data/edits/<页面>.json`
- 生成器：`.build/scripts/build_portfolio.py`（修改内容脚本后运行即可重新生成 32 个 HTML，并自动合并 `edits` 中后台做过的修改）
- 后台接口：`functions/api/[[path]].ts`（校验 Cloudflare Secrets `ADMIN_PASSWORD` 与 `GH_TOKEN`，代理 GitHub API）

## 英文版与一键切换
- 英文镜像页在 `en/` 目录下（`en/index.html`、`en/line-1.html`…`en/p24.html`、`en/about.html`），由 `.build/scripts/build_en.py` 在生成中文页后自动生成，右上角「中 / EN」可直接互跳当前页。
- 英文译文在 `.build/scripts/en_trans.py`（`TRANS` 与 `ALT_TRANS`）；「异方酿」相关译法参考 slw-simba 的 *Brewing in Different Places* 两篇译文。
- 后台 `admin.html` 左侧包含「英文 EN」页面分组，英文页的后台修改写入 `.build/data/edits/en/<页面>.json` 并同步保存 `en/<页面>.html`。
