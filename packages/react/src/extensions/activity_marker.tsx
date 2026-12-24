import type { CSSProperties, ReactNode } from "react";
import { ify } from "../utils";

export default function ActivityMarker({ color, className, children }: { color?: string; className?: string; children?: ReactNode }) {
  return (
    <span
      className={ify("activity-marker", className)}
      data-icon={children != null ? "" : undefined}
      style={{ "--activity-marker-color": color } as CSSProperties}
      aria-hidden
    >
      {children}
    </span>
  );
}
