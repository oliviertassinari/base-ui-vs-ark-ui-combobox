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

const baseDir = new URL('../dist/base-ui/assets', import.meta.url).pathname
const arkDir = new URL('../dist/ark-ui/assets', import.meta.url).pathname

const baseRaw = getDirSize(baseDir)
const arkRaw = getDirSize(arkDir)
const baseGzip = gzipSize(baseDir)
const arkGzip = gzipSize(arkDir)

console.log('\n=== Combobox Bundle Size Comparison ===\n')
console.log('Library        Raw size       Gzip size')
console.log('─'.repeat(44))
console.log(`Base UI        ${fmt(baseRaw).padEnd(15)}${fmt(baseGzip)}`)
console.log(`Ark UI         ${fmt(arkRaw).padEnd(15)}${fmt(arkGzip)}`)
console.log('─'.repeat(44))
const rawDiff = arkRaw - baseRaw
const gzipDiff = arkGzip - baseGzip
console.log(`Difference     ${(rawDiff >= 0 ? '+' : '') + fmt(rawDiff).padEnd(14)} ${(gzipDiff >= 0 ? '+' : '') + fmt(gzipDiff)}`)
console.log()
