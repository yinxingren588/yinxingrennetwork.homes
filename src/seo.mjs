import { promo, questions, locations, siteOrigin } from './content.mjs'
import { plans } from './pricing.mjs'

const brand = '隐形人机场'
const root = new URL('/', siteOrigin).href
const monthly = Math.min(...plans.filter(p => p.category === 'monthly').map(p => p.price))
const annual = plans.find(p => p.category === 'annual')
const packs = plans.filter(p => p.category === 'once')

// Titles and descriptions are editorial copy, independent of the short navigation labels.
export const seo = {
  home: {
    title: '隐形人机场 Invisible Network｜IEPL 国际专线与全球网络加速',
    keywords: ['隐形人机场', 'Invisible Network', 'IEPL 国际专线', '全球网络加速', '跨境网络服务'],
    description: `隐形人机场（Invisible Network）以 IEPL 国际专线为核心，约 60 个节点覆盖 ${locations.length} 个国家和地区。了解高清影音、AI 创作与跨境办公的连接方式，按需选择周期订阅或不限时流量包。`,
    imageAlt: '隐形人机场吉祥物乘着金色纸飞机飞过云端'
  },
  services: {
    title: 'IEPL 专线服务优势｜流媒体、AI 工具与跨境办公 - 隐形人机场',
    keywords: ['隐形人机场服务优势', 'IEPL 专线加速', 'IPLC 线路', 'Netflix 流媒体', 'ChatGPT 访问', '跨境办公网络'],
    description: '了解隐形人机场如何通过国际专线连接全球节点。针对 Netflix 高清播放、ChatGPT 辅助写作和远程会议，查看选线建议、多设备使用条件及客户端支持范围。',
    imageAlt: '蓝白色火箭穿过云层，介绍国际专线的使用场景'
  },
  pricing: {
    title: '隐形人机场套餐价格｜月付、年付与一次性流量包对比',
    keywords: ['隐形人机场套餐价格', '星耀风暴年付', '白银纪元月付', '一次性流量包', '不限时流量', '企业独享带宽'],
    description: `对比隐形人机场 ${plans.length} 款套餐的价格、流量和在线设备数。月付 ${monthly} 元起，${annual.name}年付 ${annual.price} 元，每 30 天刷新 ${annual.quota} GB。另有 ${packs.length} 款不限时流量包可选。`,
    imageAlt: '隐形人机场周期订阅与一次性流量包价格对比'
  },
  network: {
    title: `全球节点地图与线路选择｜覆盖 ${locations.length} 个国家和地区 - 隐形人机场`,
    keywords: ['隐形人机场节点地图', '全球节点分布', '中国香港节点', '日本节点', '新加坡节点', '美国节点', '节点选择'],
    description: '在隐形人机场全球节点地图上查看中国香港、日本、新加坡、美国等地区的线路覆盖。按地区切换地图，了解日常浏览、海外影音和跨境协作时如何比较节点延迟与稳定性。',
    imageAlt: '隐形人机场全球节点覆盖范围与选线指南'
  },
  rewards: {
    title: '隐形人机场优惠码与会员福利｜幸运空间积分兑换及抽奖规则',
    keywords: ['隐形人机场优惠码', promo, '隐形人幸运空间', '纪元秘宝幸运转盘', 'Telegram 社区积分', '邀请好友奖励'],
    description: `复制隐形人机场新用户优惠码 ${promo}，在结算页确认可用折扣。了解如何在 Telegram 官方社区通过发言、邀请好友获得积分，每 8 积分可兑换 1 次纪元秘宝幸运转盘抽奖机会。`,
    imageAlt: '隐形人幸运空间的纪元秘宝转盘与礼盒'
  },
  faq: {
    title: '隐形人机场常见问题｜客户端安装、流量重置与连接排查',
    keywords: ['隐形人机场使用教程', '客户端安装', '流量重置时间', '设备数量限制', '节点连接故障', '订单与售后'],
    description: '隐形人机场如何注册和安装客户端？套餐流量何时重置？连接卡顿怎么办？查看 Windows、macOS、Android 和 iOS 客户端支持范围，按主题查找套餐规则和售后解答。',
    imageAlt: '电脑和手机上的隐形人机场使用帮助'
  }
}

function mainEntity(id) {
  if (id === 'faq') {
    return questions.map(([name, text]) => ({
      '@type': 'Question', name, acceptedAnswer: {'@type':'Answer', text}
    }))
  }
  if (id === 'services') {
    return {'@type': 'Service', name: '隐形人机场国际专线加速', serviceType: '跨境网络加速', areaServed: locations}
  }
  if (id === 'network') {
    return {
      '@type': 'ItemList', name: '节点覆盖国家和地区', numberOfItems: locations.length,
      itemListElement: locations.map((name, i) => ({'@type':'ListItem', position: i + 1, item: {'@type':'Place', name}}))
    }
  }
  if (id === 'pricing') {
    return {
      '@type': 'OfferCatalog', name: '隐形人机场套餐', numberOfItems: plans.length,
      itemListElement: plans.map(p => {
        const term = p.category === 'annual' ? '年付' : p.category === 'once' ? '一次性' : '月付'
        return {
          '@type': 'Offer', name: p.name + '（' + term + '）', price: p.price, priceCurrency: 'CNY',
          itemOffered: {
            '@type': 'Service', name: p.name,
            description: (p.category === 'once' ? '总流量 ' : '每月流量 ') + p.quota + ' GB。' + p.description
          }
        }
      })
    }
  }
}

function structuredData(id, label, url, image) {
  const {title, description} = seo[id]
  const website = {'@type': 'WebSite', '@id': root + '#website', url: root, name: brand, alternateName: 'Invisible Network', inLanguage: 'zh-CN'}
  const page = {
    '@type': id === 'faq' ? 'FAQPage' : ['pricing','network'].includes(id) ? 'CollectionPage' : 'WebPage',
    '@id': url + '#page', url, name: title, description, inLanguage: 'zh-CN',
    isPartOf: {'@id': website['@id']}, image, mainEntity: mainEntity(id)
  }
  if (id !== 'home') {
    page.breadcrumb = {
      '@type': 'BreadcrumbList', itemListElement: [
        {'@type':'ListItem', position: 1, name: '首页', item: root},
        {'@type':'ListItem', position: 2, name: label, item: url}
      ]
    }
  }
  return JSON.stringify({'@context': 'https://schema.org', '@graph': [website, page]}).replaceAll('<', '\\u003c')
}

const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

export function seoHead(id, label, url) {
  const config = seo[id]
  const title = escape(config.title)
  const description = escape(config.description)
  const image = new URL('assets/share-' + id + '.png', root).href
  return `<title>${title}</title>
  <meta name="keywords" content="${escape(config.keywords.join(', '))}">
  <meta name="description" content="${description}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="zh_CN">
  <meta property="og:site_name" content="${brand}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escape(config.imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">
  <meta name="twitter:image:alt" content="${escape(config.imageAlt)}">
  <script type="application/ld+json">${structuredData(id, label, url, image)}</script>`
}
