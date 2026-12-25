# AI Watchtower 30-Day Optimization Plan

## 2026-12-10 to 2027-01-08: Evidence-First Reading Decisions

The 2026-11-17 to 2026-12-16 cycle is complete ahead of schedule: it established the mobile first-screen order, TOP3 evidence cues, short detail-page briefing voice, source reminders, reader-visible continuity, and archive routes. This cycle removes the remaining editor-facing wording from the reading surface and makes each reader decision more explicit: what this edition contains, what the source can support, how the reader can use it, and when an older edition is only background.

The VisionHub-style briefing direction remains the priority. It means AI Watchtower's own calm, compact, evidence-conscious editorial design—not copied code, assets, copy, or branding. Every visible change must use existing verified data or clearly-labelled editorial UI; it must not turn a media source into a substitute article.

## Product Outcome

- A phone reader can tell whether a number describes this edition or the site's reference library before acting on it.
- A short edition still feels selected and useful, while its source mix and missing proof stay compact and clear.
- TOP3 and detail pages make reader use, source support, and the next proof path scannable without turning into source-article replacements.
- Continuity and archives distinguish current change, unresolved checks, and background context at a glance.
- Editors can safely publish a small, well-framed edition without creating extra reading burden.

## Daily Rhythm

- 08:00 JST: morning news intelligence update.
- 17:00 JST: evening news intelligence update.
- 20:00 JST: one focused site optimization pass.

Before content, source framing, detail-page copy, continuity, or visual-briefing work, read `docs/product-principles.md` and `docs/copyright-safety.md`. Prefer a small reader-visible improvement over decorative work. Pull `origin/main` before editing when network access works; validate relevant scripts; log the visible result; commit and push only the audited local range.

## Phase 1: State The Edition Clearly (Day 0-5)

- Day 0: ✅ Rename one first-screen source-library label so readers can distinguish the reference library from this edition’s sources.
- Day 1: ✅ Audit a short edition's hero and five-second takeaway; remove one remaining phrase that sounds like workflow rather than reader guidance.
- Day 2: ✅ Make the first current-edition source cue name its role without implying independent confirmation.
- Day 3: ✅ Review the Today Briefing summary for one concrete reader decision before any process explanation.
- Day 4: ✅ Test a one- and two-item edition at 390px; preserve the count and direct ranked-briefing action without adding empty-state copy.
- Day 5: ✅ Add or refine the smallest guard for the first-screen distinction between current-edition facts and reference-library facts.

## Phase 2: Make TOP3 Useful Before Details (Day 6-11)

- Day 6: ✅ Audit the TOP3 reader choice without restoring card annotations: the section framing tells readers to choose by title and one-sentence summary, then use the detail page for impact, boundaries, and next checks.
- Day 7: ✅ Refine one compact source cue so publication facts, reported claims, and independently verified outcomes remain distinct.
- Day 8: ✅ Review a source-concentrated edition; make the batch-level caveat useful without repeating every card's boundary.
- Day 9: ✅ Review a media-backed card; preserve the original-article dependency while keeping the card's Chinese briefing useful on its own.
- Day 10: ✅ Test the no-TOP3 state against the compact feed so it neither promises a ranking nor hides published signals.
- Day 11: ✅ Add a rendering or data guard for the TOP3 cue changed this phase.

## Phase 3: Detail Pages With A Clear Proof Path (Day 12-17)

- Day 12: ✅ Audit one official-source detail page for the shortest path from minimum fact to practical reader use.
- Day 13: ✅ Audit one media-backed detail page for source-substitution risk and original-source reminder placement.
- Day 14: ✅ Improve one mobile anchor, summary, or reading exit so a reader can choose a section without scanning long prose.
- Day 15: ✅ Tighten the detail-page evidence handoff so source support, editorial interpretation, and the next check are explicitly separated.
- Day 16: Review end-of-article rhythm so reader impact, next check, and original source do not restate the same conclusion.
- Day 17: Record the human-review gap for the detail-page readability choice made this phase.

## Phase 4: Continuity As Current Context (Day 18-23)

- Day 18: Audit a multi-card continuity summary; make strengthened, repeated, weakened, and resolved states unmistakable.
- Day 19: Make one archive or continuity link say what prior context it opens.
- Day 20: Review a resolved or retired check so old uncertainty cannot appear current.
- Day 21: Improve the archive route from a TOP3 or detail page with one useful context cue.
- Day 22: Test the no-continuity state and remove any promise it cannot fulfill.
- Day 23: Add a lightweight guard or preflight note for the continuity/archival cue changed this phase.

## Phase 5: Editorial Confidence And Next Cycle (Day 24-30)

- Day 24: Review the shortest safe framing for an edition made only of official sources, without treating concentration as independent proof.
- Day 25: Review category and purpose navigation against actual reader jobs; improve one unclear transition.
- Day 26: Run homepage → TOP3 → detail → archive reader-path QA and fix one concrete confusion.
- Day 27: Audit keyboard focus, link wording, and mobile touch targets for changed briefing controls.
- Day 28: Summarize this cycle's reader-visible changes and remaining evidence/readability weaknesses.
- Day 29: Draft the next 30-day plan from completed work and unresolved reader friction.
- Day 30: Publish the next plan in this file before beginning a new cycle.

## Rules For Each Optimization Run

- Choose the earliest useful unfinished VisionHub-style item that improves homepage structure, content expression, UI layout, mobile reading path, ranking cards, detail-page narrative, article readability, or visual briefing components.
- Use ordinary maintenance only when it directly supports that direction or no VisionHub-style item is available.
- Keep original sources as fact references, not the primary reading experience; keep `must-read` sources visibly necessary for full facts.
- Do not add private data, unsupported certainty, stale signals, copied source structure, or unverified claims.
- Update `docs/optimization-log.md` with JST date/time, focus, changed files, verification, commit hash if available, and a `网站可见变化` line. Documentation-only work must say `网站可见变化：无，属于规则/校验/计划更新`.
- Use `【VisionHub网站风格优化】` for reader-visible structure, visual, mobile, ranking, article, or continuity work; use `【网站优化】` only for non-visible maintenance. The VisionHub title takes priority when both apply.

## Historical Validation Anchors

The completed 2026-10-11 through 2026-11-09 cycle covered Mobile First-Screen Relief, TOP3 Visual Briefing, Detail-Page Article Consistency, Publishing Path And Remote Sync, and Reader-Visible Continuity And Next Cycle. Its remote-sync vocabulary included local-ahead, blocked DNS, approval-required push. Keep this record so validation retains the previous-cycle contract: create the next 30-day plan and Do not stop daily optimization when a cycle closes.

Before any content expansion, Preserve the balance: make AI news understandable through original analysis while keeping copyright, source, duplicate, or vendor-claim boundaries. Apply this to the candidate workflow, or future optimization plans as well as published content.

For commit titles, `【VisionHub网站风格优化】` has priority over `【网站优化】` whenever a change is reader-visible. The optimization log must always include `网站可见变化`.
