'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import type { FormState } from '@/lib/forms'
import { getCurrentUser } from '@/features/users/queries'
import { canChangeTaskStatus, canDeleteTask, canEditTask } from './permissions'
import { changeTaskStatusSchema, createTaskSchema, updateTaskSchema } from './validation'

function normalizeAssigneeIds(rawAssigneeIds: FormDataEntryValue[]) {
  return [...new Set(rawAssigneeIds.map((value) => String(value)).filter(Boolean))]
}

async function resolveAssignees(assigneeIds: string[]) {
  if (!assigneeIds.length) return []

  const assignees = await prisma.user.findMany({
    where: { id: { in: assigneeIds } },
    select: { id: true },
  })

  if (assignees.length !== assigneeIds.length) {
    return null
  }

  return assignees
}

export async function createTask(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const parsed = createTaskSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    status: formData.get('status'),
    assigneeIds: normalizeAssigneeIds(formData.getAll('assigneeIds')),
  })

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors }
  }

  const assignees = await resolveAssignees(parsed.data.assigneeIds)
  if (assignees === null) {
    return { error: 'One or more assignees are invalid.' }
  }

  const task = await prisma.task.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      status: parsed.data.status,
      creatorId: user.id,
      assignees: { connect: assignees.map((assignee) => ({ id: assignee.id })) },
    },
  })

  revalidatePath('/tasks')
  redirect(`/tasks/${task.id}`)
}

export async function updateTask(taskId: string, _prev: FormState, formData: FormData): Promise<FormState> {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const task = await prisma.task.findUnique({
    where: { id: taskId },
    select: { creatorId: true, assignees: { select: { id: true } } },
  })

  if (!task) return { error: 'Task not found.' }
  if (!canEditTask(task, user.id)) return { error: 'You do not have permission to edit this task.' }

  const parsed = updateTaskSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    status: formData.get('status'),
    assigneeIds: normalizeAssigneeIds(formData.getAll('assigneeIds')),
  })

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors }
  }

  const assignees = await resolveAssignees(parsed.data.assigneeIds)
  if (assignees === null) {
    return { error: 'One or more assignees are invalid.' }
  }

  await prisma.task.update({
    where: { id: taskId },
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      status: parsed.data.status,
      assignees: {
        set: assignees.map((assignee) => ({ id: assignee.id })),
      },
    },
  })

  revalidatePath('/tasks')
  revalidatePath(`/tasks/${taskId}`)
  redirect(`/tasks/${taskId}`)
}

export async function changeTaskStatus(taskId: string, formData: FormData) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const task = await prisma.task.findUnique({
    where: { id: taskId },
    select: { creatorId: true, assignees: { select: { id: true } } },
  })

  if (!task) redirect('/tasks')
  if (!canChangeTaskStatus(task, user.id)) {
    redirect(`/tasks/${taskId}`)
  }

  const parsed = changeTaskStatusSchema.safeParse({
    status: formData.get('status'),
  })

  if (!parsed.success) redirect(`/tasks/${taskId}`)

  await prisma.task.update({
    where: { id: taskId },
    data: { status: parsed.data.status },
  })

  revalidatePath('/tasks')
  revalidatePath(`/tasks/${taskId}`)
  redirect(`/tasks/${taskId}`)
}

export async function deleteTask(taskId: string) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const task = await prisma.task.findUnique({
    where: { id: taskId },
    select: { creatorId: true, assignees: { select: { id: true } } },
  })

  if (!task) redirect('/tasks')
  if (!canDeleteTask(task, user.id)) redirect(`/tasks/${taskId}`)

  await prisma.task.delete({ where: { id: taskId } })
  revalidatePath('/tasks')
  redirect('/tasks')
}
