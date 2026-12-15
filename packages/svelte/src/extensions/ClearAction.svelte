<script lang="ts">
  import { ify } from "../utils";

  export let target: string;
  export let clear: () => void;
  export let className: string | undefined = undefined;
</script>

<button type="button" class={ify("textbox-action textbox-clear", className)} aria-label="Clear" aria-controls={target}
  onmousedown={(event) => event.preventDefault()} onclick={clear}>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
    <path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18" />
  </svg>
</button>
