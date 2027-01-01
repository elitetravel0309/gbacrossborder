# gbacrossborder.com（文档仓库）

线上站点的文档留底。**部署不经过 GitHub**，流程见 [DEPLOY.md](DEPLOY.md)。

## 目录

| 路径 | 说明 |
| --- | --- |
| `DEPLOY.md` | 现行部署流程、验证、回滚与对外口径 |
| `gen_ci.py` | 单文件 → 155 静态页的展开器（历史版本，最新版在构建机） |
| `site/` | 2026-12 旧导出快照的残余页面文件（入口页、assets、CNAME 已删），**不可部署** |
| `BUILD.txt` | 上次导出统计 |

已清理：`.github/workflows/publish.yml`（废弃的 GH Pages 路线）、`site/CNAME`（会打乱 Pages 自定义域）。`gh-pages` 分支仅历史保留。

## 为什么源文件不在这里

`deploy/index.html`（约 219 KB 单文件 SPA）整份替换，入库价值低、diff 无意义。回滚靠 **Cloudflare Pages 部署历史**（每个版本都在）+ 构建机改前快照（`deploy/index.before_*.html`），比从仓库恢复快。
