/**
 * build-pages.mjs
 *
 * Assembles the GitHub Pages site into _site/:
 *   - Copies dist/v{VERSION}/ assets → _site/v{VERSION}/
 *   - Copies docs/*.html → _site/*.html, rewriting asset paths
 *
 * Run via: npm run build:pages
 * (build:pages first runs `npm run build` to produce dist/)
 */

import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const root        = join(__dirname, '..')
const VERSION     = '1.0.0'
const DIST        = join(root, `dist/v${VERSION}`)
const DOCS_SRC    = join(root, 'docs')
const SITE        = join(root, '_site')
const SITE_ASSETS = join(SITE, `v${VERSION}`)

// ── Clean and scaffold _site/ ────────────────────────────────
rmSync(SITE, { recursive: true, force: true })
mkdirSync(SITE_ASSETS, { recursive: true })
console.log('Building GitHub Pages site → _site/\n')

// ── Copy distributable assets ────────────────────────────────
for (const file of readdirSync(DIST)) {
  cpSync(join(DIST, file), join(SITE_ASSETS, file))
  console.log(`  dist/v${VERSION}/${file}`)
}

// ── Copy and patch docs HTML files ───────────────────────────
// Rewrite: ../dist/v1.0.0/ → v1.0.0/  (relative path for GH Pages)
const ASSET_PATH_RE = /\.\.\/dist\/v[\d.]+\//g
const REPLACEMENT   = `v${VERSION}/`

for (const file of readdirSync(DOCS_SRC).filter(f => f.endsWith('.html'))) {
  const html = readFileSync(join(DOCS_SRC, file), 'utf8')
  writeFileSync(join(SITE, file), html.replaceAll(ASSET_PATH_RE, REPLACEMENT))
  console.log(`  docs/${file}`)
}

// ── Copy docs static assets (logo, etc.) → _site/assets ───────
// Docs reference these with a relative `assets/` path that works
// both locally and once deployed, so the folder name is preserved.
const DOCS_ASSETS = join(DOCS_SRC, 'assets')
if (existsSync(DOCS_ASSETS)) {
  cpSync(DOCS_ASSETS, join(SITE, 'assets'), { recursive: true })
  console.log('  docs/assets/ → assets/')
}

// ── Done ──────────────────────────────────────────────────────
const repoSlug = '<username>/<repo>'
console.log(`
Done. Deploy _site/ to GitHub Pages.

Once deployed, teams include the design system with:
  <link rel="stylesheet" href="https://<username>.github.io/<repo>/v${VERSION}/app.min.css">
  <script src="https://<username>.github.io/<repo>/v${VERSION}/app.bundle.min.js"></script>
`)
