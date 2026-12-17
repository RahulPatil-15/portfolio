// Puts the rendered page text into dist/index.html, so crawlers can read it without JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { render } from '../dist-server/entry-server.js'

const file = 'dist/index.html'
const html = readFileSync(file, 'utf8')
const empty = '<div id="root"></div>'
if (!html.includes(empty)) throw new Error('root element not found in ' + file)
writeFileSync(file, html.replace(empty, () => `<div id="root">${render()}</div>`))
rmSync('dist-server', { recursive: true })
