import type { TextareaHTMLAttributes } from "react";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  error?: string;
  label: string;
};

export const TextArea = ({ error, label, ...props }: Props) => (
  <label>
    {label}
    <textarea aria-invalid={Boolean(error)} {...props} />
    {error ? <span className="field-error">{error}</span> : null}
  </label>
);
