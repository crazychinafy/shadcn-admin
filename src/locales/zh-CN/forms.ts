export const forms = {
  required: (field: string) => `请输入${field}。`,
  select: (field: string) => `请选择${field}。`,
  minLength: (field: string, min: number) => `${field}至少需要 ${min} 个字符。`,
  maxLength: (field: string, max: number) => `${field}最多允许 ${max} 个字符。`,
  invalidEmail: '请输入有效的邮箱地址。',
  passwordMismatch: '两次输入的密码不一致。',
} as const
