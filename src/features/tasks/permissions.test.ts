import { describe, expect, it } from 'vitest'
import {
  canChangeTaskStatus,
  canDeleteTask,
  canEditTask,
  isTaskAssignee,
  isTaskCreator,
} from './permissions'

const task = {
  creatorId: 'creator-1',
  assignees: [{ id: 'assignee-1' }, { id: 'assignee-2' }],
}

describe('task permissions', () => {
  it('detects the creator', () => {
    expect(isTaskCreator(task, 'creator-1')).toBe(true)
    expect(isTaskCreator(task, 'someone-else')).toBe(false)
  })

  it('detects assignees', () => {
    expect(isTaskAssignee(task, 'assignee-1')).toBe(true)
    expect(isTaskAssignee(task, 'someone-else')).toBe(false)
  })

  it('allows creators to edit, delete, and change status', () => {
    expect(canEditTask(task, 'creator-1')).toBe(true)
    expect(canDeleteTask(task, 'creator-1')).toBe(true)
    expect(canChangeTaskStatus(task, 'creator-1')).toBe(true)
  })

  it('allows assignees to edit, delete, and change status', () => {
    expect(canEditTask(task, 'assignee-2')).toBe(true)
    expect(canDeleteTask(task, 'assignee-2')).toBe(true)
    expect(canChangeTaskStatus(task, 'assignee-2')).toBe(true)
  })

  it('rejects unrelated users', () => {
    expect(canEditTask(task, 'user-9')).toBe(false)
    expect(canDeleteTask(task, 'user-9')).toBe(false)
    expect(canChangeTaskStatus(task, 'user-9')).toBe(false)
  })
})
