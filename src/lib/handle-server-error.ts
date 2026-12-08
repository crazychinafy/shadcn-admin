import { AxiosError } from 'axios'
import { errors } from '@/locales/zh-CN/errors'
import { toast } from 'sonner'

export function handleServerError(error: unknown) {
  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.log(error)
  }

  let errMsg: string = errors.unexpected

  if (
    error &&
    typeof error === 'object' &&
    'status' in error &&
    Number(error.status) === 204
  ) {
    errMsg = errors.noContent
  }

  if (error instanceof AxiosError) {
    const title = error.response?.data?.title
    if (typeof title === 'string' && /\p{Script=Han}/u.test(title)) {
      errMsg = title
    }
  }

  toast.error(errMsg)
}
