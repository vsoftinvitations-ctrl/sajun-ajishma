import { defineConfig } from 'vite'

const siteUrl = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : '') ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
  'https://sajun-ajishma.vercel.app'
).replace(/\/$/, '')

export default defineConfig({
  plugins: [
    {
      name: 'inject-site-url',
      transformIndexHtml(html) {
        return html.replace(/__SITE_URL__/g, siteUrl)
      },
    },
  ],
})
