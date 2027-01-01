import { pythonCheck } from '../../engine/python/grade'
import { editable, type Station } from './model'

function handler(
  title: string,
  prompt: string,
  starter: string,
  example: string,
  tests: string,
  why: string,
): Station {
  return {
    title,
    prompt,
    why,
    work: { kind: 'python', tests },
    exercise: {
      starter,
      example,
      valid: editable,
      live: pythonCheck(tests, why, `Run the examples and compare the returned values. ${why}`),
    },
  }
}
export const validate = handler(
  'Direct submission',
  'Write a Python helper for the modelled POST. Return a pair of the stripped name and seat count. Replace an invalid field with None. Only decimal seats 1 to 4 are valid.',
  'def validate(name, seats):\n    pass',
  `def validate(name, seats):
    n = int(seats) if seats.isdecimal() else 0
    return name.strip() or None, n if 1 <= n <= 4 else None`,
  `from project import validate
def test_form():
    assert validate(' Ava ', '1') == ('Ava', 1)
    assert validate('   ', '4') == (None, 4)
    assert validate('Jo', 'two') == ('Jo', None)
    assert validate('Jo', '12') == ('Jo', None)
    assert validate('', '0') == (None, None)`,
  'Check isdecimal before converting and preserve each valid field independently.',
)
export const fixture = handler(
  'Partial response',
  'Call lookup() once. Return its integer seats value, including 0. Return None for a missing field and -1 on TimeoutError.',
  'def available(lookup):\n    pass',
  `def available(lookup):
    try:
        return lookup().get('seats')
    except TimeoutError:
        return -1`,
  `from project import available
def offline():
    raise TimeoutError
def test_lookup():
    calls = iter([{'seats': 0}])
    assert available(lambda: next(calls)) == 0
    assert available(lambda: {'seats': 8}) == 8
    assert available(lambda: {}) is None
    assert available(offline) == -1`,
  'Use dict.get for absence and handle TimeoutError separately.',
)
