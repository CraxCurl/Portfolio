import type { ReactNode } from "react";

// Keep page content visible before hydration and without JavaScript.
export default function Reveal({ children, className }: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={className}>{children}</div>;
}
