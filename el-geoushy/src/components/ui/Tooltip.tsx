import type { ReactNode } from "react";

interface TooltipProps {
  content: string;
  children: ReactNode;
  /** Use "bottom" near the top of the screen, where there is no room above. */
  side?: "top" | "bottom";
}

/** Shared tooltip that appears on pointer hover and keyboard focus. */
export function Tooltip({ content, children, side = "top" }: TooltipProps) {
  return (
    <span className="app-tooltip" data-tooltip={content} data-side={side}>
      {children}
    </span>
  );
}
