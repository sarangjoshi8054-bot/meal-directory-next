"use client";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="status-wrapper">
      <p className="status-msg error">Something went wrong: {error.message}</p>
      <button className="reset-btn" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
