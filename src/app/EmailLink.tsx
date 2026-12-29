"use client";

import { useEffect, useRef, useState } from "react";

export default function EmailLink({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
      timer.current = window.setTimeout(() => setMessage(""), 2500);
    } catch {
      setMessage("Select the address to copy it manually.");
    }
  }

  return (
    <div className="email-link">
      <a href={`mailto:${email}`}>{email}</a>
      <button type="button" aria-label="Copy email address" title="Copy email address" onClick={copy}>
        <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
          {message === "Email copied" ? <path d="m4 12 5 5L20 6" /> : (
            <>
              <rect x="8" y="8" width="13" height="13" rx="2" />
              <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
            </>
          )}
        </svg>
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
