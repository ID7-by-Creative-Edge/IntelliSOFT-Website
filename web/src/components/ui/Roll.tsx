/**
 * Label with a rolling hover effect: the visible copy swings up and out while a second copy swings in
 * from below (see `.roll` in globals.css). The second copy is decorative, so it is hidden from assistive
 * tech and ignored by analytics (which reads `.roll__a`).
 */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span className="roll__a">{children}</span>
      <span className="roll__b" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}
