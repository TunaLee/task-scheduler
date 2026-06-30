import { z } from 'zod'
import { TASK_LIST_SCOPES, TASK_LIST_SORTS, TASK_STATUSES } from './constants'

const requiredTrimmedString = (message: string) => z.string().trim().min(1, message)

export const createTaskSchema = z.object({
  title: requiredTrimmedString('Title is required.'),
  description: requiredTrimmedString('Description is required.'),
  status: z.enum(TASK_STATUSES),
  assigneeIds: z.array(z.string().trim().min(1)).default([]),
})

export const updateTaskSchema = createTaskSchema

export const changeTaskStatusSchema = z.object({
  status: z.enum(TASK_STATUSES),
})

export const taskListFilterSchema = z.object({
  q: z.string().trim().optional(),
  scope: z.enum(TASK_LIST_SCOPES).optional(),
  status: z.enum(TASK_STATUSES).optional(),
  sort: z.enum(TASK_LIST_SORTS).optional(),
})

export type CreateTaskInput = z.infer<typeof createTaskSchema>
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>
export type ChangeTaskStatusInput = z.infer<typeof changeTaskStatusSchema>
export type TaskListFilterInput = z.infer<typeof taskListFilterSchema>
