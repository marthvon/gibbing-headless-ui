import { ify } from "../utils";

export default function ActivitySkeleton({ rows = 3, label = "Loading", className }: { rows?: number; label?: string; className?: string }) {
  return (
    <div className={ify("activity-skeleton", className)} role="progressbar" aria-label={label}>
      {Array.from({ length: Math.max(0, rows) }, (_, at) => (
        <div key={at} className="activity-skeleton-row">
          <span className="activity-skeleton-marker" />
          <span className="activity-skeleton-text"><span className="activity-skeleton-bar" /><span className="activity-skeleton-bar" /></span>
        </div>
      ))}
    </div>
  );
}
