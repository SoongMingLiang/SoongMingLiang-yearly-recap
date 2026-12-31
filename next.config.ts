import { readdirSync } from 'node:fs'
import type { NextConfig } from 'next'

// Newest year folder that isn't in the future. Worked out at build time, so a 2027
// folder pushed early only becomes the default on the first deploy made in 2027.
const latest = readdirSync('app')
  .filter((name) => /^\d{4}$/.test(name) && Number(name) <= new Date().getFullYear())
  .sort()
  .at(-1)

const config: NextConfig = {
  async rewrites() {
    return [
      // 2026.mingliang.dev -> app/2026, 2027.mingliang.dev -> app/2027, and so on.
      {
        source: '/',
        has: [{ type: 'host', value: '(?<year>\\d{4})\\.mingliang\\.dev' }],
        destination: '/:year',
      },
      // Any other host (localhost, *.vercel.app, mingliang.dev) gets the current year.
      { source: '/', destination: `/${latest}` },
    ]
  },
}

export default config
