// Run with node tools/build-assets.mjs. Each sprite row is one pixel high.
import { writeFileSync } from "node:fs";

const letters = {
  o: ["01110","11011","11011","11011","01110"],
  n: ["11110","11011","11011","11011","11011"],
  e: ["01110","11011","11111","11000","01111"],
  i: ["11","00","11","11","11","11","11"],
  c: ["01111","11000","11000","11000","01111"],
  a: ["01110","00011","01111","11011","01111"],
  s: ["01111","11000","01110","00011","11110"],
};
const fish = [
  "           rrrr",
  "         rrroorr",
  "       wwwwwwwwww         oo",
  "     wwwwwoooowwwww     oooo",
  "   ooowwwoooooowwwrrw  ooor",
  "  ooooowwooooowwwrrrrwooor",
  " ooikkoowwwwowwwwrrrrroor",
  " ooikkowwwwwwwoowwrrrwooor",
  "  oooowwwwwwwoooowwww  ooor",
  "   wwsswwrrrwwwoowws    oooo",
  "     sssssrrrossss        oo",
  "        sssrrroo",
  "             rr",
];
for (const dark of [false, true]) {
  const bg = dark ? "#102a32" : "#e1f5ee";
  const ink = dark ? "#e1f5ee" : "#123841";
  const water = dark ? "#285058" : "#b4e2d7";
  const palette = {1:ink, w:"#fffaf0", s:"#98ccc6", k:"#142c39", i:"#fff", o:"#ff873e", r:"#e74627"};
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="228" viewBox="0 0 1200 228">
<title>oneincase</title>
<rect width="1200" height="228" rx="20" fill="${bg}"/>
<path stroke="${water}" stroke-width="6" d="M0 37h120m17 0h30M347 48h87m16 0h22M540 192h120m14 0h39M201 185h62m14 0h20M0 164h35M719 24h86M830 175h43M1100 32h100M1124 151h76M1053 196h84m14 0h18"/>
<path fill="none" stroke="${dark ? "#68cabb" : "#58b2a2"}" stroke-width="5" d="M781 71h18v18h-18zM824 47h9v9h-9zM815 110h7v7h-7z"/>
`;
  function draw(rows, x, y, scale) {
    const paths = {};
    rows.forEach((row, j) => {
      for (const [i, key] of [...row].entries()) {
        if (!palette[key]) continue;
        paths[key] = (paths[key] || "") + `M${i} ${j}h1v1h-1z`;
      }
    });
    svg += `<g transform="translate(${x} ${y}) scale(${scale})" shape-rendering="crispEdges">\n`;
    for (const [key, path] of Object.entries(paths)) svg += `<path fill="${palette[key]}" d="${path}"/>\n`;
    svg += "</g>\n";
  }
  let x = 76;
  for (const char of "oneincase") {
    const rows = letters[char];
    draw(rows, x, 151 - rows.length * 13, 13);
    x += (rows[0].length + 1) * 13;
  }
  draw(fish, 853, 49, 10);
  writeFileSync(new URL(`../assets/hero-${dark ? "dark" : "light"}.svg`, import.meta.url), svg + "</svg>\n");
}
