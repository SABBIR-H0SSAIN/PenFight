"use client";

import { CONFIG_LIMITS } from "@/config/config";

export function RoundGoalSelect({
  defaultGoal,
  value = defaultGoal,
  onChange,
}: {
  value?: number;
  defaultGoal: number;
  onChange(value: number): void;
}) {
  const choices = [
    ...new Set([...CONFIG_LIMITS.aiMatchGoals, defaultGoal, value]),
  ].sort((a, b) => a - b);
  return (
    <label className="f">
      First to
      <select
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {choices.map((goal) => (
          <option key={goal} value={goal}>
            {goal} {goal === 1 ? "round win" : "round wins"}
          </option>
        ))}
      </select>
    </label>
  );
}
