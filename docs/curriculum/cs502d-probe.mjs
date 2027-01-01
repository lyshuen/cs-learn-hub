// Run from a temporary directory containing the pinned packages. Trusted fixtures only.
import { chromium, firefox, webkit } from 'playwright'
import assert from 'node:assert/strict'
const mode = process.argv[2] || 'separate'
assert(['separate', 'opaque', 'top'].includes(mode))
import { createServer } from 'node:http'
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, extname, resolve } from 'node:path'
import { gzipSync } from 'node:zlib'
const tmp = mkdtempSync(join(tmpdir(), 'studio-'))
const pkg = resolve('node_modules')
writeFileSync(
  join(tmp, 'main.lua'),
  `
local world, bob, ground, seen
function love.load()
 love.window.setMode(320,180)
 world=love.physics.newWorld(0,300,true)
 bob=love.physics.newBody(world,100,36,'dynamic')
 love.physics.newFixture(bob,love.physics.newCircleShape(10),1)
 ground=love.physics.newBody(world,100,130,'static')
 love.physics.newFixture(ground,love.physics.newRectangleShape(160,10))
 world:setCallbacks(function() seen=true end)
 local ok=love.filesystem.write('test.txt','green')
 print('BOOT '.. _VERSION ..' '..table.concat({love.getVersion()},'.')..' '..tostring(ok and love.filesystem.read('test.txt')=='green'))
end
function love.update(dt) world:update(1/60) end
function love.keypressed(key) print('INPUT '..key) end
function love.draw()
 love.graphics.setColor(0,1,0)
 love.graphics.circle('fill',100,bob:getY(),10)
 if seen==true then
  seen='done'
  love.graphics.captureScreenshot(function(img)
   local r,g,b=img:getPixel(100,115)
   print('CONTACT '..math.floor(bob:getY()+0.5)..' GREEN '..g)
  end)
 end
end`,
)
execFileSync('zip', ['-q', 'sample.love', 'main.lua'], { cwd: tmp })
execFileSync(
  process.execPath,
  [
    resolve(process.env.LOVE_DIR || 'node_modules/love.js', 'index.js'),
    'sample.love',
    'out',
    '-c',
    '-t',
    'Lab',
  ],
  { cwd: tmp },
)
const assets = new Map()
for (const name of ['index.html', 'game.js', 'love.js', 'love.wasm', 'game.data']) {
  try {
    assets.set('/' + name, readFileSync(join(tmp, 'out', name)))
  } catch {
    console.log('missing', name)
  }
}
for (const name of ['index.js', 'glue.wasm'])
  assets.set('/' + name, readFileSync(join(pkg, 'wasmoon/dist', name)))
assets.set(
  '/worker.js',
  Buffer.from(`importScripts('/index.js')
onmessage=async e=>{
 const engine=await new wasmoon.LuaFactory('/glue.wasm').createEngine()
 const run=s=>engine.doString(s)
 const result=await run('local y=4 for i=1,60 do y=y+120/60 end return _VERSION .. ":" .. y')
 let syntax=false
 try{await run("if then")}catch{syntax=true}
 postMessage({result,syntax})
 if(e.data==='loop')await run('while true do end')
 engine.global.close()
}`),
)
assets.set('/blank', Buffer.from('<!doctype html><title>Probe</title>'))
for (const [file, b] of assets) console.log(file, b.length, gzipSync(b).length)
const server = createServer((req, res) => {
  const name = req.url.split('?')[0]
  const data = assets.get(name)
  res.writeHead(data ? 200 : 404, {
    'Access-Control-Allow-Origin': '*',
    'Content-Type':
      {
        '.js': 'application/javascript',
        '.wasm': 'application/wasm',
        '.data': 'application/octet-stream',
      }[extname(name)] || 'text/html',
  })
  res.end(data)
})
await new Promise((done) => server.listen(0, '127.0.0.1', done))
const base = 'http://127.0.0.1:' + server.address().port
const runner = createServer(server.listeners('request')[0])
await new Promise((done) => runner.listen(0, '127.0.0.1', done))
const other = 'http://127.0.0.1:' + runner.address().port
try {
  for (const type of [chromium, firefox, webkit]) {
    const browser = await type.launch(
      type === chromium
        ? { channel: 'chrome' }
        : type === firefox
          ? { firefoxUserPrefs: { 'network.proxy.no_proxies_on': 'localhost,127.0.0.1' } }
          : {},
    )
    try {
      const lines = []
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
      await page.route('**/*', (r) =>
        r
          .request()
          .url()
          .startsWith(base + '/') ||
        r
          .request()
          .url()
          .startsWith(other + '/')
          ? r.continue()
          : r.abort(),
      )
      console.log(type.name(), browser.version())
      page.on('pageerror', (e) => console.log('error', e.message.slice(0, 120)))
      page.on('console', (m) => {
        lines.push(m.text())
        if (/BOOT|CONTACT|INPUT|Error|abort/i.test(m.text())) console.log(m.text().slice(0, 120))
      })
      await page.goto(base + '/blank')
      const results = await page.evaluate(async () => {
        const run = (mode) =>
          new Promise((resolve, reject) => {
            const w = new Worker('/worker.js')
            const t = setTimeout(() => {
              w.terminate()
              reject(Error('worker timeout'))
            }, 6000)
            w.onerror = (e) => {
              clearTimeout(t)
              reject(Error(e.message))
            }
            w.onmessage = (e) => {
              clearTimeout(t)
              setTimeout(() => {
                w.terminate()
                resolve(e.data)
              }, 100)
            }
            w.postMessage(mode)
          })
        return [await run('loop'), await run('fresh')]
      })
      console.log(results)
      for (const r of results) assert(r.syntax && Number(r.result.split(':')[1]) === 124)
      if (mode === 'top') await page.goto(base + '/index.html')
      else {
        const sandbox = mode === 'opaque' ? 'allow-scripts' : 'allow-scripts allow-same-origin'
        assert(new URL(base).origin !== new URL(other).origin)
        await page.setContent(
          '<iframe width="360" height="420" sandbox="' +
            sandbox +
            '" src="' +
            other +
            '/index.html"></iframe>',
        )
      }
      await page.waitForTimeout(4000)
      await (mode === 'top' ? page : page.frameLocator('iframe'))
        .locator('#canvas')
        .click({ timeout: 3000 })
      await page.keyboard.press('Space')
      await page.waitForTimeout(500)
      assert(
        lines.some(
          (l) =>
            l.includes('BOOT Lua 5.1 ' + (process.env.EXPECT_LOVE || '11.5.0')) && l.endsWith('true'),
        ),
      )
      assert(lines.some((l) => l.includes('CONTACT 115 GREEN 1')))
      assert(lines.some((l) => l.includes('INPUT space')))
    } catch (e) {
      process.exitCode = 1
      console.log(String(e).slice(0, 180))
    } finally {
      await browser.close()
    }
  }
} finally {
  runner.close()
  server.close()
  rmSync(tmp, { recursive: true, force: true })
}
