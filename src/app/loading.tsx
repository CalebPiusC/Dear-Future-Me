export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center px-6 py-28 text-center"
    >
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-sage-border border-t-sage motion-reduce:animate-none" />
      <p className="mt-4 text-sm text-ink-subtle">Loading&hellip;</p>
    </div>
  );
}
