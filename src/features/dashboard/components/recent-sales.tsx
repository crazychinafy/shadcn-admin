import { money } from '@/locales/zh-CN/format'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export function RecentSales() {
  return (
    <div className='space-y-8'>
      <div className='flex items-center gap-4'>
        <Avatar className='h-9 w-9'>
          <AvatarImage src='/avatars/01.png' alt='' />
          <AvatarFallback>林</AvatarFallback>
        </Avatar>
        <div className='flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-2 gap-y-1'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>林悦</p>
            <p className='text-sm [overflow-wrap:anywhere] text-muted-foreground'>
              olivia.martin@email.com
            </p>
          </div>
          <div className='font-medium'>+{money.format(1999)}</div>
        </div>
      </div>
      <div className='flex items-center gap-4'>
        <Avatar className='flex h-9 w-9 items-center justify-center space-y-0 border'>
          <AvatarImage src='/avatars/02.png' alt='' />
          <AvatarFallback>李</AvatarFallback>
        </Avatar>
        <div className='flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-2 gap-y-1'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>李晨</p>
            <p className='text-sm [overflow-wrap:anywhere] text-muted-foreground'>
              jackson.lee@email.com
            </p>
          </div>
          <div className='font-medium'>+{money.format(39)}</div>
        </div>
      </div>
      <div className='flex items-center gap-4'>
        <Avatar className='h-9 w-9'>
          <AvatarImage src='/avatars/03.png' alt='' />
          <AvatarFallback>陈</AvatarFallback>
        </Avatar>
        <div className='flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-2 gap-y-1'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>陈思雨</p>
            <p className='text-sm [overflow-wrap:anywhere] text-muted-foreground'>
              isabella.nguyen@email.com
            </p>
          </div>
          <div className='font-medium'>+{money.format(299)}</div>
        </div>
      </div>

      <div className='flex items-center gap-4'>
        <Avatar className='h-9 w-9'>
          <AvatarImage src='/avatars/04.png' alt='' />
          <AvatarFallback>金</AvatarFallback>
        </Avatar>
        <div className='flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-2 gap-y-1'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>金宇</p>
            <p className='text-sm [overflow-wrap:anywhere] text-muted-foreground'>
              will@email.com
            </p>
          </div>
          <div className='font-medium'>+{money.format(99)}</div>
        </div>
      </div>

      <div className='flex items-center gap-4'>
        <Avatar className='h-9 w-9'>
          <AvatarImage src='/avatars/05.png' alt='' />
          <AvatarFallback>周</AvatarFallback>
        </Avatar>
        <div className='flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-2 gap-y-1'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>周晓</p>
            <p className='text-sm [overflow-wrap:anywhere] text-muted-foreground'>
              sofia.davis@email.com
            </p>
          </div>
          <div className='font-medium'>+{money.format(39)}</div>
        </div>
      </div>
    </div>
  )
}
