import { z } from 'zod'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { common } from '@/locales/zh-CN/common'
import { showSubmittedData } from '@/lib/show-submitted-data'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

const formSchema = z.object({
  file: z
    .instanceof(FileList)
    .refine((files) => files.length > 0, {
      message: '请选择要上传的文件。',
    })
    .refine(
      (files) => ['text/csv'].includes(files?.[0]?.type),
      '请选择 CSV 格式的文件。'
    ),
})

type TaskImportDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function TasksImportDialog({
  open,
  onOpenChange,
}: TaskImportDialogProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { file: undefined },
  })

  const fileRef = form.register('file')
  const file = useWatch({ control: form.control, name: 'file' })

  const onSubmit = () => {
    const file = form.getValues('file')

    if (file && file[0]) {
      const fileDetails = {
        name: file[0].name,
        size: file[0].size,
        type: file[0].type,
      }
      showSubmittedData(fileDetails, '已导入以下文件：')
    }
    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(val) => {
        onOpenChange(val)
        form.reset()
      }}
    >
      <DialogContent className='gap-2 sm:max-w-sm'>
        <DialogHeader className='text-start'>
          <DialogTitle>导入任务</DialogTitle>
          <DialogDescription>从 CSV 文件导入任务。</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form id='task-import-form' onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
              control={form.control}
              name='file'
              render={() => (
                <FormItem className='my-2'>
                  <FormLabel>文件</FormLabel>
                  <div className='relative flex min-w-0 items-center gap-3 rounded-md border border-input p-2 text-sm focus-within:ring-2 focus-within:ring-ring'>
                    <FormControl>
                      <Input
                        type='file'
                        accept='text/csv'
                        {...fileRef}
                        className='absolute inset-0 size-full cursor-pointer opacity-0'
                      />
                    </FormControl>
                    <span aria-hidden='true' className='shrink-0 font-medium'>
                      选择文件
                    </span>
                    <span
                      aria-hidden='true'
                      className='truncate text-muted-foreground'
                    >
                      {file?.[0]?.name ?? '未选择文件'}
                    </span>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
        <DialogFooter className='gap-2'>
          <DialogClose asChild>
            <Button variant='outline'>{common.close}</Button>
          </DialogClose>
          <Button type='submit' form='task-import-form'>
            导入
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
