# AI Watchtower Recent Decision Index

This index is a short companion to `docs/optimization-log.md`. It helps daily optimization runs find the latest relevant decision without scanning the full log first. Keep it concise: update only the most recent plan-day completions, current blockers, and the next useful task.

## Current Plan Window

- Plan: `docs/optimization-plan.md`
- Window: 2026-12-10 through 2027-01-08
- Current phase: Phase 3, Detail Pages With A Clear Proof Path
- Last indexed run: 2026-12-24 10:57 JST
- Network status: `git pull --ff-only origin main` completed with `Already up to date`.

## Current Cycle Day 14 Completion

- Complete: On phones, the compact `按目的跳读` row now stays at the top while the reader moves through the detail article. Readers can switch directly among the quick summary, source explanation, proof boundary, next check, and sources instead of scrolling back through long prose.
- Boundary: This is a mobile navigation and focus-treatment change only. It does not alter any item's source fact, source role, claim status, original URL, ranking, interpretation, evidence boundary, or next-check content.
- Guard: `scripts/validate-site.mjs` requires the phone-only sticky position, horizontal scroll behavior, and visible keyboard focus treatment.
- Next useful task: Day 15 — tighten one dense paragraph only when it separates source support, editorial interpretation, and the next check more clearly.

## Current Cycle Day 13 Completion

- Complete: Media-backed detail pages now use a two-step original-source path: the header briefly marks the item as media reporting, then the `完整事实入口` appears immediately after the 30-second briefing. It tells readers to take the minimum fact and Chinese judgment first, and sends interviews, figures, charts, file detail, wording, and full context back to the original article.
- Boundary: This renderer and order change does not modify an item's headline, source fact, source URL, source role, claim status, original dependency, ranking, claim boundary, interpretation, or next verification path.
- Guard: `scripts/validate-site.mjs` checks the compact header cue plus the `key facts → 30-second briefing → original-fact entry → jump navigation` order.
- Next useful task: Day 14 — improve one mobile anchor, summary, or reading exit so a reader can choose a section without scanning long prose.

## Current Cycle Day 12 Completion

- Complete: Official-source detail pages now make their first 30-second decision path `发生了什么 → 为什么和你有关 → 现在可以怎么用`. The third line uses the existing item-specific `readerUse` field, so a reader can move from the minimum source-backed fact to a concrete checklist or comparison before choosing whether to continue.
- Boundary: This is a renderer-only reading-order change. It does not modify source facts, headlines, source links, claim status, original dependency, trend interpretation, evidence boundaries, rankings, or next checks. Trend meaning, proof boundaries, and original-source verification remain in their dedicated sections.
- Next useful task: Day 13 — audit one media-backed detail page for source-substitution risk and original-source reminder placement.

## Current Cycle Day 7 Completion

- Complete: The homepage deep briefing now leads its three-column source frame with one compact evidence-reading cue: a public release confirms that it was released; a media report confirms that it was reported; neither is independent validation. Readers then see the existing separation of source-supported facts, AI Watchtower editorial judgment, and evidence still missing.
- Boundary: This is explanatory UI only. It changes no headline, source fact, source URL, source role, claim status, ranking, original-source dependency, claim boundary, or next check; TOP3 card annotations remain absent by design.
- Guard: `scripts/validate-site.mjs` requires the cue and the source-frame styling alongside the existing facts/judgment/unknowns structure.
- Next useful task: Day 8 — review the current source-concentrated edition and make its batch-level caveat useful without repeating card boundaries.

## Current Cycle Day 15 Completion

- Complete: Detail pages now end with a compact “读到这里，下一步只选一个” action strip after the source list. It offers only the original source for complete facts or a return to the concrete next check, so reader impact, next-check work, and source framing do not reopen the same conclusion.
- Boundary: This changes only the closing reader path. It does not alter any item’s fact, impact, trend, source URL, source role, claim status, original dependency, evidence boundary, ranking, or follow-up questions.
- Guard: `scripts/validate-site.mjs` requires the exit strip’s two-path wording and phone layout; `docs/detail-page-review-guide.md` records that it cannot restate the article’s conclusion.
- Next useful task: Day 16 — tighten one dense paragraph pattern only when it makes a source boundary or practical use easier to scan.

## Current Cycle Day 14 Completion

- Complete: Detail pages now put a compact `按目的跳读` cue immediately before their section anchors. It tells readers to choose the fact, proof boundary, next check, or sources they need, and explicitly says the anchor row can scroll horizontally on phones.
- Boundary: This is a navigation and mobile-reading cue only. It does not change any item’s source fact, source role, claim status, original URL, ranking, interpretation, evidence boundary, or next-check content.
- Guard: `scripts/validate-site.mjs` requires the cue, its phone-scroll instruction, and the existing horizontally scrollable anchor-row styling; `docs/detail-page-review-guide.md` records the review rule.
- Next useful task: Day 15 — review end-of-article rhythm so reader impact, next check, and original source do not restate the same conclusion.

## Current Cycle Day 12 Completion

- Complete: Audited the official Ai2 research detail page's opening rhythm. Its first paragraph now states only the dated publication and the released materials; the reader-use interpretation and experimental boundary remain in the following paragraphs, so the visible `最小事实` block no longer repeats a `来源事实` claim label.
- Boundary: This does not change the source, date, models, public materials, status, rank, trend, or evidence conclusion. The reported benchmark, cost, and simulated-to-web observations remain explicitly limited to author experiments rather than independent or production proof.
- Mirror: The current edition and its same-day archive item carry the identical copy; derived reading data will be rebuilt from the archive before validation.
- Next useful task: Day 13 — audit one media-backed detail page for source-substitution risk and original-source reminder placement.

## Current Cycle Day 11 Completion

- Complete: The real renderer guard now runs the normal three-item sequence in its production order: edition-level Today Briefing first, then TOP3. It requires the CTA to keep both its `进入 TOP3 深读 →` wording and `#top3` destination before the short- and no-TOP3 branches test their explicit overrides.
- Boundary: This changes no current article, score, rank, source URL, source role, status, or evidence conclusion. It prevents a later TOP3 rendering change from silently sending a normal three-item edition to the wrong reading path.
- Guard: `node scripts/check-top3-cues.mjs` validates the actual renderer sequence; the same script retains the one-, two-, and zero-item branch checks.
- Next useful task: Day 12 — audit one official-source detail page for the shortest path from minimum fact to practical reader use.

## Current Cycle Day 10 Completion

- Complete: When no current item meets the homepage ranking condition, the TOP3 surface now becomes `本期重点暂未形成` instead of a generic loading-style notice. It names the condition without pretending there were no news, no changes, or no updates, and directs readers to the current news flow before older archive background.
- Boundary: This is a renderer-only empty branch. It does not infer why the rank is empty, publish a filler item, alter any data, or turn archive material into a current briefing.
- Guard: `scripts/check-top3-cues.mjs` runs the real empty-render branch and requires the condition plus its no-news/no-update boundary; the Day 10 preflight rule keeps the normal `今日 TOP3` wording out of this branch.
- Next useful task: Day 11 — add or refine the smallest rendering guard for the TOP3 comparison cue changed this phase.

## Current Cycle Day 9 Completion

- Complete: Media-backed TOP3 cards now place a compact `媒体原文必读` label beside one 44px `打开完整事实原文` action before score details. The existing one-line reminder still says interviews, figures, charts, and context belong to the original, so the card remains a Chinese briefing rather than an external-link wall or article substitute.
- Boundary: The renderer, not current news data, changed. No headline, rank, source URL, source role, fact status, claim boundary, or next-check statement was altered; today's official-only short edition remains unchanged.
- Guard: `scripts/check-top3-cues.mjs` renders a media `must-read` fixture and requires the label, original-source action, and context reminder. The Day 9 preflight rule requires exactly one on-card action before score details.
- Next useful task: Day 10 — improve the empty/no-TOP3 state so it explains the data condition without imitating a published briefing.

## Current Cycle Day 8 Completion

- Complete: The current Anthropic TOP3 card now identifies its own engineering report as `厂商主张`. The card therefore keeps the verified publication separate from its internal performance outcome: `发布事实已确认` sits beside `独立成效仍待核验` before readers open score details.
- Boundary: Only the source-role framing changed. The release fact, rank, original link, claim boundary, and independent benchmark/customer/incident checks remain unchanged; the current/history mirror and generated views stay aligned.
- Guard: `scripts/check-top3-cues.mjs` exercises this exact vendor-publication distinction in the real homepage renderer; the Day 8 preflight rule prevents relabeling unrelated official records merely for a uniform visual treatment.
- Next useful task: Day 9 complete; continue with Day 10.

## Current Cycle Day 5 Completion

- Complete: The five-second takeaway link now has a 44px-tall touch target at both 390px and 768px. It keeps the same direct route to the ranked briefing and retains the short-edition count, so the primary mobile action is easier to tap without adding another instruction.
- QA boundary: Responsive CSS was reviewed at the 390px and 768px breakpoints; the available browser environment blocks local-file preview, so this is not recorded as browser visual acceptance.
- Guard: `scripts/validate-site.mjs` requires the takeaway link's `inline-flex`, vertical centering, and 44px minimum target; `docs/homepage-edition-preflight.md` records the reading-path rule.
- Next useful task: Day 6 — audit whether each TOP3 card can be compared by reader job before the reader sees score details.

## Current Cycle Day 4 Completion

- Complete: A one- or two-signal homepage now changes `今日 TOP3` to `本期重点`, gives the five-second link the matching count, and tightens the follow-up invitation to optional background. The same evidence cards and `#top3` destination remain, but readers are no longer promised three rankings when the quality gate publishes a short edition.
- Guard: `scripts/check-top3-cues.mjs` exercises the real renderer for one-, two-, and three-item cases; `scripts/validate-site.mjs` keeps the Day 4 rule discoverable.
- Next useful task: Day 6 — audit whether each TOP3 card can be compared by reader job before the reader sees score details.

## Current Cycle Day 3 Completion

- Complete: The homepage hero now says `每日梳理有来源的 AI 信号，说明今天的变化与仍需核对之处。` It preserves the first-screen source and uncertainty cue, while dropping the process-heavy list of source roles, selection reasons, and next checks that readers see again on TOP3 and detail pages.
- Guard: `scripts/validate-site.mjs` requires this compact hero cue to retain source grounding and an unresolved-verification boundary, without restoring the repeated workflow phrases.
- Next useful task: Day 5 — run the 390px / 768px mobile reading-path QA and fix the smallest visible tap, spacing, or hierarchy problem.

## Current Cycle Day 29 Completion

- Complete: `docs/monthly-optimization-summary.md` now records the 2026-10-11 to 2026-11-09 cycle's VisionHub-style mobile first-screen, TOP3 evidence cue, detail briefing, safer daily publishing path, and reader-visible archive continuity improvements. It also names the remaining phone-density, visual-comparison, narrative-consistency, monthly-continuity, manual-fact, and remote-sync gaps.
- Next useful task: Day 30 — write the next 30-day plan before another reader-facing improvement.
- Commit: see latest optimization log entry.

## Recent Plan-Day Decisions

| Plan day | Status | Latest local commit | Decision shortcut |
| --- | --- | --- | --- |
| Previous Day 28 | Complete | `829b83e` | `docs/homepage-edition-preflight.md` has a First-Screen Reader Order Guard, and `scripts/validate-site.mjs` enforces hero -> today briefing -> TOP3 -> deep briefing -> compact feed plus data-backed today/TOP3/feed hooks. |
| Previous Day 29 | Complete | `5a0ae94` | `docs/monthly-optimization-summary.md` summarizes the 2026-08-10 to 2026-09-08 cycle's homepage, detail-page, candidate workflow, continuity, validation, and remaining VisionHub-style weaknesses. |
| Previous Day 30 | Complete | `166baeb` | `docs/optimization-plan.md` now covers 2026-09-11 through 2026-10-10 and puts VisionHub-style briefing polish, mobile reading, article readability, update workflow friction, and reader-visible continuity first. |
| Day 0 | Complete | `166baeb` | `docs/visionhub-briefing-scorecard.md` gives homepage/detail edits a pass/partial/fail check for five-second understanding, TOP3 reader use, source boundary, original-source dependency, mobile burden, continuity use, and visual-aid purpose. |
| Day 1 | Complete | `3f6416b` | Current `data/news.json` and mirrored current history/today data now make the homepage hero/today/mobile path start with three reader questions: bottom-layer platform change, safety source files, and government/enterprise adoption evidence. |
| Day 2 | Complete | `9040c3a` | Homepage TOP3 cards now show minimum fact, why-now rationale, reader use, source boundary, and next-check path on the card face, with score and original-dependency details kept expandable. |
| Day 3 | Complete | `b2676ed` | Homepage non-TOP3 feed cards now collapse category, source role, and time into one low-weight context line so the compact feed does not repeat TOP3-style metadata chips. |
| Day 4 | Complete | `1fb33e8` | Homepage editor notes now lead boundary/source/continuity context with a concise `阅读边界速览`, while full overread, source-risk, topic continuity, company continuity, and source-family records sit behind `完整边界记录`. |
| Day 5 | Complete | `1adae4e` | `docs/homepage-edition-preflight.md` and `docs/news-data-format.md` now define `categoryRouteDecision`: rewrite, reorder, or collapse the homepage category reading path when the current reader question changes. |
| Day 6 | Complete | `1575584` | Homepage mobile reading path now puts `按目的阅读` after 今日简报 and TOP3, so 390px and 768px readers reach the ranked briefing sooner while keeping purpose navigation before the deep briefing. |
| Day 7 | Complete | `0030d96` | The TechCrunch-backed Agent-supervision detail page now keeps `detailBody` to a minimal reported signal and sends interviews, case detail, investigation background, and context back to the original article; current, latest archive, and derived today data are aligned. |
| Day 8 | Complete | `15386aa` | The Anthropic/Accenture official detail page now links trend meaning, ordinary reader impact, and safety/legal/procurement use into one clearer article path while keeping the official-source boundary and next-check artifacts visible. |
| Day 9 | Complete | `d229ecd` | `docs/detail-page-review-guide.md` and `docs/news-data-format.md` now require editors to choose one strongest opening sentence across `summary`, `detailBody`, and `detailTrend`, so detail pages do not repeat the same claim three times before reaching interpretation and proof boundaries. |
| Day 10 | Complete | `14a9a44` | The Guardian data-center debt detail item now separates `impact`, `whoShouldCare`, and `readerUse`: impact explains the capital-structure risk, audience names budget/contract owners, and reader use becomes a concrete checklist instead of repeating the same finance/platform group. |
| Day 11 | Complete | `56b56d6` | `docs/detail-page-review-guide.md` and `docs/news-data-format.md` now define the article ending rule: close with boundary, upgrade/downgrade proof, one concrete `nextCheck`, artifact-specific follow-up questions, and source/archive links instead of restating trend or long media caveats. |
| Day 12 | Complete | `d1ca805` | Detail-page mobile jump navigation now stays in one horizontally scrollable row below 620px, so the six section labels do not create a tall pre-article block between the proof path and the article body. `scripts/validate-site.mjs` guards this mobile-density behavior. |
| Day 13 | Complete | `8e1126f` | `docs/candidate-to-news-handoff.md` now marks the normal 08:00 / 17:00 shortest path: plain-language note, source gate, duplicate report, short intake, priority/mix check, field mapping, homepage/archive preflight, derived-data rebuild, validation, commit, and push status. `scripts/validate-site.mjs` guards the path. |
| Day 14 | Complete | `e99bb37` | `docs/current-to-history-publication-checklist.md`, `docs/update-run-checklist.md`, and `docs/candidate-to-news-handoff.md` now make the derived-data rebuild a publication gate: after current/history mirror is final, run `node scripts/build-derived-data.mjs`, then `node scripts/build-derived-data.mjs --check`, then validation so `data/news-index.json` and `data/news-today.json` cannot lag the homepage/archive pair. |
| Day 15 | Complete | `e462c01` | `scripts/report-duplicate-candidates.mjs` now prints review actions for repeated URLs, near-title matches, and fresh-source-fact clearance; candidate files may pass `sourceBackedFact` so editors can hold or reject similar-title items unless the new source action is explicit. `docs/candidate-source-checklist.md`, `docs/update-run-checklist.md`, and `scripts/validate-site.mjs` guard the behavior. |
| Day 16 | Complete | `1d8d39c` | `docs/failure-status-wording-guide.md` now gives optimization and news logs compact Pull, Validation, Commit, Push, and Publication blocker wording; `docs/update-run-checklist.md`, `docs/candidate-to-news-handoff.md`, `docs/remote-sync-log-convention.md`, `README.md`, and `scripts/validate-site.mjs` keep the guide discoverable and guarded. |
| Day 17 | Complete | `2be033f` | `docs/source-policy.md` now defines source-label stewardship for `data/sources.json`: create a separate source label only for distinct source role, trust level, feed cadence, or source-of-record duty; merge ordinary sections/tags/localized copies/reposts under existing owner labels; rename misleading labels; clarify `sources[].notes` when same-owner entries stay separate. `docs/news-data-format.md`, `docs/candidate-source-checklist.md`, `docs/update-run-checklist.md`, and `scripts/validate-site.mjs` guard the rule. |
| Day 18 | Complete | `bf53f18` | `docs/update-run-checklist.md` now has a `Normal News Update Must-Read Path`: candidate workflow plain-language note, source checklist, intake format, candidate-to-news handoff, homepage/archive publication gates, then derived-data/validation/commit/push status. `docs/candidate-to-news-handoff.md`, `README.md`, and `scripts/validate-site.mjs` keep specialized docs conditional instead of mandatory for every ordinary run. |
| Day 19 | Complete | `3fcec5e` | Homepage deep briefing now renders a public `本期连续观察` strip from existing `edition.topicContinuity` and `edition.companyContinuity` fields only, showing up to two topic cards and two company cards with status, current change, and still-needed proof. `docs/news-data-format.md`, `docs/homepage-edition-preflight.md`, and `scripts/validate-site.mjs` guard the derived-only shape. |
| Day 20 | Complete | `155b54e` | Company continuity public cards now add a derived `怎么用` cue so repeated-company signals become reader-use checks: safety/regulatory, product/model, adoption evidence, research evidence, or archive background only. `docs/company-continuity-review-note.md`, `docs/news-data-format.md`, `docs/homepage-edition-preflight.md`, and `scripts/validate-site.mjs` guard the shape. |
| Day 21 | Complete | `d420585` | Topic continuity public cards now add a derived `怎么用` cue so recurring-topic signals become reader-use checks: enterprise adoption evidence, Agent-control proof, policy/data-boundary proof, infrastructure evidence, model-capability evidence, downgrade check, or archive background only. `docs/topic-continuity-review-note.md`, `docs/news-data-format.md`, `docs/homepage-edition-preflight.md`, and `scripts/validate-site.mjs` guard the shape. |
| Day 22 | Complete | `9fa747b` | Resolved or retired continuity checks now have a public display rule: old questions must be named as answered before the remaining smaller evidence gap, and homepage continuity cards can render `已回答后仍需看` instead of making stale uncertainty look current. `docs/next-check-retirement-note.md`, `docs/news-data-format.md`, `docs/homepage-edition-preflight.md`, `docs/current-to-history-publication-checklist.md`, `docs/topic-continuity-review-note.md`, `app.js`, `scripts/validate-data.mjs`, and `scripts/validate-site.mjs` guard the shape. |
| Day 23 | Complete | `98d50ec` | Company tag result rows now mirror all-news batch status: each OpenAI / Anthropic / Google / Meta history card shows `当前首页批次` for the latest homepage edition or `历史背景` with `只作公司脉络回看` for older editions. `docs/news-data-format.md`, `tags.js`, `styles.css`, and `scripts/validate-site.mjs` guard this latest-versus-background cue. |
| Day 24 | Complete | `d0b5aba` | `docs/monthly-continuity-snapshot.md` now has a `publicContinuityHandoff` shape that separates future public continuity component candidates into `ready`, `needs-current-edition`, `archive-only`, and `do-not-publish` groups, with `sourceFields`, `readerUse`, and `proofBoundary` required before any card can become public UI. `docs/news-data-format.md`, `docs/update-run-checklist.md`, and `scripts/validate-site.mjs` guard the handoff. |
| Day 25 | Complete | `e9d19de` | `scripts/validate-site.mjs` now treats the VisionHub briefing scorecard as a live homepage data guard: Today Briefing must stay compact and Chinese-readable, and each TOP3 item must expose concrete audience/use, source role, claim status, proof-boundary wording, and a next-check evidence path. `docs/visionhub-briefing-scorecard.md`, `docs/news-data-format.md`, and `docs/editorial-validator-limits.md` document the guard. |
| Day 26 | Complete | `661f72c` | `scripts/validate-data.mjs` now rejects repeated sentence leads inside `detailBody`, `detailTrend`, and `detailWhyRanked` for current items and latest promoted archive items. The current 2026-10-07 detail pages had four AWS trend paragraphs tightened so mobile readers do not see duplicate narrative copy. |
| Day 27 | Complete | `a6b7213` | `docs/editorial-validator-limits.md` now has a 2026-10-08 guard review for the Day 25 homepage scorecard guard and Day 26 detail narrative guard: expected false positives, accepted vocabulary-expansion cases, detail sentence-lead review rules, and human-review gaps that validators cannot replace. `scripts/validate-site.mjs` guards this note. |
| Day 28 | Complete | `fb662b4` | `scripts/validate-pages.mjs` now covers the six static reader-path shells (`index.html`, `news-detail.html`, `all-news.html`, `tags.html`, `archive.html`, `404.html`) instead of only 404: balanced tags, mobile viewport metadata, project-site-safe links, skip/main landmarks, and key dynamic containers. `docs/local-preview-qa.md` records this as the lightweight static fallback when Playwright/browser QA is unavailable, and `scripts/validate-site.mjs` guards the fallback. |
| Day 29 | Complete | `b84cc97` | `docs/monthly-optimization-summary.md` now summarizes the 2026-09-11 to 2026-10-10 cycle: VisionHub-style homepage briefing, TOP3 proof boundaries, detail-page article path, workflow friction, reader-visible continuity, validation guards, and remaining weaknesses around mobile density, visual briefing, manual source judgment, continuity views, and remote sync boundaries. |
| Day 30 | Complete | `eb7bcf7` | `docs/optimization-plan.md` now covers 2026-10-11 through 2026-11-09 and turns the monthly summary weaknesses into the next cycle: mobile first-screen relief, TOP3 visual briefing, detail-page article consistency, publishing-path and remote-sync simplification, reader-visible continuity, and the next rollover. |
| Day 0 | Complete | `62fd30c` | 手机首屏审计把第一轮 TOP3 判断前后分清：header 现在按 `今日重点` -> `今日 TOP3` -> `按目的阅读` -> `深度简报` -> `最新新闻流` 排序，Today Briefing 下方有 `手机先读` cue，`docs/homepage-edition-preflight.md` 和 `scripts/validate-site.mjs` 守住 before/TOP3/after 分层。 |
| Day 1 | Complete | `b54eea1` | 当前 `news-1700-2026-10-13` 首页把 `briefing.summary`、三个 watch points 和 `readerFrame.mobile` 改成同一条手机阅读路径：先查 Agent 能力证据，再查安全刹车，最后查短信/会议/职能 AI 入口权限；当前首页、最新历史镜像和今日派生数据已对齐。 |
| Day 2 | Complete | `f4dac40` | 首页更多新闻流上方现在先显示三格 `首屏信任速记`：来源角色、不要误读、下一步查；原来的范围、运行、编辑判断仍保留在 `完整运行与编辑记录` 折叠项里，`scripts/validate-site.mjs` 守住这个简短信任提示。 |

| Day 3 | Complete | `addd459` | 首页 TOP3、深度简报、连续观察与紧凑新闻流分组留白；深度简报入口增加阅读深度提示和直达新闻流链接。 |

## Historical Guard Anchors

These compact anchors keep validation and future automation aware of the most important completed workflow documents from recent cycles without repeating the full log.

- Previous cycle window: 2026-08-10 through 2026-09-08. Previous phase: Phase 5, Validation, QA, And Next Cycle. Historical handoff before rollover: Continue with Day 30. Current handoff is Day 2.
- Completed cycle window: 2026-09-11 through 2026-10-10. Completed phase: Phase 5, Validation, QA, And Next Cycle. Day 30 rollover created the 2026-10-11 through 2026-11-09 plan.
- Previous Day 27: `docs/vendor-narrative-promotion-rule.md` blocks vivid vendor narratives from TOP3 unless first-screen card copy names the independent proof path.
- Previous Day 28: `docs/vendor-narrative-promotion-rule.md` has a validator guard for source-role, first-screen field list, evidence-quality floor, stop conditions, and independent proof examples.
- Previous Day 30: `docs/optimization-plan.md` covered the 2026-08-10 through 2026-09-08 plan before this rollover.
- Day 0: `docs/homepage-edition-preflight.md` checks reader question, TOP3 use, source mix boundary, mobile scan path, proof boundary, and archive mirror.
- Day 1: `readerFrame.mobile` shortened the phone scan path; previous candidate-cycle Day 1 also kept `docs/candidate-priority-rubric.md` as the reader utility, evidence strength, novelty, source diversity, and copyright safety rubric.
- Day 2: `briefing.summary` and `deepBriefing.overview` start with reader decision, then separate source boundaries from AI Watchtower interpretation. Previous candidate-cycle Day 2: `docs/candidate-hold-reject-reasons.md` standardizes hold/reject reasons.
- Day 3: `coverageMix` keeps no more than one single-item bucket and no more than four scan cues.
- Day 4: `categories[].description` copy names only visible category anchors.
- Previous candidate-cycle Day 4: `docs/original-source-replacement-guide.md` explains when media reports should be replaced by official, filing, paper, regulator, or customer-side originals.
- Day 5: `editorialInterpretation` frames short batches as quality-gate results. Previous candidate-cycle Day 5: `docs/source-diversity-triage-note.md` checks owner, source-family, and narrative-angle concentration.
- Day 6: Omitted planned topics point only to archive, tag-page, historical, or already-selected related background. Previous candidate-cycle Day 6: `docs/candidate-workflow-plain-language-guide.md` keeps a plain-language Chinese workflow path before schema-heavy intake fields.
- | Day 7 | Complete | `02cd2b2` | `docs/candidate-intake-format.md` has an Intake Scratch Template for 08:00 and 17:00 JST runs. |
- Day 8: duplicate reporting distinguishes `repeated-url`, `near-title-review`, and `fresh-source-fact`.
- Day 9: source-of-record guidance assigns official pages, filings or regulator records, and research artifacts to their strongest fact roles. Previous publication-cycle Day 9: `docs/bad-data-rollback-note.md` names rollback files and validators.
- Day 10: `data/sources.json` uses Chinese editor-facing source-role language.
- Day 11: Common Owner Concentration Review covers TechCrunch, Axios, one vendor, and one research feed.
- | Day 12 | Complete | `9acbfc9` | `docs/held-candidate-review-note.md` records `holdUntilJst`, `recheckTrigger`, and `freshnessLimit`; previous publication-cycle `docs/partial-batch-publication-guide.md` defines one- or two-item safe batches. |
- Day 13: `docs/candidate-source-checklist.md`, `docs/candidate-intake-format.md`, and `docs/candidate-to-news-handoff.md` define the candidate workflow order. Previous archive-cycle Day 13: `docs/optimization-log-archive-guide.md` defines quarterly log archiving.
- Day 14: detail pages show the four-block fact, impact, boundary, and next-check briefing after the 30-second summary.
- Day 15: `detailTrend` keeps one trend meaning and moves reader action or upgrade proof into `readerUse`, `impact`, or `evidenceThreshold`.
- Day 16: media-backed detail pages show `完整事实入口`.
- Day 17: `evidenceThreshold` examples cover media signal, vendor claim, and research preprint upgrades.
- Day 18: `followUpQuestions` name source artifacts and observable checks.
- Day 19: `counterEvidence` distinguishes downgrade from narrow.
- Day 20: `provenance` labels name the exact source fact.
- Day 21: `docs/company-continuity-review-note.md` classifies recurring-company signals as stronger, weaker, repeated, or resolved.
- Day 22: `docs/topic-continuity-review-note.md` classifies recurring-topic signals as stronger, weaker, or repeated.
- Day 24: all-news and tag pages label historical background separately from the current homepage batch.
- Day 25: `docs/next-check-retirement-note.md` retires stale checks after later official, filing, audit, metric, regulator, customer-side, replication, or third-party evidence; `retire-resolved`, `retire-replaced`, `retire-downgraded`, and `keep-open` preserve the decision. Previous proof-cycle Day 25: `counterEvidence` should name an observable outcome when downgrade signals need more than another document.
- Day 26: `docs/source-concentration-archive-review-note.md` turns official/technical concentration, media concentration, and single-owner feeds into standing source-posture rules.
- Day 27: `docs/monthly-continuity-snapshot.md` summarizes repeated companies, repeated topics, unresolved claims, and resolved checks.
- Day 28: `docs/homepage-edition-preflight.md` keeps the First-Screen Reader Order Guard.
- Day 29: `docs/monthly-optimization-summary.md` records the remaining VisionHub-style weaknesses.
- Homepage order: `docs/homepage-edition-preflight.md` protects hero -> today briefing -> TOP3 -> purpose navigation -> deep briefing -> compact feed, and the current Day 0 audit keeps the visible header / `手机先读` cue aligned with that split.
- Detail article path: `docs/detail-page-review-guide.md` converts detail-page technical claims into fact, impact, boundary, and next-check blocks.
- Candidate source gate: `docs/candidate-source-checklist.md` gates semi-automated candidates by source identity, role, minimum evidence, copyright/paywall safety, duplicates, and concentration before drafting.
- Candidate priority: `docs/candidate-priority-rubric.md` ranks safe candidates by reader utility, evidence strength, novelty, source diversity, and copyright safety.
- Duplicate reporting: `scripts/report-duplicate-candidates.mjs` reports repeated candidate URLs and near-matching titles before drafting.
- Archive mirror: `docs/current-to-history-publication-checklist.md` keeps the newest history edition aligned with `data/news.json`, then requires the derived-data rebuild gate for `data/news-index.json` and `data/news-today.json`.
- Continuity review: `docs/company-continuity-review-note.md`, `docs/topic-continuity-review-note.md`, and `docs/monthly-continuity-snapshot.md` classify repeated signals without treating repetition as stronger proof.
- Vendor promotion: `docs/vendor-narrative-promotion-rule.md` blocks vendor narratives from TOP3 unless first-screen card copy names the independent proof path.
- Remote sync: `docs/remote-sync-log-convention.md` standardizes blocked-dns, blocked-auth, conflict, push, and pull wording.

## Current Cycle Day 5 Completion

- Complete: 首页按目的阅读改为“读懂影响 / 核对来源 / 查找往期”，分别对应深度简报、来源覆盖、全部新闻；分类说明交代四类速览和完整分类入口，不承诺目标页没有的搜索功能。
- Commit: see latest optimization log entry.

## Current Cycle Day 6 Completion

- Complete: 本地 Chrome 在 390px / 768px 检查首页；修正手机先读窄屏规则被通用规则覆盖的问题，390px 三步说明改为完整横行，768px 保留三列。两种宽度均无横向溢出或 JS 报错。
- Remaining friction: 本期 TOP3 顶部约在 2008px / 1458px，hero 与今日简报仍长；本次优先修正窄列断行，后续需继续压缩前置负担。
- Commit: see latest optimization log entry.

## Current Cycle Day 7 Completion

- Complete: TOP3 用共同侧线串起来源边界、尚未证明、下一步核验；直接展示既有 claimBoundary 和原文依赖。保留信号类别、读者用途与评分折叠，不新增新闻事实。
- Commit: see latest optimization log entry.

## Next Useful Task

- 2026-12-10 至 2027-01-08 Day 1 complete: 首页 Hero 删除“逐条／核对清单”这一编辑流程统计，只保留本期信号数与可核对来源库数。短版读者先知道本期有什么、站点参考规模多大；逐项核对留在卡片与详情页，不再占用进入 TOP3 前的首屏注意力。
- 2026-12-12 Day 2 complete: 首页 TOP3 的首条来源提示现在先写“本期来源 + 来源名 + 来源角色”，例如“本期来源 NVIDIA AI Blog · 厂商主张”。读者在看到确认发布事实或后续结论证据前，即可知道这是一份本期材料及其角色，而不是独立验证；既有的来源角色、事实状态与结论证据标签继续保留。
- 2026-12-14 Day 4 complete: 一条或两条重点版会把 Hero、五秒要点、今日深挖 CTA 与重点标题同步为带数量的已排序重点；390px 下今日深挖 CTA 保持 44px 可点按高度。`scripts/check-top3-cues.mjs` 用真实渲染器覆盖一条、两条与三条分支。
- Next useful task: Day 5 — refine the smallest guard for the first-screen distinction between current-edition facts and reference-library facts.

- Current-cycle Day 1 complete: 390px 首页 Hero 现在只有“先看今日 TOP3”一个首屏行动，直接进入排名简报；原先会跳过 TOP3、直达更多新闻流的重复入口已移除。五秒要点继续提供同一目的地的紧凑接力，今日深挖保留内容而不再增加第二条首屏分流。`index.html` 与 `scripts/validate-site.mjs` 同步守住这一直接阅读路径。
- **Superseded 2026-12-15 (user decision):** TOP3 cards no longer show any annotation rows (适合谁先看, 现在怎么用, 为什么现在, 来源边界, 尚未证明, 下一步核验, 评分). Do not add them back in any optimization. See `docs/homepage-edition-preflight.md` → TOP3 卡片简洁规则.
- Superseded 2026-12-15 (user decision): The prior Day 6 card-annotation treatment is retired. TOP3 cards must remain limited to rank, label/time, title, one-sentence summary, and read-more; reader use belongs in the section framing and detail page.
- 2026-12-16 Day 6 complete: The normal three-item TOP3 framing now tells readers to choose by title and one-sentence summary, then find impact, boundaries, and next checks on the detail page. This preserves the compact-card rule while giving the ranking a clear reading job.
- Current-cycle Day 7 complete: TOP3 `来源边界` now uses separate compact text labels for `来源角色`、`事实状态` and `结论证据`. Vendor cards can confirm the publication fact while separately retaining `独立成效仍待核验`; other source states are not upgraded. The existing `尚未证明` row remains the specific evidence boundary.
- Next useful task: Day 8 — review a vendor-backed TOP3 card and keep publication facts visually distinct from unverified outcomes using existing fields only.

- Current-cycle Day 8 complete: TOP3 uses the existing label as a bordered Chinese signal cue, separated from the date; category is not confidence. No additional evidence sentences or inferred classification.
- Current-cycle Day 9 complete: official vendor TOP3 cards distinguish confirmed publication facts from unproven outcomes; existing sourceRole is visible alongside source type. Current AWS Agent Registry and PKI cards retain their explicit claimBoundary and independent nextCheck.
- Current-cycle Day 10 complete: must-read TOP3 cards expose a direct original-source link and a compact full-facts/context reminder before score details. Historical media item opencode-security-2026-10-20 verified; current official-only TOP3 is unchanged.
- Current-cycle Day 11 complete: homepage preflight and data-format guidance map each visual cue to existing fields, preserve vendor publication/outcome boundaries and must-read links, and distinguish manual review from automated checks.
- Current-cycle Day 12 complete: `validate-site.mjs` runs real TOP3 rendering fixtures via `check-top3-cues.mjs` to guard vendor certainty, reported/disputed/unclear states, visible proof/next checks, category labels, missing boundaries, and must-read links.
- Current-cycle Day 13 complete: OpenCode media-backed historical detail page removes generic procurement language and repeated next checks; interpretation, trend and reader use focus on account records while reported/must-read and original facts stay unchanged.
- Current-cycle Day 14 complete: Dessa official-source detail page separates reader impact, voice-interaction trend and concrete third-party follow-up questions; original facts and vendor proof boundary remain unchanged.
- Current-cycle Day 15 complete: 通用详情页趋势标题精简为“可能带来的变化”，保留推断状态；详情页审读指南与数据规范要求正文直接解释变化，人工去除重复套语且保留条件与来源边界。
- Current-cycle Day 16 complete: 通用详情页将结尾改为“先做这一件”核验入口，再列两个具体追问，移除临近来源区重复的 Takeaway 总结；事实、趋势、边界、原文链接与编辑评分不变。
- Current-cycle Day 17 complete: `docs/detail-page-review-guide.md` 为详情页可读性取舍加入四项人工审读交接：具体删去内容、仍保留的来源/证据边界、读者更快完成的动作，以及必须停止精简的条件；静态校验不能替代 390px 或 768px 的真实换行与节奏审读。
- Current-cycle Day 17 complete: 手机宽度下的通用详情页正文现在以更清晰的段落留白和 16px / 1.9 行距呈现；`detail-page-review-guide.md` 与 `validate-site.mjs` 守住这一阅读节奏，未改新闻事实、来源或原文边界。
- Current-cycle Day 18 complete: `docs/editorial-validator-limits.md` now records expected false positives and human-review gaps for detail paragraph length, repeated sentence leads, and mobile type rhythm; the guard remains discoverable through `scripts/validate-site.mjs` so copy is not distorted merely to satisfy a pattern.
- Current-cycle Day 19 complete: ordinary 08:00 / 17:00 runs now write the six-part plain-language judgment inline in the source checklist instead of opening a separate guide for every candidate; priority/mix review is conditional on excess candidates, unclear order, or concentration risk. Source, duplicate, copyright, editorial, homepage/archive, derived-data, validation, commit, and push gates remain required.
- Current-cycle Day 20 complete: `docs/current-to-history-publication-checklist.md` now provides a four-line 新闻更新日志可复制状态块. It records the current/history mirror, all three derived files (`data/news-index.json`, `data/news-today.json`, `data/trends.json`), and the data/site/pages validators together; handoff and run-checklist instructions direct editors to copy it rather than omit a file under time pressure.
- Current-cycle Day 21 complete: `scripts/report-duplicate-candidates.mjs` now gives every candidate a copyable `Triage Queue` with `duplicateStatus`, recommended `draftingDecision`, a standardized `decisionReason`, and `nextAction`; a no-match result is explicitly `continue-source-gate`, never an automatic publish. The source checklist keeps source, proof-boundary, copyright, and batch gates intact.
- Current-cycle Day 22 complete: `docs/remote-sync-log-convention.md` now requires a scope audit with `git rev-list --left-right --count origin/main...HEAD` and the local-only log before any push. Unrelated pre-existing commits require `not-attempted-with-reason - push-held-unrelated-ahead`, with hashes/count and a reconcile-or-approval next action; `docs/update-run-checklist.md` makes the audit a status row and `scripts/validate-site.mjs` keeps the rule discoverable.
- Current-cycle Day 25 complete: 首页 `本期连续观察` 的每张主题/公司卡现在都有明确的历史背景入口；主题和未设标签的公司回到全部历史，只有既有 OpenAI、Anthropic、Google、Meta 标签才进入对应公司页。入口只说明归档背景，不新增事实或让旧条目看似当前警报。
- Current-cycle Day 26 complete: 首页“本期连续观察”卡片现在可按需展开“跨版脉络（归档背景）”，主题仅复用 `previousPattern`，公司仅复用 `lastMention`；它把此前归档上下文和本期变化分开，不生成月份计数、市场趋势或任何新来源事实。`app.js`、`styles.css`、`docs/news-data-format.md`、`docs/homepage-edition-preflight.md` 与 `scripts/validate-site.mjs` 守住这一可降级的跨版阅读层。
- Current-cycle Day 27 complete: 连续观察卡对已解决/已退休的公司旧核验，会在卡片首行直接显示“已回答旧问题”；读者在展开归档脉络或读到剩余证据缺口前，已能区分旧问题与当前仍需核验的范围。`app.js`、`docs/news-data-format.md`、`docs/homepage-edition-preflight.md` 与 `scripts/validate-site.mjs` 守住这一首页可见状态。
- Current-cycle Day 28 complete: 读者从“期次归档”进入某张当前/历史卡片时，现会定位到该期的紧凑题目列表，不再落入未筛选的跨期列表；列表清楚说明已定位期次，并提供“查看全部期次”出口。使用 `id + archiveLabel` 的组合键避免同名期次误定位。`all-news.js`、`archive.js`、`archive.html`、`docs/local-preview-qa.md` 与 `scripts/validate-site.mjs` 守住这条归档阅读路径。
- Next useful task: Day 29，复盘当前周期的 VisionHub 风格首页、TOP3、详情页、发布路径与连续观察改进，并列出下一周期仍需处理的阅读摩擦。

## Update Rules

- Add only decisions that help a future run avoid duplicate work.
- Keep commit hashes short and link the full details through `docs/optimization-log.md` rather than repeating the log.
- When a plan phase rolls over, keep the latest completed phase and the next two useful tasks visible.
- Record recurring blockers only when they change what the next run should do.
