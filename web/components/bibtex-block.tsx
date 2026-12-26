"use client";

import { type ReactElement, useState } from "react";

export function BibtexBlock({ bibtex }: { bibtex: string }): ReactElement {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.setTimeout(() => setStatus("idle"), 2000);
  };

  const label = { idle: "Copy", copied: "Copied", failed: "Copy failed" }[status];

  return (
    <div className="detail-block">
      <div className="bibtex-header">
        <h2>BibTeX</h2>
        <button type="button" className="filter-chip" onClick={copy} aria-live="polite">
          {label}
        </button>
      </div>
      <pre className="bibtex-code" tabIndex={0}>
        <code>{bibtex}</code>
      </pre>
    </div>
  );
}
