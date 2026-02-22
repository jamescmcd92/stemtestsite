import type { HTMLAttributes } from "react";

export default function Tag({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-stem-text/20 bg-white/70 px-3 py-1 text-xs font-medium uppercase tracking-wide text-stem-text/80 ${className ?? ""}`}
      {...props}
    />
  );
}
