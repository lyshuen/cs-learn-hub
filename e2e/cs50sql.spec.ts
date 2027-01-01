import { expect, test, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { chooseCourse, expectCourse } from './coursePicker'
import { fits, solve } from '../journeys/interact'
import { key, type Book } from '../src/progress/book'
import { paths } from '../src/curriculum'
import { courses } from '../src/curriculum/fullCourses'

const notebook = '/#/cs50sql/tools/desk'
const editor = (page: Page) => page.getByRole('textbox', { name: 'SQL editor', exact: true })
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const read = (page: Page): Promise<Book> =>
  page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '{"attempts":[]}'), key)
const result = (page: Page) => page.getByRole('table', { name: 'Result 1' })
const run = (page: Page) => button(page, 'Run SQL').click()
const check = (page: Page) => button(page, 'Check evidence').click()

test.skip(!courses.cs50sql, 'Course withdrawn from the release registry')

test('investigate, correct an error, resume a query and collect the first clue', async ({ page }) => {
  const wasm: string[] = []
  page.on('request', (request) => {
    if (request.url().endsWith('.wasm')) wasm.push(request.url())
  })
  await page.goto('/')
  await chooseCourse(page, 'cs50sql')
  await expect(page.locator('h1')).toHaveText('SQL Detective')
  await expect(page.locator('.course-outline section')).toHaveCount(8)
  await expect(page.locator('.course-outline .path-part')).toHaveCount(62)
  await expect(page.locator('.course-art img')).toHaveJSProperty('naturalWidth', 800)
  await page.getByRole('link', { name: 'Start lesson', exact: true }).click()
  await expect(editor(page)).toHaveValue('SELECT * FROM books;')
  expect(wasm).toEqual([])
  await editor(page).press('Control+Enter')
  await expect(result(page).locator('tbody tr')).toHaveCount(5)
  expect(wasm.some((url) => url.includes('sql-wasm-browser-'))).toBe(true)
  expect((await read(page)).attempts).toHaveLength(0)
  await fits(page)
  await editor(page).fill('SELECT titel FROM books')
  await expect(result(page)).toHaveCount(0)
  await check(page)
  await expect(page.locator('.response')).toContainText('no such column')
  await button(page, 'Hint').click()
  await editor(page).fill('SELECT title FROM books ORDER BY id DESC;')
  await chooseCourse(page, 'cs50p')
  await chooseCourse(page, 'cs50sql')
  await page.getByRole('link', { name: 'Resume lesson', exact: true }).click()
  await page.reload()
  await expect(editor(page)).toHaveValue('SELECT title FROM books ORDER BY id DESC;')
  await check(page)
  await button(page, 'Continue').click()
  await editor(page).fill("SELECT id, shelf FROM books WHERE title='Tide Atlas';")
  await check(page)
  await button(page, 'Continue').click()
  await editor(page).fill('SELECT id FROM books WHERE id=23;')
  await check(page)
  await expect(page.locator('.response')).toContainText('changed records')
  await editor(page).fill("SELECT id FROM books WHERE returned IS NULL AND title='Tide Atlas';")
  await check(page)
  await expect(page.locator('.response')).toContainText('brass anchor')
  await expect(editor(page)).toHaveJSProperty('readOnly', true)
  await button(page, 'Finish lesson').click()
  await page.getByRole('link', { name: 'Detective notebook', exact: true }).click()
  await page.getByText('Collected clues (1 of 16)').click()
  await expect(page.locator('.sql-board')).toContainText('Copy 23 is missing')
  await expect(page.locator('.sql-board')).not.toContainText('Case closed')
  const book = await read(page)
  expect(book.attempts).toHaveLength(5)
  expect(book.attempts.at(-1)?.independent).toBe(false)
})

test('the notebook preserves notes, protects edited scripts, and exports runnable practice tables', async ({
  page,
}) => {
  await page.goto(notebook)
  await run(page)
  await expect(result(page)).toContainText('Brass key')
  await page.getByText('My investigation notes').click()
  const notes = page.getByRole('textbox', { name: /What do you know/ })
  await notes.fill('Need a second witness')
  await editor(page).fill('SELECT 7;')
  const file = page.getByLabel('Practice file')
  await file.selectOption('cs50sql-passes')
  await button(page, 'Cancel').click()
  await expect(editor(page)).toHaveValue('SELECT 7;')
  await file.selectOption('cs50sql-passes')
  await button(page, 'Replace script').click()
  await button(page, 'visits').click()
  await expect(page.getByRole('table', { name: 'visits records' })).toContainText('Gallery')
  const sql = "SELECT pass FROM visits WHERE room='Gallery' ORDER BY hour;"
  await editor(page).fill(sql)
  await button(page, 'Reset SQL').click()
  await expect(editor(page)).toHaveValue('SELECT * FROM passes;')
  await button(page, 'Undo reset').click()
  await expect(page.getByText('Draft saved on this device.')).toBeVisible()
  await page.reload()
  await expect(editor(page)).toHaveValue(sql)
  await page.getByText('My investigation notes').click()
  await expect(notes).toHaveValue('Need a second witness')
  await run(page)
  await expect(result(page).locator('td')).toHaveText(['2', '7'])
  await fits(page)
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    button(page, 'Download SQL').click(),
  ])
  expect(download.suggestedFilename()).toBe('detective.sql')
  const source = await readFile(await download.path(), 'utf8')
  expect(source).toContain('CREATE TABLE visits')
  expect(source).toContain(sql)
  expect(source).not.toContain('Need a second witness')
  expect((await read(page)).attempts).toHaveLength(0)
  await page.goto('/#/cs50sql/data')
  const [backup] = await Promise.all([
    page.waitForEvent('download'),
    button(page, 'Download backup').click(),
  ])
  await button(page, 'Clear saved work').click()
  await button(page, 'Clear this browser').click()
  await expect(page.getByText(/Saved work cleared/)).toBeVisible()
  await page.getByLabel('Choose a backup').setInputFiles(await backup.path())
  await button(page, 'Restore this backup').click()
  await page.goto(notebook)
  await expect(file).toHaveValue('cs50sql-passes')
  await expect(editor(page)).toHaveValue(sql)
  await expect(result(page)).toHaveCount(0)
  await page.getByText('My investigation notes').click()
  await expect(notes).toHaveValue('Need a second witness')
})

test('an unavailable or cancelled SQL worker leaves the guest record intact', async ({
  page,
  context,
}) => {
  await page.goto('/#/learn/cs50sql-library')
  await editor(page).fill('SELECT title FROM books;')
  await context.setOffline(true)
  try {
    await check(page)
    await expect(page.locator('form')).toContainText('No attempt was recorded.', { timeout: 12000 })
  } finally {
    await context.setOffline(false)
  }
  await editor(page).fill(
    'WITH RECURSIVE n(i) AS (VALUES (1) UNION ALL SELECT i+1 FROM n) SELECT MAX(i) FROM n;',
  )
  await run(page)
  await button(page, 'Stop run').click()
  await expect(page.locator('.sql-status')).toContainText('Run stopped.')
  await check(page)
  await button(page, 'Stop check').click()
  expect((await read(page)).attempts).toHaveLength(0)
  await editor(page).fill('SELECT title FROM books;')
  await check(page)
  await expect(page.locator('.response')).toContainText('Lead confirmed')
  expect((await read(page)).attempts).toHaveLength(1)
})

test('a well-formed final report still needs a defensible conclusion', async ({ page }) => {
  await page.goto('/#/learn/cs50sql-verdict')
  const lesson = paths.cs50sql.byId.get('cs50sql-verdict')
  if (!lesson) throw new Error('Missing case')
  for (const task of lesson.steps.slice(0, 2)) {
    await solve(page, task)
    await button(page, 'Continue').click()
  }
  const report =
    'CREATE VIEW verdict AS SELECT copy, room, keeper, purpose FROM moves JOIN cards USING(box) JOIN rooms USING(room) WHERE copy=23 AND signed=1 ORDER BY hour DESC LIMIT 1;'
  await editor(page).fill(report)
  await run(page)
  await expect(result(page).locator('td')).toHaveText(['23', 'Loft', 'Inez', 'Flood rescue'])
  const wrong = page.getByRole('radio', { name: /The Quay exported/ })
  await wrong.check()
  await check(page)
  await expect(page.locator('.response')).toContainText('no signature')
  await page.reload()
  await expect(wrong).toBeChecked()
  await expect(editor(page)).toHaveValue(report)
  await page.getByRole('radio', { name: /Ask Inez/ }).check()
  await check(page)
  await expect(page.locator('.response')).toContainText('Case closed')
  await expect(wrong).toBeDisabled()
  await button(page, 'Finish lesson').click()
  await page.getByRole('link', { name: 'Case database', exact: true }).click()
  await expectCourse(page, 'cs50sql')
  await expect(page.locator('h1')).toHaveText('Case database')
})

test('course-specific search, worked previews and credits are independent of the CS50x SQL models', async ({
  page,
}) => {
  await page.goto('/#/cs50sql/about')
  await page.getByText('How the experiments work').click()
  await expect(page.locator('main')).toContainText('SQLite')
  await expect(page.locator('main')).toContainText('Carter Zenke')
  await page.getByRole('link', { name: 'Find a question' }).click()
  await expect(page.getByRole('link', { name: /CS50 SQL source/ })).toHaveCount(8)
  await page.getByRole('searchbox').fill('trigger')
  for (const id of ['audit', 'maintenance'])
    await expect(page.locator(`.path-part[href="#/learn/cs50sql-${id}"]`)).toBeVisible()
  const before = await read(page)
  await page.goto('/#/author/cs50sql-audit/previous')
  await button(page, 'Load example').click()
  await run(page)
  await expect(result(page).locator('td')).toHaveText(['2', '19', '6', '21', '6', '22'])
  await expect(page.locator('.sql-status')).toContainText('sample edits')
  await check(page)
  await expect(page.locator('.response')).toContainText('Lead confirmed')
  expect(await read(page)).toEqual(before)
})
