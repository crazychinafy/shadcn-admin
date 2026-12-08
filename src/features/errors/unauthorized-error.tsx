import { useNavigate, useRouter } from '@tanstack/react-router'
import { common } from '@/locales/zh-CN/common'
import { errors } from '@/locales/zh-CN/errors'
import { Button } from '@/components/ui/button'

export function UnauthorisedError() {
  const navigate = useNavigate()
  const { history } = useRouter()
  return (
    <div className='h-svh'>
      <div className='m-auto flex h-full w-full flex-col items-center justify-center gap-2'>
        <h1 className='text-[7rem] leading-tight font-bold'>401</h1>
        <span className='font-medium'>{errors.unauthorized}</span>
        <p className='text-center text-muted-foreground'>
          请使用具有访问权限的账户登录。
        </p>
        <div className='mt-6 flex gap-4'>
          <Button variant='outline' onClick={() => history.go(-1)}>
            {common.back}
          </Button>
          <Button onClick={() => navigate({ to: '/' })}>{common.home}</Button>
        </div>
      </div>
    </div>
  )
}
