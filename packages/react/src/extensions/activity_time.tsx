"use client";

import { useEffect, useState } from "react";
import { fullTime, relativeTime, subscribeClock, toDate } from "../_internal/activity";
import { ify } from "../utils";

export default function ActivityTime({ at, locale, format, className }: {
  at: string | number | Date;
  locale?: string;
  format?: (date: Date, now: Date) => string;
  className?: string;
}) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    setNow(Date.now());
    return subscribeClock(() => setNow(Date.now()));
  }, []);

  const date = toDate(at);
  if (Number.isNaN(date.getTime())) return null;
  const text = (format ?? ((value: Date, current: Date) => relativeTime(value, current, locale)))(date, new Date(now));
  return (
    <time className={ify("activity-time", className)} dateTime={date.toISOString()} title={fullTime(date, locale)} suppressHydrationWarning>
      {text}
    </time>
  );
}
