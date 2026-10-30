import Link from "next/link";

export type Crumb = { label: string; href?: string };

/** The "Home / About / Our team" trail. It sits in a slim strip straight after the hero; the last item is the current page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="crumbbar" aria-label="Breadcrumb">
      <ol className="crumbbar__list">
        {items.map((item, i) =>
          i === items.length - 1 || !item.href ? (
            <li key={item.label} aria-current="page">
              <span>{item.label}</span>
            </li>
          ) : (
            <li key={item.label}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}
