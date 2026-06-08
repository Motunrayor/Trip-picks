type FeedbackProps = {
  title: string;
  message?: string;
};

export const LoadingState = () => <div className="feedback">Loading Trip Picks...</div>;

export const EmptyState = ({ title, message }: FeedbackProps) => (
  <div className="feedback">
    <strong>{title}</strong>
    {message ? <p>{message}</p> : null}
  </div>
);

export const ErrorState = ({ title, message }: FeedbackProps) => (
  <div className="feedback error">
    <strong>{title}</strong>
    {message ? <p>{message}</p> : null}
  </div>
);
