import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { gridForAspect, shuffledPieces } from "../logic/puzzle.ts";
import { playApplause } from "../logic/sound.ts";
import { HintTooltip } from "./hint-tooltip.tsx";

type PhotoPuzzleProps = {
  src: string;
  alt: string;
  onSolved: () => void;
};

const BOARD_WRAPPER_CLASS = "flex w-full justify-center";
const BOARD_CLASS =
  "relative touch-none overflow-hidden rounded-2xl bg-white/60 shadow-inner select-none";
const PIECE_BASE =
  "absolute bg-no-repeat transition-[left,top,scale,filter] duration-300 ease-out focus-visible:z-10 focus-visible:outline-4 focus-visible:outline-gold focus-visible:outline-offset-[-4px]";
const PIECE_IDLE = "cursor-pointer hover:brightness-110";
const PIECE_SELECTED =
  "z-10 scale-95 cursor-pointer outline outline-4 outline-gold outline-offset-[-4px] brightness-110";
const STATUS_CLASS =
  "flex h-48 w-full items-center justify-center rounded-2xl bg-white/60 p-5 text-center text-sm text-ink/70";

export function PhotoPuzzle({ src, alt, onSolved }: PhotoPuzzleProps) {
  const [aspect, setAspect] = useState<number | null>(null);
  const [order, setOrder] = useState<number[] | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [failed, setFailed] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);
  const solvedRef = useRef(false);
  const onSolvedRef = useRef(onSolved);

  useEffect(() => {
    onSolvedRef.current = onSolved;
  }, [onSolved]);

  useEffect(() => {
    let cancelled = false;
    const image = new Image();

    image.onload = () => {
      if (cancelled) return;

      const ratio = image.naturalWidth / image.naturalHeight;
      const grid = gridForAspect(ratio);
      setAspect(ratio);
      setOrder(shuffledPieces(grid.cols * grid.rows));
    };

    image.onerror = () => {
      if (!cancelled) setFailed(true);
    };

    image.src = src;

    return () => {
      cancelled = true;
    };
  }, [src]);

  const grid = useMemo(
    () => (aspect === null ? null : gridForAspect(aspect)),
    [aspect],
  );

  useEffect(() => {
    if (aspect === null) return;

    const node = boardRef.current;
    if (!node) return;

    const update = () => {
      const maxHeight = Math.max(220, window.innerHeight * 0.55);
      const width = Math.min(node.clientWidth, maxHeight * aspect);
      setSize({ width, height: width / aspect });
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(node);
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [aspect]);

  if (failed) {
    return <p className={STATUS_CLASS}>No se pudo cargar la foto.</p>;
  }

  if (aspect === null || order === null || grid === null) {
    return <p className={STATUS_CLASS}>Cargando foto…</p>;
  }

  const { cols, rows } = grid;
  const hasSize = size.width > 0 && size.height > 0;

  const handlePiece = (slot: number) => {
    if (solvedRef.current) return;

    if (selected === null) {
      setSelected(slot);
      return;
    }

    if (selected === slot) {
      setSelected(null);
      return;
    }

    const next = [...order];
    [next[selected], next[slot]] = [next[slot]!, next[selected]!];
    setOrder(next);
    setSelected(null);

    if (next.every((piece, index) => piece === index)) {
      solvedRef.current = true;
      playApplause();
      onSolvedRef.current();
    }
  };

  return (
    <div>
      <div ref={boardRef} className={BOARD_WRAPPER_CLASS}>
        <div
          role="group"
          aria-label={`Puzzle de la foto: ${alt}`}
          className={BOARD_CLASS}
          style={
            {
              width: hasSize ? size.width : "100%",
              height: hasSize ? size.height : undefined,
              aspectRatio: hasSize ? undefined : aspect,
            } as CSSProperties
          }
        >
          {Array.from({ length: order.length }, (_, piece) => {
            const slot = order.indexOf(piece);
            const slotRow = Math.floor(slot / cols);
            const slotCol = slot % cols;
            const sourceRow = Math.floor(piece / cols);
            const sourceCol = piece % cols;
            const isSelected = selected === slot;

            return (
              <button
                key={piece}
                type="button"
                aria-label={`Pieza ${slot + 1}`}
                aria-pressed={isSelected}
                onClick={() => handlePiece(slot)}
                className={`${PIECE_BASE} ${isSelected ? PIECE_SELECTED : PIECE_IDLE}`}
                style={{
                  left: `calc(${(slotCol * 100) / cols}% + 1px)`,
                  top: `calc(${(slotRow * 100) / rows}% + 1px)`,
                  width: `calc(${100 / cols}% - 2px)`,
                  height: `calc(${100 / rows}% - 2px)`,
                  backgroundImage: `url("${src}")`,
                  backgroundSize: `${cols * 100}% ${rows * 100}%`,
                  backgroundPosition: `${(sourceCol / (cols - 1)) * 100}% ${(sourceRow / (rows - 1)) * 100}%`,
                }}
              />
            );
          })}
        </div>
      </div>

      <HintTooltip>
        Toca una pieza y luego otra para cambiarlas. Empieza por las esquinas.
      </HintTooltip>
    </div>
  );
}
