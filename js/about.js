(() => {
  const skyStage = document.getElementById("skyStage");
  const starLayer = document.getElementById("starLayer");
  const ambientTooltip = document.getElementById("ambientTooltip");
  const creatorPanel = document.getElementById("creatorPanel");
  const creatorPanelBody = document.getElementById("creatorPanelBody");
  const creatorQuickBar = document.getElementById("creatorQuickBar");
  const lockStatusBadge = document.getElementById("lockStatusBadge");
  const cycleToggleBtn = document.getElementById("cycleToggleBtn");
  const canvas = document.getElementById("starfieldCanvas");

  if (!skyStage || !starLayer || !creatorPanel || !creatorPanelBody || !canvas) return;

  // Fixed 16 Andromeda stars (exact coordinates) + astronomical info for ambient hover tooltip
  const FIXED_ANDROMEDA_STARS = [
    { id: "star-01", starName: "Alpheratz (α Andromedae)", desc: "Brightest star in Andromeda, linking into Pegasus.", x: 18.2, y: 19.5 },
    { id: "star-02", starName: "δ Andromedae", desc: "Orange giant along Andromeda's upper western chain.", x: 28.6, y: 20.5 },
    { id: "star-03", starName: "Mirach (β Andromedae)", desc: "Red giant guidepost pointing toward the M31 galaxy.", x: 37.8, y: 37.1 },
    { id: "star-04", starName: "μ Andromedae", desc: "White star aligned beside the Andromeda Galaxy.", x: 39.2, y: 49.0 },
    { id: "star-05", starName: "π Andromedae", desc: "Blue-white binary along the southern western arc.", x: 12.6, y: 41.4 },
    { id: "star-06", starName: "ε Andromedae", desc: "Swift yellow giant in the northern-western halo.", x: 21.6, y: 49.0 },
    { id: "star-07", starName: "ζ Andromedae", desc: "Variable star marking the central-left vertex.", x: 34.2, y: 61.4 },
    { id: "star-08", starName: "Almach (γ Andromedae)", desc: "Golden-and-blue multiple star system.", x: 57.2, y: 72.9 },
    { id: "star-09", starName: "υ Andromedae", desc: "Star system hosting multiple exoplanets.", x: 59.4, y: 53.3 },
    { id: "star-10", starName: "ν Andromedae", desc: "Binary star near the core glow of Andromeda.", x: 63.8, y: 36.2 },
    { id: "star-11", starName: "32 Andromedae", desc: "Northern guide star near the upper spiral rim.", x: 69.6, y: 25.7 },
    { id: "star-12", starName: "θ Andromedae", desc: "White star along the upper northern branch.", x: 64.6, y: 18.1 },
    { id: "star-13", starName: "σ Andromedae", desc: "Blue-white star near the upper northern fork.", x: 74.6, y: 17.1 },
    { id: "star-14", starName: "ι Andromedae", desc: "Bright blue-white star at the northern crown tip.", x: 77.4, y: 10.0 },
    { id: "star-15", starName: "51 Andromedae", desc: "Orange giant at the eastern foot of Andromeda.", x: 78.6, y: 81.9 },
    { id: "star-16", starName: "φ Andromedae", desc: "Blue-white binary at the southern eastern base.", x: 60.4, y: 90.9 }
  ];

  // Primary creators — add photo URLs later in `photo` (leave null to render `?`)
  const PRIMARY_CREATORS = [
    {
      id: "creator-christina",
      name: "Christina",
      role: "Backend",
      photo: null,
      email: "christina@example.com",
      telegram: "@Gemastrol_730",
      extraAccounts: []
    },
    {
      id: "creator-natan",
      name: "Natan",
      role: "Cybersecurity",
      photo: null,
      email: "natan@example.com",
      telegram: "@sh3ll_3xp10it",
      extraAccounts: []
    },
    {
      id: "creator-seblewongel",
      name: "Seblewongel",
      role: "Frontend & UI",
      photo: null,
      email: "seblewongel@example.com",
      telegram: "@se3773",
      extraAccounts: []
    },
    {
      id: "creator-yonas",
      name: "Yonas",
      role: "Frontend & UI",
      photo: null,
      email: "yonaszenebe120@gmail.com",
      telegram: "@solver994com",
      extraAccounts: [
        { label: "Telegram Alt", handle: "@solvercom", url: "https://t.me/solvercom" }
      ]
    },
    {
      id: "creator-member5",
      name: "New Member",
      role: "Core Contributor",
      photo: null,
      email: "member5@example.com",
      telegram: "@member5_qemere",
      extraAccounts: [
        { label: "GitHub", handle: "github.com/natan-sec", url: "https://github.com/natan-sec" },
        { label: "LinkedIn", handle: "in/natan-sec", url: "https://linkedin.com/in/natan-sec" }
      ]
    }
  ];

  const ICONS = {
    email: `<svg class="social-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3,7 12,13 21,7"/></svg>`,
    telegram: `<svg class="social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.5 4.2 2.9 11.4c-1.3.5-1.3 1.2-.2 1.6l4.8 1.5 11.1-7c.5-.3 1-.1.6.2l-9 8.1-.3 4.9c.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8L23 5.5c.3-1.1-.4-1.6-1.5-1.3z"/></svg>`,
    github: `<svg class="social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>`,
    linkedin: `<svg class="social-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5h3.38V8.5zM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94zM20.44 12.92c0-2.83-1.51-4.15-3.53-4.15-1.63 0-2.36.9-2.77 1.53V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.9.27-.66.87-1.35 1.89-1.35 1.33 0 1.86 1.01 1.86 2.5V19.5h3.38v-6.58z"/></svg>`,
    link: `<svg class="social-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`
  };

  function getSocialIcon(label) {
    const key = String(label || "").toLowerCase();
    if (key.includes("telegram")) return ICONS.telegram;
    if (key.includes("github")) return ICONS.github;
    if (key.includes("linkedin")) return ICONS.linkedin;
    return ICONS.link;
  }

  function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function distance(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function pickDispersedIndices(stars, count) {
    const candidates = shuffle(stars.map((_, i) => i));
    const chosen = [];
    const minGap = 17.5;

    for (const idx of candidates) {
      if (!chosen.some((c) => distance(stars[idx], stars[c]) < minGap)) {
        chosen.push(idx);
        if (chosen.length === count) return chosen;
      }
    }
    for (const idx of candidates) {
      if (!chosen.includes(idx)) {
        chosen.push(idx);
        if (chosen.length === count) return chosen;
      }
    }
    return chosen;
  }

  function buildRoster() {
    const picked = pickDispersedIndices(FIXED_ANDROMEDA_STARS, PRIMARY_CREATORS.length);
    const shuffledCreators = shuffle(PRIMARY_CREATORS);
    const map = new Map();
    picked.forEach((starIdx, i) => map.set(starIdx, shuffledCreators[i]));

    return FIXED_ANDROMEDA_STARS.map((coord, idx) => {
      const creator = map.get(idx) || null;
      return { ...coord, isCreator: Boolean(creator), creator };
    });
  }

  function escapeHTML(val) {
    const div = document.createElement("div");
    div.textContent = String(val ?? "");
    return div.innerHTML;
  }

  const roster = buildRoster();
  const creatorStars = roster.filter((s) => s.isCreator && s.creator);

  // Lap-based non-repeating shuffle queue across all creators
  let lapQueue = [];
  function nextFromLap(excludeId = null) {
    if (lapQueue.length === 0) {
      lapQueue = shuffle(creatorStars.map((s) => s.creator));
      if (excludeId && lapQueue.length > 1 && lapQueue[0].id === excludeId) {
        const swapIdx = 1 + Math.floor(Math.random() * (lapQueue.length - 1));
        [lapQueue[0], lapQueue[swapIdx]] = [lapQueue[swapIdx], lapQueue[0]];
      }
    }
    return lapQueue.pop();
  }

  let currentCreator = nextFromLap();
  let isLocked = false;
  let autoCycleActive = false;
  let startDelayTimer = null;
  let cycleIntervalTimer = null;
  let hoverLockTimer = null;

  function updateStatusUI() {
    creatorPanel.classList.toggle("is-locked", isLocked);
    if (!lockStatusBadge || !cycleToggleBtn) return;

    if (isLocked) {
      lockStatusBadge.textContent = "Locked";
      cycleToggleBtn.textContent = "Resume Cycle";
    } else if (autoCycleActive) {
      lockStatusBadge.textContent = "Lap Cycle · 3s";
      cycleToggleBtn.textContent = "Lock Panel";
    } else {
      lockStatusBadge.textContent = "Starts in 7s";
      cycleToggleBtn.textContent = "Lock Now";
    }
  }

  function lockOnCreator(creator, reason = "Locked") {
    isLocked = true;
    clearTimeout(startDelayTimer);
    clearInterval(cycleIntervalTimer);
    clearTimeout(hoverLockTimer);
    renderCreatorPanel(creator, true);
    updateStatusUI();
    if (reason && lockStatusBadge) {
      lockStatusBadge.textContent = reason;
    }
  }

  function resumeCycleFromNow() {
    isLocked = false;
    autoCycleActive = true;
    clearTimeout(startDelayTimer);
    clearInterval(cycleIntervalTimer);
    updateStatusUI();

    cycleIntervalTimer = setInterval(() => {
      if (isLocked) return;
      const nextPerson = nextFromLap(currentCreator?.id);
      renderCreatorPanel(nextPerson, false);
    }, 3000);
  }

  function renderCreatorPanel(creator, animateReveal = true) {
    if (!creator) return;
    currentCreator = creator;

    starLayer.querySelectorAll(".star-node--creator").forEach((btn) => {
      btn.classList.toggle("is-selected", btn.dataset.creatorId === creator.id);
    });
    creatorQuickBar?.querySelectorAll(".creator-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.creatorId === creator.id);
    });

    const avatarMarkup = creator.photo
      ? `<img src="${escapeHTML(creator.photo)}" alt="${escapeHTML(creator.name)}" />`
      : `<span class="avatar-question-mark" aria-label="No photo assigned">?</span>`;

    const extras = Array.isArray(creator.extraAccounts) ? creator.extraAccounts : [];
    const extraHTML = extras
      .map((acc) => {
        const label = escapeHTML(acc.label);
        const handle = escapeHTML(acc.handle);
        const linkMarkup = acc.url
          ? `<a href="${escapeHTML(acc.url)}" target="_blank" rel="noopener noreferrer">${handle}</a>`
          : handle;

        return `
          <div class="contact-row">
            <div class="contact-meta">
              ${getSocialIcon(acc.label)}
              <span class="contact-handle" title="${label}: ${handle}"><strong>${label}:</strong> ${linkMarkup}</span>
            </div>
            <button type="button" class="copy-icon-btn" data-copy="${handle}" aria-label="Copy ${label}">
              ${ICONS.copy}<span>Copy</span>
            </button>
          </div>
        `;
      })
      .join("");

    creatorPanelBody.innerHTML = `
      <div class="creator-profile-top">
        <div class="creator-avatar-frame">${avatarMarkup}</div>
        <div>
          <h3 class="creator-name">${escapeHTML(creator.name)}</h3>
          <p class="creator-role">${escapeHTML(creator.role)}</p>
        </div>
      </div>

      <div class="contact-list">
        <div class="contact-row">
          <div class="contact-meta">
            ${ICONS.email}
            <span class="contact-handle" title="${escapeHTML(creator.email)}">${escapeHTML(creator.email)}</span>
          </div>
          <button type="button" class="copy-icon-btn" data-copy="${escapeHTML(creator.email)}" aria-label="Copy Email">
            ${ICONS.copy}<span>Copy</span>
          </button>
        </div>

        <div class="contact-row">
          <div class="contact-meta">
            ${ICONS.telegram}
            <span class="contact-handle" title="${escapeHTML(creator.telegram)}">${escapeHTML(creator.telegram)}</span>
          </div>
          <button type="button" class="copy-icon-btn" data-copy="${escapeHTML(creator.telegram)}" aria-label="Copy Telegram">
            ${ICONS.copy}<span>Copy</span>
          </button>
        </div>

        ${extraHTML}
      </div>
    `;

    if (animateReveal) {
      creatorPanel.classList.remove("is-revealed");
      void creatorPanel.offsetWidth;
      creatorPanel.classList.add("is-revealed");
    }

    creatorPanelBody.querySelectorAll(".copy-icon-btn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const val = btn.getAttribute("data-copy") || "";
        try {
          await navigator.clipboard.writeText(val);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = val;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        const labelSpan = btn.querySelector("span");
        const prev = labelSpan ? labelSpan.textContent : "Copy";
        if (labelSpan) labelSpan.textContent = "Copied!";
        setTimeout(() => {
          if (labelSpan) labelSpan.textContent = prev;
        }, 1200);
      });
    });
  }

  function showAmbientTooltip(star, buttonEl) {
    if (!ambientTooltip) return;
    ambientTooltip.innerHTML = `
      <div class="ambient-tooltip__title">${escapeHTML(star.starName)}</div>
      <div class="ambient-tooltip__desc">${escapeHTML(star.desc)}</div>
    `;
    ambientTooltip.hidden = false;

    const stageRect = skyStage.getBoundingClientRect();
    const btnRect = buttonEl.getBoundingClientRect();
    const tipRect = ambientTooltip.getBoundingClientRect();

    const centerX = btnRect.left - stageRect.left + btnRect.width / 2;
    const clampedLeft = Math.max(
      tipRect.width / 2 + 8,
      Math.min(stageRect.width - tipRect.width / 2 - 8, centerX)
    );

    let top = btnRect.bottom - stageRect.top + 6;
    if (top + tipRect.height > stageRect.height - 8) {
      top = Math.max(8, btnRect.top - stageRect.top - tipRect.height - 6);
    }

    ambientTooltip.style.left = `${Math.round(clampedLeft)}px`;
    ambientTooltip.style.top = `${Math.round(top)}px`;
  }

  function hideAmbientTooltip() {
    if (ambientTooltip) {
      ambientTooltip.hidden = true;
    }
  }

  function revealPanelOnMobileIfNeeded() {
    if (window.innerWidth <= 920) {
      creatorPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function renderStarsAndQuickBar() {
    starLayer.innerHTML = "";
    if (creatorQuickBar) creatorQuickBar.innerHTML = "";

    roster.forEach((star) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = star.isCreator
        ? "star-node star-node--creator is-creator"
        : "star-node star-node--ambient";
      btn.style.left = `${star.x}%`;
      btn.style.top = `${star.y}%`;

      if (star.isCreator) {
        btn.dataset.creatorId = star.creator.id;
        btn.setAttribute("aria-label", `${star.creator.name} — ${star.creator.role}`);

        const core = document.createElement("span");
        core.className = "star-core";
        core.setAttribute("aria-hidden", "true");

        const label = document.createElement("span");
        label.className = "star-label";
        label.textContent = star.creator.name;

        btn.append(core, label);

        btn.addEventListener("mouseenter", () => {
          hideAmbientTooltip();
          if (!isLocked) {
            renderCreatorPanel(star.creator, true);
          }
          clearTimeout(hoverLockTimer);
          hoverLockTimer = setTimeout(() => {
            lockOnCreator(star.creator, "Locked (2s hover)");
          }, 3700);
        });

        btn.addEventListener("mouseleave", () => {
          clearTimeout(hoverLockTimer);
        });

        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          hideAmbientTooltip();
          lockOnCreator(star.creator, "Locked");
          revealPanelOnMobileIfNeeded();
        });

        if (creatorQuickBar) {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "creator-chip";
          chip.dataset.creatorId = star.creator.id;
          chip.textContent = star.creator.name;
          chip.addEventListener("click", () => {
            lockOnCreator(star.creator, "Locked");
            revealPanelOnMobileIfNeeded();
          });
          creatorQuickBar.appendChild(chip);
        }
      } else {
        btn.setAttribute("aria-label", star.starName);
        const core = document.createElement("span");
        core.className = "star-core";
        core.setAttribute("aria-hidden", "true");
        btn.appendChild(core);

        btn.addEventListener("mouseenter", () => showAmbientTooltip(star, btn));
        btn.addEventListener("mouseleave", hideAmbientTooltip);
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (ambientTooltip && !ambientTooltip.hidden && ambientTooltip.dataset.starId === star.id) {
            hideAmbientTooltip();
          } else if (ambientTooltip) {
            ambientTooltip.dataset.starId = star.id;
            showAmbientTooltip(star, btn);
          }
        });
      }

      starLayer.appendChild(btn);
    });
  }

  creatorPanel.addEventListener("click", () => {
    if (!isLocked && currentCreator) {
      lockOnCreator(currentCreator, "Locked on click");
    }
  });

  cycleToggleBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isLocked) {
      resumeCycleFromNow();
    } else if (currentCreator) {
      lockOnCreator(currentCreator, "Locked");
    }
  });

  document.addEventListener("click", (e) => {
    if (!skyStage.contains(e.target)) {
      hideAmbientTooltip();
    }
  });

  // Twinkling stars + moving satellites, asteroids, meteors & comets
  const ctx = canvas.getContext("2d");
  let bgStars = [];
  const skyObjects = [];
  let nextMeteorAt = 0;
  let nextCometAt = 0;

  function createSatellite(w, h) {
    const fromLeft = Math.random() < 0.5;
    return {
      kind: "satellite",
      x: fromLeft ? -20 : w + 20,
      y: h * (0.14 + Math.random() * 0.45),
      vx: (fromLeft ? 1 : -1) * (0.48 + Math.random() * 0.35),
      vy: (Math.random() - 0.4) * 0.14,
      phase: Math.random() * Math.PI * 2
    };
  }

  function createAsteroid(w, h) {
    const fromLeft = Math.random() < 0.5;
    return {
      kind: "asteroid",
      x: fromLeft ? -16 : w + 16,
      y: h * (0.12 + Math.random() * 0.78),
      vx: (fromLeft ? 1 : -1) * (0.18 + Math.random() * 0.22),
      vy: (Math.random() - 0.5) * 0.12,
      r: 1.5 + Math.random() * 1.6,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03
    };
  }

  function createMeteor(w, h) {
    const startX = w * (0.15 + Math.random() * 0.75);
    const startY = h * (0.06 + Math.random() * 0.35);
    const speed = 6.8 + Math.random() * 3.4;
    const angle = Math.PI * (0.18 + Math.random() * 0.14);
    return {
      kind: "meteor",
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 30 + Math.random() * 24,
      life: 1,
      decay: 0.026 + Math.random() * 0.014
    };
  }

  function createComet(w, h) {
    const fromLeft = Math.random() < 0.65;
    return {
      kind: "comet",
      x: fromLeft ? -35 : w + 35,
      y: h * (0.14 + Math.random() * 0.45),
      vx: (fromLeft ? 1 : -1) * (0.78 + Math.random() * 0.4),
      vy: 0.22 + Math.random() * 0.2,
      tailLen: 50 + Math.random() * 26
    };
  }

  function initSkyObjects(w, h) {
    skyObjects.length = 0;
    skyObjects.push(createSatellite(w, h));
    skyObjects.push(createAsteroid(w, h));
    skyObjects.push(createAsteroid(w, h));

    const now = performance.now();
    nextMeteorAt = now + 2200 + Math.random() * 3000;
    nextCometAt = now + 5500 + Math.random() * 5500;
  }

  function updateAndDrawSkyObjects(w, h, now) {
    if (now >= nextMeteorAt) {
      skyObjects.push(createMeteor(w, h));
      nextMeteorAt = now + 4200 + Math.random() * 5000;
    }

    if (now >= nextCometAt) {
      if (!skyObjects.some((o) => o.kind === "comet")) {
        skyObjects.push(createComet(w, h));
      }
      nextCometAt = now + 10000 + Math.random() * 8000;
    }

    for (let i = skyObjects.length - 1; i >= 0; i -= 1) {
      const obj = skyObjects[i];
      obj.x += obj.vx;
      obj.y += obj.vy;

      if (obj.kind === "satellite") {
        obj.phase += 0.09;
        const blink = 0.45 + 0.55 * Math.abs(Math.sin(obj.phase));
        ctx.fillStyle = `rgba(254, 240, 138, ${blink.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(obj.x, obj.y, 1.9, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(186, 230, 253, ${(blink * 0.65).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(obj.x - 4.5, obj.y);
        ctx.lineTo(obj.x + 4.5, obj.y);
        ctx.stroke();

        if (obj.x < -45 || obj.x > w + 45 || obj.y < -45 || obj.y > h + 45) {
          skyObjects[i] = createSatellite(w, h);
        }
      } else if (obj.kind === "asteroid") {
        obj.angle += obj.spin;
        ctx.save();
        ctx.translate(obj.x, obj.y);
        ctx.rotate(obj.angle);
        ctx.fillStyle = "rgba(186, 200, 224, 0.58)";
        ctx.beginPath();
        ctx.ellipse(0, 0, obj.r * 1.3, obj.r * 0.85, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (obj.x < -35 || obj.x > w + 35 || obj.y < -35 || obj.y > h + 35) {
          skyObjects[i] = createAsteroid(w, h);
        }
      } else if (obj.kind === "meteor") {
        obj.life -= obj.decay;
        if (obj.life <= 0) {
          skyObjects.splice(i, 1);
          continue;
        }
        const mag = Math.hypot(obj.vx, obj.vy) || 1;
        const tx = obj.x - (obj.vx / mag) * obj.len;
        const ty = obj.y - (obj.vy / mag) * obj.len;
        const grad = ctx.createLinearGradient(obj.x, obj.y, tx, ty);
        grad.addColorStop(0, `rgba(254, 249, 195, ${obj.life.toFixed(3)})`);
        grad.addColorStop(1, "rgba(125, 211, 252, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(obj.x, obj.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      } else if (obj.kind === "comet") {
        const mag = Math.hypot(obj.vx, obj.vy) || 1;
        const tx = obj.x - (obj.vx / mag) * obj.tailLen;
        const ty = obj.y - (obj.vy / mag) * obj.tailLen;
        const grad = ctx.createLinearGradient(obj.x, obj.y, tx, ty);
        grad.addColorStop(0, "rgba(253, 230, 138, 0.65)");
        grad.addColorStop(0.5, "rgba(125, 211, 252, 0.25)");
        grad.addColorStop(1, "rgba(125, 211, 252, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 3.4;
        ctx.beginPath();
        ctx.moveTo(obj.x, obj.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
        ctx.beginPath();
        ctx.arc(obj.x, obj.y, 2.3, 0, Math.PI * 2);
        ctx.fill();

        if (obj.x < -100 || obj.x > w + 100 || obj.y > h + 100) {
          skyObjects.splice(i, 1);
        }
      }
    }
  }

  function resizeCanvas() {
    const rect = skyStage.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.floor((rect.width * rect.height) / 4200);
    bgStars = Array.from({ length: count }, () => ({
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
      r: Math.random() * 1.15 + 0.25,
      alpha: Math.random() * 0.72 + 0.16,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.022 + 0.008,
      golden: Math.random() < 0.24
    }));

    initSkyObjects(rect.width, rect.height);
  }

  function animateSky(now = performance.now()) {
    const rect = skyStage.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);

    bgStars.forEach((s) => {
      s.phase += s.speed;
      const a = s.alpha * (0.65 + 0.35 * Math.sin(s.phase));
      ctx.fillStyle = s.golden
        ? `rgba(253, 230, 138, ${a.toFixed(3)})`
        : `rgba(224, 242, 254, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    updateAndDrawSkyObjects(rect.width, rect.height, now);
    requestAnimationFrame(animateSky);
  }

  window.addEventListener("resize", () => {
    resizeCanvas();
    hideAmbientTooltip();
  });

  renderStarsAndQuickBar();
  renderCreatorPanel(currentCreator, false);
  updateStatusUI();
  resizeCanvas();
  requestAnimationFrame(animateSky);

  startDelayTimer = setTimeout(() => {
    if (!isLocked) {
      resumeCycleFromNow();
    }
  }, 7000);
})();