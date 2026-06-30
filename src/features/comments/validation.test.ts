import { describe, expect, it } from 'vitest'
import { createCommentSchema, updateCommentSchema } from './validation'

describe('createCommentSchema', () => {
  it('accepts non-empty content', () => {
    const result = createCommentSchema.safeParse({
      content: 'Please check the latest copy changes.',
    })

    expect(result.success).toBe(true)
  })

  it('rejects blank content', () => {
    const result = createCommentSchema.safeParse({
      content: '   ',
    })

    expect(result.success).toBe(false)
  })
})

describe('updateCommentSchema', () => {
  it('accepts valid edited content', () => {
    const result = updateCommentSchema.safeParse({
      content: 'Updated comment body.',
    })

    expect(result.success).toBe(true)
  })
})
