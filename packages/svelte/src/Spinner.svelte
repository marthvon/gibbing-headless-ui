<script lang="ts">
  import { ify } from "./utils";
  import { SpinnerPreset } from "./presets.client";

  export let preset: SpinnerPreset = SpinnerPreset.CHASE;
  export let label: string = "Loading";
  export let className: string | undefined = undefined;
</script>

<span role="progressbar" aria-label={label} class={ify("spinner", preset, className)}>
  {#each [0, 1] as half (half)}
    <span class="spinner-half"><svg viewBox="0 0 50 50" class="spinner-arc" aria-hidden="true"><circle cx="25" cy="25" r="20" pathLength="100" /></svg></span>
  {/each}
</span>
