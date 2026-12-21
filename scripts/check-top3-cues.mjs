import assert from "node:assert/strict";
import { runInNewContext } from "node:vm";

// Exercise the real renderer without network loading or browser startup.
export function checkTop3Cues(appJs) {
  assert.match(appJs, /loadNews\(\);\s*$/);
  const target = {
    innerHTML: "",
    classList: { toggle: () => {} },
    style: { setProperty: () => {} },
  };
  const shortEditionNodes = {
    "#heroTop3Cta": { textContent: "", href: "", setAttribute: () => {} },
    "#briefingCta": { textContent: "", href: "", setAttribute: () => {} },
    "#briefingWatchPoints": { innerHTML: "" },
    "#top3Heading": { textContent: "" },
    "#top3Summary": { textContent: "" },
    "#top3FollowupTitle": { textContent: "" },
    "#top3FollowupCopy": { textContent: "" },
    "#top3FollowupLink": { textContent: "", href: "", setAttribute: () => {} },
    "#todayKeyText": { textContent: "" },
    "#todayKeyLink": { textContent: "", href: "", setAttribute: () => {} },
  };
  const context = {
    document: {
      querySelector: (selector) => (selector === "#topStories" ? target : shortEditionNodes[selector] || null),
      querySelectorAll: () => [],
    },
    URL, URLSearchParams,
  };
  runInNewContext(appJs.replace(/loadNews\(\);\s*$/, ""), context, { timeout: 1000 });
  const base = {
    id: "cue-fixture", title: "校验用条目", label: "安全", time: "校验时间",
    sourceName: "校验来源", sourceType: "official", sourceRole: "厂商主张",
    claimStatus: "confirmed", originalDependency: "recommended",
    sourceUrl: "https://example.com/source", claimBoundary: "尚无独立效果证据",
    nextCheck: "等待第三方测试报告", whoShouldCare: "负责安全采购与上线审批的团队应关注。",
    readerUse: "可用它核对验收清单与第三方测试要求。",
  };
  const render = (item) => {
    context.updateTopStories([item]);
    return target.innerHTML;
  };
  const official = render(base);
  assert.match(official, /校验用条目/);
  assert.match(official, /class="top-signal-cue">安全信号<\/span>/);
  assert.match(official, /class="top-summary"/);
  assert.match(official, /class="top-read-more"[^>]*>阅读全文/);
  // 用户要求（2026-12-15）：TOP3 卡片下的标注全部删除，以后优化也不要加回来。
  for (const cue of ["适合谁先看", "现在怎么用", "为什么现在", "来源边界", "来源角色", "事实状态", "结论证据", "尚未证明", "下一步核验", "展开评分", "媒体原文必读", "top-score"]) {
    assert.doesNotMatch(official, new RegExp(cue), `TOP3 cards must not show ${cue}.`);
  }
  const media = render({ ...base, sourceType: "reliable_media", sourceRole: "媒体背景", claimStatus: "reported", originalDependency: "must-read" });
  assert.doesNotMatch(media, /媒体原文必读|来源边界/);

  // The normal three-item path first applies the edition briefing, then renders TOP3.
  // Keep that reader-facing destination intact before testing the short/empty overrides.
  context.updateTodayBriefing({
    label: "今日简报",
    headline: "校验用简报",
    summary: "先看本期已排序的重点信号。",
    cta: "进入 TOP3 深读 →",
    destination: "top3",
    watchPoints: [],
  });
  context.updateTopStories([base, { ...base, id: "cue-fixture-two" }, { ...base, id: "cue-fixture-three" }]);
  assert.equal(shortEditionNodes["#top3Heading"].textContent, "今日 TOP3");
  assert.equal(shortEditionNodes["#briefingCta"].textContent, "进入 TOP3 深读 →");
  assert.equal(shortEditionNodes["#briefingCta"].href, "#top3");

  context.updateTopStories([]);
  assert.equal(shortEditionNodes["#top3Heading"].textContent, "本期重点暂未形成");
  assert.match(shortEditionNodes["#top3Summary"].textContent, /没有条目达到首页重点排序条件/);
  assert.match(target.innerHTML, /当前没有条目达到首页重点排序条件/);
  assert.match(target.innerHTML, /不代表没有新闻、没有变化，或网站停止更新/);
  assert.doesNotMatch(target.innerHTML, /今日 TOP3/);
  assert.equal(shortEditionNodes["#heroTop3Cta"].textContent, "看本期新闻流");
  assert.equal(shortEditionNodes["#heroTop3Cta"].href, "#feed");
  assert.equal(shortEditionNodes["#briefingCta"].textContent, "查看本期新闻流 →");
  assert.equal(shortEditionNodes["#briefingCta"].href, "#feed");
  assert.equal(shortEditionNodes["#top3FollowupLink"].textContent, "查看本期新闻流 →");
  assert.equal(shortEditionNodes["#top3FollowupLink"].href, "#feed");
  context.updateTodayKey({ headline: "校验简报" }, { date: "2026-12-20" }, 0);
  assert.equal(shortEditionNodes["#todayKeyLink"].textContent, "看本期新闻流 →");
  assert.equal(shortEditionNodes["#todayKeyLink"].href, "#feed");

  context.updateTopStories([base]);
  assert.equal(shortEditionNodes["#top3Heading"].textContent, "本期 1 条重点");
  assert.match(shortEditionNodes["#top3Summary"].textContent, /仅 1 条信号达到首页解读门槛/);
  assert.equal(shortEditionNodes["#heroTop3Cta"].textContent, "先看本期 1 条重点");
  assert.equal(shortEditionNodes["#briefingCta"].textContent, "查看已排序的 1 条重点 →");
  context.updateTopStories([base, { ...base, id: "cue-fixture-two" }]);
  assert.equal(shortEditionNodes["#top3Heading"].textContent, "本期 2 条重点");
  assert.equal(shortEditionNodes["#heroTop3Cta"].textContent, "先看本期 2 条重点");
  assert.equal(shortEditionNodes["#briefingCta"].textContent, "查看已排序的 2 条重点 →");
  context.updateTopStories([base, { ...base, id: "cue-fixture-two" }, { ...base, id: "cue-fixture-three" }]);
  assert.equal(shortEditionNodes["#top3Heading"].textContent, "今日 TOP3");
}
