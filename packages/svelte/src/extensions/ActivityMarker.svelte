<script lang="ts">
  import type { Snippet } from "svelte";
  import { ify } from "../utils";

  export let color: string | undefined = undefined;
  export let className: string | undefined = undefined;
  export let children: Snippet | undefined = undefined;
</script>

<span class={ify("activity-marker", className)} data-icon={children ? "" : undefined} style:--activity-marker-color={color} aria-hidden="true">{#if children}{@render children()}{/if}</span>
