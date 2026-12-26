// Interactive Portfolio Controller — Chu Thị Hoài Thương
// Airy Pastel Pink Theme + 1/6 Sticky Animated Left Navigation Rail + Clean Word Attachments
(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const DEFAULT_PORTRAIT_SRC = "assets/editorial/hero-portrait.svg";
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsHover =
    window.matchMedia && window.matchMedia("(hover: hover)").matches;

  document.documentElement.classList.add("js-ready");
  if (!prefersReducedMotion) {
    document.documentElement.classList.add("is-entering");
  }

  const ICONS = {
    folder: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    users: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3z"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
    chatgpt: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a4.5 4.5 0 0 1 4.5 4.5v1a4.5 4.5 0 0 1 3.5 4.4A4.5 4.5 0 0 1 16.5 17H15a4.5 4.5 0 0 1-7.5 1.5A4.5 4.5 0 0 1 4 14.2a4.5 4.5 0 0 1 2.2-3.9A4.5 4.5 0 0 1 12 3z"/><circle cx="12" cy="12" r="2.2"/></svg>`,
    gemini: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M12 2C12 8.2 15.8 12 22 12C15.8 12 12 15.8 12 22C12 15.8 8.2 12 2 12C8.2 12 12 8.2 12 2Z"/></svg>`,
    grok: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><line x1="5" y1="19" x2="19" y2="5"/><path d="M8 5h11v11"/></svg>`,
    canva: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.2 9.2A4.5 4.5 0 1 0 15.2 14.8"/></svg>`,
    trello: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="6.5" y="6.5" width="4" height="10" rx="1"/><rect x="13.5" y="6.5" width="4" height="6" rx="1"/></svg>`,
    docs: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>`,
    drive: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><polygon points="9 3 15 3 21 14 15 14"/><polygon points="3 14 9 3 12 8.5 6 19.5"/><polygon points="6 19.5 18 19.5 21 14 9 14"/></svg>`,
    scholar: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="9" y1="8" x2="16" y2="8"/><line x1="9" y1="12" x2="14" y2="12"/></svg>`,
    book: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    sprout: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22V10"/><path d="M12 13C7 13 4 10 4 5c5 0 8 3 8 8z"/><path d="M12 10c5 0 8-3 8-8-5 0-8 3-8 8z"/></svg>`,
    docTiny: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildOfficeViewerUrl(relPath) {
    return `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(data.liveBaseUrl + relPath)}`;
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_e) {}
      document.body.removeChild(ta);
      resolve();
    });
  }

  function buildProjectThumbnail(project) {
    const shortNum = project.shortNum || project.number;

    if (project.id === "bt1") {
      return `
        <div class="project-thumb project-thumb--dark-rose">
          <div class="thumb-top-row">
            <span>${escapeHtml(shortNum)}</span>
            <span class="thumb-badge">5 THƯ MỤC</span>
          </div>
          <p class="thumb-headline">Hệ thống lưu trữ dữ liệu khoa học</p>
          <div class="thumb-mini-viz">
            <div class="mini-tree-row"><span>DU_LIEU_CA_NHAN/</span><span>Gốc</span></div>
            <div class="mini-tree-row"><span>01_Hoc_tap · 02_Media</span><span>Drive</span></div>
            <div class="mini-tree-row"><span>ThucHanh_HoaiThuong</span><span>30 ảnh</span></div>
          </div>
        </div>
      `;
    }

    if (project.id === "bt2") {
      return `
        <div class="project-thumb project-thumb--blush-light">
          <div class="thumb-top-row">
            <span>${escapeHtml(shortNum)}</span>
            <span class="thumb-badge">16 NGUỒN</span>
          </div>
          <p class="thumb-headline">Thẩm định tài liệu học thuật Toán 8</p>
          <div class="thumb-mini-viz">
            <div class="mini-score-bars">
              <div class="mini-bar-row"><span>Hạng A</span><div class="mini-bar-track"><div class="mini-bar-fill" style="width:88%"></div></div><span>7 nguồn</span></div>
              <div class="mini-bar-row"><span>Hạng B</span><div class="mini-bar-track"><div class="mini-bar-fill" style="width:96%"></div></div><span>8 nguồn</span></div>
              <div class="mini-bar-row"><span>Hạng D</span><div class="mini-bar-track"><div class="mini-bar-fill mini-bar-fill--soft" style="width:16%"></div></div><span>1 nguồn</span></div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.id === "bt3") {
      return `
        <div class="project-thumb project-thumb--dusty-split">
          <div class="thumb-top-row">
            <span>${escapeHtml(shortNum)}</span>
            <span class="thumb-badge">NHÓM 15</span>
          </div>
          <p class="thumb-headline">Điều phối cộng tác Trello &amp; Google Docs</p>
          <div class="thumb-mini-viz">
            <div class="mini-kanban">
              <div class="mini-kanban-col"><strong>Cần làm</strong><div class="mini-kanban-bar"></div><div class="mini-kanban-bar mini-kanban-bar--deep"></div></div>
              <div class="mini-kanban-col"><strong>Đang làm</strong><div class="mini-kanban-bar mini-kanban-bar--deep"></div><div class="mini-kanban-bar"></div></div>
              <div class="mini-kanban-col"><strong>Hoàn tất</strong><div class="mini-kanban-bar"></div><div class="mini-kanban-bar"></div></div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.id === "bt4") {
      return `
        <div class="project-thumb project-thumb--rose-soft">
          <div class="thumb-top-row">
            <span>${escapeHtml(shortNum)}</span>
            <span class="thumb-badge">9 PROMPTS</span>
          </div>
          <p class="thumb-headline">Kỹ thuật Prompt Engineering học thuật</p>
          <div class="thumb-mini-viz">
            <div class="mini-prompt-stack">
              <div class="mini-prompt-tier"><span>01 · Cơ bản</span><strong>3 tác vụ</strong></div>
              <div class="mini-prompt-tier"><span>02 · Cải tiến</span><strong>4 mục</strong></div>
              <div class="mini-prompt-tier"><span>03 · Nâng cao (CoT)</span><strong>20/20đ</strong></div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.id === "bt5") {
      return `
        <div class="project-thumb project-thumb--framed-infographic">
          <div class="thumb-top-row">
            <span>${escapeHtml(shortNum)}</span>
            <span class="thumb-badge">CANVA A4</span>
          </div>
          <div class="framed-art-wrap">
            <img src="${escapeHtml(project.previewImage)}" alt="Infographic STEM ứng dụng ChatGPT, Gemini và Grok 2 thiết kế trên Canva" loading="lazy">
          </div>
          <div class="thumb-caption-strip">
            <span>ChatGPT · Gemini · Grok 2</span>
            <span>STEM</span>
          </div>
        </div>
      `;
    }

    return `
      <div class="project-thumb project-thumb--framed-ethics">
        <div class="thumb-top-row">
          <span>${escapeHtml(shortNum)}</span>
          <span class="thumb-badge">7 NGUYÊN TẮC</span>
        </div>
        <div class="framed-art-wrap">
          <img src="${escapeHtml(project.previewImage)}" alt="Infographic Bộ 7 nguyên tắc sử dụng AI có trách nhiệm trong học thuật" loading="lazy">
        </div>
        <div class="thumb-caption-strip">
          <span>Chính sách ĐHQGHN</span>
          <span>Liêm chính AI</span>
        </div>
      </div>
    `;
  }

  // Render 6 Exercise Cards with clean "Word" download pill
  const projectsGrid = document.getElementById("projects-grid");

  function renderProjects(filter) {
    const list = filter === "all"
      ? data.projects
      : data.projects.filter((p) => p.category === filter);

    projectsGrid.innerHTML = list
      .map(
        (project, idx) => `
        <article class="project-card" role="button" tabindex="0" data-project-id="${escapeHtml(project.id)}" data-stagger style="--stagger-i:${idx}" aria-label="Mở báo cáo chi tiết ${escapeHtml(project.number)}: ${escapeHtml(project.title)}">
          ${buildProjectThumbnail(project)}
          <div class="project-card-body">
            <h3 class="project-meta-title">${escapeHtml(project.shortTitle)}</h3>
            <p class="project-meta-impact">${escapeHtml(project.impactStat || "")}</p>
            <div class="project-card-foot">
              <a class="doc-quick-link" href="${escapeHtml(project.docFile.path)}" download="${escapeHtml(project.docFile.name)}" data-stop-card="true" title="Tải file Word (${escapeHtml(project.docFile.size)})">
                ${ICONS.docTiny}
                <span>Word</span>
              </a>
              <span class="round-arrow-badge" aria-hidden="true">→</span>
            </div>
          </div>
        </article>
      `
      )
      .join("");
    observeStaggerElements(projectsGrid);
  }

  function renderGoals() {
    const el = document.getElementById("goals-list");
    el.innerHTML = data.learningGoals
      .map(
        (goal, idx) => `
        <li class="goal-item" data-stagger style="--stagger-i:${idx}">
          <span class="goal-icon">${ICONS[goal.icon] || ICONS.sparkles}</span>
          <div class="goal-content">
            <h3>${escapeHtml(goal.title)}</h3>
            <p>${escapeHtml(goal.desc)}</p>
          </div>
        </li>
      `
      )
      .join("");
  }

  function renderTools() {
    const el = document.getElementById("tools-grid");
    el.innerHTML = data.tools
      .map(
        (tool, idx) => `
        <li class="tool-item" data-stagger style="--stagger-i:${idx}">
          <span class="tool-tile">${ICONS[tool.icon] || ICONS.sparkles}</span>
          <div class="tool-info">
            <span class="tool-name">${escapeHtml(tool.name)}</span>
            <span class="tool-role">${escapeHtml(tool.role)}</span>
          </div>
        </li>
      `
      )
      .join("");
  }

  function renderReflections() {
    const el = document.getElementById("reflections-grid");
    const icons = [ICONS.book, ICONS.compass, ICONS.sprout];
    el.innerHTML = data.reflections
      .map(
        (item, idx) => `
        <article class="reflection-card" data-stagger style="--stagger-i:${idx}">
          <div class="reflection-head">
            <span class="reflection-avatar" aria-hidden="true">${icons[idx] || ICONS.sparkles}</span>
            <div class="reflection-meta">
              <strong>${escapeHtml(item.label)}</strong>
              <span class="reflection-stars">✦ ${escapeHtml(item.sub)}</span>
            </div>
          </div>
          <p class="reflection-text">${escapeHtml(item.quote)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderPrinciples() {
    const el = document.getElementById("principles-grid");
    el.innerHTML = data.aiPrinciples
      .map(
        (item, idx) => `
        <li class="principle-item" data-stagger style="--stagger-i:${idx}">
          <div class="principle-head">
            <span class="principle-num">${escapeHtml(item.num)}</span>
            <h4>${escapeHtml(item.title)}</h4>
          </div>
          <p>${escapeHtml(item.desc)}</p>
        </li>
      `
      )
      .join("");
  }

  // Modal Management
  let activeModal = null;
  let lastTriggerEl = null;
  let currentProjectIndex = 0;

  function openModal(modalEl, triggerEl) {
    if (!modalEl) return;
    lastTriggerEl = triggerEl || document.activeElement;
    modalEl.hidden = false;
    activeModal = modalEl;
    document.body.style.overflow = "hidden";
    const closeBtn = modalEl.querySelector("[data-close-modal], .lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalEl) {
    const target = modalEl || activeModal;
    if (!target) return;
    target.hidden = true;
    if (target === activeModal) {
      activeModal = null;
      document.body.style.overflow = "";
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
    }
  }

  // Build Case Study Modal (Clean "Word" attachment + Zero References section)
  function buildProjectDetailBody(project) {
    const overviewParts = [];
    const dataParts = [];
    const evidenceParts = [];

    const viewerUrl = buildOfficeViewerUrl(project.docFile.path);
    const wordBannerHtml = `
      <div class="word-attach-box">
        <div class="word-attach-info">
          <span class="word-icon-badge" aria-hidden="true">WORD</span>
          <div>
            <h4>Word: ${escapeHtml(project.docFile.title)}</h4>
            <p>${escapeHtml(project.docFile.name)} · ${escapeHtml(project.docFile.size)}</p>
          </div>
        </div>
        <div class="word-attach-actions">
          <a class="pill-btn pill-btn--pastel pill-btn--sm" href="${escapeHtml(project.docFile.path)}" download="${escapeHtml(project.docFile.name)}">
            <span>Tải Word</span>
          </a>
          <a class="pill-btn pill-btn--outline pill-btn--sm" href="${escapeHtml(viewerUrl)}" target="_blank" rel="noopener noreferrer">
            <span>Xem Word trực tuyến ↗</span>
          </a>
        </div>
      </div>
    `;

    if (project.toolsUsed && project.toolsUsed.length) {
      overviewParts.push(`
        <div class="case-tool-strip" aria-label="Công cụ và kỹ thuật áp dụng">
          ${project.toolsUsed.map((t) => `<span class="case-tool-chip">${escapeHtml(t)}</span>`).join("")}
        </div>
      `);
    }

    overviewParts.push(`
      <div class="acad-card">
        <h3 class="acad-sub-h">I. Mục tiêu &amp; Sản phẩm minh chứng</h3>
        <div class="case-summary-grid">
          <div class="case-info-box">
            <p class="case-box-label">Mục tiêu bài tập</p>
            <p>${escapeHtml(project.objective)}</p>
          </div>
          <div class="case-info-box case-info-box--pink">
            <p class="case-box-label">Sản phẩm minh chứng</p>
            <p>${escapeHtml(project.deliverables)}</p>
          </div>
        </div>
      </div>
    `);

    if (project.topicDetail) {
      overviewParts.push(`
        <div class="case-info-box">
          <p class="case-box-label">Đề tài &amp; Phạm vi nghiên cứu</p>
          <p>${escapeHtml(project.topicDetail)}</p>
        </div>
      `);
    }

    if (project.teamInfo) {
      overviewParts.push(`
        <div class="case-info-box">
          <p class="case-box-label">Thông tin dự án nhóm</p>
          <p>${escapeHtml(project.teamInfo)}</p>
        </div>
      `);
    }

    overviewParts.push(`
      <div class="acad-card">
        <h3 class="acad-sub-h">II. Quá trình thực hiện</h3>
        <ul class="case-list">
          ${project.process.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
        </ul>
      </div>
    `);

    overviewParts.push(`
      <div class="quote-callout">
        <p class="case-box-label">III. Kết quả &amp; Bài học rút ra</p>
        <p><i>${escapeHtml(project.outcome)}</i></p>
      </div>
    `);

    // TAB 2: DATA & INTERACTIVE MODULES
    if (project.folderTree) {
      dataParts.push(`
        <div class="acad-card">
          <h3 class="acad-sub-h">I. Cấu trúc thư mục chuẩn hóa</h3>
          <div class="folder-tree-box">
            ${project.folderTree
              .map(
                (item) => `
              <div class="folder-row ${item.level === 1 ? "folder-row--child" : ""}">
                <span>${item.level === 1 ? "├── " : ""}${escapeHtml(item.name)}</span>
                <span class="folder-note">${escapeHtml(item.note)}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `);
    }

    if (project.explorerSteps) {
      dataParts.push(`
        <div class="acad-card">
          <h3 class="acad-sub-h">II. Quy trình thực hành Windows File Explorer</h3>
          <div class="data-table-wrap">
            <table class="editorial-table">
              <thead><tr><th>Nhóm thao tác</th><th>Chi tiết thực hành</th></tr></thead>
              <tbody>
                ${project.explorerSteps
                  .map((row) => `<tr><td><b>${escapeHtml(row.step)}</b></td><td>${escapeHtml(row.detail)}</td></tr>`)
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `);
    }

    if (project.sourcesTable) {
      dataParts.push(`
        <div class="acad-card">
          <h3 class="acad-sub-h">Bảng xếp hạng độ tin cậy 16 nguồn học thuật (Thang 15 điểm)</h3>
          <div class="rank-filter-bar" role="group" aria-label="Lọc nguồn theo xếp hạng độ tin cậy">
            <button type="button" class="prompt-pill is-active" data-rank-filter="ALL">Tất cả (16)</button>
            <button type="button" class="prompt-pill" data-rank-filter="A">Hạng A · Rất tin cậy (7)</button>
            <button type="button" class="prompt-pill" data-rank-filter="B">Hạng B · Tin cậy (8)</button>
            <button type="button" class="prompt-pill" data-rank-filter="D">Hạng D · Đối chiếu (1)</button>
          </div>
          <div class="data-table-wrap">
            <table class="editorial-table" id="bt2-sources-table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>Tài liệu &amp; Nguồn</th>
                  <th>TG·XB·PP·TD·CN</th>
                  <th>Tổng</th>
                  <th>Hạng</th>
                  <th>Nhận định chính</th>
                </tr>
              </thead>
              <tbody>
                ${project.sourcesTable
                  .map(
                    (row) => `
                  <tr data-source-rank="${escapeHtml(row.rank)}">
                    <td class="num-cell">${row.stt}</td>
                    <td><b>${escapeHtml(row.doc)}</b></td>
                    <td class="num-cell">${escapeHtml(row.scores)}</td>
                    <td class="num-cell">${row.total}/15</td>
                    <td class="num-cell"><span class="rank-chip rank-chip--${escapeHtml(row.rank)}">${escapeHtml(row.rank)}</span></td>
                    <td>${escapeHtml(row.note)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `);
    }

    if (project.challengesTable) {
      dataParts.push(`
        <div class="acad-card">
          <h3 class="acad-sub-h">Khó khăn gặp phải &amp; Giải pháp khắc phục</h3>
          <div class="data-table-wrap">
            <table class="editorial-table">
              <thead><tr><th>Khó khăn trong quá trình cộng tác</th><th>Cách khắc phục thực tế</th></tr></thead>
              <tbody>
                ${project.challengesTable
                  .map((r) => `<tr><td>${escapeHtml(r.challenge)}</td><td>${escapeHtml(r.solution)}</td></tr>`)
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `);
    }

    if (project.promptExperiments) {
      dataParts.push(`
        <div class="acad-card">
          <h3 class="acad-sub-h">I. So sánh trực tiếp 9 phiên bản Prompt (Cơ bản → Nâng cao)</h3>
          <div class="prompt-lab" id="prompt-lab">
            <div class="prompt-lab-controls">
              <div class="prompt-task-pills" role="group" aria-label="Chọn tác vụ thực nghiệm">
                ${project.promptExperiments
                  .map(
                    (_exp, i) => `
                  <button type="button" class="prompt-pill ${i === 0 ? "is-active" : ""}" data-prompt-task="${i}">
                    Tác vụ ${i + 1}
                  </button>
                `
                  )
                  .join("")}
              </div>
              <div class="prompt-version-pills" role="group" aria-label="Chọn phiên bản Prompt">
                <button type="button" class="prompt-pill prompt-pill--ver" data-prompt-ver="basic">Cơ bản</button>
                <button type="button" class="prompt-pill prompt-pill--ver" data-prompt-ver="improved">Cải tiến</button>
                <button type="button" class="prompt-pill prompt-pill--ver is-active" data-prompt-ver="advanced">Nâng cao</button>
              </div>
            </div>
            <div class="prompt-output-card" id="prompt-lab-output" aria-live="polite"></div>
          </div>
        </div>
      `);
    }

    if (project.promptScores) {
      dataParts.push(`
        <div class="acad-card">
          <h3 class="acad-sub-h">II. Bảng điểm đối chứng 9 phiên bản (Thang 1–5)</h3>
          <div class="data-table-wrap">
            <table class="editorial-table">
              <thead>
                <tr>
                  <th>Tác vụ</th>
                  <th>Phiên bản</th>
                  <th>Chính xác</th>
                  <th>Đầy đủ</th>
                  <th>Cấu trúc</th>
                  <th>Phù hợp</th>
                  <th>Nhận xét thực nghiệm</th>
                </tr>
              </thead>
              <tbody>
                ${project.promptScores
                  .map(
                    (row) => `
                  <tr>
                    <td>${escapeHtml(row.task)}</td>
                    <td><b>${escapeHtml(row.version)}</b></td>
                    <td class="num-cell">${row.acc}</td>
                    <td class="num-cell">${row.comp}</td>
                    <td class="num-cell">${row.struct}</td>
                    <td class="num-cell">${row.fit}</td>
                    <td>${escapeHtml(row.note)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `);
    }

    if (project.promptTips) {
      dataParts.push(`
        <div class="acad-card">
          <h3 class="acad-sub-h">III. 8 nguyên tắc viết Prompt hiệu quả</h3>
          <ul class="case-list">
            ${project.promptTips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("")}
          </ul>
        </div>
      `);
    }

    if (project.beforeAfter) {
      dataParts.push(`
        <div class="acad-card">
          <h3 class="acad-sub-h">I. So sánh Trước &amp; Sau: Draft 1 ↔ Bản hoàn thiện Canva</h3>
          <div class="ba-compare">
            <div class="ba-labels">
              <span>← ${escapeHtml(project.beforeAfter.beforeLabel)}</span>
              <span>${escapeHtml(project.beforeAfter.afterLabel)} →</span>
            </div>
            <div class="ba-stage" id="ba-stage" style="--split: 46%">
              <img class="ba-img ba-img--after" src="${escapeHtml(project.beforeAfter.afterSrc)}" alt="${escapeHtml(project.beforeAfter.afterLabel)}">
              <img class="ba-img ba-img--before" src="${escapeHtml(project.beforeAfter.beforeSrc)}" alt="${escapeHtml(project.beforeAfter.beforeLabel)}">
              <div class="ba-divider" aria-hidden="true"><span class="ba-handle">↔</span></div>
            </div>
            <div class="ba-range-row">
              <label for="ba-slider">Kéo thanh trượt để đối chiếu:</label>
              <input class="ba-range" id="ba-slider" type="range" min="0" max="100" value="46" aria-label="Thanh trượt so sánh bản nháp Draft 1 và Infographic hoàn thiện Canva">
            </div>
          </div>
        </div>
      `);
    }

    if (project.aiMatrix) {
      dataParts.push(`
        <div class="acad-card">
          <h3 class="acad-sub-h">II. Ma trận điều phối 3 công cụ AI tạo sinh</h3>
          <div class="data-table-wrap">
            <table class="editorial-table">
              <thead><tr><th>Công cụ AI</th><th>Vai trò phân công</th><th>Thế mạnh nổi bật</th><th>Kiểm soát &amp; Biên tập của sinh viên</th></tr></thead>
              <tbody>
                ${project.aiMatrix
                  .map(
                    (row) => `
                  <tr>
                    <td><b>${escapeHtml(row.tool)}</b></td>
                    <td>${escapeHtml(row.role)}</td>
                    <td>${escapeHtml(row.strength)}</td>
                    <td>${escapeHtml(row.control)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `);
    }

    if (project.ethicsAnalysis) {
      dataParts.push(`
        <div class="acad-card">
          <h3 class="acad-sub-h">Phân tích 3 vấn đề đạo đức học thuật khi dùng AI</h3>
          <div class="case-summary-grid">
            ${project.ethicsAnalysis
              .map(
                (item) => `
              <div class="case-info-box">
                <p class="case-box-label">${escapeHtml(item.title)}</p>
                <p>${escapeHtml(item.detail)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `);
    }

    const hasEvidence = project.evidenceImages && project.evidenceImages.length > 0;
    if (hasEvidence) {
      evidenceParts.push(`
        <div class="acad-card">
          <h3 class="acad-sub-h">Hình ảnh minh chứng trích xuất từ báo cáo Word</h3>
          <p class="hint-banner" style="margin-bottom:14px"><span aria-hidden="true">▸</span> Nhấp vào từng hình ảnh để phóng to toàn màn hình.</p>
          <div class="evidence-grid">
            ${project.evidenceImages
              .map(
                (img) => `
              <button type="button" class="evidence-card" data-lightbox-src="${escapeHtml(img.src)}" data-lightbox-caption="${escapeHtml(img.caption)}">
                <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption)}" loading="lazy">
                <span>${escapeHtml(img.caption)}</span>
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `);
    } else {
      evidenceParts.push(`
        <div class="case-info-box">
          <p class="case-box-label">Minh chứng dưới dạng báo cáo văn bản &amp; bảng số liệu</p>
          <p>Toàn bộ minh chứng của bài tập này là báo cáo văn bản học thuật kèm 3 bảng tổng hợp đánh giá 16 nguồn (xem tại thẻ <b>Dữ liệu &amp; Tương tác</b> hoặc tải trực tiếp <b>Word</b> ở trên).</p>
        </div>
      `);
    }

    const evidenceCountLabel = hasEvidence ? `Minh chứng ảnh (${project.evidenceImages.length})` : "Minh chứng";

    return `
      ${wordBannerHtml}
      <div class="case-tabs" role="tablist" aria-label="Chuyển mục trong báo cáo chi tiết">
        <button type="button" class="case-tab-btn is-active" role="tab" aria-selected="true" data-case-tab="overview">Nội dung &amp; Quy trình</button>
        <button type="button" class="case-tab-btn" role="tab" aria-selected="false" data-case-tab="data">Dữ liệu &amp; Tương tác</button>
        <button type="button" class="case-tab-btn" role="tab" aria-selected="false" data-case-tab="evidence">${escapeHtml(evidenceCountLabel)}</button>
      </div>
      <div class="case-tab-panel" data-case-panel="overview">${overviewParts.join("")}</div>
      <div class="case-tab-panel" data-case-panel="data" hidden>${dataParts.join("")}</div>
      <div class="case-tab-panel" data-case-panel="evidence" hidden>${evidenceParts.join("")}</div>
    `;
  }

  function hydrateProjectModal(project) {
    const body = document.getElementById("modal-project-body");

    const tabBtns = body.querySelectorAll("[data-case-tab]");
    const tabPanels = body.querySelectorAll("[data-case-panel]");
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.caseTab;
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        tabPanels.forEach((panel) => {
          panel.hidden = panel.dataset.casePanel !== target;
        });
      });
    });

    const rankBtns = body.querySelectorAll("[data-rank-filter]");
    const sourceRows = body.querySelectorAll("#bt2-sources-table tbody tr");
    rankBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const rank = btn.dataset.rankFilter;
        rankBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        sourceRows.forEach((row) => {
          row.hidden = rank !== "ALL" && row.dataset.sourceRank !== rank;
        });
      });
    });

    if (project.promptExperiments) {
      let selectedTask = 0;
      let selectedVer = "advanced";
      const outEl = body.querySelector("#prompt-lab-output");
      const taskBtns = body.querySelectorAll("[data-prompt-task]");
      const verBtns = body.querySelectorAll("[data-prompt-ver]");

      function renderPromptLab() {
        const task = project.promptExperiments[selectedTask];
        const ver = task.versions[selectedVer];
        outEl.innerHTML = `
          <div class="prompt-output-head">
            <div>
              <b>${escapeHtml(task.taskTitle)}</b>
              <div style="font-size:0.78rem;color:var(--ink-muted)">${escapeHtml(task.target)}</div>
            </div>
            <span class="prompt-score-badge">${escapeHtml(ver.label)} · ${escapeHtml(ver.score)}</span>
          </div>
          <blockquote class="prompt-verbatim">${escapeHtml(ver.prompt)}</blockquote>
          <div class="prompt-critique-row">
            <span><b>Đánh giá thực nghiệm:</b> ${escapeHtml(ver.critique)}</span>
            <button type="button" class="prompt-pill" id="copy-prompt-btn">Sao chép Prompt</button>
          </div>
        `;
        const copyBtn = outEl.querySelector("#copy-prompt-btn");
        copyBtn.addEventListener("click", () => {
          copyTextToClipboard(ver.prompt).then(() => {
            copyBtn.textContent = "Đã sao chép ✓";
            window.setTimeout(() => { copyBtn.textContent = "Sao chép Prompt"; }, 1800);
          });
        });
      }

      taskBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedTask = Number(btn.dataset.promptTask);
          taskBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
          renderPromptLab();
        });
      });

      verBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedVer = btn.dataset.promptVer;
          verBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
          renderPromptLab();
        });
      });

      renderPromptLab();
    }

    const baSlider = body.querySelector("#ba-slider");
    const baStage = body.querySelector("#ba-stage");
    if (baSlider && baStage) {
      baSlider.addEventListener("input", () => {
        baStage.style.setProperty("--split", `${baSlider.value}%`);
      });
    }
  }

  function openProjectByIndex(index, triggerEl) {
    currentProjectIndex = (index + data.projects.length) % data.projects.length;
    const project = data.projects[currentProjectIndex];
    const modal = document.getElementById("project-modal");

    document.getElementById("modal-project-eyebrow").textContent = `${project.number} · ${project.categoryLabel}`;
    document.getElementById("modal-project-title").textContent = project.title;
    const waxSpan = document.querySelector("#modal-wax-seal span");
    if (waxSpan) waxSpan.textContent = project.waxSeal || project.shortNum;
    document.getElementById("modal-project-body").innerHTML = buildProjectDetailBody(project);
    document.getElementById("modal-source-file").textContent = `Word: ${project.docFile.name}`;

    hydrateProjectModal(project);
    document.getElementById("modal-project-body").scrollTop = 0;

    if (modal.hidden) {
      openModal(modal, triggerEl);
    }
  }

  // Overview Modal (without master Word button; clean "Word" links per exercise)
  function openOverviewModal(triggerEl) {
    const body = document.getElementById("overview-modal-body");
    body.innerHTML = `
      <div class="case-info-box case-info-box--pink">
        <p class="case-box-label">Mục đích xây dựng Portfolio</p>
        <p>${escapeHtml(data.student.purpose)}</p>
      </div>
      <div class="acad-card">
        <h3 class="acad-sub-h">Tổng quan 6 bài tập thực hành</h3>
        <div class="data-table-wrap">
          <table class="editorial-table">
            <thead>
              <tr>
                <th>Bài tập</th>
                <th>Nội dung trọng tâm &amp; Sản phẩm chính</th>
                <th>Word</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${data.projects
                .map(
                  (p, i) => `
                <tr>
                  <td><b>${escapeHtml(p.shortNum)}</b><br><small>${escapeHtml(p.categoryLabel)}</small></td>
                  <td><b>${escapeHtml(p.title)}</b><br>${escapeHtml(p.summary)}</td>
                  <td><a class="doc-quick-link" href="${escapeHtml(p.docFile.path)}" download="${escapeHtml(p.docFile.name)}">${ICONS.docTiny}<span>Word</span></a></td>
                  <td><button type="button" class="filter-pill table-action-btn" data-jump-project="${i}">Mở báo cáo</button></td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
    openModal(document.getElementById("overview-modal"), triggerEl);
  }

  // Lightbox
  const lightboxEl = document.getElementById("image-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Hình ảnh minh chứng bài tập";
    lightboxCaption.textContent = caption || "";
    lightboxEl.hidden = false;
    document.getElementById("lightbox-close").focus();
  }

  function closeLightbox() {
    lightboxEl.hidden = true;
    lightboxImg.src = "";
  }

  // =========================================================================
  // 1/6 LEFT STICKY SIDEBAR — SMOOTH SLIDING PILL & AUTO SCROLL TRACKER
  // =========================================================================
  const railLinks = Array.from(document.querySelectorAll(".rail-link"));
  const railActivePill = document.getElementById("rail-active-pill");
  const railStepBadge = document.getElementById("rail-step-badge");
  const railProgressFill = document.getElementById("rail-progress-fill");
  const railProgressPct = document.getElementById("rail-progress-pct");
  const trackedSections = Array.from(document.querySelectorAll("main section[id]"));

  function moveRailIndicator(linkEl) {
    if (!linkEl || !railActivePill) return;
    railLinks.forEach((l) => l.classList.toggle("is-active", l === linkEl));
    railActivePill.style.transform = `translateY(${linkEl.offsetTop}px)`;
    railActivePill.style.height = `${linkEl.offsetHeight}px`;
    if (railStepBadge && linkEl.dataset.step) {
      railStepBadge.textContent = `${linkEl.dataset.step} / ${railLinks.length}`;
    }
  }

  function syncActiveSectionFromScroll() {
    const scrollPos = window.scrollY;
    const viewportMid = scrollPos + window.innerHeight * 0.34;
    let activeSection = trackedSections[0];

    for (const sec of trackedSections) {
      if (sec.offsetTop <= viewportMid) {
        activeSection = sec;
      }
    }

    // If scrolled right to bottom, highlight last section
    if (window.innerHeight + scrollPos >= document.documentElement.scrollHeight - 24) {
      activeSection = trackedSections[trackedSections.length - 1];
    }

    if (activeSection) {
      const targetLink = railLinks.find((l) => l.dataset.section === activeSection.id);
      if (targetLink) moveRailIndicator(targetLink);
    }

    // Update both top hairline bar & sidebar progress readout
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, scrollPos / scrollable)) : 0;
    const topBar = document.getElementById("reading-progress");
    if (topBar) topBar.style.transform = `scaleX(${ratio})`;
    if (railProgressFill) railProgressFill.style.transform = `scaleX(${ratio})`;
    if (railProgressPct) railProgressPct.textContent = `${Math.round(ratio * 100)}%`;
  }

  function initScrollTracking() {
    let ticking = false;
    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          syncActiveSectionFromScroll();
          ticking = false;
        });
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      const active = document.querySelector(".rail-link.is-active") || railLinks[0];
      if (active) moveRailIndicator(active);
    }, { passive: true });

    // Smooth click navigation with visual focus highlight on target card
    railLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.dataset.section;
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;
        moveRailIndicator(link);
        targetEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
        targetEl.classList.add("is-pulse-focus");
        window.setTimeout(() => targetEl.classList.remove("is-pulse-focus"), 900);
      });
    });

    // Initial alignment
    window.requestAnimationFrame(() => {
      syncActiveSectionFromScroll();
    });
  }

  // Per-Section Hover Motion Engine
  function initHoverMotionEngine() {
    if (!supportsHover || prefersReducedMotion) return;

    document.querySelectorAll(".stage-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--card-mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--card-my", `${e.clientY - rect.top}px`);
      }, { passive: true });
    });

    const heroCard = document.querySelector(".hero-card");
    const parallaxBack = document.querySelector(".js-parallax-back");
    const parallaxFront = document.querySelector(".js-parallax-front");
    if (heroCard && parallaxBack && parallaxFront) {
      heroCard.addEventListener("pointermove", (e) => {
        const rect = heroCard.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        parallaxBack.style.transform = `translate3d(${nx * -12}px, ${ny * -10}px, 0)`;
        parallaxFront.style.transform = `translate3d(${nx * 16}px, ${ny * 12}px, 0)`;
      }, { passive: true });
      heroCard.addEventListener("pointerleave", () => {
        parallaxBack.style.transform = "";
        parallaxFront.style.transform = "";
      });
    }

    projectsGrid.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".project-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      card.style.setProperty("--rx", `${((0.5 - py) * 7.5).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${((px - 0.5) * 7.5).toFixed(2)}deg`);
      const thumb = card.querySelector(".project-thumb");
      if (thumb) {
        const tRect = thumb.getBoundingClientRect();
        thumb.style.setProperty("--mx", `${e.clientX - tRect.left}px`);
        thumb.style.setProperty("--my", `${e.clientY - tRect.top}px`);
      }
    }, { passive: true });

    projectsGrid.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".project-card");
      if (!card || card.contains(e.relatedTarget)) return;
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    }, { passive: true });

    document.querySelectorAll(".js-magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      }, { passive: true });
      btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
    });
  }

  // Hero Counter Count-Up
  function animateHeroCounters() {
    const counters = document.querySelectorAll("[data-count-target]");
    if (!counters.length || prefersReducedMotion) return;
    counters.forEach((el, idx) => {
      const target = Number(el.dataset.countTarget) || 0;
      const pad = Number(el.dataset.pad) || 2;
      const duration = 680;
      const startDelay = 680 + idx * 90;
      el.textContent = String(0).padStart(pad, "0");
      window.setTimeout(() => {
        const startTime = performance.now();
        function tick(now) {
          const progress = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = String(Math.round(eased * target)).padStart(pad, "0");
          if (progress < 1) window.requestAnimationFrame(tick);
          else el.textContent = String(target).padStart(pad, "0");
        }
        window.requestAnimationFrame(tick);
      }, startDelay);
    });
  }

  // Opening Curtain Sequence
  let introTimer = null;
  let introCleanupTimer = null;

  function playIntroSequence(isReplay) {
    const curtain = document.getElementById("intro-curtain");
    if (!curtain || prefersReducedMotion) {
      document.documentElement.classList.remove("is-entering");
      if (curtain) curtain.classList.add("is-gone");
      return;
    }

    window.clearTimeout(introTimer);
    window.clearTimeout(introCleanupTimer);

    if (isReplay) {
      window.scrollTo({ top: 0, behavior: "auto" });
      document.documentElement.classList.add("is-entering");
      curtain.classList.remove("is-gone", "is-leaving");
      const inner = curtain.querySelector(".intro-curtain-inner");
      if (inner) {
        const clone = inner.cloneNode(true);
        inner.parentNode.replaceChild(clone, inner);
      }
    }

    function dismissCurtain() {
      window.clearTimeout(introTimer);
      curtain.classList.add("is-leaving");
      window.requestAnimationFrame(() => {
        document.documentElement.classList.remove("is-entering");
        animateHeroCounters();
        syncActiveSectionFromScroll();
      });
      introCleanupTimer = window.setTimeout(() => {
        curtain.classList.add("is-gone");
      }, 860);
    }

    curtain.onclick = dismissCurtain;
    introTimer = window.setTimeout(dismissCurtain, 920);
  }

  // Scroll Reveal & Stagger Choreography
  let staggerObserver = null;

  function observeStaggerElements(root) {
    const scope = root || document;
    const items = scope.querySelectorAll("[data-stagger]");
    if (!items.length) return;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    if (!staggerObserver) {
      staggerObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              staggerObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "0px 0px 160px 0px" }
      );
    }
    items.forEach((el) => staggerObserver.observe(el));
  }

  function initScrollReveals() {
    const els = document.querySelectorAll("[data-reveal]");
    if (els.length) {
      if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        els.forEach((el) => el.classList.add("is-revealed"));
      } else {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.01, rootMargin: "0px 0px 120px 0px" }
        );
        els.forEach((el) => observer.observe(el));
      }
    }
    observeStaggerElements(document);
  }

  function bindEvents() {
    document.querySelectorAll(".filter-pill[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-pill[data-filter]").forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        renderProjects(btn.dataset.filter);
      });
    });

    // Sidebar quick-open BT01-06 chips
    document.querySelectorAll("[data-rail-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectByIndex(Number(btn.dataset.railProject), btn);
      });
    });

    projectsGrid.addEventListener("click", (e) => {
      if (e.target.closest("[data-stop-card]")) return;
      const card = e.target.closest(".project-card");
      if (!card) return;
      const idx = data.projects.findIndex((p) => p.id === card.dataset.projectId);
      if (idx !== -1) openProjectByIndex(idx, card);
    });

    projectsGrid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      if (e.target.closest("[data-stop-card]")) return;
      const card = e.target.closest(".project-card");
      if (!card) return;
      e.preventDefault();
      const idx = data.projects.findIndex((p) => p.id === card.dataset.projectId);
      if (idx !== -1) openProjectByIndex(idx, card);
    });

    document.getElementById("modal-prev-btn").addEventListener("click", () => openProjectByIndex(currentProjectIndex - 1));
    document.getElementById("modal-next-btn").addEventListener("click", () => openProjectByIndex(currentProjectIndex + 1));

    document.getElementById("open-overview-btn").addEventListener("click", (e) => openOverviewModal(e.currentTarget));
    document.getElementById("open-overview-nav").addEventListener("click", (e) => openOverviewModal(e.currentTarget));

    const openOverviewMobile = document.getElementById("open-overview-mobile");
    if (openOverviewMobile) {
      openOverviewMobile.addEventListener("click", (e) => {
        closeMobileNav();
        openOverviewModal(e.currentTarget);
      });
    }

    document.getElementById("overview-modal-body").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-project]");
      if (!btn) return;
      const idx = Number(btn.dataset.jumpProject);
      document.getElementById("overview-modal").hidden = true;
      activeModal = null;
      openProjectByIndex(idx, btn);
    });

    const heroPrinciplesBtn = document.getElementById("open-principles-hero");
    if (heroPrinciplesBtn) {
      heroPrinciplesBtn.addEventListener("click", () => {
        document.getElementById("nguyen-tac-ai").scrollIntoView({ behavior: "smooth" });
      });
    }

    document.getElementById("view-ethics-infographic").addEventListener("click", () => {
      openLightbox(
        "assets/evidence/bt6_ai_ethics_infographic.png",
        "Infographic: Bộ 7 nguyên tắc sử dụng AI có trách nhiệm trong học thuật — Chu Thị Hoài Thương"
      );
    });

    document.getElementById("print-portfolio-btn").addEventListener("click", () => window.print());
    const railPrintBtn = document.getElementById("rail-print-btn");
    if (railPrintBtn) railPrintBtn.addEventListener("click", () => window.print());

    const replayBtn = document.getElementById("replay-intro-btn");
    if (replayBtn) replayBtn.addEventListener("click", () => playIntroSequence(true));

    const copyProfileBtn = document.getElementById("copy-profile-btn");
    if (copyProfileBtn) {
      copyProfileBtn.addEventListener("click", () => {
        const info = `${data.student.fullName} — MSV: ${data.student.studentId} — Ngành ${data.student.major}, ${data.student.university} — Học phần: ${data.student.course} (${data.student.classCode})`;
        copyTextToClipboard(info).then(() => {
          const span = copyProfileBtn.querySelector("span") || copyProfileBtn;
          span.textContent = "Đã sao chép ✓";
          window.setTimeout(() => { span.textContent = "Sao chép thông tin SV"; }, 2200);
        });
      });
    }

    document.getElementById("modal-project-body").addEventListener("click", (e) => {
      const card = e.target.closest("[data-lightbox-src]");
      if (!card) return;
      openLightbox(card.dataset.lightboxSrc, card.dataset.lightboxCaption);
    });

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    lightboxEl.addEventListener("click", (e) => { if (e.target === lightboxEl) closeLightbox(); });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(backdrop); });
      backdrop.querySelectorAll("[data-close-modal]").forEach((btn) => {
        btn.addEventListener("click", () => closeModal(backdrop));
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      const curtain = document.getElementById("intro-curtain");
      if (curtain && !curtain.classList.contains("is-gone") && !curtain.classList.contains("is-leaving")) {
        curtain.click();
        return;
      }
      if (!lightboxEl.hidden) closeLightbox();
      else if (activeModal) closeModal(activeModal);
      else closeMobileNav();
    });

    // Mobile Nav Drawer
    const navToggle = document.getElementById("nav-toggle");
    const mobileDrawer = document.getElementById("mobile-nav-drawer");

    function closeMobileNav() {
      if (mobileDrawer) mobileDrawer.classList.remove("is-open");
      if (navToggle) navToggle.setAttribute("aria-expanded", "false");
    }

    if (navToggle && mobileDrawer) {
      navToggle.addEventListener("click", () => {
        const isOpen = mobileDrawer.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
      });
      mobileDrawer.querySelectorAll(".mobile-nav-link").forEach((link) => {
        link.addEventListener("click", closeMobileNav);
      });
    }

    // Inline Contact Form
    const contactForm = document.getElementById("contact-form");
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("sender-name");
      const contactInput = document.getElementById("sender-email");
      const topicInput = document.getElementById("sender-topic");
      const msgInput = document.getElementById("sender-message");
      const statusEl = document.getElementById("contact-status");

      const errName = document.getElementById("err-name");
      const errContact = document.getElementById("err-contact");
      const errMessage = document.getElementById("err-message");

      errName.textContent = "";
      errContact.textContent = "";
      errMessage.textContent = "";
      statusEl.textContent = "";

      let valid = true;
      if (nameInput.value.trim().length < 2) {
        errName.textContent = "Vui lòng nhập họ và tên của bạn.";
        valid = false;
      }
      if (contactInput.value.trim().length < 3) {
        errContact.textContent = "Vui lòng nhập email hoặc đơn vị để tiện phản hồi.";
        valid = false;
      }
      if (msgInput.value.trim().length < 6) {
        errMessage.textContent = "Vui lòng nhập lời nhắn trao đổi (tối thiểu 6 ký tự).";
        valid = false;
      }
      if (!valid) return;

      const submitBtn = document.getElementById("contact-submit-btn");
      const btnText = submitBtn.querySelector("span") || submitBtn;
      submitBtn.disabled = true;
      btnText.textContent = "Đang ghi nhận...";

      window.setTimeout(() => {
        statusEl.textContent = `Cảm ơn ${nameInput.value.trim()}! Lời nhắn về "${topicInput.value}" đã được ghi nhận trên trình duyệt.`;
        submitBtn.disabled = false;
        btnText.textContent = "Đã gửi lời nhắn ✓";
        contactForm.reset();
        window.setTimeout(() => { btnText.textContent = "Gửi lời nhắn trao đổi"; }, 2500);
      }, 260);
    });

    // Portrait Upload & Reset
    const uploadInput = document.getElementById("portrait-upload-input");
    const resetBtn = document.getElementById("portrait-reset-btn");
    const portraitImgs = document.querySelectorAll(".js-portrait-img");
    const initialPortraitSrc = (portraitImgs[0] && portraitImgs[0].getAttribute("src")) || DEFAULT_PORTRAIT_SRC;

    function applyPortrait(src, isCustom) {
      portraitImgs.forEach((img) => { img.src = src; });
      if (resetBtn) resetBtn.hidden = !isCustom;
    }

    try {
      const savedPortrait = window.localStorage.getItem("ht_portfolio_portrait");
      if (savedPortrait) applyPortrait(savedPortrait, true);
    } catch (_e) {}

    if (uploadInput) {
      uploadInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file || !file.type.startsWith("image/")) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result !== "string") return;
          applyPortrait(reader.result, true);
          try { window.localStorage.setItem("ht_portfolio_portrait", reader.result); } catch (_e) {}
        };
        reader.readAsDataURL(file);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        applyPortrait(initialPortraitSrc, false);
        try { window.localStorage.removeItem("ht_portfolio_portrait"); } catch (_e) {}
        if (uploadInput) uploadInput.value = "";
      });
    }
  }

  // Initialize
  renderProjects("all");
  renderGoals();
  renderTools();
  renderReflections();
  renderPrinciples();
  bindEvents();
  initHoverMotionEngine();
  initScrollTracking();
  initScrollReveals();
  playIntroSequence(false);
})();
