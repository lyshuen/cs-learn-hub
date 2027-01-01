import assert from 'node:assert/strict'
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { CourseContent, CourseManifest } from '../src/curriculum/courseTypes'
import { origin } from './discovery/site.ts'

const lessonPages = ['learn', 'practice', 'author']
const coursePages = ['home', 'explore', 'review', 'data', 'pause', 'about', ...lessonPages]
const foundationTools = ['lab', 'letters', 'patterns', 'studio']
const reserved = new Set([
  'hub',
  'courses',
  'dashboard',
  'roadmaps',
  ...coursePages,
  ...foundationTools,
  'workshop',
  'tools',
])
const id = (value: unknown) =>
  typeof value === 'string' &&
  /^[a-z][a-z0-9-]{0,100}$/.test(value) &&
  !Object.hasOwn(Object.prototype, value)
const text = (value: unknown) => typeof value === 'string' && !!value.trim()
function https(value: unknown) {
  // URL parsing alone silently repairs missing hosts, extra slashes and embedded whitespace.
  if (typeof value !== 'string' || !/^https:\/\/[^/?#]/.test(value)) return false
  if (/[\\\s<>"]|%(?![\da-f]{2})/i.test(value) || !URL.canParse(value)) return false
  const url = new URL(value)
  return !!url.hostname && !url.username && !url.password
}
const object = (value: unknown) => typeof value === 'object' && value !== null && !Array.isArray(value)
const route = (href: string) => typeof href === 'string' && /^#\/[a-z0-9-]+(\/[a-z0-9-]+)*$/.test(href)
const relativePath = (root: string, filename: string) => relative(root, filename).split(sep).join('/')

// Accent colors appear on light surfaces and beneath white labels.
function readableTheme(value: string) {
  if (typeof value !== 'string' || !/^#[a-f0-9]{6}$/i.test(value)) return false
  const [r, g, b] = [1, 3, 5].map((n) => {
    const v = parseInt(value.slice(n, n + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05) >= 4.5
}

export function validateManifest(folder: string, data: CourseManifest) {
  assert(object(data), 'course.json must be an object')
  const fields = new Set([
    'id',
    'name',
    'edition',
    'source',
    'first',
    'status',
    'intro',
    'title',
    'theme',
    'scene',
    'artwork',
    'layout',
    'tools',
    'lessonTools',
    'completion',
    'labels',
    'credits',
  ])
  for (const field of Object.keys(data)) assert(fields.has(field), `unknown course.json field ${field}`)
  assert(
    id(data.id) && data.id === folder && !reserved.has(data.id),
    'invalid, reserved or mismatched course id',
  )
  assert(
    ['published', 'unlisted', 'draft'].includes(data.status),
    'status must be draft, unlisted or published',
  )
  assert(text(data.name), 'name is required')
  assert(text(data.edition), 'edition is required')
  assert(https(data.source), 'source must be an HTTPS URL')
  assert(id(data.first), 'first must be a valid lesson ID')
  for (const field of ['title', 'intro', 'credits'] as const)
    if (data[field] !== undefined) assert(text(data[field]), `${field} must be text`)
  if (data.labels !== undefined) {
    const fields = new Set([
      'duration',
      'explore',
      'reviewTitle',
      'reviewAction',
      'completionTitle',
      'completionPrompt',
    ])
    assert(object(data.labels), 'labels must be an object')
    for (const [field, value] of Object.entries(data.labels))
      assert(fields.has(field) && text(value), `labels.${field} must be a recognized label with text`)
  }
  if (data.layout !== undefined) assert(['compact', 'outline'].includes(data.layout), 'invalid layout')
  if (data.scene !== undefined) assert(['ferry', 'harbour'].includes(data.scene), 'invalid scene')
  if (data.theme !== undefined)
    assert(readableTheme(data.theme), 'theme must be a dark #RRGGBB color with sufficient contrast')
  if (data.artwork !== undefined)
    assert(
      typeof data.artwork === 'string' && /^assets\/[\w-]+\.(png|webp|jpe?g|svg)$/.test(data.artwork),
      'artwork must be an image in this course’s assets folder',
    )
  if (data.completion !== undefined)
    assert(
      object(data.completion) &&
        Object.keys(data.completion).every((field) => ['label', 'href'].includes(field)) &&
        text(data.completion.label) &&
        (route(data.completion.href) || https(data.completion.href)),
      'invalid completion link',
    )
  if (data.tools !== undefined) assert(Array.isArray(data.tools), 'tools must be an array')
  const tools = new Set()
  for (const tool of data.tools ?? []) {
    assert(
      object(tool) &&
        Object.keys(tool).every((field) => ['id', 'label', 'href'].includes(field)) &&
        id(tool.id) &&
        !tools.has(tool.id) &&
        text(tool.label),
      'invalid or duplicate tool ID or missing label',
    )
    if (tool.href !== undefined)
      assert(route(tool.href) || https(tool.href), `invalid link for tool ${tool.id}`)
    tools.add(tool.id)
  }
  if (data.lessonTools !== undefined) assert(object(data.lessonTools), 'lessonTools must be an object')
  for (const [lesson, tool] of Object.entries(data.lessonTools ?? {}))
    assert(
      (lesson === '*' || id(lesson)) && tools.has(tool),
      `lessonTools points to an invalid lesson or tool: ${lesson}, ${tool}`,
    )
}

export function validateContent(
  data: CourseManifest,
  content: CourseContent,
  owners: Map<string, string>,
) {
  assert(
    object(content) && Array.isArray(content.areas) && Array.isArray(content.units),
    'content.ts must export default {areas, units}',
  )
  const areas = new Set<string>()
  for (const area of content.areas) {
    assert(object(area), 'each area must be an object')
    assert(
      typeof area.id === 'string' && /^[a-z0-9-]+$/.test(area.id) && !areas.has(area.id),
      `invalid or duplicate area ${area.id}`,
    )
    assert(
      text(area.title) && (area.url === undefined || https(area.url)),
      `invalid title or URL for area ${area.id}`,
    )
    for (const field of ['label', 'official'] as const)
      if (area[field] !== undefined) assert(text(area[field]), `invalid ${field} for area ${area.id}`)
    areas.add(area.id)
  }
  const local = new Set<string>()
  const usedAreas = new Set<string>()
  for (const { concept, lesson, question, keywords } of content.units) {
    assert(
      id(lesson?.id) && concept?.id === lesson.id,
      `invalid or mismatched lesson and concept IDs: ${lesson?.id}`,
    )
    assert(
      Array.isArray(lesson.steps) && Array.isArray(lesson.reviews),
      `${lesson.id} needs arrays of steps and reviews`,
    )
    assert(!owners.has(lesson.id), `duplicate lesson ${lesson.id}, already in ${owners.get(lesson.id)}`)
    assert(areas.has(concept.area), `${lesson.id} references unknown area ${concept.area}`)
    usedAreas.add(concept.area)
    assert(
      text(question) && typeof keywords === 'string',
      `${lesson.id} requires a question and search keywords`,
    )
    assert(
      question.length <= 78 && question.endsWith('?'),
      `${lesson.id} needs a question of at most 78 characters ending in ?`,
    )
    assert(Array.isArray(concept.requires), `${lesson.id} requires an ordered prerequisite list`)
    for (const dependency of concept.requires)
      assert(
        local.has(dependency),
        `${lesson.id} prerequisite ${dependency} must be earlier in the same course`,
      )
    local.add(lesson.id)
    owners.set(lesson.id, data.id)
  }
  assert(
    content.units[0]?.lesson.id === data.first,
    `first must match the first lesson, got ${data.first}`,
  )
  for (const area of areas) assert(usedAreas.has(area), `area ${area} has no lessons`)
  for (const lesson of Object.keys(data.lessonTools ?? {}))
    assert(lesson === '*' || local.has(lesson), `lessonTools references unknown lesson ${lesson}`)
}

interface Entry {
  folder: string
  data: CourseManifest
  areas: CourseContent['areas']
}

// Only include destinations that a guest can open directly. Saved attempts and
// personal project IDs are valid bookmarks, but cannot be shared course links.
function indexRoutes(
  targets: Map<string, CourseManifest>,
  data: CourseManifest,
  content: CourseContent,
) {
  const put = (path: string) => targets.set(`#/${path}`, data)
  const page = (path: string, unprefixed = data.id === 'cs50x') => {
    put(`${data.id}/${path}`)
    if (unprefixed) put(path)
  }
  put(data.id)
  for (const name of coursePages) page(name)
  for (const area of content.areas) {
    const python = data.id === 'cs50p' && /^p(\d|-project)$/.test(area.id)
    page(`explore/${area.id}`, data.id === 'cs50x' || python)
  }
  for (const tool of data.tools ?? []) if (!tool.href) page(`tools/${tool.id}`)
  for (const { lesson } of content.units) {
    for (const name of lessonPages) page(`${name}/${lesson.id}`, true)
    for (const task of [...lesson.steps, ...lesson.reviews]) page(`author/${lesson.id}/${task.id}`, true)
  }
  if (data.id === 'cs50x') for (const tool of foundationTools) page(tool)
  if (data.id === 'cs50p') {
    for (const path of ['workshop', 'workshop/board', 'workshop/project', 'workshop/blank'])
      page(path, true)
  }
}

function validateLinks(entries: Entry[], targets: Map<string, CourseManifest>) {
  const visibility = { draft: 0, unlisted: 1, published: 2 }
  for (const { folder, data, areas } of entries) {
    function check(field: string, href?: string, file = 'course.json') {
      if (!href) return
      const url = new URL(href, origin)
      if (url.origin !== origin || !url.hash.startsWith('#/')) return
      const target = targets.get(url.hash)
      const context = `${relativePath(process.cwd(), folder)}/${file} ${field} (${href})`
      assert(target, `${context} links to an unknown or unavailable destination`)
      assert(
        visibility[target.status] >= visibility[data.status],
        `${context} exposes ${target.status} course ${target.id} from a ${data.status} course`,
      )
    }
    check('source', data.source)
    for (const area of areas) check(`area ${area.id}`, area.url, 'content.ts')
    for (const tool of data.tools ?? []) check(`tool ${tool.id}`, tool.href)
    check('completion', data.completion?.href)
  }
}

export async function discoverCourses(roots: string[], preview = false) {
  const owners = new Map<string, string>()
  const targets = new Map<string, CourseManifest>()
  const entries: Entry[] = []
  const courseIds = new Set<string>()
  for (const root of roots) {
    for (const child of readdirSync(root, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name, 'en'),
    )) {
      if (!child.isDirectory() || child.name.startsWith('.')) continue
      const folder = join(root, child.name)
      try {
        const data: CourseManifest = JSON.parse(readFileSync(join(folder, 'course.json'), 'utf8'))
        if (child.name === 'cs50x')
          assert(
            data?.status === 'published',
            'CS50x supplies the initial offline lessons and must remain published',
          )
        if (child.name === 'cs50p')
          assert(
            data?.status !== 'draft',
            'CS50P supplies existing Python runtime assets. Keep it published or unlisted',
          )
        if (!preview && data?.status === 'draft') continue
        validateManifest(child.name, data)
        assert(!courseIds.has(data.id), `duplicate course ${data.id}`)
        courseIds.add(data.id)
        if (data.artwork)
          assert(existsSync(join(folder, data.artwork)), `missing artwork ${data.artwork}`)
        const workshop = data.tools?.find((tool) => !tool.href)
        if (workshop)
          assert(existsSync(join(folder, 'plugins.ts')), `missing plugins.ts for tool ${workshop.id}`)
        assert(existsSync(join(folder, 'evidence.ts')), 'missing evidence.ts')
        const file = pathToFileURL(join(folder, 'content.ts'))
        const { default: content } = await import(file.href)
        validateContent(data, content, owners)
        indexRoutes(targets, data, content)
        entries.push({ folder, data, areas: content.areas })
      } catch (error) {
        throw new Error(
          `${relativePath(process.cwd(), folder)}: ${error instanceof Error ? error.message : error}`,
          { cause: error },
        )
      }
    }
  }
  validateLinks(entries, targets)
  // Maintain the historical default, then other built-in paths, then sorted course folders.
  const rank = (item: Entry) => (item.data.id === 'cs50x' ? 0 : item.data.id === 'cs50p' ? 1 : 2)
  entries.sort((a, b) => rank(a) - rank(b) || a.data.id.localeCompare(b.data.id, 'en'))
  return { entries, owners }
}

export function generateIndexes(
  out: string,
  { entries, owners }: Awaited<ReturnType<typeof discoverCourses>>,
  preview: boolean,
) {
  mkdirSync(out, { recursive: true })
  function emit(name: string, lines: string[]) {
    const path = join(out, `${name}.ts`)
    const source = `// Generated by npm run courses. Edit the course folders instead.\n${lines.join('\n')}\n`
    if (!existsSync(path) || readFileSync(path, 'utf8') !== source) writeFileSync(path, source)
  }
  const quote = (value: unknown) => JSON.stringify(value)
  const pathTo = (folder: string) => relativePath(out, folder)
  const pluginEntries = entries.filter(({ folder }) => existsSync(join(folder, 'plugins.ts')))
  const journeyEntries = pluginEntries.filter(({ folder }) => existsSync(join(folder, 'journey.ts')))
  const imports = (items: Entry[], name: string) =>
    items.map(({ folder }, i) => `import item${i} from ${quote(`${pathTo(folder)}/${name}`)}`)
  const pairs = (items: Entry[]) => items.map(({ data }, i) => `  ${quote(data.id)}: item${i},`)
  const links = entries.map(({ data: { id, name, status, first, layout, theme } }) => {
    const prefix = id === 'cs50x' ? '#' : `#/${id}`
    return { id, name, status, first, layout, theme, prefix, home: id === 'cs50x' ? '#/home' : prefix }
  })
  // Keep the first download small: group IDs per course and delay presentation details.
  const groups: Record<string, string[]> = {}
  for (const [lesson, id] of owners) {
    groups[id] ??= []
    groups[id].push(lesson)
  }
  const directory = (matching: typeof links) => ({
    links: Object.fromEntries(matching.map((link) => [link.id, link])),
    lessonGroups: Object.fromEntries(matching.map(({ id }) => [id, groups[id].join(' ')])),
  })
  const published = links.filter((link) => link.status === 'published')
  const hidden = links.filter((link) => link.status !== 'published')
  // Historical Python bookmarks can be resolved even before the full catalogue loads.
  const legacy = directory(hidden.filter((link) => link.id === 'cs50p'))
  const extra = hidden.filter((link) => link.id !== 'cs50p')
  emit('unlisted', [
    "import type { CourseDirectory } from '../courseTypes'",
    `export const unlisted: CourseDirectory = ${quote(directory(extra))}`,
  ])
  emit('directory', [
    "import type { CourseDirectory } from '../courseTypes'",
    "export { unlisted } from './unlisted.ts'",
    `export const directory: CourseDirectory = ${quote(directory(published))}`,
  ])
  emit('registry', [
    "import type { CourseLink } from '../courseTypes'",
    "import { directory, unlisted } from './directory.ts'",
    `export const hasUnlisted = ${extra.some((link) => link.status === 'unlisted')}`,
    `export const preview = ${preview}`,
    `export const foundationSource = ${quote(entries.find(({ data }) => data.id === 'cs50x')?.data.source ?? '')}`,
    `export const links: Record<string,CourseLink> = { ...directory.links, ...${quote(legacy.links)}, ...unlisted.links }`,
    `export const lessonGroups:Record<string,string> = { ...directory.lessonGroups, ...${quote(legacy.lessonGroups)}, ...unlisted.lessonGroups }`,
  ])
  emit('details', [
    "import type { CourseManifest } from '../courseTypes'",
    'export const definitions: CourseManifest[] = [',
    ...entries.map(({ data, folder }) => {
      const { artwork, ...settings } = data
      return artwork
        ? `  {...${quote(settings)},artwork:new URL(${quote(`${pathTo(folder)}/${artwork}`)}, import.meta.url).href},`
        : `  ${quote(settings)},`
    }),
    ']',
  ])
  emit('content', [
    "import type { CourseContent } from '../courseTypes'",
    ...imports(entries, 'content'),
    'export const contents: Record<string, CourseContent> = {',
    ...pairs(entries),
    '}',
  ])
  emit('plugins', [
    "import type { CoursePlugin } from '../../engine/plugin'",
    ...imports(pluginEntries, 'plugins'),
    'export const coursePlugins: Record<string, readonly CoursePlugin[]> = {',
    ...pairs(pluginEntries),
    '}',
  ])
  // Browser controls for non-text editors run only in Playwright.
  emit('journeys', [
    "import type { PluginJourney } from '../../../journeys/plugin'",
    ...imports(journeyEntries, 'journey'),
    'export const pluginJourneys: Record<string, PluginJourney> = {',
    ...pairs(journeyEntries),
    '}',
  ])
  emit('evidence', [
    "import type { Evidence } from '../courseTypes'",
    ...imports(entries, 'evidence'),
    'export const records: Array<{ course:string; root:string; entries:Record<string,Evidence> }> = [',
    ...entries.map(({ data, folder }, i) => {
      const root = ['cs50x', 'cs50p'].includes(data.id)
        ? 'src/curriculum'
        : relativePath(process.cwd(), folder)
      return `  {course:${quote(data.id)}, root:${quote(root)}, entries:item${i} as Record<string,Evidence>},`
    }),
    ']',
  ])
}

export function courseRoots() {
  return [
    resolve('src/courses'),
    ...(process.env.CSLEARN_COURSE_ROOT ? [resolve(process.env.CSLEARN_COURSE_ROOT)] : []),
  ]
}
