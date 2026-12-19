let scopes = 0;

export function anchorScope(prefix: string, seed?: string): string {
  return `--${prefix}-${seed ? seed.replace(/[^a-zA-Z0-9_-]/g, "") : ++scopes}`;
}

export function placePopover(event: Event, anchor: HTMLElement | null | undefined, align: "start" | "end", stretch = false) {
  const menu = event.currentTarget as HTMLElement;
  if ((event as ToggleEvent).newState !== "open" || !anchor || CSS.supports("anchor-name", "--popover")) return;
  const at = anchor.getBoundingClientRect();
  menu.style.margin = "0";
  if (stretch) menu.style.minWidth = `${at.width}px`;
  const box = menu.getBoundingClientRect();
  menu.style.top = `${at.bottom + box.height + 4 <= innerHeight ? at.bottom + 4 : Math.max(4, at.top - box.height - 4)}px`;
  menu.style.left = `${Math.max(4, align === "end" ? at.right - box.width : Math.min(at.left, innerWidth - box.width - 4))}px`;
  const close = (scrolled: Event) => {
    if (!(scrolled.target instanceof Node && menu.contains(scrolled.target))) menu.hidePopover();
  };
  addEventListener("scroll", close, { capture: true });
  menu.addEventListener("toggle", () => removeEventListener("scroll", close, { capture: true }), { once: true });
}

export function closePopover(event: { currentTarget: EventTarget | null }) {
  (event.currentTarget as HTMLElement).closest<HTMLElement>("[popover]")?.hidePopover();
}
