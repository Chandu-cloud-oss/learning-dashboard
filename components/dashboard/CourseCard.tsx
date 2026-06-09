"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Palette,
  Globe,
  Brain,
  Layers,
  Terminal,
  Cpu,
  FlaskConical,
  BookOpen,
  type LucideIcon,
} from "lucide-react";
import { BentoCard } from "./BentoCard";
import type { Course } from "@/types";

const ICON_MAP: Record<string, LucideIcon> = {
  Code2,
  Database,
  Palette,
  Globe,
  Brain,
  Layers,
  Terminal,
  Cpu,
  FlaskConical,
  BookOpen,
};

const GRADIENT_PRESETS = [
  "from-accent-cyan/10 to-accent-violet/10",
  "from-accent-violet/10 to-accent-amber/10",
  "from-accent-emerald/10 to-accent-cyan/10",
  "from-accent-amber/10 to-accent-emerald/10",
];

const ICON_COLOR_PRESETS = [
  "text-accent-cyan",
  "text-accent-violet",
  "text-accent-emerald",
  "text-accent-amber",
];

const BAR_COLOR_PRESETS = [
  { from: "#00D4FF", to: "#7C3AED" },
  { from: "#7C3AED", to: "#F59E0B" },
  { from: "#10B981", to: "#00D4FF" },
  { from: "#F59E0B", to: "#10B981" },
];

interface CourseCardProps {
  course: Course;
  index?: number;
}

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const preset = index % 4;
  const Icon = ICON_MAP[course.icon_name] ?? BookOpen;
  const iconColor = ICON_COLOR_PRESETS[preset];
  const gradient = GRADIENT_PRESETS[preset];
  const barColors = BAR_COLOR_PRESETS[preset];
  const progressId = `progress-${course.id}`;

  return (
    <BentoCard
      glowColor={["cyan", "violet", "emerald", "amber"][preset] as any}
      className="p-5 min-h-[160px] relative overflow-hidden"
    >
      {/* Gradient mesh background */}
      <div
        aria-hidden
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-60 pointer-events-none`}
      />

      <div className="relative flex flex-col h-full gap-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-bg-overlay border border-border-subtle flex-shrink-0">
            <Icon size={18} className={iconColor} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2">
              {course.title}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5 font-mono">{course.progress}% complete</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-auto">
          <div
            className="h-1.5 bg-bg-overlay rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={course.progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${course.title} progress: ${course.progress}%`}
            id={progressId}
          >
            <motion.div
              className="h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${course.progress}%` }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: `linear-gradient(90deg, ${barColors.from}, ${barColors.to})`,
                boxShadow: `0 0 8px ${barColors.from}66`,
              }}
            />
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
