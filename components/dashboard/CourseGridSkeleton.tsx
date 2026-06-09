export function CourseGridSkeleton() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="bento-card p-5 min-h-[160px] flex flex-col gap-4"
          aria-hidden="true"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg shimmer-bg flex-shrink-0" />
            <div className="flex-1 space-y-2 pt-1">
              <div className="h-3.5 rounded shimmer-bg w-3/4" />
              <div className="h-2.5 rounded shimmer-bg w-1/3" />
            </div>
          </div>
          <div className="mt-auto space-y-1.5">
            <div className="h-1.5 rounded-full shimmer-bg" />
          </div>
        </div>
      ))}
    </>
  );
}
