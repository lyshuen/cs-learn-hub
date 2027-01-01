import { expect, type Page, type TestInfo, test } from '@playwright/test'
import { chooseCourse } from '../e2e/coursePicker'
import { actions, lessons as allLessons, paths } from '../src/curriculum'
import type { CourseId } from '../src/curriculum/courses'
import { key } from '../src/progress/book'
import { summary } from '../src/progress/evidence'
import { fits, solve } from './interact'

test('one guest can follow the entire suggested path, stop, return and keep every outcome', async ({
  page,
}, info) => {
  await followCourse(page, info, 'cs50x')
})

test('one guest can follow CS50P to the Python workshop without losing their CS50x draft', async ({
  page,
}, info) => {
  await followCourse(page, info, 'cs50p')
})

if (paths.cs50sql)
  test('cs50sql · a guest can collect every clue and open their own project', async ({ page }, info) => {
    await followCourse(page, info, 'cs50sql')
  })

if (paths.cs502d)
  test('cs502d · all nine areas lead to My Arcade', async ({ page }, info) => {
    await followCourse(page, info, 'cs502d')
  })

if (paths.cs50s)
  test('cs50s · a guest can finish all nine weeks and open Creative Coding Studio', async ({
    page,
  }, info) => {
    await followCourse(page, info, 'cs50s')
  })

if (paths.cs50r)
  test('cs50r · a guest can finish the research labs and open the portfolio', async ({ page }, info) => {
    await followCourse(page, info, 'cs50r')
  })
if (paths.cs50cyber)
  test('cs50cyber · a guest can finish the city cases and reopen the evidence notebook', async ({
    page,
  }, info) => {
    await followCourse(page, info, 'cs50cyber')
  })
if (paths.cs50ai)
  test('cs50ai · a guest can finish all labs and reopen the project journal', async ({ page }, info) => {
    await followCourse(page, info, 'cs50ai')
  })

if (paths.cs50w)
  test('cs50w · a guest can deliver every brief and connect the final app', async ({ page }, info) => {
    await followCourse(page, info, 'cs50w')
  })

async function followCourse(page: Page, info: TestInfo, course: CourseId) {
  test.setTimeout(360000)
  const { lessons, knownConcepts } = paths[course]
  const python = course === 'cs50p'
  const sql = course === 'cs50sql'
  const web = course === 'cs50w'
  const scratch = course === 'cs50s'
  const games = course === 'cs502d'
  const studio = course === 'cs50r' || scratch || games
  const cyber = course === 'cs50cyber'
  const ai = course === 'cs50ai'
  const errors: string[] = []
  const requests = new Set<string>()
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('request', (request) => {
    const url = new URL(request.url())
    if (url.protocol === 'http:' || url.protocol === 'https:') requests.add(url.origin)
  })
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const visit = (name: string) => page.getByRole('link', { name, exact: true }).click()
  const book = async () =>
    actions.parseBook(await page.evaluate((k) => localStorage.getItem(k) ?? '{}', key), allLessons)
  await page.goto('/')
  const heading = page.getByRole('heading', { level: 1 })
  if (studio || sql || web || ai || cyber) {
    await chooseCourse(page, course)
    await expect(heading).toHaveText(
      studio
        ? games
          ? 'Game Development Studio'
          : scratch
            ? 'Creative Coding Studio'
            : 'Data Science Studio'
        : cyber
          ? 'Cyber Defense Lab'
          : ai
            ? 'AI Lab'
            : web
              ? 'Web Studio'
              : 'SQL Detective',
    )
    await visit('Start lesson')
  } else if (python) {
    await button('Switch 8').click()
    await chooseCourse(page, 'cs50p')
    await expect(heading).toHaveText('Introduction to programming with Python')
    await expect(page.locator('.course-outline .path-part')).toHaveCount(lessons.length)
    await visit('Start lesson')
  }
  for (const [i, lesson] of lessons.entries()) {
    await test.step(knownConcepts[i].title, async () => {
      for (const [j, task] of lesson.steps.entries()) {
        await expect(heading).toHaveText(task.title)
        if (i === 0 && j === 0) {
          const mistakenChoice = button(python ? '"ferry"' : 'Switch 2')
          if (!sql && !web && !ai && !cyber && !studio) await mistakenChoice.click()
          await button(task.action).click()
          if (studio || sql || web || ai || cyber)
            await expect(page.getByText('Try a change')).toBeVisible()
          await button('Hint').click()
          await button('Guide me').click()
          await button('Show solution').click()
          await page.reload()
          await expect(page.getByText(task.hints[2], { exact: true })).toBeVisible()
          if (python) {
            await chooseCourse(page, 'cs50x')
            await visit('Resume lesson')
            await expect(button('Switch 8')).toHaveAttribute('aria-pressed', 'true')
            await button('Switch 4').click()
            await chooseCourse(page, 'cs50p')
            await visit('Resume lesson')
            await expect(mistakenChoice).toHaveAttribute('aria-pressed', 'true')
            await expect(page.getByText(task.hints[2], { exact: true })).toBeVisible()
          }
        }
        const transfer = j === lesson.steps.length - 1
        if (transfer && i % 5 === 2) {
          await page.reload()
          await expect(heading).toHaveText(task.title)
        }
        await solve(page, task)
        await button(transfer ? 'Finish lesson' : 'Continue').click()
      }
      await expect(heading).toHaveText(knownConcepts[i].title)
      await expect(page.getByText(lesson.takeaway, { exact: true })).toBeVisible()
      await fits(page)
      const next = knownConcepts[i + 1]
      if (!next) return
      if (i === 0) {
        await visit('Try a fresh challenge')
        await expect(heading).toHaveText(lesson.reviews[0].title)
        await solve(page, lesson.reviews[0])
        await button('Finish review').click()
      } else if (next.area !== knownConcepts[i].area) {
        await visit('Stop here')
        await expect(heading).toHaveText('A good place to pause')
        await page.reload()
        await visit('Learn')
        await expect(heading).toHaveText(knownConcepts[i].title)
      }
      await page.locator('.summary').getByRole('link', { name: next.title, exact: true }).click()
    })
  }
  if (games) {
    await visit('Open My Arcade')
    await expect(heading).toHaveText('Game Development Studio')
    await expect(page.getByText('96 / 96 lessons complete')).toBeVisible()
    await page.reload()
    await expect(button('Run Lua')).toBeVisible()
    await fits(page)
  } else if (scratch) {
    await visit('Open my portfolio')
    await expect(heading).toHaveText('Creative Coding Studio')
    await page.reload()
    await expect(button('Run Scratch')).toBeVisible()
    await fits(page)
  } else if (studio) {
    await visit('Open my portfolio')
    await expect(page.getByText(/88 of 88 lessons complete/)).toBeVisible()
    await button('Package files').click()
    await expect(page.getByText('Structure checks', { exact: true })).toBeVisible()
    await fits(page)
  } else if (cyber) {
    await visit('Open my security desk')
    await expect(heading).toHaveText('Security Sandbox')
    const done = page.getByText('Case journal · 5 of 5 investigations completed')
    await expect(done).toBeVisible()
    await button('Evidence notebook').click()
    await page.reload()
    await expect(done).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Evidence notebook' })).toBeVisible()
    await fits(page)
  } else if (ai) {
    await visit('Open my sandbox')
    await expect(heading).toHaveText('AI Sandbox')
    await expect(page.getByText('Project journal · 12 of 12 pairs completed')).toBeVisible()
    await page.reload()
    await expect(page.getByText('Project journal · 12 of 12 pairs completed')).toBeVisible()
    await fits(page)
  } else if (web) {
    await visit('Open my portfolio')
    await expect(heading).toHaveText('Studio portfolio')
    await page.reload()
    await expect(button('Project gallery · 10/10')).toBeVisible()
    await page.locator('.ws-picker select').selectOption('launch')
    await expect(page.getByText(/Your solution/)).toHaveCount(2)
    const frame = page.frameLocator('iframe[title="Phone preview"]')
    await frame.getByRole('button', { name: 'Find boats' }).click()
    await button('6 · Updated page').click()
    await expect(frame.locator('output')).toContainText('Beacon at 12')
    await expect(frame.locator('output')).toContainText('Museum at 12')
    await fits(page)
  } else if (sql) {
    await visit('Build your own case')
    await expect(heading).toHaveText('Case database')
    await visit('Detective notebook')
    await expect(heading).toHaveText('Detective notebook')
    await page.reload()
    await page.getByText(`Collected clues (16 of 16)`).click()
    await expect(page.locator('.sql-board')).toContainText('Case closed')
    await button('Run SQL').click()
    await expect(page.getByRole('table', { name: 'Result 1' })).toContainText('Brass key')
    await fits(page)
  } else if (python) {
    await visit('Open Python workshop')
    await expect(page).toHaveURL(/#\/cs50p\/workshop\/project$/)
    await expect(heading).toHaveText('Python workshop')
    await expect(page.getByRole('combobox', { name: 'Program', exact: true })).toHaveValue('project')
    const notes = page.getByRole('textbox', { name: 'Project notes' })
    await notes.fill('Check a group that exactly fills the last ferry.')
    await page.reload()
    await expect(notes).toHaveValue('Check a group that exactly fills the last ferry.')
  } else {
    await visit('Open my projects')
    await expect(page.getByRole('link', { name: /Can we launch\?/ })).toBeVisible()
    await page.reload()
  }
  await page.getByRole('link', { name: 'CS Learn Hub' }).click()
  await expect(heading).toHaveText(
    studio
      ? games
        ? 'Your game portfolio'
        : scratch
          ? 'Your creative portfolio'
          : 'Your research portfolio'
      : cyber
        ? 'Your city briefing'
        : ai
          ? 'Your harbour research log'
          : web
            ? 'Ready for opening day'
            : sql
              ? 'Case closed'
              : python
                ? 'Python workshop'
                : 'Pocket studio',
  )
  if (python)
    await expect(page.getByRole('link', { name: 'Open workshop', exact: true })).toHaveAttribute(
      'href',
      '#/cs50p/workshop/project',
    )
  await visit('Review')
  await page.reload()
  await expect(page.locator('.review-card')).toHaveCount(lessons.length)
  await fits(page)
  if (python) {
    await expect(heading).toHaveText('Review CS50P')
    await chooseCourse(page, 'cs50x')
    await expect(page.locator('.review-card')).toHaveCount(1)
    await expect(page.locator('.review-card h2')).toHaveText('Binary numbers')
    await visit('Learn')
    await expect(button('Switch 8')).toHaveAttribute('aria-pressed', 'true')
    await expect(button('Switch 4')).toHaveAttribute('aria-pressed', 'true')
  }
  const saved = await book()
  const evidence = summary(saved, lessons, Date.now())
  expect(evidence.reached).toBe(lessons.length)
  expect(evidence.attempted).toBe(lessons.length)
  expect(evidence.transferSuccess).toBe(lessons.length)
  expect(evidence.stops).toBe(lessons.length + 1)
  expect(evidence.continued, JSON.stringify(saved.stops?.filter((s) => !s.choice))).toBe(
    evidence.stops - (saved.stops ?? []).filter((s) => s.choice === 'stop').length,
  )
  expect(saved.attempts[0].ok).toBe(false)
  expect(saved.attempts[1].help).toBe(3)
  expect(saved.attempts[1].independent).toBe(false)
  expect(lessons.every((l) => saved.runs[l.id].complete)).toBe(true)
  expect(saved.reviews?.[lessons[0].id].complete).toBe(true)
  expect([...requests]).toEqual([new URL(page.url()).origin])
  expect(errors).toEqual([])
  await info.attach('guest journey counts', {
    body: JSON.stringify({
      attempts: saved.attempts.length,
      bytes: new Blob([JSON.stringify(saved)]).size,
      completed: Object.values(saved.runs).filter((run) => run.complete).length,
    }),
    contentType: 'application/json',
  })
}
