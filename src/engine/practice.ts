import type { Feedback, PracticeCase } from './types'

export function checkPractice(item: PracticeCase, raw: string): Feedback {
  const answer = raw.trim().replace(/^−/, '-')
  // Keep significant zeros, case and punctuation for exact-output exercises.
  if (answer === item.answer || (!item.exactCase && answer.toLowerCase() === item.answer.toLowerCase()))
    return { ok: true, message: item.reason }
  if (!answer) return { ok: false, message: 'Enter a prediction first.' }
  if (answer.toLowerCase() === item.misconception.toLowerCase())
    return { ok: false, message: item.feedback }
  if (answer.toLowerCase() === item.answer.toLowerCase())
    return { ok: false, message: 'Check uppercase and lowercase letters in the requested output.' }
  if (/^-?\d+$/.test(answer) && /^-?\d+$/.test(item.answer) && !/^0\d/.test(item.answer)) {
    const diff = Number(answer) - Number(item.answer)
    if (Math.abs(diff) === 1)
      return { ok: false, message: `Your result is one too ${diff > 0 ? 'high' : 'low'}. ${item.cue}` }
  }
  return { ok: false, message: item.cue }
}
