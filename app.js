/* ==========================================================================
   LAKTERRA — Interactive Architectural Flooring UI Flows
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const formatLKR = (amount) => `LKR ${Math.round(amount).toLocaleString("en-US")}`;

  /* ------------------------------------------------------------------------
     1. INTERACTIVE COLOMBO 07 VILLA BLUEPRINT SELECTOR
     ------------------------------------------------------------------------ */
  const roomData = {
    living: {
      badge: "ZONE 01 · LIVING PAVILION",
      title: "Monolith White Micro-Terrazzo",
      eco: "ECO-SEAL A+",
      desc: "Seamless cast-in-place white mineral terrazzo with pale cobalt quartz aggregate. Reflects tropical heat to keep Colombo living pavilions up to 4°C cooler naturally.",
      area: 920,
      rate: 1950,
      acoustic: "-21 dB · R10 Matte",
      img: "assets/material-terrazzo.jpg"
    },
    master: {
      badge: "ZONE 02 · MASTER SUITE",
      title: "Ceylon Kumbuk 45° Chevron",
      eco: "FSC LANKA",
      desc: "Kiln-stabilized Sri Lankan Kumbuk hardwood milled to 0.4mm precision joints over an acoustic cork underlayment. Warm underfoot with monsoon humidity stabilization.",
      area: 540,
      rate: 2450,
      acoustic: "-26 dB · Warm Matte",
      img: "assets/material-kumbuk.jpg"
    },
    courtyard: {
      badge: "ZONE 03 · INFINITY COURTYARD",
      title: "Monsoon-Grip Architectural Slab",
      eco: "ANTI-SLIP R11",
      desc: "High-density outdoor architectural stone engineered for barefoot pool decks in Colombo and Galle. Zero algae porosity with rapid monsoon drainage channels.",
      area: 680,
      rate: 1650,
      acoustic: "Wet R11 · UV Shield",
      img: "assets/hero-villa.jpg"
    },
    gallery: {
      badge: "ZONE 04 · SKY GALLERY",
      title: "Bespoke Terrazzo + Timber Inlay",
      eco: "ZERO-VOC",
      desc: "Architectural transition plane uniting white micro-terrazzo slabs with precision brass and Ceylon Kumbuk linear inlays for luxury penthouse foyers.",
      area: 410,
      rate: 2200,
      acoustic: "-22 dB · Satin Seal",
      img: "assets/showroom-colombo.jpg"
    }
  };

  let activeRoomKey = "living";
  const bpZones = document.querySelectorAll(".bp-zone");
  const roomTabs = document.querySelectorAll(".room-tab");
  const roomPreviewImg = document.getElementById("roomPreviewImg");
  const detailImgWrap = document.querySelector(".detail-image-cut");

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
      document.getElementById("roomRate").textContent = `${formatLKR(data.rate)} / sq.ft`;
      document.getElementById("roomAcoustic").textContent = data.acoustic;
      document.getElementById("roomTotal").textContent = formatLKR(data.area * data.rate);
      detailImgWrap.classList.remove("is-swapping");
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
     3. LIVE LAYING-PATTERN GEOMETRY MORPHER & LKR COST ENGINE
     ------------------------------------------------------------------------ */
  const patternConfigs = {
    chevron: {
      title: "45° Precision Chevron",
      waste: 0.12,
      wasteLabel: "+12% Allowance"
    },
    herringbone: {
      title: "Interlocking Herringbone",
      waste: 0.10,
      wasteLabel: "+10% Allowance"
    },
    modular: {
      title: "Monolith Modular Slab",
      waste: 0.06,
      wasteLabel: "+6% Allowance"
    },
    linear: {
      title: "Architectural Linear Plank",
      waste: 0.08,
      wasteLabel: "+8% Allowance"
    }
  };

  let activePattern = "chevron";
  let activeRate = 1950;
  let activeTierName = "Monolith Terrazzo";
  let currentArea = 1200;

  const patternViewport = document.getElementById("patternViewport");
  const patternBtns = document.querySelectorAll(".pattern-btn");
  const areaSlider = document.getElementById("areaSlider");
  const tierBtns = document.querySelectorAll(".tier-btn");

  function renderPatternSVG(patternKey) {
    let shapes = "";
    const blue = "#23499E";
    const green = "#2B7A54";
    const light = "#EAE8E1";
    const stroke = "#4B4F56";

    if (patternKey === "chevron") {
      let idx = 0;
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
          shapes += `<polygon class="tile-anim" style="animation-delay:${(idx++ % 12) * 20}ms" points="${pts}" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="1.3" />`;
        }
      }
    } else if (patternKey === "herringbone") {
      let idx = 0;
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 8; c++) {
          const x = c * 76 + (r % 2) * 38;
          const y = r * 48;
          const isAccent = (r + c) % 4 === 0;
          const fill = isAccent ? (c % 2 === 0 ? blue : green) : light;
          const opacity = isAccent ? "0.2" : "1";
          shapes += `<rect class="tile-anim" style="animation-delay:${(idx++ % 12) * 18}ms" x="${x}" y="${y}" width="72" height="28" transform="rotate(${c % 2 === 0 ? 45 : -45} ${x + 36} ${y + 14})" fill="${fill}" fill-opacity="${opacity}" stroke="${stroke}" stroke-width="1.3" />`;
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
      blocks.forEach(([x, y, w, h, fill, op], i) => {
        shapes += `<rect class="tile-anim" style="animation-delay:${i * 35}ms" x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="1.6" />`;
      });
    } else {
      let idx = 0;
      for (let r = 0; r < 7; r++) {
        const offset = (r % 3) * 65 - 65;
        for (let c = 0; c < 4; c++) {
          const x = c * 180 + offset;
          const y = r * 42 + 4;
          const isAccent = (r + c) % 4 === 0;
          const fill = isAccent ? (r % 2 === 0 ? blue : green) : light;
          const op = isAccent ? "0.18" : "1";
          shapes += `<rect class="tile-anim" style="animation-delay:${(idx++ % 10) * 20}ms" x="${x}" y="${y}" width="174" height="36" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="1.3" />`;
        }
      }
    }

    patternViewport.innerHTML = `<svg viewBox="0 0 600 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${shapes}</svg>`;
  }

  function updateEstimate() {
    const pConf = patternConfigs[activePattern];
    const effectiveSqft = currentArea * (1 + pConf.waste);
    const materialCost = effectiveSqft * activeRate;
    const installCost = currentArea * 320; // LKR 320/sq.ft laser prep + leaf-seal
    const grandTotal = materialCost + installCost;
    const days = Math.max(2, Math.ceil(currentArea / 220));

    document.getElementById("patternTitle").textContent = pConf.title;
    document.getElementById("patternWaste").textContent = pConf.wasteLabel;
    document.getElementById("areaValue").textContent = currentArea.toLocaleString("en-US");
    document.getElementById("calcMaterialCost").textContent = formatLKR(materialCost);
    document.getElementById("calcInstallCost").textContent = formatLKR(installCost);
    document.getElementById("calcGrandTotal").textContent = formatLKR(grandTotal);
    document.getElementById("calcDays").textContent = `${days} Days`;

    // Keep quote drawer summary synchronized
    document.getElementById("drawerConfigSummary").textContent =
      `${currentArea.toLocaleString("en-US")} sq.ft · ${activeTierName} · ${pConf.title}`;
    document.getElementById("drawerConfigPrice").textContent = `Est. ${formatLKR(grandTotal)}`;
  }

  patternBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activePattern = btn.dataset.pattern;
      patternBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderPatternSVG(activePattern);
      updateEstimate();
    });
  });

  areaSlider.addEventListener("input", (e) => {
    currentArea = Number(e.target.value);
    updateEstimate();
  });

  tierBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRate = Number(btn.dataset.rate);
      activeTierName = btn.dataset.name;
      tierBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      updateEstimate();
    });
  });

  // Initial render
  renderPatternSVG(activePattern);
  updateEstimate();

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
  locCards.forEach((card) => {
    const activateCity = () => {
      const city = card.dataset.city;
      const info = showroomInfo[city];
      if (!info) return;
      locCards.forEach((c) => c.classList.toggle("is-active", c === card));
      document.getElementById("srCoords").textContent = info.coords;
      document.getElementById("srTitle").textContent = info.title;
      document.getElementById("srFeature").textContent = info.feature;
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

  function openQuoteDrawer(customSummary, customPrice) {
    if (customSummary) {
      document.getElementById("drawerConfigSummary").textContent = customSummary;
    }
    if (customPrice) {
      document.getElementById("drawerConfigPrice").textContent = customPrice;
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
      `Est. ${formatLKR(r.area * r.rate)}`
    );
  });

  document.getElementById("quoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    formSuccess.hidden = false;
  });
});
