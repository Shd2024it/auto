export function ServerCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-black/10 bg-white p-4 transition-colors duration-300 dark:border-white/10 dark:bg-black">
      {/* Title Skeleton */}
      <div className="mb-4 h-4 w-24 rounded bg-black/10 dark:bg-white/10" />

      {/* Value Skeleton */}
      <div className="mb-3 h-8 w-12 rounded bg-black/10 dark:bg-white/10" />

      {/* Description Skeleton */}
      <div className="h-3 w-28 rounded bg-black/10 dark:bg-white/10" />
    </div>
  );
}
