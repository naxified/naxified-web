"use client";

import { useEffect, useRef, useState } from "react";

// Copies the studio's email address, and says so for a moment.
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = () => {
    navigator.clipboard?.writeText(email).catch(() => undefined);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button type="button" className={copied ? "cp on" : "cp"} onClick={copy} aria-label={copied ? "Email address copied" : "Copy the email address"}>
      <svg className="ico" aria-hidden="true">
        <use href="#i-copy" />
      </svg>
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
