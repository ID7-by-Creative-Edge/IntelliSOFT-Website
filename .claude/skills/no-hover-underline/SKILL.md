---
name: no-hover-underline
description: Find and remove hover underlines on links (especially headings) in the IntelliSOFT site, and replace them with a colour or opacity change. Use when asked to remove or audit link hover underlines, or after adding any new link, card or heading link.
---

# No hover underlines

House rule: **links must not gain an underline on hover or focus.** It looks noisy, and on headings it is worse.
Hover feedback is a colour change (or a small opacity change), never a line. This applies to body links, card
titles, headings that are links, breadcrumbs, footer links and CTAs.

Leave alone:
- Underlines that are always there (not triggered by hover), for example an email address shown as a link, or a
  "Reset" text button. They tell visitors the text is clickable.
- The header's current-page mark (`.header__nav a[aria-current="page"]`): that is a line under the page you are on, not a hover effect.
- Keyboard focus: keep the browser outline or the `:focus-visible` outline. Never remove focus indication.

## Find them

Run these from `web/src` and read every hit (a hit is only a problem if it is triggered by `:hover`, `:focus`,
`:focus-visible`, `:focus-within` or a parent's hover):

```bash
grep -n "underline" app/globals.css
grep -rn "underline\|hover:underline" components app --include=*.tsx
grep -n "linear-gradient(.*no-repeat.*/ *0\(%\)\? *[0-9]\+px\|background-size: *100% *[0-9]px" app/globals.css
```

The third command finds the "drawn underline" pattern: a one or two pixel `background` gradient whose
`background-size` grows from `0` to `100%` on hover. It is an underline too, so it gets the same treatment. Also look
for `::after` / `::before` lines under links that grow with `transform: scaleX(...)` or `width` on hover.

## Fix them

1. Delete the `text-decoration: underline` (and `text-underline-offset` / `text-decoration-thickness`) from the hover rule.
2. For a drawn underline, delete the gradient, its `background-size` change and its `transition: background-size`.
   Keep the element's layout properties (padding, `width: fit-content`, `align-self`).
3. Give the hover a replacement only if the element had no other hover change:
   - text links and headings: `color: var(--coral-deep)` (or `var(--brand)` when the link is already coral);
   - links on dark backgrounds: `opacity: 0.75`;
   - elements that already change background or colour on hover: add nothing.
4. Keep the `@media (hover: hover)` wrapper if the rule had one.
5. Never add `text-decoration: underline` to `:hover`, and never use Tailwind-style `hover:underline`.

## Verify

- `grep -n "underline" web/src/app/globals.css` leaves only the permanent underlines and the current-page mark listed above.
- `cd web && npx tsc --noEmit` passes.
- In the browser, hover a card title, a news headline, a breadcrumb and a footer link: the text changes colour and no line appears.

## History

Last sweep removed hover underlines from: solution carousel link, footer legal links, contact map "open" link,
solution feature/card links, legal "questions" links, breadcrumbs, news headlines, case-study card titles (drawn
line) and contact detail links (drawn line).
