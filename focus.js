// 今日焦点页：一页讲清一件事。内容来自条目的 `focus` 字段，写法见 docs/news-writing-guide.md。
const focusShell = document.querySelector("#focusShell");

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isValidSourceUrl(sourceUrl) {
  try {
    const url = new URL(sourceUrl);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

async function fetchJson(path) {
  const response = await fetch(path, { cache: "no-cache" });

  if (!response.ok) {
    throw new Error(`${path} returned ${response.status}`);
  }

  return response.json();
}

async function findItem(newsId) {
  const current = await fetchJson("./data/news.json");
  const currentItem = current.items?.find((entry) => entry.id === newsId);

  if (currentItem) {
    return { item: currentItem, edition: current.edition };
  }

  const history = await fetchJson("./data/news-history.json");

  for (const edition of history.editions || []) {
    const item = edition.items?.find((entry) => entry.id === newsId);

    if (item) {
      return { item, edition };
    }
  }

  return null;
}

let sectionNumber = 0;

function nextIndex(label) {
  sectionNumber += 1;
  return `${String(sectionNumber).padStart(2, "0")} · ${label}`;
}

function renderExplainer(explainer) {
  if (!explainer?.image) {
    return "";
  }

  return `
    <section class="focus-section" aria-labelledby="focus-explainer-title">
      <p class="focus-index">${nextIndex("图解")}</p>
      <h2 id="focus-explainer-title">${escapeHtml(explainer.title || "原理图解")}</h2>
      ${explainer.note ? `<p class="focus-note">${escapeHtml(explainer.note)}</p>` : ""}
      <figure class="focus-explainer">
        <a href="${escapeHtml(explainer.image)}" target="_blank" rel="noopener" aria-label="在新窗口打开大图">
          <img src="${escapeHtml(explainer.image)}" alt="${escapeHtml(explainer.alt || explainer.title || "原理图解")}" loading="lazy" />
        </a>
        <figcaption>点图片可打开大图。图中「背景」和「示意」是本站补充，不是原文内容。</figcaption>
      </figure>
    </section>
  `;
}

function renderHeadline(headline, fallback) {
  if (!Array.isArray(headline) || !headline.length) {
    return escapeHtml(fallback);
  }

  return headline
    .map((part) => (part.em ? `<em>${escapeHtml(part.text)}</em>` : escapeHtml(part.text)))
    .join("");
}

function renderBoard(board) {
  if (!board?.tracks?.length) {
    return "";
  }

  return `
    <section class="focus-section" aria-labelledby="focus-board-title">
      <p class="focus-index">${nextIndex("全局")}</p>
      <h2 id="focus-board-title">${escapeHtml(board.title)}</h2>
      ${board.note ? `<p class="focus-note">${escapeHtml(board.note)}</p>` : ""}
      <div class="focus-board" style="--track-count: ${board.tracks.length}">
        ${board.tracks
          .map(
            (track, index) => `
              <div class="focus-track">
                <header>
                  <span class="focus-track-no">${String(index + 1).padStart(2, "0")}</span>
                  <strong>${escapeHtml(track.name)}</strong>
                  ${track.subtitle ? `<small>${escapeHtml(track.subtitle)}</small>` : ""}
                </header>
                <ul>
                  ${track.items
                    .map(
                      (entry) => `
                        <li>
                          <b>${escapeHtml(entry.model)}</b>
                          <span>${escapeHtml(entry.fact)}</span>
                        </li>`,
                    )
                    .join("")}
                </ul>
              </div>`,
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderFacts(item, focus) {
  const facts = Array.isArray(item.keyFacts) ? item.keyFacts.filter((fact) => fact?.value) : [];

  if (!facts.length) {
    return "";
  }

  return `
    <section class="focus-section" aria-labelledby="focus-facts-title">
      <p class="focus-index">${nextIndex("数字")}</p>
      <h2 id="focus-facts-title">${escapeHtml(focus.factsTitle || "关键数字")}</h2>
      <ul class="focus-facts">
        ${facts
          .map(
            (fact) => `
              <li>
                <span class="focus-fact-label">${escapeHtml(fact.label)}</span>
                <strong>${escapeHtml(fact.value)}</strong>
                ${fact.note ? `<small class="focus-fact-note">${escapeHtml(fact.note)}</small>` : ""}
              </li>`,
          )
          .join("")}
      </ul>
      ${focus.factsNote ? `<p class="focus-note focus-note-after">${escapeHtml(focus.factsNote)}</p>` : ""}
    </section>
  `;
}

function renderDebatePanel(tab, index) {
  return `
    <div class="focus-debate-panel" role="tabpanel" id="focus-panel-${index}" aria-labelledby="focus-tab-${index}" ${index === 0 ? "" : "hidden"}>
      <div class="focus-debate-source">
        <span class="focus-tag">原文写了什么</span>
        <ul>${tab.source.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>
      </div>
      <div class="focus-debate-take">
        <span class="focus-tag focus-tag-take">本站看法</span>
        <p>${escapeHtml(tab.take)}</p>
      </div>
    </div>
  `;
}

function renderDebate(debate) {
  if (!debate?.tabs?.length) {
    return "";
  }

  return `
    <section class="focus-section" aria-labelledby="focus-debate-title">
      <p class="focus-index">${nextIndex("论点")}</p>
      <h2 id="focus-debate-title">${escapeHtml(debate.question)}</h2>
      ${debate.note ? `<p class="focus-note">${escapeHtml(debate.note)}</p>` : ""}
      <div class="focus-debate">
        <div class="focus-debate-tabs" role="tablist" aria-label="${escapeHtml(debate.question)}">
          ${debate.tabs
            .map(
              (tab, index) => `
                <button type="button" role="tab" id="focus-tab-${index}" aria-controls="focus-panel-${index}"
                  aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${escapeHtml(tab.label)}</button>`,
            )
            .join("")}
        </div>
        ${debate.tabs.map(renderDebatePanel).join("")}
      </div>
    </section>
  `;
}

function renderDesk(desk) {
  if (!desk?.take) {
    return "";
  }

  const forWhom = Array.isArray(desk.forWhom) ? desk.forWhom : [];

  return `
    <section class="focus-section focus-desk" aria-labelledby="focus-desk-title">
      <p class="focus-index">${nextIndex("本站判断")}</p>
      <h2 id="focus-desk-title" class="focus-desk-take">${escapeHtml(desk.take)}</h2>
      ${forWhom.length
        ? `<dl class="focus-for-whom">
            ${forWhom.map((entry) => `<div><dt>${escapeHtml(entry.who)}</dt><dd>${escapeHtml(entry.what)}</dd></div>`).join("")}
          </dl>`
        : ""}
    </section>
  `;
}

function bindDebateTabs() {
  const tabs = [...focusShell.querySelectorAll('[role="tab"]')];

  const select = (nextTab) => {
    for (const tab of tabs) {
      const selected = tab === nextTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
    }
  };

  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];

      if (!step) {
        return;
      }

      const next = tabs[(index + step + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  }
}

function renderFocus(item, edition) {
  const focus = item.focus;
  const sourceName = item.sourceName || item.source;
  const date = String(item.publishedAt || "").slice(0, 10);
  const detailHref = `./news-detail.html?id=${encodeURIComponent(item.id)}${edition?.id ? `&edition=${encodeURIComponent(edition.id)}` : ""}`;
  const originalLink = isValidSourceUrl(item.sourceUrl)
    ? `<a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">读原文 ↗</a>`
    : "";

  document.title = `${item.title} | AI Watchtower 今日焦点`;
  sectionNumber = 0;

  focusShell.innerHTML = `
    <header class="focus-hero">
      <p class="focus-kicker">${escapeHtml(focus.kicker || "今日焦点")}</p>
      <h1 class="focus-title">${renderHeadline(focus.headline, item.title)}</h1>
      <p class="focus-lede">${escapeHtml(focus.lede || item.body)}</p>
      <p class="focus-meta">
        <span>${escapeHtml(date)}</span>
        <span>${escapeHtml(sourceName)}</span>
        ${originalLink}
      </p>
    </header>

    ${renderExplainer(focus.explainer)}
    ${renderBoard(focus.board)}
    ${renderFacts(item, focus)}
    ${renderDebate(focus.debate)}
    ${renderDesk(focus.desk)}

    <footer class="focus-source">
      <p>${escapeHtml(focus.sourceLine || "")}</p>
      <nav aria-label="继续阅读">
        <a href="${escapeHtml(detailHref)}">核验边界与下一步 →</a>
        ${originalLink}
        <a href="./#feed">返回新闻流</a>
      </nav>
    </footer>
  `;

  bindDebateTabs();
}

function renderMessage(title, message) {
  focusShell.innerHTML = `
    <p class="focus-kicker">今日焦点</p>
    <h1 class="focus-title">${escapeHtml(title)}</h1>
    <p class="focus-lede">${escapeHtml(message)}</p>
    <p class="focus-meta"><a href="./#feed">返回新闻流</a></p>
  `;
}

async function loadFocus() {
  const newsId = new URLSearchParams(window.location.search).get("id");

  if (!newsId) {
    renderMessage("没有指定条目。", "请从首页进入今日焦点。");
    return;
  }

  try {
    const found = await findItem(newsId);

    if (!found) {
      renderMessage("找不到这条新闻。", "它可能已经从当前期次移到归档。");
      return;
    }

    if (!found.item.focus) {
      window.location.replace(`./news-detail.html?id=${encodeURIComponent(newsId)}`);
      return;
    }

    renderFocus(found.item, found.edition);
  } catch (error) {
    console.error(error);
    renderMessage("今日焦点暂时无法读取。", "请稍后刷新，或返回首页查看新闻流。");
  }
}

loadFocus();
