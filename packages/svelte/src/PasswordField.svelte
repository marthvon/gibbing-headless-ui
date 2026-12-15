<script lang="ts" module>
  import type { TextField } from "./_internal/textbox";

  export type PasswordInput = Record<string, unknown> & {
    label: string;
    value: string;
    secret: true;
    revealed: boolean;
    maxLength: number;
    autocomplete: "current-password" | "new-password";
    spellcheck: "false";
    onreveal: (revealed: boolean) => void;
    oninput: (event: Event & { currentTarget: TextField }) => void;
  };
</script>

<script lang="ts">
  import type { Snippet } from "svelte";

  export let label: string;
  export let value: string = "";
  export let revealed: boolean = false;
  export let maxLength: number = 64;
  export let autocomplete: "current-password" | "new-password" = "current-password";
  export let onchange: ((value: string) => void) | undefined = undefined;
  export let field: Snippet<[PasswordInput]>;

  $: input = {
    ...$$restProps,
    label,
    value,
    secret: true,
    revealed,
    maxLength,
    autocomplete,
    spellcheck: "false",
    onreveal: (next: boolean) => (revealed = next),
    oninput: (event: Event & { currentTarget: TextField }) => {
      value = event.currentTarget.value;
      onchange?.(value);
    }
  } satisfies PasswordInput;
</script>

{@render field(input)}
