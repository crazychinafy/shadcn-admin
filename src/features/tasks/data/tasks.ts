import { fakerZH_CN as faker } from '@faker-js/faker'

// Set a fixed seed for consistent data generation
faker.seed(12345)

const subjects = ['用户权限', '消息列表', '数据概览', '应用配置', '导入流程']
const actions = ['检查', '更新', '整理', '优化', '补充', '验证', '修复']

export const tasks = Array.from({ length: 100 }, (_, index) => {
  const statuses = [
    'todo',
    'in progress',
    'done',
    'canceled',
    'backlog',
  ] as const
  const labels = ['bug', 'feature', 'documentation'] as const
  const priorities = ['low', 'medium', 'high'] as const

  return {
    id: `TASK-${faker.number.int({ min: 1000, max: 9999 })}`,
    title: `第 ${Math.floor(index / 35) + 1} 批：${actions[index % actions.length]}${subjects[index % subjects.length]}`,
    status: faker.helpers.arrayElement(statuses),
    label: faker.helpers.arrayElement(labels),
    priority: faker.helpers.arrayElement(priorities),
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
    assignee: faker.person.fullName(),
    description: '记录当前进展，核对验收条件并补充操作说明。',
    dueDate: faker.date.future(),
  }
})
