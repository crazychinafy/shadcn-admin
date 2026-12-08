# 主题源码盘点

基线为 `de00d9a`。下表按来源记录颜色及修复方向。

| 文件 | 硬编码颜色 | CSS 变量 | 浅色问题 | 深色问题 | 修复建议 |
| --- | --- | --- | --- | --- | --- |
| src/styles/theme.css | OKLCH 背景、边框、主色、图表 | 已集中 | 白底层次不足，主按钮近黑，图表偏橙 | 主按钮近白，卡片与页面层次窄 | 定义共用品牌色、语义状态色及独立主题层次 |
| src/styles/index.css | 无组件裸色 | 已消费主题变量 | 中文字体依赖系统隐式回退 | 同浅色 | 统一中英文字体回退 |
| src/context/theme-provider.tsx、src/components/theme-switch.tsx | 浏览器颜色 #020817 / #fff | 色值由独立效果维护 | 状态与全局应用分离 | 仅判断显式主题，跟随系统可能取错 | 在 Provider 随实际主题维护浏览器颜色 |
| src/features/dashboard/components/{overview,analytics-chart}.tsx | 坐标轴 #888888 | 图形已消费主题变量 | 灰色对比度需验收 | 灰色对比度需验收 | 使用语义轴色，集中设置数据系列和工具提示 |
| src/features/apps/index.tsx | blue-300、blue-50、blue-100、blue-700、blue-950、blue-900 | 部分 | 已连接卡片使用独立蓝色 | 依赖手动覆盖 | 使用品牌强调背景与边框 |
| src/features/users/data/data.ts | teal、sky、neutral、pink 状态色 | 未接入 | 状态色分散 | 多套文字覆盖 | 对应成功、信息、弱化及危险状态变量 |
| src/features/users/components/data-table-row-actions.tsx | red-500 | 未接入 | 危险动作使用独立红色 | 同浅色 | 使用危险菜单项语义 |
| src/lib/show-submitted-data.tsx | slate-950、white | 未接入 | 通知代码块突兀 | 与浮层层次脱节 | 使用弱化背景与前景色 |
| src/components/ui/{alert-dialog,dialog,sheet}.tsx | black/50 | 其余表面使用变量 | 遮罩重复定义 | 同浅色 | 统一遮罩颜色变量 |
| src/components/ui/{button,badge}.tsx | white、dark opacity | 已使用危险背景变量 | 危险文字未语义化 | 手动透明度影响对比 | 定义危险前景及状态 |
| src/features/settings/appearance/appearance-form.tsx、src/assets/custom/icon-theme-*.tsx | #ecedef、#fff、#d9d9d9、#c0c4c4、#1d2b3f、#0d1628、#426187、#2a62bc、#2f5491、#17273f、slate 及 white | 部分 | 缩略图与实际主题分离 | 同浅色 | 让示意图引用独立主题预览变量 |
| src/assets/custom/icon-layout-*.tsx、src/assets/custom/icon-sidebar-*.tsx | 白色线条、圆点及固定透明度 | 其余使用主题色 | 局部插图配色 | 同浅色 | 根据插图对应的表面使用语义前景 |
| src/assets/brand-icons/ | 商标标准色 | 独立品牌资源 | 原色保留 | 检查深色可读性 | 保留第三方商标 |
| index.html、public/images/、src/features/auth/sign-in/assets/ | 初始 #fff、固定颜色的图标及旧版截图 | 独立图片 | 分享与登录截图包含旧界面 | 同浅色 | 同步浏览器色与品牌素材，重新检查两套登录配图 |

预计修改上述主题、组件及资源，并在完成中文排版后通过项目的 Chromium 配置验收浅色、深色及跟随系统模式。
