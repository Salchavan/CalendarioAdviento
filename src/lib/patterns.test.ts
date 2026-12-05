import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  PATTERN_CLASSES,
  type DoorPattern,
  patternForDay,
} from './patterns.ts'

const DAYS = Array.from({ length: 31 }, (_, index) => index + 1)

function isDoorPattern(value: DoorPattern): boolean {
  return PATTERN_CLASSES.includes(value)
}

describe('patternForDay', () => {
  it('returns a valid pattern for every day', () => {
    for (const day of DAYS) {
      assert.ok(isDoorPattern(patternForDay(day)), `day ${day}`)
    }
  })

  it('never changes between visits', () => {
    const first = DAYS.map(patternForDay)
    const second = DAYS.map(patternForDay)

    assert.deepEqual(first, second)
  })

  it('uses all three patterns', () => {
    const used = new Set(DAYS.map(patternForDay))

    assert.equal(used.size, PATTERN_CLASSES.length)
  })

  it('avoids repeating in the same column on mobile and desktop', () => {
    for (const day of DAYS) {
      if (day > 2) {
        assert.notEqual(
          patternForDay(day),
          patternForDay(day - 2),
          `days ${day - 2} and ${day} share a column on mobile`,
        )
      }

      if (day > 6) {
        assert.notEqual(
          patternForDay(day),
          patternForDay(day - 6),
          `days ${day - 6} and ${day} share a column on desktop`,
        )
      }
    }
  })

  it('falls back safely outside the calendar', () => {
    assert.equal(patternForDay(0), PATTERN_CLASSES[0])
    assert.equal(patternForDay(99), PATTERN_CLASSES[0])
  })
})
