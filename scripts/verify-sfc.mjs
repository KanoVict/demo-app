import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse, compileScript, compileTemplate, compileStyle } from '@vue/compiler-sfc'

const root = process.cwd()
const files = []

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name)
    const st = fs.statSync(full)
    if (st.isDirectory()) {
      if (['node_modules', 'dist', 'android', '.git', '.github'].includes(name)) continue
      walk(full)
    } else if (name.endsWith('.vue')) {
      files.push(full)
    }
  }
}

walk(path.join(root, 'src'))

let fail = 0
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8')
  const { descriptor, errors } = parse(src, { filename: file })
  if (errors.length) {
    fail++
    console.log('✗ parse errors:', file)
    for (const e of errors) console.log('   ', e.message)
    continue
  }
  try {
    if (descriptor.scriptSetup || descriptor.script) {
      compileScript(descriptor, { id: 'x' })
    }
    if (descriptor.template) {
      const tpl = compileTemplate({ source: descriptor.template.content, filename: file, id: 'x' })
      if (tpl.errors.length) {
        fail++
        console.log('✗ template errors:', file)
        for (const e of tpl.errors) console.log('   ', e.message || e)
        continue
      }
    }
    for (const s of descriptor.styles) {
      const st = compileStyle({ source: s.content, filename: file, id: 'x', scoped: s.scoped })
      if (st.errors.length) {
        fail++
        console.log('✗ style errors:', file)
        for (const e of st.errors) console.log('   ', e.message || e)
        continue
      }
    }
    console.log('✓', path.relative(root, file))
  } catch (e) {
    fail++
    console.log('✗ compile error:', file, e.message)
  }
}

// 语法检查所有 JS 文件（用 @babel/parser，避免沙箱禁止子进程 spawn）
const babel = await import('@babel/parser')
function jsFiles(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name)
    if (fs.statSync(full).isDirectory()) {
      if (['node_modules', 'dist', 'android', '.git', '.github'].includes(name)) continue
      jsFiles(full, out)
    } else if (name.endsWith('.js') || name.endsWith('.ts')) {
      out.push(full)
    }
  }
  return out
}

for (const f of jsFiles(root)) {
  try {
    babel.parse(fs.readFileSync(f, 'utf8'), {
      sourceType: 'module',
      plugins: ['typescript', 'importAssertions'],
    })
    console.log('✓', path.relative(root, f))
  } catch (e) {
    fail++
    console.log('✗ syntax error:', path.relative(root, f), e.message)
  }
}

console.log(fail === 0 ? '\nALL CHECKS PASSED' : `\n${fail} FAILURE(S)`)
process.exit(fail === 0 ? 0 : 1)
