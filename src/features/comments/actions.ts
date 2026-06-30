'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import type { FormState } from '@/lib/forms'
import { getCurrentUser } from '@/features/users/queries'
import { canDeleteComment, canEditComment } from './permissions'
import { createCommentSchema, updateCommentSchema } from './validation'

export async function createComment(
  taskId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const task = await prisma.task.findUnique({
    where: { id: taskId },
    select: { id: true },
  })

  if (!task) return { error: 'Task not found.' }

  const parsed = createCommentSchema.safeParse({
    content: formData.get('content'),
  })

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors }
  }

  await prisma.comment.create({
    data: {
      taskId,
      authorId: user.id,
      content: parsed.data.content,
    },
  })

  revalidatePath(`/tasks/${taskId}`)
  return { success: 'Comment added.' }
}

export async function updateComment(
  commentId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
    select: { id: true, authorId: true, taskId: true },
  })

  if (!comment) return { error: 'Comment not found.' }
  if (!canEditComment(comment, user.id)) {
    return { error: 'You do not have permission to edit this comment.' }
  }

  const parsed = updateCommentSchema.safeParse({
    content: formData.get('content'),
  })

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors }
  }

  await prisma.comment.update({
    where: { id: commentId },
    data: { content: parsed.data.content },
  })

  revalidatePath(`/tasks/${comment.taskId}`)
  return { success: 'Comment updated.' }
}

export async function deleteComment(commentId: string) {
  const user = await getCurrentUser()
  if (!user) redirect('/login')

  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
    select: { id: true, authorId: true, taskId: true },
  })

  if (!comment) redirect('/tasks')
  if (!canDeleteComment(comment, user.id)) redirect(`/tasks/${comment.taskId}`)

  await prisma.comment.delete({ where: { id: commentId } })
  revalidatePath(`/tasks/${comment.taskId}`)
}
