import type { Context } from './model'

// A deliberately small URLconf and template interpreter. No project import,
// regular expression from a learner, or general-purpose template evaluation.
export function resolve(patterns: string, paths: string[]) {
  const rules = patterns
    .trim()
    .split('\n')
    .filter((s) => s.trim())
    .map((s) => {
      const m = s
        .trim()
        .match(
          /^path\(\s*(['"])([a-z0-9_<>/:-]*)\1\s*,\s*views\.(\w+)\s*(?:,\s*name\s*=\s*(['"])([\w-]+)\4\s*)?\),?$/,
        )
      if (!m) throw Error('Use one path("route/", views.handler) per line. No leading slash.')
      const parts = m[2].split('/')
      if (
        m[2].startsWith('/') ||
        parts.some((p) => !/^([a-z0-9_-]*|<(?:int|str|slug):[a-z]\w*>)$/.test(p))
      )
        throw Error('Check the segments. Use int, str or slug with a name inside < >.')
      return { parts, handler: m[3], name: m[5] }
    })
  return paths.map((p) => {
    const segments = p.slice(1).split('/')
    for (const rule of rules) {
      const args: string[] = []
      if (rule.parts.length !== segments.length) continue
      if (
        !rule.parts.every((part, i) => {
          const raw = segments[i]
          if (!part.startsWith('<')) return part === raw
          const [type, key] = part.slice(1, -1).split(':')
          if (
            !raw ||
            (type === 'int' && !/^\d+$/.test(raw)) ||
            (type === 'slug' && !/^[a-zA-Z0-9_-]+$/.test(raw))
          )
            return false
          args.push(`${key}=${type === 'int' ? Number(raw) : JSON.stringify(raw)}`)
          return true
        })
      )
        continue
      return [p, rule.handler + (rule.name ? ` · ${rule.name}` : ''), args.join(', ') || '—']
    }
    return [p, '404', '—']
  })
}

function render(source: string, context: Context) {
  if (!source.trim()) return ''
  const parts = source.split(/(\{\{[^{}]*\}\}|\{%[^{}]*%\})/)
  let result = ''
  let count = 0
  function read(key: string, ctx: Context) {
    if (!/^[a-z][a-z0-9_]*$/.test(key)) throw Error('Use a simple field name inside the braces.')
    return Object.hasOwn(ctx, key) ? ctx[key] : ''
  }
  function put(value: string) {
    result += value
    if (result.length > 1500 || ++count > 300) throw Error('Simplify the template.')
  }
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i]
    if (part.startsWith('{%')) {
      const tag = part.slice(2, -2).trim()
      const loop = tag.match(/^for\s+(\w+)\s+in\s+(\w+)$/)
      const condition = tag.match(/^if\s+(not\s+)?(\w+)$/)
      if (!loop && !condition) throw Error('Use {% if field %} or {% for item in items %}.')
      const close = loop ? 'endfor' : 'endif'
      let j = i + 1
      while (j < parts.length && !parts[j].startsWith('{%')) j++
      let inside = parts.slice(i + 1, j).join(''),
        other = ''
      if (condition && parts[j]?.slice(2, -2).trim() === 'else') {
        const a = ++j
        while (j < parts.length && !parts[j].startsWith('{%')) j++
        other = parts.slice(a, j).join('')
      }
      if (parts[j]?.slice(2, -2).trim() !== close)
        throw Error(`Close the block with {% ${close} %}. Use one level of blocks.`)
      if (loop) {
        const values = read(loop[2], context)
        if (!Array.isArray(values)) throw Error('Loop over a list in the sample data.')
        for (const value of values) put(render(inside, { ...context, [loop[1]]: value }))
      } else if (condition) {
        const value = read(condition[2], context)
        const truth = Array.isArray(value) ? !!value.length : !!value
        put(render(truth !== !!condition[1] ? inside : other, context))
      }
      i = j
    } else if (part.startsWith('{{')) {
      const [key, filter, ...rest] = part
        .slice(2, -2)
        .split('|')
        .map((s) => s.trim())
      const value = read(key, context)
      if (rest.length || (filter && !['upper', 'lower', 'length'].includes(filter)))
        throw Error('Try upper, lower or length after the pipe.')
      const text = String(value)
      put(
        filter === 'upper'
          ? text.toUpperCase()
          : filter === 'lower'
            ? text.toLowerCase()
            : filter === 'length'
              ? String(typeof value === 'boolean' ? 0 : value.length)
              : text,
      )
    } else {
      if (/[{}]/.test(part)) throw Error('Check both pairs of braces.')
      put(part)
    }
  }
  return result
}
export function templates(code: string, records: Context[]) {
  return records.map((ctx) => [JSON.stringify(ctx), render(code, ctx).trim()])
}
