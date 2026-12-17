<h1 align="center"><a href="https://7onic.design">7onic Design System</a></h1>

<p align="center">
  <strong>Just take a look. Don't say I didn't warn you.</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@7onic-ui/react"><img src="https://img.shields.io/npm/v/@7onic-ui/react?color=37D8E6&label=react" alt="npm react" /></a>
  <a href="https://www.npmjs.com/package/@7onic-ui/tokens"><img src="https://img.shields.io/npm/v/@7onic-ui/tokens?color=37D8E6&label=tokens" alt="npm tokens" /></a>
  <a href="https://www.npmjs.com/package/7onic"><img src="https://img.shields.io/npm/v/7onic?color=37D8E6&label=cli" alt="npm cli" /></a>
  <a href="https://github.com/itonys/7onic/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a>
  <a href="https://7onic.design"><img src="https://img.shields.io/badge/docs-7onic.design-black" alt="Documentation" /></a>
</p>

<p align="center">
  Open-source React design system where design and code never drift.<br>
  Single source of truth from Figma tokens, designer-verified components on Radix UI.
</p>

---

## Why 7onic?

| | What | Why it matters |
|:---:|---|---|
| **🎯** | **Zero design-code drift** | Design and code from a single vision. No handoff, no drift — every component is pixel-verified against Figma. |
| **📦** | **One JSON, every format** | `figma-tokens.json` auto-generates CSS, Tailwind v3, Tailwind v4, JS/TS, and JSON — all in sync. |
| **🎨** | **Free Figma kit** | The starter kit on [Figma Community](https://www.figma.com/community/file/1715287560324694464/7onic-design-system-kit) ships 407 tokens and 10 components with Light and Dark examples. Change one color and the whole kit follows your brand. |
| **🧩** | **Editable source, full component set** | Copy component source into your project with the CLI and edit it freely, or install the package and override styles with `className`. Forms, overlays, charts, and AI chat components are included. |
| **⚡** | **npm, CLI, or MCP — three ways in** | `npm install` for packages, `npx 7onic add` for local copy, or `claude plugin install 7onic-design@7onic` so your AI agent can explore every token and component and run `validate_code` before a single file lands in your project. Same system, three workflows. |
| **🔀** | **Tailwind v3 and v4, both supported** | One token source generates a v3 preset and a v4 theme. Same token names and the same components on either version. |
| **🪄** | **Framework-aware setup** | Detects Next.js / Vite, TypeScript, and Tailwind — exits with a clear error if anything's missing. Auto-cleans Vite boilerplate (`.bak` backup), auto-wraps `*` reset in `@layer base` for Next.js + Tailwind v4. No Provider wrapper, no `globals.css` replacement. |
| **🎮** | **Built-in playground** | Interactive props editor + live code generation in docs. No Storybook setup needed. |
| **🌗** | **Dark mode, zero config** | Light/dark themes built into tokens. System preference detection out of the box. |
| **🔓** | **Framework-agnostic tokens** | Tokens ship as pure CSS variables. Use with Vue, Angular, Svelte, or vanilla CSS — no React required. |
| **🤖** | **AI-ready** | `llms.txt` for any AI tool, plus an MCP server that installs as a Claude Code plugin in one command (no `npm install`, ~3 MB). AI builds with design tokens, not hardcoded values, and `validate_code` rejects what docs alone can't prevent. Claude Code, Cursor, Copilot. |
| **🌏** | **CJK-first typography** | Type scale tuned for Japanese kanji, Korean hangul, and Latin — not an afterthought. |
| **🔐** | **Supply chain verified** | Cryptographically signed releases (npm provenance), automated vulnerability scanning in CI, reproducible builds. You can verify every package came from this exact GitHub commit — not a hijacked account. |
| **🧪** | **Tested the way you install it** | Release checks in CI install the packed package into a fresh project and run the CLI end to end (`init`, `add`, build) in Next.js and Vite projects on Tailwind v3 and v4. Every pull request also opens the docs in a real browser to check playground code and accessibility wiring. |
| **🔥** | **Actively maintained** | Released regularly since April 2026. Every change is recorded in the [changelog](https://7onic.design/changelog). |

---

## Get Started

**Option A — npm package**

```bash
npm install @7onic-ui/react @7onic-ui/tokens
```

Then add tokens to your CSS:

<details>
<summary><strong>Tailwind v4</strong></summary>

```css
/* app/globals.css — Next.js */
@import "tailwindcss";
@import '@7onic-ui/tokens/tailwind/v4.css';

@source "../node_modules/@7onic-ui/react/dist";
```

```css
/* src/index.css — Vite */
@import "tailwindcss";
@import '@7onic-ui/tokens/tailwind/v4.css';

@source "../node_modules/@7onic-ui/react/dist";
```
</details>

<details>
<summary><strong>Tailwind v3</strong></summary>

```css
@import '@7onic-ui/tokens/css/all.css';

@tailwind base;
@tailwind components;
@tailwind utilities;
```

```js
// tailwind.config.js — Next.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [
    require('@7onic-ui/tokens/tailwind/v3-preset'),
  ],
  content: [
    './node_modules/@7onic-ui/react/dist/**/*.{js,mjs}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
}
```

```js
// tailwind.config.js — Vite
/** @type {import('tailwindcss').Config} */
export default {
  presets: [
    require('@7onic-ui/tokens/tailwind/v3-preset'),
  ],
  content: [
    './node_modules/@7onic-ui/react/dist/**/*.{js,mjs}',
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
}
```
</details>

<details>
<summary><strong>CSS only (no Tailwind, no React)</strong></summary>

```css
@import '@7onic-ui/tokens/css/all.css';

.button {
  background: var(--color-primary);
  padding: var(--spacing-4);
  border-radius: var(--radius-md);
}
```
</details>

<br>

**Option B — CLI (local file copy)**

```bash
npx 7onic init   # detects framework, installs deps, configures CSS automatically
npx 7onic add button card input
```

<br>

**Use components:**

```tsx
import { Button, Card, CardHeader, CardTitle, CardContent } from '@7onic-ui/react'
import { Chart, type ChartConfig } from '@7onic-ui/react/chart'  // charts: separate entry

<Button variant="solid" color="primary">Get Started</Button>

<Card>
  <CardHeader>
    <CardTitle>Settings</CardTitle>
  </CardHeader>
  <CardContent>...</CardContent>
</Card>
```

---

## Components

| Category | Components | Count |
|----------|-----------|:-----:|
| **Forms** | Button, IconButton, ButtonGroup, Input, Textarea, Select, Dropdown, Checkbox, RadioGroup, Switch, Toggle, ToggleGroup, Segmented, Slider | 14 |
| **Data Display** | Avatar, Badge, Card, Table | 4 |
| **Charts** | BarChart, LineChart, AreaChart, PieChart, MetricCard | 5 |
| **Layout** | Tabs, Accordion, Divider | 3 |
| **Overlay** | Modal, Drawer, Tooltip, Popover | 4 |
| **Feedback** | Alert, Toast, Progress, Spinner, Skeleton | 5 |
| **Navigation** | Breadcrumb, NavigationMenu, Pagination | 3 |
| **AI** | TypingIndicator, QuickReply, ChatInput, ChatMessage | 4 |

**42 components** — all with CVA variants, controlled + uncontrolled modes, `forwardRef`, and **Named exports** (`CardHeader`, `ModalContent`, `TabsList`, ...). If you prefer dot-notation (`<Card.Header>`), drop in a Compound Recipe wrapper — opt-in, Client Components only.

---

## Design Tokens — 14 Categories

| Token | Values | Description |
|-------|--------|-------------|
| **Colors** | Semantic system | Brand, status, text, background, border |
| **Typography** | 11 sizes (11–72px) | CJK-optimized: `md`(14px) for UI, `base`(16px) for body |
| **Spacing** | 21 values (0–96px) | 2px steps (0–14px), 4px steps (16px+), 36px / 44px control heights |
| **Radius** | 9 values | `none` through `full` |
| **Shadows** | 6 primitives | `xs` through `xl` + `primary-glow` |
| **Duration** | 8 values | `instant` through `spin` |
| **Easing** | 5 functions | `linear` through `ease-in-out` |
| **Z-Index** | 13 layers | `0` through `toast`(3000) |
| **Icon Sizes** | 6 sizes (12–32px) | `2xs` through `xl` |
| **Opacity** | 21 values | 5% increments |
| **Animation** | 54 keyframes | Component enter/exit, spin, skeleton, progress |
| **Breakpoints** | 5 widths | `sm`(640) through `2xl`(1536) |
| **Border Width** | 5 values | `0`, `1`, `2`, `4`, `8` |
| **Scale** | 4 values | `50`, `75`, `95`, `pressed`(0.98) |

---

## Token Pipeline

```
figma-tokens.json                    ← SSOT (the only file you edit)
    │
    │  npx sync-tokens
    │
    ├── css/variables.css            ← CSS variables + framework baseline (html body reset)
    ├── css/themes/light.css         ← Light theme semantics
    ├── css/themes/dark.css          ← Dark theme semantics
    ├── css/all.css                  ← All-in-one bundle
    ├── tailwind/v3-preset.js        ← Tailwind v3 preset
    ├── tailwind/v4-theme.css        ← Tailwind v4 theme
    ├── tailwind/v4.css              ← Tailwind v4 bundle
    ├── js/index.js + .mjs           ← JavaScript / ESM
    ├── types/index.d.ts             ← TypeScript definitions
    └── json/tokens.json             ← Flat JSON
```

Breaking changes are auto-detected with diff visualization. Backward-compatible aliases generated automatically.

<details>
<summary><strong>Package structure</strong></summary>

### `@7onic-ui/react`

| File | Format | Description |
|------|--------|-------------|
| `dist/index.js` | CJS | CommonJS for Node.js / require() |
| `dist/index.mjs` | ESM | ES Modules for bundlers / import |
| `dist/index.d.ts` | Types | TypeScript definitions |
| `dist/chart.js` | CJS | Chart components (separate entry — `@7onic-ui/react/chart`) |
| `dist/chart.mjs` | ESM | Chart components ESM |
| `dist/chart.d.ts` | Types | Chart TypeScript definitions |
| `llms.txt` | Text | AI integration rules (llms.txt standard) |

### `@7onic-ui/tokens`

| File | Description |
|------|-------------|
| `css/all.css` | All-in-one bundle (variables + light + dark) |
| `css/variables.css` | Primitive tokens + framework baseline (`html body` reset) |
| `css/themes/light.css` | Light theme semantics |
| `css/themes/dark.css` | Dark theme semantics |
| `tailwind/v4.css` | All-in-one Tailwind v4 |
| `tailwind/v3-preset.js` | Tailwind v3 preset |
| `tailwind/v4-theme.css` | Tailwind v4 theme definitions |
| `js/index.js` | CJS export |
| `js/index.mjs` | ESM export |
| `types/index.d.ts` | TypeScript definitions |
| `json/tokens.json` | Flat JSON for custom tooling |
| `cli/sync.js` | `npx sync-tokens` CLI |
| `figma-tokens.json` | SSOT — the only file you edit |
| `llms.txt` | AI integration rules for tokens |

### `7onic` (CLI)

| File | Description |
|------|-------------|
| `dist/index.js` | Self-contained CLI bundle |
| `llms.txt` | AI integration — CLI command reference |

</details>

---

## Figma Kit

The free **7onic Design System Kit** is on [Figma Community](https://www.figma.com/community/file/1715287560324694464/7onic-design-system-kit) (CC BY 4.0).

- **407 design tokens** set up as Figma variables
- **10 components** — Button, Input, Textarea, Select, Checkbox, Switch, Avatar, Badge, Card, Alert
- **Light and Dark** examples side by side

Open your copy, go to Variables → `primitive` → `color` → `primary` → `600`, and type your brand color. The demo updates right away, no plugin needed.

**7onic Token Studio** (coming soon) is a Figma plugin that exports all 407 tokens, including your custom colors, as `figma-tokens.json`. Drop the file into your project and run `npx sync-tokens`.

Guide: [7onic.design/design-tokens/figma](https://7onic.design/design-tokens/figma)

---

## AI Integration

7onic ships with `llms.txt` — an open standard that lets AI tools build with design tokens instead of hardcoded values.

```
# In CLAUDE.md, .cursor/rules, or copilot-instructions.md
Rules: node_modules/@7onic-ui/react/llms.txt
```

Once loaded, AI automatically uses `bg-primary` instead of `bg-blue-500`, spacing tokens instead of arbitrary pixels, and skips unnecessary `dark:` prefixes.

Works with Claude Code, Cursor, GitHub Copilot, ChatGPT, and any AI tool that reads text files.

### MCP Server

For agents that speak MCP, 7onic also ships a stdio server: token search, the full
component catalog, layout recipes, and `validate_code` rule checking — with queries
and violation messages in English, Japanese, and Korean. On Claude Code it installs
as a plugin in one command (no `npm install`, ~3 MB):

```bash
claude plugin marketplace add itonys/7onic && claude plugin install 7onic-design@7onic
```

Other MCP clients: clone this repo and point your MCP config at `mcp/dist/index.js`
(the bundle is committed — nothing to build).

### AI Kit — skills & agent

The plugin also ships two Claude Code skills and an agent on top of the MCP server:
`/7onic-setup` (project detection, token CSS wiring, idempotent health check),
`/7onic-design` (guided build workflow — discovery → tokens → layout → a mandatory
`validate_code` loop), and `7onic-design-agent` for delegated page/component builds.
Not on the plugin? Get the same kit via `npx 7onic init --claude` (writes them into
your project's `.claude/`) or copy the files from
[7onic.design/components/mcp](https://7onic.design/components/mcp#ai-kit).

**Setup guides**: [Tokens](https://7onic.design/design-tokens/ai) · [Components](https://7onic.design/components/ai) · [MCP Server & AI Kit](https://7onic.design/components/mcp)

---

## Tech Stack

| Category | Technology |
|---|---|
| **Styling** | Tailwind CSS v3 / v4 + CSS Variables |
| **Primitives** | Radix UI |
| **Charts** | Recharts |
| **Variants** | class-variance-authority (CVA) |

---

## Roadmap

- [x] Design token system (14 categories, 54 animations)
- [x] Token sync script with breaking change detection
- [x] Tailwind v3/v4 dual preset + RGB channel opacity support
- [x] Light/dark theme with OS auto-detection
- [x] 42 components with Named exports (Compound Recipe available for opt-in dot-notation)
- [x] Documentation site with interactive playgrounds
- [x] Chart components included (Bar, Line, Area, Pie, MetricCard)
- [x] Automated doc verification (8 checks, AST-powered, blocks publish on error)
- [x] Automated component verification (7 checks — hardcoded colors, tokens, dark mode, dead code)
- [x] Multilingual documentation — English, Japanese, Korean (powered by next-intl)
- [x] npm package distribution — `@7onic-ui/react` + `@7onic-ui/tokens` v0.3.26
- [x] AI integration — `llms.txt` standard, setup guides for Claude Code / Cursor / Copilot / ChatGPT
- [x] MCP server — token search, component catalog, layout recipes, `validate_code` rule checking (en/ja/ko), Claude Code plugin one-command install
- [x] AI Kit — `/7onic-setup` + `/7onic-design` skills and a design agent (plugin, `npx 7onic init --claude`, or manual copy)
- [x] `npx 7onic add` CLI (shadcn-style) — source copy with dependency resolution
- [x] `npx 7onic init` full workflow — framework/TS/Tailwind detection (abort if missing), Vite `@/` alias auto-configure, base deps install, CSS token import, Vite boilerplate cleanup (`.bak` backup), Next.js+v4 `*` reset auto-wrap, `cn()` + `7onic.json` generation
- [x] Technical blog — [blog.7onic.design](https://blog.7onic.design) ("Design to Code" series)
- [x] Supply chain security — cryptographically signed releases (npm provenance), automated vulnerability scanning on every build, reproducible installs. Protection against npm package hijacking attacks (like the 2026 axios incident)
- [ ] Theme Customizer — live palette preview + CSS variable export
- [x] Figma UI Kit — free starter kit on [Figma Community](https://www.figma.com/community/file/1715287560324694464/7onic-design-system-kit) (407 tokens, 10 components, Light and Dark)
- [ ] Dashboard / landing templates

---

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a PR.

> 7onic is a solo project — your star or kind word genuinely helps. ⭐

---

## License

MIT

---

<p align="center">
  <strong>One JSON, every format — from Figma to production.</strong><br>
  Independently built.<br>
  <sub>Last updated: 2026-12-11 (v0.3.26)</sub>
</p>
