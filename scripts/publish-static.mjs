// Sync built HTML/JS/CSS into repo root so Cloudflare Pages (output "/") serves
// the React app without needing a build command change.
import { cpSync, copyFileSync, mkdirSync, rmSync } from 'node:fs'
rmSync('assets/app', { recursive: true, force: true })
mkdirSync('assets/app', { recursive: true })
copyFileSync('dist/src/entry.html', 'index.html')
cpSync('dist/assets/app', 'assets/app', { recursive: true })
cpSync('functions', 'dist/functions', { recursive: true })
console.log('static root synced')
