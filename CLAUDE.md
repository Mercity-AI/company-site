# CLAUDE.md

Working notes for this repo. Build/test/style conventions live in `AGENTS.md`
and still apply — this file covers what the site *is* and where the current
redesign work stands.

## Branch

`redesign`, branched from `astro-migration`, merged into `main` on
2026-10-02 (PR #8). Every page is on `V2Layout`, the site's only layout.
The V1 site (`/legacy`, `/showcase`, `BaseLayout`, its React islands and
Tailwind) and the `/v2-open` comparison were removed the same day.

Production is served from our own server, not Vercel; the Vercel app on
the GitHub repo only builds previews.

## Status — landing page design is done

As of 2026-09-24 the design of `/` is **finished and stable**. Layout,
palette, type, motion, nav, backdrops and section structure are settled —
do not reopen them without being asked. What remains is **copy work**:
replacing placeholder numbers, tightening section text, and swapping in real
tools as they ship (see *Still placeholder* below). Treat design changes on
`/` as regressions unless the request is explicitly about design.

## Routes

| Route | What it is |
|---|---|
| `/` | The landing page. Formerly `/v2`; `src/pages/index.astro` on `V2Layout`. |
| `/v2` | Redirects to `/`. |
| `/design.html` | Design lab. Static file in `public/`, no Astro layout. |
| `/research`, `/research/[slug]` | Listing and logs, on `V2Layout`. Logs are `.md` or `.mdx`. See *Research and Blog*. |
| `/blog`, `/blog-post/[slug]` | Listing and posts, on `V2Layout`. Same components. |
| `/open-source/simula` | The Simula product page, on `V2Layout`, rebuilt 2026-11-13. The only Simula page: the drafts at `/open-source/simula-v2` and `/open-source/simula-v3` redirect here (`redirects` in `astro.config.mjs`). See *Simula*. |
| `/services/synthetic-data` | The synthetic data service page, on `V2Layout`, under the nav's Services dropdown. See *Synthetic data service*. |
| `/services/llm-guardrails` | Harsh's LLM guardrails and security page, on `V2Layout`, under the nav's Services dropdown. Unpublished on 2026-10-02 (Pranav: "it does not look good"), reworked and republished 2026-10-07. |
| `/services/model-optimization` | The model optimization service page, on `V2Layout`, under the nav's Services dropdown. In review on the `model-optimization` branch (from PR #10). See *Model optimization service*. |

| `/about` | On `V2Layout`. Quiet page; every figure computed from the collections. See *About*. |
| `/contact` | On `V2Layout`. Form plus a Calendly band. See *Contact*. |

`/design.html` is `noindex` and outside the sitemap: a working
surface, not a shipping page. No other page is hidden.

The sitemap is one file at `/sitemap.xml` (since 2026-11-20). There is no
index: `@astrojs/sitemap` writes `sitemap-index.xml` plus `sitemap-0.xml`,
and the `singleSitemapFile` integration in `astro.config.mjs` renames the
chunk and deletes the index. nginx 301s both old URLs to `/sitemap.xml`.
`public/robots.txt` is three lines (allow all, the `Sitemap:` line); keep
it that way. Put redirects in `redirects` in `astro.config.mjs`, which the
sitemap leaves out. A page that calls `Astro.redirect` is listed as a
noindex URL (`/contacts` was, until 2026-11-26).

## Kept on purpose

Pranav asked for these to stay when the V1 remnants were cleared
(2026-10-02). Do not remove them in a cleanup. (The two Simula pages
were on this list until 2026-11-13, when Harsh made the rebuilt page
the only one: "no hidden things". The old page and the v2 draft are in
git history before commit `612e96a`.)

- **`/design.html`**, the design lab, kept as a tool.
- **The root images** (`banner.png`, `banner copy.png`, `image.png`,
  `no-background-logo*.png`) and **`public/simula-demo.mp4`** (the source
  of the CDN demo video; the Simula page dropped it on 2026-11-13 because
  its opening seconds read as an empty, broken frame). Not referenced,
  may be used.
- **`nginx.conf`**, since production runs on our own server.
- **`ASTRO_ALLOWED_HOSTS_ISSUE_REPORT.md`** and the `forceAllowAllHostsPlugin`
  workaround in `astro.config.mjs`, until the bug is confirmed fixed.
- **`migration/`**, the one-time Webflow import scripts.

## V2 (`/`)

`src/layouts/V2Layout.astro` is the only layout. It carries no
`ClientRouter` and scopes its own palette and fonts. It carries
its own copy of the SEO head (title/OG/canonical via `src/utils/seo.ts`),
Clarity and gtag, and accepts `noindex` for working surfaces.

**Palette** — three hues chosen off the wheel from the existing indigo,
documented on `/design.html`:

- **Indigo 243°** — identity. Links, primary actions, emphasis.
- **Teal 178°** — measurement. Charts, data, anything that means a number.
- **Amber 34°** — signal. Cautions and exceptions only. If amber appears
  twice on a screen, one of them is decoration.
- **Neutrals at hue 240**, 7–14% saturation — pulled toward the anchor, not
  stock grey.

**Type** — Fraunces for the hero headline and every heading (`--hero-serif`),
Inter for body, JetBrains Mono for labels. Inter Tight survives only on the
nav wordmark. Heading weights sit at 400; the serif does not need the weight a
sans did at the same size.

**Motion** — one curve everywhere: 600ms, `cubic-bezier(.22, 1, .36, 1)`,
24px rise, fired once via IntersectionObserver at `-10%` of the viewport.
`data-rv` marks a reveal, `--rv-delay` staggers it.

**Nav** — full-bleed at rest; past 28px of scroll the header background
collapses and re-forms as a centred 792px pill on the inner bar, which loses
20% of its height. The bar's pill is the only rounded corner left; every
button is square. Both hero buttons and both CTAs wipe black left to right
on hover. The wordmark is the logo lockup (`/no-background-logo.png`),
38px tall at rest and 30px in the pill; the PNG carries its own padding, so
it reads smaller than its box. Links are the site's real routes (Research,
Blog, Open source, About, plus the Contact CTA), declared once as
`navLinks` in the layout and reused by the mobile sheet. They sit at
14.4px / weight 500 with a 1px underline that grows on hover. "Open source"
is a dropdown (hover or focus-within) whose children come from
`navLinks[].children`; the panel is square-cornered with the pill's shadow.
Below 900px the link row hides behind a square menu button; the sheet opens
under the bar, pins the header back to its full-bleed state, lists dropdown
children as indented sub-rows, and closes on link click, Escape, or resize
past 900px. Below 480px the CTA hides too and "Contact us" lives in the
sheet.

**Footer** — three columns (brand, Site, Connect) over a copyright/legal
strip. Site's eight links sit as two columns of four (2026-12-20).

**Hero** — exactly one viewport. `min-height: calc(100vh - var(--nav-h))`,
declared again in `svh` so mobile does not count the URL bar, with the content
flex-centred rather than placed by asymmetric padding.

`--nav-h` (62.2px) is defined once in the layout and `.v2-bar` derives its own
height from it, so the hero cannot drift from the nav it subtracts. The nav is
sticky, not fixed, so it occupies layout space — hero plus nav is what equals
one screen.

The headline is upright, one colour, and breaks to two rows via
`max-width: 36ch` plus `text-wrap: balance`. Do **not** use a `<br>`: if the
longer half does not fit the container it wraps again and you get four lines,
not two. The size cap is what makes two rows possible — at the current
`clamp(35.2px, 5.39vw, 63.8px)` the longer line runs about 1040px against
roughly 1113px of available width (`--shell` is 1150px), so it is close. If it tips to three lines,
either drop the cap a few px or let the hero break out of `--shell` to a wider
measure.

## Research and Blog (V2)

Both sections run on `V2Layout` with the home page's tokens, type and
motion, built from three components in `src/components/v2/`:

- **`ListHead`** — eyebrow, serif h1, lede, mono count line. No backdrop:
  the home hero spends the boldness, inner pages open on type. Pass `lede`
  as an array to put each sentence on its own line, as the home ledes do.
- **`EntryRow`** — one entry: mono meta column (category, date), serif
  title, two-line clamped summary, author · read time, 220px 5:3
  thumbnail (188px below 900px).
  Hover is the nav's 1px underline drawn as `text-decoration` so it
  follows a wrapped title, plus a mono "Read →" that slides in. Rows draw
  their own top rule; `:last-child` closes with a bottom rule. Below 900px
  the meta goes inline above the title; below 560px the thumbnail hides.
- **`Article`** — post header (h1, summary as lede, author/date/read-time
  rule row; the back link, category eyebrow and visible tag strip were cut
  on 2026-12-20, tags stay in the meta and JSON-LD), the body in
  `.v2-prose`, the post's FAQ (`Faq` `variant="article"`: collapsed
  `<details>`, from the `jsonld.faq` frontmatter), then a tinted band whose
  title "More from blog/research" is a large serif line, not a heading,
  with `EntryRow`s and a `.wipe` link back to the listing. The cover image shows in the header **only
  when the body does not already contain it** (`body.includes(image)`,
  or a plot spec with the same file stem, e.g. `fig01_x.json` for
  `fig01_x.png`): the research logs open with their cover figure, most
  blog posts don't.
- **`TocRail`** — the contents rail in the left margin of every post and
  log, from 1280px up (Pranav, 2026-12-20, after labs.baseten.co's "On this
  page"; three other designs were tried and dropped). H2s on a dashed line
  with a square each, the current section's H3s unfolded under its H2;
  read squares go dark, a black bar slides between the current heading
  and the next, and the current heading and its H2 are 5% larger. No
  title entry, no header, no indigo; at most 88% of the margin. Clicking
  a heading marks it at once and keeps it until the reader scrolls. It is
  pinned the way the layout pins things (sticky + `data-vsticky` in a
  track down the article) and updates on `v2scroll`: positioning it from
  scroll events lags the layout's eased scroll and stutters. Centred, and
  the track ends that same gap above the article, so it leaves with the
  page as the "More from" band enters. Below 1280px the contents box
  (`heading-anchors.mjs`, any article with two or more H2s) sits under
  the author/date row instead; from 1280px it is hidden.

`/research` opens with **Papers** (arXiv papers, above the logs), then
the logs under a "Research logs" heading: the newest as a two-column card
(image left at `5.5fr`, copy right at `6.5fr`), the rest under "Earlier".
`/blog` groups by year with a serif year label and mono count.

**Papers** are typed in by hand in `src/data/papers.ts` and drawn by
`src/components/v2/PaperBlock.astro`, two to a row. A paper left alone on
its row spans the width as copy at `5fr` beside its graphic at `7fr`, so
the grid never has a hole. The copy column sits on `facetsAmber` (pale
cream facets in `public/v2-backdrops.js`); links carry the arXiv and
GitHub marks as inline SVG. Harsh chose this on 2026-11-12 after a
comparison of eleven grounds; rejected on the way: an indigo border and
top rule, a full amber wash, the home hero's `blurlight`, the Simula
`plate` ("Simula's scheme"), and art showing around the figure ("looks
like a misplaced image").

The SAE paper's graphic is `ChatMonitor.astro`, modelled on the first
GIF on goodfire.com/language: a user question arrives as one bubble (with
a tail, as in a messaging app); an assistant scoped to Legal answers, word
by word, each word highlighted by topic as it is written; it drifts into
tax, the words turn amber, and four tokens later the stream stops with a
note. A fine grid behind it eases from indigo to amber on the drift. It
loops while in view. The exchange is illustrative. Rejected before it: the
paper's own prefill/decode figure, a prefill-versus-decode token diagram,
a four-stage pipeline strip ("too much going on"), a labelled sentence and
a score chart.

**Cover images are contained, never cropped.** Both the row thumbnail and
the lead card use `object-fit: contain` on a white (`--surface`) frame,
so a cover that does not match the frame's shape shows white bars rather
than losing its edges. The covers are mostly wide diagrams and cropping
cut them off.

**Recommended cover size: 1600 × 900 (16:9).** One `image` file serves
four places, and 16:9 is the shape that works in all of them:

| Where | Frame | What 16:9 does there |
|---|---|---|
| Listing row (`EntryRow`) | 220 × 132, 5:3 | Nearly fills it, with ~4px of white top and bottom |
| Research lead card | ~490 × 360 at desktop; 16:9 below 820px | White above and below at desktop; exact fit on mobile |
| Article header | 744px wide, natural height | Shown as is, so 1600 wide stays sharp at 2× |
| OG / Twitter card | 1.91:1, **cropped** by the platform | Loses ~3% top and bottom |

Anything from 3:2 to 2:1 is fine. Past about 2.5:1 the thumbnail becomes
a thin strip in white. Keep important content away from the top and
bottom edges, which the social card trims. Remember the thumbnail is
220px wide, a seventh of the source: a dense diagram with small labels
reads as texture there, so give the cover one shape that holds up at
that size.

`entryToRow()` in `src/utils/blog.ts` maps a collection entry to
`EntryRow` props so the four pages share one shape.

**Prose** lives in `src/styles/v2-article.css`, imported by `Article`.
It has to cover two kinds of body: markdown rendered by Astro (research)
and webflow-era HTML pasted into markdown (most of the blog), so
selectors are element-level with a few `.w-embed` cases. Notably webflow
exported whole scripts as a bare `<code class="language-py">` inside
`.w-embed` with no `<pre>`; the stylesheet renders those as blocks.
Code blocks sit on `--n-900` with a highlight.js palette that keeps the
colour rule: indigo for keywords, teal for values, neutrals otherwise.
KaTeX CSS is imported alongside.

`V2Layout` now takes the article meta props (`type`, `publishedTime`,
`modifiedTime`, `author`, `tags`) and marks the current section's nav
link with `aria-current="page"`, which keeps its underline at rest.
`.wipe` and `.band-tint` moved from `index.astro` into the layout since
the listing pages use them too.

**Interactive figures.** The `research` collection also loads `.mdx`
(`@astrojs/mdx`), so a log can import components. The first to use it is
`research/pretraining-dense-models.mdx`, Rishikesh's dense 1B
pretraining log (merged 2026-09-30, PR #6):

- **Plotly charts.** A `<div class="plot" data-plot="…json">` in the body
  is drawn by `src/scripts/plots.ts`, which `Article` loads on every
  article. Plotly (`plotly.js-cartesian-dist-min`, ~1.4 MB) is a lazy
  chunk fetched only when a chart comes within 600px of the viewport.
  Specs live in `public/research/assets/figures/<slug>/`. On charts
  under 640px wide the title and the modebar are dropped.
  `data-delta-direction="higher|lower"` recolours signed-delta bars and
  heatmaps green for better, red for worse (`src/utils/plot-deltas.js`);
  captions must say green, not blue.
- **`FigureViews`** wraps a chart in a bordered frame with a Graph/Table
  toggle; the table slot holds the same numbers as a markdown table.
- **`RunsViewer`** is the train loss / eval loss / grad norm explorer. It
  reads `public/research/assets/runs-viewer/data/*.csv`. Row order in
  `runs.csv` sets each run's colour and follows the Plotly legend order
  (Okabe-Ito: baseline blue, KDA orange, n-gram 25% green, n-gram 50%
  pink, the no-QK-norm baseline grey and dashed), so a model keeps one
  colour and one name across the whole log. Its plots sit in a vertical
  scroll-snap carousel that captures the wheel; Pranav is fine with that.
- **`rehype-scrollable-tables`** wraps every markdown table in a
  keyboard-scrollable `.table-scroll` region.

These figures keep their own look (rounded frames, pill toggles, the
Okabe-Ito palette) rather than the V2 square-cornered indigo/teal/amber
system. Pranav has accepted that for this log.

The second interactive log is `research/online-topic-guardrails-with-saes.mdx`,
the SAE topic-guardrail detectors. Its text is the Notion page "(V3) Real-Time
Topic Guardrails with Sparse Autoencoders" (2026-10-21), which replaced the
earlier `SAE-Guardrails/blog_new/draft_alternative.md` wording; the title
changed with it, the slug did not. Where Notion says "the table below" over a
table that is now a `FigureViews`, the log says "the figure below".
It follows the same pattern, with its own pieces:

- **Charts** come from `SAE-Guardrails/blog_new/figures/make_interactive.py`
  (same numbers and Okabe-Ito entity colours as its `gen_figures.py`),
  written to `public/research/assets/figures/online-topic-guardrails-with-saes/`.
  Score bars start at a floor via Plotly's `base`, so the axis states
  where it starts. Pranav's rule (Slack review, 2026-10-21: "start at 80",
  "start at 70"): each panel's floor is the round number just under its
  lowest bar, so differences are visible, with a tick on the floor.
  Macro-F1 sits at 80, overlap at 70, purity and coverage at 60, full
  coverage at 30 (0 on figure 15's 4B row, which has a 7.2); parameter
  counts, points lost and deltas start at 0. Panels showing the same
  metric share a range (figure 12). These floors were set in the JSON by
  hand on 2026-10-30, so regenerating from `make_interactive.py` undoes
  them. Figure 4 is two specs in a `.plot-pair` (side by side, stacked
  under 640px): topics per record as bars in a blue ramp, and topic
  balance as a spider chart centred at 3,000, which Pranav asked for. The
  site's Plotly bundle has no polar traces, so the spider is `scatter`
  traces on hidden, scale-locked axes; its vertex colours are the topic
  colours of `DatasetViewer` and `DecodeDemo`. Diagrams (figures 2, 3,
  5–9, 26) stay PNGs in `public/research/online-topic-guardrails-with-saes/`.
- **Viewers**, each lazy-loading JSON from
  `public/research/assets/data/online-topic-guardrails-with-saes/`
  (written by that repo's `export_site_data.py`):
  `DetectorRunsViewer` (backbone × detector, five feature-stage curves,
  reusing `runs-viewer.css`), `DatasetViewer` (32 test records) and
  `DecodeDemo` (Gemma vs GPT switch playback; `layout="a"` is side by
  side, `"b"` one row per answer, the one in use).

The older `building-llm-guardrails-with-saes.md` is a different study
(prompt-level probes) and stays.

`pnpm test` runs the Node tests in `tests/` (delta colours, the runs
viewer's log-axis ticks).

**Verifying reveals in the Browser pane:** if the pane is collapsed,
`document.visibilityState` is `hidden`, IntersectionObserver never fires,
and every `data-rv` element stays at opacity 0 while screenshots return
stale frames. That is the pane, not the site. Check with the pane open.

## Simula (`/open-source/simula`)

Rebuilt 2026-11-13 after Pranav asked for new copy and style, reviewed
at `/open-source/simula-v3` and moved here the same day. Sets the open-source page system, kept apart from the service pages on purpose (Harsh: the pinned blur hero, strata and frosted closer belong to services): a one-viewport hero on a live black-ink contour map (`contourInk`, animated), `pip install simula-gen` as a dark copyable CTA beside Read the docs, plain grounds, drawn figures in a pinned six-step walkthrough, and a terminal closer. Harsh chose it over the old page and the v2 draft; Pranav: "Looks good!" (2026-11-13). Hero: headline "Generate synthetic data / with maximum domain coverage / - with *Simula*" (Pranav, 2026-11-18: "domain coverage" on one line and only "- with Simula" on the third, his exception to Harsh's no-short-last-line rule) (Harsh's wording, in sentence case at his request, spaced hyphen as he wrote it; "maximum" replaced "complete" at Pranav's request, 2026-11-17; *Simula* in italic `--indigo-600`, a link to the GitHub repo whose underline draws in slowly after the reveal and thickens on hover), one span per line from 720px up (`nowrap`). Harsh's rule for every headline: never a short trailing line ("never lag"); each line is full or about three quarters of the longest. It replaced "An open-source framework that generates large, diverse synthetic datasets for training models." The paragraph under it opens "Simula is a state-of-the-art open-source synthetic data generation framework." on a line of its own (`.os-first`, one line from 760px; Pranav, 2026-11-18: no need to say "free", GitHub makes it obvious) ("state-of-the-art" left the headline but stays in the paragraph; keep examples out of the explanatory copy, the ticket example lives only in the figures; no "offline" on the quickstart) (Harsh, 2026-11-13, after Pranav: "Don't try to be catchy, try to be clear and descriptive", the tagline is the first thing people read). The headline must say what Simula is; the paragraph under it says how it works. The whole page had a directness pass the same day: plain words over the pipeline's jargon (branch, not leaf/node/mix; writing plan, not meta-prompt), short sentences, no magazine lines. The mono line under the buttons ("Generate 10,000 training records for about $22.") was cut by Pranav on 2026-11-17; the $22 stays in the cost section. Rejected headlines: "A synthetic data framework that covers every case, by design." ("doesn't hit the spot"), the $22 claim alone as the headline, and "Simula is an open-source framework for synthetic training data."; the `pip install` box is dark with a copy icon. Order (Pranav, 2026-11-18): hero → the problem (240 tickets dropped onto the 8 ticket categories: piled up when prompted directly, spread evenly with Simula; its lede, in the usual `split-head`, contrasts plain prompting with Simula) → how it works → roles and cost → lineage → numbers (led by 0 near-duplicates; the Vendi line calls it "a measure of variation between records"; the hero map's desktop mask moved from 22/62% to 30/70% so the longer headline line does not sit on full-strength contours) → commands → closer. The problem moved above the walkthrough so the reader sees why before how. Why we built it is not in the problem section: a second paragraph there, stacked or set over the panels, read as if it belonged to the figure (Pranav). It sits after the closer instead, on its own white band (`.love-band`, the last section before the footer; Pranav wanted it on white, not on the dark closer): centred, "We built Simula for our own client work. We have generated more than 300 billion tokens across client engagements, and 60 to 70% of the work was the same on every project. Simula puts that work in one library." (both figures Pranav's, 2026-11-18), then "Made with love" and a 34px red heart. It is a personal note, so the paragraph and "Made with love" are Fraunces italic (paragraph 20–26px at 40ch); a first pass in small Inter with a mono label and an 18px heart was rejected; roles went to the white ground so grounds still alternate. **No Limits section** (cut by Pranav, 2026-11-18) and **no mention of the quickstart's fake model** anywhere: he sees the quickstart as a demo, not a free sample. Under the closer's heading: "Need it across a cluster, or would you rather we build the dataset for you? Talk to us →" (to `/contact`). Simula is now on PyPI as `simula-gen` (docs: simula.readthedocs.io), so the page installs with `pip install simula-gen` and its closer runs the docs' quickstart; the old page's "not on PyPI" note no longer applies. The home page's Research card keeps the static indigo `contour`. Rejected: the full pipeline diagram in the hero, a dot-grid ground, a repo bar, the arXiv link (the paper is Google's, not ours), and teal (later black, then indigo) record squares landing on the map and linking to their neighbours (Pranav, 2026-11-17: "I don't like the animation on the right at all"). **The hero map (2026-11-17, Pranav):** the contours are black ink, drawn at dpr 2 with no grain (dpr 1 plus grain looked blurry). 0.6s after load the canvas fades in from a 4% zoom while its levels flow through the field and the field slides; both speeds ease out over 3.5s, then hold **exactly constant** (an exponential decay read as "keeps on slowing down"). Settled speed: 0.0364 levels/s and 0.0104 noise units/s, 4% above the first pass at his request. 30fps, paused off screen, one still frame for reduced motion. The problem section has no "Each dot is a ticket" caption, and the numbers ledger has no mono source line under each figure (both cut 2026-11-17). Facts from the Simula repo's `optimizations` branch; sources listed in the page's header comment.

## Synthetic data service (`/services/synthetic-data`)

Sells synthetic data generation **as a service**, not Simula. Written
for bottom-of-funnel buyers: they know the problem and that synthetic
data is the answer, so the page shows we can do it for them and have
done it before. Everything is skimmable (icons, short lines; detail
only in the FAQ) and nothing needs a click to be seen. It has more
design latitude than the rest of the site.

Sections: a pinned scroll hero (190svh; the stage sticks via
`data-vsticky="0"`; the offer is the first screen and focuses in from
a blur on load, then scrolling crossfades a low-res blurred copy of the
ground in and blurs the copy away) → proof strip (counted figures + a
link to Simula) → six problems as nodes around a hub, with curves
drawn from layout offsets and pulses on `animateMotion` → what we
generate (eight icon tiles) → published datasets (every public
dataset on huggingface.co/Mercity as natural-height cards in staggered columns, the even columns 56px
lower, as in Harsh's reference (Hugging Face's own open-source grid).
The column count is chosen so the datasets divide evenly: `DS_COLS = 5`
for ten, two cards a column. **The whole page runs at
`section { --shell: 1300px }`** (nav and footer keep 1150px) so the
tiles get room while every section's edges line up. **The datasets
band itself runs at 1452px** (Pranav asked for the cards 12% bigger,
2026-10-01): card width is (shell − 37 − 4 × 16) ÷ 5, about 270px, and
type, padding, gaps and the stagger inside the cards are all 12% up.
Its heading sits in the same wider shell, on one line. An earlier 1560px shell on
the datasets section alone was dropped because it stuck out past the
other sections. Below
1100px the column wrappers go `display: contents` and the cards fall
into two even columns, ordered by an inline `order`. **Keep the count
dividing evenly**; that is what avoids holes. Rejected on the way:
3/2 columns with tiles stretched to fill ("very long and stretched"),
short columns centred (a half-tile hole at the top), and two padding
tiles to reach twelve ("is it necessary that you need 12?"). Each
dataset tile has a dot, name, row count and a
small SVG illustration of what the dataset is (`VIZ` in the
frontmatter, one per dataset id, 240 × 90, seeded: a taxonomy feeding
stories, query/positive/negative, reasoning strands converging on an
answer card, diffusion steps, a rink from above with the skater's
traced path and the elements marked on it (a spin spiral, two jumps
as dashed hops, labelled chips), and so on; stick-figure skating, a
spin-plus-signals skating version and a zig-zag reasoning version were
all rejected);
these replaced
first-row previews, whose `snap` data is still in the list but unused;
the tiles replaced an earlier carousel) → known failure modes and our check for each (no tree graphic)
→ two ways to start, side by side → the build/review loop (a
scroll-filled rail) and what you receive → built on Simula (the plate,
run figures, links) → domains marquee → buyer FAQ → a frosted glass
closer.

**Current order and copy (2026-09-30, from Harsh's boss's notes).**
The order above is superseded: hero → domains marquee → problems →
what we generate → failure modes → two ways to start → the loop →
published datasets → built on Simula → proof strip → FAQ → closer.
The copy was rewritten to sound like an agency with authority. The hero
is "Large-scale synthetic data, engineered for model training." with
three sentences (years of specialising, 100B+ tokens, clients trained
state-of-the-art models, fewer retraining cycles; the SOTA claim is
from Harsh's note, confirm before launch). The problems section is
white; the hub reads only "A Mercity-engineered dataset" and the
pulses run inward. Failure modes are headed "We engineer against the
hardest failures in data generation." and stay the two-column table (failure | how we prevent
it), in agency wording with no Simula context; a version with a
failure → prevented picture per card was tried and reverted.
"You have some data" is the scatter with a hatched missing column and a
"no data" corner (the per-case histogram was cut); "domain expertise" is
expert notes → spec → colour-tagged samples. The loop is a **pinned
stage**: the heading and lede plus `sample.csv` are one `.loop-stage`
(100vh, `data-vsticky="0"`) sharing a grid cell with the steps'
`.loop-track`, so the heading and CSV pin together at the top, the
steps scroll up under the heading (it carries `--ground` and a fade),
and everything lets go together after phase 4 holds. The script
measures the heading into `--loop-head-h`. Pinned, the CSV's lowest
point on its last state is about 815px, so it fits an 820px-tall
screen; below 780px tall the rows tighten. Below 900px wide nothing
pins. The CSV has 12 rows (`data-stage` -1 to 3):
rows generate → review marks O/X with three flags (wrong label, near
duplicate, too easy) → flagged values struck through and replaced, X
turns to a tick → every row ticks and three more written-out rows
arrive. Nothing is current until step one passes 66% of the screen;
after that the current step is the one whose text sits nearest the
CSV's middle, so the step being read is level with the state shown.
Stacked below 900px, the 66% line decides alone. Steps are 50vh apart;
the last runs on long enough to hold phase 4 a while before the stage
lets go. "What you receive" moves up into the empty stage left under
the CSV, by 15vh at most and never more than that space
(`--loop-slack`, measured by the script), so it follows the CSV on
tall screens and cannot overlap it on short ones. The hero's "Scroll"
cue was removed (2026-10-01). Each step has two
paragraphs, which fill the gap the scroll spacing leaves. The proof strip's
fourth cell is now a contact link. "Telecom" is out of the marquee.

**Review pass (2026-10-01, Pranav's Loom review of Harsh's page).**
The hero headline breaks at its comma, one clause per line (`span`s,
`nowrap` from 720px, size capped at 64px so the longer clause fits),
and the hero copy is two paragraphs. No word "tranche" anywhere; it
reads "sample". "Plan" was cut back to one mention (the FAQ), because
he found it said everywhere. The domains band is shorter and its
marquee 25% smaller; the problems hub lost its eyebrow, its
"Planned · Generated · Verified" note and the teal fix line on every
node, all of it read as clutter. "What we generate" cards sit on the
section's ground rather than white. Split-head ledes run to 54ch so
short ledes do not leave one word on a line. The "Two ways to start"
heading carries the old lede and runs on one line; card A's scatter is
480 wide and both figures are 10% taller. The closer is "Tell us where
your model breaks, / and we will build the data that fixes it." in a
900px card, one clause per line like the hero.

Colour comes from `sdWashWarm` (apricot, sand, blush and a warm
lavender on ivory; `sdWash` is the cooler indigo/teal variant, kept
for comparison), the design lab's "All three" treatment
(blur → dither → grain), drawn at dpr 0.6
as a `.wash` background on the datasets tiles and the domains band
(the problems hub had it until Harsh asked for white). Each has its content on white
cards or chips, so the colour shows between them without costing
contrast. Text-on-ground sections stay flat.

The datasets section runs a **WebGL shader** (inline script in the
page): one canvas under the whole section, half resolution, ~30fps,
only while on screen. It draws a slow domain-warped fbm flow (ivory,
lilac, peach, mint) as the ground, and inside each card's rectangle
a three-colour flow, with a white lift under the description. Every
card currently uses the Kimi K3 card's palette (`CARD_PAL = 0`:
indigo, violet, peach); set it to `null` to give each card its own
palette from the `PAL` list by `data-pal`. Card
rects are measured every frame, so the colour follows the reveal and
hover lift; hover speeds a card's flow and deepens it. A static SVG
grain layer sits over the canvas. With WebGL on, the section gets
`gl-on` and the cards go transparent; without it, the `sdBlurField`
canvas and the CSS gradient cards are the fallback. Reduced motion
draws one still frame. Card colour strength is `CARD_MIX` (0.4, set by
Harsh as the sweet spot; hover adds 0.15). The illustration sits on frosted white and card
text uses `--ink`/`--ink-2`, so no small type sits on colour.

The `datasets` array is typed in by hand (as of 2026-09-29; row counts
from the Hugging Face dataset viewer, `test` left out). It shows 10 of
the 12: Harsh had the two General Stories sets removed, so the lede
says "a selection" rather than a count. The proof strip's "12 open
datasets" and the home page's "12 datasets" count all of them. No
card carries a "Generated with Simula" badge any more (Harsh had the
Kimi K3 one removed); its description still mentions Simula.

The hero, hub and closer grounds are `sdStrata`: the Simula plate's
indigo cloth cut into the strata bleed from `/design.html`. Harsh
asked for the scroll-and-blur intro to stay, and cut the first draft's
dark "skipping synthetic data" band, text-heavy shortfall grid and
entry tabs; later the "Synthetic data" wordmark screen and the
coverage tree went too. "100B+" stands in for Pranav's "hundreds of billions of tokens";
the run figures are from the research log; the scatter and tree are
illustrations.

## Model optimization service (`/services/model-optimization`)

The third service page, built 2026-10-02. It shares the service pages'
pinned scroll hero and frosted closer and **nothing else, on purpose**:
Harsh found the first version too close to the guardrails page ("so
highly inspired that it starts looking identical"). Removed for that
reason: the frosted hero card with bar rows, the proof strip, the
"Our service" labels, two "Our research on…" sections, the paper cards,
the icon-node engagement flow, the icon-card cases grid and the
two-column FAQ. Keep new sections in forms the other two pages do not
use. He likes the research graphics (race, layer stack, retention,
cliff); keep those.

Green: `moStrata` (hero, closer), `moWash` (tinted bands) and `moDeep`
(the dark band) in `public/v2-backdrops.js`; page neutrals are sage,
the accent is `--leaf`, figures are teal as everywhere, and amber marks
only the knowledge cliff.

**The page sells; it does not teach.** Harsh found the second version
"very educational": it explained the problem and the techniques to
buyers who already know both. The cost-slope chart and the "what each
technique is" copy were cut for that. Do not add sections that explain
why inference is expensive or what a technique is. The ask is "Get a
baseline", in the hero, under the engagement stages ("Start with a
baseline", which Harsh asked for on 2026-10-02) and the closer; the
earlier mid-page ask bars and a "Give us the number" pledge panel stay
removed. **No tinted pills, chips or icon tiles on this page**: Harsh
said they read as AI-made, so facts are plain lines under a rule, the
released weights are underlined links and icons sit bare. Copy is short on
purpose (one or two short sentences per lede); he called a longer pass
"sloppy".

Sections, in the buyer's order: hero ("the squeeze": no card, an
isometric stack of plates inside a dashed wireframe of its original
size; the plates that go are outlined, slide out, and the rest drops;
the flat slab version was replaced at Harsh's request; it alternates Stable Diffusion
50 → 6 steps and Qwen3-8B 36 → 28 layers, with a large serif readout) → "Which number has to move?" (the cost-slope
chart, which Harsh asked to have back, beside four targets, each ending
in the result we can point to) → engagement (five stages as one flush
object, then the ask on the pine ground; the "What lands in your repo"
directory tree and the section lede were cut on 2026-10-15) → the
published runs as proof (one section, two numbered white "log" panels
with the race, the layer stack, the retention chart and the
perplexity-vs-MMLU verdicts) → the trade-off chart (dark, "You approve the trade before
anything ships") → methods, framed as when we use each → a
before/after table of six situations with its ask (moved below
methods on 2026-10-18; the FAQ went white so tinted bands still
alternate) → FAQ (was a dropdown accordion at Harsh's request; since
2026-12-20 every answer is open in two columns, the guardrails page's
layout, as on synthetic data and Simula) → closer.

Unconfirmed commercial claims, check with Harsh or Pranav before
launch: the baseline as the first step of every engagement (the
"Get a baseline" button).

**Every number is from the LCM-LoRA and LaCo research logs** in
`research/`. The slope chart, the technique diagrams and the trade-off
chart are illustrations. Quantization, recovery training and inference
engineering are offered but have no published log behind them;
recovery is the LaCo log's future work, so the page claims no recovery
result. "6 to 14 weeks" is the home page's engagement figure and "26
models" its hand count. Copy is scanned against the banlist; rescan
after edits.

**Review with Pranav (2026-10-14 and 15).**
Hero: headline "Optimizing models for production-grade high
performance." (`production-grade` held on one line). Cut: the mono
trust line, the "Scroll" cue (as on the other two service pages) and
the "Original size" tag over the figure. The hero's Qwen run is the
log's 28-layer cut, not the released 30-layer one: Pranav found
36 → 30 too small to show and did not want the deepest cut; its note
"71–87% of reasoning scores kept" is the 28-layer retention range.
The research section's LaCo panel follows it (2026-10-18): title,
facts (22.2% removed, 2.01× perplexity), the layer strip (eight
collapsed; the log names merged layers only for 30, so which eight is
illustrative) and the retention chart, which highlights 28 layers and
starts its axis at 25% (chance on MMLU) to zoom in. The released
weights stay `Qwen3-8B-LaCo-30L`, the only pruned model published.
**The page runs at `section { --shell: 1300px }`**, the synthetic
data page's width, so the readout's fixed 280px column holds every
note on one line (`nowrap`) and all section edges line up; below
1100px the figure hides.

Metrics: the cost chart's "Today" curve is red and bends upward,
"After optimization" is teal and flattens, both kept gentle (Pranav
had the first curves flattened by 20% and the gap widened). "What you
stop paying" sits upright in the upper left with a thin arrow into the
green wedge. Cost per request has a dollar icon; throughput took the
trend icon. Each shown proof uses → ("Qwen3-8B: 36 → 28 layers") and
links to its log with a small raised ↗ that lifts on hover and an
underline on hover only; throughput has no log, so no link. The cards
share subgrid rows so the dashed rules line up across each row.

Engagement: the ask card is on the pine ground (`hsl(158 34% 9%)`),
one sentence per line, with the button outlined in `--on-dark` and
filling with it on hover.

## About (`/about`)

Type-only, no backdrop: `ListHead` → "How we work" (four principles,
2×2 with rules, unnumbered because order does not matter; the copy is
lifted from the home page so the two never disagree) → "In numbers" (a
stat grid **computed at build** from the `research` and `posts`
collections: log count, post count, first year, author count; the
open-source count is the hardcoded pair Simula + PromptKeep) → "Who
writes here" (every author name from both collections with write-up
count and year span, as one flush grid) → two closer cards (contact,
careers).

There are no team photos, bios or titles in the repo and the page
invents none. Authors sign inconsistently across three years, so an
`ALIAS` map in the page frontmatter folds `Pranav` → `Pranav Patel`,
`Juhi` → `Juhi Singh` and the `Sonawale` typo → `Sonawane`; a bare
`Yash` (one 2024 post) is ambiguous and is left as written. Fix the
frontmatter in `content/` and the map can shrink.

## Structured data (JSON-LD)

Every page carries one `@graph`, rendered by `V2Layout` from
`src/utils/schema.ts` (PR from `seo/json-ld`, Nov 2026). Organization
(with the three services as an offer catalogue) and WebSite on every page;
posts and logs add BlogPosting / TechArticle, services a Service with its
offers and outputs, Simula a SoftwareApplication, `/research` the arXiv
papers as ScholarlyArticle.

The generated shell (ids, dates, authors, cover, breadcrumbs) comes from the
frontmatter. The hand-written part of every post and log is the `jsonld`
frontmatter block (README, *Structured data*): an abstract, topics, keywords,
citations and an FAQ. Pranav's rule (2026-11-27): the FAQ's last question is
always "How can Mercity help with <the post's task>?", answered in 2 to 4
sentences that say Mercity has done this work in the open and for clients
in production, without client names or invented numbers. Simula and the
service pages carry FAQs too, written in their page files and restating only
what the page shows. The home page has none, on the page or in its JSON-LD
(Pranav, 2026-12-20).

Every FAQ in the JSON-LD is shown on its page (PR #21, 2026-12): posts and
logs at the foot of `Article`, Simula and the services as two-column open
grids. Service FAQs answer as the service, for buyers (Pranav,
2026-12-20). `pnpm test` (after `pnpm build`) fails a post without the
block, and a page whose JSON-LD FAQ is not on the page.

## Contact (`/contact`)

Quiet, like About: `ListHead` with no eyebrow ("Tell us what you are
building.") → a band with the form beside two matching blocks on rules
("Prefer email?" and "Prefer to talk?", the second linking down to the
calendar). Every field has an example placeholder; what to put in a
message lives in the message placeholder, not a separate list. → a
tinted band with Calendly's inline widget, unframed since Calendly
draws its own card. The form is one flush bordered object, a cell per
field with mono labels; focus draws the nav's 1px indigo underline
along the field's bottom edge, and a field left invalid turns its
label amber. It posts `{ name, email, company, message }` to
`${PUBLIC_CONTACT_API_BASE_URL}/api/contact` (`backend/main.py`); the
local `.env` points that at production, so a test submit from dev
sends a real email. Stub `fetch` to test the states. Calendly's script
loads only when its band is within a screen of view. `ListHead`'s
`eyebrow` is optional now for this page; the others still pass one.

## Backdrop generators

`public/v2-backdrops.js`. Seeded, deterministic, drawn once on entering view
and redrawn on resize. Declared per canvas:

```html
<canvas data-backdrop="divergence" data-seed="6104" data-dpr="1.3"></canvas>
```

A variant switcher is supported but currently unused:

```html
<div data-backdrop-switch="#someCanvasId">
  <button data-variant="evalBars">Bad number</button>
</div>
```

**In use on `/`:**

| Generator | Where | What it says |
|---|---|---|
| `blurlight` | Hero ground | Blurred tints, dithered, grained. |
| `heroCurves` | Hero, full bleed | Five lines entering one edge and leaving the other, rising as they cross. Transparent, no ground, no grain; masked so the top of the hero stays clear. Coordinates are fractions of the hero's own height. |
| `sdTarget` | Synthetic data | Bars matched to a dashed target curve — generated to spec. |
| `archLoss` | Custom architecture | A training run with the checkpoints we kept. |
| `evalBars` | Evaluation | Benchmark bars with the bad one marked, not hidden. |
| `divergence` | Product teams | A bundle converging while one line departs — differentiation. |
| `structure` | Enterprises | Columns driven through every layer — structural integration. |
| `strata`, `isoline`, `contour` | Open-source cards | Ambient. |

**In use on `/open-source/simula`:**

| Generator | Where | What it says |
|---|---|---|
| `contourInk` + `data-animate` | Hero, full bleed | The `contour` map in black ink, live: fades in after the copy, flows fast, settles to a slow constant drift (`animateContour`). The home page's Research card keeps the static indigo `contour`. |

`plate` (the Simula repo's indigo cloth, wordmark on top) is on the
synthetic data page. `leafgrid` was the old Simula page's premise
figure and is now unused.

Also available, currently unused: `blurfield`, `convergence`, `facets`,
`curves`, `ridgeline`, `halftone`, `sdGap`, `sdCurriculum`, `sdFanout`,
`archReshape`, `archStack`, `archWiring`, `evalThreshold`, `evalScatter`,
`evalRegression`.

Two rules learned the hard way:

- A generator used **as an overlay** must not paint a ground or apply grain.
  Both draw a visible rectangle, and grain draws it even where the marks are
  invisible. `heroCurves` is the correct pattern: `clearRect`, strokes only.
- Generators should fill the frame they are given. Large internal insets make
  the art box look empty; 2–4% is the working range.

## Design lab (`/design.html`)

Standalone, no dependencies. Colour wheel and derivation, generated ramps with
live WCAG contrast, five type pairings in one specimen (Warm Technical is
selected), a calibration panel for size/weight/contrast, treatments (dither,
grain, blur) and the backdrop catalogue.

Contours use hand-rolled marching squares. `d3-contour` was tried and removed:
its UMD build needs `d3-array` as a peer, and without it every call throws
silently.

## Gotchas

- **Astro 7 (since 2026-10-02, from 5.17).** Needs Node 22.12+, on the
  server that builds production too. Markdown stays on the remark/rehype
  pipeline via `processor: unified({...})` from `@astrojs/markdown-remark`
  (Astro 7's default, Sätteri, would drop the math, highlighting, anchor
  and table plugins), and `compressHTML: true` keeps Astro 5's whitespace
  handling. `markdown.syntaxHighlight: false` keeps Shiki off: it ran
  ahead of `rehype-highlight` and painted every code block github-dark
  until 2026-11-10. The upgrade was checked by diffing every built page against
  the Astro 5 build: same pages, same text, same math and table markup.
- **Build into `dist/`, not another drive.** Astro 7 moves assets with a
  rename, so `pnpm build --outDir` pointing at a different volume (e.g.
  `/tmp` from this external drive) fails with `EXDEV`.

- **Stale HMR.** Rewriting a whole `.astro` file at once often leaves the
  browser holding the previous stylesheet — the page renders with old class
  names styled and new ones bare. It looks like broken CSS and is not. Verify
  with `curl localhost:4321/<route> | grep '<style'` before debugging; fix
  with a hard reload, and restart the dev server after wholesale rewrites.
- **`pkill -f "astro dev"` does not reliably kill the server.** It can leave a
  process holding 4321 so the "restarted" server quietly comes up on 4322 and
  the open tab keeps talking to the stale one. Kill by port
  (`lsof -ti :4321 | xargs kill -9`) and confirm the log says 4321.
- **`pnpm build` breaks a running dev server's Plotly.** The build
  invalidates Vite's optimized-deps cache, the dev server then answers the
  Plotly chunk with a 504, and every chart on the dense pretraining log
  shows "This chart could not load." The built site is fine. Restart the
  dev server after building.
- **SVG injected with `set:html` falls back to solid black** if its
  class styles are missing, which a stale dev stylesheet makes look
  like a bug (it happened to the skating chips). Put fill and stroke on
  the shapes as attributes too, with literal colours: `var()` does not
  work in SVG presentation attributes.
- **Files in `public/` are cached for a year.** nginx sends
  `Cache-Control: public, immutable` with a 1-year expiry for every
  `.js`, `.css` and image, and Cloudflare keeps that copy (we have no
  API token to purge it). Only `/_astro/` names are hashed, so a public
  file edited in place stays stale for visitors. `V2Layout` loads
  `/v2-backdrops.js?v=<hash of the file>` for this reason; the Simula
  hero's animation was missing in production until 2026-11-19 because
  the old script was cached. Give any other public file that changes in
  place a new name or the same kind of query string.
- **Our assets live on R2, not Webflow.** Since 2026-12-20 every image
  Webflow hosted for us (the last were 17 covers on `uploads-ssl.webflow.com`)
  and our own crowd-demo video, once on GitHub, are on
  `blog-cdn.mercity.ai/blog/<slug>/`. `tests/assets.test.mjs` fails on any
  Webflow URL in the sources or the build; `pnpm mirror:webflow` moves one
  that an import brings back. Other people's images and videos (papers,
  their repos) stay hotlinked on purpose. Do not test whether an R2 key
  exists with a GET on the public URL before uploading: Cloudflare caches
  the 404 for about three minutes. Use `HeadObject` or add a query string.
- **Astro inlines small stylesheets** into the HTML instead of emitting a
  `.css` chunk. Grepping only `dist/_astro/*.css` will make a page's CSS look
  missing when it is present.

## Still placeholder — the copy to-do list

The design is done; this is what the remaining work is about.

- **Numbers.** As of 2026-09-27 the numbers on `/` are real. "6–14 week
  engagements" is Pranav's figure. The open-source card counts ("12 datasets",
  "26 models") are the public repos under huggingface.co/Mercity, typed in by
  hand (the `test` dataset is left out), so update them when repos are added.
  The write-up count and first year are computed at build from the `posts`
  and `research` collections, as on `/about`.
- **Tooling.** Four cards. Simula and PromptKeep are real and link out
  (PromptKeep to github.com/Mercity-AI/promptkeep, since there is no
  `/open-source/promptkeep` page). Sieve and Anvil are invented and render as
  blurred "Coming soon" cards via `soon: true` in the `tooling` array — swap
  in a real tool by giving it an `href` and dropping `soon`. Assay was
  removed.
- **Section copy** in general has not had a final edit pass.
