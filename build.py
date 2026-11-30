css=open('src/style.css',encoding='utf-8').read(); d=open('src/data.js',encoding='utf-8').read(); a=open('src/app.js',encoding='utf-8').read(); g=open('src/geo.js',encoding='utf-8').read(); pt=open('src/portraits.js',encoding='utf-8').read(); mp=open('src/map.js',encoding='utf-8').read()
nav=[("overview","总览"),("relations","关系图"),("lifelines","生命线"),("map","事件地图"),("voices","人物自述"),("events","大事年表"),("chapters","逐章导读"),("world","意象")]
html=f'''<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Macondo Companion · 《百年孤独》伴读</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@600;700;900&display=swap" rel="stylesheet">
<style>{css}</style></head><body>
<div class="shell">
<aside class="side">
  <div class="brand">《百年孤独》伴读<small class="muted">Macondo Companion · 范晔译本</small></div>
  <nav aria-label="页面">{"".join(f'<a href="#{k}">{v}</a>' for k,v in nav)}</nav>
</aside>
<main>{"".join(f'<section class="view" id="{k}"></section>' for k,_ in nav)}</main>
</div>
<script>{g}</script><script>{d}</script><script>window.C=Object.fromEntries(CHARS.map(c=>[c.id,c]));</script><script>{pt}</script><script>{mp}</script><script>{a}</script></body></html>'''
open('index.html','w',encoding='utf-8').write(html); print(len(html))
