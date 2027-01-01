import { test, expect } from '@playwright/test'
import { binary } from '../src/curriculum/signals'
test('a guest can use the first experiment without requesting later lessons', async ({ page }) => {
  const js = await page.goto('/')
  expect(js?.status()).toBe(200)
  await page.getByRole('button', { name: /Switch 8/ }).click()
  await expect(page.getByText('Your signal is 8.', { exact: true })).toBeVisible()
  const bytes = await page.evaluate(() =>
    performance
      .getEntriesByType('resource')
      .filter((e) => /\.js$/.test(e.name))
      .reduce((sum, e) => sum + (e as PerformanceResourceTiming).decodedBodySize, 0),
  )
  const opening = await page.locator('script#opening-lesson').textContent()
  expect(JSON.parse(opening ?? 'null')).toEqual(JSON.parse(JSON.stringify(binary)))
  expect(bytes).toBeGreaterThan(1)
  expect(bytes).toBeLessThan(340000)
})
test('a failed download cannot consume or overwrite a foundation draft', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Switch 8/ }).click()
  await page.route('**/assets/*.js', (route) => route.abort())
  await page.getByRole('link', { name: 'Explore', exact: true }).first().click()
  await expect(page.getByText(/couldn’t load the full path/)).toBeVisible()
  await page.getByRole('link', { name: 'Learn', exact: true }).click()
  await expect(page.getByText('Your signal is 8.', { exact: true })).toBeVisible()
  await page.unroute('**/assets/*.js')
  await page.reload()
  await page.getByRole('link', { name: 'Explore', exact: true }).first().click()
  await expect(page.getByRole('link', { name: /Search trees/ })).toBeVisible()
  await page.getByRole('link', { name: /Search trees/ }).click()
  await page.getByRole('button', { name: 'Left', exact: true }).click()
  await page.reload()
  await expect(page.locator('.tree-report')).toContainText('8 → 4')
  await page.goto('/#/learn/bits')
  await expect(page.getByText('Your signal is 8.', { exact: true })).toBeVisible()
})
test('a guest can finish the foundations while disconnected', async ({ page }) => {
  const { conditions } = await import('../src/curriculum/conditions')
  const {
    foundations: {
      actions: { apply },
    },
  } = await import('../src/curriculum/foundations')
  const { emptyBook, key } = await import('../src/progress/book')
  const { example } = await import('../src/engine/author')
  let book = emptyBook()
  for (const task of conditions.steps) {
    book = apply(book, conditions, { type: 'edit', answer: example(task) }, 100)
    book = apply(book, conditions, { type: 'check' }, 101)
    if (task !== conditions.steps.at(-1)) book = apply(book, conditions, { type: 'next' }, 102)
  }
  await page.addInitScript(({ key, book }) => localStorage.setItem(key, JSON.stringify(book)), {
    key,
    book,
  })
  await page.goto('/#/learn/conditions')
  await page.route('**/assets/*.js', (route) => route.abort())
  await page.getByRole('button', { name: 'Finish lesson' }).click()
  await expect(page.getByText(conditions.takeaway, { exact: true })).toBeVisible({ timeout: 1500 })
  await expect(page.locator('a[href="#/learn/cs50x-encoding"]')).toBeVisible()
  await page.getByRole('link', { name: 'Try a fresh challenge' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(conditions.reviews[0].title)
})
test('disabled storage still keeps edits across lesson downloads in this tab', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('blocked')
      },
    }),
  )
  await page.goto('/')
  await page.getByRole('button', { name: /Switch 8/ }).click()
  await page.getByRole('link', { name: 'Explore', exact: true }).first().click()
  await page.getByRole('link', { name: /Search trees/ }).click()
  await page.getByRole('button', { name: 'Left', exact: true }).click()
  await page.goto('/#/learn/bits')
  await expect(page.getByText('Your signal is 8.', { exact: true })).toBeVisible()
  await page.goto('/#/learn/trees')
  await expect(page.locator('.tree-report')).toContainText('8 → 4')
})

test('slow and interrupted startup keeps a readable place to retry with the same lesson', async ({
  page,
}) => {
  let release = () => {}
  const hold = new Promise<void>((r) => {
    release = r
  })
  await page.route('**/assets/index-*.js', async (route) => {
    await hold
    await route.abort()
  })
  const opening = page.goto('/#/learn/files', { waitUntil: 'commit' })
  try {
    await expect(page.getByText('Opening your experiments…')).toBeVisible({ timeout: 3500 })
  } finally {
    release()
  }
  await opening
  await expect(page.getByRole('alert')).toContainText('couldn’t open')
  await page.unroute('**/assets/index-*.js')
  await page.getByRole('button', { name: 'Reload this page' }).click()
  await expect(page.locator('.file-strip')).toBeVisible()
  await expect(page).toHaveURL(/#\/learn\/files$/)
})
test('returning to the lighthouse during a slow download keeps the latest edit and the active page', async ({
  page,
}) => {
  await page.goto('/')
  const toggle = (n: number) => page.getByRole('button', { name: `Switch ${n}`, exact: true })
  await toggle(8).click()
  let release = () => {}
  const hold = new Promise<void>((r) => {
    release = r
  })
  let started = () => {}
  const requested = new Promise<void>((r) => {
    started = r
  })
  await page.route('**/assets/*.js', async (route) => {
    started()
    await hold
    await route.continue()
  })
  const explore = page.getByRole('link', { name: 'Explore', exact: true })
  try {
    await explore.click()
    await requested
    await expect(page.getByText('Opening the full path…')).toBeVisible()
    await page.getByRole('link', { name: 'Learn', exact: true }).click()
    await toggle(4).click()
    await expect(page.getByText('Your signal is 12.', { exact: true })).toBeVisible()
  } finally {
    release()
  }
  await explore.click()
  await expect(page.getByRole('link', { name: /Search trees/ })).toBeVisible()
  await page.getByRole('link', { name: 'Learn', exact: true }).click()
  await expect(page.getByText('Your signal is 12.', { exact: true })).toBeVisible()
})

test('a jump during the first paint cannot leave the previous route on screen', async ({ page }) => {
  await page.addInitScript(() => {
    const watch = new MutationObserver(() => {
      if (!document.querySelector('#main')) return
      watch.disconnect()
      history.replaceState(null, '', '#/learn/bits')
      window.dispatchEvent(new HashChangeEvent('hashchange'))
    })
    watch.observe(document, { childList: true, subtree: true })
  })
  await page.goto('/#/data')
  await expect(page).toHaveURL(/#\/learn\/bits$/)
  await expect(page.getByRole('button', { name: 'Switch 8', exact: true })).toBeVisible()
})

test('late artwork and the lesson path arrive together while an early change stays intact', async ({
  page,
}) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch 4', exact: true }).click()
  await expect(page.locator('.icon-bits svg path').first()).toHaveAttribute('d', /^M/)
  await page.getByRole('link', { name: 'Explore all' }).click()
  await expect(page.locator('.icon-hash svg path').first()).toHaveAttribute('d', /^M/)
  await expect(page.locator('.icon-studio svg path').first()).toHaveAttribute('d', /^M/)
  await page.getByRole('link', { name: /Binary numbers/ }).click()
  await expect(page.getByRole('button', { name: 'Switch 4', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})

test('a broken course download still leaves a guest in control of a shared device', async ({ page }) => {
  const { key } = await import('../src/progress/book')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const read = () => page.evaluate((key) => localStorage.getItem(key), key)
  await page.goto('/')
  await button('Switch 8').click()
  await page.evaluate(() => localStorage.setItem('unrelated', 'keep'))
  const saved = await read()
  expect(saved).toBeTruthy()
  await page.route('**/assets/*.js', (route) => route.abort())
  await page.getByRole('link', { name: 'My data', exact: true }).last().click()
  await expect(page.getByText(/Reconnect and reload/)).toBeVisible()
  await expect(page).toHaveTitle('My data · CS Learn Hub')
  await expect(page.getByLabel('Choose a backup')).toHaveCount(0)
  await expect(page.getByText('How learning evidence is counted')).toHaveCount(0)
  const copy = page.waitForEvent('download')
  await button('Download backup').click()
  const backup = await copy
  await expect(button('Clear saved work')).toBeVisible({ timeout: 1200 })
  await button('Clear saved work').click()
  await expect(page.getByText(/cannot be undone/)).toBeVisible()
  await button('Cancel').click()
  expect(await read()).toBe(saved)
  await button('Clear saved work').click()
  await button('Clear this browser').click()
  await expect(page.getByText('Saved work cleared from this browser.')).toBeVisible()
  expect(await read()).toBeNull()
  expect(await page.evaluate(() => localStorage.getItem('unrelated'))).toBe('keep')
  await page.getByRole('link', { name: 'Learn', exact: true }).click()
  await expect(button('Switch 8')).toHaveAttribute('aria-pressed', 'false')
  await page.unroute('**/assets/*.js')
  await page.goto('/#/data')
  await page.reload()
  await page.getByLabel('Choose a backup').setInputFiles(await backup.path())
  await button('Restore this backup').click()
  await expect(page.getByText('How learning evidence is counted')).toBeVisible()
  await page.getByRole('link', { name: 'Learn', exact: true }).click()
  await expect(button('Switch 8')).toHaveAttribute('aria-pressed', 'true')
})

test('a press on Clear saved work stays on the same button as the catalogue arrives', async ({
  page,
}) => {
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await page.goto('/')
  await button('Switch 4').click()
  let release = () => {}
  const hold = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route('**/assets/Advanced-*.js', async (route) => {
    await hold
    await route.continue()
  })
  try {
    await page.getByRole('link', { name: 'My data', exact: true }).last().click()
    await expect(page.getByText(/Loading the rest of the course/)).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    const clear = button('Clear saved work')
    await clear.scrollIntoViewIfNeeded()
    const box = await clear.boundingBox()
    if (!box) throw new Error('Missing clear button')
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.mouse.down()
  } finally {
    release()
  }
  await expect(page.getByLabel('Choose a backup')).toBeVisible()
  await page.mouse.up()
  await expect(button('Cancel')).toBeFocused()
  await button('Cancel').click()
  await page.goto('/#/learn/bits')
  await expect(button('Switch 4')).toHaveAttribute('aria-pressed', 'true')
})

test('clearing while the path is still loading cannot resurrect an earlier draft', async ({ page }) => {
  const { key } = await import('../src/progress/book')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await page.goto('/')
  await button('Switch 8').click()
  let release = () => {}
  const wait = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route('**/assets/*.js', async (route) => {
    await wait
    await route.continue()
  })
  try {
    await page.getByRole('link', { name: 'My data', exact: true }).last().click()
    await expect(page.getByText(/Loading the rest/)).toBeVisible()
    await expect(button('Clear saved work')).toBeVisible({ timeout: 1000 })
    await button('Clear saved work').click()
    await button('Clear this browser').click()
    await expect(page.getByText('Saved work cleared from this browser.')).toBeVisible()
  } finally {
    release()
  }
  await expect(page.getByLabel('Choose a backup')).toBeVisible()
  expect(await page.evaluate((key) => localStorage.getItem(key), key)).toBeNull()
  await page.getByRole('link', { name: 'Learn', exact: true }).click()
  await expect(button('Switch 8')).toHaveAttribute('aria-pressed', 'false')
})

test('a failed download with memory-only work invites a backup before a destructive refresh', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Unavailable', 'SecurityError')
      },
    }),
  )
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch 2', exact: true }).click()
  await page.route('**/assets/*.js', (route) => route.abort())
  await page.getByRole('link', { name: 'My data', exact: true }).last().click()
  await expect(page.getByText(/Download a copy before reloading/)).toBeVisible({ timeout: 1200 })
  await expect(page.getByRole('button', { name: 'Clear saved work' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Clear work in this tab' }).click()
  await page.getByRole('button', { name: 'Clear this tab' }).click()
  await expect(page.getByText('Saved work cleared from this tab.')).toBeVisible()
})

test('returning after a break can resume a local lesson while the full path is still opening', async ({
  page,
}) => {
  const { key } = await import('../src/progress/book')
  const read = () => page.evaluate((k) => localStorage.getItem(k), key)
  const press = (name: string) => page.getByRole('button', { name, exact: true }).click()
  await page.clock.setFixedTime(new Date('2026-12-12T09:00:00Z'))
  await page.goto('/#/learn/events')
  await press('Add When tapped')
  await press('Run program')
  await expect(page.locator('.response')).toContainText('listen for the bell')
  const saved = await read()
  await page.clock.setFixedTime(new Date('2026-12-19T09:00:00Z'))
  let release = () => {}
  const wait = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route('**/assets/*.js', async (route) => {
    await wait
    await route.continue()
  })
  try {
    await page.getByRole('link', { name: 'Learn', exact: true }).click()
    await expect(page.getByText('Opening the full path…')).toBeVisible()
    const resume = page.getByRole('link', { name: 'Resume lesson · Wake the courier' })
    await expect(resume).toBeVisible()
    await resume.press('Enter')
    await expect(page).toHaveURL(/#\/learn\/events$/)
    await expect(page.locator('.response')).toContainText('listen for the bell')
    expect(await read()).toBe(saved)
    for (const label of ['Clear program', 'Add When bell rings', 'Add Up', 'Add Right', 'Run program'])
      await press(label)
    await expect(page.locator('.success')).toContainText('Parcel reached at B2')
  } finally {
    release()
  }
  await press('Continue')
  await expect(page.locator('#task')).toHaveText('Follow the steps')
  await page.getByRole('link', { name: 'Explore', exact: true }).first().click()
  await expect(page.getByRole('link', { name: /Search trees/ })).toBeVisible()
  await page.getByRole('link', { name: 'Learn', exact: true }).click()
  await expect(page.locator('#task')).toHaveText('Follow the steps')
})

test('a returning guest can recover a review when a more recent lesson is unavailable', async ({
  page,
}) => {
  const { actions } = await import('../src/curriculum')
  const { binary } = await import('../src/curriculum/signals')
  const { loops } = await import('../src/curriculum/blocks')
  const { cValues } = await import('../src/curriculum/c/values')
  const { key, emptyBook } = await import('../src/progress/book')
  let b = actions.apply(emptyBook(), binary, { type: 'edit', answer: '0100' }, 10)
  b = actions.apply(b, binary, { type: 'start', reviewId: 'battery' }, 11, 'review')
  b = actions.apply(b, binary, { type: 'edit', answer: '1000' }, 12, 'review')
  b = actions.apply(b, loops, { type: 'start', reviewId: 'shuttle' }, 13, 'review')
  const previous = b.reviews?.loops
  if (!previous) throw Error('expected a review draft')
  previous.version = 1
  previous.answer = 'C3'
  b = actions.apply(b, cValues, { type: 'start' }, 14)
  const saved = JSON.stringify(b)
  await page.addInitScript(
    ({ key, saved }) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, saved)
    },
    { key, saved },
  )
  await page.goto('/#/about')
  await page.route('**/assets/*.js', (r) => r.abort())
  await page.getByRole('link', { name: 'Learn', exact: true }).click()
  await expect(page.getByText(/couldn’t load the full path/)).toBeVisible()
  const resume = page.getByRole('link', { name: 'Resume review · A low battery' })
  await expect(resume).toBeVisible()
  await resume.click()
  await expect(page).toHaveURL(/#\/practice\/bits$/)
  const press = (name: string) => page.getByRole('button', { name, exact: true }).click()
  await expect(page.locator('.sum')).toContainText('1000')
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBe(saved)
  await press('Test signal')
  await expect(page.locator('.response')).toContainText('exactly 2')
  await press('Switch 2')
  await press('Test signal')
  await expect(page.locator('.success')).toContainText('You sent 10')
  await press('Finish review')
  await expect(page.locator('.evidence')).toContainText('corrected')
  const current = JSON.parse((await page.evaluate((k) => localStorage.getItem(k), key)) ?? '{}')
  expect(current.runs).toEqual(b.runs)
  expect(current.archived).toEqual([previous])
  expect(current.attempts).toHaveLength(2)
})

test('a failed download lets a guest keep a memory-only draft in the current tab', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Unavailable', 'SecurityError')
      },
    }),
  )
  await page.goto('/#/practice/loops')
  await page.getByRole('button', { name: 'Choose D2' }).click()
  await page.route('**/assets/*.js', (r) => r.abort())
  await page
    .getByRole('navigation', { name: 'Main' })
    .getByRole('link', { name: 'Review', exact: true })
    .click()
  await expect(page.getByText(/couldn’t load the full path/)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Reload and retry' })).toHaveCount(0)
  await expect(page.getByText(/Keep this tab open/)).toBeVisible()
  const resume = page.getByRole('link', { name: 'Resume review · Walk downstairs' })
  await expect(resume).toBeVisible()
  await resume.click()
  await expect(page.getByRole('button', { name: 'Choose D2' })).toHaveAttribute('aria-pressed', 'true')
})

test('an interrupted visit can still choose any foundation without starting a new activity by accident', async ({
  page,
}) => {
  const { foundations } = await import('../src/curriculum/foundations')
  const { key } = await import('../src/progress/book')
  await page.goto('/#/about')
  await page.route('**/assets/*.js', (r) => r.abort())
  await page.getByRole('link', { name: 'Explore', exact: true }).click()
  await expect(page.getByText(/couldn’t load the full path/)).toBeVisible()
  await expect(page.getByRole('link', { name: 'Back to foundations' })).toHaveAttribute(
    'href',
    '#/learn/bits',
  )
  await page.getByText('Browse foundation lessons').click()
  const navigation = page.getByRole('navigation', { name: 'Foundation lessons' })
  await expect(navigation.getByRole('link')).toHaveCount(foundations.lessons.length)
  for (const topic of foundations.knownConcepts) {
    await expect(navigation.getByRole('link', { name: topic.title, exact: true })).toHaveAttribute(
      'href',
      `#/learn/${topic.id}`,
    )
  }
  await navigation.getByRole('link', { name: 'Pixel pictures' }).click()
  await expect(page).toHaveURL(/#\/learn\/pixels$/)
  await expect(page.locator('#task')).toHaveText('Draw with light')
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBeNull()
})
