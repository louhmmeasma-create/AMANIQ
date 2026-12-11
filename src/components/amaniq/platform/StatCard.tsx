import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type StatCardProps = {
  label: string;
  value: string | number;
  hint?: string;
  icon?: LucideIcon;
  tone?: "blue" | "emerald" | "amber" | "navy";
  className?: string;
};

const TONE_CLASSES: Record<NonNullable<StatCardProps["tone"]>, string> = {
  blue: "bg-[#EAF3FF] text-[#2463D3]",
  emerald: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  navy: "bg-[#102B50]/10 text-[#102B50]",
};

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "blue",
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-[20px] border border-[#DCE6F5] bg-white p-5 shadow-[0_6px_22px_-12px_rgba(16,43,80,0.12)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#5B7294]">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-[#102B50] tabular-nums md:text-3xl">
            {value}
          </p>
        </div>
        {Icon && (
          <span
            className={cn(
              "inline-flex size-10 shrink-0 items-center justify-center rounded-xl",
              TONE_CLASSES[tone],
            )}
          >
            <Icon className="size-5" />
          </span>
        )}
      </div>
      {hint && <p className="mt-2 text-xs text-[#5B7294]">{hint}</p>}
    </div>
  );
}
