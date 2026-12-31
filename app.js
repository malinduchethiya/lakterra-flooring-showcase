/* ==========================================================================
   LAKTERRA — Interactive Architectural Flooring UI Flows + GSAP Motion
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     0. TRANSPARENT HEADER SCROLL STATE
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const showcaseHud = document.querySelector(".showcase-hud");
  const syncHeaderState = () => {
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 36);
    }
    if (showcaseHud) {
      showcaseHud.classList.toggle("is-visible", window.scrollY > 240);
    }
  };
  window.addEventListener("scroll", syncHeaderState, { passive: true });
  syncHeaderState();

  /* ------------------------------------------------------------------------
     0.5 HERO INTERACTIVE MATERIAL SWATCH INSPECTOR
     ------------------------------------------------------------------------ */
  const heroMaterials = {
    terrazzo: {
      name: "Monolith White Terrazzo",
      grade: "ECO-SEAL A+",
      thickness: "14 mm Cast",
      acoustic: "-21 dB · R10",
      joint: "Seamless"
    },
    kumbuk: {
      name: "Ceylon Kumbuk Chevron",
      grade: "FSC LANKA",
      thickness: "18 mm Solid",
      acoustic: "-26 dB · Warm",
      joint: "0.4 mm Laser"
    },
    coastal: {
      name: "Coastal Architectural Slab",
      grade: "WET R11",
      thickness: "20 mm Slab",
      acoustic: "Salt-Shield",
      joint: "1.2 mm Micro"
    }
  };

  const swatchBtns = document.querySelectorAll(".swatch-btn");
  swatchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = heroMaterials[btn.dataset.heroMat];
      if (!m) return;
      swatchBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      document.getElementById("heroActiveSpec").textContent = m.name;
      document.getElementById("heroActiveGrade").textContent = m.grade;
      document.getElementById("heroSpecThickness").textContent = m.thickness;
      document.getElementById("heroSpecAcoustic").textContent = m.acoustic;
      document.getElementById("heroSpecJoint").textContent = m.joint;
      if (window.gsap) {
        gsap.fromTo(
          ".dock-specs-grid",
          { y: 6, opacity: 0.5 },
          { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" }
        );
      }
    });
  });

  /* ------------------------------------------------------------------------
     1. INTERACTIVE COLOMBO 07 VILLA BLUEPRINT SELECTOR (NO PRICES)
     ------------------------------------------------------------------------ */
  const roomData = {
    living: {
      badge: "ZONE 01 · LIVING PAVILION",
      title: "Monolith White Micro-Terrazzo",
      eco: "ECO-SEAL A+",
      desc: "Seamless cast-in-place white mineral terrazzo with pale cobalt quartz aggregate. Reflects tropical heat to keep Colombo living pavilions up to 4°C cooler naturally.",
      area: 920,
      thickness: "14 mm Cast Monolith",
      acoustic: "-21 dB · R10 Matte",
      timeline: "4–5 Days · Turnkey",
      img: "assets/material-terrazzo.jpg"
    },
    master: {
      badge: "ZONE 02 · MASTER SUITE",
      title: "Ceylon Kumbuk 45° Chevron",
      eco: "FSC LANKA",
      desc: "Kiln-stabilized Sri Lankan Kumbuk hardwood milled to 0.4mm precision joints over an acoustic cork underlayment. Warm underfoot with monsoon humidity stabilization.",
      area: 540,
      thickness: "18 mm Solid Timber",
      acoustic: "-26 dB · Warm Matte",
      timeline: "3 Days · Turnkey",
      img: "assets/material-kumbuk.jpg"
    },
    courtyard: {
      badge: "ZONE 03 · INFINITY COURTYARD",
      title: "Monsoon-Grip Architectural Slab",
      eco: "ANTI-SLIP R11",
      desc: "High-density outdoor architectural stone engineered for barefoot pool decks in Colombo and Galle. Zero algae porosity with rapid monsoon drainage channels.",
      area: 680,
      thickness: "20 mm Outdoor Slab",
      acoustic: "Wet R11 · UV Shield",
      timeline: "3–4 Days · Turnkey",
      img: "assets/hero-villa.jpg"
    },
    gallery: {
      badge: "ZONE 04 · SKY GALLERY",
      title: "Bespoke Terrazzo + Timber Inlay",
      eco: "ZERO-VOC",
      desc: "Architectural transition plane uniting white micro-terrazzo slabs with precision brass and Ceylon Kumbuk linear inlays for luxury penthouse foyers.",
      area: 410,
      thickness: "16 mm Hybrid Plane",
      acoustic: "-22 dB · Satin Seal",
      timeline: "2–3 Days · Turnkey",
      img: "assets/showroom-colombo.jpg"
    }
  };

  let activeRoomKey = "living";
  const bpZones = document.querySelectorAll(".bp-zone");
  const roomTabs = document.querySelectorAll(".room-tab");
  const roomPreviewImg = document.getElementById("roomPreviewImg");
  const detailImgWrap = document.querySelector(".detail-image-cut");
  const roomDetailBody = document.querySelector(".detail-body");

  function selectRoom(roomKey) {
    const data = roomData[roomKey];
    if (!data) return;
    activeRoomKey = roomKey;

    bpZones.forEach((z) => z.classList.toggle("is-active", z.dataset.room === roomKey));
    roomTabs.forEach((t) => t.classList.toggle("is-active", t.dataset.room === roomKey));

    detailImgWrap.classList.add("is-swapping");
    setTimeout(() => {
      roomPreviewImg.src = data.img;
      roomPreviewImg.alt = data.title;
      document.getElementById("roomZoneBadge").textContent = data.badge;
      document.getElementById("roomMaterialTitle").textContent = data.title;
      document.getElementById("roomEcoRating").textContent = data.eco;
      document.getElementById("roomDescription").textContent = data.desc;
      document.getElementById("roomArea").textContent = `${data.area.toLocaleString()} sq.ft`;
      document.getElementById("roomThickness").textContent = data.thickness;
      document.getElementById("roomAcoustic").textContent = data.acoustic;
      document.getElementById("roomTimeline").textContent = data.timeline;
      detailImgWrap.classList.remove("is-swapping");

      if (window.gsap && roomDetailBody) {
        gsap.fromTo(
          roomDetailBody,
          { y: 12, opacity: 0.45 },
          { y: 0, opacity: 1, duration: 0.42, ease: "power2.out" }
        );
      }
    }, 140);
  }

  bpZones.forEach((zone) => {
    zone.addEventListener("click", () => selectRoom(zone.dataset.room));
    zone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectRoom(zone.dataset.room);
      }
    });
  });

  roomTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectRoom(tab.dataset.room));
  });

  /* ------------------------------------------------------------------------
     2. SURFACE X-RAY SPLIT-PLANE DRAG COMPARATOR
     ------------------------------------------------------------------------ */
  const xrayStage = document.getElementById("xrayStage");
  const xrayOverlay = document.getElementById("xrayOverlay");
  const xrayDivider = document.getElementById("xrayDivider");
  let isDraggingXray = false;

  function setXrayPosition(percent) {
    const clamped = Math.max(8, Math.min(92, percent));
    xrayOverlay.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    xrayDivider.style.left = `${clamped}%`;
    xrayDivider.setAttribute("aria-valuenow", Math.round(clamped));
  }

  function updateXrayFromPointer(clientX) {
    const rect = xrayStage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setXrayPosition(pct);
  }

  xrayStage.addEventListener("pointerdown", (e) => {
    isDraggingXray = true;
    xrayStage.setPointerCapture(e.pointerId);
    updateXrayFromPointer(e.clientX);
  });

  xrayStage.addEventListener("pointermove", (e) => {
    if (!isDraggingXray) return;
    updateXrayFromPointer(e.clientX);
  });

  xrayStage.addEventListener("pointerup", () => {
    isDraggingXray = false;
  });

  xrayDivider.addEventListener("keydown", (e) => {
    const current = Number(xrayDivider.getAttribute("aria-valuenow") || 52);
    if (e.key === "ArrowLeft") setXrayPosition(current - 4);
    if (e.key === "ArrowRight") setXrayPosition(current + 4);
  });

  /* ------------------------------------------------------------------------
     3. LIVE LAYING-PATTERN GEOMETRY MORPHER & ARCHITECTURAL SPEC PLANNER
     ------------------------------------------------------------------------ */
  const patternConfigs = {
    chevron: {
      title: "45° Precision Chevron",
      waste: 0.12,
      wasteLabel: "+12% Precision Trim"
    },
    herringbone: {
      title: "Interlocking Herringbone",
      waste: 0.10,
      wasteLabel: "+10% Precision Trim"
    },
    modular: {
      title: "Monolith Modular Slab",
      waste: 0.06,
      wasteLabel: "+6% Precision Trim"
    },
    linear: {
      title: "Architectural Linear Plank",
      waste: 0.08,
      wasteLabel: "+8% Precision Trim"
    }
  };

  let activePattern = "chevron";
  let activeMaterialSpec = "14 mm Cast · Matte Seal";
  let activeTierName = "Monolith Terrazzo";
  let currentArea = 1200;

  const patternViewport = document.getElementById("patternViewport");
  const patternBtns = document.querySelectorAll(".pattern-btn");
  const areaSlider = document.getElementById("areaSlider");
  const tierBtns = document.querySelectorAll(".tier-btn");

  function renderPatternSVG(patternKey) {
    let shapes = "";
    const blue = "#1F4388";
    const green = "#2B6E4E";
    const light = "#EAE6DC";
    const stroke = "#4B4943";

    if (patternKey === "chevron") {
      for (let col = 0; col < 6; col++) {
        const x = col * 100;
        const dir = col % 2 === 0 ? 1 : -1;
        for (let row = -1; row < 6; row++) {
          const y = row * 52;
          const fill = (row + col) % 5 === 0 ? green : (row + col) % 3 === 0 ? blue : light;
          const opacity = fill === light ? "1" : "0.18";
          const pts = dir === 1
            ? `${x},${y} ${x + 100},${y + 38} ${x + 100},${y + 82} ${x},${y + 44}`
            : `${x},${y + 38} ${x + 100},${y} ${x + 100},${y + 44} ${x},${y + 82}`;
          shapes += `<polygon class="gsap-tile" points="${pts}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="1.2" />`;
        }
      }
    } else if (patternKey === "herringbone") {
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 8; c++) {
          const x = c * 76 + (r % 2) * 38;
          const y = r * 48;
          const isAccent = (r + c) % 4 === 0;
          const fill = isAccent ? (c % 2 === 0 ? blue : green) : light;
          const opacity = isAccent ? "0.2" : "1";
          shapes += `<rect class="gsap-tile" x="${x}" y="${y}" width="72" height="28" transform="rotate(${c % 2 === 0 ? 45 : -45} ${x + 36} ${y + 14})" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="1.2" />`;
        }
      }
    } else if (patternKey === "modular") {
      const blocks = [
        [16, 16, 180, 120, light, 1],
        [204, 16, 110, 120, blue, 0.16],
        [322, 16, 160, 80, light, 1],
        [490, 16, 94, 160, green, 0.2],
        [16, 144, 110, 130, green, 0.18],
        [134, 144, 180, 130, light, 1],
        [322, 104, 160, 170, blue, 0.12],
        [490, 184, 94, 90, light, 1]
      ];
      blocks.forEach(([x, y, w, h, fill, op]) => {
        shapes += `<rect class="gsap-tile" x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="1.5" />`;
      });
    } else {
      for (let r = 0; r < 7; r++) {
        const offset = (r % 3) * 65 - 65;
        for (let c = 0; c < 4; c++) {
          const x = c * 180 + offset;
          const y = r * 42 + 4;
          const isAccent = (r + c) % 4 === 0;
          const fill = isAccent ? (r % 2 === 0 ? blue : green) : light;
          const op = isAccent ? "0.18" : "1";
          shapes += `<rect class="gsap-tile" x="${x}" y="${y}" width="174" height="36" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="1.2" />`;
        }
      }
    }

    patternViewport.innerHTML = `<svg viewBox="0 0 600 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${shapes}</svg>`;

    if (window.gsap) {
      gsap.fromTo(
        patternViewport.querySelectorAll(".gsap-tile"),
        { opacity: 0, scale: 0.94, transformOrigin: "center center" },
        { opacity: 1, scale: 1, duration: 0.4, stagger: 0.014, ease: "power2.out" }
      );
    }
  }

  function updatePlanner() {
    const pConf = patternConfigs[activePattern];
    const totalCoverage = Math.round(currentArea * (1 + pConf.waste));
    const days = Math.max(2, Math.ceil(currentArea / 220));

    document.getElementById("patternTitle").textContent = pConf.title;
    document.getElementById("patternWaste").textContent = pConf.wasteLabel;
    document.getElementById("areaValue").textContent = currentArea.toLocaleString("en-US");
    document.getElementById("calcCoverage").textContent = `${totalCoverage.toLocaleString("en-US")} sq.ft`;
    document.getElementById("calcMaterialProfile").textContent = activeMaterialSpec;
    document.getElementById("calcDays").textContent = `${days} Days`;

    document.getElementById("drawerConfigSummary").textContent =
      `${currentArea.toLocaleString("en-US")} sq.ft · ${activeTierName} · ${pConf.title}`;
    document.getElementById("drawerConfigMeta").textContent =
      `Est. ${days} Days · Bespoke Proposal on Site Scan`;
  }

  patternBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activePattern = btn.dataset.pattern;
      patternBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderPatternSVG(activePattern);
      updatePlanner();
    });
  });

  areaSlider.addEventListener("input", (e) => {
    currentArea = Number(e.target.value);
    updatePlanner();
  });

  tierBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMaterialSpec = btn.dataset.spec;
      activeTierName = btn.dataset.name;
      tierBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      updatePlanner();
    });
  });

  renderPatternSVG(activePattern);
  updatePlanner();

  /* ------------------------------------------------------------------------
     4. SRI LANKAN SHOWROOM LOCATION SWITCHER
     ------------------------------------------------------------------------ */
  const showroomInfo = {
    colombo: {
      coords: "6.9147° N, 79.8659° E · COLOMBO 07",
      title: "Ward Place Flagship Gallery",
      feature: "Features 48 full-height sliding monolith panels, private architect briefing lounge, and same-day Colombo laser site-scanning dispatch."
    },
    kandy: {
      coords: "7.2741° N, 80.6095° E · KANDY",
      title: "Peradeniya Timber Pavilion",
      feature: "Dedicated hill-country acoustic timber studio showcasing kiln-dried Ceylon Kumbuk, Burmese Teak, and mist-resistant mountain villa decks."
    },
    galle: {
      coords: "6.0267° N, 80.2170° E · GALLE FORT",
      title: "Southern Villa Surface Atelier",
      feature: "Coastal salt-air testing gallery tailored for southern boutique hotels, beachfront estates, and heritage Dutch-period restorations."
    }
  };

  const locCards = document.querySelectorAll(".location-card");
  const showroomOverlay = document.querySelector(".showroom-overlay-card");

  locCards.forEach((card) => {
    const activateCity = () => {
      const city = card.dataset.city;
      const info = showroomInfo[city];
      if (!info) return;
      locCards.forEach((c) => c.classList.toggle("is-active", c === card));
      document.getElementById("srCoords").textContent = info.coords;
      document.getElementById("srTitle").textContent = info.title;
      document.getElementById("srFeature").textContent = info.feature;

      if (window.gsap && showroomOverlay) {
        gsap.fromTo(
          showroomOverlay,
          { y: 14, opacity: 0.55 },
          { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }
        );
      }
    };
    card.addEventListener("click", activateCity);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateCity();
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. BUYER SHOWCASE INSPECTOR & SLIDE-OVER QUOTE DRAWER
     ------------------------------------------------------------------------ */
  const togglePinsBtn = document.getElementById("togglePinsBtn");
  togglePinsBtn.addEventListener("click", () => {
    const active = document.body.classList.toggle("inspect-mode");
    togglePinsBtn.classList.toggle("is-active", active);
    togglePinsBtn.textContent = active ? "Hide UI Features" : "Inspect UI Features";
  });

  const quoteDrawer = document.getElementById("quoteDrawer");
  const quoteBackdrop = document.getElementById("quoteBackdrop");
  const formSuccess = document.getElementById("formSuccess");

  function openQuoteDrawer(customSummary, customMeta) {
    if (customSummary) {
      document.getElementById("drawerConfigSummary").textContent = customSummary;
    }
    if (customMeta) {
      document.getElementById("drawerConfigMeta").textContent = customMeta;
    }
    formSuccess.hidden = true;
    quoteBackdrop.hidden = false;
    quoteDrawer.classList.add("is-open");
    quoteDrawer.setAttribute("aria-hidden", "false");
  }

  function closeQuoteDrawer() {
    quoteDrawer.classList.remove("is-open");
    quoteDrawer.setAttribute("aria-hidden", "true");
    quoteBackdrop.hidden = true;
  }

  document.getElementById("openQuoteBtn").addEventListener("click", () => openQuoteDrawer());
  document.getElementById("hudQuoteBtn").addEventListener("click", () => openQuoteDrawer());
  document.getElementById("lockEstimateBtn").addEventListener("click", () => openQuoteDrawer());
  document.getElementById("bookVisitBtn").addEventListener("click", () => openQuoteDrawer());
  document.getElementById("closeQuoteBtn").addEventListener("click", closeQuoteDrawer);
  quoteBackdrop.addEventListener("click", closeQuoteDrawer);

  document.getElementById("roomQuoteBtn").addEventListener("click", () => {
    const r = roomData[activeRoomKey];
    openQuoteDrawer(
      `${r.badge} · ${r.title} (${r.area} sq.ft)`,
      `${r.thickness} · ${r.timeline}`
    );
  });

  document.getElementById("quoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    formSuccess.hidden = false;
  });

  /* ------------------------------------------------------------------------
     6. GSAP + SCROLLTRIGGER GENTLE BRUTALISM ANIMATIONS
     ------------------------------------------------------------------------ */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // Expose verification flag for automated checks
    window.__LAKTERRA_GSAP_READY__ = true;

    // Hero Calm Entrance Timeline
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .from(".hero-bg-img", { scale: 1.07, duration: 1.4, ease: "power2.out" }, 0)
      .from(".hero-top-bar", { y: -14, opacity: 0, duration: 0.7 }, 0.1)
      .from(".hero-editorial > *", { y: 28, opacity: 0, duration: 0.85, stagger: 0.1 }, 0.15)
      .from(".hero-spec-dock", { y: 32, opacity: 0, duration: 0.9 }, 0.3)
      .from(".ledger-item", { y: 14, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.45);

    // Subtle Parallax on Full-Screen Hero Image while scrolling
    gsap.to(".hero-bg-img", {
      yPercent: 10,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // Section Header Reveals
    gsap.utils.toArray(".section-header-row").forEach((row) => {
      gsap.from(row, {
        y: 34,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: row,
          start: "top 86%",
          once: true
        }
      });
    });

    // Architectural Monolith Cards Stagger Reveals
    const cardGroups = [
      { trigger: ".blueprint-workspace", targets: ".blueprint-canvas-card, .blueprint-detail-card" },
      { trigger: ".xray-layout", targets: ".xray-stage, .compare-card" },
      { trigger: ".engine-grid", targets: ".pattern-console, .calculator-console" },
      { trigger: ".showroom-grid", targets: ".location-card, .showroom-cut-frame" }
    ];

    cardGroups.forEach(({ trigger, targets }) => {
      gsap.from(targets, {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger,
          start: "top 84%",
          once: true
        }
      });
    });

    // Animate Surface X-Ray Performance Bars on Scroll
    gsap.from(".spec-bars .bar-fill", {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 1.0,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".xray-specs-col",
        start: "top 85%",
        once: true
      }
    });
  }
});
