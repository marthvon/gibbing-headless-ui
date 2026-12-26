import { placeTooltip, type ChartFrame } from "./chart_frame";

export type ChartTooltipSide = "top" | "side" | "follow";

export class ChartPopup {
  private closing: ReturnType<typeof setTimeout> | undefined;
  private side: ChartTooltipSide | undefined;
  private leave: () => void;

  constructor(private node: HTMLElement, private frame: ChartFrame) {
    this.leave = frame.moves.subscribe(() => this.keep());
    addEventListener("scroll", this.keep, { capture: true, passive: true });
    addEventListener("resize", this.keep);
  }

  show(side: ChartTooltipSide | undefined, still = false) {
    this.side = side;
    const { node, frame } = this;
    const [hover, view] = [frame.hover.get(), frame.view.get()];
    const at = hover && frame.anchor(hover, side === "follow");
    if (!view || !at || at.bottom < 0 || at.right < 0 || at.top > window.innerHeight || at.left > window.innerWidth) return this.hide();
    clearTimeout(this.closing);
    const closed = !node.hasAttribute("data-open");
    if (!node.matches(":popover-open")) node.showPopover();
    node.toggleAttribute("data-still", closed || still);
    const beside = side ? side === "side" : view.shared === "y" || (view.track === "shared" && [...view.layers.values()].some((layer) => layer.spec.kind === "line"));
    placeTooltip(node, at, !beside || side === "follow" ? "top" : view.shared === "y" && !view.disc ? "row" : "side");
    if (!closed) return;
    node.getBoundingClientRect();
    node.setAttribute("data-open", "");
  }

  private keep = () => {
    if (this.node.hasAttribute("data-open")) this.show(this.side, true);
  };

  private hide() {
    if (!this.node.hasAttribute("data-open")) return;
    this.node.removeAttribute("data-open");
    this.closing = setTimeout(() => this.node.hidePopover(), 150);
  }

  stop() {
    clearTimeout(this.closing);
    this.leave();
    removeEventListener("scroll", this.keep, { capture: true });
    removeEventListener("resize", this.keep);
  }
}
