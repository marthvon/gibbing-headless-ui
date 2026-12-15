"use client";

import { ify } from "./utils";
import { SpinnerPreset } from "./presets.client";

export default function Spinner({ preset = SpinnerPreset.CHASE, label = "Loading", className }: {
  preset?: SpinnerPreset;
  label?: string;
  className?: string;
}) {
  return (
    <svg role="progressbar" aria-label={label} viewBox="0 0 50 50" className={ify("spinner", preset, className)}>
      <circle cx="25" cy="25" r="20" pathLength={100} className="spinner-arc" />
    </svg>
  );
}
