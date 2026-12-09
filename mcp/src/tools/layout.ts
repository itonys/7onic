// get_layout_pattern (Phase 3): curated responsive layout recipes.
// No llms-full source exists for layout archetypes — recipes are curated
// here, restricted to structural utilities + token classes. Token-scale
// classes are validated against the Phase 1 whitelist at runtime so token
// renames surface as a warning instead of silently drifting.
import { z } from 'zod'
import { loadDesignData } from '../data/loader.js'

const LAYOUT_TYPES = ['symmetric', 'reading', 'section', 'element', 'inline'] as const

interface Recipe {
  label: string
  classes: string
  usage: string
}

const PATTERNS: Record<(typeof LAYOUT_TYPES)[number], { description: string; recipes: Recipe[] }> = {
  symmetric: {
    description: 'Equal-weight columns that stack on mobile (mobile-first, token gaps).',
    recipes: [
      { label: '2-column', classes: 'grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6', usage: 'Two cards / form halves' },
      { label: '3-column', classes: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6', usage: 'Card grid, feature list' },
      { label: '12-column canvas', classes: 'grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4', usage: 'Dashboard canvas — place children with col-span-* (4 mobile / 8 tablet / 12 desktop)' },
    ],
  },
  reading: {
    description: 'Single centered prose column with a comfortable measure.',
    recipes: [
      { label: 'prose column', classes: 'mx-auto w-full max-w-3xl px-4 md:px-6', usage: 'Article, docs page body' },
      { label: 'prose flow', classes: 'space-y-4', usage: 'Paragraph rhythm inside the column' },
    ],
  },
  section: {
    description: 'Page-level section wrapper with vertical rhythm.',
    recipes: [
      { label: 'section padding', classes: 'py-12 md:py-16', usage: 'Top-level page section' },
      { label: 'section content', classes: 'space-y-6', usage: 'Blocks inside a section' },
      { label: 'section heading', classes: 'space-y-2', usage: 'Title + description pair' },
    ],
  },
  element: {
    description: 'Component-level composition (always items-center for icon/text rows).',
    recipes: [
      { label: 'vertical stack', classes: 'flex flex-col gap-2', usage: 'Label + control + helper' },
      { label: 'horizontal row', classes: 'flex items-center gap-2', usage: 'Icon + text (gap follows iconTextPairs), button row in a card — items-center aligns them, so no mt-* nudges' },
      { label: 'form field', classes: 'flex flex-col gap-1.5', usage: 'Use the Field component when label/error handling is needed' },
      { label: 'space-between row', classes: 'flex items-center justify-between gap-4', usage: 'Card header with action' },
    ],
  },
  inline: {
    description: 'Inline-level grouping inside text or table cells.',
    recipes: [
      { label: 'badge + text', classes: 'inline-flex items-center gap-1', usage: 'Status badge next to a label' },
      { label: 'icon + label', classes: 'inline-flex items-center gap-2', usage: 'Inline icon with text (icon-sm/icon-xs sizing)' },
    ],
  },
}

// One value per role, taken from the components and the docs-site spacing
// page. Returned with every pattern so a screen reuses the same gap for the
// same kind of element instead of picking a new step each time.
const SPACING_ROLES: Recipe[] = [
  { label: 'page padding', classes: 'p-4 md:p-6 lg:p-8', usage: 'Outer padding of a page' },
  { label: 'between sections', classes: 'gap-6 md:gap-8', usage: 'Top-level sections of a page' },
  { label: 'between blocks in a section', classes: 'gap-6', usage: 'Cards, tables, charts inside one section' },
  { label: 'between elements in a card', classes: 'gap-4', usage: 'Content stacked inside CardContent' },
  { label: 'between form fields', classes: 'gap-3', usage: 'Field after Field in a form' },
  { label: 'button row in a card or section', classes: 'gap-2', usage: 'CardFooter already applies it' },
  { label: 'dialog footer buttons', classes: 'gap-3', usage: 'ModalFooter / DrawerFooter already apply it' },
  { label: 'card padding', classes: '', usage: 'Card size prop (sm / default / lg) sets it — CardHeader, CardContent and CardFooter carry the padding' },
]

// Icon and gap follow the text size beside them (Button xs–lg uses these).
const ICON_TEXT_PAIRS: Recipe[] = [
  { label: 'text-xs', classes: 'icon-xs gap-1', usage: 'flex items-center' },
  { label: 'text-sm', classes: 'icon-xs gap-2', usage: 'flex items-center' },
  { label: 'text-md / text-base', classes: 'icon-sm gap-2', usage: 'flex items-center' },
  { label: 'text-lg', classes: 'icon-md gap-3', usage: 'flex items-center' },
]

// Token-scale classes missing from the live whitelist. Structural utilities
// (flex, grid-cols-N) and -auto suffixed classes are exempt (whitelist rule #3).
function validateRecipes(whitelist: Set<string>): string[] {
  const tokenScale = /^(-?(p|px|py|pt|pr|pb|pl|m|mx|my|gap|gap-x|gap-y|space-x|space-y)-|text-|rounded|shadow-|duration-|icon-)/
  const invalid: string[] = []
  const groups = [...Object.values(PATTERNS).map((p) => p.recipes), SPACING_ROLES, ICON_TEXT_PAIRS]
  for (const recipes of groups) {
    for (const r of recipes) {
      for (const cls of r.classes.split(/\s+/).filter(Boolean)) {
        const bare = cls.replace(/^(sm|md|lg|xl|2xl):/, '')
        if (bare.endsWith('-auto')) continue
        if (tokenScale.test(bare) && !whitelist.has(bare)) invalid.push(cls)
      }
    }
  }
  return invalid
}

export const getLayoutPatternSchema = {
  type: z.enum(LAYOUT_TYPES).describe('Layout archetype: symmetric (equal columns) / reading (prose column) / section (page rhythm) / element (component composition) / inline (in-text grouping)'),
  context: z.string().optional().describe('What is being laid out, e.g. "dashboard cards", "login form"'),
}

export function getLayoutPattern(args: { type: (typeof LAYOUT_TYPES)[number]; context?: string }) {
  const data = loadDesignData()
  const invalid = validateRecipes(new Set(data.whitelist.classes))
  const pattern = PATTERNS[args.type]
  return {
    type: args.type,
    ...(args.context ? { context: args.context } : {}),
    description: pattern.description,
    recipes: pattern.recipes,
    spacingRoles: SPACING_ROLES,
    iconTextPairs: ICON_TEXT_PAIRS,
    grid: 'Column system: 4 (mobile) / 8 (tablet, md:) / 12 (desktop, lg:). Breakpoints are token-defined: sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536.',
    rules: 'Structural utilities only + token spacing (gap-*, p-*, space-y-*). No arbitrary values except h-[]/w-[] layout dimensions. Icon/text rows always use items-center. One role, one value: use spacingRoles and iconTextPairs, and give every element of the same role the same gap across the screen; a role not listed gets one value chosen once and reused.',
    ...(invalid.length > 0
      ? { warning: `Recipe classes missing from the current token whitelist: ${invalid.join(', ')} — tokens may have been renamed.` }
      : {}),
  }
}
