# Agent instructions

## Commit messages

Every commit message must use the format `[type] - concise description`,
with exactly one lowercase type:

- `[fix] - Correct Our Values card alignment`
- `[feature] - Add the About page`
- `[refactor] - Share marquee typography`

Choose `fix` for bug fixes and corrections, `feature` for new functionality,
and `refactor` for internal restructuring. Use a clear English description
of the change. The commit, push and deploy approval requirements still apply.

Before writing or refactoring UI, read and follow
[`DEVELOPMENT.md`](DEVELOPMENT.md), especially its locked typography governance.

Typography architecture may not be changed without the user's explicit,
task-specific approval. In particular:

- use only existing approved semantic or component-specific typography;
- do not hardcode font sizes or use size-bearing `font` shorthand;
- do not add or modify typography tokens;
- do not add breakpoint or local font-size fixes;
- do not silently change an element's semantic role;
- keep typography work out of unrelated tasks;
- report design-system or Figma conflicts and wait for approval.

After significant UI work, run the typography hardcode audit described in
`DEVELOPMENT.md` on every modified file.

For CTA arrows, reuse Dashly's `TextArrowAction` with `src/assets/arrow.svg`
or `src/assets/arrow-white.svg` on dark backgrounds. Use `ArrowControl` when
a badge is required. Do not use Unicode arrows, inline SVGs or generic icons.

Before adding or updating a section, compare each heading and description
with equivalent elements in existing sections on that page. Reuse the
approved typography tokens for the same roles. On Services, use
`--type-section-title` for main section headings, `--type-h3` for step and
card headings, and `--type-body` for standard explanatory copy. Follow
`DEVELOPMENT.md` for existing approved exceptions.
