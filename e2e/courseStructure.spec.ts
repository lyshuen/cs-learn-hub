import { expect, test } from '@playwright/test'
import { fits } from '../journeys/interact'
import { toolHref } from '../src/app/courseRoute'
import { paths } from '../src/curriculum'
import { courses } from '../src/curriculum/fullCourses'

for (const id of [
  'cs50x',
  'cs50p',
  'cs50sql',
  'cs50w',
  'cs50ai',
  'cs50cyber',
  'cs50r',
  'cs50s',
  'cs502d',
]) {
  const course = courses[id]
  if (!course) continue
  test(id + ' offers the shared home, lesson list, workshop, sources and review', async ({ page }) => {
    const { lessons, areas } = paths[id]
    await page.goto('/' + course.home)
    const heading = page.getByRole('heading', { level: 1 })
    await expect(heading).toHaveText(course.title!)
    await expect(page.locator('.course-outline section')).toHaveCount(areas.length)
    const links = page.locator('.course-outline .path-part')
    await expect(links).toHaveCount(lessons.length)
    expect(await links.evaluateAll((nodes) => nodes.map((n) => n.getAttribute('href')))).toEqual(
      lessons.map((l) => '#/learn/' + l.id),
    )
    await expect(page.getByRole('link', { name: 'Start lesson', exact: true })).toHaveAttribute(
      'href',
      '#/learn/' + course.first,
    )
    await expect(page.locator('.outline-heading a')).toHaveAttribute(
      'href',
      toolHref(id, course.tools![0]),
    )
    await fits(page)
    await page.getByRole('link', { name: 'All lessons', exact: true }).click()
    await expect(heading).toHaveText('Explore ' + course.name)
    await expect(page.locator('.discover .path-part')).toHaveCount(lessons.length)
    await expect(page.locator('.creative a[href="' + course.source + '"]')).toHaveCount(1)
    await fits(page)
    await page
      .getByRole('navigation', { name: 'Main' })
      .getByRole('link', { name: 'Review', exact: true })
      .click()
    await expect(heading).toHaveText('Review ' + course.name)
    await fits(page)
  })
}
