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
    "#heroTop3Cta": { textContent: "", setAttribute: () => {} },
    "#briefingCta": { textContent: "", href: "", setAttribute: () => {} },
    "#top3Heading": { textContent: "" },
    "#top3Summary": { textContent: "" },
    "#top3FollowupTitle": { textContent: "" },
    "#top3FollowupCopy": { textContent: "" },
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
    return target.innerHTML.split('<details class="top-editor-details">')[0];
  };
  const renderFull = (item) => {
    context.updateTopStories([item]);
    return target.innerHTML;
  };
  const official = render(base);
  const officialFull = renderFull(base);
  assert.match(official, /本期来源<\/strong>校验来源 · 厂商主张/, "The first source cue must name this edition's source role.");
  assert.match(official, /来源角色<\/strong>厂商主张/);
  assert.match(official, /事实状态<\/strong>发布事实已确认/);
  assert.match(official, /结论证据<\/strong>独立成效仍待核验/, "Vendor outcomes must remain unverified before expansion");
  assert.match(official, /尚无独立效果证据/);
  assert.match(official, /等待第三方测试报告/);
  assert.match(official, /class="top-signal-cue">安全信号<\/span>/);
  assert.match(official, /适合谁先看[\s\S]*负责安全采购与上线审批的团队应关注。/);
  assert.match(official, /现在怎么用[\s\S]*可用它核对验收清单与第三方测试要求。/);
  assert.doesNotMatch(official, /top-score/, "Scores must stay in expandable editorial details.");
  const comparisonCueOrder = [
    "适合谁先看",
    "现在怎么用",
    "为什么现在",
    "来源角色",
    "事实状态",
    "结论证据",
    "尚未证明",
    "下一步核验",
    '<details class="top-editor-details">',
  ];
  let previousCuePosition = -1;
  for (const cue of comparisonCueOrder) {
    const cuePosition = officialFull.indexOf(cue);
    assert.ok(cuePosition > previousCuePosition, `TOP3 comparison cue must keep ${cue} before later editorial detail.`);
    previousCuePosition = cuePosition;
  }
  for (const claimStatus of ["reported", "disputed", "unclear"]) {
    const output = render({ ...base, claimStatus });
    assert.doesNotMatch(output, /发布事实已确认/);
    assert.match(output, /事实状态<\/strong>/);
  }
  const media = render({ ...base, sourceType: "reliable_media", sourceRole: "媒体背景", claimStatus: "reported", originalDependency: "must-read" });
  const mediaFull = renderFull({ ...base, sourceType: "reliable_media", sourceRole: "媒体背景", claimStatus: "reported", originalDependency: "must-read" });
  assert.match(media, /top-source-required-label">媒体原文必读/);
  assert.match(media, /href="https:\/\/example.com\/source"[^>]*>打开完整事实原文/);
  assert.match(media, /完整事实、采访、图表与上下文请以原文为准/);
  assert.ok(
    mediaFull.indexOf("媒体原文必读") < mediaFull.indexOf('<details class="top-editor-details">'),
    "Media original-source dependency must remain visible before expandable score details.",
  );
  const missing = render({ ...base, claimBoundary: "" });
  assert.match(missing, /证据边界未标注，请先核对原文/);

  context.updateTopStories([]);
  assert.equal(shortEditionNodes["#top3Heading"].textContent, "本期重点暂未形成");
  assert.match(shortEditionNodes["#top3Summary"].textContent, /没有条目达到首页重点排序条件/);
  assert.match(target.innerHTML, /当前没有条目达到首页重点排序条件/);
  assert.match(target.innerHTML, /不代表没有新闻、没有变化，或网站停止更新/);
  assert.doesNotMatch(target.innerHTML, /今日 TOP3/);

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
