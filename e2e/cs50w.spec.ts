import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { unzipSync, strFromU8 } from 'fflate'
import { paths } from '../src/curriculum'
import { courses } from '../src/curriculum/fullCourses'
import { key, type Book } from '../src/progress/book'
import { chooseCourse } from './coursePicker'
import { fits, solve } from '../journeys/interact'

const portfolio = '/#/cs50w/tools/portfolio'
const editor = (page: Page) => page.locator('[data-plugin-answer]')
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const phone = (page: Page) => page.frameLocator('iframe[title="Phone preview"]')
const project = (page: Page) => page.locator('.ws-picker select')
const read = (page: Page): Promise<Book> =>
  page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{"attempts":[]}'), key)
test.skip(!courses.cs50w, 'Course withdrawn from the release registry')

test('a custom café solution survives course switches, portfolio edits, download and backup', async ({
  page,
}) => {
  const runtimes: string[] = []
  page.on('request', (r) => {
    if (/\.wasm$|\/jsWorker-/.test(r.url())) runtimes.push(r.url())
  })
  await page.goto('/')
  await chooseCourse(page, 'cs50w')
  await expect(page.locator('h1')).toHaveText('Web Studio')
  await expect(page.locator('.course-outline section')).toHaveCount(10)
  await expect(page.locator('.course-outline .path-part')).toHaveCount(88)
  await expect(page.locator('.course-art img')).toHaveJSProperty('naturalWidth', 800)
  await page.getByRole('link', { name: 'Start lesson', exact: true }).click()
  const menu = paths.cs50w.byId.get('cs50w-menu')
  if (!menu) throw Error('Missing menu lesson')
  const code = editor(page)
  const before = await code.inputValue()
  const desired = before.replace('<p>Harbour Café</p>', '<h1>Harbour Café</h1>')
  await code.fill(desired)
  await expect(phone(page).getByRole('heading', { level: 1 })).toHaveText('Harbour Café')
  await button(page, 'Undo').click()
  await expect(code).toHaveValue(before)
  await button(page, 'Redo').click()
  await expect(code).toHaveValue(desired)
  await chooseCourse(page, 'cs50p')
  await chooseCourse(page, 'cs50w')
  await page.getByRole('link', { name: 'Resume lesson', exact: true }).click()
  await expect(code).toHaveValue(desired)
  await button(page, 'Check work').click()
  await button(page, 'Continue').click()
  await solve(page, menu.steps[1])
  await button(page, 'Continue').click()
  await code.fill(desired)
  await button(page, 'Check work').click()
  await expect(page.locator('.response')).toContainText('Try a change')
  const personal = desired
    .replace('Open daily', 'Open today')
    .replace('<p>Toast', '<h2>Breakfast</h2>\n  <p>Toast')
  await solve(page, menu.steps[2], personal)
  await button(page, 'Finish lesson').click()
  await page.getByRole('link', { name: 'Studio portfolio', exact: true }).click()
  await project(page).selectOption('cafe')
  await expect(code).toHaveValue(personal)
  const custom = personal.replace('Harbour Café', 'Cocoa Hut')
  await code.fill(custom)
  await expect(phone(page).getByRole('heading', { level: 1 })).toHaveText('Cocoa Hut')
  await page.reload()
  await expect(code).toHaveValue(custom)
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    button(page, 'Download source (.zip)').click(),
  ])
  expect(download.suggestedFilename()).toBe('web-studio-cafe.zip')
  const files = unzipSync(new Uint8Array(await readFile(await download.path())))
  expect(strFromU8(files['index.html'])).toContain(custom)
  expect(strFromU8(files['style.css'])).toContain('button { width: 520px; }')
  expect((await read(page)).attempts).toHaveLength(4)
  expect(runtimes).toEqual([])
  await page.goto('/#/cs50w/data')
  const [backup] = await Promise.all([
    page.waitForEvent('download'),
    button(page, 'Download backup').click(),
  ])
  await button(page, 'Clear saved work').click()
  await button(page, 'Clear this browser').click()
  await page.getByLabel('Choose a backup').setInputFiles(await backup.path())
  await button(page, 'Restore this backup').click()
  await page.goto(portfolio)
  await expect(project(page)).toHaveValue('cafe')
  await expect(code).toHaveValue(custom)
  await button(page, 'Reset file').click()
  await expect(code).toHaveValue(personal)
  await expect(page.getByText(/Your solution/)).toHaveCount(1)
  await fits(page)
})

test('responsive preview switches actual viewport widths and keeps external content out', async ({
  page,
}) => {
  const external: string[] = []
  page.on('request', (r) => {
    if (r.url().includes('example.org')) external.push(r.url())
  })
  await page.goto('/#/learn/cs50w-mobile')
  await button(page, 'Compare').click()
  const desktop = page.frameLocator('iframe[title="Desktop preview"]')
  await expect(desktop.getByRole('button')).toHaveCSS('width', '420px')
  await editor(page).fill('button {width:100%; max-width:360px}')
  await expect(phone(page).getByRole('button')).toHaveCSS('width', '276px')
  await expect(desktop.getByRole('button')).toHaveCSS('width', '360px')
  await expect(page.locator('iframe').first()).toHaveAttribute('sandbox', 'allow-same-origin')
  await fits(page)
  await editor(page).fill('body { background-image: url("https://example.org/photo"); }')
  await expect(page.locator('.ws-error')).toContainText('local CSS')
  await page.goto('/#/learn/cs50w-menu')
  await editor(page).fill('<img src="https://example.org/photo">')
  await expect(page.locator('.ws-error')).toContainText('<img>')
  await editor(page).fill('<button onclick="alert(1)">X</button>')
  await expect(page.locator('.ws-error')).toContainText('onclick')
  await editor(page).fill('<script>location.href = "https://example.org"</script>')
  await expect(page.locator('.ws-error')).toContainText('<script>')
  expect(external).toEqual([])
  expect((await read(page)).attempts).toHaveLength(0)
})

test('JavaScript connects to real buttons, rewinds clicks and recovers from a stopped run', async ({
  page,
}) => {
  await page.goto('/#/learn/cs50w-clicks')
  const code = editor(page)
  await code.fill('while(true) {}')
  await button(page, 'Run script').click()
  await expect(page.locator('.ws-error')).toContainText('Run stopped')
  await code.fill(
    "const count = document.querySelector('#count');\ndocument.getElementById('add').onclick=()=>count.textContent=Number(count.textContent)+1;",
  )
  await button(page, 'Run script').click()
  await expect(page.getByText(/Connected\. Try the buttons/)).toBeVisible()
  const frame = phone(page)
  for (const count of ['1', '2']) {
    await frame.getByRole('button', { name: 'Add' }).click()
    await expect(frame.locator('#count')).toHaveText(count)
  }
  await button(page, 'Undo click').click()
  await expect(frame.locator('#count')).toHaveText('1')
  await button(page, 'Restart preview').click()
  await expect(frame.locator('#count')).toHaveText('0')
  await page.reload()
  await expect(code).toHaveValue(/getElementById/)
  await expect(frame.locator('#count')).toHaveText('0')
  expect((await read(page)).attempts).toHaveLength(0)
  await button(page, 'Check work').click()
  await expect(page.locator('.response')).toContainText('Change verified')
})

test('preview samples and failed simulation paths are separate from checks', async ({ page }) => {
  await page.goto('/#/learn/cs50w-fare')
  await button(page, 'Run samples').click()
  await expect(page.locator('.ws-panel pre[role="status"]')).toContainText('cost(')
  await page.goto('/#/learn/cs50w-models')
  await button(page, 'Run SQL').click()
  await expect(page.getByRole('region', { name: 'Query result 1' })).toContainText('Wallet')
  await page.goto('/#/learn/cs50w-pipeline')
  await page.getByLabel('Fail a job').selectOption('test')
  await expect(page.locator('tbody tr').last()).toContainText('Passed')
  await editor(page).fill('test\ndeploy@main: test')
  await expect(page.locator('tbody tr').last()).toContainText('Blocked')
  await page.getByLabel('Branch').selectOption('feature')
  await expect(page.locator('tbody tr').last()).toContainText('Skipped')
  expect((await read(page)).attempts).toHaveLength(0)
})

test('an independent full-stack app traces success, missing paths, invalid fields and an empty result', async ({
  page,
}) => {
  const outside: string[] = []
  page.on('request', (r) => {
    if (
      r.url().startsWith('http') &&
      new URL(r.url()).origin !== new URL(page.url()).origin &&
      page.url() !== 'about:blank'
    )
      outside.push(r.url())
  })
  await page.goto(portfolio)
  const frame = phone(page)
  const field = frame.getByRole('textbox')
  const submit = frame.getByRole('button', { name: 'Find activities' })
  await submit.click()
  await button(page, 'Pause').click()
  await button(page, '1 · Browser').click()
  await expect(page.locator('.ws-live pre')).toContainText('GET /search/?value=8')
  await button(page, 'Next step').click()
  await expect(page.locator('.ws-live pre')).toContainText('Received GET')
  await button(page, '4 · Database').click()
  await expect(page.locator('.ws-live pre')).toContainText(':value = 8')
  await button(page, '6 · Updated page').click()
  await expect(frame.locator('output')).toContainText('Lighthouse tour')
  await expect(frame.locator('output')).not.toContainText('Pottery lesson')
  await button(page, 'Replay').click()
  await button(page, 'Pause').click()
  await field.fill('')
  await submit.click()
  await button(page, '5 · Updated page').click()
  await expect(page.locator('.ws-status')).toHaveText('HTTP 400')
  await expect(page.getByRole('button', { name: /Database/ })).toHaveCount(0)
  await page.getByRole('combobox', { name: 'Path', exact: true }).selectOption('/missing/')
  await submit.click()
  await button(page, '4 · Updated page').click()
  await expect(page.locator('.ws-status')).toHaveText('HTTP 404')
  await page.getByRole('combobox', { name: 'Path', exact: true }).selectOption('/search/')
  await page.getByRole('combobox', { name: 'Method', exact: true }).selectOption('POST')
  await submit.click()
  await button(page, '4 · Updated page').click()
  await expect(page.locator('.ws-status')).toHaveText('HTTP 405')
  await page.getByRole('combobox', { name: 'Method', exact: true }).selectOption('GET')
  await field.fill('1')
  await submit.click()
  await button(page, '6 · Updated page').click()
  await expect(page.locator('.ws-status')).toHaveText('HTTP 200')
  await expect(frame.locator('output')).toHaveText('Try a bigger budget')
  await button(page, 'data.sql').click()
  await editor(page).fill(
    `${await editor(page).inputValue()}\nINSERT INTO activities VALUES ('New pier', 1);`,
  )
  await button(page, 'main.js').click()
  await editor(page).fill('function describe(rows){return "First up · "+rows[0][0]}')
  await page.reload()
  await submit.click()
  await button(page, '6 · Updated page').click()
  await expect(frame.locator('output')).toHaveText('First up · New pier')
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    button(page, 'Download source (.zip)').click(),
  ])
  const files = unzipSync(new Uint8Array(await readFile(await download.path())))
  for (const name of [
    'index.html',
    'style.css',
    'main.js',
    'data.sql',
    'query.sql',
    'view.py',
    'app.py',
    'client.js',
    'brief.txt',
    'README.txt',
  ])
    expect(files[name]).toBeTruthy()
  expect(strFromU8(files['data.sql'])).toContain('New pier')
  expect(strFromU8(files['main.js'])).toContain('First up')
  expect((await read(page)).attempts).toHaveLength(0)
  expect(outside).toEqual([])
  await fits(page)
})

test('a blocked worker preserves the answer without recording a failure', async ({ page, context }) => {
  await page.goto('/#/learn/cs50w-prices')
  const code = 'function sum(a,b){return Number(a)+Number(b)}'
  await editor(page).fill(code)
  await context.setOffline(true)
  try {
    await button(page, 'Check work').click()
    await expect(page.locator('form')).toContainText('No attempt was recorded.', { timeout: 12000 })
  } finally {
    await context.setOffline(false)
  }
  await expect(editor(page)).toHaveValue(code)
  expect((await read(page)).attempts).toHaveLength(0)
  await button(page, 'Check work').click()
  await expect(page.locator('.response')).toContainText('Change verified')
})

test('the playground replays form input, remembers edits and can display both previews at full size', async ({
  page,
}) => {
  await page.goto(portfolio)
  await project(page).selectOption('playground')
  await button(page, 'Run script').click()
  await expect(page.getByText('Connected. Try the buttons.')).toBeVisible()
  const frame = phone(page)
  await frame.getByRole('textbox').fill('Rose')
  await frame.getByRole('button').click()
  await expect(frame.locator('output')).toHaveText('Welcome, Rose!')
  await button(page, 'Compare').click()
  await button(page, 'Enlarge preview').click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('iframe')).toHaveCount(2)
  await expect(dialog.frameLocator('iframe[title="Desktop preview"]').locator('output')).toHaveText(
    'Welcome, Rose!',
  )
  await button(page, 'Close preview').click()
  await expect(dialog).toHaveCount(0)
  await button(page, 'main.js').click()
  const edited = (await editor(page).inputValue()).replace('Welcome', 'Good morning')
  await editor(page).fill(edited)
  await project(page).selectOption('own')
  await project(page).selectOption('playground')
  await page.reload()
  await button(page, 'main.js edited').click()
  await expect(editor(page)).toHaveValue(edited)
  await button(page, 'Run script').click()
  await expect(page.getByText('Connected. Try the buttons.')).toBeVisible()
  await frame.getByRole('button').click()
  await expect(frame.locator('output')).toHaveText('Good morning, Kite!')
})

test('earlier answers cannot bypass the HTML and CSS client challenges', async ({ page }) => {
  test.setTimeout(60000)
  const { example } = await import('../src/engine/author')
  for (const id of ['cs50w-menu', 'cs50w-mobile', 'cs50w-layout']) {
    const lesson = paths.cs50w.byId.get(id)
    if (!lesson) throw Error('Missing studio lesson')
    const challenge = lesson.steps[2]
    await page.goto(`/#/author/${id}/${challenge.id}`)
    for (const task of [...lesson.steps.slice(0, 2), ...lesson.reviews]) {
      await editor(page).fill(example(task))
      await button(page, 'Check work').click()
      await expect(page.locator('.response')).toContainText('Try a change')
    }
    await button(page, 'Load example').click()
    await button(page, 'Check work').click()
    await expect(page.locator('.response')).toContainText(challenge.insight)
  }
})
