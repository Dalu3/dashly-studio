# About typography alignment

Scope: user-requested full comparison of About typography with Home.
Only About styles and development documentation were changed.

## Browser checks

Computed font sizes in CSS pixels at a 16px root size:

| Role | 375 | 768 | 1024 | 1440 |
| --- | ---: | ---: | ---: | ---: |
| Main section heading | 24 | 28.0592 | 42.88 | 51.2 |
| Card heading | 18 | 20.2141 | 21.6563 | 24 |
| Standard explanatory copy | 16 | 17.4761 | 18.4376 | 20 |
| Review prose | 14 | 14 | 16 | 16 |
| Review author, source, supporting tags | 13 | 13.369 | 13.6094 | 14 |
| Shared blog-card heading | 14 | 17.9991 | 18 | 18 |

All About section headings, card headings and review sizes were compared
against rendered Home equivalents at these widths. Standard descriptions,
Capabilities lists and comparison lists share `--type-body`. About text CTAs
also use that role; the shared blog CTA retains Home's existing style.
No document-level horizontal overflow or clipped Capabilities list text was
detected at these widths. Values and Capabilities were visually inspected at
375px. These checks do not imply visual inspection of every scroll position.

## Corrected mismatches

- Capabilities card headings: `--type-lead` → `--type-h3`.
- Capabilities explanatory lists: `--type-small` → `--type-body`.
- Comparison lists: About-scoped `--type-body` instead of the shared
  component's fixed control size; shared component CSS remains unchanged.
- Reviews: `--type-lead` → existing `--type-article-body`, matching Home's
  approved 14px below laptop and 16px from laptop. Weight and line height
  also match Home review prose; author/source line heights match their roles.
- Values card heading line height: explicit `--line-height-type-h3`.
- About text CTAs: explicit body role rather than uncontrolled inheritance
  or a fixed control size.

## Reviewed distinct roles

These are intentionally different roles, rather than standard card titles or
descriptions:

- About hero: approved `--type-about-display` composition.
- Values marquee: decorative `--type-display-marquee`.
- Founder identity signature: `--type-lead`; job title: `--type-body`
  (subsequently enlarged at the user's request). The founder introduction
  now uses the default text measure and a wider desktop column.
- Hero metadata and Why Dashly Studio label: `--type-metadata`.
- Our clients section label: existing `--type-h3` eyebrow composition.
- Review badge score, circular badge lettering and logo initials: existing
  decorative/component roles.
- Header, footer, blog cards and cursor: shared components, same source on
  both pages. Their controlled compositions were not remapped.

No global typography token values, heading levels or Home styles changed.
