import { Shield, UserCheck, Users, CreditCard } from 'lucide-react'
import { type UserStatus } from './schema'

export const callTypes = new Map<UserStatus, string>([
  ['active', 'border-success/30 bg-success/10 text-success-text'],
  ['inactive', 'border-border bg-muted text-muted-foreground'],
  ['invited', 'border-info/30 bg-info/10 text-info-text'],
  ['suspended', 'border-destructive/30 bg-destructive/10 text-destructive'],
])

export const userStatusText = {
  active: '已启用',
  inactive: '未启用',
  invited: '已邀请',
  suspended: '已停用',
} satisfies Record<UserStatus, string>

export const roles = [
  {
    label: '超级管理员',
    value: 'superadmin',
    icon: Shield,
  },
  {
    label: '管理员',
    value: 'admin',
    icon: UserCheck,
  },
  {
    label: '经理',
    value: 'manager',
    icon: Users,
  },
  {
    label: '收银员',
    value: 'cashier',
    icon: CreditCard,
  },
] as const
