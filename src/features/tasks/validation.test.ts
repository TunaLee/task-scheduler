import { describe, expect, it } from 'vitest'
import {
  changeTaskStatusSchema,
  createTaskSchema,
  taskListFilterSchema,
  updateTaskSchema,
} from './validation'

describe('createTaskSchema', () => {
  it('accepts valid task input', () => {
    const result = createTaskSchema.safeParse({
      title: 'Ship PRD',
      description: 'Write and finalize the product requirements doc.',
      status: 'TODO',
      assigneeIds: ['user-1', 'user-2'],
    })

    expect(result.success).toBe(true)
  })

  it('rejects blank title and description', () => {
    const result = createTaskSchema.safeParse({
      title: '   ',
      description: '   ',
      status: 'TODO',
      assigneeIds: [],
    })

    expect(result.success).toBe(false)
  })

  it('rejects invalid status values', () => {
    const result = createTaskSchema.safeParse({
      title: 'Valid title',
      description: 'Valid description',
      status: 'BLOCKED',
      assigneeIds: [],
    })

    expect(result.success).toBe(false)
  })
})

describe('updateTaskSchema', () => {
  it('accepts valid update input', () => {
    const result = updateTaskSchema.safeParse({
      title: 'Updated title',
      description: 'Updated description',
      status: 'DONE',
      assigneeIds: ['user-1'],
    })

    expect(result.success).toBe(true)
  })
})

describe('changeTaskStatusSchema', () => {
  it('accepts allowed statuses', () => {
    const result = changeTaskStatusSchema.safeParse({ status: 'IN_PROGRESS' })
    expect(result.success).toBe(true)
  })

  it('rejects unknown statuses', () => {
    const result = changeTaskStatusSchema.safeParse({ status: 'ARCHIVED' })
    expect(result.success).toBe(false)
  })
})

describe('taskListFilterSchema', () => {
  it('accepts valid search, scope, status, and sort values', () => {
    const result = taskListFilterSchema.safeParse({
      q: 'docs',
      scope: 'assigned',
      status: 'DONE',
      sort: 'updatedAt-desc',
    })

    expect(result.success).toBe(true)
  })

  it('rejects invalid scope values', () => {
    const result = taskListFilterSchema.safeParse({
      scope: 'team',
    })

    expect(result.success).toBe(false)
  })
})
