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
import { SignUpForm } from './components/sign-up-form'

export function SignUp() {
  return (
    <AuthLayout>
      <Card className='max-w-sm gap-4'>
        <CardHeader>
          <CardTitle
            role='heading'
            aria-level={2}
            className='text-lg tracking-tight'
          >
            {navigation.signUp}
          </CardTitle>
          <CardDescription>
            请输入邮箱和密码以创建账户。 <br />
            已有账户？
            <Link
              to='/sign-in'
              className='underline underline-offset-4 hover:text-primary'
            >
              {navigation.signIn}
            </Link>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SignUpForm />
        </CardContent>
        <CardFooter>
          <p className='px-8 text-center text-sm text-muted-foreground'>
            创建账户即表示你同意
            <a
              href='/terms'
              className='underline underline-offset-4 hover:text-primary'
            >
              服务条款
            </a>
            和
            <a
              href='/privacy'
              className='underline underline-offset-4 hover:text-primary'
            >
              隐私政策
            </a>
            .
          </p>
        </CardFooter>
      </Card>
    </AuthLayout>
  )
}
