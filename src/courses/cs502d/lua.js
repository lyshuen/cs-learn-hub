// Created from a blob for one run. All JS and Wasm bytes are integrity checked by the host.
self.onmessage = async ({ data: { source, lib, wasm } }) => {
  try {
    importScripts(URL.createObjectURL(new Blob([lib], { type: 'text/javascript' })))
    const url = URL.createObjectURL(new Blob([wasm], { type: 'application/wasm' }))
    const engine = await new self.wasmoon.LuaFactory(url).createEngine({
      traceAllocations: true,
      enableProxy: false,
      injectObjects: false,
    })
    engine.global.setMemoryMax(6 * 1024 * 1024)
    engine.global.set('sourceText', source)
    self.postMessage({ ready: true })
    const value = engine.doStringSync(`
local output={}
local function log(...)
 local args={...}
 for i=1,select("#",...) do args[i]=tostring(args[i]):sub(1,240) end
 if #output<30 then table.insert(output,table.concat(args,"  "):sub(1,500)) end
end
local env={math=math,string=string,table=table,utf8=utf8,ipairs=ipairs,pairs=pairs,next=next,type=type,tonumber=tonumber,tostring=tostring,select=select,assert=assert,error=error,print=log}
local fn,msg=load(sourceText,'lesson','t',env)
if not fn then error(msg) end
local result=fn()
if result~=nil then log(result) end
return table.concat(output,"\\n")
`)
    engine.global.close()
    self.postMessage({ value: value || 'Finished without output. Use print or return.' })
  } catch (e) {
    self.postMessage({ error: String(e).slice(0, 500) })
  }
}
