import { STAR_PATH } from "../_internal/rating";
import { ify } from "../utils";

export type { RatingIcon } from "../_internal/rating";

export default function RatingStar({ filled = false, className }: { filled?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={ify("rating-star", className)} data-filled={filled || undefined}>
      <path d={STAR_PATH} />
    </svg>
  );
}
