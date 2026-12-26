export function rewardsPage({icon, link, copyButton, promo}) {
  return `<div class="wrap rw-page">
    <div class="rw-pass">
      <section class="rw-stage" aria-labelledby="rw-heading">
        <div class="rw-art" aria-hidden="true">
          ${icon('diamond')}${icon('diamond')}${icon('diamond')}
          <img src="assets/rewards.webp" alt="" width="588" height="606" fetchpriority="high">
        </div>
        <div class="rw-intro">
          <p class="rw-kicker">${icon('star')}会员福利${icon('star')}</p>
          <h1 id="rw-heading">隐形人幸运空间</h1>
          <p class="rw-rate"><span><b>8</b> 积分</span>可兑换<span><b>1</b> 次抽奖机会</span></p>
          <p class="rw-lead">在 Telegram 官方社区参与互动，积攒积分，<br>到幸运空间转动「纪元秘宝」幸运转盘。</p>
          ${link(`登录查看活动 ${icon('upRight')}`, 'btn rw-entry')}
        </div>
      </section>
      <section class="rw-coupon" aria-labelledby="rw-coupon-title">
        <div>
          <h2 id="rw-coupon-title">${icon('ticket')}新用户优惠码</h2>
          <p>新用户历史优惠为八折，每人限用一次。复制后在结算页确认适用套餐和实际折扣。</p>
        </div>
        ${copyButton}
        <a class="text-link" href="pricing.html">查看套餐 ${icon('arrow')}</a>
      </section>
    </div>

    <div class="rw-guide">
      <section aria-labelledby="rw-earn">
        <h2 id="rw-earn">如何获得社区积分？</h2>
        <dl class="rw-earn-list">
          <div>
            <dt>每日发言</dt>
            <dd>在指定的 Telegram 官方群组发言，每天最多获得 1 积分。</dd>
            <dd class="rw-score">+1 积分</dd>
          </div>
          <div>
            <dt>邀请好友</dt>
            <dd>向群组机器人领取专属邀请码。每邀请 1 位符合条件的新成员入群，可获得 1 积分，暂不设累计上限。</dd>
            <dd class="rw-score">+1 积分</dd>
          </div>
        </dl>
      </section>
      <section aria-labelledby="rw-redeem">
        <h2 id="rw-redeem">如何参与幸运转盘？</h2>
        <ol class="rw-steps">
          <li><b>兑换抽奖机会</b><p>攒满 8 积分后，按社区公告中的兑换说明操作。</p></li>
          <li><b>前往幸运空间</b><p>登录用户中心，进入幸运空间，查看「纪元秘宝」可用抽奖次数。部分会员活动也会赠送抽奖机会。</p></li>
          <li><b>抽奖并查看结果</b><p>在活动页参与抽奖。如有获奖，请按提示在有效期内领取。</p></li>
        </ol>
      </section>
    </div>
    <aside class="rw-note">${icon('info')}<p>抽奖不保证获得指定奖品。积分规则、奖品、中奖概率、领取条件和节日优惠以最新活动公告为准。</p></aside>
  </div>`
}
