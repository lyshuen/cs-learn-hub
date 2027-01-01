import { expect, type Page } from '@playwright/test'
import { pluginJourneys } from '../src/curriculum/generated/journeys'
import { example } from '../src/engine/author'
import { blockLabels, tokens } from '../src/engine/blocks'
import { steps } from '../src/engine/sequence'
import { moveNames, moves } from '../src/engine/sort'
import type { Task } from '../src/engine/types'

// A loading notice also has a heading. Wait for the requested page before inspecting it.
export const guestPages = {
  '': 'Light the lighthouse',
  home: 'Light the lighthouse',
  hub: 'Learn computer science by doing.',
  dashboard: 'My learning',
  courses: 'All courses',
  roadmaps: 'Learning roadmaps',
  cs50p: 'Introduction to programming with Python',
  'cs50p/explore': 'Explore CS50P',
  'cs50p/review': 'Review CS50P',
  'cs50p/workshop': 'Python workshop',
  review: 'Review CS50x',
  explore: 'Explore CS50x',
  'learn/retired': 'We couldn’t find that lesson',
  lab: 'Pixel postcard',
  letters: 'Inside a letter',
  patterns: 'Draw with code',
  studio: 'Pocket studio',
  'cs50x/tools/field': 'Project workbench',
  about: 'About CS Learn Hub',
  data: 'My data',
  pause: 'A good place to pause',
}

export async function openUnavailablePreview(page: Page) {
  await page.goto('/#/explore')
  await expect(page.locator('h1')).toHaveText('Explore CS50x')
  await page.route('**/assets/*.js', (route) => route.abort())
  await page.getByRole('link', { name: 'Author preview' }).click()
  await expect(page.locator('h1')).toHaveText('Author preview is unavailable')
}

export async function openRecoveryOffer(page: Page) {
  await page.getByLabel('Choose a backup').setInputFiles({
    name: 'interrupted.json',
    mimeType: 'application/json',
    buffer: Buffer.from(
      JSON.stringify({ schema: 1, attempts: [null], runs: {}, postcard: '0'.repeat(25) }),
    ),
  })
  await expect(page.getByRole('button', { name: 'Download recovered copy' })).toBeVisible()
}

export async function openRestoreConfirmation(page: Page) {
  const name = 'my-picture-from-the-lighthouse-lesson-on-a-phone-with-a-long-file-name.json'
  await page.getByLabel('Choose a backup').setInputFiles({
    name,
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify({ schema: 1, attempts: [], runs: {}, postcard: '0'.repeat(25) })),
  })
  await expect(page.locator('#data-confirmation')).toContainText(name)
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeFocused()
}

export async function showPostcardError(page: Page) {
  await page.getByLabel('Five characters').fill('LIGHTS')
  await page.getByRole('button', { name: 'Draw code' }).click()
  await expect(page.getByRole('alert')).toBeVisible()
}

export async function openOfflineFoundations(page: Page) {
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch 8', exact: true }).click()
  await page.route('**/assets/*.js', (route) => route.abort())
  await page.getByRole('link', { name: 'Explore', exact: true }).click()
  await expect(page.locator('h1')).toHaveText('We couldn’t load the full path')
  await expect(page.getByRole('link', { name: /Resume lesson/ })).toBeVisible()
  await page.getByText('Browse foundation lessons').click()
  await expect(
    page.getByRole('navigation', { name: 'Foundation lessons' }).getByRole('link'),
  ).toHaveCount(6)
}

export async function openOfflineConfirmation(page: Page) {
  await page.getByRole('link', { name: 'My data', exact: true }).last().click()
  await expect(page.getByText(/Reconnect and reload/)).toBeVisible()
  await page.getByRole('button', { name: 'Clear saved work' }).click()
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeFocused()
}

async function setOptions(page: Page, choices: { label: string }[], answer: string, fields?: number[]) {
  for (const [i, { label }] of choices.entries()) {
    if (fields && !fields.includes(i)) continue
    const control = page.getByRole('combobox', { name: label, exact: true })
    if (await control.isEnabled()) await control.selectOption(answer.split(' ')[i])
  }
}
export async function solve(page: Page, task: Task, answer = example(task)) {
  const a = task.activity
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  if (a.kind === 'plugin') {
    const enter = pluginJourneys[a.course]
    if (enter) await enter(page, a, answer)
    else await page.locator('[data-plugin-answer]').fill(answer)
    await button(task.action).click()
    await expect(page.getByText(task.insight, { exact: true })).toBeVisible({ timeout: 65000 })
    return
  }
  if (a.kind === 'memory') {
    const log = steps(answer)
    const starter = a.starter ?? []
    let i = 0
    while (i < starter.length && starter[i] === log[i]) i++
    for (let j = starter.length; j > i; j--) await button('Undo step').click()
    for (const instruction of log.slice(i)) await button(`Add ${instruction}`).click()
    await button(task.action).click()
    await expect(page.getByText(task.insight, { exact: true })).toBeVisible()
    return
  }
  if (a.kind === 'pyLab') {
    const values: string[] = JSON.parse(answer)
    if (a.mode === 'build') {
      for (const [i, slot] of (a.slots ?? []).entries())
        await page
          .getByRole('group', { name: slot.label, exact: true })
          .getByRole('button', { name: values[i], exact: true })
          .click()
    } else {
      for (const [i, item] of a.cases.entries())
        await page.getByRole('textbox', { name: item.label, exact: true }).fill(values[i])
    }
  } else if (a.kind === 'maker' && a.mode !== 'forecast') {
    const { rules, setting } = await import('../src/engine/maker')
    if (a.mode === 'play')
      for (const key of answer) await button(`${key} ${a.device.buttons[key === 'A' ? 0 : 1]}`).click()
    else if (a.mode === 'fix') await setOptions(page, rules, answer, a.fields)
    else {
      const { readProject } = await import('../src/engine/studio/project')
      const p = readProject(answer)
      const edit = (name: string) => page.getByRole('textbox', { name, exact: true })
      await edit('Project name').fill(p.device.title)
      await edit('My goal').fill(p.goal)
      for (const i of [0, 1]) {
        await edit(i ? 'Name B' : 'Name A').fill(p.device.buttons[i])
        await edit(`Screen ${i + 1} message`).fill(p.device.messages[i])
      }
      await button('Rules').click()
      await setOptions(page, rules, setting(p.first?.device ?? a.device))
      await button('Tests').click()
      for (const [i, t] of p.tests.entries()) {
        await edit(`Press sequence ${i + 1}`).fill(t.keys)
        for (const [name, v] of [
          ['Final n', t.expect],
          ['Screen', t.screen],
        ] as const)
          await page
            .getByRole('combobox', { name: `${name} · ${i + 1}`, exact: true })
            .selectOption(String(v))
      }
      await button('Run both tests').click()
      await button('Keep first version').click()
      await button('Rules').click()
      await setOptions(page, rules, setting(p.device))
      await button('Tests').click()
      await button('Run both tests').click()
      await button('Reflect').click()
      await edit('What did you change and why?').fill(p.reason)
    }
  } else if (a.kind === 'trade' && a.mode !== 'recover') {
    if (a.mode === 'pair') for (const command of steps(answer)) await button(`Add ${command}`).click()
    else {
      const { decodeArgument, planNames } = await import('../src/engine/trade')
      const d = decodeArgument(answer)
      await button(planNames[d.plan]).click()
      const option = (name: string) => page.getByRole('combobox', { name, exact: true })
      if (d.plan === 'recent') await option('Recent edits to keep').selectOption(String(d.keep))
      await option('Requirement it fixes').selectOption(d.benefit)
      await option('Cost I accept').selectOption(d.cost)
      await page.getByRole('textbox', { name: 'Test result' }).fill(d.proof)
    }
  } else if (a.kind === 'pipeline' && a.mode !== 'forecast') {
    const { stageName, stages, requestParts } = await import('../src/engine/pipeline')
    const { bits, n, stage, value } = requestParts(answer)
    if (a.mode !== 'diagnose') {
      for (const i of [0, 1]) if (bits[i] !== a.initial[i]) await button(`Switch ${2 - i}`).click()
      await button(String(n)).click()
    }
    if (a.mode !== 'reach') {
      const key = stages.find((k) => k === stage)
      if (key) await page.getByRole('button', { name: stageName[key] }).click()
      await page.getByRole('textbox').fill(value)
    }
  } else if (a.kind === 'render' && a.mode === 'wire') {
    const { renderChoices } = await import('../src/engine/render')
    await setOptions(page, renderChoices, answer, a.fields)
  } else if (a.kind === 'visits' && a.mode !== 'predict') {
    if (a.mode === 'probe') for (const command of steps(answer)) await button(`Add ${command}`).click()
    else
      await setOptions(
        page,
        a.fields.map((f) => ({ label: f.name })),
        answer,
      )
  } else if (a.kind === 'dispatch' && a.mode !== 'predict') {
    const [method, path, data] = answer.split(' ')
    if (!a.fields || a.fields.includes(0)) await button(method).click()
    if (!a.fields || a.fields.includes(1)) await page.getByRole('textbox', { name: 'Path' }).fill(path)
    if (!a.fields || a.fields.includes(2))
      await button(
        a.mode === 'repair'
          ? `request.${data}`
          : data === 'args'
            ? 'URL query'
            : data === 'form'
              ? 'Form body'
              : 'No item',
      ).click()
  } else if (a.kind === 'listener' && a.mode === 'wire') {
    const { listenChoices } = await import('../src/engine/listener')
    await setOptions(page, listenChoices, answer, a.fields)
  } else if (a.kind === 'cascade' && a.mode !== 'edit') {
    if (a.mode === 'match') {
      for (const i of answer) await button(a.rows[Number(i) - 1].text).click()
    } else {
      const { colorOptions } = await import('../src/engine/cascade')
      await setOptions(page, colorOptions(a), answer)
    }
  } else if (a.kind === 'report') {
    const { readReport } = await import('../src/engine/report')
    const { items } = readReport(answer)
    for (const [i, item] of items.entries()) {
      if (i > 0) await button(`Claim ${i + 1} · Open`).click()
      await button(item.status).click()
      if (item.status === 'Unverified')
        await page
          .getByRole('combobox', { name: 'Which source could settle it?', exact: true })
          .selectOption(String(item.source))
      else {
        for (const letter of item.evidence) await button(`Cite ${letter}`).click()
        if (item.status === 'Contradicted') await page.getByRole('textbox').fill(item.edit)
      }
    }
  } else if (a.kind === 'neighbor') {
    const [letters, guess] = answer.split(':')
    for (const key of letters) {
      if (a.mode === 'audit') {
        const [x, y, label] = a.queries[Number(key) - 1]
        await button(`Case ${key} · (${x}, ${y}) · ${a.labels[label]}`).click()
      } else {
        const [x, y, label] = a.data[key.charCodeAt(0) - 65]
        await button(`${key} · ${a.labels[label]} (${x}, ${y})`).click()
      }
    }
    if (a.mode === 'vote') await button(a.labels[Number(guess)]).click()
  } else if (a.kind === 'decision') {
    if (a.mode === 'predict') {
      for (const choice of answer) await button(choice === 'Y' ? 'Yes' : 'No').click()
    } else {
      const values = answer.split(' ').map(Number)
      const edit = a.mode === 'repair'
      if (edit && (!a.fields || a.fields.includes(0))) await button(a.features[values[0]]).click()
      for (const [i, name] of a.features.entries()) {
        if (edit && a.fields && !a.fields.includes(i + 1)) continue
        const slider = page.getByRole('slider', { name: edit ? `${name} cutoff` : name, exact: true })
        await slider.press('Home')
        for (let k = edit ? 1 : 0; k < values[edit ? i + 1 : i]; k++) await slider.press('ArrowRight')
      }
    }
  } else if (a.kind === 'aggregate') {
    const { aggregateChoices, countChoices } = await import('../src/engine/aggregate')
    await setOptions(
      page,
      a.mode === 'edit' ? aggregateChoices : countChoices(a),
      answer,
      a.mode === 'edit' ? a.fields : undefined,
    )
  } else if (a.kind === 'join') {
    const { joinChoices } = await import('../src/engine/join')
    if (a.mode === 'pairs') {
      for (const [i, [id, tag]] of a.right.entries())
        await page
          .getByRole('combobox', { name: `${tag} · id ${id}`, exact: true })
          .selectOption(answer.split(' ')[i])
    } else if (a.mode === 'build')
      await setOptions(page, joinChoices(a), answer, a.fields ?? (a.filter ? [0, 1, 2] : [0, 1]))
    else
      for (const value of answer.split(' ')) {
        const tag = a.right.find((r) => String(r[0]) === value)?.[1]
        await button(
          value === '0' ? 'One NULL row' : value === '-' ? 'No rows' : `${tag} · id ${value}`,
        ).click()
      }
  } else if (a.kind === 'query') {
    const { queryChoices } = await import('../src/engine/query')
    if (a.mode === 'predict') {
      for (const id of answer.split(' '))
        await button(`Row ${a.rows.findIndex((r) => r[0] === Number(id)) + 1}`).click()
    } else {
      await setOptions(page, queryChoices(a), answer, a.fields)
    }
  } else if (a.kind === 'pyInput' && a.mode === 'edit') {
    const { inputChoices } = await import('../src/engine/pyInput')
    for (const [i, choice] of inputChoices.entries()) {
      if (!a.fields || a.fields.includes(i))
        await button(choice.options[choice.codes.indexOf(answer.split(' ')[i])]).click()
    }
  } else if (a.kind === 'pyData' && a.mode === 'ledger') {
    const { ledgerChoices } = await import('../src/engine/pyData')
    for (const [i, choice] of ledgerChoices(a).entries()) {
      await button(choice.options[choice.codes.indexOf(answer.split(' ')[i])]).click()
    }
  } else if (a.kind === 'pyLoop' && a.mode === 'edit') {
    await page.getByRole('textbox').fill(answer.slice(answer.indexOf(' ') + 1))
    if (a.body !== 'print')
      await button(answer.startsWith('in ') ? 'Inside the loop' : 'After the loop').click()
  } else if (a.kind === 'buckets') {
    if (a.mode === 'resize') await button(`${answer[0]} buckets`).click()
    for (const op of a.mode === 'resize' ? answer.slice(2) : answer)
      if (/[0-9]/.test(op))
        await page.getByRole('button', { name: new RegExp(`^Bucket ${op} `) }).click()
      else await button(op === '>' ? 'Next link' : op === '+' ? 'Found' : 'Absent').click()
  } else if (a.kind === 'tree') {
    if (a.mode === 'build') for (const n of answer.split(' ')) await button(n).click()
    else
      for (const d of answer)
        await button(d === 'L' ? 'Left' : d === 'R' ? 'Right' : d === '+' ? 'Found' : 'Absent').click()
  } else if (a.kind === 'line') {
    const [mode, ...ops] = answer.split(' ')
    await button(mode === 'stack' ? 'Stack' : 'Queue').click()
    let i = 0
    for (const op of ops) await button(op === '+' ? `Add ${a.arrivals[i++]}` : 'Remove').click()
  } else if (a.kind === 'chain') {
    for (const edge of answer.split(' ')) {
      if (a.mode === 'trace')
        await page.getByRole('button', { name: new RegExp(`Node ${edge} `) }).click()
      else {
        const [from, to] = edge.split(':')
        await page.getByLabel('Link to edit').selectOption(from)
        await button(`Point to ${to}`).click()
      }
    }
  } else if (a.kind === 'file' && a.question === 'guard') {
    await page.getByRole('textbox', { name: 'Print when' }).fill(answer.slice(4))
  } else if (a.kind === 'file' && !a.question) {
    const [offset, count] = answer.split(' ')
    await page.getByLabel('Start offset').selectOption(offset)
    await page.getByLabel('Bytes requested').selectOption(count)
  } else if (a.kind === 'growth') {
    if (a.mode === 'arrange') {
      for (const digit of answer) await button(`Place ${digit}`).click()
    } else if (a.mode === 'limit') {
      const slider = page.getByRole('slider', { name: 'Row length' })
      await slider.press('Home')
      for (let i = 1; i < Number(answer); i++) await slider.press('ArrowRight')
    } else if (a.mode === 'batches') {
      const [first, second, saving] = answer.split(' ')
      for (const [i, plan] of [first, second].entries()) {
        await page
          .getByRole('group', { name: i === 0 ? /First batch/ : /Second batch/ })
          .getByRole('button', { name: plan === 'scan' ? 'Scan' : 'Sort once', exact: true })
          .click()
      }
      await page.getByRole('textbox').fill(saving)
    } else {
      const [method, saving] = answer.split(' ')
      await button(method === 'scan' ? 'Scan' : 'Sort once').click()
      await page.getByRole('textbox').fill(saving)
    }
  } else if (a.kind === 'sort') {
    for (const move of moves(answer)) await button(moveNames[move]).click()
  } else if (a.kind === 'search') {
    const moves = answer.split(' ')
    const verdict = moves.pop()
    for (const move of moves) await button(`Open locker ${move}`).click()
    await button(verdict === 'found' ? 'Found' : 'Absent').click()
  } else if (a.kind === 'tape' && a.mode === 'repair') {
    for (const [i, c] of [...answer].entries()) {
      if (a.bytes[i] === c) continue
      await page.getByRole('button', { name: new RegExp(`^Index ${i},`) }).click()
      await button(c === '_' ? 'Write null byte \\0' : `Write ${c}`).click()
    }
  } else if (a.kind === 'row' && a.mode !== 'index') {
    for (const i of answer.split(' '))
      await page.getByRole('button', { name: new RegExp(`^Index ${i},`) }).click()
  } else if (a.kind === 'rule') {
    if (a.mode === 'design') {
      const [op, value] = answer.split(' ')
      await page.getByLabel('Comparison', { exact: true }).selectOption(op)
      await page.getByLabel('Threshold', { exact: true }).selectOption(value)
    } else
      for (const [i, b] of [...answer].entries()) {
        if (b === '1') await page.getByRole('button', { name: new RegExp(`^Round ${i + 1} `) }).click()
      }
  } else if (a.kind === 'route') {
    if (a.mode !== 'build')
      for (const square of answer.split(' ')) await button(`Choose ${square}`).click()
    else for (const b of tokens(answer)) await button(`Add ${blockLabels[b]}`).click()
  } else if (
    a.kind === 'switches' ||
    (a.kind === 'code' && a.mode === 'encode') ||
    (a.kind === 'pixel' && a.mode === 'paint')
  ) {
    for (const [i, bit] of [...answer].entries()) {
      const width = a.kind === 'pixel' ? a.rows[0].length : 0
      const name =
        a.kind === 'switches'
          ? `Switch ${2 ** (answer.length - i - 1)}`
          : a.kind === 'code'
            ? `Bit ${i + 1}`
            : `Row ${Math.floor(i / width) + 1}, column ${(i % width) + 1}`
      const key =
        a.kind === 'code' ? page.getByRole('button', { name: new RegExp(`^${name},`) }) : button(name)
      if (((await key.getAttribute('aria-pressed')) === 'true') !== (bit === '1')) await key.click()
    }
  } else {
    await page.getByRole('textbox').fill(answer)
  }
  await button(task.action).click()
  await expect(page.getByText(task.insight, { exact: true })).toBeVisible()
}

export async function layoutIssues(page: Page) {
  return page.evaluate(() => {
    const { documentElement: root } = document
    const overflow = root.scrollWidth - root.clientWidth
    const clipped = [
      ...document.querySelectorAll(
        'main h1, main h2, main p, main button, main a, main .controls, main .scene, main code, header a, .trail, .actions, .preview-tools label, main th, main td, .row-code, .place-key > *',
      ),
    ].filter((e) => {
      const { width } = e.getBoundingClientRect()
      return (
        width > 0 &&
        e.clientWidth > 0 &&
        !e.classList.contains('sr-only') &&
        ((e.scrollWidth > e.clientWidth + 2 &&
          !['auto', 'scroll'].includes(getComputedStyle(e).overflowX)) ||
          (e.scrollHeight > e.clientHeight + 3 &&
            !['auto', 'scroll'].includes(getComputedStyle(e).overflowY)))
      )
    })
    const overlap: string[] = []
    const groups = document.querySelectorAll(
      '.sort-row,.lab-scene,.trace-tools,.locker-row,.byte-choices,.cell-strip,.lab-buttons,main .actions,.draw-actions,.editor .pixel-line,.place-key',
    )
    for (const group of groups) {
      const box = group.getBoundingClientRect()
      const rects = [...group.children]
        .map((e) => e.getBoundingClientRect())
        .filter((r) => r.width > 0 && r.height > 0)
      for (const [i, r] of rects.entries()) {
        if (
          r.left < box.left - 2 ||
          r.right > box.right + 2 ||
          r.bottom > box.bottom + 2 ||
          r.top < box.top - 2
        )
          overlap.push(`${group.className} child outside container`)
        for (const other of rects.slice(i + 1))
          if (
            Math.min(r.right, other.right) - Math.max(r.left, other.left) > 1 &&
            Math.min(r.bottom, other.bottom) - Math.max(r.top, other.top) > 1
          )
            overlap.push(`${group.className} overlapping children`)
      }
    }
    return { overlap, overflow, clipped: clipped.map((e) => e.textContent?.slice(0, 50)) }
  })
}

export async function fits(page: Page) {
  expect(await layoutIssues(page)).toEqual({ overlap: [], overflow: 0, clipped: [] })
}
