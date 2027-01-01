// Engineering probe only. See cs50s-runtime.md for the four temporary distributions.
import { chromium, firefox, webkit } from '@playwright/test'
import { readFile, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createServer } from 'node:http'
import { gzipSync } from 'node:zlib'
import assert from 'node:assert/strict'
const base = resolve(process.argv[2] || '.tmp/scratch')
const assets = new Map()
for (const key of ['vm', 'storage', 'render', 'blocks']) {
  const module = 'scratch-' + key
  const root = resolve(base, module, 'package')
  const meta = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'))
  assert.equal(meta.version, '16.1.0')
  assert.equal(meta.name, '@scratch/' + module)
  const file = key === 'blocks' ? 'main.mjs' : 'web/' + module + (key === 'vm' ? '.js' : '.min.js')
  const bytes = await readFile(resolve(root, 'dist', file))
  assets.set('/' + key, bytes)
  if (key !== 'blocks')
    for (const dir of ['assets', 'chunks'])
      for (const name of await readdir(resolve(root, 'dist/web', dir)).catch(() => []))
        if (name.endsWith('.js'))
          assets.set('/' + dir + '/' + name, await readFile(resolve(root, 'dist/web', dir, name)))
  console.log(module, meta.license, bytes.length, gzipSync(bytes).length)
}
const server = createServer((req, res) => {
  req.url = req.url.split('?')[0]
  if (req.url === '/') {
    res.setHeader('Content-Type', 'text/html')
    res.end(
      '<!doctype html><meta name="viewport" content="width=device-width"><canvas width="480" height="360" style="max-width:100%"></canvas><div id="editor" style="height:300px"></div>',
    )
  } else if (assets.has(req.url)) {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Content-Type', 'text/javascript')
    res.end(assets.get(req.url))
  } else {
    console.log('missing', req.url)
    res.writeHead(404)
    res.end()
  }
})
await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
const origin = 'http://127.0.0.1:' + server.address().port
try {
  for (const engine of [chromium, firefox, webkit]) {
    const browser = await engine.launch(
      engine === chromium
        ? { channel: 'chrome' }
        : engine === firefox
          ? { firefoxUserPrefs: { 'network.proxy.no_proxies_on': 'localhost,127.0.0.1' } }
          : {},
    )
    try {
      const p = await browser.newPage({
        viewport: { width: engine === chromium ? 1280 : 375, height: 800 },
      })
      await p.route('**/*', (r) =>
        r
          .request()
          .url()
          .startsWith(origin + '/')
          ? r.continue()
          : r.abort(),
      )
      p.on('pageerror', (e) => console.log('page error', e.message.slice(0, 180)))
      await p.goto(origin)
      for (const key of ['storage', 'render', 'vm']) await p.addScriptTag({ url: origin + '/' + key })
      const result = await p.evaluate(async () => {
        const report = {}
        let vm = new window.VirtualMachine()
        const storage = new window.ScratchStorage.ScratchStorage()
        vm.attachStorage(storage)
        let renderer
        try {
          renderer = new (
            window.ScratchRender.default ??
            window.ScratchRender.ScratchRender ??
            window.ScratchRender
          )(document.querySelector('canvas'))
          vm.attachRenderer(renderer)
          report.webgl = true
        } catch (e) {
          report.webgl = String(e).slice(0, 120)
        }
        const make = (stage) => {
          const svg =
            '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><rect width="32" height="32" fill="' +
            (stage ? '#ffffff' : '#008877') +
            '"/></svg>'
          const asset = storage.createAsset(
            storage.AssetType.ImageVector,
            storage.DataFormat.SVG,
            new TextEncoder().encode(svg),
            null,
            true,
          )
          storage.cache(asset.assetType, asset.dataFormat, asset.data, asset.assetId)
          return {
            isStage: stage,
            name: stage ? 'Stage' : 'Tile',
            variables: stage ? { score: ['points', 0] } : {},
            lists: {},
            broadcasts: {},
            comments: {},
            currentCostume: 0,
            costumes: [
              {
                name: 'square',
                assetId: asset.assetId,
                dataFormat: 'svg',
                md5ext: asset.assetId + '.svg',
                bitmapResolution: 1,
                rotationCenterX: 16,
                rotationCenterY: 16,
              },
            ],
            sounds: [],
            volume: 100,
            layerOrder: stage ? 0 : 1,
            ...(stage
              ? { tempo: 60, videoTransparency: 50, videoState: 'off', textToSpeechLanguage: null }
              : {
                  x: 0,
                  y: 0,
                  size: 100,
                  direction: 90,
                  visible: true,
                  draggable: false,
                  rotationStyle: 'all around',
                }),
            blocks: stage
              ? {}
              : {
                  hat: {
                    opcode: 'event_whenflagclicked',
                    next: 'move',
                    parent: null,
                    inputs: {},
                    fields: {},
                    shadow: false,
                    topLevel: true,
                    x: 10,
                    y: 20,
                  },
                  move: {
                    opcode: 'motion_changexby',
                    next: 'scoreBlock',
                    parent: 'hat',
                    inputs: { DX: [1, [4, '23']] },
                    fields: {},
                    shadow: false,
                    topLevel: false,
                  },
                  scoreBlock: {
                    opcode: 'data_changevariableby',
                    next: null,
                    parent: 'move',
                    inputs: { VALUE: [1, [4, '2']] },
                    fields: { VARIABLE: ['points', 'score'] },
                    shadow: false,
                    topLevel: false,
                  },
                },
          }
        }
        const project = {
          targets: [make(true), make(false)],
          monitors: [],
          extensions: [],
          meta: { semver: '3.0.0', vm: '0.2.0', agent: 'local test' },
        }
        await vm.loadProject(JSON.stringify(project))
        const bytes = await (await vm.saveProjectSb3()).arrayBuffer()
        report.bytes = bytes.byteLength
        const play = async () => {
          vm.greenFlag()
          for (let i = 0; i < 30 && vm.runtime.threads.length; i++)
            await new Promise((ok) => setTimeout(ok, 20))
          const tile = vm.runtime.targets.find((t) => !t.isStage)
          const score = vm.runtime.getTargetForStage().variables.score.value
          return [tile.x, score]
        }
        vm.start()
        report.first = await play()
        if (renderer) {
          renderer.draw()
          const gl = renderer.gl
          const pixel = new Uint8Array(4)
          gl.readPixels(
            Math.floor((gl.drawingBufferWidth * 263) / 480),
            Math.floor(gl.drawingBufferHeight / 2),
            1,
            1,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            pixel,
          )
          report.pixel = Array.from(pixel)
        }
        vm.stopAll()
        vm = new window.VirtualMachine()
        vm.attachStorage(new window.ScratchStorage.ScratchStorage())
        if (renderer)
          vm.attachRenderer(
            new (
              window.ScratchRender.default ??
              window.ScratchRender.ScratchRender ??
              window.ScratchRender
            )(document.createElement('canvas')),
          )
        await vm.loadProject(bytes)
        report.sameIds = vm.runtime.targets.map(
          (t) =>
            t.getCostumes()[0].asset.assetId === project.targets[t.isStage ? 0 : 1].costumes[0].assetId,
        )
        report.fills = vm.runtime.targets.map((t) =>
          new DOMParser()
            .parseFromString(new TextDecoder().decode(t.getCostumes()[0].asset.data), 'image/svg+xml')
            .querySelector('rect')
            ?.getAttribute('fill'),
        )
        vm.start()
        report.reloaded = await play()
        const tile = vm.runtime.targets.find((t) => !t.isStage)
        const ids = tile.blocks
        const id = 'tap'
        ids.createBlock({
          id,
          opcode: 'event_whenkeypressed',
          parent: null,
          next: 'copy',
          inputs: {},
          fields: { KEY_OPTION: { name: 'KEY_OPTION', value: 'space' } },
          shadow: false,
          topLevel: true,
          x: 80,
          y: 20,
        })
        ids.createBlock({
          id: 'copy',
          opcode: 'control_create_clone_of',
          parent: id,
          next: null,
          inputs: { CLONE_OPTION: { name: 'CLONE_OPTION', block: 'choice', shadow: 'choice' } },
          fields: {},
          shadow: false,
          topLevel: false,
        })
        ids.createBlock({
          id: 'choice',
          opcode: 'control_create_clone_of_menu',
          parent: 'copy',
          next: null,
          inputs: {},
          fields: { CLONE_OPTION: { name: 'CLONE_OPTION', value: '_myself_' } },
          shadow: true,
          topLevel: false,
        })
        vm.postIOData('keyboard', { key: ' ', isDown: true })
        await new Promise((ok) => setTimeout(ok, 250))
        vm.postIOData('keyboard', { key: ' ', isDown: false })
        report.clones = vm.runtime.targets.length - 2
        vm.stopAll()
        report.afterStop = vm.runtime.targets.length
        try {
          const blocks = await import('/blocks')
          blocks.ScratchMsgs.setLocale('en')
          const workspace = blocks.inject(document.querySelector('#editor'), {
            sounds: false,
            trashcan: false,
          })
          const flag = workspace.newBlock('event_whenflagclicked')
          const motion = workspace.newBlock('motion_changexby')
          flag.nextConnection.connect(motion.previousConnection)
          for (const b of [flag, motion]) {
            b.initSvg()
            b.render()
          }
          report.blocks = [
            workspace.getTopBlocks(false).length,
            flag.getNextBlock() === motion,
            document.querySelectorAll('#editor .blocklyDraggable').length,
          ]
          workspace.dispose()
        } catch (e) {
          report.blocks = String(e).slice(0, 180)
        }
        return report
      })
      console.log(engine.name(), browser.version(), JSON.stringify(result))
      assert.deepEqual(result.blocks, [1, true, 2])
      assert.deepEqual(result.fills, ['#ffffff', '#008877'])
      assert.deepEqual(result.pixel, [0, 136, 119, 255])
      assert.equal(result.clones, 1)
      assert.equal(result.afterStop, 2)
      assert.deepEqual(result.first, [23, 2])
      assert.deepEqual(result.reloaded, [23, 2])
    } catch (e) {
      console.error(engine.name(), String(e).slice(0, 460))
      process.exitCode = 1
    } finally {
      await browser.close()
    }
  }
} finally {
  server.close()
}
