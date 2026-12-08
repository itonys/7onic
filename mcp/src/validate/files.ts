// Reads project source files for validate_code's `path` input.
//
// The server only ever reads: no writes, no network. What it may read is
// narrowed on purpose — source files inside the project folder — so a path
// argument can never reach a secret (.env, keys) or a file outside the project.
import * as fs from 'node:fs'
import * as os from 'node:os'
import * as path from 'node:path'

export const MAX_FILES = 20
export const MAX_FILE_BYTES = 1_000_000

export type ReadResult =
  | { ok: true; file: string; code: string; lines: number; bytes: number }
  | { ok: false; file: string; reason: string }

function realpathOrNull(p: string): string | null {
  try {
    return fs.realpathSync(p)
  } catch {
    return null
  }
}

function isInside(root: string, target: string): boolean {
  const rel = path.relative(root, target)
  return rel !== '' && !rel.startsWith('..') && !path.isAbsolute(rel)
}

/** A root that is the home directory, an ancestor of it, or the filesystem
 *  root is not a project folder — reading "inside" it would mean the whole disk. */
function isTooWide(root: string): boolean {
  const home = realpathOrNull(os.homedir()) ?? os.homedir()
  return root === path.parse(root).root || root === home || isInside(root, home)
}

/** Project folders the server may read from: the roots the MCP client reports,
 *  or the server's working directory when the client reports none. */
export function resolveProjectRoots(clientRoots: string[] | null): string[] {
  const candidates = clientRoots && clientRoots.length > 0 ? clientRoots : [process.cwd()]
  const roots: string[] = []
  for (const candidate of candidates) {
    const real = realpathOrNull(candidate)
    if (real && !isTooWide(real) && !roots.includes(real)) roots.push(real)
  }
  return roots
}

export function readSourceFile(file: string, roots: string[], extensions: readonly string[]): ReadResult {
  const fail = (reason: string): ReadResult => ({ ok: false, file, reason })
  if (roots.length === 0) {
    return fail('no project folder to read from (the working folder is the home directory or the filesystem root) — pass the code instead')
  }

  // Lexical check first: a path outside the project is refused without touching the disk.
  const candidates = path.isAbsolute(file)
    ? [path.normalize(file)]
    : roots.map((root) => path.resolve(root, file))
  const lexical = candidates.filter((c) => roots.some((root) => isInside(root, c)))
  if (lexical.length === 0) return fail('outside the project folder')

  const target = lexical.find((c) => fs.existsSync(c))
  if (!target) return fail('file not found')

  // Symlinks are followed, then the real location is checked again.
  const real = realpathOrNull(target)
  if (!real) return fail('file not found')
  const root = roots.find((r) => isInside(r, real))
  if (!root) return fail('outside the project folder (symbolic link)')

  const rel = path.relative(root, real)
  const segments = rel.split(path.sep)
  if (segments.some((s) => s === 'node_modules' || s.startsWith('.'))) {
    return fail('inside node_modules or a hidden folder')
  }
  if (!extensions.includes(path.extname(real).toLowerCase())) {
    return fail(`unsupported file type (allowed: ${extensions.join(' ')})`)
  }

  const stat = fs.statSync(real)
  if (!stat.isFile()) return fail('not a file')
  if (stat.size > MAX_FILE_BYTES) return fail('larger than 1 MB')

  const code = fs.readFileSync(real, 'utf8')
  return {
    ok: true,
    file: segments.join('/'),
    code,
    lines: code.split('\n').length,
    bytes: stat.size,
  }
}
