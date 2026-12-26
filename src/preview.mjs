import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { sections } from './content.mjs'

const files = new Set(['styles.css', 'app.js', 'sitemap.xml', 'robots.txt', ...sections.map(([id]) => id === 'home' ? 'index.html' : id + '.html')])
const types = {'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp':'image/webp', '.png':'image/png', '.svg':'image/svg+xml', '.xml':'application/xml; charset=utf-8', '.txt':'text/plain; charset=utf-8'}
async function serve(req,res) {
  const path = req.url.split('?')[0]
  const file = path === '/' ? 'index.html' : path.slice(1)
  if (!files.has(file) && !/^assets\/[a-z0-9_-]+\.(css|webp|png|svg)$/.test(file)) return res.writeHead(404).end()
  try {
    const data = await readFile(new URL('../' + file, import.meta.url))
    res.writeHead(200, {'Content-Type': types[extname(file)],'Cache-Control':'no-store'})
    res.end(data)
  } catch {
    res.writeHead(404).end()
  }
}
const port = 9271
createServer(serve).listen(port, '127.0.0.1', () => {
  console.log('本地预览 http://localhost:' + port + '/')
  createServer(serve).on('error', error => console.warn(error.message)).listen(port, '::1')
})
