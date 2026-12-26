"use client";

import type { ReactNode } from "react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import ActivityEntry from "./extensions/activity_entry";
import ActivityMarker from "./extensions/activity_marker";
import { activityDay, groupItems, untilTomorrow, type ActivityData, type ActivityFooterCtx, type ActivityGroup } from "./_internal/activity";
import { EndWatch, listShape } from "./_internal/end_watch";
import { ActivityPreset } from "./presets.client";
import { ify, type Content } from "./utils";

export type { ActivityData, ActivityFooterCtx, ActivityGroup } from "./_internal/activity";

export type ActivityTimelineProps<T extends ActivityData = ActivityData> = {
  items: readonly T[];
  label?: string;
  locale?: string;
  preset?: ActivityPreset;
  group?: ((item: T) => string) | false;
  loading?: boolean;
  hasNext?: boolean;
  threshold?: number;
  onMore?: () => void;
  className?: string;
  groupClass?: string;
  headingClass?: string;
  listClass?: string;
  itemClass?: string | ((item: T) => string | false | null | undefined);
  entry?: (item: T, index: number) => ReactNode;
  marker?: (item: T) => ReactNode;
  heading?: (group: ActivityGroup<T>) => ReactNode;
  placeholder?: ReactNode;
  end?: Content;
  empty?: Content;
  footer?: (ctx: ActivityFooterCtx) => ReactNode;
};

export default function ActivityTimeline<T extends ActivityData = ActivityData>({
  items, label, locale, preset = ActivityPreset.TIMELINE, group = activityDay, loading = false, hasNext = true, threshold = 200, onMore, className,
  groupClass, headingClass, listClass, itemClass, entry, marker, heading, placeholder, end, empty, footer
}: ActivityTimelineProps<T>) {
  const baseId = "--tw-activity-" + useId();
  const ask = useRef(onMore);
  const watch = useRef<EndWatch | null>(null);
  watch.current ??= new EndWatch(() => ask.current?.());
  const sentinel = useRef<HTMLDivElement>(null);
  const [today, setToday] = useState(() => new Date());
  const ended = !onMore || !hasNext;
  const groups = useMemo(() => groupItems(items, group, locale, today), [items, group, locale, today]);
  const reach = Math.max(1, threshold);

  useEffect(() => {
    ask.current = onMore;
  });

  useEffect(() => {
    const current = watch.current!;
    current.attach(sentinel.current);
    return () => current.stop();
  }, []);

  useEffect(() => {
    watch.current!.update(listShape(items, (item) => item.id), !ended && !loading);
  }, [items, ended, loading]);

  useEffect(() => {
    let timer = setTimeout(function roll() {
      setToday(new Date());
      timer = setTimeout(roll, untilTomorrow());
    }, untilTomorrow());
    return () => clearTimeout(timer);
  }, []);

  const classOf = (item: T) => (typeof itemClass === "function" ? itemClass(item) : itemClass);
  const tail = ended && !loading ? (items.length === 0 ? empty : end) : undefined;
  const pending = loading && placeholder != null && placeholder !== false;

  return (
    <div className={ify("activity", preset, className)} aria-busy={loading || undefined} data-placeholder={pending ? "" : undefined}>
      {groups.map((section, index) => (
        <section key={section.id} className={ify("activity-group", groupClass)}>
          {section.key ? (
            <div id={`${baseId}-${index}`} className={ify("activity-heading", headingClass)}>
              {heading ? heading(section) : <h3 className="activity-day">{section.label}</h3>}
            </div>
          ) : null}
          <ol
            className={ify("activity-items", listClass)}
            aria-labelledby={section.key ? `${baseId}-${index}` : undefined}
            aria-label={section.key ? undefined : label}
          >
            {section.items.map((item, at) => (
              <li key={item.id} className={ify("activity-item", classOf(item))}>
                <div className="activity-item-marker">{marker ? marker(item) : <ActivityMarker color={item.color} />}</div>
                <div className="activity-item-content">
                  {entry ? entry(item, section.start + at) : <ActivityEntry at={item.at} locale={locale}>{item.label ?? ""}</ActivityEntry>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <div ref={sentinel} className="activity-sentinel" aria-hidden style={{ height: reach, marginTop: -reach }} />
      {pending ? <div className="activity-placeholder">{placeholder}</div> : null}
      {tail ? (typeof tail === "function" ? tail() : <p className={items.length === 0 ? "activity-empty" : "activity-end"}>{tail}</p>) : null}
      {footer?.({ loading, ended, more: () => watch.current?.more() })}
    </div>
  );
}
