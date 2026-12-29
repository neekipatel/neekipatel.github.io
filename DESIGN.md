# neekipatel.com design

How the homepage looks and why. [AGENTS.md](AGENTS.md) covers how to edit and publish it. Many choices below were made by the owner after seeing alternatives side by side; don't reopen them without asking.

## The brief

- **One page**, replacing a 13-year-old Bootstrap + jQuery site that said "Web Developer".
- **Match the fab site** (https://www.neekipatel.com/fab/): same palette, type, hairlines and isometric drawing style.
- **No titles.** No job title, tagline or headings. Just the name, links to GitHub, LinkedIn and fab, and a picture of the work. (X was dropped after the first PR.)
- **Show the range of technologies** visually, so a visitor sees a software engineer who has worked across many stacks, without the page saying so.
- **Private:** no address, email or phone number.

## How we got here

Two rounds of prototypes; none were committed.

1. **Four link-only directions:** a ruled list, pill buttons, an isometric floor with three link machines, and fab-style command boxes joined by "or" pills. **The floor won.**
2. **Four floor directions that show the stack** (from the resume): Stack (floating tiers of technology blocks), Conveyor (technology crates riding the belt past the link machines), Timeline (one machine per company, 2004–2024), and Config (the stack as a YAML file beside the floor). **Stack won.**

The Timeline was dropped partly because the resume doesn't say which technologies were used at each company; any per-company mapping would be a guess.

## The page

- **Left:** the name as a large `h1`, then a row of mono links, `github ↗`, `linkedin ↗` and `fab ↗`, each led by a monochrome logo (fab's is its robot head in one colour, with the eyes and smile cut out) in `--ink` and underlined in machine orange.
- **Right:** the stack, an isometric SVG of five floating plates, one per kind of technology, top to bottom: languages, frameworks, databases, cloud, data. Each technology is a block with its name printed on the front face. The tier name sits in mono to the right of its plate.
- Below 900px the two columns stack: name and links, then the stack underneath.
- Everything is left-aligned. There is no nav, footer or JavaScript, and nothing moves.

## Colour

Tokens come from fab's Tangerine palette and live in `:root` in `index.html`.

| Group | Values | Role |
|---|---|---|
| Page | `--page #FAFAF9`, `--slab #F0EFEB`, `--paper #FFFFFF` | Background; the plates use the slab greys |
| Text | `--ink #22201E`, `--ink-2 #625E59`, `--rule #E4E2DD` | Name and block labels; tier labels; hairlines |
| Focus | `--focus #6683EC` | 3px keyboard focus ring |

Each tier has its own colour family (top, left and right faces), all borrowed from parts of the fab floor:

| Tier | Class | From fab | Faces (top / left / right) |
|---|---|---|---|
| languages | `c-lang` | the machines (orange) | `#FFCFA8` / `#FFB47F` / `#FA9A5C` |
| frameworks | `c-web` | the crates (white) | `#FFFFFF` / `#F6F5F1` / `#E3E1DB` |
| databases | `c-db` | the belt (mint) | `#CFEDE0` / `#B2E0CB` / `#92CFB3` |
| cloud | `c-cloud` | the gates (blue) | `#D3DEFF` / `#ADC0FF` / `#87A0F5` |
| data | `c-data` | the lit machine face (yellow) | `#FFF3B0` / `#FFE97A` / `#F2D24E` |

A new tier should reuse one of these families or another colour from fab's palette, never a new hue. Outlines are `--ink` at 1.25px.

## Type

- **Schibsted Grotesk** 700 for the name: `clamp(2.75rem, 1.5rem + 5vw, 5.5rem)`, line-height 1, tracking -0.03em.
- **JetBrains Mono** for everything else: links (500, 15px), block labels (500, 12px), tier labels (400, 14px).
- Technology names keep their real casing (`PostgreSQL`, `GitHub Actions`, `dbt`, `MLflow`); tier names and links are lowercase.

## The stack drawing

Drawn by `scripts/stack.mjs` in a true isometric projection, the same as fab's scenes:

```text
P(x, y, z) = [(x - y) * K,  (x + y) * K / 2 - z * K]      K = 36 px per world unit
```

- x runs screen right-down along a plate, y runs toward the viewer, z is up.
- Every part is an extruded box with top, left and right faces. SVG has no depth buffer, so tiers are drawn bottom first and blocks left to right.
- **Plates:** 1.6 deep, 0.14 thick, 1.55 apart. Every plate is as long as the longest tier, so the right edges line up.
- **Blocks:** 1 deep, 0.6 tall, 0.3 apart. A block is as long as its label needs (`label length × 7.3px / 40.25 + 0.5`, at least 1.2), so names never overflow.
- **Labels on blocks** are skewed onto the front face with `matrix(.894 .447 0 1 x y)`.
- The viewBox is computed from every point drawn, so adding a tier or a block never crops the picture.

## Accessibility

- One `h1`, links as a real list, and a visible focus ring.
- The SVG is `role="img"` with a `<title>` that names the tiers. The script keeps it in step with `STACK`.
- Nothing scrolls sideways at 375px wide.
