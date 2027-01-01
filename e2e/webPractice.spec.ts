import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { unzipSync, strFromU8 } from 'fflate'
import { paths } from '../src/curriculum'
import { key, emptyBook } from '../src/progress/book'
import { fits } from '../journeys/interact'
import { workshopsFor } from '../src/progress/workshops'
import { pluginVersion, validPluginDraft } from '../src/engine/plugins'
const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
const bench = (p: Page) => p.locator('.studio-bench')
async function zip(p: Page, label: string) {
  const [file] = await Promise.all([p.waitForEvent('download'), button(p, label).click()])
  return unzipSync(new Uint8Array(await readFile(await file.path())))
}
test.skip(!paths.cs50w, 'Course withdrawn')
test('completed original path still exports the edited cafe file', async ({ page }) => {
  let book = emptyBook()
  book.stops = paths.cs50w.knownConcepts
    .filter((c) => !c.added)
    .map((c) => ({ conceptId: c.id, at: 100, mode: 'learn' }))
  const source = '<h1>Original pier</h1>'
  book = workshopsFor({ pluginVersion, validPluginDraft }).edit(
    book,
    'cs50w',
    'portfolio',
    1,
    JSON.stringify({ project: 'cafe', edits: { cafe: { 'index.html': source } } }),
  )
  await page.goto('/#/about')
  await page.evaluate(({ key, book }) => localStorage.setItem(key, JSON.stringify(book)), { key, book })
  await page.goto('/#/cs50w')
  await page.reload()
  await expect(page.getByText(/20 completed lessons are saved.*68 new/)).toBeVisible()
  await page.getByRole('link', { name: 'Explore new lessons' }).click()
  await expect(page).toHaveURL(/learn\/cs50w-tree$/)
  await page.goto('/#/cs50w/tools/portfolio')
  await expect(page.locator('[data-plugin-answer]')).toHaveValue(source)
  expect(strFromU8((await zip(page, 'Download source (.zip)'))['index.html'])).toContain(source)
})
test('workshop notes reload as text and stay outside the runnable kit', async ({ page }) => {
  await page.goto('/#/cs50w/tools/workshop')
  const note = bench(page).locator('textarea').first()
  await note.fill('<strong>Private proposal</strong>')
  await page.reload()
  await expect(note).toHaveValue('<strong>Private proposal</strong>')
  await fits(page)
  const files = await zip(page, 'Download Git and Django lab')
  for (const path of [
    'git_lab.py',
    'manage.py',
    'harbour/__init__.py',
    'harbour/tests.py',
    'harbour/migrations/0002_desk.py',
    'requirements.txt',
    'README.md',
  ])
    expect(files[path], path).toBeDefined()
  expect(
    Object.values(files)
      .map((f) => strFromU8(f))
      .join(''),
  ).not.toContain('Private proposal')
  const [notes] = await Promise.all([
    page.waitForEvent('download'),
    button(page, 'Download my notes').click(),
  ])
  expect(await readFile(await notes.path(), 'utf8')).toContain('<strong>Private proposal</strong>')
  await page.goto('/#/cs50w/data')
  const [backup] = await Promise.all([
    page.waitForEvent('download'),
    button(page, 'Download backup').click(),
  ])
  await button(page, 'Clear saved work').click()
  await button(page, 'Clear this browser').click()
  await page.getByLabel('Choose a backup').setInputFiles(await backup.path())
  await button(page, 'Restore this backup').click()
  await page.goto('/#/cs50w/tools/workshop')
  await expect(note).toHaveValue('<strong>Private proposal</strong>')
  await expect(page.getByText('Private proposal', { exact: true })).toHaveCount(0)
})
test('timetable parameters, access changes and independent visitors', async ({ page }) => {
  const click = (s: string) => button(page, s).click()
  await page.goto('/#/learn/cs50w-query')
  await page.getByLabel('Destination', { exact: true }).press('Enter')
  await expect(bench(page)).toContainText('q=West+Bay')
  await page.getByLabel(/Include name/).uncheck()
  await click('Fastest only')
  await expect(bench(page)).toContainText('/routes/?fast=1')
  await page.goto('/#/learn/cs50w-reconcile')
  await page.getByLabel('Resolved line').fill('09:10 step-free')
  await click('Request review')
  await click('Revert time')
  await expect(bench(page)).toContainText('Published row 09:00 step-free')
  await page.goto('/#/learn/cs50w-bound')
  const pier = page.getByLabel('Pier (Bay or Hill)')
  await pier.fill('Reef')
  await click('Save pier')
  await expect(pier).toHaveValue('Reef')
  for (let i = 0; i < 2; i++) {
    await pier.fill('Bay')
    await click('Save pier')
  }
  await expect(bench(page)).toContainText(/Shortlist Bay$/)
  await click('Visitor B')
  await expect(bench(page)).toContainText('Shortlist empty')
  await click('Visitor A')
  await expect(bench(page)).toContainText('Shortlist Bay')
})
test('model permissions, stale replies, board focus and release gates', async ({ page }) => {
  const click = (s: string) => button(page, s).click()
  await page.goto('/#/learn/cs50w-owner')
  await click('Backfill desks')
  await click('Return drill')
  await expect(bench(page)).toContainText('Denied')
  await page.getByLabel('Bay staff').check()
  await click('Return drill')
  await expect(bench(page)).toContainText('Return recorded')
  await page.goto('/#/learn/cs50w-latest')
  await click('Send count')
  await click('Send count')
  await expect(bench(page)).toContainText('Duplicate ignored')
  await page.getByLabel('New count').fill('6')
  await click('Send count')
  await click('Accept newest')
  await click('Accept oldest')
  await expect(bench(page)).toContainText('Stale reply ignored. · Confirmed count 6')
  await page.getByLabel('New count').fill('8')
  await click('Send count')
  await click('Reject newest')
  await expect(page.getByLabel('New count')).toHaveValue('8')
  await page.goto('/#/learn/cs50w-derive')
  await click('Bay')
  await expect(bench(page).getByRole('heading')).toBeFocused()
  await click('Load more journeys')
  await click('Replay second page')
  await click('Board back')
  await expect(bench(page)).toContainText('4 visible · Final page')
  await page.goto('/#/learn/cs50w-workflow')
  await page.getByLabel('Candidate').selectOption('fixed')
  await click('Run simulated checks')
  await expect(bench(page)).toContainText('Release allowed')
  await page.goto('/#/learn/cs50w-failover')
  await click('Run traffic trace')
  await expect(bench(page)).toContainText('Private records never shared')
})
