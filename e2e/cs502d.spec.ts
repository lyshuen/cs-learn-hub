import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'
import { strFromU8, unzipSync } from 'fflate'
import { fits } from '../journeys/interact'
import { paths } from '../src/curriculum'
import { chooseCourse } from './coursePicker'

test.skip(!paths.cs502d, 'Course withdrawn')
test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await chooseCourse(page, 'cs502d')
  await page.goto('/#/cs502d/tools/studio')
})
test('Arcade stores edits by lesson and packages a native game without engine downloads', async ({
  page,
}) => {
  await page.route('https://cdn.jsdelivr.net/**', (r) => r.abort())
  const script = page.getByLabel('Lua code')
  await script.fill('return 42')
  const select = page.getByLabel('Lesson starter')
  await select.selectOption('88')
  await expect(script).not.toHaveValue('return 42')
  await select.selectOption('0')
  await expect(script).toHaveValue('return 42')
  await page.getByText('Game source and native export').click()
  await page.getByText('Copy scene into native editor').click()
  const d = page.waitForEvent('download')
  await page.getByText('Export scene .love').click()
  const zip = unzipSync(await readFile(await (await d).path()))
  expect(strFromU8(zip['main.lua'])).toEqual(await page.getByLabel('Native main.lua').inputValue())
  await fits(page)
  await page.reload()
  await expect(script).toHaveValue('return 42')
  await page.getByText('Run Lua', { exact: true }).click()
  await expect(page.locator('.g-output')).not.toContainText('Loading')
  await expect(script).toHaveValue('return 42')
})
test('Run Lua, interrupt a loop and step a LÖVE physics scene', async ({ page }) => {
  const cache = process.env.CS502D_CACHE
  test.skip(
    !cache && process.env.CS502D_LIVE !== '1',
    'Opt into CDN downloads or supply a runtime cache',
  )
  if (cache)
    await page.route('https://cdn.jsdelivr.net/**', async (route) => {
      const file = new URL(route.request().url()).pathname.split('/').pop()
      if (!file || !['index.js', 'glue.wasm', 'love.js', 'love.wasm'].includes(file))
        return route.abort()
      await route.fulfill({ path: cache + '/' + file, headers: { 'Access-Control-Allow-Origin': '*' } })
    })
  test.setTimeout(180000)
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click()
  for (const [src, out] of [
    ['return 6*7', '42'],
    ['return )', 'Lua error'],
    ['while true do end', 'Stopped after two seconds'],
  ]) {
    await page.getByLabel('Lua code').fill(src)
    await click('Run Lua')
    await expect(page.locator('.g-output')).toContainText(out, { timeout: 40000 })
  }
  for (const i of [67, 0, 12, 21, 31, 42, 55, 77]) {
    await page.getByLabel('Lesson starter').selectOption(String(i))
    await click('Run LÖVE')
    const frame = page.getByText(/Latest frame/)
    await expect(frame).toContainText('ready', { timeout: 35000 })
    await expect(page.locator('.g-player iframe')).toHaveAttribute('sandbox', 'allow-scripts')
    await click('Start / action')
    // The falling scene can finish in 0.8 seconds. Step before waiting on a sampled frame.
    await click('Step')
    await expect(frame).toContainText(/Phase paused . Frame [1-9]/)
    const tick = Number((await frame.innerText()).match(/Frame (\d+)/)?.[1])
    await click('Step')
    await expect(frame).toContainText('Frame ' + (tick + 1) + ' /')
    await fits(page)
    await click('Stop')
    await expect(page.locator('.g-player iframe')).toHaveCount(0)
  }
})
