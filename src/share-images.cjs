// Optional export for the six social cards. Run separately from the dependency-free HTML build.
const { chromium } = require('playwright')
const { join } = require('node:path')
const { pathToFileURL } = require('node:url')

const assets = join(__dirname, '..', 'assets')
const previews = {
  home: ['隐于无形，', '连接无限', 'IEPL 国际专线 · 全球网络加速', 'traveler'],
  services: ['国际专线', '服务优势', '高清影音 · AI 创作 · 跨境办公', 'fast'],
  pricing: ['套餐价格', '与流量对比', '周期订阅 · 企业专线 · 一次性流量包', 'servers'],
  network: ['全球节点', '覆盖地图', '按地区查看线路和选线建议', 'earth'],
  rewards: ['会员福利', '幸运空间', '新用户优惠码 · 积分兑换 · 幸运转盘', 'rewards'],
  faq: ['常见问题', '与使用帮助', '客户端安装 · 流量重置 · 连接排查', 'devices']
}

const card = (id, [topic, title, subtitle, art]) => `
<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8">
<base href="${pathToFileURL(assets + '/').href}">
<style>
* { box-sizing: border-box }
body { margin: 0; color: #10234a; background: #eff7ff url(clouds.webp) center/100% 100%;
  font-family: 'Segoe UI','Noto Sans SC','Microsoft YaHei',sans-serif; height: 630px; overflow: hidden; padding: 64px 84px }
header { display: flex; align-items: center; gap: 14px; height: 58px; color: #36557f; letter-spacing: .6px; font-size: 23px; font-weight: 650 }
header img { mix-blend-mode: multiply; width: 142px; clip-path: inset(6% 0 0 0) }
h1 { font-size: 92px; line-height: 1.14; font-weight: 900; margin: 72px 0 35px }
strong { display: inline-block; position: relative; color: #2361f4 }
strong::after { position: absolute; content: ''; width: 94px; height: 9px; right: -3px; bottom: -7px; background:#ffbf33; border-radius:50%; transform:rotate(-5deg) }
p { font-size: 29px; font-weight: 580; color: #3a547d }
aside { position: absolute; inset: 0 45px 0 auto; width: 510px; display:grid; place-content:center }
aside img { width: 412px; filter:drop-shadow(0 18px 18px #062b6b25) }
.home aside { right: 23px; width: 630px }
.home aside img { width: 630px; filter:none }
.network { background: radial-gradient(ellipse at 80% 28%,#235bb2,#112956) }
.network aside { background: url(world.svg) center/contain no-repeat; width: 680px; right: -35px }
.network aside img { width: 320px }
.network :is(header,p,h1) {color:white}
.network strong {color:#ffc955}
.network header img {mix-blend-mode:normal;clip-path:none;width:100px;border-radius:50%}
.rewards aside img { width:452px }
.pricing aside img { width:350px; transform:rotate(-6deg) }
.pricing aside::after {content:''; position:absolute; width:160px; height:160px; background:url(line.webp) center/contain; bottom:105px; right:38px; transform: rotate(13deg)}
</style></head>
<body class="${id}">
<header>${id === 'network' ? '隐形人机场' : '<img src="wordmark.webp" alt="隐形人">'} Invisible Network</header>
<h1>${topic}<br><strong>${title}</strong></h1>
<p>${subtitle}</p>
<aside><img src="${art}.webp" alt=""></aside>
</body></html>`

async function run() {
  const browser = await chromium.launch({channel:'chrome',headless:true})
  try {
    const page = await browser.newPage({viewport:{width:1200,height:630}})
    await page.goto(pathToFileURL(join(assets, '..', 'index.html')).href)
    for (const [id, copy] of Object.entries(previews)) {
      await page.setContent(card(id,copy), {timeout: 6000})
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all([...document.images].map(image => image.decode()))
      })
      await page.screenshot({path:join(assets, 'share-' + id + '.png')})
    }
  } finally {
    await browser.close()
  }
}
run().catch(error => {console.error(error); process.exitCode = 1})
