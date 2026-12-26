import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { destination, sections, siteOrigin } from './content.mjs'

const root = resolve(process.argv[2] || fileURLToPath(new URL('../', import.meta.url)))
const read = name => readFileSync(join(root, name), 'utf8')
const origin = new URL(siteOrigin).origin
const sitemap = [...read('sitemap.xml').matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m => m[1])
const robots = [...read('robots.txt').matchAll(/^\s*Sitemap:\s*(\S+)/gim)].map(m => m[1])
assert(robots.includes(origin + '/sitemap.xml'), 'robots.txt 缺少正确的站点地图地址')
assert.equal(sitemap.length, sections.length, '站点地图网址数与栏目数不符')
const seen = new Map()

// 针对本站生成的静态标签取属性，允许属性换行、调序和不同引号。
function attrs(tag) {
  const pairs = tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)
  return Object.fromEntries([...pairs].map(([, key, a, b, c]) => [key.toLowerCase(), (a ?? b ?? c).trim()]))
}

for (const [id] of sections) {
  const file = id === 'home' ? 'index.html' : id + '.html'
  const expected = origin + (id === 'home' ? '/' : '/' + file)
  const check = (ok, message) => assert(ok, file + ' — ' + message)
  check(sitemap.includes(expected), '站点地图缺少 ' + expected)
  let schemas = 0
  const html = read(file).replace(/<!--[\s\S]*?-->/g, '').replace(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (_, tag, body) => {
      if (attrs(tag).type?.toLowerCase() === 'application/ld+json') {
        let data
        try { data = JSON.parse(body) }
        catch (error) { assert.fail(file + ' — JSON-LD 解析失败，' + error.message) }
        check(data && typeof data === 'object', 'JSON-LD 内容无效')
        schemas++
      }
      return ''
    })
  check(schemas > 0, '缺少 JSON-LD')
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || ''
  const h1 = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)]
  check(h1.length === 1 && h1[0][1].replace(/<[^>]*>/g, '').trim(), '需要一个有内容的 H1')
  const canonical = [...head.matchAll(/<link\b[^>]*>/gi)].map(m => attrs(m[0]))
    .filter(tag => tag.rel?.toLowerCase() === 'canonical')
  check(canonical.length === 1 && canonical[0].href === expected, '规范地址应为 ' + expected)

  const metas = [...head.matchAll(/<meta\b[^>]*>/gi)].map(m => attrs(m[0]))
  const tags = {}
  for (const key of ['title', 'description', 'keywords', 'robots', 'og:title', 'og:description', 'og:url',
    'og:image', 'og:image:alt', 'og:image:width', 'og:image:height', 'twitter:card', 'twitter:title',
    'twitter:description', 'twitter:image', 'twitter:image:alt']) {
    const values = key === 'title'
      ? [...head.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map(m => m[1].trim())
      : metas.filter(tag => (tag.name || tag.property)?.toLowerCase() === key).map(tag => tag.content)
    const value = values[0]
    check(values.length === 1 && value, key + ' 应唯一且非空')
    tags[key] = value
    if (key === 'og:url') check(value === expected, 'og:url 应与规范地址一致')
    if (['title', 'description', 'keywords'].includes(key)) {
      const token = key + '/' + value.normalize('NFKC').replace(/\s+/g, '').toLowerCase()
      check(!seen.has(token), key + ' 与 ' + seen.get(token) + ' 重复')
      seen.set(token, file)
    }
  }
  check(!/\b(noindex|none|nofollow)\b/i.test(tags.robots), 'robots 标签限制抓取或索引')
  for (const key of ['title', 'description']) {
    check(tags[key] === tags['og:' + key] && tags[key] === tags['twitter:' + key], '分享信息与网页 ' + key + ' 不一致')
  }
  const image = 'assets/share-' + id + '.png'
  check(tags['og:image'] === origin + '/' + image && tags['twitter:image'] === tags['og:image'], '分享图网址不正确')
  const png = readFileSync(join(root, image))
  check(png.subarray(0, 8).toString('hex') === '89504e470d0a1a0a', '分享图不是 PNG 格式')
  check(png.readUInt32BE(16) === 1200 && png.readUInt32BE(20) === 630 &&
    tags['og:image:width'] === '1200' && tags['og:image:height'] === '630', '分享图尺寸应为 1200 × 630')

  for (const [anchor] of html.matchAll(/<a\b[^>]*>/gi)) {
    const { href, rel } = attrs(anchor)
    check(href, '链接缺少地址')
    const url = new URL(href, expected)
    if (url.origin !== origin) {
      check(href === destination, '外链与推广入口不符，' + href)
      check(rel?.split(/\s+/).includes('sponsored'), '推广链接缺少 sponsored 标注')
    } else {
      const target = url.pathname === '/' ? 'index.html' : url.pathname.slice(1)
      check(statSync(join(root, target), { throwIfNoEntry: false })?.isFile(), '找不到站内链接目标 ' + href)
      if (url.hash) {
        const ids = [...read(target).matchAll(/\sid=["']([^"']+)["']/gi)].map(match => match[1])
        check(ids.includes(decodeURIComponent(url.hash.slice(1))), '找不到站内锚点 ' + href)
      }
    }
  }
}

console.log('SEO 检查通过，已核对 ' + sections.length + ' 个页面的元数据、H1、JSON-LD、站点地图、分享图及链接。')
