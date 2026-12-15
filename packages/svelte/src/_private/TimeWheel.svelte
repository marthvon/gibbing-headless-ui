<script lang="ts">
  import { onDestroy } from "svelte";
  import { ify, twId } from "../utils";

  export let items: readonly string[];
  export let index: number;
  export let label: string;
  export let visible: boolean;
  export let onpick: (index: number) => void;
  export let wheelClass: string | undefined = undefined;
  export let optionClass: string | undefined = undefined;

  const base = twId("time-wheel", label);
  let box: HTMLDivElement;
  let frame = 0;
  let reported: number | undefined;

  $: if (box) reveal(visible);
  $: if (box) follow(index);
  onDestroy(() => cancelAnimationFrame(frame));

  function row(): number {
    return box?.querySelector<HTMLElement>('[role="option"]')?.offsetHeight ?? 0;
  }

  function align() {
    const height = row();
    if (!height || index < 0 || Math.round(box.scrollTop / height) === index) return;
    box.scrollTo({ top: index * height, behavior: "instant" });
  }

  function reveal(shown: boolean) {
    if (!shown) return;
    reported = undefined;
    requestAnimationFrame(align);
  }

  function follow(next: number) {
    if (next !== reported) requestAnimationFrame(align);
  }

  function scrolled() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const height = row();
      if (!height) return;
      const at = Math.max(0, Math.min(items.length - 1, Math.round(box.scrollTop / height)));
      reported = at;
      if (at !== index) onpick(at);
    });
  }

  function go(at: number) {
    const height = row();
    const to = Math.max(0, Math.min(items.length - 1, at));
    if (Math.abs(box.scrollTop - to * height) < 1) {
      if (to !== index) onpick(to);
    } else box.scrollTo({ top: to * height, behavior: "smooth" });
  }

  function pressed(event: KeyboardEvent) {
    const from = Math.max(0, index);
    const to = event.key === "ArrowDown" ? from + 1
      : event.key === "ArrowUp" ? from - 1
      : event.key === "PageDown" ? from + 5
      : event.key === "PageUp" ? from - 5
      : event.key === "Home" ? 0
      : event.key === "End" ? items.length - 1
      : undefined;
    if (to === undefined) return;
    event.preventDefault();
    go(to);
  }
</script>

<div bind:this={box} role="listbox" tabindex="0" aria-label={label} aria-activedescendant={index >= 0 ? `${base}-${index}` : undefined}
  class={ify("time-wheel", wheelClass)} onscroll={scrolled} onkeydown={pressed}>
  {#each items as item, at (item)}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div id="{base}-{at}" role="option" tabindex="-1" aria-selected={at === index} class={ify("time-wheel-option", optionClass)} onclick={() => go(at)}>{item}</div>
  {/each}
</div>
