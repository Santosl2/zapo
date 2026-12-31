'use strict'

// Ajusta o package.json (só no CI) para publicar o fork como @santosl2/zapo-js.
const fs = require('node:fs')
const path = require('node:path')

const run = Number(process.argv[2])
if (!Number.isInteger(run) || run < 1 || run > 999) {
    throw new Error(`run number must be between 1 and 999, got: ${process.argv[2]}`)
}

const file = path.join(__dirname, '..', 'package.json')
const pkg = JSON.parse(fs.readFileSync(file, 'utf8'))
const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(pkg.version)
if (!match) throw new Error(`unexpected version: ${pkg.version}`)

pkg.name = '@santosl2/zapo-js'
pkg.version = `${match[1]}.${match[2]}.${Number(match[3]) * 1000 + run}`
pkg.repository.url = 'git+https://github.com/Santosl2/zapo.git'

fs.writeFileSync(file, `${JSON.stringify(pkg, null, 4)}\n`)
console.log(`version=${pkg.version}`)
