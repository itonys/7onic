/**
 * verify-publish.ts — Pre-publish validation script
 *
 * Tests the actual npm package by packing, installing in a temp directory,
 * and verifying imports work correctly. Ensures:
 * - Main entry works without recharts
 * - Chart entry fails gracefully without recharts
 * - Chart entry works with recharts
 * - All expected dist files exist
 * - TypeScript declarations are present
 *
 * Two ways to run it:
 * - `npm run verify:publish` (local, default): install and import checks only. The root
 *   package.json carries no `engines` (see scripts/publish-engines.mjs), so it is not checked.
 * - `npm run verify:publish -- --release` (release job and CI, via `verify:release`): the same
 *   checks, plus the packed package must declare exactly the published `engines`. The script
 *   never adds the value itself — a missing or wrong value fails the run.
 *
 * Everything it creates lives in one temp directory made for this run and removed on exit,
 * whether the run passes or fails. Files in the project root are left alone.
 */

import { execSync } from 'child_process'
import { mkdirSync, mkdtempSync, writeFileSync, rmSync, existsSync, readFileSync } from 'fs'
import { join } from 'path'

import { tmpdir } from 'os'

import { PUBLISH_ENGINES, describeEngines, isPublishEngines } from './publish-engines.mjs'

const ROOT = process.cwd()

// Options are checked before anything is created. An option this script does not know
// (a typo such as --relase) must not fall through to the local mode, which skips the
// engines check — the run would pass while checking less than the caller asked for.
const KNOWN_OPTIONS = ['--release']
const options = process.argv.slice(2)
const unknownOptions = options.filter((o) => !KNOWN_OPTIONS.includes(o))
if (unknownOptions.length > 0) {
  console.error(`\n❌ verify-publish: unknown option ${unknownOptions.join(' ')}`)
  console.error('   Usage: npm run verify:publish            (local)')
  console.error('          npm run verify:publish -- --release   (release job / CI)\n')
  process.exit(2)
}
const RELEASE = options.includes('--release')

// One directory per run: the tarball goes to PACK, the test project to TMP.
const WORK = mkdtempSync(join(tmpdir(), 'verify-publish-'))
// Registered right after the directory exists, so it is removed on every exit path:
// pass, fail, or an error thrown by any later line (reading package.json included).
// Only what this run created is removed — nothing in the project root is touched.
process.on('exit', () => rmSync(WORK, { recursive: true, force: true }))
const PACK = join(WORK, 'pack')
const TMP = join(WORK, 'project')
// Third-party packages install under a 72h release-age cooldown: this script runs them
// (require, esbuild) inside the publish job, which holds the npm publish permission. Our own
// package is a local tarball, which --before does not filter.
// VERIFY_PUBLISH_LATEST=1 installs the newest versions instead, to catch a conflict with a
// release from the last 72h. Only use it where nothing can publish (ci.yml read-only job).
const LATEST = process.env.VERIFY_PUBLISH_LATEST === '1'
const INSTALL = LATEST
  ? 'npm install --ignore-scripts'
  : `npm install --ignore-scripts --before=${new Date(Date.now() - 72 * 3600 * 1000).toISOString()}`
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf-8'))

let passed = 0
let failed = 0

function log(icon: string, msg: string) {
  console.log(`  ${icon} ${msg}`)
}

function pass(msg: string) {
  log('✅', msg)
  passed++
}

function fail(msg: string) {
  log('❌', msg)
  failed++
}

function run(cmd: string, cwd?: string): string {
  // Strip color forcing from the inherited env: FORCE_COLOR (e.g. set by CI or
  // agent harnesses) makes `node -e "console.log(n)"` wrap numbers in ANSI
  // codes, turning parseInt() of captured output into NaN.
  // (Record type: the project narrows NodeJS.ProcessEnv, which would reject
  // the delete of keys it does not declare.)
  const env: Record<string, string | undefined> = { ...process.env, NO_COLOR: '1' }
  delete env.FORCE_COLOR
  delete env.CLICOLOR_FORCE
  return execSync(cmd, {
    cwd: cwd ?? ROOT,
    stdio: 'pipe',
    encoding: 'utf-8',
    env: env as NodeJS.ProcessEnv,
  })
}

// ── Main ─────────────────────────────────────────────────────────────────────

console.log('\n🔍 verify-publish: Pre-publish package validation\n')
console.log(LATEST
  ? '  Third-party packages: newest versions (VERIFY_PUBLISH_LATEST=1)\n'
  : '  Third-party packages: published at least 72h ago (--before)\n')
console.log(RELEASE
  ? '  Mode: release — the packed package must declare the published engines\n'
  : '  Mode: local — engines not checked (release job only: npm run verify:release)\n')

// ── Step 0: Published dependencies whitelist ────────────────────────────────
// Everything in `dependencies` is installed into every user's project. Docs-site
// or CLI build tooling placed there leaks to users (2026-10: next-intl pulled a
// full Next.js install into Vite projects since 0.3.0). Only packages the
// library code imports at runtime may be listed; anything else belongs in
// devDependencies (or peerDependencies when the user must provide it).

console.log('[0/5] Checking published dependencies...')

const ALLOWED_DEPENDENCY = (name: string) =>
  name.startsWith('@radix-ui/react-') ||
  ['class-variance-authority', 'clsx', 'tailwind-merge'].includes(name)

const publishedDeps = Object.keys((pkg.dependencies ?? {}) as Record<string, string>)
const unexpectedDeps = publishedDeps.filter((d) => !ALLOWED_DEPENDENCY(d))
if (unexpectedDeps.length === 0) {
  pass(`dependencies: ${publishedDeps.length} allowed (Radix + cva/clsx/tailwind-merge)`)
} else {
  fail(`dependencies not allowed in the published package: ${unexpectedDeps.join(', ')} — move to devDependencies`)
}

// ── Step 1: Check dist files exist ──────────────────────────────────────────

console.log('[1/5] Checking dist files...')

const requiredFiles = [
  'dist/index.js', 'dist/index.mjs', 'dist/index.d.ts',
  'dist/chart.js', 'dist/chart.mjs', 'dist/chart.d.ts',
]

for (const file of requiredFiles) {
  if (existsSync(join(ROOT, file))) {
    pass(file)
  } else {
    fail(`${file} — missing`)
  }
}

// ── Step 2: Verify recharts isolation ───────────────────────────────────────

console.log('\n[2/5] Verifying recharts isolation...')

const indexContent = run(`cat dist/index.js`)
const chartContent = run(`cat dist/chart.js`)

if (!indexContent.includes('recharts')) {
  pass('dist/index.js has NO recharts references')
} else {
  fail('dist/index.js contains recharts references — chart not properly separated')
}

if (chartContent.includes('recharts')) {
  pass('dist/chart.js has recharts references (external)')
} else {
  fail('dist/chart.js missing recharts references')
}

// ── Step 3: npm pack + install ──────────────────────────────────────────────

console.log('\n[3/5] Packing and installing...')

mkdirSync(PACK, { recursive: true })
const packOutput = run(`npm pack --json --pack-destination "${PACK}" 2>/dev/null`)
const packInfo = JSON.parse(packOutput)
const tgzName = packInfo[0]?.filename ?? `${pkg.name.replace('@', '').replace('/', '-')}-${pkg.version}.tgz`
const tgzPath = join(PACK, tgzName)

if (!existsSync(tgzPath)) {
  fail(`Pack failed — ${tgzName} not found`)
  process.exit(1)
}
pass(`Packed: ${tgzName}`)

// Create temp project
mkdirSync(TMP, { recursive: true })
writeFileSync(join(TMP, 'package.json'), JSON.stringify({
  name: 'verify-publish-test',
  private: true,
  dependencies: {
    react: '^19.0.0',
    'react-dom': '^19.0.0',
  },
}))

run(`${INSTALL} 2>/dev/null`, TMP)
run(`${INSTALL} "${tgzPath}" 2>/dev/null`, TMP)
pass('Installed in temp project')

// The value is read from the installed package — what a user receives. This script never
// writes it: scripts/publish-engines.mjs --write does, in the release job.
const installedPkg = JSON.parse(readFileSync(join(TMP, 'node_modules', pkg.name, 'package.json'), 'utf-8'))
if (!RELEASE) {
  log('➖', `engines in the package: ${describeEngines(installedPkg.engines)} — not checked in local mode`)
} else if (isPublishEngines(installedPkg.engines)) {
  pass(`engines in the package: ${JSON.stringify(installedPkg.engines)}`)
} else {
  fail(
    `engines in the package: ${describeEngines(installedPkg.engines)}, expected ${JSON.stringify(PUBLISH_ENGINES)} — ` +
      'run `node scripts/publish-engines.mjs --write` first (release job / CI). Locally, use `npm run verify:publish`.',
  )
}

// ── Step 4: Import tests ────────────────────────────────────────────────────

console.log('\n[4/5] Testing imports...')

// Test 1: Main import without recharts
try {
  const result = run(`node -e "const p = require('@7onic-ui/react'); console.log(Object.keys(p).length)"`, TMP)
  const count = parseInt(result.trim())
  if (count > 100) {
    pass(`Main import OK — ${count} exports (without recharts)`)
  } else {
    fail(`Main import returned only ${count} exports`)
  }
} catch (e: any) {
  fail(`Main import crashed: ${e.message?.split('\n')[0]}`)
}

// Test 2: Chart import without recharts (should fail)
try {
  run(`node -e "require('@7onic-ui/react/chart')"`, TMP)
  fail('Chart import should fail without recharts')
} catch {
  pass('Chart import correctly fails without recharts')
}

// Test 3: Install recharts and test chart import
run(`${INSTALL} recharts 2>/dev/null`, TMP)

try {
  const result = run(`node -e "const c = require('@7onic-ui/react/chart'); console.log(Object.keys(c).length)"`, TMP)
  const count = parseInt(result.trim())
  if (count > 5) {
    pass(`Chart import OK — ${count} exports (with recharts)`)
  } else {
    fail(`Chart import returned only ${count} exports`)
  }
} catch (e: any) {
  fail(`Chart import crashed with recharts: ${e.message?.split('\n')[0]}`)
}

// Test 4: Real bundle test — catches missing transitive deps (e.g. react-is)
// require() alone doesn't trigger deep module resolution; bundler does.
run(`${INSTALL} esbuild --no-save 2>/dev/null`, TMP)
try {
  run(`cat > bundle-test.mjs << 'EOF'
import { Chart, ChartContainer } from '@7onic-ui/react/chart'
console.log(typeof Chart, typeof ChartContainer)
EOF`, TMP)
  run(`./node_modules/.bin/esbuild bundle-test.mjs --bundle --platform=browser --external:react --external:react-dom --outfile=bundle-out.js 2>&1`, TMP)
  pass('Chart bundle test OK — all transitive deps resolvable')
} catch (e: any) {
  const msg = (e.stderr || e.message || '').split('\n').find((l: string) => /error|can't resolve/i.test(l)) || 'unknown error'
  fail(`Chart bundle failed — missing transitive dep: ${msg.trim()}`)
}

// ── Step 5: Type declarations ───────────────────────────────────────────────

console.log('\n[5/5] Checking type declarations...')

const indexDts = run('cat dist/index.d.ts')
const chartDts = run('cat dist/chart.d.ts')

if (indexDts.includes('Button') && indexDts.includes('Card')) {
  pass('index.d.ts exports Button, Card')
} else {
  fail('index.d.ts missing expected exports')
}

if (!indexDts.includes('ChartConfig') && !indexDts.includes('ChartBar')) {
  pass('index.d.ts has NO chart types (properly separated)')
} else {
  fail('index.d.ts still contains chart types')
}

if (chartDts.includes('ChartConfig') && chartDts.includes('ChartBar')) {
  pass('chart.d.ts exports ChartConfig, ChartBar')
} else {
  fail('chart.d.ts missing expected chart exports')
}

// ── Summary ─────────────────────────────────────────────────────────────────

console.log(`\n${'─'.repeat(50)}`)
console.log(`  Results: ${passed} passed, ${failed} failed`)

if (failed > 0) {
  console.log('  ❌ verify-publish FAILED — do not publish\n')
  process.exit(1)
} else {
  console.log('  ✅ verify-publish PASSED — safe to publish\n')
}
