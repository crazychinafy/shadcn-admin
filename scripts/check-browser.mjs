import assert from 'node:assert/strict'
import { mkdtemp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'

const base = new URL(process.argv[2] ?? 'http://127.0.0.1:4173')
const screenshots = await mkdtemp(join(tmpdir(), 'chinese-admin-qa-'))
const pages = [
  ['/', '数据概览', 'dashboard'],
  ['/users', '用户列表', 'users'],
  ['/tasks', '任务管理', 'tasks'],
  ['/apps', '应用管理', 'apps'],
  ['/chats', '消息中心', 'chats'],
  ['/settings', '设置', 'settings'],
  ['/sign-in', '登录', 'sign-in'],
]
const viewports = [
  [1920, 1080],
  [1440, 900],
  [1024, 768],
  [768, 1024],
  [390, 844],
  [375, 812],
]

const browser = await chromium.launch()
const context = await browser.newContext({
  locale: 'zh-CN',
  reducedMotion: 'reduce',
})
const page = await context.newPage()
page.setDefaultTimeout(8000)
const failures = []
const remoteFailures = new Set()
page.on('pageerror', (error) => failures.push(error.message))
page.on('response', (response) => {
  if (response.status() < 400) return
  if (new URL(response.url()).origin === base.origin) {
    failures.push(response.status() + ' ' + response.url())
  } else {
    remoteFailures.add(new URL(response.url()).hostname)
  }
})
page.on('requestfailed', (request) => {
  const error = request.failure()?.errorText
  if (error === 'net::ERR_ABORTED') return
  if (new URL(request.url()).origin === base.origin) {
    failures.push(error + ' ' + request.url())
  } else {
    remoteFailures.add(new URL(request.url()).hostname)
  }
})
page.on('console', (message) => {
  if (
    message.type() === 'error' &&
    !message.text().startsWith('Failed to load resource')
  ) {
    failures.push(message.text())
  }
})

const button = (name) => page.getByRole('button', { name, exact: true })
const heading = (name) => page.getByRole('heading', { name, exact: true })
const field = (label) => page.getByLabel(label, { exact: true })
const text = (name) => page.getByText(name, { exact: true })
const show = async (path, name) => {
  await page.goto(new URL(path, base).href, { waitUntil: 'domcontentloaded' })
  await heading(name).waitFor()
  assert.equal(await page.title(), '管理后台', path)
}

async function checkTheme(theme) {
  await page.locator('html.' + theme).waitFor()
  const styles = await page.evaluate(() => {
    const css = getComputedStyle(document.documentElement)
    return {
      colorScheme: css.colorScheme,
      primary: css.getPropertyValue('--primary').trim(),
      background: css.backgroundColor,
      chrome: document.querySelector('meta[name="theme-color"]')?.content,
      lang: document.documentElement.lang,
    }
  })
  assert.equal(styles.colorScheme, theme)
  assert.equal(styles.primary.toLowerCase(), '#2563eb')
  assert.equal(styles.chrome, styles.background)
  assert.equal(styles.lang, 'zh-CN')
}

async function capture(name) {
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
  await page.screenshot({
    path: join(screenshots, name + '.png'),
    animations: 'disabled',
  })
}

try {
  await show('/', '数据概览')
  await checkTheme('light')
  for (const theme of ['light', 'dark']) {
    await context.addCookies([
      { name: 'vite-ui-theme', value: theme, url: base.origin },
    ])
    for (const [width, height] of viewports) {
      await page.setViewportSize({ width, height })
      for (const [path, name, slug] of pages) {
        await show(path, name)
        await checkTheme(theme)
        assert.ok(
          await page.evaluate(
            () =>
              document.documentElement.scrollWidth <= innerWidth + 1 &&
              document.body.scrollWidth <= innerWidth + 1
          ),
          path + ' ' + width
        )
        if (width === 1440 || width === 375) {
          if (path === '/' && width === 1440) {
            await page.waitForFunction(() => {
              const bars = document.querySelectorAll(
                '.recharts-bar-rectangle path'
              )
              return (
                bars.length === 12 &&
                bars[11].getBoundingClientRect().height > 40
              )
            })
          }
          await capture([theme, width, slug].join('-'))
        }
      }
      if (width === 1440 || width === 375) {
        await show('/', '数据概览')
        await button('打开主题设置').click()
        await page.getByRole('dialog', { name: '主题设置' }).waitFor()
        await capture([theme, width, 'theme-settings'].join('-'))
      }
    }
  }
  console.log('浅色和深色各 42 次页面与视口检查通过，已保存 32 张截图。')

  await page.setViewportSize({ width: 1440, height: 900 })
  await show('/', '数据概览')
  await page.getByRole('tab', { name: '数据分析' }).click()
  await text('流量概览').waitFor()
  await page.locator('.recharts-area-curve').nth(1).waitFor()
  await button('切换主题').click()
  await page.getByRole('menuitem', { name: '跟随系统' }).click()
  await page.emulateMedia({ colorScheme: 'light' })
  await checkTheme('light')
  await page.emulateMedia({ colorScheme: 'dark' })
  await checkTheme('dark')
  await page.getByRole('link', { name: '用户管理', exact: true }).click()
  await heading('用户列表').waitFor()
  assert.equal(new URL(page.url()).pathname, '/users')
  await checkTheme('dark')
  await page.reload()
  await heading('用户列表').waitFor()
  await checkTheme('dark')
  await button('打开主题设置').click()
  await page.getByRole('radio', { name: '选择悬浮' }).click()
  await page.locator('[data-variant="floating"]').first().waitFor()
  await button('将所有设置恢复为默认值').click()
  await checkTheme('light')
  await button('关闭').click()

  await page.keyboard.press('Control+k')
  await page.getByPlaceholder('输入关键词搜索页面或命令…').fill('账户设置')
  await page.getByRole('option', { name: /账户设置/ }).click()
  await heading('设置').waitFor()
  assert.equal(new URL(page.url()).pathname, '/settings/account')
  await button('选择日期').click()
  await page.getByLabel('选择月份', { exact: true }).waitFor()
  await page.getByLabel('选择年份', { exact: true }).waitFor()
  await page.getByRole('button', { name: /今天/ }).click()
  await page
    .getByRole('button', { name: /^\d{4}年\d{1,2}月\d{1,2}日$/ })
    .waitFor()
  await page.keyboard.press('Escape')

  await show('/users', '用户列表')
  await button('显示列').click()
  await page.getByRole('menuitemcheckbox', { name: '邮箱' }).waitFor()
  await page.keyboard.press('Escape')
  await button('状态').click()
  await page.getByRole('option', { name: /已启用/ }).click()
  await page.keyboard.press('Escape')
  await button('下一页').click()
  await page.waitForURL((url) => url.searchParams.get('page') === '2')
  await button('新增用户').click()
  const userDialog = page.getByRole('dialog', { name: '新增用户' })
  await userDialog.waitFor()
  await userDialog.getByRole('button', { name: '保存' }).click()
  await text('请输入名。').waitFor()
  await userDialog.getByRole('button', { name: '关闭' }).click()

  await show('/tasks', '任务管理')
  await page.getByPlaceholder('按标题或编号搜索…').fill('用户权限')
  await page.getByRole('row').filter({ hasText: '用户权限' }).first().waitFor()
  await button('新增任务').click()
  const taskDialog = page.getByRole('dialog', { name: '新增任务' })
  await taskDialog.waitFor()
  await taskDialog.getByRole('button', { name: '保存' }).click()
  await text('请输入任务标题。').waitFor()
  await page.keyboard.press('Escape')
  await button('导入任务').click()
  await text('选择文件').waitFor()
  await text('未选择文件').waitFor()
  await field('文件').setInputFiles({
    name: 'tasks.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from('title,status\nExample,todo'),
  })
  await text('tasks.csv').waitFor()
  await button('导入').click()
  await text('已导入以下文件：').waitFor()

  await show('/apps', '应用管理')
  await page.getByPlaceholder('搜索应用…').fill('Figma')
  assert.equal(await page.locator('main li').count(), 1)
  await heading('Figma').waitFor()
  await show('/chats', '消息中心')
  await page.getByPlaceholder('搜索会话…').fill('张凯')
  await page.getByRole('button', { name: /张凯/ }).click()
  await page.getByPlaceholder('输入消息…').fill('你好')
  await button('新建聊天').click()
  await page.getByRole('dialog', { name: '新建聊天' }).waitFor()

  await show('/sign-up', '注册')
  await field('邮箱').fill('regression@example.com')
  await field('密码').fill('Password123')
  await field('确认密码').fill('Password123')
  await button('注册').click()
  await text('已为 regression@example.com 创建账户。').waitFor()
  await show('/forgot-password', '忘记密码')
  await field('邮箱').fill('regression@example.com')
  await button('发送重置链接').click()
  await page.waitForURL('**/otp')
  await field('一次性验证码').fill('123456')
  await button('验证').click()
  await heading('数据概览').waitFor()

  await show('/sign-in-2', '登录')
  const image = page.getByRole('img', { name: '管理后台预览' })
  await image.waitFor()
  assert.ok(
    await image.evaluate(
      (element) => element.complete && element.naturalWidth > 0
    )
  )
  await show('/sign-in', '登录')
  await field('邮箱').fill('regression@example.com')
  await field('密码').fill('Password123')
  await button('登录').click()
  await heading('数据概览').waitFor()
  await show('/help-center', '帮助中心')
  await text('如何切换主题？').click()
  await text('打开顶部主题菜单，选择浅色、深色或跟随系统。').waitFor()
  for (const [path, title] of [
    ['/401', '未授权'],
    ['/403', '禁止访问'],
    ['/404', '页面不存在'],
    ['/500', '服务器内部错误'],
    ['/503', '系统正在维护'],
  ]) {
    await page.goto(new URL(path, base).href)
    await text(title).waitFor()
  }
  assert.deepEqual([...new Set(failures)], [])
  console.log('路由、身份验证、主题、日期选择及主要页面交互通过。')
} catch (error) {
  await capture('failure').catch(() => undefined)
  throw error
} finally {
  if (remoteFailures.size)
    console.log('外部资源加载失败域名 ' + [...remoteFailures].join('、'))
  console.log('截图目录 ' + screenshots)
  await browser.close()
}
