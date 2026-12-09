// Phase 4 gate: the validate_code engine must (a) detect every forbidden
// pattern group from llms SECTION 1, and (b) report ZERO errors across all
// verified llms examples (false-positive sweep). Run: npm run verify-validate.
import { validateCode } from '../src/validate/engine.js'
import { loadComponents } from '../src/data/artifacts.js'
import { validateCodeTool } from '../src/tools/validate.js'
import * as fs from 'node:fs'
import * as os from 'node:os'
import * as path from 'node:path'

let failed = false
function check(label: string, ok: boolean, detail: string) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${ok ? '' : ` — ${detail}`}`)
  if (!ok) failed = true
}

// --- (a) forbidden pattern groups: each fixture must trigger its rule --------

const FIXTURES: Array<{ group: string; rule: string; code: string }> = [
  {
    group: '1. HTML instead of components',
    rule: 'html-element',
    code: `export const A = () => <button className="bg-primary rounded-lg px-4 py-2">Save</button>`,
  },
  {
    group: '2. className overriding component styles',
    rule: 'visual-override',
    code: `import { Button } from '@7onic-ui/react'
export const A = () => <Button className="bg-primary-hover rounded-full">Go</Button>`,
  },
  {
    group: '3. Raw Tailwind colors',
    rule: 'raw-color',
    code: `export const A = () => <div className="bg-blue-500 text-gray-700 border-gray-200">x</div>`,
  },
  {
    group: '4. Dark mode prefix',
    rule: 'dark-prefix',
    code: `export const A = () => <div className="bg-background dark:bg-gray-900">x</div>`,
  },
  {
    group: '5. Arbitrary values',
    rule: 'arbitrary-value',
    code: `export const A = () => <div className="p-[17px] text-[13px] rounded-[7px] z-[999]">x</div>`,
  },
  {
    group: '6. Inline styles',
    rule: 'inline-style',
    code: `export const A = () => <div style={{ color: '#333', padding: '20px' }}>x</div>`,
  },
  {
    group: '7. @apply with raw values',
    rule: 'apply-raw',
    code: 'const css = `\n.btn { @apply bg-blue-500 px-4; }\n`',
  },
  {
    group: '8. Icon sizing with w/h',
    rule: 'icon-size',
    code: `export const A = () => <svg className="w-4 h-4 shrink-0" />`,
  },
  {
    group: '9. Radix direct import',
    rule: 'radix-import',
    code: `import * as Dialog from '@radix-ui/react-dialog'`,
  },
  {
    group: '10. Unnecessary component wrappers',
    rule: 'wrapper-component',
    code: `import { Button } from '@7onic-ui/react'
function MyButton(props: any) { return <Button {...props} /> }`,
  },
  {
    group: 'Prop value outside the documented list',
    rule: 'invalid-prop-value',
    code: `import { Select } from '@7onic-ui/react'
export const A = () => <Select size="md" />`,
  },
  // Self-check extras beyond the 10 groups.
  {
    group: 'SC#9 divide without token color',
    rule: 'divide-no-color',
    code: `export const A = () => <ul className="divide-y">{null}</ul>`,
  },
  {
    group: 'SC#10 opacity on element',
    rule: 'opacity-element',
    code: `export const A = () => <div className="bg-primary opacity-10">x</div>`,
  },
  {
    group: 'Token-first leading override',
    rule: 'leading-override',
    code: `export const A = () => <p className="text-sm leading-relaxed">x</p>`,
  },
  {
    group: 'Unknown class (not in whitelist)',
    rule: 'not-in-whitelist',
    code: `export const A = () => <div className="bg-violet-500 p-7">x</div>`,
  },
]

console.log('=== (a) forbidden pattern detection ===')
for (const f of FIXTURES) {
  const r = validateCode(f.code)
  const hit = r.violations.some((v) => v.rule === f.rule)
  check(f.group, hit, `expected rule "${f.rule}", got [${r.violations.map((v) => v.rule).join(', ') || 'none'}]`)
}

// A class built from a theme variable name (text-primary-text) is not a class;
// the fix names the class that paints that variable.
console.log('=== (a0) variable-named color classes ===')
{
  const cases: Array<[string, string, string]> = [
    ['text-primary-text', 'text-primary-foreground', 'primary foreground'],
    ['hover:text-error-text', 'text-error-foreground', 'with a state prefix'],
    ['border-focus-ring/50', 'border-ring', 'with an opacity modifier'],
    ['bg-disabled-text', 'bg-disabled-foreground', 'background utility'],
  ]
  for (const [cls, want, label] of cases) {
    const r = validateCode(`export const A = () => <div className="${cls}">x</div>`)
    const v = r.violations.find((x) => x.rule === 'not-in-whitelist')
    check(`variable-named class names its class: ${label}`, Boolean(v && v.fix.includes(want)), JSON.stringify(r.violations))
  }
  const plain = validateCode(`export const A = () => <div className="bg-violet-500">x</div>`)
  check('other unknown classes keep the plain fix', plain.violations.every((v) => !v.fix.includes('--color-')), JSON.stringify(plain.violations))
}

// inline-style boundaries: sizes computed from data pass, everything else reports.
console.log('=== (a1) inline style boundaries ===')
{
  const count = (code: string) =>
    validateCode(code).violations.filter((v) => v.rule === 'inline-style').length
  check('width from data (template) passes',
    count('export const A = ({ rate }: { rate: number }) => <div className="h-2 bg-primary" style={{ width: `${rate}%` }} />') === 0, 'reported a computed width')
  check('height / min / max from data pass',
    count('export const A = ({ v, m }: { v: number; m: number }) => <div style={{ height: v * 0.4, minWidth: m, maxHeight: Math.max(v, m) }} />') === 0, 'reported a computed size')
  check('literal width still reports',
    count('export const A = () => <div style={{ width: "93%" }} />') === 1, 'literal width passed')
  check('plain template width still reports',
    count('export const A = () => <div style={{ width: `93%` }} />') === 1, 'plain template passed')
  check('computed color still reports',
    count('export const A = ({ tone }: { tone: string }) => <div style={{ color: tone }} />') === 1, 'computed color passed')
  check('a choice between literals still reports',
    count('export const A = ({ a }: { a: boolean }) => <div style={{ width: a ? "10px" : "20px" }} />') === 1, 'literal ternary passed')
  check('a sum of literals still reports',
    count('export const A = () => <div style={{ width: "10" + "px" }} />') === 1, 'literal sum passed')
  check('a choice involving data passes',
    count('export const A = ({ a, v }: { a: boolean; v: number }) => <div style={{ width: a ? `${v}%` : 0 }} />') === 0, 'computed ternary reported')
  check('data width next to a literal padding reports',
    count('export const A = ({ v }: { v: number }) => <div style={{ width: `${v}%`, padding: 20 }} />') === 1, 'mixed style passed')
}

// icon-size boundaries: square boxes keep w/h, icons still report.
console.log('=== (a1c) icon size boundaries ===')
{
  const count = (code: string) =>
    validateCode(code).violations.filter((v) => v.rule === 'icon-size').length
  check('status dot on a span passes',
    count('export const A = () => <span className="w-2 h-2 rounded-full bg-success" />') === 0, 'reported a dot')
  check('logo tile on a div passes',
    count('export const A = () => <div className="w-8 h-8 flex items-center justify-center" />') === 0, 'reported a tile')
  check('square size on a component passes',
    count('export const A = () => <Avatar className="w-6 h-6" />') === 0, 'reported a component')
  check('icon with a class that paints nothing still reports',
    count('import { Check } from "lucide-react"\nexport const A = () => <><Check className="w-4 h-4 rounded-none" /><Check className="w-5 h-5 border-0 bg-transparent" /></>') === 2, 'icon passed')
  check('svg element still reports',
    count('export const A = () => <svg className="w-4 h-4" />') === 1, 'svg passed')
  check('icon component still reports',
    count('export const A = () => <Search className="w-5 h-5" />') === 1, 'icon component passed')
}

// opacity-element boundaries: fading the whole element on purpose passes.
console.log('=== (a1b) opacity boundaries ===')
{
  const count = (code: string) =>
    validateCode(code).violations.filter((v) => v.rule === 'opacity-element').length
  check('disabled state on a colored element passes',
    count('export const A = () => <div className="bg-primary text-primary-foreground disabled:opacity-50" />') === 0, 'reported a state opacity')
  check('fade on hover passes',
    count('export const A = () => <div className="bg-background-muted opacity-70 hover:opacity-100" />') === 0, 'reported a hover fade')
  check('fade with transition passes',
    count('export const A = () => <div className="bg-background opacity-60 transition-opacity" />') === 0, 'reported a transition fade')
  check('named group / peer and aria-[] state variants pass',
    count('export const A = () => <><div className="bg-primary opacity-50 group-hover/item:opacity-100" /><div className="bg-primary opacity-50 peer-checked/x:opacity-100" /><div className="bg-primary aria-[disabled=true]:opacity-50" /></>') === 0, 'state variant reported')
  check('static opacity next to a color still warns',
    count('export const A = () => <div className="bg-primary opacity-10" />') === 1, 'static opacity passed')
}

// invalid-prop-value boundaries: what it must and must not report.
console.log('=== (a2) prop value boundaries ===')
{
  const count = (code: string) =>
    validateCode(code).violations.filter((v) => v.rule === 'invalid-prop-value').length
  check('documented values pass',
    count(`export const A = () => <><Button size="icon" /><Input size="xs" /><DropdownMenuContent size="md" /></>`) === 0, 'reported a documented value')
  check('sub-component target resolves',
    count(`export const A = () => <ModalContent size="huge" />`) === 1, 'ModalContent size not checked')
  check('ternary literal branches are checked',
    count(`export const A = ({ a }: { a: boolean }) => <Select size={a ? 'md' : 'lg'} />`) === 1, 'expected exactly the md branch')
  check('non-literal values are skipped',
    count(`export const A = ({ s }: { s: any }) => <Select size={s} />`) === 0, 'reported a variable')
  check('same name from another package is skipped',
    count(`import { Button } from 'other-ui'\nexport const A = () => <Button size="medium" />`) === 0, 'reported a foreign component')
  check('renamed import is checked',
    count(`import { Select as S } from '@7onic-ui/react'\nexport const A = () => <S size="md" />`) === 1, 'renamed import skipped')
  check('local copy via a baseUrl path is checked',
    count(`import { Select } from 'components/ui/select'\nexport const A = () => <Select size="md" />`) === 1, 'baseUrl path skipped')
  check('renamed import from another package is skipped',
    count(`import { Button as B } from 'other-ui'\nexport const A = () => <B size="medium" />`) === 0, 'foreign renamed import reported')
  check('local copy (alias import) is checked',
    count(`import { Button } from '@/components/ui/button'\nexport const A = () => <Button size="medium" />`) === 1, 'local copy not checked')
  const fix = validateCode(`export const A = () => <Select size="md" />`).violations[0]?.fix ?? ''
  check('fix lists the documented values', /xs \| sm \| default/.test(fix), fix)
}

// ds-ignore suppression + locale smoke.
console.log('=== (b) ds-ignore + locale ===')
{
  const r = validateCode(`export const A = () => (
  <div
    // ds-ignore
    className="p-[17px]"
  >x</div>
)`)
  check('ds-ignore suppresses next line', r.violations.length === 0,
    `got [${r.violations.map((v) => `${v.rule}@${v.line}`).join(', ')}]`)
  const ja = validateCode(`export const A = () => <div className="dark:bg-gray-900">x</div>`, { locale: 'ja' })
  check('locale ja message', /dark: プレフィックス/.test(ja.violations[0]?.message ?? ''), ja.violations[0]?.message ?? 'no violation')
  const ko = validateCode(`export const A = () => <div className="p-[17px]">x</div>`, { locale: 'ko' })
  check('locale ko message', /임의 값/.test(ko.violations[0]?.message ?? ''), ko.violations[0]?.message ?? 'no violation')
}

// --- (c) llms examples: zero errors (false-positive sweep) -------------------

console.log('=== (c) llms example sweep (0 errors expected) ===')
const artifact = loadComponents()
let total = 0
let errorExamples = 0
let warningCount = 0
const errorDetails: string[] = []
const warningDetails: string[] = []
for (const comp of artifact.components) {
  for (const [i, ex] of comp.examples.entries()) {
    total += 1
    const r = validateCode(ex)
    if (r.errors > 0) {
      errorExamples += 1
      for (const v of r.violations.filter((x) => x.severity === 'error')) {
        errorDetails.push(`${comp.name}#${i} L${v.line} [${v.rule}] ${v.found}`)
      }
    }
    warningCount += r.warnings
    for (const v of r.violations.filter((x) => x.severity === 'warning')) {
      warningDetails.push(`${comp.name}#${i} L${v.line} [${v.rule}] ${v.found}`)
    }
  }
}
check(`llms examples: ${total} checked, errors in ${errorExamples}`, errorExamples === 0,
  `\n  ${errorDetails.slice(0, 40).join('\n  ')}`)
// Warnings are informational (not gated) — review that each one is intended.
console.log(`INFO  llms example warnings: ${warningCount}`)
for (const w of warningDetails.slice(0, 20)) console.log(`      ${w}`)

// --- (c2) @apply: every @apply on a line and every raw class in it ---------
console.log('=== (c2) @apply in template strings ===')
{
  const found = (css: string) => validateCode('export const css = `' + css + '`')
    .violations.filter((v) => v.rule === 'apply-raw').map((v) => v.found).sort()
  check('two @apply on one line both report', JSON.stringify(found('.a { @apply bg-blue-500; } .b { @apply p-[17px]; }')) ===
    JSON.stringify(['bg-blue-500', 'p-[17px]']), JSON.stringify(found('.a { @apply bg-blue-500; } .b { @apply p-[17px]; }')))
  check('two raw classes in one @apply both report', JSON.stringify(found('.card { @apply bg-blue-500 p-[17px]; }')) ===
    JSON.stringify(['bg-blue-500', 'p-[17px]']), JSON.stringify(found('.card { @apply bg-blue-500 p-[17px]; }')))
  check('token classes in @apply stay clean', found('.card { @apply bg-primary text-foreground; }').length === 0,
    JSON.stringify(found('.card { @apply bg-primary text-foreground; }')))
}

// --- (d) path input: the server reads project source files, and only those ---
console.log('=== (d) path input ===')
{
  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'validate-path-')))
  const project = path.join(base, 'project')
  const outside = path.join(base, 'outside')
  fs.mkdirSync(path.join(project, 'src'), { recursive: true })
  fs.mkdirSync(path.join(project, 'node_modules', 'pkg'), { recursive: true })
  fs.mkdirSync(path.join(project, '.cache'), { recursive: true })
  fs.mkdirSync(outside, { recursive: true })
  const clean = `export const A = () => <div className="bg-background text-foreground p-4">ok</div>\n`
  const dirty = `export const B = () => (\n  <div className="bg-blue-500 p-[17px]">x</div>\n)\n`
  fs.writeFileSync(path.join(project, 'src', 'clean.tsx'), clean)
  fs.writeFileSync(path.join(project, 'src', 'dirty.tsx'), dirty)
  fs.writeFileSync(path.join(project, '.env'), 'SECRET=1\n')
  fs.writeFileSync(path.join(project, 'config.json'), '{}\n')
  fs.writeFileSync(path.join(project, 'node_modules', 'pkg', 'index.js'), 'module.exports = 1\n')
  fs.writeFileSync(path.join(project, '.cache', 'x.tsx'), clean)
  fs.writeFileSync(path.join(project, 'src', 'big.tsx'), '// x\n'.repeat(260_000))
  fs.writeFileSync(path.join(outside, 'secret.tsx'), clean)
  fs.symlinkSync(path.join(outside, 'secret.tsx'), path.join(project, 'src', 'link.tsx'))

  const ctx = { clientRoots: async () => [project] }
  const run = (p: string | string[], context: { clientRoots?: () => Promise<string[] | null> } = ctx) =>
    validateCodeTool({ path: p }, context) as Promise<any>

  const one = await run('src/clean.tsx')
  check('relative path is read whole', one.valid === true && one.checked.length === 1 &&
    one.checked[0].file === 'src/clean.tsx' && one.checked[0].lines === clean.split('\n').length &&
    one.checked[0].bytes === Buffer.byteLength(clean), JSON.stringify(one.checked))

  const abs = await run(path.join(project, 'src', 'dirty.tsx'))
  check('absolute path inside the project reports with file + line',
    abs.valid === false && abs.errors >= 2 && abs.violations.every((v: any) => v.file === 'src/dirty.tsx') &&
    abs.violations.some((v: any) => v.rule === 'raw-color' && v.line === 2), JSON.stringify(abs.violations.map((v: any) => [v.rule, v.line, v.file])))

  const many = await run(['src/clean.tsx', 'src/dirty.tsx'])
  check('several files: totals and per-file entries', many.checked.length === 2 && many.errors === abs.errors &&
    many.valid === false && /2 file\(s\) checked/.test(many.summary), many.summary)

  const refused: Array<[string, string, RegExp]> = [
    ['file outside the project (absolute)', path.join(outside, 'secret.tsx'), /outside the project folder/],
    ['parent traversal', '../outside/secret.tsx', /outside the project folder/],
    ['symbolic link pointing outside', 'src/link.tsx', /symbolic link/],
    ['.env', '.env', /hidden folder|unsupported/],
    ['non-source file', 'config.json', /unsupported file type/],
    ['node_modules', 'node_modules/pkg/index.js', /node_modules/],
    ['hidden folder', '.cache/x.tsx', /hidden folder/],
    ['file larger than 1 MB', 'src/big.tsx', /larger than 1 MB/],
    ['missing file', 'src/nope.tsx', /not found/],
    ['directory', 'src', /unsupported|not a file/],
  ]
  for (const [label, target, reason] of refused) {
    const r = await run(target)
    check(`refused: ${label}`, r.valid === false && r.checked.length === 0 && r.skipped?.length === 1 &&
      reason.test(r.skipped[0].reason) && r.violations.length === 0, JSON.stringify(r.skipped ?? r))
  }

  // Case: macOS and Windows file systems ignore case, so a differently-cased
  // spelling must not slip past the node_modules or home-directory checks.
  const upperModules = await run('NODE_MODULES/pkg/index.js')
  check('refused: node_modules spelled in upper case', upperModules.valid === false &&
    upperModules.checked.length === 0 && upperModules.skipped?.length === 1, JSON.stringify(upperModules))
  const upperHome = await run('src/clean.tsx', { clientRoots: async () => [os.homedir().toUpperCase()] })
  check('home directory spelled in upper case is refused', upperHome.valid === false &&
    upperHome.checked.length === 0 && /home directory/.test(upperHome.skipped?.[0]?.reason ?? ''), JSON.stringify(upperHome))
  if (process.platform === 'darwin' || process.platform === 'win32') {
    const upperFile = await run('SRC/CLEAN.tsx')
    check('differently-cased path inside the project is read and reported as stored', upperFile.valid === true &&
      upperFile.checked[0]?.file === 'src/clean.tsx', JSON.stringify(upperFile))
  }

  // An absolute path through a symbolic link to the project (macOS /tmp is a link
  // to /private/tmp) is resolved before the containment check.
  const linkedProject = path.join(base, 'project-link')
  fs.symlinkSync(project, linkedProject)
  const viaLink = await run(path.join(linkedProject, 'src', 'clean.tsx'))
  check('absolute path through a linked project folder is read', viaLink.valid === true &&
    viaLink.checked[0]?.file === 'src/clean.tsx', JSON.stringify(viaLink))
  const linkRoot = await run(path.join(linkedProject, 'src', 'clean.tsx'), { clientRoots: async () => [linkedProject] })
  check('client root given as a link, absolute path through it is read', linkRoot.valid === true, JSON.stringify(linkRoot))
  const missingInside = await run(path.join(project, 'src', 'gone.tsx'))
  check('missing absolute path inside the project: file not found', /not found/.test(missingInside.skipped?.[0]?.reason ?? ''), JSON.stringify(missingInside))

  // A .ts file is TypeScript without JSX — generic arrows and <T>x assertions parse.
  fs.writeFileSync(path.join(project, 'src', 'gen.ts'), 'export const id = <T>(a: T): T => a\nexport const s = <string>(globalThis as any).x\n')
  const tsFile = await run('src/gen.ts')
  check('.ts file parses without JSX', tsFile.valid === true && tsFile.errors === 0, JSON.stringify(tsFile))

  const twice = await run(['src/dirty.tsx', './src/dirty.tsx'])
  check('the same file under two spellings is checked once', twice.checked.length === 1 &&
    twice.errors === abs.errors, JSON.stringify(twice.checked))

  const mixed = await run(['src/clean.tsx', '.env'])
  check('a skipped file makes the result not valid', mixed.valid === false && mixed.checked.length === 1 &&
    mixed.skipped.length === 1 && mixed.errors === 0, JSON.stringify(mixed))

  const wide = await run('src/clean.tsx', { clientRoots: async () => [os.homedir()] })
  check('home directory as the project folder is refused', wide.valid === false && wide.checked.length === 0 &&
    /home directory/.test(wide.skipped[0].reason), JSON.stringify(wide.skipped))

  const cwdBefore = process.cwd()
  process.chdir(project)
  const fallback = await run('src/clean.tsx', {})
  process.chdir(cwdBefore)
  check('without client roots the working directory is the project', fallback.valid === true &&
    fallback.checked[0]?.file === 'src/clean.tsx', JSON.stringify(fallback))

  const snippet = await validateCodeTool({ code: dirty }) as any
  check('code input reports what was checked', snippet.checked.length === 1 &&
    snippet.checked[0].lines === dirty.split('\n').length && snippet.checked[0].bytes === Buffer.byteLength(dirty) &&
    snippet.violations.every((v: any) => v.file === undefined), JSON.stringify(snippet.checked))

  const both = await validateCodeTool({ code: clean, path: 'src/clean.tsx' }, ctx) as any
  const neither = await validateCodeTool({}, ctx) as any
  check('code and path together, or neither, validates nothing', both.valid === false && neither.valid === false &&
    both.checked.length === 0 && neither.checked.length === 0, JSON.stringify([both.summary, neither.summary]))

  fs.rmSync(base, { recursive: true, force: true })
}

console.log(failed ? 'RESULT: FAIL' : 'RESULT: OK')
process.exit(failed ? 1 : 0)
