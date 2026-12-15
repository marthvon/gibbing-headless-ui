export type RatingIcon = { at: number; filled: boolean };
export type RatingState = "full" | "partial" | "empty";

export const STAR_PATH = "M12 2.5 14.9 9.01 21.99 9.76 16.69 14.53 18.17 21.5 12 17.94 5.83 21.5 7.31 14.53 2.01 9.76 9.1 9.01Z";

export function ratingFill(shown: number, at: number): number {
  return Math.min(1, Math.max(0, shown - at));
}

export function ratingState(fill: number): RatingState {
  return fill >= 1 ? "full" : fill > 0 ? "partial" : "empty";
}
