# neekipatel.com

Neeki Patel's personal homepage: one static page served by GitHub Pages at https://www.neekipatel.com (see `CNAME`). [DESIGN.md](DESIGN.md) explains how it looks and why; read it before changing colours, type, layout or the stack.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site. HTML, CSS (in one `<style>` block) and the inline SVG stack. No JavaScript, no build step. |
| `scripts/stack.mjs` | Redraws the isometric stack inside `index.html`. The list of technologies lives at the top of this file. |
| `favicon.ico` | Site icon. |
| `CNAME` | Custom domain for GitHub Pages. Don't change it. |

## Editing

- **Change the technologies:** edit `STACK` at the top of `scripts/stack.mjs`, then run `node scripts/stack.mjs`. It replaces the `<svg class="scene">…</svg>` in `index.html`, including its viewBox and title. Never hand-edit the polygons.
- **Change colours, type or layout:** edit the `<style>` block in `index.html`. Colours are tokens in `:root`; use them, not raw values (the tier colours under "Isometric scene" are the exception, see DESIGN.md).
- **Change the links:** edit the `<ul class="links">` in `index.html`.
- **Keep it one page.** No frameworks, no bundler, no analytics, no extra pages, unless the owner asks.

## Rules from the owner

- **No titles.** No job title, tagline or role line ("Web Developer", "SVP of Engineering", "Software Engineer"), and no section headings. The stack shows the work.
- **No contact details.** Never put the owner's address, email or phone number on the page, in metadata, or in commits, even though they appear in the resume.
- **Only GitHub, LinkedIn and fab** (`/fab/`) as links, unless the owner adds more. X was removed on purpose.
- The visual style follows the fab site (https://www.neekipatel.com/fab/, source in `~/np/fab/site`). When in doubt, match fab's `DESIGN.md`.

## Checking a change

There are no tests. Serve the folder and look at it:

```bash
python3 -m http.server 8765
```

Check http://localhost:8765 at desktop width and at 375px wide: nothing should scroll sideways, every block label should sit inside its block, and the tier labels should line up with their plates.

## Publishing

Merging to `master` publishes the site through GitHub Pages (`www.neekipatel.com` points at `neekipatel.github.io`). There is no build or deploy step; what is in the repo is what ships.

- `https://www.neekipatel.com/fab/` is the fab repository's own Pages site, not a folder here. Don't add a `fab/` folder: it would shadow it.
- The old Grunt + S3 upload (2014) is gone. Don't bring it back.
