"use client";

import type { CSSProperties, ReactNode } from "react";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import { EndWatch, listShape } from "./_internal/end_watch";
import { LongListPreset } from "./presets.client";
import { ify, type Content } from "./utils";

export type LongListChunk<T> = { skeleton: ReactNode; items: Promise<readonly T[]> };

export type LongListProps<T> = {
  items?: readonly T[];
  itemKey?: (item: T, index: number) => string | number;
  label?: string;
  preset?: LongListPreset;
  load?: (loaded: readonly T[]) => LongListChunk<T> | null | undefined | false;
  threshold?: number;
  className?: string;
  listClass?: string;
  itemClass?: string | ((item: T) => string | false | null | undefined);
  item: (item: T, index: number) => ReactNode;
  failure?: (error: unknown, retry: () => void) => ReactNode;
  end?: Content;
  empty?: Content;
};

type Draw = (item: any, index: number) => ReactNode;
type RowsProps = { entries: readonly unknown[]; keys: readonly (string | number)[]; classes: readonly (string | undefined)[]; item: Draw };

const NONE: readonly never[] = [];

const sameList = (a: readonly unknown[], b: readonly unknown[]) => a === b || (a.length === b.length && a.every((entry, at) => Object.is(entry, b[at])));

const Row = memo(function Row({ entry, index, className, item }: { entry: unknown; index: number; className: string | undefined; item: Draw }) {
  return <li className={className}>{item(entry, index)}</li>;
});

const Rows = memo(
  function Rows({ entries, keys, classes, item }: RowsProps) {
    return <>{entries.map((entry, index) => <Row key={keys[index]} entry={entry} index={index} className={classes[index]} item={item} />)}</>;
  },
  (last, next) => last.item === next.item && sameList(last.entries, next.entries) && sameList(last.keys, next.keys) && sameList(last.classes, next.classes)
);

export default function LongList<T>({
  items = NONE, itemKey = (_item, index) => index, label, preset = LongListPreset.VERTICAL, load, threshold = 400, className, listClass, itemClass, item, failure,
  end, empty
}: LongListProps<T>) {
  const [loaded, setLoaded] = useState<readonly T[]>(NONE);
  const [chunk, setChunk] = useState<LongListChunk<T>>();
  const [failed, setFailed] = useState<{ error: unknown }>();
  const [done, setDone] = useState(false);
  const all = useMemo(() => (loaded.length ? [...items, ...loaded] : items), [items, loaded]);
  const ended = !load || done;
  const latest = useRef({ all, load, chunk, failed, done });
  latest.current = { all, load, chunk: latest.current.chunk, failed, done };
  const alive = useRef(true);
  const ask = useRef(() => {});
  const watch = useRef<EndWatch | null>(null);
  watch.current ??= new EndWatch(() => ask.current());
  const sentinel = useRef<HTMLDivElement>(null);
  const reach = Math.max(1, threshold);

  ask.current = () => {
    const now = latest.current;
    if (!now.load || now.chunk || now.failed || now.done) return;
    const next = now.load(now.all);
    if (!next) {
      setDone(true);
      return;
    }
    now.chunk = next;
    setChunk(next);
    next.items.then(
      (more) => {
        if (!alive.current || latest.current.chunk !== next) return;
        latest.current.chunk = undefined;
        setChunk(undefined);
        if (more.length === 0) setDone(true);
        else setLoaded((current) => [...current, ...more]);
      },
      (error: unknown) => {
        if (!alive.current || latest.current.chunk !== next) return;
        latest.current.chunk = undefined;
        setChunk(undefined);
        setFailed({ error });
      }
    );
  };

  useEffect(() => {
    alive.current = true;
    const current = watch.current!;
    current.attach(sentinel.current);
    return () => {
      alive.current = false;
      current.stop();
    };
  }, []);

  useEffect(() => {
    watch.current!.update(listShape(all, itemKey), !ended && !chunk && !failed);
  });

  const retry = () => {
    latest.current.failed = undefined;
    setFailed(undefined);
    ask.current();
  };
  const classOf = (entry: T) => (typeof itemClass === "function" ? itemClass(entry) : itemClass);
  const tail = ended && !chunk ? (all.length === 0 ? empty : end) : undefined;

  return (
    <div className={ify("long-list", preset, className)}>
      <ul className={ify("long-list-items", listClass)} aria-label={label} aria-busy={chunk ? true : undefined} style={{ "--long-list-count": all.length } as CSSProperties}>
        <Rows entries={all} keys={all.map((entry, index) => itemKey(entry, index))} classes={all.map((entry) => ify("long-list-item", classOf(entry)))} item={item} />
        {chunk ? <li className="long-list-pending" aria-hidden>{chunk.skeleton}</li> : null}
      </ul>
      <div ref={sentinel} className="long-list-sentinel" aria-hidden style={{ "--long-list-reach": `${reach}px` } as CSSProperties} />
      {failed && failure ? failure(failed.error, retry) : null}
      {tail ? (typeof tail === "function" ? tail() : <p className={all.length === 0 ? "long-list-empty" : "long-list-end"}>{tail}</p>) : null}
    </div>
  );
}
