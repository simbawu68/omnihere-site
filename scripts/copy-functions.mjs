// Copies Pages Functions into the build output so `wrangler pages deploy dist` picks them up.
import { cpSync } from 'node:fs'
cpSync('functions', 'dist/functions', { recursive: true })
console.log('functions copied to dist/functions')
