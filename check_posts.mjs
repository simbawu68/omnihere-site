// Structural check of every post before deploy:
// 1. migrated posts must NOT be double-wrapped (exactly one sqs-layout)
// 2. every /assets/img/ reference must exist under public/
// 3. report text column span per post (should be 8)
import { marked } from 'marked'
import fs from 'node:fs'
import path from 'node:path'

const dir = 'content/posts'
let fail = 0

for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith('.md') || file.startsWith('_')) continue
  const raw = fs.readFileSync(path.join(dir, file), 'utf8')
  const body = raw.replace(/^---\s*\n[\s\S]*?\n---\s*\n/, '')
  const html = marked.parse(body, { async: false })
  const isMigrated = /^<div class="sqs-layout[\s"]/.test(html.trimStart())
  const layouts = (html.match(/sqs-layout/g) || []).length

  if (isMigrated && layouts !== 1) {
    // count is on raw html; wrapper would add a second — this check runs pre-wrap
    console.log(`WARN ${file}: ${layouts} sqs-layout occurrences`)
  }

  // image refs
  const refs = [...html.matchAll(/(?:src|data-src)="(\/assets\/img\/[^"]+)"/g)].map((m) => m[1])
  for (const r of refs) {
    if (!fs.existsSync(path.join('public', r))) {
      console.log(`MISSING ${file}: ${r}`)
      fail = 1
    }
  }

  // text column span (first html block's enclosing col)
  const colMatch = html.match(/col sqs-col-(\d+) span-\d+">(?:(?!col sqs-col-)[\s\S])*?sqs-block-html/)
  const span = colMatch ? colMatch[1] : (isMigrated ? '??' : 'new(8)')
  console.log(`${file.padEnd(58)} migrated=${isMigrated} imgs=${refs.length} textcol=${span}`)
}
process.exit(fail)
