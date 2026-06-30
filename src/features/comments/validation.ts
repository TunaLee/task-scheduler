import { z } from 'zod'

const commentContentSchema = z.object({
  content: z.string().trim().min(1, 'Comment content is required.'),
})

export const createCommentSchema = commentContentSchema
export const updateCommentSchema = commentContentSchema

export type CreateCommentInput = z.infer<typeof createCommentSchema>
export type UpdateCommentInput = z.infer<typeof updateCommentSchema>
