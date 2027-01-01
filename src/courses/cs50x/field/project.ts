export const limits = {
  title: 80,
  user: 300,
  constraint: 300,
  first: 300,
  second: 300,
  exclude: 300,
  design: 700,
  code: 3500,
  input: 500,
  tests: 1500,
  notes: 800,
  instructions: 700,
  walkthrough: 900,
  checkpoint: 3500,
  example: 500,
}
export type Project = Record<keyof typeof limits, string>
export const empty = Object.fromEntries(Object.keys(limits).map((k) => [k, ''])) as Project
export function unpack(answer: string): Project | undefined {
  try {
    const data = JSON.parse(answer)
    if (
      data &&
      Object.keys(data).length === Object.keys(limits).length &&
      Object.entries(limits).every(
        ([k, n]) => typeof data[k] === 'string' && data[k].length <= n && !data[k].includes('\0'),
      )
    )
      return data
  } catch {}
}
export const projectFormat = {
  starter: JSON.stringify(empty),
  valid: (answer: string) => !!unpack(answer),
}
