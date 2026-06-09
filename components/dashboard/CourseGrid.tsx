import { getCourses } from "@/lib/data";
import { CourseCard } from "./CourseCard";
import { ErrorTile } from "./ErrorTile";

export async function CourseGrid() {
  let courses;

  try {
    courses = await getCourses();
  } catch (error) {
    return <ErrorTile message={error instanceof Error ? error.message : "Unknown error"} />;
  }

  if (courses.length === 0) {
    return (
      <div className="col-span-full bento-card p-8 flex flex-col items-center justify-center text-center min-h-[160px]">
        <p className="text-gray-400 text-sm">No courses yet.</p>
        <p className="text-gray-600 text-xs mt-1">Add rows to your Supabase courses table to get started.</p>
      </div>
    );
  }

  return (
    <>
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </>
  );
}
