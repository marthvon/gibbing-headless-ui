import type { ReactNode } from "react";

export function Demo({ name, title = name, children }: { name: string; title?: string; children: ReactNode }) {
  return (
    <section id={name} data-component={name} className="scroll-mt-4 rounded-2xl border border-zinc-200 bg-white p-5">
      <h2 className="mb-4 text-sm font-semibold tracking-wide text-zinc-500 uppercase">{title}</h2>
      {children}
    </section>
  );
}

export function Variants({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-6">{children}</div>;
}

export function Variant({ caption, className, children }: { caption: string; className?: string; children: ReactNode }) {
  return (
    <figure className={className ? `flex min-w-0 flex-col gap-2 ${className}` : "flex min-w-0 flex-col gap-2"}>
      <figcaption className="text-xs text-zinc-500">{caption}</figcaption>
      {children}
    </figure>
  );
}
