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

// realpathSync.native returns the name as stored on disk. The JS realpathSync
// keeps the caller's spelling, so on a case-insensitive file system (macOS,
// Windows) "NODE_MODULES" or an upper-cased home path would compare unequal
// to the real folder and slip past the checks below.
function realpathOrNull(p: string): string | null {
  try {
    return fs.realpathSync.native(p)
  } catch {
    return null
  }
}

/** Compare paths the way the file system does: case-insensitively on macOS
 *  and Windows, exactly elsewhere. Used on paths already resolved on disk. */
const CASE_INSENSITIVE = process.platform === 'darwin' || process.platform === 'win32'
const fold = (p: string) => (CASE_INSENSITIVE ? p.toLowerCase() : p)

function isInside(root: string, target: string): boolean {
  const rel = path.relative(fold(root), fold(target))
  return rel !== '' && !rel.startsWith('..') && !path.isAbsolute(rel)
}

/** A root that is the home directory, an ancestor of it, or the filesystem
 *  root is not a project folder — reading "inside" it would mean the whole disk. */
function isTooWide(root: string): boolean {
  const home = realpathOrNull(os.homedir()) ?? os.homedir()
  return root === path.parse(root).root || fold(root) === fold(home) || isInside(root, home)
}

/** Project folders the server may read from: the roots the MCP client reports,
 *  or the server's working directory when the client reports none. */
export function resolveProjectRoots(clientRoots: string[] | null): string[] {
  const candidates = clientRoots && clientRoots.length > 0 ? clientRoots : [process.cwd()]
  const roots: string[] = []
  for (const candidate of candidates) {
    const real = realpathOrNull(candidate)
    if (real && !isTooWide(real) && !roots.some((r) => fold(r) === fold(real))) roots.push(real)
  }
  return roots
}

export function readSourceFile(file: string, roots: string[], extensions: readonly string[]): ReadResult {
  const fail = (reason: string): ReadResult => ({ ok: false, file, reason })
  if (roots.length === 0) {
    return fail('no project folder to read from (the working folder is the home directory or the filesystem root) — pass the code instead')
  }

  let real: string | null
  if (path.isAbsolute(file)) {
    // Roots are resolved on disk (macOS /tmp is /private/tmp, a project folder
    // may be a link), so an absolute path is resolved the same way before it is
    // compared. A missing file reports the same reason as a path outside the
    // project, so the answer never tells whether an outside path exists.
    const given = path.normalize(file)
    real = realpathOrNull(given)
    if (!real || !roots.some((r) => isInside(r, real as string))) {
      const lexicallyInside = roots.some((r) => isInside(r, given))
      return fail(!real && lexicallyInside ? 'file not found' : 'outside the project folder')
    }
  } else {
    // A relative path that climbs out of the project is refused without touching the disk.
    const lexical = roots.map((root) => path.resolve(root, file)).filter((c) => roots.some((root) => isInside(root, c)))
    if (lexical.length === 0) return fail('outside the project folder')
    const target = lexical.find((c) => fs.existsSync(c))
    if (!target) return fail('file not found')
    // Symlinks are followed, then the real location is checked again.
    real = realpathOrNull(target)
    if (!real) return fail('file not found')
    if (!roots.some((r) => isInside(r, real as string))) return fail('outside the project folder (symbolic link)')
  }
  const root = roots.find((r) => isInside(r, real as string)) as string

  const rel = path.relative(root, real)
  const segments = rel.split(path.sep)
  if (segments.some((s) => s.toLowerCase() === 'node_modules' || s.startsWith('.'))) {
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
