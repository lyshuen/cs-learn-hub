// This script runs only in an opaque, disposable sandbox. It accepts a compiled
// project once. Learner text is never interpreted as HTML or JavaScript.
function chime() {
  const rate = 22050,
    samples = 8820
  const bytes = new Uint8Array(44 + samples * 2)
  const data = new DataView(bytes.buffer)
  const write = (offset, text) => bytes.set(new TextEncoder().encode(text), offset)
  write(0, 'RIFF')
  data.setUint32(4, bytes.length - 8, true)
  write(8, 'WAVEfmt ')
  data.setUint32(16, 16, true)
  data.setUint16(20, 1, true)
  data.setUint16(22, 1, true)
  data.setUint32(24, rate, true)
  data.setUint32(28, rate * 2, true)
  data.setUint16(32, 2, true)
  data.setUint16(34, 16, true)
  write(36, 'data')
  data.setUint32(40, samples * 2, true)
  for (let i = 0; i < samples; i++) {
    const t = i / rate
    data.setInt16(44 + i * 2, Math.sin(2 * Math.PI * 780 * t) * 9500 * Math.exp(-15 * t), true)
  }
  return { bytes, rate, samples }
}

async function play(project, port) {
  const canvas = document.querySelector('canvas')
  const vm = new window.VirtualMachine()
  const storage = new window.ScratchStorage.ScratchStorage()
  vm.attachStorage(storage)
  const Render =
    window.ScratchRender.default ?? window.ScratchRender.ScratchRender ?? window.ScratchRender
  const renderer = new Render(canvas)
  vm.attachRenderer(renderer)
  const cache = (kind, format, bytes) => {
    const asset = storage.createAsset(kind, format, bytes, null, true)
    storage.cache(asset.assetType, asset.dataFormat, asset.data, asset.assetId)
    return { assetId: asset.assetId, dataFormat: format, md5ext: `${asset.assetId}.${format}` }
  }
  const hasSound = project.targets.some((t) =>
    Object.values(t.blocks).some((b) => b.opcode.startsWith('sound_')),
  )
  let audio
  if (hasSound) {
    const response = await fetch(
      'https://esm.sh/scratch-audio@2.0.277/es2022/scratch-audio.bundle.mjs',
      {
        credentials: 'omit',
        integrity: 'sha384-Gjt/n7UbZjTmnsX0ptXRY7FgG0h1ouQk3kSYDC5K6pxG7mpNhXZmOe1TYiy1DO50',
      },
    )
    const url = URL.createObjectURL(await response.blob())
    try {
      const Engine = (await import(url)).default
      audio = new Engine()
      vm.attachAudioEngine(audio)
    } finally {
      URL.revokeObjectURL(url)
    }
  }
  for (const target of project.targets) {
    for (const costume of target.costumes) {
      const svg = new TextEncoder().encode(costume.svg)
      delete costume.svg
      Object.assign(costume, cache(storage.AssetType.ImageVector, storage.DataFormat.SVG, svg))
    }
    if (audio) {
      const { bytes, rate, samples } = chime()
      target.sounds = [
        {
          name: 'Chime',
          format: '',
          rate,
          sampleCount: samples,
          ...cache(storage.AssetType.Sound, storage.DataFormat.WAV, bytes),
        },
      ]
    }
  }
  await vm.loadProject(JSON.stringify(project))
  const bytes = await (await vm.saveProjectSb3()).arrayBuffer()
  port.postMessage({ bytes, hasSound }, [bytes])
  const key = (key, isDown) => vm.postIOData('keyboard', { key, isDown })
  const held = new Set()
  canvas.onkeydown = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.key === 'Tab') return
    e.preventDefault()
    held.add(e.key)
    key(e.key, true)
  }
  canvas.onkeyup = (e) => {
    if (held.delete(e.key)) key(e.key, false)
  }
  canvas.onblur = () => {
    for (const k of held) key(k, false)
    held.clear()
  }
  function mouse(e, isDown) {
    const r = canvas.getBoundingClientRect()
    vm.postIOData('mouse', {
      x: e.clientX - r.x,
      y: e.clientY - r.y,
      canvasWidth: r.width,
      canvasHeight: r.height,
      isDown,
    })
  }
  canvas.onpointerdown = (e) => {
    canvas.focus()
    audio?.audioContext.resume()
    canvas.setPointerCapture(e.pointerId)
    mouse(e, true)
  }
  canvas.onpointermove = (e) => mouse(e)
  canvas.onpointerup = canvas.onpointercancel = (e) => mouse(e, false)
  let asking = false
  vm.runtime.on('QUESTION', (q) => {
    asking = typeof q === 'string'
    port.postMessage({ question: asking ? q : null })
  })
  port.onmessage = ({ data }) => {
    if (asking && typeof data.answer === 'string') {
      asking = false
      port.postMessage({ question: null })
      vm.runtime.emit('ANSWER', data.answer.slice(0, 120))
    }
    if (typeof data.key === 'string') key(data.key, data.down)
    if (data.flag) vm.greenFlag()
  }
  vm.start()
  vm.greenFlag()
  let last = ''
  setInterval(() => {
    const targets = vm.runtime.targets
    const originals = targets.filter((t) => t.isOriginal)
    const lines = originals.map((t) => {
      const values = Object.values(t.variables)
        .filter((v) => v.type === '')
        .map((v) => `${v.name} = ${String(v.value).slice(0, 80)}`)
      const pose = t.isStage
        ? ''
        : ` · x ${Math.round(t.x)} y ${Math.round(t.y)} · ${Math.round(t.direction)}° · ${Math.round(t.size)}%` +
          (t.visible ? '' : ' · hidden')
      return [t.getName() + pose, t.getCostumes()[t.currentCostume]?.name, ...values].join(' · ')
    })
    lines.push(
      `${targets.length - originals.length} clones · ${vm.runtime.threads.length} active scripts`,
    )
    const state = lines.join('\n')
    if (last !== state) {
      port.postMessage({ state })
      last = state
    }
  }, 140)
}
window.addEventListener('message', function receive(e) {
  if (e.source !== parent || !e.ports.length) return
  window.removeEventListener('message', receive)
  const port = e.ports[0]
  play(e.data, port).catch(() => port.postMessage({ failed: true }))
})
