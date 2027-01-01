import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { unzipSync, strFromU8 } from 'fflate'
import { paths } from '../src/curriculum'
import { key, emptyBook } from '../src/progress/book'
import { solve, fits } from '../journeys/interact'
import { workshopsFor } from '../src/progress/workshops'
import { pluginVersion, validPluginDraft } from '../src/engine/plugins'
import { pack } from '../src/courses/cs50sql/notebook'
const project = '/#/cs50sql/tools/casebook'
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const field = (page: Page, name: string) => page.getByRole('textbox', { name, exact: true })
test.skip(!paths.cs50sql, 'SQL course withdrawn')
test('returning detectives keep their notebook, completed mystery and next new investigation', async ({
  page,
}) => {
  let book = emptyBook()
  book.stops = paths.cs50sql.knownConcepts
    .filter((c) => !c.added)
    .map((c) => ({ conceptId: c.id, at: 100, mode: 'learn' }))
  book = workshopsFor({ pluginVersion, validPluginDraft }).edit(
    book,
    'cs50sql',
    'desk',
    1,
    pack('new', 'SELECT 42', 'My original note'),
  )
  await page.goto('/#/about')
  await page.evaluate(({ key, book }) => localStorage.setItem(key, JSON.stringify(book)), { key, book })
  await page.goto('/#/cs50sql')
  await page.reload()
  await expect(page.getByText(/16 completed lessons are saved.*46 new/)).toBeVisible()
  await page.getByRole('link', { name: 'Explore new lessons' }).click()
  await expect(page).toHaveURL(/learn\/cs50sql-manifest$/)
  await page.goto('/#/cs50sql/tools/desk')
  await page.getByText('Collected clues (16 of 16)').click()
  await expect(page.locator('.sql-board')).toContainText('Case closed')
  await expect(page.locator('[data-plugin-answer]')).toHaveValue('SELECT 42')
  await expect(page.locator('.sql-notes textarea')).toHaveValue('My original note')
})
test('duplicate inspections require a repair and a separate explanation', async ({ page }) => {
  const lesson = paths.cs50sql.byId.get('cs50sql-totals')
  if (!lesson) throw Error('Missing totals lesson')
  await page.goto(`/#/learn/${lesson.id}`)
  for (const step of lesson.steps.slice(0, 2)) {
    await solve(page, step)
    await button(page, 'Continue').click()
  }
  const query =
    'SELECT id,name,(SELECT IFNULL(SUM(people),0) FROM boardings WHERE boat=boats.id) AS total FROM boats'
  const editor = page.locator('[data-plugin-answer]')
  await editor.fill(query)
  await button(page, 'Run SQL').click()
  await expect(page.getByRole('table', { name: 'Result 1' })).toContainText('total')
  await page.getByRole('radio', { name: 'Boat names must be unique' }).check()
  await button(page, 'Check work').click()
  await expect(page.locator('.response')).toContainText('Your SQL works')
  await page.reload()
  await expect(editor).toHaveValue(query)
  await page.getByRole('radio', { name: /Two real groups/ }).check()
  await button(page, 'Check work').click()
  await expect(button(page, 'Finish lesson')).toBeVisible()
  await fits(page)
})
test('read links in reverse, stage quoted data, trace events and change one permission', async ({
  page,
}) => {
  const open = (id: string) => page.goto(`/#/learn/cs50sql-${id}`)
  await open('edges')
  const reverse = button(page, 'Reverse direction')
  await reverse.focus()
  await page.keyboard.press('Space')
  await expect(page.locator('.in-links')).toContainText('can refer to zero or one')
  await open('stage')
  await page.getByText('Preview CSV as text').click()
  const csv = page.getByLabel('Preview local CSV')
  const upload = (text: string) =>
    csv.setInputFiles({ name: 'file.csv', mimeType: 'text/csv', buffer: Buffer.from(text) })
  await upload('id,site\n007,"West, boat"\n')
  await expect(page.getByRole('table', { name: 'CSV preview' })).toContainText('007West, boat')
  await expect(page.getByRole('table', { name: 'raw records' })).toContainText('East, lamp')
  await upload('id,site\n007,"Unfinished')
  await expect(page.getByText('Close the quoted field.')).toBeVisible()
  await button(page, 'Restore sample').click()
  await fits(page)
  await open('islands')
  await button(page, 'Next event').click()
  await expect(page.locator('.in-timeline li')).toHaveCount(2)
  await button(page, 'Previous event').click()
  await expect(page.locator('.in-timeline li')).toHaveCount(1)
  await open('roles')
  await expect(page.locator('.in-roles')).toContainText('Auditor · Book · Denied')
  await button(page, 'Grant auditor booking').click()
  await expect(page.locator('.in-roles')).toContainText('Auditor · Book · Allowed')
  await page.getByRole('combobox', { name: 'Operation', exact: true }).selectOption('Delete')
  await expect(page.locator('.in-roles')).toContainText('Auditor · Delete · Denied')
})
test('a project survives interruption, fresh rebuilds, ZIP handover and full browser restore', async ({
  page,
}) => {
  test.setTimeout(85000)
  const press = (name: string) => button(page, name).click()
  const design = field(page, 'DESIGN.md')
  const ok = page.getByText(/Rebuild checks passed/)
  const load = page.getByLabel('Open project ZIP')
  const rebuild = async () => {
    await press('Check both files')
    await expect(ok).toBeVisible({ timeout: 20000 })
    await expect(page.getByRole('table', { name: 'original report 1' }).locator('td')).toHaveText([
      '8',
      'Reed',
      '9',
      'Juniper',
    ])
    await expect(page.getByRole('table', { name: 'changed report 1' }).locator('td')).toHaveText([
      '9',
      'Juniper',
    ])
  }
  await page.goto(project)
  await press('Check both files')
  await expect(page.getByText(/Write a schema first/)).toBeVisible()
  await design.fill('A library of harbour tools')
  await press('3 · Schema')
  await field(page, 'schema.sql').fill('CREATE TABLE')
  await press('Inspect schema')
  await expect(page.getByText(/Schema · incomplete input/)).toBeVisible()
  await page.reload()
  await expect(design).toHaveValue('A library of harbour tools')
  await press('Try radio example')
  await press('Cancel')
  await expect(design).toHaveValue('A library of harbour tools')
  await press('Try radio example')
  await press('Use radio example')
  await press('2 · Diagram')
  await press('Reverse direction')
  await expect(page.locator('.in-links')).toContainText('refers to one')
  await press('5 · Compare')
  await rebuild()
  const old = await field(page, 'changed.sql').inputValue()
  await field(page, 'changed.sql').fill('SELECT 1')
  await expect(ok).toHaveCount(0)
  await press('Check both files')
  await expect(page.getByText(/The report stayed the same/)).toBeVisible({ timeout: 15000 })
  await field(page, 'changed.sql').fill(old)
  await press('6 · Handover')
  const review = page.getByRole('checkbox').first()
  await review.check()
  const download = page.waitForEvent('download')
  await press('Download project ZIP')
  const file = await (await download).path()
  const files = unzipSync(await readFile(file))
  expect(strFromU8(files['changed.sql'])).toBe(old)
  expect(Object.keys(files)).toHaveLength(10)
  await load.setInputFiles({
    name: 'partial.zip',
    mimeType: 'application/zip',
    buffer: Buffer.from('partial'),
  })
  await expect(page.getByText(/Your draft is unchanged/)).toBeVisible()
  await expect(review).toBeChecked()
  await press('Start empty')
  await press('Use empty project')
  await expect(design).toHaveValue('')
  await load.setInputFiles(file)
  await press('Use imported project')
  await expect(design).toHaveValue(/Radio returns/)
  await expect(page.locator('.case-results')).toHaveCount(0)
  await press('6 · Handover')
  await expect(review).not.toBeChecked()
  await review.check()
  await rebuild()
  await fits(page)
  await page.goto('/#/cs50sql/data')
  const backup = page.waitForEvent('download')
  await press('Download backup')
  const snapshot = await (await backup).path()
  await press('Clear saved work')
  await press('Clear this browser')
  await page.getByLabel('Choose a backup').setInputFiles(snapshot)
  await press('Restore this backup')
  await page.goto(project)
  await page.reload()
  await expect(design).toHaveValue(/Radio returns/)
  await expect(page.locator('.case-results')).toHaveCount(0)
  await press('6 · Handover')
  await expect(review).toBeChecked()
  await rebuild()
})
