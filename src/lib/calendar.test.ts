import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  CALENDAR_DAYS,
  isCalendarDay,
  isOpenable,
  isSpecialDay,
} from './calendar.ts'

function december(day: number, year = 2026, hour = 12): Date {
  return new Date(year, 11, day, hour, 0, 0)
}

describe('isOpenable', () => {
  it('locks every day before December', () => {
    assert.equal(isOpenable(1, new Date(2026, 10, 30, 23, 59, 59)), false)
    assert.equal(isOpenable(31, new Date(2026, 10, 30, 23, 59, 59)), false)
  })

  it('opens day 1 at local midnight', () => {
    assert.equal(isOpenable(1, new Date(2026, 11, 1, 0, 0, 0)), true)
    assert.equal(isOpenable(2, new Date(2026, 11, 1, 0, 0, 0)), false)
  })

  it('opens days up to today and locks the rest', () => {
    const now = december(6)

    for (let day = 1; day <= 6; day += 1) {
      assert.equal(isOpenable(day, now), true, `day ${day} should be open`)
    }

    for (let day = 7; day <= CALENDAR_DAYS; day += 1) {
      assert.equal(isOpenable(day, now), false, `day ${day} should be locked`)
    }
  })

  it('opens every day on December 31', () => {
    const now = december(31)

    for (let day = 1; day <= CALENDAR_DAYS; day += 1) {
      assert.equal(isOpenable(day, now), true, `day ${day} should be open`)
    }
  })

  it('locks everything again in January', () => {
    assert.equal(isOpenable(1, new Date(2027, 0, 1, 12, 0, 0)), false)
    assert.equal(isOpenable(31, new Date(2027, 0, 1, 12, 0, 0)), false)
  })

  it('ignores December of another year', () => {
    assert.equal(isOpenable(6, december(6, 2025)), false)
    assert.equal(isOpenable(6, december(6, 2027)), false)
  })

  it('rejects days outside the calendar', () => {
    for (const day of [0, 32, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      assert.equal(isOpenable(day, december(31)), false, `day ${day} should be invalid`)
    }
  })
})

describe('isCalendarDay', () => {
  it('accepts the 31 real days only', () => {
    assert.equal(isCalendarDay(1), true)
    assert.equal(isCalendarDay(31), true)
    assert.equal(isCalendarDay(0), false)
    assert.equal(isCalendarDay(32), false)
  })
})

describe('isSpecialDay', () => {
  it('marks only December 24 and 31 as special', () => {
    const special = Array.from({ length: CALENDAR_DAYS }, (_, index) => index + 1).filter(
      isSpecialDay,
    )

    assert.deepEqual(special, [24, 31])
  })
})
