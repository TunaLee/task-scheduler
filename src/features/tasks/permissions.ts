type TaskActor = {
  creatorId: string
  assignees: Array<{ id: string }>
}

export function isTaskCreator(task: TaskActor, userId: string) {
  return task.creatorId === userId
}

export function isTaskAssignee(task: TaskActor, userId: string) {
  return task.assignees.some((assignee) => assignee.id === userId)
}

export function canEditTask(task: TaskActor, userId: string) {
  return isTaskCreator(task, userId) || isTaskAssignee(task, userId)
}

export function canDeleteTask(task: TaskActor, userId: string) {
  return canEditTask(task, userId)
}

export function canChangeTaskStatus(task: TaskActor, userId: string) {
  return canEditTask(task, userId)
}
