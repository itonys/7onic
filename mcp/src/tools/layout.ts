// get_layout_pattern (Phase 3): layout spacing recipes.
// Source: the Layout Spacing section of the docs-site spacing page and the
// Grid System section of the breakpoints page (there is no llms-full source).
// Token-scale classes are validated against the Phase 1 whitelist at runtime
// (validateRecipes) so token renames surface.
import { z } from 'zod'
import { loadDesignData } from '../data/loader.js'

const LAYOUT_TYPES = ['symmetric', 'reading', 'section', 'element', 'inline'] as const

interface Recipe {
  label: string
  classes: string
  usage: string
}

// The five types and their values are the Layout Spacing section of the docs-site
// spacing page (app/[locale]/design-tokens/spacing/page.tsx) — keep them the same as that page.
const PATTERNS: Record<(typeof LAYOUT_TYPES)[number], { description: string; recipes: Recipe[] }> = {
  symmetric: {
    description: 'Page padding, the same on X and Y — dashboards and apps (the default).',
    recipes: [
      { label: 'page padding', classes: 'p-4 md:p-6 lg:p-8 xl:p-10', usage: '16px mobile / 24px tablet (md) / 32px desktop (lg) / 40px large (xl)' },
    ],
  },
  reading: {
    description: 'Page padding with more room on Y than X — documents and blogs.',
    recipes: [
      { label: 'page padding X', classes: 'px-4 md:px-6 lg:px-8 xl:px-10', usage: '16px mobile / 24px tablet (md) / 32px desktop (lg) / 40px large (xl)' },
      { label: 'page padding Y', classes: 'py-5 md:py-8 lg:py-10 xl:py-12', usage: '20px mobile / 32px tablet (md) / 40px desktop (lg) / 48px large (xl)' },
    ],
  },
  section: {
    description: 'Gap between the large sections of a page (responsive).',
    recipes: [
      { label: 'gap between sections', classes: 'gap-4 md:gap-6 lg:gap-8', usage: '16px mobile / 24px tablet (md) / 32px desktop (lg)' },
    ],
  },
  element: {
    description: 'Gap between the elements inside a section.',
    recipes: [
      { label: 'gap between elements', classes: 'gap-4', usage: '16px' },
    ],
  },
  inline: {
    description: 'Gap between elements placed side by side.',
    recipes: [
      { label: 'gap between inline elements', classes: 'gap-2', usage: '8px — with flex items-center for icon / text rows' },
    ],
  },
}

/** Return token-scale classes in the recipes that are NOT in the whitelist
 *  (structural utilities like flex/grid-cols-* are exempt by rules item 3). */
function validateRecipes(whitelist: Set<string>): string[] {
  const tokenScale = /^(-?(p|px|py|pt|pr|pb|pl|m|mx|my|gap|gap-x|gap-y|space-x|space-y)-|text-|rounded|shadow-|duration-|icon-)/
  const invalid: string[] = []
  for (const { recipes } of Object.values(PATTERNS)) {
    for (const r of recipes) {
      for (const cls of r.classes.split(/\s+/)) {
        const bare = cls.replace(/^(sm|md|lg|xl|2xl):/, '')
        if (bare.endsWith('-auto')) continue // mx-auto etc. — structural, not token-scale
        if (tokenScale.test(bare) && !whitelist.has(bare)) invalid.push(cls)
      }
    }
  }
  return invalid
}

export const getLayoutPatternSchema = {
  type: z.enum(LAYOUT_TYPES).describe('Layout spacing type: symmetric (page padding, X = Y — dashboards, apps) / reading (page padding, Y > X — documents, blogs) / section (gap between page sections) / element (gap between elements in a section) / inline (gap between side-by-side elements)'),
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
    grid: 'Column system: 4 (mobile) / 8 (tablet, md:) / 12 (desktop, lg:). Breakpoints are token-defined: sm 640 / md 768 / lg 1024 / xl 1280 / 2xl 1536.',
    rules: 'Structural utilities only + token spacing (gap-*, p-*, space-y-*). No arbitrary values except h-[]/w-[] layout dimensions. Icon/text rows always use items-center.',
    ...(invalid.length > 0
      ? { warning: `Recipe classes missing from current token whitelist: ${invalid.join(', ')} — tokens may have been renamed.` }
      : {}),
  }
}
