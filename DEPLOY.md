# gbacrossborder.com

粤港澳大湾区跨境包车三语站（EN / 中文 / Русский）。**部署走 Cloudflare Pages 直传，不经过本仓库。**

## 线上

- 生产：https://gbacrossborder.com（apex；www 301 到 apex；http 301 到 https）
- 宿主：Cloudflare Pages 项目 `gbacrossborder`（account `ed8d3161c3abaf3ae6926c850e6e63ee`）
- 边缘：Cloudflare zone `e69b700ff950be13db0e69b5d210addd`（apex + www 为 proxied CNAME → `gbacrossborder.pages.dev`）

## 唯一有效源

单文件 SPA：**`deploy/index.html`**，只存在于构建机（约 219 KB，含 OTA 覆盖层、三语文案、38 条点对点线路 + 6 档包天的价格数据）。仓库里没有它，也**不要**把某次导出的副本当作源。

- `gen_ci.py` 把它展开成 155 个静态页（38 个线路详情目录、`assets/app.css`、`assets/app.js`、`assets/favicon.svg`、150 URL 的 sitemap）

## 重建与部署

```
# 1) 构建机：展开静态页
rm -rf site_new && python3 gen_ci.py deploy/index.html site_new     # ✓ 155 files, cities=42, routes=38

# 2) 用账号级 API Key 调 /user/tokens，建一个只带 Pages 写权限的临时令牌
#    （权限组 8d28297797f24fb8a0c332fe0866ec89，资源 cloudflare.api.account.<account>）

# 3) 部署（必须先删 CNAME，避免上传时带入自定义域配置）
rm -f site_new/CNAME
CLOUDFLARE_API_TOKEN=<临时令牌> CLOUDFLARE_ACCOUNT_ID=ed8d3161c3abaf3ae6926c850e6e63ee \
  npx wrangler@4 pages deploy site_new --project-name=gbacrossborder --branch=main --commit-dirty=true

# 4) 立刻删除临时令牌（DELETE /user/tokens/{id}）
```

## 验证

- `https://gbacrossborder.com/en/`、`/zh/`、`/ru/`、`/en/routes/` 应全部 200
- 抽查 `assets/app.js` 里的数据是否已是新价（页面价格由 JS 渲染，静态 HTML 里看不到）
- 桌面端与移动端各看一次首屏

## 回滚

Cloudflare Pages 每次部署都保留版本：Dashboard → Deployments → 选旧版本 Rollback。比从仓库恢复更快、更准。

## 仓库现状（重要）

- `site/`：2026-12 旧导出快照剩下的页面文件（`index.html`、`404.html`、`assets/`、`robots.txt`、`sitemap.xml`、`site/CNAME` 均已删除，自 2027-01-01 起无入口页）。仅作历史参考，**不可部署**。
- `.github/workflows/publish.yml`：已删除。2026-12 的 GitHub Pages 自动开通路线（`GITHUB_TOKEN` 创建 pages 恒 403）已废弃。
- `gh-pages` 分支：仍在，仅历史，不用于发布。
- 本仓库**不存任何密钥**：不放账号级 API Key，也不放临时部署令牌。

## 现行对外口径（2027-01-01 起）

- 价格锚（整车、单程、含司机 / 燃油 / 路桥 / 跨境保险）：香港机场 → 深圳南山·福田·罗湖 RMB 850 / HKD 990；香港机场 ⇄ 香港市区 RMB 600；香港机场 → 珠海市区 RMB 1,400；香港 → 澳门 RMB 1,700；港深 8 小时包天 RMB 3,100
- 汇率：1 RMB = 1.1625 HKD，1 USD = 6.66 RMB
- 接机免费等候 120 分钟；夜间 22–24 +100 / 00–05 +200 / 05–07 +100
- 取消：≥48h 全退、24–48h 退 50%、<24h 不退、no-show 全额
- 100% 线上预付（PayPal / WeChat / Alipay），车费不给司机
- 车型只写实订座位数；司机与车牌在出发前一天告知
