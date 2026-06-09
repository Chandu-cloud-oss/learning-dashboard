import { Suspense } from "react";
import { HeroTile } from "@/components/dashboard/HeroTile";
import { ActivityTile } from "@/components/dashboard/ActivityTile";
import { CourseGrid } from "@/components/dashboard/CourseGrid";
import { CourseGridSkeleton } from "@/components/dashboard/CourseGridSkeleton";
import { BentoGrid } from "@/components/dashboard/BentoGrid";

export default function DashboardPage() {
  return (
    <section className="p-4 md:p-6 lg:p-8 min-h-full">
      <BentoGrid>
        <HeroTile />
        <ActivityTile />
        <Suspense fallback={<CourseGridSkeleton />}>
          <CourseGrid />
        </Suspense>
      </BentoGrid>
    </section>
  );
}
