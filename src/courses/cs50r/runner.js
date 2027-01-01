// Loaded as text in a disposable opaque-origin frame. No parent storage or credentials.
window.addEventListener(
  'message',
  async (event) => {
    if (event.source !== parent || !event.ports[0]) return
    const port = event.ports[0]
    const { code, pkg } = event.data
    const baseUrl = 'https://cdn.jsdelivr.net/npm/webr@0.6.1/dist/'
    try {
      const response = await fetch(baseUrl + 'webr.js', {
        credentials: 'omit',
        integrity: 'sha256-yLhOivq3WYMR8CABm0Bz4oLZXz+DLvDfOLVgWy2b9Lc=',
      })
      // webR 0.6.1 passes the string "null" as a URL base on opaque origins.
      // Keep its cross-origin worker loader, using the valid about:srcdoc base.
      const module = (await response.text()).replace('r,location.origin', 'r,location.href')
      const url = URL.createObjectURL(new Blob([module], { type: 'text/javascript' }))
      const { WebR, ChannelType } = await import(/* @vite-ignore */ url)
      URL.revokeObjectURL(url)
      const w = new WebR({ baseUrl, channelType: ChannelType.PostMessage })
      await w.init()
      if (pkg) {
        port.postMessage({ stage: 'packages' })
        await w.installPackages(pkg)
        if (!(await w.evalRBoolean('requireNamespace("' + pkg + '", quietly=TRUE)')))
          throw Error('Package unavailable. Try RStudio.')
      }
      port.postMessage({ stage: 'running' })
      const shelter = await new w.Shelter()
      try {
        const run = await shelter.captureR(
          `
 options(max.print=300, warn=1)
 .studio <- withCallingHandlers(withVisible({
 ${code}
 }), message=function(m){cat("Message: ",conditionMessage(m)); invokeRestart("muffleMessage")},
 warning=function(m){cat("Warning: ",conditionMessage(m),"\\n"); invokeRestart("muffleWarning")})
 if (.studio$visible) print(.studio$value)
 .tab <- if(is.data.frame(.studio$value)) .studio$value else if(exists(".actual") && inherits(.actual,"ggplot")) .actual$data else if(exists("d") && is.data.frame(d)) d else NULL
 if(!is.null(.tab)) {
 .tab <- head(.tab[,seq_len(min(ncol(.tab),10)),drop=FALSE],25)
 .tab <- rbind(names(.tab),as.matrix(.tab))
 }
 invisible(NULL)
 `,
          { captureGraphics: true },
        )
        const output = run.output
          .map((o) => (typeof o.data === 'string' ? o.data : o.type))
          .join('\n')
          .slice(0, 12000)
        const rows = []
        const width = await w.evalRNumber('if (is.null(.tab)) 0 else ncol(.tab)')
        if (width) {
          const cells = await (await shelter.evalR('substr(as.character(t(.tab)),1,160)')).toArray()
          for (let i = 0; i < cells.length; i += width)
            rows.push(cells.slice(i, i + width).map((x) => x ?? 'NA'))
        }
        const plot = run.images.at(-1)
        port.postMessage({ stage: 'done', output, rows, plot }, plot ? [plot] : [])
      } finally {
        await shelter.purge()
        w.close()
      }
    } catch (e) {
      port.postMessage({ stage: 'failed', output: String(e).slice(0, 2000) })
    }
  },
  { once: true },
)
