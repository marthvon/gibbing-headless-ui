import type { ReactNode } from "react";
import ActivityTime from "./activity_time";
import { ify } from "../utils";

const filled = (node: ReactNode) => node != null && node !== false && node !== "";

export default function ActivityEntry({ at, locale, format, className, bodyClass, children, body }: {
  at?: string | number | Date;
  locale?: string;
  format?: (date: Date, now: Date) => string;
  className?: string;
  bodyClass?: string;
  children?: ReactNode;
  body?: ReactNode;
}) {
  return (
    <div className={ify("activity-entry", className)}>
      <div className="activity-entry-line">
        {filled(children) && <div className="activity-entry-text">{children}</div>}
        {at !== undefined && <ActivityTime at={at} locale={locale} format={format} className="activity-entry-time" />}
      </div>
      {filled(body) && <div className={ify("activity-entry-body", bodyClass)}>{body}</div>}
    </div>
  );
}
