# gbacrossborder.com

Greater Bay Area cross-border transfer site — English / 中文 / Русский.

## Live

- Production: https://gbacrossborder.com (apex, 301 from www)
- Hosting: Cloudflare Pages project `gbacrossborder` (account `ed8d3161c3abaf3ae6926c850e6e63ee`)
- Edge: Cloudflare zone `e69b700ff950be13db0e69b5d210addd` (proxied CNAME apex + www → gbacrossborder.pages.dev)

## Repo layout

- `index.html` … not stored here; the single-file source lives on the build machine and is published as `gbacrossborder-deploy.zip`
- `gen_ci.py` — expands the single file into 155 static pages (+ `assets/app.css`, `assets/app.js`, 150-URL sitemap)
- `site/` — generated output (the deployable)
- `gh-pages` branch — mirror of `site/`

## Rebuild & deploy

```
curl -fsSL "https://aka.doubaocdn.com/s/4db0O4so8G" -o pkg.zip && unzip -o -q pkg.zip -d src
python3 gen_ci.py src/index.html site
npx wrangler pages deploy site --project-name=gbacrossborder --branch=main
```

## Rules baked into the site

- Price anchor HKD airport ⇄ Shenzhen: RMB 800 / HKD 930 / USD 120; 1 RMB = 1.1625 HKD, 1 USD = 6.66 RMB
- 100% prepaid online (PayPal / WeChat / Alipay); no cash in car
- 120 min free waiting on airport pickup; night surcharge 22–24 +100 / 00–05 +200 / 05–07 +100
- Cancellation: ≥48h full refund, 24–48h 50%, <24h none, no-show full charge
- Vehicle shown by booked seat count; driver + plate confirmed one day before travel
