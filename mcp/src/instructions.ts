// Server instructions + create_prototype prompt text (Phase 5).
// Instructions are built from rules.json at startup so the rule summary can
// never drift from the llms SECTION 1 source; a static fallback keeps the
// server bootable if the data artifacts are unreachable.
import { loadRules, loadComponents } from './data/artifacts.js'

const FALLBACK = [
  '7onic Design System MCP server — the designer–engineer bridge: Figma tokens are the single',
  'source of truth, so code written with token classes never drifts from the design.',
  'Use list_components/get_component before writing JSX, search_tokens/suggest_tokens before',
  'any raw value, and ALWAYS run validate_code on generated TSX before returning it.',
].join(' ')

export function buildInstructions(): string {
  try {
    const { rules } = loadRules()
    const { count } = loadComponents()
    const whitelist = rules.whitelist.map((w) => `${w.num}) ${w.title}`).join(' · ')
    return [
      '# 7onic Design System server',
      '',
      '7onic is a designer–engineer bridge: Figma design tokens are the single source of truth,',
      'flowing as the SAME names from Figma through CSS variables into Tailwind classes and',
      `${count} React components. Code written with token classes never drifts from the design.`,
      '',
      '## Workflow (always in this order)',
      `1. Components first — list_components / get_component / get_component_examples (${count} components; queries accept English, Japanese, Korean).`,
      '   Size names are per component: omit `size` for the standard size and never assume `md` — many components (Input, Select, …) have no `md`, and where both exist `md` is one step smaller than `default`. Check the size row in get_component.',
      '   Same row, same height — match by height, not name: 36px = Button/IconButton/Toggle/ToggleGroup/Segmented/TabsList `md` + Input/Select `xs` · 40px = `default` + Input/Select `sm` · 48px = `lg` on both. Default sizes do not match (Button 40px, Input/Select 44px).',
      '2. Tokens for everything visual — search_tokens / get_token. Token NAMES are the API; values are user-configurable. Never hardcode a value.',
      '3. About to write a raw value (hex, px, ms)? Call suggest_tokens — the tokens hold every value a design needs. A value no token has: with a user to ask, relay the prompt it returns; with nobody to ask (autonomous agent), use the value, leave /* ds-ignore(rule-id): reason */ on that line and report it as a token candidate.',
      '4. Layout — get_layout_pattern (page padding, gaps between sections / elements / inline items, the 4/8/12 column grid; items-center for icon/text rows).',
      '5. ALWAYS validate_code on the generated TSX before returning it; fix every error and re-validate. For a file on disk pass `path` (one path or a list) so the whole file is read — a trimmed copy in `code` is not a check of the file. Guidance by topic: get_guidelines.',
      '',
      `## Allowed classes (whitelist): ${whitelist}.`,
      'This list is the whole vocabulary — the tokens hold every value a design needs: semantic colors in place of',
      'raw palette colors (they theme-switch by themselves, so dark: is not needed), token classes in place of',
      'arbitrary values (brackets are for layout h-[]/w-[]) and visual inline styles, text-* tokens that already',
      'carry their line-height (no leading-*), and 7onic components in place of native <button>/<input>/<table>.',
      'Sizes computed from data (a bar width, a waveform height) go in style: style={{ width: `${rate}%` }}.',
    ].join('\n')
  } catch {
    return FALLBACK
  }
}

export function createPrototypePrompt(brief: string, locale?: string): string {
  const lang = locale === 'ja' ? 'Japanese' : locale === 'ko' ? 'Korean' : 'English'
  return [
    `Build a 7onic Design System prototype for: ${brief}`,
    '',
    `Write user-facing copy in ${lang}. Follow this exact workflow:`,
    '',
    '1. Break the brief into screens/sections, then for each UI element call list_components',
    '   (fuzzy, multilingual) to find the 7onic component — never hand-roll HTML that a',
    '   component covers.',
    '2. For every component you will use, call get_component (props/variants/sizes) and',
    '   get_component_examples, and copy the import lines exactly as shown.',
    '3. Compose the page with get_layout_pattern recipes (section → symmetric/reading →',
    '   element). Icon/text rows always use items-center.',
    '4. Style ONLY with token classes (search_tokens). If the brief implies a raw value',
    '   (brand hex, specific px), call suggest_tokens and follow its guidance — ask the user',
    '   when there is one; otherwise keep the value with a ds-ignore comment and list it as a',
    '   token candidate.',
    '5. Run validate_code on the finished TSX (pass `path` for files on disk). Fix every error, re-run until valid, and only',
    '   then return the code. Mention any warnings you intentionally kept.',
    '',
    'Prototype quality bar: responsive (mobile-first, md:/lg: variants), dark-mode safe',
    '(semantic tokens only — no dark: prefix), accessible labels on icon-only controls.',
  ].join('\n')
}
