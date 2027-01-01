import { expect, test } from '@playwright/test'
import { puzzles } from '../scripts/discovery/puzzles'
import { releaseFiles } from '../scripts/discovery/release'
import { directory, guidePath, origin, playPath } from '../scripts/discovery/site'
import { byId } from '../src/curriculum'
import { courses } from '../src/curriculum/courses'

test('the production file list serves each registered runtime as WebAssembly', async ({ request }) => {
  const binaries = releaseFiles().filter(({ file }) => file.endsWith('.wasm'))
  const needsSqlite = !!(courses.cs50sql || courses.cs50w)
  expect(binaries).toHaveLength(needsSqlite ? 2 : 1)
  expect(binaries.some(({ file }) => file.startsWith('assets/python-'))).toBe(true)
  expect(binaries.some(({ file }) => file.startsWith('assets/sql-wasm-browser-'))).toBe(needsSqlite)
  for (const { file } of binaries) {
    const response = await request.head(`/${file}`)
    expect(response.ok()).toBe(true)
    expect(response.headers()['content-type']).toContain('application/wasm')
  }
})

test('questions open their own lessons without sending work to another site', async ({
  page,
  baseURL,
}) => {
  const unexpected: string[] = []
  page.on('request', (req) => {
    const url = new URL(req.url())
    if (url.origin !== new URL(baseURL ?? '').origin || req.method() !== 'GET')
      unexpected.push(req.url())
  })
  await page.goto('/')
  await page.getByRole('link', { name: 'Practice questions' }).click()
  await expect(page.locator('.list a')).toHaveCount(puzzles.length)
  await expect(page.locator('a[href="/#/cs50p"]')).toHaveCount(
    courses.cs50p.status === 'published' ? 1 : 0,
  )
  await expect(page.locator('a[href="/#/cs50sql"]')).toHaveCount(
    courses.cs50sql?.status === 'published' ? 1 : 0,
  )
  await expect(page.locator('a[href="/#/cs50w"]')).toHaveCount(
    courses.cs50w?.status === 'published' ? 1 : 0,
  )
  for (const p of puzzles) {
    await page.locator(`.list a[href="${guidePath(p.slug)}"]`).click()
    await expect(page.locator('h1')).toHaveText(p.question)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', origin + guidePath(p.slug))
    await expect(page.locator('.play')).toHaveAttribute('href', playPath(p.slug))
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.locator('#choices button:not([data-answer])').first().click()
    await expect(page.locator('#feedback')).toContainText('Try another')
    await page.getByRole('button', { name: p.answer, exact: true }).click()
    await expect(page.locator('#solution p').first()).toContainText(p.explanation)
    await page.locator('.play').click()
    await expect(page).toHaveURL(`/#/learn/${p.lesson}`)
    await expect(page.locator('main h1')).toHaveText(byId.get(p.lesson)?.steps[0].title ?? '')
    await page.goBack()
    await expect(page).toHaveURL(guidePath(p.slug))
    await page.getByRole('link', { name: 'All questions', exact: true }).click()
  }
  expect(unexpected).toEqual([])
})

test('a question link discards the referring query, selection and fragment', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: (text: string) => {
          document.title = text
        },
      },
    })
  })
  const p = puzzles[0]
  await page.goto(`${guidePath(p.slug)}?source=private#draft`)
  await page.locator('#choices button').first().click()
  await page.getByRole('button', { name: 'Copy question link' }).click()
  await expect(page).toHaveTitle(origin + guidePath(p.slug))
})

test('a question link can be copied by hand when clipboard access is denied', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: () => Promise.reject(new DOMException('Clipboard access denied', 'NotAllowedError')),
      },
    })
  })
  const p = puzzles[0]
  await page.goto(`${guidePath(p.slug)}?source=private#draft`)
  const answer = page.locator('#choices button').first()
  await answer.click()
  await expect(answer).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Copy question link' }).click()

  const fallback = page.locator('#copied')
  await expect(fallback).toBeVisible()
  await expect(fallback).toHaveText(origin + guidePath(p.slug))
})

test('the directory and worked examples can be read without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL })
  await page.goto(directory)
  await page.locator('.list a').first().click()
  await page.locator('summary').click()
  await expect(page.locator('#solution p').first()).toContainText(puzzles[0].explanation)
  await expect(page.locator('#choices')).toBeHidden()
  await page.close()
})
