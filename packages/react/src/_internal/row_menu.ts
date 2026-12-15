import { anchorScope, placePopover } from "./popover";

export { closePopover as closeMenu } from "./popover";

export function menuScope(seed?: string): string {
  return anchorScope("row-menu", seed);
}

export function placeMenu(event: Event) {
  placePopover(event, (event.currentTarget as HTMLElement).previousElementSibling as HTMLElement | null, "end");
}
