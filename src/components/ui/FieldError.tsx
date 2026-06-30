export function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null
  return <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[var(--m-red)]">{messages[0]}</p>
}
