import { ify } from "../utils";
import type { TextboxAction } from "../_internal/textbox";

export default function ClearAction({ target, clear, className }: Pick<TextboxAction, "target" | "clear"> & { className?: string }) {
  return (
    <button type="button" className={ify("textbox-action textbox-clear", className)} aria-label="Clear" aria-controls={target}
      onMouseDown={(event) => event.preventDefault()} onClick={clear}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
  );
}
