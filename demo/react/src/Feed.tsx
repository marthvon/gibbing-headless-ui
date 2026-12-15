import { useEffect, useRef, useState } from "react";
import Spinner from "@marthvon/gibbing-headless-ui/spinner";

type FeedState = { status: "loading" | "ready" | "failed"; text: string };

export default function Feed({ load, active = true }: { load: (signal: AbortSignal, attempt: number) => Promise<string>; active?: boolean }) {
  const [state, setState] = useState<FeedState>({ status: "loading", text: "" });
  const request = useRef<{ attempt: number; controller?: AbortController }>({ attempt: 0 });
  const shown = useRef(active);

  function run(attempt: number) {
    request.current.controller?.abort();
    const controller = new AbortController();
    request.current = { attempt, controller };
    setState({ status: "loading", text: "" });
    load(controller.signal, attempt).then(
      (text) => {
        if (!controller.signal.aborted) setState({ status: "ready", text });
      },
      (error: unknown) => {
        if (!controller.signal.aborted) setState({ status: "failed", text: error instanceof Error ? error.message : "Could not load." });
      }
    );
  }

  useEffect(() => {
    run(1);
    return () => request.current.controller?.abort();
  }, []);

  useEffect(() => {
    if (active && !shown.current) run(request.current.attempt + 1);
    shown.current = active;
  }, [active]);

  const again = () => run(request.current.attempt + 1);

  return (
    <div className="flex min-h-24 flex-col items-start justify-center gap-3 text-sm text-zinc-600">
      {state.status === "loading" ? <Spinner label="Fetching" /> : state.status === "failed" ? (
        <>
          <p role="alert" className="text-red-700">{state.text}</p>
          <button type="button" className="field-box w-auto" onClick={again}>Retry</button>
        </>
      ) : (
        <>
          <p>{state.text}</p>
          <button type="button" className="field-box w-auto" onClick={again}>Reload</button>
        </>
      )}
    </div>
  );
}
