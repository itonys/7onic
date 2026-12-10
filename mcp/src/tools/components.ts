// Component tools (Phase 3): list_components / get_component /
// get_component_examples. Data = committed mcp/data/components.json
// (generated from llms-full.txt, drift-checked by verify-drift 4-way).
import { z } from 'zod'
import { loadComponents, type ComponentRecord } from '../data/artifacts.js'
import { componentIndex, normalizeQuery, searchWords } from '../search/fuzzy.js'

const CATEGORIES = [
  'Forms', 'Data Display', 'Layout', 'Overlay', 'Feedback', 'Navigation',
  'Charts', 'AI Components',
] as const

function importLines(rec: ComponentRecord): string[] {
  const first = rec.examples[0] ?? ''
  return first.split('\n').filter((l) => l.trim().startsWith('import '))
}

// --- list_components ---------------------------------------------------------

export const listComponentsSchema = {
  category: z.enum(CATEGORIES).optional().describe('Filter by category'),
  query: z.string().optional().describe('Fuzzy search (English/Japanese/Korean), e.g. "테이블 페이지네이션", "チャット入力"'),
}

const DEFAULT_IMPORT = '@7onic-ui/react'
const LIST_FORMAT =
  'Name [(annotation)] — Category [· compound] [· import <path> when not the default importPath] [· peer <deps>]'

/** One component per line; the default import path is stated once at the top. */
function componentLine(c: ComponentRecord): string {
  return (
    c.name + (c.annotation ? ` (${c.annotation})` : '') + ` — ${c.category}` +
    (c.compound ? ' · compound' : '') +
    (c.importPath !== DEFAULT_IMPORT ? ` · import ${c.importPath}` : '') +
    (c.peerDeps.length > 0 ? ` · peer ${c.peerDeps.join(', ')}` : '')
  )
}

export function listComponents(args: { category?: string; query?: string }) {
  const artifact = loadComponents()
  let list = artifact.components
  if (args.query) {
    list = searchWords(componentIndex(artifact, artifact.components), args.query, 10)
  }
  if (args.category) list = list.filter((c) => c.category === args.category)
  return {
    total: artifact.count,
    count: list.length,
    importPath: DEFAULT_IMPORT,
    componentsFormat: LIST_FORMAT,
    components: list.map(componentLine),
    hint: 'Call get_component for props/variants and get_component_examples for verified JSX before writing code.',
  }
}

// --- get_component -----------------------------------------------------------

export const getComponentSchema = {
  name: z.string().describe('Component name (e.g. "Button", "AlertModal", "Chart", "ChatMessage")'),
}

const PROPS_FORMAT = '[SubComponent.]name: values | type = default — description'

/** One prop per line. Enum props list their values (the type string is the
 *  same union); other props keep the documented type. `—` means no default. */
function propLine(p: ComponentRecord['props'][number]): string {
  const strip = (v: string) => v.replace(/`/g, '').replace(/\\\|/g, '|')
  const kind = p.enumValues && p.enumValues.length > 0 ? p.enumValues.join(' | ') : strip(p.type)
  const def = strip(p.default)
  return (
    (p.target ? `${p.target}.` : '') + `${p.name}: ${kind}` +
    (def && def !== '—' ? ` = ${def}` : '') +
    (p.description ? ` — ${p.description}` : '')
  )
}

/** Drop null / empty-string / empty-array fields (they carry no information). */
function dropEmpty<T extends Record<string, unknown>>(obj: T): Partial<T> {
  const out: Partial<T> = {}
  for (const [k, v] of Object.entries(obj)) {
    if (v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0)) continue
    ;(out as Record<string, unknown>)[k] = v
  }
  return out
}

export function getComponent(args: { name: string }) {
  const artifact = loadComponents()
  const q = args.name.trim().toLowerCase()
  const rec = artifact.components.find((c) => c.name.toLowerCase() === q)
  if (!rec) {
    const near = searchWords(componentIndex(artifact, artifact.components), args.name, 3).map(
      (r) => r.name,
    )
    return { found: false, name: args.name, didYouMean: near }
  }
  // `variants` and `sizeSpec` repeat the enum/size rows of `props` verbatim —
  // they stay in components.json (verify-drift, doc tables) but are not sent.
  // `related` is exactly the other components of the same category (list_components has it).
  // a11y repeats sentences of notes word for word (same source lines) — not sent.
  const { examples: _e, symbols: _s, variants: _v, sizeSpec: _z, related: _r, a11y: _a, props, ...rest } = rec
  return {
    found: true,
    ...dropEmpty(rest),
    propsFormat: PROPS_FORMAT,
    props: props.map(propLine),
    importStatement: importLines(rec),
    ...(rec.peerDeps.includes('recharts')
      ? { peerDepsNote: 'Chart components require `npm install recharts` (optional peer) and import from the @7onic-ui/react/chart subpath.' }
      : {}),
    hint: 'Named exports only (no Card.Header compound JSX — the dotted names in subComponents are shorthand for the flat Named exports). Do not override visual styles via className — use the documented props.',
  }
}

// --- get_component_examples --------------------------------------------------

export const getComponentExamplesSchema = {
  name: z.string().describe('Component name'),
  scenario: z.string().optional().describe('Optional scenario filter, e.g. "donut", "controlled", "with icon"'),
}

export function getComponentExamples(args: { name: string; scenario?: string }) {
  const artifact = loadComponents()
  const q = args.name.trim().toLowerCase()
  const rec = artifact.components.find((c) => c.name.toLowerCase() === q)
  if (!rec) {
    const near = searchWords(componentIndex(artifact, artifact.components), args.name, 3).map(
      (r) => r.name,
    )
    return { found: false, name: args.name, didYouMean: near }
  }
  let examples = rec.examples
  if (args.scenario) {
    const words = normalizeQuery(args.scenario).toLowerCase().split(/\s+/).filter(Boolean)
    const scored = rec.examples
      .map((ex) => ({ ex, score: words.filter((w) => ex.toLowerCase().includes(w)).length }))
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
    if (scored.length > 0) examples = scored.map((s) => s.ex)
  }
  return {
    found: true,
    name: rec.name,
    examples,
    note: 'Examples are machine-verified against the published package (verify-llms-examples). Keep imports exactly as shown.',
  }
}
