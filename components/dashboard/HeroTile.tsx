import { Flame, Star } from "lucide-react";
import { BentoCard } from "./BentoCard";

const STREAK_DAYS = 14;
const WEEK = ["M", "T", "W", "T", "F", "S", "S"];

export function HeroTile() {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <BentoCard
      className="col-span-1 md:col-span-2 p-6 md:p-8 min-h-[180px] relative overflow-hidden"
      glowColor="violet"
    >
      {/* Background gradient mesh */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 80% 20%, rgba(124,58,237,0.25) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 20% 80%, rgba(0,212,255,0.1) 0%, transparent 60%)",
        }}
      />

      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-gray-400 tracking-widest uppercase mb-1">
            {greeting}
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
            Alex Rivera{" "}
            <span
              className="inline-block"
              style={{
                background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              👋
            </span>
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            You have{" "}
            <span className="text-accent-cyan font-semibold">3 lessons</span>{" "}
            due today. Keep the momentum going.
          </p>
        </div>

        {/* Streak indicator */}
        <aside
          aria-label="Learning streak"
          className="flex flex-col items-start md:items-end gap-3 shrink-0"
        >
          <div className="flex items-center gap-2">
            <Flame
              size={20}
              className="text-accent-amber"
              style={{ filter: "drop-shadow(0 0 6px rgba(245,158,11,0.6))" }}
            />
            <span className="text-2xl font-bold text-white">{STREAK_DAYS}</span>
            <span className="text-sm text-gray-400">day streak</span>
          </div>
          <div className="flex gap-1.5" aria-hidden>
            {WEEK.map((day, i) => {
              const active = i < 5;
              return (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div
                    className={`w-7 h-7 rounded-md flex items-center justify-center ${
                      active
                        ? "bg-accent-amber/20 border border-accent-amber/40"
                        : "bg-bg-elevated border border-border-subtle"
                    }`}
                  >
                    {active && (
                      <Star
                        size={12}
                        className="text-accent-amber fill-accent-amber"
                      />
                    )}
                  </div>
                  <span className="text-[10px] text-gray-600 font-mono">{day}</span>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </BentoCard>
  );
}
