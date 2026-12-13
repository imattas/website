import { cpSync, existsSync } from 'node:fs'
import rss from './rss.mjs'

async function postbuild() {
  await rss()
  if (existsSync('public/feed.xml') && existsSync('out')) cpSync('public/feed.xml', 'out/feed.xml')
  if (existsSync('public/tags') && existsSync('out')) cpSync('public/tags', 'out/tags', { recursive: true, force: true })
}

postbuild()
