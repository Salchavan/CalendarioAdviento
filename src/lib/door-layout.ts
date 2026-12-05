export type SpecialDay = 24 | 31;

/*
 * Desktop: day 24 is 2 columns wide by 3 rows tall; day 31 is a full-width
 * 6x2 banner. On phones both are 2x2. On tablets they keep the normal size
 * so the 3- and 4-column grids do not break.
 */
const SPANS: Record<SpecialDay, string> = {
  24: 'col-span-2 row-span-2 sm:col-span-1 sm:row-span-1 lg:col-span-2 lg:col-start-5 lg:row-span-2 lg:row-start-3',
  31: 'col-span-2 row-span-2 sm:col-span-1 sm:row-span-1 lg:col-span-6 lg:col-start-1 lg:row-span-2 lg:row-start-7',
};

export function specialDoorSpan(day: SpecialDay): string {
  return SPANS[day];
}
