import { readFile } from 'node:fs/promises'
import { icon } from './icons.mjs'
export const plans = JSON.parse(await readFile(new URL('../plans.json', import.meta.url), 'utf8'))

function plan(p,link) {
  const once = p.category === 'once'
  const annual = p.category === 'annual'
  const business = p.category === 'business'
  const unit = once ? '一次性' : annual ? '年' : '月'
  const terms = once ? '不限时' : annual ? '仅年付' : business ? '仅月付' : p.periods.join(' / ')
  const deviceText = p.devices ? p.devices + ' 台' : '不限'
  const symbol = once ? 'data' : p.id
  const badge = annual ? '年付推荐' : business ? '企业独享' : ''
  return `<article class="plan plan-${p.id}" data-plan="${p.id}">
    <div class="plan-title"><i>${icon(symbol)}</i><h2>${p.name}</h2>${badge ? `<span>${badge}</span>` : ''}</div>
    <p class="plan-intro">${p.description}</p>
    <div class="plan-price"><b><small>¥</small>${p.price}</b><span>/ ${unit}</span>${annual ? `<em>月均约 ¥${(p.price/12).toFixed(2)}</em>` : ''}</div>
    <dl class="plan-usage">
      <div><dt>${once ? '总流量' : '每月流量'}</dt><dd>${p.quota >= 1000 ? p.quota / 1000 + ' TB' : p.quota + ' GB'}</dd></div>
      <div><dt>连接速率</dt><dd>不限速</dd></div>
      <div><dt>在线设备</dt><dd>${deviceText}</dd></div>
    </dl>
    <div class="terms">${icon(once?'infinity':'schedule')}<span>${terms}</span><button type="button" class="plan-more" aria-controls="features-${p.id}" aria-expanded="false" aria-label="${p.name}套餐详情">详情<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></div>
    <ul id="features-${p.id}">${p.features.map(text => `<li>${icon('check')}${text}</li>`).join('')}</ul>
    ${link(`${once?'购买流量包':'立即订阅'} ${icon('arrow')}`, 'btn plan-button', `${once?'购买':'订阅'}${p.name}`)}
  </article>`
}

export function pricingPage({link}) {
  return `<section id="pricing" class="pricing section" aria-labelledby="pricing-heading">
    <div class="wrap">
      <h1 id="pricing-heading">套餐价格与<span class="mark">流量对比</span></h1>
      <div class="switch" role="group" aria-label="选择套餐类型">
        <button type="button" data-plans="periodic" aria-controls="periodic" aria-pressed="true">${icon('schedule')}周期订阅</button>
        <button type="button" data-plans="once" aria-controls="once" aria-pressed="false">${icon('infinity')}一次性流量包</button>
      </div>
      <div id="periodic" class="plans-view">
        <noscript><h2>周期订阅套餐</h2></noscript>
        <p>按购买日计算流量周期，适合每月都有使用需求的个人或团队。</p>
        <div class="plans">${plans.filter(p=>p.category!=='once').map(p => plan(p,link)).join('')}</div>
      </div>
      <div id="once" class="plans-view" hidden>
        <noscript><h2>一次性流量包</h2></noscript>
        <p>剩余流量不限时，按用量扣除，用完再买。适合出差或备用。</p>
        <div class="plans">${plans.filter(p=>p.category==='once').map(p => plan(p,link)).join('')}</div>
      </div>
      <p class="pricing-note">${icon('info')}<span>价格均为人民币。多周期价格、可用优惠及套餐权益以结算页为准。</span></p>
      <div class="plan-help"><a class="text-link" href="rewards.html">查看新用户优惠码 ${icon('arrow')}</a>
        <a class="text-link" href="faq.html#traffic-reset">了解流量重置规则 ${icon('arrow')}</a>
      </div>
    </div>
  </section>`
}
