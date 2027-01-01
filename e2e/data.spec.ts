import { expect, test } from '@playwright/test'
import { nextFocus } from './navigation'

test('the facilitator can rehearse and a new browser profile opens with its own guest work', async ({
  page,
  browser,
}) => {
  await page.goto('/')
  const start = page.url()
  const eight = page.getByRole('button', { name: 'Switch 8', exact: true })
  await eight.click()
  await page.reload()
  await expect(eight).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('link', { name: 'Explore', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Explore CS50x')
  await page.getByRole('link', { name: 'Learn', exact: true }).click()
  await expect(eight).toHaveAttribute('aria-pressed', 'true')

  const profile = await browser.newContext({ viewport: page.viewportSize() })
  try {
    const learner = await profile.newPage()
    await learner.goto(start)
    await expect(learner.locator('h1')).toHaveText('Light the lighthouse')
    await expect(learner.getByRole('button', { name: /^Switch /, pressed: false })).toHaveCount(4)
    const one = learner.getByRole('button', { name: 'Switch 1', exact: true })
    await one.click()
    await page.getByRole('link', { name: 'My data', exact: true }).last().click()
    await page.getByRole('button', { name: 'Clear saved work' }).click()
    await page.getByRole('button', { name: 'Clear this browser' }).click()
    await page.goto(start)
    await expect(eight).toHaveAttribute('aria-pressed', 'false')
    await learner.reload()
    await expect(one).toHaveAttribute('aria-pressed', 'true')
    await expect(learner.getByText('Your signal is 1.', { exact: true })).toBeVisible()
  } finally {
    await profile.close()
  }
})

test('download local work, cancel clearing, clear and restore a checked backup', async ({ page }) => {
  await page.goto('/')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const data = page.getByRole('link', { name: 'My data', exact: true }).first()
  await button('Switch 4').click()
  await button('Send signal').click()
  await data.click()
  const downloaded = page.waitForEvent('download')
  await button('Download backup').click()
  const file = await downloaded
  await button('Clear saved work').click()
  await button('Cancel').click()
  await page.goto('/')
  await expect(button('Switch 4')).toHaveAttribute('aria-pressed', 'true')
  await data.click()
  await button('Clear saved work').click()
  await button('Clear this browser').click()
  await page.goto('/')
  await expect(button('Switch 4')).toHaveAttribute('aria-pressed', 'false')
  await data.click()
  const backup = page.getByLabel('Choose a backup')
  await backup.setInputFiles({
    name: 'broken.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"schema":2}'),
  })
  await expect(page.getByRole('alert')).toContainText('supported')
  await backup.setInputFiles(await file.path())
  await button('Restore this backup').click()
  await page.goto('/')
  await expect(button('Switch 4')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByText(/9 more/)).toBeVisible()
})

test('blocked storage gives a visible warning and keeps the current visit usable', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Privacy mode', 'SecurityError')
      },
    })
  })
  await page.goto('/')
  await expect(page.getByText(/cannot save locally/)).toBeVisible()
  for (const n of [8, 4, 1]) await page.getByRole('button', { name: `Switch ${n}`, exact: true }).click()
  await page.getByRole('button', { name: 'Send signal' }).click()
  await expect(page.getByText(/one bit/)).toBeVisible()
  await page.getByRole('link', { name: 'Explore', exact: true }).click()
  await page.getByRole('link', { name: 'Learn', exact: true }).click()
  await expect(page.getByText(/one bit/)).toBeVisible()
})

test('keyboard confirmation explains the decision, defaults to cancel and returns to its source', async ({
  page,
}) => {
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const clear = button('Clear saved work')
  const cancel = button('Cancel')
  await page.goto('/#/data')
  const input = page.getByLabel('Choose a backup')
  await expect(input).toBeVisible()
  await clear.focus()
  await page.keyboard.press('Enter')
  await expect(cancel).toBeFocused({ timeout: 1200 })
  await expect(cancel).toHaveAccessibleDescription(/This cannot be undone/)
  await page.keyboard.press('Enter')
  await expect(clear).toBeFocused()
  const { emptyBook } = await import('../src/progress/book')
  await input.setInputFiles({
    name: 'guest.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(emptyBook())),
  })
  await expect(cancel).toBeFocused()
  await expect(cancel).toHaveAccessibleDescription(/Replace the work in this browser/)
  await expect(cancel).toHaveAccessibleDescription(/guest\.json/)
  await expect(cancel).toHaveAccessibleDescription(/backup is empty/)
  await expect(input).toHaveValue(/guest\.json$/)
  await page.keyboard.press('Enter')
  await expect(input).toBeFocused()
  await expect(input).toHaveValue('')
  await clear.press('Enter')
  await expect(cancel).toBeFocused()
  await nextFocus(page)
  await expect(button('Clear this browser')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByText('Saved work cleared from this browser.')).toBeVisible()
})

test('a new file replaces the named restore choice and the selected file clears after use', async ({
  page,
}) => {
  await page.goto('/#/data')
  const input = page.getByLabel('Choose a backup')
  const select = (name: string, picture: string) =>
    input.setInputFiles({
      name,
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify({ schema: 1, runs: {}, attempts: [], postcard: picture })),
    })
  const restore = page.getByRole('button', { name: 'Restore this backup' })
  await select('earlier.json', '0'.repeat(25))
  await expect(restore).toHaveAccessibleDescription(/earlier\.json/)
  const name = 'my-revised-picture-from-the-last-lighthouse-lesson-with-very-long-name.json'
  await select(name, '1'.repeat(25))
  await expect(input).toHaveValue(/very-long-name\.json$/)
  const summary = page.locator('#data-confirmation')
  await expect(summary).toContainText(name)
  await expect(summary).not.toContainText('earlier.json')
  await expect(summary).toContainText('a pixel postcard')
  expect(await summary.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true)
  await restore.click()
  await expect(input).toBeFocused()
  await expect(input).toHaveValue('')
  await page.goto('/#/lab')
  await expect(page.getByLabel('Five characters')).toHaveValue('77777')
})
