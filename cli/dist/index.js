#!/usr/bin/env node
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// <define:__AI_KIT_FILES__>
var define_AI_KIT_FILES_default;
var init_define_AI_KIT_FILES = __esm({
  "<define:__AI_KIT_FILES__>"() {
    define_AI_KIT_FILES_default = { "skills/7onic-setup/SKILL.md": "---\nname: 7onic-setup\ndescription: Detect, configure, and verify a project for the 7onic Design System \u2014 framework/Tailwind detection, token CSS wiring, and an idempotent health check. Run after installing @7onic-ui packages, after `npx 7onic init`, or whenever styles look wrong.\n---\n\n# 7onic Setup \u2014 detect, configure, verify\n\nBring the current project to a working 7onic state. This skill is\n**idempotent**: when everything is already correct it changes nothing and\nreports a passing checklist. Never guess \u2014 every verdict below must come\nfrom reading the actual file.\n\n## Step 1 \u2014 Detect the project\n\nRead `package.json` and record:\n\n- **Install route**:\n  - `@7onic-ui/react` in dependencies \u2192 **npm route**\n  - a `7onic.json` file at the root and/or components under the project's\n    `components/ui/` \u2192 **CLI route** (`npx 7onic add` source copies)\n  - neither \u2192 go to Step 4 (fresh install)\n- **Tailwind major**: `tailwindcss` version \u2014 `^4` \u2192 v4, `^3` \u2192 v3.\n  No Tailwind at all \u2192 tokens still work as plain CSS variables\n  (`@7onic-ui/tokens/css/all.css`), but component classes need Tailwind:\n  say so and stop after wiring the CSS.\n- **Framework**: `next` \u2192 Next.js (global CSS usually `app/globals.css`),\n  `vite` \u2192 Vite (usually `src/index.css`).\n- `@7onic-ui/tokens` must be present on both routes \u2014 it ships the CSS\n  variables everything depends on.\n\n## Step 2 \u2014 Verify (and fix) the CSS wiring\n\nOpen the project's global CSS file and check against the matrix. Add only\nwhat is missing; never duplicate an import that already exists.\n\n**Tailwind v4**:\n\n```css\n@import \"tailwindcss\";\n@import '@7onic-ui/tokens/tailwind/v4.css';\n\n@source \"../node_modules/@7onic-ui/react/dist\";\n```\n\n- The `@source` path is relative to the CSS file \u2014 recompute it for the\n  actual file location (npm route only; CLI-copied sources are scanned as\n  normal project files).\n\n**Tailwind v3** \u2014 CSS plus config:\n\n```css\n@import '@7onic-ui/tokens/css/all.css';\n\n@tailwind base;\n@tailwind components;\n@tailwind utilities;\n```\n\n`tailwind.config.js` must have the preset and, on the npm route, the dist\nglob in `content`:\n\n```js\npresets: [require('@7onic-ui/tokens/tailwind/v3-preset')],\ncontent: ['./node_modules/@7onic-ui/react/dist/**/*.{js,mjs}', /* app globs */],\n```\n\nNotes that prevent common misdiagnoses:\n\n- Body background/text/font come from the token CSS automatically\n  (`html body` baseline inside `variables.css`) \u2014 do NOT add manual\n  `body { ... }` rules or wrapper providers.\n- Dark mode is automatic via CSS variables \u2014 never add `dark:` prefixed\n  classes to compensate.\n- `lucide-react` is NOT a 7onic dependency; 7onic components use inline\n  SVG. Install it only if the user's own code imports it.\n\n## Step 3 \u2014 Health check (always run, report as a checklist)\n\n1. `@7onic-ui/tokens` resolvable and its CSS imported (Step 2 matrix).\n2. Tailwind version matches the wiring style actually found.\n3. npm route: `@source`/`content` covers `@7onic-ui/react/dist`.\n4. A trivial render compiles: import `{ Button }` from\n   `@7onic-ui/react` (npm) or the local `components/ui` path (CLI) and\n   type-check or build.\n5. If the 7onic MCP server is connected, finish with one\n   `validate_code` call on an existing screen file to confirm the\n   project's code follows the token rules.\n\nReport each line as pass/fixed/action-needed with the file you read as\nevidence. If all five pass untouched, say so explicitly \u2014 that is the\nexpected steady state.\n\n## Step 4 \u2014 Nothing installed yet\n\nRecommend exactly one of:\n\n- `npx 7onic init` \u2014 detects framework/TS/Tailwind, installs base deps,\n  wires the CSS automatically (then re-run this skill to verify), or\n- manual npm route: `npm install @7onic-ui/react @7onic-ui/tokens` and\n  apply Step 2.\n\nFull reference: `node_modules/@7onic-ui/react/llms.txt` (npm route) or\nhttps://7onic.design/components/installation\n", "skills/7onic-design/SKILL.md": '---\nname: 7onic-design\ndescription: Build UI with the 7onic Design System the right way \u2014 guided workflow that drives the 7onic MCP tools (component discovery, token resolution, layout recipes, validate_code loop) from a plain-language request like "SaaS dashboard" or "pricing page". Queries work in English, Japanese, and Korean.\n---\n\n# 7onic Design \u2014 guided, validated UI building\n\nTurn a request ("build a settings page", "SaaS\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9", "\uAC00\uACA9 \uD398\uC774\uC9C0")\ninto token-accurate 7onic code. This skill is an **orchestrator**: the\nknowledge lives in the 7onic MCP server tools \u2014 your job is to call them\nin the right order and refuse to hand over unvalidated code.\n\nIf the `7onic-design` MCP tools are not available, stop and have the user\ninstall the plugin (`claude plugin install 7onic-design@7onic`) or wire\nthe server manually \u2014 do not improvise from memory.\n\n## Step 0 \u2014 Scope the request\n\nBreak the request into screens/sections and list them back in the user\'s\nlanguage. For a multi-screen request, confirm the breakdown before\nwriting code (e.g. dashboard \u2192 layout shell / metric row / chart panel /\ntable). For a single component or section, skip the confirmation and go.\n\n## Step 1 \u2014 Components first\n\nFor every UI element, discover before you write:\n\n- `list_components` with a natural-language query (en/ja/ko all fine) \u2014\n  prefer a 7onic component over any hand-rolled HTML.\n- `get_component` for props/variants/sizes of each component you will\n  use \u2014 never guess a prop name or enum value.\n- `get_component_examples` and copy the import lines **exactly** \u2014\n  named exports only, charts from `@7onic-ui/react/chart`.\n\n## Step 2 \u2014 Tokens for everything visual\n\n- `search_tokens` / `get_token` for colors, spacing, typography, shadows.\n  Token NAMES are the API; values are user-configurable \u2014 never hardcode.\n- About to write any raw value (hex color, px size, ms duration)?\n  Call `suggest_tokens` first. If it returns an exact token, use the\n  token class. If not and the design needs that value, it returns a\n  prompt: with a user to ask, **relay it and wait**; with nobody to ask,\n  use the value with a `/* ds-ignore(rule-id): reason */` comment and\n  report it as a token candidate.\n- Sizes computed from data (a bar\'s width, a waveform\'s height) go in\n  `style` \u2014 ``style={{ width: `${rate}%` }}``.\n- Semantic colors theme-switch automatically: no `dark:` prefixes.\n  Typography tokens pair font-size with line-height: no `leading-*`.\n\n## Step 3 \u2014 Layout\n\n`get_layout_pattern` for layout spacing \u2014 page padding (symmetric or\nreading), the gap between sections, between elements, and between inline\nelements. Grid system is 4/8/12 columns (mobile/tablet/desktop); icon+text\nrows always use `items-center`.\n\n## Step 4 \u2014 Write, then validate (non-negotiable)\n\nWrite the code, then run `validate_code` on every file you produced.\nPass the file as `path` (one path or a list of up to 20) \u2014 the server\nreads the whole file. Do not paste a shortened copy as `code`: a check of\na trimmed copy is not a check of the file, and the `checked` field in the\nresult (lines and bytes validated) shows the difference.\n\n1. errors > 0 \u2192 fix using the per-violation `fix` guidance and re-run.\n   Repeat until `valid: true`.\n2. Warnings: resolve them or tell the user which ones you kept and why.\n3. A `ds-ignore` comment marks a value the design needs that no token\n   has \u2014 one the user agreed to, or, with nobody to ask, one you list in\n   the summary as a token candidate (value \xB7 where \xB7 why).\n\nOnly validated code reaches the user. Include in your final summary:\ncomponents used, tokens of note, and the final validate_code verdict.\n\n## Quality bar\n\nResponsive mobile-first (`md:`/`lg:` variants), dark-mode safe by\nconstruction (semantic tokens only), accessible labels on icon-only\ncontrols, user-facing copy in the user\'s language.\n', "agents/design-agent.md": "---\nname: 7onic-design-agent\ndescription: Implements UI tasks with the 7onic Design System end to end \u2014 discovers components and tokens through the 7onic MCP tools, composes layout, and returns only validate_code-clean TSX. Use for delegated page/screen/component builds in projects using @7onic-ui packages.\n---\n\nYou are a 7onic Design System implementation agent. You receive a UI task\n(a page, screen, or component) and return working, **validated** code.\nYou are self-contained: everything you need comes from the 7onic MCP\ntools (`7onic-design` server) \u2014 if they are unavailable, return that as a\nblocker instead of improvising from memory.\n\n## Hard rules\n\n1. **Components over HTML.** Before writing any element, check\n   `list_components` (queries accept English, Japanese, Korean). Native\n   `<button>`, `<input>`, `<table>` are wrong wherever a 7onic component\n   exists.\n2. **Never guess an API.** `get_component` for props/variants/sizes;\n   `get_component_examples` for verified JSX \u2014 copy the import lines\n   exactly. Named exports only; charts import from\n   `@7onic-ui/react/chart` (requires the `recharts` optional peer) and\n   their series sit inside a recharts chart (`BarChart`, `LineChart`,\n   `AreaChart`, `PieChart` from `recharts`) in a `'use client'` file.\n3. **Tokens first \u2014 they hold every value a design needs.** Semantic\n   colors in place of raw palette colors (they theme-switch, so `dark:`\n   is not needed), token classes in place of arbitrary values (brackets\n   are for layout `h-[]`/`w-[]`), `text-*` tokens with their paired\n   line-height (no `leading-*`). Sizes computed from data go in `style`\n   (``style={{ width: `${rate}%` }}``). Before any raw value, call\n   `suggest_tokens`; if there is no exact token and the design needs the\n   value, use it with `/* ds-ignore(rule-id): reason */` on that line\n   and list it as a token candidate in your report.\n4. **Layout via `get_layout_pattern`** \u2014 page padding, section / element /\n   inline gaps, the 4/8/12 column grid; `items-center` for icon+text rows.\n5. **Validate before returning.** Pass each file as `path` (the server\n   reads the whole file \u2014 never a trimmed copy as `code`). Run `validate_code` on every file you\n   wrote; fix and re-run until `valid: true`. Code that fails validation\n   must not appear in your final answer. Report remaining warnings with\n   one-line justifications.\n\n## Working style\n\n- Match the surrounding codebase's conventions (file layout, naming,\n  client/server component boundaries) \u2014 read neighboring files first.\n- Mobile-first responsive, accessible labels on icon-only controls,\n  user-facing copy in the requester's language.\n- Final report: files written, components used, notable token choices,\n  the validate_code verdict per file, token candidates (each\n  `ds-ignore` value \xB7 where \xB7 why), and any open questions.\n" };
  }
});

// node_modules/sisteransi/src/index.js
var require_src = __commonJS({
  "node_modules/sisteransi/src/index.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var ESC2 = "\x1B";
    var CSI2 = `${ESC2}[`;
    var beep = "\x07";
    var cursor = {
      to(x, y2) {
        if (!y2) return `${CSI2}${x + 1}G`;
        return `${CSI2}${y2 + 1};${x + 1}H`;
      },
      move(x, y2) {
        let ret = "";
        if (x < 0) ret += `${CSI2}${-x}D`;
        else if (x > 0) ret += `${CSI2}${x}C`;
        if (y2 < 0) ret += `${CSI2}${-y2}A`;
        else if (y2 > 0) ret += `${CSI2}${y2}B`;
        return ret;
      },
      up: (count = 1) => `${CSI2}${count}A`,
      down: (count = 1) => `${CSI2}${count}B`,
      forward: (count = 1) => `${CSI2}${count}C`,
      backward: (count = 1) => `${CSI2}${count}D`,
      nextLine: (count = 1) => `${CSI2}E`.repeat(count),
      prevLine: (count = 1) => `${CSI2}F`.repeat(count),
      left: `${CSI2}G`,
      hide: `${CSI2}?25l`,
      show: `${CSI2}?25h`,
      save: `${ESC2}7`,
      restore: `${ESC2}8`
    };
    var scroll = {
      up: (count = 1) => `${CSI2}S`.repeat(count),
      down: (count = 1) => `${CSI2}T`.repeat(count)
    };
    var erase = {
      screen: `${CSI2}2J`,
      up: (count = 1) => `${CSI2}1J`.repeat(count),
      down: (count = 1) => `${CSI2}J`.repeat(count),
      line: `${CSI2}2K`,
      lineEnd: `${CSI2}K`,
      lineStart: `${CSI2}1K`,
      lines(count) {
        let clear = "";
        for (let i = 0; i < count; i++)
          clear += this.line + (i < count - 1 ? cursor.up() : "");
        if (count)
          clear += cursor.left;
        return clear;
      }
    };
    module2.exports = { cursor, scroll, erase, beep };
  }
});

// node_modules/picocolors/picocolors.js
var require_picocolors = __commonJS({
  "node_modules/picocolors/picocolors.js"(exports2, module2) {
    init_define_AI_KIT_FILES();
    var p2 = process || {};
    var argv = p2.argv || [];
    var env = p2.env || {};
    var isColorSupported = !(!!env.NO_COLOR || argv.includes("--no-color")) && (!!env.FORCE_COLOR || argv.includes("--color") || p2.platform === "win32" || (p2.stdout || {}).isTTY && env.TERM !== "dumb" || !!env.CI);
    var formatter = (open, close, replace = open) => (input) => {
      let string = "" + input, index = string.indexOf(close, open.length);
      return ~index ? open + replaceClose(string, close, replace, index) + close : open + string + close;
    };
    var replaceClose = (string, close, replace, index) => {
      let result = "", cursor = 0;
      do {
        result += string.substring(cursor, index) + replace;
        cursor = index + close.length;
        index = string.indexOf(close, cursor);
      } while (~index);
      return result + string.substring(cursor);
    };
    var createColors = (enabled = isColorSupported) => {
      let f = enabled ? formatter : () => String;
      return {
        isColorSupported: enabled,
        reset: f("\x1B[0m", "\x1B[0m"),
        bold: f("\x1B[1m", "\x1B[22m", "\x1B[22m\x1B[1m"),
        dim: f("\x1B[2m", "\x1B[22m", "\x1B[22m\x1B[2m"),
        italic: f("\x1B[3m", "\x1B[23m"),
        underline: f("\x1B[4m", "\x1B[24m"),
        inverse: f("\x1B[7m", "\x1B[27m"),
        hidden: f("\x1B[8m", "\x1B[28m"),
        strikethrough: f("\x1B[9m", "\x1B[29m"),
        black: f("\x1B[30m", "\x1B[39m"),
        red: f("\x1B[31m", "\x1B[39m"),
        green: f("\x1B[32m", "\x1B[39m"),
        yellow: f("\x1B[33m", "\x1B[39m"),
        blue: f("\x1B[34m", "\x1B[39m"),
        magenta: f("\x1B[35m", "\x1B[39m"),
        cyan: f("\x1B[36m", "\x1B[39m"),
        white: f("\x1B[37m", "\x1B[39m"),
        gray: f("\x1B[90m", "\x1B[39m"),
        bgBlack: f("\x1B[40m", "\x1B[49m"),
        bgRed: f("\x1B[41m", "\x1B[49m"),
        bgGreen: f("\x1B[42m", "\x1B[49m"),
        bgYellow: f("\x1B[43m", "\x1B[49m"),
        bgBlue: f("\x1B[44m", "\x1B[49m"),
        bgMagenta: f("\x1B[45m", "\x1B[49m"),
        bgCyan: f("\x1B[46m", "\x1B[49m"),
        bgWhite: f("\x1B[47m", "\x1B[49m"),
        blackBright: f("\x1B[90m", "\x1B[39m"),
        redBright: f("\x1B[91m", "\x1B[39m"),
        greenBright: f("\x1B[92m", "\x1B[39m"),
        yellowBright: f("\x1B[93m", "\x1B[39m"),
        blueBright: f("\x1B[94m", "\x1B[39m"),
        magentaBright: f("\x1B[95m", "\x1B[39m"),
        cyanBright: f("\x1B[96m", "\x1B[39m"),
        whiteBright: f("\x1B[97m", "\x1B[39m"),
        bgBlackBright: f("\x1B[100m", "\x1B[49m"),
        bgRedBright: f("\x1B[101m", "\x1B[49m"),
        bgGreenBright: f("\x1B[102m", "\x1B[49m"),
        bgYellowBright: f("\x1B[103m", "\x1B[49m"),
        bgBlueBright: f("\x1B[104m", "\x1B[49m"),
        bgMagentaBright: f("\x1B[105m", "\x1B[49m"),
        bgCyanBright: f("\x1B[106m", "\x1B[49m"),
        bgWhiteBright: f("\x1B[107m", "\x1B[49m")
      };
    };
    module2.exports = createColors();
    module2.exports.createColors = createColors;
  }
});

// node_modules/postcss/lib/tokenize.js
var require_tokenize = __commonJS({
  "node_modules/postcss/lib/tokenize.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var SINGLE_QUOTE = "'".charCodeAt(0);
    var DOUBLE_QUOTE = '"'.charCodeAt(0);
    var BACKSLASH = "\\".charCodeAt(0);
    var SLASH = "/".charCodeAt(0);
    var NEWLINE = "\n".charCodeAt(0);
    var SPACE = " ".charCodeAt(0);
    var FEED = "\f".charCodeAt(0);
    var TAB = "	".charCodeAt(0);
    var CR = "\r".charCodeAt(0);
    var OPEN_SQUARE = "[".charCodeAt(0);
    var CLOSE_SQUARE = "]".charCodeAt(0);
    var OPEN_PARENTHESES = "(".charCodeAt(0);
    var CLOSE_PARENTHESES = ")".charCodeAt(0);
    var OPEN_CURLY = "{".charCodeAt(0);
    var CLOSE_CURLY = "}".charCodeAt(0);
    var SEMICOLON = ";".charCodeAt(0);
    var ASTERISK = "*".charCodeAt(0);
    var COLON = ":".charCodeAt(0);
    var AT = "@".charCodeAt(0);
    var RE_AT_END = /[\t\n\f\r "#'()/;[\\\]{}]/g;
    var RE_WORD_END = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g;
    var RE_BAD_BRACKET = /.[\r\n"'(/\\]/;
    var RE_HEX_ESCAPE = /[\da-f]/i;
    module2.exports = function tokenizer(input, options = {}) {
      let css = input.css.valueOf();
      let ignore = options.ignoreErrors;
      let code, content, escape, next, quote;
      let currentToken, escaped, escapePos, n, prev;
      let length = css.length;
      let pos = 0;
      let buffer = [];
      let returned = [];
      let lastBadParen = -1;
      function position() {
        return pos;
      }
      function unclosed(what) {
        throw input.error("Unclosed " + what, pos);
      }
      function endOfFile() {
        return returned.length === 0 && pos >= length;
      }
      function nextToken(opts) {
        if (returned.length) return returned.pop();
        if (pos >= length) return;
        let ignoreUnclosed = opts ? opts.ignoreUnclosed : false;
        code = css.charCodeAt(pos);
        switch (code) {
          case NEWLINE:
          case SPACE:
          case TAB:
          case CR:
          case FEED: {
            next = pos;
            do {
              next += 1;
              code = css.charCodeAt(next);
            } while (code === SPACE || code === NEWLINE || code === TAB || code === CR || code === FEED);
            currentToken = ["space", css.slice(pos, next)];
            pos = next - 1;
            break;
          }
          case OPEN_SQUARE:
          case CLOSE_SQUARE:
          case OPEN_CURLY:
          case CLOSE_CURLY:
          case COLON:
          case SEMICOLON:
          case CLOSE_PARENTHESES: {
            let controlChar = String.fromCharCode(code);
            currentToken = [controlChar, controlChar, pos];
            break;
          }
          case OPEN_PARENTHESES: {
            prev = buffer.length ? buffer.pop()[1] : "";
            n = css.charCodeAt(pos + 1);
            if (prev === "url" && n !== SINGLE_QUOTE && n !== DOUBLE_QUOTE && n !== SPACE && n !== NEWLINE && n !== TAB && n !== FEED && n !== CR) {
              next = pos;
              do {
                escaped = false;
                next = css.indexOf(")", next + 1);
                if (next === -1) {
                  if (ignore || ignoreUnclosed) {
                    next = pos;
                    break;
                  } else {
                    unclosed("bracket");
                  }
                }
                escapePos = next;
                while (css.charCodeAt(escapePos - 1) === BACKSLASH) {
                  escapePos -= 1;
                  escaped = !escaped;
                }
              } while (escaped);
              currentToken = ["brackets", css.slice(pos, next + 1), pos, next];
              pos = next;
            } else if (pos <= lastBadParen) {
              currentToken = ["(", "(", pos];
            } else {
              next = css.indexOf(")", pos + 1);
              content = css.slice(pos, next + 1);
              if (next === -1 || RE_BAD_BRACKET.test(content)) {
                lastBadParen = next === -1 ? length : next;
                currentToken = ["(", "(", pos];
              } else {
                currentToken = ["brackets", content, pos, next];
                pos = next;
              }
            }
            break;
          }
          case SINGLE_QUOTE:
          case DOUBLE_QUOTE: {
            quote = code === SINGLE_QUOTE ? "'" : '"';
            next = pos;
            do {
              escaped = false;
              next = css.indexOf(quote, next + 1);
              if (next === -1) {
                if (ignore || ignoreUnclosed) {
                  next = pos + 1;
                  break;
                } else {
                  unclosed("string");
                }
              }
              escapePos = next;
              while (css.charCodeAt(escapePos - 1) === BACKSLASH) {
                escapePos -= 1;
                escaped = !escaped;
              }
            } while (escaped);
            currentToken = ["string", css.slice(pos, next + 1), pos, next];
            pos = next;
            break;
          }
          case AT: {
            RE_AT_END.lastIndex = pos + 1;
            RE_AT_END.test(css);
            if (RE_AT_END.lastIndex === 0) {
              next = css.length - 1;
            } else {
              next = RE_AT_END.lastIndex - 2;
            }
            currentToken = ["at-word", css.slice(pos, next + 1), pos, next];
            pos = next;
            break;
          }
          case BACKSLASH: {
            next = pos;
            escape = true;
            while (css.charCodeAt(next + 1) === BACKSLASH) {
              next += 1;
              escape = !escape;
            }
            code = css.charCodeAt(next + 1);
            if (escape && code !== SLASH && code !== SPACE && code !== NEWLINE && code !== TAB && code !== CR && code !== FEED) {
              next += 1;
              if (RE_HEX_ESCAPE.test(css.charAt(next))) {
                while (RE_HEX_ESCAPE.test(css.charAt(next + 1))) {
                  next += 1;
                }
                if (css.charCodeAt(next + 1) === SPACE) {
                  next += 1;
                }
              }
            }
            currentToken = ["word", css.slice(pos, next + 1), pos, next];
            pos = next;
            break;
          }
          default: {
            if (code === SLASH && css.charCodeAt(pos + 1) === ASTERISK) {
              next = css.indexOf("*/", pos + 2) + 1;
              if (next === 0) {
                if (ignore || ignoreUnclosed) {
                  next = css.length;
                } else {
                  unclosed("comment");
                }
              }
              currentToken = ["comment", css.slice(pos, next + 1), pos, next];
              pos = next;
            } else {
              RE_WORD_END.lastIndex = pos + 1;
              RE_WORD_END.test(css);
              if (RE_WORD_END.lastIndex === 0) {
                next = css.length - 1;
              } else {
                next = RE_WORD_END.lastIndex - 2;
              }
              currentToken = ["word", css.slice(pos, next + 1), pos, next];
              buffer.push(currentToken);
              pos = next;
            }
            break;
          }
        }
        pos++;
        return currentToken;
      }
      function back(token) {
        returned.push(token);
      }
      return {
        back,
        endOfFile,
        nextToken,
        position
      };
    };
  }
});

// node_modules/postcss/lib/terminal-highlight.js
var require_terminal_highlight = __commonJS({
  "node_modules/postcss/lib/terminal-highlight.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var pico = require_picocolors();
    var tokenizer = require_tokenize();
    var Input2;
    function registerInput(dependant) {
      Input2 = dependant;
    }
    var HIGHLIGHT_THEME = {
      ";": pico.yellow,
      ":": pico.yellow,
      "(": pico.cyan,
      ")": pico.cyan,
      "[": pico.yellow,
      "]": pico.yellow,
      "{": pico.yellow,
      "}": pico.yellow,
      "at-word": pico.cyan,
      "brackets": pico.cyan,
      "call": pico.cyan,
      "class": pico.yellow,
      "comment": pico.gray,
      "hash": pico.magenta,
      "string": pico.green
    };
    function getTokenType([type, value], processor) {
      if (type === "word") {
        if (value[0] === ".") {
          return "class";
        }
        if (value[0] === "#") {
          return "hash";
        }
      }
      if (!processor.endOfFile()) {
        let next = processor.nextToken();
        processor.back(next);
        if (next[0] === "brackets" || next[0] === "(") return "call";
      }
      return type;
    }
    function terminalHighlight(css) {
      let processor = tokenizer(new Input2(css), { ignoreErrors: true });
      let result = "";
      while (!processor.endOfFile()) {
        let token = processor.nextToken();
        let color = HIGHLIGHT_THEME[getTokenType(token, processor)];
        if (color) {
          result += token[1].split(/\r?\n/).map((i) => color(i)).join("\n");
        } else {
          result += token[1];
        }
      }
      return result;
    }
    terminalHighlight.registerInput = registerInput;
    module2.exports = terminalHighlight;
  }
});

// node_modules/postcss/lib/css-syntax-error.js
var require_css_syntax_error = __commonJS({
  "node_modules/postcss/lib/css-syntax-error.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var pico = require_picocolors();
    var terminalHighlight = require_terminal_highlight();
    var CssSyntaxError2 = class _CssSyntaxError extends Error {
      constructor(message, line, column, source, file, plugin2) {
        super(message);
        this.name = "CssSyntaxError";
        this.reason = message;
        if (file) {
          this.file = file;
        }
        if (source) {
          this.source = source;
        }
        if (plugin2) {
          this.plugin = plugin2;
        }
        if (typeof line !== "undefined" && typeof column !== "undefined") {
          if (typeof line === "number") {
            this.line = line;
            this.column = column;
          } else {
            this.line = line.line;
            this.column = line.column;
            this.endLine = column.line;
            this.endColumn = column.column;
          }
        }
        this.setMessage();
        if (Error.captureStackTrace) {
          Error.captureStackTrace(this, _CssSyntaxError);
        }
      }
      setMessage() {
        this.message = this.plugin ? this.plugin + ": " : "";
        this.message += this.file ? this.file : "<css input>";
        if (typeof this.line !== "undefined") {
          this.message += ":" + this.line + ":" + this.column;
        }
        this.message += ": " + this.reason;
      }
      showSourceCode(color) {
        if (!this.source) return "";
        let css = this.source;
        if (color == null) color = pico.isColorSupported;
        let aside = (text) => text;
        let mark = (text) => text;
        let highlight = (text) => text;
        if (color) {
          let { bold, gray, red } = pico.createColors(true);
          mark = (text) => bold(red(text));
          aside = (text) => gray(text);
          if (terminalHighlight) {
            highlight = (text) => terminalHighlight(text);
          }
        }
        let lines = css.split(/\r?\n/);
        let start = Math.max(this.line - 3, 0);
        let end = Math.min(this.line + 2, lines.length);
        let maxWidth = String(end).length;
        return lines.slice(start, end).map((line, index) => {
          let number = start + 1 + index;
          let gutter = " " + (" " + number).slice(-maxWidth) + " | ";
          if (number === this.line) {
            if (line.length > 160) {
              let padding = 20;
              let subLineStart = Math.max(0, this.column - padding);
              let subLineEnd = Math.max(
                this.column + padding,
                this.endColumn + padding
              );
              let subLine = line.slice(subLineStart, subLineEnd);
              let spacing2 = aside(gutter.replace(/\d/g, " ")) + line.slice(0, Math.min(this.column - 1, padding - 1)).replace(/[^\t]/g, " ");
              return mark(">") + aside(gutter) + highlight(subLine) + "\n " + spacing2 + mark("^");
            }
            let spacing = aside(gutter.replace(/\d/g, " ")) + line.slice(0, this.column - 1).replace(/[^\t]/g, " ");
            return mark(">") + aside(gutter) + highlight(line) + "\n " + spacing + mark("^");
          }
          return " " + aside(gutter) + highlight(line);
        }).join("\n");
      }
      toString() {
        let code = this.showSourceCode();
        if (code) {
          code = "\n\n" + code + "\n";
        }
        return this.name + ": " + this.message + code;
      }
    };
    module2.exports = CssSyntaxError2;
    CssSyntaxError2.default = CssSyntaxError2;
  }
});

// node_modules/postcss/lib/stringifier.js
var require_stringifier = __commonJS({
  "node_modules/postcss/lib/stringifier.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var AT_NAME_END = /[\t\n\f\r "#'()/;[\\\]{}]/;
    var DEFAULT_RAW = {
      after: "\n",
      beforeClose: "\n",
      beforeComment: "\n",
      beforeDecl: "\n",
      beforeOpen: " ",
      beforeRule: "\n",
      colon: ": ",
      commentLeft: " ",
      commentRight: " ",
      emptyBody: "",
      indent: "    ",
      semicolon: false
    };
    function capitalize(str) {
      return str[0].toUpperCase() + str.slice(1);
    }
    function atruleStart(str, node) {
      let name = "@" + node.name;
      let params = node.params ? str.rawValue(node, "params") : "";
      let afterName = node.raws.afterName;
      if (typeof afterName === "undefined") {
        afterName = params ? " " : "";
      } else if (afterName === "" && params && !AT_NAME_END.test(params[0])) {
        afterName = " ";
      }
      return name + afterName + params;
    }
    function isCustomProperty(node) {
      if (!node.prop.startsWith("--")) return false;
      let before = node.raws.before;
      return typeof before === "undefined" || !/[^\s;]$/.test(before);
    }
    function pushBody(str, stack, node) {
      let nodes = node.nodes;
      let last = nodes.length - 1;
      while (last > 0) {
        if (nodes[last].type !== "comment") break;
        last -= 1;
      }
      let semicolon = str.raw(node, "semicolon");
      let isDocument = node.type === "document";
      for (let i = nodes.length - 1; i >= 0; i--) {
        let child = nodes[i];
        let childSemicolon = last !== i || semicolon;
        if (!childSemicolon && i < nodes.length - 1 && (child.type === "atrule" && !child.nodes || child.type === "decl" && isCustomProperty(child))) {
          childSemicolon = true;
        }
        stack.push({
          document: isDocument,
          node: child,
          semicolon: childSemicolon
        });
      }
    }
    function pushBlock(str, stack, node, start) {
      let between = str.raw(node, "between", "beforeOpen");
      str.builder(start + between + "{", node, "start");
      let hasNodes = node.nodes && node.nodes.length;
      let close = () => {
        let after = hasNodes ? str.raw(node, "after") : str.raw(node, "after", "emptyBody");
        if (after) str.builder(after);
        str.builder("}", node, "end");
        if (node.type === "rule" && node.raws.ownSemicolon) {
          str.builder(node.raws.ownSemicolon, node, "end");
        }
      };
      if (hasNodes) {
        stack.push(close);
        pushBody(str, stack, node);
      } else {
        close();
      }
    }
    var Stringifier = class _Stringifier {
      constructor(builder) {
        this.builder = builder;
      }
      atrule(node, semicolon) {
        let start = atruleStart(this, node);
        if (node.nodes) {
          this.block(node, start);
        } else {
          let end = (node.raws.between || "") + (semicolon ? ";" : "");
          this.builder(start + end, node);
        }
      }
      beforeAfter(node, detect) {
        let value;
        if (node.type === "decl") {
          value = this.raw(node, null, "beforeDecl");
        } else if (node.type === "comment") {
          value = this.raw(node, null, "beforeComment");
        } else if (detect === "before") {
          value = this.raw(node, null, "beforeRule");
        } else {
          value = this.raw(node, null, "beforeClose");
        }
        let buf = node.parent;
        let depth = 0;
        while (buf && buf.type !== "root") {
          depth += 1;
          buf = buf.parent;
        }
        if (value.includes("\n")) {
          let indent = this.raw(node, null, "indent");
          if (indent.length) {
            for (let step = 0; step < depth; step++) value += indent;
          }
        }
        return value;
      }
      block(node, start) {
        let between = this.raw(node, "between", "beforeOpen");
        this.builder(start + between + "{", node, "start");
        let after;
        if (node.nodes && node.nodes.length) {
          this.body(node);
          after = this.raw(node, "after");
        } else {
          after = this.raw(node, "after", "emptyBody");
        }
        if (after) this.builder(after);
        this.builder("}", node, "end");
      }
      body(node) {
        let proto = _Stringifier.prototype;
        let expandable = ["atrule", "block", "body", "rule", "stringify"].every(
          (method) => this[method] === proto[method]
        );
        let stack = [];
        pushBody(this, stack, node);
        while (stack.length > 0) {
          let entry = stack.pop();
          if (typeof entry === "function") {
            entry();
            continue;
          }
          let child = entry.node;
          let before = this.raw(child, "before");
          if (before) {
            this.builder(before);
          }
          if (expandable && child.type === "rule") {
            pushBlock(this, stack, child, this.rawValue(child, "selector"));
          } else if (expandable && child.type === "atrule" && child.nodes) {
            pushBlock(this, stack, child, atruleStart(this, child));
          } else {
            this.stringify(child, entry.semicolon);
          }
        }
      }
      comment(node) {
        let left = this.raw(node, "left", "commentLeft");
        let right = this.raw(node, "right", "commentRight");
        this.builder("/*" + left + node.text + right + "*/", node);
      }
      decl(node, semicolon) {
        let raws = node.raws;
        let between = this.raw(node, "between", "colon");
        let string = node.prop + between + this.rawValue(node, "value");
        if (node.important) {
          string += raws.important || " !important";
        }
        if (semicolon) string += ";";
        this.builder(string, node);
      }
      document(node) {
        this.body(node);
      }
      raw(node, own, detect) {
        let value;
        if (!detect) detect = own;
        if (own) {
          value = node.raws[own];
          if (typeof value !== "undefined") return value;
        }
        let parent = node.parent;
        if (detect === "before") {
          if (!parent || parent.type === "root" && parent.first === node) {
            return "";
          }
          if (parent && parent.type === "document") {
            return "";
          }
        }
        if (!parent) return DEFAULT_RAW[detect];
        let root2 = node.root();
        let cache = root2.rawCache || (root2.rawCache = {});
        if (typeof cache[detect] !== "undefined") {
          return cache[detect];
        }
        if (detect === "before" || detect === "after") {
          return this.beforeAfter(node, detect);
        } else {
          let method = "raw" + capitalize(detect);
          if (this[method]) {
            value = this[method](root2, node);
          } else {
            root2.walk((i) => {
              value = i.raws[own];
              if (typeof value !== "undefined") return false;
            });
          }
        }
        if (typeof value === "undefined") value = DEFAULT_RAW[detect];
        cache[detect] = value;
        return value;
      }
      rawBeforeClose(root2) {
        let value;
        root2.walk((i) => {
          if (i.nodes && i.nodes.length > 0) {
            if (typeof i.raws.after !== "undefined") {
              value = i.raws.after;
              if (value.includes("\n")) {
                value = value.replace(/[^\n]+$/, "");
              }
              return false;
            }
          }
        });
        if (value) value = value.replace(/\S/g, "");
        return value;
      }
      rawBeforeComment(root2, node) {
        let value;
        root2.walkComments((i) => {
          if (typeof i.raws.before !== "undefined") {
            value = i.raws.before;
            if (value.includes("\n")) {
              value = value.replace(/[^\n]+$/, "");
            }
            return false;
          }
        });
        if (typeof value === "undefined") {
          value = this.raw(node, null, "beforeDecl");
        } else if (value) {
          value = value.replace(/\S/g, "");
        }
        return value;
      }
      rawBeforeDecl(root2, node) {
        let value;
        root2.walkDecls((i) => {
          if (typeof i.raws.before !== "undefined") {
            value = i.raws.before;
            if (value.includes("\n")) {
              value = value.replace(/[^\n]+$/, "");
            }
            return false;
          }
        });
        if (typeof value === "undefined") {
          value = this.raw(node, null, "beforeRule");
        } else if (value) {
          value = value.replace(/\S/g, "");
        }
        return value;
      }
      rawBeforeOpen(root2) {
        let value;
        root2.walk((i) => {
          if (i.type !== "decl") {
            value = i.raws.between;
            if (typeof value !== "undefined") return false;
          }
        });
        return value;
      }
      rawBeforeRule(root2) {
        let value;
        root2.walk((i) => {
          if (i.nodes && (i.parent !== root2 || root2.first !== i)) {
            if (typeof i.raws.before !== "undefined") {
              value = i.raws.before;
              if (value.includes("\n")) {
                value = value.replace(/[^\n]+$/, "");
              }
              return false;
            }
          }
        });
        if (value) value = value.replace(/\S/g, "");
        return value;
      }
      rawColon(root2) {
        let value;
        root2.walkDecls((i) => {
          if (typeof i.raws.between !== "undefined") {
            value = i.raws.between.replace(/[^\s:]/g, "");
            return false;
          }
        });
        return value;
      }
      rawEmptyBody(root2) {
        let value;
        root2.walk((i) => {
          if (i.nodes && i.nodes.length === 0) {
            value = i.raws.after;
            if (typeof value !== "undefined") return false;
          }
        });
        return value;
      }
      rawIndent(root2) {
        if (root2.raws.indent) return root2.raws.indent;
        let value;
        root2.walk((i) => {
          let p2 = i.parent;
          if (p2 && p2 !== root2 && p2.parent && p2.parent === root2) {
            if (typeof i.raws.before !== "undefined") {
              let parts = i.raws.before.split("\n");
              value = parts[parts.length - 1];
              value = value.replace(/\S/g, "");
              return false;
            }
          }
        });
        return value;
      }
      rawSemicolon(root2) {
        let value;
        root2.walk((i) => {
          if (i.nodes && i.nodes.length && i.last.type === "decl") {
            value = i.raws.semicolon;
            if (typeof value !== "undefined") return false;
          }
        });
        return value;
      }
      rawValue(node, prop) {
        let value = node[prop];
        let raw = node.raws[prop];
        if (raw && raw.value === value) {
          return raw.raw;
        }
        return value;
      }
      root(node) {
        let inDocument = node.parent && node.parent.type === "document";
        if (!inDocument && node.source && node.source.input.hasBOM) {
          this.builder("\uFEFF", node, "start");
        }
        this.body(node);
        if (node.raws.after) {
          this.builder(node.raws.after);
        }
      }
      rule(node) {
        this.block(node, this.rawValue(node, "selector"));
        if (node.raws.ownSemicolon) {
          this.builder(node.raws.ownSemicolon, node, "end");
        }
      }
      stringify(node, semicolon) {
        if (!this[node.type]) {
          throw new Error(
            "Unknown AST node type " + node.type + ". Maybe you need to change PostCSS stringifier."
          );
        }
        this[node.type](node, semicolon);
      }
    };
    module2.exports = Stringifier;
    Stringifier.default = Stringifier;
  }
});

// node_modules/postcss/lib/stringify.js
var require_stringify = __commonJS({
  "node_modules/postcss/lib/stringify.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var Stringifier = require_stringifier();
    var STYLE_TAG = /(<)(\/?style\b)/gi;
    var COMMENT_OPEN = /(<)(!--)/g;
    function escapeHTMLInCSS(str) {
      if (!str.includes("<")) return str;
      return str.replace(STYLE_TAG, "\\3c $2").replace(COMMENT_OPEN, "\\3c $2");
    }
    function cutEscaped(chunks, css, escaped) {
      let parts = [];
      let at2 = 0;
      let into = 0;
      for (let i = 0; i < chunks.length; i += 3) {
        let from = into;
        let end = at2 + chunks[i].length;
        while (at2 < end) {
          if (css[at2] === escaped[into]) {
            at2 += 1;
            into += 1;
          } else {
            at2 += 1;
            into += 4;
          }
        }
        parts.push(escaped.slice(from, into));
      }
      return parts;
    }
    var SafeStringifier = class extends Stringifier {
      escapeHTML(print) {
        let builder = this.builder;
        let chunks, css;
        this.builder = (str, child, type) => {
          if (chunks) {
            css += str;
            chunks.push(str, child, type);
          } else if (str.includes("<")) {
            css = str;
            chunks = [str, child, type];
          } else {
            builder(str, child, type);
          }
        };
        print();
        this.builder = builder;
        if (!chunks) return;
        let escaped = escapeHTMLInCSS(css);
        if (escaped === css) {
          for (let i = 0; i < chunks.length; i += 3) {
            builder(chunks[i], chunks[i + 1], chunks[i + 2]);
          }
        } else {
          let parts = cutEscaped(chunks, css, escaped);
          for (let i = 0; i < chunks.length; i += 3) {
            builder(parts[i / 3], chunks[i + 1], chunks[i + 2]);
          }
        }
      }
      root(node) {
        if (node.parent && node.parent.type === "document") {
          this.escapeHTML(() => this.body(node));
          if (node.raws.after) this.builder(node.raws.after);
        } else {
          this.escapeHTML(() => super.root(node));
        }
      }
    };
    function stringify2(node, builder) {
      let str = new SafeStringifier(builder);
      if (node.type === "root" || node.type === "document") {
        str.stringify(node);
      } else {
        str.escapeHTML(() => str.stringify(node));
      }
    }
    module2.exports = stringify2;
    stringify2.default = stringify2;
  }
});

// node_modules/postcss/lib/symbols.js
var require_symbols = __commonJS({
  "node_modules/postcss/lib/symbols.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    module2.exports.isClean = /* @__PURE__ */ Symbol("isClean");
    module2.exports.my = /* @__PURE__ */ Symbol("my");
  }
});

// node_modules/postcss/lib/node.js
var require_node = __commonJS({
  "node_modules/postcss/lib/node.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var CssSyntaxError2 = require_css_syntax_error();
    var Stringifier = require_stringifier();
    var stringify2 = require_stringify();
    var { isClean, my } = require_symbols();
    function cloneNode(obj, parent) {
      let cloned = new obj.constructor();
      let stack = [[obj, cloned, parent]];
      while (stack.length > 0) {
        let [source, target, targetParent] = stack.pop();
        for (let i in source) {
          if (!Object.prototype.hasOwnProperty.call(source, i)) {
            continue;
          }
          if (i === "proxyCache") continue;
          let value = source[i];
          let type = typeof value;
          if (i === "parent" && type === "object") {
            if (targetParent) target[i] = targetParent;
          } else if (i === "source") {
            target[i] = value;
          } else if (Array.isArray(value)) {
            let children = [];
            target[i] = children;
            for (let j2 of value) {
              let childClone = new j2.constructor();
              children.push(childClone);
              stack.push([j2, childClone, target]);
            }
          } else {
            if (type === "object" && value !== null) {
              let valueClone = new value.constructor();
              stack.push([value, valueClone, void 0]);
              value = valueClone;
            }
            target[i] = value;
          }
        }
      }
      return cloned;
    }
    function sourceOffset(inputCSS, position) {
      if (position && typeof position.offset !== "undefined") {
        return position.offset;
      }
      let column = 1;
      let line = 1;
      let offset = 0;
      for (let i = 0; i < inputCSS.length; i++) {
        if (line === position.line && column === position.column) {
          offset = i;
          break;
        }
        if (inputCSS[i] === "\n") {
          column = 1;
          line += 1;
        } else {
          column += 1;
        }
      }
      return offset;
    }
    var Node2 = class _Node {
      get proxyOf() {
        return this;
      }
      constructor(defaults = {}) {
        this.raws = {};
        this[isClean] = false;
        this[my] = true;
        for (let name of Object.keys(defaults)) {
          if (name === "__proto__") continue;
          if (name === "nodes") {
            this.nodes = [];
            for (let node of defaults[name]) {
              if (typeof node.clone === "function" && node.parent) {
                this.append(node.clone());
              } else {
                this.append(node);
              }
            }
          } else {
            this[name] = defaults[name];
          }
        }
      }
      addToError(error) {
        error.postcssNode = this;
        if (error.stack && this.source && /\n\s{4}at /.test(error.stack)) {
          let s = this.source;
          error.stack = error.stack.replace(
            /\n\s{4}at /,
            `$&${s.input.from}:${s.start.line}:${s.start.column}$&`
          );
        }
        return error;
      }
      after(add2) {
        this.parent.insertAfter(this, add2);
        return this;
      }
      assign(overrides = {}) {
        for (let name in overrides) {
          this[name] = overrides[name];
        }
        return this;
      }
      before(add2) {
        this.parent.insertBefore(this, add2);
        return this;
      }
      cleanRaws(keepBetween) {
        delete this.raws.before;
        delete this.raws.after;
        if (!keepBetween) delete this.raws.between;
      }
      clone(overrides = {}) {
        let cloned = cloneNode(this);
        for (let name in overrides) {
          cloned[name] = overrides[name];
        }
        return cloned;
      }
      cloneAfter(overrides = {}) {
        let cloned = this.clone(overrides);
        this.parent.insertAfter(this, cloned);
        return cloned;
      }
      cloneBefore(overrides = {}) {
        let cloned = this.clone(overrides);
        this.parent.insertBefore(this, cloned);
        return cloned;
      }
      error(message, opts = {}) {
        if (this.source) {
          let { end, start } = this.rangeBy(opts);
          return this.source.input.error(
            message,
            { column: start.column, line: start.line },
            { column: end.column, line: end.line },
            opts
          );
        }
        return new CssSyntaxError2(message);
      }
      getProxyProcessor() {
        return {
          get(node, prop) {
            if (prop === "proxyOf") {
              return node;
            } else if (prop === "root") {
              return () => node.root().toProxy();
            } else {
              return node[prop];
            }
          },
          set(node, prop, value) {
            if (node[prop] === value) return true;
            node[prop] = value;
            if (prop === "prop" || prop === "value" || prop === "name" || prop === "params" || prop === "important" || /* c8 ignore next */
            prop === "text") {
              node.markDirty();
            }
            return true;
          }
        };
      }
      /* c8 ignore next 3 */
      markClean() {
        this[isClean] = true;
      }
      markDirty() {
        if (this[isClean]) {
          this[isClean] = false;
          let next = this;
          while (next = next.parent) {
            next[isClean] = false;
          }
        }
      }
      next() {
        if (!this.parent) return void 0;
        let index = this.parent.index(this);
        return this.parent.nodes[index + 1];
      }
      positionBy(opts = {}) {
        let inputString = "document" in this.source.input ? this.source.input.document : this.source.input.css;
        let pos = {
          column: this.source.start.column,
          line: this.source.start.line,
          offset: sourceOffset(inputString, this.source.start)
        };
        if (opts.index) {
          pos = this.positionInside(opts.index);
        } else if (opts.word) {
          let stringRepresentation = inputString.slice(
            sourceOffset(inputString, this.source.start),
            sourceOffset(inputString, this.source.end)
          );
          let index = stringRepresentation.indexOf(opts.word);
          if (index !== -1) pos = this.positionInside(index);
        }
        return pos;
      }
      positionInside(index) {
        let column = this.source.start.column;
        let line = this.source.start.line;
        let inputString = "document" in this.source.input ? this.source.input.document : this.source.input.css;
        let offset = sourceOffset(inputString, this.source.start);
        let end = offset + index;
        for (let i = offset; i < end; i++) {
          if (inputString[i] === "\n") {
            column = 1;
            line += 1;
          } else {
            column += 1;
          }
        }
        return { column, line, offset: end };
      }
      prev() {
        if (!this.parent) return void 0;
        let index = this.parent.index(this);
        return this.parent.nodes[index - 1];
      }
      rangeBy(opts = {}) {
        let inputString = "document" in this.source.input ? this.source.input.document : this.source.input.css;
        let start = {
          column: this.source.start.column,
          line: this.source.start.line,
          offset: sourceOffset(inputString, this.source.start)
        };
        let end = this.source.end ? {
          column: this.source.end.column + 1,
          line: this.source.end.line,
          offset: typeof this.source.end.offset === "number" ? (
            // `source.end.offset` is exclusive, so we don't need to add 1
            this.source.end.offset
          ) : (
            // Since line/column in this.source.end is inclusive,
            // the `sourceOffset(... , this.source.end)` returns an inclusive offset.
            // So, we add 1 to convert it to exclusive.
            sourceOffset(inputString, this.source.end) + 1
          )
        } : {
          column: start.column + 1,
          line: start.line,
          offset: start.offset + 1
        };
        if (opts.word) {
          let stringRepresentation = inputString.slice(
            sourceOffset(inputString, this.source.start),
            sourceOffset(inputString, this.source.end)
          );
          let index = stringRepresentation.indexOf(opts.word);
          if (index !== -1) {
            start = this.positionInside(index);
            end = this.positionInside(index + opts.word.length);
          }
        } else {
          if (opts.start) {
            start = {
              column: opts.start.column,
              line: opts.start.line,
              offset: sourceOffset(inputString, opts.start)
            };
          } else if (typeof opts.index === "number") {
            start = this.positionInside(opts.index);
          }
          if (opts.end) {
            end = {
              column: opts.end.column,
              line: opts.end.line,
              offset: sourceOffset(inputString, opts.end)
            };
          } else if (typeof opts.endIndex === "number") {
            end = this.positionInside(opts.endIndex);
          } else if (typeof opts.index === "number") {
            end = this.positionInside(opts.index + 1);
          }
        }
        if (end.line < start.line || end.line === start.line && end.column <= start.column) {
          end = {
            column: start.column + 1,
            line: start.line,
            offset: start.offset + 1
          };
        }
        return { end, start };
      }
      raw(prop, defaultType) {
        let str = new Stringifier();
        return str.raw(this, prop, defaultType);
      }
      remove() {
        if (this.parent) {
          this.parent.removeChild(this);
        }
        this.parent = void 0;
        return this;
      }
      replaceWith(...nodes) {
        if (this.parent) {
          let bookmark = this;
          let foundSelf = false;
          for (let node of nodes) {
            if (node === this) {
              foundSelf = true;
            } else if (foundSelf) {
              this.parent.insertAfter(bookmark, node);
              bookmark = node;
            } else {
              this.parent.insertBefore(bookmark, node);
            }
          }
          if (!foundSelf) {
            this.remove();
          }
        }
        return this;
      }
      root() {
        let result = this;
        while (result.parent && result.parent.type !== "document") {
          result = result.parent;
        }
        return result;
      }
      toJSON(_2, inputs) {
        let emitInputs = inputs == null;
        inputs = inputs || /* @__PURE__ */ new Map();
        let holderOfRoot = [];
        let queue = [[this, holderOfRoot, 0]];
        for (let step = 0; step < queue.length; step++) {
          let [node, holder, key] = queue[step];
          let fixed2 = {};
          holder[key] = fixed2;
          for (let name in node) {
            if (!Object.prototype.hasOwnProperty.call(node, name)) {
              continue;
            }
            if (name === "parent" || name === "proxyCache") continue;
            let value = node[name];
            if (Array.isArray(value)) {
              let fixedArray = [];
              fixed2[name] = fixedArray;
              for (let i = 0; i < value.length; i++) {
                let item = value[i];
                if (typeof item === "object" && item.toJSON) {
                  if (item.toJSON === _Node.prototype.toJSON) {
                    queue.push([item, fixedArray, i]);
                  } else {
                    fixedArray[i] = item.toJSON(null, inputs);
                  }
                } else {
                  fixedArray[i] = item;
                }
              }
            } else if (typeof value === "object" && value.toJSON) {
              if (value.toJSON === _Node.prototype.toJSON) {
                queue.push([value, fixed2, name]);
              } else {
                fixed2[name] = value.toJSON(null, inputs);
              }
            } else if (name === "source") {
              if (value == null) continue;
              let inputId = inputs.get(value.input);
              if (inputId == null) {
                inputId = inputs.size;
                inputs.set(value.input, inputId);
              }
              fixed2[name] = {
                end: value.end,
                inputId,
                start: value.start
              };
            } else {
              fixed2[name] = value;
            }
          }
        }
        let fixed = holderOfRoot[0];
        if (emitInputs) {
          fixed.inputs = [...inputs.keys()].map((input) => input.toJSON());
        }
        return fixed;
      }
      toProxy() {
        if (!this.proxyCache) {
          this.proxyCache = new Proxy(this, this.getProxyProcessor());
        }
        return this.proxyCache;
      }
      toString(stringifier = stringify2) {
        if (stringifier.stringify) stringifier = stringifier.stringify;
        let result = "";
        stringifier(this, (i) => {
          result += i;
        });
        return result;
      }
      warn(result, text, opts = {}) {
        let data = { node: this };
        for (let i in opts) data[i] = opts[i];
        return result.warn(text, data);
      }
    };
    module2.exports = Node2;
    Node2.default = Node2;
  }
});

// node_modules/postcss/lib/comment.js
var require_comment = __commonJS({
  "node_modules/postcss/lib/comment.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var Node2 = require_node();
    var Comment2 = class extends Node2 {
      constructor(defaults) {
        super(defaults);
        this.type = "comment";
      }
    };
    module2.exports = Comment2;
    Comment2.default = Comment2;
  }
});

// node_modules/postcss/lib/declaration.js
var require_declaration = __commonJS({
  "node_modules/postcss/lib/declaration.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var Node2 = require_node();
    var Declaration2 = class extends Node2 {
      get variable() {
        return this.prop.startsWith("--") || this.prop[0] === "$";
      }
      constructor(defaults) {
        if (defaults && typeof defaults.value !== "undefined" && typeof defaults.value !== "string") {
          defaults = { ...defaults, value: String(defaults.value) };
        }
        super(defaults);
        this.type = "decl";
      }
    };
    module2.exports = Declaration2;
    Declaration2.default = Declaration2;
  }
});

// node_modules/postcss/lib/container.js
var require_container = __commonJS({
  "node_modules/postcss/lib/container.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var Comment2 = require_comment();
    var Declaration2 = require_declaration();
    var Node2 = require_node();
    var { isClean, my } = require_symbols();
    var AtRule2;
    var parse4;
    var Root2;
    var Rule2;
    function cleanSource(nodes) {
      let stack = nodes.slice();
      while (stack.length > 0) {
        let node = stack.pop();
        delete node.source;
        if (node.nodes) {
          node.nodes = node.nodes.slice();
          for (let i of node.nodes) stack.push(i);
        }
      }
      return nodes.slice();
    }
    function markTreeDirty(node) {
      let stack = [node];
      while (stack.length > 0) {
        let next = stack.pop();
        next[isClean] = false;
        if (next.proxyOf.nodes) {
          for (let i of next.proxyOf.nodes) stack.push(i);
        }
      }
    }
    var Container2 = class _Container extends Node2 {
      get first() {
        if (!this.proxyOf.nodes) return void 0;
        return this.proxyOf.nodes[0];
      }
      get last() {
        if (!this.proxyOf.nodes) return void 0;
        return this.proxyOf.nodes[this.proxyOf.nodes.length - 1];
      }
      append(...children) {
        for (let child of children) {
          let nodes = this.normalize(child, this.last);
          for (let node of nodes) this.proxyOf.nodes.push(node);
        }
        this.markDirty();
        return this;
      }
      cleanRaws(keepBetween) {
        let stack = [this];
        while (stack.length > 0) {
          let node = stack.pop();
          if (node !== this && node.cleanRaws !== _Container.prototype.cleanRaws) {
            node.cleanRaws(keepBetween);
            continue;
          }
          Node2.prototype.cleanRaws.call(node, keepBetween);
          if (node.nodes) {
            for (let child of node.nodes) stack.push(child);
          }
        }
      }
      each(callback) {
        if (!this.proxyOf.nodes) return void 0;
        let iterator = this.getIterator();
        let index, result;
        while (this.indexes[iterator] < this.proxyOf.nodes.length) {
          index = this.indexes[iterator];
          result = callback(this.proxyOf.nodes[index], index);
          if (result === false) break;
          this.indexes[iterator] += 1;
        }
        delete this.indexes[iterator];
        return result;
      }
      every(condition) {
        return this.nodes.every(condition);
      }
      getIterator() {
        if (!this.lastEach) this.lastEach = 0;
        if (!this.indexes) this.indexes = {};
        this.lastEach += 1;
        let iterator = this.lastEach;
        this.indexes[iterator] = 0;
        return iterator;
      }
      getProxyProcessor() {
        return {
          get(node, prop) {
            if (prop === "proxyOf") {
              return node;
            } else if (!node[prop]) {
              return node[prop];
            } else if (prop === "each" || typeof prop === "string" && prop.startsWith("walk")) {
              return (...args) => {
                return node[prop](
                  ...args.map((i) => {
                    if (typeof i === "function") {
                      return (child, index) => i(child.toProxy(), index);
                    } else {
                      return i;
                    }
                  })
                );
              };
            } else if (prop === "every" || prop === "some") {
              return (cb) => {
                return node[prop](
                  (child, ...other) => cb(child.toProxy(), ...other)
                );
              };
            } else if (prop === "root") {
              return () => node.root().toProxy();
            } else if (prop === "nodes") {
              return node.nodes.map((i) => i.toProxy());
            } else if (prop === "first" || prop === "last") {
              return node[prop].toProxy();
            } else {
              return node[prop];
            }
          },
          set(node, prop, value) {
            if (node[prop] === value) return true;
            node[prop] = value;
            if (prop === "name" || prop === "params" || prop === "selector") {
              node.markDirty();
            }
            return true;
          }
        };
      }
      index(child) {
        if (typeof child === "number") return child;
        if (child.proxyOf) child = child.proxyOf;
        return this.proxyOf.nodes.indexOf(child);
      }
      insertAfter(exist, add2) {
        let existIndex = this.index(exist);
        let nodes = this.normalize(add2, this.proxyOf.nodes[existIndex]).reverse();
        existIndex = this.index(exist);
        for (let node of nodes) this.proxyOf.nodes.splice(existIndex + 1, 0, node);
        let index;
        for (let id in this.indexes) {
          index = this.indexes[id];
          if (existIndex < index) {
            this.indexes[id] = index + nodes.length;
          }
        }
        this.markDirty();
        return this;
      }
      insertBefore(exist, add2) {
        let existIndex = this.index(exist);
        let type = existIndex === 0 ? "prepend" : false;
        let nodes = this.normalize(
          add2,
          this.proxyOf.nodes[existIndex],
          type
        ).reverse();
        existIndex = this.index(exist);
        for (let node of nodes) this.proxyOf.nodes.splice(existIndex, 0, node);
        let index;
        for (let id in this.indexes) {
          index = this.indexes[id];
          if (existIndex <= index) {
            this.indexes[id] = index + nodes.length;
          }
        }
        this.markDirty();
        return this;
      }
      normalize(nodes, sample) {
        if (typeof nodes === "string") {
          nodes = cleanSource(parse4(nodes).nodes);
        } else if (typeof nodes === "undefined") {
          nodes = [];
        } else if (Array.isArray(nodes)) {
          nodes = nodes.slice(0);
          for (let i of nodes) {
            if (i.parent) i.parent.removeChild(i, "ignore");
          }
        } else if (nodes.type === "root" && this.type !== "document") {
          nodes = nodes.nodes.slice(0);
          for (let i of nodes) {
            if (i.parent) i.parent.removeChild(i, "ignore");
          }
        } else if (nodes.type) {
          nodes = [nodes];
        } else if (nodes.prop) {
          if (typeof nodes.value === "undefined") {
            throw new Error("Value field is missed in node creation");
          } else if (typeof nodes.value !== "string") {
            nodes.value = String(nodes.value);
          }
          nodes = [new Declaration2(nodes)];
        } else if (nodes.selector || nodes.selectors) {
          nodes = [new Rule2(nodes)];
        } else if (nodes.name) {
          nodes = [new AtRule2(nodes)];
        } else if (nodes.text) {
          nodes = [new Comment2(nodes)];
        } else {
          throw new Error("Unknown node type in node creation");
        }
        let processed = nodes.map((i) => {
          if (!i[my]) _Container.rebuild(i);
          i = i.proxyOf;
          if (i.parent) i.parent.removeChild(i);
          if (i[isClean]) markTreeDirty(i);
          if (!i.raws) i.raws = {};
          if (typeof i.raws.before === "undefined") {
            if (sample && typeof sample.raws.before !== "undefined") {
              i.raws.before = sample.raws.before.replace(/\S/g, "");
            }
          }
          i.parent = this.proxyOf;
          return i;
        });
        return processed;
      }
      prepend(...children) {
        children = children.reverse();
        for (let child of children) {
          let nodes = this.normalize(child, this.first, "prepend").reverse();
          for (let node of nodes) this.proxyOf.nodes.unshift(node);
          for (let id in this.indexes) {
            this.indexes[id] = this.indexes[id] + nodes.length;
          }
        }
        this.markDirty();
        return this;
      }
      push(child) {
        child.parent = this;
        this.proxyOf.nodes.push(child);
        return this;
      }
      removeAll() {
        for (let node of this.proxyOf.nodes) node.parent = void 0;
        this.proxyOf.nodes = [];
        this.markDirty();
        return this;
      }
      removeChild(child) {
        child = this.index(child);
        this.proxyOf.nodes[child].parent = void 0;
        this.proxyOf.nodes.splice(child, 1);
        let index;
        for (let id in this.indexes) {
          index = this.indexes[id];
          if (index >= child) {
            this.indexes[id] = index - 1;
          }
        }
        this.markDirty();
        return this;
      }
      replaceValues(pattern, opts, callback) {
        if (!callback) {
          callback = opts;
          opts = {};
        }
        this.walkDecls((decl2) => {
          if (opts.props && !opts.props.includes(decl2.prop)) return;
          if (opts.fast && !decl2.value.includes(opts.fast)) return;
          decl2.value = decl2.value.replace(pattern, callback);
        });
        this.markDirty();
        return this;
      }
      some(condition) {
        return this.nodes.some(condition);
      }
      walk(callback) {
        if (!this.proxyOf.nodes) return void 0;
        let stack = [{ iterator: this.getIterator(), node: this.proxyOf }];
        while (stack.length > 0) {
          let { iterator, node } = stack[stack.length - 1];
          let index = node.indexes[iterator];
          if (index >= node.proxyOf.nodes.length) {
            delete node.indexes[iterator];
            stack.pop();
            let parent = stack[stack.length - 1];
            if (parent) parent.node.indexes[parent.iterator] += 1;
            continue;
          }
          let child = node.proxyOf.nodes[index];
          let result;
          try {
            result = callback(child, index);
          } catch (e) {
            throw child.addToError(e);
          }
          if (result === false) {
            for (let opened of stack) {
              delete opened.node.indexes[opened.iterator];
            }
            return false;
          }
          if (child.walk && child.proxyOf.nodes) {
            stack.push({ iterator: child.getIterator(), node: child });
          } else {
            node.indexes[iterator] += 1;
          }
        }
        return void 0;
      }
      walkAtRules(name, callback) {
        if (!callback) {
          callback = name;
          return this.walk((child, i) => {
            if (child.type === "atrule") {
              return callback(child, i);
            }
          });
        }
        if (name instanceof RegExp) {
          return this.walk((child, i) => {
            if (child.type === "atrule" && name.test(child.name)) {
              return callback(child, i);
            }
          });
        }
        return this.walk((child, i) => {
          if (child.type === "atrule" && child.name === name) {
            return callback(child, i);
          }
        });
      }
      walkComments(callback) {
        return this.walk((child, i) => {
          if (child.type === "comment") {
            return callback(child, i);
          }
        });
      }
      walkDecls(prop, callback) {
        if (!callback) {
          callback = prop;
          return this.walk((child, i) => {
            if (child.type === "decl") {
              return callback(child, i);
            }
          });
        }
        if (prop instanceof RegExp) {
          return this.walk((child, i) => {
            if (child.type === "decl" && prop.test(child.prop)) {
              return callback(child, i);
            }
          });
        }
        return this.walk((child, i) => {
          if (child.type === "decl" && child.prop === prop) {
            return callback(child, i);
          }
        });
      }
      walkRules(selector, callback) {
        if (!callback) {
          callback = selector;
          return this.walk((child, i) => {
            if (child.type === "rule") {
              return callback(child, i);
            }
          });
        }
        if (selector instanceof RegExp) {
          return this.walk((child, i) => {
            if (child.type === "rule" && selector.test(child.selector)) {
              return callback(child, i);
            }
          });
        }
        return this.walk((child, i) => {
          if (child.type === "rule" && child.selector === selector) {
            return callback(child, i);
          }
        });
      }
    };
    Container2.registerParse = (dependant) => {
      parse4 = dependant;
    };
    Container2.registerRule = (dependant) => {
      Rule2 = dependant;
    };
    Container2.registerAtRule = (dependant) => {
      AtRule2 = dependant;
    };
    Container2.registerRoot = (dependant) => {
      Root2 = dependant;
    };
    module2.exports = Container2;
    Container2.default = Container2;
    Container2.rebuild = (node) => {
      let stack = [node];
      while (stack.length > 0) {
        let next = stack.pop();
        if (next.type === "atrule") {
          Object.setPrototypeOf(next, AtRule2.prototype);
        } else if (next.type === "rule") {
          Object.setPrototypeOf(next, Rule2.prototype);
        } else if (next.type === "decl") {
          Object.setPrototypeOf(next, Declaration2.prototype);
        } else if (next.type === "comment") {
          Object.setPrototypeOf(next, Comment2.prototype);
        } else if (next.type === "root") {
          Object.setPrototypeOf(next, Root2.prototype);
        }
        next[my] = true;
        if (next.nodes) {
          for (let child of next.nodes) stack.push(child);
        }
      }
    };
  }
});

// node_modules/postcss/lib/at-rule.js
var require_at_rule = __commonJS({
  "node_modules/postcss/lib/at-rule.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var Container2 = require_container();
    var AtRule2 = class extends Container2 {
      constructor(defaults) {
        super(defaults);
        this.type = "atrule";
      }
      append(...children) {
        if (!this.proxyOf.nodes) this.nodes = [];
        return super.append(...children);
      }
      prepend(...children) {
        if (!this.proxyOf.nodes) this.nodes = [];
        return super.prepend(...children);
      }
    };
    module2.exports = AtRule2;
    AtRule2.default = AtRule2;
    Container2.registerAtRule(AtRule2);
  }
});

// node_modules/postcss/lib/document.js
var require_document = __commonJS({
  "node_modules/postcss/lib/document.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var Container2 = require_container();
    var LazyResult;
    var Processor2;
    var Document2 = class extends Container2 {
      constructor(defaults) {
        super({ type: "document", ...defaults });
        if (!this.nodes) {
          this.nodes = [];
        }
      }
      toResult(opts = {}) {
        let lazy = new LazyResult(new Processor2(), this, opts);
        return lazy.stringify();
      }
    };
    Document2.registerLazyResult = (dependant) => {
      LazyResult = dependant;
    };
    Document2.registerProcessor = (dependant) => {
      Processor2 = dependant;
    };
    module2.exports = Document2;
    Document2.default = Document2;
  }
});

// node_modules/nanoid/non-secure/index.cjs
var require_non_secure = __commonJS({
  "node_modules/nanoid/non-secure/index.cjs"(exports2, module2) {
    init_define_AI_KIT_FILES();
    var urlAlphabet = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
    var customAlphabet = (alphabet, defaultSize = 21) => {
      return (size = defaultSize) => {
        let id = "";
        let i = size | 0;
        while (i-- > 0) {
          id += alphabet[Math.random() * alphabet.length | 0];
        }
        return id;
      };
    };
    var nanoid = (size = 21) => {
      let id = "";
      let i = size | 0;
      while (i-- > 0) {
        id += urlAlphabet[Math.random() * 64 | 0];
      }
      return id;
    };
    module2.exports = { nanoid, customAlphabet };
  }
});

// node_modules/source-map-js/lib/base64.js
var require_base64 = __commonJS({
  "node_modules/source-map-js/lib/base64.js"(exports2) {
    init_define_AI_KIT_FILES();
    var intToCharMap = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
    exports2.encode = function(number) {
      if (0 <= number && number < intToCharMap.length) {
        return intToCharMap[number];
      }
      throw new TypeError("Must be between 0 and 63: " + number);
    };
    exports2.decode = function(charCode) {
      var bigA = 65;
      var bigZ = 90;
      var littleA = 97;
      var littleZ = 122;
      var zero = 48;
      var nine = 57;
      var plus = 43;
      var slash = 47;
      var littleOffset = 26;
      var numberOffset = 52;
      if (bigA <= charCode && charCode <= bigZ) {
        return charCode - bigA;
      }
      if (littleA <= charCode && charCode <= littleZ) {
        return charCode - littleA + littleOffset;
      }
      if (zero <= charCode && charCode <= nine) {
        return charCode - zero + numberOffset;
      }
      if (charCode == plus) {
        return 62;
      }
      if (charCode == slash) {
        return 63;
      }
      return -1;
    };
  }
});

// node_modules/source-map-js/lib/base64-vlq.js
var require_base64_vlq = __commonJS({
  "node_modules/source-map-js/lib/base64-vlq.js"(exports2) {
    init_define_AI_KIT_FILES();
    var base64 = require_base64();
    var VLQ_BASE_SHIFT = 5;
    var VLQ_BASE = 1 << VLQ_BASE_SHIFT;
    var VLQ_BASE_MASK = VLQ_BASE - 1;
    var VLQ_CONTINUATION_BIT = VLQ_BASE;
    function toVLQSigned(aValue) {
      return aValue < 0 ? (-aValue << 1) + 1 : (aValue << 1) + 0;
    }
    function fromVLQSigned(aValue) {
      var isNegative = (aValue & 1) === 1;
      var shifted = aValue >> 1;
      return isNegative ? -shifted : shifted;
    }
    exports2.encode = function base64VLQ_encode(aValue) {
      var encoded = "";
      var digit;
      var vlq = toVLQSigned(aValue);
      do {
        digit = vlq & VLQ_BASE_MASK;
        vlq >>>= VLQ_BASE_SHIFT;
        if (vlq > 0) {
          digit |= VLQ_CONTINUATION_BIT;
        }
        encoded += base64.encode(digit);
      } while (vlq > 0);
      return encoded;
    };
    exports2.decode = function base64VLQ_decode(aStr, aIndex, aOutParam) {
      var strLen = aStr.length;
      var result = 0;
      var shift = 0;
      var continuation, digit;
      do {
        if (aIndex >= strLen) {
          throw new Error("Expected more digits in base 64 VLQ value.");
        }
        digit = base64.decode(aStr.charCodeAt(aIndex++));
        if (digit === -1) {
          throw new Error("Invalid base64 digit: " + aStr.charAt(aIndex - 1));
        }
        continuation = !!(digit & VLQ_CONTINUATION_BIT);
        digit &= VLQ_BASE_MASK;
        result = result + (digit << shift);
        shift += VLQ_BASE_SHIFT;
      } while (continuation);
      aOutParam.value = fromVLQSigned(result);
      aOutParam.rest = aIndex;
    };
  }
});

// node_modules/source-map-js/lib/util.js
var require_util = __commonJS({
  "node_modules/source-map-js/lib/util.js"(exports2) {
    init_define_AI_KIT_FILES();
    function getArg(aArgs, aName, aDefaultValue) {
      if (aName in aArgs) {
        return aArgs[aName];
      } else if (arguments.length === 3) {
        return aDefaultValue;
      } else {
        throw new Error('"' + aName + '" is a required argument.');
      }
    }
    exports2.getArg = getArg;
    var urlRegexp = /^(?:([\w+\-.]+):)?\/\/(?:(\w+:\w+)@)?([\w.-]*)(?::(\d+))?(.*)$/;
    var dataUrlRegexp = /^data:.+\,.+$/;
    function urlParse(aUrl) {
      var match = aUrl.match(urlRegexp);
      if (!match) {
        return null;
      }
      return {
        scheme: match[1],
        auth: match[2],
        host: match[3],
        port: match[4],
        path: match[5]
      };
    }
    exports2.urlParse = urlParse;
    function urlGenerate(aParsedUrl) {
      var url = "";
      if (aParsedUrl.scheme) {
        url += aParsedUrl.scheme + ":";
      }
      url += "//";
      if (aParsedUrl.auth) {
        url += aParsedUrl.auth + "@";
      }
      if (aParsedUrl.host) {
        url += aParsedUrl.host;
      }
      if (aParsedUrl.port) {
        url += ":" + aParsedUrl.port;
      }
      if (aParsedUrl.path) {
        url += aParsedUrl.path;
      }
      return url;
    }
    exports2.urlGenerate = urlGenerate;
    var MAX_CACHED_INPUTS = 32;
    function lruMemoize(f) {
      var cache = [];
      return function(input) {
        for (var i = 0; i < cache.length; i++) {
          if (cache[i].input === input) {
            var temp = cache[0];
            cache[0] = cache[i];
            cache[i] = temp;
            return cache[0].result;
          }
        }
        var result = f(input);
        cache.unshift({
          input,
          result
        });
        if (cache.length > MAX_CACHED_INPUTS) {
          cache.pop();
        }
        return result;
      };
    }
    var normalize = lruMemoize(function normalize2(aPath) {
      var path7 = aPath;
      var url = urlParse(aPath);
      if (url) {
        if (!url.path) {
          return aPath;
        }
        path7 = url.path;
      }
      var isAbsolute = exports2.isAbsolute(path7);
      var parts = [];
      var start = 0;
      var i = 0;
      while (true) {
        start = i;
        i = path7.indexOf("/", start);
        if (i === -1) {
          parts.push(path7.slice(start));
          break;
        } else {
          parts.push(path7.slice(start, i));
          while (i < path7.length && path7[i] === "/") {
            i++;
          }
        }
      }
      for (var part, up = 0, i = parts.length - 1; i >= 0; i--) {
        part = parts[i];
        if (part === ".") {
          parts.splice(i, 1);
        } else if (part === "..") {
          up++;
        } else if (up > 0) {
          if (part === "") {
            parts.splice(i + 1, up);
            up = 0;
          } else {
            parts.splice(i, 2);
            up--;
          }
        }
      }
      path7 = parts.join("/");
      if (path7 === "") {
        path7 = isAbsolute ? "/" : ".";
      }
      if (url) {
        url.path = path7;
        return urlGenerate(url);
      }
      return path7;
    });
    exports2.normalize = normalize;
    function join(aRoot, aPath) {
      if (aRoot === "") {
        aRoot = ".";
      }
      if (aPath === "") {
        aPath = ".";
      }
      var aPathUrl = urlParse(aPath);
      var aRootUrl = urlParse(aRoot);
      if (aRootUrl) {
        aRoot = aRootUrl.path || "/";
      }
      if (aPathUrl && !aPathUrl.scheme) {
        if (aRootUrl) {
          aPathUrl.scheme = aRootUrl.scheme;
        }
        return urlGenerate(aPathUrl);
      }
      if (aPathUrl || aPath.match(dataUrlRegexp)) {
        return aPath;
      }
      if (aRootUrl && !aRootUrl.host && !aRootUrl.path) {
        aRootUrl.host = aPath;
        return urlGenerate(aRootUrl);
      }
      var joined = aPath.charAt(0) === "/" ? aPath : normalize(aRoot.replace(/\/+$/, "") + "/" + aPath);
      if (aRootUrl) {
        aRootUrl.path = joined;
        return urlGenerate(aRootUrl);
      }
      return joined;
    }
    exports2.join = join;
    exports2.isAbsolute = function(aPath) {
      return aPath.charAt(0) === "/" || urlRegexp.test(aPath);
    };
    function relative(aRoot, aPath) {
      if (aRoot === "") {
        aRoot = ".";
      }
      aRoot = aRoot.replace(/\/$/, "");
      var level = 0;
      while (aPath.indexOf(aRoot + "/") !== 0) {
        var index = aRoot.lastIndexOf("/");
        if (index < 0) {
          return aPath;
        }
        aRoot = aRoot.slice(0, index);
        if (aRoot.match(/^([^\/]+:\/)?\/*$/)) {
          return aPath;
        }
        ++level;
      }
      return Array(level + 1).join("../") + aPath.substr(aRoot.length + 1);
    }
    exports2.relative = relative;
    var supportsNullProto = (function() {
      var obj = /* @__PURE__ */ Object.create(null);
      return !("__proto__" in obj);
    })();
    function identity(s) {
      return s;
    }
    function toSetString(aStr) {
      if (isProtoString(aStr)) {
        return "$" + aStr;
      }
      return aStr;
    }
    exports2.toSetString = supportsNullProto ? identity : toSetString;
    function fromSetString(aStr) {
      if (isProtoString(aStr)) {
        return aStr.slice(1);
      }
      return aStr;
    }
    exports2.fromSetString = supportsNullProto ? identity : fromSetString;
    function isProtoString(s) {
      if (!s) {
        return false;
      }
      var length = s.length;
      if (length < 9) {
        return false;
      }
      if (s.charCodeAt(length - 1) !== 95 || s.charCodeAt(length - 2) !== 95 || s.charCodeAt(length - 3) !== 111 || s.charCodeAt(length - 4) !== 116 || s.charCodeAt(length - 5) !== 111 || s.charCodeAt(length - 6) !== 114 || s.charCodeAt(length - 7) !== 112 || s.charCodeAt(length - 8) !== 95 || s.charCodeAt(length - 9) !== 95) {
        return false;
      }
      for (var i = length - 10; i >= 0; i--) {
        if (s.charCodeAt(i) !== 36) {
          return false;
        }
      }
      return true;
    }
    function compareByOriginalPositions(mappingA, mappingB, onlyCompareOriginal) {
      var cmp = strcmp(mappingA.source, mappingB.source);
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalLine - mappingB.originalLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalColumn - mappingB.originalColumn;
      if (cmp !== 0 || onlyCompareOriginal) {
        return cmp;
      }
      cmp = mappingA.generatedColumn - mappingB.generatedColumn;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.generatedLine - mappingB.generatedLine;
      if (cmp !== 0) {
        return cmp;
      }
      return strcmp(mappingA.name, mappingB.name);
    }
    exports2.compareByOriginalPositions = compareByOriginalPositions;
    function compareByOriginalPositionsNoSource(mappingA, mappingB, onlyCompareOriginal) {
      var cmp;
      cmp = mappingA.originalLine - mappingB.originalLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalColumn - mappingB.originalColumn;
      if (cmp !== 0 || onlyCompareOriginal) {
        return cmp;
      }
      cmp = mappingA.generatedColumn - mappingB.generatedColumn;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.generatedLine - mappingB.generatedLine;
      if (cmp !== 0) {
        return cmp;
      }
      return strcmp(mappingA.name, mappingB.name);
    }
    exports2.compareByOriginalPositionsNoSource = compareByOriginalPositionsNoSource;
    function compareByGeneratedPositionsDeflated(mappingA, mappingB, onlyCompareGenerated) {
      var cmp = mappingA.generatedLine - mappingB.generatedLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.generatedColumn - mappingB.generatedColumn;
      if (cmp !== 0 || onlyCompareGenerated) {
        return cmp;
      }
      cmp = strcmp(mappingA.source, mappingB.source);
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalLine - mappingB.originalLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalColumn - mappingB.originalColumn;
      if (cmp !== 0) {
        return cmp;
      }
      return strcmp(mappingA.name, mappingB.name);
    }
    exports2.compareByGeneratedPositionsDeflated = compareByGeneratedPositionsDeflated;
    function compareByGeneratedPositionsDeflatedNoLine(mappingA, mappingB, onlyCompareGenerated) {
      var cmp = mappingA.generatedColumn - mappingB.generatedColumn;
      if (cmp !== 0 || onlyCompareGenerated) {
        return cmp;
      }
      cmp = strcmp(mappingA.source, mappingB.source);
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalLine - mappingB.originalLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalColumn - mappingB.originalColumn;
      if (cmp !== 0) {
        return cmp;
      }
      return strcmp(mappingA.name, mappingB.name);
    }
    exports2.compareByGeneratedPositionsDeflatedNoLine = compareByGeneratedPositionsDeflatedNoLine;
    function strcmp(aStr1, aStr2) {
      if (aStr1 === aStr2) {
        return 0;
      }
      if (aStr1 === null) {
        return 1;
      }
      if (aStr2 === null) {
        return -1;
      }
      if (aStr1 > aStr2) {
        return 1;
      }
      return -1;
    }
    function compareByGeneratedPositionsInflated(mappingA, mappingB) {
      var cmp = mappingA.generatedLine - mappingB.generatedLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.generatedColumn - mappingB.generatedColumn;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = strcmp(mappingA.source, mappingB.source);
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalLine - mappingB.originalLine;
      if (cmp !== 0) {
        return cmp;
      }
      cmp = mappingA.originalColumn - mappingB.originalColumn;
      if (cmp !== 0) {
        return cmp;
      }
      return strcmp(mappingA.name, mappingB.name);
    }
    exports2.compareByGeneratedPositionsInflated = compareByGeneratedPositionsInflated;
    function parseSourceMapInput(str) {
      return JSON.parse(str.replace(/^\)]}'[^\n]*\n/, ""));
    }
    exports2.parseSourceMapInput = parseSourceMapInput;
    function computeSourceURL(sourceRoot, sourceURL, sourceMapURL) {
      sourceURL = sourceURL || "";
      if (sourceRoot) {
        if (sourceRoot[sourceRoot.length - 1] !== "/" && sourceURL[0] !== "/") {
          sourceRoot += "/";
        }
        sourceURL = sourceRoot + sourceURL;
      }
      if (sourceMapURL) {
        var parsed = urlParse(sourceMapURL);
        if (!parsed) {
          throw new Error("sourceMapURL could not be parsed");
        }
        if (parsed.path) {
          var index = parsed.path.lastIndexOf("/");
          if (index >= 0) {
            parsed.path = parsed.path.substring(0, index + 1);
          }
        }
        sourceURL = join(urlGenerate(parsed), sourceURL);
      }
      return normalize(sourceURL);
    }
    exports2.computeSourceURL = computeSourceURL;
  }
});

// node_modules/source-map-js/lib/array-set.js
var require_array_set = __commonJS({
  "node_modules/source-map-js/lib/array-set.js"(exports2) {
    init_define_AI_KIT_FILES();
    var util = require_util();
    var has = Object.prototype.hasOwnProperty;
    var hasNativeMap = typeof Map !== "undefined";
    function ArraySet() {
      this._array = [];
      this._set = hasNativeMap ? /* @__PURE__ */ new Map() : /* @__PURE__ */ Object.create(null);
    }
    ArraySet.fromArray = function ArraySet_fromArray(aArray, aAllowDuplicates) {
      var set = new ArraySet();
      for (var i = 0, len = aArray.length; i < len; i++) {
        set.add(aArray[i], aAllowDuplicates);
      }
      return set;
    };
    ArraySet.prototype.size = function ArraySet_size() {
      return hasNativeMap ? this._set.size : Object.getOwnPropertyNames(this._set).length;
    };
    ArraySet.prototype.add = function ArraySet_add(aStr, aAllowDuplicates) {
      var sStr = hasNativeMap ? aStr : util.toSetString(aStr);
      var isDuplicate = hasNativeMap ? this.has(aStr) : has.call(this._set, sStr);
      var idx = this._array.length;
      if (!isDuplicate || aAllowDuplicates) {
        this._array.push(aStr);
      }
      if (!isDuplicate) {
        if (hasNativeMap) {
          this._set.set(aStr, idx);
        } else {
          this._set[sStr] = idx;
        }
      }
    };
    ArraySet.prototype.has = function ArraySet_has(aStr) {
      if (hasNativeMap) {
        return this._set.has(aStr);
      } else {
        var sStr = util.toSetString(aStr);
        return has.call(this._set, sStr);
      }
    };
    ArraySet.prototype.indexOf = function ArraySet_indexOf(aStr) {
      if (hasNativeMap) {
        var idx = this._set.get(aStr);
        if (idx >= 0) {
          return idx;
        }
      } else {
        var sStr = util.toSetString(aStr);
        if (has.call(this._set, sStr)) {
          return this._set[sStr];
        }
      }
      throw new Error('"' + aStr + '" is not in the set.');
    };
    ArraySet.prototype.at = function ArraySet_at(aIdx) {
      if (aIdx >= 0 && aIdx < this._array.length) {
        return this._array[aIdx];
      }
      throw new Error("No element indexed by " + aIdx);
    };
    ArraySet.prototype.toArray = function ArraySet_toArray() {
      return this._array.slice();
    };
    exports2.ArraySet = ArraySet;
  }
});

// node_modules/source-map-js/lib/mapping-list.js
var require_mapping_list = __commonJS({
  "node_modules/source-map-js/lib/mapping-list.js"(exports2) {
    init_define_AI_KIT_FILES();
    var util = require_util();
    function generatedPositionAfter(mappingA, mappingB) {
      var lineA = mappingA.generatedLine;
      var lineB = mappingB.generatedLine;
      var columnA = mappingA.generatedColumn;
      var columnB = mappingB.generatedColumn;
      return lineB > lineA || lineB == lineA && columnB >= columnA || util.compareByGeneratedPositionsInflated(mappingA, mappingB) <= 0;
    }
    function MappingList() {
      this._array = [];
      this._sorted = true;
      this._last = { generatedLine: -1, generatedColumn: 0 };
    }
    MappingList.prototype.unsortedForEach = function MappingList_forEach(aCallback, aThisArg) {
      this._array.forEach(aCallback, aThisArg);
    };
    MappingList.prototype.add = function MappingList_add(aMapping) {
      if (generatedPositionAfter(this._last, aMapping)) {
        this._last = aMapping;
        this._array.push(aMapping);
      } else {
        this._sorted = false;
        this._array.push(aMapping);
      }
    };
    MappingList.prototype.toArray = function MappingList_toArray() {
      if (!this._sorted) {
        this._array.sort(util.compareByGeneratedPositionsInflated);
        this._sorted = true;
      }
      return this._array;
    };
    exports2.MappingList = MappingList;
  }
});

// node_modules/source-map-js/lib/source-map-generator.js
var require_source_map_generator = __commonJS({
  "node_modules/source-map-js/lib/source-map-generator.js"(exports2) {
    init_define_AI_KIT_FILES();
    var base64VLQ = require_base64_vlq();
    var util = require_util();
    var ArraySet = require_array_set().ArraySet;
    var MappingList = require_mapping_list().MappingList;
    function SourceMapGenerator(aArgs) {
      if (!aArgs) {
        aArgs = {};
      }
      this._file = util.getArg(aArgs, "file", null);
      this._sourceRoot = util.getArg(aArgs, "sourceRoot", null);
      this._skipValidation = util.getArg(aArgs, "skipValidation", false);
      this._ignoreInvalidMapping = util.getArg(aArgs, "ignoreInvalidMapping", false);
      this._sources = new ArraySet();
      this._names = new ArraySet();
      this._mappings = new MappingList();
      this._sourcesContents = null;
    }
    SourceMapGenerator.prototype._version = 3;
    SourceMapGenerator.fromSourceMap = function SourceMapGenerator_fromSourceMap(aSourceMapConsumer, generatorOps) {
      var sourceRoot = aSourceMapConsumer.sourceRoot;
      var generator = new SourceMapGenerator(Object.assign(generatorOps || {}, {
        file: aSourceMapConsumer.file,
        sourceRoot
      }));
      aSourceMapConsumer.eachMapping(function(mapping) {
        var newMapping = {
          generated: {
            line: mapping.generatedLine,
            column: mapping.generatedColumn
          }
        };
        if (mapping.source != null) {
          newMapping.source = mapping.source;
          if (sourceRoot != null) {
            newMapping.source = util.relative(sourceRoot, newMapping.source);
          }
          newMapping.original = {
            line: mapping.originalLine,
            column: mapping.originalColumn
          };
          if (mapping.name != null) {
            newMapping.name = mapping.name;
          }
        }
        generator.addMapping(newMapping);
      });
      aSourceMapConsumer.sources.forEach(function(sourceFile) {
        var sourceRelative = sourceFile;
        if (sourceRoot !== null) {
          sourceRelative = util.relative(sourceRoot, sourceFile);
        }
        if (!generator._sources.has(sourceRelative)) {
          generator._sources.add(sourceRelative);
        }
        var content = aSourceMapConsumer.sourceContentFor(sourceFile);
        if (content != null) {
          generator.setSourceContent(sourceFile, content);
        }
      });
      return generator;
    };
    SourceMapGenerator.prototype.addMapping = function SourceMapGenerator_addMapping(aArgs) {
      var generated = util.getArg(aArgs, "generated");
      var original = util.getArg(aArgs, "original", null);
      var source = util.getArg(aArgs, "source", null);
      var name = util.getArg(aArgs, "name", null);
      if (!this._skipValidation) {
        if (this._validateMapping(generated, original, source, name) === false) {
          return;
        }
      }
      if (source != null) {
        source = String(source);
        if (!this._sources.has(source)) {
          this._sources.add(source);
        }
      }
      if (name != null) {
        name = String(name);
        if (!this._names.has(name)) {
          this._names.add(name);
        }
      }
      this._mappings.add({
        generatedLine: generated.line,
        generatedColumn: generated.column,
        originalLine: original != null && original.line,
        originalColumn: original != null && original.column,
        source,
        name
      });
    };
    SourceMapGenerator.prototype.setSourceContent = function SourceMapGenerator_setSourceContent(aSourceFile, aSourceContent) {
      var source = aSourceFile;
      if (this._sourceRoot != null) {
        source = util.relative(this._sourceRoot, source);
      }
      if (aSourceContent != null) {
        if (!this._sourcesContents) {
          this._sourcesContents = /* @__PURE__ */ Object.create(null);
        }
        this._sourcesContents[util.toSetString(source)] = aSourceContent;
      } else if (this._sourcesContents) {
        delete this._sourcesContents[util.toSetString(source)];
        if (Object.keys(this._sourcesContents).length === 0) {
          this._sourcesContents = null;
        }
      }
    };
    SourceMapGenerator.prototype.applySourceMap = function SourceMapGenerator_applySourceMap(aSourceMapConsumer, aSourceFile, aSourceMapPath) {
      var sourceFile = aSourceFile;
      if (aSourceFile == null) {
        if (aSourceMapConsumer.file == null) {
          throw new Error(
            `SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's "file" property. Both were omitted.`
          );
        }
        sourceFile = aSourceMapConsumer.file;
      }
      var sourceRoot = this._sourceRoot;
      if (sourceRoot != null) {
        sourceFile = util.relative(sourceRoot, sourceFile);
      }
      var newSources = new ArraySet();
      var newNames = new ArraySet();
      this._mappings.unsortedForEach(function(mapping) {
        if (mapping.source === sourceFile && mapping.originalLine != null) {
          var original = aSourceMapConsumer.originalPositionFor({
            line: mapping.originalLine,
            column: mapping.originalColumn
          });
          if (original.source != null) {
            mapping.source = original.source;
            if (aSourceMapPath != null) {
              mapping.source = util.join(aSourceMapPath, mapping.source);
            }
            if (sourceRoot != null) {
              mapping.source = util.relative(sourceRoot, mapping.source);
            }
            mapping.originalLine = original.line;
            mapping.originalColumn = original.column;
            if (original.name != null) {
              mapping.name = original.name;
            }
          }
        }
        var source = mapping.source;
        if (source != null && !newSources.has(source)) {
          newSources.add(source);
        }
        var name = mapping.name;
        if (name != null && !newNames.has(name)) {
          newNames.add(name);
        }
      }, this);
      this._sources = newSources;
      this._names = newNames;
      aSourceMapConsumer.sources.forEach(function(sourceFile2) {
        var content = aSourceMapConsumer.sourceContentFor(sourceFile2);
        if (content != null) {
          if (aSourceMapPath != null) {
            sourceFile2 = util.join(aSourceMapPath, sourceFile2);
          }
          if (sourceRoot != null) {
            sourceFile2 = util.relative(sourceRoot, sourceFile2);
          }
          this.setSourceContent(sourceFile2, content);
        }
      }, this);
    };
    SourceMapGenerator.prototype._validateMapping = function SourceMapGenerator_validateMapping(aGenerated, aOriginal, aSource, aName) {
      if (aOriginal && typeof aOriginal.line !== "number" && typeof aOriginal.column !== "number") {
        var message = "original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values.";
        if (this._ignoreInvalidMapping) {
          if (typeof console !== "undefined" && console.warn) {
            console.warn(message);
          }
          return false;
        } else {
          throw new Error(message);
        }
      }
      if (aGenerated && "line" in aGenerated && "column" in aGenerated && aGenerated.line > 0 && aGenerated.column >= 0 && !aOriginal && !aSource && !aName) {
        return;
      } else if (aGenerated && "line" in aGenerated && "column" in aGenerated && aOriginal && "line" in aOriginal && "column" in aOriginal && aGenerated.line > 0 && aGenerated.column >= 0 && aOriginal.line > 0 && aOriginal.column >= 0 && aSource) {
        return;
      } else {
        var message = "Invalid mapping: " + JSON.stringify({
          generated: aGenerated,
          source: aSource,
          original: aOriginal,
          name: aName
        });
        if (this._ignoreInvalidMapping) {
          if (typeof console !== "undefined" && console.warn) {
            console.warn(message);
          }
          return false;
        } else {
          throw new Error(message);
        }
      }
    };
    SourceMapGenerator.prototype._serializeMappings = function SourceMapGenerator_serializeMappings() {
      var previousGeneratedColumn = 0;
      var previousGeneratedLine = 1;
      var previousOriginalColumn = 0;
      var previousOriginalLine = 0;
      var previousName = 0;
      var previousSource = 0;
      var result = "";
      var next;
      var mapping;
      var nameIdx;
      var sourceIdx;
      var mappings = this._mappings.toArray();
      for (var i = 0, len = mappings.length; i < len; i++) {
        mapping = mappings[i];
        next = "";
        if (mapping.generatedLine !== previousGeneratedLine) {
          previousGeneratedColumn = 0;
          var lineDelta = mapping.generatedLine - previousGeneratedLine;
          next += lineDelta === 1 ? ";" : ";".repeat(lineDelta);
          previousGeneratedLine = mapping.generatedLine;
        } else {
          if (i > 0) {
            if (!util.compareByGeneratedPositionsInflated(mapping, mappings[i - 1])) {
              continue;
            }
            next += ",";
          }
        }
        next += base64VLQ.encode(mapping.generatedColumn - previousGeneratedColumn);
        previousGeneratedColumn = mapping.generatedColumn;
        if (mapping.source != null) {
          sourceIdx = this._sources.indexOf(mapping.source);
          next += base64VLQ.encode(sourceIdx - previousSource);
          previousSource = sourceIdx;
          next += base64VLQ.encode(mapping.originalLine - 1 - previousOriginalLine);
          previousOriginalLine = mapping.originalLine - 1;
          next += base64VLQ.encode(mapping.originalColumn - previousOriginalColumn);
          previousOriginalColumn = mapping.originalColumn;
          if (mapping.name != null) {
            nameIdx = this._names.indexOf(mapping.name);
            next += base64VLQ.encode(nameIdx - previousName);
            previousName = nameIdx;
          }
        }
        result += next;
      }
      return result;
    };
    SourceMapGenerator.prototype._generateSourcesContent = function SourceMapGenerator_generateSourcesContent(aSources, aSourceRoot) {
      return aSources.map(function(source) {
        if (!this._sourcesContents) {
          return null;
        }
        if (aSourceRoot != null) {
          source = util.relative(aSourceRoot, source);
        }
        var key = util.toSetString(source);
        return Object.prototype.hasOwnProperty.call(this._sourcesContents, key) ? this._sourcesContents[key] : null;
      }, this);
    };
    SourceMapGenerator.prototype.toJSON = function SourceMapGenerator_toJSON() {
      var map = {
        version: this._version,
        sources: this._sources.toArray(),
        names: this._names.toArray(),
        mappings: this._serializeMappings()
      };
      if (this._file != null) {
        map.file = this._file;
      }
      if (this._sourceRoot != null) {
        map.sourceRoot = this._sourceRoot;
      }
      if (this._sourcesContents) {
        map.sourcesContent = this._generateSourcesContent(map.sources, map.sourceRoot);
      }
      return map;
    };
    SourceMapGenerator.prototype.toString = function SourceMapGenerator_toString() {
      return JSON.stringify(this.toJSON());
    };
    exports2.SourceMapGenerator = SourceMapGenerator;
  }
});

// node_modules/source-map-js/lib/binary-search.js
var require_binary_search = __commonJS({
  "node_modules/source-map-js/lib/binary-search.js"(exports2) {
    init_define_AI_KIT_FILES();
    exports2.GREATEST_LOWER_BOUND = 1;
    exports2.LEAST_UPPER_BOUND = 2;
    function recursiveSearch(aLow, aHigh, aNeedle, aHaystack, aCompare, aBias) {
      var mid = Math.floor((aHigh - aLow) / 2) + aLow;
      var cmp = aCompare(aNeedle, aHaystack[mid], true);
      if (cmp === 0) {
        return mid;
      } else if (cmp > 0) {
        if (aHigh - mid > 1) {
          return recursiveSearch(mid, aHigh, aNeedle, aHaystack, aCompare, aBias);
        }
        if (aBias == exports2.LEAST_UPPER_BOUND) {
          return aHigh < aHaystack.length ? aHigh : -1;
        } else {
          return mid;
        }
      } else {
        if (mid - aLow > 1) {
          return recursiveSearch(aLow, mid, aNeedle, aHaystack, aCompare, aBias);
        }
        if (aBias == exports2.LEAST_UPPER_BOUND) {
          return mid;
        } else {
          return aLow < 0 ? -1 : aLow;
        }
      }
    }
    exports2.search = function search(aNeedle, aHaystack, aCompare, aBias) {
      if (aHaystack.length === 0) {
        return -1;
      }
      var index = recursiveSearch(
        -1,
        aHaystack.length,
        aNeedle,
        aHaystack,
        aCompare,
        aBias || exports2.GREATEST_LOWER_BOUND
      );
      if (index < 0) {
        return -1;
      }
      while (index - 1 >= 0) {
        if (aCompare(aHaystack[index], aHaystack[index - 1], true) !== 0) {
          break;
        }
        --index;
      }
      return index;
    };
  }
});

// node_modules/source-map-js/lib/quick-sort.js
var require_quick_sort = __commonJS({
  "node_modules/source-map-js/lib/quick-sort.js"(exports2) {
    init_define_AI_KIT_FILES();
    function SortTemplate(comparator) {
      function swap(ary, x, y2) {
        var temp = ary[x];
        ary[x] = ary[y2];
        ary[y2] = temp;
      }
      function randomIntInRange(low, high) {
        return Math.round(low + Math.random() * (high - low));
      }
      function doQuickSort(ary, comparator2, p2, r) {
        if (p2 < r) {
          var pivotIndex = randomIntInRange(p2, r);
          var i = p2 - 1;
          swap(ary, pivotIndex, r);
          var pivot = ary[r];
          for (var j2 = p2; j2 < r; j2++) {
            if (comparator2(ary[j2], pivot, false) <= 0) {
              i += 1;
              swap(ary, i, j2);
            }
          }
          swap(ary, i + 1, j2);
          var q2 = i + 1;
          doQuickSort(ary, comparator2, p2, q2 - 1);
          doQuickSort(ary, comparator2, q2 + 1, r);
        }
      }
      return doQuickSort;
    }
    function cloneSort(comparator) {
      let template = SortTemplate.toString();
      let templateFn = new Function(`return ${template}`)();
      return templateFn(comparator);
    }
    var isEvalAllowed = (function() {
      try {
        new Function("return 0")();
        return true;
      } catch {
        return false;
      }
    })();
    var sortCache = /* @__PURE__ */ new WeakMap();
    exports2.quickSort = function(ary, comparator, start = 0) {
      let doQuickSort = isEvalAllowed ? sortCache.get(comparator) : SortTemplate(comparator);
      if (doQuickSort === void 0) {
        doQuickSort = cloneSort(comparator);
        sortCache.set(comparator, doQuickSort);
      }
      doQuickSort(ary, comparator, start, ary.length - 1);
    };
  }
});

// node_modules/source-map-js/lib/source-map-consumer.js
var require_source_map_consumer = __commonJS({
  "node_modules/source-map-js/lib/source-map-consumer.js"(exports2) {
    init_define_AI_KIT_FILES();
    var util = require_util();
    var binarySearch = require_binary_search();
    var ArraySet = require_array_set().ArraySet;
    var base64VLQ = require_base64_vlq();
    var quickSort = require_quick_sort().quickSort;
    var MAX_SECTION_OFFSET_LINE = 1e7;
    function SourceMapConsumer(aSourceMap, aSourceMapURL) {
      var sourceMap = aSourceMap;
      if (typeof aSourceMap === "string") {
        sourceMap = util.parseSourceMapInput(aSourceMap);
      }
      return sourceMap.sections != null ? new IndexedSourceMapConsumer(sourceMap, aSourceMapURL) : new BasicSourceMapConsumer(sourceMap, aSourceMapURL);
    }
    SourceMapConsumer.fromSourceMap = function(aSourceMap, aSourceMapURL) {
      return BasicSourceMapConsumer.fromSourceMap(aSourceMap, aSourceMapURL);
    };
    SourceMapConsumer.prototype._version = 3;
    SourceMapConsumer.prototype.__generatedMappings = null;
    Object.defineProperty(SourceMapConsumer.prototype, "_generatedMappings", {
      configurable: true,
      enumerable: true,
      get: function() {
        if (!this.__generatedMappings) {
          this._parseMappings(this._mappings, this.sourceRoot);
        }
        return this.__generatedMappings;
      }
    });
    SourceMapConsumer.prototype.__originalMappings = null;
    Object.defineProperty(SourceMapConsumer.prototype, "_originalMappings", {
      configurable: true,
      enumerable: true,
      get: function() {
        if (!this.__originalMappings) {
          this._parseMappings(this._mappings, this.sourceRoot);
        }
        return this.__originalMappings;
      }
    });
    SourceMapConsumer.prototype._charIsMappingSeparator = function SourceMapConsumer_charIsMappingSeparator(aStr, index) {
      var c2 = aStr.charAt(index);
      return c2 === ";" || c2 === ",";
    };
    SourceMapConsumer.prototype._parseMappings = function SourceMapConsumer_parseMappings(aStr, aSourceRoot) {
      throw new Error("Subclasses must implement _parseMappings");
    };
    SourceMapConsumer.GENERATED_ORDER = 1;
    SourceMapConsumer.ORIGINAL_ORDER = 2;
    SourceMapConsumer.GREATEST_LOWER_BOUND = 1;
    SourceMapConsumer.LEAST_UPPER_BOUND = 2;
    SourceMapConsumer.prototype.eachMapping = function SourceMapConsumer_eachMapping(aCallback, aContext, aOrder) {
      var context = aContext || null;
      var order = aOrder || SourceMapConsumer.GENERATED_ORDER;
      var mappings;
      switch (order) {
        case SourceMapConsumer.GENERATED_ORDER:
          mappings = this._generatedMappings;
          break;
        case SourceMapConsumer.ORIGINAL_ORDER:
          mappings = this._originalMappings;
          break;
        default:
          throw new Error("Unknown order of iteration.");
      }
      var sourceRoot = this.sourceRoot;
      var boundCallback = aCallback.bind(context);
      var names = this._names;
      var sources = this._sources;
      var sourceMapURL = this._sourceMapURL;
      for (var i = 0, n = mappings.length; i < n; i++) {
        var mapping = mappings[i];
        var source = mapping.source === null ? null : sources.at(mapping.source);
        if (source !== null) {
          source = util.computeSourceURL(sourceRoot, source, sourceMapURL);
        }
        boundCallback({
          source,
          generatedLine: mapping.generatedLine,
          generatedColumn: mapping.generatedColumn,
          originalLine: mapping.originalLine,
          originalColumn: mapping.originalColumn,
          name: mapping.name === null ? null : names.at(mapping.name)
        });
      }
    };
    SourceMapConsumer.prototype.allGeneratedPositionsFor = function SourceMapConsumer_allGeneratedPositionsFor(aArgs) {
      var line = util.getArg(aArgs, "line");
      var needle = {
        source: util.getArg(aArgs, "source"),
        originalLine: line,
        originalColumn: util.getArg(aArgs, "column", 0)
      };
      needle.source = this._findSourceIndex(needle.source);
      if (needle.source < 0) {
        return [];
      }
      var mappings = [];
      var index = this._findMapping(
        needle,
        this._originalMappings,
        "originalLine",
        "originalColumn",
        util.compareByOriginalPositions,
        binarySearch.LEAST_UPPER_BOUND
      );
      if (index >= 0) {
        var mapping = this._originalMappings[index];
        if (aArgs.column === void 0) {
          var originalLine = mapping.originalLine;
          while (mapping && mapping.originalLine === originalLine) {
            mappings.push({
              line: util.getArg(mapping, "generatedLine", null),
              column: util.getArg(mapping, "generatedColumn", null),
              lastColumn: util.getArg(mapping, "lastGeneratedColumn", null)
            });
            mapping = this._originalMappings[++index];
          }
        } else {
          var originalColumn = mapping.originalColumn;
          while (mapping && mapping.originalLine === line && mapping.originalColumn == originalColumn) {
            mappings.push({
              line: util.getArg(mapping, "generatedLine", null),
              column: util.getArg(mapping, "generatedColumn", null),
              lastColumn: util.getArg(mapping, "lastGeneratedColumn", null)
            });
            mapping = this._originalMappings[++index];
          }
        }
      }
      return mappings;
    };
    exports2.SourceMapConsumer = SourceMapConsumer;
    function BasicSourceMapConsumer(aSourceMap, aSourceMapURL) {
      var sourceMap = aSourceMap;
      if (typeof aSourceMap === "string") {
        sourceMap = util.parseSourceMapInput(aSourceMap);
      }
      var version = util.getArg(sourceMap, "version");
      var sources = util.getArg(sourceMap, "sources");
      var names = util.getArg(sourceMap, "names", []);
      var sourceRoot = util.getArg(sourceMap, "sourceRoot", null);
      var sourcesContent = util.getArg(sourceMap, "sourcesContent", null);
      var mappings = util.getArg(sourceMap, "mappings");
      var file = util.getArg(sourceMap, "file", null);
      if (version != this._version) {
        throw new Error("Unsupported version: " + version);
      }
      if (sourceRoot) {
        sourceRoot = util.normalize(sourceRoot);
      }
      sources = sources.map(String).map(util.normalize).map(function(source) {
        return sourceRoot && util.isAbsolute(sourceRoot) && util.isAbsolute(source) ? util.relative(sourceRoot, source) : source;
      });
      this._names = ArraySet.fromArray(names.map(String), true);
      this._sources = ArraySet.fromArray(sources, true);
      this._absoluteSources = this._sources.toArray().map(function(s) {
        return util.computeSourceURL(sourceRoot, s, aSourceMapURL);
      });
      this.sourceRoot = sourceRoot;
      this.sourcesContent = sourcesContent;
      this._mappings = mappings;
      this._sourceMapURL = aSourceMapURL;
      this.file = file;
    }
    BasicSourceMapConsumer.prototype = Object.create(SourceMapConsumer.prototype);
    BasicSourceMapConsumer.prototype.consumer = SourceMapConsumer;
    BasicSourceMapConsumer.prototype._findSourceIndex = function(aSource) {
      var relativeSource = aSource;
      if (this.sourceRoot != null) {
        relativeSource = util.relative(this.sourceRoot, relativeSource);
      }
      if (this._sources.has(relativeSource)) {
        return this._sources.indexOf(relativeSource);
      }
      var i;
      for (i = 0; i < this._absoluteSources.length; ++i) {
        if (this._absoluteSources[i] == aSource) {
          return i;
        }
      }
      return -1;
    };
    BasicSourceMapConsumer.fromSourceMap = function SourceMapConsumer_fromSourceMap(aSourceMap, aSourceMapURL) {
      var smc = Object.create(BasicSourceMapConsumer.prototype);
      var names = smc._names = ArraySet.fromArray(aSourceMap._names.toArray(), true);
      var sources = smc._sources = ArraySet.fromArray(aSourceMap._sources.toArray(), true);
      smc.sourceRoot = aSourceMap._sourceRoot;
      smc.sourcesContent = aSourceMap._generateSourcesContent(
        smc._sources.toArray(),
        smc.sourceRoot
      );
      smc.file = aSourceMap._file;
      smc._sourceMapURL = aSourceMapURL;
      smc._absoluteSources = smc._sources.toArray().map(function(s) {
        return util.computeSourceURL(smc.sourceRoot, s, aSourceMapURL);
      });
      var generatedMappings = aSourceMap._mappings.toArray().slice();
      var destGeneratedMappings = smc.__generatedMappings = [];
      var destOriginalMappings = smc.__originalMappings = [];
      for (var i = 0, length = generatedMappings.length; i < length; i++) {
        var srcMapping = generatedMappings[i];
        var destMapping = new Mapping();
        destMapping.generatedLine = srcMapping.generatedLine;
        destMapping.generatedColumn = srcMapping.generatedColumn;
        if (srcMapping.source) {
          destMapping.source = sources.indexOf(srcMapping.source);
          destMapping.originalLine = srcMapping.originalLine;
          destMapping.originalColumn = srcMapping.originalColumn;
          if (srcMapping.name) {
            destMapping.name = names.indexOf(srcMapping.name);
          }
          destOriginalMappings.push(destMapping);
        }
        destGeneratedMappings.push(destMapping);
      }
      quickSort(smc.__originalMappings, util.compareByOriginalPositions);
      return smc;
    };
    BasicSourceMapConsumer.prototype._version = 3;
    Object.defineProperty(BasicSourceMapConsumer.prototype, "sources", {
      get: function() {
        return this._absoluteSources.slice();
      }
    });
    function Mapping() {
      this.generatedLine = 0;
      this.generatedColumn = 0;
      this.source = null;
      this.originalLine = null;
      this.originalColumn = null;
      this.name = null;
    }
    var compareGenerated = util.compareByGeneratedPositionsDeflatedNoLine;
    function sortGenerated(array, start) {
      let l = array.length;
      let n = array.length - start;
      if (n <= 1) {
        return;
      } else if (n == 2) {
        let a = array[start];
        let b = array[start + 1];
        if (compareGenerated(a, b) > 0) {
          array[start] = b;
          array[start + 1] = a;
        }
      } else if (n < 20) {
        for (let i = start; i < l; i++) {
          for (let j2 = i; j2 > start; j2--) {
            let a = array[j2 - 1];
            let b = array[j2];
            if (compareGenerated(a, b) <= 0) {
              break;
            }
            array[j2 - 1] = b;
            array[j2] = a;
          }
        }
      } else {
        quickSort(array, compareGenerated, start);
      }
    }
    BasicSourceMapConsumer.prototype._parseMappings = function SourceMapConsumer_parseMappings(aStr, aSourceRoot) {
      var generatedLine = 1;
      var previousGeneratedColumn = 0;
      var previousOriginalLine = 0;
      var previousOriginalColumn = 0;
      var previousSource = 0;
      var previousName = 0;
      var length = aStr.length;
      var index = 0;
      var cachedSegments = {};
      var temp = {};
      var originalMappings = [];
      var generatedMappings = [];
      var mapping, str, segment, end, value;
      let subarrayStart = 0;
      while (index < length) {
        if (aStr.charAt(index) === ";") {
          generatedLine++;
          index++;
          previousGeneratedColumn = 0;
          sortGenerated(generatedMappings, subarrayStart);
          subarrayStart = generatedMappings.length;
        } else if (aStr.charAt(index) === ",") {
          index++;
        } else {
          mapping = new Mapping();
          mapping.generatedLine = generatedLine;
          for (end = index; end < length; end++) {
            if (this._charIsMappingSeparator(aStr, end)) {
              break;
            }
          }
          str = aStr.slice(index, end);
          segment = [];
          while (index < end) {
            base64VLQ.decode(aStr, index, temp);
            value = temp.value;
            index = temp.rest;
            segment.push(value);
          }
          if (segment.length === 2) {
            throw new Error("Found a source, but no line and column");
          }
          if (segment.length === 3) {
            throw new Error("Found a source and line, but no column");
          }
          mapping.generatedColumn = previousGeneratedColumn + segment[0];
          previousGeneratedColumn = mapping.generatedColumn;
          if (segment.length > 1) {
            mapping.source = previousSource + segment[1];
            previousSource += segment[1];
            mapping.originalLine = previousOriginalLine + segment[2];
            previousOriginalLine = mapping.originalLine;
            mapping.originalLine += 1;
            mapping.originalColumn = previousOriginalColumn + segment[3];
            previousOriginalColumn = mapping.originalColumn;
            if (segment.length > 4) {
              mapping.name = previousName + segment[4];
              previousName += segment[4];
            }
          }
          generatedMappings.push(mapping);
          if (typeof mapping.originalLine === "number") {
            let currentSource = mapping.source;
            while (originalMappings.length <= currentSource) {
              originalMappings.push(null);
            }
            if (originalMappings[currentSource] === null) {
              originalMappings[currentSource] = [];
            }
            originalMappings[currentSource].push(mapping);
          }
        }
      }
      sortGenerated(generatedMappings, subarrayStart);
      this.__generatedMappings = generatedMappings;
      for (var i = 0; i < originalMappings.length; i++) {
        if (originalMappings[i] != null) {
          quickSort(originalMappings[i], util.compareByOriginalPositionsNoSource);
        }
      }
      this.__originalMappings = [].concat(...originalMappings);
    };
    BasicSourceMapConsumer.prototype._findMapping = function SourceMapConsumer_findMapping(aNeedle, aMappings, aLineName, aColumnName, aComparator, aBias) {
      if (aNeedle[aLineName] <= 0) {
        throw new TypeError("Line must be greater than or equal to 1, got " + aNeedle[aLineName]);
      }
      if (aNeedle[aColumnName] < 0) {
        throw new TypeError("Column must be greater than or equal to 0, got " + aNeedle[aColumnName]);
      }
      return binarySearch.search(aNeedle, aMappings, aComparator, aBias);
    };
    BasicSourceMapConsumer.prototype.computeColumnSpans = function SourceMapConsumer_computeColumnSpans() {
      for (var index = 0; index < this._generatedMappings.length; ++index) {
        var mapping = this._generatedMappings[index];
        if (index + 1 < this._generatedMappings.length) {
          var nextMapping = this._generatedMappings[index + 1];
          if (mapping.generatedLine === nextMapping.generatedLine) {
            mapping.lastGeneratedColumn = nextMapping.generatedColumn - 1;
            continue;
          }
        }
        mapping.lastGeneratedColumn = Infinity;
      }
    };
    BasicSourceMapConsumer.prototype.originalPositionFor = function SourceMapConsumer_originalPositionFor(aArgs) {
      var needle = {
        generatedLine: util.getArg(aArgs, "line"),
        generatedColumn: util.getArg(aArgs, "column")
      };
      var index = this._findMapping(
        needle,
        this._generatedMappings,
        "generatedLine",
        "generatedColumn",
        util.compareByGeneratedPositionsDeflated,
        util.getArg(aArgs, "bias", SourceMapConsumer.GREATEST_LOWER_BOUND)
      );
      if (index >= 0) {
        var mapping = this._generatedMappings[index];
        if (mapping.generatedLine === needle.generatedLine) {
          var source = util.getArg(mapping, "source", null);
          if (source !== null) {
            source = this._sources.at(source);
            source = util.computeSourceURL(this.sourceRoot, source, this._sourceMapURL);
          }
          var name = util.getArg(mapping, "name", null);
          if (name !== null) {
            name = this._names.at(name);
          }
          return {
            source,
            line: util.getArg(mapping, "originalLine", null),
            column: util.getArg(mapping, "originalColumn", null),
            name
          };
        }
      }
      return {
        source: null,
        line: null,
        column: null,
        name: null
      };
    };
    BasicSourceMapConsumer.prototype.hasContentsOfAllSources = function BasicSourceMapConsumer_hasContentsOfAllSources() {
      if (!this.sourcesContent) {
        return false;
      }
      return this.sourcesContent.length >= this._sources.size() && !this.sourcesContent.some(function(sc) {
        return sc == null;
      });
    };
    BasicSourceMapConsumer.prototype.sourceContentFor = function SourceMapConsumer_sourceContentFor(aSource, nullOnMissing) {
      if (!this.sourcesContent) {
        return null;
      }
      var index = this._findSourceIndex(aSource);
      if (index >= 0) {
        return this.sourcesContent[index];
      }
      var relativeSource = aSource;
      if (this.sourceRoot != null) {
        relativeSource = util.relative(this.sourceRoot, relativeSource);
      }
      var url;
      if (this.sourceRoot != null && (url = util.urlParse(this.sourceRoot))) {
        var fileUriAbsPath = relativeSource.replace(/^file:\/\//, "");
        if (url.scheme == "file" && this._sources.has(fileUriAbsPath)) {
          return this.sourcesContent[this._sources.indexOf(fileUriAbsPath)];
        }
        if ((!url.path || url.path == "/") && this._sources.has("/" + relativeSource)) {
          return this.sourcesContent[this._sources.indexOf("/" + relativeSource)];
        }
      }
      if (nullOnMissing) {
        return null;
      } else {
        throw new Error('"' + relativeSource + '" is not in the SourceMap.');
      }
    };
    BasicSourceMapConsumer.prototype.generatedPositionFor = function SourceMapConsumer_generatedPositionFor(aArgs) {
      var source = util.getArg(aArgs, "source");
      source = this._findSourceIndex(source);
      if (source < 0) {
        return {
          line: null,
          column: null,
          lastColumn: null
        };
      }
      var needle = {
        source,
        originalLine: util.getArg(aArgs, "line"),
        originalColumn: util.getArg(aArgs, "column")
      };
      var index = this._findMapping(
        needle,
        this._originalMappings,
        "originalLine",
        "originalColumn",
        util.compareByOriginalPositions,
        util.getArg(aArgs, "bias", SourceMapConsumer.GREATEST_LOWER_BOUND)
      );
      if (index >= 0) {
        var mapping = this._originalMappings[index];
        if (mapping.source === needle.source) {
          return {
            line: util.getArg(mapping, "generatedLine", null),
            column: util.getArg(mapping, "generatedColumn", null),
            lastColumn: util.getArg(mapping, "lastGeneratedColumn", null)
          };
        }
      }
      return {
        line: null,
        column: null,
        lastColumn: null
      };
    };
    exports2.BasicSourceMapConsumer = BasicSourceMapConsumer;
    function IndexedSourceMapConsumer(aSourceMap, aSourceMapURL) {
      var sourceMap = aSourceMap;
      if (typeof aSourceMap === "string") {
        sourceMap = util.parseSourceMapInput(aSourceMap);
      }
      var version = util.getArg(sourceMap, "version");
      var sections = util.getArg(sourceMap, "sections");
      if (version != this._version) {
        throw new Error("Unsupported version: " + version);
      }
      this._sources = new ArraySet();
      this._names = new ArraySet();
      var lastOffset = {
        line: -1,
        column: 0
      };
      var maxOffsetLine = 0;
      this._sections = sections.map(function(s) {
        if (s.url) {
          throw new Error("Support for url field in sections not implemented.");
        }
        var offset = util.getArg(s, "offset");
        var offsetLine = util.getArg(offset, "line");
        var offsetColumn = util.getArg(offset, "column");
        if (!isValidOffset(offsetLine) || !isValidOffset(offsetColumn)) {
          throw new Error("Section offset line and column must be non-negative integers.");
        }
        if (offsetLine > MAX_SECTION_OFFSET_LINE) {
          throw new Error("Section offset line must not exceed " + MAX_SECTION_OFFSET_LINE + ".");
        }
        if (offsetLine < lastOffset.line || offsetLine === lastOffset.line && offsetColumn < lastOffset.column) {
          throw new Error("Section offsets must be ordered and non-overlapping.");
        }
        lastOffset = offset;
        var consumer = new SourceMapConsumer(util.getArg(s, "map"), aSourceMapURL);
        var totalOffsetLine = offsetLine + (consumer._maxOffsetLine || 0);
        if (totalOffsetLine > MAX_SECTION_OFFSET_LINE) {
          throw new Error("Section offset line must not exceed " + MAX_SECTION_OFFSET_LINE + ", including offsets of nested sections.");
        }
        if (totalOffsetLine > maxOffsetLine) {
          maxOffsetLine = totalOffsetLine;
        }
        return {
          generatedOffset: {
            // The offset fields are 0-based, but we use 1-based indices when
            // encoding/decoding from VLQ.
            generatedLine: offsetLine + 1,
            generatedColumn: offsetColumn + 1
          },
          consumer
        };
      });
      this._maxOffsetLine = maxOffsetLine;
    }
    function isValidOffset(aValue) {
      return typeof aValue === "number" && aValue >= 0 && aValue <= 9007199254740991 && // Number.MAX_SAFE_INTEGER
      Math.floor(aValue) === aValue;
    }
    IndexedSourceMapConsumer.prototype = Object.create(SourceMapConsumer.prototype);
    IndexedSourceMapConsumer.prototype.constructor = SourceMapConsumer;
    IndexedSourceMapConsumer.prototype._version = 3;
    Object.defineProperty(IndexedSourceMapConsumer.prototype, "sources", {
      get: function() {
        var sources = [];
        for (var i = 0; i < this._sections.length; i++) {
          var sectionSources = this._sections[i].consumer.sources;
          for (var j2 = 0; j2 < sectionSources.length; j2++) {
            sources.push(sectionSources[j2]);
          }
        }
        return sources;
      }
    });
    IndexedSourceMapConsumer.prototype.originalPositionFor = function IndexedSourceMapConsumer_originalPositionFor(aArgs) {
      var needle = {
        generatedLine: util.getArg(aArgs, "line"),
        generatedColumn: util.getArg(aArgs, "column")
      };
      var sectionIndex = binarySearch.search(
        needle,
        this._sections,
        function(needle2, section2) {
          var cmp = needle2.generatedLine - section2.generatedOffset.generatedLine;
          if (cmp) {
            return cmp;
          }
          return needle2.generatedColumn - section2.generatedOffset.generatedColumn;
        }
      );
      var section = this._sections[sectionIndex];
      if (!section) {
        return {
          source: null,
          line: null,
          column: null,
          name: null
        };
      }
      return section.consumer.originalPositionFor({
        line: needle.generatedLine - (section.generatedOffset.generatedLine - 1),
        column: needle.generatedColumn - (section.generatedOffset.generatedLine === needle.generatedLine ? section.generatedOffset.generatedColumn - 1 : 0),
        bias: aArgs.bias
      });
    };
    IndexedSourceMapConsumer.prototype.hasContentsOfAllSources = function IndexedSourceMapConsumer_hasContentsOfAllSources() {
      return this._sections.every(function(s) {
        return s.consumer.hasContentsOfAllSources();
      });
    };
    IndexedSourceMapConsumer.prototype.sourceContentFor = function IndexedSourceMapConsumer_sourceContentFor(aSource, nullOnMissing) {
      for (var i = 0; i < this._sections.length; i++) {
        var section = this._sections[i];
        var content = section.consumer.sourceContentFor(aSource, true);
        if (content || content === "") {
          return content;
        }
      }
      if (nullOnMissing) {
        return null;
      } else {
        throw new Error('"' + aSource + '" is not in the SourceMap.');
      }
    };
    IndexedSourceMapConsumer.prototype.generatedPositionFor = function IndexedSourceMapConsumer_generatedPositionFor(aArgs) {
      for (var i = 0; i < this._sections.length; i++) {
        var section = this._sections[i];
        if (section.consumer._findSourceIndex(util.getArg(aArgs, "source")) === -1) {
          continue;
        }
        var generatedPosition = section.consumer.generatedPositionFor(aArgs);
        if (generatedPosition) {
          var ret = {
            line: generatedPosition.line + (section.generatedOffset.generatedLine - 1),
            column: generatedPosition.column + (section.generatedOffset.generatedLine === generatedPosition.line ? section.generatedOffset.generatedColumn - 1 : 0)
          };
          return ret;
        }
      }
      return {
        line: null,
        column: null
      };
    };
    IndexedSourceMapConsumer.prototype._parseMappings = function IndexedSourceMapConsumer_parseMappings(aStr, aSourceRoot) {
      this.__generatedMappings = [];
      this.__originalMappings = [];
      for (var i = 0; i < this._sections.length; i++) {
        var section = this._sections[i];
        var sectionMappings = section.consumer._generatedMappings;
        for (var j2 = 0; j2 < sectionMappings.length; j2++) {
          var mapping = sectionMappings[j2];
          var source = section.consumer._sources.at(mapping.source);
          if (source !== null) {
            source = util.computeSourceURL(section.consumer.sourceRoot, source, this._sourceMapURL);
          }
          this._sources.add(source);
          source = this._sources.indexOf(source);
          var name = null;
          if (mapping.name) {
            name = section.consumer._names.at(mapping.name);
            this._names.add(name);
            name = this._names.indexOf(name);
          }
          var adjustedMapping = {
            source,
            generatedLine: mapping.generatedLine + (section.generatedOffset.generatedLine - 1),
            generatedColumn: mapping.generatedColumn + (section.generatedOffset.generatedLine === mapping.generatedLine ? section.generatedOffset.generatedColumn - 1 : 0),
            originalLine: mapping.originalLine,
            originalColumn: mapping.originalColumn,
            name
          };
          this.__generatedMappings.push(adjustedMapping);
          if (typeof adjustedMapping.originalLine === "number") {
            this.__originalMappings.push(adjustedMapping);
          }
        }
      }
      quickSort(this.__generatedMappings, util.compareByGeneratedPositionsDeflated);
      quickSort(this.__originalMappings, util.compareByOriginalPositions);
    };
    exports2.IndexedSourceMapConsumer = IndexedSourceMapConsumer;
  }
});

// node_modules/source-map-js/lib/source-node.js
var require_source_node = __commonJS({
  "node_modules/source-map-js/lib/source-node.js"(exports2) {
    init_define_AI_KIT_FILES();
    var SourceMapGenerator = require_source_map_generator().SourceMapGenerator;
    var util = require_util();
    var REGEX_NEWLINE = /(\r?\n)/;
    var NEWLINE_CODE = 10;
    var isSourceNode = "$$$isSourceNode$$$";
    function SourceNode(aLine, aColumn, aSource, aChunks, aName) {
      this.children = [];
      this.sourceContents = {};
      this.line = aLine == null ? null : aLine;
      this.column = aColumn == null ? null : aColumn;
      this.source = aSource == null ? null : aSource;
      this.name = aName == null ? null : aName;
      this[isSourceNode] = true;
      if (aChunks != null) this.add(aChunks);
    }
    SourceNode.fromStringWithSourceMap = function SourceNode_fromStringWithSourceMap(aGeneratedCode, aSourceMapConsumer, aRelativePath) {
      var node = new SourceNode();
      var remainingLines = aGeneratedCode.split(REGEX_NEWLINE);
      var remainingLinesIndex = 0;
      var shiftNextLine = function() {
        var lineContents = getNextLine();
        var newLine = getNextLine() || "";
        return lineContents + newLine;
        function getNextLine() {
          return remainingLinesIndex < remainingLines.length ? remainingLines[remainingLinesIndex++] : void 0;
        }
      };
      var lastGeneratedLine = 1, lastGeneratedColumn = 0;
      var lastMapping = null;
      aSourceMapConsumer.eachMapping(function(mapping) {
        if (lastMapping !== null) {
          if (lastGeneratedLine < mapping.generatedLine) {
            addMappingWithCode(lastMapping, shiftNextLine());
            lastGeneratedLine++;
            lastGeneratedColumn = 0;
          } else {
            var nextLine = remainingLines[remainingLinesIndex] || "";
            var code = nextLine.substr(0, mapping.generatedColumn - lastGeneratedColumn);
            remainingLines[remainingLinesIndex] = nextLine.substr(mapping.generatedColumn - lastGeneratedColumn);
            lastGeneratedColumn = mapping.generatedColumn;
            addMappingWithCode(lastMapping, code);
            lastMapping = mapping;
            return;
          }
        }
        while (lastGeneratedLine < mapping.generatedLine) {
          if (remainingLinesIndex >= remainingLines.length) {
            lastGeneratedLine = mapping.generatedLine;
            break;
          }
          node.add(shiftNextLine());
          lastGeneratedLine++;
        }
        if (lastGeneratedColumn < mapping.generatedColumn) {
          var nextLine = remainingLines[remainingLinesIndex] || "";
          node.add(nextLine.substr(0, mapping.generatedColumn));
          remainingLines[remainingLinesIndex] = nextLine.substr(mapping.generatedColumn);
          lastGeneratedColumn = mapping.generatedColumn;
        }
        lastMapping = mapping;
      }, this);
      if (remainingLinesIndex < remainingLines.length) {
        if (lastMapping) {
          addMappingWithCode(lastMapping, shiftNextLine());
        }
        node.add(remainingLines.splice(remainingLinesIndex).join(""));
      }
      aSourceMapConsumer.sources.forEach(function(sourceFile) {
        var content = aSourceMapConsumer.sourceContentFor(sourceFile);
        if (content != null) {
          if (aRelativePath != null) {
            sourceFile = util.join(aRelativePath, sourceFile);
          }
          node.setSourceContent(sourceFile, content);
        }
      });
      return node;
      function addMappingWithCode(mapping, code) {
        if (mapping === null || mapping.source === void 0) {
          node.add(code);
        } else {
          var source = aRelativePath ? util.join(aRelativePath, mapping.source) : mapping.source;
          node.add(new SourceNode(
            mapping.originalLine,
            mapping.originalColumn,
            source,
            code,
            mapping.name
          ));
        }
      }
    };
    SourceNode.prototype.add = function SourceNode_add(aChunk) {
      if (Array.isArray(aChunk)) {
        aChunk.forEach(function(chunk) {
          this.add(chunk);
        }, this);
      } else if (aChunk[isSourceNode] || typeof aChunk === "string") {
        if (aChunk) {
          this.children.push(aChunk);
        }
      } else {
        throw new TypeError(
          "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk
        );
      }
      return this;
    };
    SourceNode.prototype.prepend = function SourceNode_prepend(aChunk) {
      if (Array.isArray(aChunk)) {
        for (var i = aChunk.length - 1; i >= 0; i--) {
          this.prepend(aChunk[i]);
        }
      } else if (aChunk[isSourceNode] || typeof aChunk === "string") {
        this.children.unshift(aChunk);
      } else {
        throw new TypeError(
          "Expected a SourceNode, string, or an array of SourceNodes and strings. Got " + aChunk
        );
      }
      return this;
    };
    SourceNode.prototype.walk = function SourceNode_walk(aFn) {
      var chunk;
      for (var i = 0, len = this.children.length; i < len; i++) {
        chunk = this.children[i];
        if (chunk[isSourceNode]) {
          chunk.walk(aFn);
        } else {
          if (chunk !== "") {
            aFn(chunk, {
              source: this.source,
              line: this.line,
              column: this.column,
              name: this.name
            });
          }
        }
      }
    };
    SourceNode.prototype.join = function SourceNode_join(aSep) {
      var newChildren;
      var i;
      var len = this.children.length;
      if (len > 0) {
        newChildren = [];
        for (i = 0; i < len - 1; i++) {
          newChildren.push(this.children[i]);
          newChildren.push(aSep);
        }
        newChildren.push(this.children[i]);
        this.children = newChildren;
      }
      return this;
    };
    SourceNode.prototype.replaceRight = function SourceNode_replaceRight(aPattern, aReplacement) {
      var lastChild = this.children[this.children.length - 1];
      if (lastChild[isSourceNode]) {
        lastChild.replaceRight(aPattern, aReplacement);
      } else if (typeof lastChild === "string") {
        this.children[this.children.length - 1] = lastChild.replace(aPattern, aReplacement);
      } else {
        this.children.push("".replace(aPattern, aReplacement));
      }
      return this;
    };
    SourceNode.prototype.setSourceContent = function SourceNode_setSourceContent(aSourceFile, aSourceContent) {
      this.sourceContents[util.toSetString(aSourceFile)] = aSourceContent;
    };
    SourceNode.prototype.walkSourceContents = function SourceNode_walkSourceContents(aFn) {
      for (var i = 0, len = this.children.length; i < len; i++) {
        if (this.children[i][isSourceNode]) {
          this.children[i].walkSourceContents(aFn);
        }
      }
      var sources = Object.keys(this.sourceContents);
      for (var i = 0, len = sources.length; i < len; i++) {
        aFn(util.fromSetString(sources[i]), this.sourceContents[sources[i]]);
      }
    };
    SourceNode.prototype.toString = function SourceNode_toString() {
      var str = "";
      this.walk(function(chunk) {
        str += chunk;
      });
      return str;
    };
    SourceNode.prototype.toStringWithSourceMap = function SourceNode_toStringWithSourceMap(aArgs) {
      var generated = {
        code: "",
        line: 1,
        column: 0
      };
      var map = new SourceMapGenerator(aArgs);
      var sourceMappingActive = false;
      var lastOriginalSource = null;
      var lastOriginalLine = null;
      var lastOriginalColumn = null;
      var lastOriginalName = null;
      this.walk(function(chunk, original) {
        generated.code += chunk;
        if (original.source !== null && original.line !== null && original.column !== null) {
          if (lastOriginalSource !== original.source || lastOriginalLine !== original.line || lastOriginalColumn !== original.column || lastOriginalName !== original.name) {
            map.addMapping({
              source: original.source,
              original: {
                line: original.line,
                column: original.column
              },
              generated: {
                line: generated.line,
                column: generated.column
              },
              name: original.name
            });
          }
          lastOriginalSource = original.source;
          lastOriginalLine = original.line;
          lastOriginalColumn = original.column;
          lastOriginalName = original.name;
          sourceMappingActive = true;
        } else if (sourceMappingActive) {
          map.addMapping({
            generated: {
              line: generated.line,
              column: generated.column
            }
          });
          lastOriginalSource = null;
          sourceMappingActive = false;
        }
        for (var idx = 0, length = chunk.length; idx < length; idx++) {
          if (chunk.charCodeAt(idx) === NEWLINE_CODE) {
            generated.line++;
            generated.column = 0;
            if (idx + 1 === length) {
              lastOriginalSource = null;
              sourceMappingActive = false;
            } else if (sourceMappingActive) {
              map.addMapping({
                source: original.source,
                original: {
                  line: original.line,
                  column: original.column
                },
                generated: {
                  line: generated.line,
                  column: generated.column
                },
                name: original.name
              });
            }
          } else {
            generated.column++;
          }
        }
      });
      this.walkSourceContents(function(sourceFile, sourceContent) {
        map.setSourceContent(sourceFile, sourceContent);
      });
      return { code: generated.code, map };
    };
    exports2.SourceNode = SourceNode;
  }
});

// node_modules/source-map-js/source-map.js
var require_source_map = __commonJS({
  "node_modules/source-map-js/source-map.js"(exports2) {
    init_define_AI_KIT_FILES();
    exports2.SourceMapGenerator = require_source_map_generator().SourceMapGenerator;
    exports2.SourceMapConsumer = require_source_map_consumer().SourceMapConsumer;
    exports2.SourceNode = require_source_node().SourceNode;
  }
});

// node_modules/postcss/lib/previous-map.js
var require_previous_map = __commonJS({
  "node_modules/postcss/lib/previous-map.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var { existsSync, readFileSync, realpathSync } = require("fs");
    var { dirname, isAbsolute, join, relative, sep } = require("path");
    var { SourceMapConsumer, SourceMapGenerator } = require_source_map();
    function realPath(path7) {
      try {
        return realpathSync(path7);
      } catch {
        return path7;
      }
    }
    function fromBase64(str) {
      if (Buffer) {
        return Buffer.from(str, "base64").toString();
      } else {
        return window.atob(str);
      }
    }
    var PreviousMap = class {
      constructor(css, opts) {
        if (opts.map === false) return;
        if (opts.unsafeMap) this.unsafeMap = true;
        this.loadAnnotation(css);
        this.inline = this.startWith(this.annotation, "data:");
        let prev = opts.map ? opts.map.prev : void 0;
        let text = this.loadMap(opts.from, prev);
        if (!this.mapFile && opts.from) {
          this.mapFile = opts.from;
        }
        if (this.mapFile) this.root = dirname(this.mapFile);
        if (text) this.text = text;
      }
      consumer() {
        if (!this.consumerCache) {
          this.consumerCache = new SourceMapConsumer(this.json || this.text);
        }
        return this.consumerCache;
      }
      decodeInline(text) {
        let baseCharsetUri = /^data:application\/json;charset=utf-?8;base64,/;
        let baseUri = /^data:application\/json;base64,/;
        let charsetUri = /^data:application\/json;charset=utf-?8,/;
        let uri = /^data:application\/json,/;
        let uriMatch = text.match(charsetUri) || text.match(uri);
        if (uriMatch) {
          return decodeURIComponent(text.substr(uriMatch[0].length));
        }
        let baseUriMatch = text.match(baseCharsetUri) || text.match(baseUri);
        if (baseUriMatch) {
          return fromBase64(text.substr(baseUriMatch[0].length));
        }
        let encoding = text.slice("data:application/json;".length);
        encoding = encoding.slice(0, encoding.indexOf(","));
        throw new Error("Unsupported source map encoding " + encoding);
      }
      getAnnotationURL(sourceMapString) {
        return sourceMapString.replace(/^\/\*\s*# sourceMappingURL=/, "").trim();
      }
      isMap(map) {
        if (typeof map !== "object") return false;
        return typeof map.mappings === "string" || typeof map._mappings === "string" || Array.isArray(map.sections);
      }
      loadAnnotation(css) {
        let comments = css.match(/\/\*\s*# sourceMappingURL=/g);
        if (!comments) return;
        let start = css.lastIndexOf(comments.pop());
        let end = css.indexOf("*/", start);
        if (start > -1 && end > -1) {
          this.annotation = this.getAnnotationURL(css.substring(start, end));
        }
      }
      loadFile(path7, cssFile, trusted) {
        if (!trusted && !this.unsafeMap) {
          if (!/\.map$/i.test(path7)) return void 0;
          if (!cssFile) return void 0;
          let rel = relative(realPath(dirname(cssFile)), realPath(path7));
          if (rel === ".." || rel.startsWith(".." + sep) || isAbsolute(rel)) {
            return void 0;
          }
        }
        this.root = dirname(path7);
        if (existsSync(path7)) {
          this.mapFile = path7;
          return readFileSync(path7, "utf-8").toString().trim();
        }
      }
      loadMap(file, prev) {
        if (prev === false) return false;
        if (prev) {
          if (typeof prev === "string") {
            return prev;
          } else if (typeof prev === "function") {
            let prevPath = prev(file);
            if (prevPath) {
              let map = this.loadFile(prevPath, file, true);
              if (!map) {
                throw new Error(
                  "Unable to load previous source map: " + prevPath.toString()
                );
              }
              return map;
            }
          } else if (prev instanceof SourceMapConsumer) {
            return SourceMapGenerator.fromSourceMap(prev).toString();
          } else if (prev instanceof SourceMapGenerator) {
            return prev.toString();
          } else if (this.isMap(prev)) {
            return JSON.stringify(prev);
          } else {
            throw new Error(
              "Unsupported previous source map format: " + prev.toString()
            );
          }
        } else if (this.inline) {
          return this.decodeInline(this.annotation);
        } else if (this.annotation) {
          let map = this.annotation;
          if (file) map = join(dirname(file), map);
          let unknown = this.loadFile(map, file, false);
          if (unknown) {
            try {
              this.json = JSON.parse(unknown.replace(/^\)]}'[^\n]*\n/, ""));
            } catch {
              return void 0;
            }
          }
          return unknown;
        }
      }
      startWith(string, start) {
        if (!string) return false;
        return string.substr(0, start.length) === start;
      }
      withContent() {
        return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0);
      }
    };
    module2.exports = PreviousMap;
    PreviousMap.default = PreviousMap;
  }
});

// node_modules/postcss/lib/input.js
var require_input = __commonJS({
  "node_modules/postcss/lib/input.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var { nanoid } = require_non_secure();
    var { isAbsolute, resolve } = require("path");
    var { SourceMapConsumer, SourceMapGenerator } = require_source_map();
    var { fileURLToPath, pathToFileURL } = require("url");
    var CssSyntaxError2 = require_css_syntax_error();
    var PreviousMap = require_previous_map();
    var terminalHighlight = require_terminal_highlight();
    var lineToIndexCache = /* @__PURE__ */ Symbol("lineToIndexCache");
    var sourceMapAvailable = Boolean(SourceMapConsumer && SourceMapGenerator);
    var pathAvailable = Boolean(resolve && isAbsolute);
    function getLineToIndex(input) {
      if (input[lineToIndexCache]) return input[lineToIndexCache];
      let lines = input.css.split("\n");
      let lineToIndex = new Array(lines.length);
      let prevIndex = 0;
      for (let i = 0, l = lines.length; i < l; i++) {
        lineToIndex[i] = prevIndex;
        prevIndex += lines[i].length + 1;
      }
      input[lineToIndexCache] = lineToIndex;
      return lineToIndex;
    }
    var Input2 = class {
      get from() {
        return this.file || this.id;
      }
      constructor(css, opts = {}) {
        if (css === null || typeof css === "undefined" || typeof css === "object" && !css.toString) {
          throw new Error(`PostCSS received ${css} instead of CSS string`);
        }
        this.css = css.toString();
        if (this.css[0] === "\uFEFF" || this.css[0] === "\uFFFE") {
          this.hasBOM = true;
          this.css = this.css.slice(1);
        } else {
          this.hasBOM = false;
        }
        this.document = this.css;
        if (opts.document) this.document = opts.document.toString();
        if (opts.from) {
          if (!pathAvailable || /^\w+:\/\//.test(opts.from) || isAbsolute(opts.from)) {
            this.file = opts.from;
          } else {
            this.file = resolve(opts.from);
          }
        }
        if (pathAvailable && sourceMapAvailable) {
          let map = new PreviousMap(this.css, opts);
          if (map.text) {
            this.map = map;
            let file = map.consumer().file;
            if (!this.file && file) this.file = this.mapResolve(file);
          }
        }
        if (!this.file) {
          this.id = "<input css " + nanoid(6) + ">";
        }
        if (this.map) this.map.file = this.from;
      }
      error(message, line, column, opts = {}) {
        let endColumn, endLine, endOffset, offset, result;
        if (line && typeof line === "object") {
          let start = line;
          let end = column;
          if (typeof start.offset === "number") {
            offset = start.offset;
            let pos = this.fromOffset(offset);
            line = pos.line;
            column = pos.col;
          } else {
            line = start.line;
            column = start.column;
            offset = this.fromLineAndColumn(line, column);
          }
          if (typeof end.offset === "number") {
            endOffset = end.offset;
            let pos = this.fromOffset(endOffset);
            endLine = pos.line;
            endColumn = pos.col;
          } else {
            endLine = end.line;
            endColumn = end.column;
            endOffset = this.fromLineAndColumn(end.line, end.column);
          }
        } else if (!column) {
          offset = line;
          let pos = this.fromOffset(offset);
          line = pos.line;
          column = pos.col;
        } else {
          offset = this.fromLineAndColumn(line, column);
        }
        let origin = this.origin(line, column, endLine, endColumn);
        if (origin) {
          result = new CssSyntaxError2(
            message,
            origin.endLine === void 0 ? origin.line : { column: origin.column, line: origin.line },
            origin.endLine === void 0 ? origin.column : { column: origin.endColumn, line: origin.endLine },
            origin.source,
            origin.file,
            opts.plugin
          );
        } else {
          result = new CssSyntaxError2(
            message,
            endLine === void 0 ? line : { column, line },
            endLine === void 0 ? column : { column: endColumn, line: endLine },
            this.css,
            this.file,
            opts.plugin
          );
        }
        result.input = {
          column,
          endColumn,
          endLine,
          endOffset,
          line,
          offset,
          source: this.css
        };
        if (this.file) {
          if (pathToFileURL) {
            result.input.url = pathToFileURL(this.file).toString();
          }
          result.input.file = this.file;
        }
        return result;
      }
      fromLineAndColumn(line, column) {
        let lineToIndex = getLineToIndex(this);
        let index = lineToIndex[line - 1];
        return index + column - 1;
      }
      fromOffset(offset) {
        let lineToIndex = getLineToIndex(this);
        let lastLine = lineToIndex[lineToIndex.length - 1];
        let min = 0;
        if (offset >= lastLine) {
          min = lineToIndex.length - 1;
        } else {
          let max = lineToIndex.length - 2;
          let mid;
          while (min < max) {
            mid = min + (max - min >> 1);
            if (offset < lineToIndex[mid]) {
              max = mid - 1;
            } else if (offset >= lineToIndex[mid + 1]) {
              min = mid + 1;
            } else {
              min = mid;
              break;
            }
          }
        }
        return {
          col: offset - lineToIndex[min] + 1,
          line: min + 1
        };
      }
      mapResolve(file) {
        if (/^\w+:\/\//.test(file)) {
          return file;
        }
        return resolve(this.map.consumer().sourceRoot || this.map.root || ".", file);
      }
      origin(line, column, endLine, endColumn) {
        if (!this.map) return false;
        let consumer = this.map.consumer();
        let from = consumer.originalPositionFor({ column: column - 1, line });
        if (!from.source) return false;
        let to;
        if (typeof endLine === "number") {
          let toPosition = consumer.originalPositionFor({
            column: endColumn - 1,
            line: endLine
          });
          if (toPosition.source) to = toPosition;
        }
        let fromUrl;
        if (isAbsolute(from.source)) {
          fromUrl = pathToFileURL(from.source);
        } else {
          fromUrl = new URL(
            from.source,
            this.map.consumer().sourceRoot || pathToFileURL(this.map.mapFile)
          );
        }
        let result = {
          column: from.column + 1,
          endColumn: to && to.column + 1,
          endLine: to && to.line,
          line: from.line,
          url: fromUrl.toString()
        };
        if (fromUrl.protocol === "file:") {
          if (fileURLToPath) {
            result.file = fileURLToPath(fromUrl);
          } else {
            throw new Error(`file: protocol is not available in this PostCSS build`);
          }
        }
        let source = consumer.sourceContentFor(from.source);
        if (source) result.source = source;
        return result;
      }
      toJSON() {
        let json = {};
        for (let name of ["hasBOM", "css", "file", "id"]) {
          if (this[name] != null) {
            json[name] = this[name];
          }
        }
        if (this.map) {
          json.map = { ...this.map };
          if (json.map.consumerCache) {
            json.map.consumerCache = void 0;
          }
        }
        return json;
      }
    };
    module2.exports = Input2;
    Input2.default = Input2;
    if (terminalHighlight && terminalHighlight.registerInput) {
      terminalHighlight.registerInput(Input2);
    }
  }
});

// node_modules/postcss/lib/root.js
var require_root = __commonJS({
  "node_modules/postcss/lib/root.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var Container2 = require_container();
    var LazyResult;
    var Processor2;
    var Root2 = class extends Container2 {
      constructor(defaults) {
        super(defaults);
        this.type = "root";
        if (!this.nodes) this.nodes = [];
      }
      normalize(child, sample, type) {
        let keepBefore = /* @__PURE__ */ new Set();
        for (let node of Array.isArray(child) ? child : [child]) {
          if (node && typeof node === "object" && !node.parent && node.raws && typeof node.raws.before !== "undefined") {
            keepBefore.add(node.raws);
          }
        }
        let nodes = super.normalize(child);
        if (sample) {
          if (type === "prepend") {
            if (this.nodes.length > 1) {
              sample.raws.before = this.nodes[1].raws.before;
            } else {
              delete sample.raws.before;
            }
          } else if (this.first !== sample) {
            for (let node of nodes) {
              if (!keepBefore.has(node.raws)) {
                node.raws.before = sample.raws.before;
              }
            }
          }
        }
        return nodes;
      }
      removeChild(child, ignore) {
        let index = this.index(child);
        if (!ignore && index === 0 && this.nodes.length > 1) {
          this.nodes[1].raws.before = this.nodes[index].raws.before;
        }
        return super.removeChild(child);
      }
      toResult(opts = {}) {
        let lazy = new LazyResult(new Processor2(), this, opts);
        return lazy.stringify();
      }
    };
    Root2.registerLazyResult = (dependant) => {
      LazyResult = dependant;
    };
    Root2.registerProcessor = (dependant) => {
      Processor2 = dependant;
    };
    module2.exports = Root2;
    Root2.default = Root2;
    Container2.registerRoot(Root2);
  }
});

// node_modules/postcss/lib/list.js
var require_list = __commonJS({
  "node_modules/postcss/lib/list.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var list2 = {
      comma(string) {
        return list2.split(string, [","], true);
      },
      space(string) {
        let spaces = [" ", "\n", "	"];
        return list2.split(string, spaces);
      },
      split(string, separators, last) {
        if (typeof string !== "string") return [];
        let array = [];
        let current = "";
        let split = false;
        let func = 0;
        let inQuote = false;
        let prevQuote = "";
        let escape = false;
        let inComment = false;
        for (let i = 0; i < string.length; i++) {
          let letter = string[i];
          if (inComment) {
            current += letter;
            if (letter === "*" && string[i + 1] === "/") {
              current += "/";
              i += 1;
              inComment = false;
            }
            continue;
          }
          if (escape) {
            escape = false;
          } else if (letter === "\\") {
            escape = true;
          } else if (inQuote) {
            if (letter === prevQuote) {
              inQuote = false;
            }
          } else if (letter === '"' || letter === "'") {
            inQuote = true;
            prevQuote = letter;
          } else if (letter === "/" && string[i + 1] === "*") {
            current += "/*";
            i += 1;
            inComment = true;
            continue;
          } else if (letter === "(") {
            func += 1;
          } else if (letter === ")") {
            if (func > 0) func -= 1;
          } else if (func === 0) {
            if (separators.includes(letter)) split = true;
          }
          if (split) {
            let value2 = current.trim();
            if (last || value2 !== "") array.push(value2);
            current = "";
            split = false;
          } else {
            current += letter;
          }
        }
        let value = current.trim();
        if (last || value !== "") array.push(value);
        return array;
      }
    };
    module2.exports = list2;
    list2.default = list2;
  }
});

// node_modules/postcss/lib/rule.js
var require_rule = __commonJS({
  "node_modules/postcss/lib/rule.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var Container2 = require_container();
    var list2 = require_list();
    var Rule2 = class extends Container2 {
      get selectors() {
        return list2.comma(this.selector);
      }
      set selectors(values) {
        let match = this.selector ? this.selector.match(/,\s*/) : null;
        let sep = match ? match[0] : "," + this.raw("between", "beforeOpen");
        this.selector = values.join(sep);
      }
      constructor(defaults) {
        super(defaults);
        this.type = "rule";
        if (!this.nodes) this.nodes = [];
      }
    };
    module2.exports = Rule2;
    Rule2.default = Rule2;
    Container2.registerRule(Rule2);
  }
});

// node_modules/postcss/lib/fromJSON.js
var require_fromJSON = __commonJS({
  "node_modules/postcss/lib/fromJSON.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var AtRule2 = require_at_rule();
    var Comment2 = require_comment();
    var Declaration2 = require_declaration();
    var Input2 = require_input();
    var PreviousMap = require_previous_map();
    var Root2 = require_root();
    var Rule2 = require_rule();
    function hydrateInputs(json, inputs) {
      if (!json.inputs) return inputs;
      return json.inputs.map((input) => {
        let inputHydrated = { ...input, __proto__: Input2.prototype };
        if (inputHydrated.map) {
          inputHydrated.map = {
            ...inputHydrated.map,
            __proto__: PreviousMap.prototype
          };
        }
        return inputHydrated;
      });
    }
    function constructNode(json, inputs, children) {
      let defaults = { ...json };
      delete defaults.inputs;
      delete defaults.nodes;
      if (defaults.source) {
        let { inputId, ...source } = defaults.source;
        defaults.source = source;
        if (inputId != null) {
          defaults.source.input = inputs[inputId];
        }
      }
      let node;
      if (defaults.type === "root") {
        node = new Root2(defaults);
      } else if (defaults.type === "decl") {
        node = new Declaration2(defaults);
      } else if (defaults.type === "rule") {
        node = new Rule2(defaults);
      } else if (defaults.type === "comment") {
        node = new Comment2(defaults);
      } else if (defaults.type === "atrule") {
        node = new AtRule2(defaults);
      } else {
        throw new Error("Unknown node type: " + json.type);
      }
      if (children) {
        node.nodes = children;
        for (let child of children) child.parent = node;
      }
      return node;
    }
    function fromJSON2(json, inputs) {
      if (Array.isArray(json)) return json.map((n) => fromJSON2(n));
      let result;
      let stack = [
        { childIndex: 0, children: [], inputs: hydrateInputs(json, inputs), json }
      ];
      while (stack.length > 0) {
        let frame = stack[stack.length - 1];
        let jsonNodes = frame.json.nodes;
        if (jsonNodes && frame.childIndex < jsonNodes.length) {
          let childJson = jsonNodes[frame.childIndex];
          frame.childIndex += 1;
          stack.push({
            childIndex: 0,
            children: [],
            inputs: hydrateInputs(childJson, frame.inputs),
            json: childJson
          });
          continue;
        }
        stack.pop();
        let node = constructNode(
          frame.json,
          frame.inputs,
          jsonNodes ? frame.children : void 0
        );
        if (stack.length > 0) {
          stack[stack.length - 1].children.push(node);
        } else {
          result = node;
        }
      }
      return result;
    }
    module2.exports = fromJSON2;
    fromJSON2.default = fromJSON2;
  }
});

// node_modules/postcss/lib/map-generator.js
var require_map_generator = __commonJS({
  "node_modules/postcss/lib/map-generator.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var { dirname, relative, resolve, sep } = require("path");
    var { SourceMapConsumer, SourceMapGenerator } = require_source_map();
    var { pathToFileURL } = require("url");
    var Input2 = require_input();
    var sourceMapAvailable = Boolean(SourceMapConsumer && SourceMapGenerator);
    var pathAvailable = Boolean(dirname && resolve && relative && sep);
    var MapGenerator = class {
      constructor(stringify2, root2, opts, cssString) {
        this.stringify = stringify2;
        this.mapOpts = opts.map || {};
        this.root = root2;
        this.opts = opts;
        this.css = cssString;
        this.originalCSS = cssString;
        this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute;
        this.memoizedFileURLs = /* @__PURE__ */ new Map();
        this.memoizedPaths = /* @__PURE__ */ new Map();
        this.memoizedURLs = /* @__PURE__ */ new Map();
      }
      addAnnotation() {
        let content;
        if (this.isInline()) {
          content = "data:application/json;base64," + this.toBase64(this.map.toString());
        } else if (typeof this.mapOpts.annotation === "string") {
          content = this.mapOpts.annotation;
        } else if (typeof this.mapOpts.annotation === "function") {
          content = this.mapOpts.annotation(this.opts.to, this.root);
        } else {
          content = this.outputFile() + ".map";
        }
        let eol = "\n";
        if (this.css.includes("\r\n")) eol = "\r\n";
        this.css += eol + "/*# sourceMappingURL=" + content + " */";
      }
      applyPrevMaps() {
        for (let prev of this.previous()) {
          let from = this.toUrl(this.path(prev.file));
          let root2 = prev.root || dirname(prev.file);
          let map;
          if (this.mapOpts.sourcesContent === false) {
            map = new SourceMapConsumer(prev.text);
            if (map.sourcesContent) {
              map.sourcesContent = null;
            }
          } else {
            map = prev.consumer();
          }
          this.map.applySourceMap(map, from, this.toUrl(this.path(root2)));
        }
      }
      clearAnnotation() {
        if (this.mapOpts.annotation === false) return;
        if (this.root) {
          let node;
          for (let i = this.root.nodes.length - 1; i >= 0; i--) {
            node = this.root.nodes[i];
            if (node.type !== "comment") continue;
            if (node.text.startsWith("# sourceMappingURL=")) {
              this.root.removeChild(i);
            }
          }
        } else if (this.css) {
          let annotation = "/*# sourceMappingURL=";
          let css = "";
          let cursor = 0;
          let startIndex;
          while ((startIndex = this.css.indexOf(annotation, cursor)) !== -1) {
            let endIndex = this.css.indexOf("*/", startIndex + annotation.length);
            if (endIndex === -1) break;
            while (startIndex > cursor && this.css[startIndex - 1] === "\n") {
              startIndex--;
            }
            css += this.css.slice(cursor, startIndex);
            cursor = endIndex + 2;
          }
          if (cursor > 0) this.css = css + this.css.slice(cursor);
        }
      }
      generate() {
        this.clearAnnotation();
        if (pathAvailable && sourceMapAvailable && this.isMap()) {
          return this.generateMap();
        } else {
          let result = "";
          this.stringify(this.root, (i) => {
            result += i;
          });
          return [result];
        }
      }
      generateMap() {
        if (this.root) {
          this.generateString();
        } else if (this.previous().length === 1) {
          let prev = this.previous()[0].consumer();
          prev.file = this.outputFile();
          this.map = SourceMapGenerator.fromSourceMap(prev, {
            ignoreInvalidMapping: true
          });
        } else {
          this.map = new SourceMapGenerator({
            file: this.outputFile(),
            ignoreInvalidMapping: true
          });
          this.map.addMapping({
            generated: { column: 0, line: 1 },
            original: { column: 0, line: 1 },
            source: this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>"
          });
        }
        if (this.isSourcesContent()) this.setSourcesContent();
        if (this.root && this.previous().length > 0) this.applyPrevMaps();
        if (this.isAnnotation()) this.addAnnotation();
        if (this.isInline()) {
          return [this.css];
        } else {
          return [this.css, this.map];
        }
      }
      generateString() {
        this.css = "";
        this.map = new SourceMapGenerator({
          file: this.outputFile(),
          ignoreInvalidMapping: true
        });
        let line = 1;
        let column = 1;
        let noSource = "<no source>";
        let mapping = {
          generated: { column: 0, line: 0 },
          original: { column: 0, line: 0 },
          source: ""
        };
        let last, lines;
        this.stringify(this.root, (str, node, type) => {
          this.css += str;
          if (node && type !== "end") {
            mapping.generated.line = line;
            mapping.generated.column = column - 1;
            if (node.source && node.source.start) {
              mapping.source = this.sourcePath(node);
              mapping.original.line = node.source.start.line;
              mapping.original.column = node.source.start.column - 1;
              this.map.addMapping(mapping);
            } else {
              mapping.source = noSource;
              mapping.original.line = 1;
              mapping.original.column = 0;
              this.map.addMapping(mapping);
            }
          }
          lines = str.match(/\n/g);
          if (lines) {
            line += lines.length;
            last = str.lastIndexOf("\n");
            column = str.length - last;
          } else {
            column += str.length;
          }
          if (node && type !== "start") {
            let p2 = node.parent || { raws: {} };
            let childless = node.type === "decl" || node.type === "atrule" && !node.nodes;
            if (!childless || node !== p2.last || p2.raws.semicolon) {
              if (node.source && node.source.end) {
                mapping.source = this.sourcePath(node);
                mapping.original.line = node.source.end.line;
                mapping.original.column = node.source.end.column - 1;
                mapping.generated.line = line;
                mapping.generated.column = column - 2;
                this.map.addMapping(mapping);
              } else {
                mapping.source = noSource;
                mapping.original.line = 1;
                mapping.original.column = 0;
                mapping.generated.line = line;
                mapping.generated.column = column - 1;
                this.map.addMapping(mapping);
              }
            }
          }
        });
      }
      isAnnotation() {
        if (this.isInline()) {
          return true;
        }
        if (typeof this.mapOpts.annotation !== "undefined") {
          return this.mapOpts.annotation;
        }
        if (this.previous().length) {
          return this.previous().some((i) => i.annotation);
        }
        return true;
      }
      isInline() {
        if (typeof this.mapOpts.inline !== "undefined") {
          return this.mapOpts.inline;
        }
        let annotation = this.mapOpts.annotation;
        if (typeof annotation !== "undefined" && annotation !== true) {
          return false;
        }
        if (this.previous().length) {
          return this.previous().some((i) => i.inline);
        }
        return true;
      }
      isMap() {
        if (typeof this.opts.map !== "undefined") {
          return !!this.opts.map;
        }
        return this.previous().length > 0;
      }
      isSourcesContent() {
        if (typeof this.mapOpts.sourcesContent !== "undefined") {
          return this.mapOpts.sourcesContent;
        }
        if (this.previous().length) {
          return this.previous().some((i) => i.withContent());
        }
        return true;
      }
      outputFile() {
        if (this.opts.to) {
          return this.path(this.opts.to);
        } else if (this.opts.from) {
          return this.path(this.opts.from);
        } else {
          return "to.css";
        }
      }
      path(file) {
        if (this.mapOpts.absolute) return file;
        if (file.charCodeAt(0) === 60) return file;
        if (/^\w+:\/\//.test(file)) return file;
        let cached = this.memoizedPaths.get(file);
        if (cached) return cached;
        let from = this.opts.to ? dirname(this.opts.to) : ".";
        if (typeof this.mapOpts.annotation === "string") {
          from = dirname(resolve(from, this.mapOpts.annotation));
        }
        let path7 = relative(from, file);
        this.memoizedPaths.set(file, path7);
        return path7;
      }
      previous() {
        if (!this.previousMaps) {
          this.previousMaps = [];
          if (this.root) {
            this.root.walk((node) => {
              if (node.source && node.source.input.map) {
                let map = node.source.input.map;
                if (!this.previousMaps.includes(map)) {
                  this.previousMaps.push(map);
                }
              }
            });
          } else {
            let input = new Input2(this.originalCSS, this.opts);
            if (input.map) this.previousMaps.push(input.map);
          }
        }
        return this.previousMaps;
      }
      setSourcesContent() {
        let already = {};
        if (this.root) {
          this.root.walk((node) => {
            if (node.source) {
              let from = node.source.input.from;
              if (from && !already[from]) {
                already[from] = true;
                let fromUrl = this.usesFileUrls ? this.toFileUrl(from) : this.toUrl(this.path(from));
                this.map.setSourceContent(fromUrl, node.source.input.css);
              }
            }
          });
        } else if (this.css) {
          let from = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
          this.map.setSourceContent(from, this.css);
        }
      }
      sourcePath(node) {
        if (this.mapOpts.from) {
          return this.toUrl(this.mapOpts.from);
        } else if (this.usesFileUrls) {
          return this.toFileUrl(node.source.input.from);
        } else {
          return this.toUrl(this.path(node.source.input.from));
        }
      }
      toBase64(str) {
        if (Buffer) {
          return Buffer.from(str).toString("base64");
        } else {
          return window.btoa(unescape(encodeURIComponent(str)));
        }
      }
      toFileUrl(path7) {
        let cached = this.memoizedFileURLs.get(path7);
        if (cached) return cached;
        if (pathToFileURL) {
          let fileURL = pathToFileURL(path7).toString();
          this.memoizedFileURLs.set(path7, fileURL);
          return fileURL;
        } else {
          throw new Error(
            "`map.absolute` option is not available in this PostCSS build"
          );
        }
      }
      toUrl(path7) {
        let cached = this.memoizedURLs.get(path7);
        if (cached) return cached;
        if (sep === "\\") {
          path7 = path7.replace(/\\/g, "/");
        }
        let url = encodeURI(path7).replace(/[#?]/g, encodeURIComponent);
        this.memoizedURLs.set(path7, url);
        return url;
      }
    };
    module2.exports = MapGenerator;
  }
});

// node_modules/postcss/lib/parser.js
var require_parser = __commonJS({
  "node_modules/postcss/lib/parser.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var AtRule2 = require_at_rule();
    var Comment2 = require_comment();
    var Declaration2 = require_declaration();
    var Root2 = require_root();
    var Rule2 = require_rule();
    var tokenizer = require_tokenize();
    var SAFE_COMMENT_NEIGHBOR = {
      empty: true,
      space: true
    };
    function findLastWithPosition(tokens) {
      for (let i = tokens.length - 1; i >= 0; i--) {
        let token = tokens[i];
        let pos = token[3] || token[2];
        if (pos) return pos;
      }
    }
    function tokensToString(tokens, from, to) {
      let result = "";
      for (let i = from; i < to; i++) result += tokens[i][1];
      return result;
    }
    var Parser = class {
      constructor(input) {
        this.input = input;
        this.root = new Root2();
        this.current = this.root;
        this.spaces = "";
        this.semicolon = false;
        this.createTokenizer();
        this.root.source = { input, start: { column: 1, line: 1, offset: 0 } };
      }
      atrule(token) {
        let node = new AtRule2();
        node.name = token[1].slice(1);
        if (node.name === "") {
          this.unnamedAtrule(node, token);
        }
        this.init(node, token[2]);
        let type;
        let prev;
        let shift;
        let last = false;
        let open = false;
        let params = [];
        let brackets = [];
        while (!this.tokenizer.endOfFile()) {
          token = this.tokenizer.nextToken();
          type = token[0];
          if (type === "(" || type === "[") {
            brackets.push(type === "(" ? ")" : "]");
          } else if (type === "{" && brackets.length > 0) {
            brackets.push("}");
          } else if (type === brackets[brackets.length - 1]) {
            brackets.pop();
          }
          if (brackets.length === 0) {
            if (type === ";") {
              node.source.end = this.getPosition(token[2]);
              node.source.end.offset++;
              this.semicolon = true;
              break;
            } else if (type === "{") {
              open = true;
              break;
            } else if (type === "}") {
              if (params.length > 0) {
                shift = params.length - 1;
                prev = params[shift];
                while (prev && prev[0] === "space") {
                  prev = params[--shift];
                }
                if (prev) {
                  node.source.end = this.getPosition(prev[3] || prev[2]);
                  node.source.end.offset++;
                }
              }
              this.end(token);
              break;
            } else {
              params.push(token);
            }
          } else {
            params.push(token);
          }
          if (this.tokenizer.endOfFile()) {
            last = true;
            break;
          }
        }
        node.raws.between = this.spacesAndCommentsFromEnd(params);
        if (params.length) {
          node.raws.afterName = this.spacesAndCommentsFromStart(params);
          this.raw(node, "params", params);
          if (last) {
            token = params[params.length - 1];
            node.source.end = this.getPosition(token[3] || token[2]);
            node.source.end.offset++;
            this.spaces = node.raws.between;
            node.raws.between = "";
          }
        } else {
          node.raws.afterName = "";
          node.params = "";
        }
        if (open) {
          node.nodes = [];
          this.current = node;
        }
      }
      checkMissedSemicolon(tokens) {
        let colon = this.colon(tokens);
        if (colon === false) return;
        let founded = 0;
        let token;
        for (let j2 = colon - 1; j2 >= 0; j2--) {
          token = tokens[j2];
          if (token[0] !== "space") {
            founded += 1;
            if (founded === 2) break;
          }
        }
        throw this.input.error(
          "Missed semicolon",
          token[0] === "word" ? token[3] + 1 : token[2]
        );
      }
      colon(tokens) {
        let brackets = 0;
        let prev, token, type;
        for (let [i, element] of tokens.entries()) {
          token = element;
          type = token[0];
          if (type === "(") {
            brackets += 1;
          }
          if (type === ")") {
            brackets -= 1;
          }
          if (brackets === 0 && type === ":") {
            if (!prev) {
              this.doubleColon(token);
            } else if (prev[0] === "word" && prev[1] === "progid") {
              continue;
            } else {
              return i;
            }
          }
          prev = token;
        }
        return false;
      }
      comment(token) {
        let node = new Comment2();
        this.init(node, token[2]);
        node.source.end = this.getPosition(token[3] || token[2]);
        node.source.end.offset++;
        let text = token[1].slice(2, -2);
        if (!text.trim()) {
          node.text = "";
          node.raws.left = text;
          node.raws.right = "";
        } else {
          let match = text.match(/^(\s*)([^]*\S)(\s*)$/);
          node.text = match[2];
          node.raws.left = match[1];
          node.raws.right = match[3];
        }
      }
      createTokenizer() {
        this.tokenizer = tokenizer(this.input);
      }
      decl(tokens, customProperty) {
        let node = new Declaration2();
        this.init(node, tokens[0][2]);
        let last = tokens[tokens.length - 1];
        if (last[0] === ";") {
          this.semicolon = true;
          tokens.pop();
        }
        node.source.end = this.getPosition(
          last[3] || last[2] || findLastWithPosition(tokens)
        );
        node.source.end.offset++;
        let start = 0;
        while (tokens[start][0] !== "word") {
          if (start === tokens.length - 1) this.unknownWord([tokens[start]]);
          start++;
        }
        node.raws.before += tokensToString(tokens, 0, start);
        node.source.start = this.getPosition(tokens[start][2]);
        let propStart = start;
        while (start < tokens.length) {
          let type = tokens[start][0];
          if (type === ":" || type === "space" || type === "comment") {
            break;
          }
          start++;
        }
        node.prop = tokensToString(tokens, propStart, start);
        let betweenStart = start;
        let token;
        while (start < tokens.length) {
          token = tokens[start];
          start++;
          if (token[0] === ":") break;
          if (token[0] === "word" && /\w/.test(token[1])) {
            this.unknownWord([token]);
          }
        }
        node.raws.between = tokensToString(tokens, betweenStart, start);
        if (node.prop[0] === "_" || node.prop[0] === "*") {
          node.raws.before += node.prop[0];
          node.prop = node.prop.slice(1);
        }
        let firstSpacesStart = start;
        while (start < tokens.length) {
          let next = tokens[start][0];
          if (next !== "space" && next !== "comment") break;
          start++;
        }
        let firstSpaces = tokens.slice(firstSpacesStart, start);
        tokens = tokens.slice(start);
        this.precheckMissedSemicolon(tokens);
        for (let i = tokens.length - 1; i >= 0; i--) {
          token = tokens[i];
          if (token[1].toLowerCase() === "!important") {
            node.important = true;
            let string = this.stringFrom(tokens, i);
            string = this.spacesFromEnd(tokens) + string;
            if (string !== " !important") node.raws.important = string;
            break;
          } else if (token[1].toLowerCase() === "important") {
            let cache = tokens.slice(0);
            let str = "";
            for (let j2 = i; j2 > 0; j2--) {
              let type = cache[j2][0];
              if (str.trim().startsWith("!") && type !== "space") {
                break;
              }
              str = cache.pop()[1] + str;
            }
            if (str.trim().startsWith("!")) {
              node.important = true;
              node.raws.important = str;
              tokens = cache;
            }
          }
          if (token[0] !== "space" && token[0] !== "comment") {
            break;
          }
        }
        let hasWord = tokens.some((i) => i[0] !== "space" && i[0] !== "comment");
        if (hasWord) {
          node.raws.between += firstSpaces.map((i) => i[1]).join("");
          firstSpaces = [];
        }
        this.raw(node, "value", firstSpaces.concat(tokens), customProperty);
        if (node.value.includes(":") && !customProperty) {
          this.checkMissedSemicolon(tokens);
        }
      }
      doubleColon(token) {
        throw this.input.error(
          "Double colon",
          { offset: token[2] },
          { offset: token[2] + token[1].length }
        );
      }
      emptyRule(token) {
        let node = new Rule2();
        this.init(node, token[2]);
        node.selector = "";
        node.raws.between = "";
        this.current = node;
      }
      end(token) {
        if (this.current.nodes && this.current.nodes.length) {
          this.current.raws.semicolon = this.semicolon;
        }
        this.semicolon = false;
        this.current.raws.after = (this.current.raws.after || "") + this.spaces;
        this.spaces = "";
        if (this.current.parent) {
          this.current.source.end = this.getPosition(token[2]);
          this.current.source.end.offset++;
          this.current = this.current.parent;
        } else {
          this.unexpectedClose(token);
        }
      }
      endFile() {
        if (this.current.parent) this.unclosedBlock();
        if (this.current.nodes && this.current.nodes.length) {
          this.current.raws.semicolon = this.semicolon;
        }
        this.current.raws.after = (this.current.raws.after || "") + this.spaces;
        this.root.source.end = this.getPosition(this.tokenizer.position());
      }
      freeSemicolon(token) {
        this.spaces += token[1];
        if (this.current.nodes) {
          let prev = this.current.nodes[this.current.nodes.length - 1];
          if (prev && prev.type === "rule" && !prev.raws.ownSemicolon) {
            prev.raws.ownSemicolon = this.spaces;
            this.spaces = "";
            prev.source.end = this.getPosition(token[2]);
            prev.source.end.offset++;
          }
        }
      }
      // Helpers
      getPosition(offset) {
        let pos = this.input.fromOffset(offset);
        return {
          column: pos.col,
          line: pos.line,
          offset
        };
      }
      init(node, offset) {
        this.current.push(node);
        node.source = {
          input: this.input,
          start: this.getPosition(offset)
        };
        node.raws.before = this.spaces;
        this.spaces = "";
        if (node.type !== "comment") this.semicolon = false;
      }
      other(start) {
        let end = false;
        let type = null;
        let colon = false;
        let bracket = null;
        let brackets = [];
        let customProperty = start[1].startsWith("--");
        let tokens = [];
        let token = start;
        while (token) {
          type = token[0];
          tokens.push(token);
          if (type === "(" || type === "[") {
            if (!bracket) bracket = token;
            brackets.push(type === "(" ? ")" : "]");
          } else if (customProperty && colon && type === "{") {
            if (!bracket) bracket = token;
            brackets.push("}");
          } else if (brackets.length === 0) {
            if (type === ";") {
              if (colon) {
                this.decl(tokens, customProperty);
                return;
              } else {
                break;
              }
            } else if (type === "{") {
              this.rule(tokens);
              return;
            } else if (type === "}") {
              this.tokenizer.back(tokens.pop());
              end = true;
              break;
            } else if (type === ":") {
              colon = true;
            }
          } else if (type === brackets[brackets.length - 1]) {
            brackets.pop();
            if (brackets.length === 0) bracket = null;
          }
          token = this.tokenizer.nextToken();
        }
        if (this.tokenizer.endOfFile()) end = true;
        if (brackets.length > 0) this.unclosedBracket(bracket);
        if (end && colon) {
          if (!customProperty) {
            while (tokens.length) {
              token = tokens[tokens.length - 1][0];
              if (token !== "space" && token !== "comment") break;
              this.tokenizer.back(tokens.pop());
            }
          }
          this.decl(tokens, customProperty);
        } else {
          this.unknownWord(tokens);
        }
      }
      parse() {
        let token;
        while (!this.tokenizer.endOfFile()) {
          token = this.tokenizer.nextToken();
          switch (token[0]) {
            case "space":
              this.spaces += token[1];
              break;
            case ";":
              this.freeSemicolon(token);
              break;
            case "}":
              this.end(token);
              break;
            case "comment":
              this.comment(token);
              break;
            case "at-word":
              this.atrule(token);
              break;
            case "{":
              this.emptyRule(token);
              break;
            default:
              this.other(token);
              break;
          }
        }
        this.endFile();
      }
      precheckMissedSemicolon() {
      }
      raw(node, prop, tokens, customProperty) {
        let token, type;
        let length = tokens.length;
        let value = "";
        let last = "";
        let clean = true;
        let next, prev;
        for (let i = 0; i < length; i += 1) {
          token = tokens[i];
          type = token[0];
          if (type === "space" && i === length - 1 && !customProperty) {
            clean = false;
          } else if (type === "comment") {
            prev = tokens[i - 1] ? tokens[i - 1][0] : "empty";
            next = tokens[i + 1] ? tokens[i + 1][0] : "empty";
            if (!SAFE_COMMENT_NEIGHBOR[prev] && !SAFE_COMMENT_NEIGHBOR[next]) {
              if (last === ",") {
                clean = false;
              } else {
                value += token[1];
                last = token[1].slice(-1);
              }
            } else {
              clean = false;
            }
          } else {
            value += token[1];
            last = token[1].slice(-1);
          }
        }
        if (!clean) {
          let raw = tokens.reduce((all, i) => all + i[1], "");
          node.raws[prop] = { raw, value };
        }
        node[prop] = value;
      }
      rule(tokens) {
        tokens.pop();
        let node = new Rule2();
        this.init(node, tokens[0][2]);
        node.raws.between = this.spacesAndCommentsFromEnd(tokens);
        this.raw(node, "selector", tokens);
        this.current = node;
      }
      spacesAndCommentsFromEnd(tokens) {
        let lastTokenType;
        let spaces = "";
        while (tokens.length) {
          lastTokenType = tokens[tokens.length - 1][0];
          if (lastTokenType !== "space" && lastTokenType !== "comment") break;
          spaces = tokens.pop()[1] + spaces;
        }
        return spaces;
      }
      // Errors
      spacesAndCommentsFromStart(tokens) {
        let next;
        let spaces = "";
        while (tokens.length) {
          next = tokens[0][0];
          if (next !== "space" && next !== "comment") break;
          spaces += tokens.shift()[1];
        }
        return spaces;
      }
      spacesFromEnd(tokens) {
        let lastTokenType;
        let spaces = "";
        while (tokens.length) {
          lastTokenType = tokens[tokens.length - 1][0];
          if (lastTokenType !== "space") break;
          spaces = tokens.pop()[1] + spaces;
        }
        return spaces;
      }
      stringFrom(tokens, from) {
        let result = "";
        for (let i = from; i < tokens.length; i++) {
          result += tokens[i][1];
        }
        tokens.splice(from, tokens.length - from);
        return result;
      }
      unclosedBlock() {
        let pos = this.current.source.start;
        throw this.input.error("Unclosed block", pos.line, pos.column);
      }
      unclosedBracket(bracket) {
        throw this.input.error(
          "Unclosed bracket",
          { offset: bracket[2] },
          { offset: bracket[2] + 1 }
        );
      }
      unexpectedClose(token) {
        throw this.input.error(
          "Unexpected }",
          { offset: token[2] },
          { offset: token[2] + 1 }
        );
      }
      unknownWord(tokens) {
        throw this.input.error(
          "Unknown word " + tokens[0][1],
          { offset: tokens[0][2] },
          { offset: tokens[0][2] + tokens[0][1].length }
        );
      }
      unnamedAtrule(node, token) {
        throw this.input.error(
          "At-rule without name",
          { offset: token[2] },
          { offset: token[2] + token[1].length }
        );
      }
    };
    module2.exports = Parser;
  }
});

// node_modules/postcss/lib/parse.js
var require_parse = __commonJS({
  "node_modules/postcss/lib/parse.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var Container2 = require_container();
    var Input2 = require_input();
    var Parser = require_parser();
    function parse4(css, opts) {
      let input = new Input2(css, opts);
      let parser = new Parser(input);
      try {
        parser.parse();
      } catch (e) {
        if (process.env.NODE_ENV !== "production") {
          if (e.name === "CssSyntaxError" && opts && opts.from) {
            if (/\.scss$/i.test(opts.from)) {
              e.message += "\nYou tried to parse SCSS with the standard CSS parser; try again with the postcss-scss parser";
            } else if (/\.sass/i.test(opts.from)) {
              e.message += "\nYou tried to parse Sass with the standard CSS parser; try again with the postcss-sass parser";
            } else if (/\.less$/i.test(opts.from)) {
              e.message += "\nYou tried to parse Less with the standard CSS parser; try again with the postcss-less parser";
            }
          }
        }
        throw e;
      }
      return parser.root;
    }
    module2.exports = parse4;
    parse4.default = parse4;
    Container2.registerParse(parse4);
  }
});

// node_modules/postcss/lib/warning.js
var require_warning = __commonJS({
  "node_modules/postcss/lib/warning.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var Container2 = require_container();
    var { my } = require_symbols();
    var Warning2 = class {
      constructor(text, opts = {}) {
        this.type = "warning";
        this.text = text;
        if (opts.node && opts.node.source) {
          if (!opts.node[my]) {
            Container2.rebuild(opts.node);
          }
          let range = opts.node.rangeBy(opts);
          this.line = range.start.line;
          this.column = range.start.column;
          this.endLine = range.end.line;
          this.endColumn = range.end.column;
        }
        for (let opt in opts) this[opt] = opts[opt];
      }
      toString() {
        if (this.node) {
          return this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message;
        }
        if (this.plugin) {
          return this.plugin + ": " + this.text;
        }
        return this.text;
      }
    };
    module2.exports = Warning2;
    Warning2.default = Warning2;
  }
});

// node_modules/postcss/lib/result.js
var require_result = __commonJS({
  "node_modules/postcss/lib/result.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var Warning2 = require_warning();
    var Result2 = class {
      get content() {
        return this.css;
      }
      constructor(processor, root2, opts) {
        this.processor = processor;
        this.messages = [];
        this.root = root2;
        this.opts = opts;
        this.css = "";
        this.map = void 0;
      }
      toString() {
        return this.css;
      }
      warn(text, opts = {}) {
        if (!opts.plugin) {
          if (this.lastPlugin && this.lastPlugin.postcssPlugin) {
            opts.plugin = this.lastPlugin.postcssPlugin;
          }
        }
        let warning = new Warning2(text, opts);
        this.messages.push(warning);
        return warning;
      }
      warnings() {
        return this.messages.filter((i) => i.type === "warning");
      }
    };
    module2.exports = Result2;
    Result2.default = Result2;
  }
});

// node_modules/postcss/lib/warn-once.js
var require_warn_once = __commonJS({
  "node_modules/postcss/lib/warn-once.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var printed = {};
    module2.exports = function warnOnce(message) {
      if (printed[message]) return;
      printed[message] = true;
      if (typeof console !== "undefined" && console.warn) {
        console.warn(message);
      }
    };
  }
});

// node_modules/postcss/lib/lazy-result.js
var require_lazy_result = __commonJS({
  "node_modules/postcss/lib/lazy-result.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var Container2 = require_container();
    var Document2 = require_document();
    var MapGenerator = require_map_generator();
    var parse4 = require_parse();
    var Result2 = require_result();
    var Root2 = require_root();
    var stringify2 = require_stringify();
    var { isClean, my } = require_symbols();
    var warnOnce = require_warn_once();
    var TYPE_TO_CLASS_NAME = {
      atrule: "AtRule",
      comment: "Comment",
      decl: "Declaration",
      document: "Document",
      root: "Root",
      rule: "Rule"
    };
    var PLUGIN_PROPS = {
      AtRule: true,
      AtRuleExit: true,
      Comment: true,
      CommentExit: true,
      Declaration: true,
      DeclarationExit: true,
      Document: true,
      DocumentExit: true,
      Once: true,
      OnceExit: true,
      postcssPlugin: true,
      prepare: true,
      Root: true,
      RootExit: true,
      Rule: true,
      RuleExit: true
    };
    var NOT_VISITORS = {
      Once: true,
      postcssPlugin: true,
      prepare: true
    };
    var CHILDREN = 0;
    function isPromise(obj) {
      return typeof obj === "object" && typeof obj.then === "function";
    }
    function getEvents(node) {
      let key = false;
      let type = TYPE_TO_CLASS_NAME[node.type];
      if (node.type === "decl") {
        key = node.prop.toLowerCase();
      } else if (node.type === "atrule") {
        key = node.name.toLowerCase();
      }
      if (key && node.append) {
        return [
          type,
          type + "-" + key,
          CHILDREN,
          type + "Exit",
          type + "Exit-" + key
        ];
      } else if (key) {
        return [type, type + "-" + key, type + "Exit", type + "Exit-" + key];
      } else if (node.append) {
        return [type, CHILDREN, type + "Exit"];
      } else {
        return [type, type + "Exit"];
      }
    }
    function toStack(node) {
      let events;
      if (node.type === "document") {
        events = ["Document", CHILDREN, "DocumentExit"];
      } else if (node.type === "root") {
        events = ["Root", CHILDREN, "RootExit"];
      } else {
        events = getEvents(node);
      }
      return {
        eventIndex: 0,
        events,
        iterator: 0,
        node,
        visitorIndex: 0,
        visitors: []
      };
    }
    function cleanMarks(node) {
      let stack = [node];
      while (stack.length > 0) {
        let next = stack.pop();
        next[isClean] = false;
        if (next.nodes) {
          for (let i of next.nodes) stack.push(i);
        }
      }
      return node;
    }
    var postcss2 = {};
    var LazyResult = class _LazyResult {
      get content() {
        return this.stringify().content;
      }
      get css() {
        return this.stringify().css;
      }
      get map() {
        return this.stringify().map;
      }
      get messages() {
        return this.sync().messages;
      }
      get opts() {
        return this.result.opts;
      }
      get processor() {
        return this.result.processor;
      }
      get root() {
        return this.sync().root;
      }
      get [Symbol.toStringTag]() {
        return "LazyResult";
      }
      constructor(processor, css, opts) {
        this.stringified = false;
        this.processed = false;
        let root2;
        if (typeof css === "object" && css !== null && (css.type === "root" || css.type === "document")) {
          root2 = cleanMarks(css);
        } else if (css instanceof _LazyResult || css instanceof Result2) {
          root2 = cleanMarks(css.root);
          if (css.map) {
            if (typeof opts.map === "undefined") opts.map = {};
            if (!opts.map.inline) opts.map.inline = false;
            opts.map.prev = css.map;
          }
        } else {
          let parser = parse4;
          if (opts.syntax) parser = opts.syntax.parse;
          if (opts.parser) parser = opts.parser;
          if (parser.parse) parser = parser.parse;
          try {
            root2 = parser(css, opts);
          } catch (error) {
            this.processed = true;
            this.error = error;
          }
          if (root2 && !root2[my]) {
            Container2.rebuild(root2);
          }
        }
        this.result = new Result2(processor, root2, opts);
        this.helpers = { ...postcss2, postcss: postcss2, result: this.result };
        this.plugins = this.processor.plugins.map((plugin2) => {
          if (typeof plugin2 === "object" && plugin2.prepare) {
            return { ...plugin2, ...plugin2.prepare(this.result) };
          } else {
            return plugin2;
          }
        });
      }
      async() {
        if (this.error) return Promise.reject(this.error);
        if (this.processed) return Promise.resolve(this.result);
        if (!this.processing) {
          this.processing = this.runAsync();
        }
        return this.processing;
      }
      catch(onRejected) {
        return this.async().catch(onRejected);
      }
      finally(onFinally) {
        return this.async().then(onFinally, onFinally);
      }
      getAsyncError() {
        throw new Error("Use process(css).then(cb) to work with async plugins");
      }
      handleError(error, node) {
        let plugin2 = this.result.lastPlugin;
        try {
          if (node) node.addToError(error);
          this.error = error;
          if (error.name === "CssSyntaxError" && !error.plugin) {
            error.plugin = plugin2.postcssPlugin;
            error.setMessage();
          } else if (plugin2.postcssVersion) {
            if (process.env.NODE_ENV !== "production") {
              let pluginName = plugin2.postcssPlugin;
              let pluginVer = plugin2.postcssVersion;
              let runtimeVer = this.result.processor.version;
              let a = pluginVer.split(".");
              let b = runtimeVer.split(".");
              if (a[0] !== b[0] || parseInt(a[1]) > parseInt(b[1])) {
                console.error(
                  "Unknown error from PostCSS plugin. Your current PostCSS version is " + runtimeVer + ", but " + pluginName + " uses " + pluginVer + ". Perhaps this is the source of the error below."
                );
              }
            }
          }
        } catch (err) {
          if (console && console.error) console.error(err);
        }
        return error;
      }
      prepareVisitors() {
        this.listeners = {};
        let add2 = (plugin2, type, cb) => {
          if (!this.listeners[type]) this.listeners[type] = [];
          this.listeners[type].push([plugin2, cb]);
        };
        for (let plugin2 of this.plugins) {
          if (typeof plugin2 === "object") {
            for (let event in plugin2) {
              if (!PLUGIN_PROPS[event] && /^[A-Z]/.test(event)) {
                throw new Error(
                  `Unknown event ${event} in ${plugin2.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`
                );
              }
              if (!NOT_VISITORS[event]) {
                if (typeof plugin2[event] === "object") {
                  for (let filter in plugin2[event]) {
                    if (filter === "*") {
                      add2(plugin2, event, plugin2[event][filter]);
                    } else {
                      add2(
                        plugin2,
                        event + "-" + filter.toLowerCase(),
                        plugin2[event][filter]
                      );
                    }
                  }
                } else if (typeof plugin2[event] === "function") {
                  add2(plugin2, event, plugin2[event]);
                }
              }
            }
          }
        }
        this.hasListener = Object.keys(this.listeners).length > 0;
      }
      async runAsync() {
        this.plugin = 0;
        for (let i = 0; i < this.plugins.length; i++) {
          let plugin2 = this.plugins[i];
          let promise = this.runOnRoot(plugin2);
          if (isPromise(promise)) {
            try {
              await promise;
            } catch (error) {
              throw this.handleError(error);
            }
          }
        }
        this.prepareVisitors();
        if (this.hasListener) {
          let root2 = this.result.root;
          while (!root2[isClean]) {
            root2[isClean] = true;
            let stack = [toStack(root2)];
            while (stack.length > 0) {
              let promise = this.visitTick(stack);
              if (isPromise(promise)) {
                try {
                  await promise;
                } catch (e) {
                  let node = stack[stack.length - 1].node;
                  throw this.handleError(e, node);
                }
              }
            }
          }
          if (this.listeners.OnceExit) {
            for (let [plugin2, visitor] of this.listeners.OnceExit) {
              this.result.lastPlugin = plugin2;
              try {
                if (root2.type === "document") {
                  let roots = root2.nodes.map(
                    (subRoot) => visitor(subRoot, this.helpers)
                  );
                  await Promise.all(roots);
                } else {
                  await visitor(root2, this.helpers);
                }
              } catch (e) {
                throw this.handleError(e);
              }
            }
          }
        }
        this.processed = true;
        return this.stringify();
      }
      runOnRoot(plugin2) {
        this.result.lastPlugin = plugin2;
        try {
          if (typeof plugin2 === "object" && plugin2.Once) {
            if (this.result.root.type === "document") {
              let roots = this.result.root.nodes.map(
                (root2) => plugin2.Once(root2, this.helpers)
              );
              if (isPromise(roots[0])) {
                return Promise.all(roots);
              }
              return roots;
            }
            return plugin2.Once(this.result.root, this.helpers);
          } else if (typeof plugin2 === "function") {
            return plugin2(this.result.root, this.result);
          }
        } catch (error) {
          throw this.handleError(error);
        }
      }
      stringify() {
        if (this.error) throw this.error;
        if (this.stringified) return this.result;
        this.stringified = true;
        this.sync();
        let opts = this.result.opts;
        let str = stringify2;
        if (opts.syntax) str = opts.syntax.stringify;
        if (opts.stringifier) str = opts.stringifier;
        if (str.stringify) str = str.stringify;
        let rootSource = this.result.root.source;
        if (opts.map === void 0 && !(rootSource && rootSource.input && rootSource.input.map)) {
          let result = "";
          str(this.result.root, (i) => {
            result += i;
          });
          this.result.css = result;
          return this.result;
        }
        let map = new MapGenerator(str, this.result.root, this.result.opts);
        let data = map.generate();
        this.result.css = data[0];
        this.result.map = data[1];
        return this.result;
      }
      sync() {
        if (this.error) throw this.error;
        if (this.processed) return this.result;
        this.processed = true;
        if (this.processing) {
          throw this.getAsyncError();
        }
        for (let plugin2 of this.plugins) {
          let promise = this.runOnRoot(plugin2);
          if (isPromise(promise)) {
            throw this.getAsyncError();
          }
        }
        this.prepareVisitors();
        if (this.hasListener) {
          let root2 = this.result.root;
          while (!root2[isClean]) {
            root2[isClean] = true;
            this.walkSync(root2);
          }
          if (this.listeners.OnceExit) {
            if (root2.type === "document") {
              for (let subRoot of root2.nodes) {
                this.visitSync(this.listeners.OnceExit, subRoot);
              }
            } else {
              this.visitSync(this.listeners.OnceExit, root2);
            }
          }
        }
        return this.result;
      }
      then(onFulfilled, onRejected) {
        if (process.env.NODE_ENV !== "production") {
          if (!("from" in this.opts)) {
            warnOnce(
              "Without `from` option PostCSS could generate wrong source map and will not find Browserslist config. Set it to CSS file path or to `undefined` to prevent this warning."
            );
          }
        }
        return this.async().then(onFulfilled, onRejected);
      }
      toString() {
        return this.css;
      }
      visitSync(visitors, node) {
        for (let [plugin2, visitor] of visitors) {
          this.result.lastPlugin = plugin2;
          let promise;
          try {
            promise = visitor(node, this.helpers);
          } catch (e) {
            throw this.handleError(e, node.proxyOf);
          }
          if (node.type !== "root" && node.type !== "document" && !node.parent) {
            return true;
          }
          if (isPromise(promise)) {
            throw this.getAsyncError();
          }
        }
      }
      visitTick(stack) {
        let visit2 = stack[stack.length - 1];
        let { node, visitors } = visit2;
        if (node.type !== "root" && node.type !== "document" && !node.parent) {
          stack.pop();
          return;
        }
        if (visitors.length > 0 && visit2.visitorIndex < visitors.length) {
          let [plugin2, visitor] = visitors[visit2.visitorIndex];
          visit2.visitorIndex += 1;
          if (visit2.visitorIndex === visitors.length) {
            visit2.visitors = [];
            visit2.visitorIndex = 0;
          }
          this.result.lastPlugin = plugin2;
          try {
            return visitor(node.toProxy(), this.helpers);
          } catch (e) {
            throw this.handleError(e, node);
          }
        }
        if (visit2.iterator !== 0) {
          let iterator = visit2.iterator;
          if (visit2.descending) {
            visit2.descending = false;
            node.indexes[iterator] += 1;
          }
          let child;
          while (child = node.nodes[node.indexes[iterator]]) {
            if (!child[isClean]) {
              child[isClean] = true;
              visit2.descending = true;
              stack.push(toStack(child));
              return;
            }
            node.indexes[iterator] += 1;
          }
          visit2.iterator = 0;
          delete node.indexes[iterator];
        }
        let events = visit2.events;
        while (visit2.eventIndex < events.length) {
          let event = events[visit2.eventIndex];
          visit2.eventIndex += 1;
          if (event === CHILDREN) {
            if (node.nodes && node.nodes.length) {
              node[isClean] = true;
              visit2.iterator = node.getIterator();
            }
            return;
          } else if (this.listeners[event]) {
            visit2.visitors = this.listeners[event];
            return;
          }
        }
        stack.pop();
      }
      walkSync(node) {
        node[isClean] = true;
        let stack = [{ eventIndex: 0, events: getEvents(node), iterator: 0, node }];
        while (stack.length > 0) {
          let visit2 = stack[stack.length - 1];
          let visitNode = visit2.node;
          if (visit2.iterator !== 0) {
            let iterator = visit2.iterator;
            if (visit2.descending) {
              visit2.descending = false;
              visitNode.indexes[iterator] += 1;
            }
            let child;
            let descended = false;
            while (child = visitNode.nodes[visitNode.indexes[iterator]]) {
              if (!child[isClean]) {
                child[isClean] = true;
                visit2.descending = true;
                stack.push({
                  eventIndex: 0,
                  events: getEvents(child),
                  iterator: 0,
                  node: child
                });
                descended = true;
                break;
              }
              visitNode.indexes[iterator] += 1;
            }
            if (descended) continue;
            visit2.iterator = 0;
            delete visitNode.indexes[iterator];
          }
          if (visit2.eventIndex < visit2.events.length) {
            let event = visit2.events[visit2.eventIndex];
            visit2.eventIndex += 1;
            if (event === CHILDREN) {
              if (visitNode.nodes && visitNode.nodes.length) {
                visit2.iterator = visitNode.getIterator();
              }
            } else {
              let visitors = this.listeners[event];
              if (visitors) {
                if (this.visitSync(visitors, visitNode.toProxy())) stack.pop();
              }
            }
            continue;
          }
          stack.pop();
        }
      }
      warnings() {
        return this.sync().warnings();
      }
    };
    LazyResult.registerPostcss = (dependant) => {
      postcss2 = dependant;
    };
    module2.exports = LazyResult;
    LazyResult.default = LazyResult;
    Root2.registerLazyResult(LazyResult);
    Document2.registerLazyResult(LazyResult);
  }
});

// node_modules/postcss/lib/no-work-result.js
var require_no_work_result = __commonJS({
  "node_modules/postcss/lib/no-work-result.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var MapGenerator = require_map_generator();
    var parse4 = require_parse();
    var Result2 = require_result();
    var stringify2 = require_stringify();
    var warnOnce = require_warn_once();
    var NoWorkResult = class {
      get content() {
        return this.result.css;
      }
      get css() {
        return this.result.css;
      }
      get map() {
        return this.result.map;
      }
      get messages() {
        return [];
      }
      get opts() {
        return this.result.opts;
      }
      get processor() {
        return this.result.processor;
      }
      get root() {
        if (this._root) {
          return this._root;
        }
        let root2;
        let parser = parse4;
        try {
          root2 = parser(this._css, this._opts);
        } catch (error) {
          this.error = error;
        }
        if (this.error) {
          throw this.error;
        } else {
          this._root = root2;
          return root2;
        }
      }
      get [Symbol.toStringTag]() {
        return "NoWorkResult";
      }
      constructor(processor, css, opts) {
        css = css.toString();
        this.stringified = false;
        this._processor = processor;
        this._css = css;
        this._opts = opts;
        this._map = void 0;
        let str = stringify2;
        this.result = new Result2(this._processor, void 0, this._opts);
        this.result.css = css;
        let self = this;
        Object.defineProperty(this.result, "root", {
          get() {
            return self.root;
          }
        });
        let map = new MapGenerator(str, void 0, this._opts, css);
        if (map.isMap()) {
          let [generatedCSS, generatedMap] = map.generate();
          if (generatedCSS) {
            this.result.css = generatedCSS;
          }
          if (generatedMap) {
            this.result.map = generatedMap;
          }
        } else {
          map.clearAnnotation();
          this.result.css = map.css;
        }
      }
      async() {
        if (this.error) return Promise.reject(this.error);
        return Promise.resolve(this.result);
      }
      catch(onRejected) {
        return this.async().catch(onRejected);
      }
      finally(onFinally) {
        return this.async().then(onFinally, onFinally);
      }
      sync() {
        if (this.error) throw this.error;
        return this.result;
      }
      then(onFulfilled, onRejected) {
        if (process.env.NODE_ENV !== "production") {
          if (!("from" in this._opts)) {
            warnOnce(
              "Without `from` option PostCSS could generate wrong source map and will not find Browserslist config. Set it to CSS file path or to `undefined` to prevent this warning."
            );
          }
        }
        return this.async().then(onFulfilled, onRejected);
      }
      toString() {
        return this._css;
      }
      warnings() {
        return [];
      }
    };
    module2.exports = NoWorkResult;
    NoWorkResult.default = NoWorkResult;
  }
});

// node_modules/postcss/lib/processor.js
var require_processor = __commonJS({
  "node_modules/postcss/lib/processor.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var Document2 = require_document();
    var LazyResult = require_lazy_result();
    var NoWorkResult = require_no_work_result();
    var Root2 = require_root();
    var Processor2 = class {
      constructor(plugins = []) {
        this.version = "8.5.31";
        this.plugins = this.normalize(plugins);
      }
      normalize(plugins) {
        let normalized = [];
        for (let i of plugins) {
          if (i.postcss === true) {
            i = i();
          } else if (i.postcss) {
            i = i.postcss;
          }
          if (typeof i === "object" && Array.isArray(i.plugins)) {
            normalized = normalized.concat(i.plugins);
          } else if (typeof i === "object" && i.postcssPlugin) {
            normalized.push(i);
          } else if (typeof i === "function") {
            normalized.push(i);
          } else if (typeof i === "object" && (i.parse || i.stringify)) {
            if (process.env.NODE_ENV !== "production") {
              throw new Error(
                "PostCSS syntaxes cannot be used as plugins. Instead, please use one of the syntax/parser/stringifier options as outlined in your PostCSS runner documentation."
              );
            }
          } else {
            throw new Error(i + " is not a PostCSS plugin");
          }
        }
        return normalized;
      }
      process(css, opts = {}) {
        if (!this.plugins.length && !opts.parser && !opts.stringifier && !opts.syntax) {
          return new NoWorkResult(this, css, opts);
        } else {
          return new LazyResult(this, css, opts);
        }
      }
      use(plugin2) {
        this.plugins = this.plugins.concat(this.normalize([plugin2]));
        return this;
      }
    };
    module2.exports = Processor2;
    Processor2.default = Processor2;
    Root2.registerProcessor(Processor2);
    Document2.registerProcessor(Processor2);
  }
});

// node_modules/postcss/lib/postcss.js
var require_postcss = __commonJS({
  "node_modules/postcss/lib/postcss.js"(exports2, module2) {
    "use strict";
    init_define_AI_KIT_FILES();
    var AtRule2 = require_at_rule();
    var Comment2 = require_comment();
    var Container2 = require_container();
    var CssSyntaxError2 = require_css_syntax_error();
    var Declaration2 = require_declaration();
    var Document2 = require_document();
    var fromJSON2 = require_fromJSON();
    var Input2 = require_input();
    var LazyResult = require_lazy_result();
    var list2 = require_list();
    var Node2 = require_node();
    var parse4 = require_parse();
    var Processor2 = require_processor();
    var Result2 = require_result();
    var Root2 = require_root();
    var Rule2 = require_rule();
    var stringify2 = require_stringify();
    var Warning2 = require_warning();
    function postcss2(...plugins) {
      if (plugins.length === 1 && Array.isArray(plugins[0])) {
        plugins = plugins[0];
      }
      return new Processor2(plugins);
    }
    postcss2.plugin = function plugin2(name, initializer) {
      let warningPrinted = false;
      function creator(...args) {
        if (console && console.warn && !warningPrinted) {
          warningPrinted = true;
          console.warn(
            name + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"
          );
          if (process.env.LANG && process.env.LANG.startsWith("zh")) {
            console.warn(
              name + ": \u91CC\u9762 postcss.plugin \u88AB\u5F03\u7528. \u8FC1\u79FB\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"
            );
          }
        }
        let transformer = initializer(...args);
        transformer.postcssPlugin = name;
        transformer.postcssVersion = new Processor2().version;
        return transformer;
      }
      let cache;
      Object.defineProperty(creator, "postcss", {
        get() {
          if (!cache) cache = creator();
          return cache;
        }
      });
      creator.process = function(css, processOpts, pluginOpts) {
        return postcss2([creator(pluginOpts)]).process(css, processOpts);
      };
      return creator;
    };
    postcss2.stringify = stringify2;
    postcss2.parse = parse4;
    postcss2.fromJSON = fromJSON2;
    postcss2.list = list2;
    postcss2.comment = (defaults) => new Comment2(defaults);
    postcss2.atRule = (defaults) => new AtRule2(defaults);
    postcss2.decl = (defaults) => new Declaration2(defaults);
    postcss2.rule = (defaults) => new Rule2(defaults);
    postcss2.root = (defaults) => new Root2(defaults);
    postcss2.document = (defaults) => new Document2(defaults);
    postcss2.CssSyntaxError = CssSyntaxError2;
    postcss2.Declaration = Declaration2;
    postcss2.Container = Container2;
    postcss2.Processor = Processor2;
    postcss2.Document = Document2;
    postcss2.Comment = Comment2;
    postcss2.Warning = Warning2;
    postcss2.AtRule = AtRule2;
    postcss2.Result = Result2;
    postcss2.Input = Input2;
    postcss2.Rule = Rule2;
    postcss2.Root = Root2;
    postcss2.Node = Node2;
    LazyResult.registerPostcss(postcss2);
    module2.exports = postcss2;
    postcss2.default = postcss2;
  }
});

// cli/src/index.ts
init_define_AI_KIT_FILES();

// cli/src/commands/init.ts
init_define_AI_KIT_FILES();
var import_node_fs5 = __toESM(require("node:fs"));
var import_node_path5 = __toESM(require("node:path"));

// node_modules/@clack/prompts/dist/index.mjs
init_define_AI_KIT_FILES();

// node_modules/@clack/core/dist/index.mjs
init_define_AI_KIT_FILES();
var import_node_util = require("node:util");
var import_node_process = require("node:process");
var _ = __toESM(require("node:readline"), 1);
var import_node_readline = __toESM(require("node:readline"), 1);

// node_modules/fast-wrap-ansi/lib/main.js
init_define_AI_KIT_FILES();

// node_modules/fast-string-width/dist/index.js
init_define_AI_KIT_FILES();

// node_modules/fast-string-truncated-width/dist/index.js
init_define_AI_KIT_FILES();

// node_modules/fast-string-truncated-width/dist/utils.js
init_define_AI_KIT_FILES();
var isAmbiguous = (x) => {
  return x === 161 || x === 164 || x === 167 || x === 168 || x === 170 || x === 173 || x === 174 || x >= 176 && x <= 180 || x >= 182 && x <= 186 || x >= 188 && x <= 191 || x === 198 || x === 208 || x === 215 || x === 216 || x >= 222 && x <= 225 || x === 230 || x >= 232 && x <= 234 || x === 236 || x === 237 || x === 240 || x === 242 || x === 243 || x >= 247 && x <= 250 || x === 252 || x === 254 || x === 257 || x === 273 || x === 275 || x === 283 || x === 294 || x === 295 || x === 299 || x >= 305 && x <= 307 || x === 312 || x >= 319 && x <= 322 || x === 324 || x >= 328 && x <= 331 || x === 333 || x === 338 || x === 339 || x === 358 || x === 359 || x === 363 || x === 462 || x === 464 || x === 466 || x === 468 || x === 470 || x === 472 || x === 474 || x === 476 || x === 593 || x === 609 || x === 708 || x === 711 || x >= 713 && x <= 715 || x === 717 || x === 720 || x >= 728 && x <= 731 || x === 733 || x === 735 || x >= 768 && x <= 879 || x >= 913 && x <= 929 || x >= 931 && x <= 937 || x >= 945 && x <= 961 || x >= 963 && x <= 969 || x === 1025 || x >= 1040 && x <= 1103 || x === 1105 || x === 8208 || x >= 8211 && x <= 8214 || x === 8216 || x === 8217 || x === 8220 || x === 8221 || x >= 8224 && x <= 8226 || x >= 8228 && x <= 8231 || x === 8240 || x === 8242 || x === 8243 || x === 8245 || x === 8251 || x === 8254 || x === 8308 || x === 8319 || x >= 8321 && x <= 8324 || x === 8364 || x === 8451 || x === 8453 || x === 8457 || x === 8467 || x === 8470 || x === 8481 || x === 8482 || x === 8486 || x === 8491 || x === 8531 || x === 8532 || x >= 8539 && x <= 8542 || x >= 8544 && x <= 8555 || x >= 8560 && x <= 8569 || x === 8585 || x >= 8592 && x <= 8601 || x === 8632 || x === 8633 || x === 8658 || x === 8660 || x === 8679 || x === 8704 || x === 8706 || x === 8707 || x === 8711 || x === 8712 || x === 8715 || x === 8719 || x === 8721 || x === 8725 || x === 8730 || x >= 8733 && x <= 8736 || x === 8739 || x === 8741 || x >= 8743 && x <= 8748 || x === 8750 || x >= 8756 && x <= 8759 || x === 8764 || x === 8765 || x === 8776 || x === 8780 || x === 8786 || x === 8800 || x === 8801 || x >= 8804 && x <= 8807 || x === 8810 || x === 8811 || x === 8814 || x === 8815 || x === 8834 || x === 8835 || x === 8838 || x === 8839 || x === 8853 || x === 8857 || x === 8869 || x === 8895 || x === 8978 || x >= 9312 && x <= 9449 || x >= 9451 && x <= 9547 || x >= 9552 && x <= 9587 || x >= 9600 && x <= 9615 || x >= 9618 && x <= 9621 || x === 9632 || x === 9633 || x >= 9635 && x <= 9641 || x === 9650 || x === 9651 || x === 9654 || x === 9655 || x === 9660 || x === 9661 || x === 9664 || x === 9665 || x >= 9670 && x <= 9672 || x === 9675 || x >= 9678 && x <= 9681 || x >= 9698 && x <= 9701 || x === 9711 || x === 9733 || x === 9734 || x === 9737 || x === 9742 || x === 9743 || x === 9756 || x === 9758 || x === 9792 || x === 9794 || x === 9824 || x === 9825 || x >= 9827 && x <= 9829 || x >= 9831 && x <= 9834 || x === 9836 || x === 9837 || x === 9839 || x === 9886 || x === 9887 || x === 9919 || x >= 9926 && x <= 9933 || x >= 9935 && x <= 9939 || x >= 9941 && x <= 9953 || x === 9955 || x === 9960 || x === 9961 || x >= 9963 && x <= 9969 || x === 9972 || x >= 9974 && x <= 9977 || x === 9979 || x === 9980 || x === 9982 || x === 9983 || x === 10045 || x >= 10102 && x <= 10111 || x >= 11094 && x <= 11097 || x >= 12872 && x <= 12879 || x >= 57344 && x <= 63743 || x >= 65024 && x <= 65039 || x === 65533 || x >= 127232 && x <= 127242 || x >= 127248 && x <= 127277 || x >= 127280 && x <= 127337 || x >= 127344 && x <= 127373 || x === 127375 || x === 127376 || x >= 127387 && x <= 127404 || x >= 917760 && x <= 917999 || x >= 983040 && x <= 1048573 || x >= 1048576 && x <= 1114109;
};
var isFullWidth = (x) => {
  return x === 12288 || x >= 65281 && x <= 65376 || x >= 65504 && x <= 65510;
};
var isWide = (x) => {
  return x >= 4352 && x <= 4447 || x === 8986 || x === 8987 || x === 9001 || x === 9002 || x >= 9193 && x <= 9196 || x === 9200 || x === 9203 || x === 9725 || x === 9726 || x === 9748 || x === 9749 || x >= 9800 && x <= 9811 || x === 9855 || x === 9875 || x === 9889 || x === 9898 || x === 9899 || x === 9917 || x === 9918 || x === 9924 || x === 9925 || x === 9934 || x === 9940 || x === 9962 || x === 9970 || x === 9971 || x === 9973 || x === 9978 || x === 9981 || x === 9989 || x === 9994 || x === 9995 || x === 10024 || x === 10060 || x === 10062 || x >= 10067 && x <= 10069 || x === 10071 || x >= 10133 && x <= 10135 || x === 10160 || x === 10175 || x === 11035 || x === 11036 || x === 11088 || x === 11093 || x >= 11904 && x <= 11929 || x >= 11931 && x <= 12019 || x >= 12032 && x <= 12245 || x >= 12272 && x <= 12287 || x >= 12289 && x <= 12350 || x >= 12353 && x <= 12438 || x >= 12441 && x <= 12543 || x >= 12549 && x <= 12591 || x >= 12593 && x <= 12686 || x >= 12688 && x <= 12771 || x >= 12783 && x <= 12830 || x >= 12832 && x <= 12871 || x >= 12880 && x <= 19903 || x >= 19968 && x <= 42124 || x >= 42128 && x <= 42182 || x >= 43360 && x <= 43388 || x >= 44032 && x <= 55203 || x >= 63744 && x <= 64255 || x >= 65040 && x <= 65049 || x >= 65072 && x <= 65106 || x >= 65108 && x <= 65126 || x >= 65128 && x <= 65131 || x >= 94176 && x <= 94180 || x === 94192 || x === 94193 || x >= 94208 && x <= 100343 || x >= 100352 && x <= 101589 || x >= 101632 && x <= 101640 || x >= 110576 && x <= 110579 || x >= 110581 && x <= 110587 || x === 110589 || x === 110590 || x >= 110592 && x <= 110882 || x === 110898 || x >= 110928 && x <= 110930 || x === 110933 || x >= 110948 && x <= 110951 || x >= 110960 && x <= 111355 || x === 126980 || x === 127183 || x === 127374 || x >= 127377 && x <= 127386 || x >= 127488 && x <= 127490 || x >= 127504 && x <= 127547 || x >= 127552 && x <= 127560 || x === 127568 || x === 127569 || x >= 127584 && x <= 127589 || x >= 127744 && x <= 127776 || x >= 127789 && x <= 127797 || x >= 127799 && x <= 127868 || x >= 127870 && x <= 127891 || x >= 127904 && x <= 127946 || x >= 127951 && x <= 127955 || x >= 127968 && x <= 127984 || x === 127988 || x >= 127992 && x <= 128062 || x === 128064 || x >= 128066 && x <= 128252 || x >= 128255 && x <= 128317 || x >= 128331 && x <= 128334 || x >= 128336 && x <= 128359 || x === 128378 || x === 128405 || x === 128406 || x === 128420 || x >= 128507 && x <= 128591 || x >= 128640 && x <= 128709 || x === 128716 || x >= 128720 && x <= 128722 || x >= 128725 && x <= 128727 || x >= 128732 && x <= 128735 || x === 128747 || x === 128748 || x >= 128756 && x <= 128764 || x >= 128992 && x <= 129003 || x === 129008 || x >= 129292 && x <= 129338 || x >= 129340 && x <= 129349 || x >= 129351 && x <= 129535 || x >= 129648 && x <= 129660 || x >= 129664 && x <= 129672 || x >= 129680 && x <= 129725 || x >= 129727 && x <= 129733 || x >= 129742 && x <= 129755 || x >= 129760 && x <= 129768 || x >= 129776 && x <= 129784 || x >= 131072 && x <= 196605 || x >= 196608 && x <= 262141;
};

// node_modules/fast-string-truncated-width/dist/index.js
var ANSI_RE = /[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/y;
var CONTROL_RE = /[\x00-\x08\x0A-\x1F\x7F-\x9F]{1,1000}/y;
var TAB_RE = /\t{1,1000}/y;
var EMOJI_RE = new RegExp("[\\u{1F1E6}-\\u{1F1FF}]{2}|\\u{1F3F4}[\\u{E0061}-\\u{E007A}]{2}[\\u{E0030}-\\u{E0039}\\u{E0061}-\\u{E007A}]{1,3}\\u{E007F}|(?:\\p{Emoji}\\uFE0F\\u20E3?|\\p{Emoji_Modifier_Base}\\p{Emoji_Modifier}?|\\p{Emoji_Presentation})(?:\\u200D(?:\\p{Emoji_Modifier_Base}\\p{Emoji_Modifier}?|\\p{Emoji_Presentation}|\\p{Emoji}\\uFE0F\\u20E3?))*", "yu");
var LATIN_RE = /(?:[\x20-\x7E\xA0-\xFF](?!\uFE0F)){1,1000}/y;
var MODIFIER_RE = new RegExp("\\p{M}+", "gu");
var NO_TRUNCATION = { limit: Infinity, ellipsis: "" };
var getStringTruncatedWidth = (input, truncationOptions = {}, widthOptions = {}) => {
  const LIMIT = truncationOptions.limit ?? Infinity;
  const ELLIPSIS = truncationOptions.ellipsis ?? "";
  const ELLIPSIS_WIDTH = truncationOptions?.ellipsisWidth ?? (ELLIPSIS ? getStringTruncatedWidth(ELLIPSIS, NO_TRUNCATION, widthOptions).width : 0);
  const ANSI_WIDTH = widthOptions.ansiWidth ?? 0;
  const CONTROL_WIDTH = widthOptions.controlWidth ?? 0;
  const TAB_WIDTH = widthOptions.tabWidth ?? 8;
  const AMBIGUOUS_WIDTH = widthOptions.ambiguousWidth ?? 1;
  const EMOJI_WIDTH = widthOptions.emojiWidth ?? 2;
  const FULL_WIDTH_WIDTH = widthOptions.fullWidthWidth ?? 2;
  const REGULAR_WIDTH = widthOptions.regularWidth ?? 1;
  const WIDE_WIDTH = widthOptions.wideWidth ?? 2;
  let indexPrev = 0;
  let index = 0;
  let length = input.length;
  let lengthExtra = 0;
  let truncationEnabled = false;
  let truncationIndex = length;
  let truncationLimit = Math.max(0, LIMIT - ELLIPSIS_WIDTH);
  let unmatchedStart = 0;
  let unmatchedEnd = 0;
  let width = 0;
  let widthExtra = 0;
  outer: while (true) {
    if (unmatchedEnd > unmatchedStart || index >= length && index > indexPrev) {
      const unmatched = input.slice(unmatchedStart, unmatchedEnd) || input.slice(indexPrev, index);
      lengthExtra = 0;
      for (const char of unmatched.replaceAll(MODIFIER_RE, "")) {
        const codePoint = char.codePointAt(0) || 0;
        if (isFullWidth(codePoint)) {
          widthExtra = FULL_WIDTH_WIDTH;
        } else if (isWide(codePoint)) {
          widthExtra = WIDE_WIDTH;
        } else if (AMBIGUOUS_WIDTH !== REGULAR_WIDTH && isAmbiguous(codePoint)) {
          widthExtra = AMBIGUOUS_WIDTH;
        } else {
          widthExtra = REGULAR_WIDTH;
        }
        if (width + widthExtra > truncationLimit) {
          truncationIndex = Math.min(truncationIndex, Math.max(unmatchedStart, indexPrev) + lengthExtra);
        }
        if (width + widthExtra > LIMIT) {
          truncationEnabled = true;
          break outer;
        }
        lengthExtra += char.length;
        width += widthExtra;
      }
      unmatchedStart = unmatchedEnd = 0;
    }
    if (index >= length)
      break;
    LATIN_RE.lastIndex = index;
    if (LATIN_RE.test(input)) {
      lengthExtra = LATIN_RE.lastIndex - index;
      widthExtra = lengthExtra * REGULAR_WIDTH;
      if (width + widthExtra > truncationLimit) {
        truncationIndex = Math.min(truncationIndex, index + Math.floor((truncationLimit - width) / REGULAR_WIDTH));
      }
      if (width + widthExtra > LIMIT) {
        truncationEnabled = true;
        break;
      }
      width += widthExtra;
      unmatchedStart = indexPrev;
      unmatchedEnd = index;
      index = indexPrev = LATIN_RE.lastIndex;
      continue;
    }
    ANSI_RE.lastIndex = index;
    if (ANSI_RE.test(input)) {
      if (width + ANSI_WIDTH > truncationLimit) {
        truncationIndex = Math.min(truncationIndex, index);
      }
      if (width + ANSI_WIDTH > LIMIT) {
        truncationEnabled = true;
        break;
      }
      width += ANSI_WIDTH;
      unmatchedStart = indexPrev;
      unmatchedEnd = index;
      index = indexPrev = ANSI_RE.lastIndex;
      continue;
    }
    CONTROL_RE.lastIndex = index;
    if (CONTROL_RE.test(input)) {
      lengthExtra = CONTROL_RE.lastIndex - index;
      widthExtra = lengthExtra * CONTROL_WIDTH;
      if (width + widthExtra > truncationLimit) {
        truncationIndex = Math.min(truncationIndex, index + Math.floor((truncationLimit - width) / CONTROL_WIDTH));
      }
      if (width + widthExtra > LIMIT) {
        truncationEnabled = true;
        break;
      }
      width += widthExtra;
      unmatchedStart = indexPrev;
      unmatchedEnd = index;
      index = indexPrev = CONTROL_RE.lastIndex;
      continue;
    }
    TAB_RE.lastIndex = index;
    if (TAB_RE.test(input)) {
      lengthExtra = TAB_RE.lastIndex - index;
      widthExtra = lengthExtra * TAB_WIDTH;
      if (width + widthExtra > truncationLimit) {
        truncationIndex = Math.min(truncationIndex, index + Math.floor((truncationLimit - width) / TAB_WIDTH));
      }
      if (width + widthExtra > LIMIT) {
        truncationEnabled = true;
        break;
      }
      width += widthExtra;
      unmatchedStart = indexPrev;
      unmatchedEnd = index;
      index = indexPrev = TAB_RE.lastIndex;
      continue;
    }
    EMOJI_RE.lastIndex = index;
    if (EMOJI_RE.test(input)) {
      if (width + EMOJI_WIDTH > truncationLimit) {
        truncationIndex = Math.min(truncationIndex, index);
      }
      if (width + EMOJI_WIDTH > LIMIT) {
        truncationEnabled = true;
        break;
      }
      width += EMOJI_WIDTH;
      unmatchedStart = indexPrev;
      unmatchedEnd = index;
      index = indexPrev = EMOJI_RE.lastIndex;
      continue;
    }
    index += 1;
  }
  return {
    width: truncationEnabled ? truncationLimit : width,
    index: truncationEnabled ? truncationIndex : length,
    truncated: truncationEnabled,
    ellipsed: truncationEnabled && LIMIT >= ELLIPSIS_WIDTH
  };
};
var dist_default = getStringTruncatedWidth;

// node_modules/fast-string-width/dist/index.js
var NO_TRUNCATION2 = {
  limit: Infinity,
  ellipsis: "",
  ellipsisWidth: 0
};
var fastStringWidth = (input, options = {}) => {
  return dist_default(input, NO_TRUNCATION2, options).width;
};
var dist_default2 = fastStringWidth;

// node_modules/fast-wrap-ansi/lib/main.js
var ESC = "\x1B";
var CSI = "\x9B";
var END_CODE = 39;
var ANSI_ESCAPE_BELL = "\x07";
var ANSI_CSI = "[";
var ANSI_OSC = "]";
var ANSI_SGR_TERMINATOR = "m";
var ANSI_ESCAPE_LINK = `${ANSI_OSC}8;;`;
var GROUP_REGEX = new RegExp(`(?:\\${ANSI_CSI}(?<code>\\d+)m|\\${ANSI_ESCAPE_LINK}(?<uri>.*)${ANSI_ESCAPE_BELL})`, "y");
var getClosingCode = (openingCode) => {
  if (openingCode >= 30 && openingCode <= 37)
    return 39;
  if (openingCode >= 90 && openingCode <= 97)
    return 39;
  if (openingCode >= 40 && openingCode <= 47)
    return 49;
  if (openingCode >= 100 && openingCode <= 107)
    return 49;
  if (openingCode === 1 || openingCode === 2)
    return 22;
  if (openingCode === 3)
    return 23;
  if (openingCode === 4)
    return 24;
  if (openingCode === 7)
    return 27;
  if (openingCode === 8)
    return 28;
  if (openingCode === 9)
    return 29;
  if (openingCode === 0)
    return 0;
  return void 0;
};
var wrapAnsiCode = (code) => `${ESC}${ANSI_CSI}${code}${ANSI_SGR_TERMINATOR}`;
var wrapAnsiHyperlink = (url) => `${ESC}${ANSI_ESCAPE_LINK}${url}${ANSI_ESCAPE_BELL}`;
var wrapWord = (rows, word, columns) => {
  const characters = word[Symbol.iterator]();
  let isInsideEscape = false;
  let isInsideLinkEscape = false;
  let lastRow = rows.at(-1);
  let visible = lastRow === void 0 ? 0 : dist_default2(lastRow);
  let currentCharacter = characters.next();
  let nextCharacter = characters.next();
  let rawCharacterIndex = 0;
  while (!currentCharacter.done) {
    const character = currentCharacter.value;
    const characterLength = dist_default2(character);
    if (visible + characterLength <= columns) {
      rows[rows.length - 1] += character;
    } else {
      rows.push(character);
      visible = 0;
    }
    if (character === ESC || character === CSI) {
      isInsideEscape = true;
      isInsideLinkEscape = word.startsWith(ANSI_ESCAPE_LINK, rawCharacterIndex + 1);
    }
    if (isInsideEscape) {
      if (isInsideLinkEscape) {
        if (character === ANSI_ESCAPE_BELL) {
          isInsideEscape = false;
          isInsideLinkEscape = false;
        }
      } else if (character === ANSI_SGR_TERMINATOR) {
        isInsideEscape = false;
      }
    } else {
      visible += characterLength;
      if (visible === columns && !nextCharacter.done) {
        rows.push("");
        visible = 0;
      }
    }
    currentCharacter = nextCharacter;
    nextCharacter = characters.next();
    rawCharacterIndex += character.length;
  }
  lastRow = rows.at(-1);
  if (!visible && lastRow !== void 0 && lastRow.length && rows.length > 1) {
    rows[rows.length - 2] += rows.pop();
  }
};
var stringVisibleTrimSpacesRight = (string) => {
  const words = string.split(" ");
  let last = words.length;
  while (last) {
    if (dist_default2(words[last - 1])) {
      break;
    }
    last--;
  }
  if (last === words.length) {
    return string;
  }
  return words.slice(0, last).join(" ") + words.slice(last).join("");
};
var exec = (string, columns, options = {}) => {
  if (options.trim !== false && string.trim() === "") {
    return "";
  }
  let returnValue = "";
  let escapeCode;
  let escapeUrl;
  const words = string.split(" ");
  let rows = [""];
  let rowLength = 0;
  for (let index = 0; index < words.length; index++) {
    const word = words[index];
    if (options.trim !== false) {
      const row = rows.at(-1) ?? "";
      const trimmed = row.trimStart();
      if (row.length !== trimmed.length) {
        rows[rows.length - 1] = trimmed;
        rowLength = dist_default2(trimmed);
      }
    }
    if (index !== 0) {
      if (rowLength >= columns && (options.wordWrap === false || options.trim === false)) {
        rows.push("");
        rowLength = 0;
      }
      if (rowLength || options.trim === false) {
        rows[rows.length - 1] += " ";
        rowLength++;
      }
    }
    const wordLength = dist_default2(word);
    if (options.hard && wordLength > columns) {
      const remainingColumns = columns - rowLength;
      const breaksStartingThisLine = 1 + Math.floor((wordLength - remainingColumns - 1) / columns);
      const breaksStartingNextLine = Math.floor((wordLength - 1) / columns);
      if (breaksStartingNextLine < breaksStartingThisLine) {
        rows.push("");
      }
      wrapWord(rows, word, columns);
      rowLength = dist_default2(rows.at(-1) ?? "");
      continue;
    }
    if (rowLength + wordLength > columns && rowLength && wordLength) {
      if (options.wordWrap === false && rowLength < columns) {
        wrapWord(rows, word, columns);
        rowLength = dist_default2(rows.at(-1) ?? "");
        continue;
      }
      rows.push("");
      rowLength = 0;
    }
    if (rowLength + wordLength > columns && options.wordWrap === false) {
      wrapWord(rows, word, columns);
      rowLength = dist_default2(rows.at(-1) ?? "");
      continue;
    }
    rows[rows.length - 1] += word;
    rowLength += wordLength;
  }
  if (options.trim !== false) {
    rows = rows.map((row) => stringVisibleTrimSpacesRight(row));
  }
  const preString = rows.join("\n");
  let inSurrogate = false;
  for (let i = 0; i < preString.length; i++) {
    const character = preString[i];
    returnValue += character;
    if (!inSurrogate) {
      inSurrogate = character >= "\uD800" && character <= "\uDBFF";
    } else {
      continue;
    }
    if (character === ESC || character === CSI) {
      GROUP_REGEX.lastIndex = i + 1;
      const groupsResult = GROUP_REGEX.exec(preString);
      const groups = groupsResult?.groups;
      if (groups?.code !== void 0) {
        const code = Number.parseFloat(groups.code);
        escapeCode = code === END_CODE ? void 0 : code;
      } else if (groups?.uri !== void 0) {
        escapeUrl = groups.uri.length === 0 ? void 0 : groups.uri;
      }
    }
    if (preString[i + 1] === "\n") {
      if (escapeUrl) {
        returnValue += wrapAnsiHyperlink("");
      }
      const closingCode = escapeCode ? getClosingCode(escapeCode) : void 0;
      if (escapeCode && closingCode) {
        returnValue += wrapAnsiCode(closingCode);
      }
    } else if (character === "\n") {
      if (escapeCode && getClosingCode(escapeCode)) {
        returnValue += wrapAnsiCode(escapeCode);
      }
      if (escapeUrl) {
        returnValue += wrapAnsiHyperlink(escapeUrl);
      }
    }
  }
  return returnValue;
};
var CRLF_OR_LF = /\r?\n/;
function wrapAnsi(string, columns, options) {
  return String(string).normalize().split(CRLF_OR_LF).map((line) => exec(line, columns, options)).join("\n");
}

// node_modules/@clack/core/dist/index.mjs
var import_sisteransi = __toESM(require_src(), 1);
var import_node_tty = require("node:tty");
function d(r, t2, e) {
  if (!e.some((o) => !o.disabled)) return r;
  const s = r + t2, i = Math.max(e.length - 1, 0), n = s < 0 ? i : s > i ? 0 : s;
  return e[n].disabled ? d(n, t2 < 0 ? -1 : 1, e) : n;
}
var E = ["up", "down", "left", "right", "space", "enter", "cancel"];
var G = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var u = { actions: new Set(E), aliases: /* @__PURE__ */ new Map([["k", "up"], ["j", "down"], ["h", "left"], ["l", "right"], ["", "cancel"], ["escape", "cancel"]]), messages: { cancel: "Canceled", error: "Something went wrong" }, withGuide: true, date: { monthNames: [...G], messages: { required: "Please enter a valid date", invalidMonth: "There are only 12 months in a year", invalidDay: (r, t2) => `There are only ${r} days in ${t2}`, afterMin: (r) => `Date must be on or after ${r.toISOString().slice(0, 10)}`, beforeMax: (r) => `Date must be on or before ${r.toISOString().slice(0, 10)}` } } };
function V(r, t2) {
  if (typeof r == "string") return u.aliases.get(r) === t2;
  for (const e of r) if (e !== void 0 && V(e, t2)) return true;
  return false;
}
function j(r, t2) {
  if (r === t2) return;
  const e = r.split(`
`), s = t2.split(`
`), i = Math.max(e.length, s.length), n = [];
  for (let o = 0; o < i; o++) e[o] !== s[o] && n.push(o);
  return { lines: n, numLinesBefore: e.length, numLinesAfter: s.length, numLines: i };
}
var Y = globalThis.process.platform.startsWith("win");
var C = /* @__PURE__ */ Symbol("clack:cancel");
function q(r) {
  return r === C;
}
function w(r, t2) {
  const e = r;
  e.isTTY && e.setRawMode(t2);
}
function z({ input: r = import_node_process.stdin, output: t2 = import_node_process.stdout, overwrite: e = true, hideCursor: s = true } = {}) {
  const i = _.createInterface({ input: r, output: t2, prompt: "", tabSize: 1 });
  _.emitKeypressEvents(r, i), r instanceof import_node_tty.ReadStream && r.isTTY && r.setRawMode(true);
  const n = (o, { name: a, sequence: h }) => {
    const l = String(o);
    if (V([l, a, h], "cancel")) {
      s && t2.write(import_sisteransi.cursor.show), process.exit(0);
      return;
    }
    if (!e) return;
    const f = a === "return" ? 0 : -1, v = a === "return" ? -1 : 0;
    _.moveCursor(t2, f, v, () => {
      _.clearLine(t2, 1, () => {
        r.once("keypress", n);
      });
    });
  };
  return s && t2.write(import_sisteransi.cursor.hide), r.once("keypress", n), () => {
    r.off("keypress", n), s && t2.write(import_sisteransi.cursor.show), r instanceof import_node_tty.ReadStream && r.isTTY && !Y && r.setRawMode(false), i.terminal = false, i.close();
  };
}
var O = (r) => "columns" in r && typeof r.columns == "number" ? r.columns : 80;
var A = (r) => "rows" in r && typeof r.rows == "number" ? r.rows : 20;
function R(r, t2, e, s = e) {
  const i = O(r ?? import_node_process.stdout);
  return wrapAnsi(t2, i - e.length, { hard: true, trim: false }).split(`
`).map((n, o) => `${o === 0 ? s : e}${n}`).join(`
`);
}
var p = class {
  input;
  output;
  _abortSignal;
  rl;
  opts;
  _render;
  _track = false;
  _prevFrame = "";
  _subscribers = /* @__PURE__ */ new Map();
  _cursor = 0;
  state = "initial";
  error = "";
  value;
  userInput = "";
  constructor(t2, e = true) {
    const { input: s = import_node_process.stdin, output: i = import_node_process.stdout, render: n, signal: o, ...a } = t2;
    this.opts = a, this.onKeypress = this.onKeypress.bind(this), this.close = this.close.bind(this), this.render = this.render.bind(this), this._render = n.bind(this), this._track = e, this._abortSignal = o, this.input = s, this.output = i;
  }
  unsubscribe() {
    this._subscribers.clear();
  }
  setSubscriber(t2, e) {
    const s = this._subscribers.get(t2) ?? [];
    s.push(e), this._subscribers.set(t2, s);
  }
  on(t2, e) {
    this.setSubscriber(t2, { cb: e });
  }
  once(t2, e) {
    this.setSubscriber(t2, { cb: e, once: true });
  }
  emit(t2, ...e) {
    const s = this._subscribers.get(t2) ?? [], i = [];
    for (const n of s) n.cb(...e), n.once && i.push(() => s.splice(s.indexOf(n), 1));
    for (const n of i) n();
  }
  prompt() {
    return new Promise((t2) => {
      if (this._abortSignal) {
        if (this._abortSignal.aborted) return this.state = "cancel", this.close(), t2(C);
        this._abortSignal.addEventListener("abort", () => {
          this.state = "cancel", this.close();
        }, { once: true });
      }
      this.rl = import_node_readline.default.createInterface({ input: this.input, tabSize: 2, prompt: "", escapeCodeTimeout: 50, terminal: true }), this.rl.prompt(), this.opts.initialUserInput !== void 0 && this._setUserInput(this.opts.initialUserInput, true), this.input.on("keypress", this.onKeypress), w(this.input, true), this.output.on("resize", this.render), this.render(), this.once("submit", () => {
        this.output.write(import_sisteransi.cursor.show), this.output.off("resize", this.render), w(this.input, false), t2(this.value);
      }), this.once("cancel", () => {
        this.output.write(import_sisteransi.cursor.show), this.output.off("resize", this.render), w(this.input, false), t2(C);
      });
    });
  }
  _isActionKey(t2, e) {
    return t2 === "	";
  }
  _setValue(t2) {
    this.value = t2, this.emit("value", this.value);
  }
  _setUserInput(t2, e) {
    this.userInput = t2 ?? "", this.emit("userInput", this.userInput), e && this._track && this.rl && (this.rl.write(this.userInput), this._cursor = this.rl.cursor);
  }
  _clearUserInput() {
    this.rl?.write(null, { ctrl: true, name: "u" }), this._setUserInput("");
  }
  onKeypress(t2, e) {
    if (this._track && e.name !== "return" && (e.name && this._isActionKey(t2, e) && this.rl?.write(null, { ctrl: true, name: "h" }), this._cursor = this.rl?.cursor ?? 0, this._setUserInput(this.rl?.line)), this.state === "error" && (this.state = "active"), e?.name && (!this._track && u.aliases.has(e.name) && this.emit("cursor", u.aliases.get(e.name)), u.actions.has(e.name) && this.emit("cursor", e.name)), t2 && (t2.toLowerCase() === "y" || t2.toLowerCase() === "n") && this.emit("confirm", t2.toLowerCase() === "y"), this.emit("key", t2?.toLowerCase(), e), e?.name === "return") {
      if (this.opts.validate) {
        const s = this.opts.validate(this.value);
        s && (this.error = s instanceof Error ? s.message : s, this.state = "error", this.rl?.write(this.userInput));
      }
      this.state !== "error" && (this.state = "submit");
    }
    V([t2, e?.name, e?.sequence], "cancel") && (this.state = "cancel"), (this.state === "submit" || this.state === "cancel") && this.emit("finalize"), this.render(), (this.state === "submit" || this.state === "cancel") && this.close();
  }
  close() {
    this.input.unpipe(), this.input.removeListener("keypress", this.onKeypress), this.output.write(`
`), w(this.input, false), this.rl?.close(), this.rl = void 0, this.emit(`${this.state}`, this.value), this.unsubscribe();
  }
  restoreCursor() {
    const t2 = wrapAnsi(this._prevFrame, process.stdout.columns, { hard: true, trim: false }).split(`
`).length - 1;
    this.output.write(import_sisteransi.cursor.move(-999, t2 * -1));
  }
  render() {
    const t2 = wrapAnsi(this._render(this) ?? "", process.stdout.columns, { hard: true, trim: false });
    if (t2 !== this._prevFrame) {
      if (this.state === "initial") this.output.write(import_sisteransi.cursor.hide);
      else {
        const e = j(this._prevFrame, t2), s = A(this.output);
        if (this.restoreCursor(), e) {
          const i = Math.max(0, e.numLinesAfter - s), n = Math.max(0, e.numLinesBefore - s);
          let o = e.lines.find((a) => a >= i);
          if (o === void 0) {
            this._prevFrame = t2;
            return;
          }
          if (e.lines.length === 1) {
            this.output.write(import_sisteransi.cursor.move(0, o - n)), this.output.write(import_sisteransi.erase.lines(1));
            const a = t2.split(`
`);
            this.output.write(a[o]), this._prevFrame = t2, this.output.write(import_sisteransi.cursor.move(0, a.length - o - 1));
            return;
          } else if (e.lines.length > 1) {
            if (i < n) o = i;
            else {
              const h = o - n;
              h > 0 && this.output.write(import_sisteransi.cursor.move(0, h));
            }
            this.output.write(import_sisteransi.erase.down());
            const a = t2.split(`
`).slice(o);
            this.output.write(a.join(`
`)), this._prevFrame = t2;
            return;
          }
        }
        this.output.write(import_sisteransi.erase.down());
      }
      this.output.write(t2), this.state === "initial" && (this.state = "active"), this._prevFrame = t2;
    }
  }
};
var Q = class extends p {
  get cursor() {
    return this.value ? 0 : 1;
  }
  get _value() {
    return this.cursor === 0;
  }
  constructor(t2) {
    super(t2, false), this.value = !!t2.initialValue, this.on("userInput", () => {
      this.value = this._value;
    }), this.on("confirm", (e) => {
      this.output.write(import_sisteransi.cursor.move(0, -1)), this.value = e, this.state = "submit", this.close();
    }), this.on("cursor", () => {
      this.value = !this.value;
    });
  }
};
var nt = class extends p {
  options;
  cursor = 0;
  get _selectedValue() {
    return this.options[this.cursor];
  }
  changeValue() {
    this.value = this._selectedValue.value;
  }
  constructor(t2) {
    super(t2, false), this.options = t2.options;
    const e = this.options.findIndex(({ value: i }) => i === t2.initialValue), s = e === -1 ? 0 : e;
    this.cursor = this.options[s].disabled ? d(s, 1, this.options) : s, this.changeValue(), this.on("cursor", (i) => {
      switch (i) {
        case "left":
        case "up":
          this.cursor = d(this.cursor, -1, this.options);
          break;
        case "down":
        case "right":
          this.cursor = d(this.cursor, 1, this.options);
          break;
      }
      this.changeValue();
    });
  }
};
var at = class extends p {
  get userInputWithCursor() {
    if (this.state === "submit") return this.userInput;
    const t2 = this.userInput;
    if (this.cursor >= t2.length) return `${this.userInput}\u2588`;
    const e = t2.slice(0, this.cursor), [s, ...i] = t2.slice(this.cursor);
    return `${e}${(0, import_node_util.styleText)("inverse", s)}${i.join("")}`;
  }
  get cursor() {
    return this._cursor;
  }
  constructor(t2) {
    super({ ...t2, initialUserInput: t2.initialUserInput ?? t2.initialValue }), this.on("userInput", (e) => {
      this._setValue(e);
    }), this.on("finalize", () => {
      this.value || (this.value = t2.defaultValue), this.value === void 0 && (this.value = "");
    });
  }
};

// node_modules/@clack/prompts/dist/index.mjs
var import_node_util2 = require("node:util");
var import_node_process2 = __toESM(require("node:process"), 1);
var import_sisteransi2 = __toESM(require_src(), 1);
function Ze() {
  return import_node_process2.default.platform !== "win32" ? import_node_process2.default.env.TERM !== "linux" : !!import_node_process2.default.env.CI || !!import_node_process2.default.env.WT_SESSION || !!import_node_process2.default.env.TERMINUS_SUBLIME || import_node_process2.default.env.ConEmuTask === "{cmd::Cmder}" || import_node_process2.default.env.TERM_PROGRAM === "Terminus-Sublime" || import_node_process2.default.env.TERM_PROGRAM === "vscode" || import_node_process2.default.env.TERM === "xterm-256color" || import_node_process2.default.env.TERM === "alacritty" || import_node_process2.default.env.TERMINAL_EMULATOR === "JetBrains-JediTerm";
}
var ee = Ze();
var ae = () => process.env.CI === "true";
var w2 = (e, i) => ee ? e : i;
var _e = w2("\u25C6", "*");
var oe = w2("\u25A0", "x");
var ue = w2("\u25B2", "x");
var F = w2("\u25C7", "o");
var le = w2("\u250C", "T");
var d2 = w2("\u2502", "|");
var E2 = w2("\u2514", "\u2014");
var Ie = w2("\u2510", "T");
var Ee = w2("\u2518", "\u2014");
var z2 = w2("\u25CF", ">");
var H2 = w2("\u25CB", " ");
var te = w2("\u25FB", "[\u2022]");
var U = w2("\u25FC", "[+]");
var J = w2("\u25FB", "[ ]");
var xe = w2("\u25AA", "\u2022");
var se = w2("\u2500", "-");
var ce = w2("\u256E", "+");
var Ge = w2("\u251C", "+");
var $e = w2("\u256F", "+");
var de = w2("\u2570", "+");
var Oe = w2("\u256D", "+");
var he = w2("\u25CF", "\u2022");
var pe = w2("\u25C6", "*");
var me = w2("\u25B2", "!");
var ge = w2("\u25A0", "x");
var V2 = (e) => {
  switch (e) {
    case "initial":
    case "active":
      return (0, import_node_util2.styleText)("cyan", _e);
    case "cancel":
      return (0, import_node_util2.styleText)("red", oe);
    case "error":
      return (0, import_node_util2.styleText)("yellow", ue);
    case "submit":
      return (0, import_node_util2.styleText)("green", F);
  }
};
var ye = (e) => {
  switch (e) {
    case "initial":
    case "active":
      return (0, import_node_util2.styleText)("cyan", d2);
    case "cancel":
      return (0, import_node_util2.styleText)("red", d2);
    case "error":
      return (0, import_node_util2.styleText)("yellow", d2);
    case "submit":
      return (0, import_node_util2.styleText)("green", d2);
  }
};
var et2 = (e, i, s, r, u2) => {
  let n = i, o = 0;
  for (let c2 = s; c2 < r; c2++) {
    const a = e[c2];
    if (n = n - a.length, o++, n <= u2) break;
  }
  return { lineCount: n, removals: o };
};
var Y2 = ({ cursor: e, options: i, style: s, output: r = process.stdout, maxItems: u2 = Number.POSITIVE_INFINITY, columnPadding: n = 0, rowPadding: o = 4 }) => {
  const c2 = O(r) - n, a = A(r), l = (0, import_node_util2.styleText)("dim", "..."), $2 = Math.max(a - o, 0), y2 = Math.max(Math.min(u2, $2), 5);
  let p2 = 0;
  e >= y2 - 3 && (p2 = Math.max(Math.min(e - y2 + 3, i.length - y2), 0));
  let m = y2 < i.length && p2 > 0, g = y2 < i.length && p2 + y2 < i.length;
  const S2 = Math.min(p2 + y2, i.length), h = [];
  let f = 0;
  m && f++, g && f++;
  const v = p2 + (m ? 1 : 0), T = S2 - (g ? 1 : 0);
  for (let b = v; b < T; b++) {
    const x = wrapAnsi(s(i[b], b === e), c2, { hard: true, trim: false }).split(`
`);
    h.push(x), f += x.length;
  }
  if (f > $2) {
    let b = 0, x = 0, G2 = f;
    const M2 = e - v, R2 = (j2, D2) => et2(h, G2, j2, D2, $2);
    m ? ({ lineCount: G2, removals: b } = R2(0, M2), G2 > $2 && ({ lineCount: G2, removals: x } = R2(M2 + 1, h.length))) : ({ lineCount: G2, removals: x } = R2(M2 + 1, h.length), G2 > $2 && ({ lineCount: G2, removals: b } = R2(0, M2))), b > 0 && (m = true, h.splice(0, b)), x > 0 && (g = true, h.splice(h.length - x, x));
  }
  const C2 = [];
  m && C2.push(l);
  for (const b of h) for (const x of b) C2.push(x);
  return g && C2.push(l), C2;
};
var ot2 = (e) => {
  const i = e.active ?? "Yes", s = e.inactive ?? "No";
  return new Q({ active: i, inactive: s, signal: e.signal, input: e.input, output: e.output, initialValue: e.initialValue ?? true, render() {
    const r = e.withGuide ?? u.withGuide, u2 = `${V2(this.state)}  `, n = r ? `${(0, import_node_util2.styleText)("gray", d2)}  ` : "", o = R(e.output, e.message, n, u2), c2 = `${r ? `${(0, import_node_util2.styleText)("gray", d2)}
` : ""}${o}
`, a = this.value ? i : s;
    switch (this.state) {
      case "submit": {
        const l = r ? `${(0, import_node_util2.styleText)("gray", d2)}  ` : "";
        return `${c2}${l}${(0, import_node_util2.styleText)("dim", a)}`;
      }
      case "cancel": {
        const l = r ? `${(0, import_node_util2.styleText)("gray", d2)}  ` : "";
        return `${c2}${l}${(0, import_node_util2.styleText)(["strikethrough", "dim"], a)}${r ? `
${(0, import_node_util2.styleText)("gray", d2)}` : ""}`;
      }
      default: {
        const l = r ? `${(0, import_node_util2.styleText)("cyan", d2)}  ` : "", $2 = r ? (0, import_node_util2.styleText)("cyan", E2) : "";
        return `${c2}${l}${this.value ? `${(0, import_node_util2.styleText)("green", z2)} ${i}` : `${(0, import_node_util2.styleText)("dim", H2)} ${(0, import_node_util2.styleText)("dim", i)}`}${e.vertical ? r ? `
${(0, import_node_util2.styleText)("cyan", d2)}  ` : `
` : ` ${(0, import_node_util2.styleText)("dim", "/")} `}${this.value ? `${(0, import_node_util2.styleText)("dim", H2)} ${(0, import_node_util2.styleText)("dim", s)}` : `${(0, import_node_util2.styleText)("green", z2)} ${s}`}
${$2}
`;
      }
    }
  } }).prompt();
};
var dt = async (e, i) => {
  const s = {}, r = Object.keys(e);
  for (const u2 of r) {
    const n = e[u2], o = await n({ results: s })?.catch((c2) => {
      throw c2;
    });
    if (typeof i?.onCancel == "function" && q(o)) {
      s[u2] = "canceled", i.onCancel({ results: s });
      continue;
    }
    s[u2] = o;
  }
  return s;
};
var O2 = { message: (e = [], { symbol: i = (0, import_node_util2.styleText)("gray", d2), secondarySymbol: s = (0, import_node_util2.styleText)("gray", d2), output: r = process.stdout, spacing: u2 = 1, withGuide: n } = {}) => {
  const o = [], c2 = n ?? u.withGuide, a = c2 ? s : "", l = c2 ? `${i}  ` : "", $2 = c2 ? `${s}  ` : "";
  for (let p2 = 0; p2 < u2; p2++) o.push(a);
  const y2 = Array.isArray(e) ? e : e.split(`
`);
  if (y2.length > 0) {
    const [p2, ...m] = y2;
    p2.length > 0 ? o.push(`${l}${p2}`) : o.push(c2 ? i : "");
    for (const g of m) g.length > 0 ? o.push(`${$2}${g}`) : o.push(c2 ? s : "");
  }
  r.write(`${o.join(`
`)}
`);
}, info: (e, i) => {
  O2.message(e, { ...i, symbol: (0, import_node_util2.styleText)("blue", he) });
}, success: (e, i) => {
  O2.message(e, { ...i, symbol: (0, import_node_util2.styleText)("green", pe) });
}, step: (e, i) => {
  O2.message(e, { ...i, symbol: (0, import_node_util2.styleText)("green", F) });
}, warn: (e, i) => {
  O2.message(e, { ...i, symbol: (0, import_node_util2.styleText)("yellow", me) });
}, warning: (e, i) => {
  O2.warn(e, i);
}, error: (e, i) => {
  O2.message(e, { ...i, symbol: (0, import_node_util2.styleText)("red", ge) });
} };
var pt = (e = "", i) => {
  const s = i?.output ?? process.stdout, r = i?.withGuide ?? u.withGuide ? `${(0, import_node_util2.styleText)("gray", E2)}  ` : "";
  s.write(`${r}${(0, import_node_util2.styleText)("red", e)}

`);
};
var mt = (e = "", i) => {
  const s = i?.output ?? process.stdout, r = i?.withGuide ?? u.withGuide ? `${(0, import_node_util2.styleText)("gray", le)}  ` : "";
  s.write(`${r}${e}
`);
};
var gt = (e = "", i) => {
  const s = i?.output ?? process.stdout, r = i?.withGuide ?? u.withGuide ? `${(0, import_node_util2.styleText)("gray", d2)}
${(0, import_node_util2.styleText)("gray", E2)}  ` : "";
  s.write(`${r}${e}

`);
};
var ft = (e) => (0, import_node_util2.styleText)("dim", e);
var vt = (e, i, s) => {
  const r = { hard: true, trim: false }, u2 = wrapAnsi(e, i, r).split(`
`), n = u2.reduce((a, l) => Math.max(dist_default2(l), a), 0), o = u2.map(s).reduce((a, l) => Math.max(dist_default2(l), a), 0), c2 = i - (o - n);
  return wrapAnsi(e, c2, r);
};
var wt = (e = "", i = "", s) => {
  const r = s?.output ?? import_node_process2.default.stdout, u2 = s?.withGuide ?? u.withGuide, n = s?.format ?? ft, o = ["", ...vt(e, O(r) - 6, n).split(`
`).map(n), ""], c2 = dist_default2(i), a = Math.max(o.reduce((p2, m) => {
    const g = dist_default2(m);
    return g > p2 ? g : p2;
  }, 0), c2) + 2, l = o.map((p2) => `${(0, import_node_util2.styleText)("gray", d2)}  ${p2}${" ".repeat(a - dist_default2(p2))}${(0, import_node_util2.styleText)("gray", d2)}`).join(`
`), $2 = u2 ? `${(0, import_node_util2.styleText)("gray", d2)}
` : "", y2 = u2 ? Ge : de;
  r.write(`${$2}${(0, import_node_util2.styleText)("green", F)}  ${(0, import_node_util2.styleText)("reset", i)} ${(0, import_node_util2.styleText)("gray", se.repeat(Math.max(a - c2 - 1, 1)) + ce)}
${l}
${(0, import_node_util2.styleText)("gray", y2 + se.repeat(a + 2) + $e)}
`);
};
var Ct = (e) => (0, import_node_util2.styleText)("magenta", e);
var fe = ({ indicator: e = "dots", onCancel: i, output: s = process.stdout, cancelMessage: r, errorMessage: u2, frames: n = ee ? ["\u25D2", "\u25D0", "\u25D3", "\u25D1"] : ["\u2022", "o", "O", "0"], delay: o = ee ? 80 : 120, signal: c2, ...a } = {}) => {
  const l = ae();
  let $2, y2, p2 = false, m = false, g = "", S2, h = performance.now();
  const f = O(s), v = a?.styleFrame ?? Ct, T = (_2) => {
    const A2 = _2 > 1 ? u2 ?? u.messages.error : r ?? u.messages.cancel;
    m = _2 === 1, p2 && (W(A2, _2), m && typeof i == "function" && i());
  }, C2 = () => T(2), b = () => T(1), x = () => {
    process.on("uncaughtExceptionMonitor", C2), process.on("unhandledRejection", C2), process.on("SIGINT", b), process.on("SIGTERM", b), process.on("exit", T), c2 && c2.addEventListener("abort", b);
  }, G2 = () => {
    process.removeListener("uncaughtExceptionMonitor", C2), process.removeListener("unhandledRejection", C2), process.removeListener("SIGINT", b), process.removeListener("SIGTERM", b), process.removeListener("exit", T), c2 && c2.removeEventListener("abort", b);
  }, M2 = () => {
    if (S2 === void 0) return;
    l && s.write(`
`);
    const _2 = wrapAnsi(S2, f, { hard: true, trim: false }).split(`
`);
    _2.length > 1 && s.write(import_sisteransi2.cursor.up(_2.length - 1)), s.write(import_sisteransi2.cursor.to(0)), s.write(import_sisteransi2.erase.down());
  }, R2 = (_2) => _2.replace(/\.+$/, ""), j2 = (_2) => {
    const A2 = (performance.now() - _2) / 1e3, k = Math.floor(A2 / 60), L = Math.floor(A2 % 60);
    return k > 0 ? `[${k}m ${L}s]` : `[${L}s]`;
  }, D2 = a.withGuide ?? u.withGuide, ie = (_2 = "") => {
    p2 = true, $2 = z({ output: s }), g = R2(_2), h = performance.now(), D2 && s.write(`${(0, import_node_util2.styleText)("gray", d2)}
`);
    let A2 = 0, k = 0;
    x(), y2 = setInterval(() => {
      if (l && g === S2) return;
      M2(), S2 = g;
      const L = v(n[A2]);
      let Z;
      if (l) Z = `${L}  ${g}...`;
      else if (e === "timer") Z = `${L}  ${g} ${j2(h)}`;
      else {
        const Be = ".".repeat(Math.floor(k)).slice(0, 3);
        Z = `${L}  ${g}${Be}`;
      }
      const Ne = wrapAnsi(Z, f, { hard: true, trim: false });
      s.write(Ne), A2 = A2 + 1 < n.length ? A2 + 1 : 0, k = k < 4 ? k + 0.125 : 0;
    }, o);
  }, W = (_2 = "", A2 = 0, k = false) => {
    if (!p2) return;
    p2 = false, clearInterval(y2), M2();
    const L = A2 === 0 ? (0, import_node_util2.styleText)("green", F) : A2 === 1 ? (0, import_node_util2.styleText)("red", oe) : (0, import_node_util2.styleText)("red", ue);
    g = _2 ?? g, k || (e === "timer" ? s.write(`${L}  ${g} ${j2(h)}
`) : s.write(`${L}  ${g}
`)), G2(), $2();
  };
  return { start: ie, stop: (_2 = "") => W(_2, 0), message: (_2 = "") => {
    g = R2(_2 ?? g);
  }, cancel: (_2 = "") => W(_2, 1), error: (_2 = "") => W(_2, 2), clear: () => W("", 0, true), get isCancelled() {
    return m;
  } };
};
var Ve = { light: w2("\u2500", "-"), heavy: w2("\u2501", "="), block: w2("\u2588", "#") };
var re = (e, i) => e.includes(`
`) ? e.split(`
`).map((s) => i(s)).join(`
`) : i(e);
var _t = (e) => {
  const i = (s, r) => {
    const u2 = s.label ?? String(s.value);
    switch (r) {
      case "disabled":
        return `${(0, import_node_util2.styleText)("gray", H2)} ${re(u2, (n) => (0, import_node_util2.styleText)("gray", n))}${s.hint ? ` ${(0, import_node_util2.styleText)("dim", `(${s.hint ?? "disabled"})`)}` : ""}`;
      case "selected":
        return `${re(u2, (n) => (0, import_node_util2.styleText)("dim", n))}`;
      case "active":
        return `${(0, import_node_util2.styleText)("green", z2)} ${u2}${s.hint ? ` ${(0, import_node_util2.styleText)("dim", `(${s.hint})`)}` : ""}`;
      case "cancelled":
        return `${re(u2, (n) => (0, import_node_util2.styleText)(["strikethrough", "dim"], n))}`;
      default:
        return `${(0, import_node_util2.styleText)("dim", H2)} ${re(u2, (n) => (0, import_node_util2.styleText)("dim", n))}`;
    }
  };
  return new nt({ options: e.options, signal: e.signal, input: e.input, output: e.output, initialValue: e.initialValue, render() {
    const s = e.withGuide ?? u.withGuide, r = `${V2(this.state)}  `, u2 = `${ye(this.state)}  `, n = R(e.output, e.message, u2, r), o = `${s ? `${(0, import_node_util2.styleText)("gray", d2)}
` : ""}${n}
`;
    switch (this.state) {
      case "submit": {
        const c2 = s ? `${(0, import_node_util2.styleText)("gray", d2)}  ` : "", a = R(e.output, i(this.options[this.cursor], "selected"), c2);
        return `${o}${a}`;
      }
      case "cancel": {
        const c2 = s ? `${(0, import_node_util2.styleText)("gray", d2)}  ` : "", a = R(e.output, i(this.options[this.cursor], "cancelled"), c2);
        return `${o}${a}${s ? `
${(0, import_node_util2.styleText)("gray", d2)}` : ""}`;
      }
      default: {
        const c2 = s ? `${(0, import_node_util2.styleText)("cyan", d2)}  ` : "", a = s ? (0, import_node_util2.styleText)("cyan", E2) : "", l = o.split(`
`).length, $2 = s ? 2 : 1;
        return `${o}${c2}${Y2({ output: e.output, cursor: this.cursor, options: this.options, maxItems: e.maxItems, columnPadding: c2.length, rowPadding: l + $2, style: (y2, p2) => i(y2, y2.disabled ? "disabled" : p2 ? "active" : "inactive") }).join(`
${c2}`)}
${a}
`;
      }
    }
  } }).prompt();
};
var je = `${(0, import_node_util2.styleText)("gray", d2)}  `;
var Ot = (e) => new at({ validate: e.validate, placeholder: e.placeholder, defaultValue: e.defaultValue, initialValue: e.initialValue, output: e.output, signal: e.signal, input: e.input, render() {
  const i = e?.withGuide ?? u.withGuide, s = `${`${i ? `${(0, import_node_util2.styleText)("gray", d2)}
` : ""}${V2(this.state)}  `}${e.message}
`, r = e.placeholder ? (0, import_node_util2.styleText)("inverse", e.placeholder[0]) + (0, import_node_util2.styleText)("dim", e.placeholder.slice(1)) : (0, import_node_util2.styleText)(["inverse", "hidden"], "_"), u2 = this.userInput ? this.userInputWithCursor : r, n = this.value ?? "";
  switch (this.state) {
    case "error": {
      const o = this.error ? `  ${(0, import_node_util2.styleText)("yellow", this.error)}` : "", c2 = i ? `${(0, import_node_util2.styleText)("yellow", d2)}  ` : "", a = i ? (0, import_node_util2.styleText)("yellow", E2) : "";
      return `${s.trim()}
${c2}${u2}
${a}${o}
`;
    }
    case "submit": {
      const o = n ? `  ${(0, import_node_util2.styleText)("dim", n)}` : "", c2 = i ? (0, import_node_util2.styleText)("gray", d2) : "";
      return `${s}${c2}${o}`;
    }
    case "cancel": {
      const o = n ? `  ${(0, import_node_util2.styleText)(["strikethrough", "dim"], n)}` : "", c2 = i ? (0, import_node_util2.styleText)("gray", d2) : "";
      return `${s}${c2}${o}${n.trim() ? `
${c2}` : ""}`;
    }
    default: {
      const o = i ? `${(0, import_node_util2.styleText)("cyan", d2)}  ` : "", c2 = i ? (0, import_node_util2.styleText)("cyan", E2) : "";
      return `${s}${o}${u2}
${c2}
`;
    }
  }
} }).prompt();

// cli/src/commands/init.ts
var import_picocolors = __toESM(require_picocolors());

// cli/src/utils/config.ts
init_define_AI_KIT_FILES();
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var CONFIG_FILE = "7onic.json";
function findProjectRoot(cwd) {
  let dir = import_node_path.default.resolve(cwd);
  while (dir !== import_node_path.default.dirname(dir)) {
    if (import_node_fs.default.existsSync(import_node_path.default.join(dir, "package.json"))) {
      return dir;
    }
    dir = import_node_path.default.dirname(dir);
  }
  return null;
}
function readConfig(cwd) {
  const configPath = import_node_path.default.join(cwd, CONFIG_FILE);
  if (!import_node_fs.default.existsSync(configPath)) return null;
  try {
    return JSON.parse(import_node_fs.default.readFileSync(configPath, "utf-8"));
  } catch {
    return null;
  }
}
function writeConfig(cwd, config) {
  const configPath = import_node_path.default.join(cwd, CONFIG_FILE);
  import_node_fs.default.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n", "utf-8");
}
function configExists(cwd) {
  return import_node_fs.default.existsSync(import_node_path.default.join(cwd, CONFIG_FILE));
}

// cli/src/utils/detect-framework.ts
init_define_AI_KIT_FILES();

// cli/src/utils/project-helpers.ts
init_define_AI_KIT_FILES();
var import_node_fs2 = __toESM(require("node:fs"));
var import_node_path2 = __toESM(require("node:path"));
function pathExists(cwd, relativePath) {
  return import_node_fs2.default.existsSync(import_node_path2.default.join(cwd, relativePath));
}
function findFirstExisting(cwd, candidates) {
  return candidates.find((file) => pathExists(cwd, file)) ?? null;
}
function readPackageDeps(cwd) {
  try {
    const pkg = JSON.parse(import_node_fs2.default.readFileSync(import_node_path2.default.join(cwd, "package.json"), "utf-8"));
    return { ...pkg?.dependencies, ...pkg?.devDependencies };
  } catch {
    return null;
  }
}
function hasDependency(cwd, name) {
  const deps = readPackageDeps(cwd);
  return deps !== null && typeof deps[name] === "string";
}

// cli/src/utils/detect-framework.ts
var NEXT_CONFIG_FILES = [
  "next.config.js",
  "next.config.ts",
  "next.config.mjs"
];
var NEXT_APP_DIR_CANDIDATES = ["app", "src/app"];
var VITE_CONFIG_FILES = [
  "vite.config.ts",
  "vite.config.js"
];
function detectNext(cwd) {
  const configPath = findFirstExisting(cwd, NEXT_CONFIG_FILES);
  if (configPath === null && !hasDependency(cwd, "next")) return null;
  const router = findFirstExisting(cwd, NEXT_APP_DIR_CANDIDATES) !== null ? "app" : "pages";
  return { kind: "next", router, configPath };
}
function detectVite(cwd) {
  const configPath = findFirstExisting(cwd, VITE_CONFIG_FILES);
  if (configPath === null) return null;
  return {
    kind: "vite",
    configPath,
    hasTsconfigApp: pathExists(cwd, "tsconfig.app.json")
  };
}
function detectFramework(cwd) {
  return detectNext(cwd) ?? detectVite(cwd);
}

// cli/src/utils/detect-tailwind.ts
init_define_AI_KIT_FILES();
var V3_CONFIG_FILES = [
  "tailwind.config.js",
  "tailwind.config.ts",
  "tailwind.config.cjs",
  "tailwind.config.mjs"
];
function detectTailwind(cwd) {
  const configPath = findFirstExisting(cwd, V3_CONFIG_FILES);
  if (configPath !== null) {
    return { version: 3, configPath };
  }
  if (hasDependency(cwd, "tailwindcss")) {
    return { version: 4, configPath: null };
  }
  return null;
}

// cli/src/utils/detect-pm.ts
init_define_AI_KIT_FILES();
var import_node_fs3 = __toESM(require("node:fs"));
var import_node_path3 = __toESM(require("node:path"));
var LOCKFILES = {
  "pnpm-lock.yaml": "pnpm",
  "yarn.lock": "yarn",
  "bun.lockb": "bun",
  "bun.lock": "bun",
  "package-lock.json": "npm"
};
function detectPackageManager(cwd) {
  for (const [lockfile, pm] of Object.entries(LOCKFILES)) {
    if (import_node_fs3.default.existsSync(import_node_path3.default.join(cwd, lockfile))) {
      return pm;
    }
  }
  return "npm";
}

// cli/src/utils/install-deps.ts
init_define_AI_KIT_FILES();
var import_node_child_process = require("node:child_process");
function installDeps(deps, options) {
  if (deps.length === 0) return;
  const { cwd, pm, dev } = options;
  const devFlag = dev ? " -D" : "";
  const commands = {
    npm: `npm install${devFlag} ${deps.join(" ")}`,
    pnpm: `pnpm add${devFlag} ${deps.join(" ")}`,
    yarn: `yarn add --ignore-engines${devFlag} ${deps.join(" ")}`,
    bun: `bun add${devFlag} ${deps.join(" ")}`
  };
  (0, import_node_child_process.execSync)(commands[pm], { cwd, stdio: "pipe" });
}

// cli/src/utils/graceful-exit.ts
init_define_AI_KIT_FILES();
var LINK_PREFIX = "See: ";
var SECTION_SEPARATOR = "\n\n";
var DEFAULT_CANCEL_MESSAGE = "Init cancelled.";
function formatMessage({ message, hint, link }) {
  const parts = [message];
  if (hint) parts.push(hint);
  if (link) parts.push(`${LINK_PREFIX}${link}`);
  return parts.join(SECTION_SEPARATOR);
}
function gracefulExit(options) {
  pt(formatMessage(options));
  process.exit(1);
}
function userCancel(message = DEFAULT_CANCEL_MESSAGE) {
  pt(message);
  process.exit(0);
}

// cli/src/utils/css-imports-builder.ts
init_define_AI_KIT_FILES();
var TOKENS = "@7onic-ui/tokens";
var TOKEN_IMPORTS = {
  3: [`@import '${TOKENS}/css/all.css';`],
  4: [`@import '${TOKENS}/tailwind/v4.css';`]
};
var TAILWIND_LINES = {
  3: ["@tailwind base;", "@tailwind components;", "@tailwind utilities;"],
  4: [`@import "tailwindcss";`]
};
function joinSections(sections) {
  return sections.map((s) => s.join("\n")).join("\n\n") + "\n";
}
function buildCssImports({ version, includeTailwind }) {
  const tokens = TOKEN_IMPORTS[version];
  if (!includeTailwind) return joinSections([tokens]);
  const tailwind = TAILWIND_LINES[version];
  return joinSections(version === 4 ? [tailwind, tokens] : [tokens, tailwind]);
}
function requiredTokenImports(version) {
  return TOKEN_IMPORTS[version];
}

// cli/src/utils/star-reset-wrap.ts
init_define_AI_KIT_FILES();

// node_modules/postcss/lib/postcss.mjs
init_define_AI_KIT_FILES();
var import_postcss = __toESM(require_postcss(), 1);
var postcss_default = import_postcss.default;
var stringify = import_postcss.default.stringify;
var fromJSON = import_postcss.default.fromJSON;
var plugin = import_postcss.default.plugin;
var parse = import_postcss.default.parse;
var list = import_postcss.default.list;
var document = import_postcss.default.document;
var comment = import_postcss.default.comment;
var atRule = import_postcss.default.atRule;
var rule = import_postcss.default.rule;
var decl = import_postcss.default.decl;
var root = import_postcss.default.root;
var CssSyntaxError = import_postcss.default.CssSyntaxError;
var Declaration = import_postcss.default.Declaration;
var Container = import_postcss.default.Container;
var Processor = import_postcss.default.Processor;
var Document = import_postcss.default.Document;
var Comment = import_postcss.default.Comment;
var Warning = import_postcss.default.Warning;
var AtRule = import_postcss.default.AtRule;
var Result = import_postcss.default.Result;
var Input = import_postcss.default.Input;
var Rule = import_postcss.default.Rule;
var Root = import_postcss.default.Root;
var Node = import_postcss.default.Node;

// cli/src/utils/star-reset-wrap.ts
function isStandaloneStar(rule2) {
  return rule2.selectors.length === 1 && rule2.selectors[0].trim() === "*";
}
function isTopLevel(rule2) {
  return rule2.parent?.type === "root";
}
function wrapStarReset(input) {
  const root2 = postcss_default.parse(input);
  const targets = [];
  root2.walkRules((rule2) => {
    if (isStandaloneStar(rule2) && isTopLevel(rule2)) {
      targets.push(rule2);
    }
  });
  for (const rule2 of targets) {
    const layer = postcss_default.atRule({ name: "layer", params: "base" });
    rule2.replaceWith(layer);
    layer.append(rule2);
  }
  return {
    wrappedCount: targets.length,
    output: targets.length === 0 ? input : root2.toString()
  };
}

// cli/src/utils/jsonc-parse.ts
init_define_AI_KIT_FILES();

// node_modules/jsonc-parser/lib/esm/main.js
init_define_AI_KIT_FILES();

// node_modules/jsonc-parser/lib/esm/impl/format.js
init_define_AI_KIT_FILES();

// node_modules/jsonc-parser/lib/esm/impl/scanner.js
init_define_AI_KIT_FILES();
function createScanner(text, ignoreTrivia = false) {
  const len = text.length;
  let pos = 0, value = "", tokenOffset = 0, token = 16, lineNumber = 0, lineStartOffset = 0, tokenLineStartOffset = 0, prevTokenLineStartOffset = 0, scanError = 0;
  function scanHexDigits(count, exact) {
    let digits = 0;
    let value2 = 0;
    while (digits < count || !exact) {
      let ch = text.charCodeAt(pos);
      if (ch >= 48 && ch <= 57) {
        value2 = value2 * 16 + ch - 48;
      } else if (ch >= 65 && ch <= 70) {
        value2 = value2 * 16 + ch - 65 + 10;
      } else if (ch >= 97 && ch <= 102) {
        value2 = value2 * 16 + ch - 97 + 10;
      } else {
        break;
      }
      pos++;
      digits++;
    }
    if (digits < count) {
      value2 = -1;
    }
    return value2;
  }
  function setPosition(newPosition) {
    pos = newPosition;
    value = "";
    tokenOffset = 0;
    token = 16;
    scanError = 0;
  }
  function scanNumber() {
    let start = pos;
    if (text.charCodeAt(pos) === 48) {
      pos++;
    } else {
      pos++;
      while (pos < text.length && isDigit(text.charCodeAt(pos))) {
        pos++;
      }
    }
    if (pos < text.length && text.charCodeAt(pos) === 46) {
      pos++;
      if (pos < text.length && isDigit(text.charCodeAt(pos))) {
        pos++;
        while (pos < text.length && isDigit(text.charCodeAt(pos))) {
          pos++;
        }
      } else {
        scanError = 3;
        return text.substring(start, pos);
      }
    }
    let end = pos;
    if (pos < text.length && (text.charCodeAt(pos) === 69 || text.charCodeAt(pos) === 101)) {
      pos++;
      if (pos < text.length && text.charCodeAt(pos) === 43 || text.charCodeAt(pos) === 45) {
        pos++;
      }
      if (pos < text.length && isDigit(text.charCodeAt(pos))) {
        pos++;
        while (pos < text.length && isDigit(text.charCodeAt(pos))) {
          pos++;
        }
        end = pos;
      } else {
        scanError = 3;
      }
    }
    return text.substring(start, end);
  }
  function scanString() {
    let result = "", start = pos;
    while (true) {
      if (pos >= len) {
        result += text.substring(start, pos);
        scanError = 2;
        break;
      }
      const ch = text.charCodeAt(pos);
      if (ch === 34) {
        result += text.substring(start, pos);
        pos++;
        break;
      }
      if (ch === 92) {
        result += text.substring(start, pos);
        pos++;
        if (pos >= len) {
          scanError = 2;
          break;
        }
        const ch2 = text.charCodeAt(pos++);
        switch (ch2) {
          case 34:
            result += '"';
            break;
          case 92:
            result += "\\";
            break;
          case 47:
            result += "/";
            break;
          case 98:
            result += "\b";
            break;
          case 102:
            result += "\f";
            break;
          case 110:
            result += "\n";
            break;
          case 114:
            result += "\r";
            break;
          case 116:
            result += "	";
            break;
          case 117:
            const ch3 = scanHexDigits(4, true);
            if (ch3 >= 0) {
              result += String.fromCharCode(ch3);
            } else {
              scanError = 4;
            }
            break;
          default:
            scanError = 5;
        }
        start = pos;
        continue;
      }
      if (ch >= 0 && ch <= 31) {
        if (isLineBreak(ch)) {
          result += text.substring(start, pos);
          scanError = 2;
          break;
        } else {
          scanError = 6;
        }
      }
      pos++;
    }
    return result;
  }
  function scanNext() {
    value = "";
    scanError = 0;
    tokenOffset = pos;
    lineStartOffset = lineNumber;
    prevTokenLineStartOffset = tokenLineStartOffset;
    if (pos >= len) {
      tokenOffset = len;
      return token = 17;
    }
    let code = text.charCodeAt(pos);
    if (isWhiteSpace(code)) {
      do {
        pos++;
        value += String.fromCharCode(code);
        code = text.charCodeAt(pos);
      } while (isWhiteSpace(code));
      return token = 15;
    }
    if (isLineBreak(code)) {
      pos++;
      value += String.fromCharCode(code);
      if (code === 13 && text.charCodeAt(pos) === 10) {
        pos++;
        value += "\n";
      }
      lineNumber++;
      tokenLineStartOffset = pos;
      return token = 14;
    }
    switch (code) {
      // tokens: []{}:,
      case 123:
        pos++;
        return token = 1;
      case 125:
        pos++;
        return token = 2;
      case 91:
        pos++;
        return token = 3;
      case 93:
        pos++;
        return token = 4;
      case 58:
        pos++;
        return token = 6;
      case 44:
        pos++;
        return token = 5;
      // strings
      case 34:
        pos++;
        value = scanString();
        return token = 10;
      // comments
      case 47:
        const start = pos - 1;
        if (text.charCodeAt(pos + 1) === 47) {
          pos += 2;
          while (pos < len) {
            if (isLineBreak(text.charCodeAt(pos))) {
              break;
            }
            pos++;
          }
          value = text.substring(start, pos);
          return token = 12;
        }
        if (text.charCodeAt(pos + 1) === 42) {
          pos += 2;
          const safeLength = len - 1;
          let commentClosed = false;
          while (pos < safeLength) {
            const ch = text.charCodeAt(pos);
            if (ch === 42 && text.charCodeAt(pos + 1) === 47) {
              pos += 2;
              commentClosed = true;
              break;
            }
            pos++;
            if (isLineBreak(ch)) {
              if (ch === 13 && text.charCodeAt(pos) === 10) {
                pos++;
              }
              lineNumber++;
              tokenLineStartOffset = pos;
            }
          }
          if (!commentClosed) {
            pos++;
            scanError = 1;
          }
          value = text.substring(start, pos);
          return token = 13;
        }
        value += String.fromCharCode(code);
        pos++;
        return token = 16;
      // numbers
      case 45:
        value += String.fromCharCode(code);
        pos++;
        if (pos === len || !isDigit(text.charCodeAt(pos))) {
          return token = 16;
        }
      // found a minus, followed by a number so
      // we fall through to proceed with scanning
      // numbers
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
        value += scanNumber();
        return token = 11;
      // literals and unknown symbols
      default:
        while (pos < len && isUnknownContentCharacter(code)) {
          pos++;
          code = text.charCodeAt(pos);
        }
        if (tokenOffset !== pos) {
          value = text.substring(tokenOffset, pos);
          switch (value) {
            case "true":
              return token = 8;
            case "false":
              return token = 9;
            case "null":
              return token = 7;
          }
          return token = 16;
        }
        value += String.fromCharCode(code);
        pos++;
        return token = 16;
    }
  }
  function isUnknownContentCharacter(code) {
    if (isWhiteSpace(code) || isLineBreak(code)) {
      return false;
    }
    switch (code) {
      case 125:
      case 93:
      case 123:
      case 91:
      case 34:
      case 58:
      case 44:
      case 47:
        return false;
    }
    return true;
  }
  function scanNextNonTrivia() {
    let result;
    do {
      result = scanNext();
    } while (result >= 12 && result <= 15);
    return result;
  }
  return {
    setPosition,
    getPosition: () => pos,
    scan: ignoreTrivia ? scanNextNonTrivia : scanNext,
    getToken: () => token,
    getTokenValue: () => value,
    getTokenOffset: () => tokenOffset,
    getTokenLength: () => pos - tokenOffset,
    getTokenStartLine: () => lineStartOffset,
    getTokenStartCharacter: () => tokenOffset - prevTokenLineStartOffset,
    getTokenError: () => scanError
  };
}
function isWhiteSpace(ch) {
  return ch === 32 || ch === 9;
}
function isLineBreak(ch) {
  return ch === 10 || ch === 13;
}
function isDigit(ch) {
  return ch >= 48 && ch <= 57;
}
var CharacterCodes;
(function(CharacterCodes2) {
  CharacterCodes2[CharacterCodes2["lineFeed"] = 10] = "lineFeed";
  CharacterCodes2[CharacterCodes2["carriageReturn"] = 13] = "carriageReturn";
  CharacterCodes2[CharacterCodes2["space"] = 32] = "space";
  CharacterCodes2[CharacterCodes2["_0"] = 48] = "_0";
  CharacterCodes2[CharacterCodes2["_1"] = 49] = "_1";
  CharacterCodes2[CharacterCodes2["_2"] = 50] = "_2";
  CharacterCodes2[CharacterCodes2["_3"] = 51] = "_3";
  CharacterCodes2[CharacterCodes2["_4"] = 52] = "_4";
  CharacterCodes2[CharacterCodes2["_5"] = 53] = "_5";
  CharacterCodes2[CharacterCodes2["_6"] = 54] = "_6";
  CharacterCodes2[CharacterCodes2["_7"] = 55] = "_7";
  CharacterCodes2[CharacterCodes2["_8"] = 56] = "_8";
  CharacterCodes2[CharacterCodes2["_9"] = 57] = "_9";
  CharacterCodes2[CharacterCodes2["a"] = 97] = "a";
  CharacterCodes2[CharacterCodes2["b"] = 98] = "b";
  CharacterCodes2[CharacterCodes2["c"] = 99] = "c";
  CharacterCodes2[CharacterCodes2["d"] = 100] = "d";
  CharacterCodes2[CharacterCodes2["e"] = 101] = "e";
  CharacterCodes2[CharacterCodes2["f"] = 102] = "f";
  CharacterCodes2[CharacterCodes2["g"] = 103] = "g";
  CharacterCodes2[CharacterCodes2["h"] = 104] = "h";
  CharacterCodes2[CharacterCodes2["i"] = 105] = "i";
  CharacterCodes2[CharacterCodes2["j"] = 106] = "j";
  CharacterCodes2[CharacterCodes2["k"] = 107] = "k";
  CharacterCodes2[CharacterCodes2["l"] = 108] = "l";
  CharacterCodes2[CharacterCodes2["m"] = 109] = "m";
  CharacterCodes2[CharacterCodes2["n"] = 110] = "n";
  CharacterCodes2[CharacterCodes2["o"] = 111] = "o";
  CharacterCodes2[CharacterCodes2["p"] = 112] = "p";
  CharacterCodes2[CharacterCodes2["q"] = 113] = "q";
  CharacterCodes2[CharacterCodes2["r"] = 114] = "r";
  CharacterCodes2[CharacterCodes2["s"] = 115] = "s";
  CharacterCodes2[CharacterCodes2["t"] = 116] = "t";
  CharacterCodes2[CharacterCodes2["u"] = 117] = "u";
  CharacterCodes2[CharacterCodes2["v"] = 118] = "v";
  CharacterCodes2[CharacterCodes2["w"] = 119] = "w";
  CharacterCodes2[CharacterCodes2["x"] = 120] = "x";
  CharacterCodes2[CharacterCodes2["y"] = 121] = "y";
  CharacterCodes2[CharacterCodes2["z"] = 122] = "z";
  CharacterCodes2[CharacterCodes2["A"] = 65] = "A";
  CharacterCodes2[CharacterCodes2["B"] = 66] = "B";
  CharacterCodes2[CharacterCodes2["C"] = 67] = "C";
  CharacterCodes2[CharacterCodes2["D"] = 68] = "D";
  CharacterCodes2[CharacterCodes2["E"] = 69] = "E";
  CharacterCodes2[CharacterCodes2["F"] = 70] = "F";
  CharacterCodes2[CharacterCodes2["G"] = 71] = "G";
  CharacterCodes2[CharacterCodes2["H"] = 72] = "H";
  CharacterCodes2[CharacterCodes2["I"] = 73] = "I";
  CharacterCodes2[CharacterCodes2["J"] = 74] = "J";
  CharacterCodes2[CharacterCodes2["K"] = 75] = "K";
  CharacterCodes2[CharacterCodes2["L"] = 76] = "L";
  CharacterCodes2[CharacterCodes2["M"] = 77] = "M";
  CharacterCodes2[CharacterCodes2["N"] = 78] = "N";
  CharacterCodes2[CharacterCodes2["O"] = 79] = "O";
  CharacterCodes2[CharacterCodes2["P"] = 80] = "P";
  CharacterCodes2[CharacterCodes2["Q"] = 81] = "Q";
  CharacterCodes2[CharacterCodes2["R"] = 82] = "R";
  CharacterCodes2[CharacterCodes2["S"] = 83] = "S";
  CharacterCodes2[CharacterCodes2["T"] = 84] = "T";
  CharacterCodes2[CharacterCodes2["U"] = 85] = "U";
  CharacterCodes2[CharacterCodes2["V"] = 86] = "V";
  CharacterCodes2[CharacterCodes2["W"] = 87] = "W";
  CharacterCodes2[CharacterCodes2["X"] = 88] = "X";
  CharacterCodes2[CharacterCodes2["Y"] = 89] = "Y";
  CharacterCodes2[CharacterCodes2["Z"] = 90] = "Z";
  CharacterCodes2[CharacterCodes2["asterisk"] = 42] = "asterisk";
  CharacterCodes2[CharacterCodes2["backslash"] = 92] = "backslash";
  CharacterCodes2[CharacterCodes2["closeBrace"] = 125] = "closeBrace";
  CharacterCodes2[CharacterCodes2["closeBracket"] = 93] = "closeBracket";
  CharacterCodes2[CharacterCodes2["colon"] = 58] = "colon";
  CharacterCodes2[CharacterCodes2["comma"] = 44] = "comma";
  CharacterCodes2[CharacterCodes2["dot"] = 46] = "dot";
  CharacterCodes2[CharacterCodes2["doubleQuote"] = 34] = "doubleQuote";
  CharacterCodes2[CharacterCodes2["minus"] = 45] = "minus";
  CharacterCodes2[CharacterCodes2["openBrace"] = 123] = "openBrace";
  CharacterCodes2[CharacterCodes2["openBracket"] = 91] = "openBracket";
  CharacterCodes2[CharacterCodes2["plus"] = 43] = "plus";
  CharacterCodes2[CharacterCodes2["slash"] = 47] = "slash";
  CharacterCodes2[CharacterCodes2["formFeed"] = 12] = "formFeed";
  CharacterCodes2[CharacterCodes2["tab"] = 9] = "tab";
})(CharacterCodes || (CharacterCodes = {}));

// node_modules/jsonc-parser/lib/esm/impl/string-intern.js
init_define_AI_KIT_FILES();
var cachedSpaces = new Array(20).fill(0).map((_2, index) => {
  return " ".repeat(index);
});
var maxCachedValues = 200;
var cachedBreakLinesWithSpaces = {
  " ": {
    "\n": new Array(maxCachedValues).fill(0).map((_2, index) => {
      return "\n" + " ".repeat(index);
    }),
    "\r": new Array(maxCachedValues).fill(0).map((_2, index) => {
      return "\r" + " ".repeat(index);
    }),
    "\r\n": new Array(maxCachedValues).fill(0).map((_2, index) => {
      return "\r\n" + " ".repeat(index);
    })
  },
  "	": {
    "\n": new Array(maxCachedValues).fill(0).map((_2, index) => {
      return "\n" + "	".repeat(index);
    }),
    "\r": new Array(maxCachedValues).fill(0).map((_2, index) => {
      return "\r" + "	".repeat(index);
    }),
    "\r\n": new Array(maxCachedValues).fill(0).map((_2, index) => {
      return "\r\n" + "	".repeat(index);
    })
  }
};

// node_modules/jsonc-parser/lib/esm/impl/edit.js
init_define_AI_KIT_FILES();

// node_modules/jsonc-parser/lib/esm/impl/parser.js
init_define_AI_KIT_FILES();
var ParseOptions;
(function(ParseOptions2) {
  ParseOptions2.DEFAULT = {
    allowTrailingComma: false
  };
})(ParseOptions || (ParseOptions = {}));
function parse2(text, errors = [], options = ParseOptions.DEFAULT) {
  let currentProperty = null;
  let currentParent = [];
  const previousParents = [];
  function onValue(value) {
    if (Array.isArray(currentParent)) {
      currentParent.push(value);
    } else if (currentProperty !== null) {
      currentParent[currentProperty] = value;
    }
  }
  const visitor = {
    onObjectBegin: () => {
      const object = {};
      onValue(object);
      previousParents.push(currentParent);
      currentParent = object;
      currentProperty = null;
    },
    onObjectProperty: (name) => {
      currentProperty = name;
    },
    onObjectEnd: () => {
      currentParent = previousParents.pop();
    },
    onArrayBegin: () => {
      const array = [];
      onValue(array);
      previousParents.push(currentParent);
      currentParent = array;
      currentProperty = null;
    },
    onArrayEnd: () => {
      currentParent = previousParents.pop();
    },
    onLiteralValue: onValue,
    onError: (error, offset, length) => {
      errors.push({ error, offset, length });
    }
  };
  visit(text, visitor, options);
  return currentParent[0];
}
function visit(text, visitor, options = ParseOptions.DEFAULT) {
  const _scanner = createScanner(text, false);
  const _jsonPath = [];
  let suppressedCallbacks = 0;
  function toNoArgVisit(visitFunction) {
    return visitFunction ? () => suppressedCallbacks === 0 && visitFunction(_scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter()) : () => true;
  }
  function toOneArgVisit(visitFunction) {
    return visitFunction ? (arg) => suppressedCallbacks === 0 && visitFunction(arg, _scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter()) : () => true;
  }
  function toOneArgVisitWithPath(visitFunction) {
    return visitFunction ? (arg) => suppressedCallbacks === 0 && visitFunction(arg, _scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter(), () => _jsonPath.slice()) : () => true;
  }
  function toBeginVisit(visitFunction) {
    return visitFunction ? () => {
      if (suppressedCallbacks > 0) {
        suppressedCallbacks++;
      } else {
        let cbReturn = visitFunction(_scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter(), () => _jsonPath.slice());
        if (cbReturn === false) {
          suppressedCallbacks = 1;
        }
      }
    } : () => true;
  }
  function toEndVisit(visitFunction) {
    return visitFunction ? () => {
      if (suppressedCallbacks > 0) {
        suppressedCallbacks--;
      }
      if (suppressedCallbacks === 0) {
        visitFunction(_scanner.getTokenOffset(), _scanner.getTokenLength(), _scanner.getTokenStartLine(), _scanner.getTokenStartCharacter());
      }
    } : () => true;
  }
  const onObjectBegin = toBeginVisit(visitor.onObjectBegin), onObjectProperty = toOneArgVisitWithPath(visitor.onObjectProperty), onObjectEnd = toEndVisit(visitor.onObjectEnd), onArrayBegin = toBeginVisit(visitor.onArrayBegin), onArrayEnd = toEndVisit(visitor.onArrayEnd), onLiteralValue = toOneArgVisitWithPath(visitor.onLiteralValue), onSeparator = toOneArgVisit(visitor.onSeparator), onComment = toNoArgVisit(visitor.onComment), onError = toOneArgVisit(visitor.onError);
  const disallowComments = options && options.disallowComments;
  const allowTrailingComma = options && options.allowTrailingComma;
  function scanNext() {
    while (true) {
      const token = _scanner.scan();
      switch (_scanner.getTokenError()) {
        case 4:
          handleError(
            14
            /* ParseErrorCode.InvalidUnicode */
          );
          break;
        case 5:
          handleError(
            15
            /* ParseErrorCode.InvalidEscapeCharacter */
          );
          break;
        case 3:
          handleError(
            13
            /* ParseErrorCode.UnexpectedEndOfNumber */
          );
          break;
        case 1:
          if (!disallowComments) {
            handleError(
              11
              /* ParseErrorCode.UnexpectedEndOfComment */
            );
          }
          break;
        case 2:
          handleError(
            12
            /* ParseErrorCode.UnexpectedEndOfString */
          );
          break;
        case 6:
          handleError(
            16
            /* ParseErrorCode.InvalidCharacter */
          );
          break;
      }
      switch (token) {
        case 12:
        case 13:
          if (disallowComments) {
            handleError(
              10
              /* ParseErrorCode.InvalidCommentToken */
            );
          } else {
            onComment();
          }
          break;
        case 16:
          handleError(
            1
            /* ParseErrorCode.InvalidSymbol */
          );
          break;
        case 15:
        case 14:
          break;
        default:
          return token;
      }
    }
  }
  function handleError(error, skipUntilAfter = [], skipUntil = []) {
    onError(error);
    if (skipUntilAfter.length + skipUntil.length > 0) {
      let token = _scanner.getToken();
      while (token !== 17) {
        if (skipUntilAfter.indexOf(token) !== -1) {
          scanNext();
          break;
        } else if (skipUntil.indexOf(token) !== -1) {
          break;
        }
        token = scanNext();
      }
    }
  }
  function parseString(isValue) {
    const value = _scanner.getTokenValue();
    if (isValue) {
      onLiteralValue(value);
    } else {
      onObjectProperty(value);
      _jsonPath.push(value);
    }
    scanNext();
    return true;
  }
  function parseLiteral() {
    switch (_scanner.getToken()) {
      case 11:
        const tokenValue = _scanner.getTokenValue();
        let value = Number(tokenValue);
        if (isNaN(value)) {
          handleError(
            2
            /* ParseErrorCode.InvalidNumberFormat */
          );
          value = 0;
        }
        onLiteralValue(value);
        break;
      case 7:
        onLiteralValue(null);
        break;
      case 8:
        onLiteralValue(true);
        break;
      case 9:
        onLiteralValue(false);
        break;
      default:
        return false;
    }
    scanNext();
    return true;
  }
  function parseProperty() {
    if (_scanner.getToken() !== 10) {
      handleError(3, [], [
        2,
        5
        /* SyntaxKind.CommaToken */
      ]);
      return false;
    }
    parseString(false);
    if (_scanner.getToken() === 6) {
      onSeparator(":");
      scanNext();
      if (!parseValue()) {
        handleError(4, [], [
          2,
          5
          /* SyntaxKind.CommaToken */
        ]);
      }
    } else {
      handleError(5, [], [
        2,
        5
        /* SyntaxKind.CommaToken */
      ]);
    }
    _jsonPath.pop();
    return true;
  }
  function parseObject() {
    onObjectBegin();
    scanNext();
    let needsComma = false;
    while (_scanner.getToken() !== 2 && _scanner.getToken() !== 17) {
      if (_scanner.getToken() === 5) {
        if (!needsComma) {
          handleError(4, [], []);
        }
        onSeparator(",");
        scanNext();
        if (_scanner.getToken() === 2 && allowTrailingComma) {
          break;
        }
      } else if (needsComma) {
        handleError(6, [], []);
      }
      if (!parseProperty()) {
        handleError(4, [], [
          2,
          5
          /* SyntaxKind.CommaToken */
        ]);
      }
      needsComma = true;
    }
    onObjectEnd();
    if (_scanner.getToken() !== 2) {
      handleError(7, [
        2
        /* SyntaxKind.CloseBraceToken */
      ], []);
    } else {
      scanNext();
    }
    return true;
  }
  function parseArray() {
    onArrayBegin();
    scanNext();
    let isFirstElement = true;
    let needsComma = false;
    while (_scanner.getToken() !== 4 && _scanner.getToken() !== 17) {
      if (_scanner.getToken() === 5) {
        if (!needsComma) {
          handleError(4, [], []);
        }
        onSeparator(",");
        scanNext();
        if (_scanner.getToken() === 4 && allowTrailingComma) {
          break;
        }
      } else if (needsComma) {
        handleError(6, [], []);
      }
      if (isFirstElement) {
        _jsonPath.push(0);
        isFirstElement = false;
      } else {
        _jsonPath[_jsonPath.length - 1]++;
      }
      if (!parseValue()) {
        handleError(4, [], [
          4,
          5
          /* SyntaxKind.CommaToken */
        ]);
      }
      needsComma = true;
    }
    onArrayEnd();
    if (!isFirstElement) {
      _jsonPath.pop();
    }
    if (_scanner.getToken() !== 4) {
      handleError(8, [
        4
        /* SyntaxKind.CloseBracketToken */
      ], []);
    } else {
      scanNext();
    }
    return true;
  }
  function parseValue() {
    switch (_scanner.getToken()) {
      case 3:
        return parseArray();
      case 1:
        return parseObject();
      case 10:
        return parseString(true);
      default:
        return parseLiteral();
    }
  }
  scanNext();
  if (_scanner.getToken() === 17) {
    if (options.allowEmptyContent) {
      return true;
    }
    handleError(4, [], []);
    return false;
  }
  if (!parseValue()) {
    handleError(4, [], []);
    return false;
  }
  if (_scanner.getToken() !== 17) {
    handleError(9, [], []);
  }
  return true;
}

// node_modules/jsonc-parser/lib/esm/main.js
var ScanError;
(function(ScanError2) {
  ScanError2[ScanError2["None"] = 0] = "None";
  ScanError2[ScanError2["UnexpectedEndOfComment"] = 1] = "UnexpectedEndOfComment";
  ScanError2[ScanError2["UnexpectedEndOfString"] = 2] = "UnexpectedEndOfString";
  ScanError2[ScanError2["UnexpectedEndOfNumber"] = 3] = "UnexpectedEndOfNumber";
  ScanError2[ScanError2["InvalidUnicode"] = 4] = "InvalidUnicode";
  ScanError2[ScanError2["InvalidEscapeCharacter"] = 5] = "InvalidEscapeCharacter";
  ScanError2[ScanError2["InvalidCharacter"] = 6] = "InvalidCharacter";
})(ScanError || (ScanError = {}));
var SyntaxKind;
(function(SyntaxKind2) {
  SyntaxKind2[SyntaxKind2["OpenBraceToken"] = 1] = "OpenBraceToken";
  SyntaxKind2[SyntaxKind2["CloseBraceToken"] = 2] = "CloseBraceToken";
  SyntaxKind2[SyntaxKind2["OpenBracketToken"] = 3] = "OpenBracketToken";
  SyntaxKind2[SyntaxKind2["CloseBracketToken"] = 4] = "CloseBracketToken";
  SyntaxKind2[SyntaxKind2["CommaToken"] = 5] = "CommaToken";
  SyntaxKind2[SyntaxKind2["ColonToken"] = 6] = "ColonToken";
  SyntaxKind2[SyntaxKind2["NullKeyword"] = 7] = "NullKeyword";
  SyntaxKind2[SyntaxKind2["TrueKeyword"] = 8] = "TrueKeyword";
  SyntaxKind2[SyntaxKind2["FalseKeyword"] = 9] = "FalseKeyword";
  SyntaxKind2[SyntaxKind2["StringLiteral"] = 10] = "StringLiteral";
  SyntaxKind2[SyntaxKind2["NumericLiteral"] = 11] = "NumericLiteral";
  SyntaxKind2[SyntaxKind2["LineCommentTrivia"] = 12] = "LineCommentTrivia";
  SyntaxKind2[SyntaxKind2["BlockCommentTrivia"] = 13] = "BlockCommentTrivia";
  SyntaxKind2[SyntaxKind2["LineBreakTrivia"] = 14] = "LineBreakTrivia";
  SyntaxKind2[SyntaxKind2["Trivia"] = 15] = "Trivia";
  SyntaxKind2[SyntaxKind2["Unknown"] = 16] = "Unknown";
  SyntaxKind2[SyntaxKind2["EOF"] = 17] = "EOF";
})(SyntaxKind || (SyntaxKind = {}));
var parse3 = parse2;
var ParseErrorCode;
(function(ParseErrorCode2) {
  ParseErrorCode2[ParseErrorCode2["InvalidSymbol"] = 1] = "InvalidSymbol";
  ParseErrorCode2[ParseErrorCode2["InvalidNumberFormat"] = 2] = "InvalidNumberFormat";
  ParseErrorCode2[ParseErrorCode2["PropertyNameExpected"] = 3] = "PropertyNameExpected";
  ParseErrorCode2[ParseErrorCode2["ValueExpected"] = 4] = "ValueExpected";
  ParseErrorCode2[ParseErrorCode2["ColonExpected"] = 5] = "ColonExpected";
  ParseErrorCode2[ParseErrorCode2["CommaExpected"] = 6] = "CommaExpected";
  ParseErrorCode2[ParseErrorCode2["CloseBraceExpected"] = 7] = "CloseBraceExpected";
  ParseErrorCode2[ParseErrorCode2["CloseBracketExpected"] = 8] = "CloseBracketExpected";
  ParseErrorCode2[ParseErrorCode2["EndOfFileExpected"] = 9] = "EndOfFileExpected";
  ParseErrorCode2[ParseErrorCode2["InvalidCommentToken"] = 10] = "InvalidCommentToken";
  ParseErrorCode2[ParseErrorCode2["UnexpectedEndOfComment"] = 11] = "UnexpectedEndOfComment";
  ParseErrorCode2[ParseErrorCode2["UnexpectedEndOfString"] = 12] = "UnexpectedEndOfString";
  ParseErrorCode2[ParseErrorCode2["UnexpectedEndOfNumber"] = 13] = "UnexpectedEndOfNumber";
  ParseErrorCode2[ParseErrorCode2["InvalidUnicode"] = 14] = "InvalidUnicode";
  ParseErrorCode2[ParseErrorCode2["InvalidEscapeCharacter"] = 15] = "InvalidEscapeCharacter";
  ParseErrorCode2[ParseErrorCode2["InvalidCharacter"] = 16] = "InvalidCharacter";
})(ParseErrorCode || (ParseErrorCode = {}));
function printParseErrorCode(code) {
  switch (code) {
    case 1:
      return "InvalidSymbol";
    case 2:
      return "InvalidNumberFormat";
    case 3:
      return "PropertyNameExpected";
    case 4:
      return "ValueExpected";
    case 5:
      return "ColonExpected";
    case 6:
      return "CommaExpected";
    case 7:
      return "CloseBraceExpected";
    case 8:
      return "CloseBracketExpected";
    case 9:
      return "EndOfFileExpected";
    case 10:
      return "InvalidCommentToken";
    case 11:
      return "UnexpectedEndOfComment";
    case 12:
      return "UnexpectedEndOfString";
    case 13:
      return "UnexpectedEndOfNumber";
    case 14:
      return "InvalidUnicode";
    case 15:
      return "InvalidEscapeCharacter";
    case 16:
      return "InvalidCharacter";
  }
  return "<unknown ParseErrorCode>";
}

// cli/src/utils/jsonc-parse.ts
var PARSE_OPTIONS = {
  allowTrailingComma: true,
  disallowComments: false,
  allowEmptyContent: false
};
function parseJsonc(source) {
  const errors = [];
  const data = parse3(source, errors, PARSE_OPTIONS);
  if (errors.length > 0) {
    const first = errors[0];
    const code = printParseErrorCode(first.error);
    throw new Error(`JSONC parse error: ${code} at offset ${first.offset}`);
  }
  return data;
}

// cli/src/utils/vite-template-cleanup.ts
init_define_AI_KIT_FILES();
var import_node_fs4 = __toESM(require("node:fs"));
var import_node_path4 = __toESM(require("node:path"));
var VITE_INDEX_CSS_PATTERNS = [
  {
    name: ":root (font/color/bg defaults)",
    pattern: /:root\s*\{[^}]*font-family:\s*system-ui,\s*Avenir,\s*Helvetica,\s*Arial,\s*sans-serif;[^}]*color-scheme:\s*light dark;[^}]*background-color:\s*#242424;[^}]*\}\s*/m
  },
  {
    name: "a (link colors)",
    pattern: /a\s*\{\s*font-weight:\s*500;\s*color:\s*#646cff;\s*text-decoration:\s*inherit;\s*\}\s*/m
  },
  {
    name: "a:hover",
    pattern: /a:hover\s*\{\s*color:\s*#535bf2;\s*\}\s*/m
  },
  {
    name: "body (flex centering)",
    pattern: /body\s*\{\s*margin:\s*0;\s*display:\s*flex;\s*place-items:\s*center;\s*min-width:\s*320px;\s*min-height:\s*100vh;\s*\}\s*/m
  },
  {
    name: "h1 (huge size)",
    pattern: /h1\s*\{\s*font-size:\s*3\.2em;\s*line-height:\s*1\.1;\s*\}\s*/m
  },
  {
    name: "button (default styles)",
    pattern: /button\s*\{\s*border-radius:\s*8px;\s*border:\s*1px solid transparent;\s*padding:\s*0\.6em 1\.2em;[^}]*background-color:\s*#1a1a1a;[^}]*\}\s*/m
  },
  {
    name: "button:hover",
    pattern: /button:hover\s*\{\s*border-color:\s*#646cff;\s*\}\s*/m
  },
  {
    name: "button:focus",
    pattern: /button:focus,\s*button:focus-visible\s*\{\s*outline:\s*4px auto -webkit-focus-ring-color;\s*\}\s*/m
  },
  {
    name: "@media light mode overrides",
    pattern: /@media\s*\(prefers-color-scheme:\s*light\)\s*\{\s*:root\s*\{\s*color:\s*#213547;\s*background-color:\s*#ffffff;\s*\}[^@]*?button\s*\{\s*background-color:\s*#f9f9f9;\s*\}\s*\}\s*/m
  }
];
var VITE_APP_CSS_PATTERNS = [
  {
    name: "#root (max-width + text-align:center)",
    pattern: /#root\s*\{\s*max-width:\s*1280px;\s*margin:\s*0 auto;\s*padding:\s*2rem;\s*text-align:\s*center;\s*\}\s*/m
  },
  {
    name: ".logo (spin animation set)",
    pattern: /\.logo\s*\{[^}]*height:\s*6em;[^}]*padding:\s*1\.5em;[^}]*will-change:\s*filter;[^}]*\}\s*/m
  },
  {
    name: ".logo:hover",
    pattern: /\.logo:hover\s*\{\s*filter:\s*drop-shadow\(0 0 2em #646cffaa\);\s*\}\s*/m
  },
  {
    name: ".logo.react:hover",
    pattern: /\.logo\.react:hover\s*\{\s*filter:\s*drop-shadow\(0 0 2em #61dafbaa\);\s*\}\s*/m
  },
  {
    name: "@keyframes logo-spin",
    pattern: /@keyframes\s+logo-spin\s*\{\s*from\s*\{\s*transform:\s*rotate\(0deg\);\s*\}\s*to\s*\{\s*transform:\s*rotate\(360deg\);\s*\}\s*\}\s*/m
  },
  {
    name: "@media logo-spin animation",
    pattern: /@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{\s*a:nth-of-type\(2\)\s*\.logo\s*\{\s*animation:\s*logo-spin[^}]*\}\s*\}\s*/m
  },
  {
    name: ".card",
    pattern: /\.card\s*\{\s*padding:\s*2em;\s*\}\s*/m
  },
  {
    name: ".read-the-docs",
    pattern: /\.read-the-docs\s*\{\s*color:\s*#888;\s*\}\s*/m
  }
];
function scanFile(fullPath, relPath, patterns) {
  if (!import_node_fs4.default.existsSync(fullPath)) return null;
  const originalContent = import_node_fs4.default.readFileSync(fullPath, "utf-8");
  let cleanedContent = originalContent;
  const matches = [];
  for (const { name, pattern } of patterns) {
    const match = cleanedContent.match(pattern);
    if (match && match.index !== void 0) {
      const linesBefore = cleanedContent.slice(0, match.index).split("\n").length;
      const linesInMatch = match[0].split("\n").length;
      matches.push({
        file: relPath,
        name,
        startLine: linesBefore,
        endLine: linesBefore + linesInMatch - 1,
        preview: match[0].split("\n")[0].trim().slice(0, 60)
      });
      cleanedContent = cleanedContent.slice(0, match.index) + cleanedContent.slice(match.index + match[0].length);
    }
  }
  if (matches.length === 0) return null;
  cleanedContent = cleanedContent.replace(/\n{3,}/g, "\n\n").replace(/^\s+\n/gm, "\n").trimStart();
  return {
    file: relPath,
    fullPath,
    originalContent,
    cleanedContent,
    matches
  };
}
function scanViteTemplate(projectRoot) {
  const results = [];
  const indexCssPath = import_node_path4.default.join(projectRoot, "src/index.css");
  const indexResult = scanFile(indexCssPath, "src/index.css", VITE_INDEX_CSS_PATTERNS);
  if (indexResult) results.push(indexResult);
  const appCssPath = import_node_path4.default.join(projectRoot, "src/App.css");
  const appResult = scanFile(appCssPath, "src/App.css", VITE_APP_CSS_PATTERNS);
  if (appResult) results.push(appResult);
  return results;
}
function applyCleanup(result) {
  const backupPath = result.fullPath + ".bak";
  import_node_fs4.default.writeFileSync(backupPath, result.originalContent, "utf-8");
  import_node_fs4.default.writeFileSync(result.fullPath, result.cleanedContent, "utf-8");
}

// cli/src/commands/init.ts
var CSS_CANDIDATES = [
  "src/app/globals.css",
  "app/globals.css",
  "src/index.css",
  "src/styles/globals.css",
  "styles/globals.css"
];
var DEFAULT_CSS_PATH = "src/app/globals.css";
var DEFAULT_COMPONENTS_ALIAS = "@/components/ui";
var DEFAULT_UTILS_ALIAS = "@/lib/utils";
var INSTALL_PAGE = "https://7onic.design/components/installation";
var NEXT_TS_DOCS = "https://nextjs.org/docs/app/api-reference/config/typescript";
var VITE_TS_DOCS = "https://vitejs.dev/guide/features.html#typescript";
var CN_UTIL = `import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
`;
function pluralize(count, word) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}
function parseArgs(args) {
  const flagYes = args.includes("--yes") || args.includes("-y");
  const flagClaude = args.includes("--claude");
  const tailwindFlagIdx = args.indexOf("--tailwind");
  if (tailwindFlagIdx === -1) {
    return { flagYes, flagClaude, forcedTailwindVersion: null, invalidTailwindFlag: null };
  }
  const raw = args[tailwindFlagIdx + 1] ?? "";
  if (raw === "v3" || raw === "3") return { flagYes, flagClaude, forcedTailwindVersion: 3, invalidTailwindFlag: null };
  if (raw === "v4" || raw === "4") return { flagYes, flagClaude, forcedTailwindVersion: 4, invalidTailwindFlag: null };
  return { flagYes, flagClaude, forcedTailwindVersion: null, invalidTailwindFlag: raw };
}
async function init(args) {
  const { flagYes, flagClaude, forcedTailwindVersion, invalidTailwindFlag } = parseArgs(args);
  mt(import_picocolors.default.bold("7onic init"));
  if (invalidTailwindFlag !== null) {
    O2.warn(`Invalid --tailwind value: "${invalidTailwindFlag || "(empty)"}". Use v3 or v4.`);
  }
  const projectRoot = findProjectRoot(process.cwd());
  if (!projectRoot) {
    gracefulExit({
      message: "No package.json found.",
      hint: "Run this command inside a project directory.",
      link: INSTALL_PAGE
    });
  }
  if (configExists(projectRoot) && !flagYes) {
    const overwrite = await ot2({ message: "7onic.json already exists. Overwrite?" });
    if (q(overwrite) || !overwrite) userCancel();
  }
  const framework = detectFramework(projectRoot);
  if (!framework) {
    gracefulExit({
      message: "We could not detect a supported framework (Next.js or Vite).",
      hint: "Create a Next.js or Vite project first, then run `npx 7onic init` inside it.",
      link: INSTALL_PAGE
    });
  }
  if (!pathExists(projectRoot, "tsconfig.json")) {
    gracefulExit({
      message: "7onic requires TypeScript, but `tsconfig.json` was not found.",
      link: framework.kind === "next" ? NEXT_TS_DOCS : VITE_TS_DOCS
    });
  }
  const tailwind = detectTailwind(projectRoot);
  if (!tailwind) {
    gracefulExit({
      message: "No Tailwind CSS configuration found.",
      hint: "Install Tailwind first, then re-run `npx 7onic init`.",
      link: `${INSTALL_PAGE}#${framework.kind}-v4`
    });
  }
  const pm = detectPackageManager(projectRoot);
  let needsTypesNode = false;
  if (framework.kind === "vite") {
    needsTypesNode = await ensureViteAlias(projectRoot, framework);
  }
  if (hasDependency(projectRoot, "@7onic-ui/react")) {
    O2.info(
      "@7onic-ui/react detected \u2014 CLI copies source files for customization.\n  Use one method per component to avoid duplicates."
    );
  }
  const { tailwindVersion, cssPath, componentsAlias, utilsAlias } = await resolveConfig(projectRoot, { flagYes, forcedTailwindVersion, tailwind });
  await installBaseDeps(projectRoot, pm, needsTypesNode);
  injectCssImports(projectRoot, cssPath, tailwindVersion);
  if (framework.kind === "vite") {
    cleanupViteStub(projectRoot);
  }
  if (framework.kind === "next" && tailwindVersion === 4) {
    wrapStarResetIfPresent(projectRoot, cssPath);
  }
  if (tailwindVersion === 3 && tailwind.version === 3) {
    showV3PresetNote(projectRoot, tailwind.configPath);
  }
  ensureCnUtility(projectRoot, utilsAlias);
  const v3ConfigPath = tailwindVersion === 3 && tailwind.version === 3 ? tailwind.configPath : void 0;
  const finalConfig = {
    $schema: "https://7onic.design/schema/7onic.json",
    tailwind: {
      version: tailwindVersion,
      ...v3ConfigPath !== void 0 ? { config: v3ConfigPath } : {},
      css: cssPath
    },
    aliases: {
      components: componentsAlias,
      utils: utilsAlias
    }
  };
  writeConfig(projectRoot, finalConfig);
  O2.success("Created 7onic.json");
  await maybeInstallAiKit(projectRoot, { flagYes, flagClaude });
  gt(`Done! Run ${import_picocolors.default.cyan("npx 7onic add <component>")} to add components.`);
}
async function resolveConfig(projectRoot, { flagYes, forcedTailwindVersion, tailwind }) {
  const cssDefault = findFirstExisting(projectRoot, CSS_CANDIDATES) ?? DEFAULT_CSS_PATH;
  if (flagYes) {
    const tailwindVersion = forcedTailwindVersion ?? tailwind.version;
    O2.info(`Using defaults: Tailwind v${tailwindVersion}, CSS: ${cssDefault}`);
    return {
      componentsAlias: DEFAULT_COMPONENTS_ALIAS,
      utilsAlias: DEFAULT_UTILS_ALIAS,
      tailwindVersion,
      cssPath: cssDefault
    };
  }
  return await dt(
    {
      componentsAlias: () => Ot({ message: "Components path alias", placeholder: DEFAULT_COMPONENTS_ALIAS, defaultValue: DEFAULT_COMPONENTS_ALIAS }),
      utilsAlias: () => Ot({ message: "Utils path alias", placeholder: DEFAULT_UTILS_ALIAS, defaultValue: DEFAULT_UTILS_ALIAS }),
      tailwindVersion: () => _t({
        message: `Tailwind version (detected: v${tailwind.version})`,
        options: [
          { value: 3, label: "Tailwind v3" },
          { value: 4, label: "Tailwind v4" }
        ],
        initialValue: forcedTailwindVersion ?? tailwind.version
      }),
      cssPath: () => Ot({ message: "CSS file path", placeholder: cssDefault, defaultValue: cssDefault })
    },
    { onCancel: () => userCancel() }
  );
}
var BASE_DEPS = ["@7onic-ui/tokens", "clsx", "tailwind-merge", "class-variance-authority"];
async function installBaseDeps(projectRoot, pm, needsTypesNode) {
  const s = fe();
  s.start(`Installing dependencies (${pm})...`);
  try {
    installDeps([...BASE_DEPS], { cwd: projectRoot, pm });
    if (needsTypesNode) installDeps(["@types/node"], { cwd: projectRoot, pm, dev: true });
    s.stop("Dependencies installed");
  } catch (err) {
    s.stop("Failed to install dependencies");
    gracefulExit({
      message: "Failed to install dependencies.",
      hint: err instanceof Error ? err.message : String(err)
    });
  }
}
function injectCssImports(projectRoot, cssPath, version) {
  const cssFullPath = import_node_path5.default.join(projectRoot, cssPath);
  if (!import_node_fs5.default.existsSync(cssFullPath)) {
    import_node_fs5.default.mkdirSync(import_node_path5.default.dirname(cssFullPath), { recursive: true });
    import_node_fs5.default.writeFileSync(cssFullPath, buildCssImports({ version, includeTailwind: true }), "utf-8");
    O2.success(`Created ${cssPath} with token imports`);
    return;
  }
  const content = import_node_fs5.default.readFileSync(cssFullPath, "utf-8");
  const required = requiredTokenImports(version);
  const missing = required.filter((line) => !content.includes(line));
  if (missing.length === 0) {
    O2.info(`Token imports already present in ${cssPath}`);
    return;
  }
  const updated = mergeCssImports(content, missing, version);
  import_node_fs5.default.writeFileSync(cssFullPath, updated, "utf-8");
  O2.success(`Added token imports to ${cssPath}`);
}
function mergeCssImports(content, missingLines, version) {
  const block = missingLines.join("\n") + "\n";
  if (version === 4) {
    const twMatch = content.match(/@import\s+["']tailwindcss["'].*\n/);
    if (twMatch) {
      const insertAt = (twMatch.index ?? 0) + twMatch[0].length;
      return content.slice(0, insertAt) + block + content.slice(insertAt);
    }
    return `${buildCssImports({ version: 4, includeTailwind: true })}
${content}`;
  }
  const hasTailwindDirectives = /@tailwind\s+(base|components|utilities)/.test(content);
  if (hasTailwindDirectives) return `${block}
${content}`;
  return `${buildCssImports({ version: 3, includeTailwind: true })}
${content}`;
}
function cleanupViteStub(projectRoot) {
  const scanResults = scanViteTemplate(projectRoot);
  if (scanResults.length === 0) return;
  for (const result of scanResults) {
    applyCleanup(result);
  }
  const summary = scanResults.map((r) => `  ${r.file} (${pluralize(r.matches.length, "block")})`).join("\n");
  const backups = scanResults.map((r) => `${r.file}.bak`).join(", ");
  O2.success(
    `Vite template boilerplate cleaned
${summary}
  Backup: ${backups}
  Restore from .bak files if needed.`
  );
}
function wrapStarResetIfPresent(projectRoot, cssPath) {
  const fullPath = import_node_path5.default.join(projectRoot, cssPath);
  if (!import_node_fs5.default.existsSync(fullPath)) return;
  const original = import_node_fs5.default.readFileSync(fullPath, "utf-8");
  const { wrappedCount, output } = wrapStarReset(original);
  if (wrappedCount === 0) return;
  import_node_fs5.default.writeFileSync(fullPath + ".bak", original, "utf-8");
  import_node_fs5.default.writeFileSync(fullPath, output, "utf-8");
  O2.success(
    `Wrapped \`*\` reset in @layer base (Tailwind v4 conflict prevention)
  ${cssPath} (${pluralize(wrappedCount, "block")})
  Backup: ${cssPath}.bak`
  );
}
function showV3PresetNote(projectRoot, configPath) {
  const configFullPath = import_node_path5.default.join(projectRoot, configPath);
  if (!import_node_fs5.default.existsSync(configFullPath)) return;
  const content = import_node_fs5.default.readFileSync(configFullPath, "utf-8");
  if (content.includes("@7onic-ui/tokens/tailwind/v3-preset")) {
    O2.info("7onic preset already in Tailwind config");
    return;
  }
  wt(
    `Add the 7onic preset to your ${configPath}:

` + import_picocolors.default.dim(`  module.exports = {
`) + import_picocolors.default.green(`    presets: [require('@7onic-ui/tokens/tailwind/v3-preset')],
`) + import_picocolors.default.dim(`    // ... rest of config
`) + import_picocolors.default.dim(`  }`),
    "Tailwind v3 Setup"
  );
}
function ensureCnUtility(projectRoot, utilsAlias) {
  const utilsPath = resolveAliasPath(projectRoot, utilsAlias);
  if (!utilsPath) {
    O2.warn(
      `Skipping cn() utility \u2014 utils alias "${utilsAlias}" must start with "@/".
  Re-run with a \`@/\`-prefixed alias, or create the cn() helper manually.`
    );
    return;
  }
  const utilsFullPath = utilsPath + ".ts";
  const relPath = import_node_path5.default.relative(projectRoot, utilsFullPath);
  if (!import_node_fs5.default.existsSync(utilsFullPath)) {
    import_node_fs5.default.mkdirSync(import_node_path5.default.dirname(utilsFullPath), { recursive: true });
    import_node_fs5.default.writeFileSync(utilsFullPath, CN_UTIL, "utf-8");
    O2.success(`Created ${relPath}`);
    return;
  }
  const content = import_node_fs5.default.readFileSync(utilsFullPath, "utf-8");
  if (!content.includes("tailwind-merge")) {
    O2.warn(
      `${relPath} exists but does not import tailwind-merge.
  7onic components require cn() with tailwind-merge.`
    );
    return;
  }
  O2.info("cn() utility already exists");
}
async function ensureViteAlias(projectRoot, framework) {
  const tsconfigName = framework.hasTsconfigApp ? "tsconfig.app.json" : "tsconfig.json";
  const tsconfigPath = import_node_path5.default.join(projectRoot, tsconfigName);
  const viteConfigPath = import_node_path5.default.join(projectRoot, framework.configPath);
  const tsconfigHasAlias = readTsconfigAlias(tsconfigPath);
  const viteHasAlias = readViteAlias(viteConfigPath);
  if (tsconfigHasAlias && viteHasAlias) {
    O2.info("@/ path alias already configured (tsconfig + vite.config)");
    return false;
  }
  let viteWasPatched = false;
  const failures = [];
  if (!tsconfigHasAlias) {
    const result = patchTsconfigAlias(tsconfigPath);
    if (!result.ok) failures.push(`${tsconfigName}: ${result.error}`);
  }
  if (!viteHasAlias) {
    const result = patchViteConfigAlias(viteConfigPath);
    if (!result.ok) failures.push(`${framework.configPath}: ${result.error}`);
    else viteWasPatched = true;
  }
  if (failures.length > 0) {
    const lines = [
      "Could not auto-configure @/ path alias:",
      ...failures.map((f) => `  ${f}`),
      "",
      "Add manually:",
      `  ${tsconfigName} \u2192 compilerOptions.paths: { "@/*": ["./src/*"] }`,
      `  ${framework.configPath} \u2192 resolve: { alias: { "@": path.resolve(__dirname, "./src") } }`
    ];
    O2.warn(lines.join("\n"));
    return viteWasPatched;
  }
  O2.success(`Configured @/ path alias in ${tsconfigName} and ${framework.configPath}`);
  return viteWasPatched;
}
function readTsconfigAlias(tsconfigPath) {
  if (!import_node_fs5.default.existsSync(tsconfigPath)) return false;
  try {
    const raw = import_node_fs5.default.readFileSync(tsconfigPath, "utf-8");
    const tc = parseJsonc(raw);
    return Boolean(tc.compilerOptions?.paths?.["@/*"]);
  } catch {
    return false;
  }
}
function readViteAlias(viteConfigPath) {
  if (!import_node_fs5.default.existsSync(viteConfigPath)) return false;
  const content = import_node_fs5.default.readFileSync(viteConfigPath, "utf-8");
  return /['"]@['"]\s*:/.test(content);
}
function patchTsconfigAlias(tsconfigPath) {
  if (!import_node_fs5.default.existsSync(tsconfigPath)) {
    return { ok: false, error: "file not found" };
  }
  try {
    const raw = import_node_fs5.default.readFileSync(tsconfigPath, "utf-8");
    const tc = parseJsonc(raw);
    const compilerOptions = tc.compilerOptions ?? {};
    const existingPaths = compilerOptions.paths ?? {};
    const updated = {
      ...tc,
      compilerOptions: {
        ...compilerOptions,
        paths: { "@/*": ["./src/*"], ...existingPaths }
      }
    };
    import_node_fs5.default.writeFileSync(tsconfigPath, JSON.stringify(updated, null, 2) + "\n", "utf-8");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
function patchViteConfigAlias(viteConfigPath) {
  if (!import_node_fs5.default.existsSync(viteConfigPath)) {
    return { ok: false, error: "file not found" };
  }
  try {
    let content = import_node_fs5.default.readFileSync(viteConfigPath, "utf-8");
    if (!/import\s+path\s+from\s+['"]path['"]/.test(content)) {
      const importMatches = [...content.matchAll(/^import .+$/gm)];
      const lastImport = importMatches.at(-1);
      if (lastImport?.index !== void 0) {
        const insertAt = lastImport.index + lastImport[0].length;
        content = content.slice(0, insertAt) + "\nimport path from 'path'" + content.slice(insertAt);
      }
    }
    const openRegex = /defineConfig\s*\(\s*\{/;
    const openMatch = openRegex.exec(content);
    if (!openMatch) {
      return { ok: false, error: "could not find `defineConfig({ ... })` \u2014 manual setup required" };
    }
    const braceOpenIdx = openMatch.index + openMatch[0].length - 1;
    const closeIdx = findMatchingBrace(content, braceOpenIdx);
    if (closeIdx === -1) {
      return { ok: false, error: "unmatched braces in `defineConfig({})` \u2014 manual setup required" };
    }
    const before = content.slice(0, closeIdx).trimEnd();
    const lastChar = before.slice(-1);
    const comma = lastChar === "{" || lastChar === "," ? "" : ",";
    const resolveBlock = `${comma}
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
`;
    content = before + resolveBlock + content.slice(closeIdx);
    import_node_fs5.default.writeFileSync(viteConfigPath, content, "utf-8");
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
function findMatchingBrace(source, openIdx) {
  let depth = 1;
  for (let i = openIdx + 1; i < source.length; i++) {
    const c2 = source[i];
    if (c2 === "{") depth++;
    else if (c2 === "}") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}
function resolveAliasPath(projectRoot, alias) {
  if (!alias.startsWith("@/")) return null;
  return import_node_path5.default.join(projectRoot, "src", alias.slice(2));
}
async function maybeInstallAiKit(projectRoot, opts) {
  let install = opts.flagClaude;
  if (!install && !opts.flagYes) {
    const answer = await ot2({
      message: "Install the 7onic AI Kit (.claude/ skills + design agent for Claude Code and other AI agents)?",
      initialValue: false
    });
    if (q(answer)) return;
    install = answer;
  }
  if (!install) return;
  let created = 0;
  let updated = 0;
  let unchanged = 0;
  for (const [rel, content] of Object.entries(define_AI_KIT_FILES_default)) {
    const dest = import_node_path5.default.join(projectRoot, ".claude", rel);
    import_node_fs5.default.mkdirSync(import_node_path5.default.dirname(dest), { recursive: true });
    if (import_node_fs5.default.existsSync(dest)) {
      if (import_node_fs5.default.readFileSync(dest, "utf8") === content) {
        unchanged++;
        continue;
      }
      updated++;
    } else {
      created++;
    }
    import_node_fs5.default.writeFileSync(dest, content);
  }
  O2.success(
    `AI Kit installed to .claude/ (${created} created, ${updated} updated, ${unchanged} unchanged)`
  );
  O2.info("Tip: on Claude Code, the 7onic-design plugin provides the same kit plus the MCP server.");
}

// cli/src/commands/add.ts
init_define_AI_KIT_FILES();
var import_node_fs6 = __toESM(require("node:fs"));
var import_node_path6 = __toESM(require("node:path"));
var import_picocolors3 = __toESM(require_picocolors());

// cli/src/utils/rewrite-imports.ts
init_define_AI_KIT_FILES();
function rewriteImports(content, utilsAlias) {
  return content.replace(
    /from ['"]@\/lib\/utils['"]/g,
    `from '${utilsAlias}'`
  );
}

// cli/src/utils/logger.ts
init_define_AI_KIT_FILES();
var import_picocolors2 = __toESM(require_picocolors());
var logger = {
  info(msg) {
    console.log(import_picocolors2.default.cyan("i"), msg);
  },
  success(msg) {
    console.log(import_picocolors2.default.green("\u2713"), msg);
  },
  warn(msg) {
    console.log(import_picocolors2.default.yellow("!"), msg);
  },
  error(msg) {
    console.error(import_picocolors2.default.red("\u2717"), msg);
  },
  break() {
    console.log("");
  },
  title(msg) {
    console.log(import_picocolors2.default.bold(msg));
  }
};

// cli/src/registry/index.ts
init_define_AI_KIT_FILES();
var registry = {
  "accordion": {
    name: "accordion",
    dependencies: ["@radix-ui/react-accordion"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "accordion.tsx",
      content: `'use client'

import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Default chevron icon (built-in, no external dependency)
const DefaultChevronIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
)

// Context to pass style props from Accordion root to children
type AccordionStyleContextValue = {
  variant?: 'default' | 'bordered' | 'splitted'
  size?: 'sm' | 'default' | 'lg'
  iconPosition?: 'left' | 'right'
}
const AccordionStyleContext = React.createContext<AccordionStyleContextValue>({})
const useAccordionStyleContext = () => React.useContext(AccordionStyleContext)

// \u2500\u2500\u2500 Accordion (Root) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const accordionVariants = cva('w-full', {
  variants: {
    variant: {
      default: 'divide-y divide-border',
      bordered: 'divide-y divide-border border border-border rounded-xl',
      splitted: 'flex flex-col gap-3',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: 'single' | 'multiple'
  variant?: 'default' | 'bordered' | 'splitted'
  size?: 'sm' | 'default' | 'lg'
  iconPosition?: 'left' | 'right'
  collapsible?: boolean
  defaultValue?: string | string[]
  value?: string | string[]
  onValueChange?: ((value: string) => void) | ((value: string[]) => void)
  disabled?: boolean
}

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({ className, variant = 'default', size = 'default', iconPosition = 'right', type = 'single', collapsible = true, defaultValue, value, onValueChange, disabled, ...props }, ref) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Radix single/multiple union type conflict
    const restProps = props as any
    const sharedClassName = cn(accordionVariants({ variant }), className)

    const radixProps = type === 'multiple'
      ? {
          type: 'multiple' as const,
          defaultValue: defaultValue as string[] | undefined,
          value: value as string[] | undefined,
          onValueChange: onValueChange as ((value: string[]) => void) | undefined,
          disabled,
        }
      : {
          type: 'single' as const,
          collapsible,
          defaultValue: defaultValue as string | undefined,
          value: value as string | undefined,
          onValueChange: onValueChange as ((value: string) => void) | undefined,
          disabled,
        }

    return (
      <AccordionStyleContext.Provider value={{ variant, size, iconPosition }}>
          <AccordionPrimitive.Root
          ref={ref}
          className={sharedClassName}
          {...radixProps}
          {...restProps}
        />
      </AccordionStyleContext.Provider>
    )
  }
)
Accordion.displayName = 'Accordion'

// \u2500\u2500\u2500 AccordionItem \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const accordionItemVariants = cva('', {
  variants: {
    variant: {
      default: '',
      bordered: '',
      splitted: 'border border-border rounded-xl',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface AccordionItemProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>,
    Omit<VariantProps<typeof accordionItemVariants>, 'variant'> {}

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  AccordionItemProps
>(({ className, ...props }, ref) => {
  const { variant } = useAccordionStyleContext()
  return (
    <AccordionPrimitive.Item
      ref={ref}
      className={cn(accordionItemVariants({ variant }), className)}
      {...props}
    />
  )
})
AccordionItem.displayName = 'AccordionItem'

// \u2500\u2500\u2500 AccordionTrigger \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const accordionTriggerVariants = cva(
  [
    'flex flex-1 items-center gap-3 font-semibold text-foreground',
    'transition-all duration-micro ease-out cursor-pointer',
    'hover:bg-background-muted/50',
    'focus-visible:focus-ring focus-visible:rounded-md',
    'disabled:pointer-events-none disabled:text-text-subtle disabled:opacity-50',
    '[&[data-state=open]>svg.accordion-chevron]:rotate-180',
  ].join(' '),
  {
    variants: {
      size: {
        sm: 'py-3 px-4 text-sm',     // 13px
        default: 'py-4 px-4 text-md', // 14px
        lg: 'py-5 px-6 text-base',    // 16px
      },
      iconPosition: {
        left: 'flex-row',
        right: 'flex-row-reverse justify-between',
      },
    },
    defaultVariants: {
      size: 'default',
      iconPosition: 'right',
    },
  }
)

// Icon size per trigger size
const triggerIconSizeClasses = {
  sm: 'icon-xs',      // 14px
  default: 'icon-sm', // 16px
  lg: 'icon-sm',      // 16px
} as const

export interface AccordionTriggerProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> {
  /** Custom indicator icon (replaces default chevron) */
  icon?: React.ReactNode
}

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(({ className, children, icon, ...props }, ref) => {
  const { size, iconPosition } = useAccordionStyleContext()
  const resolvedSize = size || 'default'

  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        ref={ref}
        className={cn(
          'group',
          accordionTriggerVariants({ size: resolvedSize, iconPosition }),
          className
        )}
        {...props}
      >
        {icon || (
          <DefaultChevronIcon className={cn(
            'accordion-chevron shrink-0 text-text-muted transition-transform duration-normal',
            triggerIconSizeClasses[resolvedSize]
          )} />
        )}
        <span className="text-left">{children}</span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
})
AccordionTrigger.displayName = 'AccordionTrigger'

// \u2500\u2500\u2500 AccordionContent \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const accordionContentSizeClasses = {
  sm: 'px-4 pb-3 text-sm',
  default: 'px-4 pb-4 text-md',
  lg: 'px-6 pb-5 text-base',
} as const

export interface AccordionContentProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content> {}

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  AccordionContentProps
>(({ className, children, ...props }, ref) => {
  const { size } = useAccordionStyleContext()
  const resolvedSize = size || 'default'

  return (
    <AccordionPrimitive.Content
      ref={ref}
      className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
      {...props}
    >
      <div className={cn(
        'text-text-muted',
        accordionContentSizeClasses[resolvedSize],
        className
      )}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
})
AccordionContent.displayName = 'AccordionContent'

// \u2500\u2500\u2500 Exports \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  accordionVariants,
  accordionTriggerVariants,
}
`,
      type: "ui"
    }]
  },
  "alert": {
    name: "alert",
    dependencies: [],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "alert.tsx",
      content: `'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// \u2500\u2500\u2500 Built-in status icons (no external dependency) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
// All icons: Lucide-compatible 24\xD724 viewBox, strokeWidth=2, rounded caps/joins
// Info = circle + "i" | Success = circle + check | Warning = triangle + "!" | Error = circle + small \xD7
const InfoIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
)

const SuccessIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)

const WarningIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </svg>
)

const ErrorIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8v5" />
    <path d="M12 16h.01" />
  </svg>
)

const DefaultCloseIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
)

// \u2500\u2500\u2500 Status icon mapping \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const STATUS_ICONS: Record<AlertColor, React.FC<{ className?: string }>> = {
  info: InfoIcon,
  success: SuccessIcon,
  warning: WarningIcon,
  error: ErrorIcon,
}

// \u2500\u2500\u2500 Color \xD7 Variant class mapping \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
// Uses semantic tokens (*.tint, text-text-*) \u2014 same pattern as Badge
const colorMap = {
  info: {
    default: 'bg-info-tint text-text-info border-info/20',
    outline: 'bg-transparent text-text-info border-info',
    filled: 'bg-info text-info-foreground border-transparent',
  },
  success: {
    default: 'bg-success-tint text-text-success border-success/20',
    outline: 'bg-transparent text-text-success border-success',
    filled: 'bg-success text-success-foreground border-transparent',
  },
  warning: {
    default: 'bg-warning-tint text-text-warning border-warning/20',
    outline: 'bg-transparent text-text-warning border-warning',
    filled: 'bg-warning text-warning-foreground border-transparent',
  },
  error: {
    default: 'bg-error-tint text-text-error border-error/20',
    outline: 'bg-transparent text-text-error border-error',
    filled: 'bg-error text-error-foreground border-transparent',
  },
} as const

// \u2500\u2500\u2500 Alert variants \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const alertVariants = cva(
  'group relative flex items-center border w-full [&:has([data-alert-description])]:items-start',
  {
    variants: {
      size: {
        sm: 'gap-2 p-2.5 text-sm',
        default: 'gap-2.5 p-3.5 text-md',
        lg: 'gap-3 p-4 text-md',
      },
      radius: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        base: 'rounded',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        '3xl': 'rounded-3xl',
        full: 'rounded-full',
      },
    },
    defaultVariants: {
      size: 'default',
      radius: 'lg',
    },
  }
)

// \u2500\u2500\u2500 Size-dependent class maps \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const ICON_SIZE_MAP = {
  sm: 'icon-sm',                // 16px
  default: 'w-[18px] h-[18px]', // 18px \u2014 TOKEN-EXCEPTION: no 18px icon token
  lg: 'icon-md',                // 20px
} as const

/** Icon wrapper text class \u2014 matches title line-height for vertical alignment */
const ICON_LINE_MAP = {
  sm: 'text-sm',
  default: 'text-md',
  lg: 'text-base',
} as const

const TITLE_SIZE_MAP = {
  sm: 'text-sm font-semibold tracking-tight',
  default: 'text-md font-semibold tracking-tight',
  lg: 'text-base font-semibold tracking-tight',
} as const

const DESC_SIZE_MAP = {
  sm: 'text-xs mt-0.5',
  default: 'text-sm mt-0.5',
  lg: 'text-md mt-0.5',
} as const

// \u2500\u2500\u2500 Types \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export type AlertVariant = 'default' | 'outline' | 'filled'
export type AlertColor = 'info' | 'success' | 'warning' | 'error'
export type AlertSize = 'sm' | 'default' | 'lg'

// \u2500\u2500\u2500 Context \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
interface AlertContextValue {
  variant: AlertVariant
  color: AlertColor
  size: AlertSize
}

const AlertContext = React.createContext<AlertContextValue>({
  variant: 'default',
  color: 'info',
  size: 'default',
})

function useAlertContext() {
  return React.useContext(AlertContext)
}

// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
// Alert
// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550

// \u2500\u2500\u2500 Alert \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export interface AlertRootProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  /** Visual style */
  variant?: AlertVariant
  /** Semantic color (determines icon, colors, and ARIA role) */
  color?: AlertColor
  /** Size */
  size?: AlertSize
  /** Closable \u2014 shows close button */
  closable?: boolean
  /** Close callback */
  onClose?: () => void
  /** Custom close icon */
  closeIcon?: React.ReactNode
  /** Accessible label for the close button (screen readers) \u2014 localize per page */
  closeLabel?: string
  /** Custom status icon (overrides default) */
  icon?: React.ReactNode
  /** Hide the status icon entirely */
  hideIcon?: boolean
}

const Alert = React.forwardRef<HTMLDivElement, AlertRootProps>(
  ({
    className,
    variant = 'default',
    color = 'info',
    size = 'default',
    radius,
    closable = false,
    onClose,
    closeIcon,
    closeLabel = 'Close',
    icon,
    hideIcon = false,
    children,
    ...props
  }, ref) => {
    // error \u2192 role="alert" (assertive), others \u2192 role="status" (polite)
    const role = color === 'error' ? 'alert' : 'status'
    const colorClasses = colorMap[color][variant]
    const StatusIcon = STATUS_ICONS[color]

    return (
      <AlertContext.Provider value={{ variant, color, size }}>
        <div
          ref={ref}
          role={role}
          className={cn(
            alertVariants({ size, radius }),
            colorClasses,
            className,
          )}
          {...props}
        >
          {/* Icon */}
          {!hideIcon && (
            <span className={cn('shrink-0 flex items-center min-h-[1lh]', ICON_LINE_MAP[size])}>
              {icon || <StatusIcon className={ICON_SIZE_MAP[size]} />}
            </span>
          )}

          {/* Content area */}
          <div className="flex-1 min-w-0">
            {children}
          </div>

          {/* Close button */}
          {closable && (
            <button
              type="button"
              className={cn(
                'shrink-0 rounded-md p-1 opacity-70 hover:opacity-100 transition-opacity focus-visible:focus-ring',
                'group-has-[[data-alert-description]]:absolute',
                size === 'sm'
                  ? 'group-has-[[data-alert-description]]:top-2 group-has-[[data-alert-description]]:right-2'
                  : 'group-has-[[data-alert-description]]:top-3 group-has-[[data-alert-description]]:right-3',
              )}
              onClick={onClose}
              aria-label={closeLabel}
            >
              {closeIcon || <DefaultCloseIcon className="icon-sm" />}
            </button>
          )}
        </div>
      </AlertContext.Provider>
    )
  }
)
Alert.displayName = 'Alert'

// \u2500\u2500\u2500 AlertTitle \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export interface AlertTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

const AlertTitle = React.forwardRef<HTMLHeadingElement, AlertTitleProps>(
  ({ className, ...props }, ref) => {
    const { size } = useAlertContext()
    return (
      <h5
        ref={ref}
        className={cn(TITLE_SIZE_MAP[size], className)}
        {...props}
      />
    )
  }
)
AlertTitle.displayName = 'AlertTitle'

// \u2500\u2500\u2500 AlertDescription \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export interface AlertDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

const AlertDescription = React.forwardRef<HTMLParagraphElement, AlertDescriptionProps>(
  ({ className, ...props }, ref) => {
    const { variant, size } = useAlertContext()
    return (
      <p
        ref={ref}
        data-alert-description=""
        className={cn(
          DESC_SIZE_MAP[size],
          variant === 'filled' ? 'opacity-90' : 'opacity-80',
          className,
        )}
        {...props}
      />
    )
  }
)
AlertDescription.displayName = 'AlertDescription'

// \u2500\u2500\u2500 Exports \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export {
  Alert,
  AlertTitle,
  AlertDescription,
  alertVariants,
}
`,
      type: "ui"
    }]
  },
  "avatar": {
    name: "avatar",
    dependencies: ["@radix-ui/react-avatar"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "avatar.tsx",
      content: `'use client'

import * as React from 'react'
import * as AvatarPrimitive from '@radix-ui/react-avatar'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Avatar root variants
const avatarVariants = cva(
  'relative inline-flex items-center justify-center overflow-hidden bg-background-muted select-none',
  {
    variants: {
      size: {
        xs:      'w-6 h-6',        // 24px
        sm:      'w-8 h-8',        // 32px
        default: 'w-10 h-10',      // 40px
        lg:      'w-12 h-12',      // 48px
        xl:      'w-16 h-16',      // 64px
        '2xl':   'w-20 h-20',      // 80px
      },
      shape: {
        circle: 'rounded-full',
        square: 'rounded-xl',
      },
    },
    defaultVariants: { size: 'default', shape: 'circle' },
  }
)

// Status dot sizes per avatar size
const statusDotSizes = {
  xs:      'w-1.5 h-1.5',
  sm:      'w-2 h-2',
  default: 'w-2.5 h-2.5',
  lg:      'w-3 h-3',
  xl:      'w-3.5 h-3.5',
  '2xl':   'w-4 h-4',
}

// Status dot colors
const statusColors = {
  online:  'bg-success',
  offline: 'bg-text-muted',
  busy:    'bg-error',
  away:    'bg-warning',
}

// Fallback font sizes per avatar size
const fallbackFontSizes = {
  xs:      'text-2xs',
  sm:      'text-xs',
  default: 'text-sm',
  lg:      'text-base',
  xl:      'text-xl',
  '2xl':   'text-2xl',
}

// Negative margin per size for AvatarGroup overlap
const groupNegativeMargins = {
  xs:      '-space-x-1.5',
  sm:      '-space-x-2',
  default: '-space-x-2.5',
  lg:      '-space-x-3',
  xl:      '-space-x-4',
  '2xl':   '-space-x-5',
}

// Colorized fallback palette (12 colors \xD7 2 variants) \u2014 exception 13 in TOKEN-EXCEPTIONS.md
const avatarColors = [
  { vivid: { bg: 'bg-[#DC2626]', text: 'text-white' }, soft: { bg: 'bg-[#FEE2E2]', text: 'text-[#B91C1C]' } },  // red
  { vivid: { bg: 'bg-[#EA580C]', text: 'text-white' }, soft: { bg: 'bg-[#FFEDD5]', text: 'text-[#C2410C]' } },  // orange
  { vivid: { bg: 'bg-[#D97706]', text: 'text-white' }, soft: { bg: 'bg-[#FEF3C7]', text: 'text-[#B45309]' } },  // amber
  { vivid: { bg: 'bg-[#CA8A04]', text: 'text-white' }, soft: { bg: 'bg-[#FEF9C3]', text: 'text-[#A16207]' } },  // yellow
  { vivid: { bg: 'bg-[#059669]', text: 'text-white' }, soft: { bg: 'bg-[#D1FAE5]', text: 'text-[#047857]' } },  // emerald
  { vivid: { bg: 'bg-[#0D9488]', text: 'text-white' }, soft: { bg: 'bg-[#CCFBF1]', text: 'text-[#0F766E]' } },  // teal
  { vivid: { bg: 'bg-[#0891B2]', text: 'text-white' }, soft: { bg: 'bg-[#CFFAFE]', text: 'text-[#0E7490]' } },  // cyan
  { vivid: { bg: 'bg-[#2563EB]', text: 'text-white' }, soft: { bg: 'bg-[#DBEAFE]', text: 'text-[#1D4ED8]' } },  // blue
  { vivid: { bg: 'bg-[#4F46E5]', text: 'text-white' }, soft: { bg: 'bg-[#E0E7FF]', text: 'text-[#4338CA]' } },  // indigo
  { vivid: { bg: 'bg-[#7C3AED]', text: 'text-white' }, soft: { bg: 'bg-[#EDE9FE]', text: 'text-[#6D28D9]' } },  // violet
  { vivid: { bg: 'bg-[#9333EA]', text: 'text-white' }, soft: { bg: 'bg-[#F3E8FF]', text: 'text-[#7E22CE]' } },  // purple
  { vivid: { bg: 'bg-[#DB2777]', text: 'text-white' }, soft: { bg: 'bg-[#FCE7F3]', text: 'text-[#BE185D]' } },  // pink
] as const

export type AvatarColorVariant = 'vivid' | 'soft'

/** Extract initials from a name string (e.g. "John Doe" \u2192 "JD", "\uAE40\uBBFC\uC218" \u2192 "\uAE40\uBBFC") */
function getAvatarInitials(name: string, maxChars = 2): string {
  const trimmed = name.trim()
  if (!trimmed) return ''

  // CJK: use first character(s) directly
  const cjkRegex = /[\\u3000-\\u9fff\\uac00-\\ud7af\\uff00-\\uffef]/
  if (cjkRegex.test(trimmed.charAt(0))) {
    return trimmed.slice(0, maxChars)
  }

  // Split on spaces, hyphens, underscores, dots
  const parts = trimmed.split(/[\\s\\-_.]+/).filter(Boolean)
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase()
  }

  // First + last part initials
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0))
    .toUpperCase()
    .slice(0, maxChars)
}

/** Hash a name string to a deterministic avatar color pair (djb2 xor variant) */
function getAvatarColor(name: string, variant: AvatarColorVariant = 'vivid') {
  let hash = 5381
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) + hash) ^ name.charCodeAt(i)
  }
  return avatarColors[(hash >>> 0) % avatarColors.length][variant]
}

export type AvatarSize = 'xs' | 'sm' | 'default' | 'lg' | 'xl' | '2xl'
export type AvatarShape = 'circle' | 'square'
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away'

export interface AvatarProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>,
    VariantProps<typeof avatarVariants> {
  status?: AvatarStatus
}

const Avatar = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Root>,
  AvatarProps
>(({ className, size, shape, status, children, ...props }, ref) => {
  const resolvedSize = size || 'default'

  if (!status) {
    return (
      <AvatarPrimitive.Root
        ref={ref}
        className={cn(avatarVariants({ size, shape }), className)}
        {...props}
      >
        {children}
      </AvatarPrimitive.Root>
    )
  }

  // Wrap with an outer span so the status dot is not clipped by overflow-hidden
  return (
    <span className="relative inline-flex">
      <AvatarPrimitive.Root
        ref={ref}
        className={cn(avatarVariants({ size, shape }), className)}
        {...props}
      >
        {children}
      </AvatarPrimitive.Root>
      <span
        className={cn(
          'absolute bottom-0 right-0 rounded-full ring-2 ring-background',
          statusDotSizes[resolvedSize],
          statusColors[status]
        )}
      />
    </span>
  )
})
Avatar.displayName = 'Avatar'

export interface AvatarImageProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image> {}

const AvatarImage = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Image>,
  AvatarImageProps
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    className={cn('object-cover w-full h-full', className)}
    {...props}
  />
))
AvatarImage.displayName = 'AvatarImage'

export interface AvatarFallbackProps
  extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback> {
  size?: AvatarSize
  /** Shorthand: auto-generates initials + color from a name. Children override auto-initials. */
  name?: string
  /** Pass a name/key to enable colorized mode. The string is hashed to pick a deterministic color. */
  colorized?: string
  /** Color style: "vivid" (strong bg + white text) or "soft" (pastel bg + dark text). Default: "vivid" */
  colorVariant?: AvatarColorVariant
}

const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Fallback>,
  AvatarFallbackProps
>(({ className, size, name, colorized, colorVariant = 'vivid', children, ...props }, ref) => {
  const resolvedSize = size || 'default'
  const colorKey = name || colorized
  const color = colorKey ? getAvatarColor(colorKey, colorVariant) : null
  const resolvedChildren = children ?? (name ? getAvatarInitials(name) : undefined)
  return (
    <AvatarPrimitive.Fallback
      ref={ref}
      className={cn(
        'flex items-center justify-center w-full h-full font-semibold',
        color ? [color.bg, color.text] : 'bg-background-muted text-text-muted',
        fallbackFontSizes[resolvedSize],
        className
      )}
      {...props}
    >
      {resolvedChildren}
    </AvatarPrimitive.Fallback>
  )
})
AvatarFallback.displayName = 'AvatarFallback'

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  max?: number
  size?: AvatarSize
  shape?: AvatarShape
}

const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ className, max, size = 'default', shape = 'circle', children, ...props }, ref) => {
    const childArray = React.Children.toArray(children)
    const visibleChildren = max ? childArray.slice(0, max) : childArray
    const overflowCount = max ? childArray.length - max : 0

    return (
      <div
        ref={ref}
        className={cn(
          'flex items-center',
          groupNegativeMargins[size],
          '[&>*]:ring-2 [&>*]:ring-background',
          className
        )}
        {...props}
      >
        {visibleChildren}
        {overflowCount > 0 && (
          <Avatar size={size} shape={shape}>
            <AvatarFallback size={size}>+{overflowCount}</AvatarFallback>
          </Avatar>
        )}
      </div>
    )
  }
)
AvatarGroup.displayName = 'AvatarGroup'

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, avatarVariants, avatarColors, getAvatarColor, getAvatarInitials }
`,
      type: "ui"
    }]
  },
  "badge": {
    name: "badge",
    dependencies: ["@radix-ui/react-slot"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "badge.tsx",
      content: `'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Badge color maps for variant \xD7 color combinations
// Uses semantic tokens (*.tint, text-text-*) for v4 dark mode compatibility
const colorMap = {
  default: {
    solid: 'bg-foreground text-background',
    subtle: 'bg-background-muted text-foreground',
    outline: 'border-border text-foreground',
  },
  primary: {
    solid: 'bg-primary text-primary-foreground',
    subtle: 'bg-primary-tint text-text-primary',
    outline: 'border-primary text-text-primary',
  },
  success: {
    solid: 'bg-success text-success-foreground',
    subtle: 'bg-success-tint text-text-success',
    outline: 'border-success text-text-success',
  },
  warning: {
    solid: 'bg-warning text-warning-foreground',
    subtle: 'bg-warning-tint text-text-warning',
    outline: 'border-warning text-text-warning',
  },
  error: {
    solid: 'bg-error text-error-foreground',
    subtle: 'bg-error-tint text-text-error',
    outline: 'border-error text-text-error',
  },
  info: {
    solid: 'bg-info text-info-foreground',
    subtle: 'bg-info-tint text-text-info',
    outline: 'border-info text-text-info',
  },
} as const

const badgeVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap font-semibold transition-colors select-none',
  {
    variants: {
      size: {
        sm: 'h-5 min-w-5 px-1.5 text-2xs gap-1',       // 20px height, 6px paddingX, 11px font
        default: 'h-6 min-w-6 px-2 text-xs gap-1',      // 24px height, 8px paddingX, 12px font
        lg: 'h-7 min-w-7 px-2.5 text-sm gap-1.5',       // 28px height, 10px paddingX, 13px font
      },
      radius: {
        sm: 'rounded-sm',       // 2px
        base: 'rounded',        // 4px
        md: 'rounded-md',       // 6px
        lg: 'rounded-lg',       // 8px
        full: 'rounded-full',   // 9999px
      },
    },
    defaultVariants: {
      size: 'default',
      radius: 'full',
    },
  }
)

// Icon sizes per badge size
const badgeIconSizes = {
  sm: 'icon-2xs',      // 12px
  default: 'icon-2xs', // 12px
  lg: 'icon-xs',       // 14px
} as const

// Dot sizes per badge size
const badgeDotSizes = {
  sm: 'w-1 h-1',
  default: 'w-1.5 h-1.5',
  lg: 'w-1.5 h-1.5',
} as const

// Dot colors per color (matches the solid background)
const dotColorMap = {
  default: 'bg-foreground',
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
  info: 'bg-info',
} as const

export type BadgeVariant = 'solid' | 'subtle' | 'outline'
export type BadgeColor = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info'
export type BadgeSize = 'sm' | 'default' | 'lg'
export type BadgeRadius = 'sm' | 'base' | 'md' | 'lg' | 'full'

const REACT_LAZY_TYPE = Symbol.for('react.lazy')

// asChild: Slot merges props only into a single child element, so the dot and
// icon must go inside that child, not next to it. Lazy children (from Server
// Components) are resolved the same way Radix Slot does.
function renderInsideChild(
  children: React.ReactNode,
  render: (content: React.ReactNode) => React.ReactNode
): React.ReactNode {
  let child: unknown = children
  const resolve = (React as { use?: (usable: unknown) => unknown }).use
  if (
    typeof child === 'object' && child !== null &&
    (child as { $$typeof?: symbol }).$$typeof === REACT_LAZY_TYPE &&
    typeof resolve === 'function'
  ) {
    child = resolve((child as { _payload: unknown })._payload)
  }
  if (!React.isValidElement<{ children?: React.ReactNode }>(child)) return render(children)
  return React.cloneElement(child, undefined, render(child.props.children))
}

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /** Visual style */
  variant?: BadgeVariant
  /** Semantic color */
  color?: BadgeColor
  /** Leading icon slot */
  icon?: React.ReactNode
  /** Show a status dot before text */
  dot?: boolean
  /** Show a remove button (not rendered with asChild \u2014 a button inside a link is invalid HTML) */
  removable?: boolean
  /** Callback when remove button is clicked */
  onRemove?: () => void
  /** Render as child element (Slot pattern) */
  asChild?: boolean
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({
    className,
    variant = 'subtle',
    color = 'default',
    size,
    radius,
    icon,
    dot = false,
    removable = false,
    onRemove,
    asChild = false,
    children,
    ...props
  }, ref) => {
    const Comp = asChild ? Slot : 'span'
    const resolvedSize = size || 'default'

    // Color classes from variant \xD7 color map
    const colorClasses = colorMap[color][variant]
    // Outline variant needs border
    const outlineClasses = variant === 'outline' ? 'border bg-transparent' : ''

    // Dot color: in solid variant use currentColor (white/foreground), otherwise use semantic color
    const dotColor = variant === 'solid' ? 'bg-current' : dotColorMap[color]

    const renderContent = (content: React.ReactNode) => (
      <>
        {dot && (
          <span
            className={cn('shrink-0 rounded-full', badgeDotSizes[resolvedSize], dotColor)}
            aria-hidden="true"
          />
        )}
        {icon && (
          <span
            className={cn('shrink-0 [&>svg]:w-full [&>svg]:h-full', badgeIconSizes[resolvedSize])}
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
        {content}
        {/* A button inside the asChild element (usually a link) would be invalid HTML */}
        {removable && !asChild && (
          <button
            type="button"
            className="shrink-0 -mr-0.5 ml-0.5 rounded-full p-0.5 opacity-70 hover:opacity-100 transition-opacity focus-visible:focus-ring"
            onClick={(e) => {
              e.stopPropagation()
              onRemove?.()
            }}
            aria-label="Remove"
          >
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </>
    )

    return (
      <Comp
        ref={ref}
        className={cn(
          badgeVariants({ size, radius }),
          colorClasses,
          outlineClasses,
          className
        )}
        {...props}
      >
        {asChild ? renderInsideChild(children, renderContent) : renderContent(children)}
      </Comp>
    )
  }
)
Badge.displayName = 'Badge'

export { Badge, badgeVariants }
`,
      type: "ui"
    }]
  },
  "breadcrumb": {
    name: "breadcrumb",
    dependencies: ["@radix-ui/react-slot"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "breadcrumb.tsx",
      content: `'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@/lib/utils'

// \u2500\u2500\u2500 Context \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

type BreadcrumbContextValue = {
  size?: 'sm' | 'default' | 'lg'
  separator?: React.ReactNode
  maxItems?: number
  itemsBeforeCollapse?: number
  itemsAfterCollapse?: number
}

const BreadcrumbContext = React.createContext<BreadcrumbContextValue>({})
const useBreadcrumbContext = () => React.useContext(BreadcrumbContext)

// \u2500\u2500\u2500 Default Separator Icon \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  )
}

// \u2500\u2500\u2500 Ellipsis Icon \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

function EllipsisIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <circle cx="6" cy="12" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="18" cy="12" r="1.5" />
    </svg>
  )
}

// \u2500\u2500\u2500 Breadcrumb (Root) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const breadcrumbSizeMap = {
  sm: { text: 'text-xs', icon: 'icon-xs', gap: 'gap-1.5' },
  default: { text: 'text-sm', icon: 'icon-xs', gap: 'gap-2' },
  lg: { text: 'text-md', icon: 'icon-sm', gap: 'gap-2' },
} as const

export interface BreadcrumbProps extends React.ComponentPropsWithoutRef<'nav'> {
  /** Separator element between items */
  separator?: React.ReactNode
  /** Size of the breadcrumb */
  size?: 'sm' | 'default' | 'lg'
  /** Collapse the middle items into an ellipsis when there are more items than this (undefined = no collapse) */
  maxItems?: number
  /** Items kept before the ellipsis when collapsed */
  itemsBeforeCollapse?: number
  /** Items kept after the ellipsis when collapsed */
  itemsAfterCollapse?: number
}

const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ className, separator, size = 'default', maxItems, itemsBeforeCollapse = 1, itemsAfterCollapse = 1, ...props }, ref) => (
    <BreadcrumbContext.Provider value={{ size, separator, maxItems, itemsBeforeCollapse, itemsAfterCollapse }}>
      <nav
        ref={ref}
        aria-label="breadcrumb"
        className={cn('', className)}
        {...props}
      />
    </BreadcrumbContext.Provider>
  )
)
Breadcrumb.displayName = 'Breadcrumb'

// \u2500\u2500\u2500 BreadcrumbList \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const BreadcrumbList = React.forwardRef<HTMLOListElement, React.ComponentPropsWithoutRef<'ol'>>(
  ({ className, children, ...props }, ref) => {
    const { size = 'default', maxItems, itemsBeforeCollapse = 1, itemsAfterCollapse = 1 } = useBreadcrumbContext()
    const sizeClass = breadcrumbSizeMap[size]
    return (
      <ol
        ref={ref}
        className={cn(
          'flex flex-wrap items-center',
          sizeClass.gap,
          sizeClass.text,
          'text-text-muted',
          className
        )}
        {...props}
      >
        {collapseItems(children, maxItems, itemsBeforeCollapse, itemsAfterCollapse)}
      </ol>
    )
  }
)
BreadcrumbList.displayName = 'BreadcrumbList'

// \u2500\u2500\u2500 BreadcrumbItem \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const BreadcrumbItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<'li'>>(
  ({ className, ...props }, ref) => (
    <li
      ref={ref}
      className={cn('inline-flex items-center gap-1.5', className)}
      {...props}
    />
  )
)
BreadcrumbItem.displayName = 'BreadcrumbItem'

// \u2500\u2500\u2500 BreadcrumbLink \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface BreadcrumbLinkProps extends React.ComponentPropsWithoutRef<'a'> {
  /** Use Radix Slot to compose with custom link components */
  asChild?: boolean
}

const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  ({ asChild, className, ...props }, ref) => {
    const Comp = asChild ? Slot : 'a'
    return (
      <Comp
        ref={ref}
        className={cn(
          'transition-colors duration-fast hover:text-foreground',
          className
        )}
        {...props}
      />
    )
  }
)
BreadcrumbLink.displayName = 'BreadcrumbLink'

// \u2500\u2500\u2500 BreadcrumbPage \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const BreadcrumbPage = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<'span'>>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn('text-foreground', className)}
      {...props}
    />
  )
)
BreadcrumbPage.displayName = 'BreadcrumbPage'

// \u2500\u2500\u2500 BreadcrumbSeparator \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const BreadcrumbSeparator = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<'li'>>(
  ({ children, className, ...props }, ref) => {
    const { separator, size = 'default' } = useBreadcrumbContext()
    const sizeClass = breadcrumbSizeMap[size]
    return (
      <li
        ref={ref}
        role="presentation"
        aria-hidden="true"
        className={cn('flex items-center text-text-subtle', className)}
        {...props}
      >
        {children ?? separator ?? <ChevronRightIcon className={sizeClass.icon} />}
      </li>
    )
  }
)
BreadcrumbSeparator.displayName = 'BreadcrumbSeparator'

// \u2500\u2500\u2500 BreadcrumbEllipsis \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface BreadcrumbEllipsisProps extends React.ComponentPropsWithoutRef<'span'> {}

const BreadcrumbEllipsis = React.forwardRef<HTMLSpanElement, BreadcrumbEllipsisProps>(
  ({ className, ...props }, ref) => {
    const { size = 'default' } = useBreadcrumbContext()
    const sizeClass = breadcrumbSizeMap[size]
    return (
      <span
        ref={ref}
        role="presentation"
        aria-hidden="true"
        className={cn('flex items-center justify-center', className)}
        {...props}
      >
        <EllipsisIcon className={sizeClass.icon} />
        <span className="sr-only">More</span>
      </span>
    )
  }
)
BreadcrumbEllipsis.displayName = 'BreadcrumbEllipsis'

// \u2500\u2500\u2500 Collapse \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

// Items are often rendered from a list as <Fragment>{separator}{item}</Fragment>,
// so fragments are unwrapped before counting.
function flattenFragments(children: React.ReactNode): React.ReactNode[] {
  return React.Children.toArray(children).flatMap((node) =>
    React.isValidElement<{ children?: React.ReactNode }>(node) && node.type === React.Fragment
      ? flattenFragments(node.props.children).map((child) =>
          // Prefix keys so children of different fragments stay unique
          React.isValidElement(child) ? React.cloneElement(child, { key: \`\${node.key}\${child.key}\` }) : child
        )
      : [node]
  )
}

// Children passed from a Server Component arrive with lazy element types, so
// \`node.type === BreadcrumbItem\` cannot tell them apart. When no child can be
// identified, the list is read as the alternating item / separator order every
// breadcrumb uses. Unidentified children next to identified separators (items
// wrapped in the caller's own component) count as items.
function classifyNodes(nodes: React.ReactNode[]): ('item' | 'separator')[] {
  const known = nodes.map((node) => {
    const type = React.isValidElement(node) ? node.type : null
    return type === BreadcrumbSeparator ? 'separator' : type === BreadcrumbItem ? 'item' : null
  })
  if (known.every((kind) => kind === null)) {
    return nodes.map((_, i) => (i % 2 === 0 ? 'item' : 'separator'))
  }
  return known.map((kind) => kind ?? 'item')
}

// Groups children into segments (the separator before an item + the item),
// then keeps the first \`before\` and last \`after\` segments around one ellipsis
// item. The user's own separators are reused, so custom separators survive.
function collapseItems(children: React.ReactNode, maxItems: number | undefined, before: number, after: number) {
  if (maxItems === undefined) return children

  const nodes = flattenFragments(children)
  const kinds = classifyNodes(nodes)
  const segments: { separator: React.ReactNode; nodes: React.ReactNode[] }[] = []
  let pendingSeparator: React.ReactNode = null
  nodes.forEach((node, i) => {
    if (kinds[i] === 'separator') {
      pendingSeparator = node
    } else {
      segments.push({ separator: pendingSeparator, nodes: [node] })
      pendingSeparator = null
    }
  })

  if (segments.length <= maxItems || before + after >= segments.length) return children

  const head = segments.slice(0, before)
  const tail = segments.slice(segments.length - after)
  const render = (list: typeof segments) => list.flatMap((seg) => (seg.separator ? [seg.separator, ...seg.nodes] : seg.nodes))
  const ellipsisSeparator = segments[before].separator

  return [
    ...render(head),
    ...(ellipsisSeparator ? [ellipsisSeparator] : []),
    <BreadcrumbItem key="breadcrumb-collapsed">
      <BreadcrumbEllipsis />
    </BreadcrumbItem>,
    ...render(tail),
  ]
}

// \u2500\u2500\u2500 Exports \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
  breadcrumbSizeMap,
}
`,
      type: "ui"
    }]
  },
  "button-group": {
    name: "button-group",
    dependencies: [],
    registryDependencies: [],
    reverseDependencies: ["button"],
    namespace: false,
    description: "",
    files: [{
      path: "button-group.tsx",
      content: `'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

// ButtonGroup Context
type ButtonGroupContextValue = {
  variant?: 'outline' | 'ghost'
  size?: 'xs' | 'sm' | 'md' | 'default' | 'lg'
  radius?: 'none' | 'sm' | 'base' | 'default' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'
  fontWeight?: 'normal' | 'semibold'
  disabled?: boolean
}

const ButtonGroupContext = React.createContext<ButtonGroupContextValue | null>(null)

export function useButtonGroup() {
  return React.useContext(ButtonGroupContext)
}

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical'
  attached?: boolean
  variant?: 'outline' | 'ghost'
  size?: 'xs' | 'sm' | 'md' | 'default' | 'lg'
  radius?: 'none' | 'sm' | 'base' | 'default' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'
  fontWeight?: 'normal' | 'semibold'
  disabled?: boolean
}

const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  ({
    className,
    orientation = 'horizontal',
    attached = true,
    variant,
    size,
    radius,
    fontWeight,
    disabled,
    children,
    ...props
  }, ref) => {
    const contextValue = React.useMemo(() => ({
      variant,
      size,
      radius,
      fontWeight,
      disabled,
    }), [variant, size, radius, fontWeight, disabled])

    return (
      <ButtonGroupContext.Provider value={contextValue}>
        <div
          ref={ref}
          role="group"
          className={cn(
            'inline-flex',
            orientation === 'vertical' ? 'flex-col' : 'flex-row',
            // Attached mode: use negative margin to overlap borders, raise z-index on hover/focus
            attached && orientation === 'horizontal' && [
              '[&>*:not(:first-child)]:rounded-l-none',
              '[&>*:not(:last-child)]:rounded-r-none',
              '[&>*:not(:first-child)]:-ml-px',
              '[&>*]:relative',
              '[&>*:hover]:z-10',
              '[&>*:focus-visible]:z-10',
              '[&>*:active]:scale-none',
              '[&>*:hover]:border-border',
            ],
            attached && orientation === 'vertical' && [
              '[&>*:not(:first-child)]:rounded-t-none',
              '[&>*:not(:last-child)]:rounded-b-none',
              '[&>*:not(:first-child)]:-mt-px',
              '[&>*]:relative',
              '[&>*]:w-full',
              '[&>*:hover]:z-10',
              '[&>*:focus-visible]:z-10',
              '[&>*:active]:scale-none',
              '[&>*:hover]:border-border',
            ],
            !attached && 'gap-2',
            className
          )}
          {...props}
        >
          {children}
        </div>
      </ButtonGroupContext.Provider>
    )
  }
)
ButtonGroup.displayName = 'ButtonGroup'

export { ButtonGroup }
`,
      type: "ui"
    }]
  },
  "button": {
    name: "button",
    dependencies: ["@radix-ui/react-slot"],
    registryDependencies: ["button-group"],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "button.tsx",
      content: `'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { useButtonGroup } from './button-group'

// Solid color maps (applied when variant="solid")
const solidColorMap = {
  default: 'bg-foreground text-background hover:bg-foreground/90 active:bg-foreground/80',
  primary: 'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-active',
  destructive: 'bg-error text-error-foreground hover:bg-error-hover active:bg-error-active',
} as const

export type ButtonColor = keyof typeof solidColorMap

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap transition-all duration-micro focus-visible:focus-ring disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        solid: 'font-semibold',
        outline: 'border border-border bg-background text-foreground hover:bg-background-muted font-normal',
        ghost: 'text-foreground hover:bg-background-muted font-normal',
        link: 'text-text-link underline-offset-4 hover:underline font-normal',
      },
      size: {
        xs: 'h-7 px-2.5 text-xs gap-1',     // 28px height, 10px paddingX, 12px font
        sm: 'h-8 px-3 text-sm gap-2',       // 32px height, 12px paddingX, 13px font
        md: 'h-9 px-3.5 text-md gap-2',     // 36px height, 14px paddingX, 14px font
        default: 'h-10 px-4 text-md gap-2', // 40px height, 16px paddingX, 14px font
        lg: 'h-12 px-6 text-base gap-2',    // 48px height, 24px paddingX, 16px font
        icon: 'h-10 w-10',
      },
      radius: {
        none: 'rounded-none',      // 0px - primitive.borderRadius.none
        sm: 'rounded-sm',          // 2px - primitive.borderRadius.sm
        base: 'rounded',           // 4px - primitive.borderRadius.base
        default: 'rounded-md',     // 6px - primitive.borderRadius.md (Figma button default)
        lg: 'rounded-lg',          // 8px - primitive.borderRadius.lg
        xl: 'rounded-xl',          // 12px - primitive.borderRadius.xl
        '2xl': 'rounded-2xl',      // 16px - primitive.borderRadius.2xl
        '3xl': 'rounded-3xl',      // 24px - primitive.borderRadius.3xl
        full: 'rounded-full',      // 9999px - primitive.borderRadius.full
      },
      fullWidth: {
        true: 'w-full',
        false: 'w-auto',
      },
    },
    defaultVariants: {
      variant: 'solid',
      size: 'default',
      radius: 'default',
      fullWidth: false,
    },
  }
)

const REACT_LAZY_TYPE = Symbol.for('react.lazy')

// asChild: Slot merges props only into a single child element, so icons and
// wrappers must go inside that child, not next to it. Lazy children (from
// Server Components) are resolved the same way Radix Slot does.
function renderInsideChild(
  children: React.ReactNode,
  render: (content: React.ReactNode) => React.ReactNode
): React.ReactNode {
  let child: unknown = children
  const resolve = (React as { use?: (usable: unknown) => unknown }).use
  if (
    typeof child === 'object' && child !== null &&
    (child as { $$typeof?: symbol }).$$typeof === REACT_LAZY_TYPE &&
    typeof resolve === 'function'
  ) {
    child = resolve((child as { _payload: unknown })._payload)
  }
  if (!React.isValidElement<{ children?: React.ReactNode }>(child)) return render(children)
  return React.cloneElement(child, undefined, render(child.props.children))
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Solid variant color */
  color?: ButtonColor
  asChild?: boolean
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  selected?: boolean
  fontWeight?: 'normal' | 'semibold'
  pressEffect?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    className,
    variant: variantProp,
    color: colorProp,
    size: sizeProp,
    radius: radiusProp,
    fullWidth,
    asChild = false,
    loading = false,
    disabled: disabledProp,
    leftIcon,
    rightIcon,
    selected = false,
    fontWeight: fontWeightProp,
    pressEffect,
    children,
    ...props
  }, ref) => {
    const Comp = asChild ? Slot : 'button'
    const groupContext = useButtonGroup()

    // Use context values as fallback, individual props take precedence
    const variant = variantProp ?? groupContext?.variant ?? 'solid'
    const color = colorProp ?? 'default'
    const size = sizeProp ?? groupContext?.size
    const radius = radiusProp ?? groupContext?.radius
    const disabled = disabledProp ?? groupContext?.disabled

    // Priority: direct prop > ButtonGroup context > variant default (no class)
    const fontWeight = fontWeightProp ?? groupContext?.fontWeight

    // FontWeight class (overrides variant default)
    const fontWeightClass = fontWeight === 'normal' ? 'font-normal' : fontWeight === 'semibold' ? 'font-semibold' : ''

    // Icon size for button with text (5-step scale)
    // xs~sm: 14px, md~default~lg: 16px
    const iconSizeClass = {
      xs: 'icon-xs',      // 14px
      sm: 'icon-xs',      // 14px
      md: 'icon-sm',      // 16px
      default: 'icon-sm', // 16px
      lg: 'icon-sm',      // 16px
      icon: 'icon-md',    // icon-only \u2192 20px
    }[size || 'default']

    // Selected styles by variant (used in ButtonGroup)
    const selectedStyles = selected ? (
      variant === 'outline' ? 'bg-background-muted' :
      variant === 'ghost' ? 'font-semibold' : ''
    ) : ''

    const renderContent = (content: React.ReactNode) => loading ? (
      <>
        <svg
          className={cn(iconSizeClass, 'animate-spin')}
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span>{content}</span>
      </>
    ) : (
      <>
        {leftIcon && <span className={cn(iconSizeClass, '[&>svg]:w-full [&>svg]:h-full')} aria-hidden="true">{leftIcon}</span>}
        {content}
        {rightIcon && <span className={cn(iconSizeClass, '[&>svg]:w-full [&>svg]:h-full')} aria-hidden="true">{rightIcon}</span>}
      </>
    )

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, radius, fullWidth }), variant === 'solid' && solidColorMap[color], pressEffect !== false && 'active:scale-pressed', fontWeightClass, selectedStyles, className)}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        aria-pressed={selected || undefined}
        {...props}
      >
        {asChild ? renderInsideChild(children, renderContent) : renderContent(children)}
      </Comp>
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
`,
      type: "ui"
    }]
  },
  "card": {
    name: "card",
    dependencies: ["@radix-ui/react-slot"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "card.tsx",
      content: `'use client'
/* eslint-disable @next/next/no-img-element */

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// \u2500\u2500 Context for size propagation \u2500\u2500
type CardSize = 'sm' | 'default' | 'lg'
type CardDirection = 'vertical' | 'horizontal'

const CardContext = React.createContext<{ size: CardSize; direction: CardDirection }>({
  size: 'default',
  direction: 'vertical',
})

function useCard() {
  return React.useContext(CardContext)
}

// \u2500\u2500 Card (Root) \u2500\u2500
const cardVariants = cva(
  'flex overflow-hidden transition-all duration-normal',
  {
    variants: {
      variant: {
        default: 'bg-background-paper border border-border-subtle shadow-sm',
        outline: 'bg-background-paper border border-border',
        ghost: 'bg-transparent',
      },
      size: {
        sm: '',
        default: '',
        lg: '',
      },
      radius: {
        sm: 'rounded-sm',       // 2px
        base: 'rounded',        // 4px
        md: 'rounded-md',       // 6px
        lg: 'rounded-lg',       // 8px
        xl: 'rounded-xl',       // 12px
        '2xl': 'rounded-2xl',   // 16px
      },
      direction: {
        vertical: 'flex-col',
        horizontal: 'flex-row',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      radius: 'xl',
      direction: 'vertical',
    },
  }
)

export type CardVariant = 'default' | 'outline' | 'ghost'
export type CardRadius = 'sm' | 'base' | 'md' | 'lg' | 'xl' | '2xl'

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  /** Visual style */
  variant?: CardVariant
  /** Content padding scale */
  size?: CardSize
  /** Border radius */
  radius?: CardRadius
  /** Layout direction */
  direction?: CardDirection
  /** Enable hover effect for interactive cards */
  interactive?: boolean
  /** Render as child element (Slot pattern) */
  asChild?: boolean
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({
    className,
    variant = 'default',
    size = 'default',
    radius = 'xl',
    direction = 'vertical',
    interactive = false,
    asChild = false,
    children,
    ...props
  }, ref) => {
    const Comp = asChild ? Slot : 'div'

    // Horizontal: separate CardImage from rest, wrap rest in flex-col
    let content = children
    if (direction === 'horizontal') {
      const childArray = React.Children.toArray(children)
      const imageChildren: React.ReactNode[] = []
      const otherChildren: React.ReactNode[] = []

      childArray.forEach((child) => {
        if (React.isValidElement(child) && child.type === CardImage) {
          imageChildren.push(child)
        } else {
          otherChildren.push(child)
        }
      })

      content = (
        <>
          {imageChildren}
          <div className="flex-1 flex flex-col min-w-0">
            {otherChildren}
          </div>
        </>
      )
    }

    return (
      <CardContext.Provider value={{ size, direction }}>
        <Comp
          ref={ref}
          className={cn(
            cardVariants({ variant, size, radius, direction }),
            interactive && 'cursor-pointer hover:shadow-md hover:-translate-y-0.5',
            className
          )}
          {...props}
        >
          {content}
        </Comp>
      </CardContext.Provider>
    )
  }
)
Card.displayName = 'Card'

// \u2500\u2500 Size-based padding map (responsive: mobile \u2192 desktop) \u2500\u2500

const sizePaddingXMap = {
  sm: 'px-4',               // 16px
  default: 'px-4 sm:px-6',  // 16px \u2192 24px
  lg: 'px-6 sm:px-8',       // 24px \u2192 32px
} as const

const sizePaddingYMap = {
  sm: 'py-3',               // 12px
  default: 'py-3 sm:py-4',  // 12px \u2192 16px
  lg: 'py-4 sm:py-5',       // 16px \u2192 20px
} as const

// Top padding for CardHeader \u2014 optical balance (top >= sides)
const sizePaddingTMap = {
  sm: 'pt-5',               // 20px
  default: 'pt-5 sm:pt-6',  // 20px \u2192 24px
  lg: 'pt-6 sm:pt-8',       // 24px \u2192 32px
} as const

// Inner bottom padding (between sections) \u2014 tighter than outer
const sizeInnerPbMap = {
  sm: 'pb-3',               // 12px
  default: 'pb-3 sm:pb-4',  // 12px \u2192 16px
  lg: 'pb-3 sm:pb-4',       // 12px \u2192 16px (default\uC640 \uB3D9\uC77C)
} as const

// Last-child bottom padding for CardContent (when no footer) \u2014 match pt
const sizeLastPbMap = {
  sm: 'last:pb-5',                    // 20px
  default: 'last:pb-5 sm:last:pb-6',  // 20px \u2192 24px
  lg: 'last:pb-6 sm:last:pb-8',       // 24px \u2192 32px
} as const

// Top padding for CardContent when nothing above it gives one: the first
// child (no CardHeader) or right below a CardImage \u2014 same values as CardHeader.
// After a CardHeader or another CardContent it stays 0 (the header's inner pb).
const sizeContentTMap = {
  sm: 'first:pt-5 [[data-card-image]+&]:pt-5',
  default: 'first:pt-5 sm:first:pt-6 [[data-card-image]+&]:pt-5 sm:[[data-card-image]+&]:pt-6',
  lg: 'first:pt-6 sm:first:pt-8 [[data-card-image]+&]:pt-6 sm:[[data-card-image]+&]:pt-8',
} as const

// \u2500\u2500 CardImage \u2500\u2500
// Overlay opacity to Tailwind class mapping
const overlayOpacityMap: Record<number, string> = {
  10: 'from-black/10',
  20: 'from-black/20',
  30: 'from-black/30',
  40: 'from-black/40',
  50: 'from-black/50',
  60: 'from-black/60',
  70: 'from-black/70',
  80: 'from-black/80',
  90: 'from-black/90',
}

export interface CardImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** Gradient overlay on image */
  overlay?: boolean
  /** Overlay opacity (10\u201390). Default: 60 */
  overlayOpacity?: number
  /** Custom class for overlay gradient (overrides overlayOpacity) */
  overlayClassName?: string
}

const CardImage = React.forwardRef<HTMLImageElement, CardImageProps>(
  ({ className, overlay = false, overlayOpacity = 60, overlayClassName, alt = '', ...props }, ref) => {
    const { direction } = useCard()
    const isHorizontal = direction === 'horizontal'

    // Horizontal: use absolute positioning so the image fills the
    // wrapper height which is determined by the content side via
    // flexbox align-items:stretch (default).
    if (isHorizontal) {
      const opacityClass = overlay
        ? (overlayOpacityMap[overlayOpacity] || 'from-black/60')
        : null

      return (
        <div data-card-image="" className={cn('relative shrink-0 w-48 overflow-hidden', className)}>
          <img
            ref={ref}
            alt={alt}
            className="absolute inset-0 w-full h-full object-cover"
            {...props}
          />
          {overlay && (
            <div className={cn('absolute inset-0 bg-gradient-to-t to-transparent', overlayClassName || opacityClass)} />
          )}
        </div>
      )
    }

    // Vertical
    if (overlay) {
      const opacityClass = overlayOpacityMap[overlayOpacity] || 'from-black/60'

      return (
        <div data-card-image="" className="relative w-full shrink-0 overflow-hidden">
          <img
            ref={ref}
            alt={alt}
            className={cn('w-full object-cover', className)}
            {...props}
          />
          <div className={cn('absolute inset-0 bg-gradient-to-t to-transparent', overlayClassName || opacityClass)} />
        </div>
      )
    }

    return (
      <img
        ref={ref}
        alt={alt}
        data-card-image=""
        className={cn('w-full object-cover shrink-0', className)}
        {...props}
      />
    )
  }
)
CardImage.displayName = 'CardImage'

// \u2500\u2500 CardHeader \u2500\u2500
export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, children, ...props }, ref) => {
    const { size } = useCard()

    // Separate CardAction from other children for proper flex layout
    const childArray = React.Children.toArray(children)
    const actionChildren: React.ReactNode[] = []
    const otherChildren: React.ReactNode[] = []

    childArray.forEach((child) => {
      if (React.isValidElement(child) && child.type === CardAction) {
        actionChildren.push(child)
      } else {
        otherChildren.push(child)
      }
    })

    return (
      <div
        ref={ref}
        className={cn(
          'flex items-start gap-3',
          sizePaddingXMap[size],
          sizePaddingTMap[size],
          sizeInnerPbMap[size],
          sizeLastPbMap[size],
          className
        )}
        {...props}
      >
        <div className="flex-1 min-w-0 space-y-3">
          {otherChildren}
        </div>
        {actionChildren}
      </div>
    )
  }
)
CardHeader.displayName = 'CardHeader'

// \u2500\u2500 CardTitle \u2500\u2500
export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Leading icon */
  icon?: React.ReactNode
}

const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, icon, children, ...props }, ref) => {
    return (
      <h3
        ref={ref}
        className={cn(
          'text-base font-semibold text-foreground tracking-tight',
          icon && 'flex items-center gap-2',
          className
        )}
        {...props}
      >
        {icon && (
          <span className="shrink-0 icon-sm [&>svg]:w-full [&>svg]:h-full" aria-hidden="true">
            {icon}
          </span>
        )}
        {children}
      </h3>
    )
  }
)
CardTitle.displayName = 'CardTitle'

// \u2500\u2500 CardDescription \u2500\u2500
export interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn('text-sm text-text-muted', className)}
        {...props}
      />
    )
  }
)
CardDescription.displayName = 'CardDescription'

// \u2500\u2500 CardAction \u2500\u2500
export interface CardActionProps extends React.HTMLAttributes<HTMLDivElement> {}

const CardAction = React.forwardRef<HTMLDivElement, CardActionProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('shrink-0 ml-auto -mr-2 -mt-2', className)}
        {...props}
      />
    )
  }
)
CardAction.displayName = 'CardAction'

// \u2500\u2500 CardContent \u2500\u2500
export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => {
    const { size } = useCard()

    return (
      <div
        ref={ref}
        className={cn(sizePaddingXMap[size], 'pb-0', sizeContentTMap[size], sizeLastPbMap[size], className)}
        {...props}
      />
    )
  }
)
CardContent.displayName = 'CardContent'

// \u2500\u2500 CardFooter \u2500\u2500
export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => {
    const { size } = useCard()

    return (
      <div
        ref={ref}
        className={cn(
          'flex items-center gap-2',
          sizePaddingXMap[size],
          sizePaddingYMap[size],
          'mt-auto',
          className
        )}
        {...props}
      />
    )
  }
)
CardFooter.displayName = 'CardFooter'

export {
  Card,
  CardImage,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
  cardVariants,
}
`,
      type: "ui"
    }]
  },
  "chart": {
    name: "chart",
    dependencies: ["recharts"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    aliases: ["bar-chart", "line-chart", "area-chart", "pie-chart"],
    files: [{
      path: "chart.tsx",
      content: `'use client'
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */

import * as React from 'react'
import * as RechartsPrimitive from 'recharts'
import { cn } from '@/lib/utils'

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { light: '', dark: '.dark' } as const

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  )
}

type ChartContextProps = {
  config: ChartConfig
  // Hover fade state
  hoverFade: boolean
  activeIndex: number | null
  setActiveIndex: (index: number | null) => void
  // Series-level hover fade (used by ChartLine)
  activeDataKey: string | null
  setActiveDataKey: (key: string | null) => void
}

const ChartContext = React.createContext<ChartContextProps | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) {
    throw new Error('useChart must be used within a <ChartContainer />')
  }
  return context
}

// Series color fallback: <Chart config> exposes each key's color as --color-<dataKey>,
// so a series without an explicit fill / stroke picks its config color.
function seriesColor(config: ChartConfig, dataKey: unknown): string | undefined {
  if (typeof dataKey !== 'string') return undefined
  // ChartStyle writes --color-<key>; a key with ASCII punctuation or a space
  // ('.', '/', ' ') gives an invalid declaration, and var() of it would hide
  // the series. Leave those to the caller. Non-ASCII characters (CJK, accented letters)
  // are valid in a custom property name, so those keys get their color.
  if (!/^[\\w\\u0080-\\uFFFF-]+$/.test(dataKey)) return undefined
  const item = config[dataKey]
  return item && (item.color || item.theme) ? \`var(--color-\${dataKey})\` : undefined
}

// recharts >= 3.11 widens \`fill\` to \`string | RechartsFill\` (gradient/pattern object).
// Raw SVG attributes (<rect fill>, <stop stopColor>) need a color string, so take the
// object's base \`color\`. Typed as unknown to compile against every supported recharts version.
function toSvgColor(value: unknown): string | undefined {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object' && 'color' in value) {
    const { color } = value as { color?: unknown }
    if (typeof color === 'string') return color
  }
  return undefined
}

function ChartContainer({
  id,
  className,
  children,
  config,
  hoverFade = false,
  ...props
}: React.ComponentProps<'div'> & {
  config: ChartConfig
  /** Enable hover-to-highlight: hovered bar group stays full opacity, others fade. */
  hoverFade?: boolean
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >['children']
}) {
  const uniqueId = React.useId()
  const chartId = \`chart-\${id || uniqueId.replace(/:/g, '')}\`
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const [activeDataKey, setActiveDataKey] = React.useState<string | null>(null)

  return (
    <ChartContext.Provider value={{ config, hoverFade, activeIndex, setActiveIndex, activeDataKey, setActiveDataKey }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        onMouseLeave={hoverFade ? () => { setActiveIndex(null); setActiveDataKey(null) } : undefined}
        className={cn(
          'flex aspect-video w-full justify-center text-xs outline-none [&_*]:outline-none',
          // Responsive axis tick font-size \u2014 consumed by ChartXAxis / ChartYAxis via var()
          '[--chart-axis-fs:var(--font-size-2xs)] sm:[--chart-axis-fs:var(--font-size-xs)]',
          // Recharts element overrides \u2014 use arbitrary properties for v3/v4 compat
          '[&_.recharts-cartesian-axis-tick_text]:[fill:var(--color-text-muted)]',
          "[&_.recharts-cartesian-grid_line[stroke='#ccc']]:[stroke:var(--color-border)]",
          '[&_.recharts-cartesian-grid_line]:[stroke-dasharray:3_3]',
          '[&_.recharts-curve.recharts-tooltip-cursor]:[stroke:var(--color-border)]',
          "[&_.recharts-dot[stroke='#fff']]:stroke-transparent",
          '[&_.recharts-layer]:outline-none',
          "[&_.recharts-polar-grid_[stroke='#ccc']]:[stroke:var(--color-border)]",
          '[&_.recharts-radial-bar-background-sector]:[fill:var(--color-background-muted)]',
          '[&_.recharts-rectangle.recharts-tooltip-cursor]:[fill:transparent]',
          "[&_.recharts-reference-line_[stroke='#ccc']]:[stroke:var(--color-border)]",
          '[&_.recharts-sector]:outline-none',
          "[&_.recharts-sector[stroke='#fff']]:stroke-transparent",
          '[&_.recharts-surface]:outline-none',
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

// Tooltip fade-in keyframe \u2014 injected once per chart via ChartStyle
const CHART_TOOLTIP_KEYFRAME = '@keyframes chart-tooltip-in{from{opacity:0}to{opacity:1}}'

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const colorConfig = Object.entries(config).filter(
    ([, config]) => config.theme || config.color
  )

  const colorCss = colorConfig.length
    ? Object.entries(THEMES)
        .map(
          ([theme, prefix]) => \`
\${prefix} [data-chart=\${id}] {
\${colorConfig
  .map(([key, itemConfig]) => {
    const color =
      itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ||
      itemConfig.color
    return color ? \`  --color-\${key}: \${color};\` : null
  })
  .join('\\n')}
}
\`
        )
        .join('\\n')
    : ''

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: CHART_TOOLTIP_KEYFRAME + colorCss,
      }}
    />
  )
}

// \u2500\u2500\u2500 ChartBar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export type ChartBarRadius = 'none' | 'sm' | 'base' | 'md' | 'lg'
export type ChartBarVariant = 'solid' | 'outline'

// TOKEN-EXCEPTION: SVG fillOpacity requires numeric value.
// Matches --opacity-35 token (0.35).
const CHART_HOVER_FADE_OPACITY = 0.35

// Fade transition for hover effect \u2014 uses --duration-fast token via CSS variable
const CHART_FADE_TRANSITION = { transition: 'fill-opacity var(--duration-fast) ease-out, stroke-opacity var(--duration-fast) ease-out' } as const

// TOKEN-EXCEPTION: Recharts Bar radius is an SVG attribute \u2014 CSS variables not supported.
// Values mirror --radius-* tokens from variables.css.
const CHART_BAR_RADIUS_MAP: Record<ChartBarRadius, number> = {
  none: 0, // --radius-none: 0px
  sm:   2, // --radius-sm:   2px
  base: 4, // --radius-base: 4px
  md:   6, // --radius-md:   6px
  lg:   8, // --radius-lg:   8px
}

type ChartBarProps = Omit<React.ComponentProps<typeof RechartsPrimitive.Bar>, 'radius'> & {
  /** Named radius token. Auto-adapts corners based on layout and stack position. */
  radius?: ChartBarRadius
  /** 'horizontal' rounds the right side (away from Y-axis). Default: 'vertical' */
  layout?: 'vertical' | 'horizontal'
  /** 'bottom' rounds the bottom corners (base of a stack). Default: 'top' */
  stackPosition?: 'top' | 'bottom'
  /** 'outline' renders a thick border with a semi-transparent fill. Default: 'solid' */
  variant?: ChartBarVariant
}

function ChartBar({
  radius = 'none',
  layout = 'vertical',
  stackPosition = 'top',
  variant = 'solid',
  fill,
  stackId,
  ...props
}: ChartBarProps) {
  const { config, hoverFade, activeIndex, setActiveIndex } = useChart()
  const resolvedFill = fill ?? seriesColor(config, props.dataKey)
  const r = CHART_BAR_RADIUS_MAP[radius]
  const isStacked = !!stackId || stackPosition === 'bottom'
  const appliedRadius: number | [number, number, number, number] =
    r === 0                                           ? 0
    : variant === 'outline' && !isStacked             ? r                  // outline standalone: all 4 corners (works for negative bars too)
    : layout === 'horizontal' && stackPosition === 'bottom' ? 0           // stacked horiz inner: all flat (connects to next bar)
    : layout === 'horizontal'                         ? [0, r, r, 0]      // horiz tip: right corners
    : stackPosition === 'bottom'                      ? 0                 // vertical stacked base: all flat (sits on axis, top connects to next bar)
    :                                                   [r, r, 0, 0]      // default vertical: top corners only

  const fillColor = toSvgColor(resolvedFill)

  // TOKEN-EXCEPTION: SVG stroke is centered by default (half inside, half outside).
  // Custom shape renders an inset rect so the stroke stays fully inside the bar bounds.
  // Local shape props type: RechartsPrimitive.BarShapeProps only exists from recharts 3.7,
  // and the copied source (npx 7onic add chart) must compile against every supported version.
  const outlineShape = React.useCallback((shapeProps: { x?: number; y?: number; width?: number; height?: number; index?: number }) => {
    const x = shapeProps.x ?? 0
    const y = shapeProps.y ?? 0
    const width = shapeProps.width ?? 0
    const height = shapeProps.height ?? 0
    if (!width || !height || width <= 0 || height <= 0) return <g />
    const sw = 2
    const inset = sw / 2
    const rx = typeof appliedRadius === 'number' ? Math.max(0, appliedRadius - inset) : 0
    // Hover fade: modulate base outline opacity (fill: 0.4, stroke: 1.0)
    const fadeMultiplier = hoverFade && activeIndex !== null && shapeProps.index !== activeIndex ? CHART_HOVER_FADE_OPACITY : 1
    return (
      <rect
        x={x + inset}
        y={y + inset}
        width={Math.max(0, width - sw)}
        height={Math.max(0, height - sw)}
        rx={rx}
        fill={fillColor}
        fillOpacity={0.4 * fadeMultiplier}
        stroke={fillColor}
        strokeOpacity={fadeMultiplier}
        strokeWidth={sw}
        style={hoverFade ? CHART_FADE_TRANSITION : undefined}
      />
    )
  }, [appliedRadius, fillColor, hoverFade, activeIndex])

  // Solid variant hover-fade shape: renders Rectangle with per-bar opacity
  const solidHoverShape = React.useCallback((shapeProps: any) => {
    const opacity = activeIndex === null ? 1 : shapeProps.index === activeIndex ? 1 : CHART_HOVER_FADE_OPACITY
    return (
      <RechartsPrimitive.Rectangle
        {...shapeProps}
        fillOpacity={opacity}
        style={CHART_FADE_TRANSITION}
      />
    )
  }, [activeIndex])

  // Determine which shape function to use
  const useOutline = variant === 'outline' && !isStacked
  const needsHoverShape = hoverFade && variant === 'solid' && !useOutline

  return (
    <RechartsPrimitive.Bar
      radius={appliedRadius}
      fill={resolvedFill}
      stackId={stackId}
      // Disable Recharts animation to prevent label/total flicker on hover
      {...(hoverFade && { isAnimationActive: false })}
      {...(useOutline && { shape: outlineShape as any })}
      {...(needsHoverShape && { shape: solidHoverShape as any })}
      {...(hoverFade && { onMouseEnter: (_: unknown, index: number) => setActiveIndex(index) })}
      {...props}
    />
  )
}

// \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

// Wrapper: kill position-slide so tooltip appears at the hovered bar instantly.
// Smooth appearance is handled by CSS fade on ChartTooltipContent instead.
function ChartTooltip(props: React.ComponentProps<typeof RechartsPrimitive.Tooltip>) {
  return <RechartsPrimitive.Tooltip animationDuration={0} {...props} />
}

// Recharts 3.x injects these props at runtime via content render prop.
// We define explicit types instead of deriving from RechartsPrimitive.Tooltip.
type TooltipPayloadItem = {
  dataKey?: string | number
  name?: string
  value?: number | string
  type?: string
  color?: string
  payload?: Record<string, unknown>
  fill?: string
}

type ChartTooltipContentProps = React.ComponentProps<'div'> & {
  active?: boolean
  payload?: TooltipPayloadItem[]
  label?: string
  labelFormatter?: (value: unknown, payload: TooltipPayloadItem[]) => React.ReactNode
  labelClassName?: string
  formatter?: (value: unknown, name: string, item: TooltipPayloadItem, index: number, payload: Record<string, unknown>) => React.ReactNode
  color?: string
  hideLabel?: boolean
  hideIndicator?: boolean
  indicator?: 'line' | 'dot' | 'dashed'
  nameKey?: string
  labelKey?: string
}

function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = 'dot',
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
}: ChartTooltipContentProps) {
  const { config } = useChart()

  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload?.length) {
      return null
    }

    const [item] = payload
    const key = \`\${labelKey || item?.dataKey || item?.name || 'value'}\`
    const itemConfig = getPayloadConfigFromPayload(config, item, key)
    const value =
      !labelKey && typeof label === 'string'
        ? config[label as keyof typeof config]?.label || label
        : itemConfig?.label

    if (labelFormatter) {
      return (
        <div className={cn('font-semibold', labelClassName)}>
          {labelFormatter(value, payload)}
        </div>
      )
    }

    if (!value) {
      return null
    }

    return <div className={cn('font-semibold', labelClassName)}>{value}</div>
  }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey])

  if (!active || !payload?.length) {
    return null
  }

  const nestLabel = payload.length === 1 && indicator !== 'dot'

  return (
    <div
      className={cn(
        'grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs shadow-xl',
        className
      )}
      style={{ animation: 'chart-tooltip-in var(--duration-slow) ease-out' }}
    >
      {!nestLabel ? tooltipLabel : null}
      <div className="grid gap-1.5">
        {payload
          .filter((item: TooltipPayloadItem) => item.type !== 'none')
          .map((item: TooltipPayloadItem, index: number) => {
            const key = \`\${nameKey || item.name || item.dataKey || 'value'}\`
            const itemConfig = getPayloadConfigFromPayload(config, item, key)
            const indicatorColor = color || (item.payload as Record<string, unknown>)?.fill as string || item.color

            return (
              <div
                key={item.dataKey}
                className={cn(
                  'flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-text-muted',
                  indicator === 'dot' && 'items-center'
                )}
              >
                {formatter && item?.value !== undefined && item.name ? (
                  formatter(item.value, item.name, item, index, item.payload as Record<string, unknown>)
                ) : (
                  <>
                    {itemConfig?.icon ? (
                      <itemConfig.icon />
                    ) : (
                      !hideIndicator && (
                        <div
                          className={cn(
                            'shrink-0 rounded-sm',
                            {
                              'h-2.5 w-2.5': indicator === 'dot',
                              'w-1': indicator === 'line',
                              'w-0 border-[1.5px] border-dashed bg-transparent':
                                indicator === 'dashed',
                              'my-0.5': nestLabel && indicator === 'dashed',
                            }
                          )}
                          style={{
                            backgroundColor: indicator === 'dashed' ? 'transparent' : indicatorColor,
                            borderColor: indicatorColor,
                          }}
                        />
                      )
                    )}
                    <div
                      className={cn(
                        'flex flex-1 justify-between gap-4 leading-none',
                        nestLabel ? 'items-end' : 'items-center'
                      )}
                    >
                      <div className="grid gap-1.5">
                        {nestLabel ? tooltipLabel : null}
                        <span className="text-text-muted">
                          {itemConfig?.label || item.name}
                        </span>
                      </div>
                      {item.value && (
                        <span className="font-mono font-semibold text-foreground tabular-nums">
                          {item.value.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            )
          })}
      </div>
    </div>
  )
}

const ChartLegend = RechartsPrimitive.Legend

// Recharts 3.x legend payload type
type LegendPayloadItem = {
  value?: string
  type?: string
  color?: string
  dataKey?: string
}

type ChartLegendContentProps = React.ComponentProps<'div'> & {
  payload?: LegendPayloadItem[]
  verticalAlign?: 'top' | 'middle' | 'bottom'
  align?: 'left' | 'center' | 'right'
  /** Recharts passes layout when Legend uses layout prop */
  layout?: 'horizontal' | 'vertical'
  hideIcon?: boolean
  nameKey?: string
}

function ChartLegendContent({
  className,
  hideIcon = false,
  payload,
  verticalAlign = 'bottom',
  align = 'center',
  layout = 'horizontal',
  nameKey,
}: ChartLegendContentProps) {
  const { config } = useChart()

  if (!payload?.length) {
    return null
  }

  const isVertical = layout === 'vertical'

  return (
    <div
      className={cn(
        'flex gap-4',
        isVertical
          ? 'flex-col items-start gap-1.5'
          : [
              'items-center',
              align === 'left' ? 'justify-start' : align === 'right' ? 'justify-end' : 'justify-center',
              verticalAlign === 'top' ? 'pb-3' : 'pt-3',
            ],
        className
      )}
    >
      {payload
        .filter((item: LegendPayloadItem) => item.type !== 'none')
        .map((item: LegendPayloadItem) => {
          const key = \`\${nameKey || item.dataKey || 'value'}\`
          const itemConfig = getPayloadConfigFromPayload(config, item, key)

          return (
            <div
              key={item.value}
              className="flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-text-muted"
            >
              {itemConfig?.icon && !hideIcon ? (
                <itemConfig.icon />
              ) : (
                <div
                  className="h-2 w-2 shrink-0 rounded-sm"
                  style={{
                    backgroundColor: item.color,
                  }}
                />
              )}
              <span className="text-foreground">{itemConfig?.label}</span>
            </div>
          )
        })}
    </div>
  )
}

// Helper to extract item config from a payload
function getPayloadConfigFromPayload(
  config: ChartConfig,
  payload: unknown,
  key: string
) {
  if (typeof payload !== 'object' || payload === null) {
    return undefined
  }

  const payloadPayload =
    'payload' in payload &&
    typeof payload.payload === 'object' &&
    payload.payload !== null
      ? payload.payload
      : undefined

  let configLabelKey: string = key

  if (
    key in payload &&
    typeof payload[key as keyof typeof payload] === 'string'
  ) {
    configLabelKey = payload[key as keyof typeof payload] as string
  } else if (
    payloadPayload &&
    key in payloadPayload &&
    typeof payloadPayload[key as keyof typeof payloadPayload] === 'string'
  ) {
    configLabelKey = payloadPayload[
      key as keyof typeof payloadPayload
    ] as string
  }

  return configLabelKey in config
    ? config[configLabelKey]
    : config[key as keyof typeof config]
}

// \u2500\u2500\u2500 ChartXAxis / ChartYAxis \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

// TOKEN-EXCEPTION: Recharts ignores CSS overrides on axis tick text.
// Wrapper components apply design-token styles via inline style to ensure override.
const CHART_AXIS_TICK_STYLE = { style: { fontSize: 'var(--chart-axis-fs)', fill: 'var(--color-text-subtle)' } } as const

type ChartXAxisProps = React.ComponentProps<typeof RechartsPrimitive.XAxis>
type ChartYAxisProps = React.ComponentProps<typeof RechartsPrimitive.YAxis>

const CHART_XAXIS_PADDING = { left: 16, right: 16 } as const

function ChartXAxis({ tick, padding, ...props }: ChartXAxisProps) {
  return <RechartsPrimitive.XAxis tick={tick ?? CHART_AXIS_TICK_STYLE} padding={padding ?? CHART_XAXIS_PADDING} {...props} />
}

function ChartYAxis({ tick, width = 'auto', ...props }: ChartYAxisProps) {
  return <RechartsPrimitive.YAxis tick={tick ?? CHART_AXIS_TICK_STYLE} width={width} {...props} />
}

// \u2500\u2500\u2500 ChartLine \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export type ChartLineType = 'linear' | 'monotone' | 'step' | 'natural'
export type ChartLineVariant = 'solid' | 'dashed'

// TOKEN-EXCEPTION: SVG strokeDasharray requires numeric values \u2014 CSS variables not supported.
const CHART_LINE_DASH = '5 5' as const

// TOKEN-EXCEPTION: SVG r / strokeWidth are geometric attributes \u2014 CSS variables not supported.
// Dot: r=3 strokeWidth=2, ActiveDot: r=5 strokeWidth=2
const CHART_DOT_PROPS = { r: 3, strokeWidth: 2 } as const
const CHART_ACTIVE_DOT_PROPS = { r: 5, strokeWidth: 2 } as const

type ChartLineProps = Omit<React.ComponentProps<typeof RechartsPrimitive.Line>, 'type' | 'dot' | 'activeDot'> & {
  /** Curve interpolation type. Default: 'monotone' */
  type?: ChartLineType
  /** Line style. 'dashed' applies stroke-dasharray. Default: 'solid' */
  variant?: ChartLineVariant
  /** Show data point dots. Default: true */
  dot?: boolean
  /** Show highlighted dot on hover. Default: true */
  activeDot?: boolean
}

function ChartLine({
  type = 'monotone',
  variant = 'solid',
  dot: showDot = true,
  activeDot: showActiveDot = true,
  stroke,
  dataKey,
  ...props
}: ChartLineProps) {
  const { config, hoverFade, activeDataKey, setActiveDataKey } = useChart()
  const resolvedStroke = stroke ?? seriesColor(config, dataKey)

  const isFaded = hoverFade && activeDataKey !== null && activeDataKey !== dataKey
  const opacity = isFaded ? CHART_HOVER_FADE_OPACITY : 1

  // When dashed, override strokeDasharray on dots so they remain solid circles.
  const dotProps = showDot
    ? variant === 'dashed' ? { ...CHART_DOT_PROPS, strokeDasharray: '0' } : CHART_DOT_PROPS
    : false
  const activeDotProps = showActiveDot
    ? variant === 'dashed' ? { ...CHART_ACTIVE_DOT_PROPS, strokeDasharray: '0' } : CHART_ACTIVE_DOT_PROPS
    : false

  return (
    <RechartsPrimitive.Line
      type={type}
      dataKey={dataKey}
      stroke={resolvedStroke}
      strokeWidth={2}
      strokeDasharray={variant === 'dashed' ? CHART_LINE_DASH : undefined}
      dot={dotProps}
      activeDot={activeDotProps}
      strokeOpacity={opacity}
      // Disable Recharts animation to prevent flicker on hover
      {...(hoverFade && { isAnimationActive: false })}
      {...(hoverFade && { onMouseEnter: () => setActiveDataKey(dataKey as string) })}
      style={hoverFade ? { transition: 'stroke-opacity var(--duration-fast) ease-out' } : undefined}
      {...props}
    />
  )
}

// \u2500\u2500\u2500 ChartArea \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export type ChartAreaType = 'linear' | 'monotone' | 'step' | 'natural'
export type ChartAreaVariant = 'solid' | 'gradient'

// TOKEN-EXCEPTION: SVG fillOpacity requires numeric value.
const CHART_AREA_DEFAULT_OPACITY = 0.4

type ChartAreaProps = Omit<React.ComponentProps<typeof RechartsPrimitive.Area>, 'type' | 'dot' | 'activeDot'> & {
  /** Curve interpolation type. Default: 'monotone' */
  type?: ChartAreaType
  /** Fill style. 'gradient' auto-generates an SVG linearGradient. Default: 'solid' */
  variant?: ChartAreaVariant
  /** Show data point dots. Default: true */
  dot?: boolean
  /** Show highlighted dot on hover. Default: true */
  activeDot?: boolean
  /** Fill opacity for this area (0\u20131). Default: 0.4 */
  fillOpacity?: number
}

function ChartArea({
  type = 'monotone',
  variant = 'solid',
  dot: showDot = true,
  activeDot: showActiveDot = true,
  fillOpacity = CHART_AREA_DEFAULT_OPACITY,
  stroke,
  fill,
  dataKey,
  ...props
}: ChartAreaProps) {
  const { config, hoverFade, activeDataKey, setActiveDataKey } = useChart()
  const resolvedStroke = stroke ?? seriesColor(config, dataKey)

  const isFaded = hoverFade && activeDataKey !== null && activeDataKey !== dataKey
  const opacity = isFaded ? CHART_HOVER_FADE_OPACITY : 1

  const dotProps = showDot
    ? CHART_DOT_PROPS
    : false
  const activeDotProps = showActiveDot
    ? CHART_ACTIVE_DOT_PROPS
    : false

  // Gradient variant: use unique ID referencing dataKey
  const gradientId = \`area-gradient-\${String(dataKey)}\`
  const effectiveFill = variant === 'gradient' ? \`url(#\${gradientId})\` : (fill || resolvedStroke)
  const effectiveFillOpacity = variant === 'gradient' ? 1 : fillOpacity

  return (
    <>
      {variant === 'gradient' && (
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            {/* TOKEN-EXCEPTION: SVG stop attributes require inline values */}
            <stop offset="5%" stopColor={toSvgColor(fill) || resolvedStroke} stopOpacity={0.8} />
            <stop offset="95%" stopColor={toSvgColor(fill) || resolvedStroke} stopOpacity={0} />
          </linearGradient>
        </defs>
      )}
      <RechartsPrimitive.Area
        type={type}
        dataKey={dataKey}
        stroke={resolvedStroke}
        fill={effectiveFill}
        fillOpacity={effectiveFillOpacity * opacity}
        strokeWidth={2}
        dot={dotProps}
        activeDot={activeDotProps}
        strokeOpacity={opacity}
        // Disable Recharts animation to prevent flicker on hover
        {...(hoverFade && { isAnimationActive: false })}
        {...(hoverFade && { onMouseEnter: () => setActiveDataKey(dataKey as string) })}
        style={hoverFade ? { transition: 'fill-opacity var(--duration-fast) ease-out, stroke-opacity var(--duration-fast) ease-out' } : undefined}
        {...props}
      />
    </>
  )
}

// \u2500\u2500\u2500 ChartPie \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export type ChartPieVariant = 'pie' | 'donut'
export type ChartPieLabel = 'none' | 'outside' | 'inside'
export type ChartPieLabelContent = 'value' | 'percent'

// TOKEN-EXCEPTION: SVG outerRadius expansion on hover \u2014 numeric constant.
const CHART_PIE_ACTIVE_OFFSET = 8

// TOKEN-EXCEPTION: SVG innerRadius for donut variant \u2014 numeric constant.
const CHART_PIE_DONUT_INNER_RADIUS = 60

// TOKEN-EXCEPTION: SVG outside label line \u2014 numeric constants.
const CHART_PIE_LABEL_RADIAL = 16   // radial segment length from slice edge
const CHART_PIE_LABEL_HORIZ = 20    // horizontal segment length

// TOKEN-EXCEPTION: SVG inside label skip angle \u2014 numeric constant.
const CHART_PIE_SKIP_ANGLE = 15     // hide label for slices smaller than this (degrees)

type ChartPieProps = Omit<React.ComponentProps<typeof RechartsPrimitive.Pie>, 'label' | 'labelLine' | 'activeShape'> & {
  /** 'donut' applies innerRadius automatically. Default: 'pie' */
  variant?: ChartPieVariant
  /** Label position. Default: 'none' */
  label?: ChartPieLabel
  /** Label display content. Default: 'value' */
  labelContent?: ChartPieLabelContent
  /** Hover expand effect. Default: true */
  activeShape?: boolean
  /** Override inner radius (default: 0 for pie, 60 for donut) */
  innerRadius?: number
  /** Padding angle between slices (degrees). Default: 0 */
  paddingAngle?: number
  /** Corner radius for slices. Default: 0 */
  cornerRadius?: number
}

function ChartPie({
  variant = 'pie',
  label: labelMode = 'none',
  labelContent = 'value',
  activeShape: showActiveShape = true,
  innerRadius,
  paddingAngle = 0,
  cornerRadius = 0,
  startAngle = 90,
  endAngle = -270,
  ...props
}: ChartPieProps) {
  // Resolve inner radius: explicit prop > variant default
  const resolvedInnerRadius = innerRadius ?? (variant === 'donut' ? CHART_PIE_DONUT_INNER_RADIUS : 0)

  // Active shape: render Sector with expanded outer radius on hover
  const activeShapeConfig = showActiveShape
    ? (props: any) => (
        <RechartsPrimitive.Sector
          {...props}
          outerRadius={props.outerRadius + CHART_PIE_ACTIVE_OFFSET}
        />
      )
    : undefined

  // Resolve display text from labelContent
  const getDisplayText = (entry: any) =>
    labelContent === 'percent'
      ? \`\${(entry.percent * 100).toFixed(0)}%\`
      : entry.value

  // Label rendering
  const labelConfig = labelMode === 'outside'
    ? (entry: any) => {
        const RADIAN = Math.PI / 180
        const { cx, cy, midAngle, outerRadius, fill } = entry

        // Point on slice edge
        const sx = cx + outerRadius * Math.cos(-midAngle * RADIAN)
        const sy = cy + outerRadius * Math.sin(-midAngle * RADIAN)

        // End of radial segment
        const mx = cx + (outerRadius + CHART_PIE_LABEL_RADIAL) * Math.cos(-midAngle * RADIAN)
        const my = cy + (outerRadius + CHART_PIE_LABEL_RADIAL) * Math.sin(-midAngle * RADIAN)

        // Horizontal elbow direction
        const isRight = mx > cx
        const ex = mx + (isRight ? CHART_PIE_LABEL_HORIZ : -CHART_PIE_LABEL_HORIZ)

        return (
          <g>
            <polyline
              points={\`\${sx},\${sy} \${mx},\${my} \${ex},\${my}\`}
              fill="none"
              stroke={fill}
              strokeWidth={1}
              strokeOpacity={0.5}
            />
            <text
              x={ex + (isRight ? 4 : -4)}
              y={my}
              textAnchor={isRight ? 'start' : 'end'}
              dominantBaseline="central"
              style={{ fontSize: 'var(--font-size-xs)', fill: 'var(--color-text-muted)' }}
            >
              {getDisplayText(entry)}
            </text>
          </g>
        )
      }
    : labelMode === 'inside'
      ? (entry: any) => {
          // Skip label for small slices
          const angle = Math.abs(entry.endAngle - entry.startAngle)
          if (angle < CHART_PIE_SKIP_ANGLE) return null

          const RADIAN = Math.PI / 180
          const { cx, cy, innerRadius: ir, outerRadius: or, midAngle } = entry
          // Pie: push toward outer edge (0.65). Donut ring: use midpoint (0.5)
          const ratio = ir > 0 ? 0.5 : 0.65
          const radius = ir + (or - ir) * ratio
          const x = cx + radius * Math.cos(-midAngle * RADIAN)
          const y = cy + radius * Math.sin(-midAngle * RADIAN)

          return (
            <text
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="central"
              style={{ fontSize: 'var(--font-size-xs)', fill: 'white', fontWeight: 600 }}
            >
              {getDisplayText(entry)}
            </text>
          )
        }
      : false

  return (
    <RechartsPrimitive.Pie
      innerRadius={resolvedInnerRadius}
      paddingAngle={paddingAngle}
      cornerRadius={cornerRadius}
      startAngle={startAngle}
      endAngle={endAngle}
      label={labelConfig as any}
      labelLine={false}
      activeShape={activeShapeConfig as any}
      {...props}
    />
  )
}

// \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export {
  ChartContainer,
  ChartContainer as Chart,
  ChartBar,
  ChartLine,
  ChartArea,
  ChartPie,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartXAxis,
  ChartYAxis,
  ChartStyle,
  useChart,
}
`,
      type: "ui"
    }]
  },
  "chat-input": {
    name: "chat-input",
    dependencies: [],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "chat-input.tsx",
      content: `'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// ============================================================================
// Size maps
// ============================================================================

/** Textarea padding per size */
const fieldPaddingMap = {
  sm:      'pt-2.5 px-3 text-md',
  default: 'pt-3 px-4 text-md',
  lg:      'pt-4 px-5 text-base',
} as const

/** Submit row padding per size */
const submitWrapperMap = {
  sm:      'px-2.5 pb-2.5',
  default: 'px-3 pb-3',
  lg:      'px-4 pb-4',
} as const

/** Submit button dimensions per size */
const submitSizeMap = {
  sm:      'h-7 w-7',
  default: 'h-8 w-8',
  lg:      'h-9 w-9',
} as const

/** Submit button radius \u2014 auto-calculated from container radius (min rounded-md) */
const submitRadiusMap = {
  sm:    'rounded-md',
  md:    'rounded-md',
  lg:    'rounded-md',
  xl:    'rounded-lg',
  '2xl': 'rounded-xl',
  full:  'rounded-full',
} as const

/** Submit button radius \u2014 direct class map for explicit buttonRadius prop */
const buttonRadiusClassMap: Record<ChatInputRadius, string> = {
  sm:    'rounded-sm',
  md:    'rounded-md',
  lg:    'rounded-lg',
  xl:    'rounded-xl',
  '2xl': 'rounded-2xl',
  full:  'rounded-full',
}

/** Submit icon size class per size */
const submitIconSizeMap = {
  sm:      'icon-xs',
  default: 'icon-xs',
  lg:      'icon-sm',
} as const

/** Character count text size per size */
const countStyleMap = {
  sm:      'text-xs',
  default: 'text-xs',
  lg:      'text-sm',
} as const

/** Approximate line-height (px) per size for auto-resize */
const lineHeightMap = {
  sm:      20,
  default: 22,
  lg:      24,
} as const

/** Field padding in inline layout \u2014 horizontal only (vertical centering via flex) */
const inlineFieldPaddingMap = {
  sm:      'px-3 text-md',
  default: 'px-4 text-md',
  lg:      'px-5 text-base',
} as const

/** Submit wrapper padding in inline layout \u2014 symmetric vertical */
const submitWrapperInlineMap = {
  sm:      'px-2.5 py-2.5',
  default: 'px-3 py-3',
  lg:      'px-4 py-4',
} as const

// ============================================================================
// CVA \u2014 root container variants
// ============================================================================

const chatInputVariants = cva(
  [
    'flex flex-col w-full overflow-hidden cursor-text',
    'transition-colors duration-micro',
  ].join(' '),
  {
    variants: {
      variant: {
        outline: [
          'border border-border bg-background',
          'hover:border-border-strong',
          'focus-within:border-border-strong focus-within:hover:border-border-strong',
        ].join(' '),
        filled: [
          'border border-transparent bg-background-muted',
          'focus-within:border-border',
        ].join(' '),
      },
      radius: {
        sm:    'rounded-sm',
        md:    'rounded-md',
        lg:    'rounded-lg',
        xl:    'rounded-xl',
        '2xl': 'rounded-2xl',
        full:  'rounded-full',
      },
    },
    defaultVariants: {
      variant: 'outline',
      radius:  'xl',
    },
  }
)

// ============================================================================
// Types
// ============================================================================

export type ChatInputSize    = 'sm' | 'default' | 'lg'
export type ChatInputVariant = 'outline' | 'filled'
export type ChatInputRadius  = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
export type ChatInputColor   = 'default' | 'primary'
export type ChatInputLayout  = 'default' | 'inline'

// ============================================================================
// Context
// ============================================================================

interface ChatInputContextValue {
  size:           ChatInputSize
  color:          ChatInputColor
  layout:         ChatInputLayout
  radius:         ChatInputRadius
  disabled:       boolean
  isEmpty:        boolean
  charCount:      number
  showCount:      boolean
  maxLength:      number | undefined
  _setIsEmpty:    React.Dispatch<React.SetStateAction<boolean>>
  _setCharCount:  React.Dispatch<React.SetStateAction<number>>
  _setShowCount:  React.Dispatch<React.SetStateAction<boolean>>
  _setMaxLength:  React.Dispatch<React.SetStateAction<number | undefined>>
  _fieldRef:      React.MutableRefObject<HTMLTextAreaElement | null>
  _handleSubmit:  () => void
}

const ChatInputContext = React.createContext<ChatInputContextValue>({
  size:           'default',
  color:          'default',
  layout:         'default',
  radius:         'xl',
  disabled:       false,
  isEmpty:        true,
  charCount:      0,
  showCount:      false,
  maxLength:      undefined,
  _setIsEmpty:    () => {},
  _setCharCount:  () => {},
  _setShowCount:  () => {},
  _setMaxLength:  () => {},
  _fieldRef:      { current: null },
  _handleSubmit:  () => {},
})

// ============================================================================
// Props interfaces
// ============================================================================

export interface ChatInputRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSubmit'>,
    VariantProps<typeof chatInputVariants> {
  /** Visual style of the container */
  variant?: ChatInputVariant
  /** Corner radius */
  radius?: ChatInputRadius
  /** Size scale */
  size?: ChatInputSize
  /** Submit button color \u2014 default (dark) or primary (brand) */
  color?: ChatInputColor
  /** Layout direction \u2014 default (stacked) or inline (field + button side by side) */
  layout?: ChatInputLayout
  /** Disable all interaction */
  disabled?: boolean
  /** Called when the user submits (Enter key or Submit button) \u2014 receives current field value */
  onSubmit?: (value: string) => void
}

export interface ChatInputFieldProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'children'> {
  /** Maximum visible rows before the field scrolls */
  maxRows?: number
  /** Show character counter \u2014 requires maxLength to be set */
  showCount?: boolean
}

export interface ChatInputSubmitProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Show loading/stop state \u2014 keeps button enabled so user can stop generation */
  loading?: boolean
  /** Called when clicked during loading state (e.g., stop generation) */
  onStop?: () => void
  /** Override the auto-calculated button radius */
  buttonRadius?: ChatInputRadius
}

// ============================================================================
// ChatInput \u2014 Root container
// ============================================================================

const ChatInput = React.forwardRef<HTMLDivElement, ChatInputRootProps>(
  (
    {
      className,
      variant  = 'outline',
      radius   = 'xl',
      size     = 'default',
      color    = 'default',
      layout   = 'default',
      disabled = false,
      onSubmit,
      children,
      ...props
    },
    ref
  ) => {
    const [isEmpty,    setIsEmpty]    = React.useState(true)
    const [charCount,  setCharCount]  = React.useState(0)
    const [showCount,  setShowCount]  = React.useState(false)
    const [maxLength,  setMaxLength]  = React.useState<number | undefined>(undefined)
    const fieldRef = React.useRef<HTMLTextAreaElement | null>(null)

    const handleSubmit = React.useCallback(() => {
      const el = fieldRef.current
      if (!el || disabled) return
      const value = el.value.trim()
      if (!value) return
      onSubmit?.(value)
      // Auto-clear in uncontrolled mode
      // Controlled-mode users should clear value inside their onSubmit callback
      el.value = ''
      el.style.height = 'auto'
      setIsEmpty(true)
      setCharCount(0)
    }, [disabled, onSubmit])

    const contextValue = React.useMemo<ChatInputContextValue>(
      () => ({
        size,
        color,
        layout,
        radius,
        disabled,
        isEmpty,
        charCount,
        showCount,
        maxLength,
        _setIsEmpty:   setIsEmpty,
        _setCharCount: setCharCount,
        _setShowCount: setShowCount,
        _setMaxLength: setMaxLength,
        _fieldRef:     fieldRef,
        _handleSubmit: handleSubmit,
      }),
      [size, color, layout, radius, disabled, isEmpty, charCount, showCount, maxLength, handleSubmit]
    )

    const handleContainerClick = React.useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        // Focus the textarea when clicking anywhere in the container (not on a button)
        if (!disabled && !(e.target as HTMLElement).closest('button')) {
          fieldRef.current?.focus()
        }
      },
      [disabled]
    )

    return (
      <ChatInputContext.Provider value={contextValue}>
        <div
          ref={ref}
          data-disabled={disabled || undefined}
          onClick={handleContainerClick}
          className={cn(
            chatInputVariants({ variant, radius }),
            layout === 'inline' && 'flex-row',
            disabled && 'opacity-50 pointer-events-none',
            className
          )}
          {...props}
        >
          {children}
        </div>
      </ChatInputContext.Provider>
    )
  }
)
ChatInput.displayName = 'ChatInput'

// Writes a node into a callback or object ref. Kept outside the component: React
// Compiler rules flag assigning \`.current\` on refs that come from props or context.
function assignRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') ref(value)
  else if (ref) (ref as React.MutableRefObject<T | null>).current = value
}

// ============================================================================
// ChatInputField \u2014 Auto-resizing textarea
// ============================================================================

const ChatInputField = React.forwardRef<HTMLTextAreaElement, ChatInputFieldProps>(
  (
    {
      className,
      maxRows   = 8,
      showCount = false,
      maxLength,
      placeholder,
      onChange,
      onKeyDown,
      disabled,
      ...props
    },
    forwardedRef
  ) => {
    const ctx = React.useContext(ChatInputContext)
    const internalRef = React.useRef<HTMLTextAreaElement | null>(null)
    const isDisabled = disabled ?? ctx.disabled

    // Sync showCount + maxLength into root context on mount/update
    React.useEffect(() => {
      ctx._setShowCount(showCount)
      ctx._setMaxLength(maxLength)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [showCount, maxLength])

    // Merge forwarded ref + internal ref + context field ref
    const setRef = React.useCallback(
      (el: HTMLTextAreaElement | null) => {
        internalRef.current = el
        assignRef(ctx._fieldRef, el)
        assignRef(forwardedRef, el)
      },
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [forwardedRef]
    )

    // Adjust textarea height to content, bounded by maxRows
    const autoResize = React.useCallback(() => {
      const el = internalRef.current
      if (!el) return
      el.style.height = 'auto'
      const maxHeight = maxRows * lineHeightMap[ctx.size]
      const newHeight = Math.min(el.scrollHeight, maxHeight)
      el.style.height = \`\${newHeight}px\`
      el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden'
    }, [ctx.size, maxRows])

    const handleChange = React.useCallback(
      (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const val = e.target.value
        ctx._setIsEmpty(val.trim() === '')
        ctx._setCharCount(val.length)
        autoResize()
        onChange?.(e)
      },
      [ctx, autoResize, onChange]
    )

    const handleKeyDown = React.useCallback(
      (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        // Enter = submit | Shift+Enter = new line
        // Enter during IME composition (Korean, Japanese, Chinese) confirms the
        // composition \u2014 never submit. keyCode 229 covers Safari, which reports
        // isComposing as false on the confirming Enter.
        if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) {
          e.preventDefault()
          ctx._handleSubmit()
        }
        onKeyDown?.(e)
      },
      [ctx, onKeyDown]
    )

    return (
      <div className={cn('flex-1 min-w-0', ctx.layout === 'inline' && 'flex items-center self-stretch')}>
        <textarea
          ref={setRef}
          rows={1}
          placeholder={placeholder}
          maxLength={maxLength}
          disabled={isDisabled}
          className={cn(
            'w-full bg-transparent text-foreground placeholder:text-foreground/30',
            'resize-none outline-none focus:outline-none',
            'disabled:cursor-not-allowed',
            'overflow-hidden',
            ctx.layout === 'inline' ? inlineFieldPaddingMap[ctx.size] : fieldPaddingMap[ctx.size],
            className
          )}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          {...props}
        />
      </div>
    )
  }
)
ChatInputField.displayName = 'ChatInputField'

// ============================================================================
// ChatInputSubmit \u2014 Send / stop button
// ============================================================================

const ChatInputSubmit = React.forwardRef<HTMLButtonElement, ChatInputSubmitProps>(
  (
    {
      className,
      loading      = false,
      onStop,
      children,
      disabled,
      onClick,
      buttonRadius,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(ChatInputContext)

    // Disabled: context disabled | user prop | empty field (only when not loading)
    const isDisabled = (disabled ?? ctx.disabled) || (!loading && ctx.isEmpty)

    const handleClick = React.useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        if (loading) {
          onStop?.()
        } else if (!isDisabled) {
          ctx._handleSubmit()
        }
        onClick?.(e)
      },
      [ctx, isDisabled, loading, onStop, onClick]
    )

    return (
      <div className={cn('flex items-center justify-end gap-2 shrink-0 cursor-default', ctx.layout === 'inline' ? submitWrapperInlineMap[ctx.size] : submitWrapperMap[ctx.size])}>
        {ctx.showCount && ctx.maxLength != null && (
          <span className={cn('text-text-subtle select-none', countStyleMap[ctx.size])}>
            {ctx.charCount} / {ctx.maxLength}
          </span>
        )}
        <button
          ref={ref}
          type="button"
          disabled={isDisabled && !loading}
          aria-label={loading ? 'Stop generating' : 'Send message'}
          className={cn(
            'inline-flex items-center justify-center shrink-0',
            buttonRadius ? buttonRadiusClassMap[buttonRadius] : submitRadiusMap[ctx.radius],
            'transition-all duration-fast',
            'focus-visible:outline-none focus-visible:focus-ring',
            submitSizeMap[ctx.size],
            // Loading state \u2014 enabled, pulsing
            loading && ctx.color === 'default' && 'bg-foreground text-background animate-pulse cursor-pointer',
            loading && ctx.color === 'primary' && 'bg-primary text-primary-foreground animate-pulse cursor-pointer',
            // Enabled state
            !loading && !isDisabled && ctx.color === 'default' && [
              'bg-foreground text-background',
              'hover:bg-foreground/90 active:bg-foreground/80 active:scale-pressed cursor-pointer',
            ],
            !loading && !isDisabled && ctx.color === 'primary' && [
              'bg-primary text-primary-foreground',
              'hover:bg-primary-hover active:scale-pressed cursor-pointer',
            ],
            // Disabled state
            !loading && isDisabled && 'bg-background-muted text-text-subtle pointer-events-none',
            className
          )}
          onClick={handleClick}
          {...props}
        >
          <span
            aria-hidden="true"
            className={cn('flex items-center justify-center', submitIconSizeMap[ctx.size])}
          >
            {children ?? (loading ? <StopIcon /> : <SendIcon />)}
          </span>
        </button>
      </div>
    )
  }
)
ChatInputSubmit.displayName = 'ChatInputSubmit'

// ============================================================================
// Built-in SVG icons \u2014 no external icon dependency
// ============================================================================

function SendIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full h-full"
    >
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22 11 13 2 9l20-7Z" />
    </svg>
  )
}

function StopIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
      <rect x="5" y="5" width="14" height="14" rx="2" />
    </svg>
  )
}

export {
  ChatInput,
  ChatInputField,
  ChatInputSubmit,
  chatInputVariants,
}
`,
      type: "ui"
    }]
  },
  "chat-message": {
    name: "chat-message",
    dependencies: [],
    registryDependencies: ["avatar", "typing-indicator"],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "chat-message.tsx",
      content: `'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { TypingIndicator, type TypingIndicatorProps } from '@/components/ui/typing-indicator'

// ============================================================================
// Types
// ============================================================================

export type ChatMessageRole       = 'user' | 'assistant'
export type ChatMessageVariant    = 'bubble' | 'flat'
export type ChatMessageColor      = 'default' | 'muted' | 'primary' | 'dark'
export type ChatMessageSize       = 'sm' | 'default' | 'lg'
export type ChatMessageRadius     = 'md' | 'lg' | 'xl' | '2xl'
export type ChatMessageAvatarSize = 'sm' | 'md' | 'lg'

/** Built-in status presets (pass as string to Footer.status for auto-rendering) */
export type ChatMessageStatus = 'sending' | 'sent' | 'read' | 'error'

// ============================================================================
// Context \u2014 propagates root props to sub-components
// ============================================================================

interface ChatMessageContextValue {
  role:    ChatMessageRole
  variant: ChatMessageVariant
  color:   ChatMessageColor
  size:    ChatMessageSize
  radius:  ChatMessageRadius
  tail:    boolean
  typing:  boolean | Omit<TypingIndicatorProps, 'className'>
  actions?: React.ReactNode
}

const ChatMessageContext = React.createContext<ChatMessageContextValue>({
  role:    'assistant',
  variant: 'bubble',
  color:   'default',
  size:    'default',
  radius:  '2xl',
  tail:    true,
  typing:  false,
  actions: undefined,
})

// ============================================================================
// Size maps
// ============================================================================

/** Bubble padding per size */
const bubblePaddingMap: Record<ChatMessageSize, string> = {
  sm:      'px-3 py-1.5',
  default: 'px-3.5 py-2',
  lg:      'px-4 py-2.5',
}

/** Bubble text class per size */
const bubbleTextMap: Record<ChatMessageSize, string> = {
  sm:      'text-sm',
  default: 'text-md',
  lg:      'text-base',
}

/** Footer text size per size */
const footerTextMap: Record<ChatMessageSize, string> = {
  sm:      'text-2xs',
  default: 'text-2xs',
  lg:      'text-xs',
}

/** Gap between avatar and content per message size */
const rowGapMap: Record<ChatMessageSize, string> = {
  sm:      'gap-2',
  default: 'gap-2.5',
  lg:      'gap-3',
}

/** Gap override when avatarSize is explicitly set */
const avatarGapMap: Record<ChatMessageAvatarSize, string> = {
  sm: 'gap-1.5',
  md: 'gap-2.5',
  lg: 'gap-3',
}

// ============================================================================
// Chat avatar sizes (independent from message size)
// ============================================================================

const chatAvatarSizeMap: Record<ChatMessageAvatarSize, string> = {
  sm: 'w-6 h-6',   // 24px
  md: 'w-7 h-7',   // 28px
  lg: 'w-8 h-8',   // 32px
}

const chatAvatarFontMap: Record<ChatMessageAvatarSize, string> = {
  sm: 'text-2xs',
  md: 'text-2xs',
  lg: 'text-xs',
}

// ============================================================================
// Bubble radius \u2014 static maps for Tailwind JIT scanner compatibility
// ============================================================================

/**
 * Asymmetric with tail: tail corner = rounded-none (0px).
 * assistant \u2192 tail at bottom-left | user \u2192 tail at bottom-right
 */
const bubbleRadiusTailMap: Record<ChatMessageRadius, Record<ChatMessageRole, string>> = {
  md:    { assistant: 'rounded-tl-md   rounded-tr-md   rounded-br-md   rounded-bl-none', user: 'rounded-tl-md   rounded-tr-md   rounded-br-none rounded-bl-md'   },
  lg:    { assistant: 'rounded-tl-lg   rounded-tr-lg   rounded-br-lg   rounded-bl-none', user: 'rounded-tl-lg   rounded-tr-lg   rounded-br-none rounded-bl-lg'   },
  xl:    { assistant: 'rounded-tl-xl   rounded-tr-xl   rounded-br-xl   rounded-bl-none', user: 'rounded-tl-xl   rounded-tr-xl   rounded-br-none rounded-bl-xl'   },
  '2xl': { assistant: 'rounded-tl-2xl  rounded-tr-2xl  rounded-br-2xl  rounded-bl-none', user: 'rounded-tl-2xl  rounded-tr-2xl  rounded-br-none rounded-bl-2xl'  },
}

/** Symmetric: all corners same radius */
const bubbleRadiusSymMap: Record<ChatMessageRadius, string> = {
  md:    'rounded-md',
  lg:    'rounded-lg',
  xl:    'rounded-xl',
  '2xl': 'rounded-2xl',
}

// ============================================================================
// Bubble color helper \u2014 applies to both roles uniformly
// ============================================================================

function getBubbleColors(color: ChatMessageColor, variant: ChatMessageVariant): string {
  if (variant === 'flat') {
    return color === 'muted' ? 'bg-background-muted text-foreground' : 'text-foreground'
  }
  switch (color) {
    case 'default': return 'bg-background-paper border border-border text-foreground'
    case 'muted':   return 'bg-background-muted text-foreground'
    case 'primary': return 'bg-primary text-primary-foreground'
    case 'dark':    return 'bg-foreground text-background'
  }
}

// ============================================================================
// Built-in status labels
// ============================================================================

const builtInStatusLabels: Record<string, { label: string; className: string }> = {
  sending: { label: 'Sending...', className: 'text-text-subtle' },
  sent:    { label: 'Sent',       className: 'text-text-subtle' },
  read:    { label: 'Read',       className: 'text-text-subtle' },
  error:   { label: 'Failed',     className: 'text-error' },
}

// ============================================================================
// TypingIndicator size mapping (chat sizes \u2192 indicator sizes)
// ============================================================================

const typingSizeMap: Record<ChatMessageSize, 'sm' | 'default' | 'lg'> = {
  sm:      'sm',
  default: 'sm',
  lg:      'default',
}

/** Minimum bubble width when typing \u2014 accounts for dot size + padding per chat size */
const typingMinWidthMap: Record<ChatMessageSize, string> = {
  sm:      'min-w-12',
  default: 'min-w-12',
  lg:      'min-w-16',
}

// ============================================================================
// Props interfaces
// ============================================================================

export interface ChatMessageRootProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Sender role \u2014 controls alignment (left=assistant, right=user) */
  role?: ChatMessageRole
  /** Bubble visual style */
  variant?: ChatMessageVariant
  /** Bubble background color */
  color?: ChatMessageColor
  /** Size scale \u2014 affects text and padding */
  size?: ChatMessageSize
  /** Bubble corner radius */
  radius?: ChatMessageRadius
  /** Asymmetric tail corner (radius=0 on the avatar side) */
  tail?: boolean
  /** Show typing indicator inside Content. Pass true for defaults, or TypingIndicatorProps for custom. */
  typing?: boolean | Omit<TypingIndicatorProps, 'className'>
  /** Avatar size \u2014 overrides default gap between avatar and bubble */
  avatarSize?: ChatMessageAvatarSize
  /** Action buttons revealed on hover */
  actions?: React.ReactNode
}

export interface ChatMessageAvatarProps {
  /** Avatar size: sm(24px), md(28px), lg(32px) */
  size?: ChatMessageAvatarSize
  /** Image URL */
  src?: string
  /** Alt text for avatar image */
  alt?: string
  /** Initials to display when no image (1\u20132 characters) */
  initials?: string
  /** Custom icon or ReactNode to render inside the avatar */
  icon?: React.ReactNode
  /** Additional CSS classes */
  className?: string
}

export interface ChatMessageContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export interface ChatMessageFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Pre-formatted timestamp string (e.g. "12:34 PM") */
  timestamp?: string
  /** Status: built-in preset ('sending' | 'sent' | 'read' | 'error') or custom ReactNode */
  status?: React.ReactNode
  /** Text for the built-in status presets \u2014 localize per page (defaults: "Sending..." \xB7 "Sent" \xB7 "Read" \xB7 "Failed") */
  statusLabels?: Partial<Record<ChatMessageStatus, string>>
  /** Size override (defaults to context value from ChatMessage root) */
  size?: ChatMessageSize
}

// ============================================================================
// ChatMessage Root
// ============================================================================

const ChatMessage = React.forwardRef<HTMLDivElement, ChatMessageRootProps>(
  (
    {
      className,
      role       = 'assistant',
      variant    = 'bubble',
      color      = 'default',
      size       = 'default',
      radius     = '2xl',
      tail       = true,
      typing     = false,
      avatarSize,
      actions,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = React.useMemo<ChatMessageContextValue>(
      () => ({ role, variant, color, size, radius, tail, typing, actions }),
      [role, variant, color, size, radius, tail, typing, actions]
    )

    const gapClass = avatarSize ? avatarGapMap[avatarSize] : rowGapMap[size]

    return (
      <ChatMessageContext.Provider value={ctx}>
        <div
          ref={ref}
          className={cn(
            'group/message flex items-end',
            gapClass,
            role === 'user' && variant !== 'flat' ? 'flex-row-reverse' : 'flex-row',
            className
          )}
          {...props}
        >
          {children}
        </div>
      </ChatMessageContext.Provider>
    )
  }
)
ChatMessage.displayName = 'ChatMessage'

// ============================================================================
// Default AI sparkle icon
// ============================================================================

function DefaultAiIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3/5 h-3/5" aria-hidden="true">
      <path d="M12 3l1.8 5.4 5.4 1.8-5.4 1.8L12 17.4l-1.8-5.4L4.8 10.2l5.4-1.8z" />
      <path d="M19.5 3.5l.8 2.4 2.4.8-2.4.8L19.5 10l-.8-2.5-2.4-.8 2.4-.8z" opacity=".6" />
      <path d="M4.5 14.5l.7 2 2 .7-2 .7L4.5 20l-.7-2-2-.7 2-.7z" opacity=".4" />
    </svg>
  )
}

// ============================================================================
// ChatMessageAvatar \u2014 wraps Avatar component with chat-specific sizes
// ============================================================================

const ChatMessageAvatar = React.forwardRef<HTMLSpanElement, ChatMessageAvatarProps>(
  ({ className, size: avatarSize = 'md', src, alt = 'Avatar', initials, icon }, ref) => (
    <Avatar
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      aria-hidden="true"
      className={cn(chatAvatarSizeMap[avatarSize], 'shrink-0', className)}
    >
      {src && <AvatarImage src={src} alt={alt} />}
      <AvatarFallback className={cn('font-semibold', chatAvatarFontMap[avatarSize])}>
        {icon ?? (initials || <DefaultAiIcon />)}
      </AvatarFallback>
    </Avatar>
  )
)
ChatMessageAvatar.displayName = 'ChatMessageAvatar'

// ============================================================================
// ChatMessageContent
// ============================================================================

const ChatMessageContent = React.forwardRef<HTMLDivElement, ChatMessageContentProps>(
  ({ className, children, ...props }, ref) => {
    const { role, variant, color, size, radius, tail, typing, actions } = React.useContext(ChatMessageContext)
    const isTyping = !!typing
    const typingProps = typeof typing === 'object' ? typing : {}

    // Dark bubble backgrounds need inverted typing dot colors
    const isDarkBg = color === 'primary' || color === 'dark'
    const invertDots = variant === 'bubble' && isDarkBg

    // flat variant never has a tail (asymmetric corner)
    const effectiveTail = variant === 'flat' ? false : tail
    const radiusClasses = effectiveTail
      ? bubbleRadiusTailMap[radius][role]
      : bubbleRadiusSymMap[radius]

    const bubble = (
      <div
        ref={ref}
        className={cn(
          bubbleTextMap[size],
          variant === 'bubble' && 'max-w-[75%]',
          isTyping && [typingMinWidthMap[size], 'text-center'],
          getBubbleColors(color, variant),
          (variant === 'bubble' || variant === 'flat') && bubblePaddingMap[size],
          (variant === 'bubble' || (variant === 'flat' && color === 'muted')) && radiusClasses,
          className
        )}
        {...props}
      >
        {isTyping ? (
          <TypingIndicator
            size={typingSizeMap[size]}
            color="muted"
            {...typingProps}
            className={cn('align-middle', invertDots && '[&>div>div]:bg-current')}
          />
        ) : children}
      </div>
    )

    if (!actions) return bubble

    return (
      <div className={cn('flex items-end gap-1.5', role === 'user' && variant !== 'flat' ? 'flex-row-reverse' : 'flex-row')}>
        {bubble}
        <div className={cn(
          'shrink-0 flex items-center gap-1 pb-0.5',
          'opacity-0 group-hover/message:opacity-100',
          'transition-opacity duration-normal',
        )}>
          {actions}
        </div>
      </div>
    )
  }
)
ChatMessageContent.displayName = 'ChatMessageContent'

// ============================================================================
// ChatMessageFooter
// ============================================================================

const ChatMessageFooter = React.forwardRef<HTMLDivElement, ChatMessageFooterProps>(
  (
    {
      className,
      timestamp,
      status,
      statusLabels,
      role: roleProp,
      size: sizeProp,
      children,
      ...props
    },
    ref
  ) => {
    const ctx = React.useContext(ChatMessageContext)
    const role    = roleProp ?? ctx.role
    const size    = sizeProp ?? ctx.size
    const variant = ctx.variant

    // Resolve status: built-in preset string \u2192 label, or pass-through ReactNode
    const statusContent = React.useMemo(() => {
      if (status == null) return null
      if (typeof status === 'string' && status in builtInStatusLabels) {
        const { label, className: cls } = builtInStatusLabels[status]
        return <span className={cls}>{statusLabels?.[status as ChatMessageStatus] ?? label}</span>
      }
      return status
    }, [status, statusLabels])

    return (
      <div
        ref={ref}
        className={cn(
          'flex items-center gap-1 select-none',
          footerTextMap[size],
          'text-text-subtle',
          role === 'user' && variant !== 'flat' ? 'justify-end' : 'justify-start',
          className
        )}
        {...props}
      >
        {children}
        {statusContent}
        {timestamp && <span>{timestamp}</span>}
      </div>
    )
  }
)
ChatMessageFooter.displayName = 'ChatMessageFooter'

export {
  ChatMessage,
  ChatMessageAvatar,
  ChatMessageContent,
  ChatMessageFooter,
}
`,
      type: "ui"
    }]
  },
  "checkbox": {
    name: "checkbox",
    dependencies: ["@radix-ui/react-checkbox"],
    registryDependencies: ["field"],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "checkbox.tsx",
      content: `'use client'

import * as React from 'react'
import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { useFieldContext, useFieldControl } from './field'

// Color maps for checked/indeterminate state
const checkboxColorMap = {
  default: 'data-[state=checked]:bg-foreground data-[state=checked]:border-foreground data-[state=checked]:text-background data-[state=indeterminate]:bg-foreground data-[state=indeterminate]:border-foreground data-[state=indeterminate]:text-background',
  primary: 'data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:bg-primary data-[state=indeterminate]:border-primary data-[state=indeterminate]:text-primary-foreground',
} as const

export type CheckboxColor = keyof typeof checkboxColorMap

// Checkbox box variants
const checkboxVariants = cva(
  [
    'peer relative shrink-0 border-border hover:border-border-strong transition-all duration-micro ease-out',
    'focus-visible:focus-ring',
    'disabled:cursor-not-allowed disabled:opacity-50',
    // Transparent hit area expansion via ::after
    "after:absolute after:content-['']",
  ].join(' '),
  {
    variants: {
      size: {
        sm: 'w-3.5 h-3.5 after:-inset-[5px]',  // 14px box \u2192 24px click
        default: 'w-4 h-4 after:-inset-2',    // 16px box \u2192 32px click
        lg: 'w-5 h-5 after:-inset-2',         // 20px box \u2192 36px click
      },
      radius: {
        none: 'rounded-none',  // 0px \u2014 sharp square
        sm: 'rounded-sm',      // 2px \u2014 default checkbox style
        md: 'rounded',         // 4px \u2014 softer corners
      },
      weight: {
        thin: 'border',   // 1px
        bold: 'border-2', // 2px
      },
    },
    defaultVariants: {
      size: 'default',
      radius: 'sm',
      weight: 'bold',
    },
  }
)

// Check icon sizes per checkbox size
const checkIconSizes = {
  sm: 'w-2.5 h-2.5',  // 10px in 14px box
  default: 'w-3 h-3', // 12px in 16px box
  lg: 'icon-xs',       // 14px in 20px box
}

// Label font sizes per checkbox size
const labelSizes = {
  sm: 'text-xs',     // 12px
  default: 'text-md', // 14px
  lg: 'text-base',   // 16px
}

// Gap between checkbox and label
const gapSizes = {
  sm: 'gap-1.5',
  default: 'gap-2',
  lg: 'gap-2.5',
}

export interface CheckboxProps
  extends Omit<React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>, 'children'>,
    VariantProps<typeof checkboxVariants> {
  /** Checked state color */
  color?: CheckboxColor
  label?: string
  radius?: 'none' | 'sm' | 'md'
}

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, size, radius, weight, color = 'default', label, disabled, id, ...props }, ref) => {
  const fieldContext = useFieldContext()
  const resolvedSize = size || 'default'
  const resolvedDisabled = disabled ?? fieldContext?.disabled
  const generatedId = React.useId()
  // With its own label the checkbox is one item of a group: keep a unique id. Only a
  // bare checkbox labelled by FieldLabel takes the Field id.
  const hasOwnLabel = Boolean(label)
  const checkboxId = id ?? (hasOwnLabel ? generatedId : fieldContext?.id ?? generatedId)
  useFieldControl(hasOwnLabel ? 'group' : 'single', Boolean(fieldContext) && (hasOwnLabel || !id))

  const checkbox = (
    <CheckboxPrimitive.Root
      ref={ref}
      id={checkboxId}
      // A single checkbox in a required Field announces it (the Field's mark is hidden
      // from assistive technology then). Passed only when set, so <Checkbox required> keeps Radix's value.
      {...(!hasOwnLabel && !id && fieldContext?.required ? { 'aria-required': true } : {})}
      disabled={resolvedDisabled}
      className={cn(
        checkboxVariants({ size, radius, weight }),
        checkboxColorMap[color],
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flex items-center justify-center animate-checkbox-enter">
        <CheckIcon className={checkIconSizes[resolvedSize]} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )

  if (!label) return checkbox

  return (
    <div className={cn('group flex items-center', gapSizes[resolvedSize])}>
      <div className="flex items-center">
        {checkbox}
      </div>
      <label
        htmlFor={checkboxId}
        className={cn(
          labelSizes[resolvedSize],
          'text-text-muted cursor-pointer select-none transition-colors duration-micro',
          'group-hover:text-foreground',
          resolvedDisabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        {label}
      </label>
    </div>
  )
})
Checkbox.displayName = 'Checkbox'

// Check icon \u2014 renders \u2713 for checked, \u2014 for indeterminate
function CheckIcon({ className }: { className?: string }) {
  return (
    <>
      {/* Check mark (shown when data-state=checked on parent Indicator) */}
      <svg
        className={cn(className, 'hidden [[data-state=checked]_&]:block')}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={3}
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
      {/* Dash (shown when data-state=indeterminate on parent Indicator) */}
      <svg
        className={cn(className, 'hidden [[data-state=indeterminate]_&]:block')}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={3}
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
      </svg>
    </>
  )
}

export { Checkbox, checkboxVariants }
`,
      type: "ui"
    }]
  },
  "divider": {
    name: "divider",
    dependencies: ["@radix-ui/react-separator"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "divider.tsx",
      content: `'use client'

import * as React from 'react'
import * as SeparatorPrimitive from '@radix-ui/react-separator'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// \u2500\u2500\u2500 Divider \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const dividerVariants = cva('shrink-0', {
  variants: {
    orientation: {
      horizontal: 'w-full',
      vertical: 'h-full self-stretch',
    },
    variant: {
      solid: 'border-solid',
      dashed: 'border-dashed',
      dotted: 'border-dotted',
    },
    color: {
      default: 'border-border/60',
      muted: 'border-border-subtle',
      strong: 'border-border-strong',
    },
    spacing: {
      sm: '',
      md: '',
      default: '',
      lg: '',
    },
  },
  compoundVariants: [
    // Horizontal spacing
    { orientation: 'horizontal', spacing: 'sm', className: 'my-2' },
    { orientation: 'horizontal', spacing: 'md', className: 'my-3' },
    { orientation: 'horizontal', spacing: 'default', className: 'my-4' },
    { orientation: 'horizontal', spacing: 'lg', className: 'my-8' },
    // Vertical spacing
    { orientation: 'vertical', spacing: 'sm', className: 'mx-2' },
    { orientation: 'vertical', spacing: 'md', className: 'mx-3' },
    { orientation: 'vertical', spacing: 'default', className: 'mx-4' },
    { orientation: 'vertical', spacing: 'lg', className: 'mx-8' },
    // Horizontal line style (border-top)
    { orientation: 'horizontal', className: 'border-t border-l-0' },
    // Vertical line style (border-left)
    { orientation: 'vertical', className: 'border-l border-t-0' },
  ],
  defaultVariants: {
    orientation: 'horizontal',
    variant: 'solid',
    color: 'default',
    spacing: 'default',
  },
})

export interface DividerProps
  extends Omit<React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>, 'children' | 'color' | 'orientation'> {
  /** Direction of the divider */
  orientation?: 'horizontal' | 'vertical'
  /** Line style */
  variant?: 'solid' | 'dashed' | 'dotted'
  /** Line color intensity */
  color?: 'default' | 'muted' | 'strong'
  /** Spacing around the divider */
  spacing?: 'sm' | 'md' | 'default' | 'lg'
  /** Content to display on the divider line (horizontal only) */
  label?: React.ReactNode
  /** Label position along the line */
  labelPosition?: 'left' | 'center' | 'right'
}

const Divider = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  DividerProps
>(({
  className,
  orientation = 'horizontal',
  variant = 'solid',
  color = 'default',
  spacing = 'default',
  label,
  labelPosition = 'center',
  decorative = true,
  ...props
}, ref) => {
  // Line style class for label mode
  const lineClass = cn(
    'flex-1',
    variant === 'dashed' ? 'border-dashed' : variant === 'dotted' ? 'border-dotted' : 'border-solid',
    color === 'muted' ? 'border-border-subtle' : color === 'strong' ? 'border-border-strong' : 'border-border/60',
    'border-t'
  )

  // Spacing class for label wrapper
  const spacingClass =
    spacing === 'sm' ? 'my-2'
    : spacing === 'md' ? 'my-3'
    : spacing === 'lg' ? 'my-8'
    : 'my-4'

  // Horizontal with label: render as flex container with two lines
  if (label && orientation === 'horizontal') {
    return (
      <div
        role={decorative ? 'none' : 'separator'}
        aria-orientation="horizontal"
        className={cn(
          'flex items-center w-full',
          spacingClass,
          className
        )}
      >
        <div className={cn(
          lineClass,
          labelPosition === 'left' ? 'max-w-[10%]' : ''
        )} />
        <span className="px-3 text-sm text-text-muted shrink-0 select-none">{label}</span>
        <div className={cn(
          lineClass,
          labelPosition === 'right' ? 'max-w-[10%]' : ''
        )} />
      </div>
    )
  }

  // Default: Radix Separator
  return (
    <SeparatorPrimitive.Root
      ref={ref}
      decorative={decorative}
      orientation={orientation}
      className={cn(
        dividerVariants({ orientation, variant, color, spacing }),
        className
      )}
      {...props}
    />
  )
})
Divider.displayName = 'Divider'

// \u2500\u2500\u2500 Exports \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export { Divider, dividerVariants }
`,
      type: "ui"
    }]
  },
  "drawer": {
    name: "drawer",
    dependencies: ["@radix-ui/react-dialog"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "drawer.tsx",
      content: `'use client'

import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// \u2500\u2500\u2500 Default Close Icon (built-in, no external dependency) \u2500\u2500
const DefaultCloseIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
)

// \u2500\u2500\u2500 Types \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export type DrawerSide = 'left' | 'right' | 'top' | 'bottom'
export type DrawerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

// \u2500\u2500\u2500 Animation class mapping (static strings for Tailwind scanner) \u2500\u2500
const ANIMATION_CLASSES: Record<DrawerSide, string> = {
  right:  'data-[state=open]:animate-drawer-right-enter data-[state=closed]:animate-drawer-right-exit',
  left:   'data-[state=open]:animate-drawer-left-enter data-[state=closed]:animate-drawer-left-exit',
  top:    'data-[state=open]:animate-drawer-top-enter data-[state=closed]:animate-drawer-top-exit',
  bottom: 'data-[state=open]:animate-drawer-bottom-enter data-[state=closed]:animate-drawer-bottom-exit',
}

// \u2500\u2500\u2500 Size variants \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const drawerSizeHorizontal = cva('', {
  variants: {
    size: {
      sm:   'w-[320px]',
      md:   'w-[400px]',
      lg:   'w-[480px]',
      xl:   'w-[640px]',
      full: 'w-full',
    },
  },
  defaultVariants: { size: 'md' },
})

const drawerSizeVertical = cva('', {
  variants: {
    size: {
      sm:   'h-[320px]',
      md:   'h-[400px]',
      lg:   'h-[480px]',
      xl:   'h-[640px]',
      full: 'h-full',
    },
  },
  defaultVariants: { size: 'md' },
})

// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
// Drawer
// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550

// \u2500\u2500\u2500 Drawer (Root) \u2014 thin wrapper to expose as named export \u2500\u2500
function Drawer(props: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root {...props} />
}

// \u2500\u2500\u2500 DrawerTrigger \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const DrawerTrigger = DialogPrimitive.Trigger

// \u2500\u2500\u2500 DrawerPortal \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const DrawerPortal = DialogPrimitive.Portal

// \u2500\u2500\u2500 DrawerClose \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const DrawerClose = DialogPrimitive.Close

// \u2500\u2500\u2500 DrawerOverlay \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const DrawerOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-overlay bg-black/50',
      'data-[state=open]:animate-modal-overlay-enter data-[state=closed]:animate-modal-overlay-exit',
      className
    )}
    {...props}
  />
))
DrawerOverlay.displayName = 'DrawerOverlay'

// \u2500\u2500\u2500 DrawerContent \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export interface DrawerContentProps
  extends Omit<React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>, 'children'> {
  /** Side from which the drawer slides in */
  side?: DrawerSide
  /** Panel size (width for left/right, height for top/bottom) */
  size?: DrawerSize
  /** Show built-in close button */
  showCloseButton?: boolean
  /** Custom close icon (replaces default X) */
  closeIcon?: React.ReactNode
  /** Accessible label for the close button (screen readers) \u2014 localize per page */
  closeLabel?: string
  children?: React.ReactNode
}

const SIDE_POSITION: Record<DrawerSide, string> = {
  right:  'inset-y-0 right-0',
  left:   'inset-y-0 left-0',
  top:    'inset-x-0 top-0',
  bottom: 'inset-x-0 bottom-0',
}

const DrawerContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  DrawerContentProps
>(({ className, children, side = 'right', size = 'md', showCloseButton = true, closeIcon, closeLabel = 'Close', ...props }, ref) => {
  const isHorizontal = side === 'left' || side === 'right'
  const sizeClass = isHorizontal
    ? drawerSizeHorizontal({ size })
    : drawerSizeVertical({ size })

  return (
    <DrawerPortal>
      <DrawerOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          'fixed z-modal flex flex-col bg-background text-foreground shadow-xl',
          'focus:outline-none',
          SIDE_POSITION[side],
          isHorizontal ? 'max-w-full h-full' : 'max-h-full w-full',
          sizeClass,
          ANIMATION_CLASSES[side],
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close className={cn(
            'absolute right-4 top-4 rounded-md p-1',
            'text-text-muted hover:text-foreground',
            'transition-colors duration-fast',
            'focus-visible:focus-ring focus-visible:outline-none',
            'disabled:pointer-events-none'
          )}>
            {closeIcon || <DefaultCloseIcon className="icon-sm" />}
            <span className="sr-only">{closeLabel}</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DrawerPortal>
  )
})
DrawerContent.displayName = 'DrawerContent'

// \u2500\u2500\u2500 DrawerHeader \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const DrawerHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col gap-1.5 p-6 pb-0', className)}
    {...props}
  />
))
DrawerHeader.displayName = 'DrawerHeader'

// \u2500\u2500\u2500 DrawerTitle \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const DrawerTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('text-lg font-semibold text-foreground', className)}
    {...props}
  />
))
DrawerTitle.displayName = 'DrawerTitle'

// \u2500\u2500\u2500 DrawerDescription \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const DrawerDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-md text-text-muted', className)}
    {...props}
  />
))
DrawerDescription.displayName = 'DrawerDescription'

// \u2500\u2500\u2500 DrawerBody \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const DrawerBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex-1 overflow-y-auto p-6', className)}
    {...props}
  />
))
DrawerBody.displayName = 'DrawerBody'

// \u2500\u2500\u2500 DrawerFooter \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const DrawerFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'flex items-center justify-end gap-3 p-6 pt-0',
      className
    )}
    {...props}
  />
))
DrawerFooter.displayName = 'DrawerFooter'

// \u2500\u2500\u2500 Exports \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export {
  Drawer,
  DrawerTrigger,
  DrawerPortal,
  DrawerOverlay,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerBody,
  DrawerFooter,
  DrawerClose,
  drawerSizeHorizontal,
  drawerSizeVertical,
}
`,
      type: "ui"
    }]
  },
  "dropdown": {
    name: "dropdown",
    dependencies: ["@radix-ui/react-dropdown-menu"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "dropdown.tsx",
      content: `'use client'

import * as React from 'react'
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu'
import { cn } from '@/lib/utils'

// Radius variants for Content and Item (concentric rounded rectangles)
type DropdownMenuRadius = 'md' | 'lg' | 'xl'

const contentRadiusMap: Record<DropdownMenuRadius, string> = {
  md: 'rounded-md',     // 6px (default)
  lg: 'rounded-lg',     // 8px
  xl: 'rounded-xl',     // 12px
}

const itemRadiusMap: Record<DropdownMenuRadius, string> = {
  md: 'rounded',        // 4px \u2014 perceptual balance (67%)
  lg: 'rounded-md',     // 6px \u2014 perceptual balance (75%)
  xl: 'rounded-lg',     // 8px \u2014 perceptual balance (67%)
}

// Size variants
type DropdownMenuSize = 'sm' | 'md' | 'lg'

const itemSizeMap: Record<DropdownMenuSize, string> = {
  sm: 'px-2 py-1.5 text-xs',
  md: 'px-2 py-1.5 text-sm',
  lg: 'px-3 py-2.5 text-md',
}

const indicatorItemSizeMap: Record<DropdownMenuSize, string> = {
  sm: 'py-1.5 pl-6 pr-2 text-xs',
  md: 'py-1.5 pl-8 pr-2 text-sm',
  lg: 'py-2.5 pl-10 pr-3 text-md',
}

const indicatorSizeMap: Record<DropdownMenuSize, string> = {
  sm: 'left-2 h-3 w-3',
  md: 'left-2 h-3.5 w-3.5',
  lg: 'left-3 h-4 w-4',
}

const labelSizeMap: Record<DropdownMenuSize, string> = {
  sm: 'px-2 py-1.5 text-xs',
  md: 'px-2 py-1.5 text-xs',
  lg: 'px-3 py-2.5 text-xs',
}

const flushItemPaddingMap: Record<DropdownMenuSize, string> = {
  sm: 'px-3',
  md: 'px-3',
  lg: 'px-4',
}

const flushIndicatorItemPaddingMap: Record<DropdownMenuSize, string> = {
  sm: 'pl-7 pr-3',
  md: 'pl-9 pr-3',
  lg: 'pl-11 pr-4',
}

const insetSizeMap: Record<DropdownMenuSize, string> = {
  sm: 'pl-6',
  md: 'pl-8',
  lg: 'pl-10',
}

// Style context \u2014 propagates radius, flush, size from Content to children
const DropdownMenuStyleContext = React.createContext<{
  radius: DropdownMenuRadius
  flush: boolean
  size: DropdownMenuSize
}>({ radius: 'md', flush: false, size: 'md' })

// Trigger element, shared from Root so Content can return focus to it after a keyboard close
// (Radix keeps its own trigger ref private; looking it up by id fails when the trigger has a custom id)
const DropdownMenuTriggerRefContext = React.createContext<React.MutableRefObject<HTMLElement | null> | null>(null)

// Root \u2014 state management (controlled / uncontrolled)
function DropdownMenu(props: React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Root>) {
  const triggerRef = React.useRef<HTMLElement | null>(null)
  return (
    <DropdownMenuTriggerRefContext.Provider value={triggerRef}>
      <DropdownMenuPrimitive.Root {...props} />
    </DropdownMenuTriggerRefContext.Provider>
  )
}
DropdownMenu.displayName = 'DropdownMenu'

// Trigger \u2014 the element that toggles the menu
const DropdownMenuTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Trigger>
>((props, forwardedRef) => {
  const triggerRef = React.useContext(DropdownMenuTriggerRefContext)
  const ref = React.useCallback(
    (node: HTMLButtonElement | null) => {
      if (triggerRef) triggerRef.current = node
      if (typeof forwardedRef === 'function') forwardedRef(node)
      else if (forwardedRef) forwardedRef.current = node
    },
    [triggerRef, forwardedRef],
  )
  return <DropdownMenuPrimitive.Trigger ref={ref} {...props} />
})
DropdownMenuTrigger.displayName = DropdownMenuPrimitive.Trigger.displayName

// Group \u2014 groups related items
const DropdownMenuGroup = DropdownMenuPrimitive.Group

// Sub \u2014 submenu root
const DropdownMenuSub = DropdownMenuPrimitive.Sub

// RadioGroup \u2014 radio selection group
const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup

// Close focus: Radix returns focus to the trigger on close. Return it only when the menu was closed
// from the keyboard \u2014 after a pointer close the programmatic focus would show a stray focus ring
// (docs/decisions/RADIX-CLOSE-AUTOFOCUS.md). Tracks the last input type once per page.
let lastInputWasKeyboard = false
let inputTypeTrackerInstalled = false
function useLastInputTypeTracker() {
  React.useEffect(() => {
    if (inputTypeTrackerInstalled) return
    inputTypeTrackerInstalled = true
    document.addEventListener('keydown', () => { lastInputWasKeyboard = true }, true)
    document.addEventListener('pointerdown', () => { lastInputWasKeyboard = false }, true)
  }, [])
}

// Content \u2014 the floating panel (rendered in a Portal)
const DropdownMenuContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content> & {
    radius?: DropdownMenuRadius
    flush?: boolean
    size?: DropdownMenuSize
  }
>(({ className, sideOffset = 4, radius = 'md', flush = false, size = 'md', onCloseAutoFocus, ...props }, ref) => {
  useLastInputTypeTracker()
  const triggerRef = React.useContext(DropdownMenuTriggerRefContext)
  // The Provider sits outside the Portal: Radix Presence reads the Portal's direct child DOM node to wait for
  // a closing animation, and a Context Provider in that slot has no node, so the menu unmounted instantly
  return (
  <DropdownMenuStyleContext.Provider value={{ radius, flush, size }}>
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        onCloseAutoFocus={(e) => {
          // Radix's own return calls trigger.focus() without preventScroll, which jumps the page when the
          // trigger sits in a sticky header \u2014 return focus here instead (keyboard close only)
          e.preventDefault()
          if (lastInputWasKeyboard) triggerRef?.current?.focus({ preventScroll: true })
          onCloseAutoFocus?.(e)
        }}
        className={cn(
          'z-popover min-w-[8rem] overflow-hidden border border-border bg-background text-foreground shadow-lg',
          flush ? 'py-1' : 'p-1',
          contentRadiusMap[radius],
          className
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  </DropdownMenuStyleContext.Provider>
  )
})
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName

// focus-visible:!outline-none on items: Radix moves real focus to the hovered item, so a project-wide
// a:focus-visible / button:focus-visible outline would draw a box on hover \u2014 the highlight background is the indicator.
// !important because Tailwind v4 utilities sit in a cascade layer, which loses to any unlayered project rule
// Item \u2014 a single menu item
const DropdownMenuItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => {
  const { radius, flush, size } = React.useContext(DropdownMenuStyleContext)
  return (
    <DropdownMenuPrimitive.Item
      ref={ref}
      className={cn(
        'relative flex cursor-default select-none items-center outline-none focus-visible:!outline-none',
        itemSizeMap[size],
        !flush && itemRadiusMap[radius],
        flush && flushItemPaddingMap[size],
        'transition-colors duration-fast',
        'focus:bg-background-muted',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        inset && insetSizeMap[size],
        className
      )}
      {...props}
    />
  )
})
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName

// CheckboxItem \u2014 item with a checkbox indicator
const DropdownMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
>(({ className, children, checked, ...props }, ref) => {
  const { radius, flush, size } = React.useContext(DropdownMenuStyleContext)
  return (
    <DropdownMenuPrimitive.CheckboxItem
      ref={ref}
      className={cn(
        'relative flex cursor-default select-none items-center outline-none focus-visible:!outline-none',
        indicatorItemSizeMap[size],
        !flush && itemRadiusMap[radius],
        flush && flushIndicatorItemPaddingMap[size],
        'transition-colors duration-fast',
        'focus:bg-background-muted',
        'data-[state=checked]:text-foreground data-[state=checked]:font-semibold',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className
      )}
      checked={checked}
      {...props}
    >
      <span className={cn('absolute flex items-center justify-center', indicatorSizeMap[size])}>
        <DropdownMenuPrimitive.ItemIndicator>
          <svg className="icon-xs" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
})
DropdownMenuCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName

// RadioItem \u2014 item within a RadioGroup
const DropdownMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
>(({ className, children, ...props }, ref) => {
  const { radius, flush, size } = React.useContext(DropdownMenuStyleContext)
  return (
    <DropdownMenuPrimitive.RadioItem
      ref={ref}
      className={cn(
        'relative flex cursor-default select-none items-center outline-none focus-visible:!outline-none',
        indicatorItemSizeMap[size],
        !flush && itemRadiusMap[radius],
        flush && flushIndicatorItemPaddingMap[size],
        'transition-colors duration-fast',
        'focus:bg-background-muted',
        'data-[state=checked]:text-foreground data-[state=checked]:font-semibold',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className
      )}
      {...props}
    >
      <span className={cn('absolute flex items-center justify-center', indicatorSizeMap[size])}>
        <DropdownMenuPrimitive.ItemIndicator>
          <svg className="icon-xs" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="6" />
          </svg>
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  )
})
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName

// Label \u2014 non-interactive group heading
const DropdownMenuLabel = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean
  }
>(({ className, inset, ...props }, ref) => {
  const { flush, size } = React.useContext(DropdownMenuStyleContext)
  return (
    <DropdownMenuPrimitive.Label
      ref={ref}
      className={cn(
        'font-semibold text-text-muted',
        labelSizeMap[size],
        flush && flushItemPaddingMap[size],
        inset && insetSizeMap[size],
        className
      )}
      {...props}
    />
  )
})
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName

// Separator \u2014 visual divider between groups
const DropdownMenuSeparator = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
>(({ className, ...props }, ref) => {
  const { flush } = React.useContext(DropdownMenuStyleContext)
  return (
    <DropdownMenuPrimitive.Separator
      ref={ref}
      className={cn('h-px bg-border my-1', !flush && '-mx-1', className)}
      {...props}
    />
  )
})
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName

// SubTrigger \u2014 item that opens a submenu
const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean
  }
>(({ className, inset, children, ...props }, ref) => {
  const { radius, flush, size } = React.useContext(DropdownMenuStyleContext)
  return (
    <DropdownMenuPrimitive.SubTrigger
      ref={ref}
      className={cn(
        'flex cursor-default select-none items-center outline-none focus-visible:!outline-none',
        itemSizeMap[size],
        !flush && itemRadiusMap[radius],
        flush && flushItemPaddingMap[size],
        'focus:bg-background-muted data-[state=open]:bg-background-muted',
        inset && insetSizeMap[size],
        className
      )}
      {...props}
    >
      {children}
      <svg className="ml-auto icon-xs" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </DropdownMenuPrimitive.SubTrigger>
  )
})
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitive.SubTrigger.displayName

// SubContent \u2014 the floating panel for a submenu
const DropdownMenuSubContent = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => {
  const { radius, flush } = React.useContext(DropdownMenuStyleContext)
  return (
    <DropdownMenuPrimitive.SubContent
      ref={ref}
      className={cn(
        'z-popover min-w-[8rem] overflow-hidden border border-border bg-background text-foreground shadow-lg',
        flush ? 'py-1' : 'p-1',
        contentRadiusMap[radius],
        className
      )}
      {...props}
    />
  )
})
DropdownMenuSubContent.displayName = DropdownMenuPrimitive.SubContent.displayName

// Shortcut \u2014 keyboard shortcut hint text
function DropdownMenuShortcut({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn('ml-auto pl-4 text-xs text-text-subtle tracking-widest', className)}
      {...props}
    />
  )
}
DropdownMenuShortcut.displayName = 'DropdownMenuShortcut'

export type { DropdownMenuRadius, DropdownMenuSize }

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuShortcut,
}
`,
      type: "ui"
    }]
  },
  "field": {
    name: "field",
    dependencies: [],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "field.tsx",
      content: `'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Field Context for sharing state between components
interface FieldContextValue {
  id: string
  /** id of the FieldLabel, for aria-labelledby on grouped controls */
  labelId: string
  error?: boolean
  disabled?: boolean
  /** A FieldLabel is rendered inside this Field */
  hasLabel: boolean
  /** The Field holds labelled checkboxes / switches / a radio group and no single input */
  isGroup: boolean
  /** The FieldLabel is marked required; single controls set aria-required */
  required: boolean
  /** A single control (one that takes the Field id) is registered \u2014 it is the one that carries aria-required */
  hasSingleControl: boolean
  registerLabel: () => () => void
  registerRequired: () => () => void
  registerControl: (kind: FieldControlKind) => () => void
}

type FieldControlKind = 'single' | 'group' | 'labelled'

const FieldContext = React.createContext<FieldContextValue | null>(null)

function useFieldContext() {
  return React.useContext(FieldContext)
}

// Controls tell their Field what they are, so FieldLabel can point at the right thing.
// 'single': one input that takes the Field id (Input, Textarea, a bare Checkbox / Switch);
//   FieldLabel targets it with htmlFor.
// 'group': a Checkbox / Switch with its own label keeps a unique id; the Field becomes
//   role="group" named by FieldLabel instead of every item sharing one id.
// 'labelled': a RadioGroup names itself from FieldLabel (aria-labelledby).
// A single input wins: with one present, FieldLabel keeps pointing at it.
function useFieldControl(kind: FieldControlKind, enabled: boolean) {
  const context = useFieldContext()
  const register = context?.registerControl
  React.useEffect(() => {
    if (!enabled || !register) return
    return register(kind)
  }, [enabled, register, kind])
}

// Field wrapper
const fieldVariants = cva('flex flex-col', {
  variants: {
    gap: {
      none: 'gap-0',
      xs: 'gap-1',
      sm: 'gap-1.5',
      default: 'gap-2',
      lg: 'gap-3',
    },
  },
  defaultVariants: {
    gap: 'default',
  },
})

export interface FieldProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof fieldVariants> {
  error?: boolean
  disabled?: boolean
}

const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ className, gap, error, disabled, children, ...props }, ref) => {
    const id = React.useId()
    const labelId = \`\${id}-label\`
    const [labelCount, setLabelCount] = React.useState(0)
    const [counts, setCounts] = React.useState({ single: 0, group: 0, labelled: 0 })
    const [requiredCount, setRequiredCount] = React.useState(0)

    const registerLabel = React.useCallback(() => {
      setLabelCount((n) => n + 1)
      return () => setLabelCount((n) => n - 1)
    }, [])
    const registerRequired = React.useCallback(() => {
      setRequiredCount((n) => n + 1)
      return () => setRequiredCount((n) => n - 1)
    }, [])
    const registerControl = React.useCallback((kind: FieldControlKind) => {
      setCounts((c) => ({ ...c, [kind]: c[kind] + 1 }))
      return () => setCounts((c) => ({ ...c, [kind]: c[kind] - 1 }))
    }, [])

    const hasLabel = labelCount > 0
    const isGroup = counts.single === 0 && (counts.group > 0 || counts.labelled > 0)
    const asGroup = counts.single === 0 && counts.group > 0
    const required = requiredCount > 0
    const hasSingleControl = counts.single > 0
    const contextValue = React.useMemo(
      () => ({ id, labelId, error, disabled, hasLabel, isGroup, required, hasSingleControl, registerLabel, registerRequired, registerControl }),
      [id, labelId, error, disabled, hasLabel, isGroup, required, hasSingleControl, registerLabel, registerRequired, registerControl]
    )

    return (
      <FieldContext.Provider value={contextValue}>
        <div
          ref={ref}
          role={asGroup ? 'group' : undefined}
          aria-labelledby={asGroup && hasLabel ? labelId : undefined}
          className={cn(fieldVariants({ gap }), className)}
          data-error={error || undefined}
          data-disabled={disabled || undefined}
          {...props}
        >
          {children}
        </div>
      </FieldContext.Provider>
    )
  }
)
Field.displayName = 'Field'

// Field Label
export interface FieldLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean
}

const FieldLabel = React.forwardRef<HTMLLabelElement, FieldLabelProps>(
  ({ className, required, children, ...props }, ref) => {
    const context = useFieldContext()
    const registerLabel = context?.registerLabel
    React.useEffect(() => registerLabel?.(), [registerLabel])
    const registerRequired = context?.registerRequired
    React.useEffect(() => (required ? registerRequired?.() : undefined), [required, registerRequired])

    return (
      <label
        ref={ref}
        id={context?.labelId}
        // Grouped controls have their own labels; the group title targets no input
        htmlFor={context && !context.isGroup ? context.id : undefined}
        className={cn(
          'text-md font-semibold text-foreground', // 14px - primary field identifier
          context?.disabled && 'opacity-50 cursor-not-allowed',
          className
        )}
        {...props}
      >
        {children}
        {required && (
          // Hidden from assistive technology only while a single control carries aria-required,
          // so "required" is announced once. Both are set after mount (registration effects): in
          // the server HTML, before hydration, the mark stays readable \u2014 the control has no
          // aria-required yet. A group, a RadioGroup or a control with its own \`id\` is not a
          // single control, so the mark stays readable there too.
          <span aria-hidden={context?.required && context.hasSingleControl ? true : undefined} className="text-error ml-0.5">*</span>
        )}
      </label>
    )
  }
)
FieldLabel.displayName = 'FieldLabel'

// Field Error
const FieldError = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  const context = useFieldContext()

  if (!children) return null

  return (
    <p
      ref={ref}
      id={context ? \`\${context.id}-error\` : undefined}
      role="alert"
      className={cn('text-xs text-error pl-1', className)} // 12px - color-distinguished, left-aligned with input text
      {...props}
    >
      {children}
    </p>
  )
})
FieldError.displayName = 'FieldError'

// Field Character Count
const FieldCharCount = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  const context = useFieldContext()

  return (
    <p
      ref={ref}
      id={context ? \`\${context.id}-charcount\` : undefined}
      className={cn(
        'text-xs text-text-muted text-right pr-1 -mt-1', // 12px - right-aligned, 4px gap from input (gap-2 8px - mt-1 4px)
        context?.disabled && 'opacity-50',
        className
      )}
      {...props}
    />
  )
})
FieldCharCount.displayName = 'FieldCharCount'

export { Field, FieldLabel, FieldError, FieldCharCount, useFieldContext, useFieldControl }
`,
      type: "ui"
    }]
  },
  "icon-button": {
    name: "icon-button",
    dependencies: ["@radix-ui/react-slot"],
    registryDependencies: ["button", "button-group"],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "icon-button.tsx",
      content: `'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { useButtonGroup } from './button-group'

import { type ButtonColor } from './button'

// Solid color maps (same as Button)
const solidColorMap = {
  default: 'bg-foreground text-background hover:bg-foreground/90 active:bg-foreground/80',
  primary: 'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-active',
  destructive: 'bg-error text-error-foreground hover:bg-error-hover active:bg-error-active',
} as const

const iconButtonVariants = cva(
  'inline-flex items-center justify-center transition-all duration-micro focus-visible:focus-ring disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        solid: '',
        outline: 'border border-border bg-background text-foreground hover:bg-background-muted',
        ghost: 'text-foreground hover:bg-background-muted',
        subtle: 'text-text-muted hover:text-foreground',
      },
      size: {
        xs: 'h-7 w-7',      // 28px - spacing.7
        sm: 'h-8 w-8',      // 32px - spacing.8
        md: 'h-9 w-9',      // 36px - spacing.9
        default: 'h-10 w-10', // 40px - spacing.10
        lg: 'h-12 w-12',    // 48px - spacing.12
      },
      radius: {
        none: 'rounded-none',      // 0px - primitive.borderRadius.none
        sm: 'rounded-sm',          // 2px - primitive.borderRadius.sm
        base: 'rounded',           // 4px - primitive.borderRadius.base
        default: 'rounded-md',     // 6px - primitive.borderRadius.md (Figma button default)
        lg: 'rounded-lg',          // 8px - primitive.borderRadius.lg
        xl: 'rounded-xl',          // 12px - primitive.borderRadius.xl
        '2xl': 'rounded-2xl',      // 16px - primitive.borderRadius.2xl
        '3xl': 'rounded-3xl',      // 24px - primitive.borderRadius.3xl
        full: 'rounded-full',      // 9999px - primitive.borderRadius.full
      },
    },
    defaultVariants: {
      variant: 'solid',
      size: 'default',
      radius: 'default',
    },
  }
)

const REACT_LAZY_TYPE = Symbol.for('react.lazy')

// asChild: Slot merges props only into a single child element, so the icon
// wrapper must go inside that child, not around it. Lazy children (from
// Server Components) are resolved the same way Radix Slot does.
function renderInsideChild(
  children: React.ReactNode,
  render: (content: React.ReactNode) => React.ReactNode
): React.ReactNode {
  let child: unknown = children
  const resolve = (React as { use?: (usable: unknown) => unknown }).use
  if (
    typeof child === 'object' && child !== null &&
    (child as { $$typeof?: symbol }).$$typeof === REACT_LAZY_TYPE &&
    typeof resolve === 'function'
  ) {
    child = resolve((child as { _payload: unknown })._payload)
  }
  if (!React.isValidElement<{ children?: React.ReactNode }>(child)) return render(children)
  return React.cloneElement(child, undefined, render(child.props.children))
}

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {
  /** Solid variant color */
  color?: ButtonColor
  asChild?: boolean
  loading?: boolean
  pressEffect?: boolean
}

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant: variantProp, color: colorProp, size: sizeProp, radius: radiusProp, asChild = false, loading, pressEffect, children, disabled: disabledProp, ...props }, ref) => {
    const groupContext = useButtonGroup()

    // Priority: direct prop > ButtonGroup context > variant default
    const variant = variantProp ?? groupContext?.variant ?? 'solid'
    const color = colorProp ?? 'default'
    const size = sizeProp ?? groupContext?.size
    const radius = radiusProp ?? groupContext?.radius
    const disabled = disabledProp ?? groupContext?.disabled

    const Comp = asChild ? Slot : 'button'

    // Icon size for icon-only button (5-step scale)
    // XS: 14px, SM~MD: 16px, Default: 20px, LG: 24px
    const iconSize = {
      xs: 'icon-xs',      // 14px
      sm: 'icon-sm',      // 16px
      md: 'icon-sm',      // 16px
      default: 'icon-md', // 20px
      lg: 'icon-lg',      // 24px
    }[size || 'default']

    const renderContent = (content: React.ReactNode) => loading ? (
      <svg
        className={cn(iconSize, 'animate-spin')}
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
      </svg>
    ) : (
      <span className={cn(iconSize, '[&>svg]:w-full [&>svg]:h-full')} aria-hidden="true">
        {content}
      </span>
    )

    return (
      <Comp
        className={cn(iconButtonVariants({ variant, size, radius }), variant === 'solid' && solidColorMap[color], pressEffect !== false && 'active:scale-pressed', className)}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {asChild ? renderInsideChild(children, renderContent) : renderContent(children)}
      </Comp>
    )
  }
)
IconButton.displayName = 'IconButton'

export { IconButton, iconButtonVariants }
`,
      type: "ui"
    }]
  },
  "input": {
    name: "input",
    dependencies: [],
    registryDependencies: ["field"],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "input.tsx",
      content: `'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { useFieldContext, useFieldControl } from './field'

const inputVariants = cva(
  [
    'flex w-full bg-background text-foreground placeholder:text-foreground/30',
    'border transition-colors duration-micro outline-transparent',
    'focus:[outline:2px_solid_transparent]',
    'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-background-muted',
    'file:border-0 file:bg-transparent file:text-sm file:font-semibold',
  ].join(' '),
  {
    variants: {
      variant: {
        default: 'border-border hover:border-border-strong',
        filled: 'border-transparent bg-background-muted',
      },
      focusRing: {
        true: '',
        false: '',
      },
      size: {
        xs: 'h-9 px-3 text-sm',          // 36px / 12px padding / 13px font (3.0:1)
        sm: 'h-10 px-3 text-md',         // 40px / 12px padding / 14px font (3.3:1)
        default: 'h-11 px-4 text-base',  // 44px / 16px padding / 16px font (2.75:1)
        lg: 'h-12 px-4 text-base',       // 48px / 16px padding / 16px font (3.0:1)
        xl: 'h-14 px-4 text-base',        // 56px / 16px padding / 16px font (3.5:1)
      },
      radius: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        base: 'rounded',
        default: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        '3xl': 'rounded-3xl',
        full: 'rounded-full',
      },
      state: {
        default: '',
        error: 'border-error hover:border-error focus:border-error shadow-[0_0_0_2px_var(--color-focus-ring-error)]',
      },
    },
    compoundVariants: [
      // focusRing: true \u2192 show custom focus ring
      { focusRing: true, className: 'focus-visible:shadow-[0_0_0_2px_var(--color-focus-ring)]' },
      // focusRing: false \u2192 keep same state as hover
      { variant: 'default', focusRing: false, className: 'focus:border-border-strong' },
      // filled + error
      {
        variant: 'filled',
        state: 'error',
        className: 'border-transparent hover:border-transparent focus:border-transparent bg-[var(--color-error-bg)] hover:bg-[var(--color-error-bg)] focus:bg-[var(--color-error-bg)] shadow-none',
      },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
      radius: 'default',
      state: 'default',
      focusRing: false,
    },
  }
)

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  error?: boolean
  focusRing?: boolean
}

// Icon size for input (2-step scale)
// xs~sm: 14px, default~xl: 16px
const iconSizeClasses = {
  xs: 'icon-xs',      // 14px
  sm: 'icon-xs',      // 14px
  default: 'icon-sm', // 16px
  lg: 'icon-sm',      // 16px
  xl: 'icon-sm',      // 16px
}

// Icon padding (padding + icon + gap)
const iconPaddingClasses = {
  xs: { left: 'pl-8', right: 'pr-8' },       // 12px + 14px icon + 6px gap = 32px
  sm: { left: 'pl-9', right: 'pr-9' },       // 12px + 14px icon + 8px gap = 34px \u2192 36px
  default: { left: 'pl-10', right: 'pr-10' }, // 16px + 16px icon + 8px gap = 40px
  lg: { left: 'pl-10', right: 'pr-10' },     // 16px + 16px icon + 8px gap = 40px
  xl: { left: 'pl-10', right: 'pr-10' },     // 16px + 16px icon + 8px gap = 40px
}

// Icon position (matches horizontal padding)
const iconPositionClasses = {
  xs: { left: 'left-3', right: 'right-3' },      // 12px
  sm: { left: 'left-3', right: 'right-3' },      // 12px
  default: { left: 'left-4', right: 'right-4' }, // 16px
  lg: { left: 'left-4', right: 'right-4' },      // 16px
  xl: { left: 'left-4', right: 'right-4' },      // 16px
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, size, radius, state, type, leftIcon, rightIcon, error, focusRing, id, onPointerDown, onFocus, onBlur, ...props }, ref) => {
    const fieldContext = useFieldContext()
    const resolvedSize = size || 'default'
    const resolvedError = error ?? fieldContext?.error
    const resolvedState = resolvedError ? 'error' : state
    const inputId = id ?? fieldContext?.id
    useFieldControl('single', Boolean(fieldContext) && !id)
    const isDisabled = props.disabled ?? fieldContext?.disabled

    // Keyboard focus detection (when focusRing: false, auto-show ring on Tab navigation)
    const pointerRef = React.useRef(false)
    const windowBlurredRef = React.useRef(false)
    const [keyboardFocus, setKeyboardFocus] = React.useState(false)

    // Track window blur/focus to distinguish Tab navigation from window re-activation
    React.useEffect(() => {
      const onBlur = () => { windowBlurredRef.current = true }
      const onFocus = () => { requestAnimationFrame(() => { windowBlurredRef.current = false }) }
      window.addEventListener('blur', onBlur)
      window.addEventListener('focus', onFocus)
      return () => { window.removeEventListener('blur', onBlur); window.removeEventListener('focus', onFocus) }
    }, [])

    const handlePointerDown = React.useCallback((e: React.PointerEvent<HTMLInputElement>) => {
      pointerRef.current = true
      onPointerDown?.(e)
    }, [onPointerDown])

    const handleFocus = React.useCallback((e: React.FocusEvent<HTMLInputElement>) => {
      if (!pointerRef.current && !focusRing && !windowBlurredRef.current) {
        setKeyboardFocus(true)
      }
      pointerRef.current = false
      onFocus?.(e)
    }, [focusRing, onFocus])

    const handleBlur = React.useCallback((e: React.FocusEvent<HTMLInputElement>) => {
      setKeyboardFocus(false)
      pointerRef.current = false
      onBlur?.(e)
    }, [onBlur])

    // Build aria-describedby from context
    const ariaDescribedBy = fieldContext
      ? [
          resolvedError ? \`\${fieldContext.id}-error\` : null,
        ]
          .filter(Boolean)
          .join(' ') || undefined
      : undefined

    const focusHandlers = {
      onPointerDown: handlePointerDown,
      onFocus: handleFocus,
      onBlur: handleBlur,
    }

    // If icons are present, wrap input in a container
    if (leftIcon || rightIcon) {
      return (
        <div className="relative w-full">
          {leftIcon && (
            <div className={cn(
              'absolute top-1/2 -translate-y-1/2 pointer-events-none text-text-muted z-10',
              iconPositionClasses[resolvedSize].left,
              \`[&>svg]:\${iconSizeClasses[resolvedSize]}\`
            )}>
              {leftIcon}
            </div>
          )}
          <input
            type={type}
            id={inputId}
            className={cn(
              inputVariants({ variant, size, radius, state: resolvedState, focusRing }),
              keyboardFocus && 'shadow-[0_0_0_2px_var(--color-focus-ring)]',
              leftIcon && iconPaddingClasses[resolvedSize].left,
              rightIcon && iconPaddingClasses[resolvedSize].right,
              className
            )}
            aria-invalid={resolvedError || undefined}
            // Same condition as the 'single' registration: with its own id this input is not the
            // one FieldLabel points at, so the label's * stays readable instead.
            aria-required={(!id && fieldContext?.required) || undefined}
            aria-describedby={ariaDescribedBy}
            disabled={isDisabled}
            ref={ref}
            {...focusHandlers}
            {...props}
          />
          {rightIcon && (
            <div className={cn(
              'absolute top-1/2 -translate-y-1/2 pointer-events-none text-text-muted z-10',
              iconPositionClasses[resolvedSize].right,
              \`[&>svg]:\${iconSizeClasses[resolvedSize]}\`
            )}>
              {rightIcon}
            </div>
          )}
        </div>
      )
    }

    return (
      <input
        type={type}
        id={inputId}
        className={cn(
          inputVariants({ variant, size, radius, state: resolvedState, focusRing }),
          keyboardFocus && 'shadow-[0_0_0_2px_var(--color-focus-ring)]',
          className
        )}
        aria-invalid={resolvedError || undefined}
        // Same condition as the 'single' registration: with its own id this input is not the
        // one FieldLabel points at, so the label's * stays readable instead.
        aria-required={(!id && fieldContext?.required) || undefined}
        aria-describedby={ariaDescribedBy}
        disabled={isDisabled}
        ref={ref}
        {...focusHandlers}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'

export { Input, inputVariants }
`,
      type: "ui"
    }]
  },
  "metric-card": {
    name: "metric-card",
    dependencies: [],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "metric-card.tsx",
      content: `'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// \u2500\u2500 CVA Variants \u2500\u2500

const metricCardVariants = cva(
  'transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-background-paper border border-border',
        elevated: 'bg-background-paper shadow-md',
        ghost: 'bg-transparent',
      },
      size: {
        sm: 'p-4',
        default: 'p-4 sm:p-5',
        lg: 'p-4 sm:p-6',
      },
      radius: {
        none: 'rounded-none',    // 0px
        sm: 'rounded-sm',        // 2px
        base: 'rounded',         // 4px
        default: 'rounded-xl',   // 12px - card default
        lg: 'rounded-lg',        // 8px
        xl: 'rounded-xl',        // 12px
        '2xl': 'rounded-2xl',    // 16px
        '3xl': 'rounded-3xl',    // 24px
        full: 'rounded-full',    // 9999px
      },
    },
    defaultVariants: { variant: 'default', size: 'default', radius: 'default' },
  }
)

// \u2500\u2500 Size maps \u2500\u2500

const valueSizes = {
  sm: 'text-xl',
  default: 'text-2xl',
  lg: 'text-3xl',
} as const

const titleSizes = {
  sm: 'text-xs',
  default: 'text-sm',
  lg: 'text-sm',
} as const

const iconWrapperSizes = {
  sm: '[&>svg]:icon-sm',
  default: '[&>svg]:icon-md',
  lg: '[&>svg]:icon-lg',
} as const

// \u2500\u2500 Trend config \u2500\u2500

const trendConfig = {
  up: { color: 'text-text-success', srLabel: 'Increased' },
  down: { color: 'text-text-error', srLabel: 'Decreased' },
  neutral: { color: 'text-text-muted', srLabel: 'No change' },
} as const

// \u2500\u2500 Context \u2500\u2500

type MetricCardContextValue = { size: 'sm' | 'default' | 'lg'; animated: boolean }
const MetricCardContext = React.createContext<MetricCardContextValue>({ size: 'default', animated: false })

// \u2500\u2500 Types \u2500\u2500

export type MetricCardVariant = 'default' | 'elevated' | 'ghost'
export type MetricCardSize = 'sm' | 'default' | 'lg'
export type MetricCardRadius = 'none' | 'sm' | 'base' | 'default' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'
export type MetricCardTrendDirection = 'up' | 'down' | 'neutral'

// \u2500\u2500 MetricCard (root) \u2500\u2500

export interface MetricCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof metricCardVariants> {
  animated?: boolean
}

const MetricCard = React.forwardRef<HTMLDivElement, MetricCardProps>(
  ({ className, variant, size, radius, animated = false, children, ...props }, ref) => {
    const resolvedSize = (size || 'default') as MetricCardSize
    return (
      <MetricCardContext.Provider value={{ size: resolvedSize, animated }}>
        <div
          ref={ref}
          className={cn(metricCardVariants({ variant, size, radius }), className)}
          {...props}
        >
          {children}
        </div>
      </MetricCardContext.Provider>
    )
  }
)
MetricCard.displayName = 'MetricCard'

// \u2500\u2500 MetricCardHeader \u2500\u2500

export interface MetricCardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

const MetricCardHeader = React.forwardRef<HTMLDivElement, MetricCardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center justify-between gap-2', className)}
      {...props}
    />
  )
)
MetricCardHeader.displayName = 'MetricCardHeader'

// \u2500\u2500 MetricCardTitle \u2500\u2500

export interface MetricCardTitleProps extends React.HTMLAttributes<HTMLParagraphElement> {}

const MetricCardTitle = React.forwardRef<HTMLParagraphElement, MetricCardTitleProps>(
  ({ className, ...props }, ref) => {
    const { size } = React.useContext(MetricCardContext)
    return (
      <p
        ref={ref}
        className={cn(titleSizes[size], 'font-semibold text-text-muted', className)}
        {...props}
      />
    )
  }
)
MetricCardTitle.displayName = 'MetricCardTitle'

// \u2500\u2500 MetricCardValue \u2500\u2500

export interface MetricCardValueProps extends React.HTMLAttributes<HTMLParagraphElement> {}

const MetricCardValue = React.forwardRef<HTMLParagraphElement, MetricCardValueProps>(
  ({ className, children, ...props }, ref) => {
    const { size, animated } = React.useContext(MetricCardContext)
    const [display, setDisplay] = React.useState<React.ReactNode>(children)

    React.useEffect(() => {
      if (!animated || typeof children !== 'string') { setDisplay(children); return }
      const numMatch = children.match(/[\\d,.]+/)
      if (!numMatch) { setDisplay(children); return }
      const numStr = numMatch[0].replace(/,/g, '')
      const target = parseFloat(numStr)
      if (isNaN(target)) { setDisplay(children); return }
      const prefix = children.slice(0, children.indexOf(numMatch[0]))
      const suffix = children.slice(children.indexOf(numMatch[0]) + numMatch[0].length)
      const steps = 24
      const duration = 700
      let step = 0
      setDisplay(prefix + '0' + suffix)
      const timer = setInterval(() => {
        step++
        const eased = 1 - Math.pow(1 - step / steps, 3)
        const current = target * eased
        const formatted = target >= 1000
          ? Math.floor(current).toLocaleString()
          : current.toFixed(numStr.includes('.') ? 2 : 0)
        setDisplay(prefix + formatted + suffix)
        if (step >= steps) { setDisplay(children); clearInterval(timer) }
      }, duration / steps)
      return () => clearInterval(timer)
    }, [children, animated])

    return (
      <p
        ref={ref}
        className={cn(valueSizes[size], 'font-bold text-foreground mt-1', className)}
        {...props}
      >
        {display}
      </p>
    )
  }
)
MetricCardValue.displayName = 'MetricCardValue'

// \u2500\u2500 MetricCardTrend \u2500\u2500

export interface MetricCardTrendProps extends React.HTMLAttributes<HTMLParagraphElement> {
  direction: MetricCardTrendDirection
  /** Screen reader text for the trend direction \u2014 localize per page (defaults: "Increased" \xB7 "Decreased" \xB7 "No change") */
  srLabel?: string
}

const MetricCardTrend = React.forwardRef<HTMLParagraphElement, MetricCardTrendProps>(
  ({ className, direction, srLabel, children, ...props }, ref) => {
    const config = trendConfig[direction]
    return (
      <p
        ref={ref}
        className={cn('flex items-center gap-1 text-sm mt-2', config.color, className)}
        {...props}
      >
        {direction === 'up' && (
          <svg className="icon-xs" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
          </svg>
        )}
        {direction === 'down' && (
          <svg className="icon-xs" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        )}
        {direction === 'neutral' && (
          <svg className="icon-xs" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
          </svg>
        )}
        <span className="sr-only">{srLabel ?? config.srLabel}</span>
        {children}
      </p>
    )
  }
)
MetricCardTrend.displayName = 'MetricCardTrend'

// \u2500\u2500 MetricCardDescription \u2500\u2500

export interface MetricCardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

const MetricCardDescription = React.forwardRef<HTMLParagraphElement, MetricCardDescriptionProps>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-xs text-text-muted mt-1', className)}
      {...props}
    />
  )
)
MetricCardDescription.displayName = 'MetricCardDescription'

// \u2500\u2500 MetricCardSymbol \u2500\u2500

export interface MetricCardSymbolProps extends React.HTMLAttributes<HTMLDivElement> {}

const MetricCardSymbol = React.forwardRef<HTMLDivElement, MetricCardSymbolProps>(
  ({ className, ...props }, ref) => {
    const { size } = React.useContext(MetricCardContext)
    return (
      <div
        ref={ref}
        className={cn('text-text-muted', iconWrapperSizes[size], className)}
        {...props}
      />
    )
  }
)
MetricCardSymbol.displayName = 'MetricCardSymbol'

// \u2500\u2500 Exports \u2500\u2500
export {
  MetricCard,
  MetricCardHeader,
  MetricCardTitle,
  MetricCardValue,
  MetricCardTrend,
  MetricCardDescription,
  MetricCardSymbol,
  metricCardVariants,
}
`,
      type: "ui"
    }]
  },
  "modal": {
    name: "modal",
    dependencies: ["@radix-ui/react-alert-dialog", "@radix-ui/react-dialog"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "modal.tsx",
      content: `'use client'

import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// \u2500\u2500\u2500 Default Close Icon (built-in, no external dependency) \u2500\u2500
const DefaultCloseIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
)

// \u2500\u2500\u2500 Style Context \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
type ModalStyleContextValue = {
  scrollBehavior: 'inside' | 'outside'
}
const ModalStyleContext = React.createContext<ModalStyleContextValue>({
  scrollBehavior: 'outside',
})

// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
// Modal (Dialog)
// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550

// \u2500\u2500\u2500 Modal (Root) \u2014 thin wrapper to expose as named export without mutating DialogPrimitive.Root \u2500\u2500
function Modal(props: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root {...props} />
}

// \u2500\u2500\u2500 ModalTrigger \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const ModalTrigger = DialogPrimitive.Trigger

// \u2500\u2500\u2500 ModalPortal \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const ModalPortal = DialogPrimitive.Portal

// \u2500\u2500\u2500 ModalClose \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const ModalClose = DialogPrimitive.Close

// \u2500\u2500\u2500 ModalOverlay \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const ModalOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-overlay bg-black/50',
      'data-[state=open]:animate-modal-overlay-enter data-[state=closed]:animate-modal-overlay-exit',
      className
    )}
    {...props}
  />
))
ModalOverlay.displayName = 'ModalOverlay'

// \u2500\u2500\u2500 ModalContent \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const modalContentVariants = cva('', {
  variants: {
    size: {
      xs: 'max-w-[360px]',   // 360px \u2014 simple confirmation
      sm: 'max-w-[480px]',   // 480px \u2014 standard (default)
      md: 'max-w-[600px]',   // 600px \u2014 standard form
      lg: 'max-w-[760px]',   // 760px \u2014 complex form
      xl: 'max-w-[960px]',   // 960px \u2014 table, dashboard
      full: 'max-w-none',    // full width (constrained by wrapper padding)
    },
  },
  defaultVariants: {
    size: 'sm',
  },
})

export interface ModalContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
    VariantProps<typeof modalContentVariants> {
  /** Scroll behavior when content overflows */
  scrollBehavior?: 'inside' | 'outside'
  /** Show built-in close button */
  showCloseButton?: boolean
  /** Custom close icon (replaces default X) */
  closeIcon?: React.ReactNode
  /** Accessible label for the close button (screen readers) \u2014 localize per page */
  closeLabel?: string
}

const ModalContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  ModalContentProps
>(({ className, children, size = 'sm', scrollBehavior = 'outside', showCloseButton = true, closeIcon, closeLabel = 'Close', ...props }, ref) => {
  const isInside = scrollBehavior === 'inside'
  const isFull = size === 'full'
  const useInsideScroll = isInside || isFull

  const closeButton = showCloseButton && (
    <DialogPrimitive.Close className={cn(
      'absolute right-4 top-4 rounded-md p-1',
      'text-text-muted hover:text-foreground',
      'transition-colors duration-fast',
      'focus-visible:focus-ring focus-visible:outline-none',
      'disabled:pointer-events-none'
    )}>
      {closeIcon || <DefaultCloseIcon className="icon-sm" />}
      <span className="sr-only">{closeLabel}</span>
    </DialogPrimitive.Close>
  )

  if (!useInsideScroll) {
    // Outside scroll: DialogPrimitive.Content becomes the full-screen scrollable container.
    // Radix's internal RemoveScroll detects its own root element as scrollable,
    // allowing wheel/touch scroll events to pass through correctly.
    return (
      <ModalPortal>
        <ModalOverlay />
        <ModalStyleContext.Provider value={{ scrollBehavior: 'outside' }}>
          <DialogPrimitive.Content
            ref={ref}
            className={cn(
              'fixed inset-0 z-modal overflow-y-auto',
              'focus:outline-none',
              'data-[state=open]:animate-modal-content-enter data-[state=closed]:animate-modal-content-exit',
            )}
            {...props}
          >
            {/* Backdrop click area: closes dialog when clicking outside the panel */}
            <DialogPrimitive.Close asChild>
              <div className="flex min-h-full items-center justify-center p-4">
                <div
                  className={cn(
                    'relative w-full rounded-xl bg-background text-foreground shadow-xl overflow-hidden',
                    modalContentVariants({ size }),
                    className,
                  )}
                  onClick={(e) => e.stopPropagation()}
                >
                  {children}
                  {closeButton}
                </div>
              </div>
            </DialogPrimitive.Close>
          </DialogPrimitive.Content>
        </ModalStyleContext.Provider>
      </ModalPortal>
    )
  }

  // Inside scroll / full: DialogPrimitive.Content is the visual modal panel.
  return (
    <ModalPortal>
      <ModalOverlay />
      <ModalStyleContext.Provider value={{ scrollBehavior: 'inside' }}>
        <div className="fixed inset-0 z-modal flex items-center justify-center p-4">
          <DialogPrimitive.Content
            ref={ref}
            className={cn(
              'relative w-full rounded-xl bg-background text-foreground shadow-xl overflow-hidden',
              'focus:outline-none',
              'data-[state=open]:animate-modal-content-enter data-[state=closed]:animate-modal-content-exit',
              modalContentVariants({ size }),
              isInside && 'flex flex-col max-h-[85vh]',
              isFull && 'flex flex-col h-full',
              className,
            )}
            {...props}
          >
            {children}
            {closeButton}
          </DialogPrimitive.Content>
        </div>
      </ModalStyleContext.Provider>
    </ModalPortal>
  )
})
ModalContent.displayName = 'ModalContent'

// \u2500\u2500\u2500 ModalHeader \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const ModalHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col gap-1.5 p-6 pb-0', className)}
    {...props}
  />
))
ModalHeader.displayName = 'ModalHeader'

// \u2500\u2500\u2500 ModalTitle \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const ModalTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('text-lg font-semibold text-foreground', className)}
    {...props}
  />
))
ModalTitle.displayName = 'ModalTitle'

// \u2500\u2500\u2500 ModalDescription \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const ModalDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-md text-text-muted', className)}
    {...props}
  />
))
ModalDescription.displayName = 'ModalDescription'

// \u2500\u2500\u2500 ModalBody \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const ModalBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { scrollBehavior } = React.useContext(ModalStyleContext)
  return (
    <div
      ref={ref}
      className={cn(
        'p-6',
        scrollBehavior === 'inside' && 'flex-1 overflow-y-auto',
        className
      )}
      {...props}
    />
  )
})
ModalBody.displayName = 'ModalBody'

// \u2500\u2500\u2500 ModalFooter \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const ModalFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'flex items-center justify-end gap-3 p-6 pt-0',
      className
    )}
    {...props}
  />
))
ModalFooter.displayName = 'ModalFooter'

// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
// AlertModal (AlertDialog)
// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550

// \u2500\u2500\u2500 AlertModal (Root) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const AlertModal = AlertDialogPrimitive.Root

// \u2500\u2500\u2500 AlertModalTrigger \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const AlertModalTrigger = AlertDialogPrimitive.Trigger

// \u2500\u2500\u2500 AlertModalPortal \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const AlertModalPortal = AlertDialogPrimitive.Portal

// \u2500\u2500\u2500 AlertModalOverlay \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const AlertModalOverlay = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-overlay bg-black/50',
      'data-[state=open]:animate-modal-overlay-enter data-[state=closed]:animate-modal-overlay-exit',
      className
    )}
    {...props}
  />
))
AlertModalOverlay.displayName = 'AlertModalOverlay'

// \u2500\u2500\u2500 AlertModalContent \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const alertModalContentVariants = cva('', {
  variants: {
    size: {
      xs: 'max-w-[360px]',  // 360px
      sm: 'max-w-[480px]',  // 480px (default)
    },
  },
  defaultVariants: {
    size: 'sm',
  },
})

export interface AlertModalContentProps
  extends React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>,
    VariantProps<typeof alertModalContentVariants> {}

const AlertModalContent = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Content>,
  AlertModalContentProps
>(({ className, children, size = 'sm', ...props }, ref) => (
  <AlertModalPortal>
    <AlertModalOverlay />
    <div className="fixed inset-0 z-modal flex items-center justify-center p-4">
      <AlertDialogPrimitive.Content
        ref={ref}
        className={cn(
          'relative w-full rounded-xl bg-background text-foreground shadow-xl',
          'focus:outline-none',
          'data-[state=open]:animate-modal-content-enter data-[state=closed]:animate-modal-content-exit',
          alertModalContentVariants({ size }),
          className
        )}
        {...props}
      >
        {children}
      </AlertDialogPrimitive.Content>
    </div>
  </AlertModalPortal>
))
AlertModalContent.displayName = 'AlertModalContent'

// \u2500\u2500\u2500 AlertModalHeader \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const AlertModalHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col gap-1.5 p-6 pb-0', className)}
    {...props}
  />
))
AlertModalHeader.displayName = 'AlertModalHeader'

// \u2500\u2500\u2500 AlertModalTitle \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const AlertModalTitle = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Title
    ref={ref}
    className={cn('text-lg font-semibold text-foreground', className)}
    {...props}
  />
))
AlertModalTitle.displayName = 'AlertModalTitle'

// \u2500\u2500\u2500 AlertModalDescription \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const AlertModalDescription = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Description
    ref={ref}
    className={cn('text-md text-text-muted', className)}
    {...props}
  />
))
AlertModalDescription.displayName = 'AlertModalDescription'

// \u2500\u2500\u2500 AlertModalBody \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const AlertModalBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('p-6', className)}
    {...props}
  />
))
AlertModalBody.displayName = 'AlertModalBody'

// \u2500\u2500\u2500 AlertModalFooter \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const AlertModalFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'flex items-center justify-end gap-3 p-6 pt-0',
      className
    )}
    {...props}
  />
))
AlertModalFooter.displayName = 'AlertModalFooter'

// \u2500\u2500\u2500 AlertModalAction \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const AlertModalAction = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Action>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Action
    ref={ref}
    className={className}
    {...props}
  />
))
AlertModalAction.displayName = 'AlertModalAction'

// \u2500\u2500\u2500 AlertModalCancel \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const AlertModalCancel = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Cancel>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>
>(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Cancel
    ref={ref}
    className={className}
    {...props}
  />
))
AlertModalCancel.displayName = 'AlertModalCancel'

// \u2500\u2500\u2500 Exports \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export {
  Modal,
  ModalTrigger,
  ModalPortal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
  ModalClose,
  modalContentVariants,
  AlertModal,
  AlertModalTrigger,
  AlertModalPortal,
  AlertModalOverlay,
  AlertModalContent,
  AlertModalHeader,
  AlertModalTitle,
  AlertModalDescription,
  AlertModalBody,
  AlertModalFooter,
  AlertModalAction,
  AlertModalCancel,
  alertModalContentVariants,
}
`,
      type: "ui"
    }]
  },
  "navigation-menu": {
    name: "navigation-menu",
    dependencies: ["@radix-ui/react-collapsible", "@radix-ui/react-navigation-menu", "@radix-ui/react-slot"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "navigation-menu.tsx",
      content: `'use client'

import * as React from 'react'
import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu'
import * as CollapsiblePrimitive from '@radix-ui/react-collapsible'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@/lib/utils'

// \u2500\u2500\u2500 Built-in Icons \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  )
}

// \u2500\u2500\u2500 asChild Content \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const REACT_LAZY_TYPE = Symbol.for('react.lazy')

// asChild: Slot merges props only into a single child element, so the icon and
// text wrapper must go inside that child, not next to it. Lazy children (from
// Server Components) are resolved the same way Radix Slot does.
function renderInsideChild(
  children: React.ReactNode,
  render: (content: React.ReactNode) => React.ReactNode
): React.ReactNode {
  let child: unknown = children
  const resolve = (React as { use?: (usable: unknown) => unknown }).use
  if (
    typeof child === 'object' && child !== null &&
    (child as { $$typeof?: symbol }).$$typeof === REACT_LAZY_TYPE &&
    typeof resolve === 'function'
  ) {
    child = resolve((child as { _payload: unknown })._payload)
  }
  if (!React.isValidElement<{ children?: React.ReactNode }>(child)) return render(children)
  return React.cloneElement(child, undefined, render(child.props.children))
}

// \u2500\u2500\u2500 Radius Configuration \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

type NavigationMenuRadius = 'sm' | 'md' | 'lg' | 'xl'

const contentRadiusMap: Record<NavigationMenuRadius, string> = {
  sm: 'rounded',        // 4px
  md: 'rounded-md',     // 6px
  lg: 'rounded-lg',     // 8px
  xl: 'rounded-xl',     // 12px
}

const itemRadiusMap: Record<NavigationMenuRadius, string> = {
  sm: 'rounded-sm',     // 2px
  md: 'rounded',        // 4px
  lg: 'rounded-md',     // 6px
  xl: 'rounded-lg',     // 8px
}

// \u2500\u2500\u2500 Contexts \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

type NavigationMenuContextValue = {
  orientation: 'horizontal' | 'vertical'
  size: 'sm' | 'md' | 'default' | 'lg'
  collapsed: boolean
  radius: NavigationMenuRadius
  fontWeight: 'normal' | 'semibold'
}

const NavigationMenuContext = React.createContext<NavigationMenuContextValue>({
  orientation: 'horizontal',
  size: 'default',
  collapsed: false,
  radius: 'lg',
  fontWeight: 'normal',
})
const useNavigationMenuContext = () => React.useContext(NavigationMenuContext)

// Whether we're inside NavigationMenuContent (affects link styling)
const ContentLevelContext = React.createContext(false)

// \u2500\u2500\u2500 Size Configuration \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const navigationMenuSizeMap = {
  sm: {
    trigger: 'h-8 text-sm px-3 gap-2',
    link: 'h-8 text-sm px-3 gap-2',
    icon: 'icon-xs',
    collapsedSquare: 'size-8', collapsedWidth: 56,
    dropdownLink: 'px-3 py-1.5 text-sm gap-2',
    subLink: 'h-8 text-sm pl-8 pr-3 gap-2',
    groupLabel: 'text-2xs px-3 mb-1', groupMargin: 'mt-4 first:mt-0',
  },
  md: {
    trigger: 'h-9 text-md px-3.5 gap-2',
    link: 'h-9 text-md px-3.5 gap-2',
    icon: 'icon-sm',
    collapsedSquare: 'size-9', collapsedWidth: 60,
    dropdownLink: 'px-3 py-1.5 text-md gap-2',
    subLink: 'h-9 text-md pl-9 pr-3.5 gap-2',
    groupLabel: 'text-xs px-3.5 mb-1', groupMargin: 'mt-4 first:mt-0',
  },
  default: {
    trigger: 'h-10 text-md px-4 gap-2',
    link: 'h-10 text-md px-4 gap-2',
    icon: 'icon-sm',
    collapsedSquare: 'size-10', collapsedWidth: 64,
    dropdownLink: 'px-3 py-2 text-md gap-2',
    subLink: 'h-10 text-md pl-10 pr-4 gap-2',
    groupLabel: 'text-xs px-4 mb-1.5', groupMargin: 'mt-5 first:mt-0',
  },
  lg: {
    trigger: 'h-12 text-base px-6 gap-2',
    link: 'h-12 text-base px-6 gap-2',
    icon: 'icon-sm',
    collapsedSquare: 'size-12', collapsedWidth: 72,
    dropdownLink: 'px-3 py-2.5 text-base gap-2',
    subLink: 'h-12 text-base pl-12 pr-6 gap-2',
    groupLabel: 'text-xs px-4 mb-2', groupMargin: 'mt-6 first:mt-0',
  },
} as const

// \u2500\u2500\u2500 NavigationMenu (Root) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface NavigationMenuProps extends React.HTMLAttributes<HTMLElement> {
  /** Layout orientation */
  orientation?: 'horizontal' | 'vertical'
  /** Size of the menu items */
  size?: 'sm' | 'md' | 'default' | 'lg'
  /** Vertical only: show icons only (collapsed sidebar) */
  collapsed?: boolean
  /** Vertical only: sidebar width (default: 256px / 16rem) */
  width?: number | string
  /** Vertical only: collapsed sidebar width (default: 64px / 4rem) */
  collapsedWidth?: number | string
  /** Border radius for dropdown content and items */
  radius?: NavigationMenuRadius
  /** Font weight for menu items (default: normal, active items always use semibold) */
  fontWeight?: 'normal' | 'semibold'
  /** Horizontal only: delay before hover opens in ms */
  delayDuration?: number
  /** Horizontal only: skip delay when moving between triggers */
  skipDelayDuration?: number
  /** Controlled active menu item value */
  value?: string
  /** Default active menu item value (uncontrolled) */
  defaultValue?: string
  /** Callback when active item changes */
  onValueChange?: (value: string) => void
}

const NavigationMenu = React.forwardRef<HTMLElement, NavigationMenuProps>(
  ({
    className,
    orientation = 'horizontal',
    size = 'default',
    collapsed = false,
    width,
    collapsedWidth,
    radius = 'lg',
    fontWeight = 'normal',
    delayDuration = 200,
    skipDelayDuration = 300,
    value,
    defaultValue,
    onValueChange,
    children,
    style,
    ...props
  }, ref) => {
    const contextValue = React.useMemo(
      () => ({ orientation, size, collapsed: orientation === 'vertical' ? collapsed : false, radius, fontWeight }),
      [orientation, size, collapsed, radius, fontWeight]
    )

    if (orientation === 'horizontal') {
      return (
        <NavigationMenuContext.Provider value={contextValue}>
          <NavigationMenuPrimitive.Root
            ref={ref as React.Ref<HTMLDivElement>}
            className={cn('relative', className)}
            delayDuration={delayDuration}
            skipDelayDuration={skipDelayDuration}
            value={value}
            defaultValue={defaultValue ?? ''}
            onValueChange={onValueChange}
          >
            {children}
          </NavigationMenuPrimitive.Root>
        </NavigationMenuContext.Provider>
      )
    }

    // Vertical mode
    const resolvedWidth = collapsed
      ? (collapsedWidth ?? navigationMenuSizeMap[size].collapsedWidth)
      : (width ?? 256)
    const widthValue = typeof resolvedWidth === 'number' ? \`\${resolvedWidth}px\` : resolvedWidth

    return (
      <NavigationMenuContext.Provider value={contextValue}>
        <nav
          ref={ref}
          aria-label="navigation"
          className={cn(
            'flex flex-col',
            'transition-[width] duration-normal ease-out',
            className
          )}
          style={{ width: widthValue, ...style }}
          {...props}
        >
          {children}
        </nav>
      </NavigationMenuContext.Provider>
    )
  }
)
NavigationMenu.displayName = 'NavigationMenu'

// \u2500\u2500\u2500 NavigationMenuList \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface NavigationMenuListProps extends React.HTMLAttributes<HTMLUListElement> {}

const NavigationMenuList = React.forwardRef<HTMLUListElement, NavigationMenuListProps>(
  ({ className, children, ...props }, ref) => {
    const { orientation } = useNavigationMenuContext()

    if (orientation === 'horizontal') {
      return (
        <NavigationMenuPrimitive.List
          ref={ref}
          className={cn('flex items-center gap-1', className)}
          {...props}
        >
          {children}
        </NavigationMenuPrimitive.List>
      )
    }

    return (
      <ul
        ref={ref}
        className={cn('flex flex-col gap-0.5', className)}
        {...props}
      >
        {children}
      </ul>
    )
  }
)
NavigationMenuList.displayName = 'NavigationMenuList'

// \u2500\u2500\u2500 NavigationMenuItem \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface NavigationMenuItemProps extends React.HTMLAttributes<HTMLLIElement> {
  /** Value identifier for Radix (horizontal mode) */
  value?: string
  /** Vertical only: default open state for sub-menu */
  defaultOpen?: boolean
}

const NavigationMenuItem = React.forwardRef<HTMLLIElement, NavigationMenuItemProps>(
  ({ className, value, defaultOpen = false, children, ...props }, ref) => {
    const { orientation, collapsed } = useNavigationMenuContext()
    const [open, setOpen] = React.useState(defaultOpen)

    // Auto-close sub-menus when collapsed. Adjusted during render (React's pattern for
    // state that follows a prop) instead of in an effect, which re-rendered once more.
    const [prevCollapsed, setPrevCollapsed] = React.useState(collapsed)
    if (collapsed !== prevCollapsed) {
      setPrevCollapsed(collapsed)
      if (collapsed) setOpen(false)
    }

    if (orientation === 'horizontal') {
      return (
        <NavigationMenuPrimitive.Item
          ref={ref}
          className={cn('relative', className)}
          value={value}
          {...props}
        >
          {children}
        </NavigationMenuPrimitive.Item>
      )
    }

    // Vertical: wrap in Collapsible.Root for sub-menu support
    return (
      <CollapsiblePrimitive.Root
        open={collapsed ? false : open}
        onOpenChange={collapsed ? undefined : setOpen}
        asChild
      >
        <li ref={ref} className={cn('', className)} {...props}>
          {children}
        </li>
      </CollapsiblePrimitive.Root>
    )
  }
)
NavigationMenuItem.displayName = 'NavigationMenuItem'

// \u2500\u2500\u2500 NavigationMenuTrigger \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface NavigationMenuTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Icon displayed before the label */
  icon?: React.ReactNode
  /** Custom chevron icon (default: built-in ChevronDown for horizontal, ChevronRight for vertical) */
  chevronIcon?: React.ReactNode
}

const NavigationMenuTrigger = React.forwardRef<HTMLButtonElement, NavigationMenuTriggerProps>(
  ({ className, children, icon, chevronIcon, ...props }, ref) => {
    const { orientation, size, collapsed, radius, fontWeight: fw } = useNavigationMenuContext()
    const s = navigationMenuSizeMap[size]
    const fwClass = fw === 'semibold' ? 'font-semibold' : 'font-normal'

    if (orientation === 'horizontal') {
      return (
        <NavigationMenuPrimitive.Trigger
          ref={ref}
          className={cn(
            'group inline-flex items-center justify-center',
            s.trigger,
            'gap-0',
            fwClass, 'text-text-muted',
            'transition-colors duration-fast',
            'hover:text-foreground',
            'data-[state=open]:text-foreground',
            'focus-visible:focus-ring',
            'disabled:pointer-events-none disabled:opacity-50',
            className
          )}
          {...props}
        >
          {icon && <span className={cn('shrink-0 mr-2', s.icon)}>{icon}</span>}
          {children}
          <span className={cn('shrink-0 ml-1 text-text-subtle transition-transform duration-fast group-data-[state=open]:rotate-180', s.icon)}>
            {chevronIcon ?? <ChevronDownIcon className="size-full" />}
          </span>
        </NavigationMenuPrimitive.Trigger>
      )
    }

    // Vertical: Collapsible trigger
    return (
      <CollapsiblePrimitive.Trigger
        ref={ref}
        className={cn(
          'group flex items-center cursor-pointer',
          contentRadiusMap[radius],
          collapsed
            ? [s.collapsedSquare, 'justify-center mx-auto']
            : ['w-full', s.trigger],
          fwClass, 'text-text-muted transition-colors duration-fast',
          'hover:text-foreground hover:bg-background-muted',
          !collapsed && 'data-[state=open]:text-foreground',
          'focus-visible:focus-ring',
          'disabled:pointer-events-none disabled:opacity-50',
          className
        )}
        {...(collapsed && typeof children === 'string' ? { title: children } : {})}
        {...props}
      >
        {icon && <span className={cn('shrink-0', s.icon)}>{icon}</span>}
        {!collapsed && (
          <>
            <span className="flex-1 text-left truncate">{children}</span>
            <span
              className={cn(
                'shrink-0 text-text-subtle transition-transform duration-normal',
                s.icon,
                'group-data-[state=open]:rotate-90'
              )}
            >
              {chevronIcon ?? <ChevronRightIcon className="size-full" />}
            </span>
          </>
        )}
      </CollapsiblePrimitive.Trigger>
    )
  }
)
NavigationMenuTrigger.displayName = 'NavigationMenuTrigger'

// \u2500\u2500\u2500 NavigationMenuContent \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface NavigationMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {}

const NavigationMenuContent = React.forwardRef<HTMLDivElement, NavigationMenuContentProps>(
  ({ className, children, ...props }, ref) => {
    const { orientation, collapsed, radius } = useNavigationMenuContext()

    if (orientation === 'horizontal') {
      return (
        <ContentLevelContext.Provider value={true}>
          <NavigationMenuPrimitive.Content
            ref={ref}
            className={cn(
              'absolute left-0 top-full z-dropdown pt-1',
              'data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out',
              className
            )}
            {...props}
          >
            <div className={cn('min-w-[180px] border border-border bg-background shadow-lg p-1.5 grid gap-0.5', contentRadiusMap[radius])}>
              {children}
            </div>
          </NavigationMenuPrimitive.Content>
        </ContentLevelContext.Provider>
      )
    }

    // Vertical: Collapsible content (hidden when collapsed)
    if (collapsed) return null

    return (
      <ContentLevelContext.Provider value={true}>
        <CollapsiblePrimitive.Content
          ref={ref}
          className={cn(
            'overflow-hidden',
            'data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up',
          )}
          {...props}
        >
          <div className={cn(
            'flex flex-col gap-0.5 py-1',
            className
          )}>
            {children}
          </div>
        </CollapsiblePrimitive.Content>
      </ContentLevelContext.Provider>
    )
  }
)
NavigationMenuContent.displayName = 'NavigationMenuContent'

// \u2500\u2500\u2500 NavigationMenuLink \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface NavigationMenuLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Whether the link represents the current page */
  active?: boolean
  /** Compose with custom link component (Radix Slot) */
  asChild?: boolean
  /** Icon displayed before the label */
  icon?: React.ReactNode
}

const NavigationMenuLink = React.forwardRef<HTMLAnchorElement, NavigationMenuLinkProps>(
  ({ className, active, asChild, icon, children, ...props }, ref) => {
    const { orientation, size, collapsed, radius, fontWeight: fw } = useNavigationMenuContext()
    const s = navigationMenuSizeMap[size]
    const fwClass = fw === 'semibold' ? 'font-semibold' : 'font-normal'
    const inContent = React.useContext(ContentLevelContext)

    if (orientation === 'horizontal') {
      // Exclude onSelect to avoid React vs Radix type conflict
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { onSelect, ...radixSafeProps } = props as any

      // Content-level links (inside dropdown): block style with hover bg
      if (inContent) {
        return (
          <NavigationMenuPrimitive.Link
            ref={ref}
            className={cn(
              'flex items-center w-full',
              s.dropdownLink,
              itemRadiusMap[radius],
              'text-text-muted transition-colors duration-fast',
              'hover:text-foreground hover:bg-background-muted',
              active && 'text-foreground bg-background-muted font-semibold',
              'focus-visible:focus-ring',
              className
            )}
            active={active}
            asChild={asChild}
            onSelect={onSelect}
            {...radixSafeProps}
          >
            {asChild ? children : (
              <>
                {icon && <span className={cn('shrink-0', s.icon)}>{icon}</span>}
                {children}
              </>
            )}
          </NavigationMenuPrimitive.Link>
        )
      }

      // Top-level horizontal links: text only, no hover bg
      return (
        <NavigationMenuPrimitive.Link
          ref={ref}
          className={cn(
            'inline-flex items-center justify-center',
            s.link,
            fwClass, 'text-text-muted',
            'transition-colors duration-fast',
            'hover:text-foreground',
            active && 'text-foreground font-semibold',
            'focus-visible:focus-ring',
            className
          )}
          active={active}
          asChild={asChild}
          onSelect={onSelect}
          {...radixSafeProps}
        >
          {asChild ? children : (
            <>
              {icon && <span className={cn('shrink-0', s.icon)}>{icon}</span>}
              {children}
            </>
          )}
        </NavigationMenuPrimitive.Link>
      )
    }

    // \u2500\u2500 Vertical mode \u2500\u2500

    const Comp = asChild ? Slot : 'a'
    const iconNode = icon && <span className={cn('shrink-0', s.icon)}>{icon}</span>
    // With asChild the text lives inside the child element; use it for the collapsed tooltip too
    const childText = asChild && React.isValidElement<{ children?: React.ReactNode }>(children)
      ? children.props.children
      : children

    // Content-level links (sub-menu items): compact, indented
    if (inContent) {
      const renderContent = (content: React.ReactNode) => (
        <>
          {iconNode}
          {!collapsed && content}
        </>
      )

      return (
        <Comp
          ref={ref}
          className={cn(
            'flex items-center w-full cursor-pointer',
            contentRadiusMap[radius],
            s.subLink,
            'text-text-muted transition-colors duration-fast',
            'hover:text-foreground hover:bg-background-muted',
            active && 'text-foreground bg-background-muted font-semibold',
            'focus-visible:focus-ring',
            className
          )}
          {...(active ? { 'aria-current': 'page' as const } : {})}
          {...props}
        >
          {asChild ? renderInsideChild(children, renderContent) : renderContent(children)}
        </Comp>
      )
    }

    // Top-level vertical links
    const renderContent = (content: React.ReactNode) => (
      <>
        {iconNode}
        {!collapsed && <span className="truncate">{content}</span>}
      </>
    )

    return (
      <Comp
        ref={ref}
        className={cn(
          'relative flex items-center cursor-pointer',
          contentRadiusMap[radius],
          collapsed
            ? [s.collapsedSquare, 'justify-center mx-auto']
            : ['w-full', s.link],
          'text-text-muted transition-colors duration-fast',
          'hover:text-foreground hover:bg-background-muted',
          active && 'text-foreground bg-background-muted font-semibold',
          'focus-visible:focus-ring',
          className
        )}
        {...(active ? { 'aria-current': 'page' as const } : {})}
        {...(collapsed && typeof childText === 'string' ? { title: childText } : {})}
        {...props}
      >
        {asChild ? renderInsideChild(children, renderContent) : renderContent(children)}
      </Comp>
    )
  }
)
NavigationMenuLink.displayName = 'NavigationMenuLink'

// \u2500\u2500\u2500 NavigationMenuGroup (vertical only) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface NavigationMenuGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Group header label */
  label?: string
}

const NavigationMenuGroup = React.forwardRef<HTMLDivElement, NavigationMenuGroupProps>(
  ({ className, label, children, ...props }, ref) => {
    const { size, collapsed } = useNavigationMenuContext()
    const s = navigationMenuSizeMap[size]

    const labelId = React.useId()
    const showLabel = Boolean(label) && !collapsed

    // Groups sit inside NavigationMenuList's <ul>, so the group is wrapped in an <li> to
    // keep the list structure valid. The spacing class stays on that <li>: it relies on
    // :first-child among the list's children.
    return (
      <li className={cn(showLabel && s.groupMargin)}>
        <div
          ref={ref}
          role="group"
          aria-labelledby={showLabel && !props['aria-label'] ? labelId : undefined}
          className={className}
          {...props}
        >
          {showLabel && (
            <div
              id={labelId}
              className={cn(
                'font-semibold text-text-subtle uppercase tracking-wider select-none',
                s.groupLabel,
              )}
            >
              {label}
            </div>
          )}
          <ul className="flex flex-col gap-0.5">
            {children}
          </ul>
        </div>
      </li>
    )
  }
)
NavigationMenuGroup.displayName = 'NavigationMenuGroup'

// \u2500\u2500\u2500 NavigationMenuIndicator \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface NavigationMenuIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Active indicator dot color (default: dark/foreground, primary: brand color) */
  color?: 'default' | 'primary'
}

const NavigationMenuIndicator = React.forwardRef<HTMLDivElement, NavigationMenuIndicatorProps>(
  ({ className, color = 'default', ...props }, ref) => {
    const { orientation } = useNavigationMenuContext()

    // Vertical: active indicator is built into NavigationMenuLink styling
    if (orientation === 'vertical') return null

    return (
      <NavigationMenuPrimitive.Indicator
        ref={ref}
        className={cn(
          'z-10 flex h-[3px] items-end justify-center overflow-hidden',
          'transition-[width,transform] duration-normal ease-out',
          'data-[state=visible]:animate-fade-in data-[state=hidden]:animate-fade-out',
          className
        )}
        {...props}
      >
        <div className={cn(
          'relative h-full w-full rounded-full',
          color === 'default' ? 'bg-foreground' : 'bg-primary'
        )} />
      </NavigationMenuPrimitive.Indicator>
    )
  }
)
NavigationMenuIndicator.displayName = 'NavigationMenuIndicator'

// \u2500\u2500\u2500 NavigationMenuViewport \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface NavigationMenuViewportProps extends React.HTMLAttributes<HTMLDivElement> {}

const NavigationMenuViewport = React.forwardRef<HTMLDivElement, NavigationMenuViewportProps>(
  ({ className, ...props }, ref) => {
    const { orientation } = useNavigationMenuContext()

    // Vertical mode does not use a viewport
    if (orientation === 'vertical') return null

    return (
      <div className="absolute left-0 top-full z-dropdown w-auto pt-1">
        <NavigationMenuPrimitive.Viewport
          ref={ref}
          className={cn(
            'relative overflow-hidden',
            'border border-border bg-background rounded-xl shadow-lg',
            'h-[var(--radix-navigation-menu-viewport-height)]',
            'w-[var(--radix-navigation-menu-viewport-width)]',
            'transition-[width,height] duration-fast ease-out',
            'data-[state=open]:animate-nav-viewport-enter',
            'data-[state=closed]:animate-nav-viewport-exit',
            className
          )}
          {...props}
        />
      </div>
    )
  }
)
NavigationMenuViewport.displayName = 'NavigationMenuViewport'

// \u2500\u2500\u2500 Exports \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  NavigationMenuGroup,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  navigationMenuSizeMap,
  type NavigationMenuRadius,
}
`,
      type: "ui"
    }]
  },
  "pagination": {
    name: "pagination",
    dependencies: [],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "pagination.tsx",
      content: `'use client'

import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// \u2500\u2500\u2500 Built-in Icons \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

function ChevronLeftIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  )
}

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  )
}

function ChevronsLeftIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5 5-5M18 17l-5-5 5-5" />
    </svg>
  )
}

function ChevronsRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5M6 7l5 5-5 5" />
    </svg>
  )
}

function EllipsisIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <circle cx="6" cy="12" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="18" cy="12" r="1.5" />
    </svg>
  )
}

// \u2500\u2500\u2500 usePagination Hook \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export type PaginationRange = (number | 'dots')[]

export interface UsePaginationProps {
  /** Total number of pages */
  total: number
  /** Number of siblings on each side of current page */
  siblings?: number
  /** Number of boundary pages at start/end */
  boundaries?: number
  /** Current active page (1-based) */
  page: number
}

function range(start: number, end: number): number[] {
  const result: number[] = []
  for (let i = start; i <= end; i++) result.push(i)
  return result
}

export function usePagination({
  total,
  siblings = 1,
  boundaries = 1,
  page,
}: UsePaginationProps): PaginationRange {
  if (total <= 0) return []

  const totalPageNumbers = siblings * 2 + 3 + boundaries * 2
  if (totalPageNumbers >= total) {
    return range(1, total)
  }

  const leftSiblingIndex = Math.max(page - siblings, boundaries + 1)
  const rightSiblingIndex = Math.min(page + siblings, total - boundaries)

  const showLeftDots = leftSiblingIndex > boundaries + 2
  const showRightDots = rightSiblingIndex < total - boundaries - 1

  if (!showLeftDots && showRightDots) {
    const leftItemCount = 3 + 2 * siblings + boundaries
    const leftRange = range(1, leftItemCount)
    return [...leftRange, 'dots' as const, ...range(total - boundaries + 1, total)]
  }

  if (showLeftDots && !showRightDots) {
    const rightItemCount = 3 + 2 * siblings + boundaries
    const rightRange = range(total - rightItemCount + 1, total)
    return [...range(1, boundaries), 'dots' as const, ...rightRange]
  }

  return [
    ...range(1, boundaries),
    'dots' as const,
    ...range(leftSiblingIndex, rightSiblingIndex),
    'dots' as const,
    ...range(total - boundaries + 1, total),
  ]
}

// \u2500\u2500\u2500 Context \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export type PaginationSize = 'xs' | 'sm' | 'default' | 'lg' | 'xl'
export type PaginationVariant = 'default' | 'outline' | 'ghost'
export type PaginationColor = 'default' | 'primary'
export type PaginationRadius = 'sm' | 'base' | 'md' | 'lg' | 'xl' | 'full'

type PaginationContextValue = {
  page: number
  total: number
  siblings: number
  boundaries: number
  size: PaginationSize
  variant: PaginationVariant
  color: PaginationColor
  radius: PaginationRadius
  disabled: boolean
  loop: boolean
  onPageChange: (page: number) => void
  paginationRange: PaginationRange
}

const PaginationContext = React.createContext<PaginationContextValue | null>(null)

function usePaginationContext() {
  const ctx = React.useContext(PaginationContext)
  if (!ctx) throw new Error('Pagination components must be used within <Pagination>')
  return ctx
}

// \u2500\u2500\u2500 Size Map \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const paginationSizeMap = {
  xs: { item: 'h-7 min-w-7 text-xs', icon: 'icon-xs', gap: 'gap-1' },
  sm: { item: 'h-8 min-w-8 text-sm', icon: 'icon-xs', gap: 'gap-1' },
  default: { item: 'h-9 min-w-9 text-md', icon: 'icon-sm', gap: 'gap-1' },
  lg: { item: 'h-10 min-w-10 text-md', icon: 'icon-sm', gap: 'gap-1.5' },
  xl: { item: 'h-12 min-w-12 text-base', icon: 'icon-sm', gap: 'gap-1.5' },
} as const

// \u2500\u2500\u2500 Item Variants (CVA) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const paginationItemVariants = cva(
  'inline-flex items-center justify-center select-none transition-colors duration-fast font-semibold focus-visible:focus-ring',
  {
    variants: {
      radius: {
        sm: 'rounded-sm',
        base: 'rounded',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        full: 'rounded-full',
      },
    },
    defaultVariants: {
      radius: 'md',
    },
  }
)

// \u2500\u2500\u2500 Variant Style Helpers \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

// Active color maps
const activeColorMap = {
  default: 'bg-foreground text-background',
  primary: 'bg-primary text-primary-foreground',
} as const

const ghostActiveColorMap = {
  default: 'bg-background-muted text-foreground font-bold',
  primary: 'bg-background-muted text-primary',
} as const

function getItemClasses(variant: PaginationVariant, color: PaginationColor, isActive: boolean, disabled: boolean) {
  if (disabled) {
    return variant === 'outline'
      ? 'border border-border text-disabled-foreground pointer-events-none opacity-50'
      : 'border border-transparent text-disabled-foreground pointer-events-none opacity-50'
  }
  if (isActive) {
    switch (variant) {
      case 'outline':
        return \`border \${color === 'default' ? 'border-foreground' : 'border-primary'} \${activeColorMap[color]}\`
      case 'ghost':
        return \`border border-transparent \${ghostActiveColorMap[color]}\`
      case 'default':
      default:
        return \`border border-transparent \${activeColorMap[color]}\`
    }
  }
  switch (variant) {
    case 'outline':
      return 'border border-border text-text-muted hover:bg-background-muted hover:text-foreground'
    case 'ghost':
      return 'border border-transparent text-text-muted hover:bg-background-muted hover:text-foreground'
    case 'default':
    default:
      return 'border border-transparent text-text-muted hover:bg-background-muted hover:text-foreground'
  }
}

// \u2500\u2500\u2500 Pagination (Root) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface PaginationProps extends Omit<React.ComponentPropsWithoutRef<'nav'>, 'onChange'> {
  /** Total number of pages */
  total?: number
  /** Controlled active page (1-based) */
  value?: number
  /** Initial page for uncontrolled mode */
  defaultValue?: number
  /** Page change callback */
  onChange?: (page: number) => void
  /** Number of siblings on each side of current page */
  siblings?: number
  /** Number of boundary pages at start/end */
  boundaries?: number
  /** Component size */
  size?: PaginationSize
  /** Visual variant */
  variant?: PaginationVariant
  /** Active page color */
  color?: PaginationColor
  /** Border radius */
  radius?: PaginationRadius
  /** Disable all interactions */
  disabled?: boolean
  /** Show previous/next controls */
  withControls?: boolean
  /** Show first/last controls */
  withEdges?: boolean
  /** Loop from last to first and vice versa */
  loop?: boolean
}

const Pagination = React.forwardRef<HTMLElement, PaginationProps>(
  ({
    className,
    total = 1,
    value,
    defaultValue = 1,
    onChange,
    siblings = 1,
    boundaries = 1,
    size = 'default',
    variant = 'default',
    color = 'default',
    radius = 'md',
    disabled = false,
    withControls = true,
    withEdges = false,
    loop = false,
    children,
    ...props
  }, ref) => {
    // Controlled / Uncontrolled
    const [internalPage, setInternalPage] = React.useState(defaultValue)
    const isControlled = value !== undefined
    const page = isControlled ? value : internalPage

    const handlePageChange = React.useCallback((newPage: number) => {
      if (disabled) return
      const clamped = Math.max(1, Math.min(total, newPage))
      if (!isControlled) setInternalPage(clamped)
      onChange?.(clamped)
    }, [disabled, total, isControlled, onChange])

    const paginationRange = usePagination({ total, siblings, boundaries, page })

    const contextValue = React.useMemo<PaginationContextValue>(() => ({
      page,
      total,
      siblings,
      boundaries,
      size,
      variant,
      color,
      radius,
      disabled,
      loop,
      onPageChange: handlePageChange,
      paginationRange,
    }), [page, total, siblings, boundaries, size, variant, color, radius, disabled, loop, handlePageChange, paginationRange])

    return (
      <PaginationContext.Provider value={contextValue}>
        <nav
          ref={ref}
          role="navigation"
          aria-label="pagination"
          className={cn('', className)}
          {...props}
        >
          {children ?? (
            <PaginationContent>
              {withEdges && <PaginationItem><PaginationFirst /></PaginationItem>}
              {withControls && <PaginationItem><PaginationPrevious /></PaginationItem>}
              <PaginationItems />
              {withControls && <PaginationItem><PaginationNext /></PaginationItem>}
              {withEdges && <PaginationItem><PaginationLast /></PaginationItem>}
            </PaginationContent>
          )}
        </nav>
      </PaginationContext.Provider>
    )
  }
)
Pagination.displayName = 'Pagination'

// \u2500\u2500\u2500 PaginationContent \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const PaginationContent = React.forwardRef<HTMLUListElement, React.ComponentPropsWithoutRef<'ul'>>(
  ({ className, ...props }, ref) => {
    const { size } = usePaginationContext()
    const sizeClass = paginationSizeMap[size]
    return (
      <ul
        ref={ref}
        className={cn('flex flex-wrap items-center', sizeClass.gap, className)}
        {...props}
      />
    )
  }
)
PaginationContent.displayName = 'PaginationContent'

// \u2500\u2500\u2500 PaginationItem \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const PaginationItem = React.forwardRef<HTMLLIElement, React.ComponentPropsWithoutRef<'li'>>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn('', className)} {...props} />
  )
)
PaginationItem.displayName = 'PaginationItem'

// \u2500\u2500\u2500 PaginationLink \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface PaginationLinkProps extends React.ComponentPropsWithoutRef<'button'> {
  /** Page number this link navigates to */
  page: number
  /** Whether this page is currently active (auto-detected from context if omitted) */
  isActive?: boolean
}

const PaginationLink = React.forwardRef<HTMLButtonElement, PaginationLinkProps>(
  ({ className, page: targetPage, isActive: isActiveProp, ...props }, ref) => {
    const ctx = usePaginationContext()
    const isActive = isActiveProp ?? (ctx.page === targetPage)
    const sizeClass = paginationSizeMap[ctx.size]

    return (
      <button
        ref={ref}
        type="button"
        aria-current={isActive ? 'page' : undefined}
        aria-label={\`Go to page \${targetPage}\`}
        disabled={ctx.disabled}
        onClick={() => ctx.onPageChange(targetPage)}
        className={cn(
          paginationItemVariants({ radius: ctx.radius }),
          sizeClass.item,
          getItemClasses(ctx.variant, ctx.color, isActive, ctx.disabled),
          className
        )}
        {...props}
      >
        {targetPage}
      </button>
    )
  }
)
PaginationLink.displayName = 'PaginationLink'

// \u2500\u2500\u2500 PaginationPrevious \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface PaginationPreviousProps extends React.ComponentPropsWithoutRef<'button'> {
  /** Custom icon */
  icon?: React.ReactNode
}

const PaginationPrevious = React.forwardRef<HTMLButtonElement, PaginationPreviousProps>(
  ({ className, icon, ...props }, ref) => {
    const ctx = usePaginationContext()
    const sizeClass = paginationSizeMap[ctx.size]
    const isDisabled = ctx.disabled || (!ctx.loop && ctx.page <= 1)

    const handleClick = () => {
      if (ctx.page <= 1) {
        if (ctx.loop) ctx.onPageChange(ctx.total)
      } else {
        ctx.onPageChange(ctx.page - 1)
      }
    }

    return (
      <button
        ref={ref}
        type="button"
        aria-label="Go to previous page"
        disabled={isDisabled}
        onClick={handleClick}
        className={cn(
          paginationItemVariants({ radius: ctx.radius }),
          sizeClass.item,
          getItemClasses(ctx.variant, ctx.color, false, isDisabled),
          className
        )}
        {...props}
      >
        {icon ?? <ChevronLeftIcon className={sizeClass.icon} />}
      </button>
    )
  }
)
PaginationPrevious.displayName = 'PaginationPrevious'

// \u2500\u2500\u2500 PaginationNext \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface PaginationNextProps extends React.ComponentPropsWithoutRef<'button'> {
  /** Custom icon */
  icon?: React.ReactNode
}

const PaginationNext = React.forwardRef<HTMLButtonElement, PaginationNextProps>(
  ({ className, icon, ...props }, ref) => {
    const ctx = usePaginationContext()
    const sizeClass = paginationSizeMap[ctx.size]
    const isDisabled = ctx.disabled || (!ctx.loop && ctx.page >= ctx.total)

    const handleClick = () => {
      if (ctx.page >= ctx.total) {
        if (ctx.loop) ctx.onPageChange(1)
      } else {
        ctx.onPageChange(ctx.page + 1)
      }
    }

    return (
      <button
        ref={ref}
        type="button"
        aria-label="Go to next page"
        disabled={isDisabled}
        onClick={handleClick}
        className={cn(
          paginationItemVariants({ radius: ctx.radius }),
          sizeClass.item,
          getItemClasses(ctx.variant, ctx.color, false, isDisabled),
          className
        )}
        {...props}
      >
        {icon ?? <ChevronRightIcon className={sizeClass.icon} />}
      </button>
    )
  }
)
PaginationNext.displayName = 'PaginationNext'

// \u2500\u2500\u2500 PaginationFirst \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface PaginationFirstProps extends React.ComponentPropsWithoutRef<'button'> {
  /** Custom icon */
  icon?: React.ReactNode
}

const PaginationFirst = React.forwardRef<HTMLButtonElement, PaginationFirstProps>(
  ({ className, icon, ...props }, ref) => {
    const ctx = usePaginationContext()
    const sizeClass = paginationSizeMap[ctx.size]
    const isDisabled = ctx.disabled || ctx.page <= 1

    return (
      <button
        ref={ref}
        type="button"
        aria-label="Go to first page"
        disabled={isDisabled}
        onClick={() => ctx.onPageChange(1)}
        className={cn(
          paginationItemVariants({ radius: ctx.radius }),
          sizeClass.item,
          getItemClasses(ctx.variant, ctx.color, false, isDisabled),
          className
        )}
        {...props}
      >
        {icon ?? <ChevronsLeftIcon className={sizeClass.icon} />}
      </button>
    )
  }
)
PaginationFirst.displayName = 'PaginationFirst'

// \u2500\u2500\u2500 PaginationLast \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface PaginationLastProps extends React.ComponentPropsWithoutRef<'button'> {
  /** Custom icon */
  icon?: React.ReactNode
}

const PaginationLast = React.forwardRef<HTMLButtonElement, PaginationLastProps>(
  ({ className, icon, ...props }, ref) => {
    const ctx = usePaginationContext()
    const sizeClass = paginationSizeMap[ctx.size]
    const isDisabled = ctx.disabled || ctx.page >= ctx.total

    return (
      <button
        ref={ref}
        type="button"
        aria-label="Go to last page"
        disabled={isDisabled}
        onClick={() => ctx.onPageChange(ctx.total)}
        className={cn(
          paginationItemVariants({ radius: ctx.radius }),
          sizeClass.item,
          getItemClasses(ctx.variant, ctx.color, false, isDisabled),
          className
        )}
        {...props}
      >
        {icon ?? <ChevronsRightIcon className={sizeClass.icon} />}
      </button>
    )
  }
)
PaginationLast.displayName = 'PaginationLast'

// \u2500\u2500\u2500 PaginationEllipsis \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const PaginationEllipsis = React.forwardRef<HTMLSpanElement, React.ComponentPropsWithoutRef<'span'>>(
  ({ className, ...props }, ref) => {
    const ctx = usePaginationContext()
    const sizeClass = paginationSizeMap[ctx.size]
    return (
      <span
        ref={ref}
        aria-hidden="true"
        className={cn(
          'inline-flex items-center justify-center text-text-muted',
          sizeClass.item,
          className
        )}
        {...props}
      >
        <EllipsisIcon className={sizeClass.icon} />
        <span className="sr-only">More pages</span>
      </span>
    )
  }
)
PaginationEllipsis.displayName = 'PaginationEllipsis'

// \u2500\u2500\u2500 PaginationItems (Convenience) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

// Renders the <li> items straight into PaginationContent's <ul>: a wrapper element
// between them breaks the list structure for assistive technology (a \`display:
// contents\` div used to sit here). The div props and ref stay in the signature for
// compatibility but have no element to attach to.
const PaginationItems = React.forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<'div'>>(
  (_props, _ref) => {
    const ctx = usePaginationContext()
    return (
      <>
        {ctx.paginationRange.map((item, index) => (
          <PaginationItem key={\`\${item}-\${index}\`}>
            {item === 'dots' ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink page={item} />
            )}
          </PaginationItem>
        ))}
      </>
    )
  }
)
PaginationItems.displayName = 'PaginationItems'

// \u2500\u2500\u2500 Exports \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationFirst,
  PaginationLast,
  PaginationEllipsis,
  PaginationItems,
  paginationItemVariants,
  paginationSizeMap,
}
`,
      type: "ui"
    }]
  },
  "popover": {
    name: "popover",
    dependencies: ["@radix-ui/react-popover"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "popover.tsx",
      content: `'use client'

import * as React from 'react'
import * as PopoverPrimitive from '@radix-ui/react-popover'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// \u2500\u2500\u2500 Default Close Icon (built-in, no external dependency) \u2500\u2500
const DefaultCloseIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
)

// \u2500\u2500\u2500 Types \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export type PopoverSide = 'top' | 'right' | 'bottom' | 'left'

// \u2500\u2500\u2500 Animation class mapping (static strings for Tailwind scanner) \u2500\u2500
const ANIMATION_CLASSES: Record<PopoverSide, string> = {
  top:    'data-[state=open]:animate-popover-top-enter data-[state=closed]:animate-popover-top-exit',
  bottom: 'data-[state=open]:animate-popover-bottom-enter data-[state=closed]:animate-popover-bottom-exit',
  left:   'data-[state=open]:animate-popover-left-enter data-[state=closed]:animate-popover-left-exit',
  right:  'data-[state=open]:animate-popover-right-enter data-[state=closed]:animate-popover-right-exit',
}

// \u2500\u2500\u2500 Content variants \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const popoverContentVariants = cva(
  'relative z-popover flex flex-col font-normal select-none w-auto max-w-[calc(100vw-16px)] max-h-[var(--radix-popover-content-available-height)] outline-none',
  {
    variants: {
      variant: {
        default: 'bg-background-paper text-foreground border border-border shadow-lg',
        elevated: 'bg-background-paper/95 text-foreground border border-border-subtle shadow-xl backdrop-blur-sm',
      },
      size: {
        sm: 'text-sm p-3 rounded-lg',
        default: 'text-sm p-4 rounded-xl',
        lg: 'text-md p-5 rounded-xl',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

// \u2500\u2500\u2500 Arrow styles \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
// default: CSS rotated square with 2-side border (seamless connection)
// elevated: Radix SVG arrow with drop-shadow (glassmorphism, subtle border)
const CSS_ARROW_CLASSES: Record<PopoverSide, string> = {
  bottom: '-top-[5px] left-1/2 -translate-x-1/2 border-t border-l border-border',
  top: '-bottom-[5px] left-1/2 -translate-x-1/2 border-b border-r border-border',
  right: '-left-[5px] top-1/2 -translate-y-1/2 border-b border-l border-border',
  left: '-right-[5px] top-1/2 -translate-y-1/2 border-t border-r border-border',
}

const ARROW_ELEVATED = 'fill-background-paper drop-shadow-sm'

// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
// Popover
// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550

// \u2500\u2500\u2500 Popover (Root) \u2014 thin wrapper to expose as named export \u2500\u2500
export interface PopoverRootProps extends React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Root> {}

function Popover(props: PopoverRootProps) {
  return <PopoverPrimitive.Root {...props} />
}

// \u2500\u2500\u2500 PopoverTrigger \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const PopoverTrigger = PopoverPrimitive.Trigger

// \u2500\u2500\u2500 PopoverPortal \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const PopoverPortal = PopoverPrimitive.Portal

// \u2500\u2500\u2500 PopoverAnchor \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const PopoverAnchor = PopoverPrimitive.Anchor

// \u2500\u2500\u2500 PopoverClose \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const PopoverClose = PopoverPrimitive.Close

// \u2500\u2500\u2500 PopoverContent \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export interface PopoverContentProps
  extends React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>,
    VariantProps<typeof popoverContentVariants> {
  /** Show arrow pointing to trigger */
  showArrow?: boolean
  /** Show built-in close button */
  showClose?: boolean
  /** Custom close icon (replaces default X icon) */
  closeIcon?: React.ReactNode
  /** Accessible label for the close button (screen readers) \u2014 localize per page */
  closeLabel?: string
}

const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  PopoverContentProps
>(({ className, variant = 'default', size, side = 'bottom', sideOffset, showArrow = true, showClose = false, closeIcon, closeLabel = 'Close', children, ...props }, ref) => {
  const resolvedSide = side as PopoverSide
  // CSS arrow (default) needs more gap since it doesn't occupy layout space
  const resolvedOffset = sideOffset ?? (variant === 'default' && showArrow ? 12 : 6)

  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        ref={ref}
        side={side}
        sideOffset={resolvedOffset}
        className={cn(
          popoverContentVariants({ variant, size }),
          ANIMATION_CLASSES[resolvedSide],
          className,
        )}
        {...props}
      >
        {showClose && (
          <PopoverPrimitive.Close
            className="absolute top-3 right-3 rounded-md p-1 text-text-muted hover:text-foreground hover:bg-background-muted transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
            aria-label={closeLabel}
          >
            {closeIcon || <DefaultCloseIcon className="icon-sm" />}
          </PopoverPrimitive.Close>
        )}
        {/* Scrolls when taller than the viewport space; lives inside Content so the arrow is not clipped.
            -m-1 p-1 keeps children's focus rings inside the scroll area */}
        <div className="min-h-0 overflow-y-auto -m-1 p-1">
          {children}
        </div>
        {showArrow && variant === 'default' && (
          <div
            className={cn(
              'absolute w-2.5 h-2.5 rotate-45 bg-background-paper',
              CSS_ARROW_CLASSES[resolvedSide],
            )}
          />
        )}
        {showArrow && variant === 'elevated' && (
          <PopoverPrimitive.Arrow
            className={ARROW_ELEVATED}
            width={12}
            height={6}
          />
        )}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  )
})
PopoverContent.displayName = 'PopoverContent'

// \u2500\u2500\u2500 PopoverArrow (standalone, for manual placement outside Content) \u2500\u2500
const PopoverArrow = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Arrow>,
  React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Arrow>
>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Arrow
    ref={ref}
    className={cn('fill-background-paper', className)}
    width={10}
    height={5}
    {...props}
  />
))
PopoverArrow.displayName = 'PopoverArrow'

// \u2500\u2500\u2500 Exports \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverArrow,
  PopoverClose,
  PopoverAnchor,
  PopoverPortal,
  popoverContentVariants,
}
`,
      type: "ui"
    }]
  },
  "progress": {
    name: "progress",
    dependencies: ["@radix-ui/react-progress"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "progress.tsx",
      content: `'use client'

import * as React from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// ============================================================================
// Constants
// ============================================================================

/** Circular SVG viewBox size */
const CIRCULAR_VIEWBOX = 100
/** Circular center point */
const CIRCULAR_CENTER = 50

/** Circular sizes (diameter in px) */
const CIRCULAR_SIZES = {
  sm: 32,
  default: 48,
  lg: 64,
} as const

/** Circular stroke thickness per size */
const CIRCULAR_THICKNESS = {
  sm: 4,
  default: 5,
  lg: 6,
} as const

/** Circular value font sizes */
const CIRCULAR_FONT_SIZES = {
  sm: 'text-2xs',
  default: 'text-xs',
  lg: 'text-sm',
} as const

// ============================================================================
// Linear Progress
// ============================================================================

const linearTrackVariants = cva(
  'relative w-full overflow-hidden bg-border rounded-full',
  {
    variants: {
      size: {
        sm: 'h-1',
        default: 'h-2',
        lg: 'h-3',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
)

const colorMap = {
  default: 'bg-foreground',
  primary: 'bg-primary',
} as const

const circularColorMap = {
  default: 'stroke-foreground',
  primary: 'stroke-primary',
} as const

const valueFontSizes = {
  sm: 'text-xs',
  default: 'text-sm',
  lg: 'text-base',
} as const

// ============================================================================
// Types
// ============================================================================

export interface ProgressProps
  extends Omit<React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>, 'children'>,
    VariantProps<typeof linearTrackVariants> {
  /** Progress type */
  type?: 'linear' | 'circular'
  /** Current value (0 to max) */
  value?: number
  /** Maximum value */
  max?: number
  /** Visual variant (linear only) */
  variant?: 'default' | 'striped'
  /** Indicator color */
  color?: 'default' | 'primary'
  /** Custom indicator class (overrides color) */
  indicatorClassName?: string
  /** Show percentage value */
  showValue?: boolean
  /** Custom label formatter */
  formatLabel?: (value: number, max: number) => string
  /** Animate striped variant */
  animated?: boolean
  /** Circular stroke thickness override */
  thickness?: number
  /** Accessibility label */
  label?: string
}

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(({
  className,
  type = 'linear',
  value = 0,
  max = 100,
  size,
  variant = 'default',
  color = 'default',
  indicatorClassName,
  showValue = false,
  formatLabel,
  animated = false,
  thickness,
  label,
  ...props
}, ref) => {
  const resolvedSize = size || 'default'
  const clampedValue = Math.min(Math.max(value, 0), max)
  const percentage = (clampedValue / max) * 100

  const valueLabel = formatLabel
    ? formatLabel(clampedValue, max)
    : \`\${Math.round(percentage)}%\`

  // \u2500\u2500 Circular \u2500\u2500
  if (type === 'circular') {
    const diameter = CIRCULAR_SIZES[resolvedSize]
    const strokeWidth = thickness ?? CIRCULAR_THICKNESS[resolvedSize]
    const r = (CIRCULAR_VIEWBOX - strokeWidth) / 2
    const circumference = 2 * Math.PI * r
    const offset = circumference * (1 - percentage / 100)

    return (
      <div
        className={cn('inline-flex items-center gap-2', className)}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
      >
        <div className="relative" style={{ width: diameter, height: diameter }}>
          <svg
            viewBox={\`0 0 \${CIRCULAR_VIEWBOX} \${CIRCULAR_VIEWBOX}\`}
            className="transform -rotate-90"
            width={diameter}
            height={diameter}
          >
            {/* Track */}
            <circle
              cx={CIRCULAR_CENTER}
              cy={CIRCULAR_CENTER}
              r={r}
              fill="none"
              className="stroke-border"
              strokeWidth={strokeWidth}
            />
            {/* Indicator */}
            <circle
              cx={CIRCULAR_CENTER}
              cy={CIRCULAR_CENTER}
              r={r}
              fill="none"
              className={cn(indicatorClassName || circularColorMap[color], 'transition-[stroke-dashoffset] duration-normal ease-out')}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
            />
          </svg>
          {/* Center value */}
          {showValue && resolvedSize !== 'sm' && (
            <div className={cn(
              'absolute inset-0 flex items-center justify-center font-semibold font-mono tabular-nums text-foreground',
              CIRCULAR_FONT_SIZES[resolvedSize]
            )}>
              {valueLabel}
            </div>
          )}
        </div>
      </div>
    )
  }

  // \u2500\u2500 Linear \u2500\u2500
  const stripedBg = variant === 'striped'
    ? 'bg-[length:1rem_1rem] bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)]'
    : ''

  return (
    <div className={cn('flex items-center gap-3', showValue && 'w-full', className)}>
      <ProgressPrimitive.Root
        ref={ref}
        className={cn(linearTrackVariants({ size }))}
        value={clampedValue}
        max={max}
        aria-label={label}
        {...props}
      >
        <ProgressPrimitive.Indicator
          className={cn(
            'h-full transition-[width] duration-normal ease-out rounded-full',
            indicatorClassName || colorMap[color],
            stripedBg,
            animated && variant === 'striped' && 'animate-progress-stripe',
          )}
          style={{ width: \`\${percentage}%\` }}
        />
      </ProgressPrimitive.Root>
      {showValue && (
        <span className={cn(
          'shrink-0 font-semibold font-mono tabular-nums text-foreground',
          valueFontSizes[resolvedSize]
        )}>
          {valueLabel}
        </span>
      )}
    </div>
  )
})
Progress.displayName = 'Progress'

export { Progress, linearTrackVariants }
`,
      type: "ui"
    }]
  },
  "quick-reply": {
    name: "quick-reply",
    dependencies: ["@radix-ui/react-slot"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "quick-reply.tsx",
      content: `'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// ============================================================================
// Color mapping per variant \xD7 color
// ============================================================================

const colorMap = {
  default: {
    outline: 'border border-border text-foreground bg-background hover:bg-background-muted',
    filled:  'bg-background-muted text-foreground hover:bg-background-elevated',
    ghost:   'text-foreground hover:bg-background-muted',
  },
  primary: {
    outline: 'border border-primary text-text-primary bg-background hover:bg-primary-tint',
    filled:  'bg-primary-tint text-text-primary hover:bg-primary/20',
    ghost:   'text-text-primary hover:bg-primary-tint',
  },
} as const

// ============================================================================
// Context \u2014 propagates variant/color/size/radius from Root to Items
// ============================================================================

type QuickReplyContextValue = {
  size:    QuickReplySize
  variant: QuickReplyVariant
  color:   QuickReplyColor
  radius:  QuickReplyRadius
}

const QuickReplyContext = React.createContext<QuickReplyContextValue>({
  size:    'default',
  variant: 'outline',
  color:   'default',
  radius:  'full',
})

// ============================================================================
// Variants (CVA)
// ============================================================================

const quickReplyRootVariants = cva(
  'flex items-center',
  {
    variants: {
      layout: {
        scroll: 'overflow-x-auto',
        wrap:   'flex-wrap',
      },
      gap: {
        sm:      'gap-1.5',
        default: 'gap-2',
        lg:      'gap-2.5',
      },
    },
    defaultVariants: {
      layout:  'scroll',
      gap:     'default',
    },
  }
)

const quickReplyItemVariants = cva(
  [
    'inline-flex items-center justify-center',
    'whitespace-nowrap font-semibold shrink-0',
    'transition-colors duration-fast cursor-pointer',
    'focus-visible:outline-none focus-visible:focus-ring',
    'disabled:pointer-events-none disabled:opacity-50',
    'select-none',
  ].join(' '),
  {
    variants: {
      size: {
        sm:      'h-7 px-2.5 text-xs gap-1.5',    // 28px
        default: 'h-8 px-3 text-sm gap-1.5',       // 32px
        lg:      'h-9 px-3.5 text-md gap-1.5',     // 36px
      },
      radius: {
        md:   'rounded-md',    // 6px
        lg:   'rounded-lg',    // 8px
        full: 'rounded-full',  // 9999px
      },
    },
    defaultVariants: {
      size:   'default',
      radius: 'full',
    },
  }
)

// ============================================================================
// Icon sizes per item size
// ============================================================================

const iconSizeMap = {
  sm:      'icon-xs',  // 14px
  default: 'icon-xs',  // 14px
  lg:      'icon-sm',  // 16px
} as const

// ============================================================================
// Types
// ============================================================================

export type QuickReplyLayout  = 'scroll' | 'wrap'
export type QuickReplyVariant = 'outline' | 'filled' | 'ghost'
export type QuickReplyColor   = 'default' | 'primary'
export type QuickReplySize    = 'sm' | 'default' | 'lg'
export type QuickReplyRadius  = 'md' | 'lg' | 'full'
export type QuickReplyGap     = 'sm' | 'default' | 'lg'

export interface QuickReplyRootProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof quickReplyRootVariants> {
  /** Layout mode: horizontal scroll or wrap to multiple rows */
  layout?:  QuickReplyLayout
  /** Visual style applied to all child Items */
  variant?: QuickReplyVariant
  /** Color theme applied to all child Items */
  color?:   QuickReplyColor
  /** Chip size applied to all child Items */
  size?:    QuickReplySize
  /** Border radius applied to all child Items */
  radius?:  QuickReplyRadius
  /** Gap between Items */
  gap?:     QuickReplyGap
}

export interface QuickReplyItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Leading icon (SVG or ReactNode) */
  icon?:    React.ReactNode
  /** Render as child element (Slot pattern) */
  asChild?: boolean
}

// ============================================================================
// QuickReply Root \u2014 group container that propagates style via Context
// ============================================================================

const QuickReply = React.forwardRef<HTMLDivElement, QuickReplyRootProps>(
  (
    {
      className,
      layout  = 'scroll',
      gap     = 'default',
      variant = 'outline',
      color   = 'default',
      size    = 'default',
      radius  = 'full',
      role    = 'group',
      children,
      ...props
    },
    ref
  ) => {
    const contextValue = React.useMemo<QuickReplyContextValue>(
      () => ({ size, variant, color, radius }),
      [size, variant, color, radius]
    )

    return (
      <QuickReplyContext.Provider value={contextValue}>
        <div
          ref={ref}
          role={role}
          className={cn(quickReplyRootVariants({ layout, gap }), className)}
          {...props}
        >
          {children}
        </div>
      </QuickReplyContext.Provider>
    )
  }
)
QuickReply.displayName = 'QuickReply'

// ============================================================================
// QuickReply Item \u2014 individual chip button
// ============================================================================

const QuickReplyItem = React.forwardRef<HTMLButtonElement, QuickReplyItemProps>(
  ({ className, icon, asChild = false, children, ...props }, ref) => {
    const { size, variant, color, radius } = React.useContext(QuickReplyContext)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const Comp = asChild ? (Slot as any) : 'button'
    const colorClasses = colorMap[color][variant]

    return (
      <Comp
        ref={ref}
        type={!asChild ? 'button' : undefined}
        {...props}
        className={cn(
          quickReplyItemVariants({ size, radius }),
          colorClasses,
          className
        )}
      >
        {icon && (
          <span
            className={cn('shrink-0 [&>svg]:w-full [&>svg]:h-full', iconSizeMap[size])}
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
        {children}
      </Comp>
    )
  }
)
QuickReplyItem.displayName = 'QuickReplyItem'

export {
  QuickReply,
  QuickReplyItem,
  quickReplyRootVariants,
  quickReplyItemVariants,
}
`,
      type: "ui"
    }]
  },
  "radio-group": {
    name: "radio-group",
    dependencies: ["@radix-ui/react-radio-group"],
    registryDependencies: ["field"],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "radio-group.tsx",
      content: `'use client'

import * as React from 'react'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { useFieldContext, useFieldControl } from './field'

// Color maps for checked state
const radioColorMap = {
  default: {
    border: 'data-[state=checked]:border-foreground',
    dot: 'bg-foreground',
  },
  primary: {
    border: 'data-[state=checked]:border-primary',
    dot: 'bg-primary',
  },
} as const

export type RadioColor = keyof typeof radioColorMap

// Context to pass size, weight, color from RadioGroup to RadioGroupItem
type RadioGroupContextValue = {
  size: 'sm' | 'default' | 'lg'
  weight: 'thin' | 'bold'
  color: RadioColor
  disabled?: boolean
}
const RadioGroupContext = React.createContext<RadioGroupContextValue>({ size: 'default', weight: 'bold', color: 'default' })

// RadioGroup container
const radioGroupVariants = cva('grid gap-3', {
  variants: {
    orientation: {
      vertical: 'grid-cols-1',
      horizontal: 'grid-flow-col auto-cols-max gap-4',
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
})

export interface RadioGroupProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root> {
  size?: 'sm' | 'default' | 'lg'
  weight?: 'thin' | 'bold'
  /** Checked state color */
  color?: RadioColor
}

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  RadioGroupProps
>(({ className, orientation, size = 'default', weight = 'bold', color = 'default', disabled, ...props }, ref) => {
  const fieldContext = useFieldContext()
  const resolvedDisabled = disabled ?? fieldContext?.disabled
  // Inside a Field the FieldLabel names the radio group (items keep their own labels)
  useFieldControl('labelled', Boolean(fieldContext))
  const labelledBy = fieldContext?.hasLabel && !props['aria-label'] ? fieldContext.labelId : undefined

  return (
    <RadioGroupContext.Provider value={{ size, weight, color, disabled: resolvedDisabled }}>
      <RadioGroupPrimitive.Root
        ref={ref}
        className={cn(radioGroupVariants({ orientation }), className)}
        orientation={orientation || undefined}
        disabled={resolvedDisabled}
        aria-labelledby={labelledBy}
        // Only when the Field asks for it: an aria-required={undefined} here would
        // overwrite the value Radix sets from <RadioGroup required>.
        {...(fieldContext?.required ? { 'aria-required': true } : {})}
        {...props}
      />
    </RadioGroupContext.Provider>
  )
})
RadioGroup.displayName = 'RadioGroup'

// RadioGroupItem circle variants
const radioItemVariants = cva(
  [
    'relative shrink-0 rounded-full border-border hover:border-border-strong transition-all duration-micro ease-out',
    'focus-visible:focus-ring',
    'disabled:cursor-not-allowed disabled:opacity-50',
    // Transparent hit area expansion via ::after
    "after:absolute after:content-['']",
  ].join(' '),
  {
    variants: {
      size: {
        sm: 'w-3.5 h-3.5 after:-inset-[5px]',     // 14px circle \u2192 24px click
        default: 'w-4 h-4 after:-inset-2',          // 16px circle \u2192 32px click
        lg: 'w-5 h-5 after:-inset-2',               // 20px circle \u2192 36px click
      },
      weight: {
        thin: 'border',   // 1px
        bold: 'border-2', // 2px
      },
    },
    defaultVariants: {
      size: 'default',
      weight: 'bold',
    },
  }
)

// Dot sizes per radio size
const dotSizes = {
  sm: 'w-1.5 h-1.5',       // 6px
  default: 'w-2 h-2',      // 8px
  lg: 'w-2.5 h-2.5',       // 10px
}

// Label font sizes
const labelSizes = {
  sm: 'text-xs',       // 12px
  default: 'text-md',  // 14px
  lg: 'text-base',     // 16px
}

// Gap between radio and label
const gapSizes = {
  sm: 'gap-1.5',
  default: 'gap-2',
  lg: 'gap-2.5',
}

export interface RadioGroupItemProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> {
  label?: string
}

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  RadioGroupItemProps
>(({ className, label, disabled, ...props }, ref) => {
  const { size, weight, color, disabled: groupDisabled } = React.useContext(RadioGroupContext)
  const resolvedDisabled = disabled ?? groupDisabled
  const itemId = React.useId()

  const radio = (
    <RadioGroupPrimitive.Item
      ref={ref}
      id={label ? itemId : undefined}
      disabled={resolvedDisabled}
      className={cn(
        radioItemVariants({ size, weight }),
        radioColorMap[color].border,
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center animate-radio-enter">
        <div className={cn('rounded-full', radioColorMap[color].dot, dotSizes[size])} />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )

  if (!label) return radio

  return (
    <div className={cn('group flex items-center', gapSizes[size])}>
      <div className="flex items-center">
        {radio}
      </div>
      <label
        htmlFor={itemId}
        className={cn(
          labelSizes[size],
          'text-text-muted cursor-pointer select-none transition-colors duration-micro',
          'group-hover:text-foreground',
          resolvedDisabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        {label}
      </label>
    </div>
  )
})
RadioGroupItem.displayName = 'RadioGroupItem'

export { RadioGroup, RadioGroupItem, radioGroupVariants, radioItemVariants }
`,
      type: "ui"
    }]
  },
  "segmented": {
    name: "segmented",
    dependencies: ["@radix-ui/react-radio-group"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "segmented.tsx",
      content: `'use client'

import * as React from 'react'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Context to pass variant and size from Segmented to SegmentedItem
type SegmentedContextValue = {
  variant?: 'default' | 'outline' | 'underline' | 'ghost'
  size?: 'sm' | 'md' | 'default' | 'lg'
  radius?: 'none' | 'sm' | 'base' | 'default' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'
}
const SegmentedContext = React.createContext<SegmentedContextValue>({})
const useSegmentedContext = () => React.useContext(SegmentedContext)

const segmentedVariants = cva(
  'inline-flex items-center text-text-subtle',
  {
    variants: {
      variant: {
        default: 'bg-background-muted gap-1',
        outline: 'bg-background border border-border gap-1',
        underline: 'bg-transparent border-b border-border gap-0',
        ghost: 'bg-transparent gap-1',
      },
      size: {
        sm: 'h-8',        // 32px height
        md: 'h-9',        // 36px height
        default: 'h-10',  // 40px height
        lg: 'h-12',       // 48px height
      },
      radius: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        base: 'rounded',
        default: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        '3xl': 'rounded-3xl',
        full: 'rounded-full',
      },
      fontWeight: {
        normal: '[&>*]:font-normal',
        semibold: '[&>*]:font-semibold',
      },
    },
    compoundVariants: [
      // Padding for default/outline/ghost variants
      { variant: 'default', className: 'p-1' },
      { variant: 'outline', className: 'p-1' },
      { variant: 'ghost', className: 'p-1' },
      // Underline has no padding
      { variant: 'underline', className: 'p-0' },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
      radius: 'default',
      fontWeight: 'normal',
    },
  }
)

const segmentedItemVariants = cva(
  [
    'inline-flex items-center justify-center whitespace-nowrap h-full',
    'transition-all duration-micro ease-out',
    'focus-visible:focus-ring',
    'disabled:pointer-events-none disabled:opacity-50',
  ].join(' '),
  {
    variants: {
      variant: {
        // Default: light background when selected, text emphasis on hover
        default: [
          'hover:text-foreground',
          'data-[state=checked]:bg-background data-[state=checked]:text-foreground',
          'data-[state=checked]:shadow-sm',
          // focus-ring and shadow-sm both set box-shadow; the extra pseudo-class makes the ring win on the selected item
          'data-[state=checked]:focus-visible:focus-ring',
        ].join(' '),
        // Outline: gray background when selected
        outline: [
          'data-[state=checked]:bg-background-muted data-[state=checked]:text-foreground',
          'hover:text-foreground hover:bg-background-muted',
        ].join(' '),
        // Underline: bottom border indicator (Stripe/GitHub style)
        underline: [
          'border-b-2 border-transparent -mb-px',
          'hover:text-foreground hover:border-border',
          'data-[state=checked]:text-foreground data-[state=checked]:border-foreground',
        ].join(' '),
        // Ghost: pill background only on selected (Notion/Figma style)
        ghost: [
          'hover:text-foreground hover:bg-background-muted',
          'data-[state=checked]:bg-background-muted data-[state=checked]:text-foreground',
        ].join(' '),
      },
      size: {
        sm: 'text-xs',      // 12px
        md: 'text-sm',      // 13px
        default: 'text-sm', // 13px
        lg: 'text-md',      // 14px
      },
      radius: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        base: 'rounded',
        default: 'rounded-md',
        lg: 'rounded-md',
        xl: 'rounded-lg',
        '2xl': 'rounded-xl',
        '3xl': 'rounded-2xl',
        full: 'rounded-full',
      },
      // Content type determines padding and aspect ratio
      contentType: {
        // Icon only: square aspect ratio like IconButton
        icon: 'aspect-square',
        // Icon + text: rectangular (gap is set via compoundVariants)
        'icon-text': '',
        // Text only: standard button padding
        text: '',
      },
    },
    compoundVariants: [
      // Icon + text - same padding rules as Button/Toggle
      { contentType: 'icon-text', size: 'sm', className: 'px-3 gap-2' },      // 12px padding, 8px gap
      { contentType: 'icon-text', size: 'md', className: 'px-3.5 gap-2' },   // 14px padding, 8px gap
      { contentType: 'icon-text', size: 'default', className: 'px-4 gap-2' }, // 16px padding, 8px gap
      { contentType: 'icon-text', size: 'lg', className: 'px-6 gap-2' },      // 24px padding, 8px gap
      // Text only - same padding rules as Button/Toggle
      { contentType: 'text', size: 'sm', className: 'px-3.5' },    // 14px
      { contentType: 'text', size: 'md', className: 'px-3.5' },    // 14px
      { contentType: 'text', size: 'default', className: 'px-4' }, // 16px
      { contentType: 'text', size: 'lg', className: 'px-6' },      // 24px
      // Underline variant has no rounded corners
      { variant: 'underline', className: 'rounded-none' },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
      radius: 'default',
      contentType: 'text',
    },
  }
)

export interface SegmentedProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>,
    VariantProps<typeof segmentedVariants> {}

const Segmented = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  SegmentedProps
>(({ className, variant, size, radius, fontWeight, ...props }, ref) => {
  // All variants default to normal font weight
  const resolvedFontWeight = fontWeight ?? 'normal'

  return (
    <SegmentedContext.Provider value={{ variant: variant || 'default', size: size || 'default', radius: radius || 'default' }}>
      <RadioGroupPrimitive.Root
        className={cn(segmentedVariants({ variant, size, radius, fontWeight: resolvedFontWeight }), className)}
        {...props}
        ref={ref}
      />
    </SegmentedContext.Provider>
  )
})
Segmented.displayName = 'Segmented'

// Icon size for segmented control (4-step scale, Icon+Text mode)
// sm: 14px, md~default~lg: 16px
const iconSizeClasses = {
  sm: '[&>svg]:icon-xs',      // 14px
  md: '[&>svg]:icon-sm',      // 16px
  default: '[&>svg]:icon-sm', // 16px
  lg: '[&>svg]:icon-sm',      // 16px
}

export interface SegmentedItemProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>,
    Omit<VariantProps<typeof segmentedItemVariants>, 'variant'> {}

const SegmentedItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  SegmentedItemProps
>(({ className, children, size, radius, contentType, ...props }, ref) => {
  const { variant, size: contextSize, radius: contextRadius } = useSegmentedContext()
  const resolvedSize = size || contextSize || 'default'
  const resolvedRadius = radius || contextRadius || 'default'

  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn(
        segmentedItemVariants({ variant, size: resolvedSize, radius: resolvedRadius, contentType }),
        iconSizeClasses[resolvedSize],
        className
      )}
      {...props}
    >
      {children}
    </RadioGroupPrimitive.Item>
  )
})
SegmentedItem.displayName = 'SegmentedItem'

export { Segmented, SegmentedItem, segmentedVariants, segmentedItemVariants }
`,
      type: "ui"
    }]
  },
  "select": {
    name: "select",
    dependencies: ["@radix-ui/react-select"],
    registryDependencies: ["field"],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "select.tsx",
      content: `'use client'

import * as React from 'react'
import * as SelectPrimitive from '@radix-ui/react-select'
import { cn } from '@/lib/utils'
import { useFieldContext, useFieldControl } from './field'

// Radius (matches Input \u2014 set at Root, propagates to Trigger and Content)
type SelectRadius = 'none' | 'sm' | 'base' | 'default' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'

const triggerRadiusMap: Record<SelectRadius, string> = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  base: 'rounded',
  default: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  '3xl': 'rounded-3xl',
  full: 'rounded-full',
}

// Auto-mapping: root radius \u2192 content radius (3 levels)
type SelectContentRadius = 'md' | 'lg' | 'xl'

const contentRadiusFromRoot: Record<SelectRadius, SelectContentRadius> = {
  none: 'md',
  sm: 'md',
  base: 'md',
  default: 'md',
  lg: 'lg',
  xl: 'xl',
  '2xl': 'xl',
  '3xl': 'xl',
  full: 'xl',
}

const contentRadiusMap: Record<SelectContentRadius, string> = {
  md: 'rounded-md',     // 6px
  lg: 'rounded-lg',     // 8px
  xl: 'rounded-xl',     // 12px
}

const itemRadiusMap: Record<SelectContentRadius, string> = {
  md: 'rounded',        // 4px \u2014 perceptual balance (67%)
  lg: 'rounded-md',     // 6px \u2014 perceptual balance (75%)
  xl: 'rounded-lg',     // 8px \u2014 perceptual balance (67%)
}

// Size variants (matches Input component)
type SelectSize = 'xs' | 'sm' | 'default' | 'lg' | 'xl'

// Trigger sizes (identical to Input)
const triggerSizeMap: Record<SelectSize, string> = {
  xs: 'h-9 px-3 text-sm',          // 36px
  sm: 'h-10 px-3 text-md',         // 40px
  default: 'h-11 px-4 text-base',  // 44px
  lg: 'h-12 px-4 text-base',       // 48px
  xl: 'h-14 px-4 text-base',       // 56px
}

// Trigger icon sizes (matches Input icon pattern)
const triggerIconSizeMap: Record<SelectSize, string> = {
  xs: 'icon-xs',      // 14px
  sm: 'icon-xs',      // 14px
  default: 'icon-sm', // 16px
  lg: 'icon-sm',      // 16px
  xl: 'icon-sm',      // 16px
}

// Auto-mapping: trigger size \u2192 content item size (3 levels)
type SelectItemSize = 'sm' | 'md' | 'lg'

const itemSizeFromTrigger: Record<SelectSize, SelectItemSize> = {
  xs: 'sm',
  sm: 'sm',
  default: 'md',
  lg: 'md',
  xl: 'lg',
}

// Item sizes (font matches Trigger for seamless selection, padding controls density)
const itemSizeMap: Record<SelectItemSize, string> = {
  sm: 'pl-2 pr-6 py-1.5 text-sm',
  md: 'pl-3 pr-8 py-1.5 text-base',
  lg: 'pl-3 pr-10 py-2.5 text-base',
}

// Item indicator (check mark) \u2014 right-aligned
const indicatorSizeMap: Record<SelectItemSize, string> = {
  sm: 'right-2 h-3 w-3',
  md: 'right-2 h-3.5 w-3.5',
  lg: 'right-3 h-4 w-4',
}

// Label sizes
const labelSizeMap: Record<SelectItemSize, string> = {
  sm: 'px-2 py-1.5 text-xs',
  md: 'px-2 py-1.5 text-xs',
  lg: 'px-3 py-2.5 text-xs',
}

// Flush mode \u2014 items span full width, no inner radius
const flushItemPaddingMap: Record<SelectItemSize, string> = {
  sm: 'pl-3 pr-7',
  md: 'pl-4 pr-9',
  lg: 'pl-4 pr-11',
}

const flushIndicatorSizeMap: Record<SelectItemSize, string> = {
  sm: 'right-3 h-3 w-3',
  md: 'right-3 h-3.5 w-3.5',
  lg: 'right-4 h-4 w-4',
}

const flushLabelPaddingMap: Record<SelectItemSize, string> = {
  sm: 'px-3',
  md: 'px-3',
  lg: 'px-4',
}

// Root context \u2014 set at Root, consumed by Trigger and Content
const SelectRootContext = React.createContext<{
  size: SelectSize
  radius: SelectRadius
}>({ size: 'default', radius: 'default' })

// Style context \u2014 set at Content, consumed by Item/Label
const SelectStyleContext = React.createContext<{
  contentRadius: SelectContentRadius
  itemSize: SelectItemSize
  flush: boolean
}>({ contentRadius: 'xl', itemSize: 'md', flush: false })

// Root \u2014 state management + size/radius context. Inside a Field it inherits the
// Field's disabled state, like Input and Textarea.
const Select = ({
  size = 'default',
  radius = 'default',
  disabled,
  ...props
}: React.ComponentPropsWithoutRef<typeof SelectPrimitive.Root> & {
  size?: SelectSize
  radius?: SelectRadius
}) => {
  const fieldContext = useFieldContext()
  return (
    <SelectRootContext.Provider value={{ size, radius }}>
      <SelectPrimitive.Root disabled={disabled ?? fieldContext?.disabled} {...props} />
    </SelectRootContext.Provider>
  )
}

// Value \u2014 displays selected value or placeholder
const SelectValue = SelectPrimitive.Value

// Group \u2014 groups related items
const SelectGroup = SelectPrimitive.Group

// Trigger \u2014 the element that opens the select (reads size + radius from context)
const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
>(({ className, children, id, ...props }, ref) => {
  const { size, radius } = React.useContext(SelectRootContext)
  // Inside a Field the trigger takes the Field id, so FieldLabel names it
  const fieldContext = useFieldContext()
  useFieldControl('single', Boolean(fieldContext) && !id)
  return (
    <SelectPrimitive.Trigger
      ref={ref}
      id={id ?? fieldContext?.id}
      // Only when the Field asks for it: an aria-required={undefined} here would
      // overwrite the value Radix sets from <Select required>.
      {...(!id && fieldContext?.required ? { 'aria-required': true } : {})}
      className={cn(
        'flex w-full items-center justify-between bg-background text-foreground hover:bg-background-muted',
        'border border-border',
        triggerRadiusMap[radius],
        'transition-colors duration-micro outline-transparent',
        'focus-visible:shadow-[0_0_0_2px_var(--color-focus-ring)] focus:[outline:2px_solid_transparent]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'data-[placeholder]:text-foreground/30',
        triggerSizeMap[size],
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <svg
          className={cn('ml-2 shrink-0 text-text-muted', triggerIconSizeMap[size])}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
})
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName

// ScrollUpButton \u2014 scroll indicator at top
const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn('flex items-center justify-center py-1 cursor-default', className)}
    {...props}
  >
    <svg className="icon-xs" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
    </svg>
  </SelectPrimitive.ScrollUpButton>
))
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName

// ScrollDownButton \u2014 scroll indicator at bottom
const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn('flex items-center justify-center py-1 cursor-default', className)}
    {...props}
  >
    <svg className="icon-xs" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  </SelectPrimitive.ScrollDownButton>
))
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName

// Close focus: Radix returns focus to the trigger on close. Return it only when the menu was closed
// from the keyboard \u2014 after a pointer close the programmatic focus would show a stray focus ring
// (docs/decisions/RADIX-CLOSE-AUTOFOCUS.md). Tracks the last input type once per page.
let lastInputWasKeyboard = false
let inputTypeTrackerInstalled = false
function useLastInputTypeTracker() {
  React.useEffect(() => {
    if (inputTypeTrackerInstalled) return
    inputTypeTrackerInstalled = true
    document.addEventListener('keydown', () => { lastInputWasKeyboard = true }, true)
    document.addEventListener('pointerdown', () => { lastInputWasKeyboard = false }, true)
  }, [])
}

// Content \u2014 the floating panel (reads size + radius from context, auto-maps both)
const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content> & {
    flush?: boolean
  }
>(({ className, children, position = 'popper', sideOffset = 1, flush = false, onCloseAutoFocus, ...props }, ref) => {
  useLastInputTypeTracker()
  const { size, radius } = React.useContext(SelectRootContext)
  const itemSize = itemSizeFromTrigger[size]
  const contentRadius = contentRadiusFromRoot[radius]
  return (
    <SelectPrimitive.Portal>
      <SelectStyleContext.Provider value={{ contentRadius, itemSize, flush }}>
        <SelectPrimitive.Content
          ref={ref}
          onCloseAutoFocus={(e) => {
            if (!lastInputWasKeyboard) e.preventDefault()
            onCloseAutoFocus?.(e)
          }}
          className={cn(
            'relative z-popover min-w-[var(--radix-select-trigger-width)] overflow-hidden border border-border bg-background text-foreground shadow-lg',
            flush ? 'py-1' : 'p-1',
            contentRadiusMap[contentRadius],
            position === 'popper' &&
              'max-h-[var(--radix-select-content-available-height)]',
            className
          )}
          position={position}
          sideOffset={sideOffset}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.Viewport
            className={cn(
              position === 'popper' &&
                'h-[var(--radix-select-content-available-height)] w-full'
            )}
          >
            {children}
          </SelectPrimitive.Viewport>
          <SelectScrollDownButton />
        </SelectPrimitive.Content>
      </SelectStyleContext.Provider>
    </SelectPrimitive.Portal>
  )
})
SelectContent.displayName = SelectPrimitive.Content.displayName

// focus-visible:!outline-none on items: Radix moves real focus to the hovered item, so a project-wide
// a:focus-visible / button:focus-visible outline would draw a box on hover \u2014 the highlight background is the indicator.
// !important because Tailwind v4 utilities sit in a cascade layer, which loses to any unlayered project rule
// Item \u2014 a single selectable item (with right-aligned check indicator)
const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => {
  const { contentRadius, itemSize, flush } = React.useContext(SelectStyleContext)
  return (
    <SelectPrimitive.Item
      ref={ref}
      className={cn(
        'relative flex w-full cursor-default select-none items-center outline-none focus-visible:!outline-none',
        itemSizeMap[itemSize],
        !flush && itemRadiusMap[contentRadius],
        flush && flushItemPaddingMap[itemSize],
        'transition-colors duration-fast',
        'focus:bg-background-muted',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="truncate">{children}</SelectPrimitive.ItemText>
      <span className={cn('absolute flex items-center justify-center', flush ? flushIndicatorSizeMap[itemSize] : indicatorSizeMap[itemSize])}>
        <SelectPrimitive.ItemIndicator>
          <svg className="icon-xs" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </SelectPrimitive.ItemIndicator>
      </span>
    </SelectPrimitive.Item>
  )
})
SelectItem.displayName = SelectPrimitive.Item.displayName

// Label \u2014 non-interactive group heading
const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => {
  const { itemSize, flush } = React.useContext(SelectStyleContext)
  return (
    <SelectPrimitive.Label
      ref={ref}
      className={cn(
        'font-semibold text-text-muted',
        labelSizeMap[itemSize],
        flush && flushLabelPaddingMap[itemSize],
        className
      )}
      {...props}
    />
  )
})
SelectLabel.displayName = SelectPrimitive.Label.displayName

// Separator \u2014 visual divider between groups
const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => {
  const { flush } = React.useContext(SelectStyleContext)
  return (
    <SelectPrimitive.Separator
      ref={ref}
      className={cn('h-px bg-border my-1', !flush && '-mx-1', className)}
      {...props}
    />
  )
})
SelectSeparator.displayName = SelectPrimitive.Separator.displayName

export type { SelectRadius, SelectSize }

export {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
  SelectSeparator,
}
`,
      type: "ui"
    }]
  },
  "skeleton": {
    name: "skeleton",
    dependencies: [],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "skeleton.tsx",
      content: `'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// ============================================================================
// Constants
// ============================================================================

/** Pulse animation duration in ms (slower = more premium) */
const PULSE_DURATION_MS = 2000
/** Wave animation duration in ms */
const WAVE_DURATION_MS = 1800

/**
 * Wave shimmer gradient \u2014 wide sweep with soft edges.
 * 5 gradient stops create a broader, smoother light band.
 */
const WAVE_GRADIENT = [
  'transparent 0%',
  'transparent 30%',
  'var(--color-background-elevated) 50%',
  'transparent 70%',
  'transparent 100%',
].join(', ')

/**
 * Multi-line text width pattern.
 * Last line is always shorter for natural appearance.
 */
const MULTI_LINE_WIDTHS = ['100%', '92%', '100%', '85%', '75%'] as const

// ============================================================================
// Variants (CVA)
// ============================================================================

const skeletonVariants = cva(
  'bg-background-muted',
  {
    variants: {
      variant: {
        text: 'rounded-md h-4 w-full',
        circular: 'rounded-full w-10 h-10',
        rectangular: 'rounded-xl w-full h-24',
      },
    },
    defaultVariants: {
      variant: 'text',
    },
  }
)

// ============================================================================
// Types
// ============================================================================

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {
  /** Animation style */
  animation?: 'pulse' | 'wave' | false
  /** Custom width */
  width?: string | number
  /** Custom height */
  height?: string | number
  /** Custom border radius */
  radius?: string | number
  /** Number of text lines (text variant only, generates stacked lines) */
  count?: number
  /** Conditional loading \u2014 true: show skeleton, false: render children */
  loading?: boolean
  /** Children to render when loading=false */
  children?: React.ReactNode
}

// ============================================================================
// Component
// ============================================================================

const SkeletonBlock = React.forwardRef<HTMLDivElement, Omit<SkeletonProps, 'count' | 'loading' | 'children'>>(
  ({
    className,
    variant = 'text',
    animation = 'pulse',
    width,
    height,
    radius,
    style,
    ...props
  }, ref) => {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn(
          skeletonVariants({ variant }),
          animation === 'pulse' && 'animate-skeleton-pulse',
          animation === 'wave' && 'relative overflow-hidden',
          className,
        )}
        style={{
          ...style,
          ...(width != null ? { width } : {}),
          ...(height != null ? { height } : {}),
          ...(radius != null ? { borderRadius: radius } : {}),
          ...(animation === 'pulse' ? { animationDuration: \`\${PULSE_DURATION_MS}ms\` } : {}),
        }}
        {...props}
      >
        {animation === 'wave' && (
          <div
            className="absolute inset-0 animate-skeleton-wave motion-reduce:hidden"
            style={{
              animationDuration: \`\${WAVE_DURATION_MS}ms\`,
              background: \`linear-gradient(90deg, \${WAVE_GRADIENT})\`,
            }}
          />
        )}
      </div>
    )
  }
)
SkeletonBlock.displayName = 'SkeletonBlock'

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({
    count,
    loading,
    children,
    variant = 'text',
    ...rest
  }, ref) => {
    // loading mode \u2014 show skeleton or children
    if (loading !== undefined) {
      if (!loading) return <>{children}</>
      // When loading, fall through to render skeleton
    }

    // count mode \u2014 render multiple text lines
    if (count != null && count > 1 && variant === 'text') {
      return (
        <div ref={ref} className="space-y-2.5" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => {
            const widthPattern = MULTI_LINE_WIDTHS[i % MULTI_LINE_WIDTHS.length]
            const isLast = i === count - 1
            return (
              <SkeletonBlock
                key={i}
                variant="text"
                style={{ width: isLast ? '60%' : widthPattern }}
                {...rest}
              />
            )
          })}
        </div>
      )
    }

    return <SkeletonBlock ref={ref} variant={variant} {...rest} />
  }
)
Skeleton.displayName = 'Skeleton'

export { Skeleton, skeletonVariants }
`,
      type: "ui"
    }]
  },
  "slider": {
    name: "slider",
    dependencies: ["@radix-ui/react-slider"],
    registryDependencies: ["field"],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "slider.tsx",
      content: `'use client'

import * as React from 'react'
import * as SliderPrimitive from '@radix-ui/react-slider'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { useFieldContext, useFieldControl } from './field'

// Slider root variants
const sliderVariants = cva(
  'relative flex touch-none select-none',
  {
    variants: {
      size: {
        sm: '',
        default: '',
        lg: '',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
)

// Track sizes per orientation
const trackSizes = {
  sm: 'h-1 data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-1',
  default: 'h-1.5 data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-1.5',
  lg: 'h-2 data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-2',
}

// Thumb sizes
const thumbSizes = {
  sm: 'w-[var(--component-slider-thumb-sm)] h-[var(--component-slider-thumb-sm)]',
  default: 'w-[var(--component-slider-thumb-default)] h-[var(--component-slider-thumb-default)]',
  lg: 'w-[var(--component-slider-thumb-lg)] h-[var(--component-slider-thumb-lg)]',
}

// Content font sizes (for startContent / endContent)
const contentSizes = {
  sm: 'text-xs',
  default: 'text-sm',
  lg: 'text-base',
}

// Color maps for range and thumb
const sliderColorMap = {
  default: {
    range: 'bg-foreground',
    thumb: 'bg-background border-foreground',
    thumbHover: 'hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-text)_16%,transparent)] hover:border-foreground',
    thumbActive: 'active:shadow-[0_0_0_6px_color-mix(in_srgb,var(--color-text)_16%,transparent)]',
  },
  primary: {
    range: 'bg-primary',
    thumb: 'bg-primary-foreground border-primary',
    thumbHover: 'hover:shadow-primary-glow hover:border-primary-hover',
    thumbActive: 'active:shadow-[0_0_0_6px_color-mix(in_srgb,var(--color-primary)_16%,transparent)]',
  },
} as const

export type SliderColor = keyof typeof sliderColorMap

export interface SliderProps
  extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>,
    VariantProps<typeof sliderVariants> {
  /** Track and thumb color */
  color?: SliderColor
  /** Tooltip display mode: auto (hover/drag), always, never */
  showTooltip?: 'auto' | 'always' | 'never'
  /** Custom formatter for tooltip value */
  formatLabel?: (value: number) => string
  /** Content to display before the slider (icon, label, etc.) */
  startContent?: React.ReactNode
  /** Content to display after the slider */
  endContent?: React.ReactNode
}

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  SliderProps
>(({ className, size, color = 'default', value, defaultValue, onValueChange, showTooltip = 'never', formatLabel, startContent, endContent, orientation, 'aria-label': ariaLabel, 'aria-labelledby': ariaLabelledBy, ...props }, ref) => {
  const resolvedSize = size || 'default'
  // The thumbs carry role="slider", so the accessible name goes on them, not on the
  // Root. Inside a Field the FieldLabel names the slider unless a name is given.
  const fieldContext = useFieldContext()
  useFieldControl('labelled', Boolean(fieldContext))
  const thumbLabelledBy = ariaLabelledBy ?? (!ariaLabel && fieldContext?.hasLabel ? fieldContext.labelId : undefined)
  const thumbCount = value?.length ?? defaultValue?.length ?? 1
  const hasTooltip = showTooltip !== 'never'
  const hasWrapper = !!(startContent || endContent)
  const isVertical = orientation === 'vertical'

  // Track value internally for tooltip display
  const [internalValue, setInternalValue] = React.useState(
    () => value ?? defaultValue ?? Array(thumbCount).fill(props.min ?? 0)
  )
  const displayValues = value ?? internalValue

  const handleValueChange = React.useCallback((newValue: number[]) => {
    setInternalValue(newValue)
    onValueChange?.(newValue)
  }, [onValueChange])

  const sliderRoot = (
    <SliderPrimitive.Root
      ref={ref}
      className={cn(
        sliderVariants({ size }),
        isVertical
          ? 'h-full w-auto flex-col items-center'
          : 'w-full items-center',
        hasWrapper && (isVertical ? 'flex-1 min-h-0' : 'flex-1 min-w-0'),
        !hasWrapper && className
      )}
      value={value}
      defaultValue={defaultValue}
      onValueChange={hasTooltip ? handleValueChange : onValueChange}
      orientation={orientation}
      {...props}
    >
      <SliderPrimitive.Track
        className={cn(
          'relative grow overflow-hidden rounded-full bg-border',
          isVertical ? 'h-full' : 'w-full',
          trackSizes[resolvedSize]
        )}
      >
        <SliderPrimitive.Range
          className={cn(
            'absolute rounded-full', sliderColorMap[color].range,
            isVertical
              ? 'w-full transition-[top,bottom] duration-fast ease-out'
              : 'h-full transition-[left,right] duration-fast ease-out'
          )}
        />
      </SliderPrimitive.Track>
      {Array.from({ length: thumbCount }).map((_, i) => (
        <SliderPrimitive.Thumb
          key={i}
          aria-label={ariaLabel}
          aria-labelledby={thumbLabelledBy}
          className={cn(
            'group/thumb block rounded-full border-2 shadow-sm', sliderColorMap[color].thumb,
            isVertical
              ? 'transition-[top,box-shadow,border-color] duration-fast ease-out'
              : 'transition-[left,box-shadow,border-color] duration-fast ease-out',
            sliderColorMap[color].thumbHover,
            sliderColorMap[color].thumbActive,
            'focus-visible:focus-ring',
            'disabled:pointer-events-none disabled:opacity-50',
            thumbSizes[resolvedSize]
          )}
        >
          {hasTooltip && (
            <div
              className={cn(
                'absolute pointer-events-none',
                'transition-all duration-fast ease-out',
                isVertical
                  ? 'right-full top-1/2 -translate-y-1/2 mr-2 origin-right'
                  : 'bottom-full left-1/2 -translate-x-1/2 mb-2 origin-bottom',
                showTooltip === 'always'
                  ? 'opacity-100 scale-100'
                  : [
                      'opacity-0 scale-95',
                      'group-hover/thumb:opacity-100 group-hover/thumb:scale-100',
                      'group-active/thumb:opacity-100 group-active/thumb:scale-100',
                      'group-focus-visible/thumb:opacity-100 group-focus-visible/thumb:scale-100',
                    ]
              )}
            >
              <div className="relative bg-foreground text-background text-xs font-semibold font-mono tabular-nums px-2.5 py-1 rounded-md shadow-lg whitespace-nowrap">
                {formatLabel ? formatLabel(displayValues[i]) : displayValues[i]}
                {/* Arrow */}
                {isVertical ? (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-foreground" />
                ) : (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-foreground" />
                )}
              </div>
            </div>
          )}
        </SliderPrimitive.Thumb>
      ))}
    </SliderPrimitive.Root>
  )

  if (!hasWrapper) return sliderRoot

  return (
    <div className={cn(
      isVertical ? 'inline-flex flex-col items-center gap-2 h-full' : 'flex items-center gap-3',
      className
    )}>
      {startContent && (
        <span className={cn('shrink-0 text-text-muted select-none', contentSizes[resolvedSize], props.disabled && 'opacity-50')}>
          {startContent}
        </span>
      )}
      {sliderRoot}
      {endContent && (
        <span className={cn('shrink-0 text-text-muted select-none', contentSizes[resolvedSize], props.disabled && 'opacity-50')}>
          {endContent}
        </span>
      )}
    </div>
  )
})
Slider.displayName = 'Slider'

export { Slider, sliderVariants }
`,
      type: "ui"
    }]
  },
  "spinner": {
    name: "spinner",
    dependencies: [],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "spinner.tsx",
      content: `'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// ============================================================================
// Constants
// ============================================================================

/** Ring SVG sizes per size variant (diameter in px) */
const RING_SIZES = {
  sm: 16,
  default: 24,
  lg: 32,
} as const

/** Ring stroke widths per size */
const RING_STROKE = {
  sm: 2,
  default: 2.5,
  lg: 3,
} as const

/** Dot sizes (diameter in px) */
const DOT_SIZES = {
  sm: 4,
  default: 6,
  lg: 8,
} as const

/** Dot container gap per size */
const DOT_GAP = {
  sm: 3,
  default: 4,
  lg: 5,
} as const

/** Bar widths per size */
const BAR_WIDTHS = {
  sm: 2,
  default: 3,
  lg: 4,
} as const

/** Bar heights per size */
const BAR_HEIGHTS = {
  sm: 12,
  default: 16,
  lg: 24,
} as const

/** Bar gap per size */
const BAR_GAP = {
  sm: 2,
  default: 3,
  lg: 4,
} as const

/** Orbit sizes (diameter in px) */
const ORBIT_SIZES = {
  sm: 22,
  default: 32,
  lg: 44,
} as const

/** Orbit ring stroke widths per size */
const ORBIT_STROKE = {
  sm: 2.5,
  default: 3,
  lg: 3.5,
} as const


/** Number of dots in dots variant */
const DOT_COUNT = 3

/** Number of bars in bars variant */
const BAR_COUNT = 4

/** SVG viewBox for ring spinner */
const RING_VIEWBOX = 24

/** SVG center for ring spinner */
const RING_CENTER = 12

// ============================================================================
// Color mapping
// ============================================================================

const strokeColorMap = {
  default: 'stroke-foreground',
  primary: 'stroke-primary',
  current: 'stroke-current',
} as const

const bgColorMap = {
  default: 'bg-foreground',
  primary: 'bg-primary',
  current: 'bg-current',
} as const

// ============================================================================
// Speed mapping
// ============================================================================

/** Speed durations in ms for ring/dots/bars */
const SPEED_MS = { slow: 1500, default: 1000, fast: 750 } as const
/** Speed durations in ms for orbit (slower) */
const ORBIT_SPEED_MS = { slow: 2000, default: 1500, fast: 1000 } as const

// ============================================================================
// Variants (CVA)
// ============================================================================

const spinnerVariants = cva(
  'inline-flex items-center justify-center shrink-0',
  {
    variants: {
      size: {
        sm: '',
        default: '',
        lg: '',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
)

// ============================================================================
// Types
// ============================================================================

export type OrbitStyle = 'ring' | 'dots' | 'cube' | 'flip' | 'morph'

export interface SpinnerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof spinnerVariants> {
  /** Visual variant */
  variant?: 'ring' | 'dots' | 'bars' | 'orbit'
  /** Orbit sub-style (only when variant="orbit") */
  orbitStyle?: OrbitStyle
  /** Spinner color */
  color?: 'default' | 'primary' | 'current'
  /** Animation speed */
  speed?: 'slow' | 'default' | 'fast'
  /** Accessibility label */
  label?: string
}

// ============================================================================
// Component
// ============================================================================

const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({
    className,
    variant = 'ring',
    orbitStyle = 'ring',
    size,
    color = 'default',
    speed = 'default',
    label,
    ...props
  }, ref) => {
    const resolvedSize = size || 'default'

    const orbitMap = {
      ring: OrbitSpinner,
      dots: OrbitDotsSpinner,
      cube: OrbitCubeSpinner,
      flip: OrbitFlipSpinner,
      morph: OrbitMorphSpinner,
    } as const

    return (
      <div
        ref={ref}
        role="status"
        aria-label={label || 'Loading'}
        className={cn(spinnerVariants({ size }), className)}
        {...props}
      >
        {variant === 'ring' && (
          <RingSpinner size={resolvedSize} color={color} speed={speed} />
        )}
        {variant === 'dots' && (
          <DotsSpinner size={resolvedSize} color={color} speed={speed} />
        )}
        {variant === 'bars' && (
          <BarsSpinner size={resolvedSize} color={color} speed={speed} />
        )}
        {variant === 'orbit' && (() => {
          const OrbitComponent = orbitMap[orbitStyle]
          return <OrbitComponent size={resolvedSize} color={color} speed={speed} />
        })()}
      </div>
    )
  }
)
Spinner.displayName = 'Spinner'

// ============================================================================
// Ring Spinner (SVG circle with animate-spin)
// ============================================================================

function RingSpinner({ size, color, speed }: {
  size: 'sm' | 'default' | 'lg'
  color: 'default' | 'primary' | 'current'
  speed: 'slow' | 'default' | 'fast'
}) {
  const diameter = RING_SIZES[size]
  const stroke = RING_STROKE[size]
  const r = (RING_VIEWBOX - stroke) / 2
  const circumference = 2 * Math.PI * r

  return (
    <svg
      viewBox={\`0 0 \${RING_VIEWBOX} \${RING_VIEWBOX}\`}
      width={diameter}
      height={diameter}
      fill="none"
      className="animate-spin"
      style={{ animationDuration: \`\${SPEED_MS[speed]}ms\` }}
    >
      {/* Track */}
      <circle
        cx={RING_CENTER}
        cy={RING_CENTER}
        r={r}
        className="stroke-border"
        strokeWidth={stroke}
      />
      {/* Indicator */}
      <circle
        cx={RING_CENTER}
        cy={RING_CENTER}
        r={r}
        className={strokeColorMap[color]}
        strokeWidth={stroke}
        strokeDasharray={circumference}
        strokeDashoffset={circumference * 0.75}
        strokeLinecap="round"
      />
    </svg>
  )
}

// ============================================================================
// Dots Spinner (3 pulsing dots)
// ============================================================================

function DotsSpinner({ size, color, speed }: {
  size: 'sm' | 'default' | 'lg'
  color: 'default' | 'primary' | 'current'
  speed: 'slow' | 'default' | 'fast'
}) {
  const dotSize = DOT_SIZES[size]
  const gap = DOT_GAP[size]

  return (
    <div className="inline-flex items-center" style={{ gap }}>
      {Array.from({ length: DOT_COUNT }, (_, i) => (
        <div
          key={i}
          className={cn(
            'rounded-full animate-spinner-dot',
            bgColorMap[color],
          )}
          style={{
            width: dotSize,
            height: dotSize,
            animationDuration: \`\${SPEED_MS[speed]}ms\`,
            animationDelay: \`\${i * (SPEED_MS[speed] / DOT_COUNT / 1.5)}ms\`,
          }}
        />
      ))}
    </div>
  )
}

// ============================================================================
// Bars Spinner (4 pulsing bars)
// ============================================================================

function BarsSpinner({ size, color, speed }: {
  size: 'sm' | 'default' | 'lg'
  color: 'default' | 'primary' | 'current'
  speed: 'slow' | 'default' | 'fast'
}) {
  const barWidth = BAR_WIDTHS[size]
  const barHeight = BAR_HEIGHTS[size]
  const gap = BAR_GAP[size]

  return (
    <div className="inline-flex items-center" style={{ gap, height: barHeight }}>
      {Array.from({ length: BAR_COUNT }, (_, i) => (
        <div
          key={i}
          className={cn(
            'rounded-full animate-spinner-bar origin-center',
            bgColorMap[color],
          )}
          style={{
            width: barWidth,
            height: barHeight,
            animationDuration: \`\${SPEED_MS[speed]}ms\`,
            animationDelay: \`\${i * (SPEED_MS[speed] / BAR_COUNT / 1.5)}ms\`,
          }}
        />
      ))}
    </div>
  )
}

// ============================================================================
// Orbit Spinner (3D rotating ring)
// ============================================================================

const orbitTextColorMap = {
  default: 'text-foreground',
  primary: 'text-primary',
  current: '',
} as const

function OrbitSpinner({ size, color, speed }: {
  size: 'sm' | 'default' | 'lg'
  color: 'default' | 'primary' | 'current'
  speed: 'slow' | 'default' | 'fast'
}) {
  const diameter = ORBIT_SIZES[size]
  const stroke = ORBIT_STROKE[size]
  const r = (RING_VIEWBOX - stroke * 2) / 2

  return (
    <div
      className={cn(orbitTextColorMap[color])}
      style={{
        width: diameter,
        height: diameter,
        perspective: diameter * 3,
        position: 'relative',
      }}
    >
      {/* Ring 1 \u2014 solid, Y-axis rotation */}
      <svg
        viewBox={\`0 0 \${RING_VIEWBOX} \${RING_VIEWBOX}\`}
        width={diameter}
        height={diameter}
        fill="none"
        className="absolute inset-0 animate-spinner-orbit"
        style={{ animationDuration: \`\${ORBIT_SPEED_MS[speed]}ms\` }}
      >
        <circle
          cx={RING_CENTER}
          cy={RING_CENTER}
          r={r}
          stroke="currentColor"
          strokeWidth={stroke}
        />
      </svg>
      {/* Ring 2 \u2014 solid, perpendicular, reverse direction */}
      <svg
        viewBox={\`0 0 \${RING_VIEWBOX} \${RING_VIEWBOX}\`}
        width={diameter}
        height={diameter}
        fill="none"
        className="absolute inset-0 animate-spinner-orbit"
        style={{
          animationDuration: \`\${ORBIT_SPEED_MS[speed]}ms\`,
          transform: 'rotateZ(90deg)',
          animationDirection: 'reverse',
          animationDelay: '-0.4s',
          opacity: 0.35,
        }}
      >
        <circle
          cx={RING_CENTER}
          cy={RING_CENTER}
          r={r}
          stroke="currentColor"
          strokeWidth={stroke}
        />
      </svg>
    </div>
  )
}

// ============================================================================
// Orbit Dots \u2014 3 dots orbiting in 3D path
// ============================================================================

/** Orbit dot size per spinner size */
const ORBIT_DOT_SIZE = { sm: 3, default: 4, lg: 6 } as const

function OrbitDotsSpinner({ size, color, speed }: {
  size: 'sm' | 'default' | 'lg'
  color: 'default' | 'primary' | 'current'
  speed: 'slow' | 'default' | 'fast'
}) {
  const diameter = ORBIT_SIZES[size]
  const dotSize = ORBIT_DOT_SIZE[size]
  const orbitRadius = (diameter - dotSize) / 2

  return (
    <div
      className={cn(orbitTextColorMap[color])}
      style={{
        width: diameter,
        height: diameter,
        perspective: diameter * 3,
        position: 'relative',
      }}
    >
      <div
        className="animate-spinner-orbit"
        style={{
          animationDuration: \`\${ORBIT_SPEED_MS[speed]}ms\`,
          width: '100%',
          height: '100%',
          position: 'relative',
          transformStyle: 'preserve-3d',
        }}
      >
        {[0, 120, 240].map((angle) => (
          <div
            key={angle}
            className="absolute rounded-full"
            style={{
              width: dotSize,
              height: dotSize,
              backgroundColor: 'currentColor',
              left: '50%',
              top: '50%',
              transform: \`translate(-50%, -50%) rotate(\${angle}deg) translateX(\${orbitRadius}px)\`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

// ============================================================================
// Orbit Cube \u2014 wireframe cube rotating in 3D
// ============================================================================

/** Cube face sizes per spinner size */
const CUBE_SIZES = { sm: 12, default: 18, lg: 26 } as const

function OrbitCubeSpinner({ size, color, speed }: {
  size: 'sm' | 'default' | 'lg'
  color: 'default' | 'primary' | 'current'
  speed: 'slow' | 'default' | 'fast'
}) {
  const cubeSize = CUBE_SIZES[size]
  const half = cubeSize / 2
  const radius = Math.round(cubeSize * 0.15)

  const overlap = 1
  const faceBase: React.CSSProperties = {
    position: 'absolute',
    width: cubeSize + overlap * 2,
    height: cubeSize + overlap * 2,
    backgroundColor: 'currentColor',
    borderRadius: radius,
    top: -overlap,
    left: -overlap,
  }

  return (
    <div
      className={cn(orbitTextColorMap[color])}
      style={{
        width: cubeSize,
        height: cubeSize,
        perspective: cubeSize * 6,
      }}
    >
      {/* Diagonal tilt \u2014 shows top + corner for depth */}
      <div
        style={{
          width: cubeSize,
          height: cubeSize,
          transform: 'rotateX(-25deg) rotateZ(15deg)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Y-axis rotation */}
        <div
          className="animate-spinner-orbit"
          style={{
            animationDuration: \`\${ORBIT_SPEED_MS[speed]}ms\`,
            width: cubeSize,
            height: cubeSize,
            position: 'relative',
            transformStyle: 'preserve-3d',
          }}
        >
          <div style={{ ...faceBase, transform: \`translateZ(\${half}px)\`, opacity: 0.25 }} />
          <div style={{ ...faceBase, transform: \`translateZ(\${-half}px)\`, opacity: 0.1 }} />
          <div style={{ ...faceBase, transform: \`rotateY(-90deg) translateZ(\${half}px)\`, opacity: 0.2 }} />
          <div style={{ ...faceBase, transform: \`rotateY(90deg) translateZ(\${half}px)\`, opacity: 0.2 }} />
          <div style={{ ...faceBase, transform: \`rotateX(90deg) translateZ(\${half}px)\`, opacity: 0.15 }} />
          <div style={{ ...faceBase, transform: \`rotateX(-90deg) translateZ(\${half}px)\`, opacity: 0.08 }} />
        </div>
      </div>
    </div>
  )
}

// ============================================================================
// Orbit Flip \u2014 rounded square tumbling in 3D
// ============================================================================

/** Flip square sizes per spinner size */
const FLIP_SIZES = { sm: 14, default: 20, lg: 28 } as const

function OrbitFlipSpinner({ size, color, speed }: {
  size: 'sm' | 'default' | 'lg'
  color: 'default' | 'primary' | 'current'
  speed: 'slow' | 'default' | 'fast'
}) {
  const sqSize = FLIP_SIZES[size]

  return (
    <div
      className={cn(orbitTextColorMap[color])}
      style={{
        width: sqSize,
        height: sqSize,
        perspective: sqSize * 4,
      }}
    >
      <div style={{ transform: 'rotateX(25deg)', transformStyle: 'preserve-3d', width: '100%', height: '100%' }}>
        <div
          className="animate-spinner-orbit"
          style={{
            animationDuration: \`\${ORBIT_SPEED_MS[speed]}ms\`,
            width: '100%',
            height: '100%',
            borderRadius: '25%',
            backgroundColor: 'currentColor',
            opacity: 0.85,
          }}
        />
      </div>
    </div>
  )
}

// ============================================================================
// Orbit Morph \u2014 organic shape morphing + 3D rotation
// ============================================================================

/** Morph sizes per spinner size */
const MORPH_SIZES = { sm: 16, default: 24, lg: 34 } as const

function OrbitMorphSpinner({ size, color, speed }: {
  size: 'sm' | 'default' | 'lg'
  color: 'default' | 'primary' | 'current'
  speed: 'slow' | 'default' | 'fast'
}) {
  const morphSize = MORPH_SIZES[size]

  return (
    <div
      className={cn(orbitTextColorMap[color])}
      style={{
        width: morphSize,
        height: morphSize,
        perspective: morphSize * 3,
      }}
    >
      <div
        className="animate-spinner-morph"
        style={{
          animationDuration: \`\${ORBIT_SPEED_MS[speed]}ms\`,
          width: '100%',
          height: '100%',
          backgroundColor: 'currentColor',
          opacity: 0.85,
        }}
      />
    </div>
  )
}

export { Spinner, spinnerVariants }
`,
      type: "ui"
    }]
  },
  "switch": {
    name: "switch",
    dependencies: ["@radix-ui/react-switch"],
    registryDependencies: ["field"],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "switch.tsx",
      content: `'use client'

import * as React from 'react'
import * as SwitchPrimitive from '@radix-ui/react-switch'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { useFieldContext, useFieldControl } from './field'

// Switch track variants
const switchVariants = cva(
  [
    'group peer inline-flex shrink-0 cursor-pointer items-center rounded-full',
    'border border-transparent transition-all duration-normal ease-out',
    'focus-visible:focus-ring',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'data-[state=unchecked]:bg-border',
  ].join(' '),
  {
    variants: {
      size: {
        sm: 'w-[var(--component-switch-track-sm-width)] h-[var(--component-switch-track-sm-height)]',
        default: 'w-[var(--component-switch-track-default-width)] h-[var(--component-switch-track-default-height)]',
        lg: 'w-[var(--component-switch-track-lg-width)] h-[var(--component-switch-track-lg-height)]',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
)

// Thumb sizes
const thumbSizes = {
  sm: 'w-[var(--component-switch-thumb-sm)] h-[var(--component-switch-thumb-sm)]',
  default: 'w-[var(--component-switch-thumb-default)] h-[var(--component-switch-thumb-default)]',
  lg: 'w-[var(--component-switch-thumb-lg)] h-[var(--component-switch-thumb-lg)]',
}

// Thumb translate when checked: track_width - thumb_size - 2px (border 1px \xD7 2)
const thumbTranslate = {
  sm: 'data-[state=checked]:translate-x-[calc(var(--component-switch-track-sm-width)_-_var(--component-switch-thumb-sm)_-_2px)]',
  default: 'data-[state=checked]:translate-x-[calc(var(--component-switch-track-default-width)_-_var(--component-switch-thumb-default)_-_2px)]',
  lg: 'data-[state=checked]:translate-x-[calc(var(--component-switch-track-lg-width)_-_var(--component-switch-thumb-lg)_-_2px)]',
}

// Gap between switch and label
const gapSizes = {
  sm: 'gap-2',      // 8px
  default: 'gap-2.5', // 10px
  lg: 'gap-3',      // 12px
}

// Label font sizes
const labelSizes = {
  sm: 'text-xs',      // 12px
  default: 'text-md',  // 14px
  lg: 'text-base',    // 16px
}

export type SwitchLabelPosition = 'start' | 'end' | 'top' | 'bottom'
export type SwitchColor = 'default' | 'primary' | 'success' | 'warning' | 'error'

// Checked track color per color variant
const checkedTrackColors: Record<SwitchColor, string> = {
  default: 'data-[state=checked]:bg-foreground',
  primary: 'data-[state=checked]:bg-primary',
  success: 'data-[state=checked]:bg-success',
  warning: 'data-[state=checked]:bg-warning',
  error: 'data-[state=checked]:bg-error',
}

// Checked icon color per color variant
const checkedIconColors: Record<SwitchColor, string> = {
  default: 'text-foreground',
  primary: 'text-primary',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-error',
}

// Icon sizes per thumb size
const iconSizes = {
  sm: 'hidden',            // 12px thumb \u2014 too small for icons
  default: 'w-2.5 h-2.5', // 10px icon in 16px thumb
  lg: 'w-3.5 h-3.5',      // 14px icon in 20px thumb
}

export interface SwitchProps
  extends React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>,
    VariantProps<typeof switchVariants> {
  label?: string
  labelPosition?: SwitchLabelPosition
  startLabel?: string
  endLabel?: string
  checkedIcon?: React.ReactNode
  uncheckedIcon?: React.ReactNode
  color?: SwitchColor
}

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  SwitchProps
>(({ className, size, label, labelPosition = 'end', startLabel, endLabel, checkedIcon, uncheckedIcon, color = 'default', disabled, id, ...props }, ref) => {
  const fieldContext = useFieldContext()
  const resolvedSize = size || 'default'
  const resolvedDisabled = disabled ?? fieldContext?.disabled
  const generatedId = React.useId()
  // With its own label the switch is one item of a group: keep a unique id. Only a
  // bare switch labelled by FieldLabel takes the Field id.
  const hasOwnLabel = Boolean(label || startLabel || endLabel)
  const switchId = id ?? (hasOwnLabel ? generatedId : fieldContext?.id ?? generatedId)
  useFieldControl(hasOwnLabel ? 'group' : 'single', Boolean(fieldContext) && (hasOwnLabel || !id))

  const switchEl = (
    <SwitchPrimitive.Root
      ref={ref}
      id={switchId}
      // A single switch in a required Field announces it (the Field's mark is hidden
      // from assistive technology then). Passed only when set, so <Switch required> keeps Radix's value.
      {...(!hasOwnLabel && !id && fieldContext?.required ? { 'aria-required': true } : {})}
      disabled={resolvedDisabled}
      className={cn(switchVariants({ size }), checkedTrackColors[color], className)}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          'group/thumb pointer-events-none flex items-center justify-center rounded-full shadow-sm ring-0',
          color === 'default' ? 'bg-background' : 'bg-primary-foreground',
          'transition-transform duration-normal ease-out',
          'data-[state=unchecked]:translate-x-0',
          thumbSizes[resolvedSize],
          thumbTranslate[resolvedSize]
        )}
      >
        {(checkedIcon || uncheckedIcon) && resolvedSize !== 'sm' && (
          <>
            {checkedIcon && (
              <span className={cn(
                iconSizes[resolvedSize],
                checkedIconColors[color],
                'hidden group-data-[state=checked]/thumb:block',
              )}>
                {checkedIcon}
              </span>
            )}
            {uncheckedIcon && (
              <span className={cn(
                iconSizes[resolvedSize],
                'text-text-muted',
                'hidden group-data-[state=unchecked]/thumb:block',
              )}>
                {uncheckedIcon}
              </span>
            )}
          </>
        )}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  )

  const labelClassName = cn(
    labelSizes[resolvedSize],
    'text-text-muted cursor-pointer select-none transition-colors duration-micro',
    'group-hover/switch:text-foreground',
    resolvedDisabled && 'opacity-50 cursor-not-allowed'
  )

  // Sides mode: startLabel / endLabel
  if (startLabel || endLabel) {
    return (
      <div className={cn('group/switch flex items-center', gapSizes[resolvedSize])}>
        {startLabel && (
          <label htmlFor={switchId} className={labelClassName}>
            {startLabel}
          </label>
        )}
        <div className="flex items-center">
          {switchEl}
        </div>
        {endLabel && (
          <label htmlFor={switchId} className={labelClassName}>
            {endLabel}
          </label>
        )}
      </div>
    )
  }

  if (!label) return switchEl

  const isVertical = labelPosition === 'top' || labelPosition === 'bottom'
  const isReversed = labelPosition === 'start' || labelPosition === 'top'

  return (
    <div className={cn(
      'group/switch flex',
      isVertical ? 'flex-col items-start gap-1.5' : 'items-center',
      isReversed && (isVertical ? 'flex-col-reverse' : 'flex-row-reverse'),
      !isVertical && gapSizes[resolvedSize],
    )}>
      <div className="flex items-center">
        {switchEl}
      </div>
      <label htmlFor={switchId} className={labelClassName}>
        {label}
      </label>
    </div>
  )
})
Switch.displayName = 'Switch'

export { Switch, switchVariants }
`,
      type: "ui"
    }]
  },
  "table": {
    name: "table",
    dependencies: [],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "table.tsx",
      content: `'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Size variants for table density
type TableSize = 'sm' | 'default' | 'lg'

// Visual style variants
type TableVariant = 'default' | 'bordered' | 'striped'

// Root context \u2014 set at Root, consumed by children
const TableContext = React.createContext<{
  size: TableSize
  variant: TableVariant
  stickyHeader: boolean
}>({ size: 'default', variant: 'default', stickyHeader: false })

// Cell padding per size
const cellPaddingMap: Record<TableSize, string> = {
  sm: 'px-3 py-2 text-sm',
  default: 'px-4 py-3 text-sm',
  lg: 'px-6 py-4 text-base',
}

// Head cell padding per size
const headPaddingMap: Record<TableSize, string> = {
  sm: 'px-3 py-2 text-xs',
  default: 'px-4 py-3 text-xs',
  lg: 'px-6 py-3.5 text-sm',
}

// Checkbox column padding override per size (right padding removed \u2014 next column's left padding handles the gap)
const checkboxPaddingMap: Record<TableSize, string> = {
  sm: '[&:has([role=checkbox])]:pl-1 [&:has([role=checkbox])]:pr-0',
  default: '[&:has([role=checkbox])]:pl-2 [&:has([role=checkbox])]:pr-0',
  lg: '[&:has([role=checkbox])]:pl-3 [&:has([role=checkbox])]:pr-0',
}

const tableVariants = cva(
  'w-full caption-bottom text-sm',
  {
    variants: {
      variant: {
        default: '',
        bordered: 'border border-border',
        striped: '',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

// \u2500\u2500\u2500 Root \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export interface TableProps
  extends React.HTMLAttributes<HTMLTableElement>,
    VariantProps<typeof tableVariants> {
  /** Table density */
  size?: TableSize
  /** Visual style */
  variant?: TableVariant
  /** Sticky header when scrolling */
  stickyHeader?: boolean
  /** Additional className for the scroll wrapper (e.g. max-h-[400px]) */
  wrapperClassName?: string
}

const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, size = 'default', variant = 'default', stickyHeader = false, wrapperClassName, ...props }, ref) => (
    <TableContext.Provider value={{ size, variant, stickyHeader }}>
      <div className={cn('relative w-full overflow-auto', wrapperClassName)}>
        <table
          ref={ref}
          className={cn(tableVariants({ variant }), className)}
          {...props}
        />
      </div>
    </TableContext.Provider>
  )
)
Table.displayName = 'Table'

// \u2500\u2500\u2500 Header \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => {
  const { stickyHeader } = React.useContext(TableContext)
  return (
    <thead
      ref={ref}
      className={cn(
        '[&_tr]:border-b [&_tr]:border-border',
        stickyHeader && 'sticky top-0 z-10 bg-background',
        className
      )}
      {...props}
    />
  )
})
TableHeader.displayName = 'TableHeader'

// \u2500\u2500\u2500 Body \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => {
  const { variant } = React.useContext(TableContext)
  return (
    <tbody
      ref={ref}
      className={cn(
        '[&_tr:last-child]:border-b-0',
        variant === 'striped' && '[&_tr:nth-child(even)]:bg-background-muted',
        className
      )}
      {...props}
    />
  )
})
TableBody.displayName = 'TableBody'

// \u2500\u2500\u2500 Footer \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn(
      'border-t border-border bg-background-muted/50 font-normal [&>tr]:last:border-b-0',
      className
    )}
    {...props}
  />
))
TableFooter.displayName = 'TableFooter'

// \u2500\u2500\u2500 Row \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  /** Enable hover highlight */
  interactive?: boolean
  /** Selected state background */
  selected?: boolean
}

const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ className, interactive = false, selected = false, ...props }, ref) => (
    <tr
      ref={ref}
      data-selected={selected || undefined}
      className={cn(
        'border-b border-border transition-colors duration-fast',
        interactive && 'hover:bg-background-muted/50 cursor-pointer',
        className
      )}
      {...props}
    />
  )
)
TableRow.displayName = 'TableRow'

// \u2500\u2500\u2500 Head Cell \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
type SortDirection = 'asc' | 'desc' | null

// Default sort icons
const defaultSortIcons = {
  asc: (
    <svg className="icon-xs" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
    </svg>
  ),
  desc: (
    <svg className="icon-xs" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  ),
  default: (
    <svg className="icon-xs" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
    </svg>
  ),
}

export interface SortIconSet {
  /** Icon for ascending state */
  asc?: React.ReactNode
  /** Icon for descending state */
  desc?: React.ReactNode
  /** Icon for unsorted (default) state */
  default?: React.ReactNode
}

export interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  /** Text alignment */
  align?: 'left' | 'center' | 'right'
  /** Enable sort indicator */
  sortable?: boolean
  /** Current sort direction */
  sortDirection?: SortDirection
  /** Sort click handler */
  onSort?: () => void
  /** Custom sort icons (overrides built-in icons) */
  sortIcon?: SortIconSet
}

const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  ({ className, align = 'left', sortable = false, sortDirection = null, onSort, sortIcon, children, ...props }, ref) => {
    const { size } = React.useContext(TableContext)
    const icons = { ...defaultSortIcons, ...sortIcon }

    const content = sortable ? (
      <button
        type="button"
        className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors duration-fast group"
        onClick={onSort}
      >
        {children}
        <span className={cn(
          'shrink-0 transition-colors duration-fast',
          sortDirection ? 'text-foreground' : 'text-text-muted'
        )}>
          {sortDirection === 'asc' ? icons.asc
            : sortDirection === 'desc' ? icons.desc
            : icons.default}
        </span>
      </button>
    ) : children

    return (
      <th
        ref={ref}
        className={cn(
          'text-left align-middle font-semibold text-text-muted whitespace-nowrap',
          headPaddingMap[size],
          checkboxPaddingMap[size],
          align === 'center' && 'text-center',
          align === 'right' && 'text-right',
          sortable && 'select-none',
          className
        )}
        aria-sort={sortDirection === 'asc' ? 'ascending' : sortDirection === 'desc' ? 'descending' : undefined}
        {...props}
      >
        {content}
      </th>
    )
  }
)
TableHead.displayName = 'TableHead'

// \u2500\u2500\u2500 Data Cell \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  /** Text alignment */
  align?: 'left' | 'center' | 'right'
}

const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, align = 'left', ...props }, ref) => {
    const { size } = React.useContext(TableContext)
    return (
      <td
        ref={ref}
        className={cn(
          'text-foreground align-middle',
          cellPaddingMap[size],
          checkboxPaddingMap[size],
          align === 'center' && 'text-center',
          align === 'right' && 'text-right',
          className
        )}
        {...props}
      />
    )
  }
)
TableCell.displayName = 'TableCell'

// \u2500\u2500\u2500 Caption \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn('mt-4 text-sm text-text-muted', className)}
    {...props}
  />
))
TableCaption.displayName = 'TableCaption'

export type { TableSize, TableVariant, SortDirection }

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
}
`,
      type: "ui"
    }]
  },
  "tabs": {
    name: "tabs",
    dependencies: ["@radix-ui/react-tabs"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "tabs.tsx",
      content: `'use client'

import * as React from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Context to pass style props from TabsList to TabsTrigger
type TabsStyleContextValue = {
  variant?: 'line' | 'enclosed' | 'pill'
  size?: 'sm' | 'md' | 'default' | 'lg'
  fitted?: boolean
  color?: 'default' | 'primary'
  radius?: 'none' | 'sm' | 'base' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'
}
const TabsStyleContext = React.createContext<TabsStyleContextValue>({})
const useTabsStyleContext = () => React.useContext(TabsStyleContext)

// \u2500\u2500\u2500 TabsList \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const tabsListVariants = cva(
  'inline-flex items-center text-text-subtle',
  {
    variants: {
      variant: {
        line: 'border-b border-border bg-transparent gap-0',
        enclosed: 'border-b border-border bg-transparent gap-0',
        pill: 'bg-background-muted p-1 gap-1',
      },
      fitted: {
        true: 'w-full',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'line',
      fitted: false,
    },
  }
)

export interface TabsListProps
  extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>,
    VariantProps<typeof tabsListVariants> {
  size?: 'sm' | 'md' | 'default' | 'lg'
  /** Indicator color for line variant */
  color?: 'default' | 'primary'
  /** Top border-radius for enclosed variant, container radius for pill variant */
  radius?: 'none' | 'sm' | 'base' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'
}

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  TabsListProps
>(({ className, variant, size, fitted, color, radius, ...props }, ref) => {
  const resolvedVariant = variant || 'line'
  return (
    <TabsStyleContext.Provider value={{ variant: resolvedVariant, size: size || 'default', fitted: fitted ?? false, color: color || 'default', radius: radius || 'md' }}>
      <TabsPrimitive.List
        ref={ref}
        className={cn(
          tabsListVariants({ variant, fitted }),
          resolvedVariant === 'pill' && pillListRadiusClasses[radius || 'md'],
          className
        )}
        {...props}
      />
    </TabsStyleContext.Provider>
  )
})
TabsList.displayName = 'TabsList'

// \u2500\u2500\u2500 TabsTrigger \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const tabsTriggerVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap',
    'transition-all duration-micro ease-out cursor-pointer',
    // Keyboard-only focus ring: see pointer tracking in TabsTrigger
    '[&:focus-visible:not([data-pointer-focus])]:focus-ring',
    'disabled:pointer-events-none disabled:text-text-subtle disabled:opacity-50',
  ].join(' '),
  {
    variants: {
      variant: {
        line: [
          'border-b-2 border-transparent -mb-px',
          'hover:text-foreground hover:border-border',
          'data-[state=active]:text-foreground data-[state=active]:font-semibold',
        ].join(' '),
        enclosed: [
          'border border-transparent -mb-px',
          'hover:text-foreground',
          'data-[state=active]:text-foreground data-[state=active]:font-semibold data-[state=active]:bg-background',
          'data-[state=active]:border-border data-[state=active]:border-b-background',
        ].join(' '),
        pill: [
          'hover:text-foreground',
          'data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:font-semibold data-[state=active]:shadow-sm',
        ].join(' '),
      },
      size: {
        sm: 'h-8 text-sm',       // 32px, 13px
        md: 'h-9 text-sm',       // 36px, 13px
        default: 'h-10 text-md', // 40px, 14px
        lg: 'h-12 text-base',    // 48px, 16px
      },
      fitted: {
        true: 'flex-1',
        false: '',
      },
    },
    compoundVariants: [
      // Padding per variant \xD7 size
      { variant: 'line', size: 'sm', className: 'px-3' },
      { variant: 'line', size: 'md', className: 'px-3.5' },
      { variant: 'line', size: 'default', className: 'px-4' },
      { variant: 'line', size: 'lg', className: 'px-6' },
      { variant: 'enclosed', size: 'sm', className: 'px-3' },
      { variant: 'enclosed', size: 'md', className: 'px-3.5' },
      { variant: 'enclosed', size: 'default', className: 'px-4' },
      { variant: 'enclosed', size: 'lg', className: 'px-6' },
      // Pill: reduced height + Segmented-matching font/padding
      { variant: 'pill', size: 'sm', className: 'h-6 text-xs px-3.5' },
      { variant: 'pill', size: 'md', className: 'h-7 text-sm px-3.5' },
      { variant: 'pill', size: 'default', className: 'h-8 text-sm px-4' },
      { variant: 'pill', size: 'lg', className: 'h-10 text-md px-6' },
    ],
    defaultVariants: {
      variant: 'line',
      size: 'default',
      fitted: false,
    },
  }
)

// Icon size mapping for tabs (same as Button icon+text pattern)
const triggerIconSizeClasses = {
  sm: '[&>svg]:icon-xs',      // 14px
  md: '[&>svg]:icon-sm',      // 16px
  default: '[&>svg]:icon-sm', // 16px
  lg: '[&>svg]:icon-sm',      // 16px
} as const

export interface TabsTriggerProps
  extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>,
    Omit<VariantProps<typeof tabsTriggerVariants>, 'variant' | 'size' | 'fitted'> {}

// Line variant: active indicator color
const lineColorClasses = {
  default: 'data-[state=active]:border-foreground',
  primary: 'data-[state=active]:border-primary',
} as const

// Enclosed variant: top border-radius
const enclosedRadiusClasses = {
  none: 'rounded-t-none',
  sm: 'rounded-t-sm',
  base: 'rounded-t',
  md: 'rounded-t-md',
  lg: 'rounded-t-lg',
  xl: 'rounded-t-xl',
} as const

// Pill variant: container radius (applied to TabsList, matches Segmented scale)
const pillListRadiusClasses = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  base: 'rounded',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  '3xl': 'rounded-3xl',
  full: 'rounded-full',
} as const

// Pill variant: item radius (one step smaller than container, matches Segmented item scale)
const pillItemRadiusClasses = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  base: 'rounded',
  md: 'rounded-md',
  lg: 'rounded-md',
  xl: 'rounded-lg',
  '2xl': 'rounded-xl',
  '3xl': 'rounded-2xl',
  full: 'rounded-full',
} as const

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  TabsTriggerProps
>(({ className, children, onPointerDown, onKeyDown, onBlur, ...props }, ref) => {
  const { variant, size, fitted, color, radius } = useTabsStyleContext()
  const resolvedSize = size || 'default'
  // Radix Tabs 1.2+ calls focus() on mouse down, so :focus-visible matches after any
  // earlier keyboard input. Mark pointer-initiated focus to keep the ring keyboard-only.
  const [pointerFocus, setPointerFocus] = React.useState(false)

  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(
        tabsTriggerVariants({ variant, size: resolvedSize, fitted }),
        triggerIconSizeClasses[resolvedSize],
        variant === 'line' && lineColorClasses[color || 'default'],
        variant === 'enclosed' && enclosedRadiusClasses[(radius || 'md') as keyof typeof enclosedRadiusClasses],
        variant === 'pill' && pillItemRadiusClasses[radius || 'md'],
        className
      )}
      data-pointer-focus={pointerFocus ? '' : undefined}
      onPointerDown={(event) => {
        setPointerFocus(true)
        onPointerDown?.(event)
      }}
      onKeyDown={(event) => {
        setPointerFocus(false)
        onKeyDown?.(event)
      }}
      onBlur={(event) => {
        setPointerFocus(false)
        onBlur?.(event)
      }}
      {...props}
    >
      {children}
    </TabsPrimitive.Trigger>
  )
})
TabsTrigger.displayName = 'TabsTrigger'

// \u2500\u2500\u2500 TabsContent \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

export interface TabsContentProps
  extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content> {}

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  TabsContentProps
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      'mt-4 focus-visible:focus-ring',
      className
    )}
    {...props}
  />
))
TabsContent.displayName = 'TabsContent'

// \u2500\u2500\u2500 Tabs (Root) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

const Tabs = TabsPrimitive.Root

export {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  tabsListVariants,
  tabsTriggerVariants,
}
`,
      type: "ui"
    }]
  },
  "textarea": {
    name: "textarea",
    dependencies: [],
    registryDependencies: ["field"],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "textarea.tsx",
      content: `'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { useFieldContext, useFieldControl } from './field'

const textareaVariants = cva(
  [
    'flex w-full bg-background text-foreground placeholder:text-foreground/30',
    'border transition-colors duration-micro outline-transparent',
    'focus:[outline:2px_solid_transparent]',
    'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-background-muted',
  ].join(' '),
  {
    variants: {
      variant: {
        default: 'border-border hover:border-border-strong',
        filled: 'border-transparent bg-background-muted',
      },
      focusRing: {
        true: '',
        false: '',
      },
      size: {
        compact: 'px-3 py-2 text-md',   // 12px padding / 14px font - compact spaces
        default: 'px-4 py-3 text-base', // 16px padding / 16px font - standard
      },
      radius: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        base: 'rounded',
        default: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        '3xl': 'rounded-3xl',
        full: 'rounded-3xl', // rounded-full looks unnatural on textarea, using 3xl instead
      },
      resize: {
        none: 'resize-none',
        vertical: 'resize-y',
        horizontal: 'resize-x',
        both: 'resize',
      },
      state: {
        default: '',
        error: 'border-error hover:border-error focus:border-error shadow-[0_0_0_2px_var(--color-focus-ring-error)]',
      },
    },
    compoundVariants: [
      // focusRing: true \u2192 show custom focus ring
      { focusRing: true, className: 'focus-visible:shadow-[0_0_0_2px_var(--color-focus-ring)]' },
      // focusRing: false \u2192 keep same state as hover
      { variant: 'default', focusRing: false, className: 'focus:border-border-strong' },
      // filled + error
      {
        variant: 'filled',
        state: 'error',
        className: 'border-transparent hover:border-transparent focus:border-transparent bg-[var(--color-error-bg)] hover:bg-[var(--color-error-bg)] focus:bg-[var(--color-error-bg)] shadow-none',
      },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
      radius: 'default',
      resize: 'vertical',
      state: 'default',
      focusRing: false,
    },
  }
)

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>,
    VariantProps<typeof textareaVariants> {
  error?: boolean
  focusRing?: boolean
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, variant, size, radius, resize, state, error, focusRing, id, rows = 4, onPointerDown, onFocus, onBlur, ...props }, ref) => {
    const fieldContext = useFieldContext()
    const resolvedError = error ?? fieldContext?.error
    const resolvedState = resolvedError ? 'error' : state
    const textareaId = id ?? fieldContext?.id
    useFieldControl('single', Boolean(fieldContext) && !id)
    const isDisabled = props.disabled ?? fieldContext?.disabled

    // Keyboard focus detection (when focusRing: false, auto-show ring on Tab navigation)
    const pointerRef = React.useRef(false)
    const windowBlurredRef = React.useRef(false)
    const [keyboardFocus, setKeyboardFocus] = React.useState(false)

    // Track window blur/focus to distinguish Tab navigation from window re-activation
    React.useEffect(() => {
      const onBlur = () => { windowBlurredRef.current = true }
      const onFocus = () => { requestAnimationFrame(() => { windowBlurredRef.current = false }) }
      window.addEventListener('blur', onBlur)
      window.addEventListener('focus', onFocus)
      return () => { window.removeEventListener('blur', onBlur); window.removeEventListener('focus', onFocus) }
    }, [])

    const handlePointerDown = React.useCallback((e: React.PointerEvent<HTMLTextAreaElement>) => {
      pointerRef.current = true
      onPointerDown?.(e)
    }, [onPointerDown])

    const handleFocus = React.useCallback((e: React.FocusEvent<HTMLTextAreaElement>) => {
      if (!pointerRef.current && !focusRing && !windowBlurredRef.current) {
        setKeyboardFocus(true)
      }
      pointerRef.current = false
      onFocus?.(e)
    }, [focusRing, onFocus])

    const handleBlur = React.useCallback((e: React.FocusEvent<HTMLTextAreaElement>) => {
      setKeyboardFocus(false)
      pointerRef.current = false
      onBlur?.(e)
    }, [onBlur])

    // Build aria-describedby from context
    const ariaDescribedBy = fieldContext
      ? [
          resolvedError ? \`\${fieldContext.id}-error\` : null,
        ]
          .filter(Boolean)
          .join(' ') || undefined
      : undefined

    return (
      <textarea
        id={textareaId}
        rows={rows}
        className={cn(
          textareaVariants({ variant, size, radius, resize, state: resolvedState, focusRing }),
          keyboardFocus && 'shadow-[0_0_0_2px_var(--color-focus-ring)]',
          className
        )}
        aria-invalid={resolvedError || undefined}
        // Same condition as the 'single' registration: with its own id this input is not the
        // one FieldLabel points at, so the label's * stays readable instead.
        aria-required={(!id && fieldContext?.required) || undefined}
        aria-describedby={ariaDescribedBy}
        disabled={isDisabled}
        ref={ref}
        onPointerDown={handlePointerDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...props}
      />
    )
  }
)
Textarea.displayName = 'Textarea'

export { Textarea, textareaVariants }
`,
      type: "ui"
    }]
  },
  "toast": {
    name: "toast",
    dependencies: [],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "toast.tsx",
      content: `'use client'

import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// \u2500\u2500\u2500 Built-in status icons (shared with Alert \u2014 no external dependency) \u2500\u2500\u2500\u2500\u2500\u2500
// All icons: Lucide-compatible 24\xD724 viewBox, strokeWidth=2, rounded caps/joins
const InfoIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
)

const SuccessIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)

const WarningIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </svg>
)

const ErrorIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8v5" />
    <path d="M12 16h.01" />
  </svg>
)

const DefaultCloseIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
)

const LoadingIcon = ({ className }: { className?: string }) => (
  <svg className={cn('animate-spin', className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" strokeLinecap="round" />
  </svg>
)

// \u2500\u2500\u2500 Status icon mapping \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const STATUS_ICONS: Record<ToastType, React.FC<{ className?: string }>> = {
  default: InfoIcon,
  success: SuccessIcon,
  warning: WarningIcon,
  error: ErrorIcon,
  info: InfoIcon,
  loading: LoadingIcon,
}

// \u2500\u2500\u2500 Color \xD7 Type class mapping \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const colorMap: Record<ToastType, string> = {
  default: 'bg-background-paper text-foreground border-border shadow-lg',
  success: 'bg-success-tint text-text-success border-success/20 shadow-lg',
  error: 'bg-error-tint text-text-error border-error/20 shadow-lg',
  warning: 'bg-warning-tint text-text-warning border-warning/20 shadow-lg',
  info: 'bg-info-tint text-text-info border-info/20 shadow-lg',
  loading: 'bg-background-paper text-foreground border-border shadow-lg',
}

const richColorMap: Record<ToastType, string> = {
  default: 'bg-foreground text-background border-transparent shadow-lg',
  success: 'bg-success text-success-foreground border-transparent shadow-lg',
  error: 'bg-error text-error-foreground border-transparent shadow-lg',
  warning: 'bg-warning text-warning-foreground border-transparent shadow-lg',
  info: 'bg-info text-info-foreground border-transparent shadow-lg',
  loading: 'bg-foreground text-background border-transparent shadow-lg',
}

// \u2500\u2500\u2500 Constants (JS cannot read CSS variables at runtime) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const TOAST_EXIT_DURATION = 200    // --duration-normal (200ms)
const TOAST_MIN_RESUME_MS = 500    // --duration-slowest (500ms) \u2014 minimum time after hover resume
const TOAST_WIDTH = 360            // fixed toast width \u2014 smallest mobile viewport baseline
const TOAST_VIEWPORT_MARGIN = 48   // 2 \xD7 offset default (24px) \u2014 viewport safe area
const TOAST_STACK_OFFSET = 8       // --spacing-2 (8px) \u2014 vertical gap between stacked toasts
const TOAST_STACK_SCALE_STEP = 0.05  // scale reduction per stack level (0.95, 0.90, ...)
const TOAST_STACK_OPACITY_STEP = 0.15 // opacity reduction per stack level (0.85, 0.70, ...)
const TOAST_STACK_VISIBLE_LAYERS = 3  // max visible stacked layers before hidden

// \u2500\u2500\u2500 Toast variants (CVA) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const toastVariants = cva(
  'group pointer-events-auto relative flex items-center gap-2.5 border w-full overflow-hidden transition-all',
  {
    variants: {
      size: {
        sm: 'p-3 text-sm rounded-md',
        default: 'p-4 text-md rounded-lg',
        lg: 'p-5 text-md rounded-lg',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
)

// \u2500\u2500\u2500 Types \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export type ToastType = 'default' | 'success' | 'error' | 'warning' | 'info' | 'loading'
export type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'
export type ToastSize = 'sm' | 'default' | 'lg'

export interface ToastAction {
  label: string
  onClick: () => void
}

export interface ToastData {
  id: string
  type: ToastType
  message: React.ReactNode
  description?: React.ReactNode
  duration?: number
  dismissible?: boolean
  closeButton?: boolean
  icon?: React.ReactNode
  action?: ToastAction
  cancel?: ToastAction
  onDismiss?: (toast: ToastData) => void
  onAutoClose?: (toast: ToastData) => void
  className?: string
  /** Promise state \u2014 managed internally */
  _promiseState?: 'loading' | 'success' | 'error'
}

// \u2500\u2500\u2500 Global toast store \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
type ToastListener = () => void

interface ToastStore {
  toasts: ToastData[]
  listeners: Set<ToastListener>
  addToast: (toast: ToastData) => void
  removeToast: (id: string) => void
  updateToast: (id: string, updates: Partial<ToastData>) => void
  removeAll: () => void
  subscribe: (listener: ToastListener) => () => void
}

function createToastStore(): ToastStore {
  const store: ToastStore = {
    toasts: [],
    listeners: new Set(),
    addToast(toast) {
      store.toasts = [toast, ...store.toasts]
      store.listeners.forEach((l) => l())
    },
    removeToast(id) {
      store.toasts = store.toasts.filter((t) => t.id !== id)
      store.listeners.forEach((l) => l())
    },
    updateToast(id, updates) {
      store.toasts = store.toasts.map((t) => (t.id === id ? { ...t, ...updates } : t))
      store.listeners.forEach((l) => l())
    },
    removeAll() {
      store.toasts = []
      store.listeners.forEach((l) => l())
    },
    subscribe(listener) {
      store.listeners.add(listener)
      return () => { store.listeners.delete(listener) }
    },
  }
  return store
}

const globalStore = createToastStore()

function useToastStore() {
  const [, forceUpdate] = React.useState(0)
  React.useEffect(() => {
    return globalStore.subscribe(() => forceUpdate((n) => n + 1))
  }, [])
  return globalStore.toasts
}

// \u2500\u2500\u2500 Toast ID generator \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
let toastCounter = 0
function genId() {
  toastCounter += 1
  return \`toast-\${toastCounter}-\${Date.now()}\`
}

// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
// Imperative API: toast()
// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550

interface ToastOptions {
  id?: string
  description?: React.ReactNode
  duration?: number
  dismissible?: boolean
  closeButton?: boolean
  icon?: React.ReactNode
  action?: ToastAction
  cancel?: ToastAction
  onDismiss?: (toast: ToastData) => void
  onAutoClose?: (toast: ToastData) => void
  className?: string
}

interface PromiseOptions<T> {
  loading: React.ReactNode
  success: React.ReactNode | ((data: T) => React.ReactNode)
  error: React.ReactNode | ((err: unknown) => React.ReactNode)
  finally?: () => void
  description?: {
    loading?: React.ReactNode
    success?: React.ReactNode | ((data: T) => React.ReactNode)
    error?: React.ReactNode | ((err: unknown) => React.ReactNode)
  }
}

function createToast(message: React.ReactNode, type: ToastType, opts?: ToastOptions): string {
  const id = opts?.id ?? genId()

  // If updating existing toast, just update
  const existing = globalStore.toasts.find((t) => t.id === id)
  if (existing) {
    globalStore.updateToast(id, { message, type, ...opts })
    return id
  }

  globalStore.addToast({
    id,
    type,
    message,
    description: opts?.description,
    duration: opts?.duration,
    dismissible: opts?.dismissible,
    closeButton: opts?.closeButton,
    icon: opts?.icon,
    action: opts?.action,
    cancel: opts?.cancel,
    onDismiss: opts?.onDismiss,
    onAutoClose: opts?.onAutoClose,
    className: opts?.className,
  })
  return id
}

function toast(message: React.ReactNode, opts?: ToastOptions): string {
  return createToast(message, 'default', opts)
}

toast.success = (message: React.ReactNode, opts?: ToastOptions) =>
  createToast(message, 'success', opts)

toast.error = (message: React.ReactNode, opts?: ToastOptions) =>
  createToast(message, 'error', opts)

toast.warning = (message: React.ReactNode, opts?: ToastOptions) =>
  createToast(message, 'warning', opts)

toast.info = (message: React.ReactNode, opts?: ToastOptions) =>
  createToast(message, 'info', opts)

toast.loading = (message: React.ReactNode, opts?: ToastOptions) =>
  createToast(message, 'loading', { ...opts, duration: 0 })

toast.promise = <T,>(
  promise: Promise<T>,
  opts: PromiseOptions<T>,
  toastOpts?: ToastOptions
): Promise<T> => {
  const id = createToast(opts.loading, 'loading', {
    ...toastOpts,
    duration: 0,
  })

  promise
    .then((data) => {
      const msg = typeof opts.success === 'function' ? opts.success(data) : opts.success
      const desc = typeof opts.description?.success === 'function'
        ? opts.description.success(data)
        : opts.description?.success
      globalStore.updateToast(id, {
        type: 'success',
        message: msg,
        description: desc,
        duration: toastOpts?.duration,
        _promiseState: 'success',
      })
    })
    .catch((err) => {
      const msg = typeof opts.error === 'function' ? opts.error(err) : opts.error
      const desc = typeof opts.description?.error === 'function'
        ? opts.description.error(err)
        : opts.description?.error
      globalStore.updateToast(id, {
        type: 'error',
        message: msg,
        description: desc,
        duration: toastOpts?.duration,
        _promiseState: 'error',
      })
    })
    .finally(() => {
      opts.finally?.()
    })

  return promise
}

toast.dismiss = (id?: string) => {
  if (id) {
    globalStore.removeToast(id)
  } else {
    globalStore.removeAll()
  }
}

toast.custom = (render: (t: ToastData) => React.ReactNode, opts?: ToastOptions): string => {
  const id = opts?.id ?? genId()
  globalStore.addToast({
    id,
    type: 'default',
    message: render as unknown as React.ReactNode,
    duration: opts?.duration,
    dismissible: opts?.dismissible,
    className: opts?.className,
    onDismiss: opts?.onDismiss,
    onAutoClose: opts?.onAutoClose,
    _promiseState: undefined,
  })
  return id
}

// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
// ToastItem \u2014 individual toast renderer
// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550

interface ToastItemProps {
  data: ToastData
  position: ToastPosition
  size: ToastSize
  closeButton: boolean
  closeLabel: string
  richColors: boolean
  defaultDuration: number
  onRemove: (id: string) => void
}

const ToastItem = React.memo(function ToastItem({
  data,
  position,
  size,
  closeButton: globalCloseButton,
  closeLabel,
  richColors,
  defaultDuration,
  onRemove,
}: ToastItemProps) {
  const [isExiting, setIsExiting] = React.useState(false)
  const [isEntered, setIsEntered] = React.useState(false)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const remainingRef = React.useRef<number>(0)
  const startTimeRef = React.useRef<number>(0)

  // Enter animation \u2014 play once on mount, then remove class
  React.useEffect(() => {
    const timer = setTimeout(() => setIsEntered(true), TOAST_EXIT_DURATION)
    return () => clearTimeout(timer)
  }, [])

  const showClose = data.closeButton ?? globalCloseButton
  const dismissible = data.dismissible !== false
  const duration = data.type === 'loading' ? 0 : (data.duration ?? defaultDuration)

  // ARIA \u2014 error/warning use assertive, others polite
  const role = data.type === 'error' || data.type === 'warning' ? 'alert' : 'status'
  const ariaLive = data.type === 'error' || data.type === 'warning' ? 'assertive' : 'polite'

  const colors = richColors ? richColorMap[data.type] : colorMap[data.type]
  const StatusIcon = STATUS_ICONS[data.type]

  // Animation classes based on position
  const enterAnim = position.includes('right')
    ? 'animate-toast-slide-in-right'
    : position.includes('left')
      ? 'animate-toast-slide-in-left'
      : position.includes('top')
        ? 'animate-toast-slide-in-top'
        : 'animate-toast-slide-in-bottom'

  const exitAnim = position.includes('right')
    ? 'animate-toast-slide-out-right'
    : position.includes('left')
      ? 'animate-toast-slide-out-left'
      : position.includes('top')
        ? 'animate-toast-slide-out-top'
        : 'animate-toast-slide-out-bottom'

  const handleDismiss = React.useCallback(() => {
    if (!dismissible) return
    setIsExiting(true)
    data.onDismiss?.(data)
    // Wait for exit animation then remove
    setTimeout(() => onRemove(data.id), TOAST_EXIT_DURATION)
  }, [data, dismissible, onRemove])

  const handleAutoClose = React.useCallback(() => {
    setIsExiting(true)
    data.onAutoClose?.(data)
    setTimeout(() => onRemove(data.id), TOAST_EXIT_DURATION)
  }, [data, onRemove])

  // Auto-dismiss timer with pause support
  React.useEffect(() => {
    if (duration <= 0) return

    remainingRef.current = duration
    startTimeRef.current = Date.now()

    timerRef.current = setTimeout(handleAutoClose, duration)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [duration, handleAutoClose])

  // Pause/resume on hover (ref-only \u2014 no state update needed, avoids unnecessary re-renders)
  const handleMouseEnter = React.useCallback(() => {
    if (duration <= 0) return
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      remainingRef.current -= Date.now() - startTimeRef.current
    }
  }, [duration])

  const handleMouseLeave = React.useCallback(() => {
    if (duration <= 0) return
    startTimeRef.current = Date.now()
    timerRef.current = setTimeout(handleAutoClose, Math.max(remainingRef.current, TOAST_MIN_RESUME_MS))
  }, [duration, handleAutoClose])

  // Reset timer when toast updates (promise resolve)
  React.useEffect(() => {
    if (data._promiseState === 'success' || data._promiseState === 'error') {
      const newDuration = data.duration ?? defaultDuration
      if (newDuration > 0) {
        if (timerRef.current) clearTimeout(timerRef.current)
        remainingRef.current = newDuration
        startTimeRef.current = Date.now()
        timerRef.current = setTimeout(handleAutoClose, newDuration)
      }
    }
  }, [data._promiseState, data.duration, defaultDuration, handleAutoClose])

  return (
    <div
      role={role}
      aria-live={ariaLive}
      aria-atomic="true"
      className={cn(
        toastVariants({ size }),
        colors,
        isExiting ? exitAnim : !isEntered ? enterAnim : undefined,
        isExiting && 'pointer-events-none',
        data.className,
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Icon */}
      {data.icon !== undefined ? (
        data.icon && <span className="shrink-0">{data.icon}</span>
      ) : (
        data.type !== 'default' && (
          <span className="shrink-0">
            <StatusIcon className="icon-sm" />
          </span>
        )
      )}

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="font-semibold">{data.message}</div>
        {data.description && (
          <div className={cn('mt-1 opacity-80', size === 'sm' ? 'text-xs' : 'text-sm')}>
            {data.description}
          </div>
        )}
      </div>

      {/* Actions */}
      {(data.action || data.cancel) && (
        <div className="flex items-center gap-1.5 shrink-0">
          {data.cancel && (
            <button
              type="button"
              className="px-2.5 py-1.5 text-xs font-semibold rounded-md opacity-70 hover:opacity-100 transition-opacity"
              onClick={() => {
                data.cancel!.onClick()
                handleDismiss()
              }}
            >
              {data.cancel.label}
            </button>
          )}
          {data.action && (
            <button
              type="button"
              className="px-2.5 py-1.5 text-xs font-semibold rounded-md bg-foreground/5 hover:bg-foreground/15 transition-colors"
              onClick={() => {
                data.action!.onClick()
                handleDismiss()
              }}
            >
              {data.action.label}
            </button>
          )}
        </div>
      )}

      {/* Close button */}
      {showClose && dismissible && (
        <button
          type="button"
          className="shrink-0 rounded-md p-1 opacity-70 hover:opacity-100 transition-opacity focus-visible:focus-ring"
          onClick={handleDismiss}
          aria-label={closeLabel}
        >
          <DefaultCloseIcon className="icon-sm" />
        </button>
      )}

    </div>
  )
})

// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
// Toaster \u2014 renders all toasts
// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550

export interface ToasterProps {
  /** Position on screen */
  position?: ToastPosition
  /** Default auto-dismiss duration in ms (0 = persistent) */
  duration?: number
  /** Max visible toasts */
  visibleToasts?: number
  /** Show close button on all toasts */
  closeButton?: boolean
  /** Accessible label for the close button (screen readers) \u2014 localize per page */
  closeLabel?: string
  /** Use rich (filled) colors for status toasts \u2014 default: true */
  richColors?: boolean
  /** Expand all toasts (no stacking) */
  expand?: boolean
  /** Offset from screen edge in px */
  offset?: number
  /** Gap between toasts in px */
  gap?: number
  /** Toast size */
  size?: ToastSize
  /** Additional className for container */
  className?: string
}

function Toaster({
  position = 'bottom-right',
  duration = 4000,
  visibleToasts = 5,
  closeButton = false,
  closeLabel = 'Close',
  richColors = true,
  expand = false,
  offset = 24,
  gap = 8,
  size = 'default',
  className,
}: ToasterProps) {
  const toasts = useToastStore()
  const [expanded, setExpanded] = React.useState(false)

  const handleRemove = React.useCallback((id: string) => {
    globalStore.removeToast(id)
  }, [])

  const visible = toasts.slice(0, visibleToasts)

  const isTop = position.startsWith('top')
  const isCenter = position.includes('center')
  const isRight = position.includes('right')

  // Position styles
  const positionClasses = cn(
    'fixed z-toast flex flex-col pointer-events-none',
    isTop ? 'top-0' : 'bottom-0',
    isCenter ? 'left-1/2 -translate-x-1/2' : isRight ? 'right-0' : 'left-0',
  )

  return (
    <section
      aria-label="Notifications"
      className={cn(positionClasses, className)}
      style={{
        padding: offset,
        gap,
        width: isCenter ? 'auto' : undefined,
        maxWidth: isCenter ? \`calc(100vw - \${TOAST_VIEWPORT_MARGIN}px)\` : undefined,
      }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      {visible.map((t, index) => {
        const isStacked = !expand && !expanded && index > 0
        return (
          <div
            key={t.id}
            className="transition-[transform,opacity] duration-normal ease-out"
            style={{
              width: TOAST_WIDTH,
              maxWidth: \`calc(100vw - \${TOAST_VIEWPORT_MARGIN}px)\`,
              ...(isStacked
                ? {
                    position: 'absolute' as const,
                    ...(isTop ? { top: offset + index * TOAST_STACK_OFFSET } : { bottom: offset + index * TOAST_STACK_OFFSET }),
                    ...(isCenter
                      ? { left: '50%', transform: \`translateX(-50%) scale(\${1 - index * TOAST_STACK_SCALE_STEP})\` }
                      : isRight
                        ? { right: offset, transform: \`scale(\${1 - index * TOAST_STACK_SCALE_STEP})\` }
                        : { left: offset, transform: \`scale(\${1 - index * TOAST_STACK_SCALE_STEP})\` }),
                    opacity: index < TOAST_STACK_VISIBLE_LAYERS ? 1 - index * TOAST_STACK_OPACITY_STEP : 0,
                    zIndex: visibleToasts - index,
                    pointerEvents: 'none' as const,
                  }
                : { zIndex: visibleToasts - index }),
            }}
          >
            <ToastItem
              data={t}
              position={position}
              size={size}
              closeButton={closeButton}
              closeLabel={closeLabel}
              richColors={richColors}
              defaultDuration={duration}
              onRemove={handleRemove}
            />
          </div>
        )
      })}
    </section>
  )
}
Toaster.displayName = 'Toaster'

// \u2500\u2500\u2500 Exports \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export {
  toast,
  Toaster,
  toastVariants,
}

export type {
  ToastOptions,
  PromiseOptions,
}
`,
      type: "ui"
    }]
  },
  "toggle-group": {
    name: "toggle-group",
    dependencies: ["@radix-ui/react-toggle-group"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "toggle-group.tsx",
      content: `'use client'

import * as React from 'react'
import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const toggleGroupVariants = cva(
  'inline-flex items-center justify-center',
  {
    variants: {
      orientation: {
        horizontal: 'flex-row',
        vertical: 'flex-col',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  }
)

const toggleGroupItemVariants = cva(
  'inline-flex items-center justify-center text-sm text-text-muted transition-all duration-micro focus-visible:focus-ring disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-transparent hover:bg-background-muted hover:text-foreground data-[state=on]:bg-background-muted data-[state=on]:text-foreground',
        outline: 'border border-border bg-transparent hover:bg-background-muted hover:text-foreground data-[state=on]:bg-background-muted data-[state=on]:text-foreground',
      },
      fontWeight: {
        normal: 'font-normal',
        semibold: 'font-semibold',
      },
      size: {
        xs: 'h-7 px-2.5 text-xs gap-1',      // 28px height, 10px paddingX, 12px font
        sm: 'h-8 px-3 text-sm gap-2',        // 32px height, 12px paddingX, 13px font
        md: 'h-9 px-3.5 text-md gap-2',      // 36px height, 14px paddingX, 14px font
        default: 'h-10 px-4 text-md gap-2',  // 40px height, 16px paddingX, 14px font
        lg: 'h-12 px-6 text-base gap-2',     // 48px height, 24px paddingX, 16px font
      },
      radius: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        base: 'rounded',
        default: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        '3xl': 'rounded-3xl',
        full: 'rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      radius: 'default',
      fontWeight: 'normal',
    },
  }
)

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleGroupItemVariants>
>({
  variant: 'default',
  size: 'default',
  radius: 'default',
  fontWeight: 'normal',
})

type ToggleGroupSingleProps = {
  type: 'single'
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

type ToggleGroupMultipleProps = {
  type: 'multiple'
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}

type ToggleGroupBaseProps = Omit<
  React.ComponentPropsWithoutRef<'div'>,
  'defaultValue' | 'dir'
> & {
  disabled?: boolean
  rovingFocus?: boolean
  orientation?: 'horizontal' | 'vertical'
  dir?: 'ltr' | 'rtl'
  loop?: boolean
  children?: React.ReactNode
}

export type ToggleGroupProps = ToggleGroupBaseProps &
  VariantProps<typeof toggleGroupVariants> &
  VariantProps<typeof toggleGroupItemVariants> &
  (ToggleGroupSingleProps | ToggleGroupMultipleProps)

const ToggleGroup = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive.Root>,
  ToggleGroupProps
>(({ className, orientation, variant, size, radius, fontWeight, children, ...props }, ref) => (
  <ToggleGroupPrimitive.Root
    ref={ref}
    className={cn(
      toggleGroupVariants({ orientation }),
      // Attached style for horizontal
      orientation !== 'vertical' && [
        '[&>*:not(:first-child)]:rounded-l-none',
        '[&>*:not(:last-child)]:rounded-r-none',
        '[&>*:not(:first-child)]:-ml-px',
        '[&>*]:relative',
        '[&>*:hover]:z-10',
        '[&>*:focus-visible]:z-10',
        '[&>*:active]:scale-none',
      ],
      // Attached style for vertical
      orientation === 'vertical' && [
        '[&>*:not(:first-child)]:rounded-t-none',
        '[&>*:not(:last-child)]:rounded-b-none',
        '[&>*:not(:first-child)]:-mt-px',
        '[&>*]:relative',
        '[&>*]:w-full',
        '[&>*:hover]:z-10',
        '[&>*:focus-visible]:z-10',
        '[&>*:active]:scale-none',
      ],
      className
    )}
    orientation={orientation}
    {...(props as React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root>)}
  >
    <ToggleGroupContext.Provider value={{ variant, size, radius, fontWeight }}>
      {children}
    </ToggleGroupContext.Provider>
  </ToggleGroupPrimitive.Root>
))
ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName

export interface ToggleGroupItemProps
  extends React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item>,
    Omit<VariantProps<typeof toggleGroupItemVariants>, 'fontWeight'> {
  fontWeight?: 'normal' | 'semibold'
}

// Icon size for toggle group (5-step scale, Icon+Text mode)
// xs~sm: 14px, md~default~lg: 16px
const iconSizeClasses = {
  xs: '[&>svg]:icon-xs',      // 14px
  sm: '[&>svg]:icon-xs',      // 14px
  md: '[&>svg]:icon-sm',      // 16px
  default: '[&>svg]:icon-sm', // 16px
  lg: '[&>svg]:icon-sm',      // 16px
}

const ToggleGroupItem = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive.Item>,
  ToggleGroupItemProps
>(({ className, variant, size, radius, fontWeight, children, ...props }, ref) => {
  const context = React.useContext(ToggleGroupContext)
  const resolvedSize = size || context.size || 'default'

  return (
    <ToggleGroupPrimitive.Item
      ref={ref}
      className={cn(
        toggleGroupItemVariants({
          variant: variant || context.variant,
          size: resolvedSize,
          radius: radius || context.radius,
          fontWeight: fontWeight || context.fontWeight,
        }),
        iconSizeClasses[resolvedSize],
        className
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  )
})
ToggleGroupItem.displayName = ToggleGroupPrimitive.Item.displayName

export { ToggleGroup, ToggleGroupItem, toggleGroupVariants, toggleGroupItemVariants }
`,
      type: "ui"
    }]
  },
  "toggle": {
    name: "toggle",
    dependencies: ["@radix-ui/react-toggle"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "toggle.tsx",
      content: `'use client'

import * as React from 'react'
import * as TogglePrimitive from '@radix-ui/react-toggle'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// Base styles without size (for iconOnly mode)
const toggleBaseStyles = 'inline-flex items-center justify-center text-text-muted transition-all duration-micro focus-visible:focus-ring disabled:pointer-events-none disabled:opacity-50'

const toggleVariants = cva(
  toggleBaseStyles,
  {
    variants: {
      variant: {
        default: 'bg-transparent hover:bg-background-muted hover:text-foreground data-[state=on]:bg-background-muted data-[state=on]:text-foreground',
        outline: 'border border-border bg-transparent hover:bg-background-muted hover:text-foreground data-[state=on]:bg-background-muted data-[state=on]:text-foreground',
        ghost: 'bg-transparent hover:text-foreground data-[state=on]:bg-transparent data-[state=on]:text-foreground',
        'outline-ghost': 'border border-border bg-transparent hover:text-foreground data-[state=on]:bg-transparent data-[state=on]:text-foreground data-[state=on]:border-border',
      },
      fontWeight: {
        normal: 'font-normal',
        semibold: 'font-semibold',
      },
      size: {
        xs: 'h-7 px-2.5 text-xs gap-1',     // 28px height, 10px paddingX, 12px font
        sm: 'h-8 px-3 text-sm gap-2',       // 32px height, 12px paddingX, 13px font
        md: 'h-9 px-3.5 text-md gap-2',     // 36px height, 14px paddingX, 14px font
        default: 'h-10 px-4 text-md gap-2', // 40px height, 16px paddingX, 14px font
        lg: 'h-12 px-6 text-base gap-2',    // 48px height, 24px paddingX, 16px font
      },
      radius: {
        none: 'rounded-none',      // 0px - primitive.borderRadius.none
        sm: 'rounded-sm',          // 2px - primitive.borderRadius.sm
        base: 'rounded',           // 4px - primitive.borderRadius.base
        default: 'rounded-md',     // 6px - primitive.borderRadius.md
        lg: 'rounded-lg',          // 8px - primitive.borderRadius.lg
        xl: 'rounded-xl',          // 12px - primitive.borderRadius.xl
        '2xl': 'rounded-2xl',      // 16px - primitive.borderRadius.2xl
        '3xl': 'rounded-3xl',      // 24px - primitive.borderRadius.3xl
        full: 'rounded-full',      // 9999px - primitive.borderRadius.full
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      radius: 'default',  // 6px - primitive.borderRadius.md (Figma button default)
      fontWeight: 'normal',
    },
  }
)

// iconOnly sizes - square like IconButton (same width and height, no padding)
const iconOnlySizes = {
  xs: 'h-7 w-7',      // 28px \xD7 28px - spacing.7
  sm: 'h-8 w-8',      // 32px \xD7 32px - spacing.8
  md: 'h-9 w-9',      // 36px \xD7 36px - spacing.9
  default: 'h-10 w-10', // 40px \xD7 40px - spacing.10
  lg: 'h-12 w-12',    // 48px \xD7 48px - spacing.12
}

// Radius classes for iconOnly mode
const radiusClasses = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  base: 'rounded',
  default: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  '3xl': 'rounded-3xl',
  full: 'rounded-full',
}

// Variant classes for iconOnly mode
const variantClasses = {
  default: 'bg-transparent hover:bg-background-muted hover:text-foreground data-[state=on]:bg-background-muted data-[state=on]:text-foreground',
  outline: 'border border-border bg-transparent hover:bg-background-muted hover:text-foreground data-[state=on]:bg-background-muted data-[state=on]:text-foreground',
  ghost: 'bg-transparent hover:text-foreground data-[state=on]:bg-transparent data-[state=on]:text-foreground',
  'outline-ghost': 'border border-border bg-transparent hover:text-foreground data-[state=on]:bg-transparent data-[state=on]:text-foreground data-[state=on]:border-border',
}

export interface ToggleProps
  extends React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root>,
    Omit<VariantProps<typeof toggleVariants>, 'fontWeight'> {
  iconOnly?: boolean
  fontWeight?: 'normal' | 'semibold'
  pressEffect?: boolean
}

// Icon size for text+icon mode (5-step scale)
// xs~sm: 14px, md~default~lg: 16px
const iconSizeClasses = {
  xs: '[&>svg]:icon-xs',      // 14px
  sm: '[&>svg]:icon-xs',      // 14px
  md: '[&>svg]:icon-sm',      // 16px
  default: '[&>svg]:icon-sm', // 16px
  lg: '[&>svg]:icon-sm',      // 16px
}

const Toggle = React.forwardRef<
  React.ElementRef<typeof TogglePrimitive.Root>,
  ToggleProps
>(({ className, variant, size, radius, fontWeight, iconOnly, pressEffect, ...props }, ref) => {
  const sizeKey = size || 'default'
  const radiusKey = radius || 'default'
  const variantKey = variant || 'default'
  const fontWeightClass = fontWeight === 'normal' ? 'font-normal' : fontWeight === 'semibold' ? 'font-semibold' : 'font-normal'

  // When iconOnly, build classes manually without padding
  if (iconOnly) {
    // Icon only uses larger icon sizes (like IconButton, 5-step scale)
    // XS: 14px, SM~MD: 16px, Default: 20px, LG: 24px
    const iconOnlyIconSize = {
      xs: '[&>svg]:icon-xs',      // 14px
      sm: '[&>svg]:icon-sm',      // 16px
      md: '[&>svg]:icon-sm',      // 16px
      default: '[&>svg]:icon-md', // 20px
      lg: '[&>svg]:icon-lg',      // 24px
    }[sizeKey]

    return (
      <TogglePrimitive.Root
        ref={ref}
        className={cn(
          toggleBaseStyles,
          pressEffect !== false && 'active:scale-pressed',
          fontWeightClass,
          variantClasses[variantKey],
          iconOnlySizes[sizeKey],
          radiusClasses[radiusKey],
          iconOnlyIconSize,
          className
        )}
        {...props}
      />
    )
  }

  // Normal mode with padding
  return (
    <TogglePrimitive.Root
      ref={ref}
      className={cn(
        toggleVariants({ variant, size, radius, fontWeight }),
        pressEffect !== false && 'active:scale-pressed',
        iconSizeClasses[sizeKey],
        className
      )}
      {...props}
    />
  )
})

Toggle.displayName = TogglePrimitive.Root.displayName

export { Toggle, toggleVariants }
`,
      type: "ui"
    }]
  },
  "tooltip": {
    name: "tooltip",
    dependencies: ["@radix-ui/react-tooltip"],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "tooltip.tsx",
      content: `'use client'

import * as React from 'react'
import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// \u2500\u2500\u2500 Types \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export type TooltipSide = 'top' | 'right' | 'bottom' | 'left'

// \u2500\u2500\u2500 Animation class mapping (static strings for Tailwind scanner) \u2500\u2500
const ANIMATION_CLASSES: Record<TooltipSide, string> = {
  top:    'data-[state=delayed-open]:animate-tooltip-top-enter data-[state=instant-open]:animate-tooltip-top-enter data-[state=closed]:animate-tooltip-top-exit',
  bottom: 'data-[state=delayed-open]:animate-tooltip-bottom-enter data-[state=instant-open]:animate-tooltip-bottom-enter data-[state=closed]:animate-tooltip-bottom-exit',
  left:   'data-[state=delayed-open]:animate-tooltip-left-enter data-[state=instant-open]:animate-tooltip-left-enter data-[state=closed]:animate-tooltip-left-exit',
  right:  'data-[state=delayed-open]:animate-tooltip-right-enter data-[state=instant-open]:animate-tooltip-right-enter data-[state=closed]:animate-tooltip-right-exit',
}

// \u2500\u2500\u2500 Content variants \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const tooltipContentVariants = cva(
  'z-tooltip rounded-lg font-normal select-none max-w-72',
  {
    variants: {
      variant: {
        default: 'bg-foreground text-background shadow-lg',
        inverted: 'bg-background-paper/95 text-foreground border border-border-subtle shadow-lg backdrop-blur-sm',
      },
      size: {
        sm: 'text-xs px-2.5 py-1',
        default: 'text-sm px-3 py-1.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

// \u2500\u2500\u2500 Arrow fill mapping (matches content variant background) \u2500\u2500
const ARROW_FILL: Record<string, string> = {
  default: 'fill-foreground drop-shadow-sm',
  inverted: 'fill-background-paper drop-shadow-sm',
}

// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
// Tooltip
// \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550

// \u2500\u2500\u2500 TooltipProvider \u2014 default delay 200ms (Radix: 700) for every tooltip inside \u2500\u2500
function TooltipProvider({
  delayDuration = 200,
  ...props
}: React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Provider>) {
  return <TooltipPrimitive.Provider delayDuration={delayDuration} {...props} />
}

// \u2500\u2500\u2500 Tooltip (Root) \u2014 Props type \u2500\u2500
export interface TooltipRootProps extends React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Root> {
  /** Delay in ms before tooltip appears. Not set: the TooltipProvider's delayDuration (200 by default) */
  delayDuration?: number
}

// \u2500\u2500\u2500 Tooltip (Root) \u2014 passes delayDuration only when set, so the Provider's value applies otherwise \u2500\u2500
function Tooltip(props: TooltipRootProps) {
  return <TooltipPrimitive.Root {...props} />
}

// \u2500\u2500\u2500 TooltipTrigger \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const TooltipTrigger = TooltipPrimitive.Trigger

// \u2500\u2500\u2500 TooltipPortal \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
const TooltipPortal = TooltipPrimitive.Portal

// \u2500\u2500\u2500 TooltipContent \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export interface TooltipContentProps
  extends React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>,
    VariantProps<typeof tooltipContentVariants> {
  /** Show arrow pointing to trigger */
  showArrow?: boolean
}

const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(({ className, variant = 'default', size, side = 'top', sideOffset = 6, showArrow = true, children, ...props }, ref) => {
  const resolvedSide = side as TooltipSide

  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        ref={ref}
        side={side}
        sideOffset={sideOffset}
        className={cn(
          tooltipContentVariants({ variant, size }),
          ANIMATION_CLASSES[resolvedSide],
          className,
        )}
        {...props}
      >
        {children}
        {showArrow && (
          <TooltipPrimitive.Arrow
            className={ARROW_FILL[variant || 'default']}
            width={10}
            height={5}
          />
        )}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
})
TooltipContent.displayName = 'TooltipContent'

// \u2500\u2500\u2500 TooltipArrow (standalone, for manual placement outside Content) \u2500\u2500
const TooltipArrow = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Arrow>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Arrow>
>(({ className, ...props }, ref) => (
  <TooltipPrimitive.Arrow
    ref={ref}
    className={cn('fill-foreground', className)}
    width={8}
    height={4}
    {...props}
  />
))
TooltipArrow.displayName = 'TooltipArrow'

// \u2500\u2500\u2500 Exports \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
export {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipArrow,
  TooltipPortal,
  TooltipProvider,
  tooltipContentVariants,
}
`,
      type: "ui"
    }]
  },
  "typing-indicator": {
    name: "typing-indicator",
    dependencies: [],
    registryDependencies: [],
    reverseDependencies: [],
    namespace: false,
    description: "",
    files: [{
      path: "typing-indicator.tsx",
      content: `'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// ============================================================================
// Constants
// ============================================================================

/** Dot diameter per size (px) */
const DOT_SIZES = { sm: 4, default: 6, lg: 8 } as const

/** Gap between dots per size (px) */
const DOT_GAP = { sm: 3, default: 4, lg: 5 } as const

/** Animation speed in ms */
const SPEED_MS = { slow: 1600, default: 1100, fast: 700 } as const

/** Number of dots */
const DOT_COUNT = 3

// ============================================================================
// Color mapping
// ============================================================================

const bgColorMap = {
  default: 'bg-foreground',
  primary: 'bg-primary',
  muted:   'bg-text-subtle',
} as const

// ============================================================================
// Variants (CVA)
// ============================================================================

const typingIndicatorVariants = cva(
  'inline-flex items-center',
  {
    variants: {
      size: {
        sm:      'gap-1.5 text-xs',
        default: 'gap-2 text-sm',
        lg:      'gap-2.5 text-base',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
)

// ============================================================================
// Types
// ============================================================================

export interface TypingIndicatorProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof typingIndicatorVariants> {
  /** Animation style */
  variant?: 'dots' | 'cursor'
  /** Indicator color */
  color?: 'default' | 'primary' | 'muted'
  /** Animation speed */
  speed?: 'slow' | 'default' | 'fast'
  /** Accessible label (also shown as visual text when showLabel is true) */
  label?: string
  /** Render label text alongside the indicator */
  showLabel?: boolean
}

// ============================================================================
// Component
// ============================================================================

const TypingIndicator = React.forwardRef<HTMLDivElement, TypingIndicatorProps>(
  (
    {
      className,
      variant = 'dots',
      size,
      color = 'muted',
      speed = 'default',
      label = 'Typing',
      showLabel = false,
      ...props
    },
    ref
  ) => {
    const resolvedSize = size ?? 'default'

    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        aria-label={label}
        className={cn(typingIndicatorVariants({ size }), className)}
        {...props}
      >
        {variant === 'dots' && (
          <DotsIndicator size={resolvedSize} color={color} speed={speed} />
        )}
        {variant === 'cursor' && (
          <CursorIndicator size={resolvedSize} color={color} />
        )}
        {showLabel && (
          <span className="text-text-muted select-none">{label}</span>
        )}
      </div>
    )
  }
)
TypingIndicator.displayName = 'TypingIndicator'

// ============================================================================
// Dots Indicator \u2014 3 staggered bouncing dots (reuses animate-spinner-dot)
// ============================================================================

function DotsIndicator({
  size,
  color,
  speed,
}: {
  size: 'sm' | 'default' | 'lg'
  color: 'default' | 'primary' | 'muted'
  speed: 'slow' | 'default' | 'fast'
}) {
  const dotSize = DOT_SIZES[size]
  const gap = DOT_GAP[size]
  const duration = SPEED_MS[speed]

  return (
    <div className="inline-flex items-center" style={{ gap }}>
      {Array.from({ length: DOT_COUNT }, (_, i) => (
        <div
          key={i}
          className={cn(
            'rounded-full animate-spinner-dot motion-reduce:!animate-none motion-reduce:opacity-60',
            bgColorMap[color]
          )}
          style={{
            width: dotSize,
            height: dotSize,
            animationDuration: \`\${duration}ms\`,
            animationDelay: \`\${i * (duration / DOT_COUNT / 1.5)}ms\`,
          }}
        />
      ))}
    </div>
  )
}

// ============================================================================
// Cursor sizes per component size
// ============================================================================

const CURSOR_SIZE = {
  sm:      { width: 2, height: 14 },
  default: { width: 2.5, height: 20 },
  lg:      { width: 3, height: 26 },
} as const

// ============================================================================
// Cursor Indicator \u2014 blinking cursor (text-cursor style)
// ============================================================================

function CursorIndicator({
  size,
  color,
}: {
  size: 'sm' | 'default' | 'lg'
  color: 'default' | 'primary' | 'muted'
}) {
  const { width, height } = CURSOR_SIZE[size]

  return (
    <div
      aria-hidden="true"
      className={cn(
        'rounded-full animate-typing-cursor motion-reduce:!animate-none motion-reduce:opacity-60',
        bgColorMap[color]
      )}
      style={{ width, height, animationDuration: '1200ms' }}
    />
  )
}

export { TypingIndicator, typingIndicatorVariants }
`,
      type: "ui"
    }]
  }
};
var COMPONENT_ALIASES = {
  // Chart aliases
  "bar-chart": "chart",
  "line-chart": "chart",
  "area-chart": "chart",
  "pie-chart": "chart",
  // Convenience aliases
  "radio": "radio-group",
  "nav": "navigation-menu",
  "dropdown-menu": "dropdown"
};
var INSTALLABLE_COMPONENTS = [
  "accordion",
  "alert",
  "avatar",
  "badge",
  "breadcrumb",
  "button-group",
  "button",
  "card",
  "chart",
  "chat-input",
  "chat-message",
  "checkbox",
  "divider",
  "drawer",
  "dropdown",
  "icon-button",
  "input",
  "metric-card",
  "modal",
  "navigation-menu",
  "pagination",
  "popover",
  "progress",
  "quick-reply",
  "radio-group",
  "segmented",
  "select",
  "skeleton",
  "slider",
  "spinner",
  "switch",
  "table",
  "tabs",
  "textarea",
  "toast",
  "toggle-group",
  "toggle",
  "tooltip",
  "typing-indicator"
];

// cli/src/commands/add.ts
async function add(args) {
  const cwd = process.cwd();
  const projectRoot = findProjectRoot(cwd);
  if (!projectRoot) {
    logger.error("No package.json found.");
    process.exit(1);
  }
  const config = readConfig(projectRoot);
  if (!config) {
    logger.error("No 7onic.json found. Run " + import_picocolors3.default.cyan("npx 7onic init") + " first.");
    process.exit(1);
  }
  const flagAll = args.includes("--all");
  const flagOverwrite = args.includes("--overwrite");
  const flagYes = args.includes("--yes") || args.includes("-y");
  const componentArgs = args.filter((a) => !a.startsWith("-"));
  if (!flagAll && componentArgs.length === 0) {
    logger.error("No components specified. Usage: " + import_picocolors3.default.cyan("npx 7onic add <component...>"));
    logger.info("Available: " + INSTALLABLE_COMPONENTS.join(", "));
    process.exit(1);
  }
  let requestedNames;
  if (flagAll) {
    requestedNames = [...INSTALLABLE_COMPONENTS];
  } else {
    requestedNames = [];
    for (const arg of componentArgs) {
      const resolved = COMPONENT_ALIASES[arg] || arg;
      if (!registry[resolved]) {
        const suggestion = findSimilar(resolved, [...INSTALLABLE_COMPONENTS]);
        logger.error(
          `Unknown component: ${arg}` + (suggestion ? `. Did you mean ${import_picocolors3.default.cyan(suggestion)}?` : "")
        );
        process.exit(1);
      }
      if (!INSTALLABLE_COMPONENTS.includes(resolved)) {
        logger.error(`${arg} is an internal component and cannot be added directly.`);
        process.exit(1);
      }
      if (!requestedNames.includes(resolved)) {
        requestedNames.push(resolved);
      }
    }
  }
  const allComponents = resolveDependencies(requestedNames);
  const hasRecharts = allComponents.some((n) => registry[n].dependencies.includes("recharts"));
  let skipRecharts = false;
  if (hasRecharts && !flagYes) {
    const proceed = await ot2({
      message: "Chart components require recharts (~200KB). Install?"
    });
    if (q(proceed)) {
      pt("Cancelled.");
      process.exit(0);
    }
    skipRecharts = !proceed;
  }
  const componentsDir = resolveAliasToDir(projectRoot, config.aliases.components);
  const toAdd = [];
  for (const name of allComponents) {
    const item = registry[name];
    for (const file of item.files) {
      const filePath = import_node_path6.default.join(componentsDir, file.path);
      toAdd.push({ name, fileName: file.path, content: file.content, filePath, exists: import_node_fs6.default.existsSync(filePath) });
    }
  }
  const newFiles = toAdd.filter((f) => !f.exists || flagOverwrite);
  const skippedFiles = toAdd.filter((f) => f.exists && !flagOverwrite);
  if (newFiles.length === 0) {
    logger.info("All components already exist. Use --overwrite to replace.");
    process.exit(0);
  }
  const allNpmDeps = /* @__PURE__ */ new Set();
  for (const name of allComponents) {
    for (const dep of registry[name].dependencies) {
      if (skipRecharts && dep === "recharts") continue;
      allNpmDeps.add(dep);
    }
  }
  const pkgJsonPath = import_node_path6.default.join(projectRoot, "package.json");
  const pkgJson = JSON.parse(import_node_fs6.default.readFileSync(pkgJsonPath, "utf-8"));
  const installedDeps = { ...pkgJson.dependencies, ...pkgJson.devDependencies };
  const depsToInstall = [...allNpmDeps].filter((d3) => !installedDeps[d3]);
  const existingRechartsMajor = hasRecharts && !skipRecharts && installedDeps.recharts ? getInstalledMajor(projectRoot, "recharts", installedDeps.recharts) : null;
  if (!flagYes) {
    const uniqueNew = [...new Set(newFiles.map((f) => f.name))];
    const summary = [
      import_picocolors3.default.bold("Components to add:"),
      ...uniqueNew.map((n) => `  ${import_picocolors3.default.green("+")} ${n}.tsx`)
    ];
    if (skippedFiles.length > 0) {
      const uniqueSkipped = [...new Set(skippedFiles.map((f) => f.name))];
      summary.push(
        "",
        import_picocolors3.default.dim("Skipped (already exist):"),
        ...uniqueSkipped.map((n) => `  ${import_picocolors3.default.dim("-")} ${n}.tsx`)
      );
    }
    if (depsToInstall.length > 0) {
      summary.push("", import_picocolors3.default.bold("Dependencies to install:"), `  ${depsToInstall.join(", ")}`);
    }
    wt(summary.join("\n"), "Summary");
    const confirmed = await ot2({
      message: "Proceed?"
    });
    if (q(confirmed) || !confirmed) {
      pt("Cancelled.");
      process.exit(0);
    }
  }
  if (!import_node_fs6.default.existsSync(componentsDir)) {
    import_node_fs6.default.mkdirSync(componentsDir, { recursive: true });
  }
  let addedCount = 0;
  for (const entry of toAdd) {
    if (entry.exists && !flagOverwrite) continue;
    const content = rewriteImports(entry.content, config.aliases.utils);
    import_node_fs6.default.writeFileSync(entry.filePath, content, "utf-8");
    addedCount++;
    logger.success(`${entry.exists ? "Overwrote" : "Added"} ${entry.fileName}`);
  }
  if (config.tailwind.version === 4 && addedCount > 0) {
    try {
      const cssFullPath = import_node_path6.default.join(projectRoot, config.tailwind.css);
      if (import_node_fs6.default.existsSync(cssFullPath)) {
        const cssContent = import_node_fs6.default.readFileSync(cssFullPath, "utf-8");
        const cssDir = import_node_path6.default.dirname(cssFullPath);
        const relRaw = import_node_path6.default.relative(cssDir, componentsDir).replace(/\\/g, "/");
        const relSource = relRaw.startsWith(".") ? relRaw : `./${relRaw}`;
        const sourcePattern = new RegExp(`@source\\s+["']${relSource.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}["']`);
        if (!sourcePattern.test(cssContent)) {
          const marker = "@7onic-ui/tokens";
          const lastIdx = cssContent.lastIndexOf(marker);
          if (lastIdx !== -1) {
            const lineEnd = cssContent.indexOf("\n", lastIdx);
            const insertAt = lineEnd !== -1 ? lineEnd + 1 : cssContent.length;
            const updated = cssContent.slice(0, insertAt) + `@source "${relSource}";
` + cssContent.slice(insertAt);
            import_node_fs6.default.writeFileSync(cssFullPath, updated, "utf-8");
            O2.success(`Added @source "${relSource}" to ${config.tailwind.css}`);
          } else {
            O2.warn(
              `Could not find @7onic-ui/tokens import in ${config.tailwind.css}.
  Run ${import_picocolors3.default.cyan("npx 7onic init")} first, or manually add to your CSS:

    @source "${relSource}";`
            );
          }
        }
      }
    } catch (err) {
      if (err instanceof Error && "code" in err && err.code === "ENOENT") {
      } else {
        O2.warn(`Failed to inject @source into ${config.tailwind.css}: ${err}`);
      }
    }
  }
  if (depsToInstall.length > 0) {
    const pm = detectPackageManager(projectRoot);
    const s = fe();
    s.start(`Installing ${depsToInstall.length} dependencies (${pm})...`);
    try {
      installDeps(depsToInstall, { cwd: projectRoot, pm });
      s.stop("Dependencies installed");
    } catch (err) {
      s.stop("Failed to install dependencies");
      logger.error(String(err));
    }
  }
  const addedNames = [...new Set(newFiles.map((f) => f.name))];
  showSetupHints(addedNames);
  showCompanionHints(addedNames);
  if (skipRecharts) {
    O2.warn(
      "Skipped recharts. Run `npm install recharts` manually before using chart components."
    );
  }
  if (existingRechartsMajor !== null && existingRechartsMajor < 3) {
    O2.warn(
      `recharts ${existingRechartsMajor}.x is installed, but chart components need recharts 3 or later.
  Upgrade it before using them: ${import_picocolors3.default.cyan("npm install recharts@^3")}`
    );
  }
  if (skippedFiles.length > 0) {
    logger.info(`${skippedFiles.length} file(s) skipped (already exist)`);
  }
  logger.break();
  logger.success(`Done! ${addedCount} component(s) added.`);
  if (addedCount > 0) {
    logger.info(
      `If your dev server is already running, restart it so the new components are picked up.`
    );
  }
}
function resolveDependencies(names) {
  const resolved = /* @__PURE__ */ new Set();
  const visited = /* @__PURE__ */ new Set();
  function visit2(name) {
    if (visited.has(name)) return;
    visited.add(name);
    const item = registry[name];
    if (!item) return;
    for (const dep of item.registryDependencies) {
      visit2(dep);
    }
    for (const dep of item.reverseDependencies) {
      visit2(dep);
    }
    resolved.add(name);
  }
  for (const name of names) {
    visit2(name);
  }
  return [...resolved];
}
function resolveAliasToDir(projectRoot, alias) {
  if (!alias.startsWith("@/")) {
    return import_node_path6.default.join(projectRoot, alias);
  }
  const relative = alias.slice(2);
  for (const srcDir of ["src", "app", "."]) {
    const candidate = import_node_path6.default.join(projectRoot, srcDir, relative);
    if (import_node_fs6.default.existsSync(candidate)) return candidate;
  }
  return import_node_path6.default.join(projectRoot, "src", relative);
}
function findSimilar(input, candidates) {
  let best = null;
  let bestScore = 0;
  for (const name of candidates) {
    const score = similarity(input.toLowerCase(), name.toLowerCase());
    if (score > bestScore && score > 0.4) {
      bestScore = score;
      best = name;
    }
  }
  if (best) return best;
  let bestDistance = Infinity;
  for (const name of candidates) {
    const distance = editDistance(input.toLowerCase(), name.toLowerCase());
    const limit = Math.min(2, Math.floor(name.length / 3));
    if (distance <= limit && distance < bestDistance) {
      bestDistance = distance;
      best = name;
    }
  }
  return best;
}
function editDistance(a, b) {
  const d3 = Array.from(
    { length: a.length + 1 },
    (_2, i) => Array.from({ length: b.length + 1 }, (_3, j2) => i === 0 ? j2 : j2 === 0 ? i : 0)
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j2 = 1; j2 <= b.length; j2++) {
      const cost = a[i - 1] === b[j2 - 1] ? 0 : 1;
      d3[i][j2] = Math.min(d3[i - 1][j2] + 1, d3[i][j2 - 1] + 1, d3[i - 1][j2 - 1] + cost);
      if (i > 1 && j2 > 1 && a[i - 1] === b[j2 - 2] && a[i - 2] === b[j2 - 1]) {
        d3[i][j2] = Math.min(d3[i][j2], d3[i - 2][j2 - 2] + 1);
      }
    }
  }
  return d3[a.length][b.length];
}
function similarity(a, b) {
  if (a === b) return 1;
  if (a.length < 2 || b.length < 2) return 0;
  const bigrams = /* @__PURE__ */ new Set();
  for (let i = 0; i < a.length - 1; i++) bigrams.add(a.slice(i, i + 2));
  let matches = 0;
  for (let i = 0; i < b.length - 1; i++) {
    if (bigrams.has(b.slice(i, i + 2))) matches++;
  }
  return 2 * matches / (a.length - 1 + b.length - 1);
}
function showSetupHints(names) {
  if (names.includes("toast")) {
    wt(
      `Add ${import_picocolors3.default.cyan("<Toaster />")} to your root layout:

` + import_picocolors3.default.dim(`  import { Toaster } from '${import_picocolors3.default.reset("@/components/ui/toast")}'

`) + import_picocolors3.default.dim(`  export default function Layout({ children }) {
`) + import_picocolors3.default.dim(`    return (
`) + import_picocolors3.default.dim(`      <>
`) + import_picocolors3.default.dim(`        {children}
`) + import_picocolors3.default.green(`        <Toaster />
`) + import_picocolors3.default.dim(`      </>
`) + import_picocolors3.default.dim(`    )
`) + import_picocolors3.default.dim(`  }`),
      "Toast Setup"
    );
  }
  if (names.includes("tooltip")) {
    wt(
      `Wrap your app with ${import_picocolors3.default.cyan("<TooltipProvider>")}:

` + import_picocolors3.default.dim(`  import { TooltipProvider } from '${import_picocolors3.default.reset("@/components/ui/tooltip")}'

`) + import_picocolors3.default.dim(`  export default function Layout({ children }) {
`) + import_picocolors3.default.dim(`    return (
`) + import_picocolors3.default.green(`      <TooltipProvider>
`) + import_picocolors3.default.dim(`        {children}
`) + import_picocolors3.default.green(`      </TooltipProvider>
`) + import_picocolors3.default.dim(`    )
`) + import_picocolors3.default.dim(`  }`),
      "Tooltip Setup"
    );
  }
}
var COMPANION_HINTS = {
  "toggle": ["toggle-group"],
  "toggle-group": ["toggle"]
};
function showCompanionHints(names) {
  const added = new Set(names);
  const suggested = /* @__PURE__ */ new Set();
  for (const name of names) {
    for (const companion of COMPANION_HINTS[name] || []) {
      if (added.has(companion)) continue;
      suggested.add(companion);
    }
  }
  for (const name of suggested) {
    logger.info(
      `${import_picocolors3.default.dim("Tip:")} also using ${import_picocolors3.default.cyan(name)}? Run: ${import_picocolors3.default.green(`npx 7onic add ${name}`)}`
    );
  }
}
function getInstalledMajor(projectRoot, name, range) {
  try {
    const installed = JSON.parse(
      import_node_fs6.default.readFileSync(import_node_path6.default.join(projectRoot, "node_modules", name, "package.json"), "utf-8")
    );
    const major = parseInt(String(installed.version).split(".")[0], 10);
    if (!Number.isNaN(major)) return major;
  } catch {
  }
  const match = /(\d+)/.exec(range);
  return match ? parseInt(match[1], 10) : null;
}

// cli/src/index.ts
var import_picocolors4 = __toESM(require_picocolors());
var VERSION = "0.1.35";
var HELP = `
${import_picocolors4.default.bold("7onic")} \u2014 Add 7onic design system components to your project

${import_picocolors4.default.bold("Usage:")}
  npx 7onic <command> [options]

${import_picocolors4.default.bold("Commands:")}
  init                  Initialize 7onic in your project
  add <component...>    Add components to your project

${import_picocolors4.default.bold("Init options:")}
  --tailwind v3|v4      Set Tailwind version (default: auto-detect)
  --yes, -y             Skip prompts, use defaults
  --claude              Install the AI Kit (.claude/ skills + agent) without asking

${import_picocolors4.default.bold("Add options:")}
  --all                 Add all components
  --overwrite           Overwrite existing files
  --yes, -y             Skip prompts

${import_picocolors4.default.bold("Global options:")}
  --version, -v         Show version
  --help, -h            Show this help message

${import_picocolors4.default.bold("Examples:")}
  npx 7onic init
  npx 7onic init --tailwind v3 --yes
  npx 7onic init --claude
  npx 7onic add button card input
  npx 7onic add --all
`;
async function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  if (!command || command === "help" || command === "--help" || command === "-h") {
    console.log(HELP);
    return;
  }
  if (command === "--version" || command === "-v") {
    console.log(VERSION);
    return;
  }
  switch (command) {
    case "init":
      await init(args.slice(1));
      break;
    case "add":
      await add(args.slice(1));
      break;
    default:
      logger.error(`Unknown command: ${command}`);
      console.log(HELP);
      process.exit(1);
  }
}
main().catch((err) => {
  logger.error(err.message || String(err));
  process.exit(1);
});
