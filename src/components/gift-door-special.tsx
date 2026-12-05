import type { SpecialDay } from '../lib/door-layout.ts'
import type { GiftDoorProps } from './gift-door.tsx'
import { GiftDoor } from './gift-door.tsx'

export type SpecialGiftDoorProps = Omit<GiftDoorProps, 'special' | 'day'> & {
  day: SpecialDay
}

const ASPECT: Record<SpecialDay, string> = {
  24: 'aspect-square lg:aspect-[2/3] lg:h-full',
  31: 'aspect-square lg:aspect-[3/1]',
}

export function SpecialGiftDoor({ day, ...props }: SpecialGiftDoorProps) {
  return <GiftDoor {...props} day={day} special className={ASPECT[day]} />
}
