import { locations } from './content.mjs'

const stages = [
  ['devices', '你的设备', '通过官方客户端接入'],
  ['fast', '国际专线', '多条线路智能调度'],
  ['earth', '全球节点', `覆盖 ${locations.length} 个国家和地区`]
]

const scenarios = [
  ['高清影音', '观看 Netflix、YouTube 或 Disney+ 时，先按片源地区选择节点，再比较高峰时段的播放表现。平台可用性会随地区和账号变化。'],
  ['AI 与编程', '用 ChatGPT 辅助写作、用 GitHub Copilot 编程，可以先试美国节点。持续对话或处理代码时，优先选择连接稳定的线路。'],
  ['跨境办公', '开视频会议时，比较相近节点的延迟和丢包率。手机和电脑需要同时在线时，可选设备数不限的周期套餐，或支持 2 至 3 台设备的流量包。']
]

const connector = `<svg class="sv-connector" aria-hidden="true" viewBox="0 0 300 90" preserveAspectRatio="none" fill="none">
  <path d="M0 68C60 16 240 16 300 68" stroke="#75aaf8" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 10"/>
  <path d="M139 19 162 29 139 39 143 29Z" fill="#306fec"/>
</svg>`

export function servicesPage({icon, link}) {
  return `<div class="sv-page wrap">
    <header class="sv-heading">
      <h1>专线服务<span class="mark">优势</span></h1>
      <p>隐形人机场以 IEPL 国际以太网专线为核心，减少公网绕行和高峰拥堵对跨境连接的影响。</p>
      <a class="text-link" href="network.html">查看全球节点 ${icon('arrow')}</a>
    </header>
    <ol class="sv-route" aria-label="从设备到全球节点的连接路径">
      ${stages.map(([art, name, note], i) => `<li>
        <img src="assets/${art}.webp" width="180" height="180" alt="">
        <b>${name}</b><span>${note}</span>
        ${i < stages.length - 1 ? connector : ''}
      </li>`).join('')}
    </ol>
    <p class="sv-note">${icon('info')}<span>星耀风暴年付套餐使用 IPLC 专线。实际速度与本地网络、设备及节点负载有关。</span></p>
    <section class="sv-use" aria-labelledby="sv-title">
      <div class="sv-lead">
        <img src="assets/play.webp" width="124" height="124" alt="">
        <h2 id="sv-title">不同场景，怎么选？</h2>
        <a class="text-link" href="pricing.html">比较套餐 ${icon('arrow')}</a>
      </div>
      <dl class="sv-scenarios">
        ${scenarios.map(([title, body]) => `<div><dt>${title}</dt><dd>${body}</dd></div>`).join('')}
      </dl>
    </section>
    <aside class="sv-help">
      <div>
        <h2>连接前，先确认客户端</h2>
        <p>在用户中心查看 Windows、macOS、Android 和 iOS 的安装教程。使用第三方工具或软路由前，请向客服确认兼容性。</p>
      </div>
      <div class="sv-actions">
        ${link('进入用户中心 ' + icon('upRight'), 'btn primary')}
        <a class="text-link" href="faq.html#clients">客户端支持 ${icon('arrow')}</a>
      </div>
    </aside>
  </div>`
}
