# 隐形人机场官网

打开项目根目录的 `index.html` 即可浏览。网站包含六个独立 HTML 页面，不依赖外部字体、脚本或路由重写。也可以在根目录运行 `node src/preview.mjs`，访问 [本地预览](http://localhost:9271/)。已经运行时无需重复启动。

| 页面 | 地址 | 主要内容 |
| --- | --- | --- |
| 首页 | `index.html` | 品牌介绍、网络指标、其他页面入口 |
| 服务优势 | `services.html` | 专线连接路径、使用场景、客户端说明 |
| 套餐价格 | `pricing.html` | 六款周期套餐、三款不限时流量包 |
| 全球节点 | `network.html` | 交互式地图、地区选择、线路建议 |
| 会员福利 | `rewards.html` | 优惠码、积分与抽奖规则 |
| 常见问题 | `faq.html` | 问题分类、关键词搜索与客服入口 |

## 发布和更新

`website.zip` 包含上面的六个 HTML 文件、`sitemap.xml`、`robots.txt`、`styles.css`、`app.js` 与 `assets/`。解压到静态主机的网站根目录即可。发布时保留目录结构。

构建时根据 `src/content.mjs` 中的 `sections` 自动生成 [站点地图](http://localhost:9271/sitemap.xml)、[robots.txt](http://localhost:9271/robots.txt) 和各页面的规范地址。首页只收录根路径。正式域名暂按项目目录名配置为 `https://yinxingrennetwork.homes`，如需更换，请修改同一文件中的 `siteOrigin` 并重新构建和打包。

| 要修改的内容 | 源文件 |
| --- | --- |
| 套餐名称、金额、流量、设备数、卖点和周期 | `plans.json` |
| 入口地址、优惠码、节点资料、服务介绍和问答 | `src/content.mjs` |
| 共享页头、页脚、站点地图及规范路径 | `src/build.mjs` |
| 各页独立标题、关键词、描述、分享标签和结构化数据 | `src/seo.mjs` |
| 分享图模板 | `src/share-images.cjs` |
| 各页正文与独立样式 | `src/页面名.mjs`、`assets/页面名.css`，首页对应 `home` |
| 小图标、插画生成说明 | `src/icons.mjs`、`src/artwork.md` |
| 样式、手机适配、客户端交互 | `styles.css`、`app.js` |

修改源数据或模板后，在项目根目录运行以下 PowerShell 命令重新生成全部页面、站点地图和发布包。构建使用 Node.js，无需安装 npm 依赖。

```powershell
node src/build.mjs
if ($LASTEXITCODE -ne 0) { throw '构建失败' }
node src/check-seo.mjs
if ($LASTEXITCODE -eq 0) {
  Compress-Archive -LiteralPath index.html, services.html, pricing.html, network.html, rewards.html, faq.html, sitemap.xml, robots.txt, styles.css, app.js, assets -DestinationPath website.zip -Force
}
```

六个 HTML 文件都是生成结果，直接编辑它们的内容会在下次构建时被替换。修改价格时一并检查问答中的折扣示例。套餐数据中 `price` 单位为人民币元，`quota` 单位为 GB，1000 GB 按 1 TB 展示，`devices` 为 0 表示设备数不限。

## 搜索和分享预览

在 [SEO 预览清单](SEO预览.md) 核对六页文案和分享图。构建时会自动更新清单，它只用于本地核对。页面标题、关键词、描述、规范地址、Open Graph、Twitter Card 和 JSON-LD 均在静态 HTML 中，搜索引擎可直接读取。套餐页的价格和流量、节点列表以及常见问题的结构化数据从各自的正文数据生成。

`node src/check-seo.mjs` 检查当前生成结果。也可以用 `node src/check-seo.mjs "解压目录"` 复查发布包。发布域名变更时需更新 `siteOrigin` 并重新构建，保证所有规范网址、分享图和站点地图都指向同一域名。

已包含六张 1200 × 630 的 PNG 分享图，日常构建直接使用这些文件。只有需要修改图中文字或图案时才需运行 `node src/share-images.cjs`，该步骤需要本机 Chrome 和 Playwright。

## 资料处理

- 星耀风暴按原图标价 109 元/年计算，平均每月约 9.08 元，每 30 天刷新 80 GB。该套餐单列 IPLC，全站介绍沿用资料里的 IEPL 核心线路。
- 一次性流量包的摘要和详情对设备数描述不同，页面采用详情的 1、2、3 台。钻石穹顶与王者定制版采用截图中的标题。
- 原文对第三方客户端的说明前后不一致，页面引导有此需求的用户在购买前核对最新支持范围。
- 优惠码 yxr888 的八折优惠为历史活动，当前有效性以实际结算为准。节点数量与地区来自所给资料，点阵地图仅示意覆盖范围。
- 导航使用站内相对路径。登录、立即注册、购买、活动和客服等对外链接均使用 `https://varnexa.invisibleaff.com/#/?code=JF4seZUy`，账户和结算由目标站处理。
