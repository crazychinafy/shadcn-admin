export const locale = 'zh-CN'

export const calendarDate = new Intl.DateTimeFormat(locale, {
  dateStyle: 'long',
})

export const calendarDay = new Intl.DateTimeFormat(locale, {
  dateStyle: 'full',
})

export const clockTime = new Intl.DateTimeFormat(locale, {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

export const number = new Intl.NumberFormat(locale)

export const money = new Intl.NumberFormat(locale, {
  style: 'currency',
  currency: 'USD',
})
