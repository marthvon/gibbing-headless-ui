<script lang="ts">
  import { ify } from "./utils";
  import { SpinnerPreset } from "./presets.client";

  export let preset: SpinnerPreset = SpinnerPreset.CHASE;
  export let label: string = "Loading";
  export let className: string | undefined = undefined;
</script>

<svg role="progressbar" aria-label={label} viewBox="0 0 50 50" class={ify("spinner", preset, className)}>
  <circle cx="25" cy="25" r="20" pathLength="100" class="spinner-arc" />
</svg>
