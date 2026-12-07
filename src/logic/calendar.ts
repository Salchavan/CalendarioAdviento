export const CALENDAR_YEAR = 2026
export const CALENDAR_DAYS = 31

export const SPECIAL_DAYS: readonly number[] = [24, 31]

export function isCalendarDay(day: number): boolean {
  return Number.isInteger(day) && day >= 1 && day <= CALENDAR_DAYS
}

export function isSpecialDay(day: number): boolean {
  return SPECIAL_DAYS.includes(day)
}

const REGULAR_OPEN_HOUR = 7
const SPECIAL_OPEN_HOUR = 23
const SPECIAL_OPEN_MINUTE = 50

/**
 * Regular days open at 07:00 local time. Days 24 and 31 open at 23:50 local
 * time on their own day. Past days stay open until the calendar year ends.
 */
export function isOpenable(day: number, now: Date, year = CALENDAR_YEAR): boolean {
  if (!isCalendarDay(day)) return false

  if (now.getFullYear() !== year || now.getMonth() !== 11) return false

  const currentDay = now.getDate()
  if (day !== currentDay) return day < currentDay

  if (isSpecialDay(day)) {
    return (
      now.getHours() === SPECIAL_OPEN_HOUR &&
      now.getMinutes() >= SPECIAL_OPEN_MINUTE
    )
  }

  return now.getHours() >= REGULAR_OPEN_HOUR
}

export function isToday(day: number, now: Date, year = CALENDAR_YEAR): boolean {
  return now.getFullYear() === year && now.getMonth() === 11 && now.getDate() === day
}
