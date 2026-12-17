export const HERO_FOV = 45;
export const WORDMARK_DEPTH = -7;
export const GLASS_A_DEPTH = -5;
// "AUCTA" in Geist 800 is about 3.3 em wide; its capitals are 0.72 em tall.
const WORD_WIDTH_EM = 3.3;
const CAP_HEIGHT_EM = 0.72;
// The A is 1.9 units wide and 2 tall at scale 1.
const A_WIDTH = 1.9;
const A_HEIGHT = 2;

// Free vertical band for the letters, as fractions of the hero height from
// the top: below the navbar, above the copy.
export type HeroBand = { top: number; bottom: number };

// Visible area at a depth, seen from the camera's resting place (the origin).
// Never from its live position: it moves during the scroll flight, and sizes
// measured mid-flight would shrink the letters.
function visibleAt(depth: number, aspect: number) {
  const height = 2 * Math.abs(depth) * Math.tan((HERO_FOV * Math.PI) / 360);
  return { width: height * aspect, height };
}

// The A and the wordmark form one lockup with fixed proportions, sized and
// centred to fit the free band, so they never run under the navbar or the copy.
export function getHeroLayout(aspect: number, band: HeroBand) {
  const word = visibleAt(WORDMARK_DEPTH, aspect);
  const glass = visibleAt(GLASS_A_DEPTH, aspect);
  // How many times taller the A is than the capitals; narrow screens give the
  // A more room since the word is held back by the width.
  const ratio = aspect < 1 ? 3 : 2;

  // Everything below is in fractions of the screen height.
  const capByWidth =
    ((word.width * 0.86) / WORD_WIDTH_EM) * (CAP_HEIGHT_EM / word.height);
  const capByBand = ((band.bottom - band.top) * 0.9) / ratio;
  let cap = Math.min(capByWidth, capByBand, 0.3);
  // The A must also fit the width.
  const aByWidth = ((glass.width * 0.8) / A_WIDTH) * (A_HEIGHT / glass.height);
  cap = Math.min(cap, aByWidth / ratio);

  const centre = 0.5 - (band.top + band.bottom) / 2;
  return {
    fontSize: (cap * word.height) / CAP_HEIGHT_EM,
    wordY: centre * word.height,
    aScale: (cap * ratio * glass.height) / A_HEIGHT,
    aY: centre * glass.height,
  };
}
