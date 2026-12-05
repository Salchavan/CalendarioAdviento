export const CALENDAR_YEAR = 2026
export const CALENDAR_DAYS = 31

export const SPECIAL_DAYS: readonly number[] = [24, 31]

export function isCalendarDay(day: number): boolean {
  return Number.isInteger(day) && day >= 1 && day <= CALENDAR_DAYS
}

export function isSpecialDay(day: number): boolean {
  return SPECIAL_DAYS.includes(day)
}

/**
 * A day is open from 00:00 local time on that day until the calendar year ends.
 * Before that date, the day stays locked.
 */
export function isOpenable(day: number, now: Date, year = CALENDAR_YEAR): boolean {
  if (!isCalendarDay(day)) return false

  return now.getFullYear() === year && now.getMonth() === 11 && day <= now.getDate()
}

export function isToday(day: number, now: Date, year = CALENDAR_YEAR): boolean {
  return now.getFullYear() === year && now.getMonth() === 11 && now.getDate() === day
}
