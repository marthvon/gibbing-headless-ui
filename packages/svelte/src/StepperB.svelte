<script lang="ts" module>
  export type { Step, StepState, TabHeaderProps } from "./_internal/tabs";
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import TabB from "./TabB.svelte";
  import type { Step, TabHeaderProps } from "./_internal/tabs";
  import { ify } from "./utils";

  export let steps: readonly Step[];
  export let active: string | undefined = undefined;
  export let onchange: ((key: string) => void) | undefined = undefined;
  export let mount: "always" | "lazy" | "shown" = "always";
  export let vertical: boolean = false;
  export let label: string | undefined = undefined;
  export let className: string | undefined = undefined;
  export let panelsClass: string | undefined = undefined;
  export let panelClass: string | undefined = undefined;
  export let header: Snippet<[TabHeaderProps<Step>]>;
</script>

<TabB tabs={steps} bind:active {onchange} {mount} {vertical} {label}
  className={ify("stepper", className)} {panelsClass} {panelClass} {header} />
