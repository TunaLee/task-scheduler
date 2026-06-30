type CommentActor = {
  authorId: string
}

export function canEditComment(comment: CommentActor, userId: string) {
  return comment.authorId === userId
}

export function canDeleteComment(comment: CommentActor, userId: string) {
  return canEditComment(comment, userId)
}
