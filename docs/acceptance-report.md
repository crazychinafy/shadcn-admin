# 管理后台验收报告

验收日期为 2026 年 12 月 8 日。基线提交为 `de00d9a`，交付分支为 `feat/chinese-admin-theme`。

## 页面与组件

| 范围       | 中文化内容                                                                           |
| ---------- | ------------------------------------------------------------------------------------ |
| 全局布局   | 产品名、侧边栏、用户及团队菜单、全局搜索、键盘操作提示、主题菜单与主题设置抽屉       |
| 数据概览   | 指标、最近交易、图表、流量分析、坐标轴、图例、提示和模拟数据                         |
| 任务管理   | 列表、状态、优先级、分类、筛选、分页、操作菜单、新增和编辑、删除、批量操作、导入导出 |
| 用户管理   | 列表、状态、角色、筛选、分页、列显示、新增和编辑、邀请、删除和批量操作               |
| 应用管理   | 应用说明、连接状态、筛选和排序，保留第三方品牌                                       |
| 消息中心   | 会话列表、中文会话、搜索、消息输入、新建聊天和空状态                                 |
| 身份验证   | 登录、双栏登录、注册、忘记密码、验证码、退出登录、表单验证和操作提示                 |
| 设置       | 个人资料、账户、外观、通知、显示，含日期选择和字段验证                               |
| 错误与帮助 | 401、403、404、500、503、后台错误预览、使用指南、常见问题                            |

共用组件覆盖 Command、Dialog、AlertDialog、Sheet、Sidebar、DropdownMenu、Select、Calendar、DataTable、分页、Toast、Tooltip 和 Form。应用沿用既有路由、URL 查询字段、业务枚举与表单提交字段。

## 自动化与浏览器

| 检查                          | 实际结果                                                                                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm lint`                   | 通过                                                                                                                                             |
| `pnpm build`                  | TypeScript 和 Vite 生产构建通过                                                                                                                  |
| `pnpm test`                   | Chromium 下 21 个测试文件、130 项通过                                                                                                            |
| `pnpm format:check`           | 通过。仓库的 Prettier 行尾策略适配 Windows 和 LF 检出                                                                                            |
| `node scripts/check-i18n.mjs` | 扫描结果为 0 个可见普通英文候选。临时注入的英文按钮正文和英文无障碍标签均被检出                                                                  |
| Playwright 页面与布局         | 浅色和深色各 42 次，共 84 次通过。六个视口均检查页面识别、主题色和整页横向溢出                                                                   |
| Playwright 交互               | 侧栏导航和布局、全局搜索、主题切换与重置、跟随系统、刷新与跳转保持、列菜单、筛选、分页、表单、任务文件选择及提交、应用筛选、会话和身份验证均通过 |
| Playwright 补充路由           | 4 个设置子页、5 个后台错误预览通过。五个独立错误页也在主回归中通过                                                                               |
| 视觉检查                      | 1440 × 900 和 375 × 812 的浅色与深色截图共 32 张，覆盖数据概览、用户、任务、应用、聊天、设置、登录和主题设置抽屉                                 |

六个检查视口为 1920 × 1080、1440 × 900、1024 × 768、768 × 1024、390 × 844、375 × 812。视觉复查发现 1024 像素宽度下指标卡数字挤出及分页摘要换行，已调整指标网格和分页布局，并在最终构建重跑六视口检查。最窄视口内宽表格仍可横向滚动。

Playwright 使用 Windows 上的 Chromium 和 `zh-CN` 上下文访问生产预览。本会话没有可用于该流程的 Browser 技能，使用仓库已有 Playwright。完整截图位于本机临时目录 `C:/Users/Administrator/AppData/Local/Temp/chinese-admin-qa-i49OkC`，可通过 README 中的命令重建。

## 英文分类

运行时检查与静态扫描结合验收。扫描覆盖 JSX 文字、常见用户可见属性、配置、验证和通知上下文、HTML 元数据和静态 JSON。第三方品牌、技术名词、按键缩写、示例邮箱、标识符、URL、API 字段和测试夹具归入明确类别。动态业务内容和图片通过对应页面的浏览器检查补充验证。

## 主题与已知边界

品牌主色为 `#2563EB`，两套主题共用品牌变量，各自配置了表面、次级文字、状态色和图表色。默认浅色，主题设置会保留既有 Cookie 机制。主要色对及对比度见 [主题设计](theme-design.md)。

- Vite 对超过 500 kB 的产物给出体积提醒，生产构建成功。基线构建也存在这一提醒。
- 原项目的演示功能继续以本地界面流程验收。实际发信、第三方登录、应用连接、聊天传输和条款或隐私页面需要部署项目提供服务或内容。
- 浏览器回归使用 Chromium 的桌面与移动视口模拟。没有运行 Safari、Firefox 或真实移动设备。

## 修改文件清单

- `.prettierignore`
- `.prettierrc`
- `docs/acceptance-report.md`
- `docs/i18n-audit.md`
- `docs/i18n-implementation.md`
- `docs/theme-audit.md`
- `docs/theme-design.md`
- `index.html`
- `public/images/favicon.png`
- `public/images/favicon.svg`
- `public/images/favicon_light.png`
- `public/images/favicon_light.svg`
- `public/images/shadcn-admin.png`
- `README.md`
- `scripts/check-browser.mjs`
- `scripts/check-i18n.mjs`
- `src/assets/custom/icon-layout-compact.tsx`
- `src/assets/custom/icon-layout-default.tsx`
- `src/assets/custom/icon-sidebar-floating.tsx`
- `src/assets/custom/icon-theme-dark.tsx`
- `src/assets/custom/icon-theme-light.tsx`
- `src/assets/custom/icon-theme-system.tsx`
- `src/assets/logo.tsx`
- `src/components/coming-soon.tsx`
- `src/components/command-menu.tsx`
- `src/components/config-drawer.test.tsx`
- `src/components/config-drawer.tsx`
- `src/components/confirm-dialog.test.tsx`
- `src/components/confirm-dialog.tsx`
- `src/components/data-table/bulk-actions.tsx`
- `src/components/data-table/column-header.tsx`
- `src/components/data-table/faceted-filter.tsx`
- `src/components/data-table/pagination.tsx`
- `src/components/data-table/toolbar.tsx`
- `src/components/data-table/view-options.tsx`
- `src/components/date-picker.tsx`
- `src/components/layout/app-title.tsx`
- `src/components/layout/data/sidebar-data.ts`
- `src/components/layout/header.tsx`
- `src/components/layout/main.tsx`
- `src/components/layout/nav-user.tsx`
- `src/components/layout/sidebar-sponsors.tsx`
- `src/components/layout/team-switcher.tsx`
- `src/components/layout/top-nav.tsx`
- `src/components/navigation-progress.tsx`
- `src/components/password-input.test.tsx`
- `src/components/password-input.tsx`
- `src/components/profile-dropdown.tsx`
- `src/components/search.tsx`
- `src/components/select-dropdown.tsx`
- `src/components/sign-out-dialog.test.tsx`
- `src/components/sign-out-dialog.tsx`
- `src/components/skip-to-main.tsx`
- `src/components/theme-switch.tsx`
- `src/components/ui/alert-dialog.tsx`
- `src/components/ui/badge.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/calendar.tsx`
- `src/components/ui/command.tsx`
- `src/components/ui/dialog.tsx`
- `src/components/ui/sheet.tsx`
- `src/components/ui/sidebar.tsx`
- `src/components/ui/sonner.tsx`
- `src/context/search-provider.test.tsx`
- `src/context/theme-provider.tsx`
- `src/features/apps/data/apps.tsx`
- `src/features/apps/index.tsx`
- `src/features/auth/auth-layout.tsx`
- `src/features/auth/forgot-password/components/forgot-password-form.test.tsx`
- `src/features/auth/forgot-password/components/forgot-password-form.tsx`
- `src/features/auth/forgot-password/index.tsx`
- `src/features/auth/otp/components/otp-form.test.tsx`
- `src/features/auth/otp/components/otp-form.tsx`
- `src/features/auth/otp/index.tsx`
- `src/features/auth/sign-in/assets/dashboard-dark.png`
- `src/features/auth/sign-in/assets/dashboard-light.png`
- `src/features/auth/sign-in/components/user-auth-form.test.tsx`
- `src/features/auth/sign-in/components/user-auth-form.tsx`
- `src/features/auth/sign-in/index.tsx`
- `src/features/auth/sign-in/sign-in-2.tsx`
- `src/features/auth/sign-up/components/sign-up-form.test.tsx`
- `src/features/auth/sign-up/components/sign-up-form.tsx`
- `src/features/auth/sign-up/index.tsx`
- `src/features/chats/components/new-chat.tsx`
- `src/features/chats/data/convo.json`
- `src/features/chats/index.tsx`
- `src/features/dashboard/components/analytics.tsx`
- `src/features/dashboard/components/analytics-chart.tsx`
- `src/features/dashboard/components/overview.tsx`
- `src/features/dashboard/components/recent-sales.tsx`
- `src/features/dashboard/index.tsx`
- `src/features/errors/forbidden.tsx`
- `src/features/errors/general-error.tsx`
- `src/features/errors/maintenance-error.tsx`
- `src/features/errors/not-found-error.tsx`
- `src/features/errors/unauthorized-error.tsx`
- `src/features/help-center/index.tsx`
- `src/features/settings/account/account-form.tsx`
- `src/features/settings/account/index.tsx`
- `src/features/settings/appearance/appearance-form.tsx`
- `src/features/settings/appearance/index.tsx`
- `src/features/settings/components/content-section.tsx`
- `src/features/settings/components/sidebar-nav.tsx`
- `src/features/settings/display/display-form.tsx`
- `src/features/settings/display/index.tsx`
- `src/features/settings/index.tsx`
- `src/features/settings/notifications/index.tsx`
- `src/features/settings/notifications/notifications-form.tsx`
- `src/features/settings/profile/index.tsx`
- `src/features/settings/profile/profile-form.tsx`
- `src/features/tasks/components/data-table-bulk-actions.tsx`
- `src/features/tasks/components/data-table-row-actions.tsx`
- `src/features/tasks/components/tasks-columns.tsx`
- `src/features/tasks/components/tasks-dialogs.tsx`
- `src/features/tasks/components/tasks-import-dialog.test.tsx`
- `src/features/tasks/components/tasks-import-dialog.tsx`
- `src/features/tasks/components/tasks-multi-delete-dialog.test.tsx`
- `src/features/tasks/components/tasks-multi-delete-dialog.tsx`
- `src/features/tasks/components/tasks-mutate-drawer.test.tsx`
- `src/features/tasks/components/tasks-mutate-drawer.tsx`
- `src/features/tasks/components/tasks-primary-buttons.tsx`
- `src/features/tasks/components/tasks-table.tsx`
- `src/features/tasks/data/data.tsx`
- `src/features/tasks/data/tasks.ts`
- `src/features/tasks/index.tsx`
- `src/features/users/components/data-table-bulk-actions.tsx`
- `src/features/users/components/data-table-row-actions.tsx`
- `src/features/users/components/users-action-dialog.test.tsx`
- `src/features/users/components/users-action-dialog.tsx`
- `src/features/users/components/users-columns.tsx`
- `src/features/users/components/users-delete-dialog.test.tsx`
- `src/features/users/components/users-delete-dialog.tsx`
- `src/features/users/components/users-invite-dialog.test.tsx`
- `src/features/users/components/users-invite-dialog.tsx`
- `src/features/users/components/users-multi-delete-dialog.test.tsx`
- `src/features/users/components/users-multi-delete-dialog.tsx`
- `src/features/users/components/users-primary-buttons.tsx`
- `src/features/users/components/users-table.tsx`
- `src/features/users/data/data.ts`
- `src/features/users/data/users.ts`
- `src/features/users/index.tsx`
- `src/lib/handle-server-error.test.ts`
- `src/lib/handle-server-error.ts`
- `src/lib/show-submitted-data.tsx`
- `src/locales/zh-CN/common.ts`
- `src/locales/zh-CN/errors.ts`
- `src/locales/zh-CN/format.ts`
- `src/locales/zh-CN/forms.ts`
- `src/locales/zh-CN/navigation.ts`
- `src/locales/zh-CN/tables.ts`
- `src/main.tsx`
- `src/routes/_authenticated/help-center/index.tsx`
- `src/styles/index.css`
- `src/styles/theme.css`
- `src/tanstack-table.d.ts`
