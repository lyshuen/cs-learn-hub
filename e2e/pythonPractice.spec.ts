import { expect, test, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { unzipSync, strFromU8 } from 'fflate'
import { paths } from '../src/curriculum'
import { key, emptyBook } from '../src/progress/book'
import { solve, fits } from '../journeys/interact'

const saved = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}'), key)
const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
const field = (p: Page, name: string) => p.getByRole('textbox', { name, exact: true })
const openChallenge = async (page: Page, id: string) => {
  const lesson = paths.cs50p.byId.get(id)
  if (!lesson) throw Error(id)
  await page.goto(`/#/learn/${id}`)
  for (const task of lesson.steps.slice(0, 2)) {
    await solve(page, task)
    await button(page, 'Continue').click()
  }
  await expect(page.locator('[data-plugin-answer]')).toHaveValue('')
}
test('a previous Python graduate can find the additions without losing the project', async ({
  page,
}) => {
  const book = emptyBook()
  book.stops = paths.cs50p.knownConcepts
    .filter((c) => !c.added)
    .map((c) => ({ conceptId: c.id, at: 100, mode: 'learn' }))
  book.python = { project: { code: 'print(42)', tests: '', input: '', notes: 'still here' } }
  await page.goto('/#/about')
  await page.evaluate(({ key, book }) => localStorage.setItem(key, JSON.stringify(book)), { key, book })
  await page.goto('/#/cs50p')
  await page.reload()
  await expect(page.getByText(/21 completed lessons are saved.*59 new/)).toBeVisible()
  await page.getByRole('link', { name: 'Explore new lessons' }).click()
  await expect(page).toHaveURL(/learn\/p-run$/)
  await page.goto('/#/cs50p/workshop/project')
  await expect(field(page, 'project.py')).toHaveValue('print(42)')
  await expect(field(page, 'Project notes')).toHaveValue('still here')
})
test('write the garden survey, recover a blocked engine and keep an edited solution separate', async ({
  page,
  context,
}) => {
  test.setTimeout(85000)
  await openChallenge(page, 'p-garden')
  const survey = `from collections import Counter
def survey(plots):
    return dict(Counter(s.strip() for p in plots for s in p if s.strip()))`
  const editor = page.locator('[data-plugin-answer]')
  await editor.fill(survey)
  const before = (await saved(page)).attempts
  await context.setOffline(true)
  try {
    await button(page, 'Check work').click()
    await expect(page.locator('form')).toContainText('No attempt was recorded.', { timeout: 20000 })
    expect((await saved(page)).attempts).toEqual(before)
  } finally {
    await context.setOffline(false)
  }
  await page.reload()
  await expect(editor).toHaveValue(survey)
  await button(page, 'Run examples').press('Enter')
  await expect(page.getByRole('status', { name: 'Practice output' })).toContainText(
    '2 of 2 tests passed',
    { timeout: 20000 },
  )
  expect((await saved(page)).attempts).toEqual(before)
  await fits(page)
  await button(page, 'Check work').click()
  await button(page, 'Finish lesson').click({ timeout: 20000 })
  await page.getByRole('link', { name: 'Edit your solution' }).click()
  await expect(page).toHaveURL(/cs50p\/workshop\/p-garden\/apply$/)
  const code = field(page, 'project.py')
  await expect(code).toHaveValue(survey)
  await code.fill(`${survey}\n# My own trial`)
  await button(page, 'Run tests').click()
  await expect(page.getByRole('region', { name: 'Python output' })).toContainText(
    '5 of 5 tests passed',
    { timeout: 20000 },
  )
  await page.goto('/#/learn/p-garden')
  await page.getByRole('link', { name: 'Edit your solution' }).click()
  await expect(code).toHaveValue(`${survey}\n# My own trial`)
  expect((await saved(page)).attempts.at(-1).answer).toBe(survey)
})
test('a weak return desk suite identifies the escaped faults before a repair', async ({ page }) => {
  test.setTimeout(70000)
  await openChallenge(page, 'p-returns-desk')
  const tests = field(page, 'test_project.py')
  const weak = 'from project import allowed\ndef test_end():\n    assert allowed(14)'
  await tests.fill(weak)
  await button(page, 'Check work').click()
  await expect(page.locator('form')).toContainText(/day 15.*negative age/, { timeout: 20000 })
  await tests.fill(
    weak +
      '\n    assert not allowed(15)\n    try:\n        allowed(-1)\n    except ValueError:\n        return\n    assert False',
  )
  await button(page, 'Check work').click()
  await button(page, 'Finish lesson').click({ timeout: 20000 })
  await page.getByRole('link', { name: 'Edit your solution' }).click()
  await button(page, 'test_project.py').click()
  await expect(tests).toHaveValue(/except ValueError/)
})
test('local project checks, private review, backup and reproducible handover stay independent', async ({
  page,
}) => {
  test.setTimeout(75000)
  const project = '/#/cs50p/workshop/project'
  await page.goto(project)
  const code = field(page, 'project.py')
  const source = (await code.inputValue()).replace('count < capacity', 'count <= capacity')
  await code.fill(source)
  await field(page, 'Program input').fill('8 12')
  const checklist = page.getByText(/Project checklist ·/)
  await checklist.click()
  await page.getByLabel(/Name a user/).fill('Private scope idea')
  await page.getByLabel('I can explain who benefits.').check()
  await page.getByLabel(/Write a title/).fill('Ferry seats. Type the group sizes on one line.')
  const expected = page.getByLabel(/Expected output for/)
  await expected.fill('Wait')
  await button(page, 'Check my project').click()
  await expect(page.getByText(/Output differs/)).toBeVisible({ timeout: 20000 })
  await expected.fill('All aboard!\nFree seats: 0')
  await button(page, 'Check my project').click()
  await expect(page.getByText(/Passed. The example matched/)).toBeVisible({ timeout: 25000 })
  await fits(page)
  await page.goto('/#/data')
  const backup = page.waitForEvent('download')
  await button(page, 'Download backup').click()
  const file = await (await backup).path()
  await button(page, 'Clear saved work').click()
  await button(page, 'Clear this browser').click()
  await page.getByLabel('Choose a backup').setInputFiles(file)
  await button(page, 'Restore this backup').click()
  await page.goto(project)
  await page.reload()
  await expect(checklist).toContainText('1 of 5 reviewed')
  await checklist.click()
  await expect(page.getByText(/Passed. The example matched/)).toBeVisible()
  const download = page.waitForEvent('download')
  await button(page, 'Download handover ZIP').click()
  const files = unzipSync(await readFile(await (await download).path()))
  expect(strFromU8(files['project.py'])).toEqual(source)
  expect(strFromU8(files['test_project.py'])).toContain('def test_can_board')
  expect(strFromU8(files['README.md'])).toContain('Ferry seats.')
  expect(strFromU8(files['README.md'])).not.toContain('Private scope')
  await code.fill(`${source}\n# New draft`)
  await expect(page.getByText(/No local check for this revision/)).toBeVisible()
  await expect(page.getByLabel('I can explain who benefits.')).toBeChecked()
  await button(page, 'Run tests').click()
  await expect(page.getByRole('region', { name: 'Python output' })).toContainText(
    '3 of 3 tests passed',
    { timeout: 20000 },
  )
})
