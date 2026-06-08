import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  error?: string;
  label: string;
};

export const TextInput = ({ error, label, ...props }: Props) => (
  <label>
    {label}
    <input aria-invalid={Boolean(error)} {...props} />
    {error ? <span className="field-error">{error}</span> : null}
  </label>
);
