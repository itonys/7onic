// validate_code + get_guidelines tools (Phase 4). validate_code mechanizes
// the llms SECTION 1 Self-Check list; get_guidelines serves rule topics from
// rules.json plus the designer–engineer-bridge workflow narrative (Phase L).
import { z } from 'zod'
import { loadRules } from '../data/artifacts.js'
import { validateCode, type Violation } from '../validate/engine.js'
import { MAX_FILES, readSourceFile, resolveProjectRoots } from '../validate/files.js'
import { LOCALES, type Locale } from './tokens.js'

// --- validate_code -----------------------------------------------------------

const SOURCE_EXTENSIONS = ['.tsx', '.jsx', '.ts', '.js'] as const

export const validateCodeSchema = {
  code: z.string().optional().describe('TSX/JSX source to validate (a component or a snippet). For a file on disk pass `path` — the whole file is read, nothing is trimmed.'),
  path: z.union([z.string(), z.array(z.string()).min(1).max(MAX_FILES)]).optional().describe(
    `Project file to validate, or up to ${MAX_FILES} files: a path relative to the project folder (or absolute inside it). ` +
    'Source files only (.tsx .jsx .ts .js), up to 1 MB each. Use this for files instead of pasting code.',
  ),
  locale: z.enum(LOCALES).optional().describe('Language for violation messages and fixes (default: en)'),
}

/** What the SDK layer hands to tools that need the client's project folders. */
export interface ToolContext {
  clientRoots?: () => Promise<string[] | null>
}

const NOTE_VALID = 'Design and code stay in sync — tokens are the bridge between the Figma source and this code.'
const NOTE_INVALID = 'Fix the errors, then validate again. A value the design needs that no token has stays with a /* ds-ignore(rule-id): reason */ comment on that line — after the user agreed, or, with nobody to ask, reported as a token candidate.'

const lineCount = (code: string) => code.split('\n').length

export async function validateCodeTool(
  args: { code?: string; path?: string | string[]; locale?: Locale },
  context: ToolContext = {},
) {
  const hasCode = typeof args.code === 'string'
  const hasPath = args.path !== undefined
  if (hasCode === hasPath) {
    return {
      valid: false,
      errors: 0,
      warnings: 0,
      violations: [],
      summary: 'Nothing was validated: pass either `code` or `path`, not both and not neither.',
      checked: [],
      note: 'Pass `path` for a file on disk, `code` for a snippet.',
    }
  }

  if (hasCode) {
    const code = args.code as string
    const result = validateCode(code, { locale: args.locale })
    return {
      ...result,
      // What was actually checked — a snippet shorter than the file it came from shows here.
      checked: [{ lines: lineCount(code), bytes: Buffer.byteLength(code, 'utf8') }],
      note: result.valid ? NOTE_VALID : NOTE_INVALID,
    }
  }

  const files = Array.isArray(args.path) ? args.path : [args.path as string]
  const roots = resolveProjectRoots(context.clientRoots ? await context.clientRoots() : null)
  const violations: Array<Violation & { file: string }> = []
  const checked: Array<{ file: string; lines: number; bytes: number }> = []
  const skipped: Array<{ file: string; reason: string }> = []
  let errors = 0
  let warnings = 0
  let singleSummary = ''
  for (const file of files) {
    const read = readSourceFile(file, roots, SOURCE_EXTENSIONS)
    if (!read.ok) {
      skipped.push({ file: read.file, reason: read.reason })
      continue
    }
    // The same file under two spellings ("src/a.tsx", "./src/a.tsx") is checked once.
    if (checked.some((c) => c.file === read.file)) continue
    const result = validateCode(read.code, { locale: args.locale, jsx: !read.file.toLowerCase().endsWith('.ts') })
    errors += result.errors
    warnings += result.warnings
    singleSummary = result.summary
    for (const v of result.violations) violations.push({ ...v, file: read.file })
    checked.push({ file: read.file, lines: read.lines, bytes: read.bytes })
  }

  // A file that was not read is not a pass.
  const valid = errors === 0 && skipped.length === 0
  const summary = files.length === 1 && skipped.length === 0
    ? singleSummary
    : `${checked.length} file(s) checked — ${errors} error(s), ${warnings} warning(s)` +
      (skipped.length > 0 ? `; ${skipped.length} file(s) not read (see skipped)` : '')
  return {
    valid,
    errors,
    warnings,
    violations,
    summary,
    checked,
    ...(skipped.length > 0 ? { skipped } : {}),
    note: valid ? NOTE_VALID : skipped.length > 0 && errors === 0
      ? 'Some files were not read, so this is not a pass. Fix the path (see skipped) or pass the code.'
      : NOTE_INVALID,
  }
}

// --- get_guidelines ----------------------------------------------------------

const TOPICS = [
  'core-principle', 'whitelist', 'forbidden', 'custom-values',
  'third-party', 'self-check', 'workflow',
] as const

export const getGuidelinesSchema = {
  topic: z.enum(TOPICS).describe(
    'core-principle (what 7onic is for) / whitelist (allowed class groups) / ' +
    'forbidden (what to use instead) / custom-values (off-token protocol) / ' +
    'third-party (wrapping external components) / self-check (pre-return checklist) / ' +
    'workflow (how design and code stay in sync)',
  ),
}

export function getGuidelines(args: { topic: (typeof TOPICS)[number] }) {
  const { rules } = loadRules()
  switch (args.topic) {
    case 'core-principle':
      return {
        topic: args.topic,
        content: rules.corePrinciple,
        decisionTree: rules.decisionTree,
      }
    case 'whitelist':
      return {
        topic: args.topic,
        items: rules.whitelist.map((w) => ({ num: w.num, title: w.title, detail: w.body })),
      }
    case 'forbidden':
      return {
        topic: args.topic,
        patterns: rules.forbiddenPatterns,
        note: 'validate_code detects all of these mechanically — run it before returning code.',
      }
    case 'custom-values':
      return { topic: args.topic, content: rules.customValueProtocol }
    case 'third-party':
      return {
        topic: args.topic,
        content: rules.thirdPartyProtocol,
        readonlyFiles: rules.tokenFilesReadonly,
      }
    case 'self-check':
      return {
        topic: args.topic,
        checklist: rules.selfCheck,
        note: 'validate_code runs this checklist mechanically.',
      }
    case 'workflow':
      return {
        topic: args.topic,
        content: [
          '7onic is a designer–engineer bridge: Figma design tokens are the single source of',
          'truth, and the same token names flow from Figma through CSS variables into Tailwind',
          'classes and components. Code written with token classes can never drift from the',
          'design — when the design changes, tokens update and the code follows automatically.',
          'Workflow: 1) find the component (list_components / get_component), 2) find tokens',
          '(search_tokens / suggest_tokens — never hardcode a raw value), 3) compose layout',
          '(get_layout_pattern), 4) validate_code before returning. If the user asks for a value',
          'no token has, follow the custom-values protocol: ask when there is a user; otherwise use it with ds-ignore and report it as a token candidate.',
        ].join(' '),
      }
  }
}
