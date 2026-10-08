import Link from "next/link";
import type { Cta } from "@/types/content";
import { ArrowRight } from "./ArrowRight";
import { Roll } from "./Roll";

interface Props {
  cta: Cta;
  /** Where on the page the button lives, sent with `cta_click`. */
  location: string;
  className?: string;
  /** Adds the right-pointing arrow after the label. */
  arrow?: boolean;
}

/** Link-as-button. Tracking is declarative: AnalyticsRoot's delegated listener reads the data attributes. */
export function Button({ cta, location, className = "", arrow = false }: Props) {
  const isExternal = /^https?:\/\//.test(cta.url);
  const cls = `btn btn--${cta.variant ?? "dark"} ${className}`.trim();
  const track = {
    "data-track": "cta",
    "data-track-id": cta.trackingId ?? cta.label,
    "data-track-location": location,
  };
  if (isExternal) {
    return (
      <a href={cta.url} className={cls} target="_blank" rel="noopener noreferrer" {...track}>
        <Roll>{cta.label}</Roll>
        {arrow && <ArrowRight />}
      </a>
    );
  }
  return (
    <Link href={cta.url} className={cls} {...track}>
      <Roll>{cta.label}</Roll>
      {arrow && <ArrowRight />}
    </Link>
  );
}
