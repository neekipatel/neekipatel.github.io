// Redraws the isometric stack in index.html from the STACK list below.
// Run: node scripts/stack.mjs   (no dependencies). See DESIGN.md before changing the geometry.
import { readFileSync, writeFileSync } from 'node:fs';

// Top tier first. The second value picks the colour class (c-lang, c-web, c-db, c-cloud, c-data).
const STACK = [
  ['languages', 'lang', ['TypeScript', 'JavaScript', 'PHP', 'Python', 'HTML', 'CSS']],
  ['frameworks', 'web', ['Express', 'GraphQL', 'Laravel', 'WordPress', 'MCP']],
  ['databases', 'db', ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'Memcached']],
  ['cloud', 'cloud', ['AWS', 'Containers', 'Terraform', 'GitHub', 'GitHub Actions']],
  ['data', 'data', ['Databricks', 'Redshift', 'dbt', 'Fivetran', 'MLflow', 'Tableau']],
];

// True isometric projection: x runs screen right-down, y screen left-down, z up. K px per world unit.
const K = 36, pts = [];
const P = (x, y, z = 0) => { const p = [(x - y) * K, (x + y) * K / 2 - z * K].map(n => +n.toFixed(1)); pts.push(p); return p; };
const poly = (ps, cls) => `<polygon class="${cls}" points="${ps.map(p => P(...p).join(',')).join(' ')}"/>`;
const box = (x, y, w, d, h, c, z0 = 0) => { const z1 = z0 + h; return [
  poly([[x, y + d, z0], [x + w, y + d, z0], [x + w, y + d, z1], [x, y + d, z1]], `${c} left`),
  poly([[x + w, y, z0], [x + w, y + d, z0], [x + w, y + d, z1], [x + w, y, z1]], `${c} right`),
  poly([[x, y, z1], [x + w, y, z1], [x + w, y + d, z1], [x, y + d, z1]], `${c} top`)].join(''); };
// Text printed on a block's left (front) face
const onLeft = (x, y, z, t) => { const [px, py] = P(x, y, z); return `<text class="face" transform="matrix(.894 .447 0 1 ${px} ${py})">${t}</text>`; };
// Block length fits its 12px mono label
const width = t => Math.max(1.2, t.length * 7.3 / 40.25 + 0.5);

let g = '';
const W = Math.max(...STACK.map(([, , ts]) => ts.reduce((a, t) => a + width(t) + 0.3, 0.3)));
[...STACK].reverse().forEach(([name, c, techs], i) => {   // bottom tier first: SVG paints back to front
  const z = i * 1.55;
  g += box(0, 0, W, 1.6, 0.14, 'plate', z);
  let x = 0.3;
  for (const t of techs) { const w = width(t);
    g += box(x, 0.3, w, 1, 0.6, `c-${c}`, z + 0.14) + onLeft(x + 0.22, 1.3, z + 0.34, t);
    x += w + 0.3; }
  const [px, py] = P(W, 0.8, z);
  pts.push([px + 18, py - 10], [px + 18 + name.length * 9.92, py + 10]);   // room for the tier label
  g += `<text class="tier" x="${px + 18}" y="${py + 6}">${name}</text>`;
});
const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), pad = 12;
const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad;
const vb = `${x0.toFixed(0)} ${y0.toFixed(0)} ${(Math.max(...xs) - x0 + pad).toFixed(0)} ${(Math.max(...ys) - y0 + pad).toFixed(0)}`;
const tiers = STACK.map(([n]) => n);
const count = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'][tiers.length] ?? tiers.length;
const title = `A stack of ${count} tiers: ${tiers.slice(0, -1).join(', ')} and ${tiers.at(-1)}, each holding a block per technology`;
const svg = `<svg class="scene" viewBox="${vb}" role="img" aria-labelledby="t"><title id="t">${title}</title>${g}</svg>`;

const file = new URL('../index.html', import.meta.url);
const html = readFileSync(file, 'utf8');
const next = html.replace(/<svg class="scene"[\s\S]*?<\/svg>/, svg);
if (next === html) console.log('index.html already up to date');
else { writeFileSync(file, next); console.log('index.html: stack redrawn'); }
