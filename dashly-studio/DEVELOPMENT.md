# Dashly Studio development rules

## Typography governance

Typography has one source of truth:
[`src/styles/tokens/typography.css`](src/styles/tokens/typography.css). The
architecture documented here is locked unless the user explicitly approves a
typography change.

### Approved global semantic roles

| Role | Purpose | Responsive behavior |
| --- | --- | --- |
| `--type-display-primary` | Primary Hero display heading | Fluid, 375px–1440px: 30px → 64px. The 64px desktop maximum remains provisional until the canonical Hero design is selected. |
| `--type-display-marquee` | Decorative marquee/ticker display text | Fluid: 35px at 375px → 64px at 1440px. |
| `--type-section-title` | Primary title shared by major landing-page sections | Fluid: 32px at 375px → 64px at 1440px. |
| `--type-h2` | Supporting page or section heading where the larger section-title role is not appropriate | Fluid: 24px at 375px → 35px at 1440px. |
| `--type-h3` | Supporting subsection, card or option-group heading | Fluid: 18px at 375px → 24px at 1440px. |
| `--type-lead` | Prominent introductory copy below a display or section title | Fluid: 16px at 375px → 24px at 1440px. |
| `--type-body` | Standard explanatory and descriptive copy | Fluid: 16px at 375px → 20px at 1440px. |
| `--type-small` | Supporting help, status and compact explanatory copy | Fluid: 13px at 375px → 14px at 1440px. |
| `--type-metadata` | Micro metadata such as Hero location, availability and scroll prompt | Fluid: 10px at 375px → 15px at 1440px. |
| `--type-control` | Form labels, inputs, selects, textareas and submit controls | Fixed at 16px; no `clamp()`. |

For fluid roles, 375px is the exact minimum and 1440px is the exact maximum.
The middle value is a mathematically derived linear interpolation between the
approved endpoints. Do not hand-tune the `vw` term.

A semantic role defines font size. Components may select an already-approved
weight, line height, letter spacing, case and other presentation properties.
Differences in those properties do not justify section-specific font-size
tokens.

### Approved component-specific typography

- `--type-article-body`: 14px (`0.875rem`) below the laptop breakpoint,
  16px (`1rem`) from 64rem. The user explicitly corrected the scope: the
  reduction to 14px applies to phones, with the laptop reading size restored.
  Shared by article prose, Key takeaways, tables, captions and code.

The following typography belongs to a controlled component composition and is
not part of the global semantic scale:

- Header navigation and brand lockup.
- Footer utility headings, links, metadata, tagline variant and wordmark.
- Process step titles, decorative stage numbers and other approved Process
  composition typography.
- Packages prominent card titles and estimate CTA while their global role is
  unconfirmed.
- `--type-project-card-caption`, the shared title/description role inside
  Selected Work cards. It is fluid from 16px to 20px and replaces the former
  breakpoint mutation of this same token.
- `--type-document-heading` and `--type-document-body`, the shared 24px / 18px
  laptop reading scale for long-form Privacy, Terms and service information
  pages. Existing global roles do not reproduce these exact desktop values.

Do not create, rename or change a component-specific typography style or token
without explicit approval. Branding typography must not be folded into the
generic semantic hierarchy.

### Legacy and component tokens

- `--type-*` is the only canonical typography system for new UI. A semantic
  role must be selected from this scale before a component-specific exception
  is considered.
- `--font-size-*` is a frozen compatibility/legacy layer. It remains in
  production for controlled, visually verified existing compositions; it is
  not a second canonical system and must not receive new usages.
- Migrate a legacy usage only component-by-component after visual verification
  confirms that an existing semantic role preserves its actual UI role. Never
  map by token name alone or use a global replacement.
- Legacy tokens may be removed only after search confirms zero production
  usages, the affected components have passed visual verification, and the
  user approves removal. Do not remove a legacy token merely to make the
  inventory appear clean.
- Existing component tokens remain only where the documented composition above
  has no visually equivalent global role. Their presence is not permission to
  create another component-specific size token.
- A component-specific typography token may be added only after showing that no
  canonical role fits, naming at least two intended reuses, and receiving
  explicit approval.

Deprecated or legacy tokens may be removed only after a scoped migration proves
that active usage is zero and the user approves removal.

### Migration status: controlled legacy remains

The historical `--font-size-h2`, `--font-size-h3`, `--font-size-p`,
`--font-size-body`, `--font-size-small` and generic
`--font-size-2xs` through `--font-size-4xl` values still have production
consumers. This means the previous two-system problem is **partially resolved**,
not fully resolved: `--type-*` governs all new code, while `--font-size-*`
remains frozen until each existing composition is independently verified.

`--type-project-card-caption` is an approved, intentional exception. Its exact
formula is `clamp(1rem, calc(0.75rem + 0.78125vw), 1.25rem)`. It replaces the
former step-based 16px → 18px → 20px behavior with continuous scaling from 16px
at and below 512px through 20px at and above 1024px. This is an intentional
minor behavior change between former breakpoints, not a claim of identical
values at every viewport.

### Mandatory rules

By explicit request, the About page first-screen headline uses
`--type-about-hero-display` (34px at 320px, 38px at 375px, 120px at 1440px). The studio and location labels in this
hero use `--type-about-metadata` (13px at 375px, scaling linearly to 15px at
1024px and remaining at 15px on larger screens).

By explicit request, About's main section headings (clients statement
"Trusted by businesses like yours", founder story,
Why Dashly Studio, capabilities and audience) match Home's Packages, Process
and Testimonials headings at every viewport: `--type-h2` below 64rem and the
existing `--font-size-4xl` from 64rem, capped at 59.2px. This approved reuse of
the frozen legacy size is centralized in
`src/components/about/SectionTypography.module.css`; do not duplicate the
breakpoint mapping in individual sections. The About hero keeps its separate
display role. By explicit request, the decorative Values marquee matches
Selected Work at every viewport using the shared `textSize` class in
`src/components/selected-work/Marquee.module.css`. Descriptions use
`--type-body`; card headings and supporting metadata retain their own roles.
Section-heading letter spacing also matches Home's `--letter-spacing-wide`.
Standard About section introductions (founder story and Why Dashly Studio)
use `--type-body` and regular weight, with spacing matching Home's Packages
descriptions: `--line-height-normal` and `--letter-spacing-normal`. This shared
description composition is in `SectionTypography.module.css`.
The founder's name and job title sit below the portrait on mobile and tablet,
and below the introduction from 64rem.

The user-approved About typography alignment maps Capabilities card headings
to `--type-h3`. By subsequent explicit request, its service lists match Home's
testimonial card body sizes (14px below 64rem, 16px from 64rem) using the
existing `--type-article-body` token.
About comparison-card lists use `--type-body`, scoped to About
so shared components on other pages are unaffected. Review prose matches
Home's approved 14px / 16px sizes using the existing `--type-article-body`
token; review author names and source metadata use `--type-small`.
By explicit request, Values card descriptions use `--type-article-body` at
every viewport (14px below 64rem, 16px from 64rem), and the card headings use
`--type-body` instead of `--type-h3` from 64rem.
Audience card descriptions use `--type-article-body`, and `--type-small` from
80rem so they fit the user-specified 30rem accordion. The card titles use
`--type-article-body` from 80rem and the 18px `--type-document-body` from
88rem: the largest sizes that keep each title on one line, as requested.
By explicit request, every text CTA on About, including "View all articles" in
the shared journal section, uses `--type-body` capped at the 18px
`--type-document-body`. The rule lives once in `AboutPage.module.css`.
The founder's name remains a prominent identity signature (`--type-lead`),
with the job title in `--type-body` (subsequently enlarged at the user's
explicit request for readability). Decorative review-logo initials and
the circular review badge retain their display roles.

The four Services journey step descriptions use the existing 18px
`--type-document-body` size as a scoped exception requested by the user.

By explicit request, the FAQ title and the shared Contact heading ("Have a
project in mind?", on Home and About) match Home's other section headings at
every viewport: `--type-h2` below 64rem and `--font-size-4xl` from 64rem, with
`--line-height-type-h2` and `--letter-spacing-wide`. They no longer have their
own component-specific sizes.

By explicit request, the Services overview uses the existing Testimonials
heading size from 64rem for section headings and the featured result title
in the finder. This uses `--font-size-4xl`, capped at 59.2px. The hero,
card and step titles, and sizes below 64rem keep their own roles.

1. Never hardcode `font-size` in component CSS or SCSS. This includes raw `px`,
   `rem`, `vw`, local `clamp()` values and a `font` shorthand that supplies its
   own size.
2. Never create a typography token without explicit approval. This includes
   global, section-specific, component-specific and device-specific tokens.
3. Never modify an existing typography token without a separate approved
   design-system decision and impact analysis.
4. Never silently remap an element from one semantic role to another.
5. Never add a local or breakpoint-specific font-size override as a visual fix.
6. Do not create separate mobile, tablet and desktop typography systems.
   Responsive behavior belongs to the semantic token when that role is fluid.
7. A breakpoint font-size override requires explicit Figma evidence of
   non-linear behavior, documented justification and user approval.
8. Do not change typography architecture during unrelated spacing, layout,
   animation, color, accessibility, performance or refactoring work.
9. Reuse the approved global role or approved component style before proposing
   anything new. Use `--type-control` for labels; do not create a label-size
   token for ordinary UI text.

### Required mismatch workflow

When typography does not match Figma or looks wrong at a viewport:

1. Do not fix it silently.
2. Identify whether the cause is the semantic role, global token,
   component-specific approved style, mapping, layout, or a Figma version
   conflict.
3. Check the existing semantic tokens, approved component styles and canonical
   Figma design.
4. Report the component and element, current role, problem, Figma evidence,
   recommended role or token action, and affected viewports.
5. Wait for explicit approval.
6. Only then modify the typography system or mapping.

If the existing system cannot reproduce a design, do not work around it. A new
role or exception must be proposed and approved before implementation.

### Required audit after UI migrations

After every significant UI migration, inspect all modified files for:

- hardcoded `font-size` values;
- local `clamp()` font sizes;
- newly introduced typography custom properties;
- media-query font-size overrides;
- `font` shorthand declarations containing a size;
- silent semantic-role changes.

A migration is not complete until this audit and the appropriate build,
typecheck and responsive verification pass.

### Fluid typography and breakpoints

Canonical fluid tokens use one `clamp()` between their documented 375px minimum
and 1440px maximum. Do not hand-tune their `vw` term in a component. A
component-specific fluid token is permitted only for an already-approved unique
composition and must reproduce measured endpoints rather than introduce a new
visual scale.

Do not add a media-query `font-size` override for ordinary UI typography. Use
one only where a documented composition cannot use a fluid role without a
material visual regression; record the affected component and viewports.

## Section spacing (mandatory)

The distance between two adjacent page blocks is fixed on every page:

| Viewport | Gap between blocks |
| --- | --- |
| Phone (below 48rem / 768px) | **100px** |
| Tablet (48rem to 63.999rem / 768–1023px) | **100px** |
| Laptop and desktop (from 64rem / 1024px) | **160px** |

- **Measure what is visible:** from the bottom of the last visible element of
  a block (a closing line of text or a link counts) to the top of the next
  block's title.
- Use the tokens in `src/styles/tokens/spacing.css`: `--space-section-gap` is
  the full gap; `--space-section-padding` is half of it and goes on the top
  and bottom of every section, so two neighbours add up to one gap.
- Never set a section's block padding to `0`, or to another value, to tighten
  a block. "Reduce the spacing" inside a block changes only the inner gaps.
- If an element has its own outer space (carousel shadow room, link padding),
  subtract it so that the visible gap still equals the rule.
- Between two different backgrounds, each side keeps its half (50px / 80px).
- After changing any section, measure its gaps at 375, 768, 1024 and 1440px.

Only the user can approve an exception. An exception applies only to the block
and viewport it names; do not copy it elsewhere. Approved exceptions:

- About, "Why choose custom development?", from 64rem only: the 160px is
  measured from the cards to the next title, with the link inside that gap.
- About, "Our values", from 64rem only: the dark block is at least 41.25rem tall
  (or the screen height, if smaller), so its inner top and bottom space may
  exceed 80px.

## Design-system rules

- Components consume centralized design tokens rather than introducing random
  visual values.
- Use semantic color tokens rather than palette primitives.
- Prefer mobile-first layout and reusable component styles.
- Never remove a visible focus indicator.
- Breakpoint values exist in both `src/styles/tokens/layout.css` and
  `src/constants/breakpoints.ts`; update both when an explicitly approved
  breakpoint change is made.
