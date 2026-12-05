#!/usr/bin/env node
/**
 * GitHub Pages serves extensionless routes from <route>/index.html.
 * Copying the Vite shell into each static route keeps React Router in charge
 * after load while making direct visits, crawlers and link previews return 200
 * instead of relying on the 404 fallback.
 */
import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const routes = [
  'projects',
  'personal-work',
  'quant',
  'experience',
  'skills',
  'background',
  'contact',
]

for (const route of routes) {
  const directory = join('dist', route)
  mkdirSync(directory, { recursive: true })
  copyFileSync('dist/index.html', join(directory, 'index.html'))
}

copyFileSync('dist/index.html', 'dist/404.html')
console.log(`created route shells for ${routes.length} routes plus 404 fallback`)
