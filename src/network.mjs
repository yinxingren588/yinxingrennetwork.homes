import { regions, locations } from './content.mjs'

const pins = regions.map(([, , points], group) => `<g data-pins="${group}" class="${group === 0 ? 'selected' : ''}">${points.map(([,lon,lat]) => {
  const x = ((lon+180)*4).toFixed(1), y = ((85-lat)*4).toFixed(1)
  return `<g transform="translate(${x} ${y})"><circle r="20" fill="currentColor" opacity=".2"/><circle r="10" fill="currentColor" stroke="white" stroke-width="3"/></g>`
}).join('')}</g>`).join('')


export function networkPage({icon}) {
  return `<section class="atlas" aria-labelledby="map-title">
    <div class="wrap atlas-layout">
      <div class="atlas-selector">
        <h1 id="map-title">全球节点<img src="assets/earth.webp" width="68" height="68" alt=""></h1>
        <p>约 60 个节点，覆盖 ${locations.length} 个国家和地区</p>
        <div class="region-buttons" role="group" aria-label="选择地区">
          ${regions.map(([name,,places],i)=>`<button type="button" data-region="${i}" aria-pressed="${i===0}" aria-controls="region-${i}">
            <span>${name}</span><small>${places.length} 个地区</small>${icon('arrow')}</button>`).join('')}
        </div>
      </div>
      <div class="map-panel">
        <div class="world">
          <img src="assets/world.svg" width="1440" height="572" alt="亚洲、欧洲、北美洲和南美洲的节点分布示意图">
          <svg viewBox="0 0 1440 572" aria-hidden="true">${pins}</svg>
        </div>
        <p class="map-key"><span>所选地区</span><span>其他地区</span></p>
        <div class="regions" aria-live="polite">
          ${regions.map(([name,desc,places],i)=>`<div id="region-${i}"${i?' hidden':''}>
            <h2><span>${name}</span>${places.map(([country])=>country).join('、')}</h2><p>${desc}</p>
          </div>`).join('')}
        </div>
      </div>
    </div>
  </section>
  <section class="wrap network-guide">
    <div><h2>如何选择节点？</h2><p>地图仅示意覆盖地区，实际线路请查看客户端列表。</p></div>
    <div><h3>按使用场景选择</h3><p>日常浏览可先试邻近节点。观看地区限定内容时，先选对应地区，再确认平台与账号的可用性。</p></div>
    <div><h3>比较实际连接表现</h3><p>在同一网络下试用几个节点，观察延迟、丢包和播放表现。高峰期出现波动时，可切换同地区线路。</p>
      <a class="text-link" href="faq.html#connection">查看连接问题 ${icon('arrow')}</a></div>
  </section>`
}
