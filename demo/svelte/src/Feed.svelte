<script lang="ts">
  import { onMount } from "svelte";
  import Spinner from "@marthvon/gibbing-headless-ui-svelte/Spinner";

  export let load: (signal: AbortSignal, attempt: number) => Promise<string>;
  export let active: boolean = true;

  let status: "loading" | "ready" | "failed" = "loading";
  let result = "";
  let attempt = 0;
  let controller: AbortController | undefined;
  let shown = active;

  $: revisit(active);

  function revisit(now: boolean) {
    if (now && !shown) run(attempt + 1);
    shown = now;
  }

  function run(next: number) {
    controller?.abort();
    const request = (controller = new AbortController());
    attempt = next;
    status = "loading";
    load(request.signal, next).then(
      (value) => {
        if (request.signal.aborted) return;
        result = value;
        status = "ready";
      },
      (error: unknown) => {
        if (request.signal.aborted) return;
        result = error instanceof Error ? error.message : "Could not load.";
        status = "failed";
      }
    );
  }

  onMount(() => {
    run(1);
    return () => controller?.abort();
  });
</script>

<div class="flex min-h-24 flex-col items-start justify-center gap-3 text-sm text-zinc-600">
  {#if status === "loading"}
    <Spinner label="Fetching" />
  {:else if status === "failed"}
    <p role="alert" class="text-red-700">{result}</p>
    <button type="button" class="field-box w-auto" onclick={() => run(attempt + 1)}>Retry</button>
  {:else}
    <p>{result}</p>
    <button type="button" class="field-box w-auto" onclick={() => run(attempt + 1)}>Reload</button>
  {/if}
</div>
