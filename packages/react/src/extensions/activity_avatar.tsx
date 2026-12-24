"use client";

import { useState } from "react";
import { initials } from "../_internal/activity";
import { ify } from "../utils";

export default function ActivityAvatar({ name, src, className }: { name: string; src?: string; className?: string }) {
  const [broken, setBroken] = useState<string>();
  return (
    <span className={ify("activity-avatar", className)} title={name} aria-hidden>
      {src !== undefined && src !== broken ? <img className="activity-avatar-image" src={src} alt="" onError={() => setBroken(src)} /> : initials(name)}
    </span>
  );
}
