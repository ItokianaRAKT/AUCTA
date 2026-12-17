import type { RootState } from "@react-three/fiber";

export const WORDMARK_DEPTH = -7;
export const GLASS_A_DEPTH = -5;
// "AUCTA" in Geist 800 is about 3.3 em wide.
const WORD_WIDTH_EM = 3.3;
// The A is 1.9 units wide and 2 tall at scale 1.
const A_WIDTH = 1.9;
const A_MAX_SCALE = 1.22;

// Sizes and positions shared by the hero letters, from the visible area at
// each depth.
export function getHeroLayout(
  viewport: RootState["viewport"],
  camera: RootState["camera"],
) {
  const word = viewport.getCurrentViewport(camera, [0, 0, WORDMARK_DEPTH]);
  const glass = viewport.getCurrentViewport(camera, [0, 0, GLASS_A_DEPTH]);
  const portrait = viewport.aspect < 1;

  return {
    fontSize: Math.min((word.width * 0.92) / WORD_WIDTH_EM, word.height * 0.5),
    // Portrait screens lift the letters into the free band above the stacked
    // hero copy; wide ones nudge them up a little to clear the copy.
    wordY: word.height * (portrait ? 0.16 : 0.025),
    aScale: Math.min(
      A_MAX_SCALE,
      (glass.width * 0.8) / A_WIDTH,
      // The A is 2 units tall: keep it within ~42% (portrait) or 66% of the height.
      glass.height * (portrait ? 0.21 : 0.33),
    ),
  };
}
