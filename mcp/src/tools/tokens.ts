// Token tools (Phase 3): search_tokens / get_token / suggest_tokens.
// Handlers are pure functions returning JSON-serializable objects; the MCP
// wrapping stays in server.ts. The custom-value confirmation prompt is
// locale-aware (en/ja/ko — Phase 0 decision #2, trilingual project).
import { z } from 'zod'
import { differenceEuclidean, parse } from 'culori'
import { loadDesignData, SPACING_UTILS } from '../data/loader.js'
import { TOKEN_UTILITIES } from '../data/token-utilities.generated.js'
import { tokenIndex, searchWords, normalizeQuery, type TokenEntry } from '../search/fuzzy.js'

export const TOKEN_CATEGORIES = [
  'colors', 'typography', 'spacing', 'shadows', 'opacity', 'radius',
  'border-width', 'icon-sizes', 'breakpoints', 'z-index', 'duration',
  'easing', 'scale', 'animation',
] as const

export const LOCALES = ['en', 'ja', 'ko'] as const
export type Locale = (typeof LOCALES)[number]

const NO_SUGGESTION: Record<Locale, string> = { en: 'none', ja: 'なし', ko: '없음' }

const CUSTOM_VALUE_PROMPT: Record<Locale, string> = {
  en: 'This value is not a token yet. With a user to ask, ask: "This value is not in the design tokens. Use a close token ({suggestions}), or apply this value?" With nobody to ask (autonomous agent) and the design needs it: use the value, leave /* ds-ignore(rule-id): reason */ on that line, and report it as a token candidate.',
  ja: 'この値はまだトークンにありません。確認できるユーザーがいれば確認してください:「この値はデザイントークンにありません。近いトークン({suggestions})を使いますか? それともこの値を適用しますか?」確認できる相手がいない場合(自動実行のエージェント)でデザインに必要なら、その値を使って該当行に /* ds-ignore(rule-id): 理由 */ を残し、「トークン追加候補」として報告してください。',
  ko: '이 값은 아직 토큰에 없습니다. 물을 사용자가 있으면 확인하세요: "이 값은 디자인 토큰에 없습니다. 가까운 토큰({suggestions})을 쓸까요, 이 값을 적용할까요?" 물을 사람이 없고 (자동 실행 에이전트) 디자인에 필요하면 값을 쓰고 그 줄에 /* ds-ignore(rule-id): 이유 */ 를 남긴 뒤 "토큰 추가 후보" 로 보고하세요.',
}

function publicEntry(e: TokenEntry) {
  const { keywords: _k, ...rest } = e
  return rest
}

// The whitelist as a Set, rebuilt only when the token files change (loadDesignData
// returns the same object until then).
let whitelistCache: { data: unknown; set: Set<string> } | null = null
function whitelistSet(data: { whitelist: { classes: string[] } }): Set<string> {
  if (!whitelistCache || whitelistCache.data !== data) {
    whitelistCache = { data, set: new Set(data.whitelist.classes) }
  }
  return whitelistCache.set
}

/** Same entry with `cls` first in `classes` (the class the caller asked about). */
function withClassFirst(e: TokenEntry, cls: string): TokenEntry {
  return { ...e, classes: [cls, ...e.classes.filter((c) => c !== cls)] }
}

// Longest prefix first so "gap-x-4" resolves to gap-x, not gap.
const SPACING_UTILS_BY_LENGTH = [...SPACING_UTILS].sort((a, b) => b.length - a.length)

/**
 * A spacing class such as "h-9" / "mt-4" / "-top-2" → its utility and token
 * name. `entry.classes` lists only a few representative utilities (p, m, gap,
 * px, py), so the other spacing utilities are resolved from the same list the
 * whitelist is generated from.
 */
function parseSpacingClass(cls: string): { util: string; name: string } | null {
  const bare = cls.replace(/^-/, '')
  for (const util of SPACING_UTILS_BY_LENGTH) {
    if (bare.startsWith(`${util}-`)) return { util, name: bare.slice(util.length + 1) }
  }
  return null
}

/** "paddingLeft" / " Padding-Left " / "padding left" → "padding-left". */
function normalizeProperty(property: string): string {
  return property.trim().replace(/([a-z])([A-Z])/g, '$1-$2').replace(/[\s_]+/g, '-').toLowerCase()
}

// Other spellings of a property → the property set used as key in TOKEN_UTILITIES
// (sorted, joined with "+"). Only equivalences — nothing here picks a class.
const PROPERTY_ALIASES: Record<string, string> = {
  'padding-inline': 'padding-left+padding-right', 'padding-x': 'padding-left+padding-right',
  'padding-block': 'padding-bottom+padding-top', 'padding-y': 'padding-bottom+padding-top',
  'margin-inline': 'margin-left+margin-right', 'margin-x': 'margin-left+margin-right',
  'margin-block': 'margin-bottom+margin-top', 'margin-y': 'margin-bottom+margin-top',
  'inset-inline': 'left+right', 'inset-x': 'left+right',
  'inset-block': 'bottom+top', 'inset-y': 'bottom+top',
  size: 'height+width',
  'grid-gap': 'gap', 'grid-row-gap': 'row-gap', 'grid-column-gap': 'column-gap',
  radius: 'border-radius', corner: 'border-radius', 'corner-radius': 'border-radius',
  border: 'border-width',
  duration: 'transition-duration',
  'z': 'z-index', zindex: 'z-index', layer: 'z-index',
  alpha: 'opacity',
  leading: 'line-height', tracking: 'letter-spacing',
  text: 'font-size', font: 'font-size', 'text-size': 'font-size',
  shadow: 'box-shadow', elevation: 'box-shadow',
}

type PropertyTarget =
  /** A utility of the compiled table sets exactly this property from a token. */
  | { kind: 'utility'; category: string; prefix: string }
  /** Token categories without a per-property utility table (text-*, font-*, shadow-*). */
  | { kind: 'category'; categories: string[] }
  /** "spacing" / "space": a spacing value, property not named. */
  | { kind: 'spacing-unspecified' }
  | { kind: 'line-height' }
  /** No token utility sets this property. */
  | { kind: 'none' }

function resolveProperty(property: string): PropertyTarget {
  const raw = normalizeProperty(property)
  if (raw === 'icon' || raw === 'icon-size') return { kind: 'utility', category: 'icon-sizes', prefix: 'icon' }
  if (raw === 'spacing' || raw === 'space') return { kind: 'spacing-unspecified' }
  const p = PROPERTY_ALIASES[raw] ?? raw
  if (p === 'line-height') return { kind: 'line-height' }
  if (p === 'font-size' || p === 'font-weight' || p === 'font-family') return { kind: 'category', categories: ['typography'] }
  if (p === 'box-shadow') return { kind: 'category', categories: ['shadows'] }
  for (const [category, rows] of Object.entries(TOKEN_UTILITIES)) {
    if (category === 'icon-sizes') continue // "height+width" is spacing's size-*; icons are asked by name
    const prefix = rows[p]
    if (prefix) return { kind: 'utility', category, prefix }
  }
  return { kind: 'none' }
}

/** Class of a compiled-table utility for one token (default keys carry no suffix). */
function utilityClass(category: string, prefix: string, tokenName: string): string {
  if (category === 'radius' && tokenName === 'base') return prefix
  if (category === 'border-width' && tokenName === '1') return prefix
  return `${prefix}-${tokenName}`
}

// --- search_tokens -----------------------------------------------------------

export const searchTokensSchema = {
  query: z.string().describe('Search text (English/Japanese/Korean): token name, class, or purpose e.g. "main text color", "余白", "그림자"'),
  category: z.enum(TOKEN_CATEGORIES).optional().describe('Limit to one token category'),
}

export function searchTokens(args: { query: string; category?: string }) {
  const data = loadDesignData()
  const { fuse } = tokenIndex(data)
  const results = searchWords(fuse, args.query, 30)
    .filter((e) => !args.category || e.category === args.category)
    .slice(0, 10)
  return {
    query: args.query,
    count: results.length,
    results: results.map(publicEntry),
    hint:
      results.length === 0
        ? 'No match. Try broader terms (color/spacing/typography) or pass a category.'
        : 'Use the listed classes as-is — a class name can differ from its CSS variable (--color-primary-text is painted by text-primary-foreground), so never build a class from cssVar. Token values are user-configurable — the NAMES are the API; never hardcode values.',
  }
}

// --- get_token ---------------------------------------------------------------

export const getTokenSchema = {
  name: z.string().describe('Token name, CSS variable, or utility class (e.g. "primary", "--color-text", "text-sm")'),
}

export function getToken(args: { name: string }) {
  const data = loadDesignData()
  const { entries, fuse } = tokenIndex(data)
  const q = args.name.trim().replace(/^--/, '').toLowerCase()
  // "spacing-3.5" is written "--spacing-3-5" as a CSS variable.
  const qVar = q.replace(/\./g, '-')
  let matches = entries.filter(
    (e) =>
      e.name.toLowerCase() === q ||
      e.cssVar.replace(/^--/, '').toLowerCase() === q ||
      e.cssVar.replace(/^--/, '').toLowerCase() === qVar ||
      e.classes.some((c) => c.toLowerCase() === q),
  )
  // A spacing class outside the representative list (h-9, mt-4, top-2, size-9).
  if (matches.length === 0 && whitelistSet(data).has(q)) {
    const parsed = parseSpacingClass(q)
    if (parsed) {
      matches = entries
        .filter((e) => e.category === 'spacing' && e.name === parsed.name)
        .map((e) => withClassFirst(e, q))
    }
  }
  // A theme variable name without its prefix ("primary-text" for
  // --color-primary-text). Its class may be named differently
  // (text-primary-foreground), so say which class paints it.
  if (matches.length === 0) {
    const byVar = entries.filter(
      (e) => e.category === 'colors' && e.cssVar.replace(/^--color-/, '').toLowerCase() === q,
    )
    if (byVar.length > 0) {
      return {
        found: true,
        matches: byVar.map(publicEntry),
        note: `"${args.name}" is the CSS variable --color-${q}, not a class name. Use the classes listed in matches (e.g. ${byVar[0].classes.find((c) => c.startsWith('text-')) ?? byVar[0].classes[0] ?? byVar[0].name}).`,
      }
    }
  }
  if (matches.length === 0) {
    const near = searchWords(fuse, args.name, 3).map((e) => e.name)
    return { found: false, name: args.name, didYouMean: near }
  }
  return {
    found: true,
    matches: matches.map(publicEntry),
    note: 'Semantic color tokens switch light/dark automatically via CSS variables — never use the dark: prefix. Typography tokens pair font-size with line-height — never override with leading-*.',
  }
}

// --- suggest_tokens ----------------------------------------------------------

export const suggestTokensSchema = {
  value: z.string().describe('A raw value the code wants to use: "#FF5733", "rgb(...)", "13px", "0.5rem", "250ms", "0.8"'),
  property: z.string().optional().describe('CSS property context (e.g. "font-size", "padding", "border-radius", "z-index") to narrow the category'),
  locale: z.enum(LOCALES).optional().describe('Language for the user-facing confirmation prompt (default: en)'),
}

/** "0.8125rem (13px) / line-height 1.25rem (20px)" → 20 */
function entryLineHeightPx(e: TokenEntry): number | null {
  const m = e.value.match(/line-height\s+([\d.]+)(rem|px)/)
  if (!m) return null
  return m[2] === 'rem' ? parseFloat(m[1]) * 16 : parseFloat(m[1])
}

function entryPx(e: TokenEntry): number | null {
  const m = e.value.match(/^([\d.]+)(rem|px|ms)/)
  if (!m) return null
  const n = parseFloat(m[1])
  return m[2] === 'rem' ? n * 16 : n
}

export function suggestTokens(args: { value: string; property?: string; locale?: Locale }) {
  const data = loadDesignData()
  const { entries } = tokenIndex(data)
  const value = args.value.trim()
  const locale: Locale = args.locale ?? 'en'
  const prompt = (names: string) =>
    CUSTOM_VALUE_PROMPT[locale].replace('{suggestions}', names)

  // Color input?
  const looksColor = /^#|^rgb|^hsl|^oklch|^hwb/i.test(value)
  const parsed = looksColor ? parse(value) : undefined
  if (parsed) {
    const delta = differenceEuclidean('oklab')
    const ranked = entries
      .filter((e) => e.category === 'colors')
      .map((e) => {
        const c = parse(e.value)
        return c ? { entry: e, delta: delta(parsed, c) } : null
      })
      .filter((x): x is { entry: TokenEntry; delta: number } => x !== null)
      .sort((a, b) => a.delta - b.delta)
      .slice(0, 3)
    const exact = ranked.length > 0 && ranked[0].delta < 0.01
    const names = ranked.map((r) => r.entry.name).join(', ')
    return {
      input: value,
      interpreted: 'color',
      exact,
      matches: ranked.map((r) => ({ ...publicEntry(r.entry), deltaEOK: Number(r.delta.toFixed(4)) })),
      guidance: exact
        ? `Exact token match — use ${ranked[0].entry.classes[0] ?? ranked[0].entry.name} instead of the raw value.`
        : 'This exact color is NOT in the token system. Do not apply it on your own — confirm with the user first.',
      ...(exact ? {} : { userPrompt: prompt(names) }),
    }
  }

  // --- dimension / duration / unitless
  const dim = value.match(/^(-?[\d.]+)(px|rem|ms|s)?$/)
  if (!dim) {
    return {
      input: value,
      interpreted: 'unknown',
      guidance: 'Pass a color (#hex/rgb/hsl), a dimension (px/rem), a duration (ms), or a unitless 0–1 opacity.',
    }
  }
  const n = parseFloat(dim[1])
  const unit = dim[2] ?? ''
  let categories: string[]
  let targetPx: number
  if (unit === 'ms' || unit === 's') {
    categories = ['duration']
    targetPx = unit === 's' ? n * 1000 : n
  } else if (unit === '') {
    categories = n <= 1 ? ['opacity', 'scale'] : ['z-index', 'opacity']
    targetPx = n
  } else {
    targetPx = unit === 'rem' ? n * 16 : n
    categories = ['typography', 'spacing', 'radius', 'icon-sizes', 'border-width']
  }
  const prop = args.property ? normalizeProperty(args.property) : ''
  const target = prop ? resolveProperty(prop) : null
  if (target?.kind === 'utility') categories = [target.category]
  else if (target?.kind === 'category') categories = target.categories
  else if (target?.kind === 'spacing-unspecified') categories = ['spacing']

  // No token utility sets this property: say so. Do not answer with a class of
  // another property.
  if (target?.kind === 'none') {
    return {
      input: value,
      interpreted: unit === 'ms' || unit === 's' ? 'duration' : unit === '' ? 'number' : 'dimension',
      exact: false,
      matches: [],
      guidance: `No token utility sets ${prop}. If the design needs this value, follow userPrompt (ask the user, or with nobody to ask use it with a ds-ignore comment and report it as a token candidate).`,
      userPrompt: prompt(NO_SUGGESTION[locale]),
    }
  }

  // line-height: each text-* token sets its own, so it is not chosen separately.
  // Callers asking for it want either that, or room between lines / rows —
  // which is spacing. Answer both: the text tokens with their line-heights, and
  // the spacing utilities for the asked value.
  if (target?.kind === 'line-height') {
    const pairs = entries
      .filter((e) => e.category === 'typography' && e.classes.length > 0 && entryLineHeightPx(e) !== null)
      .map((e) => `${e.classes[0]} ${entryPx(e)}px / ${entryLineHeightPx(e)}px`)
      .join(' · ')
    const wl = whitelistSet(data)
    const spacing = entries
      .filter((e) => e.category === 'spacing' && e.classes.length > 0)
      .map((e) => ({ entry: e, px: entryPx(e) }))
      .filter((x): x is { entry: TokenEntry; px: number } => x.px !== null)
      .map((x) => ({ entry: x.entry, diff: Math.abs(x.px - targetPx) }))
      .sort((a, b) => a.diff - b.diff)
      .slice(0, 3)
      .map((s) => {
        const between = [`gap-${s.entry.name}`, `py-${s.entry.name}`, `space-y-${s.entry.name}`].filter((c) => wl.has(c))
        return { ...s, entry: { ...s.entry, classes: [...between, ...s.entry.classes.filter((c) => !between.includes(c))] } }
      })
    const exactSpacing = spacing.length > 0 && spacing[0].diff === 0
    const textPart = `Line-height is set by the text size token, not on its own: ${pairs}. Use the text token of the size you need.`
    return {
      input: value,
      interpreted: 'dimension',
      exact: exactSpacing,
      matches: spacing.map((s) => ({ ...publicEntry(s.entry), difference: s.diff })),
      guidance: exactSpacing
        ? `${textPart} To put room between lines, rows or elements, use spacing — ${value} is ${spacing[0].entry.classes.slice(0, 3).join(' / ')}.`
        : `${textPart} To put room between lines, rows or elements, use spacing — no spacing token is ${value}; the closest ones are listed. If the design needs this exact value, follow userPrompt (ask the user, or with nobody to ask use it with a ds-ignore comment and report it as a token candidate).`,
      ...(exactSpacing ? {} : { userPrompt: prompt(spacing.map((s) => s.entry.classes[0]).join(', ')) }),
    }
  }

  const scored = entries
    .filter((e) => categories.includes(e.category) && e.classes.length > 0)
    .map((e) => {
      // Unitless categories (opacity/scale/z-index) compare raw numbers.
      const raw = parseFloat(e.value)
      const px = unit === '' ? (Number.isNaN(raw) ? null : raw) : entryPx(e)
      return px === null ? null : { entry: e, diff: Math.abs(px - targetPx) }
    })
    .filter((x): x is { entry: TokenEntry; diff: number } => x !== null)
    .sort((a, b) => a.diff - b.diff)
    .slice(0, 3)

  // The caller named a property the compiled table covers: answer with the
  // utility that sets exactly that property (h-9 for height, rounded-tl-md for
  // border-top-left-radius), not the first representative class.
  const whitelist = whitelistSet(data)
  const shown = scored.map((s) => {
    if (target?.kind !== 'utility' || s.entry.category !== target.category) return s
    const cls = utilityClass(target.category, target.prefix, s.entry.name)
    return whitelist.has(cls) ? { ...s, entry: withClassFirst(s.entry, cls) } : s
  })
  // "spacing" without a property: name the token, not a padding class.
  const unknownUtil = target?.kind === 'spacing-unspecified' && shown.length > 0

  const exact = shown.length > 0 && shown[0].diff === 0
  const names = shown.map((s) => s.entry.classes[0] ?? s.entry.name).join(', ')
  return {
    input: value,
    interpreted: unit === 'ms' || unit === 's' ? 'duration' : unit === '' ? 'number' : 'dimension',
    exact,
    matches: shown.map((s) => ({ ...publicEntry(s.entry), difference: s.diff })),
    guidance: exact
      ? unknownUtil
        ? `Exact token match — spacing ${shown[0].entry.name} (${shown[0].entry.value}). Write it with the utility of the property you are setting (h-, w-, gap-, p-, m-, ...); the listed classes are utilities of the same token.`
        : `Exact token match — use ${shown[0].entry.classes[0] ?? shown[0].entry.name} instead of the arbitrary value.`
      : 'No exact token — the closest ones are listed. If the design needs this exact value, follow userPrompt (ask the user, or with nobody to ask use it with a ds-ignore comment and report it as a token candidate).',
    ...(exact ? {} : { userPrompt: prompt(names) }),
  }
}
