"use client";

import { useTheme } from "next-themes";

export type Option = { id: string; label: string };

export default function SortSelect({
  options,
  value,
  onChange,
}: {
  options: Option[];
  value: string;
  onChange: (id: string) => void;
}) {
  const { resolvedTheme } = useTheme();

  return (
    <label className="inline-flex items-center gap-2 text-sm">
      <span
        className={`"text-gray-600 dark:text-white"  ${
          resolvedTheme === "dark" ? "text-gray-100" : " text-gray-500"
        }`}
      >
        Sort by
      </span>
      <select
        className={`border rounded-xl px-3 py-1 bg-white text-black ring-black`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
