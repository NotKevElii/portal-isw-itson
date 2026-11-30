/* =========================================================
   js/paths.js — Ciudad Obregón UNE Transit Routes + Leaflet
   ========================================================= */

(function () {
  const UNE_BASE_GPS_URL =
    "https://movilidadytransporte.sonora.gob.mx/rutas/ubica-tu-camion";

  const I18N = {
    es: {
      pageTitle: "Rutas de transporte — Ingeniería en Software · ITSON",
      nav_isw: "ISW",
      nav_campus: "Campus",
      nav_paths: "Rutas",
      nav_bot: "Asistente virtual",
      nav_supports: "Apoyos",
      nav_plan: "Plan de estudios",

      eyebrow: "Movilidad Urbana · Ciudad Obregón",
      title: "Conoce como llegar al campus Nainari",
      lead:
        "Encuentra las rutas de transporte urbano que llegan ITSON Campus Náinari sin salir de tu hogar",
      carousel_hint:
        "Desliza horizontalmente para ver todas las líneas UNE o haz clic en el mapa para hallar la más cercana",

      live_connecting: "Conectando telemetría UNE...",
      live_active: "Telemetría UNE activa · Unidades en mapa",
      live_paused: "Capa de unidades en vivo oculta",

      btn_all: "Ver todas las rutas",
      btn_campus: "Centrar en Campus Náinari",
      btn_locate: "Mi ubicación",
      btn_live: "Unidades en vivo",
      map_click_tip:
        "Haz clic en cualquier punto del mapa para detectar la línea de camión más cercana",

      stat_freq: "Frecuencia",
      stat_hours: "Horario",
      stat_walk: "Caminata a Ed. 1800",
      card_cta: "Ver en mapa →",
      card_selected: "Ruta activa ✓",
      card_gps: (lineLabel) => `GPS UNE · ${lineLabel} ↗`,

      gps_note:
        "Consulta la ubicación satelital oficial de las unidades en tiempo real a través del portal UNE Sonora:",
      btn_une_gps: "Rastrear camión en GPS en tiempo real (UNE) ↗",
      btn_une_gps_line: (lineLabel) =>
        `Rastrear ${lineLabel} en GPS en tiempo real (UNE) ↗`,

      all_title: "Todas las rutas hacia Campus Náinari",
      all_desc:
        "Visualizando simultáneamente las líneas del sistema urbano UNE con parada en Unidad Náinari / Edificio 1800. Haz clic en tu calle o colonia en el mapa para detectar la línea más cercana.",
      all_freq: "10–18 min",
      all_hours: "05:30 – 22:00",
      all_walk: "2–4 min",

      nearest_title: "Ruta más cercana a tu punto seleccionado",
      nearest_msg: (lineLabel, meters) =>
        `La opción más cercana es <strong>${lineLabel}</strong> (a aprox. <strong>${meters} m</strong> caminando desde el punto donde hiciste clic).`,
      nearest_popup: (lineLabel, meters) =>
        `<strong>Ruta más cercana: ${lineLabel}</strong><br>A aprox. ${meters} m de este punto`,

      campus_pin: "ITSON Campus Náinari · Ed. 1800",
      user_pin: "Tu ubicación actual",
      geo_error: "No se pudo obtener tu ubicación. Verifica los permisos del navegador.",

      foot_col1: "Explorar",
      foot_col2: "Contacto Obregón",
      foot_col3: "Otros Campus",
      foot_campus_obregon: "Campus Náinari · Edificio 1800",
      foot_campus_guaymas: "Campus Guaymas",
      foot_campus_navojoa: "Campus Navojoa",
      foot_copy: "© 2026 Instituto Tecnológico de Sonora · Ingeniería en Software"
    },
    en: {
      pageTitle: "Transit Routes — Software Engineering · ITSON",
      nav_isw: "ISW",
      nav_campus: "Campus",
      nav_paths: "Routes",
      nav_bot: "Virtual Assistant",
      nav_supports: "Financial Aid",
      nav_plan: "Curriculum",

      eyebrow: "Urban Mobility · Ciudad Obregón",
      title: "Conoce como llegar al campus Nainari",
      lead:
        "Encuentra las rutas de transporte urbano que llegan ITSON Campus Náinari sin salir de tu hogar",
      carousel_hint:
        "Swipe horizontally to browse all UNE bus lines or click anywhere on the map to find the nearest one",

      live_connecting: "Connecting UNE telemetry...",
      live_active: "UNE telemetry active · Buses on map",
      live_paused: "Live bus layer hidden",

      btn_all: "View all routes",
      btn_campus: "Center on Náinari Campus",
      btn_locate: "My location",
      btn_live: "Live buses",
      map_click_tip:
        "Click anywhere on the map to detect the closest bus line to that location",

      stat_freq: "Frequency",
      stat_hours: "Hours",
      stat_walk: "Walk to Bldg. 1800",
      card_cta: "Show on map →",
      card_selected: "Active route ✓",
      card_gps: (lineLabel) => `UNE GPS · ${lineLabel} ↗`,

      gps_note:
        "Track the official satellite location of buses in real time through the UNE Sonora portal:",
      btn_une_gps: "Track bus on real-time GPS (UNE) ↗",
      btn_une_gps_line: (lineLabel) =>
        `Track ${lineLabel} on real-time GPS (UNE) ↗`,

      all_title: "All routes to Náinari Campus",
      all_desc:
        "Simultaneously displaying UNE urban bus lines stopping at Náinari Unit / Building 1800. Click your street or neighborhood on the map to find the nearest line.",
      all_freq: "10–18 min",
      all_hours: "05:30 – 22:00",
      all_walk: "2–4 min",

      nearest_title: "Closest route to your selected point",
      nearest_msg: (lineLabel, meters) =>
        `The closest option is <strong>${lineLabel}</strong> (approx. <strong>${meters} m</strong> walk from the point you clicked).`,
      nearest_popup: (lineLabel, meters) =>
        `<strong>Closest route: ${lineLabel}</strong><br>Approx. ${meters} m from this point`,

      campus_pin: "ITSON Náinari Campus · Bldg. 1800",
      user_pin: "Your current location",
      geo_error: "Unable to retrieve your location. Please check browser permissions.",

      foot_col1: "Explore",
      foot_col2: "Obregón Contact",
      foot_col3: "Other Campuses",
      foot_campus_obregon: "Náinari Campus · Building 1800",
      foot_campus_guaymas: "Guaymas Campus",
      foot_campus_navojoa: "Navojoa Campus",
      foot_copy: "© 2026 Instituto Tecnológico de Sonora · Software Engineering"
    }
  };

  const FALLBACK_ROUTES = [
    {
      id: "l1",
      code: "Linea 1",
      name: { es: "Linea 1 · Náinari — Centro", en: "Line 1 · Náinari — Downtown" },
      color: "#1f6fe5",
      freq: "10–12 min",
      hours: "05:30 – 22:00",
      walk: "2 min",
      desc: {
        es: "Conecta la Zona Centro, Mercado Municipal y corredor Calle Náinari directamente con el acceso Kino de ITSON.",
        en: "Connects Downtown, Municipal Market, and Calle Náinari corridor directly to ITSON's Kino entrance."
      },
      coords: [
        [27.4828, -109.9304],
        [27.4865, -109.9412],
        [27.4902, -109.9548],
        [27.4936, -109.9708]
      ]
    },
    {
      id: "l3",
      code: "Linea 3",
      name: { es: "Linea 3 · Morelos — Náinari", en: "Line 3 · Morelos — Náinari" },
      color: "#e11d48",
      freq: "12–14 min",
      hours: "05:30 – 21:45",
      walk: "2 min",
      desc: {
        es: "Conecta el sector norte y Morelos con el corredor Náinari y Unidad Náinari ITSON.",
        en: "Connects the north sector and Morelos with the Náinari corridor and ITSON Náinari Unit."
      },
      coords: [
        [27.5065, -109.9445],
        [27.4995, -109.9535],
        [27.4955, -109.9635],
        [27.4936, -109.9708]
      ]
    },
    {
      id: "l4",
      code: "Linea 4",
      name: { es: "Linea 4 · Villa ITSON — Kino", en: "Line 4 · Villa ITSON — Kino" },
      color: "#0ea5e9",
      freq: "12–15 min",
      hours: "05:45 – 21:45",
      walk: "2 min",
      desc: {
        es: "Ruta directa desde Villa ITSON y colonias del norte hacia Unidad Náinari por Calle Kino.",
        en: "Direct route from Villa ITSON and northern neighborhoods to Náinari Unit via Calle Kino."
      },
      coords: [
        [27.5105, -109.9635],
        [27.5032, -109.9682],
        [27.4974, -109.9712],
        [27.4936, -109.9708]
      ]
    },
    {
      id: "l7",
      code: "Linea 7",
      name: { es: "Linea 7 · Las Haciendas — Náinari", en: "Line 7 · Las Haciendas — Náinari" },
      color: "#10b981",
      freq: "12–16 min",
      hours: "05:40 – 21:30",
      walk: "3 min",
      desc: {
        es: "Enlaza el sector oriente y Las Haciendas con Ave. Antonio Caso y la entrada principal del campus.",
        en: "Links the east sector and Las Haciendas with Ave. Antonio Caso and the main campus entrance."
      },
      coords: [
        [27.4742, -109.9185],
        [27.4815, -109.9380],
        [27.4888, -109.9585],
        [27.4918, -109.9692]
      ]
    },
    {
      id: "l10",
      code: "Linea 10",
      name: { es: "Linea 10 · Sur — Antonio Caso", en: "Line 10 · South — Antonio Caso" },
      color: "#f59e0b",
      freq: "15 min",
      hours: "06:00 – 21:30",
      walk: "3 min",
      desc: {
        es: "Cubre colonias del sur y Central Camionera hasta Ave. Antonio Caso frente a ITSON Náinari.",
        en: "Covers southern neighborhoods and the Bus Terminal up to Ave. Antonio Caso in front of ITSON Náinari."
      },
      coords: [
        [27.4710, -109.9465],
        [27.4795, -109.9562],
        [27.4872, -109.9648],
        [27.4918, -109.9692]
      ]
    },
    {
      id: "l12",
      code: "Linea 12",
      name: { es: "Linea 12 · Poniente — Laguna", en: "Line 12 · West — Laguna" },
      color: "#8b5cf6",
      freq: "15–18 min",
      hours: "06:00 – 21:15",
      walk: "2 min",
      desc: {
        es: "Recorre el sector poniente y alrededores de la Laguna del Náinari dejando a pasos del Polideportivo y LV-1800.",
        en: "Runs across the west sector and Laguna del Náinari, dropping off steps from the Polideportivo and LV-1800."
      },
      coords: [
        [27.4960, -109.9880],
        [27.4952, -109.9805],
        [27.4944, -109.9745],
        [27.4936, -109.9708]
      ]
    }
  ];

  const RAW_ROUTES =
    Array.isArray(window.ROUTES_DATA) && window.ROUTES_DATA.length
      ? window.ROUTES_DATA
      : Array.isArray(window.ITSON_ROUTES) && window.ITSON_ROUTES.length
        ? window.ITSON_ROUTES
        : FALLBACK_ROUTES;

  const CAMPUS_COORDS = [27.4936, -109.9708];
  let currentLang = localStorage.getItem("lang") === "en" ? "en" : "es";
  let selectedRouteId = null;
  let showLiveLayer = true;
  let userLocationMarker = null;
  let clickedOriginMarker = null;
  let clickedConnectorLine = null;
  let nearestInfo = null;

  /* Extract line token (e.g. "1", "3", "10A") */
  function extractLineCode(route) {
    const raw = String(route.code || route.shortName || route.id || "").trim();
    const match = raw.match(/^l(?:[ií]nea|ine)?\s*(\d+[a-z]?)$/i);
    if (match) return match[1].toUpperCase();
    const numMatch = raw.match(/(\d+[a-z]?)/i);
    return numMatch ? numMatch[1].toUpperCase() : "";
  }

  /* Format "L1" / "l3" / "Linea 3" consistently as "Linea 3" (ES) or "Line 3" (EN) */
  function formatLineLabel(route, lang) {
    const num = extractLineCode(route);
    if (num) {
      return lang === "en" ? `Line ${num}` : `Linea ${num}`;
    }
    const raw = String(route.code || route.shortName || route.id || "").trim();
    return raw || (lang === "en" ? "UNE Line" : "Linea UNE");
  }

  function pickText(field, lang) {
    if (!field) return "";
    let text = typeof field === "string" ? field : field[lang] || field.es || field.en || "";
    text = text.replace(/\bL(\d+[A-Za-z]?)\b/g, (_, num) =>
      lang === "en" ? `Line ${num.toUpperCase()}` : `Linea ${num.toUpperCase()}`
    );
    return text;
  }

  /* Build official UNE Sonora real-time GPS URL tailored to Cajeme and the selected line */
  function getRouteGpsUrl(route) {
    if (!route) return `${UNE_BASE_GPS_URL}?municipio=Cajeme`;
    if (route.gpsUrl && route.gpsUrl.includes("movilidadytransporte.sonora.gob.mx")) {
      return route.gpsUrl;
    }
    if (route.uneUrl && route.uneUrl.includes("movilidadytransporte.sonora.gob.mx")) {
      return route.uneUrl;
    }
    const lineNum = extractLineCode(route);
    if (!lineNum) return `${UNE_BASE_GPS_URL}?municipio=Cajeme`;
    const slug = `linea-${lineNum.toLowerCase()}`;
    const lineQuery = encodeURIComponent(`Linea ${lineNum}`);
    return `${UNE_BASE_GPS_URL}?municipio=Cajeme&ruta=${lineQuery}#${slug}`;
  }

  /* =========================================================
     LEAFLET MAP INITIALIZATION (OpenStreetMap — Sin API Key)
     ========================================================= */
  const mapEl = document.getElementById("map");
  if (!mapEl || typeof L === "undefined") return;

  const map = L.map("map", {
    center: CAMPUS_COORDS,
    zoom: 14,
    zoomControl: true
  });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19
  }).addTo(map);

  const campusIcon = L.divIcon({
    className: "",
    html: `<div class="itson-campus-pin" id="campusPinLabel">${I18N[currentLang].campus_pin}</div>`,
    iconSize: [196, 28],
    iconAnchor: [98, 14]
  });

  const campusMarker = L.marker(CAMPUS_COORDS, { icon: campusIcon }).addTo(map);

  const polylinesById = {};
  const allLayersGroup = L.featureGroup().addTo(map);

  RAW_ROUTES.forEach((r, idx) => {
    const id = r.id || `route_${idx}`;
    r._normId = id;
    const coords = r.coords || r.path || r.coordinates || [];
    if (!coords.length) return;

    const line = L.polyline(coords, {
      color: r.color || "#1f6fe5",
      weight: 5,
      opacity: 0.85,
      lineJoin: "round"
    });

    line.on("click", (e) => {
      L.DomEvent.stopPropagation(e);
      clearClickedPoint();
      selectRoute(id, true, true);
    });

    line.addTo(allLayersGroup);
    polylinesById[id] = line;
  });

  if (allLayersGroup.getLayers().length > 0) {
    map.fitBounds(allLayersGroup.getBounds(), { padding: [36, 36] });
  }

  /* =========================================================
     NEAREST ROUTE DETECTION ON MAP CLICK
     ========================================================= */
  function closestPointOnSegment(pLatLng, aLatLng, bLatLng) {
    const p = map.latLngToLayerPoint(pLatLng);
    const a = map.latLngToLayerPoint(aLatLng);
    const b = map.latLngToLayerPoint(bLatLng);
    const closestPt = L.LineUtil.closestPointOnSegment(p, a, b);
    const closestLatLng = map.layerPointToLatLng(closestPt);
    const distMeters = pLatLng.distanceTo(closestLatLng);
    return { latlng: closestLatLng, distMeters };
  }

  function findNearestRoute(clickedLatLng) {
    let bestRoute = null;
    let bestPoint = null;
    let minMeters = Infinity;

    RAW_ROUTES.forEach((r) => {
      const coords = r.coords || r.path || r.coordinates || [];
      if (coords.length < 2) return;

      for (let i = 0; i < coords.length - 1; i++) {
        const a = L.latLng(coords[i][0], coords[i][1]);
        const b = L.latLng(coords[i + 1][0], coords[i + 1][1]);
        const res = closestPointOnSegment(clickedLatLng, a, b);
        if (res.distMeters < minMeters) {
          minMeters = res.distMeters;
          bestRoute = r;
          bestPoint = res.latlng;
        }
      }
    });

    return bestRoute
      ? {
          route: bestRoute,
          snapLatLng: bestPoint,
          meters: Math.max(10, Math.round(minMeters))
        }
      : null;
  }

  function clearClickedPoint() {
    nearestInfo = null;
    if (clickedOriginMarker) {
      map.removeLayer(clickedOriginMarker);
      clickedOriginMarker = null;
    }
    if (clickedConnectorLine) {
      map.removeLayer(clickedConnectorLine);
      clickedConnectorLine = null;
    }
  }

  function handleMapClickForNearest(latlng) {
    const result = findNearestRoute(latlng);
    if (!result) return;

    clearClickedPoint();
    nearestInfo = {
      latlng,
      snapLatLng: result.snapLatLng,
      routeId: result.route._normId,
      meters: result.meters
    };

    const originIcon = L.divIcon({
      className: "",
      html: `<div class="clicked-origin-pin"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9]
    });

    const lineLabel = formatLineLabel(result.route, currentLang);
    clickedOriginMarker = L.marker(latlng, { icon: originIcon })
      .addTo(map)
      .bindPopup(I18N[currentLang].nearest_popup(lineLabel, result.meters))
      .openPopup();

    clickedConnectorLine = L.polyline([latlng, result.snapLatLng], {
      color: "#f59e0b",
      weight: 4,
      dashArray: "7, 8",
      opacity: 0.95
    }).addTo(map);

    selectRoute(result.route._normId, true, false);
  }

  map.on("click", (e) => {
    handleMapClickForNearest(e.latlng);
  });

  /* =========================================================
     HORIZONTAL CAROUSEL RENDERING & AUTO-CENTERING
     ========================================================= */
  const cardsContainer = document.getElementById("cards");

  function centerCardInCarousel(cardEl) {
    if (!cardsContainer || !cardEl) return;
    const containerCenter = cardsContainer.clientWidth / 2;
    const cardCenter = cardEl.offsetLeft + cardEl.offsetWidth / 2;
    const targetScroll = Math.max(0, cardCenter - containerCenter);
    cardsContainer.scrollTo({
      left: targetScroll,
      behavior: "smooth"
    });
  }

  function renderCards() {
    if (!cardsContainer) return;
    const dict = I18N[currentLang];

    cardsContainer.innerHTML = RAW_ROUTES.map((r) => {
      const id = r._normId;
      const isSelected = selectedRouteId === id;
      const lineLabel = formatLineLabel(r, currentLang);
      const name = pickText(r.name, currentLang);
      const desc = pickText(r.desc || r.description, currentLang);
      const freq = r.freq || r.frequency || "12–15 min";
      const gpsHref = getRouteGpsUrl(r);

      return `
        <div
          role="button"
          tabindex="0"
          class="route-card${isSelected ? " is-selected" : ""}"
          data-route-id="${id}"
          style="--route-color: ${r.color || "#1f6fe5"}"
          aria-pressed="${isSelected}"
        >
          <div>
            <div class="rc-top">
              <span class="rc-badge">
                <span class="rc-swatch"></span>
                ${lineLabel}
              </span>
              <span class="rc-freq">${freq}</span>
            </div>
            <h3>${name}</h3>
            <p>${desc}</p>
          </div>
          <div class="rc-foot">
            <span>${isSelected ? dict.card_selected : dict.card_cta}</span>
            <a
              href="${gpsHref}"
              target="_blank"
              rel="noopener noreferrer"
              class="rc-gps-mini"
              data-gps-link="true"
            >${dict.card_gps(lineLabel)}</a>
          </div>
        </div>
      `;
    }).join("");

    cardsContainer.querySelectorAll(".route-card").forEach((card) => {
      const activate = () => {
        clearClickedPoint();
        selectRoute(card.getAttribute("data-route-id"), true, true);
      };
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-gps-link]")) return;
        activate();
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });

    if (selectedRouteId) {
      const activeCard = cardsContainer.querySelector(
        `.route-card[data-route-id="${selectedRouteId}"]`
      );
      if (activeCard) {
        requestAnimationFrame(() => centerCardInCarousel(activeCard));
      }
    }
  }

  function renderDetailPanel() {
    const dict = I18N[currentLang];
    const codeEl = document.getElementById("detailCode");
    const nameEl = document.getElementById("detailName");
    const descEl = document.getElementById("detailDesc");
    const freqEl = document.getElementById("detailFreq");
    const hoursEl = document.getElementById("detailHours");
    const walkEl = document.getElementById("detailWalk");
    const gpsLinkEl = document.getElementById("uneGpsLink");
    const nearestBox = document.getElementById("nearestCallout");
    const nearestTitle = document.getElementById("nearestCalloutTitle");
    const nearestText = document.getElementById("nearestCalloutText");

    if (nearestBox) {
      if (nearestInfo) {
        const nrRoute = RAW_ROUTES.find((r) => r._normId === nearestInfo.routeId);
        const nrLabel = nrRoute ? formatLineLabel(nrRoute, currentLang) : "";
        nearestBox.hidden = false;
        nearestTitle.textContent = dict.nearest_title;
        nearestText.innerHTML = dict.nearest_msg(nrLabel, nearestInfo.meters);
      } else {
        nearestBox.hidden = true;
      }
    }

    if (!selectedRouteId) {
      codeEl.textContent = "UNE · ITSON";
      codeEl.style.background = "rgba(31, 111, 229, 0.12)";
      codeEl.style.color = "var(--blue)";
      nameEl.textContent = dict.all_title;
      descEl.textContent = dict.all_desc;
      freqEl.textContent = dict.all_freq;
      hoursEl.textContent = dict.all_hours;
      walkEl.textContent = dict.all_walk;
      if (gpsLinkEl) {
        gpsLinkEl.href = getRouteGpsUrl(null);
        gpsLinkEl.textContent = dict.btn_une_gps;
      }
      return;
    }

    const route = RAW_ROUTES.find((r) => r._normId === selectedRouteId);
    if (!route) return;

    const rColor = route.color || "#1f6fe5";
    const lineLabel = formatLineLabel(route, currentLang);
    codeEl.textContent = lineLabel;
    codeEl.style.background = `${rColor}22`;
    codeEl.style.color = rColor;

    nameEl.textContent = pickText(route.name, currentLang);
    descEl.textContent = pickText(route.desc || route.description, currentLang);
    freqEl.textContent = route.freq || route.frequency || "12–15 min";
    hoursEl.textContent = route.hours || "05:30 – 22:00";
    walkEl.textContent = route.walk || "2–3 min";
    if (gpsLinkEl) {
      gpsLinkEl.href = getRouteGpsUrl(route);
      gpsLinkEl.textContent = dict.btn_une_gps_line(lineLabel);
    }
  }

  function selectRoute(routeId, shouldScrollCard = true, shouldFitBounds = true) {
    selectedRouteId = routeId;

    Object.keys(polylinesById).forEach((id) => {
      const line = polylinesById[id];
      if (!routeId) {
        line.setStyle({ opacity: 0.85, weight: 5 });
      } else if (id === routeId) {
        line.setStyle({ opacity: 1, weight: 7 });
        line.bringToFront();
      } else {
        line.setStyle({ opacity: 0.18, weight: 3 });
      }
    });

    if (shouldFitBounds) {
      if (routeId && polylinesById[routeId]) {
        map.fitBounds(polylinesById[routeId].getBounds(), { padding: [44, 44] });
      } else if (allLayersGroup.getLayers().length > 0) {
        map.fitBounds(allLayersGroup.getBounds(), { padding: [36, 36] });
      }
    }

    renderCards();
    renderDetailPanel();

    if (shouldScrollCard && routeId && cardsContainer) {
      const cardEl = cardsContainer.querySelector(`.route-card[data-route-id="${routeId}"]`);
      if (cardEl) centerCardInCarousel(cardEl);
    }

    if (window.UNELive && typeof window.UNELive.setFilter === "function") {
      window.UNELive.setFilter(routeId);
    }
  }

  /* =========================================================
     CAROUSEL PREV / NEXT & TOOLBAR CONTROLS
     ========================================================= */
  const prevBtn = document.getElementById("cardsPrevBtn");
  const nextBtn = document.getElementById("cardsNextBtn");

  if (prevBtn && cardsContainer) {
    prevBtn.addEventListener("click", () => {
      cardsContainer.scrollBy({ left: -288, behavior: "smooth" });
    });
  }

  if (nextBtn && cardsContainer) {
    nextBtn.addEventListener("click", () => {
      cardsContainer.scrollBy({ left: 288, behavior: "smooth" });
    });
  }

  document.getElementById("showAllBtn").addEventListener("click", () => {
    clearClickedPoint();
    selectRoute(null, false, true);
  });

  document.getElementById("fitCampusBtn").addEventListener("click", () => {
    map.setView(CAMPUS_COORDS, 16, { animate: true });
  });

  document.getElementById("locateBtn").addEventListener("click", () => {
    if (!navigator.geolocation) {
      alert(I18N[currentLang].geo_error);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const latlng = L.latLng(pos.coords.latitude, pos.coords.longitude);
        if (userLocationMarker) {
          userLocationMarker.setLatLng(latlng);
        } else {
          userLocationMarker = L.circleMarker(latlng, {
            radius: 8,
            color: "#ffffff",
            weight: 2.5,
            fillColor: "#10b981",
            fillOpacity: 1
          })
            .addTo(map)
            .bindPopup(I18N[currentLang].user_pin);
        }
        handleMapClickForNearest(latlng);
        map.setView(latlng, 15, { animate: true });
      },
      () => {
        alert(I18N[currentLang].geo_error);
      }
    );
  });

  const toggleLiveBtn = document.getElementById("toggleLiveBtn");
  const liveStatusText = document.getElementById("liveStatusText");
  const liveLayerGroup = L.layerGroup().addTo(map);

  if (window.UNELive && typeof window.UNELive.init === "function") {
    window.UNELive.init(map, RAW_ROUTES, {
      onStatusChange: (msg) => {
        if (liveStatusText && msg) liveStatusText.textContent = msg;
      }
    });
  } else {
    RAW_ROUTES.forEach((r) => {
      const coords = r.coords || r.path || r.coordinates || [];
      if (coords.length < 2) return;
      const mid = coords[Math.floor(coords.length / 2)];
      const label = formatLineLabel(r, currentLang);
      const busIcon = L.divIcon({
        className: "",
        html: `<div class="une-bus-marker" style="border-color:${r.color || "#38bdf8"}">${label}</div>`,
        iconSize: [68, 22],
        iconAnchor: [34, 11]
      });
      L.marker(mid, { icon: busIcon })
        .bindPopup(`<strong>${label}</strong><br>${pickText(r.name, currentLang)}`)
        .addTo(liveLayerGroup);
    });
    if (liveStatusText) {
      liveStatusText.textContent = I18N[currentLang].live_active;
    }
  }

  toggleLiveBtn.addEventListener("click", () => {
    showLiveLayer = !showLiveLayer;
    toggleLiveBtn.classList.toggle("is-active", showLiveLayer);

    if (window.UNELive && typeof window.UNELive.setVisible === "function") {
      window.UNELive.setVisible(showLiveLayer);
    } else if (showLiveLayer) {
      liveLayerGroup.addTo(map);
    } else {
      map.removeLayer(liveLayerGroup);
    }

    if (liveStatusText) {
      liveStatusText.textContent = showLiveLayer
        ? I18N[currentLang].live_active
        : I18N[currentLang].live_paused;
    }
  });

  /* =========================================================
     BILINGUAL SYNC WITH app.js
     ========================================================= */
  function applyPathsLanguage(lang) {
    currentLang = lang === "en" ? "en" : "es";
    const dict = I18N[currentLang];
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-paths-i18n]").forEach((el) => {
      const key = el.getAttribute("data-paths-i18n");
      if (dict[key] !== undefined && typeof dict[key] !== "function") {
        el.innerHTML = dict[key];
      }
    });

    const pinLabel = document.getElementById("campusPinLabel");
    if (pinLabel) {
      pinLabel.textContent = dict.campus_pin;
    } else {
      campusMarker.setIcon(
        L.divIcon({
          className: "",
          html: `<div class="itson-campus-pin" id="campusPinLabel">${dict.campus_pin}</div>`,
          iconSize: [196, 28],
          iconAnchor: [98, 14]
        })
      );
    }

    if (liveStatusText) {
      liveStatusText.textContent = showLiveLayer ? dict.live_active : dict.live_paused;
    }

    if (nearestInfo && clickedOriginMarker) {
      const nrRoute = RAW_ROUTES.find((r) => r._normId === nearestInfo.routeId);
      const nrLabel = nrRoute ? formatLineLabel(nrRoute, currentLang) : "";
      clickedOriginMarker.setPopupContent(dict.nearest_popup(nrLabel, nearestInfo.meters));
    }

    renderCards();
    renderDetailPanel();
  }

  window.addEventListener("itson:langchange", (e) => {
    if (e.detail && e.detail.lang) {
      applyPathsLanguage(e.detail.lang);
    }
  });

  applyPathsLanguage(currentLang);
  selectRoute(null, false, true);
})();