# Blog pictures

Every article has two pictures in `public/blog-media/`: a cover (`<slug>-cover.jpg`, 2000 x 1125, no words) and a share picture (`<slug>-share.jpg`, 1200 x 630, with the topic, the title and the logo). Both are drawn by the code in this folder: light strands on the site's dark ground, in the logo's colours. Nothing is loaded from outside: the fonts and the logo come from `public/`.

## Drawing the pictures for a new article

1. Add the article to `posts.json`: its `slug`, `topic` (the category shown above the title), `title`, and a `motif`.
2. Run `node tools/blog-art/render.js` from the repository root. It draws every picture that is missing and leaves the rest alone.
3. Look at both pictures before committing them. To redraw one article after a change, run `node tools/blog-art/render.js <slug>`. To try something without touching the site, add a folder: `node tools/blog-art/render.js <slug> /tmp/look`.

The tool needs Playwright with Chromium. It is not a dependency of the site. Where Playwright is installed somewhere else, point `NODE_PATH` at it.

## The drawings

| `motif` | What it shows | Suits |
| --- | --- | --- |
| `path` | Five points on one line, strands leaving between them | the whole way from search to visit |
| `tag` | Two strands pass each other three times, then meet | phone tag, missed connections |
| `grid` | A calendar of dim squares, one lit, a strand arriving | booking, scheduling |
| `source` | Coloured strands run to one point; some fade, some arrive | marketing, sources. `"variant": "few"` draws five strands, two arriving |
| `pin` | A faint street map, dim points, every strand running to one point | being found locally, maps |
| `hops` | Three tries leave a line and come back; the third lands | callbacks, follow-up, reminders |
| `answer` | Strands from several pages run into one panel; one line is lit | AI assistants, search answers |
| `page` | A strand runs down a page and lights each row it passes | checklists, website pages, forms. `"variant": "card"` draws a profile card |
| `gate` | A loose band passes three openings and leaves as one line | checks, verification, insurance |

A `"seed"` number in `posts.json` redraws the same idea with different strands. `"smallTitle": true` sets the share picture's title one size smaller, for a title that would otherwise crowd the drawing. A word with a hyphen is never split across two lines. Do not repeat a drawing used in the six days before: change the motif, or the variant and seed.

## Adding a drawing

Each drawing is one function in `art.js`, named in `MOTIFS` at the bottom, drawn in a 2000 x 1125 space. Give it a place in the `place` table in `page.js` so the bright point of the share picture sits to the right of the title, clear of the title and of the address in the corner. On the share picture `o.share` is true, for anything that has to be left out there. House rules: dark ground, light strands, one bright green point where things arrive. No rings, no circles in the background, no words in the cover.
