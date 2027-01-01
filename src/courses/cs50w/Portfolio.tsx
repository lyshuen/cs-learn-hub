import { useState } from 'react'
import { draftLimit, type EditorProps } from '../../engine/plugin'
import { PixelIcon } from '../../art/Icon'
import { commissions, commissionFor, reference } from './catalog'
import { stamps } from './icons'
import { fileNames, unpack, type Files, type Portfolio as Snapshot } from './projects'
import { design, fullStack, projectFiles } from './files'
import { download } from './download'
import { Code } from './Code'
import { Lab } from './Lab'
import { Preview, ScriptPreview } from '../../engine/web/Preview'
import Trace from './Walkthrough'
import './portfolio.css'

function Workbench({ slug, files, active }: { slug: string; files: Files; active: string }) {
  if (fullStack(slug)) return <Trace slug={slug} files={files} />
  if (slug === 'cafe') return <Preview {...design(slug, files)} />
  if (slug === 'playground' || slug === 'dashboard' || (slug === 'basket' && active !== 'prices.js'))
    return <ScriptPreview page={design(slug, files)} code={files['main.js']} />
  const delivery = commissionFor(slug).deliveries.find((d) => d.file === active)
  if (!delivery) return <p>Choose a portfolio file.</p>
  const { lesson, ticket } = delivery
  return (
    <>
      <Lab key={lesson.id} t={ticket} answer={files[active]} />
      <p className="ws-tip">{lesson.note}</p>
    </>
  )
}

export default function Portfolio({
  answer,
  change,
  completed = [],
  solutions = new Map<string, string>(),
}: EditorProps) {
  const state = unpack(answer)
  if (!state) throw Error('Invalid studio draft')
  const { project: slug, edits } = state
  const [selected, select] = useState('')
  const [problem, warn] = useState('')
  const [listing, show] = useState(false)
  const source = projectFiles(slug, solutions)
  const files = { ...source, ...edits[slug] }
  const names = fileNames[slug]
  const active = names.includes(selected) ? selected : names[0]
  const project = commissions.find((c) => c.slug === slug)
  const delivered = (c: (typeof commissions)[number]) =>
    c.deliveries.filter(({ lesson: l }) => completed.includes(`cs50w-${l.id}`)).length
  const done = commissions.filter((c) => delivered(c) === c.deliveries.length).length
  const title = project?.brief.name ?? (slug === 'playground' ? 'Front-end playground' : 'My own app')
  const recent = commissions.findLast((c) => delivered(c) > 0)
  function save(next: Snapshot) {
    const packed = JSON.stringify(next)
    if (packed.length > draftLimit - 16 || !unpack(packed)) {
      warn(
        'Portfolio full. Download your work, then shorten or reset a file to make space. Your last change was not saved.',
      )
      return false
    }
    warn('')
    change(packed)
    return true
  }
  function open(project: string) {
    if (save({ edits, project })) {
      select('')
      show(false)
    }
  }
  function edit(value: string) {
    const work = { ...edits[slug], [active]: value }
    if (value === source[active]) delete work[active]
    const updated = { ...edits, [slug]: work }
    if (!Object.keys(work).length) delete updated[slug]
    save({ project: slug, edits: updated })
  }
  return (
    <div className="ws ws-portfolio ws-stack">
      <div className="ws-row ws-picker">
        <label>
          Project
          <select value={slug} onChange={(e) => open(e.target.value)}>
            <option value="own">My own app</option>
            <option value="playground">Front-end playground</option>
            {commissions.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.brief.name} · {delivered(c)}/{c.deliveries.length}
              </option>
            ))}
          </select>
        </label>
        <button type="button" aria-expanded={listing} onClick={() => show(!listing)}>
          {listing ? 'Close gallery' : 'Project gallery'} · {done}/{commissions.length}
        </button>
        {recent && recent.slug !== slug && (
          <button type="button" onClick={() => open(recent.slug)}>
            Open {recent.brief.name}
          </button>
        )}
      </div>
      {listing && (
        <div className="ws-wall">
          {commissions.map((c) => (
            <button
              type="button"
              key={c.slug}
              aria-pressed={c.slug === slug}
              onClick={() => open(c.slug)}
            >
              <PixelIcon id={c.slug} pixels={stamps[c.deliveries[0]?.lesson.id]} />
              <span>
                {c.brief.name}
                <small>
                  {delivered(c) === c.deliveries.length
                    ? 'Delivered'
                    : `${delivered(c)} of ${c.deliveries.length} lessons`}
                  {edits[c.slug] ? ' · Edited' : ''}
                </small>
              </span>
            </button>
          ))}
        </div>
      )}
      <section className="ws-intro">
        <h2>{title}</h2>
        {project ? (
          <>
            <p>
              {project.brief.client} ·{' '}
              {delivered(project) === project.deliveries.length
                ? project.brief.reply
                : project.brief.request}
            </p>
            <div className="ws-row">
              {project.deliveries.map(({ lesson: l }) => {
                const id = `cs50w-${l.id}`
                const status = solutions.has(reference(l.id, l.work[2]))
                  ? 'Your solution'
                  : completed.includes(id)
                    ? 'Completed · starter copy'
                    : 'Starter'
                return (
                  <a key={l.id} href={`#/learn/${id}`}>
                    {l.title} · {status}
                  </a>
                )
              })}
            </div>
            <p>
              Customise this copy freely. Reset file restores your latest saved solution or the starter.
            </p>
          </>
        ) : slug === 'playground' ? (
          <p>
            Edit the HTML, CSS and JavaScript to build an interactive page. Give controls an id, run the
            script and try a click. You can read values and change text, visibility and disabled states.
          </p>
        ) : (
          <p>
            Start with an activity finder, then build a service for someone you know. Write your plan in
            brief.txt, change the data and test a search that finds nothing. Use fictional data.
          </p>
        )}
      </section>
      <div className="ws-workbench">
        <div className="ws-files">
          <fieldset className="ws-row" aria-label="Project files">
            {names.map((name) => (
              <button
                type="button"
                key={name}
                aria-pressed={name === active}
                onClick={() => select(name)}
              >
                {name}
                {edits[slug]?.[name] !== undefined && (
                  <>
                    <span aria-hidden="true"> ●</span>
                    <span className="sr-only"> edited</span>
                  </>
                )}
              </button>
            ))}
          </fieldset>
          <Code
            key={`${slug}-${active}`}
            label={active}
            starter={source[active]}
            value={files[active]}
            onChange={edit}
          />
          {problem && (
            <p role="alert" className="ws-error">
              {problem}
            </p>
          )}
          <div className="ws-stack">
            <div className="ws-row">
              <button className="ws-go" type="button" onClick={() => download(slug, files)}>
                Download source (.zip)
              </button>
            </div>
            <p>
              Review the files before running them outside the studio. Your edits are included in My data
              backups.
            </p>
            <p>
              {(draftLimit - 16 - answer.length).toLocaleString('en')} characters available across
              projects.
            </p>
          </div>
        </div>
        <div className="ws-panel ws-live">
          <Workbench key={slug} slug={slug} files={files} active={active} />
        </div>
      </div>
    </div>
  )
}
