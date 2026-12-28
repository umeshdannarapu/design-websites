// npm run new <name>: copies _template into a new folder and starts it.
import fs from 'node:fs'
import path from 'node:path'
import { home, serve } from './serve.js'

const name = process.argv.slice(2).join('-').toLowerCase()

if (!/^[a-z0-9][a-z0-9-]*$/.test(name) || ['scripts', 'node_modules'].includes(name)) {
  console.error('Give it a simple name, e.g. npm run new stripe-hero')
  process.exit(1)
}

const folder = path.join(home, name)
if (fs.existsSync(folder)) {
  console.error(`"${name}" already exists. To open it: npm run dev ${name}`)
  process.exit(1)
}

fs.cpSync(path.join(home, '_template'), folder, { recursive: true })
const html = path.join(folder, 'index.html')
fs.writeFileSync(html, fs.readFileSync(html, 'utf8').replace('__NAME__', name))

await serve(name)
