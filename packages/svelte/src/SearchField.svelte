<script lang="ts" module>
  import type { TextField } from "./_internal/textbox";

  export type SearchInput = Record<string, unknown> & {
    label: string;
    value: string;
    mode: "search";
    enterkeyhint: "search";
    autocomplete: "off";
    spellcheck: "false";
    oninput: (event: Event & { currentTarget: TextField }) => void;
    onkeydown: (event: KeyboardEvent) => void;
  };
</script>

<script lang="ts">
  import type { Snippet } from "svelte";

  export let label: string;
  export let value: string = "";
  export let onchange: ((value: string) => void) | undefined = undefined;
  export let onsearch: ((value: string) => void) | undefined = undefined;
  export let field: Snippet<[SearchInput]>;

  $: input = {
    ...$$restProps,
    label,
    value,
    mode: "search",
    enterkeyhint: "search",
    autocomplete: "off",
    spellcheck: "false",
    oninput: (event: Event & { currentTarget: TextField }) => {
      value = event.currentTarget.value;
      onchange?.(value);
    },
    onkeydown: (event: KeyboardEvent) => {
      ($$restProps.onkeydown as ((event: KeyboardEvent) => void) | undefined)?.(event);
      if (event.key === "Enter" && !event.isComposing) onsearch?.(value);
    }
  } satisfies SearchInput;
</script>

{@render field(input)}
