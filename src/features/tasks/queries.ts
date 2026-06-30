import 'server-only'
import { prisma } from '@/lib/prisma'
import type { TaskListSort, TaskListScope, TaskStatus } from './constants'

export type TaskListParams = {
  q?: string
  status?: TaskStatus
  scope?: TaskListScope
  sort?: TaskListSort
}

export async function getAssignableUsers() {
  return prisma.user.findMany({
    select: { id: true, email: true, name: true },
    orderBy: [{ name: 'asc' }, { email: 'asc' }],
  })
}

export async function getTaskList(userId: string, params: TaskListParams = {}) {
  const { q, status, scope = 'all', sort = 'updatedAt-desc' } = params

  const where = {
    ...(q
      ? {
          OR: [{ title: { contains: q } }, { description: { contains: q } }],
        }
      : {}),
    ...(status ? { status } : {}),
    ...(scope === 'created'
      ? { creatorId: userId }
      : scope === 'assigned'
        ? { assignees: { some: { id: userId } } }
        : {}),
  }

  const orderBy =
    sort === 'createdAt-desc'
      ? [{ createdAt: 'desc' as const }]
      : sort === 'status'
        ? [{ status: 'asc' as const }, { updatedAt: 'desc' as const }]
        : [{ updatedAt: 'desc' as const }]

  return prisma.task.findMany({
    where,
    orderBy,
    include: {
      creator: { select: { id: true, email: true, name: true } },
      assignees: { select: { id: true, email: true, name: true } },
      _count: { select: { comments: true } },
    },
  })
}

export async function getTaskById(taskId: string) {
  return prisma.task.findUnique({
    where: { id: taskId },
    include: {
      creator: { select: { id: true, email: true, name: true } },
      assignees: { select: { id: true, email: true, name: true } },
      comments: {
        include: {
          author: { select: { id: true, email: true, name: true } },
        },
        orderBy: { createdAt: 'asc' },
      },
    },
  })
}
