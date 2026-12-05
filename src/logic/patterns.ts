export const PATTERN_CLASSES = ['door-polka', 'door-stripes', 'door-teal'] as const

export type DoorPattern = (typeof PATTERN_CLASSES)[number]

/*
 * Fixed seed: the pattern of each day never changes between visits.
 * Editing the seed reshuffles the whole calendar.
 */
const SEED = 17545
const DAYS = 31

function mulberry32(seed: number): () => number {
  let state = seed >>> 0

  return () => {
    state = (state + 0x6d2b79f5) | 0
    let value = Math.imul(state ^ (state >>> 15), 1 | state)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value

    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

const random = mulberry32(SEED)

const ASSIGNED: DoorPattern[] = []

for (let day = 1; day <= DAYS; day += 1) {
  const blocked = new Set<DoorPattern>()

  // Avoid the same pattern in the same column for the 2-column mobile grid
  // and the 6-column desktop grid.
  if (day > 2) blocked.add(ASSIGNED[day - 3])
  if (day > 6) blocked.add(ASSIGNED[day - 7])

  const options = PATTERN_CLASSES.filter((pattern) => !blocked.has(pattern))

  ASSIGNED.push(options[Math.floor(random() * options.length)])
}

export function patternForDay(day: number): DoorPattern {
  return ASSIGNED[day - 1] ?? PATTERN_CLASSES[0]
}
