<script lang="ts" module>
  import type { Step, StepState } from "../_internal/tabs";

  export type { Step, StepState, TabHeaderProps } from "../_internal/tabs";
  export type StepBadge = { step: Step; at: number; state: StepState };
</script>

<script lang="ts">
  import type { Snippet } from "svelte";
  import { stepState, type TabItemProps, type TabListProps } from "../_internal/tabs";
  import { ify } from "../utils";

  export let tabs: readonly Step[];
  export let index: number;
  export let listClass: string | undefined = undefined;
  export let tabClass: string | undefined = undefined;
  export let list: TabListProps;
  export let item: (tab: Step, at: number) => TabItemProps;
  export let badge: Snippet<[StepBadge]> | undefined = undefined;
</script>

<div {...list} class={ify("stepper-header", listClass)}>
  {#each tabs as step, at (step.key)}
    {@const state = stepState(step, at, index)}
    <button type="button" {...item(step, at)} data-state={state} class={ify("stepper-step", tabClass)}>
      <span class="stepper-badge">
        {#if badge}
          {@render badge({ step, at, state })}
        {:else if state === "complete"}
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="stepper-check"><path d="m3.5 8.5 3 3 6-7" /></svg>
        {:else}
          {at + 1}
        {/if}
      </span>
      <span class="stepper-text">
        <span class="stepper-title">{#if typeof step.label === "function"}{@render step.label(at === index)}{:else}{step.label}{/if}</span>
        {#if step.summary}<span class="stepper-summary">{step.summary}</span>{/if}
      </span>
    </button>
  {/each}
</div>
