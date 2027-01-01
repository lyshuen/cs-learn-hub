export const milestones = [
  'Who needs this application? What makes it different?',
  'Sketch the data relationships, request and response. Describe two failure cases.',
  'Local Django build · Which model survived a restart? Who can write and who was refused?',
  'Browser prototype · How did the interface respond on a phone and recover after an error?',
  'Record an unfamiliar test, your revision and the result after retesting.',
  'List your files, dependencies and setup. Can another person start fresh, save and reopen data on both screens? Describe your demo and a design trade-off.',
]
export function readPlan(answer: string): string[] | undefined {
  try {
    const values: unknown = JSON.parse(answer)
    if (
      Array.isArray(values) &&
      values.length === milestones.length &&
      values.every((v) => typeof v === 'string' && v.length <= 1500) &&
      answer.length <= 20000
    )
      return values
  } catch {}
}
export const workshop = {
  starter: JSON.stringify(milestones.map(() => '')),
  valid: (answer: string) => !!readPlan(answer),
}
