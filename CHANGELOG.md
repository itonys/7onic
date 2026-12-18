# Changelog

All notable changes to this project will be documented in this file.

This project follows [Semantic Versioning](https://semver.org/) and uses synchronized versioning across `@7onic-ui/react` and `@7onic-ui/tokens`.

---

## [Unreleased]

### @7onic-ui/react

#### Changed

- **The published `engines` (`node >=18`) is written by the release job.** Nothing changes for installs from npm: the package still declares `node >=18`. The repository's root `package.json` no longer carries `engines`, because the docs site is built from the same file and an open range there moved the site to the newest Node.js major on its own. The release job writes the value before the release checks, and the checks fail if the packed package does not declare exactly that value.

---

## [0.3.26] — 2026-12-11

### @7onic-ui/tokens

#### Added

- **Spacing `9` (36px) and `11` (44px).** The control heights the components already use (`h-9` = Button md / Input xs, `h-11` = Input / Select default) are now tokens: `--spacing-9`, `--spacing-11`, `h-9`, `min-h-11`, … The scale is 0–14px in 2px steps and 16px and up in 4px steps; 9 and 11 are the two control heights outside it.

#### Fixed

- **Tailwind v4: `rounded-base` now exists.** The v4 theme registered the 4px radius only as `--radius-DEFAULT`, so `rounded-base` — the class the docs and llms name, and the one the v3 preset has — produced no CSS under v4. The theme now also carries `--radius-base`; `--radius-DEFAULT` stays.
- **Easing classes resolve to the tokens under both Tailwind versions.** The docs and the components write `ease-in` / `ease-out` / `ease-in-out`; llms and the MCP named `ease-ease-in` / `ease-ease-out` / `ease-ease-in-out`. Under v3 the short names fell back to Tailwind's default curves, and under v4 the long names produced no CSS. The v3 preset now registers `in` / `out` / `in-out` and the v4 theme registers `--ease-ease`, `--ease-ease-in`, `--ease-ease-out`, `--ease-ease-in-out`, so all eight names give the token value in both. **Visible change on Tailwind v3:** `ease-in`, `ease-out` and `ease-in-out` (components included) now use the token curves — the CSS keywords — as v4 already did; a bare `transition` is unchanged.
- **The usage comment in `tailwind/v3-preset.js` names the real path.** It said `require('@7onic-ui/react/tailwind-preset')`, which the react package does not export; the preset is `@7onic-ui/tokens/tailwind/v3-preset`.

### @7onic-ui/react

#### Fixed

- **llms: prop tables match the docs site.** Compared every docs PropsTable with its llms table: Input lists `disabled` (follows the parent Field when not set), `placeholder` and `type`; Field `error` defaults to `false`; ChartPie `innerRadius` defaults to `0 (pie) / 60 (donut)`; required props (`ToggleGroup` `type`, `Chart` `config`) show `—` with "Required." in the description, as on the docs site; the Alert `icon`, Breadcrumb `separator`, MetricCardTrend `srLabel` and NavigationMenu `collapsedWidth` defaults use the docs site wording. The docs NavigationMenu page shows the `NavigationMenuIndicator` props table, which was defined but never rendered.
- **Field: `aria-required` on the control.** Inside a Field, `<FieldLabel required>` now sets `aria-required` on its Input, Textarea, Select, RadioGroup, or a single Checkbox / Switch, and hides the `*` from screen readers while that control carries `aria-required`, so "required" is announced once. Both are set when the page hydrates, so the server HTML (before JavaScript runs) keeps the `*` readable. Checkboxes or switches with their own `label`, and a control given its own `id` (FieldLabel does not point at it), keep the `*` readable and get no `aria-required`. The `*` looks the same.
- **Chart: series keys in Japanese or Korean get their config color.** ChartBar / ChartLine / ChartArea skipped the automatic color for any key outside letters, digits, `_` and `-`, so a key such as `売上` rendered a black bar. CSS custom property names accept non-ASCII characters (measured in a browser), so only keys with ASCII punctuation or a space (`stats.visits`, `Page Views`) still need an explicit `fill` / `stroke`.
- **Docs and llms: `PaginationItems` takes no props.** Since it renders its `<li>` items straight into the list, `className` and `ref` on it have nothing to attach to; the docs Tips and llms now say to put `className` on `PaginationContent`.
- **Docs: the Popover page says where layout classes go.** PopoverContent wraps its children in an inner scroll area, so `flex`, `grid`, `gap-*` and `space-y-*` on PopoverContent do not reach them. The changelog and llms said so; the docs page now says it too (Tips), and llms names `space-y-*` as well.
- **Docs and llms: per-toast and per-tooltip defaults that come from the parent.** `toast()` options `duration` and `closeButton`, and Tooltip's `disableHoverableContent`, were listed with fixed defaults (`4000`, `false`, `false`). Left unset they take the value of the Toaster / TooltipProvider, so a `<Toaster duration={8000} />` makes every toast 8000ms; the tables now say so.
- **MCP `validate_code`: classes the whitelist allows are no longer errors.** `group`, `peer`, `animate-pulse`, `animate-bounce` (named in the whitelist), structural classes with no token value (`flex-shrink-*`, `flex-grow-*`, `border-dashed` and the other border styles, `border-collapse`, `tabular-nums` and the other number styles, `auto-cols-*`, `auto-rows-*`), and the prefixes `group-data-[…]:`, `peer-data-[…]:`, `group-aria-[…]:` and arbitrary variants such as `[&>button]:` were reported as `not-in-whitelist`. The important marker is now dropped before the check: `!pt-0` and `pt-0!` pass because `pt-0` is a token class, `!p-13` is still an error.
- **llms: flush-top CardContent.** The guide said `first:pt-0` removes the top padding of a CardContent with no CardHeader above it. It does only at the `sm` size: `default` and `lg` add more top padding from the `sm` breakpoint up (`sm:first:pt-6` / `sm:first:pt-8`), which `first:pt-0` does not override. The guide now says `first:pt-0 sm:first:pt-0` — measured in a browser: 0px for all three sizes at 400px and 1280px wide.
- **llms: chart series color.** The guide said "A bar with no color renders black." Since 0.3.23 ChartBar, ChartLine and ChartArea use the color of their `dataKey` in `config` when `fill` / `stroke` is left out; the guide now says so, and names the two cases with no automatic color (no color in `config`, or a key with characters other than letters, digits, `_` and `-`).
- **llms / MCP: TabsList is back in the same-height pairs.** The 0.3.23 note left it out, saying the `pill` variant adds padding around the tabs. The pill variant also makes each tab shorter (`h-7` at `md`), so the list is the same height as Button and Segmented: measured in a browser, 32 / 36 / 40 / 48px for `sm` / `md` / `default` / `lg` in all three variants.
- **llms / MCP: Radix Dialog is replaced with Modal again.** Since 0.3.2 the "Use Instead" list in llms and the MCP rules said to replace `import * as Dialog from '@radix-ui/react-dialog'` with `import { Badge, Button, Card, Input, Table }`; it now says `import { Modal }`, as before 0.3.2.
- **Tooltip: `TooltipProvider`'s `delayDuration` now applies.** `Tooltip` always passed its own default (200ms) to Radix, so a delay set on the Provider was ignored — a Provider with `delayDuration={600}` still opened its tooltips after 200ms. The 200ms default now lives on `TooltipProvider`, and `Tooltip` passes `delayDuration` only when you set it. Nothing changes for a Provider without `delayDuration` (still 200ms) or for a `Tooltip` with its own value. Measured in a browser: Provider 600 → 614ms (was 210ms).
- **Docs: Avatar and Table size tables.** Avatar fallback text is 11px at `xs` and 13px at `default`; Table cells are 13px at `sm` / `default` and the `lg` header is 13px — the pages said 10 / 14px and 14px.
- **Docs: Button / IconButton `disabled` default is `undefined`** (not set: follows the parent ButtonGroup), NavigationMenuTrigger `chevronIcon` default shown in English on every locale, and the shadows page names `bg-background-elevated` (it said `bg-elevated`).
- **ChatMessage: what `avatarSize` does, and the avatar pairing.** `avatarSize` on ChatMessage matches the gap to the avatar size; it does not resize the avatar (llms and the docs said it sets the avatar size). The avatar is sized with `size` on ChatMessageAvatar and does not follow the ChatMessage `size`. The docs size table now reads "Recommended avatar", and llms / the MCP carry the same pairing: `sm` → `sm` (24px), `default` → `md` (28px), `lg` → `lg` (32px).

#### Changed

- **MCP: `get_layout_pattern` returns the docs-site Layout Spacing values; the spacing-role tables are withdrawn.** The `spacingRoles` and `iconTextPairs` tables and the "one role, one value" rule added in 0.3.25 shortened the spacing rules of the docs site and differed from them, so they are removed from the response, the `7onic-design` skill and the design agent. The five types now return what the spacing page shows: `symmetric` (page padding `p-4 md:p-6 lg:p-8 xl:p-10`), `reading` (`px-4 md:px-6 lg:px-8 xl:px-10` + `py-5 md:py-8 lg:py-10 xl:py-12`), `section` (`gap-4 md:gap-6 lg:gap-8`), `element` (`gap-4`), `inline` (`gap-2`). The CardContent top padding of 0.3.25 stays.
- **MCP: token tools answer with the exact class for the property asked.** `suggest_tokens` said `use p-9` for a 36px height and picked the token family from words in the property name. It now looks the property up in a table built by compiling every class of the v3 preset (`scripts/build-mcp-token-utilities.js`, checked with `npm run verify:mcp-utilities`): `height` → `h-9`, `min-height` → `min-h-11`, `text-indent` → `indent-4`, `border-top-width` → `border-t-2`, `border-top-left-radius` → `rounded-tl-md`. A property no token utility sets (`outline-width`, `letter-spacing`, `aspect-ratio`, …) gets that answer instead of a class of another property. `line-height` explains that each `text-*` token carries its own and gives the spacing utilities for room between lines. `get_token` finds spacing classes outside the short list it shows (`h-9`, `mt-4`, `min-h-11`) and dotted names (`spacing-3.5`). The whitelist takes its spacing, radius and border-width utilities from the same table, so `min-h-*` and `max-w-*` now pass `validate_code` (they were reported before).
- **llms and the MCP list every prop the docs site lists.** 182 rows that were only in the docs PropsTables are added (343 → 525 props; sub-component props, the Radix props the docs list, the `toast()` options), with the docs type, default and description. Chart, QuickReply, ChatInput and ChatMessage are marked compound with their sub-components. Defaults that follow a parent when not set (`disabled`, `error`) read `undefined`; the other defaults match the docs site. `get_component` no longer sends `a11y`, which repeated sentences of `notes` word for word.
- **llms: `className` on components.** The two lines that said "layout only" now say what the rest of the document says: layout, and height / padding / width when no size Prop fits.
- **MCP and llms name the short easing classes first** (`ease-out`, then `ease-ease-out`); the `ease` token is `ease-ease`.


---

## [0.3.25] — 2026-12-09

### @7onic-ui/react

#### Fixed

- **CardContent gets top padding when nothing above it gives one.** A card that starts with CardContent (no CardHeader) or has CardContent right below CardImage put its first line against the top edge or the image. CardContent now takes the same top padding as CardHeader in those two places (sm 20px · default 20 → 24px · lg 24 → 32px). After a CardHeader or another CardContent it stays 0, so cards with a header look the same. If you added your own top spacing there (`mt-3`, `pt-4`), remove it; to keep content flush with the top, pass `first:pt-0`.

#### Changed

- **MCP: one spacing value per role.** `get_layout_pattern` now returns `spacingRoles` (page padding, between sections, blocks in a section, elements in a card, form fields, button row in a card `gap-2`, dialog footer buttons `gap-3`, card padding from `Card size`) and `iconTextPairs` (icon size and gap for `text-xs` → `text-lg`), with the rule that elements of the same role use the same gap across a screen. The values are the ones the components and the spacing docs page already use. The Card example adds a content-only card. Claude Code plugin 0.2.22.
- **MCP: class names built from a CSS variable name point to the right class.** Some colors are painted by a class named differently from their variable (`--color-primary-text` → `text-primary-foreground`, `--color-focus-ring` → `ring`). `validate_code` already reported a class such as `text-primary-text` as `not-in-whitelist`; its fix now names the class to use. `get_token` finds a token by its variable name (`primary-text`) and says which class paints it, and the `search_tokens` hint says not to build a class from `cssVar`. Claude Code plugin 0.2.21.

---

## [0.3.24] — 2026-12-08

### @7onic-ui/react

#### Fixed

- **Chart series whose key is not a valid CSS name keep the default color.** Since 0.3.23 a series with no `fill` / `stroke` uses `var(--color-<dataKey>)`; for a key such as `stats.visits` or `Page Views` that variable cannot exist (ChartStyle writes an invalid declaration), so lines disappeared and bars went black. Such keys now get no automatic color, as before 0.3.23. Keys made of letters, digits, `_` and `-` are unchanged.
- **MCP `validate_code` `path` input: folder checks are case-insensitive where the file system is.** On macOS and Windows, `NODE_MODULES/…` got past the `node_modules` check and an upper-cased home folder got past the home-folder check, because paths were compared as written. Paths are now resolved to their stored spelling first. An absolute path through a linked folder (macOS `/tmp`) is resolved before the containment check instead of being refused; a `.ts` file is parsed as TypeScript without JSX (generic arrows no longer fail); one client root that cannot be converted no longer discards the others. Claude Code plugin 0.2.20.
- **MCP `validate_code` rule conditions.** `@apply` in template strings reports every raw class and every `@apply` on a line, not only the first. `opacity-element` also accepts named group / peer variants (`group-hover/item:`) and `aria-[…]:`. A data-size `style` value made only of literals (`a ? '10px' : '20px'`, `'10' + 'px'`) reports again as `inline-style`. `icon-size` still reports an icon that carries a class painting nothing (`rounded-none`, `border-0`, `bg-transparent`). `invalid-prop-value` also checks renamed imports (`import { Select as S }`) and local copies imported by a bare `components/ui/…` path. The same file passed twice under two spellings is checked once.

#### Added

- **MCP `validate_code` reads project files by `path`.** Pass one path or up to 20 and the server reads the whole file itself, so a long file is no longer checked from a pasted, trimmed copy. Only source files (`.tsx` `.jsx` `.ts` `.js`, up to 1 MB) inside the project folder are read — the folder the MCP client reports, or the server's working directory. Paths outside it, symbolic links that lead outside, `node_modules`, hidden folders and other file types are refused, and nothing is read when the working folder is the home directory. The result adds `checked` (file, lines and bytes validated — also for `code` input), `file` on each violation, and `skipped` (file and reason); a file that was not read makes the result not valid. Existing fields are unchanged. Claude Code plugin 0.2.19.

#### Removed

- **`@radix-ui/react-toast` is no longer a dependency.** `Toast` is implemented without Radix and never imported this package; it was listed since the first release. Nothing in the components changes. If your own code imports `@radix-ui/react-toast` and relied on it arriving through this package, add it to your project's dependencies.

---

## [0.3.23] — 2026-12-08

### @7onic-ui/react

#### Fixed

- **Chart series pick their `config` color by themselves.** `ChartBar` without `fill` rendered black bars, and `ChartLine` / `ChartArea` without `stroke` fell back to the recharts default blue, even when `<Chart config>` defined a color for that key. A series whose `dataKey` has a color in `config` now uses `var(--color-<dataKey>)` when no `fill` / `stroke` is passed. An explicit `fill` / `stroke` still wins, and a key that is not in `config` is unchanged. The `llms.txt` chart examples now show the explicit form (`fill="var(--color-revenue)"`) and explain the series color; `ChartPie` slices take their color from the data (`fill` per row).
- **`llms.txt` chart examples render.** The examples put the series straight inside `<Chart>`, which renders an empty chart with no error. They now wrap the series in the recharts chart (`BarChart`, `LineChart`, `AreaChart`, `PieChart`, imported from `recharts`) and start with `'use client'` — recharts ships without that directive, so a file that imports its charts cannot be a Server Component. The docs site examples already had this form. Claude Code plugin 0.2.18.
- **`llms.txt` examples that did not type-check are corrected.** `Field`: `error` is a boolean and the message goes in `<FieldError>` as children (the example passed the message to `error` and left `<FieldError />` empty, which renders nothing). `MetricCard`: `animated` belongs on the root, not on `MetricCardValue`. `Avatar`: `colorized` takes a string — the example no longer passes it without a value. The Field context note now says Slider does not receive `disabled` and only Input / Textarea receive `error`.
- **`llms.txt` props tables that did not match the components are corrected.** `NavigationMenu` `radius` is `'sm' | 'md' | 'lg' | 'xl'` (the table said "Same as Button", whose values it does not accept). `Alert` `radius` lists its nine values (the table said "Same as Card", which has six). `Segmented` `radius` accepts `none`. `Skeleton` `loading` has no default — omitted or `true` shows the skeleton, `false` renders children. `Divider` `label` is `ReactNode`. Claude Code plugin 0.2.13.

#### Added

- **MCP `validate_code` reports prop values that are not documented.** A new error rule, `invalid-prop-value`, flags a string value outside the documented list for that prop — for example `<Select size="md">` (Select has no `md`). The fix text lists the documented values with the prop description. Only string literals and the string branches of a ternary are checked; a component of the same name imported from another package is skipped. 15 rules in total. Claude Code plugin 0.2.16.
- **`llms.txt` lists the Button `icon` size.** `size="icon"` (40×40px square for an icon-only button) was already in the component and on the docs site; the llms props table and the icon sizing note now include it.
- **`llms.txt` and the MCP server instructions explain size names.** Size names are per component: most components have no `md` (their standard size is `default`), Button-family components have both with `md` one step smaller, and a few overlay contents have no `default`. A new note lists the pairs that share a height in one row — 36px = Button / IconButton / Toggle / ToggleGroup / Segmented `md` with Input / Select `xs`, 40px = `default` with Input / Select `sm`, 48px = `lg` on both — because the default sizes do not match (Button 40px, Input / Select 44px). TabsList is left out of the pairs: its `size` sets the height of each tab, and the `pill` variant adds padding around the tabs. Claude Code plugin 0.2.15.

#### Changed

- **MCP guidance says what to use, and values the tokens do not have get a path.** The server instructions, `validate_code` messages and `llms.txt` now state that the tokens hold every value a design needs and name what to use, in place of a list of forbidden things (the docs section is titled "Use Instead"; the `get_guidelines("forbidden")` topic name is unchanged). A value the design needs that no token has: ask the user when there is one; an agent with nobody to ask uses the value, leaves `/* ds-ignore(rule-id): reason */` on that line and reports it as a token candidate. Claude Code plugin 0.2.17.
- **MCP `validate_code` passes sizes computed from data in `style`.** `width`, `height`, `min/max` and `flexBasis` whose value is an expression (``style={{ width: `${rate}%` }}``) are no longer `inline-style` errors. Literal values and other visual properties still report.
- **MCP `validate_code` `opacity-element` and `icon-size` report less.** `opacity-*` with a state variant (`disabled:opacity-50`, `hover:opacity-100`) or next to `transition-*` / `animate-*` passes — fading the whole element is a documented use. `icon-size` (`w-N h-N`) reports on `<svg>` and icon components only; a square box on an HTML element, on a 7onic component, or with a background / radius / border keeps `w-*` `h-*`.
- **MCP `list_components` returns one line per component** and `get_component` no longer repeats the `related` list (it equals the category listing). Same information, shorter responses. Claude Code plugin 0.2.12.

### @7onic-ui/tokens

#### Changed

- **`llms.txt` says what to use, and values the tokens do not have get a path.** The rule section states that the tokens hold every value a design needs and lists what to use in place of raw values (titled "Use Instead"). A value no token has: ask the user when there is one; an agent with nobody to ask keeps it with `/* ds-ignore(rule-id): reason */` and reports it as a token candidate. Sizes computed from data go in `style`. `opacity-*` for fading the whole element on purpose (disabled state, enter / exit transitions) is listed as allowed.

---

## [0.3.22] — 2026-11-27

### @7onic-ui/tokens

#### Changed

- **`llms.txt` says `gray-dark-*` classes are not for direct use.** The dark-mode gray scale is a primitive palette like `gray`: a surface written as `bg-gray-dark-800` stays dark in light mode. The palette note and the self-check list now name it; use `bg-background`, `bg-background-paper`, `text-foreground`, `border-border`.

### @7onic-ui/react

#### Changed

- **`llms.txt` self-check lists `bg-gray-dark-*`** among the raw color classes to avoid.
- **MCP `validate_code` reports `gray-dark` palette classes** (`bg-gray-dark-500`, `text-gray-dark-100`, also inside `@apply`) as `raw-color`, with the semantic tokens as the suggestion. They passed unchecked before. Claude Code plugin 0.2.9.
- **Chart source types the outline bar shape locally** instead of with recharts' `BarShapeProps` (exported only from recharts 3.7). No change to rendering or to the published types; it keeps the package source identical to what `npx 7onic add chart` copies since CLI 0.1.31.

---

## [0.3.21] — 2026-11-27

### @7onic-ui/react

#### Fixed

- **Chart source compiles with recharts 3.11.** recharts 3.11.0 widened the `fill` prop of `Bar` and `Area` to `string | RechartsFill` (a gradient or pattern object). The `outline` variant of ChartBar and the `gradient` variant of ChartArea passed `fill` straight to SVG attributes that only accept a color string, so type checking the copied source (`npx 7onic add chart`) failed with recharts 3.11 and `next build` stopped. `fill` is now turned into a color string first: a string is used as is, and a fill object uses its base `color`. Charts with string colors render exactly as before. The prebuilt package (`@7onic-ui/react/chart`) was not affected.

---

## [0.3.20] — 2026-11-11

### @7onic-ui/react

#### Fixed

- **ChatInputField no longer submits while an IME is composing.** Pressing Enter to confirm a Korean, Japanese or Chinese composition sent the message before the last character was committed, and that character was then left in the field to be sent again as a second message. Enter now submits only after the composition ends (`isComposing`, plus `keyCode 229` for Safari, which reports `isComposing` as false on the confirming Enter). Shift+Enter still inserts a line break.

---

## [0.3.19] — 2026-11-10

### @7onic-ui/tokens

#### Fixed

- **Component animations now stop under `prefers-reduced-motion: reduce`.** `variables.css` defines the `.animate-*` classes outside any cascade layer, so in Tailwind v4 they always won over `motion-reduce:animate-none` and every enter/exit animation kept playing for users who asked for reduced motion. 50 of the 55 animations now turn off (Modal, Drawer, Popover, Tooltip, Toast, Accordion, NavigationMenu, Checkbox, RadioGroup, fade, Skeleton, Progress stripes, typing cursor): `variables.css` ships a reduced-motion block for the plain classes, and the Tailwind v3 preset and v4 theme carry the same rule inside each `animate-*` utility, so variant classes such as `data-[state=open]:animate-drawer-right-enter` are covered too. The final state shows at once and closing still unmounts. It works the same with Tailwind v3, Tailwind v4 and plain CSS.
- **Loading indicators keep running.** `animate-spin` and `animate-spinner-orbit` / `-dot` / `-bar` / `-morph` are left on, because a stopped spinner reads as "frozen".
- **Keeping one animation on.** Override it in your own CSS with `!important` inside `@media (prefers-reduced-motion: reduce)`. An `animate-*` utility cannot switch it back on, with or without `!`.
- `npx sync-tokens` generates the same block from your own `figma-tokens.json`.

### @7onic-ui/react

#### Fixed

- **TypingIndicator stops and dims under reduced motion.** The component already carried `motion-reduce:animate-none`, but the class lost to the unlayered `.animate-*` rule and the dots kept pulsing. It now uses the important modifier, so the dots and the cursor stop at 60% opacity as documented.
- **Skeleton `animation="wave"` hides its shimmer under reduced motion.** With the animation off the shimmer would stay as a still stripe across the placeholder.

---

## [0.3.18] — 2026-11-06

### @7onic-ui/react

#### Added

- **`statusLabels` on ChatMessageFooter.** The built-in statuses always showed "Sending...", "Sent", "Read" and "Failed" in English. Pass the page language, for example `statusLabels={{ sent: '送信済み', read: '既読' }}`. Keys you leave out keep the English text, and the built-in colors still apply.
- **`srLabel` on MetricCardTrend.** Screen readers always heard "Increased", "Decreased" or "No change" in English. Pass the page language, for example `srLabel="増加"`. Without it, the English text for each direction stays.

#### Fixed

- **A closing animation on DropdownMenuContent now plays.** A context provider sat between the menu portal and the content, so Radix could not see the content element and removed the menu at once on close. An animation you add with `className` (for example on `data-[state=closed]`) now runs before the menu is removed. The menu still has no animation of its own.
- **AvatarFallback `colorVariant="soft"` text is easier to read in red and orange.** Two of the twelve colors were below the 4.5:1 contrast ratio on their pastel background (orange 3.11, red 3.95). The text is now one step darker: orange `#C2410C` (4.52) and red `#B91C1C` (5.30). The color each name gets does not change.

---

## [0.3.17] — 2026-11-06

### @7onic-ui/react

#### Fixed

- **DropdownMenu no longer scrolls the page when it returns focus after a keyboard close.** In 0.3.16 the trigger was focused without `preventScroll`, so a trigger in a sticky header pulled the page up (Escape at 1200px went back to about 770px, and a menu item linking to an anchor stopped short of it). Focus still returns to the trigger, and the scroll position stays.
- **Menu items no longer show your project's link or button focus outline on hover.** DropdownMenu items (including checkbox, radio and submenu items) and Select items moved real focus on hover, so a project-wide `a:focus-visible` or `button:focus-visible` outline drew a box around the hovered item, for example an `asChild` link. The highlight background stays the focus indicator for mouse and keyboard.

---

## [0.3.16] — 2026-11-06

### @7onic-ui/react

#### Added

- **`closeLabel` on Alert, DrawerContent, ModalContent, PopoverContent and Toaster.** The built-in close (X) button was always announced as "Close" by screen readers, even on Japanese or Korean pages. Pass the page language, for example `closeLabel="閉じる"`. The default stays `'Close'`.

#### Fixed

- **DropdownMenu and Select return focus to the trigger after a keyboard close.** Closing with Escape, Enter or Space left focus on the page body, so the next Tab started from the top of the page. Focus now returns to the trigger and shows the focus ring. After a mouse close, nothing changes: focus is not moved and no ring appears.
- **Segmented shows the focus ring on the selected item.** The selected item's shadow replaced the keyboard focus ring. The ring now shows while the selected item has keyboard focus.

---

## [0.3.15] — 2026-11-02

### @7onic-ui/react

#### Fixed

- **`asChild` keeps the component styles on Button, IconButton, Badge and vertical NavigationMenuLink.** With `asChild` these components passed several children (icons, a dot, wrappers and your element) to the slot, so the classes never reached your element: `<Button asChild><a>` rendered a plain unstyled link, and Badge or a vertical NavigationMenuLink threw `React.Children.only`. Icons, the status dot and the text wrapper are now placed inside your element, which receives the component classes. Without `asChild` the rendered HTML is unchanged. With `asChild`, Badge does not render the `removable` button, because a button inside a link is invalid HTML.

---

## [0.3.14] — 2026-10-30

### @7onic-ui/react

#### Fixed

- **Breadcrumb `maxItems` collapses in Server Components.** In 0.3.13 the list only collapsed when it was rendered in a Client Component. Children passed from a React Server Component (the Next.js App Router default) and items wrapped in your own component were not recognized, so every item stayed visible. Items and separators are now also identified by their alternating order, and the server-rendered HTML is already collapsed.

---

## [0.3.13] — 2026-10-29

### @7onic-ui/react

#### Fixed

- **Breadcrumb `maxItems` now collapses the list.** `maxItems`, `itemsBeforeCollapse` and `itemsAfterCollapse` were documented but had no effect, and were passed through to the `<nav>` element. When there are more items than `maxItems`, `BreadcrumbList` now keeps the first `itemsBeforeCollapse` (default 1) and last `itemsAfterCollapse` (default 1) items and replaces the rest with one ellipsis item. Your own separators are reused, and items rendered as `<Fragment>{separator}{item}</Fragment>` from a list are counted too.

---

## [0.3.12] — 2026-10-29

### @7onic-ui/tokens

#### Added

- **`gray-dark` palette (`primitive.color.gray-dark.50`–`900`)** — a dark-mode-only neutral scale. Dark semantic tokens (background, text, border, disabled, `secondary.tint`, `warning.text`) now reference it instead of reusing the light `gray` scale in reverse. Changing light grays through token sync no longer changes dark-mode text.

#### Changed

- **Dark mode surfaces and text.** Background `#222225` → `#18181B`, paper `#232327`, muted `#2C2C30`, elevated `#343438`; muted text `#9C9C9D` (4.5:1 or more on every dark surface); subtle text `#818182`; borders `#3B3B40` / subtle `#2C2C30` / strong `#55555A`. Light mode is unchanged. Projects that sync their own `figma-tokens.json` keep their current colors until they add `gray-dark`.

#### Fixed

- **`sync-tokens` generates palettes whose name contains a hyphen.** Tailwind v3 preset and type definitions now quote keys like `'gray-dark'`, and the v3 / v4 palette lists include `gray-dark`.

---

## [0.3.11] — 2026-10-29

### @7onic-ui/react

#### Fixed

- **Checkboxes and switches in one `Field` each toggle from their own label.** A `Checkbox` or `Switch` inside a `Field` took the Field's id, so several of them shared one id: clicking the label "SMS" toggled the first checkbox, and assistive technology could not tell the items apart. A `Checkbox` / `Switch` with its own `label` (or `startLabel` / `endLabel`) now keeps a unique id, and the `Field` becomes `role="group"` named by its `FieldLabel`; the group title no longer points at a single input. A bare `Checkbox` / `Switch` (no `label`) still takes the Field id, as before. No visual change.
- **`RadioGroup` inside a `Field` is named by the `FieldLabel`.** The label used to point at an id no element had; the radio group now references it with `aria-labelledby`.
- **`Select` connects to `Field`.** Inside a `Field`, `SelectTrigger` takes the Field id (so `FieldLabel` names it) and `Select` inherits the Field's `disabled` state, as Input and Textarea do. Previously neither happened, although the docs said they did.
- **`Slider` can be given an accessible name.** `aria-label` / `aria-labelledby` were applied to the root element, but screen readers read the thumb (`role="slider"`), which had no name. They now go on the thumb(s); inside a `Field` the `FieldLabel` names the slider automatically.
- **`PaginationItems` renders a valid list.** The page items were wrapped in a `display: contents` `<div>` inside `PaginationContent`'s `<ul>`, which breaks list semantics for assistive technology. The items now render directly into the list. The component still accepts its former props and ref, which have no element to attach to any more. No visual change.
- **Vertical `NavigationMenu`: `NavigationMenuGroup` keeps the list structure valid.** The group (`<div role="group">`) sat directly inside `NavigationMenuList`'s `<ul>`; it is now wrapped in an `<li>`, and a group with a `label` is named by it. Spacing between groups is unchanged.
- `NavigationMenuItem` closes its sub-menu when the menu collapses without an extra render pass, and `ChatInputField` merges refs through a helper; both behave as before and no longer trip the React Compiler lint rules.

#### Changed

- `Input` and `Textarea` register with their `Field` so a `FieldLabel` keeps pointing at them when a Field also holds labelled checkboxes. Existing single-input Fields render the same markup as before.
- `llms.txt`: the Field section describes how single controls, groups, `RadioGroup` and `Slider` are labelled, and the Slider section documents `aria-label` on the thumb.
- `llms.txt`: the Pagination compound example wraps `PaginationPrevious` / `PaginationNext` in `PaginationItem`, as the docs site does. The old example put buttons directly inside the `<ul>`, which is not a valid list.

---

## [0.3.10] — 2026-10-27

### @7onic-ui/react

#### Fixed

- **Tree-shaking now works for the ESM build.** Through 0.3.9 the ESM output was a single file, and bundlers keep most of a single file because top-level `forwardRef`, `cva` and `displayName` assignments count as side effects. Measured in a Vite + Tailwind v4 app, importing only `Button` added 332 KB on top of React — almost the whole library (368 KB). The ESM build is now split per component with shared chunks, so importing `Button` alone adds 28 KB. Import paths (`@7onic-ui/react`, `@7onic-ui/react/chart`), the CommonJS build, type declarations and `'use client'` behavior for React Server Components are unchanged. This makes the "only the components you import ship" note in 0.3.0 hold.

#### Added

- `@7onic-ui/react/package.json` is exported, so tools that read a package's version (`require('@7onic-ui/react/package.json')`) no longer fail with `ERR_PACKAGE_PATH_NOT_EXPORTED`.

#### Changed

- `llms.txt` (shipped in the package) lists sub-components by their exported names (`PopoverTrigger`, `TooltipProvider`, …) instead of the dot notation removed in 0.3.0. The CLI guide (`llms-cli.txt` on the docs site) no longer describes a dot-notation pattern that would fail at render; it points to the Compound Recipe instead.

### @7onic-ui/tokens

#### Added

- `@7onic-ui/tokens/package.json` is exported, for the same reason.

---

## [0.3.9] — 2026-10-27

### @7onic-ui/react

#### Fixed

- **Select and Dropdown menus no longer open behind a Modal, Drawer or Popover.** Their content used the `z-dropdown` layer (1000), which sits below `z-modal` (2000) and `z-popover` (2100), so a Select or Dropdown placed inside one of those opened underneath it and could not be used. Select and Dropdown content now use the `z-popover` layer; within the same layer the most recently opened element stays on top. `z-dropdown` is now used only by NavigationMenu sub-menus. No token values changed.
- **Chart tooltip: label and value no longer touch.** `ChartTooltipContent` rows had no minimum spacing, so a long series label ran straight into a four-digit value. Rows now keep `gap-4` between the label and the value.
- **Popover no longer runs off the bottom of the screen.** `PopoverContent` now stops at the space left in the viewport and scrolls its content inside, while the arrow stays visible. Children are wrapped in an inner scroll area, so put layout classes (`flex`, `grid`, `gap-*`) on your own child element rather than on `PopoverContent`.
- **Tabs: no focus ring after a mouse click.** Radix Tabs 1.2+ focuses the trigger from script on mouse down, so after any keyboard input a clicked tab showed the keyboard focus ring. `TabsTrigger` now shows the ring only for keyboard navigation (Tab and arrow keys).

### @7onic-ui/tokens

> Version bumped in lockstep with `@7onic-ui/react`. No `tokens` package code changes.

---

## [0.3.8] — 2026-10-22

### @7onic-ui/react

#### Fixed

- Removed `next-intl` and `jsonc-parser` from the published `dependencies`. Neither is imported by the library (both are docs-site / CLI build tooling), but since 0.3.0 they were installed into every project — and `next-intl`'s required peer pulled a full Next.js install even into Vite apps. A fresh Vite + `@7onic-ui/react` install drops from ~381 MB / 173 packages to ~51 MB / 132 packages. No code or API change; the shipped `dist/` is byte-identical.

### @7onic-ui/tokens

> Version bumped in lockstep with `@7onic-ui/react`. No `tokens` package code changes.

---

## [0.3.7] — 2026-10-07

### @7onic-ui/react

#### Added

- llms.txt / llms-full.txt / llms-cli.txt: MCP server pointer in the header — one-command Claude Code plugin install (`claude plugin marketplace add itonys/7onic && claude plugin install 7onic-design@7onic`) and docs link (https://7onic.design/components/mcp)

#### Fixed

- llms.txt / llms-full.txt documentation fixes: Badge `radius` documented a non-existent `xl` value and omitted `base` (now matches `badgeVariants`); Chart example was missing `Chart` in its import line; `DropdownMenu.RadioGroup` was absent from the DropdownMenu sub-component list
- llms-full.txt structure: the 4 AI components (TypingIndicator, QuickReply, ChatInput, ChatMessage) moved from SECTION 5 into SECTION 3 under a new "AI Components" category (section title count corrected to 41 measured headers)

### @7onic-ui/tokens

#### Fixed

- `cli/sync.js` generator comments realigned with the committed `variables.css` output — re-running `npx sync-tokens` no longer regresses two comment lines (idempotency drift)

## [0.3.6] — 2026-04-29

### @7onic-ui/react

#### Changed

- **`llms.txt` — lucide-react clarification** — Added explicit note that `lucide-react` is NOT a `@7onic-ui/react` dependency. 7onic components use inline SVG internally. Users who want lucide icons in their own app code must install separately: `npm install lucide-react`. Prevents confusion when following Icon Import Pattern examples in LLM-assisted workflows.
- **Installation guide page — Vite boilerplate cleanup section** — Updated install documentation to clarify that `npx 7onic init` on a Vite project automatically removes the `npm create vite` default CSS boilerplate (`src/index.css` + `src/App.css`), with `.bak` backups preserved. Removed outdated assumption that postcss.config uses `.cjs` extension (official Vite scaffolding uses `.js`).
- **CLI `init` documentation — steps simplified (11 → 6)** — The init flow documentation now presents 6 user-facing steps instead of 11 internal steps: (1) auto-detect framework/TypeScript/Tailwind, (2) Vite `@/` alias setup, (3) base deps install, (4) token CSS import, (5) boilerplate cleanup with `.bak` backup, (6) `cn()` utility + `7onic.json` generation. Identical CLI behavior, clearer user-facing presentation.

### @7onic-ui/tokens

> Version bumped in lockstep with `@7onic-ui/react`. No `tokens` package code changes.

---

## [0.3.5] — 2026-04-28

### @7onic-ui/tokens

#### Fixed

- **Body Baseline `color` — Figma direct reference (SSOT)** — `html body { color }` previously resolved through the `--foreground` Next.js compat alias (v0.3.4 workaround). Now references `var(--color-text)` directly, the Figma-defined token in `themes/light.css` (`gray-900`) and `themes/dark.css` (`gray-100`). Behavioral result identical (both produce the same color), but Figma SSOT is honored without alias indirection. Why this matters: `variables.css` is distributed standalone (Tailwind v3 users, no-Tailwind users) where `--color-foreground` (Tailwind v4 alias) is not defined; using `--color-text` guarantees the variable is defined in every supported import combination because `themes/light.css` + `themes/dark.css` always ship with `variables.css`.
- **`scripts/sync-tokens.ts` generator regression (v0.3.3 carry-over)** — The internal generator was still emitting `color: var(--color-foreground)` (the original v0.3.3 bug). Output file `variables.css` had been manually patched in v0.3.4 to `var(--foreground)`, but the generator was never synced. Re-running `npm run sync-tokens` would have silently regenerated `variables.css` with the v0.3.3 IACVT bug (light-mode invisible text under OS dark mode). Generator now emits `var(--color-text)`, matching the output file. Verification: `npm run sync-tokens` after the fix reports `1 updated, 12 unchanged` on first run, then `0 updated, 13 unchanged` on subsequent runs (idempotent).

#### Note on v0.3.4 wording

The v0.3.4 changelog entry below describes `--color-foreground` as "an undefined variable that does not exist." This is imprecise. `--color-foreground` is a Tailwind v4 convention variable defined in `tokens/tailwind/v4-theme.css` (line 34: `--color-foreground: var(--color-text);`). It is defined when v4-theme.css is loaded but undefined when `variables.css` is imported standalone (Tailwind v3 / no-Tailwind setups) — that is the actual root cause of the IACVT bug. The v0.3.4 fix (`var(--foreground)`) worked because `--foreground` is defined inside `variables.css` itself (line 943, the `html:root` Next.js compat alias block), so it is always defined wherever `variables.css` is loaded. v0.3.5 makes this reasoning unnecessary by referencing `--color-text` directly.

### @7onic-ui/react

> Version bumped in lockstep with `@7onic-ui/tokens`. No `react` package code changes.

---

## [0.3.4] — 2026-04-27

### @7onic-ui/tokens

#### Fixed

- **Body Baseline `color` typo** — `html body { color: var(--color-foreground) }` referenced an undefined variable (`--color-foreground` does not exist; `--foreground` does). When OS is dark mode and the site forces light mode, the invalid declaration caused `color` to inherit the browser's system text color (white) from `html:root { color-scheme: light dark }`, making all text without an explicit color class invisible on light backgrounds. Fixed by correcting to `var(--foreground)`.

### @7onic-ui/react

#### Fixed

- **`ChatMessage` flat variant — explicit `text-foreground`** — `getBubbleColors` returned no text color class for `variant="flat"`, relying on CSS inheritance. Consistent with the bubble variant (which always sets `text-foreground`), flat now explicitly sets `text-foreground` for all colors, making it self-contained regardless of parent context.

---

## [0.3.3] — 2026-04-24

### @7onic-ui/tokens

#### Fixed

- **Monospace font baseline** — `html body code`, `html body pre`, `html body kbd` now explicitly set `font-family: var(--font-family-mono)`. Prevents browser default `monospace` from overriding the token-defined mono font in documentation and code snippets.

#### Improved

- **`llms.txt` font baseline documentation** — Added "Font baseline (automatic)" section explaining that `variables.css` auto-applies `html body font-family-sans` and `code/pre/kbd font-family-mono`. AI should not add manual `body { font-family }` rules.

### @7onic-ui/react

#### Improved

- **`llms.txt` font loading instructions** — Per-framework detail for custom fonts (Next.js: `next/font/google`, Vite/Remix: Fontsource or CDN) and CJK font setup (noto-sans-jp/kr).
- **`llms.txt` Quick Reference Table note** — Clarifies 40 table entries vs 42 documentation pages (4 chart types share one source; field is a form utility sub-component).

---

## [0.3.2] — 2026-04-23

> **Critical patch** — Fixes v0.3.1 circular reference regression + Next.js font-family override + Vite CLI auto-cleanup. Users on v0.3.1 must upgrade.

### @7onic-ui/react & @7onic-ui/tokens

#### Fixed

- **v0.3.1 circular CSS variable reference** — `variables.css` had `--foreground: var(--color-foreground)` and Next.js `@theme inline` emitted `--color-foreground: var(--foreground)`, creating an infinite loop that browsers resolve to `unset`. Fixed by Approach Z: single-direction chain — `--foreground` now points to `--color-text` (safe island variable) instead of `--color-foreground`. No breaking change for users.
- **Next.js 15 + Vite font-family override** — Next.js `create-next-app` template ships with `body { font-family: Arial, Helvetica, sans-serif }` unlayered. Vite ships with `:root { font-family: system-ui, Avenir, ... }`. Both override our Inter token. Fixed by adding `font-family: var(--font-family-sans)` to existing `html body` baseline block in `variables.css` (specificity `0,0,2` > `body` `0,0,1`).

#### Changed

- `tokens/css/reset.css` — **removed as separate file**. The `html body` baseline (background-color, color, font-family, display, margin, etc.) is now embedded directly in `variables.css` at the end (Body Baseline section). Bundle files (`all.css`, `tailwind/v4.css`) no longer import `reset.css`. Users importing `variables.css` get the baseline automatically. Distribution file count: **12 → 11**.
- `tokens/package.json` exports — `./css/reset.css` subpath export removed.

### @7onic/cli

See [cli/CHANGELOG.md](./cli/CHANGELOG.md).

---

## [0.3.1] — 2026-04-23

> **Critical patch** — Fixes Next.js 15 + Vite framework template compatibility. All three issues were 100% reproducible on v0.3.0. Users on v0.3.0 should upgrade.

### @7onic-ui/react & @7onic-ui/tokens

#### Fixed

- **Next.js 15 + Tailwind v4 light/dark mode broken** — compiled CSS showed `.bg-background { background-color: var(--background) }` referencing Next.js template variable (OS dark mode forced `#0a0a0a`) instead of our token. `data-theme="light"` toggle was silently overridden. Fixed by `html:root` alias in `variables.css` — cascade specificity wins regardless of source order.
- **Vite + Tailwind v4/v3 body layout broken** — Vite template's `body { display: flex; place-items: center; min-width: 320px }` force-centered all content. Fixed by `html body` baseline in new `reset.css` — overrides with higher specificity.
- **Vite + Tailwind v3 UI not rendering** — CLI `CSS_V3_IMPORTS` was missing `@tailwind base/components/utilities` directives, so v3 generated zero utility classes. Fixed by adding directives to CLI v3 imports (see 7onic CLI 0.1.10).

#### Added

- `tokens/css/reset.css` — new bundled file. Framework template baseline. Applies `html body { background-color; color; display:block; place-items:initial; min-width:auto; margin:0 }`. Bundled into `all.css` and `tailwind/v4.css` — users importing either bundle automatically get the reset. Selector specificity `(0,0,2)` > `body` `(0,0,1)` wins over Vite/Next.js template defaults. **Override paths**: (1) Tailwind class on `<body>` — `.flex` `(0,1,0)` wins, (2) same-selector CSS after our import — source order wins, (3) skip bundle + import individual files for complete opt-out.
- `tokens/css/variables.css` — `html:root { --background: var(--color-background); --foreground: var(--color-foreground) }` alias block appended at end. Specificity `(0,1,1)` wins over Next.js default `:root { --background: #fff }` `(0,1,0)` without source order dependency. Makes Next.js's `@theme inline { --color-background: var(--background) }` convention automatically flow through our semantic tokens.
- `tokens/package.json` exports — `./css/reset.css` subpath export added.
- Distribution file count: **11 → 12** (reset.css added).

#### Changed

- `npx sync-tokens` (and internal `npm run sync-tokens`) now shows **per-file status** after generation: `(NEW)` for files created for the first time, `(updated)` for files whose content changed, `(unchanged)` for identical regenerations. Top-line summary also shows counts — `✅ sync-tokens complete: 1 new, 3 updated, 10 unchanged`. Makes v0.3.0 → v0.3.1 upgrade transparent (users see `reset.css (NEW)` + bundle files `(updated)`) and alerts users who modified generated files directly (against the "Never modify generated files" rule) before their changes get overwritten. Info-level log only — no prompt added (follows npm / cargo / pip convention for additive changes). Breaking Changes (W3 — removed or renamed CSS variables) still prompt `y/n` as before.
- `@7onic-ui/react` — no code changes; version bumped to maintain sync with `@7onic-ui/tokens`.

#### Architecture Decision

- New ADR `docs/decisions/NEXTJS-FRAMEWORK-COMPAT-STRATEGY.md` — documents the problem mechanism (`@theme inline` override cascade), 6 considered alternatives, chosen solution, 4-scenario CSS cascade proof, and industry comparison (shadcn/HeroUI/Radix/Mantine/Chakra/DaisyUI).

#### Why this is uniquely 7onic

- Industry first combination of 4 properties simultaneously: zero-config install (import → done), no React Provider wrapper, preserves user's `globals.css` (no file replacement), and standard Tailwind naming (`bg-background`, `text-foreground`). No existing library satisfies all four — shadcn wipes `globals.css`, HeroUI/Radix require Provider + namespaced vars, Mantine/Chakra use CSS-in-JS.

---

## [0.3.0] — 2026-04-22

### @7onic-ui/react & @7onic-ui/tokens

#### Breaking Changes

- Compound JSX removed — use Named imports. `<Card.Header />` → `<CardHeader />`
- TypeScript namespace types removed — `Card.HeaderProps` → `CardHeaderProps`
- Applies to all 25 compound namespaces (Card, Modal, Drawer, Tabs, Accordion, etc.)
- Rollback if needed: `npm dist-tag add @7onic-ui/react@0.2.9 latest`

#### Migration

- `import { Card, CardHeader, CardTitle } from '@7onic-ui/react'`
- `<Card><CardHeader><CardTitle>...</CardTitle></CardHeader></Card>`
- Prefer dot-notation? Add a Compound Recipe wrapper in your project (`'use client'` required). All 25 wrappers documented in the migration ADR

#### Why

- **Same behavior everywhere** — Named imports work identically in RSC, Client Components, Pages Router, Vite, CRA, CJS. Compound JSX previously broke inside Next.js App Router Server Components
- **Reliable tree-shaking** — Named exports map 1:1 to dead-code elimination; only the sub-components you import ship to the bundle
- **Simpler maintenance** — adding a sub-component is now one export, not three synchronized locations
- **AI-ready** — AI tools no longer randomly emit compound syntax that crashes in RSC

#### Source

- 24 compound component files rewritten as shadcn-style Named-export-only. No more `Object.assign`, `namespace X {}`, or runtime `*Root` aliases
- Radix Dialog accessibility fix: added `DialogTitle` to 5 Modal sidebar examples that were missing it

#### Fixed — Playground code output matches rendered JSX 1:1

- Playground previously shipped unused imports. Dropdown `simple` menu imported 14 sub-components while using only 5. Users who copy-pasted got `noUnusedLocals` warnings
- Import list now derived from the rendered JSX body at generation time. Generated code contains exactly the identifiers used — no more, no less
- All 42 Playground pages refactored to this pattern. Over-imports are now structurally impossible
- Chart pages had a mirror bug in the other direction — hardcoded `{ Chart }` only, but rendered 6–8 sub-components. Imports now auto-grow with the JSX
- Static example fixes: `pagination` `usePagination` hook missing `useState`; `typing-indicator` had unused `useState`; `quick-reply` icon / FAQ examples missing the 7onic import

#### Verified

- End-to-end browser audit opens every docs page in Playwright, exercises the Playground tabs (JSX / Full / CLI) and the Code tab, captures every code block, and checks every `import` line against the surrounding code
- **60 pages · 351+ import lines checked · 0 unused · 0 under-import**
- Sample outputs compile cleanly with tsc `strict` + `noUnusedLocals`

#### Docs cleanup

- Root `llms.txt` + `public/llms*.txt`: replaced the old "Compound Import Patterns" section with a concise "Component Import" + opt-in "Compound Recipe" section. ~47 lines shorter per file
- Locale JSON files: removed 21 obsolete install keys, rewrote 200 dot-notation strings to Named, plus 24 locale-specific phrase updates
- Installation docs: collapsed into a single "Import & Usage" card

#### Architecture Decision Records

- New ADR: Named-Primary Migration — covers the rationale, keep/remove decisions, and all 25 Compound Recipe snippets
- Previous ADR "Namespace Compound Export" marked Superseded (kept as v0.2.x historical record)

### @7onic/cli

#### Changed

- Registry regenerated from the v0.3.0 Named-export source (40 components, 0 namespace blocks, 8 internal deps)
- Added `repository` / `bugs` / `homepage` fields to cli/package.json for npm provenance

---

## [0.2.9] — 2026-04-22

### @7onic-ui/react

#### Fixed — Next.js App Router RSC compatibility

Previously, installing 7onic in a Next.js 15+/16 App Router project and importing from a Server Component failed with `TypeError: d.createContext is not a function`, because `dist/index.mjs` lacked a top-level `'use client'` directive and the barrel used `export *` (which React/Next.js cannot track across a client boundary). Named imports (`import { Card, CardHeader } from '@7onic-ui/react'`) now work inside Server Components out of the box, matching the behaviour of shadcn/ui, Radix Primitives, Chakra v3, and Mantine v7.

- `src/components/ui/index.ts`: add top-level `'use client'` directive; replace every `export * from './X'` with explicit `export { Named, … } from './X'` + `export type { … } from './X'` for types. Each of the 39 component files already carries `'use client'`, so per-component behaviour is unchanged — only the barrel was missing the directive.

Namespace/compound access (`<Card.Header />`) still cannot be used inside Server Components due to a React Client Manifest limitation around `Object.assign`-attached properties. Use Named imports in RSC; Namespace continues to work in Client Components. This is documented in `llms.txt` and the Installation page.

### Docs

- `public/llms.txt` + `public/llms-full.txt` + `public/llms-cli.txt` + `llms.txt` (root): expand Compound section into Pattern A (Namespace, Client Components) / Pattern B (Named, everywhere) with Next.js Server Components warning and rule of thumb.
- `scripts/generate-llms-cli.ts`: generator template updated so regenerated `llms-cli.txt` matches the new RSC guidance.
- `app/[locale]/components/installation`: replace the outdated *"add `'use client'` when consuming"* callout with a neutral note explaining that Namespace access falls back to Named Export inside Server Components.
- `messages/{ja,en,ko}.json`: remove the obsolete `nextjsNote` key, add the new `rscNote` copy.

### @7onic-ui/tokens

- Version synced to 0.2.9 (no functional changes).

---

## [0.2.8] — 2026-04-21

### @7onic-ui/react

#### Fixed — `llms.txt` Props defaults audit

Full source verification revealed 18 incorrect Props defaults, 9 missing Props/sub-tables, and 1 type mismatch in the bundled `llms.txt` AI guide. Component source code and deployed `dist/` were already correct — only the AI documentation was wrong, which misled AI tools generating user code.

**Fixed defaults (18)**:
- Accordion: `type` (`required` → `'single'`), `collapsible` (`false` → `true`)
- Breadcrumb: `separator` (`'/'` → `<ChevronRightIcon />`)
- ButtonGroup: `attached` (`false` → `true`)
- Dropdown.Content: `radius` (`'lg'` → `'md'`)
- MetricCard: `radius` (`'xl'` → `'default'`) with explicit 9-value options
- Modal.Content: `size` (`'md'` → `'sm'`), `scrollBehavior` (`'inside'` → `'outside'`)
- NavigationMenu: `radius` (`'default'` → `'lg'`)
- Popover.Content: `showArrow` (`false` → `true`)
- Slider: `showTooltip` (`'auto'` → `'never'`)
- Tabs.List: `radius` default (`'default'` → `'md'`), options expanded 6 → 9 values
- Toaster: `richColors` (`false` → `true`), `visibleToasts` (`3` → `5`)
- Tooltip.Content: `showArrow` (`false` → `true`), `sideOffset` (`4` → `6`)
- Pagination: `total` (`required` → `1`)

**Added Props (9)**:
- NavigationMenu: `delayDuration=200`, `skipDelayDuration=300`
- NavigationMenu.Item: `defaultOpen=false` (new sub-table)
- NavigationMenu.Indicator: `color='default'` (new sub-table)
- Pagination: `withControls=true`, `withEdges=false` + quick-mode example
- Textarea: `rows=4`
- Chart.Pie: `paddingAngle=0`, `cornerRadius=0`, `startAngle=90`, `endAngle=-270`, `innerRadius`
- Toaster: `offset=24`, `gap=8`
- Modal.Content: `closeIcon`
- TableCell: `align='left'` (new sub-table)

**Type correction (1)**:
- Avatar.Fallback: `colorized` type `boolean` → `string` (source: `colorized?: string`)

**Added section**: AlertModal full section with sub-components + usage example.

Files updated: `llms.txt` (shipped in npm package), `public/llms.txt`, `public/llms-full.txt`, `public/llms-cli.txt` (served on docs site).

### @7onic-ui/tokens

Version sync bump to keep parity with `@7onic-ui/react` per VERSIONING policy. No content changes.

---

## [0.2.7] — 2026-04-16

### @7onic-ui/react

#### Fixed
- `input.tsx`, `textarea.tsx`, `select.tsx` — add `outline-transparent` to prevent focus outline flash on Tailwind v4 (`transition-colors` now includes `outline-color`)
- `dropdown.tsx`, `select.tsx`, `modal.tsx`, `drawer.tsx`, `popover.tsx` — add `text-foreground` to Portal content containers for correct dark mode text color

---

## [0.2.6] — 2026-04-16

### @7onic-ui/react

#### Fixed
- `pagination.tsx` — `withControls` / `withEdges` props now work: when no `children` provided, auto-renders `Previous`/`Next` (withControls) and `First`/`Last` (withEdges) buttons. Compound mode (with children) is unchanged.

---

## [0.2.5] — 2026-04-15

### 7onic (CLI)

#### Fixed
- `init` — auto-configure `@/` path alias for Vite projects: patches `tsconfig.app.json` (JSONC-safe) and `vite.config.ts` (adds `import path` + `resolve.alias`), installs `@types/node` as devDep automatically

---

## [0.2.4] — 2026-04-15

### @7onic-ui/react

#### Fixed
- `card.tsx` — removed unused `sizePaddingMap` (caused `noUnusedLocals` error in Vite strict tsconfig)
- `pagination.tsx` — `withControls`/`withEdges` extracted via rest pattern (caused `noUnusedLocals` error in Vite strict tsconfig)
- `toast.tsx` — `isPaused` changed to `[, setIsPaused]` destructuring (caused `noUnusedLocals` error in Vite strict tsconfig)

### 7onic (CLI)

#### Fixed
- `init` — detect `@/` path alias in `tsconfig.app.json` (Vite split tsconfig support)
- `init` — auto-inject `@import "tailwindcss"` for Tailwind v4 (skip if already present)
- `init` — improved Vite-specific warning message with both `tsconfig.app.json` and `vite.config.ts` guidance
- `add` — auto-inject `@source` directive for Tailwind v4 CSS (relative path from CSS entry to components dir)
- `install-deps` — add `--ignore-engines` flag for yarn install compatibility

#### Added
- `tsconfig.strict-check.json` — consumer-environment tsc verification (`noUnusedLocals: true`)
- `smoke-test.sh` — release smoke test script; 3 environments (Next.js 15 + TW v4 / Vite + TW v4 / Vite + TW v3), 7 scenarios each (init → add → build); runs via `npm run smoke`, auto-runs in `prepublishOnly`

### Documentation

#### Added
- CLI page: Next.js / Vite framework selector in 7onic.json config example
- CLI page: Vite note card under init section (tsconfig.app.json detection + `@import "tailwindcss"` auto-inject)
- CLI page: Tailwind v4 + Vite note card under add section (`@source` auto-inject)
- CLI page: Added 4 AI components to Available Components list (`chat-input`, `chat-message`, `quick-reply`, `typing-indicator`)
- Token Installation Font tab: Japanese and Korean Fontsource `filename` now shows both Next.js and Vite paths
- `llms.txt`: Vite Fontsource font setup pattern + `@source` auto-inject note

---

## [0.2.3] — 2026-04-11

### @7onic-ui/react

#### Added
- `TypingIndicator` component — animated typing indicator with dots/cursor variants, 3 sizes, label support
- `QuickReply` component — quick reply chip list with icon support, 3 sizes, compound pattern (`QuickReply` + `QuickReply.Item`)
- `ChatInput` component — compound AI chat input with auto-resizing textarea, send/stop toggle, loading state, character count, 2 variants, 3 sizes, 6 radius options (`ChatInput` + `ChatInput.Field` + `ChatInput.Submit`)
- `ChatMessage` component — compound AI chat message display with assistant/user roles, bubble/flat variants, typing animation, 4 delivery status options, hover actions, 3 sizes, 4 radius options (`ChatMessage` + `ChatMessage.Avatar` + `ChatMessage.Content` + `ChatMessage.Footer`)

#### Fixed
- Documentation CSS examples: `@import` now correctly precedes `@tailwind` directives (CSS spec compliance)

#### Removed
- Unused `src/index.ts` barrel file (build entry is `src/components/ui/index.ts`)

### @7onic-ui/tokens

#### Added
- `spacing-3.5` (14px / `--spacing-3-5`) — completes the 2px sub-grid for the 0–14px range

---

## [0.2.2] — 2026-04-10

### @7onic-ui/react

#### Fixed
- `peerDependencies` — `@7onic-ui/tokens` range `^0.1.0` rejected tokens@0.2.x. Fixed to `>=0.1.0 <1.0.0`

### @7onic-ui/tokens
- Version synced to 0.2.2 (no functional changes)

---

## [0.2.1] — 2026-04-09

### @7onic-ui/react

#### Fixed
- `llms.txt` was shipping tokens-only guide instead of full component guide

### @7onic-ui/tokens
- Version synced to 0.2.1 (no functional changes)

---

## [0.2.0] — 2026-04-08

### @7onic-ui/react

#### Changed
- **[Breaking]** Chart components moved to separate entry point `@7onic-ui/react/chart`
  - Before: `import { Chart } from '@7onic-ui/react'`
  - After: `import { Chart } from '@7onic-ui/react/chart'`
  - Reason: `recharts` is optional — importing any component without recharts installed no longer crashes

#### Added
- Pre-publish validation script (`verify:publish`) — tests actual npm pack + install + import

### @7onic-ui/tokens
- Version synced to 0.2.0 (no functional changes)

### Migration Guide

```tsx
// Before (v0.1.x)
import { Button, Chart, type ChartConfig } from '@7onic-ui/react'

// After (v0.2.0) — Chart uses a separate entry point
import { Button } from '@7onic-ui/react'
import { Chart, type ChartConfig } from '@7onic-ui/react/chart'
```

Non-chart imports are unchanged:
```tsx
import { Button, Card, Input } from '@7onic-ui/react'  // works as before
```

---

## [0.1.1] — 2026-04-07

### @7onic-ui/react

#### Added
- **AI Integration**: `llms.txt` included in npm package (llms.txt standard)

### @7onic-ui/tokens

#### Added
- **AI Integration**: `llms.txt` included in npm package (llms.txt standard)

### Documentation

#### Added
- AI Integration pages (`/design-tokens/ai`, `/components/ai`)
- Setup guides for Claude Code, Cursor, GitHub Copilot, ChatGPT
- `llms.txt` entry in Installation page Package Contents

#### Changed
- README: added AI Integration section, updated AI-ready feature description

---

## [0.1.0] — 2026-04-04

Initial release of 7onic Design System.

### @7onic-ui/react

#### Components (38)
- **Form**: Button, IconButton, ButtonGroup, Toggle, ToggleGroup, Segmented, Checkbox, RadioGroup, Switch, Slider, Input, Textarea, Select, Dropdown
- **Data Display**: Avatar, Badge, Card, Table
- **Chart**: BarChart, LineChart, AreaChart, PieChart, MetricCard
- **Layout**: Divider
- **Overlay**: Modal, AlertModal, Drawer, Tooltip, Popover
- **Feedback**: Alert, Toast, Progress, Spinner, Skeleton
- **Navigation**: Breadcrumb, NavigationMenu, Pagination, Tabs, Accordion

#### Features
- Namespace Export pattern for 22 compound components (`Card.Header`, `Modal.Content`, etc.)
- Backward-compatible named exports maintained
- Radix UI Primitives + CVA + forwardRef + Controlled/Uncontrolled
- Default dark color (`bg-foreground`) across all components
- 5-step size scale: xs(28) / sm(32) / md(36) / default(40) / lg(48)

### @7onic-ui/tokens

#### Token Categories (18)
- Colors (72 primitive + semantic with text/tint)
- Typography (11 sizes), FontWeight (3), FontFamily (2)
- Spacing (18), BorderRadius (9), BorderWidth (5)
- Shadows (6), IconSizes (6), ZIndex (13), Opacity (21)
- Duration (8), Easing (5), Scale (4), Breakpoints (5)
- ComponentSize (12), Animation (54), SemanticTypography (20)

#### Features
- Automated token pipeline: `figma-tokens.json` → `sync-tokens` → 9 distribution files
- Tailwind v3/v4 dual support with full opacity modifier (`/50`) via RGB channels
- CSS variables, Tailwind v3 preset, Tailwind v4 theme, JS/ESM/TypeScript/JSON outputs
- CLI tool: `npx sync-tokens` (--input / --output / --dry-run / --force)
- Breaking change detection + deprecated alias generation
