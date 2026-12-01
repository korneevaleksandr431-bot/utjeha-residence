import fs from 'node:fs';
import { createHash } from 'node:crypto';
const version = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0,12);
const pages = {index:'Utjeha Residence — мини-отель у Адриатики',property:'Об объекте — Utjeha Residence',layout:'Этажи и апартаменты — Utjeha Residence',gallery:'Фотогалерея — Utjeha Residence',location:'Локация — Utjeha Residence',contact:'Контакты — Utjeha Residence'};
for (const [page,title] of Object.entries(pages)) {
  fs.writeFileSync(`${page}.html`, `<!doctype html>
<html lang="ru"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="Мини-отель в Утехе, Черногория. Пять апартаментов, 240 м² дома, 80 м² террас и участок 380 м². Фотографии, планировка и организация просмотра.">
<meta name="theme-color" content="#122b27"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="Средиземноморский мини-отель с видом на Адриатику."><meta property="og:image" content="https://korneevaleksandr431-bot.github.io/utjeha-residence/photos/web/18.webp">
<link rel="canonical" href="https://korneevaleksandr431-bot.github.io/utjeha-residence/${page==='index'?'':page+'.html'}">
<link rel="stylesheet" href="./assets/site.css?v=${version('assets/site.css')}"><link rel="stylesheet" href="./assets/pages.css?v=${version('assets/pages.css')}">
<script type="module" src="./assets/app.js?v=${version('assets/app.js')}"></script>
</head><body><div id="root"></div><noscript>Для просмотра сайта включите JavaScript. / Enable JavaScript to view this website.</noscript></body></html>\n`);
}
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(pages).map(page=>`<url><loc>https://korneevaleksandr431-bot.github.io/utjeha-residence/${page==='index'?'':page+'.html'}</loc></url>`).join('')}</urlset>\n`);
console.log(`Generated ${Object.keys(pages).length} pages and sitemap.xml`);
