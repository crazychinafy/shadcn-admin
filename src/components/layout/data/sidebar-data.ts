import { common } from '@/locales/zh-CN/common'
import { errors } from '@/locales/zh-CN/errors'
import { navigation } from '@/locales/zh-CN/navigation'
import {
  Construction,
  LayoutDashboard,
  Monitor,
  Bug,
  ListTodo,
  FileX,
  HelpCircle,
  Lock,
  Bell,
  Package,
  Palette,
  ServerOff,
  Settings,
  Wrench,
  UserCog,
  UserX,
  Users,
  MessagesSquare,
  ShieldCheck,
  AudioWaveform,
  Command,
  GalleryVerticalEnd,
} from 'lucide-react'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: 'satnaing',
    email: 'satnaingdev@gmail.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: common.productName,
      logo: Command,
      plan: '工作台',
    },
    {
      name: '示例运营团队',
      logo: GalleryVerticalEnd,
      plan: '企业版',
    },
    {
      name: '示例产品团队',
      logo: AudioWaveform,
      plan: '初创版',
    },
  ],
  navGroups: [
    {
      title: navigation.general,
      items: [
        {
          title: navigation.dashboard,
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: navigation.tasks,
          url: '/tasks',
          icon: ListTodo,
        },
        {
          title: navigation.apps,
          url: '/apps',
          icon: Package,
        },
        {
          title: navigation.chats,
          url: '/chats',
          badge: '3',
          icon: MessagesSquare,
        },
        {
          title: navigation.users,
          url: '/users',
          icon: Users,
        },
      ],
    },
    {
      title: navigation.pages,
      items: [
        {
          title: navigation.auth,
          icon: ShieldCheck,
          items: [
            {
              title: navigation.signIn,
              url: '/sign-in',
            },
            {
              title: navigation.alternateSignIn,
              url: '/sign-in-2',
            },
            {
              title: navigation.signUp,
              url: '/sign-up',
            },
            {
              title: navigation.forgotPassword,
              url: '/forgot-password',
            },
            {
              title: navigation.otp,
              url: '/otp',
            },
          ],
        },
        {
          title: navigation.errors,
          icon: Bug,
          items: [
            {
              title: errors.unauthorized,
              url: '/errors/unauthorized',
              icon: Lock,
            },
            {
              title: errors.forbidden,
              url: '/errors/forbidden',
              icon: UserX,
            },
            {
              title: errors.notFound,
              url: '/errors/not-found',
              icon: FileX,
            },
            {
              title: errors.server,
              url: '/errors/internal-server-error',
              icon: ServerOff,
            },
            {
              title: errors.maintenance,
              url: '/errors/maintenance-error',
              icon: Construction,
            },
          ],
        },
      ],
    },
    {
      title: navigation.other,
      items: [
        {
          title: navigation.settings,
          icon: Settings,
          items: [
            {
              title: navigation.profile,
              url: '/settings',
              icon: UserCog,
            },
            {
              title: navigation.account,
              url: '/settings/account',
              icon: Wrench,
            },
            {
              title: navigation.appearance,
              url: '/settings/appearance',
              icon: Palette,
            },
            {
              title: navigation.notifications,
              url: '/settings/notifications',
              icon: Bell,
            },
            {
              title: navigation.display,
              url: '/settings/display',
              icon: Monitor,
            },
          ],
        },
        {
          title: navigation.help,
          url: '/help-center',
          icon: HelpCircle,
        },
      ],
    },
  ],
}
