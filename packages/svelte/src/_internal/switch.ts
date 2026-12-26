type Key = { key: string; preventDefault(): void; stopPropagation(): void };

export function pressSwitch(event: Key, input: HTMLInputElement | null | undefined) {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  input?.click();
}

export function escapeSwitch(event: Key, input: HTMLInputElement | null | undefined) {
  if (event.key !== "Escape" || !input?.checked) return;
  event.stopPropagation();
  input.click();
}

export function focusDialog(open: boolean, box: HTMLElement | null | undefined, opener: { current: Element | null }) {
  if (open) {
    opener.current = document.activeElement;
    const wanted = () => box?.querySelector<HTMLElement>("[autofocus]");
    box?.focus({ preventScroll: true });
    wanted()?.focus({ preventScroll: true });
    requestAnimationFrame(() => {
      if (box && document.activeElement === box) wanted()?.focus({ preventScroll: true });
    });
    return;
  }
  const back = opener.current;
  opener.current = null;
  if (back instanceof HTMLElement && back.isConnected && box?.contains(document.activeElement)) back.focus({ preventScroll: true });
}

type Hold = { box: HTMLElement; inside: boolean };

const holds: Hold[] = [];

function regain() {
  const active = document.activeElement;
  if (active && active !== document.body) return;
  for (let at = holds.length - 1; at >= 0; at--) {
    if (!holds[at].inside) continue;
    holds[at].box.focus({ preventScroll: true });
    return;
  }
}

export function holdFocus(box: HTMLElement): () => void {
  const hold: Hold = { box, inside: box.contains(document.activeElement) };
  const moved = (event: Event) => {
    hold.inside = event.target instanceof Node && box.contains(event.target);
  };
  const observer = new MutationObserver(regain);
  observer.observe(box, { childList: true, subtree: true, attributes: true });
  document.addEventListener("focusin", moved);
  document.addEventListener("pointerdown", moved, true);
  holds.push(hold);
  return () => {
    observer.disconnect();
    document.removeEventListener("focusin", moved);
    document.removeEventListener("pointerdown", moved, true);
    const at = holds.indexOf(hold);
    if (at >= 0) holds.splice(at, 1);
  };
}
