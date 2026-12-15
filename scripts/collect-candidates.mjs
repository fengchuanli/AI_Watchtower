// 抓取所有登记 RSS，列出「还没发布过」的近期候选。
// 用法：node scripts/collect-candidates.mjs [--days 4] [--json]
// 窗口按「是否已发布」判断，而不是按运行时刻：前几次漏掉或搁置的候选会一直出现，直到发布或超过天数。
import { execFile } from "node:child_process";
import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
const daysIndex = args.indexOf("--days");
const days = daysIndex >= 0 ? Number(args[daysIndex + 1]) : 4;
const asJson = args.includes("--json");

if (!Number.isFinite(days) || days <= 0 || days > 7) {
  console.error("--days 必须在 1 到 7 之间（超过 7 天的条目会被 validate-data 拒绝）。");
  process.exit(1);
}

const maxPerSource = 12;
const majorPattern =
  /\b(introducing|announcing|launch(es|ed)?|releas(e|es|ed|ing)|unveils?|acqui(res?|sition)|GPT-?\d|Claude|Gemini \d|Llama|Mistral|DeepSeek|Qwen|Grok|Nemotron|open[- ](source|weights?|model))/i;

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const normalizeUrl = (value) =>
  String(value || "").trim().toLowerCase().replace(/[?#].*$/, "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function decode(value) {
  return value
    .replace(/<!\[CDATA\[|\]\]>/g, "")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&amp;/g, "&")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseFeed(xml) {
  const entries = xml.match(/<(item|entry)[\s>][\s\S]*?<\/\1>/g) || [];
  return entries.map((entry) => {
    const tag = (name) => decode((entry.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`)) || [])[1] || "");
    const atomLink =
      (entry.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/) || entry.match(/<link[^>]*href="([^"]+)"/) || [])[1];
    return {
      title: tag("title"),
      url: tag("link") || decode(atomLink || ""),
      publishedAt: Date.parse(tag("pubDate") || tag("published") || tag("dc:date") || tag("updated")),
      summary: (tag("description") || tag("summary")).slice(0, 280),
    };
  });
}

// 用 curl 而不是 fetch：本机 Node 16 没有内置 fetch。
function fetchFeed(source) {
  return new Promise((resolve) => {
    const options = { maxBuffer: 32 * 1024 * 1024 };
    const curlArgs = ["-sSfL", "--compressed", "--max-time", "25", "-A", "Mozilla/5.0 (compatible; feed-reader)", source.feedUrl];
    execFile("curl", curlArgs, options, (error, stdout, stderr) => {
      if (error) {
        resolve({ source, error: stderr.trim().split("\n")[0] || error.message });
        return;
      }
      const entries = parseFeed(stdout);
      resolve(entries.length ? { source, entries } : { source, error: "没有解析到条目" });
    });
  });
}

const sources = readJson("data/sources.json").sources.filter((source) => source.hasRss && source.feedUrl);
const published = new Set(
  readJson("data/news-history.json").editions.flatMap((edition) => edition.items || []).map((item) => normalizeUrl(item.sourceUrl)),
);
const now = Date.now();
const cutoff = now - days * 86400000;
const results = await Promise.all(sources.map(fetchFeed));
const failures = results.filter((result) => result.error).map(({ source, error }) => ({ sourceId: source.id, error }));
const seen = new Set();
const candidates = [];

for (const { source, entries = [] } of results) {
  // 论文源一天几百篇，不进入这份清单，需要时单独检索。
  if (source.id.startsWith("arxiv-")) {
    continue;
  }
  const fresh = entries
    .filter((entry) => entry.title && entry.url && entry.publishedAt >= cutoff && entry.publishedAt <= now)
    .sort((a, b) => b.publishedAt - a.publishedAt);
  let kept = 0;

  for (const entry of fresh) {
    const key = normalizeUrl(entry.url);
    if (kept >= maxPerSource || published.has(key) || seen.has(key)) {
      continue;
    }
    seen.add(key);
    kept += 1;
    candidates.push({
      ...entry,
      publishedAt: new Date(entry.publishedAt).toISOString(),
      sourceId: source.id,
      trustLevel: source.trustLevel,
      major: source.trustLevel === "official" && majorPattern.test(entry.title),
    });
  }
}

candidates.sort((a, b) => Number(b.major) - Number(a.major) || b.publishedAt.localeCompare(a.publishedAt));

if (asJson) {
  console.log(JSON.stringify({ days, feeds: sources.length, failures, candidates }, null, 2));
} else {
  console.log(`近 ${days} 天未发布候选：${candidates.length} 条（读取 ${sources.length - failures.length}/${sources.length} 个 RSS）`);
  for (const item of candidates) {
    console.log(`${item.major ? "★" : " "} ${item.publishedAt.slice(0, 16)}Z [${item.sourceId}] ${item.title}\n    ${item.url}`);
  }
  if (failures.length) {
    console.log(`读取失败：${failures.map((item) => `${item.sourceId}（${item.error}）`).join("、")}`);
  }
}

if (failures.length === sources.length) {
  console.error("所有 RSS 都读取失败：这是网络故障，不能记录成「没有新闻」。");
  console.error("如果是在 Codex 里运行：默认沙箱没有网络，请用 require_escalated 权限重新运行本命令（与 git pull 相同）。");
  process.exit(2);
}
