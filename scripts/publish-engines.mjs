#!/usr/bin/env node
// publish-engines.mjs — the Node.js range published with @7onic-ui/react (no dependencies).
//
// The root package.json carries no `engines`: the docs site is built from the same file, and
// an open range there (">=18") overrides the hosting project's Node.js setting and moves the
// site to the newest major on its own. The published package still has to declare the range
// its users can rely on, so the release job writes it back right before the release checks.
//
// This file is the only place the published value is defined.
//
// Usage (run from the package root):
//   node scripts/publish-engines.mjs --write          write `engines` into ./package.json
//   node scripts/publish-engines.mjs --check          exit 1 unless ./package.json has exactly that value
//   node scripts/publish-engines.mjs --assert-absent  exit 1 if ./package.json has `engines` (committed state)
//
// --write is for the release job and CI, where the checkout is thrown away afterwards.
// Do not commit its result.

import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

export const PUBLISH_ENGINES = Object.freeze({ node: '>=18' })

/** True only when `engines` is an object holding exactly the published value. */
export function isPublishEngines(engines) {
  if (engines === null || typeof engines !== 'object' || Array.isArray(engines)) return false
  const keys = Object.keys(engines)
  const expected = Object.keys(PUBLISH_ENGINES)
  return keys.length === expected.length && expected.every((k) => engines[k] === PUBLISH_ENGINES[k])
}

/** Human-readable form of an `engines` value for messages. */
export function describeEngines(engines) {
  return engines === undefined ? 'missing' : JSON.stringify(engines)
}

function readPackage(file) {
  return JSON.parse(readFileSync(file, 'utf-8'))
}

function write(file) {
  const pkg = readPackage(file)
  // Keep every other key and its order; place `engines` after `license` as it was published
  // before, or at the end when there is no `license`.
  const next = {}
  let placed = false
  for (const [key, value] of Object.entries(pkg)) {
    if (key === 'engines') continue
    next[key] = value
    if (key === 'license') {
      next.engines = { ...PUBLISH_ENGINES }
      placed = true
    }
  }
  if (!placed) next.engines = { ...PUBLISH_ENGINES }
  writeFileSync(file, JSON.stringify(next, null, 2) + '\n')
  console.log(`✓ publish-engines: wrote engines ${JSON.stringify(PUBLISH_ENGINES)} into ${file}`)
}

function check(file) {
  const { engines } = readPackage(file)
  if (!isPublishEngines(engines)) {
    console.error(
      `✗ publish-engines: ${file} has engines ${describeEngines(engines)}, expected ${JSON.stringify(PUBLISH_ENGINES)}.\n` +
        '  The release job must run `node scripts/publish-engines.mjs --write` before this check. Do not publish.',
    )
    process.exit(1)
  }
  console.log(`✓ publish-engines: ${file} has engines ${JSON.stringify(engines)}`)
}

function assertAbsent(file) {
  const { engines } = readPackage(file)
  if (engines !== undefined) {
    console.error(
      `✗ publish-engines: ${file} has engines ${describeEngines(engines)} committed.\n` +
        '  Remove it: the docs site is built from this file, and the published value is written by the release job\n' +
        '  (scripts/publish-engines.mjs --write).',
    )
    process.exit(1)
  }
  console.log(`✓ publish-engines: ${file} has no engines (the release job writes it)`)
}

// Run only as a CLI, not when imported (verify-publish.ts imports the value).
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const file = join(process.cwd(), 'package.json')
  const mode = process.argv[2]
  if (mode === '--write') write(file)
  else if (mode === '--check') check(file)
  else if (mode === '--assert-absent') assertAbsent(file)
  else {
    console.error('Usage: node scripts/publish-engines.mjs --write | --check | --assert-absent')
    process.exit(2)
  }
}
