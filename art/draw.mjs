// Turns the drawings in scene.html into pictures: node art/draw.mjs <folder>
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
const out = process.argv[2]; mkdirSync(out, { recursive: true })
const edge = spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', ['--headless=new', '--remote-debugging-port=9335', `--user-data-dir=${tmpdir()}/skybar-draw`, '--no-first-run', 'about:blank'], { stdio: 'ignore' })
const nap = ms => new Promise(r => setTimeout(r, ms)); let ws, id = 0; const wait = {}
const send = (method, params = {}) => new Promise((ok, no) => { const i = ++id; wait[i] = [ok, no]; ws.send(JSON.stringify({ id: i, method, params })) })
try {
  let t; for (let i = 0; i < 40 && !t; i++) { await nap(250); try { t = (await (await fetch('http://127.0.0.1:9335/json')).json()).find(p => p.type === 'page') } catch {} }
  ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r)
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) d.error ? wait[d.id][1](new Error(d.error.message)) : wait[d.id][0](d.result) }
  await send('Page.enable'); await send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 900, deviceScaleFactor: 1.5, mobile: false }); await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } })
  for (const l of ['all', 'back', 'laptop', 'bird', 'mail', 'kite', 'plane', 'cloud', 'lock']) {
    await send('Page.navigate', { url: new URL(`scene.html?l=${l}`, import.meta.url).href }); await nap(900)
    writeFileSync(`${out}/${l}.png`, Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'))
  }
} catch (e) { console.log('FAIL', e.message) } finally { try { await send('Browser.close') } catch {} edge.kill(); process.exit(0) }
