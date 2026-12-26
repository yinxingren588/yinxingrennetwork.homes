import { questions } from './content.mjs'

const topics = [
  ['全部问题','data'], ['注册与安装','help'], ['套餐与流量','schedule'],
  ['节点与平台','globe'], ['优惠与福利','gift'], ['订单与售后','ticket']
]

export function faqPage({icon,link}) {
  return `<div class="help-page wrap">
    <header class="help-heading">
      <h1>隐形人机场常见<span class="mark">问题</span></h1>
      <div class="search-form" role="search">
        <svg viewBox="0 0 24 24" class="icon" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2">
          <circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>
        </svg>
        <input type="search" id="search" placeholder="搜索问题，例如流量重置、优惠码" aria-label="搜索常见问题" autocomplete="off">
      </div>
    </header>
    <div class="help-layout">
      <div class="topics" role="group" aria-label="按主题筛选问题">
        ${topics.map(([name,image],i)=>`<button type="button" aria-pressed="${!i}" data-topic="${i}" aria-controls="answers">${icon(image)}${name}</button>`).join('')}
      </div>
      <div class="help-results">
        <div class="help-status"><h2 aria-live="polite">全部问题 <span>${questions.length}</span></h2><button type="button" id="reset" hidden>清除筛选</button></div>
        <div id="answers" class="answers">
          ${questions.map(([q,a,topic,id,href,label])=>{
            return `<details id="${id}" data-category="${topic}"><summary>${q}<span aria-hidden="true"></span></summary><p>${a}</p>${href ? `<a class="text-link" href="${href}">${label} ${icon('arrow')}</a>` : ''}</details>`
          }).join('')}
        </div>
        <p class="no-result" hidden>没有找到相关问题，试试更短的关键词或其他分类。</p>
      </div>
      <div class="help-contact"><h2>还需要帮助？</h2>
        <p>登录用户中心，向客服咨询账号、套餐或连接问题。</p>
        ${link(`${icon('help')} 联系客服`,'btn secondary')}
      </div>
    </div>
  </div>`
}
