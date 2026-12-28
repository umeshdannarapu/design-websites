import path from 'node:path'
import { createServer } from 'vite'

export const home = path.resolve(import.meta.dirname, '..')

export async function serve(name) {
  const server = await createServer({
    root: path.join(home, name),
    configFile: path.join(home, 'vite.config.js'),
    cacheDir: path.join(home, 'node_modules/.vite', name),
  })
  await server.listen()
  console.log(`\n  ${name}: edit ${name}/src/App.jsx\n`)
  server.printUrls()
}
