import { ExtrudeGeometry, Path, Shape } from "three";

// An "A" two units tall whose crossbar sits low, near the feet.
export function createAGeometry() {
  const outline = new Shape()
    .moveTo(-0.95, -1)
    .lineTo(-0.6, -1)
    .lineTo(-0.484, -0.7)
    .lineTo(0.484, -0.7)
    .lineTo(0.6, -1)
    .lineTo(0.95, -1)
    .lineTo(0.12, 1)
    .lineTo(-0.12, 1)
    .closePath();

  outline.holes.push(
    new Path()
      .moveTo(-0.387, -0.45)
      .lineTo(0, 0.55)
      .lineTo(0.387, -0.45)
      .closePath(),
  );

  const geometry = new ExtrudeGeometry(outline, {
    depth: 0.45,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.04,
    bevelSegments: 4,
    curveSegments: 1,
  });
  geometry.center();
  return geometry;
}
