# 简体中文源码盘点

基线为 `de00d9a`。源码语言为英文，尚无统一中文词库。以下原文为定位样例。路由文件保留 URL，按对应功能入口检查。各项待实施。

| 文件或目录 | 英文原文 | 中文化位置 | 统一文案 | 第三方默认英文 | 状态 |
| --- | --- | --- | --- | --- | --- |
| index.html | Shadcn Admin / Admin Dashboard UI built with Shadcn and Vite. | 页面标题、页面语言、分享元数据 | 无 | 无 | 待改 |
| src/components/layout/ | General / Dashboard / Tasks / Sponsored / Add team | 导航、品牌、用户菜单、团队切换及赞助入口 | 侧栏与命令菜单共用导航数据 | 无 | 待改 |
| src/assets/logo.tsx | Shadcn-Admin | SVG 可访问标题 | 无 | 无 | 待改 |
| src/components/config-drawer.tsx、theme-switch.tsx | Theme Settings / System / Reset all settings to default values | 主题菜单、布局选项、重置、无障碍标签 | 各入口独立 | 无 | 待改 |
| src/components/command-menu.tsx、search.tsx、skip-to-main.tsx | Type a command or search… / No results found. | 搜索按钮、空状态、键盘导航和跳转链接 | 无 | cmdk 列表标签需检查 | 待改 |
| src/components/profile-dropdown.tsx、sign-out-dialog.tsx、confirm-dialog.tsx、password-input.tsx | New Team / Sign out / Cancel / Show password | 账户菜单、确认与密码显示 | 无 | 无 | 待改 |
| src/components/data-table/ | Toggle columns / Rows per page / Clear selection / No results found. | 排序、筛选、分页、列控制及批量操作 | 共用组件，显示名称需传入 | 下拉与命令列表需检查 | 待改 |
| src/components/ui/ | Close / Sidebar / Displays the mobile sidebar. | Dialog、Sheet、Sidebar、Command、Calendar、Toast 及表单 | 无 | DayPicker、Sonner、cmdk 默认标签需检查 | 待改 |
| src/components/date-picker.tsx、select-dropdown.tsx | Select / MMM d, yyyy | 日期按钮、选择框提示 | 无 | date-fns 默认区域需替换 | 待改 |
| src/features/dashboard/ | Dashboard / Total Revenue / Recent Sales / Traffic Overview | 导航、指标、演示姓名、图表坐标轴、工具提示与金额 | 无 | Recharts 工具提示默认使用数据键 | 待改 |
| src/features/tasks/ | Tasks / Import Tasks / In Progress / Title is required. | 表格、筛选、表单、操作、状态与 Faker 示例 | 状态数据与编辑表单重复定义 | Zod 默认消息需检查 | 待改 |
| src/features/users/ | User List / Invite User / Superadmin / Active | 表格、筛选、表单、批量操作、角色与 Faker 示例 | 角色共用，状态仍分散 | Zod 默认消息需检查 | 待改 |
| src/features/apps/ | All Apps / Not Connected / Ascending / Connect with Telegram for real-time communication. | 筛选、排序、卡片说明与状态 | 无 | 无 | 待改 |
| src/features/chats/ | Inbox / New message / Search chat... / Your messages | 会话、搜索、空状态、收件人及 convo.json 示例 | 无 | date-fns 默认区域需替换 | 待改 |
| src/features/auth/ | Sign in / Email / Confirm Password / One-Time Password | 两种登录页、注册、找回、OTP、验证、协议与提示 | 无 | Zod 默认消息和 OTP 标签需检查 | 待改 |
| src/features/settings/ | Profile / Account / Appearance / Notifications / Display | 五个设置页的标题、说明、表单与语言显示名 | 导航名称重复 | Zod、DayPicker 默认语言需检查 | 待改 |
| src/features/errors/、src/routes/(errors)/、src/routes/_authenticated/errors/ | Unauthorized Access / Access Forbidden / Oops! Page Not Found! / Back to Home | 401、403、404、500、503 和后台错误预览 | 无 | 无 | 待改 |
| src/routes/_authenticated/help-center/、src/components/coming-soon.tsx | Coming Soon! | 帮助中心占位内容与中文示例 | 无 | 无 | 待改 |
| src/main.tsx、src/lib/ | Session expired! / Internal Server Error! / You submitted the following values: | Query 错误、Toast 和演示提交反馈 | 无 | HTTP 错误可能携带英文 | 待改 |
| src/config/、src/context/、src/hooks/、src/stores/ | Inter / Manrope / system | 字体技术名保留，主题默认值单独调整，内部状态和 URL 参数保持 | 不适用 | 无 | 已盘点 |
| src/**/*.test.ts(x) | Open theme settings / Email / Import Tasks 等 | 中文可访问名称、提示断言、筛选等 | 部分测试使用独立英文夹具 | Chromium Vitest Browser | 待调整 |
| README.md | Shadcn Admin Dashboard | 项目介绍、运行说明及许可 | 无 | 无 | 待改 |

## 预计修改范围

优先新增 `src/locales/zh-CN/`，按导航、公共操作、表格、校验和业务模块复用。预计修改上表用户界面、数据与断言所列现有文件，并新增扫描脚本、测试和交付文档。现有帮助中心为占位页。任务管理、用户管理和认证中的演示或禁用功能按原交互能力验收，避免把验收清单中的名称当作新增业务需求。
