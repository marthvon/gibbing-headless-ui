"use client";

import { useSyncExternalStore } from "react";
import { releaseToast, type ToastQueue } from "./_internal/toast";
import { ToastPreset } from "./presets.client";
import { ify } from "./utils";

export { ToastQueue } from "./_internal/toast";
export type { ToastContent, ToastControl, ToastMode, ToastOptions } from "./_internal/toast";

export type ToastProps = {
  queue: ToastQueue;
  preset?: ToastPreset;
  label?: string;
  className?: string;
  toastClass?: string;
};

export default function Toast({ queue, preset = ToastPreset.BOTTOM_RIGHT, label = "Notifications", className, toastClass }: ToastProps) {
  const items = useSyncExternalStore(queue.subscribe, queue.snapshot, queue.snapshot);
  return (
    <div className={ify(preset, className)} role="region" aria-label={label} aria-live="polite">
      {items.map((item) => (
        <div key={item.id} className={ify("toast", item.leaving && "toast-leaving", toastClass)} data-mode={item.mode}
          onMouseEnter={() => queue.pause(item.id)} onFocus={() => queue.pause(item.id)}
          onMouseLeave={(event) => releaseToast(queue, item.id, event.currentTarget, null)}
          onBlur={(event) => releaseToast(queue, item.id, event.currentTarget, event.relatedTarget)}>
          {item.content(item.control)}
        </div>
      ))}
    </div>
  );
}
