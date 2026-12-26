import { advantages, locations } from './content.mjs'

const metrics = [
  ['line','IEPL','国际以太网专线'],
  ['servers','<small>约</small> 60 <small>个</small>','全球加速节点'],
  ['earth',locations.length + ' <small>个</small>','覆盖国家及地区'],
  ['speed','2.5 <small>Gbps</small>','星耀单节点峰值']
]


export function homePage({link, icon, copyButton}) {
  return `<section id="home" class="hero" aria-labelledby="hero-heading">
    <div class="sky" aria-hidden="true"></div>
    <div class="wrap scene">
      <div class="intro">
        <h1 id="hero-heading">
          <span class="eyebrow">${icon('globe')} 隐形人机场 <span></span> IEPL 国际专线加速</span>
          <span class="slogan">隐于无形，<br><strong>连接无限<svg aria-hidden="true" viewBox="0 0 57 59" fill="none"><path d="M7 29 13 7M23 36 43 15M29 51 51 46" stroke="#ffb732" stroke-width="8" stroke-linecap="round"/></svg></strong></span>
        </h1>
        <p>隐形人机场提供高速稳定的全球网络连接，<br class="desktop">适合高清影音、AI 创作与跨境办公。</p>
        <div class="hero-actions">
          ${link(`${icon('plane')} 立即开始`, 'btn primary start')}
          <a class="btn secondary" href="pricing.html">查看套餐 ${icon('arrow')}</a>
        </div>
        <div class="promo-hint">${icon('gift')}新用户优惠码 ${copyButton}</div>
      </div>
      <div class="sky-art">
        <svg class="trail" viewBox="0 0 880 570" fill="none">
          <path d="M1026 202C888 145 793 355 666 355C627 355 600 341 551 331M295 175C149 134 70 202 55 272C42 341 111 354 110 311C110 255 1 305 11 390C21 486 124 525 265 473L366 421" stroke="#77a9f7" stroke-width="3" stroke-linecap="round" stroke-dasharray="8 11"/>
          <path d="M508 125C582 144 635 184 682 157C760 112 710 62 682 91C634 141 726 186 786 114C797 101 802 87 804 78" stroke="white" stroke-width="3.2" stroke-dasharray="9 11" stroke-linecap="round"/>
          <g transform="translate(778 29) rotate(4)">
            <path d="M1 20 60 0 18 32Z" fill="#f6fcff"/><path d="M18 32 60 0 23 49Z" fill="#609df3"/><path d="M23 49 27 33 60 0Z" fill="#4684dc"/><path d="M26 34 60 0 44 48Z" fill="#fff"/>
          </g>
        </svg>
        <img src="assets/traveler.webp" class="traveler" alt="隐形人机场吉祥物乘纸飞机飞过云端" width="1448" height="1086" fetchpriority="high">
      </div>
    </div>
    <dl class="wrap metrics">
      ${metrics.map(([img,value,label])=>`<div><dt>${label}</dt><dd><img src="assets/${img}.webp" width="64" height="64" alt=""><span>${value}</span></dd></div>`).join('')}
    </dl>
  </section>
  <section id="services" class="wrap services section" aria-labelledby="services-heading">
    <h2 id="services-heading">为什么选择<span class="mark">隐形人</span></h2>
    <div class="advantages">
      ${advantages.map(([image,title,body])=>`<article>
        <img src="assets/${image}.webp" alt="" width="140" height="140" loading="lazy">
        <div><h3>${title}</h3><p>${body}</p></div>
      </article>`).join('')}
    </div>
    <a href="services.html" class="text-link more-services">了解服务优势 ${icon('arrow')}</a>
  </section>
  <div class="wrap explore">
    <a href="network.html">
      <img loading="lazy" src="assets/earth.webp" width="196" height="196" alt="">
      <h2>全球节点</h2><p>按地区查看覆盖范围</p>
      <span class="text-link">探索节点地图 ${icon('arrow')}</span>
    </a>
    <a href="rewards.html">
      <img loading="lazy" src="assets/rewards.webp" width="588" height="606" alt="">
      <h2>会员福利</h2><p>了解优惠与积分兑换</p>
      <span class="text-link">进入幸运空间 ${icon('arrow')}</span>
    </a>
  </div>
  <p class="home-help">需要安装或使用帮助？ <a href="faq.html" class="text-link">查看常见问题 ${icon('arrow')}</a></p>`
}
