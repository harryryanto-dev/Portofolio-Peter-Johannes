/* ==========================================================================
   PETER JOHANNES — PORTFOLIO INTERACTIVE ENGINE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  initPortraitFallback();
  renderExperience(data.experience);
  renderSkills(data.skills);
  renderTools(data.tools);
  renderNetwork(data.brandNetwork);
  renderPillars(data.pillars);
  renderCampaigns(data.campaigns, data.flags);

  initFloatingNav();
  initScrollReveal();
  initCardSpotlights();
  initCardTilt();
  initPillarInteractions();
  initNetworkFilters();
  initCampaignFilters();
  initCampaignModal(data.campaigns, data.flags);
  initGoldParticles();
  initCounters();
  initCopyButtons();
  initBackToTop();
});

/* Portrait Fallback: tries peter-portrait.svg before geometric fallback */
function initPortraitFallback() {
  const img = document.getElementById("portraitImg");
  const fallback = document.getElementById("portraitFallback");
  if (!img || !fallback) return;

  let triedSvg = false;
  img.addEventListener("error", () => {
    if (!triedSvg) {
      triedSvg = true;
      img.src = "assets/images/peter-portrait.svg";
      return;
    }
    img.style.display = "none";
    fallback.classList.add("visible");
  });
}

/* Render Experience Cards (Page 3) */
function renderExperience(items) {
  const grid = document.getElementById("experienceGrid");
  if (!grid) return;

  grid.innerHTML = items.map((item) => `
    <article class="exp-card spotlight-card reveal">
      <div class="exp-role-box">
        <h3 class="exp-role-title">${item.role}</h3>
      </div>
      <div class="exp-logo-stage">
        ${item.logoHtml}
      </div>
      <div class="exp-meta-box">
        <div class="exp-company">${item.company}</div>
        <div class="exp-period">${item.period}</div>
        <div class="exp-location">${item.location}</div>
      </div>
    </article>
  `).join("");
}

/* Skill Icons Map */
function getSkillIcon(type) {
  const icons = {
    users: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    chart: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    bridge: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    handshake: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    trending: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
    globe: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
  };
  return icons[type] || icons.globe;
}

/* Render Skills (Page 4) */
function renderSkills(skills) {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;

  grid.innerHTML = skills.map((s) => `
    <article class="skill-card spotlight-card reveal ${s.wide ? "skill-card-wide" : ""}">
      <div class="skill-card-head">
        <div class="skill-icon">${getSkillIcon(s.icon)}</div>
        <h3 class="skill-title">${s.title}</h3>
      </div>
      <p class="skill-desc">${s.desc}</p>
    </article>
  `).join("");
}

/* Render Tools & Apps (Page 4) */
function renderTools(tools) {
  const grid = document.getElementById("toolsGrid");
  if (!grid) return;

  grid.innerHTML = tools.map((t) => `
    <div class="tool-pill">
      ${t.svg}
      <span>${t.name}</span>
    </div>
  `).join("");
}

/* Render Trusted Brand Network (Page 5) */
function renderNetwork(net) {
  const container = document.getElementById("networkContainer");
  if (!container) return;

  const categories = [
    { key: "ecommerce", title: "E-Commerce", items: net.ecommerce },
    { key: "branding", title: "Branding", items: net.branding },
    { key: "app", title: "App & Platforms", items: net.app }
  ];

  container.innerHTML = categories.map((cat) => `
    <div class="network-category-block" data-net-cat="${cat.key}">
      <h3 class="network-cat-title">
        ${cat.title}
        <span class="network-cat-count">${cat.items.length} Brands</span>
      </h3>
      <div class="brands-wall">
        ${cat.items.map((b) => `
          <div class="brand-tile">
            ${b.logo ? `
              <div class="brand-tile-logo">
                <img src="${b.logo}" alt="${b.name} logo" loading="lazy" decoding="async" />
              </div>
            ` : ""}
            <div class="brand-tile-mark">${b.name}</div>
            <div class="brand-tile-sub">${b.sub}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

/* Render Agency Pillars (Page 6) */
function renderPillars(pillars) {
  const grid = document.getElementById("pillarsGrid");
  if (!grid) return;

  grid.innerHTML = pillars.map((p) => `
    <div class="pillar-orbit">
      <div class="pillar-circle">
        ${p.svg}
      </div>
      <span class="pillar-caption">${p.subtitle}</span>
    </div>
  `).join("");
}

/* Render All 16 Campaign Case Studies (Pages 7 - 22) */
function renderCampaigns(campaigns, flags) {
  const grid = document.getElementById("campaignsGrid");
  if (!grid) return;

  grid.innerHTML = campaigns.map((c, index) => `
    <article class="campaign-card reveal" data-camp-group="${c.categoryGroup}" data-camp-index="${index}" tabindex="0" role="button" aria-label="View ${c.brand} case study">
      <div class="campaign-media">
        <img src="${c.image}" alt="${c.brand} — ${c.subtitle}" loading="lazy" />
        <div class="campaign-media-overlay">
          <span class="campaign-brand-badge">${c.brand}</span>
          <span class="campaign-open-hint" title="Open Case Study">↗</span>
        </div>
      </div>

      <div class="campaign-body">
        <div class="campaign-tags">
          ${c.productCategories.map((tag) => `<span class="tag-gold">${tag}</span>`).join("")}
        </div>

        <div>
          <h3 class="campaign-title">${c.brand} — ${c.subtitle}</h3>
          <p class="campaign-desc" style="margin-top:8px;">${c.description}</p>
        </div>

        <div class="campaign-kpis">
          ${c.results.map((r) => `
            <div>
              <div class="kpi-num">${r.metric}</div>
              <div class="kpi-label">${r.label}</div>
              <div class="kpi-note">${r.note}</div>
            </div>
          `).join("")}
        </div>

        <div class="campaign-footer">
          <div class="kol-cats">
            <strong>KOLs:</strong> ${c.kolCategories.join(" • ")}
          </div>
          <div class="region-flags">
            ${c.regions.map((code) => {
              const f = flags[code];
              return f ? `<span class="flag-chip" title="${f.label}">${f.svg}<span>${code}</span></span>` : "";
            }).join("")}
          </div>
        </div>
      </div>
    </article>
  `).join("");
}

/* Floating Navbar Scroll, Sliding Indicator, Scroll-Spy & Mobile Drawer */
function initFloatingNav() {
  const nav = document.getElementById("floatingNav");
  const navList = document.getElementById("navLinks");
  const indicator = document.getElementById("navIndicator");
  const progress = document.getElementById("scrollProgress");
  const toggle = document.getElementById("navToggle");
  const drawer = document.getElementById("mobileDrawer");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const sections = document.querySelectorAll("main section[id]");

  const moveIndicator = (activeEl) => {
    if (!navList || !indicator || !activeEl) return;
    if (window.getComputedStyle(navList).display === "none") {
      indicator.style.opacity = "0";
      return;
    }
    navList.classList.add("has-indicator");
    const listRect = navList.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();
    indicator.style.width = `${elRect.width}px`;
    indicator.style.transform = `translateX(${elRect.left - listRect.left}px)`;
    indicator.style.opacity = "1";
  };

  const onScroll = () => {
    const scrollY = window.scrollY;
    if (nav) nav.classList.toggle("scrolled", scrollY > 40);

    if (progress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }

    let currentId = "home";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 190;
      if (scrollY >= top) currentId = sec.id;
    });

    let activeNavLink = null;
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isActive);
      if (isActive) activeNavLink = link;
    });
    if (activeNavLink) moveIndicator(activeNavLink);

    mobileLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    const active = document.querySelector(".nav-link.active");
    if (active) moveIndicator(active);
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const active = document.querySelector(".nav-link.active");
      if (active) moveIndicator(active);
    });
  }
  onScroll();

  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        drawer.setAttribute("aria-hidden", "true");
      });
    });
  }
}

/* IntersectionObserver Scroll Reveal */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* Cursor-Following Gold Spotlight on Cards */
function initCardSpotlights() {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });
}

/* Network Filter Tabs */
function initNetworkFilters() {
  const buttons = document.querySelectorAll("#networkTabs .filter-btn");
  const blocks = document.querySelectorAll(".network-category-block");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.netFilter;

      blocks.forEach((block) => {
        const show = filter === "all" || block.dataset.netCat === filter;
        block.classList.toggle("hidden", !show);
      });
    });
  });
}

/* Campaign Filter Tabs */
function initCampaignFilters() {
  const buttons = document.querySelectorAll("#campaignFilters .filter-btn");
  const cards = document.querySelectorAll("#campaignsGrid .campaign-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.campFilter;

      let visibleOrder = 0;
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.campGroup === filter;
        card.classList.toggle("hidden", !show);
        card.classList.remove("filter-enter");
        if (show) {
          void card.offsetWidth;
          card.style.animationDelay = `${Math.min(visibleOrder * 45, 360)}ms`;
          card.classList.add("filter-enter");
          visibleOrder++;
        }
      });
    });
  });
}

/* Campaign Detail Modal */
function initCampaignModal(campaigns, flags) {
  const modal = document.getElementById("campaignModal");
  const body = document.getElementById("modalBody");
  const closeBtn = document.getElementById("modalClose");
  const prevBtn = document.getElementById("modalPrev");
  const nextBtn = document.getElementById("modalNext");
  const cards = document.querySelectorAll("#campaignsGrid .campaign-card");

  if (!modal || !body) return;
  let activeIndex = 0;

  const renderModal = (idx) => {
    activeIndex = (idx + campaigns.length) % campaigns.length;
    const c = campaigns[activeIndex];

    body.innerHTML = `
      <div class="modal-image-wrap">
        <img src="${c.image}" alt="${c.brand} — ${c.subtitle}" />
      </div>
      <div style="display:flex;flex-direction:column;gap:18px;">
        <div class="campaign-tags">
          ${c.productCategories.map((tag) => `<span class="tag-gold">${tag}</span>`).join("")}
        </div>
        <div>
          <span style="font-family:var(--font-mono);font-size:0.76rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--gold-300);">
            Case Study ${String(activeIndex + 1).padStart(2, "0")} / ${campaigns.length}
          </span>
          <h3 id="modalTitle" style="font-family:var(--font-display);font-size:1.85rem;font-weight:800;margin-top:4px;color:var(--text-primary);">${c.brand}</h3>
          <div style="font-family:var(--font-serif);font-style:italic;color:var(--gold-200);font-size:1.05rem;">${c.subtitle}</div>
        </div>
        <p style="color:var(--text-secondary);line-height:1.7;">${c.description}</p>
        <div class="campaign-kpis">
          ${c.results.map((r) => `
            <div>
              <div class="kpi-num">${r.metric}</div>
              <div class="kpi-label">${r.label}</div>
              <div class="kpi-note">${r.note}</div>
            </div>
          `).join("")}
        </div>
        <div>
          <div style="font-size:0.8rem;font-weight:700;color:var(--gold-200);margin-bottom:8px;">KOL Categories</div>
          <div style="color:var(--text-secondary);font-size:0.9rem;">${c.kolCategories.join(" • ")}</div>
        </div>
        <div>
          <div style="font-size:0.8rem;font-weight:700;color:var(--gold-200);margin-bottom:8px;">Campaign Regions</div>
          <div class="region-flags">
            ${c.regions.map((code) => {
              const f = flags[code];
              return f ? `<span class="flag-chip">${f.svg}<span>${f.label}</span></span>` : "";
            }).join("")}
          </div>
        </div>
      </div>
    `;
  };

  const openModal = (idx) => {
    renderModal(idx);
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  };

  cards.forEach((card) => {
    const idx = Number(card.dataset.campIndex);
    card.addEventListener("click", () => openModal(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(idx);
      }
    });
  });

  closeBtn?.addEventListener("click", closeModal);
  prevBtn?.addEventListener("click", () => renderModal(activeIndex - 1));
  nextBtn?.addEventListener("click", () => renderModal(activeIndex + 1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") renderModal(activeIndex - 1);
    if (e.key === "ArrowRight") renderModal(activeIndex + 1);
  });
}

/* KPI Count-Up Animation */
function initCounters() {
  const counters = document.querySelectorAll(".hero-metric-value[data-count]");
  if (!counters.length) return;

  const animate = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach((c) => observer.observe(c));
}

/* Interactive Gold Constellation Dust Particles */
function initGoldParticles() {
  const canvas = document.getElementById("gold-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  const mouse = { x: -9999, y: -9999 };

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  const count = Math.min(64, Math.floor((width * height) / 24000));
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.9 + 0.6,
    vx: (Math.random() - 0.5) * 0.28,
    vy: -Math.random() * 0.34 - 0.06,
    alpha: Math.random() * 0.55 + 0.18,
    phase: Math.random() * Math.PI * 2
  }));

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.phase += 0.02;
      p.x += p.vx;
      p.y += p.vy;

      // Subtle mouse attraction
      const dxm = mouse.x - p.x;
      const dym = mouse.y - p.y;
      const distM = Math.hypot(dxm, dym);
      if (distM > 10 && distM < 180) {
        p.x += (dxm / distM) * 0.16;
        p.y += (dym / distM) * 0.16;
      }

      if (p.y < -10) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;

      const twinkle = p.alpha + Math.sin(p.phase) * 0.12;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(229, 195, 101, ${Math.max(0.08, twinkle)})`;
      ctx.fill();

      // Delicate gold constellation lines between nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 115) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(212, 175, 55, ${(1 - dist / 115) * 0.12})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  };

  draw();
}

/* 3D Perspective Micro-Tilt on Campaign Cards */
function initCardTilt() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.matchMedia("(pointer: coarse)").matches) return;

  document.querySelectorAll(".campaign-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--tilt-x", `${(-y * 4.5).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(x * 4.5).toFixed(2)}deg`);
    });
    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
}

/* Interactive Agency Pillars (Page 6) */
function initPillarInteractions() {
  const pillars = document.querySelectorAll("#pillarsGrid .pillar-orbit");
  const filterBar = document.getElementById("campaignFilters");
  if (!pillars.length || !filterBar) return;

  pillars.forEach((pillar) => {
    pillar.addEventListener("click", () => {
      filterBar.scrollIntoView({ behavior: "smooth", block: "center" });
      const label = pillar.querySelector(".pillar-caption")?.textContent || "Partner";
      showGoldToast(`Viewing campaigns from ${label}`);
    });
  });
}

/* Copy Contact Info with Toast */
function initCopyButtons() {
  document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showGoldToast(`Copied: ${val}`);
      } catch {
        showGoldToast(val);
      }
    });
  });
}

/* Floating Back To Top Button */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 520);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

let toastTimer = null;
function showGoldToast(message) {
  const toast = document.getElementById("goldToast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}
