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
import { OtpForm } from './components/otp-form'

export function Otp() {
  return (
    <AuthLayout>
      <Card className='max-w-md gap-4'>
        <CardHeader>
          <CardTitle
            role='heading'
            aria-level={2}
            className='text-base tracking-tight'
          >
            {navigation.otp}
          </CardTitle>
          <CardDescription>请输入发到你邮箱的验证码。</CardDescription>
        </CardHeader>
        <CardContent>
          <OtpForm />
        </CardContent>
        <CardFooter>
          <p className='px-8 text-center text-sm text-muted-foreground'>
            没有收到验证码？
            <Link
              to='/sign-in'
              className='underline underline-offset-4 hover:text-primary'
            >
              重新发送
            </Link>
            .
          </p>
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
