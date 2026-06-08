import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  eyebrow?: string;
  media?: ReactNode;
  onClose: () => void;
  subtitle?: string;
  title: string;
  titleId: string;
};

export const Modal = ({ children, className = "", eyebrow, media, onClose, subtitle, title, titleId }: Props) => (
  <div className="modal-backdrop" role="presentation" onClick={onClose}>
    <section
      className={["modal", className].filter(Boolean).join(" ")}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(event) => event.stopPropagation()}
    >
      {media}
      <div className="modal-content">
        <div className="modal-heading">
          <div>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h2 id={titleId}>{title}</h2>
            {subtitle ? <p className="muted">{subtitle}</p> : null}
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close modal">
            x
          </button>
        </div>
        {children}
      </div>
    </section>
  </div>
);
