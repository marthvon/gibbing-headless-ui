"use client";

import type { ForwardedRef, FormEventHandler, ReactNode } from "react";
import { forwardRef } from "react";
import type { FieldBase, TextField } from "./_internal/textbox";

export type PasswordInput = FieldBase & {
  ref: ForwardedRef<TextField>;
  label: string;
  value?: string;
  secret: true;
  revealed?: boolean;
  onReveal?: (revealed: boolean) => void;
  maxLength: number;
  autoComplete: "current-password" | "new-password";
  spellCheck: false;
  onChange: FormEventHandler<TextField>;
};

export type PasswordFieldProps = FieldBase & {
  label: string;
  value?: string;
  revealed?: boolean;
  onReveal?: (revealed: boolean) => void;
  maxLength?: number;
  autoComplete?: "current-password" | "new-password";
  onChange?: (value: string) => void;
  field: (input: PasswordInput) => ReactNode;
};

const PasswordField = forwardRef<TextField, PasswordFieldProps>(({
  maxLength = 64, autoComplete = "current-password", onChange, field, ...rest
}, ref) => {
  const input: PasswordInput = {
    ...rest,
    ref,
    secret: true,
    maxLength,
    autoComplete,
    spellCheck: false,
    onChange: (event) => onChange?.(event.currentTarget.value)
  };
  return field(input);
});
PasswordField.displayName = "PasswordField";
export default PasswordField;
