export const ALPHABET = 'abcdefghijklmnñopqrstuvwxyz';

const ALPHABET_SIZE = ALPHABET.length;
export const MAX_SHIFT = ALPHABET_SIZE - 1;

/** Shifts a–z and ñ, keeping case. Accents, numbers and punctuation stay as-is. */
export function shiftText(text: string, shift: number): string {
  const offset = ((shift % ALPHABET_SIZE) + ALPHABET_SIZE) % ALPHABET_SIZE;

  if (offset === 0) return text;

  return Array.from(text, (character) => {
    const lower = character.toLowerCase();
    const index = ALPHABET.indexOf(lower);

    if (index === -1) return character;

    const shifted = ALPHABET[(index + offset) % ALPHABET_SIZE]!;
    return character === lower ? shifted : shifted.toUpperCase();
  }).join('');
}

/** Stable shift per day, always between 1 and 26. */
export function poemShift(day: number): number {
  return ((day * 7) % 26) + 1;
}

export function encryptPoem(text: string, day: number): string {
  return shiftText(text, poemShift(day));
}
