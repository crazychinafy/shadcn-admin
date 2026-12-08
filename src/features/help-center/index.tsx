import { Link } from '@tanstack/react-router'
import { navigation } from '@/locales/zh-CN/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'

export function HelpCenter() {
  return (
    <>
      <Header>
        <Search className='me-auto' />
        <ThemeSwitch />
        <ConfigDrawer />
        <ProfileDropdown />
      </Header>
      <Main className='space-y-4'>
        <h1 className='text-2xl font-bold tracking-tight'>{navigation.help}</h1>
        <Card className='max-w-2xl'>
          <CardHeader>
            <CardTitle>使用指南</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3 text-sm text-muted-foreground'>
            <p>通过侧边栏或顶部搜索进入所需功能。</p>
            <ul className='list-disc space-y-2 ps-5'>
              <li>
                在{' '}
                <Link className='underline' to='/tasks'>
                  {navigation.tasks}
                </Link>{' '}
                中按状态或优先级筛选任务。
              </li>
              <li>
                在{' '}
                <Link className='underline' to='/users'>
                  {navigation.users}
                </Link>{' '}
                中按用户名、状态或角色查找用户。
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card className='max-w-2xl'>
          <CardHeader>
            <CardTitle>常见问题</CardTitle>
          </CardHeader>
          <CardContent className='space-y-4 text-sm'>
            <details>
              <summary className='cursor-pointer font-medium'>
                如何切换主题？
              </summary>
              <p className='mt-2 text-muted-foreground'>
                打开顶部主题菜单，选择浅色、深色或跟随系统。
              </p>
            </details>
            <details>
              <summary className='cursor-pointer font-medium'>
                如何联系支持或反馈问题？
              </summary>
              <p className='mt-2 text-muted-foreground'>
                此演示环境暂未配置支持渠道。记录问题出现时的页面、操作步骤和提示信息，便于交由实际部署方排查。
              </p>
            </details>
          </CardContent>
        </Card>
      </Main>
    </>
  )
}
