<script lang="ts" module>
  export type { Step, StepState, TabHeaderProps } from "./_internal/tabs";
</script>

<script lang="ts">
  import { onDestroy, onMount, type Snippet } from "svelte";
  import { Presence } from "./_internal/mount";
  import { observeSize, unobserveSize } from "./_internal/resize";
  import { spyStep, stepOffset, type Step, type TabHeaderProps } from "./_internal/tabs";
  import { ify, twId } from "./utils";

  export let steps: readonly Step[];
  export let active: string | undefined = undefined;
  export let onchange: ((key: string) => void) | undefined = undefined;
  export let mount: "always" | "lazy" = "always";
  export let vertical: boolean = false;
  export let label: string | undefined = undefined;
  export let className: string | undefined = undefined;
  export let bodyClass: string | undefined = undefined;
  export let sectionClass: string | undefined = undefined;
  export let header: Snippet<[TabHeaderProps<Step>]>;

  const base = twId("stepper");
  let presence = new Presence(() => (presence = presence));
  const observer = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver((entries) => {
    let fresh = false;
    for (const entry of entries) if (entry.isIntersecting && presence.see((entry.target as HTMLElement).dataset.key ?? "")) fresh = true;
    if (fresh) presence = presence;
  });
  let body: HTMLDivElement;
  let sections: HTMLElement[] = [];
  let mounted = false;
  let reported: string | null = null;
  let pinned: string | null = null;
  let frame = 0;
  let settle: ReturnType<typeof setTimeout> | undefined;

  $: current = (steps.find((step) => step.key === active) ?? steps[0])?.key ?? null;
  $: index = steps.findIndex((step) => step.key === current);
  $: spot(current);
  $: if (mounted && current !== reported) reveal(current, true);

  $: heading = {
    tabs: steps,
    index,
    list: { role: "navigation", "aria-label": label, "aria-orientation": undefined, "data-orientation": vertical ? "vertical" : "horizontal", onkeydown: undefined },
    item: (step: Step, at: number) => ({
      id: `${base}-step-${at}`,
      role: undefined,
      "aria-controls": `${base}-section-${at}`,
      "aria-selected": undefined,
      "aria-current": at === index ? "step" : undefined,
      tabindex: 0,
      disabled: step.disabled,
      "data-key": step.key,
      onclick: () => go(step.key)
    })
  } satisfies TabHeaderProps<Step>;

  onMount(() => {
    reveal(current, false);
    mounted = true;
  });

  onDestroy(() => {
    observer?.disconnect();
    cancelAnimationFrame(frame);
    clearTimeout(settle);
  });

  function spot(key: string | null) {
    if (key !== null && presence.see(key)) presence = presence;
  }

  function watch(node: HTMLElement) {
    observer?.observe(node);
    observeSize(node, () => pinned !== null && rest());
    return {
      destroy: () => {
        observer?.unobserve(node);
        unobserveSize(node);
      }
    };
  }

  function aim(smooth: boolean) {
    const at = steps.findIndex((step) => step.key === pinned);
    if (!body || at < 0) return;
    const top = Math.min(stepOffset(sections, at), body.scrollHeight - body.clientHeight);
    if (Math.abs(body.scrollTop - top) >= 1) body.scrollTo({ top, behavior: smooth ? "smooth" : "instant" });
  }

  function rest() {
    clearTimeout(settle);
    settle = setTimeout(() => aim(false), 150);
  }

  function reveal(key: string | null, smooth: boolean) {
    reported = key;
    pinned = key;
    aim(smooth);
    rest();
  }

  function go(key: string) {
    if (key !== current) {
      active = key;
      onchange?.(key);
    }
    reveal(key, true);
  }

  function scrolled() {
    if (pinned !== null) return rest();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const key = spyStep(body, sections, steps);
      if (key === undefined || key === current) return;
      reported = key;
      active = key;
      onchange?.(key);
    });
  }

  function interrupt() {
    pinned = null;
    clearTimeout(settle);
  }
</script>

<div class={ify("stepper-z", vertical && "stepper-z-vertical", className)}>
  {@render header(heading)}
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div bind:this={body} class={ify("stepper-z-body", bodyClass)} onscroll={scrolled} onwheel={interrupt} ontouchstart={interrupt} onpointerdown={interrupt} onkeydown={interrupt}>
    {#each steps as step, at (step.key)}
      {@const live = presence.mounted(mount, step.key)}
      <section bind:this={sections[at]} use:watch id="{base}-section-{at}" aria-labelledby="{base}-step-{at}" data-key={step.key}
        data-active={at === index || undefined} data-pending={!live || undefined} inert={step.disabled || undefined} class={ify("stepper-z-section", sectionClass)}>
        {#if live}{@render step.panel(at === index)}{/if}
      </section>
    {/each}
  </div>
</div>
