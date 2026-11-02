"use client";

import { useState } from "react";

/** Uses the device's share sheet when there is one, otherwise copies the page address. */
export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // the visitor closed the share sheet, or the browser blocked the copy: nothing to do
    }
  };

  return (
    <button type="button" className="artshare" onClick={share}>
      {copied ? "Link copied" : "Share"}
    </button>
  );
}
