"use client";

import { useState } from "react";

/**
 * mailto: does nothing on machines with no default mail app (common on
 * Macs that use Gmail in the browser), so the click copies the address and
 * shows a toast, then still tries mailto for people who do have a mail app.
 */
export default function EmailButton({
  email,
  className = "",
  children,
  label = "Email",
}: {
  email: string;
  className?: string;
  children: React.ReactNode;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const onClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      /* clipboard blocked: the mailto below is the fallback */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
    window.location.href = `mailto:${email}`;
  };

  return (
    <span className="relative inline-flex">
      <a href={`mailto:${email}`} onClick={onClick} className={className} aria-label={label} title={email}>
        {children}
      </a>
      <span
        role="status"
        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 -top-9 whitespace-nowrap rounded-md bg-fg px-2.5 py-1 font-mono text-[11px] text-bg transition-all duration-200 ${
          copied ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
        }`}
      >
        {copied ? "Email copied ✓" : ""}
      </span>
    </span>
  );
}
