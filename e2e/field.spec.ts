import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { strFromU8, unzipSync } from 'fflate'
import { emptyBook, key } from '../src/progress/book'
import { paths } from '../src/curriculum'

test('the original completion survives an expansion and the new work is available', async ({ page }) => {
  const book = emptyBook()
  book.stops = paths.cs50x.lessons
    .filter((l) => !l.id.startsWith('cs50x-'))
    .map((l) => ({ conceptId: l.id, mode: 'learn', at: Date.now() - 1000 }))
  await page.goto('/#/about')
  await page.evaluate(({ key, book }) => localStorage.setItem(key, JSON.stringify(book)), { key, book })
  await page.goto('/#/home')
  await page.reload()
  await expect(page.getByText('Original path complete')).toBeVisible()
  await expect(page.getByText(/43 completed lessons are saved.*67 new/)).toBeVisible()
  await page.getByRole('link', { name: 'Explore new lessons' }).click()
  await expect(page).toHaveURL(/learn\/cs50x-encoding/)
})
test('trace sharing and copying, preserve a partial answer and recover from short capacity', async ({
  page,
}) => {
  await page.goto('/#/learn/cs50x-copies')
  const connection = page.getByRole('combobox', { name: 'Connection', exact: true })
  await connection.selectOption('Share storage')
  await page.reload()
  await expect(connection).toHaveValue('Share storage')
  const size = page.getByLabel('Capacity in bytes')
  await size.fill('3')
  const check = page.getByRole('button', { name: 'Check work' })
  await check.click()
  await expect(page.getByText(/Leave room for a zero/)).toBeVisible()
  await size.fill('4')
  await page.getByRole('button', { name: 'Set B[0] to B' }).click()
  await expect(page.getByText('A reads BED. B reads BED.')).toBeVisible()
  await connection.selectOption('Copy bytes')
  await expect(page.getByText('A reads RED. B reads BED.')).toBeVisible()
  await connection.selectOption('Share storage')
  await check.click()
  await expect(page.getByText('Check passed', { exact: true })).toBeVisible()
})
test('project workbench keeps an independent checkpoint and exports code, tests and notes', async ({
  page,
}) => {
  test.setTimeout(65000)
  await page.goto('/#/cs50x/tools/field')
  const code = page.getByRole('textbox', { name: 'project.py', exact: true })
  const input = page.getByLabel(/Sample input/)
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const output = page.locator('.fx-output')
  const first =
    'def double(n):\n    return n + n\n\nif __name__ == "__main__":\n    print(double(int(input())))'
  await code.fill(first)
  await input.fill('4')
  await button('Run project').click()
  await expect(output).toContainText('8', { timeout: 25000 })
  await button('Save checkpoint').click()
  await code.fill(first.replace('n + n', 'n * 2'))
  await input.fill('-3')
  await page.reload()
  await expect(code).toHaveValue(first.replace('n + n', 'n * 2'))
  await button('Compare versions').click()
  await expect(output).toContainText(/Checkpoint.*-6.*Current revision.*-6/s, { timeout: 25000 })
  await page.getByText('Write and run Python tests').click()
  await page
    .getByRole('textbox', { name: 'test_project.py', exact: true })
    .fill('from project import double\ndef test_edge():\n    assert double(0) == 0')
  await button('Run tests').click()
  await expect(output).toContainText('1 of 1 tests passed', { timeout: 20000 })
  await page.getByLabel(/Private walkthrough/).fill('Run twice with different signs.')
  const downloaded = page.waitForEvent('download')
  await button('Download project ZIP').click()
  const archive = unzipSync(await readFile(await (await downloaded).path()))
  expect(strFromU8(archive['checkpoint.py'])).toBe(first)
  expect(strFromU8(archive['project.py'])).toContain('n * 2')
  expect(strFromU8(archive['README.txt'])).toContain('Run twice')
  expect(strFromU8(archive['input.txt'])).toBe('-3')
  await page.goto('/#/studio')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pocket studio')
})

test('independent memory samples can be changed and replayed without submitting an answer', async ({
  page,
}) => {
  await page.goto('/#/learn/cs50x-offsets')
  await page.getByText('Try a separate example').click()
  await page.getByRole('combobox', { name: 'Sample element width' }).selectOption('4')
  await page.getByRole('button', { name: 'a[3]' }).click()
  await expect(page.locator('.fx-experiment output')).toContainText('44 · 45 · 46 · 47')
  await page.goto('/#/learn/cs50x-allocation')
  await page.getByText('Try a separate example').click()
  await page.getByRole('combobox', { name: 'Simulate allocation failure' }).selectOption('B')
  for (let i = 0; i < 3; i++) await page.getByRole('button', { name: 'Next instruction' }).click()
  await expect(page.locator('.fx-experiment output')).toContainText('Free A')
  await page.getByRole('button', { name: 'Replay trace' }).click()
  await expect(page.locator('.fx-experiment output')).toContainText('no blocks')
  const record = await page.evaluate((k) => localStorage.getItem(k), key)
  expect(record ? JSON.parse(record).attempts : []).toEqual([])
})

test('long fixture examples stay in page flow, and run output is keyboard scrollable', async ({
  page,
}) => {
  test.setTimeout(45000)
  await page.setViewportSize({ width: 320, height: 740 })
  await page.goto('/#/author/cs50x-fixtures/apply')
  const example = page.locator('.fx-scene pre').first()
  await expect(example).toContainText('def test_lookup')
  expect(await example.evaluate((el) => el.scrollHeight <= el.clientHeight + 1)).toBe(true)
  await page.getByRole('button', { name: 'Load example' }).click()
  const editor = page.locator('[data-plugin-answer]')
  await editor.fill(`print("sample\\n"*60)\n${await editor.inputValue()}`)
  const run = page.getByRole('button', { name: 'Run samples', exact: true })
  await run.click()
  const result = page.getByRole('status', { name: 'Run output' })
  await expect(result).toContainText('sample', { timeout: 25000 })
  await run.focus()
  await page.keyboard.press('Tab')
  await expect(result).toBeFocused()
  await page.keyboard.press('End')
  await expect.poll(() => result.evaluate((el) => el.scrollTop)).toBeGreaterThan(0)
})
test('CS50x keeps a Python draft when its optional engine is unavailable', async ({ page, context }) => {
  test.setTimeout(50000)
  await page.goto('/#/learn/cs50x-division')
  const editor = page.locator('[data-plugin-answer]')
  const code = 'def share(n):\n    return n * 0.5'
  await editor.fill(code)
  const check = page.getByRole('button', { name: 'Check work' })
  await context.setOffline(true)
  try {
    await check.click()
    await expect(page.locator('form')).toContainText('No attempt was recorded.', { timeout: 20000 })
    const record = await page.evaluate((k) => localStorage.getItem(k), key)
    expect(JSON.parse(record || '{}').attempts).toEqual([])
  } finally {
    await context.setOffline(false)
  }
  await page.reload()
  await expect(editor).toHaveValue(code)
  await check.click()
  await expect(page.getByText('Check passed', { exact: true })).toBeVisible({ timeout: 20000 })
})
