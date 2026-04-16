#!/usr/bin/env node
import { readdirSync, statSync } from 'fs'
import { join } from 'path'
import { execSync } from 'child_process'

function getDirSize(dir) {
  let total = 0
  for (const file of readdirSync(dir)) {
    const fullPath = join(dir, file)
    const stat = statSync(fullPath)
    if (stat.isFile()) total += stat.size
  }
  return total
}

function gzipSize(dir) {
  let total = 0
  for (const file of readdirSync(dir)) {
    const fullPath = join(dir, file)
    if (!statSync(fullPath).isFile()) continue
    try {
      const result = execSync(`gzip -c "${fullPath}" | wc -c`, { encoding: 'utf8' })
      total += parseInt(result.trim(), 10)
    } catch {}
  }
  return total
}

function fmt(bytes) {
  return `${(bytes / 1024).toFixed(2)} kB`
}

function fmtDiff(bytes) {
  return (bytes >= 0 ? '+' : '') + fmt(bytes)
}

const root = new URL('..', import.meta.url).pathname

const entries = [
  { label: 'Native React', dir: join(root, 'dist/native/assets') },
  { label: 'Base UI', dir: join(root, 'dist/base-ui/assets') },
  { label: 'Ark UI', dir: join(root, 'dist/ark-ui/assets') },
]

const results = entries.map(({ label, dir }) => ({
  label,
  raw: getDirSize(dir),
  gzip: gzipSize(dir),
}))

const baseline = results[0]

console.log('\n=== Combobox Bundle Size Comparison ===\n')
console.log('Library          Raw size       Gzip size      +raw vs baseline  +gzip vs baseline')
console.log('─'.repeat(84))
for (const { label, raw, gzip } of results) {
  const rawDiff = raw - baseline.raw
  const gzipDiff = gzip - baseline.gzip
  const diffStr = label === baseline.label
    ? '—                 —'
    : `${fmtDiff(rawDiff).padEnd(18)}${fmtDiff(gzipDiff)}`
  console.log(`${label.padEnd(17)}${fmt(raw).padEnd(15)}${fmt(gzip).padEnd(15)}${diffStr}`)
}
console.log('─'.repeat(84))
console.log()
