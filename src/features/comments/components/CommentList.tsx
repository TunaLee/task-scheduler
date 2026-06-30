import { deleteComment, updateComment } from '../actions'
import { CommentForm } from './CommentForm'
import { DeleteCommentButton } from './DeleteCommentButton'

type CommentListProps = {
  comments: Array<{
    id: string
    content: string
    createdAt: Date
    updatedAt: Date
    authorId: string
    author: {
      id: string
      email: string
      name: string | null
    }
  }>
  currentUserId: string
}

function formatUser(user: { name: string | null; email: string }) {
  return user.name || user.email
}

export function CommentList({ comments, currentUserId }: CommentListProps) {
  if (!comments.length) {
    return <p className="text-sm text-[var(--body)]">No comments yet.</p>
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => {
        const canManage = comment.authorId === currentUserId
        const updateAction = updateComment.bind(null, comment.id)
        const deleteAction = deleteComment.bind(null, comment.id)

        return (
          <div key={comment.id} className="m-card p-4 md:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="text-sm text-[var(--body)]">
                <span className="font-medium uppercase tracking-[0.08em] text-white">{formatUser(comment.author)}</span>
                <span className="ml-2">{comment.createdAt.toLocaleString('ko-KR')}</span>
              </div>
              {canManage && <DeleteCommentButton action={deleteAction} />}
            </div>

            {canManage ? (
              <CommentForm action={updateAction} submitLabel="Save comment" defaultValue={comment.content} />
            ) : (
              <p className="whitespace-pre-wrap text-sm text-[var(--body-strong)]">{comment.content}</p>
            )}
          </div>
        )
      })}
    </div>
  )
}
