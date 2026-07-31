(() => {
  "use strict";

  const state = {
    query: "",
    region: "",
    category: "",
    hours: "",
    sort: "newest",
    view: localStorage.getItem("vacaturewijzer-view") || "grid"
  };

  const elements = {
    html: document.documentElement,
    searchForm: document.querySelector("#search-form"),
    searchInput: document.querySelector("#search-input"),
    regionFilter: document.querySelector("#region-filter"),
    categoryFilter: document.querySelector("#category-filter"),
    hoursFilter: document.querySelector("#hours-filter"),
    sortSelect: document.querySelector("#sort-select"),
    jobsGrid: document.querySelector("#jobs-grid"),
    reportsGrid: document.querySelector("#reports-grid"),
    resultsCount: document.querySelector("#results-count"),
    clearFilters: document.querySelector("#clear-filters"),
    emptyState: document.querySelector("#empty-state"),
    emptyReset: document.querySelector("#empty-reset"),
    themeToggle: document.querySelector("#theme-toggle"),
    dialog: document.querySelector("#job-dialog"),
    dialogContent: document.querySelector("#dialog-content"),
    dialogClose: document.querySelector("#dialog-close"),
    toast: document.querySelector("#toast")
  };

  const categoryClass = {
    "ICT": "blue",
    "Data & analyse": "blue",
    "Zorg & welzijn": "magenta",
    "Administratie": "purple",
    "Logistiek": "green",
    "Onderwijs": "gold",
    "Techniek": "green",
    "Klantenservice": "teal",
    "Communicatie": "magenta"
  };

  function init() {
    populateFilters();
    bindEvents();
    initTheme();
    setView(state.view);
    renderJobs();
    renderReports();
    openJobFromUrl();
  }

  function populateFilters() {
    const regions = [...new Set(JOBS.map(job => job.region))].sort(localeSort);
    const categories = [...new Set(JOBS.map(job => job.category))].sort(localeSort);

    appendOptions(elements.regionFilter, regions);
    appendOptions(elements.categoryFilter, categories);
  }

  function appendOptions(select, values) {
    values.forEach(value => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.append(option);
    });
  }

  function bindEvents() {
    elements.searchForm.addEventListener("submit", event => {
      event.preventDefault();
      state.query = elements.searchInput.value.trim();
      renderJobs();
      document.querySelector("#vacatures").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    elements.searchInput.addEventListener("input", () => {
      state.query = elements.searchInput.value.trim();
      renderJobs();
    });

    elements.regionFilter.addEventListener("change", () => {
      state.region = elements.regionFilter.value;
      renderJobs();
    });

    elements.categoryFilter.addEventListener("change", () => {
      state.category = elements.categoryFilter.value;
      renderJobs();
    });

    elements.hoursFilter.addEventListener("change", () => {
      state.hours = elements.hoursFilter.value;
      renderJobs();
    });

    elements.sortSelect.addEventListener("change", () => {
      state.sort = elements.sortSelect.value;
      renderJobs();
    });

    elements.clearFilters.addEventListener("click", resetFilters);
    elements.emptyReset.addEventListener("click", resetFilters);

    document.querySelectorAll("[data-search]").forEach(button => {
      button.addEventListener("click", () => {
        const value = button.dataset.search;
        elements.searchInput.value = value;
        state.query = value;
        renderJobs();
        document.querySelector("#vacatures").scrollIntoView({ behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-view]").forEach(button => {
      button.addEventListener("click", () => setView(button.dataset.view));
    });

    elements.themeToggle.addEventListener("click", toggleTheme);

    elements.jobsGrid.addEventListener("click", event => {
      const button = event.target.closest("[data-job-id]");
      if (button) openJob(button.dataset.jobId);
    });

    elements.reportsGrid.addEventListener("click", event => {
      const button = event.target.closest("[data-report-region]");
      if (!button) return;

      showToast("Het oorspronkelijke rapport is nog niet opgenomen in deze demonstratie.");
    });

    elements.dialogClose.addEventListener("click", closeDialog);

    elements.dialog.addEventListener("click", event => {
      if (event.target === elements.dialog) closeDialog();
    });

    elements.dialogContent.addEventListener("click", event => {
      const shareButton = event.target.closest("[data-share-job]");
      if (shareButton) copyJobLink(shareButton.dataset.shareJob);

      const sourceButton = event.target.closest("[data-source-missing]");
      if (sourceButton) {
        showToast("Het bronbestand is niet opgenomen in deze demonstratie.");
      }
    });

    window.addEventListener("popstate", openJobFromUrl);
  }

  function getFilteredJobs() {
    const query = normalise(state.query);

    return JOBS
      .filter(job => {
        const searchable = normalise([
          job.title,
          job.employer,
          job.location,
          job.region,
          job.category,
          job.education,
          job.summary,
          ...job.tags
        ].join(" "));

        const matchesQuery = !query || searchable.includes(query);
        const matchesRegion = !state.region || job.region === state.region;
        const matchesCategory = !state.category || job.category === state.category;
        const matchesHours = matchesHoursFilter(job);

        return matchesQuery && matchesRegion && matchesCategory && matchesHours;
      })
      .sort(sortJobs);
  }

  function matchesHoursFilter(job) {
    if (!state.hours) return true;
    if (state.hours === "tot-24") return job.hoursMax <= 24;
    if (state.hours === "24-32") return job.hoursMin <= 32 && job.hoursMax >= 24;
    if (state.hours === "32-plus") return job.hoursMax >= 32;
    return true;
  }

  function sortJobs(a, b) {
    if (state.sort === "title") return localeSort(a.title, b.title);
    if (state.sort === "closing") return new Date(a.closingDate) - new Date(b.closingDate);
    return new Date(b.posted) - new Date(a.posted);
  }

  function renderJobs() {
    const jobs = getFilteredJobs();
    elements.jobsGrid.innerHTML = jobs.map(jobCardTemplate).join("");

    const countText = jobs.length === 1
      ? "1 vacature gevonden"
      : `${jobs.length} vacatures gevonden`;

    elements.resultsCount.textContent = countText;
    elements.emptyState.hidden = jobs.length !== 0;
    elements.jobsGrid.hidden = jobs.length === 0;

    const hasFilters = Boolean(
      state.query || state.region || state.category || state.hours
    );
    elements.clearFilters.hidden = !hasFilters;
  }

  function jobCardTemplate(job) {
    const color = categoryClass[job.category] || "blue";
    const deadline = daysUntil(job.closingDate);
    const deadlineText = deadline < 0
      ? "Gesloten"
      : deadline === 0
        ? "Sluit vandaag"
        : deadline <= 7
          ? `Nog ${deadline} dagen`
          : `Sluit ${formatDate(job.closingDate)}`;

    return `
      <article class="job-card ${job.featured ? "featured" : ""}" data-category-color="${color}">
        <div class="job-card-top">
          <span class="category-badge ${color}">${escapeHtml(job.category)}</span>
          ${job.featured ? '<span class="featured-badge">Uitgelicht</span>' : ""}
        </div>

        <div class="job-card-body">
          <p class="employer">${escapeHtml(job.employer)}</p>
          <h3>${escapeHtml(job.title)}</h3>

          <div class="job-meta">
            <span>${pinIcon()} ${escapeHtml(job.location)}</span>
            <span>${clockIcon()} ${job.hoursMin}–${job.hoursMax} uur</span>
            <span>${levelIcon()} ${escapeHtml(job.education)}</span>
          </div>

          <p class="job-summary">${escapeHtml(job.summary)}</p>
        </div>

        <div class="job-card-footer">
          <span class="deadline ${deadline <= 7 ? "urgent" : ""}">
            ${escapeHtml(deadlineText)}
          </span>
          <button class="card-link" type="button" data-job-id="${escapeHtml(job.id)}">
            Bekijk vacature
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    `;
  }

  function renderReports() {
    elements.reportsGrid.innerHTML = REPORTS.map((report, index) => `
      <article class="report-card">
        <div class="report-number">${String(index + 1).padStart(2, "0")}</div>
        <span class="report-region">${escapeHtml(report.region)}</span>
        <h3>${escapeHtml(report.title)}</h3>
        <p>${escapeHtml(report.description)}</p>
        <div class="report-footer">
          <span>${escapeHtml(report.year)}</span>
          <button type="button" data-report-region="${escapeHtml(report.region)}">
            Rapport bekijken
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </article>
    `).join("");
  }

  function openJob(jobId, updateHistory = true) {
    const job = JOBS.find(item => item.id === jobId);
    if (!job) return;

    elements.dialogContent.innerHTML = jobDialogTemplate(job);

    if (!elements.dialog.open) {
      elements.dialog.showModal();
    }

    if (updateHistory) {
      const url = new URL(window.location.href);
      url.searchParams.set("job", job.id);
      history.pushState({ job: job.id }, "", url);
    }
  }

  function jobDialogTemplate(job) {
    const color = categoryClass[job.category] || "blue";
    const sourceButton = job.sourceUrl
      ? `<a class="button primary" href="${escapeHtml(job.sourceUrl)}" target="_blank" rel="noopener">
           Open origineel document <span aria-hidden="true">↗</span>
         </a>`
      : `<button class="button primary" type="button" data-source-missing>
           Open origineel document <span aria-hidden="true">↗</span>
         </button>`;

    return `
      <div class="dialog-header">
        <span class="category-badge ${color}">${escapeHtml(job.category)}</span>
        <p>${escapeHtml(job.employer)}</p>
        <h2 id="dialog-title">${escapeHtml(job.title)}</h2>

        <div class="dialog-meta">
          <span>${pinIcon()} ${escapeHtml(job.location)}</span>
          <span>${clockIcon()} ${job.hoursMin}–${job.hoursMax} uur</span>
          <span>${levelIcon()} ${escapeHtml(job.education)}</span>
        </div>
      </div>

      <div class="dialog-layout">
        <div class="dialog-main">
          <section>
            <h3>Over de functie</h3>
            <p>${escapeHtml(job.description)}</p>
          </section>

          <section>
            <h3>Wat gaat u doen?</h3>
            <ul>${job.responsibilities.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
          </section>

          <section>
            <h3>Wat vragen wij?</h3>
            <ul>${job.requirements.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
          </section>

          <div class="dialog-tags">
            ${job.tags.map(tag => `<span>${escapeHtml(tag)}</span>`).join("")}
          </div>
        </div>

        <aside class="dialog-sidebar">
          <div class="info-card">
            <h3>Praktische informatie</h3>
            <dl>
              <div>
                <dt>Regio</dt>
                <dd>${escapeHtml(job.region)}</dd>
              </div>
              <div>
                <dt>Gepubliceerd</dt>
                <dd>${formatDate(job.posted)}</dd>
              </div>
              <div>
                <dt>Sluitingsdatum</dt>
                <dd>${formatDate(job.closingDate)}</dd>
              </div>
            </dl>

            <div class="dialog-actions">
              ${sourceButton}
              <button class="button secondary" type="button" data-share-job="${escapeHtml(job.id)}">
                Kopieer link
              </button>
            </div>

            ${job.sourceUrl ? "" : `
              <p class="source-note">
                Het bronbestand is nog niet opgenomen in deze demonstratie.
              </p>
            `}
          </div>
        </aside>
      </div>
    `;
  }

  function closeDialog() {
    if (elements.dialog.open) elements.dialog.close();

    const url = new URL(window.location.href);
    if (url.searchParams.has("job")) {
      url.searchParams.delete("job");
      history.pushState({}, "", url);
    }
  }

  function openJobFromUrl() {
    const url = new URL(window.location.href);
    const jobId = url.searchParams.get("job");

    if (jobId) {
      openJob(jobId, false);
    } else if (elements.dialog.open) {
      elements.dialog.close();
    }
  }

  async function copyJobLink(jobId) {
    const url = new URL(window.location.href);
    url.searchParams.set("job", jobId);

    try {
      await navigator.clipboard.writeText(url.toString());
      showToast("Link naar vacature gekopieerd.");
    } catch {
      fallbackCopy(url.toString());
    }
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();

    try {
      document.execCommand("copy");
      showToast("Link naar vacature gekopieerd.");
    } catch {
      showToast("Kopiëren is niet gelukt.");
    } finally {
      textarea.remove();
    }
  }

  function resetFilters() {
    state.query = "";
    state.region = "";
    state.category = "";
    state.hours = "";

    elements.searchInput.value = "";
    elements.regionFilter.value = "";
    elements.categoryFilter.value = "";
    elements.hoursFilter.value = "";

    renderJobs();
  }

  function setView(view) {
    state.view = view === "list" ? "list" : "grid";
    localStorage.setItem("vacaturewijzer-view", state.view);
    elements.jobsGrid.dataset.view = state.view;

    document.querySelectorAll("[data-view]").forEach(button => {
      const active = button.dataset.view === state.view;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function initTheme() {
    const saved = localStorage.getItem("vacaturewijzer-theme");
    const preferredDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(saved || (preferredDark ? "dark" : "light"));
  }

  function toggleTheme() {
    const next = elements.html.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
  }

  function setTheme(theme) {
    elements.html.dataset.theme = theme;
    localStorage.setItem("vacaturewijzer-theme", theme);

    const dark = theme === "dark";
    elements.themeToggle.setAttribute(
      "aria-label",
      dark ? "Lichte modus inschakelen" : "Donkere modus inschakelen"
    );

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    metaTheme.setAttribute("content", dark ? "#111315" : "#f1edd9");
  }

  let toastTimer;

  function showToast(message) {
    clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("show");

    toastTimer = setTimeout(() => {
      elements.toast.classList.remove("show");
    }, 3200);
  }

  function normalise(value) {
    return value
      .toLocaleLowerCase("nl-NL")
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "");
  }

  function localeSort(a, b) {
    return String(a).localeCompare(String(b), "nl", { sensitivity: "base" });
  }

  function formatDate(value) {
    return new Intl.DateTimeFormat("nl-NL", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(new Date(`${value}T12:00:00`));
  }

  function daysUntil(value) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadline = new Date(`${value}T00:00:00`);
    return Math.ceil((deadline - today) / 86400000);
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function pinIcon() {
    return `
      <svg class="meta-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path>
        <circle cx="12" cy="10" r="2.5"></circle>
      </svg>
    `;
  }

  function clockIcon() {
    return `
      <svg class="meta-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9"></circle>
        <path d="M12 7v5l3 2"></path>
      </svg>
    `;
  }

  function levelIcon() {
    return `
      <svg class="meta-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m3 10 9-5 9 5-9 5-9-5Z"></path>
        <path d="M7 12.5V17c2.7 2 7.3 2 10 0v-4.5"></path>
      </svg>
    `;
  }

  init();
})();
