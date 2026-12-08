# 管理后台

基于 shadcn/ui 和 Vite 的简体中文管理后台。提供数据概览、任务管理、用户管理、应用集成、消息中心、账户设置及身份验证演示。

![管理后台数据概览](public/images/shadcn-admin.png)

## 功能

- 科技蓝品牌主题，支持浅色、深色和跟随系统
- 响应式布局、可折叠侧边栏和从右到左的布局支持
- 通过 Ctrl+K 或 ⌘K 搜索页面和主题命令
- 中文表单验证、日期选择、数据表格和无障碍标签
- 使用示例数据演示登录、邀请用户、任务导入等交互

## 技术栈

React、TypeScript、Vite、Tailwind CSS、shadcn/ui、Radix UI、TanStack Router、TanStack Table、TanStack Query、Zustand、Recharts 和 Lucide React。使用 ESLint、Prettier、Vitest 和 Playwright 验证修改。

## 本地运行

使用 `package.json` 中指定的 pnpm 版本。

```sh
git clone https://github.com/crazychinafy/shadcn-admin.git
cd shadcn-admin
pnpm install --frozen-lockfile
pnpm dev
```

## 检查与测试

```sh
pnpm lint
pnpm build
pnpm test:browser:install
pnpm test
pnpm format:check
node scripts/check-i18n.mjs
```

生产预览启动后，可运行 Playwright 路由与交互回归。截图保存在操作系统的临时目录中，脚本会输出位置。

```sh
pnpm preview --host 127.0.0.1 --port 4173
node scripts/check-browser.mjs http://127.0.0.1:4173
```

常用文案位于 `src/locales/zh-CN/`。主题变量位于 `src/styles/theme.css`。更新 shadcn/ui 组件时，请合并现有的中文标签、主题和 RTL 适配。日历、弹窗、侧边栏、通知、命令菜单和数据表格均有本项目的定制行为。

部署到公开域名时，可将 `index.html` 中的分享图片地址设置为该站点的完整 URL。

## 来源与许可证

项目基于 [@satnaing 的 shadcn-admin](https://github.com/satnaing/shadcn-admin)。感谢原项目赞助商 [Shadcnblocks](https://www.shadcnblocks.com/admin-dashboard)。

本项目采用 [MIT 许可证](LICENSE)。
