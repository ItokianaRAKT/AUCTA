export const HERO_FOV = 45;
export const WORDMARK_DEPTH = -7;
export const GLASS_A_DEPTH = -5;
// "AUCTA" in Geist 800 is about 3.3 em wide.
const WORD_WIDTH_EM = 3.3;
// The A is 1.9 units wide and 2 tall at scale 1.
const A_WIDTH = 1.9;
const A_MAX_SCALE = 1.1;

// Visible area at a depth, seen from the camera's resting place (the origin).
// Never from its live position: it moves during the scroll flight, and sizes
// measured mid-flight would shrink the letters.
function visibleAt(depth: number, aspect: number) {
  const height = 2 * Math.abs(depth) * Math.tan((HERO_FOV * Math.PI) / 360);
  return { width: height * aspect, height };
}

// Sizes and positions shared by the hero letters.
export function getHeroLayout(aspect: number) {
  const word = visibleAt(WORDMARK_DEPTH, aspect);
  const glass = visibleAt(GLASS_A_DEPTH, aspect);
  const portrait = aspect < 1;

  return {
    fontSize: Math.min((word.width * 0.82) / WORD_WIDTH_EM, word.height * 0.42),
    // Portrait screens lift the letters into the free band above the stacked
    // hero copy; wide ones nudge them up a little to clear the copy.
    wordY: word.height * (portrait ? 0.16 : 0.025),
    aScale: Math.min(
      A_MAX_SCALE,
      (glass.width * 0.75) / A_WIDTH,
      // The A is 2 units tall: keep it within ~42% (portrait) or 60% of the height.
      glass.height * (portrait ? 0.21 : 0.3),
    ),
  };
}
