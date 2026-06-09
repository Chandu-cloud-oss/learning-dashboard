import { createClient } from "./supabase";
import type { Course } from "@/types";

export async function getCourses(): Promise<Course[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Supabase error:", error);
    throw new Error("Failed to load courses. Please check your database connection.");
  }

  return data ?? [];
}
