/* Content lint. Checks public-facing copy in data files and pages for
   punctuation and phrasing this site does not allow.
   Em dashes and en dashes are hard errors. Banned phrases are hard errors.
   Colons inside string literals are warnings unless in a URL or identifier. */

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SCAN_DIRS = ['src/data', 'src/app', 'src/components']
const SKIP = ['node_modules', '.next']

const banned = [
  'at the intersection of',
  'bridging the gap',
  'where technology meets',
  'where precision meets',
  'transforming ideas',
  'turning complex problems',
  'passionate about',
  'driven by curiosity',
  'fueled by innovation',
  'pushing the boundaries',
  'redefining what is possible',
  'building the future',
  'shaping tomorrow',
  'crafting digital',
  'making an impact',
  'unlocking potential',
  'exploring the frontiers',
  'three frontiers',
  'more than just',
  'not just',
  'from concept to execution',
  'built with purpose',
  'designed for impact',
  'numbers, not adjectives',
  'cutting-edge',
  'state-of-the-art',
  'world-class',
  'seamless',
  'game-changing',
  'next-generation',
  'revolutionary',
  'groundbreaking',
  'one engineering standard',
  'transformative',
]

let errors = 0
let warnings = 0

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    const st = statSync(full)
    if (st.isDirectory()) {
      if (SKIP.includes(entry)) continue
      yield* walk(full)
    } else if (/\.(tsx?|md)$/.test(entry)) {
      yield full
    }
  }
}

const files = SCAN_DIRS.flatMap((d) => [...walk(join(ROOT, d))])
if (!files.length) throw new Error('No source files found')

for (const file of files) {
  const rel = relative(ROOT, file)
  const text = readFileSync(file, 'utf8')
  const lines = text.split('\n')

  lines.forEach((line, i) => {
    if (line.includes('—')) {
      console.error(`${rel}:${i + 1} em dash found, rewrite with commas or periods`)
      errors++
    }
    if (line.includes('–')) {
      console.error(`${rel}:${i + 1} en dash found, use "to" for ranges`)
      errors++
    }
    const lower = line.toLowerCase()
    for (const phrase of banned) {
      if (lower.includes(phrase)) {
        console.error(`${rel}:${i + 1} banned phrase "${phrase}"`)
        errors++
      }
    }
    /* Colons in string literals. Allow URLs, protocol-ish strings, and
       keys/identifiers. This is a heuristic warning pass. */
    const stringLiterals = line.match(/'[^'\n]*'|"[^"\n]*"/g) ?? []
    for (const lit of stringLiterals) {
      if (/https?:|mailto:|\.com|\.org|\.app|svg|var\(|--/.test(lit)) continue
      const colonMatches = lit.match(/: /g)
      if (colonMatches) {
        console.warn(`${rel}:${i + 1} colon in string literal, review: ${lit.slice(0, 80)}`)
        warnings++
      }
    }
  })
}

console.log(`content lint, ${files.length} files, ${errors} errors, ${warnings} warnings`)
process.exit(errors > 0 ? 1 : 0)
