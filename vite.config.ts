import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { weddingConfig } from './src/config/wedding.ts'
const htmlEscape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!,
  )
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'wedding-metadata',
      transformIndexHtml(html) {
        const c = weddingConfig
        const image = c.site.url ? new URL(c.hero.image, c.site.url).href : c.hero.image
        return html
          .replace(/<title>.*?<\/title>/, `<title>${htmlEscape(c.site.title)}</title>`)
          .replace(
            /(<meta name="description" content=")[^"]*/,
            `$1${htmlEscape(c.site.description)}`,
          )
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${htmlEscape(c.share.title)}`)
          .replace(
            /(<meta property="og:description" content=")[^"]*/,
            `$1${htmlEscape(c.site.description)}`,
          )
          .replace(/(<meta property="og:image" content=")[^"]*/, `$1${htmlEscape(image)}`)
      },
    },
  ],
  build: { target: ['es2020', 'safari14', 'chrome80'], cssTarget: ['safari14', 'chrome80'] },
  server: { host: '0.0.0.0' },
})
