import { useState } from 'react'
import { files } from './draft'
import { type Study, studies } from './model'

const panels = ['Source', 'Console', 'Environment', 'Plots']
const tips = [
  'Save a reusable script here. Run a line or source the file.',
  'Enter one command after the prompt. Leave the prompt out of your script.',
  'Inspect names in memory. A restart clears these objects.',
  'Inspect the most recent chart and export a copy.',
]
export function Instrument({ s }: { s: Study }) {
  const [step, set] = useState(0)
  const [text, write] = useState('007')
  const n = Number(s.number)
  const choose = (options: string[]) => (
    <div className="r-tools">
      {options.map((v, i) => (
        <button type="button" key={v} aria-pressed={step === i} onClick={() => set(i)}>
          {v}
        </button>
      ))}
    </div>
  )
  const input = (label: string) => (
    <label>
      {label}
      <input type="text" maxLength={50} value={text} onChange={(e) => write(e.target.value)} />
    </label>
  )
  const report = (code: string, value: string) => (
    <>
      <pre>{code}</pre>
      <p aria-live="polite">{value}</p>
    </>
  )
  const preview = () => {
    if (n <= 8)
      return (
        <>
          {choose(panels)}
          {input(n === 5 ? 'Reply to readline' : 'Passenger count as text')}
          {report(
            [
              'reply <- readline("Count? ")\ncount <- as.numeric(reply)',
              '> count',
              'ls()',
              'plot(c(2, 5, count))',
            ][step],
            tips[step],
          )}
          <p>
            reply · character {JSON.stringify(text)}
            <br />
            count · numeric{' '}
            {text.trim() && Number.isFinite(Number(text)) ? Number(text) : 'NA — supply a number'}
          </p>
        </>
      )
    if (n <= 11)
      return (
        <>
          {choose(['First', 'Last', 'Exclude second', 'Finite only'])}
          {report(
            'x <- c(Bay=5, Hill=NA, Pier=7)\n' + ['x[1]', 'x[3]', 'x[-2]', 'x[is.finite(x)]'][step],
            ['Bay 5', 'Pier 7', 'Bay 5 · Pier 7', 'Bay 5 · Pier 7'][step],
          )}
        </>
      )
    if (n <= 16)
      return (
        <>
          {choose(['Raw CSV', 'Infer types', 'Preserve ID'])}
          {report(
            [
              'id,seat,time\n007,"Bay, A",5\n012,Pier,NA',
              'id     seat    time\n7      Bay, A  5\n12     Pier    NA',
              'id     seat    time\n007    Bay, A  5\n012    Pier    NA',
            ][step],
            [
              'A comma inside quotes belongs to the seat name.',
              '2 × 3 · integer, character, integer. The padding is gone.',
              '2 × 3 · character, character, integer. One time is unknown.',
            ][step],
          )}
        </>
      )
    if (n <= 21) {
      const xs = [2, 5, null, 8],
        cut = step + 3
      return (
        <>
          <label>
            Minimum reading · {cut}
            <input
              type="range"
              min={0}
              max={6}
              value={step}
              onChange={(e) => set(Number(e.target.value))}
            />
          </label>
          {report(
            'x <- c(2,5,NA,8)\nx >= ' + cut,
            xs.map((x) => (x === null ? 'NA' : x >= cut ? 'TRUE' : 'FALSE')).join(' · '),
          )}
          <p>Known matches · {xs.filter((x) => x !== null && x >= cut).join(', ') || 'none'}</p>
        </>
      )
    }
    if (n <= 23)
      return (
        <>
          {input('Enter A for wind or B for rain')}
          {report(
            'choice <- toupper(trimws(readline()))',
            text.toUpperCase().trim() === 'A'
              ? 'Wind sensor'
              : text.toUpperCase().trim() === 'B'
                ? 'Rain gauge'
                : 'Unknown choice. Try A or B.',
          )}
        </>
      )
    if (n <= 28)
      return (
        <>
          {choose(['Inputs', 'Stack', 'Join by site'])}
          {report(
            [
              'land: A 4, B 7\nbuoy: B 5, C 3',
              'rbind(land, buoy)\nA 4\nB 7\nB 5\nC 3',
              'merge(land, buoy, by="id")\nid land buoy\nB     7    5',
            ][step],
            [
              'One shared key.',
              'Four records, including both readings at B.',
              'Only B has readings from both sources.',
            ][step],
          )}
        </>
      )
    if (n <= 31)
      return (
        <>
          {input('Hours for 24 readings')}
          {report(
            'rate <- function(n,h) {\n  stopifnot(is.finite(h), h > 0)\n  n/h\n}\nrate(h=hours, n=24)',
            Number.isFinite(+text) && +text > 0
              ? 'Local n = 24, h = ' + Number(text) + ' · returns ' + 24 / Number(text)
              : 'Guard failed before division.',
          )}
        </>
      )
    if (n <= 35)
      return (
        <>
          {choose(['Start', 'Pass 1', 'Pass 2', 'Pass 3'])}
          {report(
            'n <- 0\nwhile (n < 6) n <- n+2',
            'n = ' + step * 2 + ' · condition ' + (step === 3 ? 'FALSE · exit' : 'TRUE · continue'),
          )}
        </>
      )
    if (n <= 40)
      return (
        <>
          {choose(['Rows', 'Columns', 'List'])}
          {report(
            'm <- matrix(1:6, nrow=2)\n' +
              ['apply(m,1,mean)', 'apply(m,2,mean)', 'lapply(list(A=1:3,B=4:6),mean)'][step],
            [
              'Two observations · 3, 4',
              'Three features · 1.5, 3.5, 5.5',
              'Two named entries · A 2, B 5',
            ][step],
          )}
        </>
      )
    if (n <= 48)
      return (
        <>
          {choose(['Import', 'Filter', 'Mutate', 'Arrange'])}
          {report(
            [
              'id units\nA   2\nB   NA\nC   4',
              'filter(d,!is.na(units))\nA 2\nC 4',
              'mutate(d, gross=3*units)\nA 2 6\nC 4 12',
              'arrange(d,desc(gross))\nC 4 12\nA 2 6',
            ][step],
            [
              '3 × 2 · one unknown',
              '2 × 2 · B excluded',
              '2 × 3 · new gross column',
              '2 × 3 · same keys, new order',
            ][step],
          )}
        </>
      )
    if (n <= 54)
      return (
        <>
          {choose(['Wide', 'Long', 'By shop', 'By month'])}
          {report(
            [
              'shop  Jan Feb\nA       2   4\nB       1   5',
              'shop month units\nA    Jan     2\nA    Feb     4\nB    Jan     1\nB    Feb     5',
              'A  6\nB  6',
              'Jan  3\nFeb  9',
            ][step],
            'Total units stay at 12. ' +
              [
                'Months are headers.',
                'One row per shop and month.',
                'Two equal totals.',
                'February sold three times January.',
              ][step],
          )}
        </>
      )
    if (n <= 66) {
      const value = step === 1 ? [1, 1, 1] : [8, 6, 10]
      return (
        <>
          {choose(['Measured bars', 'Count rows', 'Points'])}
          <figure>
            <svg
              viewBox="0 0 260 126"
              role="img"
              aria-label={'Values for days one to three: ' + value.join(', ')}
            >
              <title>Day and value</title>
              <path d="M20 8V100H250" fill="none" stroke="currentColor" />
              {value.map((v, i) => (
                <g
                  key={['first', 'second', 'third'][i]}
                  transform={'translate(' + (55 + i * 75) + ' 100)'}
                >
                  {step === 2 ? (
                    <circle cy={-v * 8} r={5} fill="#db7838" />
                  ) : (
                    <rect x={-15} y={-v * 8} width={30} height={v * 8} fill="#158a78" />
                  )}
                  <text textAnchor="middle" y={-v * 8 - 8} fontSize={11} fill="currentColor">
                    {v}
                  </text>
                  <text textAnchor="middle" y={16} fontSize={11} fill="currentColor">
                    Day {i + 1}
                  </text>
                </g>
              ))}
            </svg>
            <figcaption>
              {step === 1
                ? 'geom_bar counts one record per day.'
                : 'Visits fall from 8 to 6 and rise to 10.'}
            </figcaption>
          </figure>
        </>
      )
    }
    if (n <= 76)
      return (
        <>
          {choose(['Normal case', 'Boundary', 'Fix and rerun'])}
          {report(
            'discount <- function(n) n ' +
              (step === 2 ? '>=' : '>') +
              ' 5\nexpect_true(discount(' +
              (step ? 5 : 6) +
              '))',
            [
              'PASS · 6 qualifies, but 5 remains untested.',
              'FAIL · expected TRUE at 5, got FALSE.',
              'PASS · 5 qualifies after the repair. Test 4 next.',
            ][step],
          )}
        </>
      )
    if (n <= 82) {
      const paths = [
        'DESCRIPTION',
        'NAMESPACE',
        'R/score.R',
        'man/score.Rd',
        'tests/testthat/test-score.R',
      ]
      return (
        <>
          {choose(paths)}
          {report(
            files[paths[step]],
            [
              'Declare the package, version, license and dependencies.',
              'Review which names are public.',
              'Replace the stub with a function.',
              'Match usage and examples to the definition.',
              'Test the public contract.',
            ][step],
          )}
        </>
      )
    }
    return (
      <>
        {choose(['Plan', 'Structure', 'Code', 'Manual', 'Test', 'Publish'])}
        {report(studies[82 + step].title, studies[82 + step].apply + '.')}
      </>
    )
  }
  return (
    <details className="r-instrument">
      <summary>{s.instrument} · interactive example</summary>
      <small>Practice model · no runtime download</small>
      {preview()}
    </details>
  )
}
