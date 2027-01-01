import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'
import { strFromU8, unzipSync } from 'fflate'
import { fits } from '../journeys/interact'
import { paths } from '../src/curriculum'
import { chooseCourse } from './coursePicker'

const studio = '/#/cs50s/tools/studio'
test.skip(!paths.cs50s, 'Course withdrawn')

test('Scratch predictions give feedback without downloading the VM', async ({ page }) => {
  const downloads: string[] = []
  page.on('request', (r) => {
    if (/jsdelivr|esm\.sh/.test(r.url())) downloads.push(r.url())
  })
  await page.goto('/')
  await chooseCourse(page, 'cs50s')
  await expect(page.locator('.course-art img')).toHaveJSProperty('naturalWidth', 800)
  await page.getByRole('link', { name: 'Start lesson', exact: true }).click()
  for (const [name, feedback] of [
    ['Both move', 'Try a change'],
    ['Only Kite moves', 'Check passed'],
  ]) {
    await page.getByRole('radio', { name, exact: true }).check()
    await page.getByRole('button', { name: 'Check work' }).click()
    await expect(page.getByText(feedback, { exact: true })).toBeVisible()
  }
  await fits(page)
  expect(downloads).toEqual([])
})

test('Scratch studio preserves local edits through a reload and a failed runtime download', async ({
  page,
}) => {
  await page.route('https://cdn.jsdelivr.net/**', (r) => r.abort())
  await page.goto(studio)
  const title = page.getByLabel('Project title')
  const notes = page.getByLabel('Director notes')
  await title.fill('Lanterns over the harbour')
  await notes.fill('Check a second landing')
  await page.reload()
  await expect(notes).toHaveValue('Check a second landing')
  await expect(title).toHaveValue('Lanterns over the harbour')
  await expect(page.locator('main iframe')).toHaveCount(0)
  await fits(page)
  await page.getByRole('button', { name: 'Run Scratch', exact: true }).click()
  await expect(page.getByText(/Scratch could not start/)).toBeVisible()
  await expect(page.locator('main iframe')).toHaveCount(0)
  await expect(title).toHaveValue('Lanterns over the harbour')
  await expect(notes).toHaveValue('Check a second landing')
})

if (process.env.CS50S_LIVE === '1')
  test('Scratch executes the kite script on a real stage and exports the project and costumes', async ({
    page,
  }) => {
    test.setTimeout(120000)
    await page.goto(studio)
    await page.getByRole('button', { name: 'Run Scratch', exact: true }).click()
    await expect(page.getByText(/Kite · x -70 y 60/).first()).toBeVisible({ timeout: 90000 })
    await expect(page.locator('iframe[title="Live Scratch stage"]')).toHaveAttribute(
      'sandbox',
      'allow-scripts',
    )
    const download = page.waitForEvent('download')
    await page.getByRole('link', { name: 'Download .sb3', exact: true }).click()
    const archive = unzipSync(await readFile(await (await download).path()))
    const project = JSON.parse(strFromU8(archive['project.json']))
    expect(project.targets.map((t: { name: string }) => t.name)).toEqual(['Stage', 'Kite', 'Buoy'])
    for (const target of project.targets)
      for (const costume of target.costumes) expect(archive[costume.md5ext].length).toBeGreaterThan(0)
    await page.getByRole('button', { name: 'Stop Scratch', exact: true }).click()
    await expect(page.locator('main iframe')).toHaveCount(0)
    await fits(page)
  })
test('An edited stack survives switching projects through a checkpoint', async ({ page }) => {
  await page.goto(studio)
  const move = page.getByLabel('Move', { exact: true })
  await move.fill('45')
  await page.getByLabel('Lesson starter').selectOption('80')
  await page.getByRole('button', { name: 'Load starter' }).click()
  await expect(page.getByText(/Final project inventory/)).toBeVisible()
  await page.reload()
  await expect(page.getByLabel('Lesson starter')).toHaveValue('80')
  await page.getByLabel('Lesson starter').selectOption('1')
  await page.getByRole('button', { name: 'Load starter' }).click()
  await move.fill('45')
  await page.getByRole('button', { name: 'Keep checkpoint' }).click()
  await move.fill('12')
  await page.getByRole('button', { name: 'Swap with checkpoint' }).click()
  await expect(move).toHaveValue('45')
  await fits(page)
})
if (process.env.CS50S_LIVE === '1')
  test('The VM executes edited blocks, answers, custom arguments and a broadcast clone', async ({
    page,
  }) => {
    test.setTimeout(120000)
    await page.goto(studio)
    const player = page.getByRole('region', { name: 'Scratch player' })
    const run = async (n: number) => {
      await page.getByLabel('Lesson starter').selectOption(String(n))
      await page.getByRole('button', { name: 'Load starter' }).click()
      await player.getByRole('button', { name: 'Run Scratch' }).click()
      await expect(player.getByRole('link', { name: 'Download .sb3' })).toBeVisible({ timeout: 45000 })
    }
    const clickStage = async (x: number, y: number) => {
      const frame = page.locator('iframe[title="Live Scratch stage"]')
      await frame.scrollIntoViewIfNeeded()
      const box = await frame.boundingBox()
      if (!box) throw Error('No stage')
      await frame.click({
        position: { x: (box.width * (240 + x)) / 480, y: (box.height * (180 - y)) / 360 },
      })
    }
    const current = player
      .locator('div')
      .filter({ hasText: /active scripts/ })
      .last()
    await page.getByLabel('Move', { exact: true }).fill('45')
    await player.getByRole('button', { name: 'Run Scratch' }).click()
    await expect(current).toContainText('Kite · x -45 y 60', { timeout: 45000 })
    await run(27)
    for (const v of ['20', '35']) {
      await player.getByRole('textbox').fill(v)
      await player.getByRole('button', { name: 'Answer', exact: true }).click()
    }
    await expect(current).toContainText('Pilot · x 35 y 35')
    await run(63)
    await expect(current).toContainText('Second')
    await clickStage(-120, 0)
    await expect(current).toContainText('Courier · x -70 y 0')
    await run(78)
    await expect(current).toContainText('0 clones')
    await clickStage(-120, 65)
    await expect(current).toContainText('1 clones')
    await expect(current).toContainText('0 clones')
  })
