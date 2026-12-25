import { checkTop3Cues } from "./check-top3-cues.mjs";
import { existsSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";

const html = readFileSync("index.html", "utf8");
const detailHtml = readFileSync("news-detail.html", "utf8");
const allNewsHtml = readFileSync("all-news.html", "utf8");
const tagsHtml = readFileSync("tags.html", "utf8");
const archiveHtml = readFileSync("archive.html", "utf8");
const notFoundHtml = readFileSync("404.html", "utf8");
const appJs = readFileSync("app.js", "utf8");
checkTop3Cues(appJs);
const newsJson = readFileSync("data/news.json", "utf8");
const detailJs = readFileSync("news-detail.js", "utf8");
const allNewsJs = readFileSync("all-news.js", "utf8");
const tagsJs = readFileSync("tags.js", "utf8");
const buildDerivedDataJs = readFileSync("scripts/build-derived-data.mjs", "utf8");
const archiveJs = readFileSync("archive.js", "utf8");
const styles = readFileSync("styles.css", "utf8");
const validateDataJs = readFileSync("scripts/validate-data.mjs", "utf8");
const validatePagesJs = readFileSync("scripts/validate-pages.mjs", "utf8");
const duplicateCandidateReportJs = readFileSync("scripts/report-duplicate-candidates.mjs", "utf8");
const newsDataFormat = readFileSync("docs/news-data-format.md", "utf8");
const sourcePolicy = readFileSync("docs/source-policy.md", "utf8");
const copyrightSafety = readFileSync("docs/copyright-safety.md", "utf8");
const candidateWorkflowPlainLanguageGuide = readFileSync(
  "docs/candidate-workflow-plain-language-guide.md",
  "utf8",
);
const candidateSourceChecklist = readFileSync("docs/candidate-source-checklist.md", "utf8");
const candidateIntakeFormat = readFileSync("docs/candidate-intake-format.md", "utf8");
const candidateHoldRejectReasons = readFileSync("docs/candidate-hold-reject-reasons.md", "utf8");
const heldCandidateReviewNote = readFileSync("docs/held-candidate-review-note.md", "utf8");
const candidatePriorityRubric = readFileSync("docs/candidate-priority-rubric.md", "utf8");
const sourceDiversityTriageNote = readFileSync("docs/source-diversity-triage-note.md", "utf8");
const sourceConcentrationArchiveReviewNote = readFileSync(
  "docs/source-concentration-archive-review-note.md",
  "utf8",
);
const originalSourceReplacementGuide = readFileSync("docs/original-source-replacement-guide.md", "utf8");
const candidateToNewsHandoff = readFileSync("docs/candidate-to-news-handoff.md", "utf8");
const companyContinuityReviewNote = readFileSync("docs/company-continuity-review-note.md", "utf8");
const topicContinuityReviewNote = readFileSync("docs/topic-continuity-review-note.md", "utf8");
const monthlyContinuitySnapshot = readFileSync("docs/monthly-continuity-snapshot.md", "utf8");
const nextCheckRetirementNote = readFileSync("docs/next-check-retirement-note.md", "utf8");
const counterEvidenceObservableGuide = readFileSync("docs/counter-evidence-observable-guide.md", "utf8");
const detailPageReviewGuide = readFileSync("docs/detail-page-review-guide.md", "utf8");
const homepageEditionPreflight = readFileSync("docs/homepage-edition-preflight.md", "utf8");
const vendorNarrativePromotionRule = readFileSync("docs/vendor-narrative-promotion-rule.md", "utf8");
const updateRunChecklist = readFileSync("docs/update-run-checklist.md", "utf8");
const currentToHistoryPublicationChecklist = readFileSync(
  "docs/current-to-history-publication-checklist.md",
  "utf8",
);
const archiveDiffSummaryFormat = readFileSync("docs/archive-diff-summary-format.md", "utf8");
const badDataRollbackNote = readFileSync("docs/bad-data-rollback-note.md", "utf8");
const partialBatchPublicationGuide = readFileSync("docs/partial-batch-publication-guide.md", "utf8");
const remoteSyncLogConvention = readFileSync("docs/remote-sync-log-convention.md", "utf8");
const failureStatusWordingGuide = readFileSync("docs/failure-status-wording-guide.md", "utf8");
const editorialChecklist = readFileSync("docs/editorial-checklist.md", "utf8");
const editorialValidatorLimits = readFileSync("docs/editorial-validator-limits.md", "utf8");
const optimizationPlan = readFileSync("docs/optimization-plan.md", "utf8");
const productPrinciples = readFileSync("docs/product-principles.md", "utf8");
const localPreviewQa = readFileSync("docs/local-preview-qa.md", "utf8");
const githubPagesReadiness = readFileSync("docs/github-pages-readiness.md", "utf8");
const monthlyOptimizationSummary = readFileSync("docs/monthly-optimization-summary.md", "utf8");
const visionhubBriefingScorecard = readFileSync("docs/visionhub-briefing-scorecard.md", "utf8");
const optimizationDecisionIndex = readFileSync("docs/optimization-decision-index.md", "utf8");
const optimizationLogArchiveGuide = readFileSync("docs/optimization-log-archive-guide.md", "utf8");
const automationHealthCheck = readFileSync("docs/automation-health-check.md", "utf8");
const contributing = readFileSync("docs/contributing.md", "utf8");
const readme = readFileSync("README.md", "utf8");
const errors = [];
const currentNewsData = JSON.parse(newsJson);
const repositoryRoot = process.cwd();
const htmlPages = new Map([
  ["index.html", html],
  ["news-detail.html", detailHtml],
  ["all-news.html", allNewsHtml],
  ["tags.html", tagsHtml],
  ["archive.html", archiveHtml],
  ["404.html", notFoundHtml],
]);

const currentDominantSourceFamily = (currentNewsData.edition?.sourceFamilies || []).find((family) => Number.isInteger(family.count) && family.count >= Math.ceil((currentNewsData.items || []).length * 0.67));
const visionhubProofPathPattern =
  /官方|原文|公告|文件|法案|公开信|听证|监管|审计|指标|日志|合同|客户|第三方|调查方法|报告|论文|评测|复核|数据|benchmark|基准|记录|回应|披露/;
const visionhubAudiencePattern = /团队|读者|用户|负责人|采购|法务|合规|政策|工程|产品|审计|安全|研发|平台|传播|运营/;
const visionhubBoundaryPattern = /不证明|不能|仍需|边界|待验证|待核对|完整事实|原文|尚待|缺少|如果|若/;

if (
  currentDominantSourceFamily &&
  !/用来|适合|先把|应该/.test(currentNewsData.edition?.overreadBoundary?.useInstead || "")
) {
  errors.push("Homepage runtime overread boundary wording must pass app.js validation so feed modules render.");
}
if (/不当成本期新增事实|本期新增事实/.test(appJs)) {
  errors.push("planned topic fallbacks must not contain phrases that app.js rejects at runtime.");
}

function validateVisionhubBriefingRuntimeData() {
  const briefing = currentNewsData.briefing || {};
  const items = Array.isArray(currentNewsData.items) ? currentNewsData.items : [];
  const promotedItems = items.slice(0, Math.min(items.length, 3));
  const briefingSummary = [briefing.headline, briefing.summary, briefing.cta].filter(Boolean).join("\n");
  const briefingCta = String(briefing.cta || "");
  const briefingDestination = String(briefing.destination || "top3");

  if (
    !hasChineseText(briefingSummary) ||
    String(briefing.headline || "").length > 42 ||
    String(briefing.summary || "").length > 150 ||
    !Array.isArray(briefing.watchPoints) ||
    briefing.watchPoints.length !== 3
  ) {
    errors.push(
      "VisionHub briefing scorecard runtime guard requires a compact Chinese today briefing with one headline, summary, CTA, and exactly three watch points.",
    );
  }

  if (
    !/(已排序|TOP3|深度简报)/.test(briefingCta) ||
    !/(查看|阅读|进入|前往|继续)/.test(briefingCta)
  ) {
    errors.push(
      "VisionHub briefing scorecard runtime guard requires the Today Briefing CTA to name both its reader action and ranked/deeper destination, rather than a vague 查看 label.",
    );
  }

  if (
    !["top3", "deep-briefing"].includes(briefingDestination) ||
    (briefingDestination === "top3" && !/(已排序|TOP3)/.test(briefingCta)) ||
    (briefingDestination === "deep-briefing" && !/深度简报/.test(briefingCta))
  ) {
    errors.push(
      "VisionHub briefing scorecard runtime guard requires the Today Briefing CTA wording to match its ranked-signal or deeper-context destination.",
    );
  }

  for (const [index, point] of (briefing.watchPoints || []).entries()) {
    if (
      !hasChineseText(point?.title) ||
      !hasChineseText(point?.body) ||
      String(point?.title || "").length > 28 ||
      String(point?.body || "").length > 90
    ) {
      errors.push(
        `VisionHub briefing scorecard runtime guard requires briefing.watchPoints[${index}] to stay compact and Chinese-readable.`,
      );
    }
  }

  for (const item of promotedItems) {
    const itemLabel = `VisionHub briefing scorecard TOP3 item ${item.id || "unknown item"}`;
    const visibleCardText = [item.title, item.summary, item.whyItMatters, item.whyRanked, item.readerUse].join("\n");
    const boundaryText = [item.sourceRole, item.claimStatus, item.originalDependency, item.claimBoundary, item.nextCheck].join("\n");

    if (!hasChineseText(visibleCardText) || !visionhubAudiencePattern.test([item.whoShouldCare, item.readerUse].join("\n"))) {
      errors.push(`${itemLabel} must keep visible card copy tied to a concrete Chinese reader audience and use.`);
    }

    if (!item.sourceRole || !item.claimStatus || !visionhubBoundaryPattern.test(boundaryText)) {
      errors.push(`${itemLabel} must expose source role, claim status, and a clear proof boundary for first-screen readers.`);
    }

    if (!visionhubProofPathPattern.test(String(item.nextCheck || ""))) {
      errors.push(`${itemLabel} nextCheck must name the concrete source artifact or evidence path readers should verify next.`);
    }
  }
}

function hasChineseText(value) {
  return /\p{Script=Han}/u.test(String(value || ""));
}

validateVisionhubBriefingRuntimeData();

if (
  !/<dt id="heroSignalCount">[\s\S]*?<dd>本期信号<\/dd>[\s\S]*?<dt id="heroSourceCount">[\s\S]*?<dd>可核对来源库 <span class="hero-stat-context">站点登记总数<\/span><\/dd>/.test(
    html,
  ) ||
  !/可核对来源库：站点登记总数 \$\{sourceCount\} 个，不是本期来源数/.test(appJs) ||
  !/\.hero-stat-context\s*\{[\s\S]*?display:\s*block;[\s\S]*?font-size:\s*11px;/m.test(styles)
) {
  errors.push(
    "Hero stats must distinguish current-edition signals from the registered source-library total in both visible and assistive copy.",
  );
}

const requiredMetaTags = [
  ["name", "description"],
  ["name", "application-name"],
  ["name", "theme-color"],
  ["property", "og:type"],
  ["property", "og:locale"],
  ["property", "og:title"],
  ["property", "og:description"],
  ["property", "og:image"],
  ["property", "og:image:alt"],
  ["name", "twitter:card"],
  ["name", "twitter:title"],
  ["name", "twitter:description"],
  ["name", "twitter:image"],
  ["name", "twitter:image:alt"],
];

function hasMetaTag(attribute, value) {
  const pattern = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}="${value}")[^>]*>`, "s");
  return pattern.test(html);
}

for (const [attribute, value] of requiredMetaTags) {
  if (!hasMetaTag(attribute, value)) {
    errors.push(`index.html is missing required metadata: ${attribute}="${value}"`);
  }
}

function getMetaContent(attribute, value) {
  const pattern = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}="${value}")(?=[^>]*\\bcontent="([^"]+)")[^>]*>`,
    "s",
  );
  const match = html.match(pattern);

  return match ? match[1].trim() : "";
}

const socialImage = getMetaContent("property", "og:image");
const twitterImage = getMetaContent("name", "twitter:image");
const socialImageAlt = getMetaContent("property", "og:image:alt");
const twitterImageAlt = getMetaContent("name", "twitter:image:alt");

const heroCopyMatch = html.match(/<p class="hero-copy">\s*([^<]+?)\s*<\/p>/);
const heroCopy = heroCopyMatch?.[1]?.trim() || "";

if (
  !/来源/.test(heroCopy) ||
  !/仍需核对/.test(heroCopy) ||
  /区分来源用途|说明入选理由|列出下一步核对项/.test(heroCopy) ||
  heroCopy.length > 34
) {
  errors.push("First-screen hero trust cue must stay concise, name source grounding and unresolved verification, and avoid repeating later process copy.");
}

if (socialImage !== "./assets/ai-intel-hero.jpg" || twitterImage !== socialImage) {
  errors.push("Social preview image metadata must use the optimized hero JPEG consistently.");
}

if (
  !socialImageAlt ||
  socialImageAlt !== twitterImageAlt ||
  !/AI Watchtower/.test(socialImageAlt) ||
  !/预览图/.test(socialImageAlt)
) {
  errors.push("Social preview image metadata must include matching, descriptive alt text.");
}

function validateSkipLink(fileName, pageHtml) {
  const mainMatch = pageHtml.match(/<main\b(?=[^>]*\bid="([^"]+)")[^>]*>/);

  if (!mainMatch) {
    return;
  }

  const mainId = mainMatch[1];
  const skipLinkMatch = pageHtml.match(
    /<a\b(?=[^>]*\bclass="skip-link")(?=[^>]*\bhref="#([^"]+)")[^>]*>/,
  );

  if (!skipLinkMatch) {
    errors.push(`${fileName} is missing a skip link to the main content.`);
    return;
  }

  if (skipLinkMatch[1] !== mainId) {
    errors.push(`${fileName} skip link target #${skipLinkMatch[1]} does not match main #${mainId}.`);
  }
}

for (const [fileName, pageHtml] of htmlPages) {
  validateSkipLink(fileName, pageHtml);
}

const jsonLdMatch = html.match(
  /<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/,
);

if (!jsonLdMatch) {
  errors.push("index.html is missing JSON-LD metadata.");
} else {
  try {
    const jsonLd = JSON.parse(jsonLdMatch[1]);

    if (jsonLd["@type"] !== "WebSite") {
      errors.push("JSON-LD @type must be WebSite.");
    }

    if (jsonLd.name !== "AI Watchtower") {
      errors.push("JSON-LD name must be AI Watchtower.");
    }

    if (jsonLd.inLanguage !== "zh-CN") {
      errors.push("JSON-LD inLanguage must be zh-CN.");
    }
  } catch (error) {
    errors.push(`JSON-LD metadata is not valid JSON: ${error.message}`);
  }
}

function getPageIds(pageHtml) {
  return new Set(Array.from(pageHtml.matchAll(/\bid="([^"]+)"/g), (match) => match[1]));
}

function getHtmlTarget(refPath, currentFile) {
  if (!refPath || refPath === ".") {
    return "index.html";
  }

  const normalizedPath = refPath.replace(/^\.\//, "");

  if (normalizedPath.endsWith("/")) {
    return `${normalizedPath}index.html`;
  }

  if (normalizedPath.endsWith(".html")) {
    return normalizedPath;
  }

  if (normalizedPath === currentFile) {
    return currentFile;
  }

  return null;
}

function validateStaticPageReferences(fileName, pageHtml) {
  const pageRefs = Array.from(pageHtml.matchAll(/\b(?:href|src)="([^"]+)"/g), (match) => match[1]);
  const pageIds = getPageIds(pageHtml);
  const localRefs = new Set();

  for (const pageRef of pageRefs) {
    if (pageRef.startsWith("#")) {
      const targetId = pageRef.slice(1);

      if (targetId && !pageIds.has(targetId)) {
        errors.push(`${fileName} links to a missing same-page target: ${pageRef}`);
      }

      continue;
    }

    if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(pageRef)) {
      continue;
    }

    if (pageRef.startsWith("/")) {
      errors.push(`${fileName} has a root-absolute reference that breaks GitHub project sites: ${pageRef}`);
      continue;
    }

    const [refWithoutFragment, fragment] = pageRef.split("#", 2);
    const localRef = refWithoutFragment.split("?", 1)[0];

    if (!localRef) {
      continue;
    }

    localRefs.add(pageRef);
    const resolvedRef = resolve(dirname(resolve(repositoryRoot, fileName)), localRef);
    const relativeRef = relative(repositoryRoot, resolvedRef);

    if (relativeRef === ".." || relativeRef.startsWith(`..${sep}`) || isAbsolute(relativeRef)) {
      errors.push(`${fileName} has a local reference that escapes the repository root: ${pageRef}`);
      continue;
    }

    if (!existsSync(resolvedRef)) {
      errors.push(`${fileName} references a local path that does not exist: ${pageRef}`);
      continue;
    }

    const htmlTarget = getHtmlTarget(relativeRef, fileName);

    if (fragment && htmlTarget && htmlPages.has(htmlTarget)) {
      const targetIds = getPageIds(htmlPages.get(htmlTarget));

      if (!targetIds.has(fragment)) {
        errors.push(`${fileName} links to a missing target in ${htmlTarget}: #${fragment}`);
      }
    }
  }

  return localRefs.size;
}

const localReferenceCount = Array.from(htmlPages).reduce(
  (count, [fileName, pageHtml]) => count + validateStaticPageReferences(fileName, pageHtml),
  0,
);

const heroImageMatch = html.match(
  /<img\b(?=[^>]*\bclass="hero-art")(?=[^>]*\bsrc="\.\/assets\/hero-signal\.svg")(?=[^>]*\bwidth="1600")(?=[^>]*\bheight="720")(?=[^>]*\bdecoding="async")[^>]*>/s,
);

if (!heroImageMatch) {
  errors.push("Hero background must use the light-theme signal artwork with intrinsic dimensions.");
}

if (/\.\/assets\/ai-intel-hero\.png/.test(html)) {
  errors.push("Homepage must not load the unoptimized PNG hero asset.");
}

if (/fonts\.(?:googleapis|gstatic)\.com/.test(html)) {
  errors.push("Homepage must not depend on third-party Google Fonts requests.");
}

if (/<a\b[^>]*\bhref="#"/s.test(html)) {
  errors.push('index.html must not include placeholder links with href="#".');
}

const newsGridMatch = html.match(
  /<div\b(?=[^>]*\bid="newsGrid")[^>]*>[\s\S]*?<\/div>/,
);

if (!newsGridMatch) {
  errors.push("index.html is missing the news feed container.");
} else if (
  !/<noscript>[\s\S]*?<a\b(?=[^>]*\bhref="\.\/all-news\.html")[^>]*>[\s\S]*?<\/noscript>/.test(
    newsGridMatch[0],
  )
) {
  errors.push("News feed must include a no-JavaScript fallback linking to all-news.html.");
}

if (/<form\b(?=[^>]*\bid="subscribeForm")/s.test(html)) {
  errors.push("Static site must not present a subscription form without a working submission endpoint.");
}

const updatesSectionMatch = html.match(
  /<section\b(?=[^>]*\bclass="subscribe")(?=[^>]*\bid="updates")[^>]*>[\s\S]*?<\/section>/,
);

if (!updatesSectionMatch) {
  errors.push("index.html is missing the public update access section.");
} else {
  const updatesSection = updatesSectionMatch[0];

  if (!/不会收集或保存邮箱/.test(updatesSection)) {
    errors.push("Update access section must disclose that the static site does not collect email addresses.");
  }

  if (!/<a\b(?=[^>]*\bhref="\.\/data\/news\.json")[^>]*>/.test(updatesSection)) {
    errors.push("Update access section must link to the current structured news data.");
  }

  if (!/<a\b(?=[^>]*\bhref="\.\/archive\.html")[^>]*>/.test(updatesSection)) {
    errors.push("Update access section must link to the edition archive.");
  }

  if (!/<a\b(?=[^>]*\bhref="\.\/all-news\.html")[^>]*>/.test(updatesSection)) {
    errors.push("Update access section must link to the all-news intelligence history.");
  }

  if (!/<a\b(?=[^>]*\bhref="\.\/tags\.html")[^>]*>/.test(updatesSection)) {
    errors.push("Update access section must link to the company tag aggregation page.");
  }

  if (
    !/<a\b(?=[^>]*\bhref="https:\/\/github\.com\/fengchuanli\/AI_Watchtower\/commits\/main\/")(?=[^>]*\btarget="_blank")(?=[^>]*\brel="noopener noreferrer")[^>]*>/s.test(
      updatesSection,
    )
  ) {
    errors.push("Update access section must link safely to the public main branch history.");
  }
}

if (!/function getDetailUrl\(item\)/.test(appJs) || !/const detailUrl = getDetailUrl\(item\);/.test(appJs)) {
  errors.push("Homepage news cards must link to the in-site news detail page.");
}

if (!/latestCapture\.textContent = `最新抓取：/.test(appJs)) {
  errors.push("Homepage must clearly label the latest captured news batch.");
}

if (
  !/id="top3"/.test(html) ||
  !/function updateTopStories/.test(appJs) ||
  !/function getItemSummary/.test(appJs) ||
  !/class="top-summary"/.test(appJs) ||
  !/class="top-read-more"/.test(appJs)
) {
  errors.push("Homepage TOP3 must show title, summary and a read-more link.");
}

// 用户要求（2026-12-15）：TOP3 卡片下不再显示适合谁先看/现在怎么用/为什么现在/来源边界等标注，以后优化也不要加回来。
{
  const top3Start = appJs.indexOf("function updateTopStories");
  const top3End = appJs.indexOf("\nfunction ", top3Start + 1);
  const top3Renderer = appJs.slice(top3Start, top3End);
  const bannedTop3Cues = ["适合谁先看", "现在怎么用", "为什么现在", "来源边界", "来源角色", "事实状态", "结论证据", "尚未证明", "下一步核验", "展开评分", "top-reader-job", "top-brief-list", "top-editor-details", "top-source-frame"];
  const found = bannedTop3Cues.filter((cue) => top3Renderer.includes(cue));
  if (found.length) {
    errors.push(`Homepage TOP3 cards must not show annotation blocks (user request 2026-12-15): ${found.join(", ")}`);
  }
}

if (
  !/class="top3-followup"/.test(html) ||
  !/id="top3FollowupLink"[^>]*href="\.\/all-news\.html"[^>]*aria-label="打开全部 AI 新闻题目列表"[^>]*>查看全部 AI 新闻 →<\/a>/.test(html) ||
  !/\.top3-followup/.test(styles)
) {
  errors.push("Homepage must place a prominent all-news entry directly after Today TOP3.");
}

function getHomepageSectionIndex(pattern) {
  const match = html.match(pattern);

  return match ? match.index : -1;
}

const homepageFirstScreenSections = [
  ["hero", getHomepageSectionIndex(/<section\b(?=[^>]*\bclass="hero")[^>]*>/)],
  ["today briefing", getHomepageSectionIndex(/<section\b(?=[^>]*\bid="today")[^>]*>/)],
  ["today TOP3", getHomepageSectionIndex(/<section\b(?=[^>]*\bid="top3")[^>]*>/)],
  ["deep briefing", getHomepageSectionIndex(/<section\b(?=[^>]*\bid="deep-briefing")[^>]*>/)],
  ["compact feed", getHomepageSectionIndex(/<section\b(?=[^>]*\bid="feed")[^>]*>/)],
];
const homepageExploreIndex = getHomepageSectionIndex(/<section\b(?=[^>]*\bid="explore")[^>]*>/);
const homepageTop3Index = homepageFirstScreenSections[2][1];
const homepageDeepBriefingIndex = homepageFirstScreenSections[3][1];
const homepageNavOrderPattern =
  /<a href="#today">今日重点<\/a>[\s\S]*<a href="#top3">今日 TOP3<\/a>[\s\S]*<a href="#explore">按目的阅读<\/a>[\s\S]*<a href="#deep-briefing">深度简报<\/a>[\s\S]*<a href="#feed">最新新闻流<\/a>/;

if (
  homepageFirstScreenSections.some(([, index]) => index < 0) ||
  homepageExploreIndex < 0 ||
  homepageFirstScreenSections.some(([, index], position, sections) => position > 0 && index <= sections[position - 1][1]) ||
  homepageExploreIndex <= homepageTop3Index ||
  homepageExploreIndex >= homepageDeepBriefingIndex ||
  !homepageNavOrderPattern.test(html) ||
  !/class="hero-actions">\s*<a class="button primary" href="#top3">先看今日 TOP3<\/a>\s*<\/div>/.test(html) ||
  /class="hero-actions"[\s\S]*?href="#feed"/.test(html) ||
  !/id="todayKeyLink" href="#top3">看今日 TOP3 →<\/a>/.test(html) ||
  !/todayKeyLink\.href = "#top3"/.test(appJs) ||
  !/todayKeyLink\.textContent = topItemCount > 2 \? "看今日 TOP3 →" : `看本期 \$\{topItemCount\} 条重点 →`/.test(appJs) ||
  !/briefingHeadline/.test(appJs) ||
  !/briefingSummary/.test(appJs) ||
  !/briefingCta\.setAttribute\("aria-label", briefing\.cta\);/.test(appJs) ||
  !/briefingCta\.href = briefing\.destination === "deep-briefing" \? "#deep-briefing" : "#top3";/.test(appJs) ||
  !/id="briefingCta" aria-label="查看已排序的重点信号">查看已排序的重点信号 →<\/a>/.test(html) ||
  !/updateTodayBriefing\(data\.briefing\);/.test(appJs) ||
  !/const dailyTopItems = getDailyTopStories\(data, history\);/.test(appJs) ||
  !/updateTopStories\(dailyTopItems\);/.test(appJs) ||
  !/visibleNews = scopedNews\.filter\(\(item\) => !dailyTopStoryIds\.has\(item\.id\)\)/.test(appJs) ||
  !/First-Screen Reader Order Guard/.test(homepageEditionPreflight) ||
  !/hero -> today briefing -> TOP3 -> purpose navigation -> deep briefing -> compact feed/.test(homepageEditionPreflight) ||
  !/purpose navigation should sit after TOP3 and before deep briefing/.test(homepageEditionPreflight) ||
  !/Day 1 Mobile First-Screen Audit/.test(homepageEditionPreflight) ||
  !/Before TOP3[\s\S]*hero, 5 秒今日要点, 今日深挖 watch points/.test(homepageEditionPreflight) ||
  !/After TOP3[\s\S]*按目的阅读, 分类最新, 深度简报, 连续观察, 更多新闻流, 资料库/.test(homepageEditionPreflight) ||
  !/今日重点` -> `5 秒要点直达今日 TOP3` -> `按目的阅读` -> `深度简报` -> `最新新闻流/.test(homepageEditionPreflight) ||
  !/First-screen reader-order checks/.test(editorialValidatorLimits) ||
  !/Current-cycle Day 1[\s\S]*五秒要点/.test(optimizationDecisionIndex) ||
  !/Current-cycle Day 2 complete[\s\S]*新闻流/.test(optimizationDecisionIndex) ||
  !/Current Cycle Day 5 Completion[\s\S]*Next useful task: Day 6/.test(optimizationDecisionIndex) ||
  !/Day 4 Short-Edition First-Screen Rule/.test(homepageEditionPreflight) ||
  !/Day 5 Mobile Reading-Path Tap Rule/.test(homepageEditionPreflight) ||
  !/function updateTopBriefingPresentation\(topItemCount\)/.test(appJs) ||
  !/classList\.toggle\("is-short-edition", isShortEdition\)/.test(appJs) ||
  !/id="top3Heading"/.test(html) ||
  !/id="top3Summary"/.test(html) ||
  !/\.top-stories\.is-short-edition/.test(styles) ||
  !/\.top-stories\.is-empty-edition/.test(styles) ||
  !/本期重点暂未形成/.test(appJs) ||
  !/当前没有条目达到首页重点排序条件/.test(appJs) ||
  !/看本期新闻流 →/.test(appJs) ||
  !/heroTop3Cta\.href = isEmptyEdition \? "#feed" : "#top3"/.test(appJs) ||
  !/briefingCta\.href = isEmptyEdition \? "#feed" : "#top3"/.test(appJs) ||
  !/top3FollowupLink\.href = isEmptyEdition \? "#feed" : "\.\/all-news\.html"/.test(appJs) ||
  !/Day 10 No-Top3 State Rule/.test(homepageEditionPreflight) ||
  !/\.today-key-link\s*\{[\s\S]*display: inline-flex;[\s\S]*min-height: 44px;[\s\S]*align-items: center;/.test(styles)
) {
  errors.push("Homepage first-screen order must keep a VisionHub-style reader path: hero, today briefing, TOP3, purpose navigation, deep briefing, then compact non-TOP3 feed.");
}

if (
  /So What\?/.test(appJs) ||
  !/为什么重要/.test(appJs) ||
  !/validateChineseEditorialCopy/.test(validateDataJs) ||
  !/Intelligence Briefing/.test(validateDataJs) ||
  !/FinOps/.test(validateDataJs)
) {
  errors.push("Homepage deep briefing must use Chinese-first editorial labels and validate common English drift.");
}

if (
  !/id="heroSignalCount">--<\/dt>/.test(html) ||
  !/id="heroSourceCount">--<\/dt>/.test(html) ||
  !/id="heroSourceCount">--<\/dt>\s*<dd>可核对来源库<\/dd>/.test(html) ||
  !/function updateHeroStats\(data = \{\}\)/.test(appJs) ||
  !/heroSignalCount\.textContent = Array\.isArray\(data\.items\) \? String\(data\.items\.length\) : "--";/.test(
    appJs,
  ) ||
  !/Number\.isInteger\(data\.sourceCount\) && data\.sourceCount > 0 \? String\(data\.sourceCount\) : "--";/.test(
    appJs,
  ) ||
  !/updateHeroStats\(data\);/.test(appJs) ||
  !/updateHeroStats\(\);/.test(appJs)
) {
  errors.push("Hero stats must render the current-edition and reference-library counts from validated feed data instead of hard-coded process cues.");
}

if (!/<script src="\.\/all-news\.js"><\/script>/.test(allNewsHtml)) {
  errors.push("all-news.html must load the history renderer.");
}

if (!/<script src="\.\/archive\.js"><\/script>/.test(archiveHtml)) {
  errors.push("archive.html must load the edition archive renderer.");
}

if (!/<script src="\.\/tags\.js"><\/script>/.test(tagsHtml)) {
  errors.push("tags.html must load the company tag renderer.");
}

if (!/OpenAI/.test(tagsJs) || !/Anthropic/.test(tagsJs) || !/Google/.test(tagsJs) || !/Meta/.test(tagsJs)) {
  errors.push("Company tag aggregation must include OpenAI, Anthropic, Google, and Meta.");
}

if (
  !/<div class="tag-context" id="tagContext"><\/div>/.test(tagsHtml) ||
  !/const tagContext = document\.querySelector\("#tagContext"\);/.test(tagsJs) ||
  !/function summarizeTagItems\(items\) \{/.test(tagsJs) ||
  !/function renderTagContext\(tag, items\) \{/.test(tagsJs) ||
  !/公司观察重点/.test(tagsJs) ||
  !/最近一次收录/.test(tagsJs) ||
  !/收录线索/.test(tagsJs) ||
  !/最近期次/.test(tagsJs) ||
  !/历史背景/.test(tagsJs) ||
  !/function getEditionBatchStatus\(edition, latestEdition\)/.test(tagsJs) ||
  !/当前首页批次/.test(tagsJs) ||
  !/只作公司脉络回看/.test(tagsJs) ||
  !/class="tag-batch-status \$\{escapeHtml\(item\.batchStatus\.tone\)\}"/.test(tagsJs) ||
  !/来源边界/.test(tagsJs) ||
  !/sourceCaveat/.test(tagsJs) ||
  !/item\.claimBoundary \|\| item\.provenance \|\| item\.nextCheck/.test(buildDerivedDataJs) ||
  !/class="tag-signal-list"/.test(tagsJs) ||
  !/class="tag-source-note"/.test(tagsJs) ||
  !/class="tag-result-meta"/.test(tagsJs) ||
  !/Company tag pages derive OpenAI, Anthropic, Google, and Meta views/.test(newsDataFormat) ||
  !/most recent captured line/.test(newsDataFormat) ||
  !/last-seen edition date/.test(newsDataFormat) ||
  !/source caveat/.test(newsDataFormat) ||
  !/当前首页批次/.test(newsDataFormat) ||
  !/历史背景/.test(newsDataFormat) ||
  !/\.tag-context\s*\{[\s\S]*grid-template-columns: repeat\(3, minmax\(0, 1fr\)\);/.test(styles) ||
  !/\.tag-signal-list\s*\{[\s\S]*gap:\s*10px;/.test(styles) ||
  !/\.tag-source-note\s*\{[\s\S]*border-top:\s*1px solid var\(--line\);/.test(styles) ||
  !/\.tag-result-meta\s*\{[\s\S]*flex-wrap: wrap;/.test(styles) ||
  !/\.tag-batch-status\.latest/.test(styles) ||
  !/\.tag-batch-status\.archived/.test(styles)
) {
  errors.push("Company tag pages must render focus, recent captured context, last-seen date, and source-boundary context without making archive items sound current.");
}

if (
  !/当前首页批次/.test(allNewsHtml) ||
  !/旧批次只作背景回看/.test(allNewsHtml) ||
  !/label: isLatest \? "当前首页批次" : "历史背景"/.test(allNewsJs) ||
  !/历史批次只用于回看背景/.test(allNewsJs) ||
  !/旧批次不是当前警报/.test(tagsHtml) ||
  !/旧条目不代表当前警报/.test(tagsJs) ||
  /最新信号|最新覆盖/.test(tagsJs)
) {
  errors.push("All-news and tag pages must distinguish current homepage batches from archived background context.");
}

if (
  !/fetch\("\.\/data\/news-index\.json"/.test(allNewsJs) ||
  !/const detailUrl = `\.\/news-detail\.html\?id=\$\{encodeURIComponent\(item\.id\)\}&edition=\$\{encodeURIComponent\(item\.editionId\)\}`;/.test(
    allNewsJs,
  )
) {
  errors.push("All-news page must read the derived news-index.json and link flat title rows to in-site detail pages with edition IDs.");
}

if (
  !/id="currentArchiveMeta"/.test(archiveHtml) ||
  !/id="currentEditionGrid"/.test(archiveHtml) ||
  !/id="archiveEditionGrid"/.test(archiveHtml) ||
  !/href="\.\/data\/news\.json"[\s\S]*href="\.\/all-news\.html"/.test(archiveHtml) ||
  !/fetchJson\("\.\/data\/news\.json"\)/.test(archiveJs) ||
  !/fetchJson\("\.\/data\/news-index\.json"\)/.test(archiveJs) ||
  !/function getEditionTimeLabel/.test(archiveJs) ||
  !/早间版/.test(archiveJs) ||
  !/晚间版/.test(archiveJs) ||
  !/当前首页批次/.test(archiveJs) ||
  !/已归档批次/.test(archiveJs) ||
  !/function renderEditionCard/.test(archiveJs) ||
  !/class="archive-status \$\{escapeHtml\(status\.tone\)\}"/.test(archiveJs) ||
  !/期次归档暂时无法生成动态标签/.test(archiveJs) ||
  !/\.archive-edition-grid/.test(styles) ||
  !/\.library-grid \.archive-status\.current/.test(styles) ||
  !/\.library-grid \.archive-status\.archived/.test(styles)
) {
  errors.push("Archive page must render data-driven morning/evening edition labels and current-vs-archived status.");
}

if (
  !/aria-label="AI Watchtower 主要栏目"/.test(html) ||
  !/aria-label="本期 AI 情报概况"/.test(html) ||
  !/aria-label="按主题筛选更多新闻流"/.test(html) ||
  !/aria-label="查看今日 TOP3 之外的更多新闻流"/.test(html) ||
  !/aria-label="打开全部 AI 新闻题目列表"/.test(html) ||
  !/aria-label="全部题目列表相关页面"/.test(allNewsHtml) ||
  !/AI Watchtower 全部 AI 新闻列表/.test(allNewsHtml) ||
  !/aria-label="打开原始历史 AI 新闻 JSON 数据"/.test(allNewsHtml) ||
  !/aria-label="按新闻发布时间排序历史 AI 新闻"/.test(allNewsHtml) ||
  !/aria-label="历史 AI 新闻题目列表"/.test(allNewsHtml) ||
  !/查看 \$\{item\.archiveLabel\} 的站内解读/.test(allNewsJs)
) {
  errors.push("Homepage and all-news page must use Chinese, context-rich accessible labels for navigation, filters, and history links.");
}

if (
  !/最新新闻流/.test(html) ||
  !/公司连续观察/.test(html) ||
  !/全部题目列表/.test(html) ||
  !/期次归档状态/.test(html) ||
  !/aria-label="全部题目列表相关页面"/.test(allNewsHtml) ||
  !/本页适合快速扫标题/.test(allNewsHtml) ||
  !/旧批次只作背景回看/.test(allNewsHtml) ||
  !/href="\.\/tags\.html"[\s\S]*公司连续观察/.test(allNewsHtml) ||
  !/aria-label="期次归档相关页面"/.test(archiveHtml) ||
  !/href="\.\/all-news\.html"[\s\S]*全部题目列表/.test(archiveHtml) ||
  !/想按题目快速回看/.test(archiveHtml) ||
  !/aria-label="公司连续观察相关页面"/.test(tagsHtml) ||
  !/本页适合回看同一公司的历史背景/.test(tagsHtml) ||
  !/aria-label="站内解读相关页面"/.test(detailHtml) ||
  !/返回最新新闻流/.test(detailHtml) ||
  !/href="\.\/tags\.html"[\s\S]*公司连续观察/.test(detailHtml)
) {
  errors.push("Cross-page navigation copy must explain each reader path: latest feed, title list, company continuity, detail briefing, and edition archive.");
}

if (
  !/previous: note\.previousPattern/.test(appJs) ||
  !/previous: note\.lastMention/.test(appJs) ||
  !/跨版脉络（归档背景）/.test(appJs) ||
  !/continuity-history-context/.test(styles) ||
  !/previousPattern.*lastMention/s.test(newsDataFormat) ||
  !/跨版脉络（归档背景）/.test(homepageEditionPreflight)
) {
  errors.push("Homepage continuity cards must keep their optional cross-edition context limited to existing archive-background fields.");
}

if (
  !/<meta name="description" content="AI Watchtower 全部 AI 新闻列表，按时间顺序整理进入本站的当前与归档线索，旧批次只作背景回看。"/.test(allNewsHtml) ||
  !/<meta name="application-name" content="AI Watchtower" \/>/.test(allNewsHtml) ||
  !/<meta property="og:title" content="全部 AI 新闻 \| AI Watchtower" \/>/.test(allNewsHtml) ||
  !/<meta\s+property="og:description"\s+content="按时间顺序整理 AI Watchtower 当前与归档 AI 新闻；旧批次用于背景回看，当前首页批次会单独标出。"\s+\/>/s.test(
    allNewsHtml,
  ) ||
  !/<meta name="twitter:card" content="summary" \/>/.test(allNewsHtml) ||
  !/<meta name="twitter:title" content="全部 AI 新闻 \| AI Watchtower" \/>/.test(allNewsHtml) ||
  !/<meta\s+name="twitter:description"\s+content="按时间顺序整理 AI Watchtower 当前与归档 AI 新闻；旧批次用于背景回看，当前首页批次会单独标出。"\s+\/>/s.test(
    allNewsHtml,
  )
) {
  errors.push("All-news page must provide Chinese sharing metadata that explains the AI news reading path.");
}

if (
  !/const detailLabel = escapeHtml\(`查看站内解读：\$\{item\.title\}`\);/.test(appJs) ||
  !/<a class="card-detail-link" href="\$\{detailUrl\}" aria-label="\$\{detailLabel\}">/.test(appJs) ||
  !/<a class="reference-link" href="\$\{detailUrl\}" aria-label="\$\{detailLabel\}">查看详情 →<\/a>/.test(appJs)
) {
  errors.push("Homepage detail links must expose item-specific accessible labels.");
}

if (/class="reference-link" href="\$\{escapeHtml\(item\.sourceUrl\)\}"/.test(appJs)) {
  errors.push("Homepage news cards must not link directly to original sources.");
}

if (!/<script src="\.\/news-detail\.js"><\/script>/.test(detailHtml)) {
  errors.push("news-detail.html must load the detail renderer.");
}

if (!/href="\$\{escapeHtml\(originalUrl\)\}" target="_blank" rel="noopener noreferrer"/.test(detailJs)) {
  errors.push("News detail page must keep original source links safe and secondary.");
}

if (
  !/const requiredDetailFields = \[[\s\S]*"claimBoundary"[\s\S]*"time"[\s\S]*\];/.test(detailJs) ||
  !/const incidentBriefingSections = \[[\s\S]*"detailBody"[\s\S]*"verificationStatus"[\s\S]*\];/.test(detailJs) ||
  !/"detailWhyRanked"/.test(detailJs) ||
  !/validateDetailFeed\(currentFeed\);/.test(detailJs) ||
  !/function validateDetailItem\(item\) \{[\s\S]*requiredDetailFields\.find/.test(detailJs) ||
  !/missingBriefingSection/.test(detailJs) ||
  !/validateDetailItem\(item\);\s*document\.title/.test(detailJs)
) {
  errors.push("News detail page must validate required display fields and incident-briefing sections before rendering.");
}

if (
  !/Incident Briefing ·/.test(detailJs) ||
  !/incident-jump-nav/.test(detailJs) ||
  !/incident-jump-intro/.test(detailJs) ||
  !/按目的跳读/.test(detailJs) ||
  !/目录会留在顶部供你跳转/.test(detailJs) ||
  !/detail-reading-exit/.test(detailJs) ||
  !/读到这里，下一步只选一个/.test(detailJs) ||
  !/不重复结论，也不把本站当作原文替代/.test(detailJs) ||
  !/quick-summary/.test(detailJs) ||
  !/function getQuickSummary/.test(detailJs) ||
  !/function getDetailSourceReminder\(item\)/.test(detailJs) ||
  !/function getMediaOriginalCallout\(item\)/.test(detailJs) ||
  !/function renderMediaOriginalCallout\(item\)/.test(detailJs) ||
  !/renderMediaOriginalCallout\(item\)/.test(detailJs) ||
  !/media-original-callout/.test(styles) ||
  !/media-original-link/.test(styles) ||
  !/完整事实入口/.test(detailJs) ||
  !/打开媒体原文/.test(detailJs) ||
  !/媒体原文必读/.test(detailJs) ||
  !/renderKeyFacts\(item\)[\s\S]*id="quick-summary"[\s\S]*renderMediaOriginalCallout\(item\)[\s\S]*incident-jump-intro/.test(
    detailJs,
  ) ||
  !/媒体报道｜本站保留最小事实和中文判断/.test(detailJs) ||
  !/完整事实、引述、采访、图表、文件细节和上下文/.test(detailJs) ||
  !/事件简述/.test(detailJs) ||
  !/这件事怎么理解/.test(detailJs) ||
  !/可能带来的变化/.test(detailJs) ||
  !/接下来要看哪里/.test(detailJs) ||
  !/来源与核验边界/.test(detailJs) ||
  !/class="detail-evidence-separation"/.test(detailJs) ||
  !/来源事实在这里；本站判断看前文的标注；要继续跟进，再跳到「接下来要看哪里」。/.test(detailJs) ||
  !/\.detail-evidence-separation\s*\{[^}]*display:\s*flex;[^}]*gap:\s*10px;/s.test(styles) ||
  !/查看原文/.test(detailJs) ||
  !/sourceReminder/.test(detailJs)
) {
  errors.push("News detail page must render a simplified reader-first structure with media-specific source reminders and source boundaries at the end.");
}

// 「先看这四点」已移除（2026-12-11）：它逐字重复了下文四个栏目。现在要求关键事实和速览排在正文之前。
if (!/renderKeyFacts\(item\)[\s\S]*id="quick-summary"[\s\S]*class="detail-grid simplified-detail-grid"/.test(detailJs)) {
  errors.push("News detail page must put key facts and the quick summary before the long explanation.");
}
if (/<span>\$\{escapeHtml\(node\.label\)\}<\/span>/.test(detailJs)) {
  errors.push("News detail overview diagram must not render redundant small text labels inside each node.");
}

if (
  !/function splitDetailProse/.test(detailJs) ||
  !/function renderDetailProse/.test(detailJs) ||
  !/function getDetailFactArticle/.test(detailJs) ||
  !/class="detail-prose article-prose"/.test(detailJs) ||
  !/renderDetailProse\(getDetailFactArticle\(item\)\)/.test(detailJs) ||
  !/renderDetailProse\(item\.detailTrend\)/.test(detailJs) ||
  !/renderDetailProse\(item\.detailWhyRanked\)/.test(detailJs) ||
  !/\.detail-prose\s*\{[^}]*display:\s*grid;[^}]*gap:\s*12px;/s.test(styles)
) {
  errors.push("News detail narrative sections must split long prose into readable chunks without truncating the fact article.");
}
if (
  !/Phone Paragraph-Density Guard/.test(detailPageReviewGuide) ||
  !/@media \(max-width: 620px\)\s*\{[\s\S]*?\.detail-primary-section \.detail-prose\s*\{[^}]*gap:\s*14px;/s.test(styles) ||
  !/\.detail-primary-section \.detail-prose p\s*\{[^}]*font-size:\s*16px;[^}]*line-height:\s*1\.9;/s.test(styles)
) {
  errors.push("News detail pages must preserve readable primary-prose spacing and type rhythm on phones.");
}
if (
  !/@media \(max-width: 620px\)\s*\{[\s\S]*?\.incident-jump-nav\s*\{[^}]*position:\s*sticky;[^}]*top:\s*8px;[^}]*z-index:\s*12;[^}]*flex-wrap:\s*nowrap;[^}]*overflow-x:\s*auto;[^}]*scroll-snap-type:\s*x proximity;/s.test(styles) ||
  !/\.incident-jump-nav a\s*\{[^}]*flex:\s*0 0 auto;[^}]*white-space:\s*nowrap;[^}]*scroll-snap-align:\s*start;/s.test(styles) ||
  !/\.incident-jump-nav a:focus-visible\s*\{[^}]*outline:\s*3px solid var\(--accent\);/.test(styles) ||
  !/\.incident-jump-intro\s*\{[^}]*display:\s*flex;[\s\S]*?\.incident-jump-intro small\s*\{[^}]*color:\s*var\(--fg-muted\);/s.test(styles)
) {
  errors.push("News detail mobile jump navigation must stay visible, keyboard-clear, and horizontally scrollable without adding a tall pre-article block.");
}
if (
  !/\.detail-reading-exit\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\) auto;[^}]*border-left:\s*4px solid var\(--cyan\);/s.test(styles) ||
  !/\.detail-reading-exit-actions\s*\{[^}]*display:\s*grid;/.test(styles) ||
  !/@media \(max-width: 620px\)\s*\{[\s\S]*?\.detail-reading-exit\s*\{[^}]*grid-template-columns:\s*1fr;/s.test(styles)
) {
  errors.push("News detail pages must end with a compact, phone-readable original-source or next-check exit path.");
}
if (
  !/class="feed-expand"/.test(appJs) ||
  !/feed-extra/.test(appJs) ||
  !/getItemSummary\(item\)/.test(appJs) ||
  !/查看详情 →/.test(appJs) ||
  !/function renderFeedMetaDetails/.test(appJs) ||
  !/\.feed-meta-details/.test(styles)
) {
  errors.push("Homepage non-TOP3 news cards and metadata must stay compact behind expand/collapse controls.");
}

if (
  !/renderSourceRisk\(data\.edition\?\.sourceRisk, data\.edition\?\.sourceConcentration\)/.test(appJs) ||
  !/function validateSourceConcentration\(concentration, items, context\)/.test(validateDataJs) ||
  !/sourceConcentration\.share must be written as dominant count over current item count/.test(validateDataJs) ||
  !/sourceConcentration/.test(newsDataFormat) ||
  !/same feed or owner/.test(newsDataFormat)
) {
  errors.push("Current editions must validate and render repeated source-owner concentration separately from source-family risk.");
}

if (
  !/function validateMediaSourceReminder\(item, context\)/.test(validateDataJs) ||
  !/media provenance must assign complete facts to the original article/.test(validateDataJs) ||
  !/media-sourced detail pages/.test(newsDataFormat) ||
  !/complete facts to the original article/.test(newsDataFormat)
) {
  errors.push("Media-sourced detail pages must keep original-article ownership explicit in data validation and documentation.");
}

if (
  !/Candidate Workflow Plain-Language Guide/.test(candidateWorkflowPlainLanguageGuide) ||
  !/Six Editor Questions/.test(candidateWorkflowPlainLanguageGuide) ||
  !/What exactly happened/.test(candidateWorkflowPlainLanguageGuide) ||
  !/Why should a Chinese AI reader care today/.test(candidateWorkflowPlainLanguageGuide) ||
  !/What does the source prove, and what does it not prove/.test(candidateWorkflowPlainLanguageGuide) ||
  !/Is this the right source to use/.test(candidateWorkflowPlainLanguageGuide) ||
  !/Is it safe and fresh enough for this batch/.test(candidateWorkflowPlainLanguageGuide) ||
  !/What should happen next/.test(candidateWorkflowPlainLanguageGuide) ||
  !/Plain-Language Intake Note/.test(candidateWorkflowPlainLanguageGuide) ||
  !/Stop Before Writing Public Copy/.test(candidateWorkflowPlainLanguageGuide) ||
  !/candidate-workflow-plain-language-guide\.md/.test(candidateSourceChecklist) ||
  !/candidate-workflow-plain-language-guide\.md/.test(candidateIntakeFormat) ||
  !/candidate-workflow-plain-language-guide\.md/.test(readme) ||
  !/Day 6[\s\S]*candidate-workflow-plain-language-guide\.md/.test(optimizationDecisionIndex)
) {
  errors.push("Candidate gathering must include a plain-language Chinese workflow path before schema-heavy intake fields.");
}

if (
  !/Candidate Source Checklist/.test(candidateSourceChecklist) ||
  !/Normal Run Fast Entry/.test(candidateSourceChecklist) ||
  !/Workflow Entry Order/.test(candidateSourceChecklist) ||
  !/six-part fast-entry note/.test(candidateSourceChecklist) ||
  !/not a per-candidate prerequisite for an ordinary run/.test(candidateSourceChecklist) ||
  !/Candidate Identity/.test(candidateSourceChecklist) ||
  !/Source Role/.test(candidateSourceChecklist) ||
  !/Minimum Evidence/.test(candidateSourceChecklist) ||
  !/Copyright And Paywall Safety/.test(candidateSourceChecklist) ||
  !/Duplicate And Concentration Checks/.test(candidateSourceChecklist) ||
  !/Drafting Handoff/.test(candidateSourceChecklist) ||
  !/paywall, login-wall, private channel/.test(candidateSourceChecklist) ||
  !/sourceConcentration/.test(candidateSourceChecklist) ||
  !/docs\/candidate-source-checklist\.md/.test(sourcePolicy) ||
  !/candidate-source-checklist\.md/.test(readme) ||
  !/candidate-source-checklist\.md/.test(contributing) ||
  !/candidate-source-checklist\.md/.test(optimizationDecisionIndex) ||
  !/candidate-source-checklist\.md/.test(newsDataFormat) ||
  !/candidate-source-checklist\.md/.test(copyrightSafety) ||
  !/candidate-hold-reject-reasons\.md/.test(candidateSourceChecklist)
) {
  errors.push("Semi-automated gathering must keep a maintained candidate-source checklist linked from source, contributor, data, copyright, and decision docs.");
}

if (
  !/Candidate Intake Format/.test(candidateIntakeFormat) ||
  !/Where This Record Starts And Ends/.test(candidateIntakeFormat) ||
  !/hard source gate/.test(candidateIntakeFormat) ||
  !/do not fill a full intake as if it were draft-ready/.test(candidateIntakeFormat) ||
  !/candidateUrl/.test(candidateIntakeFormat) ||
  !/Intake Scratch Template/.test(candidateIntakeFormat) ||
  !/During 08:00 and 17:00 JST news runs/.test(candidateIntakeFormat) ||
  !/originalSourceSearch: media-started \/ replaced-with-original \/ no-original-found \/ not-needed/.test(
    candidateIntakeFormat,
  ) ||
  !/duplicateStatus: repeated-url \/ near-title-review \/ fresh-source-fact \/ manual-clear/.test(
    candidateIntakeFormat,
  ) ||
  !/Duplicate Status Interpretation/.test(candidateIntakeFormat) ||
  !/`repeated-url`[\s\S]*`near-title-review`[\s\S]*`fresh-source-fact`[\s\S]*`manual-clear`/.test(
    candidateIntakeFormat,
  ) ||
  !/Freshness needs a new source-backed fact visible in `sourceBackedFact`/.test(candidateIntakeFormat) ||
  !/priorityScore \/ priorityReason/.test(candidateIntakeFormat) ||
  !/sourceBackedFact/.test(candidateIntakeFormat) ||
  !/aiRelevance/.test(candidateIntakeFormat) ||
  !/proofBoundary/.test(candidateIntakeFormat) ||
  !/nextIndependentCheck/.test(candidateIntakeFormat) ||
  !/duplicateStatus/.test(candidateIntakeFormat) ||
  !/copyrightPosture/.test(candidateIntakeFormat) ||
  !/draftingDecision/.test(candidateIntakeFormat) ||
  !/`draft`[\s\S]*`hold`[\s\S]*`reject`/.test(candidateIntakeFormat) ||
  !/Do not paste source paragraphs/.test(candidateIntakeFormat) ||
  !/candidate-hold-reject-reasons\.md/.test(candidateIntakeFormat) ||
  !/candidate-intake-format\.md/.test(candidateSourceChecklist) ||
  !/candidate-intake-format\.md/.test(readme) ||
  !/候选入口顺序/.test(readme) ||
  !/Day 13[\s\S]*candidate-source-checklist\.md[\s\S]*candidate-intake-format\.md[\s\S]*candidate-to-news-handoff\.md/.test(
    optimizationDecisionIndex,
  ) ||
  !/Continue with Day 30/.test(optimizationDecisionIndex) ||
  !/sourceBackedFact/.test(candidateSourceChecklist) ||
  !/nextIndependentCheck/.test(candidateSourceChecklist)
) {
  errors.push("Candidate gathering must define a lightweight intake record before drafting news copy.");
}

if (
  !/Candidate Hold And Reject Reasons/.test(candidateHoldRejectReasons) ||
  !/Hold Reasons/.test(candidateHoldRejectReasons) ||
  !/Reject Reasons/.test(candidateHoldRejectReasons) ||
  !/hold-original-source-needed/.test(candidateHoldRejectReasons) ||
  !/hold-source-role-unclear/.test(candidateHoldRejectReasons) ||
  !/hold-duplicate-review/.test(candidateHoldRejectReasons) ||
  !/hold-date-or-freshness-unclear/.test(candidateHoldRejectReasons) ||
  !/hold-proof-boundary-missing/.test(candidateHoldRejectReasons) ||
  !/hold-ai-relevance-weak/.test(candidateHoldRejectReasons) ||
  !/reject-paywall-body-dependent/.test(candidateHoldRejectReasons) ||
  !/reject-repeated-source-fact/.test(candidateHoldRejectReasons) ||
  !/reject-stale-no-current-hook/.test(candidateHoldRejectReasons) ||
  !/reject-copyright-substitute-risk/.test(candidateHoldRejectReasons) ||
  !/decisionReason/.test(candidateHoldRejectReasons) ||
  !/candidate-hold-reject-reasons\.md/.test(candidateIntakeFormat) ||
  !/candidate-hold-reject-reasons\.md/.test(candidateSourceChecklist) ||
  !/candidate-hold-reject-reasons\.md/.test(readme) ||
  !/Day 2[\s\S]*candidate-hold-reject-reasons\.md/.test(optimizationDecisionIndex)
) {
  errors.push("Candidate gathering must use a shared hold/reject reason vocabulary for stale, duplicated, paywalled, unclear-role, weak-relevance, and missing-boundary candidates.");
}

if (
  !/Held Candidate Review Note/.test(heldCandidateReviewNote) ||
  !/Ledger Shape/.test(heldCandidateReviewNote) ||
  !/holdUntilJst/.test(heldCandidateReviewNote) ||
  !/recheckTrigger/.test(heldCandidateReviewNote) ||
  !/freshnessLimit/.test(heldCandidateReviewNote) ||
  !/staleFallback/.test(heldCandidateReviewNote) ||
  !/nextEditorAction/.test(heldCandidateReviewNote) ||
  !/not a draft queue/.test(heldCandidateReviewNote) ||
  !/older than seven days/.test(heldCandidateReviewNote) ||
  !/fresh source-backed fact/.test(heldCandidateReviewNote) ||
  !/reject-stale-no-current-hook/.test(heldCandidateReviewNote) ||
  !/background-only/.test(heldCandidateReviewNote) ||
  !/replace-with-fresh-source/.test(heldCandidateReviewNote) ||
  !/held-candidate-review-note\.md/.test(candidateIntakeFormat) ||
  !/held-candidate-review-note\.md/.test(candidateSourceChecklist) ||
  !/held-candidate-review-note\.md/.test(updateRunChecklist) ||
  !/held-candidate-review-note\.md/.test(readme) ||
  !/\| Day 12 \|[\s\S]*held-candidate-review-note\.md[\s\S]*holdUntilJst[\s\S]*freshnessLimit/.test(
    optimizationDecisionIndex,
  ) ||
  !/Day 13[\s\S]*candidate-source-checklist\.md[\s\S]*candidate-intake-format\.md[\s\S]*candidate-to-news-handoff\.md/.test(
    optimizationDecisionIndex,
  ) ||
  !/Continue with Day 30/.test(optimizationDecisionIndex)
) {
  errors.push("Held candidate workflow must record recheck timing, evidence triggers, freshness limits, and stale fallbacks before old leads can be reconsidered.");
}

if (
  !/Candidate Priority Rubric/.test(candidatePriorityRubric) ||
  !/Reader utility/.test(candidatePriorityRubric) ||
  !/Evidence strength/.test(candidatePriorityRubric) ||
  !/Novelty/.test(candidatePriorityRubric) ||
  !/Source diversity/.test(candidatePriorityRubric) ||
  !/Copyright safety/.test(candidatePriorityRubric) ||
  !/priorityScore/.test(candidatePriorityRubric) ||
  !/priorityDecision/.test(candidatePriorityRubric) ||
  !/Batch Mix Check/.test(candidatePriorityRubric) ||
  !/candidate-priority-rubric\.md/.test(candidateIntakeFormat) ||
  !/candidate-priority-rubric\.md/.test(candidateSourceChecklist) ||
  !/candidate-priority-rubric\.md/.test(readme) ||
  !/Day 1[\s\S]*candidate-priority-rubric\.md/.test(optimizationDecisionIndex)
) {
  errors.push("Candidate gathering must include a priority rubric for reader utility, evidence strength, novelty, source diversity, and copyright safety.");
}

if (
  !/Source Diversity Triage Note/.test(sourceDiversityTriageNote) ||
  !/When To Trigger The Note/.test(sourceDiversityTriageNote) ||
  !/Triage Decision/.test(sourceDiversityTriageNote) ||
  !/balance-draft/.test(sourceDiversityTriageNote) ||
  !/draft-with-caveat/.test(sourceDiversityTriageNote) ||
  !/hold-for-balance/.test(sourceDiversityTriageNote) ||
  !/publish-short-batch/.test(sourceDiversityTriageNote) ||
  !/hold-batch-balance/.test(sourceDiversityTriageNote) ||
  !/batchDiversityNote/.test(sourceDiversityTriageNote) ||
  !/source owner/.test(sourceDiversityTriageNote) ||
  !/source family/.test(sourceDiversityTriageNote) ||
  !/narrative angle/.test(sourceDiversityTriageNote) ||
  !/Common Owner Concentration Review/.test(sourceDiversityTriageNote) ||
  !/TechCrunch/.test(sourceDiversityTriageNote) ||
  !/Axios/.test(sourceDiversityTriageNote) ||
  !/one vendor/.test(sourceDiversityTriageNote) ||
  !/one research feed/.test(sourceDiversityTriageNote) ||
  !/source-diversity-triage-note\.md/.test(candidateSourceChecklist) ||
  !/Common Owner Concentration Review/.test(candidateSourceChecklist) ||
  !/TechCrunch, Axios, one vendor, or one research feed/.test(updateRunChecklist) ||
  !/source-diversity-triage-note\.md/.test(candidateIntakeFormat) ||
  !/source-diversity-triage-note\.md/.test(candidatePriorityRubric) ||
  !/source-diversity-triage-note\.md/.test(candidateToNewsHandoff) ||
  !/source-diversity-triage-note\.md/.test(readme) ||
  !/Day 5[\s\S]*source-diversity-triage-note\.md/.test(optimizationDecisionIndex)
) {
  errors.push("Candidate gathering must include batch-level source-diversity triage for over-concentrated owner, source-family, and narrative-angle candidate sets.");
}

if (
  !/docs\/source-concentration-archive-review-note\.md/.test(readme) ||
  !/Source Concentration Archive Review Note/.test(sourceConcentrationArchiveReviewNote) ||
  !/Repeated Caveat Decisions/.test(sourceConcentrationArchiveReviewNote) ||
  !/official-release-boundary/.test(sourceConcentrationArchiveReviewNote) ||
  !/media-radar-boundary/.test(sourceConcentrationArchiveReviewNote) ||
  !/single-owner-balance/.test(sourceConcentrationArchiveReviewNote) ||
  !/proof-path-repeat/.test(sourceConcentrationArchiveReviewNote) ||
  !/archive-source-concentration/.test(sourceConcentrationArchiveReviewNote) ||
  !/source-concentration-archive-review-note\.md/.test(sourceDiversityTriageNote) ||
  !/source-concentration-archive-review-note\.md/.test(newsDataFormat) ||
  !/official or technical source concentration proves publication\/access\/status only/.test(newsDataFormat) ||
  !/Day 26[\s\S]*source-concentration-archive-review-note\.md[\s\S]*official\/technical concentration[\s\S]*media concentration[\s\S]*single-owner feeds/.test(
    optimizationDecisionIndex,
  ) ||
  !/Continue with Day 30/.test(optimizationDecisionIndex)
) {
  errors.push("Archive source-concentration reviews must turn repeated caveats into standing source-posture rules.");
}

if (
  !/docs\/monthly-continuity-snapshot\.md/.test(readme) ||
  !/Monthly Continuity Snapshot/.test(monthlyContinuitySnapshot) ||
  !/mostRepeatedCompanies/.test(monthlyContinuitySnapshot) ||
  !/mostRepeatedTopics/.test(monthlyContinuitySnapshot) ||
  !/unresolvedClaims/.test(monthlyContinuitySnapshot) ||
  !/resolvedChecks/.test(monthlyContinuitySnapshot) ||
  !/standingRuleCandidates/.test(monthlyContinuitySnapshot) ||
  !/publicContinuityHandoff/.test(monthlyContinuitySnapshot) ||
  !/candidateCards/.test(monthlyContinuitySnapshot) ||
  !/sourceFields/.test(monthlyContinuitySnapshot) ||
  !/publicStatus: ready \/ needs-current-edition \/ archive-only/.test(monthlyContinuitySnapshot) ||
  !/doNotPublish/.test(monthlyContinuitySnapshot) ||
  !/ready, needs-current-edition, archive-only, and do-not-publish/.test(monthlyContinuitySnapshot) ||
  !/not a new reporting surface/.test(monthlyContinuitySnapshot) ||
  !/Do not add fresh facts/.test(monthlyContinuitySnapshot) ||
  !/Count appearances from AI Watchtower archive fields/.test(monthlyContinuitySnapshot) ||
  !/docs\/company-continuity-review-note\.md/.test(monthlyContinuitySnapshot) ||
  !/docs\/topic-continuity-review-note\.md/.test(monthlyContinuitySnapshot) ||
  !/docs\/monthly-continuity-snapshot\.md/.test(newsDataFormat) ||
  !/most repeated companies, topics, unresolved claims, resolved checks, and standing-rule candidates/.test(
    newsDataFormat,
  ) ||
  !/publicContinuityHandoff/.test(newsDataFormat) ||
  !/Only `publicStatus: ready` cards may feed future public UI/.test(newsDataFormat) ||
  !/docs\/monthly-continuity-snapshot\.md/.test(updateRunChecklist) ||
  !/publicContinuityHandoff/.test(updateRunChecklist) ||
  !/ready cards from `archive-only` and `do-not-publish` patterns/.test(updateRunChecklist) ||
  !/Day 27[\s\S]*monthly-continuity-snapshot\.md[\s\S]*repeated companies[\s\S]*unresolved claims[\s\S]*resolved checks/.test(
    optimizationDecisionIndex,
  ) ||
  !/Continue with Day 30/.test(optimizationDecisionIndex)
) {
  errors.push("Monthly continuity snapshots must summarize repeated companies, topics, unresolved claims, and resolved checks without adding new source claims.");
}

if (
  !/Candidate To News Handoff Checklist/.test(candidateToNewsHandoff) ||
  !/Normal 08:00 \/ 17:00 Shortest Path/.test(candidateToNewsHandoff) ||
  !/must-read path/.test(candidateToNewsHandoff) ||
  !/conditional docs only at the branch point/.test(candidateToNewsHandoff) ||
  !/six-part fast-entry note/.test(candidateToNewsHandoff) ||
  !/source gate/.test(candidateToNewsHandoff) ||
  !/report-duplicate-candidates\.mjs/.test(candidateToNewsHandoff) ||
  !/six-part fast-entry note/.test(candidateToNewsHandoff) ||
  !/only when draftable candidates exceed available slots/.test(candidateToNewsHandoff) ||
  !/A small, clearly safe batch does not need a separate ranking pass/.test(candidateToNewsHandoff) ||
  !/Rebuild derived data/.test(candidateToNewsHandoff) ||
  !/Pre-Draft Gate/.test(candidateToNewsHandoff) ||
  !/Field Mapping/.test(candidateToNewsHandoff) ||
  !/Intake field/.test(candidateToNewsHandoff) ||
  !/`data\/news\.json` field/.test(candidateToNewsHandoff) ||
  !/sourceBackedFact/.test(candidateToNewsHandoff) ||
  !/aiRelevance/.test(candidateToNewsHandoff) ||
  !/proofBoundary/.test(candidateToNewsHandoff) ||
  !/nextIndependentCheck/.test(candidateToNewsHandoff) ||
  !/duplicateStatus/.test(candidateToNewsHandoff) ||
  !/copyrightPosture/.test(candidateToNewsHandoff) ||
  !/originalDependency/.test(candidateToNewsHandoff) ||
  !/source article text/.test(candidateToNewsHandoff) ||
  !/minimum source fact/.test(candidateToNewsHandoff) ||
  !/Copyright Safety Checks/.test(candidateToNewsHandoff) ||
  !/Stop Conditions/.test(candidateToNewsHandoff) ||
  !/candidate-to-news-handoff\.md/.test(candidateIntakeFormat) ||
  !/candidate-to-news-handoff\.md/.test(candidateSourceChecklist) ||
  !/candidate-to-news-handoff\.md/.test(readme) ||
  !/shortest candidate-to-news path/.test(updateRunChecklist) ||
  !/Normal News Update Must-Read Path/.test(updateRunChecklist) ||
  !/do not scan older optimization logs/.test(updateRunChecklist) ||
  !/Do not add a separate ranking pass when every surviving candidate fits the edition/.test(updateRunChecklist) ||
  !/six-part fast-entry note/.test(candidateSourceChecklist) ||
  !/not a per-candidate prerequisite for an ordinary run/.test(candidateSourceChecklist) ||
  !/Open conditional documents only when their trigger appears/.test(updateRunChecklist) ||
  !/普通 08:00 \/ 17:00 新闻更新必读路径/.test(readme) ||
  !/Day 18[\s\S]*Normal News Update Must-Read Path[\s\S]*candidate-to-news handoff[\s\S]*conditional/.test(
    optimizationDecisionIndex,
  )
) {
  errors.push("Candidate gathering must include a candidate-to-news handoff checklist that maps intake fields to data/news.json without duplicating source article text.");
}

if (
  !/Counter-Evidence Observable Outcome Guide/.test(counterEvidenceObservableGuide) ||
  !/Downgrade Or Narrow Decision/.test(counterEvidenceObservableGuide) ||
  !/break the story's central reading/.test(counterEvidenceObservableGuide) ||
  !/only reduce its scope/.test(counterEvidenceObservableGuide) ||
  !/core-break condition first/.test(counterEvidenceObservableGuide) ||
  !/When To Name An Observable Outcome/.test(counterEvidenceObservableGuide) ||
  !/When A Document Is Enough/.test(counterEvidenceObservableGuide) ||
  !/Mixed Claims/.test(counterEvidenceObservableGuide) ||
  !/Bad Shapes/.test(counterEvidenceObservableGuide) ||
  !/Stop Conditions/.test(counterEvidenceObservableGuide) ||
  !/adoption, deployment, safety, performance, cost, or policy implementation/.test(counterEvidenceObservableGuide) ||
  !/访问日志/.test(counterEvidenceObservableGuide) ||
  !/审批/.test(counterEvidenceObservableGuide) ||
  !/采用指标/.test(counterEvidenceObservableGuide) ||
  !/第三方复测/.test(counterEvidenceObservableGuide) ||
  !/交付/.test(counterEvidenceObservableGuide) ||
  !/政策文本/.test(counterEvidenceObservableGuide) ||
  !/filing/.test(counterEvidenceObservableGuide) ||
  !/docs\/counter-evidence-observable-guide\.md/.test(readme) ||
  !/docs\/counter-evidence-observable-guide\.md/.test(newsDataFormat) ||
  !/docs\/counter-evidence-observable-guide\.md/.test(editorialChecklist) ||
  !/docs\/counter-evidence-observable-guide\.md/.test(detailPageReviewGuide) ||
  !/docs\/counter-evidence-observable-guide\.md/.test(candidateToNewsHandoff) ||
  !/Day 25[\s\S]*counterEvidence[\s\S]*observable outcome/.test(optimizationDecisionIndex)
) {
  errors.push("Counter-evidence guidance must tell editors when downgrade signals need observable outcomes instead of another document.");
}

if (
  !/Counter-Evidence Downgrade Test/.test(detailPageReviewGuide) ||
  !/refute the central reading/.test(detailPageReviewGuide) ||
  !/only make it smaller/.test(detailPageReviewGuide) ||
  !/official denial, invalid legal basis, missing contract\/filing, failed replication, cancelled delivery/.test(
    detailPageReviewGuide,
  ) ||
  !/fewer users, regions, customers, tasks, features, dates, or deployment contexts/.test(detailPageReviewGuide) ||
  !/whether the result should `降级\/下调` the story or only `收窄\/限定` its scope/.test(newsDataFormat)
) {
  errors.push("Counter-evidence guidance must distinguish central downgrades from scope narrowing.");
}

if (
  !/Vendor Narrative Promotion Rule/.test(vendorNarrativePromotionRule) ||
  !/Promotion Gate/.test(vendorNarrativePromotionRule) ||
  !/Required First-Screen Shape/.test(vendorNarrativePromotionRule) ||
  !/first-screen card copy/.test(vendorNarrativePromotionRule) ||
  !/summary/.test(vendorNarrativePromotionRule) ||
  !/whyItMatters/.test(vendorNarrativePromotionRule) ||
  !/whyRanked/.test(vendorNarrativePromotionRule) ||
  !/topReason/.test(vendorNarrativePromotionRule) ||
  !/readerUse/.test(vendorNarrativePromotionRule) ||
  !/nextCheck/.test(vendorNarrativePromotionRule) ||
  !/sourceRole` is `厂商主张`/.test(vendorNarrativePromotionRule) ||
  !/evidenceQuality` is lower than 3/.test(vendorNarrativePromotionRule) ||
  !/nextCheck`, `evidenceThreshold`, `claimBoundary`, and `counterEvidence`/.test(vendorNarrativePromotionRule) ||
  !/Stop Conditions/.test(vendorNarrativePromotionRule) ||
  !/customer-side metric/.test(vendorNarrativePromotionRule) ||
  !/third-party benchmark/.test(vendorNarrativePromotionRule) ||
  !/customer-side deployment metrics|客户侧部署指标/.test(vendorNarrativePromotionRule) ||
  !/filing/.test(vendorNarrativePromotionRule) ||
  !/audit|审计/.test(vendorNarrativePromotionRule) ||
  !/vendor-narrative-promotion-rule\.md/.test(readme) ||
  !/vendor-narrative-promotion-rule\.md/.test(newsDataFormat) ||
  !/vendor-narrative-promotion-rule\.md/.test(editorialChecklist) ||
  !/vendor-narrative-promotion-rule\.md/.test(sourcePolicy) ||
  !/validatePromotedVendorNarrativeCard/.test(validateDataJs) ||
  !/promoted vendor narrative/.test(validateDataJs) ||
  !/first-screen card copy/.test(validateDataJs) ||
  !/Day 27[\s\S]*vendor-narrative-promotion-rule\.md/.test(optimizationDecisionIndex)
) {
  errors.push("Promoted vendor narratives must name independent proof in first-screen card copy and keep the rule linked from editorial docs.");
}

if (
  !/Detail Page Review Guide/.test(detailPageReviewGuide) ||
  !/When To Use It/.test(detailPageReviewGuide) ||
  !/Four-Block Review/.test(detailPageReviewGuide) ||
  !/Technical Claim Conversion/.test(detailPageReviewGuide) ||
  !/EvidenceThreshold Upgrade Examples/.test(detailPageReviewGuide) ||
  !/Source-Type Adjustments/.test(detailPageReviewGuide) ||
  !/DetailTrend Split Rule/.test(detailPageReviewGuide) ||
  !/Media Original Reminder/.test(detailPageReviewGuide) ||
  !/Mobile Readability Pass/.test(detailPageReviewGuide) ||
  !/Stop Conditions/.test(detailPageReviewGuide) ||
  !/fact, impact, boundary, and next check/.test(detailPageReviewGuide) ||
  !/`detailBody`/.test(detailPageReviewGuide) ||
  !/`detailTrend`/.test(detailPageReviewGuide) ||
  !/`sourceFacts`/.test(detailPageReviewGuide) ||
  !/`claimBoundary`/.test(detailPageReviewGuide) ||
  !/`nextCheck`/.test(detailPageReviewGuide) ||
  !/`evidenceThreshold`/.test(detailPageReviewGuide) ||
  !/Media signal[\s\S]*Official announcement[\s\S]*Confirmed organization change/.test(detailPageReviewGuide) ||
  !/Vendor claim[\s\S]*Customer-side metric[\s\S]*Independently verified deployment/.test(detailPageReviewGuide) ||
  !/Research preprint[\s\S]*independent replication[\s\S]*Replicated research result/.test(
    detailPageReviewGuide,
  ) ||
  !/Follow-Up Question Specificity/.test(detailPageReviewGuide) ||
  !/Source-Fact Label Test/.test(detailPageReviewGuide) ||
  !/Article Ending Rule/.test(detailPageReviewGuide) ||
  !/Question 1 asks whether the source-of-record artifact has appeared/.test(detailPageReviewGuide) ||
  !/Question 2 asks whether that artifact changes the editorial status/.test(detailPageReviewGuide) ||
  !/是否已有独立来源确认\[公司\]的核心事实/.test(detailPageReviewGuide) ||
  !/provenance` names the supported source fact/.test(detailPageReviewGuide) ||
  !/source owner \+ supported source fact \+ boundary/.test(newsDataFormat) ||
  !/final verification path should move from `claimBoundary` \/ `evidenceThreshold` \/ `counterEvidence` to one concrete `nextCheck`/.test(
    newsDataFormat,
  ) ||
  !/先做这一件/.test(detailPageReviewGuide) ||
  !/function validateDetailSourceFactLabel\(item, context\)/.test(validateDataJs) ||
  !/exact source fact the detail-page reference supports/.test(validateDataJs) ||
  !/source artifact, observable result, or status change/.test(newsDataFormat) ||
  !/function validateFollowUpQuestionSpecificity\(item, question, index, context\)/.test(validateDataJs) ||
  !/must name the concrete next artifact/.test(validateDataJs) ||
  !/media signal -> official announcement[\s\S]*vendor claim -> customer-side metric[\s\S]*research preprint -> peer review/.test(
    newsDataFormat,
  ) ||
  !/`counterEvidence`/.test(detailPageReviewGuide) ||
  !/`followUpQuestions`/.test(detailPageReviewGuide) ||
  !/`sourceReferences`/.test(detailPageReviewGuide) ||
  !/趋势 \+ 对读者怎么用 \+ 下一步要看什么/.test(detailPageReviewGuide) ||
  !/完整事实入口/.test(detailPageReviewGuide) ||
  !/30 秒速览[\s\S]*four-block proof path/.test(detailPageReviewGuide) ||
  !/Keep it to one core trend meaning/.test(newsDataFormat) ||
  !/function validateDetailTrendSplit\(item, context\)/.test(validateDataJs) ||
  !/detailTrend mixes trend meaning, reader action, and proof work/.test(validateDataJs) ||
  !/function validateDetailSentenceUniqueness\(item, context\)/.test(validateDataJs) ||
  !/repeats a detail-page sentence lead/.test(validateDataJs) ||
  !/repeated detail-page sentence leads/.test(newsDataFormat) ||
  !/Detail-page narrative fields reject repeated sentence leads/.test(editorialValidatorLimits) ||
  !/official file, customer metric, audit, benchmark, dataset, replication, contract, filing, regulator text, logs, deployment status, or third-party test/.test(
    detailPageReviewGuide,
  ) ||
  !/detail-page-review-guide\.md/.test(candidateToNewsHandoff) ||
  !/detail-page-review-guide\.md/.test(editorialChecklist) ||
  !/detail-page-review-guide\.md/.test(readme) ||
  !/Day 21[\s\S]*detail-page-review-guide\.md/.test(optimizationDecisionIndex)
) {
  errors.push("Detail-page review must convert technical claims into fact, impact, boundary, and next-check blocks before publication.");
}

if (
  !/Update Run Checklist/.test(updateRunChecklist) ||
  !/Run Header/.test(updateRunChecklist) ||
  !/Status Checklist/.test(updateRunChecklist) ||
  !/Source discovery/.test(updateRunChecklist) ||
  !/Candidate intake/.test(updateRunChecklist) ||
  !/Original-source search/.test(updateRunChecklist) ||
  !/Duplicate reporting/.test(updateRunChecklist) ||
  !/repeated-url/.test(updateRunChecklist) ||
  !/near-title-review/.test(updateRunChecklist) ||
  !/fresh-source-fact/.test(updateRunChecklist) ||
  !/manual-clear/.test(updateRunChecklist) ||
  !/Priority and mix/.test(updateRunChecklist) ||
  !/Drafting/.test(updateRunChecklist) ||
  !/Data validation/.test(updateRunChecklist) ||
  !/Site validation/.test(updateRunChecklist) ||
  !/Commit/.test(updateRunChecklist) ||
  !/Push/.test(updateRunChecklist) ||
  !/shortBatchReason/.test(updateRunChecklist) ||
  !/scratch template/.test(updateRunChecklist) ||
  !/originalSourceSearch/.test(updateRunChecklist) ||
  !/priorityReason/.test(updateRunChecklist) ||
  !/report-duplicate-candidates\.mjs/.test(updateRunChecklist) ||
  !/validate-data\.mjs/.test(updateRunChecklist) ||
  !/validate-site\.mjs/.test(updateRunChecklist) ||
  !/validate-pages\.mjs/.test(updateRunChecklist) ||
  !/blocked-dns/.test(updateRunChecklist) ||
  !/update-run-checklist\.md/.test(candidateIntakeFormat) ||
  !/update-run-checklist\.md/.test(candidateToNewsHandoff) ||
  !/update-run-checklist\.md/.test(readme) ||
  !/\| Day 7 \|[\s\S]*Intake Scratch Template/.test(optimizationDecisionIndex)
) {
  errors.push("News update workflow must include an intake scratch template plus an update-run checklist for discovery, intake, duplicate reporting, drafting, validation, commit, and push status.");
}

if (
  !/Partial Batch Publication Guide/.test(partialBatchPublicationGuide) ||
  !/When To Use It/.test(partialBatchPublicationGuide) ||
  !/Publish, Hold, Or Continue Searching/.test(partialBatchPublicationGuide) ||
  !/Minimum Publication Bar/.test(partialBatchPublicationGuide) ||
  !/Short Batch Reason/.test(partialBatchPublicationGuide) ||
  !/Compact Log Note/.test(partialBatchPublicationGuide) ||
  !/Stop Conditions/.test(partialBatchPublicationGuide) ||
  !/publish-partial-batch/.test(partialBatchPublicationGuide) ||
  !/continue-searching/.test(partialBatchPublicationGuide) ||
  !/hold-no-safe-batch/.test(partialBatchPublicationGuide) ||
  !/source, duplicate, proof-boundary, and copyright gates/i.test(partialBatchPublicationGuide) ||
  !/one or two reliable, non-duplicate, copyright-safe candidates/.test(partialBatchPublicationGuide) ||
  !/partial-batch-publication-guide\.md/.test(updateRunChecklist) ||
  !/partial-batch-publication-guide\.md/.test(candidateToNewsHandoff) ||
  !/partial-batch-publication-guide\.md/.test(newsDataFormat) ||
  !/partial-batch-publication-guide\.md/.test(readme) ||
  !/\| Day 12 \|[\s\S]*partial-batch-publication-guide\.md/.test(optimizationDecisionIndex)
) {
  errors.push("News update workflow must include partial-batch guidance for publishing or holding one- or two-item safe batches without padding.");
}

if (
  !/Current To History Publication Checklist/.test(currentToHistoryPublicationChecklist) ||
  !/Derived Data Publication Gate/.test(currentToHistoryPublicationChecklist) ||
  !/Mirror Fields/.test(currentToHistoryPublicationChecklist) ||
  !/Publication Steps/.test(currentToHistoryPublicationChecklist) ||
  !/Stop Conditions/.test(currentToHistoryPublicationChecklist) ||
  !/Compact Log Note/.test(currentToHistoryPublicationChecklist) ||
  !/data\/news\.json/.test(currentToHistoryPublicationChecklist) ||
  !/data\/news-history\.json/.test(currentToHistoryPublicationChecklist) ||
  !/data\/news-index\.json/.test(currentToHistoryPublicationChecklist) ||
  !/data\/news-today\.json/.test(currentToHistoryPublicationChecklist) ||
  !/build-derived-data\.mjs --check/.test(currentToHistoryPublicationChecklist) ||
  !/edition\.id/.test(currentToHistoryPublicationChecklist) ||
  !/readerFrame/.test(currentToHistoryPublicationChecklist) ||
  !/changeSummary/.test(currentToHistoryPublicationChecklist) ||
  !/sourceConcentration/.test(currentToHistoryPublicationChecklist) ||
  !/trendNotes/.test(currentToHistoryPublicationChecklist) ||
  !/topicContinuity/.test(currentToHistoryPublicationChecklist) ||
  !/topicGroups/.test(currentToHistoryPublicationChecklist) ||
  !/item count/.test(currentToHistoryPublicationChecklist) ||
  !/item order/.test(currentToHistoryPublicationChecklist) ||
  !/validate-data\.mjs/.test(currentToHistoryPublicationChecklist) ||
  !/Derived data/.test(updateRunChecklist) ||
  !/data\/news-index\.json/.test(updateRunChecklist) ||
  !/data\/news-today\.json/.test(updateRunChecklist) ||
  !/data\/trends\.json/.test(updateRunChecklist) ||
  !/build-derived-data\.mjs --check/.test(updateRunChecklist) ||
  !/新闻更新日志可复制状态块/.test(updateRunChecklist) ||
  !/derived-data rebuild gate/.test(candidateToNewsHandoff) ||
  !/新闻更新日志可复制状态块/.test(candidateToNewsHandoff) ||
  !/新闻更新日志可复制状态块/.test(currentToHistoryPublicationChecklist) ||
  !/data\/trends\.json/.test(currentToHistoryPublicationChecklist) ||
  !/Publication readiness/.test(currentToHistoryPublicationChecklist) ||
  !/current-to-history-publication-checklist\.md/.test(updateRunChecklist) ||
  !/current-to-history-publication-checklist\.md/.test(candidateToNewsHandoff) ||
  !/current-to-history-publication-checklist\.md/.test(newsDataFormat) ||
  !/current-to-history-publication-checklist\.md/.test(readme) ||
  !/Day 8[\s\S]*current-to-history-publication-checklist\.md/.test(optimizationDecisionIndex) ||
  !/Day 14[\s\S]*data\/news-index\.json[\s\S]*data\/news-today\.json/.test(optimizationDecisionIndex) ||
  !/Current-cycle Day 20[\s\S]*新闻更新日志可复制状态块[\s\S]*data\/trends\.json/.test(optimizationDecisionIndex)
) {
  errors.push("News publication workflow must mirror current/history, copy the status block, and rebuild/check news-index, news-today, and trends before validation.");
}

if (
  !/Archive Diff Summary Format/.test(archiveDiffSummaryFormat) ||
  !/When To Write It/.test(archiveDiffSummaryFormat) ||
  !/Comparison Scope/.test(archiveDiffSummaryFormat) ||
  !/Compact Shape/.test(archiveDiffSummaryFormat) ||
  !/Publication Steps/.test(archiveDiffSummaryFormat) ||
  !/Stop Conditions/.test(archiveDiffSummaryFormat) ||
  !/Compact Log Note/.test(archiveDiffSummaryFormat) ||
  !/08:00 -> 17:00 JST/.test(archiveDiffSummaryFormat) ||
  !/New signals/.test(archiveDiffSummaryFormat) ||
  !/Source posture/.test(archiveDiffSummaryFormat) ||
  !/Reader takeaway/.test(archiveDiffSummaryFormat) ||
  !/Correction-Only Decision/.test(archiveDiffSummaryFormat) ||
  !/Reader-facing story changed/.test(archiveDiffSummaryFormat) ||
  !/archive-diff: skipped-correction-only/.test(archiveDiffSummaryFormat) ||
  !/correction-only with no reader-facing story change/.test(updateRunChecklist) ||
  !/correction-only decision/.test(currentToHistoryPublicationChecklist) ||
  !/claim status, proof boundary, next check/.test(newsDataFormat) ||
  !/archive-diff: done/.test(archiveDiffSummaryFormat) ||
  !/data\/news-history\.json/.test(archiveDiffSummaryFormat) ||
  !/archive-diff-summary-format\.md/.test(updateRunChecklist) ||
  !/archive-diff-summary-format\.md/.test(currentToHistoryPublicationChecklist) ||
  !/archive-diff-summary-format\.md/.test(newsDataFormat) ||
  !/archive-diff-summary-format\.md/.test(readme)
) {
  errors.push("Archive workflow must include a compact same-day morning/evening diff format linked from publication, update, data, and README docs.");
}

if (
  !/Bad Data Rollback Note/.test(badDataRollbackNote) ||
  !/When To Roll Back/.test(badDataRollbackNote) ||
  !/Files To Inspect/.test(badDataRollbackNote) ||
  !/Rollback Shapes/.test(badDataRollbackNote) ||
  !/Restore Steps/.test(badDataRollbackNote) ||
  !/Validators To Rerun/.test(badDataRollbackNote) ||
  !/Compact Log Note/.test(badDataRollbackNote) ||
  !/Stop Conditions/.test(badDataRollbackNote) ||
  !/data\/news\.json/.test(badDataRollbackNote) ||
  !/data\/news-history\.json/.test(badDataRollbackNote) ||
  !/data\/sources\.json/.test(badDataRollbackNote) ||
  !/validate-data\.mjs/.test(badDataRollbackNote) ||
  !/validate-site\.mjs/.test(badDataRollbackNote) ||
  !/validate-pages\.mjs/.test(badDataRollbackNote) ||
  !/git diff --check/.test(badDataRollbackNote) ||
  !/bad-data-rollback-note\.md/.test(updateRunChecklist) ||
  !/bad-data-rollback-note\.md/.test(currentToHistoryPublicationChecklist) ||
  !/bad-data-rollback-note\.md/.test(newsDataFormat) ||
  !/bad-data-rollback-note\.md/.test(readme) ||
  !/Day 9[\s\S]*bad-data-rollback-note\.md/.test(optimizationDecisionIndex)
) {
  errors.push("News update workflow must include a bad-data rollback note naming files to inspect and validators to rerun before republishing.");
}

if (
  !/Remote Sync Log Convention/.test(remoteSyncLogConvention) ||
  !/Status Values/.test(remoteSyncLogConvention) ||
  !/Log Placement/.test(remoteSyncLogConvention) ||
  !/Pull Notes/.test(remoteSyncLogConvention) ||
  !/Push Notes/.test(remoteSyncLogConvention) ||
  !/Stop Conditions/.test(remoteSyncLogConvention) ||
  !/Minimum Log Wording/.test(remoteSyncLogConvention) ||
  !/Scoped Push-Held Rule/.test(remoteSyncLogConvention) ||
  !/push-held-unrelated-ahead/.test(remoteSyncLogConvention) ||
  !/git rev-list --left-right --count origin\/main\.\.\.HEAD/.test(remoteSyncLogConvention) ||
  !/blocked-dns/.test(remoteSyncLogConvention) ||
  !/blocked-auth/.test(remoteSyncLogConvention) ||
  !/blocked-conflict/.test(remoteSyncLogConvention) ||
  !/blocked-non-fast-forward/.test(remoteSyncLogConvention) ||
  !/not-attempted-with-reason/.test(remoteSyncLogConvention) ||
  !/git pull --ff-only origin main/.test(remoteSyncLogConvention) ||
  !/git push origin main/.test(remoteSyncLogConvention) ||
  !/remote-sync-log-convention\.md/.test(updateRunChecklist) ||
  !/pushScopeAudit/.test(updateRunChecklist) ||
  !/Push scope audit/.test(updateRunChecklist) ||
  !/push-held-unrelated-ahead/.test(updateRunChecklist) ||
  !/remote-sync-log-convention\.md/.test(badDataRollbackNote) ||
  !/remote-sync-log-convention\.md/.test(readme) ||
  !/Day 10[\s\S]*remote-sync-log-convention\.md/.test(optimizationDecisionIndex)
) {
  errors.push("Remote sync failures must use a shared optimization-log convention for pull and push status.");
}

if (
  !/Failure Status Wording Guide/.test(failureStatusWordingGuide) ||
  !/Compact Shape/.test(failureStatusWordingGuide) ||
  !/Status Values By Stage/.test(failureStatusWordingGuide) ||
  !/Pull/.test(failureStatusWordingGuide) ||
  !/Validation/.test(failureStatusWordingGuide) ||
  !/Commit/.test(failureStatusWordingGuide) ||
  !/Push/.test(failureStatusWordingGuide) ||
  !/Publication/.test(failureStatusWordingGuide) ||
  !/blocked-validation/.test(failureStatusWordingGuide) ||
  !/blocked-derived-data/.test(failureStatusWordingGuide) ||
  !/blocked-archive-drift/.test(failureStatusWordingGuide) ||
  !/blocked-source-boundary/.test(failureStatusWordingGuide) ||
  !/blocked-short-batch/.test(failureStatusWordingGuide) ||
  !/not-attempted-with-reason/.test(failureStatusWordingGuide) ||
  !/failure-status-wording-guide\.md/.test(updateRunChecklist) ||
  !/failure-status-wording-guide\.md/.test(candidateToNewsHandoff) ||
  !/failure-status-wording-guide\.md/.test(remoteSyncLogConvention) ||
  !/failure-status-wording-guide\.md/.test(readme) ||
  !/Day 16[\s\S]*failure-status-wording-guide\.md/.test(optimizationDecisionIndex)
) {
  errors.push("Optimization and news logs must use a compact failure-status wording guide for pull, validation, commit, push, and publication blockers.");
}

if (
  !/Source Label Stewardship/.test(sourcePolicy) ||
  !/merge \/ rename \/ clarify rule/.test(sourcePolicy) ||
  !/distinct source role, trust level, feed cadence, or source-of-record responsibility/.test(sourcePolicy) ||
  !/Merge under an existing label/.test(sourcePolicy) ||
  !/Rename a label/.test(sourcePolicy) ||
  !/Clarify `sources\[\]\.notes`/.test(sourcePolicy) ||
  !/Source label stewardship/.test(newsDataFormat) ||
  !/merge \/ rename \/ clarify rule/.test(newsDataFormat) ||
  !/docs\/source-policy\.md/.test(candidateSourceChecklist) ||
  !/source-label stewardship rule/.test(candidateSourceChecklist) ||
  !/Source label review/.test(updateRunChecklist) ||
  !/create-separate-label/.test(updateRunChecklist) ||
  !/merge-under-existing-label/.test(updateRunChecklist) ||
  !/rename-misleading-label/.test(updateRunChecklist) ||
  !/clarify-source-notes/.test(updateRunChecklist)
) {
  errors.push("Source registry growth must use a merge, rename, or clarify rule so labels stay precise without multiplying near-duplicate entries.");
}

if (
  !/Commit And Push Message Wording/.test(remoteSyncLogConvention) ||
  !/【新闻更新】/.test(remoteSyncLogConvention) ||
  !/【网站优化】/.test(remoteSyncLogConvention) ||
  !/【VisionHub网站风格优化】/.test(remoteSyncLogConvention) ||
  !/网站可见变化/.test(remoteSyncLogConvention) ||
  !/outranks/.test(remoteSyncLogConvention) ||
  !/【新闻更新】/.test(updateRunChecklist) ||
  !/网站可见变化/.test(updateRunChecklist) ||
  !/【VisionHub网站风格优化】/.test(optimizationPlan) ||
  !/priority over `【网站优化】`/.test(optimizationPlan) ||
  !/网站可见变化/.test(optimizationPlan) ||
  !/【VisionHub网站风格优化】/.test(readme) ||
  !/优先于普通 `【网站优化】`/.test(readme) ||
  !/网站可见变化/.test(readme) ||
  !/【新闻更新】/.test(automationHealthCheck) ||
  !/【网站优化】/.test(automationHealthCheck) ||
  !/【VisionHub网站风格优化】/.test(automationHealthCheck) ||
  !/outranks `【网站优化】`/.test(automationHealthCheck)
) {
  errors.push("Commit and push wording must clearly label news updates, ordinary site optimization, VisionHub-style UI work, and visible website changes.");
}

if (
  !/Original Source Replacement Guide/.test(originalSourceReplacementGuide) ||
  !/Replacement Rule/.test(originalSourceReplacementGuide) ||
  !/Must Replace Before Drafting/.test(originalSourceReplacementGuide) ||
  !/Media Can Remain Central/.test(originalSourceReplacementGuide) ||
  !/Replacement Search Order/.test(originalSourceReplacementGuide) ||
  !/Source-Of-Record Decision/.test(originalSourceReplacementGuide) ||
  !/Product launch, model access, pricing, policy/.test(originalSourceReplacementGuide) ||
  !/Funding, acquisition, listing, board change/.test(originalSourceReplacementGuide) ||
  !/Capability, benchmark, dataset, safety result/.test(originalSourceReplacementGuide) ||
  !/Adoption, deployment, ROI, customer outcome/.test(originalSourceReplacementGuide) ||
  !/chosen source of record adds a new accountable fact/.test(originalSourceReplacementGuide) ||
  !/official pages for product\/policy changes/.test(candidateSourceChecklist) ||
  !/source-of-record fact/.test(updateRunChecklist) ||
  !/hold-original-source-needed/.test(originalSourceReplacementGuide) ||
  !/originalDependency: "must-read"/.test(originalSourceReplacementGuide) ||
  !/official announcement, filing, paper, regulator text/.test(originalSourceReplacementGuide) ||
  !/customer-side/.test(originalSourceReplacementGuide) ||
  !/copyrightPosture/.test(originalSourceReplacementGuide) ||
  !/original-source-replacement-guide\.md/.test(candidateSourceChecklist) ||
  !/original-source-replacement-guide\.md/.test(candidateIntakeFormat) ||
  !/original-source-replacement-guide\.md/.test(candidateToNewsHandoff) ||
  !/original-source-replacement-guide\.md/.test(readme) ||
  !/Day 4[\s\S]*original-source-replacement-guide\.md/.test(optimizationDecisionIndex)
) {
  errors.push("Candidate gathering must include guidance for replacing media reports with official, filing, paper, regulator, or customer-side originals before drafting.");
}

if (
  !/report-duplicate-candidates\.mjs/.test(candidateSourceChecklist) ||
  !/repeated-url/.test(candidateSourceChecklist) ||
  !/near-title-review/.test(candidateSourceChecklist) ||
  !/fresh-source-fact/.test(candidateSourceChecklist) ||
  !/manual-clear/.test(candidateSourceChecklist) ||
  !/Triage Queue/.test(candidateSourceChecklist) ||
  !/same page was materially updated/.test(candidateSourceChecklist) ||
  !/report-duplicate-candidates\.mjs/.test(editorialChecklist) ||
  !/Duplicate Candidate Report/.test(duplicateCandidateReportJs) ||
  !/Review actions: repeated-url usually rejects/.test(duplicateCandidateReportJs) ||
  !/Triage Queue/.test(duplicateCandidateReportJs) ||
  !/getTriageDecision/.test(duplicateCandidateReportJs) ||
  !/continue-source-gate/.test(duplicateCandidateReportJs) ||
  !/reject-repeated-source-fact/.test(duplicateCandidateReportJs) ||
  !/hold-duplicate-review/.test(duplicateCandidateReportJs) ||
  !/Candidate sourceBackedFact/.test(duplicateCandidateReportJs) ||
  !/hold-duplicate-review until the exact source-backed fact is compared/.test(duplicateCandidateReportJs) ||
  !/getTitleSimilarity/.test(duplicateCandidateReportJs) ||
  !/data\/news-history\.json/.test(duplicateCandidateReportJs) ||
  !/process\.exit\(report\.sourceMatches\.length \|\| report\.titleMatches\.length \? 1 : 0\)/.test(
    duplicateCandidateReportJs,
  ) ||
  !/Day 25[\s\S]*report-duplicate-candidates\.mjs/.test(optimizationDecisionIndex)
) {
  errors.push("Candidate gathering must include a duplicate-candidate report for repeated URLs and near-matching titles before drafting.");
}

if (
  !/class="news-card-body"/.test(appJs) ||
  !/\.news-card\s*\{[^}]*display:\s*flex;[^}]*gap:\s*16px;/s.test(styles) ||
  !/\.news-card-body\s*\{[^}]*display:\s*grid;[^}]*gap:\s*12px;/s.test(styles) ||
  !/\.news-card footer\s*\{[^}]*border-top:\s*1px solid var\(--line\);/s.test(styles) ||
  !/@media \(max-width: 620px\)\s*\{[\s\S]*?\.news-card\s*\{[^}]*gap:\s*14px;[^}]*padding:\s*20px;/s.test(styles)
) {
  errors.push("Homepage news cards must keep deliberate desktop and mobile visual rhythm.");
}

if (
  !/\.simplified-detail-grid/.test(styles) ||
  !/\.detail-scan-briefing/.test(styles) ||
  !/\.source-verification-list/.test(styles) ||
  !/\.detail-editor-details/.test(styles) ||
  !/\.detail-source-reminder/.test(styles) ||
  !/\.source-button/.test(styles)
) {
  errors.push("News detail pages must keep a simplified mobile-first hierarchy with source and editor details at the end.");
}

if (
  !/at least 10 qualified current-news items/.test(sourcePolicy) ||
  !/Daily TOP3 is not the first three items of a single capture run/.test(sourcePolicy) ||
  !/at least 10 current-news items/.test(candidatePriorityRubric) ||
  !/Homepage `今日 TOP3` is a daily ranking/.test(newsDataFormat)
) {
  errors.push("News gathering rules must target 10+ qualified items per run and define TOP3 as a same-day ranking, not the latest batch first three items.");
}
if (
  !/2026-10-11 through 2026-11-09/.test(optimizationPlan) ||
  !/Mobile First-Screen Relief/.test(optimizationPlan) ||
  !/TOP3 Visual Briefing/.test(optimizationPlan) ||
  !/Detail-Page Article Consistency/.test(optimizationPlan) ||
  !/Publishing Path And Remote Sync/.test(optimizationPlan) ||
  !/Reader-Visible Continuity And Next Cycle/.test(optimizationPlan) ||
  !/local-ahead, blocked DNS, approval-required push/.test(optimizationPlan) ||
  !/create the next 30-day plan/.test(optimizationPlan) ||
  !/Do not stop daily optimization/.test(optimizationPlan)
) {
  errors.push("Optimization plan must cover the next month and continue by creating the following month plan.");
}

if (
  !/中文母语/.test(productPrinciples) ||
  !/手机阅读原则/.test(productPrinciples) ||
  !/轻松/.test(productPrinciples)
) {
  errors.push("Product principles must preserve the Chinese-reader intelligence companion purpose and mobile reading guidance.");
}

if (!/docs\/product-principles\.md/.test(optimizationPlan)) {
  errors.push("Optimization plan must reference the product principles before future planning work.");
}

if (
  !/原文中文版替代品/.test(copyrightSafety) ||
  !/媒体来源/.test(copyrightSafety) ||
  !/关键事实提取/.test(copyrightSafety) ||
  !/仍需要点原始来源/.test(copyrightSafety) ||
  !/禁止抓取付费墙或登录墙标题以外内容/.test(copyrightSafety) ||
  !/不得把整篇文章翻译或逐段改写成中文长文/.test(copyrightSafety) ||
  !/originalDependency/.test(copyrightSafety) ||
  !/must-read/.test(copyrightSafety) ||
  !/原文引用上限/.test(copyrightSafety) ||
  !/图片与图表规则/.test(copyrightSafety) ||
  !/sourceReliability/.test(copyrightSafety) ||
  !/claimStatus/.test(copyrightSafety) ||
  !/删除与更正规则/.test(copyrightSafety) ||
  !/商业化前复查/.test(copyrightSafety)
) {
  errors.push("Copyright safety rules must preserve paywall, AI-rewrite, original-dependency, quotation, image, source-status, takedown, and commercialization boundaries.");
}

if (
  !/docs\/copyright-safety\.md/.test(optimizationPlan) ||
  !/Preserve the balance: make AI news understandable/.test(optimizationPlan) ||
  !/copyright, source, duplicate, or vendor-claim boundaries/.test(optimizationPlan) ||
  !/candidate workflow, or future optimization plans/.test(optimizationPlan)
) {
  errors.push("Optimization plan must prioritize copyright safety before further content expansion.");
}

if (
  !/docs\/homepage-edition-preflight\.md/.test(readme) ||
  !/Homepage Edition Preflight/.test(homepageEditionPreflight) ||
  !/targetReaderQuestion/.test(homepageEditionPreflight) ||
  !/top3ReaderUse/.test(homepageEditionPreflight) ||
  !/sourceMixBoundary/.test(homepageEditionPreflight) ||
  !/mobileScanPath/.test(homepageEditionPreflight) ||
  !/proofBoundary/.test(homepageEditionPreflight) ||
  !/archiveMirror/.test(homepageEditionPreflight) ||
  !/1 to 3 minutes/.test(homepageEditionPreflight) ||
  !/sourceRisk/.test(homepageEditionPreflight) ||
  !/overreadBoundary/.test(homepageEditionPreflight) ||
  !/sourceConcentration/.test(homepageEditionPreflight) ||
  !/docs\/homepage-edition-preflight\.md/.test(editorialChecklist) ||
  !/docs\/homepage-edition-preflight\.md/.test(updateRunChecklist) ||
  !/docs\/homepage-edition-preflight\.md/.test(candidateToNewsHandoff) ||
  !/Day 0[\s\S]*homepage-edition-preflight\.md/.test(optimizationDecisionIndex)
) {
  errors.push("Homepage edition preflight must stay linked and preserve reader question, TOP3 use, source-boundary, mobile scan, proof-boundary, and archive-mirror checks.");
}

if (
  !/docs\/visionhub-briefing-scorecard\.md/.test(readme) ||
  !/VisionHub Briefing Scorecard/.test(visionhubBriefingScorecard) ||
  !/fiveSecondUnderstanding/.test(visionhubBriefingScorecard) ||
  !/top3ReaderUse/.test(visionhubBriefingScorecard) ||
  !/sourceBoundaryVisible/.test(visionhubBriefingScorecard) ||
  !/originalSourceDependency/.test(visionhubBriefingScorecard) ||
  !/mobileBurden/.test(visionhubBriefingScorecard) ||
  !/continuityUse/.test(visionhubBriefingScorecard) ||
  !/visualAidPurpose/.test(visionhubBriefingScorecard) ||
  !/Runtime Guard/.test(visionhubBriefingScorecard) ||
  !/live homepage contract/.test(visionhubBriefingScorecard) ||
  !/docs\/homepage-edition-preflight\.md/.test(visionhubBriefingScorecard) ||
  !/docs\/detail-page-review-guide\.md/.test(visionhubBriefingScorecard) ||
  !/Day 0[\s\S]*visionhub-briefing-scorecard\.md/.test(optimizationDecisionIndex)
) {
  errors.push("VisionHub briefing scorecard must stay linked and preserve first-screen, TOP3, source-boundary, mobile, continuity, and visual-aid checks.");
}

if (
  !/docs\/local-preview-qa\.md/.test(readme) ||
  !/docs\/github-pages-readiness\.md/.test(readme) ||
  !/390px/.test(localPreviewQa) ||
  !/768px/.test(localPreviewQa) ||
  !/1280px/.test(localPreviewQa) ||
  !/今日 TOP3/.test(localPreviewQa) ||
  !/全部 AI 新闻/.test(localPreviewQa) ||
  !/公司标签/.test(localPreviewQa) ||
  !/data\/news\.json/.test(localPreviewQa) ||
  !/data\/news-history\.json/.test(localPreviewQa) ||
  !/Lightweight Static Fallback/.test(localPreviewQa) ||
  !/index\.html[\s\S]*news-detail\.html[\s\S]*all-news\.html[\s\S]*tags\.html[\s\S]*archive\.html[\s\S]*404\.html/.test(
    localPreviewQa,
  ) ||
  !/balanced static shells/.test(localPreviewQa) ||
  !/skip link/.test(localPreviewQa) ||
  !/reduced motion/.test(localPreviewQa) ||
  (!/GitHub Pages/.test(localPreviewQa) && !/Publish Readiness/.test(localPreviewQa))
) {
  errors.push("Local preview QA docs must cover core viewports, reader paths, loading failures, accessibility, and publishing readiness.");
}

if (
  !/const pageChecks = \[/.test(validatePagesJs) ||
  !/"index\.html"/.test(validatePagesJs) ||
  !/"news-detail\.html"/.test(validatePagesJs) ||
  !/"all-news\.html"/.test(validatePagesJs) ||
  !/"tags\.html"/.test(validatePagesJs) ||
  !/"archive\.html"/.test(validatePagesJs) ||
  !/"404\.html"/.test(validatePagesJs) ||
  !/checkBalancedTags/.test(validatePagesJs) ||
  !/width=device-width, initial-scale=1/.test(validatePagesJs) ||
  !/must not use root-absolute asset links/.test(validatePagesJs) ||
  !/detailShell/.test(validatePagesJs) ||
  !/historyList/.test(validatePagesJs) ||
  !/tagResults/.test(validatePagesJs) ||
  !/archiveEditionGrid/.test(validatePagesJs)
) {
  errors.push("Page validation must cover the static homepage/detail/history/tag/archive/404 shells and mobile-ready reader anchors.");
}

if (
  !/GitHub Pages 发布兼容清单/.test(githubPagesReadiness) ||
  !/根绝对路径/.test(githubPagesReadiness) ||
  !/\.\/all-news\.html/.test(githubPagesReadiness) ||
  !/\.\/archive\.html/.test(githubPagesReadiness) ||
  !/\.\/data\/news\.json/.test(githubPagesReadiness) ||
  !/404 恢复路径/.test(githubPagesReadiness) ||
  !/scripts\/validate-pages\.mjs/.test(githubPagesReadiness) ||
  !/GitHub Pages 发布兼容：`docs\/github-pages-readiness\.md`/.test(readme) ||
  !/docs\/github-pages-readiness\.md/.test(contributing) ||
  !/页面未找到后的站内恢复入口/.test(notFoundHtml)
) {
  errors.push("GitHub Pages readiness docs and 404 recovery links must stay discoverable and project-site safe.");
}

if (
  !/docs\/monthly-optimization-summary\.md/.test(readme) ||
  !/月度优化总结/.test(monthlyOptimizationSummary) ||
  !/2026-10-11 至 2026-11-09/.test(monthlyOptimizationSummary) ||
  !/已改善的方向/.test(monthlyOptimizationSummary) ||
  !/仍然薄弱的地方/.test(monthlyOptimizationSummary) ||
  !/下一步优先级/.test(monthlyOptimizationSummary) ||
  !/今日 TOP3/.test(monthlyOptimizationSummary) ||
  !/blocked-dns/.test(monthlyOptimizationSummary) ||
  !/人工事实判断/.test(monthlyOptimizationSummary) ||
  !/避免重复劳动/.test(monthlyOptimizationSummary) ||
  !/Day 0 至 Day 29/.test(monthlyOptimizationSummary) ||
  !/下一次有用任务是 Day 30/.test(monthlyOptimizationSummary) ||
  !/中文读者理解成本/.test(monthlyOptimizationSummary) ||
  !/vendor-narrative-promotion-rule\.md/.test(monthlyOptimizationSummary) ||
  !/stronger、weaker、repeated 或 resolved/.test(monthlyOptimizationSummary) ||
  !/媒体 must-read/.test(monthlyOptimizationSummary) ||
  !/本地 `main` 已领先 `origin\/main`/.test(monthlyOptimizationSummary)
) {
  errors.push("Monthly optimization summary must stay discoverable and cover improvements, weaknesses, and next priorities.");
}

if (
  !/docs\/optimization-log-archive-guide\.md/.test(readme) ||
  !/Optimization Log Archive Guide/.test(optimizationLogArchiveGuide) ||
  !/Archive Decision/.test(optimizationLogArchiveGuide) ||
  !/Archive File Shape/.test(optimizationLogArchiveGuide) ||
  !/Live Log After Archiving/.test(optimizationLogArchiveGuide) ||
  !/Archive Steps/.test(optimizationLogArchiveGuide) ||
  !/Stop Conditions/.test(optimizationLogArchiveGuide) ||
  !/Compact Log Note/.test(optimizationLogArchiveGuide) ||
  !/calendar quarter/.test(optimizationLogArchiveGuide) ||
  !/120 recent run entries/.test(optimizationLogArchiveGuide) ||
  !/docs\/optimization-decision-index\.md/.test(optimizationLogArchiveGuide) ||
  !/Optimization-log archive: rule-added/.test(optimizationLogArchiveGuide) ||
  !/Day 13[\s\S]*optimization-log-archive-guide\.md/.test(optimizationDecisionIndex)
) {
  errors.push("Optimization log growth must have a quarterly archive decision guide linked from README and the decision index.");
}

if (
  !/docs\/optimization-decision-index\.md/.test(readme) ||
  !/Recent Decision Index/.test(optimizationDecisionIndex) ||
  !/2026-08-10 through 2026-09-08/.test(optimizationDecisionIndex) ||
  !/Phase 5, Validation, QA, And Next Cycle/.test(optimizationDecisionIndex) ||
  !/Previous Day 27[\s\S]*vendor-narrative-promotion-rule\.md/.test(optimizationDecisionIndex) ||
  !/Previous Day 28[\s\S]*vendor-narrative-promotion-rule\.md[\s\S]*guard/.test(optimizationDecisionIndex) ||
  !/Previous Day 29[\s\S]*monthly-optimization-summary\.md/.test(optimizationDecisionIndex) ||
  !/Previous Day 30[\s\S]*optimization-plan\.md/.test(optimizationDecisionIndex) ||
  !/Day 0[\s\S]*homepage-edition-preflight\.md/.test(optimizationDecisionIndex) ||
  !/Day 1[\s\S]*readerFrame\.mobile/.test(optimizationDecisionIndex) ||
  !/Day 2[\s\S]*briefing\.summary[\s\S]*deepBriefing\.overview/.test(optimizationDecisionIndex) ||
  !/Day 3[\s\S]*coverageMix/.test(optimizationDecisionIndex) ||
  !/Day 4[\s\S]*categories\[\]\.description/.test(optimizationDecisionIndex) ||
  !/Day 5[\s\S]*editorialInterpretation/.test(optimizationDecisionIndex) ||
  !/Day 6[\s\S]*Omitted planned topics/.test(optimizationDecisionIndex) ||
  !/\| Day 7 \|[\s\S]*Intake Scratch Template/.test(optimizationDecisionIndex) ||
  !/Day 8[\s\S]*repeated-url[\s\S]*near-title-review[\s\S]*fresh-source-fact/.test(optimizationDecisionIndex) ||
  !/Day 9[\s\S]*source-of-record[\s\S]*official pages[\s\S]*filings or regulator records[\s\S]*research artifacts/.test(
    optimizationDecisionIndex,
  ) ||
  !/Day 10[\s\S]*data\/sources\.json[\s\S]*Chinese editor-facing source-role language/.test(optimizationDecisionIndex) ||
  !/Day 11[\s\S]*Common Owner Concentration Review[\s\S]*TechCrunch[\s\S]*Axios[\s\S]*one vendor[\s\S]*one research feed/.test(
    optimizationDecisionIndex,
  ) ||
  !/\| Day 12 \|[\s\S]*held-candidate-review-note\.md[\s\S]*holdUntilJst[\s\S]*freshnessLimit/.test(
    optimizationDecisionIndex,
  ) ||
  !/Day 13[\s\S]*candidate-source-checklist\.md[\s\S]*candidate-intake-format\.md[\s\S]*candidate-to-news-handoff\.md/.test(
    optimizationDecisionIndex,
  ) ||
  !/Day 14[\s\S]*four-block fact, impact, boundary, and next-check briefing[\s\S]*30-second summary/.test(
    optimizationDecisionIndex,
  ) ||
  !/Day 15[\s\S]*detailTrend[\s\S]*readerUse[\s\S]*evidenceThreshold/.test(optimizationDecisionIndex) ||
  !/Day 16[\s\S]*media-backed detail pages[\s\S]*完整事实入口/.test(optimizationDecisionIndex) ||
  !/Day 17[\s\S]*evidenceThreshold[\s\S]*media signal[\s\S]*vendor claim[\s\S]*research preprint/.test(
    optimizationDecisionIndex,
  ) ||
  !/Day 18[\s\S]*followUpQuestions[\s\S]*source artifacts[\s\S]*observable checks/.test(
    optimizationDecisionIndex,
  ) ||
  !/Day 19[\s\S]*counterEvidence[\s\S]*downgrade[\s\S]*narrow/.test(
    optimizationDecisionIndex,
  ) ||
  !/Day 20[\s\S]*provenance[\s\S]*exact source fact/.test(optimizationDecisionIndex) ||
  !/Day 24[\s\S]*historical background[\s\S]*current homepage batch/.test(optimizationDecisionIndex) ||
  !/Day 29[\s\S]*monthly-optimization-summary\.md[\s\S]*VisionHub-style weaknesses/.test(
    optimizationDecisionIndex,
  ) ||
  !/Continue with Day 30/.test(optimizationDecisionIndex) ||
  !/docs\/optimization-log\.md/.test(optimizationDecisionIndex) ||
  !/avoid duplicate work/.test(optimizationDecisionIndex)
) {
  errors.push("Optimization decision index must stay discoverable and summarize recent completed plan days, commit anchors, and the next useful task.");
}

if (
  !/docs\/editorial-validator-limits\.md/.test(readme) ||
  !/Editorial Validator Limits/.test(editorialValidatorLimits) ||
  !/False-Positive Review Rules/.test(editorialValidatorLimits) ||
  !/Intentional Limits/.test(editorialValidatorLimits) ||
  !/Freshness and duplicate checks/.test(editorialValidatorLimits) ||
  !/Source concentration checks/.test(editorialValidatorLimits) ||
  !/Vendor-claim checks/.test(editorialValidatorLimits) ||
  !/Promoted-item briefing checks/.test(editorialValidatorLimits) ||
  !/Chinese readability and mobile length checks/.test(editorialValidatorLimits) ||
  !/Day 18 Detail-Page Readability Guard Review/.test(editorialValidatorLimits) ||
  !/Source-reference labels/.test(editorialValidatorLimits) ||
  !/Current Guard Review \(2026-10-08\)/.test(editorialValidatorLimits) ||
  !/Expected false positives/.test(editorialValidatorLimits) ||
  !/Human-review gaps/.test(editorialValidatorLimits) ||
  !/When To Change A Validator/.test(editorialValidatorLimits) ||
  !/freshSourceFact/.test(editorialValidatorLimits) ||
  !/sourceConcentration/.test(editorialValidatorLimits) ||
  !/厂商主张/.test(editorialValidatorLimits) ||
  !/visionhubAudiencePattern/.test(editorialValidatorLimits) ||
  !/Repeated detail-page sentence-lead checks/.test(editorialValidatorLimits) ||
  !/A compact paragraph can contain several short clauses/.test(editorialValidatorLimits) ||
  !/Validators cannot judge whether a visible line break, scroll distance, jump-navigation row, or section pause feels calm at 390px and 768px/.test(editorialValidatorLimits) ||
  !/copyright substitution risk/.test(editorialValidatorLimits) ||
  !/320 Chinese characters/.test(editorialValidatorLimits) ||
  !/docs\/source-policy\.md/.test(editorialValidatorLimits) ||
  !/docs\/copyright-safety\.md/.test(editorialValidatorLimits)
) {
  errors.push("Editorial validator limits doc must stay discoverable and cover false positives, intentional limits, and when to change validators.");
}

if (
  !/id="deepSourceFrame"/.test(html) ||
  !/function renderSourceFrame/.test(appJs) ||
  !/sourceFrame\.sourceFacts/.test(appJs) ||
  !/sourceFrame\.editorialJudgment/.test(appJs) ||
  !/sourceFrame\.unknowns/.test(appJs) ||
  !/本期证据读法/.test(appJs) ||
  !/公开发布可确认“已发布”，媒体报道只确认“据报道”；两者都不等于“已独立验证”/.test(appJs) ||
  !/\.source-frame-cue/.test(styles) ||
  !/\.deep-source-frame/.test(styles)
) {
  errors.push("Homepage deep briefing must distinguish publication, reported, and independently verified evidence before its facts, judgment, and unknowns frame.");
}

if (
  !/id="readerFrame"/.test(html) ||
  !/const readerFrame = document\.querySelector\("#readerFrame"\);/.test(appJs) ||
  !/function renderReaderFrame/.test(appJs) ||
  !/edition\??\.readerFrame/.test(appJs) ||
  !/mobile-reader-frame/.test(appJs) ||
  !/\.reader-frame/.test(styles) ||
  !/readerFrame\.mobile/.test(validateDataJs) ||
  !/readerFrame.*mobile/.test(newsDataFormat) ||
  !/readerFrame/.test(validateDataJs) ||
  !/readerFrame/.test(newsDataFormat)
) {
  errors.push("Homepage feed metadata must render and validate the edition reader frame.");
}

if (
  !/id="editionChange"/.test(html) ||
  !/const editionChange = document\.querySelector\("#editionChange"\);/.test(appJs) ||
  !/function renderEditionChange/.test(appJs) ||
  !/edition\??\.changeSummary/.test(appJs) ||
  !/本期新鲜事实/.test(appJs) ||
  !/重复背景/.test(appJs) ||
  !/\.edition-change/.test(styles) ||
  !/changeSummary/.test(validateDataJs) ||
  !/changeSummary/.test(newsDataFormat)
) {
  errors.push("Homepage feed metadata must render and validate what changed since the last batch.");
}

if (
  !/id="overreadBoundary"/.test(html) ||
  !/id="boundaryDigest"/.test(html) ||
  !/class="editor-boundary-details"/.test(html) ||
  !/const boundaryDigest = document\.querySelector\("#boundaryDigest"\);/.test(appJs) ||
  !/function renderBoundaryDigest/.test(appJs) ||
  !/function renderFirstScanTrustCue/.test(appJs) ||
  !/首屏信任速记/.test(appJs) ||
  !/完整运行与编辑记录/.test(appJs) ||
  !/阅读边界速览/.test(appJs) ||
  !/const overreadBoundary = document\.querySelector\("#overreadBoundary"\);/.test(appJs) ||
  !/function renderOverreadBoundary/.test(appJs) ||
  !/edition\??\.overreadBoundary/.test(appJs) ||
  !/overreadBoundary/.test(validateDataJs) ||
  !/overread boundary/.test(newsDataFormat) ||
  !/不要把本期读成全市场结论/.test(newsJson) ||
  !/先看信任速记，完整记录可展开/.test(html) ||
  !/\.first-scan-trust/.test(styles) ||
  !/\.boundary-digest/.test(styles) ||
  !/\.editor-boundary-details/.test(styles) ||
  !/\.overread-boundary/.test(styles)
) {
  errors.push("Homepage feed metadata must lead with a compact reading-boundary digest and tuck full overread notes into complete boundary records.");
}

if (
  !/id="continuityBrief"/.test(html) ||
  !/const continuityBrief = document\.querySelector\("#continuityBrief"\);/.test(appJs) ||
  !/function updateContinuityBrief/.test(appJs) ||
  !/function getTopicContinuityReaderUse/.test(appJs) ||
  !/function getCompanyContinuityReaderUse/.test(appJs) ||
  !/function getContinuityArchiveLink/.test(appJs) ||
  !/continuity-reader-use/.test(appJs) ||
  !/continuity-archive-link/.test(appJs) ||
  !/回看公司历史背景/.test(appJs) ||
  !/回看全部历史背景/.test(appJs) ||
  !/topicContinuity[\s\S]*companyContinuity/.test(appJs) ||
  !/\.continuity-brief-grid/.test(styles) ||
  !/\.continuity-reader-use/.test(styles) ||
  !/\.continuity-archive-link/.test(styles) ||
  !/public continuity brief derives from `topicContinuity` and `companyContinuity` only/.test(newsDataFormat) ||
  !/Topic cards should expose a compact reader-use cue/.test(newsDataFormat) ||
  !/Company cards should also expose a compact reader-use cue/.test(newsDataFormat) ||
  !/clearly labelled historical-background route/.test(newsDataFormat) ||
  !/existing company tag only where available/.test(homepageEditionPreflight) ||
  !/Reader-Useful Topic Signals/.test(topicContinuityReviewNote) ||
  !/publicContinuityBrief/.test(homepageEditionPreflight)
) {
  errors.push("Day 19 public continuity brief must render from existing topic/company continuity fields and keep its docs/guard anchors.");
}

if (
  !/谁该关心/.test(detailJs) ||
  !/item\.whoShouldCare/.test(detailJs) ||
  !/function validateWhoShouldCare/.test(validateDataJs) ||
  !/whoShouldCare/.test(newsDataFormat)
) {
  errors.push("Promoted news items must name who should care before explaining reader use.");
}

if (
  !/operationalStatus/.test(appJs) ||
  !/editorialInterpretation/.test(appJs) ||
  !/运行：/.test(appJs) ||
  !/编辑：/.test(appJs) ||
  /newsMeta\.textContent = `\$\{data\.statusLabel \|\| "数据状态"\} · \$\{updatedAt\} · \$\{editionParts\.join\(" · "\)\} · \$\{data\.editorNote \|\| ""\}`/.test(
    appJs,
  ) ||
  !/validateEditionMetadataReadability/.test(validateDataJs) ||
  !/validateHomepageCaveatCopyAudit/.test(validateDataJs) ||
  !/validateShortBatchEditorialNote/.test(validateDataJs) ||
  !/readerFrame[\s\S]*sourceRisk[\s\S]*trendNotes/.test(validateDataJs) ||
  !/homepage caveat-copy duplication/.test(newsDataFormat) ||
  !/short-batch note/.test(newsDataFormat) ||
  !/少于 10 条是质量门槛结果/.test(newsDataFormat) ||
  !/keep each metadata field responsible for one job/.test(validateDataJs) ||
  !/operationalStatus/.test(validateDataJs) ||
  !/editorialInterpretation/.test(validateDataJs) ||
  !/operationalStatus/.test(newsDataFormat) ||
  !/editorialInterpretation/.test(newsDataFormat) ||
  !/Metadata readability/.test(newsDataFormat)
) {
  errors.push("Homepage edition metadata must split short scope note, operational status, editorial interpretation, and concise non-repeating copy.");
}

if (
  !/id="sourceRisk"/.test(html) ||
  !/const sourceRisk = document\.querySelector\("#sourceRisk"\);/.test(appJs) ||
  !/function renderSourceRisk/.test(appJs) ||
  !/edition\??\.sourceRisk/.test(appJs) ||
  !/sourceRisk/.test(validateDataJs) ||
  !/\.source-risk/.test(styles) ||
  !/sourceRisk/.test(newsDataFormat)
) {
  errors.push("Homepage feed metadata must render and validate compact source-concentration risk notes.");
}

if (
  !/id="trendNotes"/.test(html) ||
  !/const trendNotes = document\.querySelector\("#trendNotes"\);/.test(appJs) ||
  !/function renderTrendNotes/.test(appJs) ||
  !/edition\??\.trendNotes/.test(appJs) ||
  !/function validateTrendNotes/.test(validateDataJs) ||
  !/\.trend-notes/.test(styles) ||
  !/trendNotes/.test(newsDataFormat) ||
  !/跨期趋势提示/.test(html)
) {
  errors.push("Homepage feed metadata must render and validate cross-edition trend notes.");
}

if (
  !/id="companyContinuity"/.test(html) ||
  !/const companyContinuity = document\.querySelector\("#companyContinuity"\);/.test(appJs) ||
  !/function renderCompanyContinuity/.test(appJs) ||
  !/edition\??\.companyContinuity/.test(appJs) ||
  !/function validateCompanyContinuity/.test(validateDataJs) ||
  !/\.company-continuity/.test(styles) ||
  !/companyContinuity/.test(newsDataFormat) ||
  !/公司连续观察/.test(html) ||
  !/companyContinuity/.test(newsJson)
) {
  errors.push("Homepage feed metadata must render and validate recurring company continuity notes.");
}

if (
  !/docs\/company-continuity-review-note\.md/.test(readme) ||
  !/Company Continuity Review Note/.test(companyContinuityReviewNote) ||
  !/stronger[\s\S]*weaker[\s\S]*repeated[\s\S]*resolved/.test(companyContinuityReviewNote) ||
  !/continuityStatus: stronger \/ weaker \/ repeated \/ resolved/.test(companyContinuityReviewNote) ||
  !/Repetition is not evidence strength/.test(companyContinuityReviewNote) ||
  !/Reader-Useful Company Signals/.test(companyContinuityReviewNote) ||
  !/Safety or regulatory check[\s\S]*Product or model check[\s\S]*Adoption evidence check[\s\S]*Research evidence check[\s\S]*Archive background only/.test(
    companyContinuityReviewNote,
  ) ||
  !/companyContinuity/.test(companyContinuityReviewNote) ||
  !/docs\/company-continuity-review-note\.md/.test(newsDataFormat) ||
  !/stronger, weaker, repeated, or resolved/.test(newsDataFormat) ||
  !/safety\/regulatory check, product\/model check, adoption-evidence check, research-evidence check, or archive-background note/.test(
    newsDataFormat,
  ) ||
  !/docs\/company-continuity-review-note\.md/.test(currentToHistoryPublicationChecklist) ||
  !/Day 21[\s\S]*company-continuity-review-note\.md[\s\S]*stronger[\s\S]*weaker[\s\S]*repeated[\s\S]*resolved/.test(
    optimizationDecisionIndex,
  ) ||
  !/Continue with Day 30/.test(optimizationDecisionIndex)
) {
  errors.push("Company continuity review must classify recurring-company signals before public continuity copy is written.");
}

if (
  !/id="topicContinuity"/.test(html) ||
  !/const topicContinuity = document\.querySelector\("#topicContinuity"\);/.test(appJs) ||
  !/function renderTopicContinuity/.test(appJs) ||
  !/edition\??\.topicContinuity/.test(appJs) ||
  !/function validateTopicContinuity/.test(validateDataJs) ||
  !/\.topic-continuity/.test(styles) ||
  !/topicContinuity/.test(newsDataFormat) ||
  !/主题连续观察/.test(html) ||
  !/topicContinuity/.test(newsJson)
) {
  errors.push("Homepage feed metadata must render and validate recurring topic continuity notes.");
}

if (
  !/docs\/topic-continuity-review-note\.md/.test(readme) ||
  !/Topic Continuity Review Note/.test(topicContinuityReviewNote) ||
  !/stronger[\s\S]*weaker[\s\S]*repeated/.test(topicContinuityReviewNote) ||
  !/continuityStatus: stronger \/ weaker \/ repeated \/ resolved/.test(topicContinuityReviewNote) ||
  !/Repetition is not evidence strength/.test(topicContinuityReviewNote) ||
  !/媒体多次报道已经证明/.test(topicContinuityReviewNote) ||
  !/topicContinuity/.test(topicContinuityReviewNote) ||
  !/docs\/topic-continuity-review-note\.md/.test(newsDataFormat) ||
  !/stronger, weaker, repeated, or resolved/.test(newsDataFormat) ||
  !/resolved-check archive entry/.test(topicContinuityReviewNote) ||
  !/several media reports/.test(newsDataFormat) ||
  !/repeated media coverage as stronger evidence/.test(validateDataJs) ||
  !/docs\/topic-continuity-review-note\.md/.test(currentToHistoryPublicationChecklist) ||
  !/Day 22[\s\S]*topic-continuity-review-note\.md[\s\S]*stronger[\s\S]*weaker[\s\S]*repeated/.test(
    optimizationDecisionIndex,
  ) ||
  !/Continue with Day 30/.test(optimizationDecisionIndex)
) {
  errors.push("Topic continuity review must prevent repeated media coverage from being written as stronger trend evidence.");
}

if (
  !/docs\/next-check-retirement-note\.md/.test(readme) ||
  !/Next Check Retirement Note/.test(nextCheckRetirementNote) ||
  !/Public Display Rule/.test(nextCheckRetirementNote) ||
  !/已回答后仍需看/.test(nextCheckRetirementNote) ||
  !/function getContinuityProofLabel/.test(appJs) ||
  !/function getCompanyContinuityStatus/.test(appJs) ||
  !/已回答旧问题/.test(appJs) ||
  !/resolved\/retired-check archive entry/.test(newsDataFormat) ||
  !/compact first-line status must say `已回答旧问题`/.test(newsDataFormat) ||
  !/resolved\/retired 旧问题在卡片首行标明“已回答旧问题”/.test(homepageEditionPreflight) ||
  !/resolved-check label/.test(currentToHistoryPublicationChecklist) ||
  !/retire-resolved[\s\S]*retire-replaced[\s\S]*retire-downgraded[\s\S]*keep-open/.test(
    nextCheckRetirementNote,
  ) ||
  !/later official[\s\S]*filing[\s\S]*audit[\s\S]*metric[\s\S]*third-party evidence/.test(
    optimizationDecisionIndex,
  ) ||
  !/docs\/next-check-retirement-note\.md/.test(newsDataFormat) ||
  !/retire-resolved[\s\S]*retire-replaced[\s\S]*retire-downgraded[\s\S]*keep-open/.test(newsDataFormat) ||
  !/docs\/next-check-retirement-note\.md/.test(detailPageReviewGuide) ||
  !/docs\/next-check-retirement-note\.md/.test(currentToHistoryPublicationChecklist) ||
  !/Day 25[\s\S]*next-check-retirement-note\.md[\s\S]*retire-resolved[\s\S]*retire-replaced[\s\S]*retire-downgraded[\s\S]*keep-open/.test(
    optimizationDecisionIndex,
  ) ||
  !/Continue with Day 30/.test(optimizationDecisionIndex)
) {
  errors.push("Next-check retirement review must retire stale nextCheck questions when later source-of-record evidence answers them.");
}

if (
  !/id="sourceFamilies"/.test(html) ||
  !/const sourceFamilies = document\.querySelector\("#sourceFamilies"\);/.test(appJs) ||
  !/edition\??\.sourceFamilies/.test(appJs) ||
  !/\.source-families/.test(styles)
) {
  errors.push("Homepage feed metadata must render edition source-family framing.");
}

if (
  !/id="topicGroups"/.test(html) ||
  !/const topicGroups = document\.querySelector\("#topicGroups"\);/.test(appJs) ||
  !/const plannedTopicGroups = \[/.test(appJs) ||
  !/edition\??\.topicGroups/.test(appJs) ||
  !/function isActionOrientedSignalUse/.test(validateDataJs) ||
  !/id: "agent"/.test(appJs) ||
  !/id: "model"/.test(appJs) ||
  !/id: "enterprise"/.test(appJs) ||
  !/id: "policy"/.test(appJs) ||
  !/id: "infrastructure"/.test(appJs) ||
  !/id: "developer-tooling"/.test(appJs) ||
  !/本期未捕捉/.test(appJs) ||
  !/whyNow/.test(appJs) ||
  !/omissionType/.test(appJs) ||
  !/emptyReason/.test(appJs) ||
  !/omissionBoundary/.test(appJs) ||
  !/promotionThreshold/.test(appJs) ||
  !/fallback/.test(appJs) ||
  !/归档或标签页/.test(appJs) ||
  !/为什么现在看/.test(appJs) ||
  !/无新来源事实/.test(appJs) ||
  !/未入选原因/.test(appJs) ||
  !/不要误读为/.test(appJs) ||
  !/入选门槛/.test(appJs) ||
  !/替代阅读/.test(appJs) ||
  !/class="empty-topic"/.test(appJs) ||
  !/\.topic-groups/.test(styles) ||
  !/\.topic-groups span b/.test(styles) ||
  !/\.topic-groups span\.empty-topic/.test(styles) ||
  !/\.topic-groups span em/.test(styles) ||
  !/explicit omission status/.test(newsDataFormat) ||
  !/Omitted-topic `fallback` copy should point readers to the archive, tag page, historical context, or current already-selected related topics as background only/.test(newsDataFormat) ||
  !/omittedTopicFallback/.test(homepageEditionPreflight) ||
  !/categoryRouteDecision/.test(homepageEditionPreflight) ||
  !/Category route decision: done/.test(homepageEditionPreflight) ||
  !/targetReaderQuestion/.test(newsDataFormat) ||
  !/labels, order, and descriptions as reader-routing copy/.test(newsDataFormat) ||
  !/collapse that first reading path into `coverageMix`/.test(newsDataFormat) ||
  !/action-oriented coverage labels and topic meanings/.test(newsDataFormat) ||
  !/coverageMix tiny-bucket merging/.test(newsDataFormat) ||
  !/coverageMixShape/.test(homepageEditionPreflight) ||
  !/category's visible items/.test(newsDataFormat) ||
  !/stale anchors from another category/.test(newsDataFormat) ||
  !/function isActionOrientedCoverageLabel/.test(validateDataJs) ||
  !/function validateCoverageMixShape/.test(validateDataJs)
) {
  errors.push("Homepage feed metadata must render action-oriented edition topic grouping, why-now summaries, and omission boundaries for the planned topic vocabulary.");
}

if (!/AI Watchtower 不追求把所有官方更新铺满首页/.test(html) || !/范式变化/.test(html)) {
  errors.push("Homepage must explain the narrative-first editorial selection logic.");
}

if (
  !/selectionScore/.test(appJs) ||
  !/function renderSelectionScore/.test(appJs) ||
  !/编辑评分 \$\{score\.total\}\/25/.test(appJs) ||
  !/\.selection-score/.test(styles)
) {
  errors.push("Homepage must render editorial selection scores for impact, novelty, narrative strength, evidence quality, and reader utility.");
}

if (
  !/const incidentBriefingSections = \[/.test(validateDataJs) ||
  !/function validateIncidentBriefingReadiness/.test(validateDataJs) ||
  !/data\/news\.json promoted item/.test(validateDataJs) ||
  !/data\/news-history\.json latest promoted item/.test(validateDataJs)
) {
  errors.push("Data validation must confirm every promoted item can support an incident briefing.");
}

if (
  !/function normalizeSourceKey\(item\)/.test(validateDataJs) ||
  !/function normalizeTitleKey\(item\)/.test(validateDataJs) ||
  !/function getTitleSimilarity\(firstTitleKey, secondTitleKey\)/.test(validateDataJs) ||
  !/function validateSimilarTitles\(items, context\)/.test(validateDataJs) ||
  !/similar titles/.test(validateDataJs) ||
  !/validateSimilarTitles\(newsFeed\.items, "data\/news\.json"\)/.test(validateDataJs) ||
  !/validateSimilarTitles\(allHistoryItems, "data\/news-history\.json"\)/.test(validateDataJs)
) {
  errors.push("Data validation must reject repeated source URLs and near-duplicate titles before publishing.");
}

if (
  !/stale current items/.test(newsDataFormat) ||
  !/repeated current-vs-history coverage/.test(newsDataFormat) ||
  !/function validateCurrentItemFreshness\(items, editionDate\)/.test(validateDataJs) ||
  !/function validateCurrentItemsAgainstOlderHistory\(currentItems, historicalEditions\)/.test(validateDataJs) ||
  !/maxCurrentItemAgeDays/.test(validateDataJs)
) {
  errors.push("Data validation must reject stale current items and repeated current-vs-history coverage.");
}

if (!/fetchJson\("\.\/data\/news-history\.json"\)/.test(detailJs) || !/function findHistoryContext/.test(detailJs)) {
  errors.push("News detail page must fall back to the historical intelligence file for archived items.");
}

if (
  !/来源与核验边界/.test(detailJs) ||
  !/来源能支持/.test(detailJs) ||
  !/尚不能证明/.test(detailJs) ||
  !/确认门槛/.test(detailJs) ||
  !/降级信号/.test(detailJs) ||
  !/\.source-verification-list/.test(styles)
) {
  errors.push("News detail pages must separate source-supported facts, editorial interpretation, and unknown boundaries.");
}

if (!/function sortNewsItems/.test(appJs) || !/news = sortNewsItems\(data\.items\)/.test(appJs)) {
  errors.push("Homepage news items must be sorted newest first before rendering.");
}

if (
  !/let dailyTopStoryIds = new Set\(\);/.test(appJs) ||
  !/async function loadNewsHistory/.test(appJs) ||
  !/function getDailyTopStories/.test(appJs) ||
  !/dailyTopStoryIds = new Set\(dailyTopItems\.map/.test(appJs) ||
  !/visibleNews = scopedNews\.filter\(\(item\) => !dailyTopStoryIds\.has\(item\.id\)\)/.test(appJs) ||
  !/function getFeedContext\(item\)/.test(appJs) ||
  !/class="feed-context"/.test(appJs) ||
  !/compact-feed-card/.test(appJs) ||
  /compact-feed-card[\s\S]*<span class="category">/.test(appJs) ||
  /compact-feed-card[\s\S]*class="feed-trust"/.test(appJs) ||
  !/当天 TOP3 已覆盖当前新闻流/.test(appJs) ||
  !/\.feed-context/.test(styles) ||
  /<p class="rank-note"><strong>为什么值得看<\/strong>/.test(appJs)
) {
  errors.push("Homepage feed must use same-day TOP3 ranking, avoid duplicating daily TOP3, and keep non-TOP3 feed cards concise.");
}
if (!/function sortHistoryEditions/.test(allNewsJs) || !/function sortHistoryItems/.test(allNewsJs)) {
  errors.push("All-news page must sort editions and items newest first before rendering.");
}

if (
  !/id="historyControls"/.test(allNewsHtml) ||
  !/id="historyCategoryFilters"/.test(allNewsHtml) ||
  !/id="historySort"/.test(allNewsHtml) ||
  !/id="historyResultNote"/.test(allNewsHtml) ||
  !/function getHistoryCategories\(history\)/.test(allNewsJs) ||
  !/function getFilteredHistoryItems\(history\)/.test(allNewsJs) ||
  !/function sortHistoryFlatItems\(items, sortOrder = "newest"\)/.test(allNewsJs) ||
  !/selectedSort = historySort\.value === "oldest" \? "oldest" : "newest";/.test(allNewsJs) ||
  !/本页只显示题目，点击进入对应期次的站内解读/.test(allNewsJs) ||
  !/\.history-controls/.test(styles) ||
  !/\.history-filter-tabs button\.active/.test(styles) ||
  !/class="history-title-list flat"/.test(allNewsJs) ||
  !/class="history-title-item"/.test(allNewsJs) ||
  !/class="history-title-meta"/.test(allNewsJs) ||
  !/\.history-title-list\.flat/.test(styles) ||
  !/\.history-title-item/.test(styles) ||
  /<section class="history-edition"/.test(allNewsJs) ||
  /<p><strong>发生了什么<\/strong>/.test(allNewsJs)
) {
  errors.push("All-news history must support category filtering, sort switching, an editorial result note, and flat compact title-only rows.");
}

if (
  !/function getEditionBatchStatus\(edition, latestEdition\)/.test(allNewsJs) ||
  !/当前首页批次/.test(allNewsJs) ||
  !/历史背景/.test(allNewsJs) ||
  !/class="batch-status \$\{escapeHtml\(item\.batchStatus\.tone\)\}"/.test(allNewsJs) ||
  !/\.history-title-meta \.batch-status\.archived/.test(styles)
) {
  errors.push("All-news title rows must distinguish the latest capture batch from archived batches without large batch panels.");
}

if (
  !/const selectedEditionKey = new URLSearchParams\(window\.location\.search\)\.get\("edition"\)/.test(allNewsJs) ||
  !/getEditionKey\(edition\) === selectedEditionKey/.test(allNewsJs) ||
  !/已定位期次/.test(allNewsJs) ||
  !/查看全部期次/.test(allNewsJs) ||
  !/all-news\.html\?edition=\$\{encodeURIComponent\(getEditionKey\(edition\)\)\}/.test(archiveJs) ||
  !/只看本期题目/.test(archiveJs) ||
  !/只看本期题目[\s\S]*查看全部期次/.test(localPreviewQa)
) {
  errors.push("Archive reader paths must open the selected edition's title list and provide a clear return to all editions.");
}


if (
  !/Leadership and capital shock/.test(sourcePolicy) ||
  !/AI-adjacent business events/.test(sourcePolicy) ||
  !/AI-adjacent Event Examples/.test(sourcePolicy) ||
  !/Capital or financing/.test(sourcePolicy) ||
  !/Compute and data-center buildout/.test(sourcePolicy) ||
  !/Leadership and strategy/.test(sourcePolicy) ||
  !/Infrastructure providers/.test(sourcePolicy) ||
  !/Hold or skip when/.test(sourcePolicy) ||
  !/what AI capability or constraint changed/.test(sourcePolicy) ||
  !/Jensen Huang/.test(sourcePolicy) ||
  !/Elon Musk\/xAI\/SpaceX/.test(sourcePolicy) ||
  !/immediate independent-evidence path/.test(sourcePolicy)
) {
  errors.push("Source policy must include concrete promote/hold examples for AI-adjacent capital, compute, leadership, and infrastructure events.");
}

if (
  !/Chinese replacement for a media article/.test(sourcePolicy) ||
  !/minimum necessary fact/.test(sourcePolicy) ||
  !/docs\/copyright-safety\.md/.test(sourcePolicy)
) {
  errors.push("Source policy must reference copyright safety and require minimum-fact media handling.");
}

if (
  !/docs\/copyright-safety\.md/.test(newsDataFormat) ||
  !/minimum-fact summary/.test(newsDataFormat) ||
  !/not a rewritten version of the source article/.test(newsDataFormat) ||
  !/originalDependency/.test(newsDataFormat) ||
  !/sourceType/.test(newsDataFormat) ||
  !/sourceReliability/.test(newsDataFormat) ||
  !/claimStatus/.test(newsDataFormat) ||
  !/summary/.test(newsDataFormat) ||
  !/whyItMatters/.test(newsDataFormat)
) {
  errors.push("News data format must keep source facts short and reserve detail fields for original interpretation, original dependency, and structured claim status.");
}

if (!/aria-label="\$\{escapeHtml\(`\$\{sourceName\}（在新窗口打开）`\)\}"/.test(detailJs)) {
  errors.push("News detail source links must announce that they open in a new window.");
}

if (
  !/deepBriefing must include source references\./.test(validateDataJs) ||
  !/function validateDeepBriefingReference/.test(validateDataJs) ||
  !/<a href="\$\{escapeHtml\(reference\.url\)\}" target="_blank" rel="noopener noreferrer" aria-label="\$\{escapeHtml\(`\$\{reference\.label\}（在新窗口打开）`\)\}">/.test(
    appJs,
  )
) {
  errors.push("Homepage deep briefing references must validate source URLs and announce new-window behavior.");
}

if (
  !/<time datetime="\$\{escapeHtml\(item\.publishedAt\)\}">\$\{escapeHtml\(item\.time\)\}<\/time>/.test(
    appJs,
  )
) {
  errors.push("Rendered news timestamps must expose publishedAt through the time datetime attribute.");
}

if (
  !/setFiltersDisabled\(true\);[\s\S]*renderFeedMessage\("loading"/.test(appJs) ||
  !/setFiltersDisabled\(false\);\s*renderNews\(currentFilter\);/.test(appJs)
) {
  errors.push("News filters must stay disabled until the data has loaded successfully.");
}

if (
  !/renderFeedMessage\("error",\s*"新闻数据暂时无法读取。",\s*true\)/.test(appJs) ||
  !/class="feed-retry"[\s\S]*重新加载/.test(appJs) ||
  !/querySelector\("\.feed-retry"\)\?\.addEventListener\("click", loadNews\)/.test(appJs) ||
  !/结构化数据文件暂时没有下载成功/.test(appJs) ||
  !/href="\.\/all-news\.html"[\s\S]*href="\.\/data\/news\.json"[\s\S]*href="\.\/archive\.html"/.test(appJs) ||
  !/\.feed-state-actions/.test(styles)
) {
  errors.push("News loading errors must provide a working retry button and informative fallback links.");
}

if (
  !/function renderHistoryLoadError\(\)/.test(allNewsJs) ||
  !/结构化归档文件未能下载成功/.test(allNewsJs) ||
  !/href="\.\/data\/news-index\.json"[\s\S]*href="\.\/index\.html"[\s\S]*href="\.\/archive\.html"/.test(allNewsJs) ||
  !/historyList\.querySelector\("\.feed-retry"\)\?\.addEventListener\("click", loadHistory\)/.test(allNewsJs)
) {
  errors.push("All-news loading errors must distinguish data-fetch failure from empty history and offer retry/fallback paths.");
}

if (!/main section\[id\]\s*\{[^}]*scroll-margin-top:/s.test(styles)) {
  errors.push("Anchored homepage sections must clear the sticky header.");
}

if (!/@media \(prefers-reduced-motion: reduce\)\s*\{[\s\S]*?scroll-behavior:\s*auto;/s.test(styles)) {
  errors.push("Site styles must disable smooth scrolling when reduced motion is preferred.");
}

const definedCssProperties = new Set(
  Array.from(styles.matchAll(/(--[a-z0-9-]+)\s*:/gi), (match) => match[1]),
);
const referencedCssProperties = new Set(
  Array.from(styles.matchAll(/var\((--[a-z0-9-]+)/gi), (match) => match[1]),
);

for (const property of referencedCssProperties) {
  if (!definedCssProperties.has(property)) {
    errors.push(`styles.css references undefined custom property ${property}.`);
  }
}

const retiredCssSelectors = [
  ".batch-explainer",
  ".history-card",
  ".history-edition",
  ".history-edition-header",
  ".history-edition-badges",
  ".detail-header",
  ".empty-state",
  ".sr-only",
  ".news-card .impact-note",
  ".news-card .rank-note",
  ".news-card .reader-use",
  ".news-card .next-check",
  ".news-card .follow-up-questions",
  ".news-card .evidence-threshold",
  ".news-card .claim-boundary",
  ".news-card .counter-evidence",
  ".news-card .verification-status",
  ".news-card .source-role",
  ".news-card .source-note",
];

for (const selector of retiredCssSelectors) {
  if (styles.includes(selector)) {
    errors.push(`styles.css still contains retired selector ${selector}.`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(
  `Validated site metadata, ${localReferenceCount} local references, and static page link targets.`,
);
