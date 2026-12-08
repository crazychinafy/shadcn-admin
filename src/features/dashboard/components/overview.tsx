import { money } from '@/locales/zh-CN/format'
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts'

const data = [
  {
    name: '1月',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: '2月',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: '3月',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: '4月',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: '5月',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: '6月',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: '7月',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: '8月',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: '9月',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: '10月',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: '11月',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: '12月',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
]

export function Overview() {
  return (
    <ResponsiveContainer width='100%' height={350}>
      <BarChart data={data}>
        <XAxis
          dataKey='name'
          stroke='var(--muted-foreground)'
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          direction='ltr'
          width={80}
          stroke='var(--muted-foreground)'
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value: number) => money.format(value)}
        />
        <Tooltip
          cursor={{ fill: 'var(--muted)' }}
          formatter={(value) => money.format(Number(value))}
        />
        <Bar
          dataKey='total'
          name='收入'
          fill='var(--chart-1)'
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
