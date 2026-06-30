export const TASK_STATUSES = ['TODO', 'IN_PROGRESS', 'DONE'] as const

export type TaskStatus = (typeof TASK_STATUSES)[number]

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  TODO: '대기',
  IN_PROGRESS: '진행',
  DONE: '완료',
}

export const TASK_LIST_SCOPES = ['all', 'created', 'assigned'] as const

export type TaskListScope = (typeof TASK_LIST_SCOPES)[number]

export const TASK_LIST_SORTS = ['createdAt-desc', 'updatedAt-desc', 'status'] as const

export type TaskListSort = (typeof TASK_LIST_SORTS)[number]
