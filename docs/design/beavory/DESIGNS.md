# Beavory · Web Design Guidelines

Beavory is a TypeScript framework for building AI agents with a small core and a set of plugins. The homepage should make it easy to understand what Beavory does and where to start. The documentation should help developers find an API, read an explanation, and copy a working example.

The site uses assets from `public/` and `app/favicon.ico`. The other logo variants, PNG icons, color references and previews live alongside this document.

## 1. Paddle logo

Keep the beaver’s body and tail as two separate shapes within the original SVG viewBox of `0 0 64 64`. Use **Construction Yellow #FFCC00** on **Graphite #111418**. Render the lowercase name `beavory` as HTML text next to the symbol so the name stays legible at small sizes.

| Placement | File in the brand kit | Suggested size |
| --- | --- | --- |
| Navigation and footer in both themes | `public/logo/beavory-paddle-yellow.svg` | 32 × 32 px |
| GitHub or npm avatar | `logo/beavory-paddle-graphite.png` | 1024 × 1024 px |
| Browser tab | `public/icons/favicon.svg` and `app/favicon.ico` | Test at 16 and 32 px |

Leave 8 px between the symbol and the name. Preserve the proportions and the gap between the tail and body. Keep the logo free of outlines, gradients, shadows, and blur. Use `alt=""` when the same link already contains the brand name. Use `alt="Beavory"` when the symbol is the only content of the link.

## 2. Color tokens

Reserve yellow for the logo and the primary action in each group. Use neutral surfaces elsewhere. Underline links in long articles so readers can distinguish them from highlighted code.

The variables below come from `public/web/beavory.css`. Set `data-theme="dark"` or `data-theme="light"` on the `html` element to select a theme. Omit the attribute to follow the device preference.

| Role | CSS variable | Dark | Light |
| --- | --- | --- | --- |
| Logo and primary button | `--bv-brand` | `#FFCC00` | `#FFCC00` |
| Text and icons on yellow | `--bv-on-brand` | `#111418` | `#111418` |
| Primary button on hover | `--bv-brand-hover` | `#FFD629` | `#FFD629` |
| Primary button when pressed | `--bv-brand-pressed` | `#E6B300` | `#E6B300` |
| Page background | `--bv-bg` | `#111418` | `#F6F7F9` |
| Cards and navigation tint | `--bv-surface` | `#1C2127` | `#FFFFFF` |
| Secondary surfaces and selected items | `--bv-raised` | `#272E36` | `#EBEDF0` |
| Dividers | `--bv-border` | `#38424D` | `#D9DDE2` |
| Input borders | `--bv-border-strong` | `#9CA6B2` | `#737E8B` |
| Primary text | `--bv-text` | `#F6F7F9` | `#111418` |
| Secondary text | `--bv-muted` | `#BEC5CD` | `#535E6B` |
| Subtle accent background | `--bv-brand-soft` | `#382600` | `#FFFBE6` |
| Accent text | `--bv-brand-text` | `#FFCC00` | `#805800` |
| Keyboard focus ring | `--bv-focus` | `#FFD629` | `#805800` |
| Inline links | `--bv-link` | `#67DECE` | `#006B65` |
| Success | `--bv-success` | `#7BDBA2` | `#14723F` |
| Warning | `--bv-warning` | `#FFB66B` | `#915000` |
| Error | `--bv-danger` | `#FF8A96` | `#B42335` |
| Information | `--bv-info` | `#91BCFF` | `#235ABA` |
| Code block background | `--bv-code` | `#0B0D10` | `#111418` |
| Code text | `--bv-code-text` | `#F6F7F9` | `#F6F7F9` |
| Keywords | `--bv-code-key` | `#FFD629` | `#FFD629` |
| Values | `--bv-code-value` | `#67DECE` | `#67DECE` |

Graphite text on yellow has a contrast ratio of 12.2∶1. White text on yellow reaches only 1.5∶1. On light surfaces, use `--bv-brand-text` for emphasis and `--bv-brand` for primary button backgrounds. Pair `--bv-warning` with a visible “Warning” label so users can distinguish alerts from primary actions.

## 3. Typography and layout

Use these values as starting points. The kit provides color variables. Load the preferred fonts in your project or use system fallbacks.

| Element | Preferred font | Size / line height | Weight |
| --- | --- | --- | --- |
| Brand name | Manrope | 24 px / 28 px | 700 |
| Homepage headline | Inter | 36–64 px / 1.08 | 700 |
| Documentation title | Inter | 32 px / 40 px | 700 |
| Section heading | Inter | 24 px / 32 px | 600 |
| Body text | Inter | 16 px / 26 px | 400 |
| Navigation and buttons | Inter | 14 px / 20 px | 600 |
| Source code | ui-monospace | 14 px / 22 px | 400 |

- **Spacing** — Use increments of 4, 8, 12, 16, 24, 32, 48, and 64 px. Allow 16 px side margins on phones and 32 px on wide screens.
- **Homepage** — Limit content to 1200 px. Place the logo on the left and the Docs and API links on the right. Below the headline, pair a yellow “Get started” button with a “View plugins” link. Keep the first TypeScript example close to the introduction.
- **Documentation** — Limit prose to 72ch. On wide screens, allow 240 px for left navigation and 200 px for the table of contents on the right. Below 1100 px, move the table of contents above the article. Below 768 px, collapse the documentation sidebar into a menu.
- **Code blocks** — Use a dark background in both themes, a 12 px corner radius, and 16 px padding. Allow long lines to scroll inside the block. Change the copy button label to “Copied” only after the copy succeeds.

## 4. Fixed glass navbar

Keep the navbar pinned to the top of the viewport at all times. As the page scrolls, headings, code blocks, and images should remain faintly visible through the glass. Keep the logo, labels, and controls sharp and fully opaque. The bar stays visible when scrolling in either direction.

| Property | Starting value | Purpose |
| --- | --- | --- |
| Height | 68 px on desktop, 60 px below 768 px | Leave room for a 44 px control |
| Tint | 72% of `--bv-surface` with 28% transparency | Let the page show through in both themes |
| Backdrop blur | 16 px | Soften text passing behind the bar |
| Bottom edge | 1 px solid `--bv-border` | Separate the navbar from page content |
| Scroll offset | Navbar height, plus 12 px for article headings | Keep linked sections and headings visible |

Apply transparency to the background alone. Setting `opacity` on the entire header would also fade its contents. Use `backdrop-filter` to blur the page behind the header. Keep the solid surface fallback for unsupported browsers and users who prefer reduced transparency or stronger contrast.

## 5. Product navigation, home and Framework

Keep the floating glass navbar. After the logo, show Product, Plugins, Docs, GitHub ↗ and the theme switch. Product opens a list of links with short descriptions. Use the same entries from `lib/products.ts` for the footer’s Product group. The only current entry is Framework, “Build AI agents in TypeScript.” at `/framework`. Close the menu on navigation, outside click, focus leaving or Escape. Escape returns focus to Product.

### Home (/)

Lead with the work a team needs done. Use the 1200 px container for five sections followed by the footer. Make every section on Home and Framework at least as tall as the viewport **minus the full navbar height**, padding included, so the next section never shows at the bottom of the current one. Center the content in that space. When space is tight, reduce decorative space first, then shorten the content. On phones, let a section grow instead of clipping text. Keep the navigation clear of anchor targets and allow natural page scrolling.

| Section | Content and composition |
| --- | --- |
| Overview (`#overview`) | Pair “AI agents that finish the job.” with a static example refund record showing the action and actor at each step. Lead to “See what it can do” and “Explore the framework”. |
| The work (`#work`) | Give Answer, Decide, Act, Coordinate and Produce a full row each. Explain each kind of work, give jobs from several teams and link the whole row to the relevant guide. |
| Follow one job (`#workflows`) | Use four industry tabs and a compact, read-only React Flow diagram. The example plays by itself while it is on screen, then moves to the next industry. Picking a tab repeats that industry. Show the actor and step description beside a small Pause button, and start paused when the visitor prefers reduced motion. Fit the section comfortably below the navbar at 1440 × 900. |
| Why Beavory (`#why`) | Pair the reliability heading with four questions, answers and guide links. Follow with a quiet strip about hosting, storage, model choice and the license. Explain where text sent to a provider goes. |
| Start (`#start`) | Number the three steps from choosing a repeating job to widening it. Finish with Get started and Explore the framework. |

Only online retail shows an outage. After the €84 refund, the example shows a server crash, then “Back online”. The refund remains marked Saved and the same run continues to the reply. Finance, logistics and software show the preparation, the person’s decision and the result without interruption.

Keep the explorer height stable as jobs and steps change. Show parallel checks side by side on phones and stacked on wide screens. Run the flow from top to bottom below 768 px and left to right otherwise. Keep labels at least 13 px, distinguish states with text and icons, and reserve yellow for the logo, primary actions and active step. Keep the attribution visible. Provide all four ordered step lists in the static HTML and hide the inert canvas from assistive technology.

### Framework (/framework)

Open with “Small core. Modular agents.”, the Node.js introduction and a short, copyable TypeScript example that runs one agent and prints its answer. Keep tools and other features in the docs. Link to agents, saved conversations, fixed workflows and the HTTP server. Follow with Architecture, Observability, Plugins and Resources. Mention the early 0.x API in Resources. Use sentence case without numbered section labels.

## 6. Implementation example

Serve `web/` and `logo/` from the site root and adjust the example URLs to match the project. Put the stylesheet link in the document head and the header directly inside the body. The example uses one action to keep the navigation on a single line. On the homepage, wrap the main sections in a single `main` element with the `bv-homepage` class. Link to section IDs so the section starts just below the navbar.

```html
<link rel="stylesheet" href="/web/beavory.css">

<header class="bv-nav">
  <nav class="bv-nav-inner" aria-label="Main">
    <a class="bv-home" href="/" aria-label="Beavory home">
      <img src="/logo/beavory-paddle-yellow.svg" width="32" height="32" alt="">
      <span>beavory</span>
    </a>
    <a class="bv-primary" href="/docs">Get started</a>
  </nav>
</header>

<main class="bv-homepage">
  <section id="overview" aria-labelledby="overview-title">
    <div class="bv-section-inner">
      <h1 id="overview-title">Build TypeScript agents with a small core.</h1>
      <p>Add the capabilities you need with plugins.</p>
      <a href="/plugins">View plugins</a>
    </div>
  </section>
  <section id="architecture" aria-labelledby="architecture-title">
    <div class="bv-section-inner">
      <h2 id="architecture-title">How the core and plugins work together</h2>
      <p>The core runs the agent. Plugins extend what it can do.</p>
      <a href="/docs/controller">Explore the architecture</a>
    </div>
  </section>
</main>
```

```css
:root {
  --bv-nav-height: 68px;
  --bv-nav-offset: calc(var(--bv-nav-height) + env(safe-area-inset-top, 0px));
  scroll-padding-top: var(--bv-nav-offset);
}

@media (max-width: 767px) {
  :root { --bv-nav-height: 60px; }
}

body {
  margin: 0;
  padding-top: var(--bv-nav-offset);
  background: var(--bv-bg);
  color: var(--bv-text);
  font: 1rem/1.625 Inter, system-ui, sans-serif;
}

article :is(h1, h2, h3, h4, h5, h6)[id] {
  scroll-margin-top: 12px;
}

.bv-homepage > section {
  box-sizing: border-box;
  min-height: calc(100vh - var(--bv-nav-offset));
  min-height: calc(100dvh - var(--bv-nav-offset));
  display: grid;
  align-content: center;
  padding: clamp(16px, 4vh, 48px) clamp(16px, 4vw, 32px);
}

.bv-section-inner {
  width: min(100%, 1200px);
  min-width: 0;
  margin-inline: auto;
  display: grid;
  justify-items: start;
  gap: clamp(12px, 2vh, 24px);
}

.bv-section-inner > * { margin: 0; }
.bv-section-inner a { color: var(--bv-link); text-decoration: underline; }

@media (max-height: 650px) {
  .bv-homepage > section { padding-block: 12px; }
  .bv-section-inner { gap: 12px; }
}

.bv-nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  box-sizing: border-box;
  height: var(--bv-nav-offset);
  padding-top: env(safe-area-inset-top, 0px);
  background-color: var(--bv-surface);
  border-bottom: 1px solid var(--bv-border);
}

@supports (background-color: color-mix(in srgb, white 72%, transparent)) and
          ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .bv-nav {
    background-color: color-mix(in srgb, var(--bv-surface) 72%, transparent);
    -webkit-backdrop-filter: blur(16px);
    backdrop-filter: blur(16px);
  }
}

@media (prefers-reduced-transparency: reduce), (prefers-contrast: more),
       (forced-colors: active) {
  .bv-nav {
    background-color: var(--bv-surface);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}

.bv-nav-inner, .bv-home, .bv-primary {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bv-nav-inner {
  height: 100%;
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: clamp(16px, 4vw, 32px);
  justify-content: space-between;
  white-space: nowrap;
}

.bv-home {
  min-height: 44px;
  color: var(--bv-text);
  font: 700 1.5rem/1.17 Manrope, system-ui, sans-serif;
  letter-spacing: -0.04em;
  text-decoration: none;
}

@media (max-width: 359px) {
  .bv-home span { display: none; }
}

.bv-primary {
  box-sizing: border-box;
  min-height: 44px;
  padding: 10px 16px;
  border: 1px solid var(--bv-on-brand);
  border-radius: 8px;
  background: var(--bv-brand);
  color: var(--bv-on-brand);
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
}

.bv-primary:hover { background: var(--bv-brand-hover); }
.bv-primary:active { background: var(--bv-brand-pressed); }

:focus-visible {
  outline: 3px solid var(--bv-focus);
  outline-offset: 3px;
}

article a { color: var(--bv-link); text-decoration: underline; }
pre {
  box-sizing: border-box;
  max-width: 100%;
  overflow-x: auto;
  padding: 16px;
  border-radius: 12px;
  background: var(--bv-code);
  color: var(--bv-code-text);
  font: 0.875rem/1.57 ui-monospace, monospace;
}
```

The example assumes the document handles scrolling. If the article scrolls inside a separate container, apply the scroll padding to that container. Reserve the navbar height only once so the first heading starts below the glass without an extra gap.

The homepage uses `100dvh` to follow the visible browser height as mobile browser controls appear or disappear. The earlier `100vh` declaration is a fallback. The minimum height gives each section room to grow when needed. Check the final copy, images, and code samples together to confirm that they fit.

## 7. Pre-release checklist

- [ ] At 1440 × 900, 1366 × 768, and 390 × 844, open each homepage section by its ID. Confirm that the heading, content, and action fit below the navbar at default zoom. If an action falls below the fold, shorten or split the section.
- [ ] Test a short landscape viewport and 200% zoom. Confirm that text remains accessible and the page scrolls naturally without nested vertical scrollbars.
- [ ] Check light mode, dark mode, and the device preference.
- [ ] Inspect the logo at 16 and 32 px. The gap between the tail and body should remain visible.
- [ ] Test at 320, 768, and 1440 px. Long lines of code should scroll inside their own blocks.
- [ ] Scroll a bright image and a dark code block under the navbar. Check that the bar stays fixed, the content behind it remains visible, and the controls stay legible.
- [ ] Open a link to a section heading. Check that the navbar leaves the heading visible. Repeat with keyboard navigation and test the copy button.
- [ ] Verify that the navbar uses a solid background when transparency is reduced or backdrop blur is unavailable.
- [ ] Label error, warning, and success states. Check Vietnamese diacritics in headings and buttons.
- [ ] Review `web/contrast.csv` for solid color pairs. Test the glass against actual page content separately. Aim for at least 4.5∶1 for normal text and 3∶1 for control boundaries and focus rings.

Open `index.html` in the kit to copy color values and CSS variables. See `preview/beavory-web-colors.png` and `preview/beavory-palette.png` for color references. The example above defines the fixed glass navbar and homepage section sizing.
