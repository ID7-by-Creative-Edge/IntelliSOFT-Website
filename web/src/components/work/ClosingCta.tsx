import { CtaBand } from "@/components/ui/CtaBand";
import type { Cta } from "@/types/content";

/** "Working on a digital health project?": the closing call to action (see CtaBand). */
export function ClosingCta({
  eyebrow,
  heading,
  text,
  cta,
  location,
}: {
  eyebrow?: string | null;
  heading: string;
  text?: string | null;
  cta: Cta;
  location: string;
}) {
  return <CtaBand eyebrow={eyebrow} heading={heading} text={text} cta={cta} location={location} />;
}
