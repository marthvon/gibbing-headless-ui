export type RadioOption = { value: string; label?: string; mark?: string; disabled?: boolean };

export function radioName(option: RadioOption): string {
  return option.label ?? option.mark ?? option.value;
}
