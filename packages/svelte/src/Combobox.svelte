<script lang="ts" module>
  import type { Snippet } from "svelte";
  export type { ComboOption, ComboSource } from "./_internal/combobox";
  export type ComboInput = {
    label: string;
    formId: string | undefined;
    role: "combobox";
    autocomplete: "off";
    "aria-autocomplete": "list";
    "aria-expanded": boolean;
    "aria-controls": string;
    "aria-activedescendant": string | undefined;
    style: string;
    lead?: Snippet;
  };
</script>

<script lang="ts" generics="T extends ComboOption">
  import { onDestroy, tick } from "svelte";
  import DropdownB from "./DropdownB.svelte";
  import Spinner from "./Spinner.svelte";
  import { Lookup, fieldOf, fillField, isField, type ComboOption, type ComboSource, type ComboState } from "./_internal/combobox";
  import { DropdownBPreset } from "./presets.client";
  import { ify, twId } from "./utils";

  export let label: string;
  export let options: ComboSource<T>;
  export let value: string | readonly string[] = "";
  export let formId: string | undefined = undefined;
  export let preset: DropdownBPreset = DropdownBPreset.BOTTOM;
  export let delay: number = 250;
  export let minLength: number = 0;
  export let className: string | undefined = undefined;
  export let listClass: string | undefined = undefined;
  export let optionClass: string | undefined = undefined;
  export let field: Snippet<[ComboInput]>;
  export let lead: Snippet | undefined = undefined;
  export let option: Snippet<[T, boolean]> | undefined = undefined;
  export let loading: Snippet | undefined = undefined;
  export let empty: Snippet<[string]> | undefined = undefined;
  export let failure: Snippet<[unknown, () => void]> | undefined = undefined;
  export let onchange: ((value: string, option: T) => void) | undefined = undefined;

  const listId = twId("combobox", label, formId);
  const lookup = new Lookup<T>((next) => (state = next));
  let state: ComboState<T> = lookup.state;
  let root: HTMLDivElement;
  let query = "";
  let focused = false;
  let active = -1;
  let settling = false;

  $: open = focused && state.status !== "idle";
  $: input = {
    label,
    formId,
    role: "combobox",
    autocomplete: "off",
    "aria-autocomplete": "list",
    "aria-expanded": open,
    "aria-controls": listId,
    "aria-activedescendant": open && active >= 0 ? `${listId}-${active}` : undefined,
    ...(lead ? { lead } : {}),
  } satisfies Omit<ComboInput, "style">;
  $: if (state) active = Math.min(active, state.results.length - 1);
  onDestroy(() => lookup.stop());

  function dismiss() {
    active = -1;
    lookup.clear();
  }

  function search() {
    if (query.length < minLength) lookup.clear();
    else lookup.run(options, query, delay);
  }

  function typed(event: Event) {
    if (settling || !isField(event.target)) return;
    query = event.target.value;
    active = -1;
    search();
  }

  function entered(event: FocusEvent) {
    if (focused || !isField(event.target)) return;
    focused = true;
    query = fieldOf(root)?.value ?? "";
    search();
  }

  function left(event: FocusEvent) {
    if (event.relatedTarget instanceof Node && root.contains(event.relatedTarget)) return;
    focused = false;
    active = -1;
    lookup.stop();
  }

  function settle(text: string) {
    query = text;
    settling = true;
    fillField(fieldOf(root), text);
    settling = false;
    active = -1;
  }

  function pick(choice: T) {
    if (typeof value !== "string") {
      value = value.includes(choice.value) ? value.filter((item) => item !== choice.value) : [...value, choice.value];
      onchange?.(choice.value, choice);
      if (!query) return;
      settle("");
      search();
      return;
    }
    value = choice.value;
    onchange?.(choice.value, choice);
    settle(choice.label);
    lookup.clear();
  }

  async function move(step: number) {
    const count = state.results.length;
    if (count === 0) return;
    active = active < 0 ? (step > 0 ? 0 : count - 1) : (active + step + count) % count;
    await tick();
    root.querySelector("[data-active]")?.scrollIntoView({ block: "nearest" });
  }

  function pressed(event: KeyboardEvent) {
    if (!isField(event.target)) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        focused = true;
        search();
        return;
      }
      move(event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter" && open && active >= 0 && state.results[active]) {
      event.preventDefault();
      pick(state.results[active]);
    } else if (event.key === "Escape" && open) {
      event.stopPropagation();
      dismiss();
    }
  }
</script>

{#snippet defaultLoading()}<p class="combobox-status" role="status">Loading <Spinner className="combobox-spinner" /></p>{/snippet}
{#snippet defaultEmpty()}<p class="combobox-status">No matches</p>{/snippet}
{#snippet defaultFailure(error: unknown)}<p class="combobox-status combobox-failure" role="alert">{error instanceof Error ? error.message : "Results could not be loaded."}</p>{/snippet}

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div bind:this={root} class={ify("combobox", className)} onfocusin={entered} onfocusout={left} oninput={typed} onkeydown={pressed}>
  <DropdownB {open} ontoggle={(shown) => shown || dismiss()} {preset} {label} {formId} stretch menuClass={ify("combobox-list", listClass)}>
    {#snippet anchor(at)}{@render field({ ...input, style: at.style })}{/snippet}
    {#snippet menu()}
      <ul id={listId} role="listbox" aria-label={label} aria-multiselectable={typeof value === "string" ? undefined : true}>
        {#each state.results as choice, at (choice.value)}
          <!-- svelte-ignore a11y_click_events_have_key_events -->
          <li id="{listId}-{at}" role="option" aria-selected={typeof value === "string" ? choice.value === value : value.includes(choice.value)} data-active={at === active || undefined}
            class={ify("combobox-option", optionClass)} onclick={() => pick(choice)}>
            {#if option}{@render option(choice, at === active)}{:else}{choice.label}{/if}
          </li>
        {/each}
      </ul>
      {#if state.status === "loading"}
        {@render (loading ?? defaultLoading)()}
      {:else if state.status === "failed"}
        {#if failure}{@render failure(state.error, search)}{:else}{@render defaultFailure(state.error)}{/if}
      {:else if state.status === "ready" && state.results.length === 0}
        {@render (empty ?? defaultEmpty)(query)}
      {/if}
    {/snippet}
  </DropdownB>
</div>
