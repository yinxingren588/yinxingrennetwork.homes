import { writeFile } from 'node:fs/promises'
import { seo, seoHead } from './seo.mjs'
import { icon } from './icons.mjs'
import { siteOrigin, destination, promo, sections } from './content.mjs'
import { homePage } from './home.mjs'
import { servicesPage } from './services.mjs'
import { pricingPage } from './pricing.mjs'
import { networkPage } from './network.mjs'
import { rewardsPage } from './rewards.mjs'
import { faqPage } from './faq.mjs'

const link = (label, style, description='') =>
  `<a href="${destination}" class="${style}" rel="noopener noreferrer sponsored" target="_blank"${description ? ` aria-label="${description}"` : ''}>${label}</a>`
const brand = `<a href="index.html" class="brand" aria-label="隐形人机场，回到首页">
    <img src="assets/mascot.webp" width="260" height="180" alt="">
    <img src="assets/wordmark.webp" width="362" height="142" alt="隐形人机场">
  </a>`
const copyButton = `<button type="button" class="promo-copy" data-copy="${promo}" aria-label="复制新用户优惠码 ${promo}" title="复制优惠码">${promo}${icon('copy')}${icon('check')}</button>`

const pages = {
  home: homePage, services: servicesPage, pricing: pricingPage,
  network: networkPage, rewards: rewardsPage, faq: faqPage
}
const filename = id => id === 'home' ? 'index.html' : id + '.html'
const pageUrl = id => new URL(id === 'home' ? '/' : '/' + filename(id), siteOrigin).href

function render(id, label) {
  const page = pages[id]
  const nav = sections.map(([destinationId, text]) =>
    `<a href="${filename(destinationId)}"${id === destinationId ? ' aria-current="page"' : ''}>${text}</a>`).join('')
  const content = page({icon, link, copyButton, promo})
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${seoHead(id, label, pageUrl(id))}
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" href="assets/icon.png">
  ${id === 'home' ? '<link rel="preload" href="assets/traveler.webp" as="image" fetchpriority="high">' : ''}
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="assets/${id}.css">
  <noscript><link rel="stylesheet" href="assets/no-script.css"></noscript>
  <script defer src="app.js"></script>
</head>
<body class="page-${id}">
<header class="site-header">
  <div class="wrap header-inner">
    ${brand}
    <nav class="main-nav" id="navigation" aria-label="主要导航">${nav}</nav>
    <div class="account">
      ${link('登录', 'login')}
      ${link(`立即注册 ${icon('upRight')}`, 'btn primary signup')}
      <button type="button" class="menu-button" aria-label="展开导航" aria-controls="navigation" aria-expanded="false">${icon('menu')}${icon('close')}</button>
    </div>
  </div>
</header>
<main>
  ${content}
</main>
<footer>
  <div class="wrap">
    <div class="footer-top">
      ${brand}
      <nav aria-label="页脚导航">${nav}</nav>
      <button type="button" class="to-top" aria-label="回到顶部">${icon('up')}</button>
    </div>
    <div class="footer-bottom">
      <span>© 隐形人机场 · Invisible Network</span>
      <span>本站使用推广链接。套餐、线路及活动信息请以用户中心最新公告为准。</span>
    </div>
  </div>
</footer>
<div class="notice" role="status" aria-live="polite"></div>
</body>
</html>
`
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sections.map(([id]) => `  <url><loc>${pageUrl(id).replaceAll('&', '&amp;')}</loc></url>`).join('\n')}
</urlset>
`
const robots = `User-agent: *
Allow: /

Sitemap: ${new URL('/sitemap.xml', siteOrigin).href}
`

const output = sections.map(([id, label]) => [filename(id), render(id, label)])
output.push(['sitemap.xml', sitemap], ['robots.txt', robots])

const report = sections.map(([id, label]) => {
  const { title, keywords, description } = seo[id]
  return `## [${label}](http://localhost:9271/${id === 'home' ? '' : filename(id)})

| 项目 | 内容 |
| --- | --- |
| 标题 | ${title.replaceAll('|', '\\|')} |
| 关键词 | ${keywords.join('，')} |
| 描述 | ${description} |
| 规范网址 | \`${pageUrl(id)}\` |
| 分享图 | [查看预览](assets/share-${id}.png) |`
}).join('\n\n')
output.push(['SEO预览.md', '# 隐形人机场 · 全站 SEO 文案\n\n点击栏目名可在本地预览。文案由 `src/seo.mjs` 生成。\n\n' + report + '\n'])
for (const [name, content] of output) {
  await writeFile(new URL('../' + name, import.meta.url), content)
}
console.log('已生成', output.map(([name]) => name).join('、'))
