/**
 * Fails the build if `[object Object]` reaches the prerendered output.
 *
 * Interpolating an object instead of one of its fields (`{PRICE}` rather than
 * `{PRICE.display}`) type-checks, builds, and still emits correct JSON-LD —
 * only the visible copy breaks. Nothing else in the pipeline catches it.
 *
 * Runs as a postbuild step rather than a Vite plugin because `closeBundle`
 * fires twice, the first time before adapter-static has written `build/`,
 * which would leave the check reading a stale output tree.
 *
 * Only .html and .md are scanned: minified JS legitimately carries the literal
 * "[object Object]" in toString-based type checks.
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const BUILD_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'build')
const NEEDLE = '[object Object]'

function collect(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return collect(path)
    return /\.(html|md)$/.test(entry.name) ? [path] : []
  })
}

// A guard that silently skips is worse than no guard.
if (!existsSync(join(BUILD_DIR, 'index.html'))) {
  console.error(`\n[prerender-guard] No build output at ${BUILD_DIR} — cannot verify. Did the build fail?\n`)
  process.exit(1)
}

const files = collect(BUILD_DIR)
const offenders = files
  .map((path) => ({ path, count: readFileSync(path, 'utf-8').split(NEEDLE).length - 1 }))
  .filter(({ count }) => count > 0)

if (offenders.length > 0) {
  const list = offenders
    .map(({ path, count }) => `  • ${relative(BUILD_DIR, path)} — ${count} occurrence${count === 1 ? '' : 's'}`)
    .join('\n')

  console.error(
    `\n[prerender-guard] "${NEEDLE}" found in prerendered output:\n${list}\n\n` +
      `An object was interpolated where a string belongs — e.g. {PRICE} instead of {PRICE.display}.\n` +
      `Check the template that renders the listed page(s).\n\n` +
      `If the literal text is genuinely intended in prose, write the opening bracket as &#91; so\n` +
      `it renders identically without emitting the marker.\n`
  )
  process.exit(1)
}

console.log(`[prerender-guard] ${files.length} files clean — no "${NEEDLE}" in prerendered output.`)
