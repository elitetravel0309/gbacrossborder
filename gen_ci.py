#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 deploy/index.html 展开成静态多页站（无浏览器依赖）。输入 src/index.html，输出 site/"""
import os, re, sys, html as H, shutil

SRC = sys.argv[1] if len(sys.argv) > 1 else 'src/index.html'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'site'
DOMAIN = 'https://gbacrossborder.com'
LANGS = ['en', 'zh', 'ru']
PAGES = ['routes', 'services', 'pricing', 'charter', 'fleet', 'about', 'contact',
         'licences', 'terms', 'refunds', 'privacy']

s = open(SRC, encoding='utf-8').read()
css = s.split('<style>', 1)[1].split('</style>', 1)[0]
js = list(re.finditer(r'<script>(.*?)</script>\s*</body>', s, re.S))[-1].group(1)
m = re.search(r'<script type="application/ld\+json">(.*?)</script>', s, re.S)
ld = m.group(1).strip() if m else ''

CITY = {}
for k, zh, en, ru in re.findall(r"([A-Z][A-Z_0-9]*):\{zh:'(.*?)',en:'(.*?)',ru:'(.*?)'\}", s):
    CITY[k] = {'zh': zh, 'en': en, 'ru': ru}
ROUTES = re.findall(r"\{id:'([a-z0-9\-]+)',from:'([A-Z_0-9]+)',to:'([A-Z_0-9]+)',rmb:(\d+),dur:(\d+)", s)
assert len(ROUTES) == 38, len(ROUTES)

LBL = {
 'routes':   {'en': 'Routes and rates', 'zh': '路线与价格', 'ru': 'Маршруты и цены'},
 'services': {'en': 'Services', 'zh': '服务', 'ru': 'Услуги'},
 'pricing':  {'en': "What's included", 'zh': '费用规则', 'ru': 'Что входит'},
 'charter':  {'en': 'Charter and hourly hire', 'zh': '包天与时租', 'ru': 'Аренда и почасовая'},
 'fleet':    {'en': 'Fleet', 'zh': '车队', 'ru': 'Автопарк'},
 'about':    {'en': 'About us', 'zh': '关于我们', 'ru': 'О нас'},
 'contact':  {'en': 'Contact', 'zh': '联系', 'ru': 'Контакты'},
 'licences': {'en': 'Licences and compliance', 'zh': '资质与合规', 'ru': 'Лицензии и соответствие'},
 'terms':    {'en': 'Terms of service', 'zh': '服务条款', 'ru': 'Условия обслуживания'},
 'refunds':  {'en': 'Cancellation and refunds', 'zh': '取消与退款', 'ru': 'Отмена и возврат'},
 'privacy':  {'en': 'Privacy policy', 'zh': '隐私政策', 'ru': 'Политика конфиденциальности'},
}
HOME_T = {
 'en': 'Greater Bay Area Cross-Border Transfers - Hong Kong Airport, Shenzhen, Macau, Guangzhou | China Wonder Cars',
 'zh': '粤港澳跨境包车 · 香港机场 ⇄ 深圳 / 广州 / 澳门 | China Wonder Cars',
 'ru': 'Трансферы через границу Большого залива - Гонконг, Шэньчжэнь, Макао, Гуанчжоу | China Wonder Cars',
}
HOME_D = {
 'en': 'Private chauffeur transfers and day charters across the Greater Bay Area. Dual-plate vehicles, one inclusive price covering fuel, tolls and cross-border insurance. WhatsApp +86 153 4772 3823.',
 'zh': '粤港澳大湾区跨境专车与包车：香港、深圳、澳门、广州及珠三角城市点对点接送。整包价含车、司机、燃油、路桥与跨境保险。WhatsApp +86 153 4772 3823。',
 'ru': 'Трансферы и аренда с водителем через границу Большого залива: Гонконг, Шэньчжэнь, Макао, Гуанчжоу. Комплексная цена: автомобиль, водитель, топливо, сборы, страховка. WhatsApp +86 153 4772 3823.',
}
SUF = {'en': 'China Wonder Cars · Greater Bay Area', 'zh': '粤港澳跨境专车', 'ru': 'Трансферы Большого залива'}

def money(rmb):
    return f'RMB {rmb:,}'

HEAD = '''<!doctype html>
<html lang="{lang}" data-router="path">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{canon}">
<link rel="alternate" hreflang="en" href="{a_en}">
<link rel="alternate" hreflang="zh-Hans" href="{a_zh}">
<link rel="alternate" hreflang="ru" href="{a_ru}">
<link rel="alternate" hreflang="x-default" href="{a_en}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="China Wonder Cars">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{canon}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Noto+Sans+SC:wght@300;400;500&family=Noto+Serif+SC:wght@400;500;600&family=Noto+Serif:wght@400;500;600&display=swap" rel="stylesheet">
<script type="application/ld+json">__LD__</script>
<link rel="stylesheet" href="/assets/app.css">
</head>
<body>
<header class="topbar" id="topbar"><div class="wrap topbar__inner">
<a class="brand" href="/{lang}/" id="brandLink"><span class="brand__mark">CW</span><span class="brand__name"><b>CHINA WONDER CARS</b><span id="brandSub">GREATER BAY AREA</span></span></a>
<nav class="nav" id="nav"></nav><div class="lang" id="lang" aria-label="Language"></div>
<a class="btn btn--sm" id="headCta" href="/{lang}/contact/"></a>
<button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
</div></header>
<main id="view"></main>
<footer class="footer" id="footer"></footer>
<noscript><div style="max-width:720px;margin:64px auto;padding:0 20px;font:16px/1.8 system-ui">
<b>China Wonder Cars - Greater Bay Area cross-border transfers.</b><br>
Hong Kong Airport, Shenzhen, Macau, Guangzhou. WhatsApp +86 153 4772 3823, 24/7.</div></noscript>
<script src="/assets/app.js" defer></script>
</body>
</html>
'''

def shell(path, lang, title, desc, canon, a):
    p = os.path.join(OUT, path.strip('/'), 'index.html') if path.strip('/') else os.path.join(OUT, 'index.html')
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8').write(HEAD.format(
        lang=lang, title=H.escape(title), desc=H.escape(desc), canon=canon,
        a_en=a['en'], a_zh=a['zh'], a_ru=a['ru']).replace('__LD__', ld))

os.makedirs(OUT + '/assets', exist_ok=True)
open(OUT + '/assets/app.css', 'w', encoding='utf-8').write(css)
open(OUT + '/assets/app.js', 'w', encoding='utf-8').write(js)

urls = []
for lang in LANGS:
    urls.append((f'/{lang}/', lang, HOME_T[lang], HOME_D[lang]))
    for pg in PAGES:
        urls.append((f'/{lang}/{pg}/', lang, f'{LBL[pg][lang]} · China Wonder Cars',
                     f'{LBL[pg][lang]} - {SUF[lang]}. ' + HOME_D[lang][:120]))
    for rid, f, t_, rmb, dur in ROUTES:
        cf, ct = CITY.get(f, {}).get(lang, f), CITY.get(t_, {}).get(lang, t_)
        title = f'{cf} → {ct} · {money(int(rmb))} | China Wonder Cars'
        if lang == 'en':
            desc = (f'{cf} → {ct}: from {money(int(rmb))} / HKD {round(int(rmb)*1.1625, -1):,.0f}, about {dur} min. '
                    'Private chauffeur, dual-plate vehicle, fuel, tolls and cross-border insurance included.')
        elif lang == 'zh':
            desc = f'{cf} → {ct}：{money(int(rmb))} 起，约 {dur} 分钟。专属司机与两地牌照车辆，含燃油、路桥与跨境保险。'
        else:
            desc = (f'{cf} → {ct}: от {money(int(rmb))}, около {dur} мин. Водитель, автомобиль с двумя номерами, '
                    'топливо, сборы и страховка включены.')
        urls.append((f'/{lang}/routes/{rid}/', lang, title, desc))

for path, lang, title, desc in urls:
    body = path[len(lang) + 1:]
    a = {l: DOMAIN + '/' + l + '/' + body.lstrip('/') for l in LANGS}
    shell(path, lang, title, desc, DOMAIN + path, a)

open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(
    '<!doctype html><html lang="en"><head><meta charset="utf-8">'
    '<title>China Wonder Cars - Greater Bay Area cross-border transfers</title>'
    f'<link rel="canonical" href="{DOMAIN}/en/"><meta name="robots" content="noindex">'
    '<meta http-equiv="refresh" content="0;url=/en/"><script>location.replace("/en/"+location.hash);</script>'
    '</head><body><a href="/en/">China Wonder Cars · Greater Bay Area</a></body></html>')

shutil.copyfile(os.path.join(OUT, 'en', 'index.html'), os.path.join(OUT, '404.html'))
open(os.path.join(OUT, 'CNAME'), 'w').write('gbacrossborder.com\n')
open(os.path.join(OUT, '.nojekyll'), 'w').write('')
open(os.path.join(OUT, 'robots.txt'), 'w', encoding='utf-8').write(
    f'User-agent: *\nAllow: /\n\nSitemap: {DOMAIN}/sitemap.xml\n')
sm = ['<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for path, *_ in urls:
    pr = '1.0' if path.endswith('/en/') else '0.8'
    sm.append(f'  <url><loc>{DOMAIN}{path}</loc><changefreq>monthly</changefreq><priority>{pr}</priority></url>')
sm.append('</urlset>\n')
open(os.path.join(OUT, 'sitemap.xml'), 'w', encoding='utf-8').write('\n'.join(sm))

print(f'generated {len(urls)+5} files, cities={len(CITY)}, routes={len(ROUTES)}')
