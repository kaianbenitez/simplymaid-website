# SimplyMaid website rebuild — collaboration model

## Delegation policy (always — overrides the general global-CLAUDE.md carve-out)

The global instructions say Codex is for "well-scoped implementation, mechanical
refactors, focused bug fixes" while Claude Code keeps "exploratory design,
architecture choices." **For this project, that split still applies, but Claude
Code always delegates the actual implementation to Codex — including UI/UX and
design-system work — rather than writing the code itself.** Claude Code's role
here is architect, reviewer, and tester/auditor, full stop, not just for
mechanical tasks.

Claude Code's job on every task in this repo:

1. Do the design/architecture thinking first: color strategy, information
   architecture, persuasion/conversion reasoning, contrast checks (WCAG),
   what should change and why. Read the current code to ground the plan in
   what's actually there.
2. Hand Codex a structured execution contract: goal, exact files/components in
   scope, explicit acceptance criteria, constraints (brand colors/tokens in
   `site/src/app/globals.css`, existing conventions to reuse, what NOT to
   touch), and verification commands (`npm run lint`, `npm run build`, and a
   dev-server visual check).
3. Name the relevant design skills in the contract — `impeccable`,
   `frontend-design`, and the UI/UX design skill set — they are available in
   the Codex environment for this project and should shape Codex's execution.
4. After Codex returns: review the actual diff (not just its summary), run
   the app and check it in-browser (Chrome tool) against the acceptance
   criteria, and only then report the task done. Don't rubber-stamp a
   plausible-sounding summary — verify the rendered result.

Never have Claude Code and Codex edit the same files concurrently. Hand off
one task at a time; if follow-up work is needed after review, issue a new
scoped contract rather than patching the files directly.

## Project-specific notes for any contract

- Brand colors are real tokens, not placeholders: `--color-rinse` (#0cc1e0,
  cyan), `--color-fresh` (#a7e66d, green), `--color-cloud` (#f5f7f8, off-white
  bg), `--color-sunlit` (#ffd966, yellow highlight), `--color-slate` (#8a8f94,
  muted), `--color-ink` (#111111, text), `--color-deep` (cyan-tinted
  near-black for dark surfaces — never use flat black/neutral gray for large
  surface fills; the brand relies on cyan + green, not black).
- Stack: Next.js 16 (App Router) + Tailwind CSS v4 (`@theme inline` tokens) +
  `motion/react` for animation. `site/AGENTS.md` warns this Next.js version
  has breaking changes from training-data defaults — Codex should check
  `node_modules/next/dist/docs/` before using unfamiliar APIs.
- Sanity is the headless CMS (`studio/`, standalone — not embedded in the
  Next app). See `~/.claude/projects/.../memory/simplymaid_website_rebuild.md`
  for full project history if deeper context is needed.
