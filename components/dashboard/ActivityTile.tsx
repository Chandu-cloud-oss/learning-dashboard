import { BentoCard } from "./BentoCard";
import { TrendingUp } from "lucide-react";

function generateActivity() {
  const weeks = 12;
  const days = 7;
  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: days }, (_, d) => {
      const rand = Math.random();
      const recent = w > 8 ? 1.4 : 1;
      const value = rand < 0.35 ? 0 : Math.floor(rand * 4 * recent);
      return Math.min(value, 4);
    })
  );
}

const ACTIVITY = generateActivity();

const intensityClass = [
  "bg-bg-elevated border border-border-subtle",
  "bg-accent-emerald/20 border border-accent-emerald/20",
  "bg-accent-emerald/40 border border-accent-emerald/30",
  "bg-accent-emerald/65 border border-accent-emerald/50",
  "bg-accent-emerald border border-accent-emerald/70",
];

export function ActivityTile() {
  const totalContributions = ACTIVITY.flat().filter((v) => v > 0).length;

  return (
    <BentoCard className="p-5 min-h-[180px]" glowColor="emerald">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-white">Activity</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            {totalContributions} active days this quarter
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-accent-emerald">
          <TrendingUp size={14} />
          <span className="text-xs font-medium">+18%</span>
        </div>
      </div>

      {/* Contribution graph */}
      <div
        className="flex gap-0.5"
        role="img"
        aria-label="Learning activity contribution graph"
      >
        {ACTIVITY.map((week, w) => (
          <div key={w} className="flex flex-col gap-0.5">
            {week.map((day, d) => (
              <div
                key={d}
                className={`w-3 h-3 rounded-[2px] ${intensityClass[day]}`}
                title={`${day} contributions`}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 mt-3">
        <span className="text-[10px] text-gray-600">Less</span>
        {intensityClass.map((cls, i) => (
          <div key={i} className={`w-2.5 h-2.5 rounded-[2px] ${cls}`} />
        ))}
        <span className="text-[10px] text-gray-600">More</span>
      </div>
    </BentoCard>
  );
}
