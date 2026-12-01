import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'

await build()
await build({
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: '.vite-ssr',
    emptyOutDir: true,
    emitAssets: true,
  },
})

const { render } = await import('../.vite-ssr/entry-server.js')
const output = new URL('../dist/index.html', import.meta.url)
const template = await readFile(output, 'utf8')
const marker = '<!--app-html-->'
if (!template.includes(marker)) throw new Error('В HTML-шаблоне отсутствует место для React-разметки')
await writeFile(output, template.replace(marker, () => render()))
