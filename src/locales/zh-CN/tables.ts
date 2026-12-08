export const tables = {
  selectAll: '全选',
  selectRow: '选择此行',
  clearSelection: '清除选择',
  columns: '显示列',
  fullName: '姓名',
  phoneNumber: '手机号码',
  taskTitle: '任务标题',
  priority: '优先级',
  rowsPerPage: '每页行数',
  firstPage: '前往首页',
  previousPage: '上一页',
  nextPage: '下一页',
  lastPage: '前往末页',
  page: (current: number, total: number) =>
    total ? `第 ${current} 页，共 ${total} 页` : '共 0 页',
  goToPage: (page: number) => `前往第 ${page} 页`,
  selected: (count: number) => `已选择 ${count} 项`,
  bulkActions: (count: number, entity: string) =>
    `对已选择的 ${count} 个${entity}执行批量操作`,
  ascending: '升序',
  descending: '降序',
  hide: '隐藏此列',
} as const
