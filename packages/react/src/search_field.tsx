"use client";

import type { ForwardedRef, FormEventHandler, KeyboardEventHandler, ReactNode } from "react";
import { forwardRef } from "react";
import type { FieldBase, TextField } from "./_internal/textbox";

export type SearchInput = FieldBase & {
  ref: ForwardedRef<TextField>;
  label: string;
  value?: string;
  mode: "search";
  enterKeyHint: "search";
  autoComplete: "off";
  spellCheck: false;
  onChange: FormEventHandler<TextField>;
  onKeyDown: KeyboardEventHandler<TextField>;
};

export type SearchFieldProps = FieldBase & {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  field: (input: SearchInput) => ReactNode;
};

const SearchField = forwardRef<TextField, SearchFieldProps>(({ onChange, onSearch, onKeyDown, field, ...rest }, ref) => {
  const input: SearchInput = {
    ...rest,
    ref,
    mode: "search",
    enterKeyHint: "search",
    autoComplete: "off",
    spellCheck: false,
    onChange: (event) => onChange?.(event.currentTarget.value),
    onKeyDown: (event) => {
      onKeyDown?.(event);
      if (event.key === "Enter" && !event.nativeEvent.isComposing) onSearch?.(event.currentTarget.value);
    }
  };
  return field(input);
});
SearchField.displayName = "SearchField";
export default SearchField;
