import { cn } from "@/lib/utils";
import React from "react";

// Pure-CSS grid lines (no global CSS class needed). Fades out toward the edges.
export const GridBackground = ({
  children,
  className,
  cellSize = 40,
  lineColor = "rgba(255,255,255,0.12)",
}: {
  children?: React.ReactNode;
  className?: string;
  cellSize?: number;
  lineColor?: string;
}) => {
  const line = `linear-gradient(${lineColor} 1px, transparent 1px)`;
  const vline = `linear-gradient(to right, ${lineColor} 1px, transparent 1px)`;

  return (
    <div className={cn("relative w-full bg-black", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
        style={{
          backgroundImage: `${line}, ${vline}`,
          backgroundSize: `${cellSize}px ${cellSize}px`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default GridBackground;
