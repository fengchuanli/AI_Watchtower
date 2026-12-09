# News Data Format

Homepage news items live in `data/news.json`. 首页优先读取 `summary` and `whyItMatters`; the detail page can use longer detail fields after the reader chooses to open an item. Captured historical items live in `data/news-history.json`. This keeps editorial content separate from page behavior and prepares the site for future RSS or API ingestion.

Each future news-intelligence run should aim for at least 10 qualified `items` so the homepage news flow has enough non-TOP3 stories to scan. This is a target, not permission to lower quality: duplicate, paywall/login-wall, unclear-source, weak-proof, or copyright-risk candidates must still be skipped. If a run publishes fewer than 10 safe items, record the reason in the edition metadata and optimization log. Use a compact, non-apologetic short-batch note in `edition.editorialInterpretation`: state `本期发布 X 条安全非重复信号`, say `少于 10 条是质量门槛结果`, and name the unsafe padding types that were not used, such as old articles, podcasts, paywall/login-wall body text, community discussion, duplicates, weak-proof items, or routine marketing. Avoid wording such as "只发布", "不足", "遗憾", "来不及", or "未完成", which makes a deliberate quality gate sound like an incomplete run. When only one or two reliable candidates remain, use `docs/partial-batch-publication-guide.md` before drafting so the run explicitly chooses to publish a partial batch, continue searching, or hold the update.

Before committing a news publication, use `docs/current-to-history-publication-checklist.md` to mirror the current homepage edition into the newest `data/news-history.json` edition. The latest archive entry is part of the publication surface, not an optional backup copy. For 17:00 JST runs with a same-day morning edition, use `docs/archive-diff-summary-format.md` to summarize what changed between the two batches without adding new claims. If validation or source review shows that current or history data is wrong, use `docs/bad-data-rollback-note.md` to restore trustworthy data before republishing.

Homepage `今日 TOP3` is a daily ranking. The page may combine the current `data/news.json` edition with same-date editions in `data/news-history.json`, then rank the best three by editorial score, reader utility, impact, evidence quality, narrative strength, and freshness. The current feed itself should stay sorted newest-first for the news flow; TOP3 selection should not be confused with current-batch order.

TOP3 视觉提示发布前应按 [TOP3 Visual Cue Editorial Review](homepage-edition-preflight.md#top3-visual-cue-editorial-review-day-11) 逐张核对：类别不代表可信度，官方发布不代表效果获证实，媒体原文依赖不得因排名而降低。规则复用既有字段，不新增数据结构。

All item fields must follow `docs/copyright-safety.md`. The data model should help readers understand the news, but it must not turn source articles into full Chinese replacements. Use source fields for minimum necessary facts, and use editorial fields for AI Watchtower's own interpretation, trend reading, reader use, and verification boundary.

Homepage continuity cards may offer an optional collapsed `跨版脉络（归档背景）` line. It is a cross-edition reading aid, not a monthly trend claim: topic cards may render only `topicContinuity[].previousPattern`, and company cards may render only `companyContinuity[].lastMention`. Keep it distinct from the current change and proof boundary, label it as archive background, and do not derive dates, appearance counts, market momentum, or new source facts from the archive.

Before a semi-automated gathering run drafts item fields, use `docs/candidate-source-checklist.md` to confirm the candidate URL, source identity, source role, duplicate status, freshness posture, copyright/paywall safety, and source-owner concentration risk. Only candidates that pass that gate should be turned into the structured fields below.

## Feed Metadata

- `sourceCount`: Number of registered sources available to the current homepage. It must match `data/sources.json` `sources.length` so the hero stats do not drift from the source registry.

## Source Registry Fields

`data/sources.json` is an editor-facing source map, not only a machine registry. Keep `policy`, `trustLevels`, and every `sources[].notes` field in clear Chinese so non-technical editors can decide whether a page is official confirmation, research original, reliable-media background, vendor claim, regulator/file record, or community discovery before drafting.

- `policy`: Chinese source-use guidance. It should remind editors to prefer official/original pages, keep original links as verification entrances, and label rumors or community discussion as unconfirmed signals.
- `trustLevels`: Chinese descriptions for `official`, `research`, `reliable_media`, and `community_signal`. Each description should state what that source tier can support and what still needs external evidence.
- `sources[].notes`: Chinese role note for the individual source. Avoid generic English instructions such as `Use for...`; name the safest editorial use and the boundary, for example whether performance, adoption, customer outcome, paywalled context, or community popularity still needs independent proof.
- Source label stewardship: before adding a new `sources[]` entry, apply the merge / rename / clarify rule in `docs/source-policy.md`. Create a separate label only when the page has a distinct source role, trust level, feed cadence, or source-of-record responsibility; merge section/tag/localized/repost paths under the existing owner label while keeping the exact URL in `items[].sourceUrl`; rename only when the current label misstates owner or role; clarify `sources[].notes` when same-owner entries must stay separate because they verify different facts.

## Edition Fields

The required top-level `edition` object gives each homepage snapshot a stable archive identity. Update it whenever the feed advances to a new editorial date.

- `id`: Stable lowercase archive key ending in an ISO date, such as `sample-2026-06-12`.
- `date`: Editorial date in `YYYY-MM-DD` format; must match top-level `updatedAt`.
- `timezone`: IANA timezone used to interpret the edition date, such as `Asia/Tokyo`.
- `archiveStatus`: `preview` for sample or incomplete snapshots, or `published` for a reviewed edition.
- `archiveLabel`: Short Chinese status label shown in the homepage feed metadata.
- `note`: Short Chinese scope note explaining what the archived edition represents. Keep it under 80 characters; do not mix operational status or editorial interpretation into this field.
- `operationalStatus`: Chinese retrieval and source-check status for this batch, such as pull/network outcome and whether official/source indexes were checked.
- `editorialInterpretation`: Chinese editorial reading of why this batch was selected and which evidence boundary still applies. Keep this as AI Watchtower's interpretation, not a source-article replacement.
- Metadata readability: Keep top-level `editorNote`, `operationalStatus`, `editorialInterpretation`, and `sourceRisk` responsible for different jobs. Do not repeat the same pull status, media-boundary caveat, or next-check sentence across multiple fields; the homepage metadata line should read as short labels, not as a paragraph. The validator also audits normalized caveat sentences across `readerFrame`, `sourceRisk`, and `trendNotes`, so each section must add a distinct reader orientation, source-risk warning, or cross-edition proof boundary instead of pasting the same caution.
- `readerFrame`: Required Chinese object explaining how readers should use this edition. Include `headline`, `whyItMatters`, at least two `useThisIssueFor` bullets naming concrete readers or teams, and at least two `notProvenYet` bullets stating what the batch still does not prove. Include a shorter `mobile` object with `headline`, `summary`, two or three compact `primaryUses`, and one `proofBoundary` so dense editions still give phone readers a quick scan path. Keep it focused on reader orientation, not new unsupported claims.
- `changeSummary`: Required Chinese object explaining what changed since the previous batch. Include `headline`, at least two `freshFacts` bullets written as this batch's new source facts, and at least two `repeatedContext` bullets naming background or older storylines that should not be mistaken for new facts.
- `overreadBoundary`: Required when one evidence mode or source family supplies at least two thirds of the current batch. Include `label`, `body`, `doNotConclude`, and `useInstead`. Use it for edition-level "do not overread this batch" copy, also called the homepage overread boundary: say the batch is a radar or checklist, state which conclusion readers must not draw, and name the official, original, filing, contract, dataset, benchmark, or third-party evidence to check next.
- `coverageMix`: At least two objects with `label`, positive integer `count`, and Chinese `meaning`. The counts must add up to the current `items.length`. Each label should be an action-oriented scan cue that answers "what should I check now?", such as `查健康与模型入口`, `核对政策与安全边界`, or `验证资本与算力证据`; avoid passive topic-only labels. Each meaning should name the reader action that signal group supports, such as updating a policy watchlist, checking engineering dependencies, adjusting a product dashboard, or verifying a source list. Merge tiny buckets when the homepage would show more than one single-item bucket, or more than four buckets total; prefer a broader action label such as `验证数据、开放与供电边界` over several one-item topic labels, so mobile readers see a scan map rather than a category inventory.
- `sourceRisk`: Compact Chinese source-concentration note with `label`, `note`, and `nextCheck`. Use it when a batch is dominated by one source family, one vendor, or one evidence mode; the note should tell readers whether the batch is a radar signal or confirmed evidence, and `nextCheck` should name the independent official, original, filing, or policy source needed next.
- `sourceConcentration`: Required when one registered `sourceId` supplies at least two thirds of the current batch. Include `sourceId`, `sourceName`, `count`, `share`, `note`, and `nextCheck`. Use it to name repeated source-owner concentration separately from source-family concentration, so readers can distinguish “all research sources” from “all items came from the same feed or owner.” `count` and `share` must match current items, `sourceName` must match `data/sources.json`, and `nextCheck` should name the independent owner or source type to check next.
- Source-concentration archive review: When recent archived editions repeat the same `sourceRisk`, `sourceConcentration`, or `overreadBoundary` caveat, use `docs/source-concentration-archive-review-note.md` before adding more batch prose. The standing September 2026 rule is: official or technical source concentration proves publication/access/status only, media concentration is a radar until a source-of-record artifact appears, and a repeated single owner or feed should trigger a balance search even when it remains below the two-thirds `sourceConcentration` requirement.
- `trendNotes`: At least two compact cross-edition trend notes with `topic`, `label`, `note`, and `boundary`. Use them to connect recurring companies or topics across the current and archived editions without building a heavy trend database. Each `note` should explicitly frame the signal as cross-edition, recurring, continuous, or historical context; each `boundary` must say what the pattern still does not prove and name the official, original, third-party, audit, regulatory, data, metric, or replication evidence needed next.
- `topicContinuity`: At least two compact current-edition notes for recurring topics. Each object needs `topic`, `label`, `status`, `previousPattern`, `currentSignal`, `signalDirection`, and `stillUnproven`. `topic` must match a current `topicGroups[].id`, and `status` must be `stronger`, `weaker`, `repeated`, or `resolved` (stronger, weaker, repeated, or resolved). Use `docs/topic-continuity-review-note.md` before writing this field so readers can tell whether a recurring theme has stronger evidence, weaker evidence, is merely repeating, or has an older check answered; do not introduce new source facts beyond current and archived edition context. Do not mark a topic `stronger` only because several media reports, newsletters, podcasts, or secondary summaries repeat the same storyline; repeated coverage is `repeated` unless the current source changes the artifact, actor, scope, metric, date, or accountable owner. `stillUnproven` must name the official, original, filing, contract, log, audit, metric, regulator, data, report, or third-party proof needed next, or the smaller remaining gap after a resolved check.
- `companyContinuity`: At least two compact current-edition company notes for recurring companies. Each object needs `company`, `label`, `lastMention`, `whatChanged`, and `stillUnproven`. Use this for company-level continuity only when the company appears in current `items[].companies`; `lastMention` should name the previous or historical context, `whatChanged` should state what this edition adds, downgrades, repeats, or resolves after applying `docs/company-continuity-review-note.md`, and the classification should be stronger, weaker, repeated, or resolved before public copy is written. `stillUnproven` must say what remains unproven while naming the official, original, filing, contract, log, audit, metric, regulator, data, or third-party proof needed next. Do not use this field to introduce new source facts, and do not treat repeated company mentions as stronger evidence unless the current source changes the artifact, actor, scope, metric, date, or accountable owner.
- The homepage public continuity brief derives from `topicContinuity` and `companyContinuity` only. It should show at most two topic cards and two company cards, each with the status or label, what changed this edition, and the next proof still needed. Topic cards should expose a compact reader-use cue, derived only from existing `status`, `topic`, `currentSignal`, `signalDirection`, and `stillUnproven` text, so readers know whether to treat the recurring topic as enterprise adoption evidence, Agent-control proof, policy/data-boundary proof, infrastructure evidence, model-capability evidence, a downgrade check, a resolved/retired-check archive entry, or archive background. Company cards should also expose a compact reader-use cue, derived only from existing `whatChanged` and `stillUnproven` proof objects, so readers know whether to treat the repeated company as a safety/regulatory check, product/model check, adoption-evidence check, research-evidence check, or archive-background note; resolved or retired cards become a resolved/retired-check archive entry before naming the smaller remaining gap. Each card should also offer a clearly labelled historical-background route: a topic card, or a company without an existing tag, goes to the all-news history; only the existing OpenAI, Anthropic, Google, or Meta tag routes may be used for a company card. The route is archive context, never proof of a new claim or an assertion that old items remain current. When a check is resolved or retired, follow `docs/next-check-retirement-note.md`: the card's compact first-line status must say `已回答旧问题` before naming the smaller remaining gap, and its proof boundary should display `已回答后仍需看` rather than making old uncertainty look current. Do not add a separate public-continuity fact layer; if the current/history fields cannot support the card, leave the card out.
- Monthly continuity snapshot: Near the end of a plan window, use `docs/monthly-continuity-snapshot.md` to summarize the most repeated companies, topics, unresolved claims, resolved checks, and standing-rule candidates from current and archived AI Watchtower fields. This is an internal editor aid, not a new reporting surface; it must not add fresh source claims or convert repeated coverage into evidence strength. If the snapshot may inform a future public continuity component, add `publicContinuityHandoff`: at most three candidate cards with `sourceFields`, `readerUse`, `proofBoundary`, and `publicStatus`, plus archive-only and do-not-publish groups for patterns that are useful context but not safe homepage copy. Only `publicStatus: ready` cards may feed future public UI, and only after the visible component still derives from current/history fields rather than a new monthly fact layer.
- `sourceFamilies`: One object for each source tier used by current `items`, with `family`, `label`, positive integer `count`, and Chinese `role`. Counts must match item `sourceId` entries through `data/sources.json` `trustLevel`; use this to explain whether a batch relies on official sources, research originals, reliable media, or community signals.
- `topicGroups`: One or more topic discovery groups for the current `items`, with `id`, `label`, positive integer `count`, `itemIds`, and Chinese `meaning`. Supported IDs are `agent`, `model`, `enterprise`, `policy`, `infrastructure`, and `developer-tooling`; each `itemIds` value must reference a current news item, and `count` must match `itemIds.length`. Each meaning should be action-oriented rather than a passive topic label, for example "用来更新...", "用来检查...", or "用来调整...".

Homepage topic groups also render planned-topic why-now summaries and omission boundaries for supported topics. Each supported topic should have a compact `whyNow` framing line explaining why Agent, model, enterprise, policy, infrastructure, or developer-tooling signals matter in the current AI cycle. Each omitted topic should include an explicit omission status such as `无新来源事实`, a short reason, a `omissionBoundary` line that says the omission does not mean the topic is unimportant, the evidence that would make it promotable, and where readers can look next. Omitted-topic `fallback` copy should point readers to the archive, tag page, historical context, or current already-selected related topics as background only; it must not imply a fresh source fact, confirmed landing, or all-market conclusion. Keep this wording editorial and source-boundary focused; do not use topic context or omitted-topic copy to introduce new factual claims.

## Briefing Fields

The optional top-level `briefing` object powers the homepage Today Briefing section. Use it to summarize how readers should interpret the current feed, not to introduce unsupported claims.

- `label`: Short Chinese label shown above the briefing headline.
- `headline`: Chinese editorial headline for the daily briefing.
- `summary`: Chinese paragraph that frames the current feed and verification posture.
- `cta`: Short link text that explicitly names whether the reader will open ranked signals or deeper context; avoid a bare “查看”.
- `destination`: Optional CTA route. Use `top3` (default) for ranked signals, or `deep-briefing` for deeper context. Keep the visible CTA wording aligned with this route.
- `watchPoints`: Exactly three Chinese observation objects, each with `title` and `body`.

The VisionHub briefing scorecard runtime guard in `scripts/validate-site.mjs` treats this block as first-screen scan copy. Keep `headline` and `summary` compact, keep all three `watchPoints` short enough for mobile, and make sure the current TOP3 items expose reader audience, reader use, source role, claim status, proof boundary, and a concrete `nextCheck` evidence path in their visible fields.

## Deep Briefing Fields

The required top-level `deepBriefing` object powers the homepage long-form explanation section. It should make the news understandable inside AI Watchtower, using original links only as references.

- `kicker`: Short Chinese-first section label; keep English only when it is a product or source name readers need to recognize.
- `title`: Chinese briefing title.
- `subtitle`: Chinese one-paragraph summary of the briefing angle.
- `dateLabel`: Human-readable date label.
- `status`: Publication or verification status.
- `overview`: Chinese overview explaining the whole briefing.
- `timeline`: At least three objects with `label`, `title`, and `body`.
- `keyNumbers`: At least three metric objects with `value` and `label`.
- `sections`: At least three explainer sections with `number`, `label`, `title`, `body`, and `soWhat`.
- `actions`: Reader actions or takeaways.
- `coverageLimits`: At least two objects with `label` and `body` that state the edition's time, source, or conclusion boundaries so readers do not treat a snapshot as complete market coverage.
- `sourceFrame`: Required object that separates what sources directly support from AI Watchtower's interpretation. It needs `sourceFacts`, `editorialJudgment`, and `unknowns`; each array should contain at least two Chinese statements.
- `references`: Source references retained for verification rather than primary navigation. Each reference needs `label` and an `http` or `https` `url`; the homepage opens these links in a new window with an explicit accessible label. Reference labels must name the source or source family and the specific source fact it supports, such as "Guardian 报道 Europe 2031 与欧洲 AI 主权讨论"; avoid vague labels like "Guardian", "source link", or "original article".

Deep-briefing visible labels should be Chinese-first. Avoid unexplained structural English such as `Intelligence Briefing`, `Health AI`, `Medical Research`, `Enterprise Ops`, `So What?`, `checklist`, or `FinOps` in reader-facing copy when a clear Chinese label works. Product names, model names, API names, and source titles may remain in English when that is the actual name readers need to recognize.

## Category Fields

The top-level `categories` array defines the editorial boundary of every homepage filter. Keep one definition for each supported category so the page can explain what is included instead of relying on a short label alone.

Before finalizing a homepage edition, make a `categoryRouteDecision` against the current `targetReaderQuestion`. Keep the stable supported category IDs, but treat their labels, order, and descriptions as reader-routing copy: rewrite them when the current batch changes the reader job; put the most decision-relevant category earlier when it carries the edition's main question; and if several one-item categories serve the same job, collapse that first reading path into `coverageMix` rather than forcing mobile readers to hop across filters. Do not rename or reorder categories just to decorate the page; the change should help a reader decide what to check first, what can wait, and which evidence boundary still applies.

- `id`: Stable category code matching item `category` and the homepage filter.
- `label`: Chinese label shared by the filter and every item in that category.
- `description`: Concise Chinese scope note covering what belongs in the category and any important evidence caveat. Review these descriptions against the current item set during content-quality passes: each one should explain the reader use of the filter, name a current-batch angle with words such as `本期` or `当前`, include at least one company, product, model, or source anchor that appears in that category's visible items, and include a proof-boundary cue such as `需验证`, `仍需确认`, `不直接证明`, or `等待复现`. Do not leave stale anchors from another category after a news update; for example, a model description should not keep Anthropic or OpenAI if the only visible model item is Writer Palmyra X6.

## History Fields

`data/news-history.json` keeps every captured edition visible after the homepage advances to a newer batch. Current homepage items should represent fresh source facts, not old archive items resurfaced as new coverage.

- `version`: History schema version.
- `updatedAt`: Latest history update date.
- `totalItems`: Total captured item count across all editions.
- `editions`: Newest-first array of captured batches. A source URL may appear only once across history; repeated source URLs should be skipped instead of re-captured. Near-duplicate titles are also rejected after normalization so the archive does not republish the same event with slightly different wording unless the source facts are clearly distinct.
- `editions[].id`: Edition ID matching `data/news.json` when the edition is current.
- `editions[].date`: Capture or editorial date.
- `editions[].timezone`: IANA timezone for the capture batch.
- `editions[].archiveLabel`: Human-readable batch label, such as `17:00 JST 发布`.
- `editions[].note`, `editions[].operationalStatus`, and `editions[].editorialInterpretation`: Copy of the current edition's short scope, operational status, and editorial reading, so archive readers can distinguish running state from editorial judgment.
- `editions[].readerFrame`: Copy of the latest current edition's reader frame, so archive readers retain the same use case and proof-boundary context after the homepage advances.
- `editions[].changeSummary`: Copy of the latest current edition's change summary, so archive readers can distinguish fresh facts from repeated background after the homepage advances.
- `editions[].overreadBoundary`: Copy of the latest current edition's edition-level overread boundary when the current batch has one dominant evidence mode or source family, so archive readers do not treat the snapshot as full-market coverage.
- `editions[].trendNotes`: Copy of the latest current edition's cross-edition trend notes, so archive readers can see recurring topic context without treating it as a new source fact.
- `editions[].topicContinuity`: Copy of the latest current edition's recurring-topic continuity notes, including whether each topic signal is stronger, weaker, or repeated after applying `docs/topic-continuity-review-note.md`, so archive readers keep the same evidence-strength framing.
- `editions[].sourceConcentration`: Copy of the latest current edition's source-owner concentration note when a dominant `sourceId` exists, so archive readers retain the same source-diversity caveat after the homepage advances.
- `editions[].itemCount`: Number of items in the batch; must match `items.length`.
- `editions[].items`: Full item objects using the same required fields as the current feed.

The latest history edition is the archive-ready copy of the current homepage edition. Before publication, keep the newest `data/news-history.json` edition aligned with `data/news.json` for the edition ID, date, timezone, archive status, archive label, note, operational status, editorial interpretation, reader frame, change summary, overread boundary, coverage mix, source families, source risk, source concentration, trend notes, topic continuity, company continuity, topic groups, item count, and item order. If any of those fields differ, update the history snapshot or advance the homepage edition deliberately; do not let archive readers see a stale framing of the current batch.

When both 08:00 JST and 17:00 JST editions exist for the same date, the archive-diff summary should compare adjacent same-day editions only. Keep the comparison to new signals, source posture, topic movement, and proof-boundary change already present in the structured data. Do not use the diff to introduce fresh facts, long source summaries, or broader trend claims beyond the two editions. For correction-only updates, skip the diff only when the correction does not change item count, source family, topic group, claim status, proof boundary, next check, or the reader-facing interpretation; log `archive-diff: skipped-correction-only` with the corrected field instead.

The all-news history page derives its category filters from historical item `category` and `label` values, then lets readers switch between newest-first and oldest-first item order. Keep historical categories stable and labels readable so older coverage remains discoverable without using original source links as the primary reading path. The page must distinguish the current homepage batch from archived background: use labels such as `当前首页批次` and `历史背景`, and avoid making old items sound like current alerts.

Company tag pages derive OpenAI, Anthropic, Google, and Meta views from historical `sourceId`, `source`, and `sourceUrl` fields. Each tag context should show the most recent captured line, the last-seen edition date, and a source caveat derived from `claimBoundary`, `provenance`, or `nextCheck`, so company pages remain an archive-background tracking aid rather than a new source of unverified claims. Each tag result row should also carry the same batch-status distinction as all-news rows: `当前首页批次` for the latest homepage edition and `历史背景` for older editions, with a short note such as `先看这批最新首页信号` or `只作公司脉络回看`. Use Chinese labels such as `最近一次收录`, `收录线索`, `最近期次`, `当前首页批次`, and `历史背景`; avoid `最新信号` / `最新覆盖` wording unless the item is explicitly the current homepage batch. When a later edition mentions the same company again, use `docs/company-continuity-review-note.md` to decide whether the latest signal is stronger, weaker, repeated, or resolved before turning archive context into public `companyContinuity` copy. When a later edition mentions the same topic again, use `docs/topic-continuity-review-note.md` so repeated media or vendor narratives stay background context unless the current source adds a stronger evidence object.

The current feed must not promote stale background material as a new batch. Keep `publishedAt` within seven days of `updatedAt`. If an older event deserves renewed current-feed treatment because a source published a concrete new fact, keep the old event date in `publishedAt` and add `freshSourceFact` with `sourceType`, `sourceUrl`, `publishedAt`, and `fact`. The validator accepts this exception only when the fresh source fact is inside the seven-day freshness window, `freshSourceFact.sourceType` matches the item's `sourceType`, and the `fact` names a concrete new source action such as a publication, announcement, filing, disclosure, revision, or response. Media-based exceptions must keep `originalDependency: "must-read"`; community-signal exceptions must name the non-community source needed for confirmation. If an older archive item already uses the same normalized source URL or a near-duplicate title, reuse the archive for background context instead of re-publishing the item as current news.

## Required Fields

- `id`: Stable unique item ID.
- `category`: One of `model`, `product`, `research`, `tool`, `funding`, or `policy` for the current homepage filters.
- `label`: Chinese category label shown on the card.
- `title`: Chinese headline.
- `body`: Short Chinese summary for homepage cards. Keep it focused on what happened.
- `summary`: Preferred one-sentence homepage news content. Keep it to 1-2 mobile lines. During migration, `body` remains the fallback.
- `whyItMatters`: Preferred one-sentence reader-facing reason this item matters. During migration, `impact`, `trend`, or `whyRanked` remain fallbacks.
- `detailBody`: Source-supported event explanation for the detail page. It must add context beyond `body`, but for media sources it should remain a minimum-fact summary rather than a replacement for the original article.
- `trend`: Chinese editorial interpretation that links the item to a broader observable trend without adding unverified facts.
- `detailTrend`: Longer Chinese trend explanation for the detail page. It should be AI Watchtower's own interpretation, not a rewritten version of the source article. Keep it to one core trend meaning. If the paragraph also starts giving reader instructions, upgrade evidence, downgrade evidence, or source-caveat logic, split those jobs into `readerUse`, `evidenceThreshold`, `counterEvidence`, or `claimBoundary` instead of stacking them into `detailTrend`.
- `whyRanked`: Short Chinese explanation for why the item deserves homepage attention or ranking priority.
- `topReason`: Preferred concise explanation for why the item entered Today TOP3. Keep it behind the expandable editorial judgment area on the homepage.
- `detailWhyRanked`: Longer Chinese detail-page explanation of why the item matters. It should preserve important source facts, boundaries, and caveats that are too long for the homepage card.
- `selectionScore`: Object with integer 1-5 scores for `impact`, `novelty`, `narrativeStrength`, `evidenceQuality`, and `readerUtility`, plus a matching `total` and Chinese `note` explaining the editorial tradeoff.
- `editorScore`: Preferred alias for `selectionScore` when future ingestion separates editorial scoring from source facts.
- `impact`: Short editorial line explaining why the item matters or what to watch next.
- `whoShouldCare`: Required for promoted current items and the latest archived snapshot. Write one Chinese sentence naming concrete Chinese reader groups and the work setting that makes the item relevant, before `readerUse` explains how to use the signal. Prefer phrases such as "要把合同、表单、票据交给 Agent 处理的数据/法务/审计团队" or "负责语音助手、桌面 Agent、实时会议协作和平台可靠性排障的产品/工程团队"; avoid generic audience labels such as "industry observers", "行业观察者", "相关团队", "AI 从业者", or a bare list of departments with no scenario.
- `readerUse`: Short Chinese line naming who should use the signal and what decision or checklist it informs.
- `nextCheck`: Short editorial note stating what should be verified before treating the item as fully confirmed. For `sourceRole: "厂商主张"`, this field itself must name the independent evidence needed next, such as customer-side metrics, third-party benchmarks, papers, regulator text, audit material, contracts, filings, original data, or external expert review; do not leave that proof path only in `evidenceThreshold`. When later official, filing, audit, metric, regulator, customer-side, replication, or third-party evidence answers an older `nextCheck`, use `docs/next-check-retirement-note.md` to classify it as `retire-resolved`, `retire-replaced`, `retire-downgraded`, or `keep-open` before repeating the question.
- `followUpQuestions`: At least two concrete Chinese questions ending in `？` that guide the next editorial update or source check. Each question should name the source artifact, observable result, or status change the next editor should check, such as a court record, filing, model card, price page, code release, dataset, benchmark setup, audit sample, deployment log, customer metric, regulator text, or official response. If a later source-of-record artifact answers an old question, retire or replace that stale question and ask what remains unresolved now. Avoid generic templates like `是否已有独立来源确认[公司]的核心事实？`, `下一版能否找到客户日志、官方文件、论文复现或监管材料？`, or bare `继续观察` wording because they do not tell editors where to look first.
- `evidenceThreshold`: Concrete minimum evidence required before the observation can be upgraded to a confirmed editorial judgment. Name the source artifact or proof type needed, and say what verified editorial status it would unlock, such as moving from a media signal to a confirmed organization change, fact conclusion, verified policy, or validated deployment. Common patterns: media signal -> official announcement, filing, regulator text, company statement, court record, or named organization document before upgrading to confirmed organization/policy/transaction fact; vendor claim -> customer-side metric, signed contract, deployment log, third-party benchmark, audit material, external expert review, or regulator filing before upgrading to independently verified deployment, performance, cost, or safety claim; research preprint -> peer review, independent replication, released dataset/code, third-party benchmark rerun, safety evaluation, or real-world transfer test before upgrading to replicated research result or deployable capability evidence. Avoid vague phrases such as "more evidence", "等待更多证据", or "继续观察" unless the sentence also names the exact artifact and status change.
- `claimBoundary`: Short Chinese caution stating what the current item does not prove, so readers do not overread a signal beyond its available evidence.
- `counterEvidence`: Short Chinese condition explaining what later evidence would weaken, downgrade, or narrow the current editorial judgment. For promoted current items and the latest archived snapshot, use `docs/counter-evidence-observable-guide.md` to decide whether the field should name a source artifact or a concrete observable outcome, and whether the result should `降级/下调` the story or only `收窄/限定` its scope. Downgrade when later evidence attacks the central claim, such as official denial, missing contract or filing, failed replication, cancelled delivery, invalid legal basis, or negative measured effect; name the weaker replacement status. Narrow when the core fact still stands but applies to fewer regions, customers, tasks, dates, features, or deployment contexts; name the smaller boundary. Prefer observable outcomes when the claim is about adoption, deployment, safety, performance, cost, or policy effect; examples include access logs, approval records, adoption metrics, third-party retests, product delivery status, customer-side task results, error rates, latency/cost records, audit findings, regulator enforcement, or user impact. Use documents such as policy text, official announcements, filings, contracts, papers, model cards, system cards, or role confirmations when the downgrade depends on whether a stated fact exists. Avoid vague phrasing like "更多证据".
- `source`: Human-readable source group.
- `sourceName`: Preferred human-readable source name for cards and detail pages. During migration, `source` remains the fallback. Keep this as the owner or source-family label; put the exact supported fact in `provenance` so the detail-page source panel does not show a bare source directory entry.
- `sourceId`: Must match an entry in `data/sources.json`.
- `sourceUrl`: Original source or source-group URL.
- `originalUrl`: Preferred original source URL. During migration, `sourceUrl` remains the fallback.
- `sourceRole`: Controlled Chinese label describing what the linked source can support: `官方核对`, `研究原文`, `媒体背景`, `社区发现`, or `厂商主张`.
- `provenance`: How readers should interpret the source and claim quality. It must name the exact source fact the detail-page source reference supports, including an action and object such as `发布 TimesFM-3`, `报道数据中心政治动员`, `宣布 Ads Manager 区域扩展`, or `讨论 Agent 执行治理`. For media sources, it should also remind readers that full facts, quotes, charts, interviews, and context belong in the original source. Avoid generic labels such as `VentureBeat AI 只支持最小报道事实`, `官方来源`, `source link`, or `original article` when they do not say which fact the link supports.
- `trustLevel`: Visible source-tier label such as official, media, research, or community. It describes the source type, not whether the item claim has been verified.
- `verificationStatus`: Claim-level review status. Use `结构样例，未作事实核验` for sample cards and reserve `已核验` for items whose central claim has been checked against the cited source.
- `originalDependency`: Planned copyright-safety field. Use `must-read`, `recommended`, or `optional`; media sources should default to `must-read` so readers know the original article remains necessary for full facts.
- `sourceType`: Planned structured source field. Use `official`, `research`, `regulator`, `reliable_media`, `media_report`, or `community_signal`.
- `sourceReliability`: Planned structured source reliability field. Use `high`, `medium`, `low`, or `unknown`.
- `claimStatus`: Planned structured claim status field. Use `confirmed`, `reported`, `rumored`, `disputed`, or `unclear`.
- `publishedAt`: ISO-like timestamp with timezone.
- `freshSourceFact`: Optional stale-news exception object for current-feed items whose event `publishedAt` is older than seven days. Use only when a fresh source-specific fact makes the older event newly relevant; include `sourceType`, `sourceUrl`, `publishedAt`, and `fact`, and keep the object tied to the same source tier as the item.
- `time`: Short display time.

Before publishing, apply the opening-sentence choice from `docs/detail-page-review-guide.md`: use `summary` for the quickest "what happened" lead, the first sentence of `detailBody` for the source-backed proof object, or `detailTrend` for the broader pattern. Only one of those fields should carry the strongest lead. The other two should support different jobs so the same company, product, lawsuit, benchmark, model, funding, or policy claim is not repeated three times on the detail page.

The detail page derives a source-boundary panel from existing item fields rather than adding a separate claim layer. `provenance` is shown as what the linked source can directly support, `detailTrend` is shown as AI Watchtower's interpretation, and `claimBoundary` is shown as what the item still cannot prove. Keep these fields written so a reader can distinguish source-backed facts from editorial judgment without leaving the page. The source reference should read as `source owner + supported source fact + boundary`, not only the source owner.

Apply the Trend Voice Without Repeated Labels rule in `docs/detail-page-review-guide.md`: start trend prose with the concrete change rather than repeating “这意味着” after a trend heading. Preserve conditional language and source boundaries; review manually instead of automatically stripping prefixes.

Use this split test before saving `detailTrend`: if one paragraph answers more than one of these questions, move the extra answer to its dedicated field.

- Trend meaning: what broader AI product, policy, research, infrastructure, or market direction this item suggests.
- Reader action: who should use the signal and what checklist or decision it informs; put this in `readerUse`, `impact`, or `whoShouldCare`.
- Upgrade proof: what artifact would make the claim stronger or confirmed; put this in `evidenceThreshold` or `nextCheck`.
- Downgrade proof: what observable result would weaken the judgment; put this in `counterEvidence` or `claimBoundary`.

For media-sourced detail pages, the top and bottom source reminders must explicitly assign complete facts to the original article. Keep `sourceRole: "媒体背景"`, `sourceType: "reliable_media"` or `media_report`, `claimStatus: "reported"`, and `originalDependency: "must-read"`. The page reminder should say AI Watchtower keeps only the minimum fact and original Chinese interpretation, while full facts, quotes, interviews, charts, data, and context remain in the named source article.

Detail pages also render a canonical four-block briefing from existing item fields: `detailBody` as the minimum source-supported fact, `impact` as the reader-facing impact judgment, `claimBoundary` as the proof boundary, and `nextCheck` as the next verification step. Keep these four fields independently readable because they are the fastest path for mobile readers who need facts, impact, boundary, and next action before deciding whether to continue into the full explanation.

Before saving a detail item, apply the article ending rule from `docs/detail-page-review-guide.md`: the final verification path should move from `claimBoundary` / `evidenceThreshold` / `counterEvidence` to one concrete `nextCheck`, then at most two artifact-specific `followUpQuestions`, then the original source and AI Watchtower archive links. Do not close the page by restating `detailTrend`, `impact`, or a long media-original warning; the ending should tell a mobile reader what to check first and which source link carries the full fact record.

On mobile detail pages, primary explanation must stay ahead of secondary context. The page should render fact, AI Watchtower interpretation, trend meaning, and next-check sections before the source/editor context block; source provenance, evidence thresholds, downgrade signals, original-source links, and editor scores belong after that primary explanation so readers first understand the item before handling verification detail.

Current and latest archived promoted items should keep each `detailBody`, `detailTrend`, and `detailWhyRanked` paragraph under 180 Chinese characters. If a detail-page explanation needs more room, split the idea across fields or move secondary context into verification notes, so mobile readers do not meet a single dense block before they can judge the item. Those same fields should not repeat the same sentence lead inside one paragraph; merge overlapping sentences or move the second idea into `readerUse`, `evidenceThreshold`, `claimBoundary`, or `nextCheck`.

For VisionHub-style narrative events, source role matters more than story appeal. Use `厂商主张` for company-written policy proposals, customer stories, benchmark narratives, or other vendor-framed pages unless the linked page directly verifies a stronger category such as an official release fact, research original, or regulator action. A `厂商主张` item may be marked `已核验` only for the narrow fact that the vendor made the claim or proposal; `provenance`, `claimBoundary`, `nextCheck`, `evidenceThreshold`, and `counterEvidence` must name the missing external proof so readers do not mistake a vivid narrative for independent confirmation. Before promoting one of these items into TOP3 or the latest archive snapshot, apply `docs/vendor-narrative-promotion-rule.md`: at least one first-screen reason field such as `whyItMatters`, `whyRanked`, `topReason`, or `readerUse` must name the independent proof path, so the card itself does not read like vendor confirmation. The validator checks both `nextCheck` and promoted first-screen copy because they are the earliest follow-up cues readers see on homepage cards and detail pages.

Promoted items, including the current `今日 TOP3` and the latest archived snapshot, must be able to support a full in-site incident briefing before publication. The validator treats promotion as a combined contract: each promoted item needs event explanation, trend meaning, ranking value, reader impact, reader use, next checks, evidence threshold, claim boundary, downgrade signal, source role, provenance, verification status, at least two follow-up questions, and selection scores with enough narrative strength and evidence quality. The evidence threshold must name the concrete artifact or observable result needed before an item can be upgraded, and must state the upgraded status in plain Chinese. If an item lacks these sections, keep it out of the promoted feed until the source material can support the briefing.

## Validation

Run this before committing content updates:

```bash
node scripts/validate-data.mjs
```

The validator checks source-count metadata, concise edition metadata without repeated explanations, homepage caveat-copy duplication across `readerFrame`, `sourceRisk`, and `trendNotes`, topic continuity notes that classify recurring themes as stronger, weaker, repeated, or resolved, company continuity notes that say what changed and what remains unproven, action-oriented coverage labels and topic meanings, coverageMix tiny-bucket merging, source-family and source-owner concentration notes, category definitions and label consistency, deep-briefing coverage limits and source-fact reference labels, archive readiness between the current edition and latest history snapshot, newest-first sorting, stale current items with source-specific `freshSourceFact` exceptions, repeated current-vs-history coverage, repeated source URLs and near-duplicate titles across history, current and historical item fields including dedicated detail-page explanations, current/latest promoted detail paragraph length, repeated detail-page sentence leads, promoted-item concrete-audience wording, promoted-item incident briefing readiness, selection scores, reader-use notes, editorial follow-up questions, evidence thresholds, claim boundaries, vendor-claim next checks with independent evidence, downgrade signals with concrete follow-up artifacts, source ID references, and URL shape.

## 详情页结构化字段（可选）

这些字段是可选的：填了就在详情页渲染出对应区块，没填整块不出现，旧条目不受影响。
目的是让详情页能像 visionhub 日次幻灯页一样承载图表和对照，而不是只有几段散文。

| 字段 | 形状 | 渲染成什么 | 填写要求 |
| --- | --- | --- | --- |
| `keyFacts` | `[{value,label,note}]` | hero 下的关键事实条 | 3–5 条；`value` 要短（日期、数量、"一手/二手"） |
| `timeline` | `[{date,title,body,tone}]` | 时间线；`tone` 取 `official`/`media`/`dispute`/`neutral` | 至少 2 条，未发生的用 `待补` 标注 |
| `comparison` | `{caption,columns[],rows[][]}` | 对比表，首列自动作行头 | 每行必须能回指来源字段，不能是推测 |
| `beforeAfter` | `{caption,before:{label,points[]},after:{label,points[]}}` | 前后判断对照 | `before` 写容易被误读的结论，`after` 写加上来源边界后应停的位置 |
| `relationGraph` | `{caption,nodes:[{id,label,layer,kind}],edges:[{from,to,label}]}` | SVG 关系图 | `layer` 从 0 开始分列；`kind` 取 `claim`/`dispute`/`subject`/`evidence`；边标签不超过 4 字 |

硬规则：**这些字段只能重组条目里已有的事实**（`body`、`provenance`、`claimBoundary`、
`evidenceThreshold`、`nextCheck`、`counterEvidence` 等），不得引入来源里没有的内容。
无法从已有字段推出的格子写「未给出」，不要留空也不要补写。

趋势图不在这里填：它由 `scripts/build-derived-data.mjs` 从归档统计出
`data/trends.json`（按 ISO 周统计每家公司/每个标签的收录数），详情页按条目的
`companies` / `tags` 自动匹配，匹配不到就不渲染。

### `deepSections`：逐节拆解

这是让详情页达到参考站（visionhub 日次幻灯页）信息密度的字段，也是唯一需要**读原文**才能写的字段。
没有它，详情页只能停在摘要层。

```jsonc
"deepSections": [{
  "label": "WHAT SHIPPED",        // 小标签，英文，对应参考站的 01 WHAT SHIPPED
  "navLabel": "发布了什么",        // 目录里显示的短名
  "heading": "一句完整的判断句",    // 不是「发布内容」这种标签
  "sourceStatus": {"tag": "一手｜OpenAI 官方页面", "note": "以下为页面原文事实，非本站测量"},
  "body": ["段落一", "段落二"],
  "list":  {"title": "...", "items": ["..."]},                  // 可选
  "table": {"caption": "...", "columns": [], "rows": [[]]},     // 可选
  "note":  {"label": "读法", "body": "..."},                     // 可选
  "sourceLine": "出处：…（读取日期）"
}]
```

写作规则：

1. **每一节必须标出这段话来自哪里**。`sourceStatus.tag` 用 `一手｜…` / `二手｜…` /
   `本站整理｜…` / `本站判断｜…` / `核验边界｜…`，不要省略。
2. **编辑判断必须和来源事实分开成段**，并在 `note.label` 里写明「本站判断（不是来源表述）」。
3. **最后一节固定写「来源没有主张什么」**，列出转述时最容易被加上的内容。参考站的
   「公式も書いていない」就是这个作用，也是本站最该保留的习惯。
4. 数字必须带出处和对照基准。只写「提升 50%」而不写「相对谁、谁测的」等于没写。
5. **读不到原文时不要编**。来源有付费墙或拒绝抓取时，写一节说明读不到、以及补齐需要什么，
   不要把摘要扩写成段落。

### `techDiagram`：旧做法 → 新做法架构对比图

技术类条目专用。只有来源**同时说明了改之前和改之后**才填；来源没说旧做法是什么，
就不要填这个字段（画出来的「之前」是编的）。

```jsonc
"techDiagram": {
  "heading": "一句话说清改了哪一步",
  "caption": "两种做法要回答的是同一个问题，差别在哪里",
  "before": {
    "label": "过去：…", "note": "一句话说清旧做法的代价",
    "steps": [{"label": "Agent 模型", "kind": "model"},
              {"label": "监控 LLM", "kind": "monitor", "highlight": true}],
    "arrows": ["产出", "整篇重读"]          // 比 steps 少一个
  },
  "after": { /* 同上 */ },
  "deltaCaption": "在什么条件下测的",
  "deltas": [{"label": "成本", "before": "$233", "after": "$51"}],
  "note": {"label": "读图要注意", "body": "数据不对称时在这里说明"}
}
```

- `kind` 取 `model` / `data` / `monitor` / `action` / `service` / `cost`，决定方框上的小标签
- `highlight: true` 标在**这次真正改掉的那一步**上，左右各一个，用强调色
- `arrows[i]` 是第 i 步到第 i+1 步之间的箭头文字，写动作（「整篇重读」「仅异常时」），不写「然后」
- 数字一律放 `deltas` 表，不写进图里；来源没给的填「文中未给出」，不要留空
- 左右数据不对称（常见：新方案有完整数字、旧方案只有成本）时，必须在 `note` 里写明

### 详情页版面是按深度自动切换的

`deepSections` 达到 **3 节以上**时，详情页切到精简版面：概览只出现一次、
核验边界只出现一次，不再显示「先看这四点」「01/02/03 通用节」和 Takeaway——
那些内容已经在逐节拆解里了，重复出现正是之前「页面没有逻辑」的原因。

不足 3 节时回退到通用版面，旧条目和 Codex 产出的条目照常渲染。
所以 Codex 不要生成占位用的单节 `deepSections`，那会让这条既没有深度、又丢掉通用结构。

## `figure`（可选）：分步流程图 / 数字对比图

`techDiagram` 回答「改之前和改之后」。来源只描述了**一条新流程**、没有可对照的旧做法时，
用 `figure` 画流程本身。两者同时存在时 `techDiagram` 优先，详情页只出一张主图。

```jsonc
"figure": {
  "type": "pipeline",                       // 或 "bars"
  "heading": "一次调用读不完的长文档，被拆成四段来审",
  "caption": "下面四步是原文给出的流程，不是本站推测。",
  "contrast": {                             // 可选，一行对照，不是完整对比图
    "before": "单次 LLM 调用通读全文",
    "after": "四段式代理流水线"
  },
  "steps": [                                // 至少 2 步，建议 4–5 步
    {"icon": "split", "label": "分段", "note": "一句话说清这一步做什么"},
    {"icon": "gauge", "label": "按密度分配算力", "highlight": true, "note": "…"}
  ],
  "chart": {                                // 可选，挂在流程图下面的数字
    "title": "三大 AI 会议的投稿量",
    "series": [{"label": "2023", "value": 23000, "display": "约 23,000"},
               {"label": "2026", "value": 74000, "display": "超过 74,000", "highlight": true}],
    "figcaption": "口径和出处写在这里"
  },
  "metrics": [                              // 可选，图下方的指标条
    {"label": "免费额度", "value": "每周 2 份文档", "qualifier": "在什么条件下成立"}
  ],
  "note": {"label": "这张图不能说明什么", "body": "边界写在这里"},
  "figcaption": "来源：…"
}
```

`type: "bars"` 时去掉 `steps`，把 `series` 直接放在顶层，其余字段相同。

- `icon` 取 `doc` / `split` / `gauge` / `agents` / `check` / `user` / `brain` /
  `filter` / `gear` / `shield` / `chart` / `chip` / `bolt` / `clock`，认不出就不画图标
- `highlight: true` 只标**这次真正改掉或最值得看的那一步**，一张图里不超过 3 个
- `steps` 不足 2 步、`series` 不足 2 项时整块不渲染，不会出半张图
- 流程图用的是 HTML 栅格不是整张 SVG，窄屏自动竖排；柱状图宽度有上限，不会被拉满整行
- **每条规则和 `techDiagram` 一样：只能重排来源已经写明的事实。** 原文没写的步骤不要补
