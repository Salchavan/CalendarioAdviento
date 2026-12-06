export type PuzzleGrid = {
  cols: number;
  rows: number;
};

const MIN_SIDE = 3;
const MAX_SIDE = 6;
const TARGET_PIECES = 16;

function clampSide(side: number): number {
  return Math.min(MAX_SIDE, Math.max(MIN_SIDE, side));
}

/** Picks a 3x3..6x6 grid that follows the photo's aspect ratio. */
export function gridForAspect(aspect: number): PuzzleGrid {
  const safeAspect = Number.isFinite(aspect) && aspect > 0 ? aspect : 1;
  const cols = clampSide(Math.round(Math.sqrt(TARGET_PIECES * safeAspect)));
  const rows = clampSide(Math.round(cols / safeAspect));

  return { cols, rows };
}

/** Fisher-Yates shuffle that never starts already solved. */
export function shuffledPieces(count: number): number[] {
  const pieces = Array.from({ length: count }, (_, index) => index);

  for (let index = pieces.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [pieces[index], pieces[swap]] = [pieces[swap]!, pieces[index]!];
  }

  if (pieces.every((piece, index) => piece === index)) {
    [pieces[0], pieces[1]] = [pieces[1]!, pieces[0]!];
  }

  return pieces;
}
