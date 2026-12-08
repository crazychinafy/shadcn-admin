import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const root = fileURLToPath(new URL('../', import.meta.url))
const visibleFields = new Set([
  'alt',
  'aria-label',
  'aria-description',
  'aria-roledescription',
  'confirmText',
  'cancelBtnText',
  'description',
  'desc',
  'heading',
  'label',
  'message',
  'name',
  'placeholder',
  'resetAriaLabel',
  'searchPlaceholder',
  'title',
  'fullName',
  'containerAriaLabel',
  'closeButtonAriaLabel',
])
const statusFields = new Set(['loading', 'success', 'error'])
const formFieldHooks = new Set(['useFieldArray', 'useWatch'])
const technicalTerms =
  /\b(?:API|CSV|HTML|HTTP|HTTPS|Inter|Manrope|OTP|QR|React|RTL|Tailwind CSS|TypeScript|URL|USB|USD|Vite|Vitest|Playwright|Escape|Enter|Tab|Shift|Ctrl|Control|Meta|K)\b/g
const brands =
  /\b(?:Discord|Docker|Facebook|Figma|GitHub|GitLab|Gmail|Medium|Notion|Product Hunt|Shadcnblocks|Skype|Slack|Stripe|Telegram|Trello|Twitter|WhatsApp|Zoom|shadcn(?:\/ui)?)\b/g
const addresses =
  /(?:https?:\/\/[^\s]+|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|@[a-zA-Z][\w.-]*|\/[\w./-]+|TASK-\d+)/g
const counts = new Map()
const findings = []

function count(category) {
  counts.set(category, (counts.get(category) ?? 0) + 1)
}

function inspectVisible(content, file, line, field) {
  if (!/[A-Za-z]/.test(content)) return
  if (/^[⇧⌘⌥⌃+]+[A-Z]$/.test(content)) {
    count('技术名词或按键')
    return
  }
  if (field === 'placeholder' && /^[a-z0-9]+(?:_[a-z0-9]+)+$/.test(content)) {
    count('代码标识符')
    return
  }
  const withoutAddresses = content.replace(addresses, '')
  if (withoutAddresses !== content) count('URL、邮箱、账号或数据标识')
  const withoutBrands = withoutAddresses.replace(brands, '')
  if (withoutBrands !== withoutAddresses) count('第三方品牌')
  const withoutTerms = withoutBrands.replace(technicalTerms, '')
  if (withoutTerms !== withoutBrands) count('技术名词或按键')
  if (/[A-Za-z]/.test(withoutTerms)) {
    findings.push({ file, line, content })
  }
}

function fieldName(node) {
  return node?.name &&
    (ts.isIdentifier(node.name) || ts.isStringLiteral(node.name))
    ? node.name.text
    : undefined
}

function visibleContext(node) {
  if (ts.isJsxText(node)) return 'JSX'
  let child = node
  for (let current = node.parent; current; current = current.parent) {
    if (ts.isJsxAttribute(current)) {
      const name = fieldName(current)
      if (
        name === 'name' &&
        !/^(Area|Bar|Line)$/.test(current.parent.parent.tagName.getText())
      ) {
        return undefined
      }
      return visibleFields.has(name) ? name : undefined
    }
    if (ts.isJsxExpression(current) && !ts.isJsxAttribute(current.parent)) {
      return 'JSX'
    }
    if (ts.isConditionalExpression(current) && current.condition === child)
      return undefined
    if (
      ts.isBinaryExpression(current) &&
      current.operatorToken.kind !== ts.SyntaxKind.PlusToken &&
      (current.right !== child ||
        current.operatorToken.kind !== ts.SyntaxKind.AmpersandAmpersandToken)
    ) {
      return undefined
    }
    if (ts.isPropertyAssignment(current) || ts.isBindingElement(current)) {
      const name = fieldName(current)
      if (
        name === 'name' &&
        ts.isCallExpression(current.parent.parent) &&
        formFieldHooks.has(current.parent.parent.expression.getText())
      )
        return undefined
      return visibleFields.has(name) || statusFields.has(name)
        ? name
        : undefined
    }
    if (ts.isCallExpression(current)) {
      const callee = current.expression
      if (
        ts.isPropertyAccessExpression(callee) &&
        ((ts.isIdentifier(callee.expression) &&
          callee.expression.text === 'toast') ||
          ['min', 'max', 'regex', 'refine', 'email'].includes(callee.name.text))
      )
        return '表单或提示'
      if (
        ts.isIdentifier(callee) &&
        callee.text === 'showSubmittedData' &&
        !current.arguments[0]?.getText().includes(node.getText())
      )
        return '表单或提示'
      return undefined
    }
    if (ts.isStatement(current) || ts.isFunctionLike(current)) return undefined
    child = current
  }
}

function scanCode(file, sourceText) {
  const source = ts.createSourceFile(
    file,
    sourceText,
    ts.ScriptTarget.Latest,
    true
  )
  if (/\.test\.[cm]?tsx?$|^src\/test-utils\//.test(file)) {
    count('测试源文件')
    return
  }
  if (file === 'src/routeTree.gen.ts') {
    count('生成的路由配置')
    return
  }
  function visit(node) {
    const isText =
      ts.isJsxText(node) ||
      ts.isStringLiteral(node) ||
      ts.isNoSubstitutionTemplateLiteral(node) ||
      ts.isTemplateLiteralToken(node)
    if (isText) {
      const content = node.text
      if (/[A-Za-z]/.test(content)) {
        const field = visibleContext(node)
        if (field) {
          const line =
            source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1
          inspectVisible(content.trim(), file, line, field)
        } else {
          const isRouteOrApi = /^(\/|https?:|[a-z][a-z0-9_]*$)/i.test(content)
          count(
            isRouteOrApi ? 'URL、API 字段或枚举' : '代码标识符、样式或开发诊断'
          )
        }
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
}

function scanDemo(file, sourceText) {
  function walk(value) {
    if (Array.isArray(value)) {
      value.forEach(walk)
    } else if (value && typeof value === 'object') {
      for (const [key, child] of Object.entries(value)) {
        if (typeof child !== 'string') walk(child)
        else if (visibleFields.has(key)) inspectVisible(child, file, 1, key)
        else if (/[A-Za-z]/.test(child)) count('URL、API 字段或枚举')
      }
    }
  }
  walk(JSON.parse(sourceText))
}

async function scanDirectory(relativePath) {
  for (const entry of await readdir(join(root, relativePath), {
    withFileTypes: true,
  })) {
    const file = relativePath + '/' + entry.name
    if (entry.isDirectory()) await scanDirectory(file)
    else if (/\.tsx?$/.test(file))
      scanCode(file, await readFile(join(root, file), 'utf8'))
    else if (file.endsWith('.json'))
      scanDemo(file, await readFile(join(root, file), 'utf8'))
  }
}

await scanDirectory('src')
const html = await readFile(join(root, 'index.html'), 'utf8')
assertSimplifiedChinese(html)

function assertSimplifiedChinese(document) {
  if (!/<html\b[^>]*\blang=["']zh-CN["']/.test(document)) {
    findings.push({ file: 'index.html', line: 1, content: '缺少 lang="zh-CN"' })
  }
  for (const match of document.matchAll(
    /<title>([^<]*)<\/title>|<meta\s+[^>]*?(?:name|property)="(?:[\w]+:)?(?:title|description)"[^>]*?content="([^"]*)"/gi
  )) {
    const line = document.slice(0, match.index).split('\n').length
    inspectVisible(match[1] ?? match[2], 'index.html', line, 'HTML 元数据')
  }
}

for (const [category, total] of counts) console.log(category + ' ' + total)
for (const { file, line, content } of findings)
  console.error(file + ':' + line + ' ' + content)
console.log('可见普通英文候选 ' + findings.length)
if (findings.length) process.exitCode = 1
