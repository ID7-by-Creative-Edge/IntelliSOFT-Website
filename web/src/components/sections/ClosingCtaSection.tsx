import { CtaBand } from "@/components/ui/CtaBand";
import type { ClosingCtaSection as Props } from "@/types/content";

/** Homepage closing call to action: the shared band that ends every page (it replaces the old enquiry form). */
export function ClosingCtaSection({ eyebrow, heading, text, cta }: Omit<Props, "__component">) {
  return <CtaBand eyebrow={eyebrow} heading={heading} text={text} cta={cta} location="home_closing" />;
}
