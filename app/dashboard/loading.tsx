import { CourseGridSkeleton } from "@/components/dashboard/CourseGridSkeleton";

export default function DashboardLoading() {
  return (
    <section className="p-4 md:p-6 lg:p-8 min-h-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-min">
        {/* Hero skeleton */}
        <div className="col-span-1 md:col-span-2 h-48 bento-card shimmer-bg" />
        {/* Activity skeleton */}
        <div className="col-span-1 h-48 bento-card shimmer-bg" />
        <CourseGridSkeleton />
      </div>
    </section>
  );
}
