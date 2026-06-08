import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  full?: boolean;
  variant?: "primary" | "secondary";
};

export const Button = ({ children, className = "", full = false, variant = "primary", ...props }: Props) => {
  const classes = ["button", variant, full ? "full" : "", className].filter(Boolean).join(" ");

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};
