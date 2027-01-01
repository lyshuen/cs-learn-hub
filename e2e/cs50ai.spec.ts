import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { strFromU8, unzipSync } from 'fflate'
import { paths } from '../src/curriculum'
import { fits } from '../journeys/interact'
import { chooseCourse } from './coursePicker'
const url = '/#/cs50ai/tools/sandbox'
const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
async function download(p: Page, label: string) {
  const [item] = await Promise.all([p.waitForEvent('download'), button(p, label).click()])
  return unzipSync(new Uint8Array(await readFile(await item.path())))
}
test.skip(!paths.cs50ai, 'AI Lab disabled')
test('course picker, map search and recovery', async ({ page }) => {
  await page.goto('/')
  await chooseCourse(page, 'cs50ai')
  await expect(page.locator('.course-outline .path-part')).toHaveCount(96)
  await expect(page.locator('.course-art img')).toHaveJSProperty('naturalWidth', 800)
  await page.getByRole('link', { name: 'Start lesson', exact: true }).click()
  await button(page, 'Finish route').click()
  await expect(page.locator('.ai-panel output')).toContainText('12 min')
  await button(page, 'A*').click()
  await button(page, 'Finish route').click()
  await expect(page.locator('.ai-panel output')).toContainText('8 min')
  await page.getByLabel(/Delay Gull/).check()
  await button(page, 'Finish route').click()
  await expect(page.locator('.ai-panel output')).toContainText('12 min')
  await page.getByRole('radio', { name: 'Slow down' }).check()
  await page.reload()
  await expect(page.getByRole('radio', { name: 'Slow down' })).toBeChecked()
  await fits(page)
})
test('a saved sandbox stays inert and personal work is isolated from lab downloads', async ({
  page,
}) => {
  await page.goto(url)
  const code = page.locator('[data-plugin-answer]')
  await code.fill('print("private 17")')
  const note = page.getByLabel(/Independent evidence for Research network/)
  await note.fill('Original measurement')
  await page.getByRole('combobox', { name: 'Project', exact: true }).selectOption('cs50ai-mask')
  await expect(page.getByLabel(/Independent evidence for Context inspector/)).toHaveValue('')
  await page.getByLabel('Prediction and input settings').fill('Expect a surprise')
  await page.reload()
  await expect(code).toHaveValue('print("private 17")')
  await expect(page.locator('.ai-run pre').first()).toBeEmpty()
  await button(page, 'Run program').click()
  await expect(page.locator('.ai-run pre').first()).toContainText('private 17', { timeout: 20000 })
  await fits(page)
  const logs = await download(page, 'Export my research log')
  expect(strFromU8(logs['log.txt'])).toContain('Original measurement')
  expect(strFromU8(logs['experiment.py'])).toContain('private 17')
  const files = await download(page, 'Download local labs')
  const workbook = strFromU8(files['workbook.md'])
  expect(workbook.match(/^## /gm)).toHaveLength(96)
  expect(workbook).toContain('Write two head analyses')
  expect(Object.keys(files).filter((x) => x.endsWith('/test_project.py'))).toHaveLength(12)
  for (const path of [
    'README.md',
    'language.py',
    'signs.py',
    'parser_lab.py',
    'decisions.py',
    'science.txt',
    'language.txt',
    'images.txt',
  ])
    expect(files[path], path).toBeDefined()
  expect(
    Object.values(files)
      .map((f) => strFromU8(f))
      .join(''),
  ).not.toContain('private 17')
  await page.goto('/#/cs50ai/data')
  const [backup] = await Promise.all([
    page.waitForEvent('download'),
    button(page, 'Download backup').click(),
  ])
  await button(page, 'Clear saved work').click()
  await button(page, 'Clear this browser').click()
  await page.getByLabel('Choose a backup').setInputFiles(await backup.path())
  await button(page, 'Restore this backup').click()
  await page.goto(url)
  await expect(code).toHaveValue('print("private 17")')
  await page.getByRole('combobox', { name: 'Project', exact: true }).selectOption('cs50ai-contacts')
  await expect(note).toHaveValue('Original measurement')
})
test('experiment controls in all seven labs work from the same sandbox', async ({ page }) => {
  await page.goto(url)
  const experiment = page.getByRole('combobox', { name: 'Experiment', exact: true })
  const pick = async (slug: string) => {
    await experiment.selectOption('cs50ai-' + slug)
    await fits(page)
  }
  const output = page.locator('.ai-panel output')
  await pick('rival')
  await button(page, 'Play optimal move').click()
  await expect(output).toContainText('O to move')
  await pick('models')
  await page.getByLabel(/fog observed/).check()
  await expect(output).toContainText('forced on')
  await pick('sample')
  await button(page, '1000 draws').click()
  await expect(output).toContainText('exact 33.3%')
  await pick('arcs')
  await page.getByLabel(/Connect C/).uncheck()
  await expect(output).toContainText('2 of 8')
  await pick('qlearn')
  await button(page, 'Next step').click()
  await expect(output).toContainText('Q = 2.000')
  await pick('gradient')
  await button(page, 'Next step').click()
  await expect(output).toContainText('Step 1')
  await pick('pool')
  await page.getByLabel(/Max pooling/).check()
  await expect(output).toContainText('1, 1')
  await pick('attention')
  await page.getByLabel(/Hide future/).check()
  await expect(output).toContainText('weight · the')
})
test('sandbox can run project tests and correct a failing function', async ({ page }) => {
  await page.goto(url)
  await page.getByRole('combobox', { name: 'Project', exact: true }).selectOption('cs50ai-signals')
  await button(page, 'Append project starter').click()
  const report = page.locator('.ai-run pre').last()
  await button(page, 'Run tests').click()
  await expect(report).toContainText(/fail|assert/i, { timeout: 20000 })
  await page
    .getByLabel('Shared Python scratchpad')
    .fill(
      'def errors(truth, scores):\n    return [i for i, row in enumerate(scores) if row.index(max(row)) != truth[i]]',
    )
  await button(page, 'Run tests').click()
  await expect(report).toContainText(/pass/i, { timeout: 20000 })
})
