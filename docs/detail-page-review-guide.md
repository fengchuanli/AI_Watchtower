# Detail Page Review Guide

Use this guide after a drafted item has passed `docs/candidate-to-news-handoff.md` and before publishing `data/news.json`. Its job is to make each detail page useful for Chinese readers without turning the source article, vendor post, paper, or media report into a translated substitute. When later evidence answers an older `nextCheck`, use `docs/next-check-retirement-note.md` before carrying the question forward. When the review reaches `counterEvidence`, use `docs/counter-evidence-observable-guide.md` to decide whether the downgrade signal should name a source artifact or a concrete observable outcome.

Review technical claims by converting them into four visible blocks: fact, impact, boundary, and next check. If any block cannot be written in plain Chinese from the available source material, hold the item or downgrade the claim before publication.

## When To Use It

Use this guide for every item whose detail page contains technical, product, research, infrastructure, policy, safety, benchmark, funding, or adoption claims.

Always use it when the item mentions:

- Model capability, benchmark, safety, evaluation, cost, latency, adoption, revenue, infrastructure capacity, energy constraint, customer deployment, regulatory effect, or market share.
- Vendor claims, media-reported numbers, research findings, or policy interpretations that could be overread as confirmed outcomes.
- Detail copy longer than the homepage card, especially `detailBody`, `detailTrend`, `sourceFacts`, `claimBoundary`, `nextCheck`, `evidenceThreshold`, `counterEvidence`, `followUpQuestions`, and `sourceReferences`.

## Four-Block Review

For each important claim, write or verify these four blocks before saving the item.

| Block | Public fields | Review question | Good shape |
| --- | --- | --- | --- |
| Fact | `body`, `summary`, `sourceFacts`, first sentence of `detailBody` | What did the source directly support? | One short source-backed statement with actor, action, object, date or scope when relevant. |
| Impact | `whyItMatters`, `impact`, `readerUse`, `whoShouldCare`, `detailTrend` | Who should adjust their reading, checklist, budget, risk model, or follow-up question? | Plain Chinese reader value, not a generic "industry impact" sentence. |
| Boundary | `claimBoundary`, `provenance`, `verificationStatus`, `originalDependency` | What does this source not prove yet? | Explicitly says whether the claim is official, reported, measured, early, limited, or still unconfirmed. |
| Next check | `nextCheck`, `evidenceThreshold`, `counterEvidence`, `followUpQuestions`, `sourceReferences` | What observable evidence would upgrade, confirm, weaken, or refute the claim? | Names a concrete artifact or outcome: official file, customer metric, audit, benchmark, dataset, replication, contract, filing, regulator text, logs, deployment status, or third-party test. |

Do not publish a detail page where the fact is long, the impact is vague, the boundary is missing, or the next check says only "继续关注". If a later official page, filing, audit, metric, regulator text, customer record, replication, or third-party test has already answered a previous next check, retire or replace that stale question instead of repeating it as current uncertainty.

## Opening Sentence Choice

Before saving a detail page, choose one field to carry the strongest opening sentence. The goal is for a phone reader to see one clear lead, then supporting interpretation, rather than meeting the same claim in `summary`, `detailBody`, and `detailTrend`.

Use this order:

1. Put the source-backed event in `summary` when the most useful lead is "what happened". Keep it to one mobile-friendly sentence with actor, action, object, and source status.
2. Put the exact proof object in the first sentence of `detailBody` when the lead depends on a document, filing, release, model card, benchmark, court record, regulator text, code, or dataset. Keep background and source reminders after that sentence.
3. Put the broader pattern in `detailTrend` only when the reader already understands the fact and the lead needs to explain "why this belongs in today's AI briefing".

After choosing the lead field, demote the other two fields to different jobs: `summary` scans, `detailBody` verifies the minimum fact, and `detailTrend` interprets the direction. Do not begin all three with the same company, metric, lawsuit, benchmark, model, funding, or policy claim. If two fields still read like rewrites of each other, delete the weaker lead and replace it with a reader action, boundary, or next-check sentence in the appropriate field.

Good split:

```text
summary：Axios报道某AI政策岗位构想仍处早期。
detailBody：Axios支持的最小事实是，该构想被公开提出，但结构、预算和职责文本尚未出现。
detailTrend：这类信号说明美国AI治理正在从监管文本扩展到行政组织设计。
```

Bad split:

```text
summary：某公司发布新评测工具。
detailBody：某公司发布新评测工具并称可以改进评测。
detailTrend：某公司发布新评测工具说明评测工具很重要。
```

## Technical Claim Conversion

Use this sequence when rewriting a dense technical sentence.

1. Extract the smallest source-backed fact.
2. Remove adjectives the source cannot independently prove, such as "全面", "领先", "革命性", "已经解决", or "行业标准".
3. Translate the technical relevance into a reader decision: procurement, governance, safety review, model choice, workflow design, research tracking, policy monitoring, or budget planning.
4. Write the proof boundary in negative form: "这不能证明..." or "这仍需...".
5. Name the next evidence object, not just the next news source. For `counterEvidence`, prefer an observable outcome when the claim is about adoption, deployment, safety, performance, cost, or policy effect.

Example shape:

```text
事实：来源称某模型在一个公开评测上更新了分数。
影响：采购或评测团队可以把它加入复测清单，但不能只按榜单决定供应商。
边界：这不证明模型在真实企业任务中整体更强。
下一步核对：等待第三方复测、任务日志、成本/延迟指标和失败样例。
```

## EvidenceThreshold Upgrade Examples

`evidenceThreshold` should say what stronger evidence would unlock, not only what to watch next. Use it to move from a source-limited signal to a named editorial status.

Use these common upgrade paths:

| Starting evidence | Upgrade evidence to name | Upgraded status unlocked | Good `evidenceThreshold` shape |
| --- | --- | --- | --- |
| Media signal | Official announcement, filing, regulator text, company statement, court record, or named organization document | Confirmed organization change, confirmed policy action, or confirmed transaction fact | `需要公司公告、监管文件或法院记录确认报道中的组织调整，才能从媒体信号升级为已确认公司动作。` |
| Vendor claim | Customer-side metric, signed contract, deployment log, third-party benchmark, audit material, external expert review, or regulator filing | Independently verified deployment, validated performance/cost claim, or externally supported safety claim | `需要客户侧上线指标、合同或第三方测试复现，才能从厂商主张升级为独立验证的部署成效。` |
| Research preprint | Peer review, independent replication, released dataset/code, third-party benchmark rerun, safety evaluation, or real-world transfer test | Replicated research result, validated benchmark movement, or deployable capability evidence | `需要独立团队复现、公开数据/代码和第三方安全评测，才能从预印本结果升级为可复核研究结论。` |

Keep the sentence concrete: name both the artifact and the status change. Avoid `等待更多证据`, `继续观察`, or `看后续进展` unless the same sentence also names the exact document, metric, replication, audit, or deployment outcome that would change the judgment.

## Follow-Up Question Specificity

`followUpQuestions` should turn the next check into two concrete editorial questions. They are not a generic reminder to keep watching the company.

Use this shape:

- Question 1 asks whether the source-of-record artifact has appeared: official announcement, filing, court record, regulator text, model card, price page, code, dataset, benchmark setup, audit sample, contract, deployment log, or customer metric.
- Question 2 asks whether that artifact changes the editorial status: confirms a reported fact, validates a deployment or performance claim, proves a policy effect, supports replication, or weakens the current judgment.

Avoid reusable templates such as `是否已有独立来源确认[公司]的核心事实？` or `下一版能否找到客户日志、官方文件、论文复现或监管材料？` because they do not tell the next editor where to look first. A good question names the actual source path for the item, for example `法院原始裁定、案卷编号或 DoD 采购文件是否已公开可核对？` or `真实 Agent 日志、CloudWatch 告警和评分漂移记录是否支持生产评估？`.

## Source-Fact Label Test

The detail-page source panel is a reference label, not a source directory. Before publishing, check that `sourceName`, `sourceUrl`, and especially `provenance` tell readers which exact source fact the link supports.

Use this shape:

- `sourceName` names the source owner or source family, such as `Google Research Blog` or `Axios AI / Technology`.
- `provenance` names the supported source fact with an action and object: published TimesFM-3, reported a data-center political campaign, announced an Ads Manager expansion, or discussed Agent execution governance.
- The same sentence names the boundary: what still needs original text, filings, logs, metrics, code, replication, customer evidence, or third-party review.

Avoid bare labels such as `VentureBeat AI 只支持最小报道事实`, `官方来源`, `source link`, or `original article` when the reader cannot tell which fact the source supports. If one item has multiple support paths, name the source-of-record fact first and put upgrade or downgrade proof in `evidenceThreshold`, `counterEvidence`, or `followUpQuestions`.

## Article Ending Rule

The final third of a detail page should close the reader's verification path, not reopen the whole story. After the interpretation and trend sections, keep this sequence:

1. `claimBoundary`, `evidenceThreshold`, and `counterEvidence` explain what the page still cannot prove and which evidence would change the status.
2. `nextCheck` gives the first concrete thing to check next.
3. `followUpQuestions` add at most two sharper editorial questions, each naming the source artifact, observable result, or status change to look for.
4. The source link list names the original source, source role, date, and AI Watchtower archive context so readers can verify the claim without treating the link block as another article section.
5. The final action strip offers only two exits: open the original source for complete facts, or return to the concrete next check. It must not repeat `impact`, `detailTrend`, or a longer source caveat.

Do not end by repeating `detailTrend`, `impact`, or the same media-original caveat in longer form. If the ending needs a reminder, use one short sentence that tells readers which complete facts still belong in the original source. A good ending should let a phone reader stop after "先做这一件" plus the source link list and still know exactly where to verify the item.

## Counter-Evidence Downgrade Test

When reviewing `counterEvidence`, first ask whether later evidence would refute the central reading or only make it smaller.

- Use `降级`, `下调`, `降低`, or `削弱` when the core claim fails: official denial, invalid legal basis, missing contract/filing, failed replication, cancelled delivery, or negative measured result. The sentence should name the weaker status that replaces the current reading.
- Use `收窄` or `限定` when the core fact remains but its reach is smaller: fewer users, regions, customers, tasks, features, dates, or deployment contexts. The sentence should name the smaller boundary.
- If a claim could move either way, write both outcomes briefly so a later editor does not treat a central refutation as a harmless scope correction.

## DetailTrend Split Rule

`detailTrend` should answer one question: what broader AI direction this item suggests. Split it when the same paragraph also tries to do another job.

Use this quick test before publication:

- If the sentence says who should act or how to use the signal, move that part to `readerUse`, `impact`, or `whoShouldCare`.
- If it says what would upgrade the claim, move that part to `evidenceThreshold` or `nextCheck`.
- If it says what would weaken the claim, move that part to `counterEvidence` or `claimBoundary`.
- If it mainly restates the source fact, move that part back to `detailBody` and keep `detailTrend` as interpretation.

Good shape:

```text
detailTrend：企业 Agent 的竞争正在从模型回答质量转向权限、审计和工作流集成。
readerUse：法务、数据和采购团队可用它检查 Agent 是否继承现有系统权限。
evidenceThreshold：需要客户上线记录、审计日志样例和第三方法律技术评测，才能升级为已验证部署趋势。
```

Stop and split when `detailTrend` reads like "趋势 + 对读者怎么用 + 下一步要看什么" in one paragraph. That shape slows mobile scanning and makes fact, interpretation, proof boundary, and next action harder to distinguish.

## Why This Item Is Here

`detailWhyRanked` explains why the signal deserves a reader's time; it is not a second source directory. Keep it to the item-specific editorial judgment, its specific evidence boundary, and at most one concrete source anchor that has not already appeared in that paragraph.

- Delete a reusable closing sentence that merely says the original page can be checked against model cards, version notes, or third-party reports when the paragraph has already named the actual model entry, test scope, method, or evidence path.
- Keep the item-specific anchor and any negative boundary such as `不基于任何未独立验证的基准或成本结论`; do not shorten away uncertainty to make a paragraph neater.
- The source panel, `provenance`, `claimBoundary`, `nextCheck`, and the original link remain the complete verification path. Do not move their jobs into this ranking explanation.
- Review one item manually at a time. A repeated phrase can be necessary when it introduces a different proof object or preserves a material qualification.

### Readability Change: Human Review Handoff

When tightening a detail paragraph for mobile reading, record this four-part decision before publishing. This is a one-item review, not a batch rewrite rule:

1. **删去什么**：指出被删的具体重复句、套语或第二次来源提醒；不要只写“已精简”。
2. **保留什么**：逐项确认来源锚点、否定式证据边界、原文依赖和下一步证据对象仍在合适的字段或页面出口中。
3. **读者先得到什么**：用一句话说明读者现在能更快完成的动作，例如判断是否点原文、把哪项指标放入复测清单，或知道哪条结论尚未成立。
4. **何时停止**：若删改会让“厂商主张”“尚未证明”“完整事实请回原文”、条件词（如“可能”“仅”“尚未”）或具体证据对象消失，就保留原句并改拆分、换位或增段，不以更短为目标。

自动校验只能发现字符长度、句首重复或结构缺失；它不能确认删去的句子是否承载必要因果、证据限定或媒体原文依赖。人工应连续阅读章节标题、状态提示、首段与紧邻的来源/下一步区块，并在 390px 或 768px 代表性宽度复看换行与停顿。没有实际浏览器或截图条件时，记录为“未做视觉验收”，不要把静态检查写成阅读舒适度证明。

## Trend Voice Without Repeated Labels

趋势段落直接写清“什么正在变化、为什么”，不要在已有趋势标题后，每段再加“这意味着”“趋势上看”或“从趋势角度看”。通用详情页用“03 · 趋势判断”定位章节、“可能带来的变化”提出阅读问题，保留“趋势推断｜尚未被证据锁定”的状态提示；正文无需再次解释自己是趋势段。

- 同一段的“这意味着”若只引出已有判断，人工删去套语；若承接具体因果、对比或条件，则保留必要连接。
- 不自动剥离正文前缀，不批量改写历史条目；不得删去“可能”“如果”“尚未”等会影响确定性的词。
- 示意：把“从趋势角度看，这意味着语音交互可能从单轮问答转向连续对话”写成“语音交互可能从单轮问答转向连续对话”。这是行文示例，不是新增新闻判断。
- `detailTrend` 保留走向与条件；读者行动留给 `readerUse`，证据要求留给 `nextCheck`。来源角色、声明状态、原文依赖和核验边界不因精简而省略。
- 人工连读章节标题、状态提示与首段，确认没有重复开场；自动校验不能判断必要因果连接，不为这些短语设置一律禁用规则。

## Source-Type Adjustments

Official, research, regulator, and reliable-media items need different review pressure.

- Official or vendor source: fact can be clearer, but impact and boundary must avoid marketing语气. Require customer-side metric, third-party benchmark, public deployment evidence, audit, filing, or regulator text before upgrading outcome claims.
- Research source: separate measured result from general capability. Name dataset, benchmark, sample, replication, peer review, real-world transfer, or safety review as the next check.
- Regulator or policy source: name jurisdiction, effective date, enforcement body, comment period, and unresolved implementation path.
- Reliable media source: keep the media fact minimal, keep `originalDependency: "must-read"`, and tell readers which complete facts, interviews, figures, charts, or context still require the original article.
- Community or social signal: do not use as a confirmed detail-page fact unless an official, research, regulator, or reliable-media source has already supported the central claim.

## Media Original Reminder

For media-backed detail pages, the original-article reminder should be visible early without becoming the main explanation.

Use this placement:

- Keep the hero reminder short: say the item is media background and that AI Watchtower keeps only minimal facts plus Chinese interpretation.
- Add one compact reminder after `30 秒速览` and before the four-block proof path, using the shape `完整事实入口` + one sentence.
- In that reminder, name what still belongs in the original article: amount, interview, chart, file detail, figures, source wording, or full context.
- Keep the main explanatory sections focused on AI Watchtower's own fact, impact, boundary, trend, reader-use, and next-check analysis.
- Keep the bottom source block as the complete audit trail with source name, type, status, `originalDependency`, proof boundary, and source link.

Do not move the media reminder into a large warning panel, repeat it before every paragraph, or let it replace the actual source-boundary fields. The goal is a quick scan cue: readers should know when they must open the original article, while still getting enough Chinese framing to decide why the signal matters.

## Mobile Readability Pass

A useful detail page should be easy to scan on a phone.

- Put a compact `按目的跳读` cue immediately before the section anchors. It should tell readers that they can jump to the fact, proof boundary, next check, or sources, and say that the row scrolls horizontally on phones. This cue is navigation help, not another editorial conclusion.
- Put the four-block fact, impact, boundary, and next-check briefing immediately after the 30-second summary, before the longer prose sections. A phone reader should not need to scroll through narrative paragraphs before seeing what happened, why it matters, what remains unproven, and what evidence to check next.
- Keep each paragraph focused on one job: fact, interpretation, boundary, or next check.
- Prefer short Chinese clauses over stacked English technical terms.
- Put the reader-facing consequence before deep background.
- Move long caveats into `claimBoundary`, `provenance`, or `nextCheck` instead of repeating them in every section.
- If a sentence needs more than one semicolon, split it or convert it into a follow-up question.

### Phone Paragraph-Density Guard

On screens at or below 620px, the three primary article sections (`事件简述`、`这件事怎么理解`、`趋势判断`) must keep visible space between prose blocks and use a 16px / 1.9 line-height reading rhythm. This is a presentation guard, not permission to make source facts longer: keep the existing short-field and copyright boundaries, then split an overloaded idea into its dedicated field instead of shrinking text or packing paragraphs together.

## Stop Conditions

Hold or rewrite the item when:

- The detail page only works by copying the source's article structure, long background, interview detail, chart explanation, or vendor narrative.
- A media report becomes the only place where readers can learn the complete fact from AI Watchtower rather than the original link.
- `impact` cannot name a concrete Chinese reader group or decision.
- `claimBoundary`, `evidenceThreshold`, or `counterEvidence` cannot name what evidence would change the judgment.
- The page uses a source number, benchmark, adoption claim, revenue figure, or safety claim without saying what the number does not prove.

The review is complete only when a reader can tell, in under 30 seconds, what happened, why it matters, what remains unproven, and exactly what should be checked next.
