// Builds mcp/src/data/token-utilities.generated.ts — "CSS property → the utility
// that sets exactly that property from a design token".
//
// The table is not written by hand: every class Tailwind generates for the v3
// preset is compiled, and a row is kept only when all of the class's
// declarations come from one token (var(--spacing-*), var(--radius-*), ...) or,
// for border widths, equal a border-width token. suggest_tokens answers from
// this table, so it never names a class that sets a different property.
//
//   node scripts/build-mcp-token-utilities.js          # write the file
//   node scripts/build-mcp-token-utilities.js --check  # fail if the file is stale
const fs = require('node:fs')
const path = require('node:path')
const postcss = require('postcss')
const tailwind = require('tailwindcss')
const resolveConfig = require('tailwindcss/resolveConfig')
const { createContext } = require('tailwindcss/lib/lib/setupContextUtils')

const ROOT = path.resolve(__dirname, '..')
const OUT = path.join(ROOT, 'mcp/src/data/token-utilities.generated.ts')
const preset = require(path.join(ROOT, 'tokens/tailwind/v3-preset.js'))
const tokens = JSON.parse(fs.readFileSync(path.join(ROOT, 'tokens/json/tokens.json'), 'utf8'))

// family id → { token keys, CSS variable prefix }
const VAR_FAMILIES = {
  spacing: { keys: Object.keys(tokens.spacing), varPrefix: '--spacing-' },
  radius: { keys: Object.keys(tokens.borderRadius), varPrefix: '--radius-' },
  'z-index': { keys: Object.keys(tokens.zIndex), varPrefix: '--z-index-' },
  opacity: { keys: Object.keys(tokens.opacity), varPrefix: '--opacity-' },
  duration: { keys: Object.keys(tokens.duration), varPrefix: '--duration-' },
  'icon-sizes': { keys: Object.keys(tokens.iconSize), varPrefix: '--icon-size-' },
}
const cssKey = (k) => k.replace(/\./g, '-')

async function build() {
  const ctx = createContext(resolveConfig({ presets: [preset], content: [] }))
  const all = ctx.getClassList().filter((c) => typeof c === 'string' && !c.startsWith('-'))
  const result = await postcss([
    tailwind({
      presets: [preset],
      content: [{ raw: all.map((c) => `<i class="${c}"></i>`).join(''), extension: 'html' }],
      corePlugins: { preflight: false },
    }),
  ]).process('@tailwind utilities;', { from: undefined })

  // class → declarations (plain `.class { ... }` rules only; --tw-* internals dropped)
  const rules = {}
  result.root.walkRules((rule) => {
    if (rule.parent.type !== 'root') return
    const m = rule.selector.match(/^\.((?:\\.|[\w-])+)$/)
    if (!m) return
    const cls = m[1].replace(/\\/g, '')
    rule.walkDecls((d) => {
      if (!d.prop.startsWith('--tw')) (rules[cls] ??= []).push([d.prop, d.value])
    })
  })

  const table = {}
  const problems = []
  for (const [family, { keys, varPrefix }] of Object.entries(VAR_FAMILIES)) {
    const rows = {} // property set → utility prefix
    for (const [cls, decls] of Object.entries(rules)) {
      const vars = decls.map(([, v]) => (v.match(/^var\((--[\w-]+)\)$/) || [])[1])
      if (vars.some((v) => !v) || new Set(vars).size !== 1) continue
      if (!vars[0].startsWith(varPrefix)) continue
      const key = keys.find((k) => vars[0] === varPrefix + cssKey(k))
      if (key === undefined) continue
      const props = decls.map(([p]) => p).sort().join('+')
      // Naming rule: "<prefix>-<key>", or the bare prefix for the default key
      // (rounded = radius base). Anything else is reported, not guessed.
      let prefix
      if (cls.endsWith(`-${key}`)) prefix = cls.slice(0, -(key.length + 1))
      else if (family === 'radius' && key === 'base') prefix = cls
      else { problems.push(`${family}: ${cls} does not end with its token key "${key}"`); continue }
      if (rows[props] && rows[props] !== prefix) problems.push(`${family}: "${props}" is set by both ${rows[props]} and ${prefix}`)
      rows[props] = prefix
    }
    // Every (property set, key) pair must exist as a class.
    for (const [props, prefix] of Object.entries(rows)) {
      for (const k of keys) {
        const cls = family === 'radius' && k === 'base' ? prefix : `${prefix}-${k}`
        if (!rules[cls]) problems.push(`${family}: expected class ${cls} (${props}) was not generated`)
      }
    }
    table[family] = Object.fromEntries(Object.entries(rows).sort(([a], [b]) => a.localeCompare(b)))
  }

  // Border widths: the preset keeps Tailwind's literal px values, which equal the
  // border-width tokens. Keep utilities whose declarations are all *-width
  // properties with a token value.
  const bw = Object.fromEntries(Object.entries(tokens.borderWidth).map(([k, v]) => [k, String(v)]))
  const bwRows = {}
  for (const [cls, decls] of Object.entries(rules)) {
    if (!/^border(-[trblxyse])?(-\d+)?$/.test(cls)) continue
    if (!decls.every(([p]) => /^border(-[a-z]+)*-width$/.test(p))) continue
    const values = new Set(decls.map(([, v]) => v))
    if (values.size !== 1) continue
    const value = [...values][0]
    const key = Object.keys(bw).find((k) => bw[k] === value || `${parseFloat(bw[k])}px` === value)
    if (key === undefined) continue
    const props = decls.map(([p]) => p).sort().join('+')
    const prefix = key === '1' ? cls : cls.slice(0, -(key.length + 1))
    if (key !== '1' && !cls.endsWith(`-${key}`)) { problems.push(`border-width: ${cls} / key ${key}`); continue }
    if (bwRows[props] && bwRows[props] !== prefix) problems.push(`border-width: "${props}" is set by both ${bwRows[props]} and ${prefix}`)
    bwRows[props] = prefix
  }
  for (const [props, prefix] of Object.entries(bwRows)) {
    for (const k of Object.keys(bw)) {
      const cls = k === '1' ? prefix : `${prefix}-${k}`
      if (!rules[cls]) problems.push(`border-width: expected class ${cls} (${props}) was not generated`)
    }
  }
  table['border-width'] = Object.fromEntries(Object.entries(bwRows).sort(([a], [b]) => a.localeCompare(b)))

  if (problems.length > 0) {
    console.error('Cannot build the table:\n  ' + problems.join('\n  '))
    process.exit(1)
  }

  const lines = [
    '// ⚠️ Generated by scripts/build-mcp-token-utilities.js — DO NOT EDIT.',
    '// CSS property set (sorted, joined with "+") → utility prefix that sets exactly',
    '// those properties from a token. Class = `${prefix}-${tokenKey}`; the default key',
    '// has no suffix (radius "base" → rounded, border-width "1" → border).',
    `// Source: Tailwind ${require('tailwindcss/package.json').version} + tokens/tailwind/v3-preset.js (${Object.keys(rules).length} classes compiled).`,
    'export const TOKEN_UTILITIES: Record<string, Record<string, string>> = ' +
      JSON.stringify(table, null, 2).replace(/"/g, "'") + '\n',
  ]
  return { text: lines.join('\n'), table }
}

build().then(({ text, table }) => {
  const summary = Object.entries(table).map(([f, r]) => `${f} ${Object.keys(r).length}`).join(' · ')
  if (process.argv.includes('--check')) {
    const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : ''
    if (current !== text) {
      console.error('mcp/src/data/token-utilities.generated.ts is stale — run: node scripts/build-mcp-token-utilities.js')
      process.exit(1)
    }
    console.log(`token-utilities: up to date (${summary})`)
    return
  }
  fs.writeFileSync(OUT, text)
  console.log(`token-utilities: written (${summary})`)
})
