"use client";

import type { CSSProperties, ReactNode } from "react";
import { useId, useState } from "react";
import RatingStar from "./extensions/rating_star";
import { ratingFill, ratingState, type RatingIcon } from "./_internal/rating";
import { ify } from "./utils";

export type { RatingIcon, RatingState } from "./_internal/rating";

export default function Rating({
  value, defaultValue = 0, onChange, max = 5, formId, label = "Rating", name, itemLabel = (count, of) => `${count} of ${of}`,
  readOnly = false, disabled = false, required = false, className, itemClass, icon
}: {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  max?: number;
  formId?: string;
  label?: string;
  name?: string;
  itemLabel?: (value: number, max: number) => string;
  readOnly?: boolean;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  itemClass?: string;
  icon?: (icon: RatingIcon) => ReactNode;
}) {
  const group = `${formId ?? "rating"}-${useId()}`;
  const [own, setOwn] = useState(defaultValue);
  const [hover, setHover] = useState<number | null>(null);
  const current = value ?? own;
  const shown = hover ?? current;
  const fills = Array.from({ length: Math.max(0, Math.floor(max)) }, (_, at) => ratingFill(shown, at));

  const draw = (at: number, filled: boolean) => (icon ? icon({ at, filled }) : <RatingStar filled={filled} />);
  const face = (at: number, fill: number) => (
    <>
      {draw(at, fill >= 1)}
      {fill > 0 && fill < 1 ? (
        <span className="rating-part" style={{ "--rating-fill": `${fill * 100}%` } as CSSProperties}>{draw(at, true)}</span>
      ) : null}
    </>
  );

  if (readOnly)
    return (
      <div className={ify("rating", className)} role="img" aria-label={`${label}: ${itemLabel(current, max)}`}>
        {fills.map((fill, at) => (
          <span key={at} className={ify("rating-item", itemClass)} data-state={ratingState(fill)}>{face(at, fill)}</span>
        ))}
      </div>
    );

  return (
    <div className={ify("rating", className)} role="radiogroup" aria-label={label} onPointerLeave={() => setHover(null)}>
      {fills.map((fill, at) => (
        <label key={at} className={ify("rating-item", itemClass)} data-state={ratingState(fill)} onPointerEnter={() => setHover(disabled ? null : at + 1)}>
          <input
            type="radio"
            className="sr-only"
            name={name ?? group}
            value={at + 1}
            checked={current === at + 1}
            disabled={disabled}
            required={required}
            aria-label={itemLabel(at + 1, max)}
            onChange={() => {
              setOwn(at + 1);
              onChange?.(at + 1);
            }}
          />
          {face(at, fill)}
        </label>
      ))}
    </div>
  );
}
