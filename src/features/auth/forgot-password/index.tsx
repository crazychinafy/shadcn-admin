import { Link } from '@tanstack/react-router'
import { navigation } from '@/locales/zh-CN/navigation'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { AuthLayout } from '../auth-layout'
import { ForgotPasswordForm } from './components/forgot-password-form'

export function ForgotPassword() {
  return (
    <AuthLayout>
      <Card className='max-w-sm gap-4 sm:min-w-sm'>
        <CardHeader>
          <CardTitle
            role='heading'
            aria-level={2}
            className='text-lg tracking-tight'
          >
            {navigation.forgotPassword}
          </CardTitle>
          <CardDescription>
            请输入注册邮箱，我们会向你发送密码重置链接。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ForgotPasswordForm />
        </CardContent>
        <CardFooter>
          <p className='mx-auto px-8 text-center text-sm text-balance text-muted-foreground'>
            还没有账户？
            <Link
              to='/sign-up'
              className='underline underline-offset-4 hover:text-primary'
            >
              {navigation.signUp}
            </Link>
            .
          </p>
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
