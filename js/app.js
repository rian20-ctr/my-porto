/**
 * ============================================================================
 * PORTFOLIO INTERACTIVE CONTROLLER (js/app.js)
 * ============================================================================
 * Pure Vanilla JavaScript — No external dependencies or build step required.
 * ============================================================================
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    console.error("PORTFOLIO_DATA tidak ditemukan. Pastikan js/data.js dimuat sebelum js/app.js.");
    return;
  }

  // --------------------------------------------------------------------------
  // UI Translations
  // --------------------------------------------------------------------------
  const UI_TEXT = {
    id: {
      "nav.home": "Beranda",
      "nav.about": "Data Diri",
      "nav.experience": "Pengalaman",
      "nav.projects": "Proyek",
      "nav.contact": "Kontak",
      "hero.greeting": "Halo, saya",
      "hero.ctaProjects": "Lihat Proyek",
      "hero.ctaContact": "Hubungi Saya",
      "hero.ctaResume": "Cetak CV",
      "hero.copy": "Salin",
      "about.eyebrow": "01 / Data Diri",
      "about.title": "Profil & Keahlian",
      "about.subtitle": "Ringkasan latar belakang, informasi pribadi, dan teknologi yang saya gunakan sehari-hari.",
      "about.personalInfoTitle": "Informasi Pribadi",
      "about.skillsTitle": "Keahlian Teknis",
      "exp.eyebrow": "02 / Pengalaman",
      "exp.title": "Perjalanan Karier & Pendidikan",
      "exp.subtitle": "Pengalaman kerja dan pendidikan saya.",
      "exp.all": "Semua",
      "exp.work": "Pekerjaan",
      "exp.freelance": "Freelance",
      "exp.education": "Pendidikan",
      "exp.showMore": "Lihat pencapaian",
      "exp.showLess": "Sembunyikan pencapaian",
      "proj.eyebrow": "03 / Portofolio",
      "proj.title": "Proyek Pilihan",
      "proj.subtitle": "Tiga studi kasus dari pekerjaan dan penelitian saya. Pilih proyek untuk melihat pendekatan dan hasilnya.",
      "proj.searchPlaceholder": "Cari proyek atau teknologi...",
      "proj.all": "Semua",
      "proj.webapp": "Web App",
      "proj.analytics": "Analytics",
      "proj.ml": "Machine Learning",
      "proj.viewDetail": "Lihat Detail",
      "proj.empty": "Tidak ada proyek yang cocok dengan filter atau pencarian Anda.",
      "proj.reset": "Reset Filter",
      "modal.highlights": "Kontribusi",
      "modal.liveDemo": "Live Demo",
      "modal.sourceCode": "Kode Sumber",
      "nav.certificates": "Sertifikat",
      "cert.eyebrow": "04 / Sertifikat",
      "cert.title": "Pelatihan dan Sertifikasi",
      "cert.training": "Pelatihan",
      "cert.certification": "Sertifikasi",
      "cert.empty": "Belum ada sertifikat yang dipublikasikan.",
      "cert.request": "Untuk informasi tentang pelatihan dan sertifikasi, silakan hubungi saya.",
      "cert.preview": "Pratinjau",
      "cert.pdf": "Buka PDF ↗",
      "cert.transcript": "Transkrip ↗",
      "cert.close": "Tutup pratinjau",
      "cert.open": "Lihat Sertifikat ↗",
      "contact.eyebrow": "05 / Kontak",
      "contact.title": "Mari Berkolaborasi",
      "contact.subtitle": "Untuk peluang kerja atau kolaborasi, hubungi saya melalui email atau WhatsApp.",
      "contact.directTitle": "Kontak Langsung",
      "contact.copyEmail": "Salin",
      "contact.phoneLabel": "Telepon / WhatsApp",
      "contact.locationLabel": "Lokasi",
      "contact.followLabel": "Temukan saya di",
      "contact.formTitle": "Tulis Pesan",
      "contact.nameLabel": "Nama Anda",
      "contact.emailLabel": "Alamat Email",
      "contact.subjectLabel": "Subjek",
      "contact.messageLabel": "Pesan",
      "contact.submit": "Kirim Pesan",
      "contact.copyMessage": "Salin Pesan",
      "contact.note": "Pesan akan dikirim langsung ke email Rian.",
      "contact.sending": "Mengirim…",
      "contact.accepted": "Pesan berhasil dikirim. Terima kasih!",
      "contact.unconfigured": "Pengiriman belum aktif. Silakan salin pesan dan hubungi saya melalui email atau WhatsApp.",
      "contact.delivery": "Pengiriman belum terkonfirmasi. Isi formulir tetap tersedia. Silakan coba lagi atau hubungi saya langsung.",
      "contact.limit": "Terlalu banyak pesan. Coba lagi dalam 10 menit.",
      "contact.file": "Buka situs melalui server untuk mengirim pesan.",
      "toast.messageCopied": "Pesan disalin.",
      "footer.builtWith": "Dibangun dengan HTML, CSS & Vanilla JavaScript.",
      "footer.backToTop": "Ke Atas",
      "cmd.placeholder": "Ketik perintah, bagian, atau nama proyek...",
      "toast.emailCopied": "Alamat email berhasil disalin!",
      "toast.snippetCopied": "Cuplikan profil disalin ke clipboard!",
      "toast.formInvalid": "Mohon lengkapi semua kolom formulir dengan benar.",
      "toast.langChanged": "Bahasa diubah ke Bahasa Indonesia.",
      "err.nameRequired": "Nama minimal 2 karakter.",
      "err.emailInvalid": "Format email tidak valid.",
      "err.subjectRequired": "Subjek wajib diisi.",
      "err.messageRequired": "Pesan minimal 10 karakter."
    },
    en: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.contact": "Contact",
      "hero.greeting": "Hi, I'm",
      "hero.ctaProjects": "View Projects",
      "hero.ctaContact": "Contact Me",
      "hero.ctaResume": "Print CV",
      "hero.copy": "Copy",
      "about.eyebrow": "01 / About Me",
      "about.title": "Profile & Skills",
      "about.subtitle": "An overview of my background, personal details, and the technologies I work with daily.",
      "about.personalInfoTitle": "Personal Details",
      "about.skillsTitle": "Technical Skills",
      "exp.eyebrow": "02 / Experience",
      "exp.title": "Career & Education",
      "exp.subtitle": "My work experience and education.",
      "exp.all": "All",
      "exp.work": "Work",
      "exp.freelance": "Freelance",
      "exp.education": "Education",
      "exp.showMore": "Show highlights",
      "exp.showLess": "Hide highlights",
      "proj.eyebrow": "03 / Portfolio",
      "proj.title": "Featured Projects",
      "proj.subtitle": "Three case studies from my work and research. Select a project to explore the approach and results.",
      "proj.searchPlaceholder": "Search projects or tech stack...",
      "proj.all": "All",
      "proj.webapp": "Web App",
      "proj.analytics": "Analytics",
      "proj.ml": "Machine Learning",
      "proj.viewDetail": "View Details",
      "proj.empty": "No projects match your current filter or search query.",
      "proj.reset": "Reset Filters",
      "modal.highlights": "Contributions",
      "modal.liveDemo": "Live Demo",
      "modal.sourceCode": "Source Code",
      "nav.certificates": "Certificates",
      "cert.eyebrow": "04 / Certificates",
      "cert.title": "Training and Certifications",
      "cert.training": "Training",
      "cert.certification": "Certifications",
      "cert.empty": "No certificates published yet.",
      "cert.request": "Contact me for details about training and certifications.",
      "cert.preview": "Preview",
      "cert.pdf": "Open PDF ↗",
      "cert.transcript": "Transcript ↗",
      "cert.close": "Close preview",
      "cert.open": "View Certificate ↗",
      "contact.eyebrow": "05 / Contact",
      "contact.title": "Let's Work Together",
      "contact.subtitle": "For job opportunities or collaborations, reach me by email or WhatsApp.",
      "contact.directTitle": "Direct Contact",
      "contact.copyEmail": "Copy",
      "contact.phoneLabel": "Phone / WhatsApp",
      "contact.locationLabel": "Location",
      "contact.followLabel": "Find me on",
      "contact.formTitle": "Write a Message",
      "contact.nameLabel": "Your Name",
      "contact.emailLabel": "Email Address",
      "contact.subjectLabel": "Subject",
      "contact.messageLabel": "Message",
      "contact.submit": "Send Message",
      "contact.copyMessage": "Copy Message",
      "contact.note": "Your message goes directly to Rian’s email.",
      "contact.sending": "Sending…",
      "contact.accepted": "Message sent. Thank you!",
      "contact.unconfigured": "Delivery is not set up yet. Copy your message and contact me by email or WhatsApp.",
      "contact.delivery": "Delivery not confirmed. Your message is still here. Try again or contact me directly.",
      "contact.limit": "Too many messages. Try again in 10 minutes.",
      "contact.file": "Open the site through the server to send a message.",
      "toast.messageCopied": "Message copied.",
      "footer.builtWith": "Built with HTML, CSS & Vanilla JavaScript.",
      "footer.backToTop": "Back to Top",
      "cmd.placeholder": "Type a command, section, or project name...",
      "toast.emailCopied": "Email address copied to clipboard!",
      "toast.snippetCopied": "Profile snippet copied to clipboard!",
      "toast.formInvalid": "Please fix the highlighted form fields.",
      "toast.langChanged": "Language switched to English.",
      "err.nameRequired": "Please enter at least 2 characters.",
      "err.emailInvalid": "Please enter a valid email address.",
      "err.subjectRequired": "Subject is required.",
      "err.messageRequired": "Message must be at least 10 characters."
    }
  };

  // --------------------------------------------------------------------------
  // Application State
  // --------------------------------------------------------------------------
  const state = {
    lang: localStorage.getItem("portfolio_lang") || "id",
    theme: localStorage.getItem("portfolio_ag_theme") || "dark",
    skillCategory: "all",
    expFilter: "all",
    projectFilter: "all",
    projectQuery: "",
    cmdSelectedIndex: 0
  };

  // Helper: translate key
  function t(key) {
    return (UI_TEXT[state.lang] && UI_TEXT[state.lang][key]) || key;
  }

  // Helper: create element cleanly
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Helper: social icons SVG
  function getSocialIconSVG(name) {
    const icons = {
      github: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
      linkedin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
      instagram: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
      twitter: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>'
    };
    return icons[name] || "";
  }

  // --------------------------------------------------------------------------
  // Toast Notifications
  // --------------------------------------------------------------------------
  function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = el("div", `toast ${type}`, message);
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 200ms ease";
      setTimeout(() => toast.remove(), 220);
    }, 3200);
  }

  // --------------------------------------------------------------------------
  // Theme & Language Controllers
  // --------------------------------------------------------------------------
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio_ag_theme", theme);
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.getElementById("lang-label").textContent = state.lang.toUpperCase();

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      node.textContent = t(key);
    });

    const hints = state.lang === "id"
      ? ["Contoh: Budi Santoso", "nama@email.com", "Diskusi proyek", "Ceritakan kebutuhan Anda..."]
      : ["Your full name", "name@email.com", "Project inquiry", "Tell me about your project..."];
    ["name", "email", "subject", "message"].forEach((key, i) => {
      document.getElementById("input-" + key).placeholder = hints[i];
    });
    document.querySelectorAll(".form-group.invalid").forEach(group => {
      group.classList.remove("invalid");
      group.querySelector(".field-error").textContent = "";
      group.querySelector("input, textarea").removeAttribute("aria-invalid");
    });
    const projectSearch = document.getElementById("project-search");
    if (projectSearch) projectSearch.placeholder = t("proj.searchPlaceholder");

    const cmdInput = document.getElementById("cmd-input");
    if (cmdInput) cmdInput.placeholder = t("cmd.placeholder");
  }

  // --------------------------------------------------------------------------
  // Render Profile & Hero
  // --------------------------------------------------------------------------
  function renderProfile() {
    const p = DATA.profile;
    document.title = `${p.name} — Data Analyst`;
    document.getElementById("brand-initials").textContent = p.initials;
    document.getElementById("brand-tag").textContent = p.brandTag;
    document.getElementById("hero-name").textContent = p.name;
    document.getElementById("hero-headline").textContent = p.headline[state.lang];
    document.getElementById("hero-summary").textContent = p.summary[state.lang];
    document.getElementById("availability-text").textContent = p.availability[state.lang];

    const heroPhoto = document.getElementById("hero-photo");
    if (heroPhoto) {
      heroPhoto.src = p.photo || "assets/profile.png";
      heroPhoto.alt = p.name;
    }

    // Social links in Hero & Contact
    const renderSocialsInto = (containerId) => {
      const container = document.getElementById(containerId);
      container.innerHTML = "";
      p.socials.forEach((soc) => {
        const a = el("a", "social-pill");
        a.href = soc.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = getSocialIconSVG(soc.icon);
        a.appendChild(el("span", "", soc.name));
        container.appendChild(a);
      });
    };
    renderSocialsInto("hero-socials");
    renderSocialsInto("contact-socials");

    // Contact direct fields
    const emailLink = document.getElementById("contact-email-link");
    emailLink.textContent = p.email;
    emailLink.href = `mailto:${p.email}`;
    const phone = document.getElementById("contact-phone");
    phone.textContent = p.phone;
    phone.href = "https://wa.me/" + p.phone.replace(/\D/g, "");
    document.getElementById("contact-location").textContent = p.location;
    document.getElementById("footer-name").textContent = p.name;
    document.getElementById("footer-year").textContent = new Date().getFullYear();
  }

  // --------------------------------------------------------------------------
  // Render Stats, Personal Details & Skills
  // --------------------------------------------------------------------------
  function renderAbout() {
    const statsGrid = document.getElementById("stats-grid");
    statsGrid.innerHTML = "";
    DATA.profile.stats.forEach((stat) => {
      const card = el("div", "stat-card");
      const numEl = el("div", "stat-number", `${stat.number}${stat.suffix}`);
      numEl.dataset.target = String(stat.number);
      numEl.dataset.suffix = stat.suffix;
      card.appendChild(numEl);
      card.appendChild(el("div", "stat-label", stat.label[state.lang]));
      statsGrid.appendChild(card);
    });

    const detailsList = document.getElementById("personal-details-list");
    detailsList.innerHTML = "";
    DATA.profile.personalDetails.forEach((item) => {
      const wrap = el("div", "detail-item");
      wrap.appendChild(el("dt", "", item.label[state.lang]));
      wrap.appendChild(el("dd", "", item.value[state.lang]));
      detailsList.appendChild(wrap);
    });

    renderSkillFilters();
    renderSkills();
  }

  function renderSkillFilters() {
    const container = document.getElementById("skill-filters");
    container.innerHTML = "";
    DATA.skills.categories.forEach((cat) => {
      const btn = el("button", `filter-pill ${state.skillCategory === cat.id ? "active" : ""}`, cat.label[state.lang]);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.skillCategory === cat.id));
      btn.addEventListener("click", () => {
        state.skillCategory = cat.id;
        renderSkillFilters();
        renderSkills();
      });
      container.appendChild(btn);
    });
  }

  function renderSkills() {
    const container = document.getElementById("skills-list");
    container.innerHTML = "";
    const filtered = DATA.skills.items.filter(
      (s) => state.skillCategory === "all" || s.category === state.skillCategory
    );

    filtered.forEach((skill) => {
      const item = el("div", "skill-item");
      const meta = el("div", "skill-meta");
      meta.appendChild(el("span", "", skill.name));
      meta.appendChild(el("span", "skill-percent", `${skill.level}%`));

      const bar = el("div", "skill-bar");
      const fill = el("div", "skill-fill");
      bar.appendChild(fill);

      item.appendChild(meta);
      item.appendChild(bar);
      container.appendChild(item);

      requestAnimationFrame(() => {
        fill.style.width = `${skill.level}%`;
      });
    });
  }

  // --------------------------------------------------------------------------
  // Render Experience Timeline
  // --------------------------------------------------------------------------
  function renderExperienceFilters() {
    const filters = [
      { id: "all", label: t("exp.all") },
      { id: "work", label: t("exp.work") },
      { id: "education", label: t("exp.education") }
    ];
    const container = document.getElementById("exp-filters");
    container.innerHTML = "";
    filters.forEach((f) => {
      const btn = el("button", `filter-pill ${state.expFilter === f.id ? "active" : ""}`, f.label);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.expFilter === f.id));
      btn.addEventListener("click", () => {
        state.expFilter = f.id;
        renderExperienceFilters();
        renderExperience();
      });
      container.appendChild(btn);
    });
  }

  function renderExperience() {
    const container = document.getElementById("experience-timeline");
    container.innerHTML = "";
    const items = DATA.experiences.filter(
      (exp) => state.expFilter === "all" || exp.type === state.expFilter
    );

    items.forEach((exp, idx) => {
      const card = el("article", "timeline-item");
      card.appendChild(el("span", "timeline-dot"));

      const top = el("div", "timeline-top");
      top.appendChild(el("span", "timeline-period", exp.period[state.lang]));
      top.appendChild(el("span", "timeline-type", t(`exp.${exp.type}`)));
      card.appendChild(top);

      card.appendChild(el("h3", "timeline-role", exp.role[state.lang]));
      card.appendChild(el("div", "timeline-company", `${exp.company} • ${exp.location[state.lang]}`));
      card.appendChild(el("p", "timeline-summary", exp.summary[state.lang]));

      const highlights = exp.highlights[state.lang] || [];
      if (highlights.length) {
        const list = el("ul", "timeline-highlights");
        const expandedByDefault = idx === 0;
        if (!expandedByDefault) list.classList.add("hidden");

        highlights.forEach((hl) => {
          list.appendChild(el("li", "", hl));
        });

        const toggleBtn = el("button", "timeline-toggle", expandedByDefault ? t("exp.showLess") : t("exp.showMore"));
        toggleBtn.type = "button";
        toggleBtn.setAttribute("aria-expanded", String(expandedByDefault));
        toggleBtn.addEventListener("click", () => {
          const isHidden = list.classList.toggle("hidden");
          toggleBtn.textContent = isHidden ? t("exp.showMore") : t("exp.showLess");
          toggleBtn.setAttribute("aria-expanded", String(!isHidden));
        });

        card.appendChild(toggleBtn);
        card.appendChild(list);
      }

      const tagList = el("div", "tag-list");
      exp.tags.forEach((tag) => tagList.appendChild(el("span", "tag", tag)));
      card.appendChild(tagList);

      container.appendChild(card);
    });
  }

  // --------------------------------------------------------------------------
  // Render Projects & Modal
  // --------------------------------------------------------------------------
  function renderProjectFilters() {
    const filters = [
      { id: "all", label: t("proj.all") },
      { id: "webapp", label: t("proj.webapp") },
      { id: "analytics", label: t("proj.analytics") },
      { id: "ml", label: t("proj.ml") }
    ];
    const container = document.getElementById("project-filters");
    container.innerHTML = "";
    filters.forEach((f) => {
      const btn = el("button", `filter-pill ${state.projectFilter === f.id ? "active" : ""}`, f.label);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.projectFilter === f.id));
      btn.addEventListener("click", () => {
        state.projectFilter = f.id;
        renderProjectFilters();
        renderProjects();
      });
      container.appendChild(btn);
    });
  }

  function appendMetric(container, project) {
    if (!project.metric) return;
    const block = el("div", "case-metric");
    block.appendChild(el("strong", "", project.metric));
    block.appendChild(el("span", "", project.caption[state.lang]));
    container.appendChild(block);
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const empty = document.getElementById("projects-empty");
    grid.innerHTML = "";

    const q = state.projectQuery.trim().toLowerCase();
    const filtered = DATA.projects.filter((proj) => {
      const catMatch = state.projectFilter === "all" || proj.category === state.projectFilter;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        proj.title[state.lang],
        proj.shortDesc[state.lang],
        ...proj.tags
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (!filtered.length) {
      empty.classList.remove("hidden");
      return;
    }
    empty.classList.add("hidden");

    filtered.forEach((proj) => {
      const card = el("article", "project-card");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", proj.title[state.lang]);

      // Visual Thumbnail
      const thumb = el("div", "project-thumb");
      thumb.setAttribute("data-accent", proj.accent);
      thumb.appendChild(el("div", "thumb-pattern"));

      const thumbTop = el("div", "thumb-top");
      thumbTop.appendChild(el("span", "thumb-cat", t(`proj.${proj.category}`)));
      thumbTop.appendChild(el("span", "thumb-year", proj.year));
      thumb.appendChild(thumbTop);

      appendMetric(thumb, proj);

      // Card Body
      const body = el("div", "project-body");
      body.appendChild(el("h3", "project-title", proj.title[state.lang]));
      body.appendChild(el("p", "project-desc", proj.shortDesc[state.lang]));

      const tagList = el("div", "tag-list");
      proj.tags.slice(0, 3).forEach((tag) => tagList.appendChild(el("span", "tag", tag)));
      body.appendChild(tagList);

      const footer = el("div", "project-footer");
      footer.appendChild(el("span", "", t("proj.viewDetail")));
      footer.appendChild(el("span", "", "→"));
      body.appendChild(footer);

      card.appendChild(thumb);
      card.appendChild(body);

      const openHandler = () => openProjectModal(proj);
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });

      grid.appendChild(card);
    });
  }

  function openProjectModal(proj) {
    const modal = document.getElementById("project-modal");
    document.getElementById("modal-category").textContent = t(`proj.${proj.category}`);
    document.getElementById("modal-title").textContent = proj.title[state.lang];
    document.getElementById("modal-year").textContent = proj.year;
    document.getElementById("modal-desc").textContent = proj.fullDesc[state.lang];

    const visual = document.getElementById("modal-visual");
    visual.className = "modal-visual project-thumb";
    visual.setAttribute("data-accent", proj.accent);
    visual.innerHTML = '<div class="thumb-pattern"></div>';

    appendMetric(visual, proj);
    const hlList = document.getElementById("modal-highlights");
    hlList.innerHTML = "";
    (proj.highlights[state.lang] || []).forEach((item) => {
      hlList.appendChild(el("li", "", item));
    });

    const tagsWrap = document.getElementById("modal-tags");
    tagsWrap.innerHTML = "";
    proj.tags.forEach((tag) => tagsWrap.appendChild(el("span", "tag", tag)));

    for (const [id, url] of [["modal-demo", proj.demoUrl], ["modal-repo", proj.repoUrl]]) {
      const link = document.getElementById(id);
      link.hidden = !url;
      if (url) link.href = url;
      else link.removeAttribute("href");
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close").focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  // --------------------------------------------------------------------------
  let certificateFilter = "";
  function setTranscriptLink(container, item) {
    const link = container.querySelector(".transcript-link");
    link.hidden = !/^assets\/certificates\/[\w-]+\.pdf$/i.test(item?.transcript);
    if (link.hidden) {
      link.removeAttribute("href");
      return;
    }
    link.href = item.transcript;
    link.textContent = t("cert.transcript");
    link.setAttribute("aria-label", link.textContent + " " + item.title);
  }

  function renderCertificates() {
    const dialog = document.getElementById("certificate-dialog");
    const filters = document.getElementById("certificate-filters");
    const list = document.getElementById("certificate-list");
    const template = document.getElementById("certificate-card");
    const items = (DATA.certificates || []).filter(item => item?.title);
    const format = new Intl.DateTimeFormat(state.lang, { month: "long", year: "numeric" });
    const categoryOf = item => item.category === "certification" ? "certification" : "training";
    const categories = new Set(items.map(categoryOf));
    const applyFilter = () => {
      for (const button of filters.children) {
        const selected = button.value === certificateFilter;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
      }
      for (const card of list.children) {
        card.hidden = !!certificateFilter && certificateFilter !== card.dataset.category;
      }
    };
    filters.replaceChildren();
    filters.hidden = categories.size < 2;
    for (const category of ["", "training", "certification"]) {
      const button = el("button", "filter-pill", t(category ? "cert." + category : "proj.all"));
      button.type = "button";
      button.value = category;
      button.addEventListener("click", () => {
        certificateFilter = category;
        applyFilter();
      });
      filters.appendChild(button);
    }
    list.replaceChildren();
    for (const item of items.length ? items : [null]) {
      const card = template.content.firstElementChild.cloneNode(true);
      setTranscriptLink(card, item);
      const link = card.querySelector("a");
      const title = card.querySelector("h3");
      const detail = card.querySelector("p");
      if (!item) {
        title.textContent = t("cert.empty");
        detail.textContent = t("cert.request");
        link.href = "#contact";
        link.textContent = t("hero.ctaContact");
      } else {
        title.textContent = item.title;
        const month = /^\d{4}-(0[1-9]|1[0-2])$/.test(item.date)
          ? format.format(new Date(item.date + "-01T12:00:00")) : item.date;
        const issued = /^\d{4}-\d{2}-\d{2}$/.test(item.date)
          ? new Date(item.date + "T12:00:00").toLocaleDateString(state.lang, { dateStyle: "long" })
          : month;
        detail.textContent = item.issuer || "";
        card.dataset.category = categoryOf(item);
        const date = card.querySelector("time");
        date.textContent = issued || "";
        if (item.date) date.dateTime = item.date;
        if (/^https:\/\/[^\s]+$/i.test(item.url) ||
            /^assets\/certificates\/[\w-]+\.(pdf|png|jpe?g)$/i.test(item.url)) {
          link.href = item.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          const pdf = /\.pdf$/i.test(item.url);
          link.textContent = t(pdf ? "cert.pdf" : "cert.open");
          link.setAttribute("aria-label", link.textContent + " " + item.title);
          if (item.preview && pdf && item.url.startsWith("assets/certificates/")) {
            const base = item.url.slice(0, -4);
            const button = card.querySelector("button");
            const thumb = button.querySelector("img");
            button.hidden = false;
            button.querySelector("b").textContent = t("cert.preview");
            button.setAttribute("aria-label", t("cert.preview") + " " + item.title);
            thumb.onerror = () => { button.hidden = true; };
            thumb.src = base + "-thumb.jpg";
            button.addEventListener("click", () => {
              dialog.querySelector("h3").textContent = item.title;
              dialog.querySelector("p").textContent = [item.issuer, issued].filter(Boolean).join(" · ");
              dialog.querySelector("button").setAttribute("aria-label", t("cert.close"));
              const full = dialog.querySelector("img");
              full.alt = item.title;
              full.onerror = () => { full.onerror = null; full.src = thumb.src; };
              full.src = base + "-preview.jpg";
              const open = dialog.querySelector("a");
              open.href = item.url;
              open.textContent = t("cert.pdf");
              setTranscriptLink(dialog, item);
              dialog.showModal();
            });
          }
        } else link.remove();
      }
      list.appendChild(card);
    }
    applyFilter();
  }

  // Contact Form Validation & Actions
  // --------------------------------------------------------------------------
  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const nameInput = document.getElementById("input-name");
    const emailInput = document.getElementById("input-email");
    const subjectInput = document.getElementById("input-subject");
    const msgInput = document.getElementById("input-message");
    const charCounter = document.getElementById("char-counter");

    msgInput.addEventListener("input", () => {
      charCounter.textContent = `${msgInput.value.length} / 500`;
    });

    function setError(input, errId, msg) {
      const group = input.closest(".form-group");
      input.setAttribute("aria-invalid", String(Boolean(msg)));
      input.setAttribute("aria-describedby", errId);
      const errEl = document.getElementById(errId);
      if (msg) {
        group.classList.add("invalid");
        errEl.textContent = msg;
        return false;
      }
      group.classList.remove("invalid");
      errEl.textContent = "";
      return true;
    }

    function validateAll() {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const v1 = setError(nameInput, "error-name", nameInput.value.trim().length >= 2 ? "" : t("err.nameRequired"));
      const v2 = setError(emailInput, "error-email", emailRegex.test(emailInput.value.trim()) ? "" : t("err.emailInvalid"));
      const v3 = setError(subjectInput, "error-subject", subjectInput.value.trim().length >= 2 ? "" : t("err.subjectRequired"));
      const v4 = setError(msgInput, "error-message", msgInput.value.trim().length >= 10 ? "" : t("err.messageRequired"));
      return v1 && v2 && v3 && v4;
    }

    form.addEventListener("input", event => {
      const input = event.target;
      if (input.getAttribute("aria-invalid") === "true") {
        setError(input, input.getAttribute("aria-describedby"), "");
      }
    });

    function messageBody() {
      return msgInput.value.trim() + "\n\n" + nameInput.value.trim() + " (" + emailInput.value.trim() + ")";
    }

    const submit = document.getElementById("submit-btn");
    const label = submit.querySelector("span");
    const status = document.getElementById("contact-status");
    function report(key) {
      status.dataset.i18n = key;
      status.textContent = t(key);
      status.hidden = false;
    }
    if (location.protocol === "file:") {
      submit.disabled = true;
      const link = document.createElement("a");
      link.href = "http://127.0.0.1:8787/#contact";
      link.dataset.i18n = "contact.file";
      link.textContent = t("contact.file");
      link.style.textDecoration = "underline";
      form.querySelector(".draft-note").replaceChildren(link);
      link.parentElement.removeAttribute("data-i18n");
    }
    form.addEventListener("input", () => { status.hidden = true; });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validateAll()) {
        showToast(t("toast.formInvalid"), "error");
        return;
      }

      if (submit.disabled) return;
      const payload = Object.fromEntries(new FormData(form));
      submit.disabled = true;
      label.dataset.i18n = "contact.sending";
      label.textContent = t(label.dataset.i18n);
      status.hidden = true;
      try {
        const response = await fetch("/api/contact", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload), signal: AbortSignal.timeout(45000)
        });
        const result = await response.json();
        if (response.ok && result.ok && result.code === "accepted") {
          if (Object.entries(payload).every(([key, value]) => form.elements.namedItem(key).value === value)) {
            form.reset();
            charCounter.textContent = "0 / 500";
          }
          report("contact.accepted");
        } else if (result.code === "invalid") report("toast.formInvalid");
        else if (result.code === "limit") report("contact.limit");
        else if (result.code === "unconfigured") report("contact.unconfigured");
        else report("contact.delivery");
      } catch {
        report("contact.delivery");
      } finally {
        submit.disabled = false;
        label.dataset.i18n = "contact.submit";
        label.textContent = t(label.dataset.i18n);
      }
    });

    document.getElementById("copy-message-btn").addEventListener("click", () => {
      if (validateAll()) copyText(subjectInput.value.trim() + "\n\n" + messageBody(), t("toast.messageCopied"));
    });
  }

  // --------------------------------------------------------------------------
  // Command Palette (Ctrl+K)
  // --------------------------------------------------------------------------
  function getCommands() {
    const base = [
      { label: t("nav.home"), hint: "#home", action: () => location.assign("#home") },
      { label: t("nav.about"), hint: "#about", action: () => location.assign("#about") },
      { label: t("nav.experience"), hint: "#experience", action: () => location.assign("#experience") },
      { label: t("nav.projects"), hint: "#projects", action: () => location.assign("#projects") },
      { label: t("nav.certificates"), hint: "#certificates", action: () => location.assign("#certificates") },
      { label: t("nav.contact"), hint: "#contact", action: () => location.assign("#contact") },
      {
        label: state.theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: "Theme",
        action: () => applyTheme(state.theme === "dark" ? "light" : "dark")
      },
      {
        label: state.lang === "id" ? "Switch Language to English" : "Ganti ke Bahasa Indonesia",
        hint: "Lang",
        action: () => toggleLanguage()
      },
      {
        label: `${t("contact.copyEmail")}: ${DATA.profile.email}`,
        hint: "Clipboard",
        action: () => copyText(DATA.profile.email, t("toast.emailCopied"))
      },
      {
        label: t("hero.ctaResume"),
        hint: "Print / PDF",
        action: () => window.print()
      }
    ];

    const projCmds = DATA.projects.map((p) => ({
      label: p.title[state.lang],
      hint: t(`proj.${p.category}`),
      action: () => openProjectModal(p)
    }));

    return [...base, ...projCmds];
  }

  function renderCmdResults(query = "") {
    const list = document.getElementById("cmd-results");
    list.innerHTML = "";
    const q = query.trim().toLowerCase();
    const items = getCommands().filter((c) => !q || c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));

    if (state.cmdSelectedIndex >= items.length) state.cmdSelectedIndex = 0;

    items.forEach((item, idx) => {
      const li = el("li", `cmd-item ${idx === state.cmdSelectedIndex ? "selected" : ""}`);
      li.setAttribute("role", "option");
      li.appendChild(el("span", "", item.label));
      li.appendChild(el("span", "cmd-item-hint", item.hint));
      li.addEventListener("click", () => {
        closeCmdPalette();
        item.action();
      });
      list.appendChild(li);
    });
    return items;
  }

  function openCmdPalette() {
    const palette = document.getElementById("cmd-palette");
    const input = document.getElementById("cmd-input");
    palette.hidden = false;
    input.value = "";
    state.cmdSelectedIndex = 0;
    renderCmdResults("");
    input.focus();
  }

  function closeCmdPalette() {
    document.getElementById("cmd-palette").hidden = true;
  }

  // --------------------------------------------------------------------------
  // Utilities: Clipboard, Scroll Animations, Tilt & Spotlight
  // --------------------------------------------------------------------------
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const tmp = document.createElement("textarea");
        tmp.value = text;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      showToast(successMsg, "success");
    } catch {
      showToast("Clipboard tidak tersedia.", "error");
    }
  }

  function setupScrollEffects() {
    const progressBar = document.getElementById("scroll-progress");
    window.addEventListener(
      "scroll",
      () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      },
      { passive: true }
    );

    // Reveal on scroll + animate stat counters once
    let statsAnimated = false;
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            if (entry.target.id === "stats-grid" && !statsAnimated) {
              statsAnimated = true;
              animateStatCounters();
            }
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((node) => revealObs.observe(node));

    // Active section tracking in navbar
    const sections = document.querySelectorAll("main section[id]");
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            document.querySelectorAll(".nav-link, .mobile-nav-link").forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => navObs.observe(sec));
  }

  function animateStatCounters() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll(".stat-number").forEach((node) => {
      const target = parseInt(node.dataset.target || "0", 10);
      const suffix = node.dataset.suffix || "";
      const duration = 900;
      const start = performance.now();

      function frame(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        node.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  function setupVisualPolish() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const spotlight = document.getElementById("cursor-spotlight");
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "mouse") {
          spotlight.style.left = `${e.clientX}px`;
          spotlight.style.top = `${e.clientY}px`;
          spotlight.style.opacity = "1";
        }
      },
      { passive: true }
    );

    const tiltCard = document.getElementById("tilt-card");
    if (tiltCard) {
      tiltCard.addEventListener("mousemove", (e) => {
        const rect = tiltCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        tiltCard.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
      });
      tiltCard.addEventListener("mouseleave", () => {
        tiltCard.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
      });
    }
  }

  // --------------------------------------------------------------------------
  // Language Toggle & Re-render
  // --------------------------------------------------------------------------
  function toggleLanguage() {
    state.lang = state.lang === "id" ? "en" : "id";
    localStorage.setItem("portfolio_lang", state.lang);
    renderAll();
    showToast(t("toast.langChanged"), "success");
  }

  function renderAll() {
    applyStaticTranslations();
    renderProfile();
    renderAbout();
    renderExperienceFilters();
    renderExperience();
    renderProjectFilters();
    renderProjects();
    renderCertificates();
  }

  // --------------------------------------------------------------------------
  // Event Wiring & Bootstrap
  // --------------------------------------------------------------------------
  function init() {
    applyTheme(state.theme);
    renderAll();
    setupContactForm();
    setupScrollEffects();
    setupVisualPolish();

    // Theme & Language Buttons
    document.getElementById("theme-toggle").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    document.getElementById("lang-toggle").addEventListener("click", toggleLanguage);

    // Mobile Drawer
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    });
    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });

    // Hero buttons
    document.getElementById("print-cv-btn").addEventListener("click", () => window.print());

    // Copy Email
    document.getElementById("copy-email-btn").addEventListener("click", () => {
      copyText(DATA.profile.email, t("toast.emailCopied"));
    });

    // Project Search & Reset
    document.getElementById("project-search").addEventListener("input", (e) => {
      state.projectQuery = e.target.value;
      renderProjects();
    });
    document.getElementById("reset-project-filters").addEventListener("click", () => {
      state.projectFilter = "all";
      state.projectQuery = "";
      document.getElementById("project-search").value = "";
      renderProjectFilters();
      renderProjects();
    });

    // Project Modal Close
    const modal = document.getElementById("project-modal");
    document.getElementById("modal-close").addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });

    // Command Palette
    const cmdPalette = document.getElementById("cmd-palette");
    const cmdInput = document.getElementById("cmd-input");
    document.getElementById("cmd-trigger").addEventListener("click", openCmdPalette);
    cmdPalette.addEventListener("click", (e) => {
      if (e.target === cmdPalette) closeCmdPalette();
    });

    cmdInput.addEventListener("input", () => {
      state.cmdSelectedIndex = 0;
      renderCmdResults(cmdInput.value);
    });

    cmdInput.addEventListener("keydown", (e) => {
      const items = renderCmdResults(cmdInput.value);
      if (!items.length) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.cmdSelectedIndex = (state.cmdSelectedIndex + 1) % items.length;
        renderCmdResults(cmdInput.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.cmdSelectedIndex = (state.cmdSelectedIndex - 1 + items.length) % items.length;
        renderCmdResults(cmdInput.value);
      } else if (e.key === "Enter") {
        e.preventDefault();
        closeCmdPalette();
        items[state.cmdSelectedIndex].action();
      }
    });

    const certificateDialog = document.getElementById("certificate-dialog");
    certificateDialog.addEventListener("click", event => {
      if (event.target === certificateDialog) certificateDialog.close();
    });

    // Global Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      if (certificateDialog.open) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdPalette.hidden) openCmdPalette();
        else closeCmdPalette();
      } else if (e.key === "Escape") {
        if (!modal.hidden) closeProjectModal();
        if (!cmdPalette.hidden) closeCmdPalette();
      }
    });

    // Back to Top
    document.getElementById("back-to-top").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
