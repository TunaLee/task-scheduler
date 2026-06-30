import { describe, expect, it } from 'vitest'
import { canDeleteComment, canEditComment } from './permissions'

const comment = {
  authorId: 'author-1',
}

describe('comment permissions', () => {
  it('allows only the author to edit', () => {
    expect(canEditComment(comment, 'author-1')).toBe(true)
    expect(canEditComment(comment, 'author-2')).toBe(false)
  })

  it('allows only the author to delete', () => {
    expect(canDeleteComment(comment, 'author-1')).toBe(true)
    expect(canDeleteComment(comment, 'author-2')).toBe(false)
  })
})
