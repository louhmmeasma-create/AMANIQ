import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type DashboardCardProps = {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
};

export function DashboardCard({
  children,
  className,
  interactive = false,
  onClick,
}: DashboardCardProps) {
  const reduced = useReducedMotion();
  const motionProps = reduced ? {} : { whileHover: { y: -2 }, whileTap: { scale: 0.99 } };

  if (interactive && onClick) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        {...motionProps}
        className={cn(
          "w-full rounded-[22px] border border-[#DCE6F5] bg-white p-6 text-start shadow-[0_8px_28px_-12px_rgba(16,43,80,0.12)] transition-shadow hover:shadow-[0_14px_34px_-12px_rgba(36,99,211,0.2)]",
          className,
        )}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <div
      className={cn(
        "rounded-[22px] border border-[#DCE6F5] bg-white p-6 shadow-[0_8px_28px_-12px_rgba(16,43,80,0.1)] transition-shadow",
        className,
      )}
    >
      {children}
    </div>
  );
}
