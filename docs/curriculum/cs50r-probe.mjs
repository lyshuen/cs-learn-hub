// Local assessment only. See cs50r-runtime.md for setup. No project dependencies are changed.
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { chromium, webkit, firefox } from '@playwright/test'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
const root = resolve(process.argv[2] || '.tmp/rs/package', 'dist')
const info = JSON.parse(await readFile(resolve(root, '../package.json'), 'utf8'))
assert.equal(info.name, 'webr')
assert.equal(info.version, '0.6.1')
const timeout = setTimeout(() => {
  console.error('Probe time limit reached')
  process.exit(1)
}, 180000)
const cache = new Map()
let isolated = false,
  bytes = 0,
  wire = 0
const server = createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname
  if (!/^\/[a-z0-9_./-]*$/i.test(path) || path.includes('..')) {
    res.writeHead(400)
    res.end()
    return
  }
  if (isolated) {
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin')
    res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp')
  }
  if (path === '/favicon.ico') {
    res.writeHead(204)
    res.end()
    return
  }
  if (path === '/') {
    res.setHeader('content-type', 'text/html')
    res.end('<title>R probe</title>')
    return
  }
  try {
    if (!cache.has(path)) {
      const f = await readFile(root + path)
      cache.set(path, [f.length, gzipSync(f)])
    }
    const [len, data] = cache.get(path)
    res.setHeader(
      'content-type',
      path.endsWith('.wasm')
        ? 'application/wasm'
        : path.endsWith('js')
          ? 'text/javascript'
          : 'application/octet-stream',
    )
    res.setHeader('content-encoding', 'gzip')

    bytes += len
    wire += data.length
    res.end(data)
  } catch {
    res.writeHead(404)
    res.end()
  }
})
await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
const base = `http://127.0.0.1:${server.address().port}/`
for (const [engine, iso] of [
  [chromium, false],
  [chromium, true],
  [firefox, false],
  [webkit, false],
]) {
  isolated = iso
  let b
  try {
    b = await engine.launch(
      engine === chromium
        ? { channel: 'chrome' }
        : engine === firefox
          ? { firefoxUserPrefs: { 'network.proxy.no_proxies_on': 'localhost,127.0.0.1' } }
          : {},
    )
    const p = await b.newPage({ viewport: { width: engine === webkit ? 375 : 1280, height: 800 } })
    p.on('pageerror', (e) => console.log('page', e.message.slice(0, 140)))
    p.on('requestfailed', (r) => console.log('failed', r.url().slice(0, 95)))
    let pkgBytes = 0
    const seen = new Set()
    p.on('response', (r) => {
      if (!r.url().startsWith(base) && !seen.has(r.url())) {
        seen.add(r.url())
        pkgBytes += Number(r.headers()['content-length'] ?? 0)
      }
    })
    p.on('console', (m) => {
      if (m.type() === 'error') console.log(m.text().slice(0, 98))
    })
    await p.goto(base)
    bytes = wire = 0
    const result = await p.evaluate(async () => {
      const t = performance.now()
      const { WebR, ChannelType } = await import('/webr.js')
      const w = new WebR({
        baseUrl: `${location.origin}/`,
        channelType: crossOriginIsolated ? ChannelType.SharedArrayBuffer : ChannelType.PostMessage,
      })
      await w.init()
      window.w = w
      const ready = performance.now() - t
      const v = await w.evalRString('R.version.string')
      await w.FS.writeFile(
        '/home/web_user/trips.csv',
        new TextEncoder().encode('dock,time\nA,5\nB,NA\nA,9\n'),
      )
      const answer = await w.evalRNumber(
        'd <- read.csv("trips.csv"); avg <- function(x) mean(x,na.rm=TRUE); stopifnot(nrow(d)==3); avg(d$time)',
      )
      const timings = []
      for (let j = 0; j < 10; j++) {
        const a = performance.now()
        await w.evalRNumber('avg(d$time)')
        timings.push(performance.now() - a)
      }
      let err = false
      try {
        await w.evalR('stop("check input")')
      } catch {
        err = true
      }
      const ok = await w.evalRBoolean('is.na(d$time[2])')
      timings.sort((a, b) => a - b)
      const out = {
        ready,
        v,
        answer,
        err,
        ok,
        median: (timings[4] + timings[5]) / 2,
        iso: crossOriginIsolated,
      }
      try {
        const sh = await new w.Shelter()
        const cap = await sh.captureR('plot(1:4)', { captureGraphics: true })
        out.images = cap.images.length
        sh.purge()
      } catch (e) {
        out.plot = String(e).slice(0, 140)
      }
      if (crossOriginIsolated) {
        const run = w.evalR('repeat { x <- 1 }').catch(() => null)
        setTimeout(() => w.interrupt(), 200)
        await run
        out.afterStop = await w.evalRNumber('21*2')
      }
      return out
    })
    console.log(engine.name(), b.version(), { ...result, bytes, wire })
    assert.equal(result.iso, iso)
    assert.equal(result.images, 1)
    assert.equal(result.answer, 7)
    assert.ok(result.err && result.ok)
    if (iso) assert.equal(result.afterStop, 42)
    if (process.env.PKGS && engine === chromium && iso === false) {
      for (const pkg of ['dplyr', 'tidyr', 'stringr', 'ggplot2', 'testthat', 'devtools']) {
        try {
          const start = Date.now(),
            prior = pkgBytes
          console.log(
            pkg,
            await p.evaluate(async (k) => {
              const w = window.w
              await w.installPackages(k)
              return w.evalRString(
                'if(requireNamespace("' +
                  k +
                  '",quietly=TRUE)) as.character(packageVersion("' +
                  k +
                  '")) else "unavailable"',
              )
            }, pkg),
            Date.now() - start,
            pkgBytes - prior,
          )
        } catch (e) {
          console.log(pkg, e.message.slice(0, 100))
        }
      }
    }
    if (!iso && engine === chromium && process.env.PKGS) {
      console.log('pkgHeaders', pkgBytes)
      for (const code of [
        'library(dplyr);library(tidyr);library(stringr);stopifnot(str_trim(" a ")=="a",nrow(pivot_longer(data.frame(a=1,b=2),everything()))==2,nrow(filter(d,time>5))==1)',
        'library(ggplot2);print(ggplot(d,aes(dock,time))+geom_point(na.rm=TRUE))',
        'library(testthat);test_that("ok",expect_equal(avg(d$time),7))',
      ]) {
        const report = await p.evaluate(async (code) => {
          const sh = await new window.w.Shelter()
          try {
            const a = await sh.captureR(code, { captureGraphics: true })
            return [a.images.length, a.output.map((x) => x.type)]
          } finally {
            sh.purge()
          }
        }, code)
        console.log('checks', report)
        assert.equal(report[0], code.includes('ggplot2') ? 1 : 0)
        assert.ok(!report[1].includes('error'))
      }
    }
    await p.evaluate(() => window.w.close())
    if (engine === chromium && !iso) {
      const restart = await p.evaluate(async () => {
        const t = performance.now()
        const { WebR, ChannelType } = await import('/webr.js')
        const q = new WebR({ baseUrl: `${location.origin}/`, channelType: ChannelType.PostMessage })
        await q.init()
        const fresh = await q.evalRBoolean('!exists("d")')
        q.close()
        return [fresh, performance.now() - t]
      })
      console.log('restart', restart)
      assert.equal(restart[0], true)
    }
  } catch (e) {
    console.error(engine.name(), iso, e.message.slice(0, 250))
    process.exitCode = 1
  } finally {
    await b?.close()
  }
}
clearTimeout(timeout)
server.close()
