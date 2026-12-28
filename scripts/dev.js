// npm run dev <name>: starts that design. Without a name, starts the one edited last.
import fs from 'node:fs'
import path from 'node:path'
import { home, serve } from './serve.js'

const lastEdit = (name) => {
  const src = path.join(home, name, 'src')
  return Math.max(
    ...fs.readdirSync(src, { recursive: true }).map((file) => fs.statSync(path.join(src, file)).mtimeMs),
  )
}

const designs = fs
  .readdirSync(home)
  .filter((name) => name !== '_template' && fs.existsSync(path.join(home, name, 'src/App.jsx')))
  .sort((a, b) => lastEdit(b) - lastEdit(a))

const name = process.argv[2] ?? designs[0]

if (!designs.includes(name)) {
  console.error(designs.length ? `No design called "${name}". You have: ${designs.join(', ')}` : 'No designs yet. Start one: npm run new <name>')
  process.exit(1)
}

await serve(name)
