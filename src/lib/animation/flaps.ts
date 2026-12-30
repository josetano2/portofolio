// Language change: a split-flap departure board clatters over the page, every tile turning
// from the old script into the new one. The greeting follows, then it opens from the middle.
// While closed it is a blank board that CSS can also draw (see index.scss), so the old
// and new page meet on the same picture.
import type { Lang } from "../i18n";

// Both greetings need the same number of letters.
const GREETING = { en: [..."HELLO"], ja: [..."こんにちは"] };
const SCRIPT = {
  en: [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"],
  ja: [
    ..."あいうえおかきくけさしすせたちつてなにのはひまみもやゆよらりるれろわん",
    ..."アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン",
  ],
};
const FLIP_MS = 170;
export const FLAPS_MS = 1120;

// null is an open tile showing the page, "" a blank one.
type Face = string | null;
interface Tile {
  x: number;
  y: number;
  face: Face;
  flips: { at: number; face: Face }[];
}

const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];

export const flaps = (canvas: HTMLCanvasElement, mode: "cover" | "reveal", to: Lang) => {
  const from = to === "en" ? "ja" : "en";
  const ctx = canvas.getContext("2d")!;
  const style = getComputedStyle(canvas);
  const read = (name: string) => style.getPropertyValue(name).trim();
  const size = parseInt(read("--cell"));
  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio, 2);
  canvas.width = w * dpr;
  canvas.height = h * dpr;

  const sprites = new Map<string, HTMLCanvasElement>();
  const sprite = (face: string) => {
    if (!sprites.has(face)) {
      const s = document.createElement("canvas");
      s.width = s.height = size * dpr;
      const c = s.getContext("2d")!;
      c.scale(dpr, dpr);
      c.fillStyle = read("--seam");
      c.fillRect(0, 0, size, size);
      c.fillStyle = read("--tile");
      c.fillRect(2, 2, size - 4, size - 4);
      c.fillStyle = "#f3ede2";
      c.font = `600 ${size * 0.62}px "Lexend Variable", "Zen Kaku Gothic New", "Hiragino Sans", sans-serif`;
      c.textAlign = "center";
      c.textBaseline = "alphabetic";
      const m = c.measureText(face);
      c.fillText(face, size / 2, size / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
      c.fillStyle = read("--fold");
      c.fillRect(2, size / 2 - 1, size - 4, 2);
      sprites.set(face, s);
    }
    return sprites.get(face)!;
  };

  // Tiles count outward from the one in the exact center.
  const cols = Math.ceil((w / size - 1) / 2);
  const rows = Math.ceil((h / size - 1) / 2);
  const far = Math.hypot(cols, rows);
  const open = 1050;
  const tiles: Tile[] = [];
  for (let row = -rows; row <= rows; row++) {
    for (let col = -cols; col <= cols; col++) {
      const flips: Tile["flips"] = [];
      const letter = row === 0 ? col + 2 : -1;
      if (mode === "cover") {
        const at = ((col + cols + row + rows) / (cols + rows) / 2) * 330 + Math.random() * 60;
        const faces = [pick(SCRIPT[from]), pick(SCRIPT[to]), pick(SCRIPT[to]), ""];
        faces.forEach((face, i) => flips.push({ at: at + i * (FLIP_MS + 10), face }));
      } else {
        if (letter in GREETING[to]) {
          flips.push(
            { at: letter * 45, face: GREETING[from][letter] },
            { at: 430 + letter * 70, face: GREETING[to][letter] },
          );
        }
        flips.push({ at: open + (Math.hypot(col, row) / far) * 380 + Math.random() * 50, face: null });
      }
      tiles.push({
        x: w / 2 + (col - 0.5) * size,
        y: h / 2 + (row - 0.5) * size,
        face: mode === "cover" ? null : "",
        flips,
      });
    }
  }

  /** Draws the top or bottom half of a face, folded toward the hinge by `fold`. */
  const half = (tile: Tile, face: Face, top: boolean, fold = 1) => {
    if (face === null || fold <= 0) return;
    const px = size * dpr;
    const height = (size / 2) * fold;
    const y = tile.y + size / 2 - (top ? height : 0);
    ctx.drawImage(sprite(face), 0, top ? 0 : px / 2, px, px / 2, tile.x, y, size, height);
    if (fold < 1) {
      ctx.fillStyle = `rgb(0 0 0 / ${(1 - fold) * 0.45})`;
      ctx.fillRect(tile.x, y, size, height);
    }
  };

  const draw = (now: number) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    for (const tile of tiles) {
      while (tile.flips.length && now >= tile.flips[0].at + FLIP_MS) tile.face = tile.flips.shift()!.face;
      const flip = tile.flips[0];
      if (!flip || now < flip.at) {
        half(tile, tile.face, true);
        half(tile, tile.face, false);
        continue;
      }
      // The top flap falls: old face down to the hinge, then new face from it.
      const turn = Math.cos(((now - flip.at) / FLIP_MS) * Math.PI);
      half(tile, flip.face, true);
      half(tile, tile.face, false);
      if (turn > 0) half(tile, tile.face, true, turn);
      else half(tile, flip.face, false, -turn);
    }
  };

  draw(0);
  let began: number | undefined;
  const frame = (time: number) => {
    began ??= time;
    draw(time - began);
    if (tiles.some((t) => t.flips.length)) requestAnimationFrame(frame);
    else if (mode === "reveal") canvas.width = 0; // frees the bitmap
  };
  requestAnimationFrame(frame);
};
