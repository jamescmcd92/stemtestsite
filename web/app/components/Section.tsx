import type { HTMLAttributes } from "react";

export default function Section({
  className,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <section className={`py-16 ${className ?? ""}`} {...props} />
  );
}
