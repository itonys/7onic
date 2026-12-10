# Changelog — 7onic CLI

All notable changes to the `7onic` CLI package will be documented in this file.

This project follows [Semantic Versioning](https://semver.org/).

## [0.1.35] — 2026-12-11

### 7onic

#### Fixed

- **`add input`, `add textarea`, `add select`, `add radio-group`, `add checkbox`, `add switch` and `add field` copy the `aria-required` fix:** inside a Field with `<FieldLabel required>` the control announces "required" (a single Checkbox / Switch too), and `<Select required>` / `<RadioGroup required>` keep the `aria-required` Radix sets.
- **`add chart` copies the series-color fix:** keys in Japanese or Korean get their config color when `fill` / `stroke` is left out.
- **`add tooltip` copies the Tooltip fix:** a `delayDuration` set on `TooltipProvider` now applies (the 200ms default moved from `Tooltip` to `TooltipProvider`).
- **The CLI guide (`llms-cli.txt`): example imports point at the files the CLI copies.** Since CLI 0.1.14 (v0.3.6) an example that used `FieldCharCount`, `CardAction`, `ModalBody`, `AlertModal`, `DrawerBody`, `TooltipArrow`, `PopoverArrow`, `PaginationItems`, `NavigationMenuContent`, `ChartArea` or `MetricCardDescription` imported its whole line from a file that does not exist (`@/components/ui/fieldcharcount`, `cardaction`, `paginationitems`, …) — 12 imports in 0.3.25. Each name now imports from its own file (`@/components/ui/field`, `card`, `pagination`, …). The guide's generator builds its name → file table from the component exports and stops on a name no component exports, and the release check (`verify:llms-examples`) checks every `@/components/ui/…` import against that file's exports; in the development repo, where the generator lives, it also fails when the guide is not regenerated.

#### Changed

- **`init --claude` installs the skill and agent without the spacing-role guidance.** `get_layout_pattern` no longer returns `spacingRoles` / `iconTextPairs`; the skill and the agent describe what it returns now (page padding, section / element / inline gaps, the 4/8/12 grid).
- **The CLI guide (`https://7onic.design/llms-cli.txt`) lists every docs prop** (regenerated from the full document: 525 props, corrected defaults, the `className` rule).

## [0.1.34] — 2026-12-09

### 7onic

#### Fixed

- **`add card` copies the CardContent top-padding fix.** A card that starts with CardContent, or has CardContent right below CardImage, no longer puts its first line against the top edge.

#### Changed

- **`init --claude` installs the updated skill and agent.** They tell the assistant to use `get_layout_pattern`'s `spacingRoles` and `iconTextPairs`, so elements of the same role get the same gap across a screen.

## [0.1.33] — 2026-12-08

### 7onic

#### Fixed

- **`add chart` copies the chart source with the series-color guard.** A series whose key is not a valid CSS name (`stats.visits`, `Page Views`) keeps the default color instead of disappearing.

#### Changed

- **`init --claude` installs the updated skill and agent.** They tell the assistant to pass files to `validate_code` as `path` (the server reads the whole file) instead of pasting a shortened copy.

## [0.1.32] — 2026-12-08

### 7onic

#### Fixed

- **`add chart` copies chart source whose series pick their `config` color.** `ChartBar` without `fill` rendered black bars; a series whose `dataKey` has a color in `<Chart config>` now uses `var(--color-<dataKey>)` when no `fill` / `stroke` is passed.

#### Changed

- **`init --claude` installs the updated skill and agent.** The agent says chart series go inside a recharts chart in a `'use client'` file. They describe the token-candidate path (a value the design needs that no token has is kept with a `ds-ignore` comment and reported) and sizes computed from data in `style`. CLI 0.1.32.

## [0.1.31] — 2026-11-27

### 7onic

#### Fixed

- **`add chart` copies source that compiles with recharts 3.0 to 3.6.** The outline shape typed its props with `BarShapeProps`, which recharts only exports from 3.7, so a project that already had an older recharts 3 failed type checking. The shape props now use a local type.
- **`add chart` warns when recharts 2.x is already installed.** Dependencies that are already in `package.json` are not upgraded, so an existing recharts 2 stays and the copied chart components (written for recharts 3) fail type checking. The CLI now says so and shows the upgrade command (`npm install recharts@^3`). It does not upgrade recharts by itself, so your own recharts 2 code keeps working until you choose to upgrade.

## [0.1.30] — 2026-11-27

### 7onic

#### Fixed

- **`add chart` copies source that compiles with recharts 3.11.** recharts 3.11.0 widened the `fill` prop of `Bar` and `Area` to a string or a gradient/pattern object, and the copied `chart.tsx` passed it straight to SVG color attributes, so `next build` failed with a type error. The registry source now turns `fill` into a color string first (same as `@7onic-ui/react`).

## [0.1.29] — 2026-11-11

### 7onic

#### Fixed

- **`add chat-input` copies the IME fix.** The registry source of ChatInputField ignores Enter while a Korean, Japanese or Chinese composition is in progress, so confirming the last character no longer sends the message early (same as `@7onic-ui/react`).

## [0.1.28] — 2026-11-10

### 7onic

#### Fixed

- **`add skeleton` and `add typing-indicator` copy the reduced-motion fixes.** The registry sources hide the Skeleton wave shimmer and stop the TypingIndicator dots under `prefers-reduced-motion: reduce` (same as `@7onic-ui/react` 0.3.19). The animations themselves are switched off by `@7onic-ui/tokens` 0.3.19 — update the tokens package too.

## [0.1.27] — 2026-11-06

### 7onic

#### Added

- **`add chat-message` and `add metric-card` copy the new label props.** The registry sources include `statusLabels` on ChatMessageFooter and `srLabel` on MetricCardTrend (same as `@7onic-ui/react`).

#### Fixed

- **`add dropdown` and `add avatar` copy the latest fixes.** A closing animation added to DropdownMenuContent with `className` now plays, and the soft red and orange AvatarFallback text reaches 4.5:1 contrast (same as `@7onic-ui/react`).

## [0.1.26] — 2026-11-06

### 7onic

#### Fixed

- **`add dropdown` and `add select` copy the focus fixes.** The registry sources return focus without scrolling the page after a keyboard close, and menu items no longer pick up a project-wide focus outline on hover (same as `@7onic-ui/react`).

## [0.1.25] — 2026-11-06

### 7onic

#### Fixed

- **`add` copies the accessibility fixes.** The registry sources include `closeLabel` on Alert, Drawer, Modal, Popover and Toast, focus return after a keyboard close on Dropdown and Select, and the focus ring on the selected Segmented item (same as `@7onic-ui/react`).

## [0.1.24] — 2026-11-03

### 7onic

#### Changed

- **`add` suggests restarting a running dev server.** After components are added, the CLI prints a one-line reminder: a dev server that is already running can miss the new files (Tailwind may skip classes used only in them, and a bundler can keep stale module paths after a dependency install).

## [0.1.23] — 2026-11-02

### 7onic

#### Fixed

- **`add button`, `add icon-button`, `add badge` and `add navigation-menu` copy the `asChild` fix.** The registry sources keep the component styles on your element with `asChild` (same as `@7onic-ui/react`).

## [0.1.22] — 2026-10-30

### 7onic

#### Fixed

- **`add breadcrumb` copies the Server Component fix.** The registry's Breadcrumb source collapses `maxItems` lists rendered from Server Components and lists whose items are wrapped in your own component (same as `@7onic-ui/react` 0.3.14).

## [0.1.21] — 2026-10-29

### 7onic

#### Fixed

- **`npx 7onic add breadcrumb` copies the working collapse.** The registry's Breadcrumb source now implements `maxItems` / `itemsBeforeCollapse` / `itemsAfterCollapse` (same as `@7onic-ui/react`). The Dropdown source drops a stale default-radius comment.

## [0.1.20] — 2026-10-29

### 7onic

#### Fixed

- Components copied by `add` include the Field and accessibility fixes from `@7onic-ui/react` (Checkbox / Switch ids inside a Field, RadioGroup / Select / Slider labelling, Pagination and NavigationMenu list structure). See the root CHANGELOG.

#### Changed

- `add slider` also installs `field`: Slider now reads the Field context to label itself.

## [0.1.19] — 2026-10-27

### 7onic

#### Fixed

- `add` suggests the right component for swapped-letter typos too (`selcet` → `select`, `tbas` → `tabs`, `popvoer` → `popover`). The bigram check missed these; an edit-distance fallback (with adjacent transpositions, at most 2 edits) now runs when it finds nothing. Unrelated names still get no suggestion.

## [0.1.18] — 2026-10-27

### 7onic

#### Fixed

- `add select`, `add dropdown` and `add chart` now copy the same fixes as `@7onic-ui/react`: Select and Dropdown content use the `z-popover` layer so they open above a Modal, Drawer or Popover instead of behind it, and chart tooltip rows keep `gap-4` between the label and the value.
- `add popover` and `add tabs` now copy the same fixes as `@7onic-ui/react`: PopoverContent stops at the space left in the viewport and scrolls inside, and TabsTrigger shows its focus ring only for keyboard navigation.

## [0.1.17] — 2026-10-22

### 7onic

#### Fixed

- Rebuilt with patched bundled dependencies. The CLI has no runtime dependencies — it bundles what it needs — and 0.1.16 embedded PostCSS 8.5.6, inside the range of recent PostCSS advisories (fixed in 8.5.23+). `init` uses PostCSS to wrap a top-level `*` reset in `@layer base` in your CSS. The bundle now embeds PostCSS 8.5.31. Running `init`, `add`, and `init --claude` against bare Next.js / Vite templates (Tailwind v3 and v4) produces the same files as 0.1.16. The one visible difference is part of the fix: when `init` rewrites a CSS file (Next.js + Tailwind v4 with a top-level `*` reset), a literal `</style>` inside a CSS string is now written as `\3c /style>` — the same character to CSS, but safe if the stylesheet is ever inlined into HTML.

## [0.1.16] — 2026-10-09

### 7onic

#### Added

- `init` Step 17: opt-in AI Kit install — writes the 7onic skills (`7onic-setup`, `7onic-design`) and the design agent into the project's `.claude/` directory. Interactive confirm by default (opt-in), `--claude` flag installs without asking, skipped under bare `--yes`. Idempotent: identical files untouched, differing files updated with a count summary. Payload embedded at build time from `ai-kit/` (self-contained offline, no network fetch).

## [0.1.15] — 2026-10-07

### 7onic

#### Fixed

- `dist/index.js` embedded `VERSION` constant was left at `0.1.13` when v0.1.14 shipped (dist rebuild missed) — `7onic --version` on the published 0.1.14 prints 0.1.13. Functionality unaffected. Rebuilt with the version correctly injected (this release).

## [0.1.14] — 2026-04-29

### 7onic

#### Changed

- **CLI page init steps simplified (11 → 6)** — The `npx 7onic init` documentation page now groups the 11 internal steps into 6 user-facing steps: (1) auto-detect framework / TypeScript / Tailwind, (2) auto-set Vite `@/` alias, (3) install base deps, (4) add token imports to CSS, (5) clean up boilerplate (`.bak` backup), (6) generate `cn()` utility and `7onic.json`. Identical behavior, clearer presentation.
- **lucide-react clarification in llms.txt** — Added explicit note that `lucide-react` is NOT a 7onic dependency (7onic uses inline SVG). Users who want lucide icons must install separately: `npm install lucide-react`. Added to `llms.txt`, `public/llms.txt`, `public/llms-full.txt`, `public/llms-cli.txt`, and the `generate-llms-cli.ts` generator.
- **`.bak` backup mentioned in init step 5** — Boilerplate cleanup step now notes that original files are preserved with `.bak` extension before modification.

---

## [0.1.13] — 2026-04-28

### 7onic

#### Fixed

- **`tokens/cli/sync.js` body baseline — Figma direct reference (SSOT)** — The CLI's bundled token sync generator (used by `npx 7onic init` to scaffold project CSS) now emits `html body { color: var(--color-text) }` directly instead of going through the `--foreground` alias (v0.1.12 carryover from `@7onic-ui/tokens@0.3.4`). Behaviorally identical (both resolve to the same color from `themes/light.css` / `themes/dark.css`), but Figma SSOT is honored without alias indirection. Synchronized with `@7onic-ui/tokens@0.3.5` — a user running `npx 7onic init` will now scaffold `variables.css` with the same direct `--color-text` reference that `@7onic-ui/tokens@0.3.5` itself ships with. See `@7onic-ui/tokens@0.3.5` changelog entry for the full reasoning, including why this matters for standalone `variables.css` imports (Tailwind v3 / no-Tailwind setups).

---

## [0.1.12] — 2026-04-27

### 7onic

#### Fixed

- **`ChatMessage` flat variant — explicit `text-foreground`** — Registry inlined source had old `getBubbleColors`: `variant="flat"` returned no text color class, causing text to inherit browser system color. Fixed to match `@7onic-ui/react@0.3.4`.

---

## [0.1.11] — 2026-04-23

### 7onic

#### Added

- **Vite template auto-cleanup** — `npx 7onic init` on a Vite project now detects and removes the `npm create vite` default CSS boilerplate from `src/index.css` and `src/App.css`. Up to 9 blocks from `index.css` (`:root` font/color/bg, `a`, `a:hover`, `body` flex-centering, `h1` 3.2em, `button` dark bg, `button:hover`, `button:focus`, `@media light`) and 8 blocks from `App.css` (`#root` max-width, `.logo` + spin animation, `.card`, `.read-the-docs`). Each file gets a `.bak` backup before changes. User confirmation prompt (`y/n`, default `y`) unless `--yes` flag.

#### Why

- Vite's default template ships with unlayered CSS (e.g., `button { background-color: #1a1a1a }`) that overrides Tailwind v4 layered utilities regardless of source order. This meant `<Button variant="primary">` rendered as Vite's dark gray instead of the token's teal, even after `npx 7onic init` configured imports correctly. CLI auto-cleanup makes Vite projects work out of the box — no manual edits required.

---

## [0.1.10] — 2026-04-23

### 7onic

#### Fixed

- **v3 init missing `@tailwind` directives (Critical)** — `CSS_V3_IMPORTS` constant was only injecting `@import '@7onic-ui/tokens/css/variables.css'` and theme files, but not the `@tailwind base; @tailwind components; @tailwind utilities;` directives that Tailwind v3 requires to generate any utility class. Result: `npx 7onic init --tailwind v3` produced a CSS file where no utilities rendered. Fixed by rewriting `CSS_V3_IMPORTS` to use the `@7onic-ui/tokens/css/all.css` bundle plus the three `@tailwind` directives.

#### Changed

- `CSS_V3_IMPORTS` now uses `all.css` bundle + `@tailwind base/components/utilities` (3 directives). The bundle includes `reset.css` framework baseline automatically.
- New constant `CSS_V3_TOKEN_ONLY` added for the injection path when the target file already contains `@tailwind` directives — prevents directive duplication.
- Init injection logic for v3 now detects existing `@tailwind utilities` presence via regex and switches between `CSS_V3_IMPORTS` (full) and `CSS_V3_TOKEN_ONLY` (token-only) accordingly.

#### Why

- Follows `@7onic-ui/tokens@0.3.1` rollout of framework compatibility. Users running `npx 7onic init` on a new Next.js 15 or Vite project now get zero-config framework compatibility automatically — no more silent light/dark breakage on Next.js, no centered-body on Vite, no missing utilities on v3.

---

## [0.1.9] — 2026-04-22

### 7onic

#### Changed

- `registry` — regenerated from the `@7onic-ui/react` v0.3.0 source refactor. All 40 component source files copied by `7onic add` now use Named exports only: zero `Object.assign` blocks, zero `namespace X {}` TypeScript merges, zero runtime `*Root` naming. Sub-components (`CardHeader`, `ModalContent`, `TabsList`, etc.) remain as individual Named exports, so `7onic add card` produces a shadcn-style transparent source file.
- Synced with `@7onic-ui/react` 0.3.0 Named-Primary migration.

---

## [0.1.8] — 2026-04-16

### 7onic

#### Fixed
- `registry` — add `outline-transparent` to Input/Textarea/Select (Tailwind v4 focus flash fix)
- `registry` — add `text-foreground` to Portal content containers: Dropdown, Select, Modal, Drawer, Popover (dark mode text color fix)

---

## [0.1.7] — 2026-04-16

### 7onic

#### Changed
- `registry` — updated `Pagination` component: `withControls`/`withEdges` props now auto-render Previous/Next and First/Last buttons when no `children` are provided (compound mode unchanged)

---

## [0.1.6] — 2026-04-15

### 7onic

#### Fixed
- `init` — auto-configure `@/` path alias for Vite projects: patches `tsconfig.app.json` (JSONC-safe) and `vite.config.ts` (adds `import path` + `resolve.alias`), installs `@types/node` as devDep

---

## [0.1.5] — 2026-04-15

### 7onic

#### Added
- `init` — auto-inject `@import "tailwindcss"` into CSS file for Tailwind v4 (skipped if already present)
- `add` — auto-inject `@source` directive for Tailwind v4 CSS (relative path from CSS entry to components dir)
- `smoke-test.sh` — release smoke test script: 3 environments (Next.js 15 + TW v4 / Vite + TW v4 / Vite + TW v3), 7 scenarios each (init → add → build)
- `npm run smoke` script + `prepublishOnly` auto-run

#### Fixed
- `init` — detect `@/` path alias in `tsconfig.app.json` (Vite split-tsconfig support)
- `init` — improved Vite-specific warning with both `tsconfig.app.json` and `vite.config.ts` guidance
- `install-deps` — add `--ignore-engines` flag for yarn compatibility

---

## [0.1.4] — 2026-04-11

### 7onic

#### Added
- `typing-indicator`, `quick-reply`, `chat-input`, `chat-message` — 4 AI components available via `7onic add`
- `chat-message` auto-installs `avatar` + `typing-indicator` as registry dependencies

#### Fixed
- `--version` now auto-reads from package.json (no more hardcoded version string)

---

## [0.1.3] — 2026-04-10

### 7onic

#### Added
- `--tailwind v3|v4` flag for `init` command — explicit Tailwind version selection in non-interactive mode
- Warning on invalid `--tailwind` value instead of silent fallback
- Full `--help` documentation for all `init` and `add` options

---

## [0.1.2] — 2026-04-10

### 7onic

#### Fixed
- `init` now installs `lucide-react` as base dependency
- `--version` flag now shows correct version (was hardcoded to 0.1.0)

#### Added
- Convenience aliases: `radio` → `radio-group`, `nav` → `navigation-menu`, `dropdown-menu` → `dropdown`

---

## [0.1.1] — 2026-04-10

### 7onic

#### Fixed
- `init` now installs `lucide-react` as base dependency

---

## [0.1.0] — 2026-04-09

### 7onic

#### Added
- **`npx 7onic init`** — project initialization (Tailwind v3/v4 detection, base deps, CSS token imports, cn() utility, 7onic.json)
- **`npx 7onic add <component...>`** — copy component source files with dependency resolution
- Topological dependency resolution (e.g., `add input` → input + field)
- button-group reverse dependency (e.g., `add button-group` → also adds button)
- Chart aliases (`pie-chart` → `chart`)
- `--all` flag with recharts opt-out prompt
- `--yes` / `--overwrite` flags for non-interactive usage
- Toast / Tooltip post-install setup hints
- Package manager auto-detection (npm/pnpm/yarn/bun)
- Typo suggestions for unknown component names
- `llms.txt` included in package (AI tool integration)
- JSON Schema for `7onic.json` at `https://7onic.design/schema/7onic.json`
