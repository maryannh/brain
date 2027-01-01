import {writeFileSync} from "node:fs";

// Sample curved bands on a staggered print screen. Only dot size varies.
const paths = Array.from({length: 10}, () => []);
for (let row = 0; row < 50; row++) {
  const y = row * 8 + 4;
  for (let x = (row % 2) * 5; x <= 1100; x += 10) {
    const phase = y / 30 + 2.5 * Math.sin(x / 115 + y / 135) + x / 88;
    const wave = (1 + Math.cos(phase)) / 2;
    const strength = 0.12 + 0.88 * Math.pow(x / 1100, 1.6);
    const size = Math.round(9 * strength * (0.08 + 0.92 * wave));
    if (size) paths[size].push(`M${x} ${y}h0`);
  }
}
const dots = paths.map((points,i) => points.length ?
  `<path stroke-width="${i * 0.9}" d="${points.join("")}"/>` : "").join("\n");
writeFileSync("halftone.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 400" stroke="#25685e" stroke-linecap="round" opacity=".6">
${dots}
</svg>\n`);
