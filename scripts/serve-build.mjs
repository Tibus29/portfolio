// Sert le site généré comme GitHub Pages : sous /portfolio/, compressé, avec la page 404.
// Les erreurs de chemin se voient ainsi avant la mise en ligne.
import { existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const BASE = '/portfolio/'
const PORT = Number(process.env.PORT ?? 4173)
const ROOT = fileURLToPath(new URL('../.output/public', import.meta.url))
const TYPES = { '.css': 'text/css', '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.txt': 'text/plain', '.webp': 'image/webp', '.woff2': 'font/woff2' }

const COMPRESSED = new Set(['.css', '.html', '.js', '.json', '.svg', '.txt'])

const findFile = (pathname) => {
    if (!pathname.startsWith(BASE)) return undefined
    const file = join(ROOT, normalize(decodeURIComponent(pathname.slice(BASE.length))))
    if (!file.startsWith(ROOT) || !existsSync(file)) return undefined
    return statSync(file).isDirectory() ? [join(file, 'index.html')].find(existsSync) : file
}

createServer((request, response) => {
    const { pathname } = new URL(request.url ?? '/', 'http://localhost')
    const file = findFile(pathname)
    const served = file ?? join(ROOT, '404.html')
    const type = extname(served)
    const headers = { 'Cache-Control': 'max-age=600', 'Content-Type': TYPES[type] ?? 'application/octet-stream' }
    const isCompressed = COMPRESSED.has(type)
    if (isCompressed) headers['Content-Encoding'] = 'gzip'
    const body = readFileSync(served)
    response.writeHead(file ? 200 : 404, headers).end(isCompressed ? gzipSync(body) : body)
}).listen(PORT, '127.0.0.1', () => console.info(`http://localhost:${PORT}${BASE}`))
