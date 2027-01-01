import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { strFromU8, unzipSync } from 'fflate'
import { paths } from '../src/curriculum'
import { chooseCourse } from './coursePicker'
import { fits } from '../journeys/interact'
const studio = '/#/cs50r/tools/studio'
test.skip(!paths.cs50r, 'Course withdrawn')
test('CS50R prediction and correction work without a runtime', async ({ page }) => {
  const network: string[] = []
  page.on('request', (r) => {
    if (/jsdelivr|r-wasm/.test(r.url())) network.push(r.url())
  })
  await page.goto('/')
  await chooseCourse(page, 'cs50r')
  await expect(page.locator('.course-art img')).toHaveJSProperty('naturalWidth', 800)
  await page.getByRole('link', { name: 'Start lesson', exact: true }).click()
  for (const [name, feedback] of [
    ['One line, Hello Bay', 'Try a change'],
    ['Two lines, Hello then Bay', 'Check passed'],
  ]) {
    await page.getByRole('radio', { name }).check()
    await page.getByRole('button', { name: 'Check work' }).click()
    await expect(page.getByText(feedback, { exact: true })).toBeVisible()
  }
  await fits(page)
  expect(network).toEqual([])
})
test('CS50R notebook, package edits, stop and archive survive navigation', async ({ page }) => {
  await page.goto(studio)
  const pick = page.getByLabel('Lesson or investigation')
  await pick.selectOption('cs50r-manifest')
  await expect(page.getByRole('table')).toContainText('B2')
  await page.getByLabel('Finding, evidence and limitation').fill('Four seats')
  const input = page.getByRole('textbox', { name: 'R script', exact: true })
  await input.fill('repeat {}')
  await page.reload()
  await expect(input).toHaveValue('repeat {}')
  const button = (name: string) => page.getByRole('button', { name, exact: true }).click()
  await page.route('https://cdn.jsdelivr.net/**', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1200))
    await route.abort().catch(() => {})
  })
  await button('Run R')
  await button('Stop R')
  await expect(page.getByText(/Script preserved/)).toBeVisible()
  await expect(input).toHaveValue('repeat {}')
  await button('Package files')
  await page.getByRole('combobox', { name: 'Package file', exact: true }).selectOption('R/score.R')
  await page.getByLabel('R/score.R contents').fill('score <- function(x) mean(x)')
  await fits(page)
  const download = page.waitForEvent('download')
  await button('Export ZIP')
  const tree = unzipSync(await readFile(await (await download).path()))
  expect(strFromU8(tree['harbour/R/score.R'])).toContain('mean(x)')
  expect(strFromU8(tree['notebook.md'])).toContain('Four seats')
  expect(strFromU8(tree['analysis/cs50r-manifest.R'])).toContain('repeat {}')
  expect(tree['CHECK.md']).toBeTruthy()
})
test('CS50R recovers from an unavailable runtime without changing the script', async ({ page }) => {
  await page.route('https://cdn.jsdelivr.net/**', (route) => route.abort())
  await page.goto(studio)
  await page.getByRole('button', { name: 'Run R', exact: true }).click()
  await expect(page.getByText(/Edit and retry/)).toBeVisible()
  await expect(page.getByRole('textbox', { name: 'R script', exact: true })).toHaveValue(/port <-/)
})
test('Studio instruments replay input, masks, chart counts and package structure offline', async ({
  page,
}) => {
  await page.goto(studio)
  const pick = page.getByLabel('Lesson or investigation')
  const model = page.locator('.r-instrument')
  for (const [slug, button, output] of [
    ['console', 'Environment', 'Inspect names'],
    ['while', 'Pass 3', 'FALSE · exit'],
    ['bars', 'Count rows', 'one record per day'],
    ['rd', 'NAMESPACE', 'Review which names'],
  ]) {
    await pick.selectOption('cs50r-' + slug)
    await model.locator('summary').click()
    await model.getByRole('button', { name: button, exact: true }).click()
    await expect(model).toContainText(output)
    await fits(page)
  }
  await pick.selectOption('cs50r-logical')
  await model.locator('summary').click()
  await model.getByRole('slider').press('End')
  await expect(model).toContainText('Known matches · none')
})
if (process.env.CS50R_LIVE === '1')
  test('Real webR accepts equivalent results, stops work and exports a plot', async ({ page }) => {
    test.setTimeout(300000)
    await page.goto(studio)
    const script = page.locator('.r-console textarea')
    const start = async (name = 'Run R') => page.getByRole('button', { name, exact: true }).click()
    const result = page.locator('.r-console [role=status]')
    const see = async (text: string) => expect(result).toContainText(text, { timeout: 135000 })
    await script.fill('repeat {}')
    await start()
    await see('Running in a fresh')
    await start('Stop R')
    await expect(script).toHaveValue('repeat {}')
    await script.fill('stop("deliberate error")')
    await start()
    await see('deliberate error')
    await page.getByLabel('Lesson or investigation').selectOption('cs50r-manifest')
    const dataset = await script.inputValue()
    await script.fill(dataset + '\nc(1,2)')
    await start('Test result')
    await see('Different result')
    await script.fill(dataset + '\nc(nrow(d),sum(d$min),range(d$min))')
    await start('Test result')
    await see('Matches this example')
    await page.getByLabel('Lesson or investigation').selectOption('cs50r-bars')
    await script.fill(
      'library(ggplot2)\nd <- data.frame(zone=c("A","B"),n=c(5,3))\nggplot(d,aes(zone))+geom_col(aes(y=n))',
    )
    await start()
    await expect(page.locator('.r-console img')).toBeVisible({ timeout: 135000 })
    await expect(page.locator('.r-console table')).toContainText('zone')
    const saved = page.waitForEvent('download')
    await page.getByText('Save PNG').click()
    expect((await readFile(await (await saved).path())).subarray(1, 4).toString()).toBe('PNG')
    await start('Package files')
    const files = page.getByRole('combobox', { name: 'Package file', exact: true })
    for (const name of ['clean', 'score', 'report']) {
      await files.selectOption('R/' + name + '.R')
      await page.locator('.r-studio > section > label textarea').fill(name + ' <- function(x) x + 1')
      await files.selectOption('tests/testthat/test-' + name + '.R')
      await page
        .locator('.r-studio > section > label textarea')
        .fill('expect_equal(' + name + '(1),2)\nmessage("verified ' + name + '")')
    }
    await page.getByText('Rehearse all three functions and tests').click()
    await start()
    await see('verified report')
  })
