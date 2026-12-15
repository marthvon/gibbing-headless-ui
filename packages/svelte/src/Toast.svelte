<script lang="ts" module>
  import type { ToastItem, ToastQueue } from "./_internal/toast";

  export { ToastQueue } from "./_internal/toast";
  export type { ToastContent, ToastControl, ToastMode, ToastOptions } from "./_internal/toast";
</script>

<script lang="ts">
  import { onMount } from "svelte";
  import { releaseToast } from "./_internal/toast";
  import { ToastPreset } from "./presets.client";
  import { ify } from "./utils";

  export let queue: ToastQueue;
  export let preset: ToastPreset = ToastPreset.BOTTOM_RIGHT;
  export let label: string = "Notifications";
  export let className: string | undefined = undefined;
  export let toastClass: string | undefined = undefined;

  let items: readonly ToastItem[] = queue.snapshot();

  onMount(() => {
    items = queue.snapshot();
    return queue.subscribe((next) => (items = next));
  });
</script>

<div class={ify(preset, className)} role="region" aria-label={label} aria-live="polite">
  {#each items as item (item.id)}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class={ify("toast", item.leaving && "toast-leaving", toastClass)} data-mode={item.mode}
      onmouseenter={() => queue.pause(item.id)} onfocusin={() => queue.pause(item.id)}
      onmouseleave={(event) => releaseToast(queue, item.id, event.currentTarget, null)}
      onfocusout={(event) => releaseToast(queue, item.id, event.currentTarget, event.relatedTarget)}>
      {@render item.content(item.control)}
    </div>
  {/each}
</div>
