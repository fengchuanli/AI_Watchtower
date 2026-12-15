let news = [];
let newsCategories = [];
let currentFilter = "all";
let dailyTopStoryIds = new Set();

const newsGrid = document.querySelector("#newsGrid");
const filterButtons = document.querySelectorAll("[data-filter]");
const latestCapture = document.querySelector("#latestCapture");
const newsMeta = document.querySelector("#newsMeta");
const readerFrame = document.querySelector("#readerFrame");
const editionChange = document.querySelector("#editionChange");
const boundaryDigest = document.querySelector("#boundaryDigest");
const overreadBoundary = document.querySelector("#overreadBoundary");
const coverageMix = document.querySelector("#coverageMix");
const sourceRisk = document.querySelector("#sourceRisk");
const trendNotes = document.querySelector("#trendNotes");
const topicContinuity = document.querySelector("#topicContinuity");
const companyContinuity = document.querySelector("#companyContinuity");
const sourceFamilies = document.querySelector("#sourceFamilies");
const topicGroups = document.querySelector("#topicGroups");
const categoryMeta = document.querySelector("#categoryMeta");
const briefingLabel = document.querySelector("#briefingLabel");
const briefingHeadline = document.querySelector("#briefingHeadline");
const briefingSummary = document.querySelector("#briefingSummary");
const briefingCta = document.querySelector("#briefingCta");
const briefingWatchPoints = document.querySelector("#briefingWatchPoints");
const heroTop3Cta = document.querySelector("#heroTop3Cta");
const topStories = document.querySelector("#topStories");
const top3Heading = document.querySelector("#top3Heading");
const top3Summary = document.querySelector("#top3Summary");
const top3FollowupTitle = document.querySelector("#top3FollowupTitle");
const top3FollowupCopy = document.querySelector("#top3FollowupCopy");
const heroSignalCount = document.querySelector("#heroSignalCount");
const heroSourceCount = document.querySelector("#heroSourceCount");
const deepKicker = document.querySelector("#deepKicker");
const deepDate = document.querySelector("#deepDate");
const deepTitle = document.querySelector("#deepTitle");
const deepSubtitle = document.querySelector("#deepSubtitle");
const deepOverview = document.querySelector("#deepOverview");
const deepMetrics = document.querySelector("#deepMetrics");
const deepSourceFrame = document.querySelector("#deepSourceFrame");
const deepTimeline = document.querySelector("#deepTimeline");
const deepSections = document.querySelector("#deepSections");
const deepActions = document.querySelector("#deepActions");
const deepLimits = document.querySelector("#deepLimits");
const continuityBrief = document.querySelector("#continuityBrief");
const deepReferences = document.querySelector("#deepReferences");
const todayKeyText = document.querySelector("#todayKeyText");
const todayKeyLink = document.querySelector("#todayKeyLink");
const categoryHighlights = document.querySelector("#categoryHighlights");
const archiveEditionCount = document.querySelector("#archiveEditionCount");
const archiveItemCount = document.querySelector("#archiveItemCount");
const archiveUpdatedAt = document.querySelector("#archiveUpdatedAt");
const highlightCategories = [
  { id: "model", label: "模型" },
  { id: "product", label: "产品" },
  { id: "research", label: "研究" },
  { id: "policy", label: "政策" },
];
const plannedTopicGroups = [
  {
    id: "agent",
    label: "Agent",
    whyNow: "Agent 正从演示走向权限、验收和失败接管问题，需要持续区分真实工作流和概念展示。",
    omissionType: "无新来源事实",
    emptyReason: "本期未捕捉到足够清楚的 Agent 工作流信号；概念演示不足以单独进入 TOP3。",
    omissionBoundary: "这不是说 Agent 不重要，而是本期缺少新的上线、客户使用或安全事件来源事实。",
    promotionThreshold: "需要可核对的上线、客户使用、安全事件或工程变更，且能说明对读者的实际影响。",
    fallback: "可先看归档或标签页里的 Agent、开发者工具条目，只作背景脉络，不当作当前新变化。",
  },
  {
    id: "model",
    label: "模型路线",
    whyNow: "模型变化会影响价格、上下文、部署边界和能力预期，但必须等待官方或评测证据。",
    omissionType: "无新来源事实",
    emptyReason: "本期没有新的模型路线入选；历史模型消息不重复当作今日新增。",
    omissionBoundary: "这不是说模型路线不重要，而是本期没有新的官方发布、研究原文或可复核评测事实。",
    promotionThreshold: "需要官方发布、研究原文或可复核评测支持新的能力、价格、上下文或部署边界。",
    fallback: "可先看归档或标签页里的模型发布、评测条目，用来补背景，避免把旧信号当作新变化。",
  },
  {
    id: "enterprise",
    label: "企业工作流",
    whyNow: "企业 AI 正进入采购、权限、审计和员工流程，读者需要先看清部署证据而非案例叙事。",
    omissionType: "无新来源事实",
    emptyReason: "本期没有新的企业工作流信号达到站内解读门槛。",
    omissionBoundary: "这不是说企业工作流不重要，而是本期缺少新的客户部署、范围、权限或治理控制来源事实。",
    promotionThreshold: "需要明确客户、工作流、部署范围或治理控制，而不是泛化的厂商案例叙事。",
    fallback: "可先看本期已入选的企业、产品或开发者工具条目，再到归档核对采购、权限和治理背景。",
  },
  {
    id: "policy",
    label: "政策监管",
    whyNow: "AI 治理变化会改变企业合规、采购和发布节奏，但正式文件应优先于媒体场景。",
    omissionType: "无新来源事实",
    emptyReason: "本期未捕捉到可核对的正式政策变化；媒体场景不等同于新规则落地。",
    omissionBoundary: "这不是说政策监管不重要，而是本期缺少正式文件、监管公告或公司承诺来支撑政策更新。",
    promotionThreshold: "需要政府文件、监管公告、正式会议公报或公司官方承诺来支撑政策判断。",
    fallback: "可先看归档或标签页里的政策监管条目，并等待正式文件、监管公告或公司回应再升级判断。",
  },
  {
    id: "infrastructure",
    label: "基础设施",
    whyNow: "算力、数据中心、电力和云区域决定 AI 能力能否落地，远期愿景要和实际建设分开。",
    omissionType: "无新来源事实",
    emptyReason: "本期没有新的算力、部署或基础设施信号入选。",
    omissionBoundary: "这不是说基础设施不重要，而是本期缺少新的芯片、数据中心、电力、云区域或部署事实。",
    promotionThreshold: "需要芯片、数据中心、电力、云区域或部署能力的可核对变化，而非单纯远期愿景。",
    fallback: "可先看归档或标签页里的 AI 工厂、电力并网和云区域条目，只作基础设施背景。",
  },
  {
    id: "developer-tooling",
    label: "开发者工具",
    whyNow: "开发者入口正在影响代码生成、测试、安全和团队协作，工具信号需要可试用或可迁移证据。",
    omissionType: "无新来源事实",
    emptyReason: "本期没有新的可试用工具发布入选；并购报道已作为资本信号处理。",
    omissionBoundary: "这不是说开发者工具不重要，而是本期缺少新的产品发布、仓库、迁移文档或安全公告。",
    promotionThreshold: "需要产品发布、开源仓库、迁移文档、安全公告或开发者可验证的能力变化。",
    fallback: "可先看本期已入选的工具条目，或到归档和标签页核对开发者入口、迁移和安全背景。",
  },
];
const requiredCardFields = [
  "category",
  "label",
  "title",
  "body",
  "trend",
  "whyRanked",
  "selectionScore",
  "impact",
  "whoShouldCare",
  "readerUse",
  "nextCheck",
  "followUpQuestions",
  "claimBoundary",
  "source",
  "sourceUrl",
  "sourceRole",
  "provenance",
  "verificationStatus",
  "publishedAt",
  "time",
];

function sortNewsItems(items) {
  return [...items].sort((a, b) => {
    const dateDiff = Date.parse(b.publishedAt) - Date.parse(a.publishedAt);

    if (dateDiff) {
      return dateDiff;
    }

    return String(a.title).localeCompare(String(b.title), "zh-CN");
  });
}

async function loadNews() {
  setFiltersDisabled(true);
  renderFeedMessage("loading", "正在读取新闻数据...");

  try {
    const response = await fetch("./data/news.json", { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`News request failed with ${response.status}`);
    }

    const data = await response.json();
    assertRenderableFeed(data);
    news = sortNewsItems(data.items);
    newsCategories = data.categories;
    const history = await loadNewsHistory();
    const dailyTopItems = getDailyTopStories(data, history);
    dailyTopStoryIds = new Set(dailyTopItems.map((item) => item.id));
    updateTodayBriefing(data.briefing);
    updateTodayKey(data.briefing, data.edition, dailyTopItems.length);
    updateTopStories(dailyTopItems);
    updateCategoryHighlights(news);
    updateDeepBriefing(data.deepBriefing);
    updateContinuityBrief(data.edition);
    updateHeroStats(data);
    updateArchiveStats(data, history);
    updateNewsMeta(data);
  } catch (error) {
    news = [];
    dailyTopStoryIds = new Set();
    updateHeroStats();
    updateTodayKey();
    updateTopStories([]);
    updateCategoryHighlights([]);
    updateContinuityBrief();
    updateArchiveStats();
    updateNewsMeta({ statusLabel: "数据未加载", editorNote: "新闻数据暂时无法读取，请稍后重试。" });
    updateCategoryMeta();
    renderFeedMessage("error", "新闻数据暂时无法读取。", true);
    console.warn(error);
    return;
  }

  setFiltersDisabled(false);
  renderNews(currentFilter);
}

async function loadNewsHistory() {
  try {
    const response = await fetch("./data/news-today.json", { cache: "no-store" });

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch {
    return null;
  }
}

function getScoreValue(item) {
  const score = getEditorScore(item);
  return Number.isInteger(score?.total) ? score.total : 0;
}

function getDailyTopStories(data, history) {
  const targetDate = data.edition?.date || data.updatedAt;
  const candidates = new Map();

  for (const item of data.items || []) {
    candidates.set(item.id, { ...item, detailEditionId: data.edition?.id });
  }

  for (const edition of history?.editions || []) {
    if (edition.date !== targetDate) {
      continue;
    }

    for (const item of edition.items || []) {
      if (!candidates.has(item.id)) {
        candidates.set(item.id, { ...item, detailEditionId: edition.id });
      }
    }
  }

  return [...candidates.values()]
    .sort((a, b) => {
      const scoreDiff = getScoreValue(b) - getScoreValue(a);

      if (scoreDiff) {
        return scoreDiff;
      }

      const dateDiff = Date.parse(b.publishedAt) - Date.parse(a.publishedAt);

      if (dateDiff) {
        return dateDiff;
      }

      return String(a.title).localeCompare(String(b.title), "zh-CN");
    })
    .slice(0, 3);
}

function getDetailUrl(item) {
  const params = new URLSearchParams({ id: item.id });

  if (item.detailEditionId) {
    params.set("edition", item.detailEditionId);
  }

  return `./news-detail.html?${params.toString()}`;
}

function isValidSelectionScore(score) {
  if (!score || typeof score !== "object") {
    return false;
  }

  const criteria = ["impact", "novelty", "narrativeStrength", "evidenceQuality", "readerUtility"];
  const total = criteria.reduce((sum, key) => sum + score[key], 0);

  return (
    criteria.every((key) => Number.isInteger(score[key]) && score[key] >= 1 && score[key] <= 5) &&
    Number.isInteger(score.total) &&
    score.total === total &&
    typeof score.note === "string" &&
    score.note.trim().length >= 18
  );
}

function renderSelectionScore(score) {
  if (!isValidSelectionScore(score)) {
    return "";
  }

  return `
    <p class="selection-score">
      <strong>编辑评分 ${score.total}/25</strong>
      ${escapeHtml(score.note)}
    </p>
  `;
}

// 完整的数据模式校验在 CI 里跑（scripts/validate-data.mjs，2000+ 行）。
// 页面只需要确认拿到的数据能渲染，不必在每次加载时把 schema 再验一遍。
function assertRenderableFeed(data) {
  if (!Array.isArray(data?.items) || !data.items.length) {
    throw new Error("Feed must include a non-empty items array.");
  }

  if (!Array.isArray(data.categories) || !data.categories.length) {
    throw new Error("Feed must include category definitions.");
  }

  const requiredForRender = ["id", "category", "label", "title", "publishedAt", "time"];
  const brokenItem = data.items.find((item) => requiredForRender.some((field) => !item[field]));

  if (brokenItem) {
    throw new Error(`Item ${brokenItem.id || "without id"} is missing fields the cards render.`);
  }

  const itemWithInvalidUrl = data.items.find((item) => item.sourceUrl && !isValidSourceUrl(item.sourceUrl));

  if (itemWithInvalidUrl) {
    throw new Error(`Item ${itemWithInvalidUrl.id} has a source URL that is not http(s).`);
  }
}

function isValidSourceUrl(sourceUrl) {
  try {
    const url = new URL(sourceUrl);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function updateTodayKey(briefing, edition, topItemCount = 3) {
  if (!todayKeyText) {
    return;
  }

  const headline = briefing?.headline;

  if (!headline) {
    todayKeyText.textContent = "今日要点暂未生成，稍后会随新闻数据一起更新。";
    return;
  }

  const dateLabel = edition?.date ? `${edition.date} · ` : "";
  todayKeyText.textContent = `${dateLabel}${headline}`;

  if (todayKeyLink) {
    todayKeyLink.href = "#top3";
    todayKeyLink.textContent = topItemCount > 2 ? "看今日 TOP3 →" : `看本期 ${topItemCount} 条重点 →`;
  }
}

function updateTopBriefingPresentation(topItemCount) {
  const isShortEdition = topItemCount > 0 && topItemCount < 3;
  const isEmptyEdition = topItemCount === 0;

  if (top3Heading) {
    top3Heading.textContent = isEmptyEdition ? "本期重点暂未形成" : isShortEdition ? `本期 ${topItemCount} 条重点` : "今日 TOP3";
  }

  if (heroTop3Cta && isShortEdition) {
    heroTop3Cta.textContent = `先看本期 ${topItemCount} 条重点`;
    heroTop3Cta.setAttribute("aria-label", `查看已排序的本期 ${topItemCount} 条重点`);
  }

  if (briefingCta && isShortEdition) {
    const shortEditionCta = `查看已排序的 ${topItemCount} 条重点 →`;
    briefingCta.textContent = shortEditionCta;
    briefingCta.setAttribute("aria-label", shortEditionCta);
    briefingCta.href = "#top3";
  }

  if (top3Summary) {
    top3Summary.textContent = isEmptyEdition
      ? "当前已发布数据中没有条目达到首页重点排序条件；这不等于没有新闻或停止更新。"
      : isShortEdition
        ? `本期仅 ${topItemCount} 条信号达到首页解读门槛；先看已入选重点，再按需浏览更多新闻。`
        : "先看新闻本身，再按需展开编辑判断，帮助你快速知道今天最值得关注的三条。";
  }

  if (top3FollowupTitle) {
    top3FollowupTitle.textContent = isEmptyEdition ? "想先看已发布信号？" : isShortEdition ? "还想补充背景？" : "想继续看更多？";
  }

  if (top3FollowupCopy) {
    top3FollowupCopy.textContent = isEmptyEdition
      ? "可浏览本期更多新闻或归档背景；未形成排序时，不把任何条目临时补作重点。"
      : isShortEdition
        ? "本期重点已读完；可进入全部 AI 新闻，只看标题快速补齐背景。"
        : "看完今天最重要的 3 条后，可以直接进入全部 AI 新闻，只看标题快速扫一遍。";
  }

  if (topStories) {
    topStories.classList.toggle("is-short-edition", isShortEdition);
    topStories.classList.toggle("is-empty-edition", isEmptyEdition);
    topStories.style.setProperty("--top-story-count", String(Math.max(1, topItemCount)));
  }
}

function updateCategoryHighlights(items) {
  if (!categoryHighlights) {
    return;
  }

  const pool = Array.isArray(items) ? items : [];

  categoryHighlights.innerHTML = highlightCategories
    .map(({ id, label }) => {
      const item = pool.find((entry) => entry.category === id);

      if (!item) {
        return `
          <article class="category-highlight is-empty">
            <span class="category">${escapeHtml(label)}</span>
            <h3>本期未捕捉到该分类的新信号</h3>
            <p>这不代表该分类不重要，只说明本批次没有达到入选门槛的来源事实。</p>
            <footer><a href="./all-news.html">到归档看历史 →</a></footer>
          </article>
        `;
      }

      return `
        <article class="category-highlight">
          <span class="category">${escapeHtml(item.label || label)}</span>
          <h3><a class="card-detail-link" href="${getDetailUrl(item)}">${escapeHtml(item.title)}</a></h3>
          <p>${escapeHtml(getItemSummary(item))}</p>
          <footer>
            <span>${escapeHtml(getSourceName(item))}</span>
            <time datetime="${escapeHtml(item.publishedAt)}">${escapeHtml(item.time)}</time>
          </footer>
        </article>
      `;
    })
    .join("");
}

function updateArchiveStats(data = {}, history = null) {
  if (!archiveEditionCount) {
    return;
  }

  const editionCount = Number.isInteger(history?.editionCount)
    ? history.editionCount
    : Array.isArray(history?.editions)
      ? history.editions.length
      : 0;
  const totalItems = Number.isInteger(history?.totalItems) ? history.totalItems : 0;

  archiveEditionCount.textContent = editionCount ? String(editionCount) : "--";
  archiveItemCount.textContent = totalItems ? String(totalItems) : "--";
  archiveUpdatedAt.textContent = data.edition?.archiveLabel || data.updatedAt || "--";
}

function updateTodayBriefing(briefing) {
  if (!briefing || !briefingWatchPoints) {
    return;
  }

  if (briefingLabel) {
    briefingLabel.textContent = briefing.label;
  }

  if (briefingHeadline) {
    briefingHeadline.textContent = briefing.headline;
  }

  if (briefingSummary) {
    briefingSummary.textContent = briefing.summary;
  }

  if (briefingCta) {
    briefingCta.textContent = briefing.cta;
    briefingCta.setAttribute("aria-label", briefing.cta);
    briefingCta.href = briefing.destination === "deep-briefing" ? "#deep-briefing" : "#top3";
  }

  briefingWatchPoints.innerHTML = briefing.watchPoints
    .map(
      (point, index) => `
        <article>
          <span>${String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>${escapeHtml(point.title)}</h3>
            <p>${escapeHtml(point.body)}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function getItemSummary(item) {
  return item.summary || item.body;
}

function getWhyItMatters(item) {
  return item.whyItMatters || item.impact || item.trend || item.whyRanked;
}

function getTopReason(item) {
  return item.topReason || item.whyRanked;
}

function getCompactTopReason(item) {
  const reason = getTopReason(item);

  return reason ? String(reason).replace(/^TOP3原因[：:]\s*/, "") : "";
}

function getReaderUse(item) {
  return item.readerUse || item.whoShouldCare || item.impact;
}

function getReaderAudience(item) {
  return item.whoShouldCare || item.readerUse || item.impact;
}

function getEditorScore(item) {
  return item.editorScore || item.selectionScore;
}

function getSourceName(item) {
  return item.sourceName || item.source;
}

const sourceTypeLabels = {
  official: "官方",
  research: "研究",
  regulator: "机构",
  reliable_media: "媒体背景",
  media: "媒体背景",
  community: "社区信号",
  vendor: "厂商叙事",
};

function getSourceType(item) {
  const raw = item.sourceType || item.trustLevel;
  return sourceTypeLabels[String(raw)] || item.sourceRole || raw || "未标注";
}

function getFeedContext(item) {
  return `${item.label} · ${getSourceName(item)} / ${getSourceType(item)} · ${item.time}`;
}

function getClaimStatus(item) {
  return item.claimStatus || item.verificationStatus;
}

const claimStatusLabels = {
  confirmed: "来源事实已核验",
  reported: "媒体报道，待官方确认",
  rumored: "传闻，待核验",
  disputed: "存在争议",
  unclear: "状态未明",
};

// A confirmed vendor publication is not independent proof of its outcomes.
function getTopFactCue(item) {
  const isVendorPublication = item.sourceType === "official" && item.sourceRole === "厂商主张";
  if (isVendorPublication && item.claimStatus === "confirmed") {
    return "发布事实已确认";
  }
  const status = getClaimStatus(item);
  return claimStatusLabels[String(status)] || status || "状态未标注";
}

function getTopOutcomeEvidenceCue(item) {
  const isVendorPublication = item.sourceType === "official" && item.sourceRole === "厂商主张";
  return isVendorPublication ? "独立成效仍待核验" : "结论范围请看「尚未证明」";
}

function getTopSourceRole(item, sourceType) {
  return item.sourceRole || sourceType || "未标注";
}

const dependencyLabels = {
  "must-read": "必须读原文",
  recommended: "建议读原文",
  optional: "可选读原文",
};

function getOriginalDependencyLabel(item) {
  const raw = getOriginalDependency(item);
  return dependencyLabels[String(raw)] || raw;
}

function getOriginalDependency(item) {
  if (item.originalDependency) {
    return item.originalDependency;
  }

  const sourceType = String(getSourceType(item) || "").toLowerCase();
  return /media|媒体/.test(sourceType) ? "must-read" : "recommended";
}

function renderTopSourceDependency(item) {
  const label = escapeHtml(getOriginalDependencyLabel(item));
  if (getOriginalDependency(item) !== "must-read") {
    return `<span class="top-source-dependency">${label}</span>`;
  }
  const url = item.originalUrl || item.sourceUrl;
  const sourceLink = isValidSourceUrl(url)
    ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(`${getSourceName(item)}：打开完整事实原文（在新窗口打开）`)}">打开完整事实原文 ↗</a>`
    : "完整事实请读原文";
  return `<span class="top-source-dependency top-source-required"><strong class="top-source-required-label">媒体原文必读</strong>${sourceLink}<small>本站仅作简报；完整事实、采访、图表与上下文请以原文为准。</small></span>`;
}

function getThreeLineSummary(item) {
  return [
    { label: "发生了什么", body: getItemSummary(item) },
    { label: "为什么重要", body: getWhyItMatters(item) },
    { label: "下一步看什么", body: item.nextCheck },
  ].filter((line) => line.body);
}

function updateTopStories(items) {
  if (!topStories) {
    return;
  }

  const topItems = Array.isArray(items) ? items : [];

  if (!topItems.length) {
    updateTopBriefingPresentation(0);
    topStories.innerHTML = `
      <article class="top-empty-state" aria-label="本期重点暂未形成的说明">
        <span>重点排序状态</span>
        <h3>当前没有条目达到首页重点排序条件</h3>
        <p>这只说明本期没有形成可比较的重点排序，不代表没有新闻、没有变化，或网站停止更新。</p>
        <p>请从下方更多新闻流查看已发布条目；需要较早背景时再进入归档。</p>
      </article>
    `;
    return;
  }

  updateTopBriefingPresentation(topItems.length);

  topStories.innerHTML = topItems
    .map((item, index) => {
      const detailUrl = getDetailUrl(item);
      const sourceName = getSourceName(item);
      const sourceType = getSourceType(item);
      const claimStatus = getClaimStatus(item);
      const factCue = getTopFactCue(item);
      const outcomeEvidenceCue = getTopOutcomeEvidenceCue(item);
      const sourceRole = getTopSourceRole(item, sourceType);
      const topReason = getTopReason(item);
      const compactTopReason = getCompactTopReason(item);
      const readerAudience = getReaderAudience(item);
      const readerUse = getReaderUse(item);
      const nextCheck = item.nextCheck;

      return `
        <article class="top-story">
          <div class="top-story-head">
            <span class="top-rank">${String(index + 1).padStart(2, "0")}</span>
          </div>
          <div class="top-story-body">
            <p class="eyebrow top-signal-context"><span class="top-signal-cue">${escapeHtml(item.label || "未分类")}信号</span><span class="top-signal-time">${escapeHtml(item.time)}</span></p>
            <h3><a href="${detailUrl}">${escapeHtml(item.title)}</a></h3>
            <p class="top-summary">${escapeHtml(getItemSummary(item))}</p>
            <div class="top-reader-job" aria-label="这条信号适合谁以及如何使用">
              <p><strong>适合谁先看</strong><span>${escapeHtml(readerAudience)}</span></p>
              <p><strong>现在怎么用</strong><span>${escapeHtml(readerUse)}</span></p>
            </div>
            <dl class="top-brief-list" aria-label="TOP3 入选理由与核验边界">
              <div>
                <dt>为什么现在</dt>
                <dd>${escapeHtml(compactTopReason || getWhyItMatters(item))}</dd>
              </div>
              <div class="top-proof-step">
                <dt>来源边界</dt>
                <dd class="top-source-frame"><span class="top-source-name"><strong>本期来源</strong>${escapeHtml(sourceName)} · ${escapeHtml(sourceRole)}</span><span><strong>来源角色</strong>${escapeHtml(sourceRole)}</span><span><strong>事实状态</strong>${escapeHtml(factCue)}</span><span><strong>结论证据</strong>${escapeHtml(outcomeEvidenceCue)}</span>${renderTopSourceDependency(item)}</dd>
              </div>
              <div class="top-proof-step">
                <dt>尚未证明</dt>
                <dd>${escapeHtml(item.claimBoundary || "证据边界未标注，请先核对原文。")}</dd>
              </div>
              <div class="top-proof-step">
                <dt>下一步核验</dt>
                <dd>${escapeHtml(nextCheck)}</dd>
              </div>
            </dl>
            <details class="top-editor-details">
              <summary>展开评分与原文依赖</summary>
              <p><strong>为什么入选 TOP3</strong>${escapeHtml(topReason)}</p>
              ${renderSelectionScore(getEditorScore(item))}
              <p><strong>可核验程度</strong>${escapeHtml(claimStatus)}</p>
              <p><strong>下一步核验项</strong>${escapeHtml(nextCheck)}</p>
              <p><strong>原文依赖</strong>${escapeHtml(getOriginalDependencyLabel(item))}</p>
            </details>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateDeepBriefing(deepBriefing) {
  if (!deepBriefing || !deepSections) {
    return;
  }

  deepKicker.textContent = deepBriefing.kicker;
  deepDate.textContent = `${deepBriefing.dateLabel} · ${deepBriefing.status}`;
  deepTitle.textContent = deepBriefing.title;
  deepSubtitle.textContent = deepBriefing.subtitle;
  deepOverview.textContent = deepBriefing.overview;

  deepMetrics.hidden = true;
  deepTimeline.hidden = true;
  deepSections.hidden = true;
  deepMetrics.innerHTML = "";
  deepTimeline.innerHTML = "";
  deepSections.innerHTML = "";

  deepSourceFrame.innerHTML = renderSourceFrame(deepBriefing.sourceFrame);
  deepActions.innerHTML = deepBriefing.actions.map((action) => `<li>${escapeHtml(action)}</li>`).join("");
  deepLimits.innerHTML = deepBriefing.coverageLimits
    .map(
      (limit) => `
        <article>
          <span>${escapeHtml(limit.label)}</span>
          <p>${escapeHtml(limit.body)}</p>
        </article>
      `,
    )
    .join("");
  deepReferences.innerHTML = deepBriefing.references
    .map(
      (reference, index) => `
        <a href="${escapeHtml(reference.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(`${reference.label}（在新窗口打开）`)}">
          <span>${String(index + 1).padStart(2, "0")}</span>
          ${escapeHtml(reference.label)}
        </a>
      `,
    )
    .join("");
}

function renderSourceFrame(sourceFrame) {
  const groups = [
    {
      label: "来源能直接支持",
      items: sourceFrame.sourceFacts,
    },
    {
      label: "本站编辑判断",
      items: sourceFrame.editorialJudgment,
    },
    {
      label: "仍需等待证据",
      items: sourceFrame.unknowns,
    },
  ];

  return groups
    .map(
      (group) => `
        <article>
          <span>${escapeHtml(group.label)}</span>
          <ul>
            ${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ul>
        </article>
      `,
    )
    .join("");
}

function updateContinuityBrief(edition = {}) {
  if (!continuityBrief) {
    return;
  }

  const topicCards = (edition.topicContinuity || []).slice(0, 2).map((note) => ({
    type: "主题",
    label: note.label,
    status: getContinuityStatusLabel(note.status),
    previous: note.previousPattern,
    change: note.signalDirection || note.currentSignal,
    proof: note.stillUnproven,
    readerUse: getTopicContinuityReaderUse(note),
    archiveLink: getContinuityArchiveLink("topic", note),
  }));
  const companyCards = (edition.companyContinuity || []).slice(0, 2).map((note) => ({
    type: "公司",
    label: note.company,
    status: getCompanyContinuityStatus(note),
    previous: note.lastMention,
    change: note.whatChanged,
    proof: note.stillUnproven,
    readerUse: getCompanyContinuityReaderUse(note),
    archiveLink: getContinuityArchiveLink("company", note),
  }));
  const cards = [...topicCards, ...companyCards].filter((card) => card.change && card.proof);

  if (!cards.length) {
    continuityBrief.innerHTML = "";
    return;
  }

  continuityBrief.innerHTML = `
    <div class="continuity-brief-heading">
      <p class="eyebrow">Continuity</p>
      <h3>本期连续观察</h3>
      <p>看本期信号有何变化；重复出现不代表证据更强。</p>
    </div>
    <details class="continuity-brief-details" ${cards.length <= 1 || !window.matchMedia("(max-width: 768px)").matches ? "open" : ""}>
      <summary>
        <strong>查看 ${cards.length} 条连续观察</strong>
        <span>${cards.map((card) => `${escapeHtml(card.label)} · ${escapeHtml(card.status)}`).join("；")}</span>
        <small>展开看变化、怎么用与核验边界</small>
      </summary>
    <div class="continuity-brief-grid">
      ${cards
        .map(
          (card) => `
            <article>
              <span>${escapeHtml(card.type)} · ${escapeHtml(card.status)}</span>
              <h4>${escapeHtml(card.label)}</h4>
              <p>${escapeHtml(card.change)}</p>
              ${card.previous ? `<details class="continuity-history-context"><summary>跨版脉络（归档背景）</summary><p>${escapeHtml(card.previous)}</p></details>` : ""}
              ${card.readerUse ? `<p class="continuity-reader-use">怎么用：${escapeHtml(card.readerUse)}</p>` : ""}
              <em>${escapeHtml(getContinuityProofLabel(card))}：${escapeHtml(card.proof)}</em>
              <a class="continuity-archive-link" href="${escapeHtml(card.archiveLink.href)}">${escapeHtml(card.archiveLink.label)} →</a>
            </article>
          `,
        )
        .join("")}
    </div>
    </details>
  `;
}

function getContinuityArchiveLink(type, note = {}) {
  if (type === "company") {
    const companyTags = {
      OpenAI: "openai",
      Anthropic: "anthropic",
      Google: "google",
      Meta: "meta",
    };
    const tagId = companyTags[note.company];

    if (tagId) {
      return { href: `./tags.html?tag=${encodeURIComponent(tagId)}`, label: "回看公司历史背景" };
    }
  }

  return { href: "./all-news.html", label: "回看全部历史背景" };
}

function getContinuityProofLabel(card = {}) {
  if (isRetiredContinuity(card)) {
    return "已回答后仍需看";
  }

  return "仍需核验";
}

function isRetiredContinuity(note = {}) {
  const text = `${note.status || ""} ${note.label || ""} ${note.change || note.whatChanged || ""} ${note.proof || note.stillUnproven || ""}`;
  return /已解决|已回答|已退休|已退役|resolved|retired|retire-/.test(text);
}

function getCompanyContinuityStatus(note = {}) {
  return isRetiredContinuity(note) ? "已回答旧问题" : note.label || "连续观察";
}

function getContinuityStatusLabel(status) {
  const labels = {
    stronger: "信号增强",
    weaker: "信号减弱",
    repeated: "仅是重复",
    resolved: "已回答旧问题",
  };

  return labels[status] || status || "连续观察";
}

function getCompanyContinuityReaderUse(note = {}) {
  const text = `${note.label || ""} ${note.whatChanged || ""} ${note.stillUnproven || ""}`;

  if (/已解决|已回答|已退休|已退役|resolved|retire-/.test(text)) {
    return "把它当作旧问题已回答的归档入口，只跟进缩小后的新证据缺口。";
  }

  if (/FTC|监管|法院|政府|协议|文书|文件|审计|安全/.test(text)) {
    return "把它当作安全/监管核查清单，先等文书、系统卡、审计或官方回应。";
  }

  if (/API|模型|系统卡|价格页|文档|基准|复测/.test(text)) {
    return "把它当作产品能力核查清单，先等API文档、系统卡、价格页和第三方复测。";
  }

  if (/合同|客户|部署|日志|指标|伙伴|云/.test(text)) {
    return "把它当作采用证据核查清单，先等客户侧日志、合同、部署指标或伙伴公告。";
  }

  if (/数据集|研究|复现|实验|评审|论文/.test(text)) {
    return "把它当作研究证据核查清单，先等数据集、复现实验、论文或人工评审。";
  }

  return "把它当作归档背景入口，只在下一步证据出现后再升级判断。";
}

function getTopicContinuityReaderUse(note = {}) {
  const text = `${note.topic || ""} ${note.label || ""} ${note.status || ""} ${note.currentSignal || ""} ${note.signalDirection || ""} ${note.stillUnproven || ""}`;

  if (note.status === "resolved" || /已解决|已回答|已退休|已退役|resolved|retire-/.test(text)) {
    return "把它当作旧问题已回答的归档入口，只跟进缩小后的新证据缺口。";
  }

  if (note.status === "repeated" || /重复|媒体|报道次数|同一叙事/.test(text)) {
    return "把它当作归档背景入口，不把报道次数当作趋势确认。";
  }

  if (note.status === "weaker" || /减弱|收窄|延迟|取消|纠正|未复现|争议/.test(text)) {
    return "把它当作降级核查清单，先找收窄范围、复现失败或官方修正文档。";
  }

  if (/enterprise|企业|客户|合同|部署|交易|业务|ROI|指标|采用/.test(text)) {
    return "把它当作企业采用证据清单，先等客户侧公告、合同、日志和业务指标。";
  }

  if (/agent|Agent|动作|权限|审计|日志|红队|控制|决策|工具调用/.test(text)) {
    return "把它当作Agent控制面清单，先等权限日志、审计、红队结果和生产复盘。";
  }

  if (/policy|政策|监管|数据|隐私|API|条款|权限|平台/.test(text)) {
    return "把它当作政策/数据边界清单，先等官方条款、监管文本、权限日志和开发者反馈。";
  }

  if (/infrastructure|基础设施|算力|数据中心|GPU|电力|云|容量/.test(text)) {
    return "把它当作基础设施核查清单，先等合同、容量、成本、交付和第三方数据。";
  }

  if (/model|模型|系统卡|benchmark|基准|复测|研究|数据集/.test(text)) {
    return "把它当作模型能力核查清单，先等系统卡、基准、第三方复测和数据集说明。";
  }

  return "把它当作跨期阅读线索，先看下一步证据再升级判断。";
}

function renderFeedMetaDetails(label, body, isOpen = false) {
  if (!body) {
    return "";
  }

  return `
    <details class="feed-meta-details"${isOpen ? " open" : ""}>
      <summary>${escapeHtml(label)}</summary>
      <div class="feed-meta-details-body">${body}</div>
    </details>
  `;
}

function renderBoundaryDigest(edition = {}) {
  const sourceRiskText = edition.sourceRisk?.note;
  const overreadText = edition.overreadBoundary?.useInstead || edition.overreadBoundary?.body;
  const topicText = edition.topicContinuity?.[0]?.signalDirection || edition.topicContinuity?.[0]?.stillUnproven;
  const companyText = edition.companyContinuity?.[0]?.stillUnproven || edition.companyContinuity?.[0]?.whatChanged;
  const cards = [
    { label: "先读什么", body: edition.sourceRisk?.label || edition.overreadBoundary?.label },
    { label: "不要误读", body: sourceRiskText },
    { label: "怎么核验", body: overreadText },
    { label: "连续观察", body: topicText || companyText },
  ].filter((card) => card.body);

  if (!cards.length) {
    return "";
  }

  return renderFeedMetaDetails(
    "阅读边界速览",
    cards
      .map(
        (card) => `
          <span>
            <strong>${escapeHtml(card.label)}</strong>
            ${escapeHtml(card.body)}
          </span>
        `,
      )
      .join(""),
    true,
  );
}

function renderFirstScanTrustCue(edition = {}) {
  const cues = [
    { label: "来源角色", body: edition.sourceRisk?.label },
    { label: "不要误读", body: edition.overreadBoundary?.label },
    { label: "下一步查", body: edition.sourceRisk?.nextCheck || edition.overreadBoundary?.useInstead },
  ].filter((cue) => cue.body);

  if (!cues.length) {
    return "";
  }

  return `
    <div class="first-scan-trust" aria-label="首屏信任速记">
      ${cues
        .map(
          (cue) => `
            <span>
              <strong>${escapeHtml(cue.label)}</strong>
              ${escapeHtml(cue.body)}
            </span>
          `,
        )
        .join("")}
    </div>
  `;
}

function updateNewsMeta(data) {
  if (latestCapture) {
    const captureDate = data.edition?.date || data.updatedAt || "等待更新";
    const captureLabel = data.edition?.archiveLabel || data.statusLabel || "尚无批次标签";
    const itemCount = Array.isArray(data.items) ? data.items.length : 0;
    latestCapture.textContent = `最新抓取：${captureDate} · ${captureLabel} · ${itemCount} 条`;
  }

  if (!newsMeta) {
    return;
  }

  const updatedAt = data.updatedAt ? `更新日期 ${data.updatedAt}` : "等待更新";
  const headlineParts = [data.statusLabel || "数据状态", updatedAt];

  if (data.edition) {
    headlineParts.push(`${data.edition.archiveLabel} ${data.edition.id}`, `时区 ${data.edition.timezone}`);
  }

  const editionDetailParts = data.edition
    ? [
        `<span><strong>范围</strong>${escapeHtml(data.edition.note)}</span>`,
        `<span><strong>运行：</strong>${escapeHtml(data.edition.operationalStatus)}</span>`,
        `<span><strong>编辑：</strong>${escapeHtml(data.edition.editorialInterpretation)}</span>`,
      ]
    : [data.editorNote ? `<span>${escapeHtml(data.editorNote)}</span>` : ""].filter(Boolean);

  newsMeta.innerHTML =
    `<p class="data-status-line">${escapeHtml(headlineParts.join(" · "))}</p>` +
    renderFirstScanTrustCue(data.edition) +
    renderFeedMetaDetails("完整运行与编辑记录", editionDetailParts.join(""));

  if (readerFrame) {
    readerFrame.innerHTML = renderFeedMetaDetails("本期读者使用框架", renderReaderFrame(data.edition?.readerFrame));
  }

  if (editionChange) {
    editionChange.innerHTML = renderFeedMetaDetails("本期相对上一批次的变化", renderEditionChange(data.edition?.changeSummary));
  }

  if (overreadBoundary) {
    overreadBoundary.innerHTML = renderFeedMetaDetails("本期不要过度解读", renderOverreadBoundary(data.edition?.overreadBoundary));
  }

  if (coverageMix) {
    const mixItems = data.edition?.coverageMix || [];
    const coverageBody = mixItems
      .map(
        (item) => `
          <span>
            <strong>${escapeHtml(item.label)} · ${escapeHtml(item.count)} 条</strong>
            ${escapeHtml(item.meaning)}
          </span>
        `,
      )
      .join("");
    coverageMix.innerHTML = renderFeedMetaDetails("本期覆盖结构", coverageBody);
  }

  if (sourceRisk) {
    sourceRisk.innerHTML = renderFeedMetaDetails(
      "本期来源集中度",
      renderSourceRisk(data.edition?.sourceRisk, data.edition?.sourceConcentration),
    );
  }

  if (trendNotes) {
    trendNotes.innerHTML = renderFeedMetaDetails("跨期趋势提示", renderTrendNotes(data.edition?.trendNotes));
  }

  if (boundaryDigest) {
    boundaryDigest.innerHTML = renderBoundaryDigest(data.edition);
  }

  if (topicContinuity) {
    topicContinuity.innerHTML = renderFeedMetaDetails(
      "主题连续观察",
      renderTopicContinuity(data.edition?.topicContinuity),
    );
  }

  if (companyContinuity) {
    companyContinuity.innerHTML = renderFeedMetaDetails(
      "公司连续观察",
      renderCompanyContinuity(data.edition?.companyContinuity),
    );
  }

  if (sourceFamilies) {
    const families = data.edition?.sourceFamilies || [];
    const familyBody = families
      .map(
        (item) => `
          <span>
            <strong>${escapeHtml(item.label)} · ${escapeHtml(item.count)} 条</strong>
            ${escapeHtml(item.role)}
          </span>
        `,
      )
      .join("");
    sourceFamilies.innerHTML = renderFeedMetaDetails("本期来源族群", familyBody);
  }

  if (topicGroups) {
    const topics = data.edition?.topicGroups || [];
    const coveredTopicIds = new Set(topics.map((topic) => topic.id));
    const missingTopics = plannedTopicGroups.filter((topic) => !coveredTopicIds.has(topic.id));
    const plannedTopicsById = new Map(plannedTopicGroups.map((topic) => [topic.id, topic]));

    const topicBody = [
      ...topics.map(
        (topic) => {
          const plannedTopic = plannedTopicsById.get(topic.id);

          return `
          <span>
            <strong>${escapeHtml(topic.label)} · ${escapeHtml(topic.count)} 条</strong>
            ${plannedTopic?.whyNow ? `<em>为什么现在看</em>${escapeHtml(plannedTopic.whyNow)}` : ""}
            <em>本期怎么用</em>
            ${escapeHtml(topic.meaning)}
          </span>
        `;
        },
      ),
      ...missingTopics.map(
        (topic) => `
          <span class="empty-topic">
            <strong>${escapeHtml(topic.label)} · 本期未捕捉</strong>
            <em>为什么现在看</em>
            ${escapeHtml(topic.whyNow)}
            <em>未入选原因</em>
            <b>${escapeHtml(topic.omissionType)}</b>
            ${escapeHtml(topic.emptyReason)}
            <em>不要误读为</em>
            ${escapeHtml(topic.omissionBoundary)}
            <em>入选门槛</em>
            ${escapeHtml(topic.promotionThreshold)}
            <em>替代阅读</em>
            ${escapeHtml(topic.fallback)}
          </span>
        `,
      ),
    ].join("");
    topicGroups.innerHTML = renderFeedMetaDetails("本期主题分组", topicBody);
  }
}

function renderOverreadBoundary(boundary) {
  if (!boundary) {
    return "";
  }

  return `
    <span>
      <strong>${escapeHtml(boundary.label)}</strong>
      ${escapeHtml(boundary.body)}
      <em>不要得出</em>
      ${escapeHtml(boundary.doNotConclude)}
      <em>本期更适合</em>
      ${escapeHtml(boundary.useInstead)}
    </span>
  `;
}

function renderSourceRisk(risk, concentration) {
  if (!risk && !concentration) {
    return "";
  }

  const riskBody = risk
    ? `
    <span>
      <strong>${escapeHtml(risk.label)}</strong>
      ${escapeHtml(risk.note)}
      <em>${escapeHtml(risk.nextCheck)}</em>
    </span>
  `
    : "";
  const concentrationBody = concentration
    ? `
    <span>
      <strong>${escapeHtml(concentration.sourceName)} · ${escapeHtml(concentration.share)}</strong>
      ${escapeHtml(concentration.note)}
      <em>${escapeHtml(concentration.nextCheck)}</em>
    </span>
  `
    : "";

  return `${riskBody}${concentrationBody}`;
}

function renderTrendNotes(notes) {
  if (!Array.isArray(notes) || !notes.length) {
    return "";
  }

  return notes
    .map(
      (note) => `
        <span>
          <strong>${escapeHtml(note.label)}</strong>
          ${escapeHtml(note.note)}
          <em>${escapeHtml(note.boundary)}</em>
        </span>
      `,
    )
    .join("");
}

function renderCompanyContinuity(notes) {
  if (!Array.isArray(notes) || !notes.length) {
    return "";
  }

  return notes
    .map(
      (note) => `
        <span>
          <strong>${escapeHtml(note.company)} · ${escapeHtml(note.label)}</strong>
          ${escapeHtml(note.lastMention)}
          <em>本期变化</em>
          ${escapeHtml(note.whatChanged)}
          <em>仍未证实</em>
          ${escapeHtml(note.stillUnproven)}
        </span>
      `,
    )
    .join("");
}

function renderTopicContinuity(notes) {
  if (!Array.isArray(notes) || !notes.length) {
    return "";
  }

  return notes
    .map(
      (note) => `
        <span>
          <strong>${escapeHtml(note.label)} · ${escapeHtml(getContinuityStatusLabel(note.status))}</strong>
          ${escapeHtml(note.previousPattern)}
          <em>本期主题变化</em>
          ${escapeHtml(note.currentSignal)}
          <em>强弱判断</em>
          ${escapeHtml(note.signalDirection)}
          <em>仍未证实</em>
          ${escapeHtml(note.stillUnproven)}
        </span>
      `,
    )
    .join("");
}

function renderEditionChange(changeSummary) {
  if (!changeSummary) {
    return "";
  }

  const freshFacts = changeSummary.freshFacts
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
  const repeatedContext = changeSummary.repeatedContext
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  return `
    <article>
      <span>相比上一批次</span>
      <h3>${escapeHtml(changeSummary.headline)}</h3>
      <div>
        <strong>本期新鲜事实</strong>
        <ul>${freshFacts}</ul>
      </div>
      <div>
        <strong>重复背景</strong>
        <ul>${repeatedContext}</ul>
      </div>
    </article>
  `;
}

function renderReaderFrame(frame) {
  if (!frame) {
    return "";
  }

  const mobileFrame = frame.mobile;
  const mobileUses = Array.isArray(mobileFrame?.primaryUses)
    ? mobileFrame.primaryUses.map((item) => `<li>${escapeHtml(item)}</li>`).join("")
    : "";
  const readerUses = frame.useThisIssueFor
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
  const boundaries = frame.notProvenYet
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  return `
    <article>
      <span>本期读者使用框架</span>
      <h3>${escapeHtml(frame.headline)}</h3>
      <p>${escapeHtml(frame.whyItMatters)}</p>
      ${
        mobileFrame
          ? `
            <div class="mobile-reader-frame">
              <strong>${escapeHtml(mobileFrame.headline)}</strong>
              <p>${escapeHtml(mobileFrame.summary)}</p>
              <ul>${mobileUses}</ul>
              <em>${escapeHtml(mobileFrame.proofBoundary)}</em>
            </div>
          `
          : ""
      }
      <div>
        <strong>可以用来</strong>
        <ul>${readerUses}</ul>
      </div>
      <div>
        <strong>尚未证明</strong>
        <ul>${boundaries}</ul>
      </div>
    </article>
  `;
}

function updateHeroStats(data = {}) {
  if (heroSignalCount) {
    heroSignalCount.textContent = Array.isArray(data.items) ? String(data.items.length) : "--";
    heroSignalCount.parentElement?.setAttribute(
      "aria-label",
      Array.isArray(data.items) ? `本期信号：${data.items.length} 条` : "本期信号：暂未读取",
    );
  }

  if (heroSourceCount) {
    const sourceCount = Number.isInteger(data.sourceCount) && data.sourceCount > 0 ? data.sourceCount : null;
    heroSourceCount.textContent = sourceCount ? String(sourceCount) : "--";
    heroSourceCount.parentElement?.setAttribute(
      "aria-label",
      sourceCount
        ? `可核对来源库：站点登记总数 ${sourceCount} 个，不是本期来源数`
        : "可核对来源库：站点登记总数暂未读取，不是本期来源数",
    );
  }

}

function updateCategoryMeta(filter) {
  if (!categoryMeta) {
    return;
  }

  if (!news.length) {
    categoryMeta.textContent = "分类筛选将在新闻数据加载后启用。";
    return;
  }

  if (filter === "all") {
    categoryMeta.textContent = `全部 · ${news.length} 条 · 按模型、产品、研究、工具、资金与政策六类整理。`;
    return;
  }

  const category = newsCategories.find((item) => item.id === filter);
  const itemCount = news.filter((item) => item.category === filter).length;

  categoryMeta.textContent = category
    ? `${category.label} · ${itemCount} 条 · ${category.description}`
    : "当前分类缺少编辑说明。";
}

function selectFilter(button) {
  if (button.disabled) {
    return;
  }

  filterButtons.forEach((item) => {
    const isSelected = item === button;
    item.classList.toggle("active", isSelected);
    item.setAttribute("aria-selected", String(isSelected));
    item.tabIndex = isSelected ? 0 : -1;
  });

  newsGrid.setAttribute("aria-labelledby", button.id);
  currentFilter = button.dataset.filter;
  renderNews(currentFilter);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function setFiltersDisabled(isDisabled) {
  filterButtons.forEach((button) => {
    button.disabled = isDisabled;
  });
}

function renderFeedMessage(type, message, canRetry = false) {
  const retryButton = canRetry
    ? '<button class="feed-retry" type="button">重新加载</button>'
    : "";
  const recoveryLinks = type === "error"
    ? `
      <div class="feed-state-actions" aria-label="新闻数据加载失败后的备用入口">
        <a href="./all-news.html">查看全部 AI 新闻 →</a>
        <a href="./data/news.json">打开本期数据</a>
        <a href="./archive.html">查看期次归档</a>
      </div>
    `
    : "";

  newsGrid.innerHTML = `
    <div class="feed-state ${type}" role="status">
      <p>${escapeHtml(message)}</p>
      ${type === "error" ? "<p>这通常表示结构化数据文件暂时没有下载成功，不代表本期没有情报。可以先查看历史题目、原始数据或期次归档。</p>" : ""}
      ${recoveryLinks}
      ${retryButton}
    </div>
  `;

  newsGrid.querySelector(".feed-retry")?.addEventListener("click", loadNews);
}

function renderNews(filter = "all") {
  const scopedNews = filter === "all" ? news : news.filter((item) => item.category === filter);
  const visibleNews = scopedNews.filter((item) => !dailyTopStoryIds.has(item.id));
  const initialLimit = 5;
  updateCategoryMeta(filter);

  if (!scopedNews.length) {
    renderFeedMessage("empty", "暂无匹配内容，后续接入真实来源后会自动补充。");
    return;
  }

  if (!visibleNews.length) {
    const message = filter === "all"
      ? "当天 TOP3 已覆盖当前新闻流；下一批抓取 10 条以上 AI 新闻后，这里会展示 TOP3 之外的简短条目。"
      : "这个分类目前只有当天 TOP3 条目；后续抓取更多 AI 新闻后会在这里单独显示。";
    renderFeedMessage("empty", message);
    return;
  }

  const cards = visibleNews
    .map(
      (item, index) => {
        const detailUrl = getDetailUrl(item);
        const detailLabel = escapeHtml(`查看站内解读：${item.title}`);
        const isExtra = index >= initialLimit;

        return `
        <article class="news-card compact-feed-card${isExtra ? " feed-extra" : ""}"${isExtra ? " hidden" : ""}>
          <div class="news-card-body">
            <h3><a class="card-detail-link" href="${detailUrl}" aria-label="${detailLabel}">${escapeHtml(item.title)}</a></h3>
            <p class="card-summary">${escapeHtml(getItemSummary(item))}</p>
          </div>
          <footer class="feed-card-meta">
            <span class="feed-context">${escapeHtml(getFeedContext(item))}</span>
            <a class="reference-link" href="${detailUrl}" aria-label="${detailLabel}">查看详情 →</a>
          </footer>
        </article>
      `;
      },
    )
    .join("");

  const expandButton = visibleNews.length > initialLimit
    ? `<button class="feed-expand" type="button" aria-controls="newsGrid">展开更多新闻（${visibleNews.length - initialLimit} 条）</button>`
    : "";

  newsGrid.innerHTML = `${cards}${expandButton}`;
  newsGrid.querySelector(".feed-expand")?.addEventListener("click", (event) => {
    newsGrid.querySelectorAll(".feed-extra").forEach((card) => {
      card.hidden = false;
    });
    event.currentTarget.remove();
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectFilter(button);
  });

  button.addEventListener("keydown", (event) => {
    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];

    if (!keys.includes(event.key)) {
      return;
    }

    event.preventDefault();

    const currentIndex = Array.from(filterButtons).indexOf(button);
    let nextIndex = currentIndex;

    if (event.key === "ArrowLeft") {
      nextIndex = currentIndex === 0 ? filterButtons.length - 1 : currentIndex - 1;
    } else if (event.key === "ArrowRight") {
      nextIndex = currentIndex === filterButtons.length - 1 ? 0 : currentIndex + 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = filterButtons.length - 1;
    }

    const nextButton = filterButtons[nextIndex];
    nextButton.focus();
    selectFilter(nextButton);
  });
});

loadNews();
