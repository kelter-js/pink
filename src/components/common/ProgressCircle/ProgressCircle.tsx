import type { ProgressCircleProps } from "./types";

export const ProgressCircle: React.FC<ProgressCircleProps> = ({
  progress,
  size = 60,
  strokeWidth = 4,
  color = "#FF8D30",
  isEmpty,
}) => {
  const normalized = Math.max(0, Math.min(progress, 100));
  const radius = 30 - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <svg width={size} height={size} viewBox="0 0 60 60">
      {/* Фон */}
      {!isEmpty && (
        <circle cx="30" cy="30" r={radius} fill="black" fillOpacity={0.6} />
      )}
      {/* Дуга прогресса справа-налево */}
      <circle
        cx="30"
        cy="30"
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={Math.max(
          (1 - normalized / 100) * circumference,
          normalized === 100 ? 0 : 6,
        )}
        transform="rotate(-90 30 30)" // чтобы 0% был справа
        style={{ transition: "stroke-dashoffset 0.5s ease" }}
      />
    </svg>
  );
};
