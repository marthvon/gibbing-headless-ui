"use client";

import { ify } from "./utils";
import { SpinnerPreset } from "./presets.client";

export default function Spinner({ preset = SpinnerPreset.CHASE, label = "Loading", className }: {
  preset?: SpinnerPreset;
  label?: string;
  className?: string;
}) {
  return (
    <span role="progressbar" aria-label={label} className={ify("spinner", preset, className)}>
      {[0, 1].map((half) => (
        <span key={half} className="spinner-half"><svg viewBox="0 0 50 50" className="spinner-arc" aria-hidden="true"><circle cx="25" cy="25" r="20" pathLength={100} /></svg></span>
      ))}
    </span>
  );
}
