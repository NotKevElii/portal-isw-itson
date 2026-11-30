/* =========================================================
   js/app.js — ITSON ISW Portal Main Controller
   ========================================================= */

const STORAGE_LANG = "lang";
const STORAGE_THEME = "theme";

const HOME_I18N = {
  es: {
    pageTitle: "Ingeniería en Software — ITSON",
    nav_isw: "ISW",
    nav_campus: "Campus",
    nav_paths: "Rutas",
    nav_bot: "Asistente virtual",
    nav_supports: "Apoyos",
    nav_plan: "Plan de estudios",

    hero_kicker: "ITSON · Licenciatura",
    hero_title: "Ingeniería en <em>software</em>",
    hero_lead:
      "Diseña, construye y escala soluciones tecnológicas con arquitectura moderna, rigor técnico y enfoque en impacto real desde Sonora hacia el mundo.",
    hero_cta_plan: "Explorar plan de estudios",
    hero_cta_bot: "Hablar con PotroBot",
    hero_scroll_hint: "Desliza para recorrer el Edificio 1800",

    story_1_tag: "01 · Edificio 1800 · Campus Náinari",
    story_1_title: "Sede de Ingeniería en Software",
    story_1_desc:
      "Ubicado en el corazón académico de Unidad Náinari, el Edificio 1800 concentra las aulas interactivas y espacios de colaboración del departamento de Computación y Diseño.",
    story_2_tag: "02 · Planta Baja y Alta",
    story_2_title: "Laboratorios de Desarrollo y Pruebas",
    story_2_desc:
      "Equipados para programación, ingeniería de requisitos, bases de datos, desarrollo web/móvil y metodologías ágiles en equipo desde los primeros semestres.",
    story_3_tag: "03 · Atención Académica",
    story_3_title: "Cubículos y Tutoría Personalizada",
    story_3_desc:
      "Acceso directo a profesores investigadores, asesoría de proyectos integradores y coordinación académica en el Cubículo 31.",

    about_eyebrow: "Sobre la carrera",
    about_title: "Formación práctica para crear tecnología con propósito.",
    about_sub:
      "Un programa acreditado con enfoque en ingeniería aplicada, desarrollo colaborativo y vinculación directa con la industria.",
    about_p1:
      "La carrera de <strong>Ingeniería en Software (ISW)</strong> en el Instituto Tecnológico de Sonora prepara profesionales capaces de liderar el ciclo completo de vida del software: análisis de requerimientos, arquitectura empresarial, desarrollo web y móvil, aseguramiento de calidad (QA), ciberseguridad y despliegue en la nube.",
    about_p2:
      "Con un <strong>modelo educativo por competencias de 8 semestres</strong>, desde tus primeros bloques desarrollarás sistemas reales utilizando metodologías ágiles (Scrum/Kanban) en los laboratorios especializados del <strong>Edificio 1800 (Campus Náinari)</strong>, así como en nuestras unidades de <strong>Guaymas y Navojoa</strong>.",
    about_p3:
      "<strong>¿Vas a ingresar o ya eres estudiante?</strong> Si aún no conoces la carrera, aquí aprenderás a programar desde cero hasta dominar arquitecturas distribuidas. Si ya cursas ISW, cuentas con certificaciones de industria, estancias profesionales, proyectos integradores y vinculación directa con empresas tecnológicas regionales e internacionales.",
    stat_1_val: "8",
    stat_1_lbl: "Semestres · Modelo por competencias",
    stat_2_val: "3",
    stat_2_lbl: "Campus: Obregón, Guaymas y Navojoa",
    stat_3_val: "Ed. 1800",
    stat_3_lbl: "Laboratorios de cómputo y desarrollo",
    stat_4_val: "2027",
    stat_4_lbl: "Convocatoria de admisión abierta",

    pillar_1_tag: "Para aspirantes",
    pillar_1_title: "No necesitas experiencia previa",
    pillar_1_desc:
      "Inicias con fundamentos de lógica, algoritmos y programación estructurada, avanzando paso a paso hacia bases de datos, ingeniería de requisitos y desarrollo full-stack.",
    pillar_2_tag: "Infraestructura",
    pillar_2_title: "Laboratorios Edificio 1800",
    pillar_2_desc:
      "Acceso a salas de desarrollo ágil, redes, pruebas de software, innovación digital y cubículos de asesoría académica personalizada en Campus Náinari.",
    pillar_3_tag: "Campo laboral",
    pillar_3_title: "Alta empleabilidad global",
    pillar_3_desc:
      "Desempéñate como Ingeniero Full-Stack, Arquitecto Cloud, Líder Técnico (Tech Lead), Ingeniero DevOps, Especialista QA o fundador de tu propia startup tecnológica.",

    offers_eyebrow: "Te ofrecemos",
    offers_title: "Todo lo que necesitas para tu vida universitaria.",
    offers_sub:
      "Explora el campus, planea tus rutas de transporte, resuelve dudas con el asistente virtual y consulta becas o el plan de estudios.",

    card_campus_tag: "Recorrido",
    card_campus_title: "Campus Náinari",
    card_campus_desc:
      "Conoce las instalaciones, laboratorios de cómputo, áreas deportivas y espacios de estudio del campus.",
    card_campus_go: "Explorar campus →",

    card_paths_tag: "Movilidad",
    card_paths_title: "Rutas de transporte",
    card_paths_desc:
      "Consulta las líneas de transporte urbano en Ciudad Obregón, paradas cercanas y cómo llegar al campus.",
    card_paths_go: "Ver rutas →",

    card_bot_tag: "IA Universitaria",
    card_bot_title: "Asistente virtual",
    card_bot_desc:
      "Pregunta sobre admisión, costos, becas, horarios y servicios de ISW con respuestas inmediatas 24/7.",
    card_bot_go: "Abrir PotroBot →",

    card_supports_tag: "Financiamiento",
    card_supports_title: "Apoyos y becas",
    card_supports_desc:
      "Descubre becas institucionales, socioeconómicas, deportivas y convocatorias externas disponibles.",
    card_supports_go: "Consultar apoyos →",

    card_plan_tag: "Currícula",
    card_plan_title: "Plan de estudios",
    card_plan_desc:
      "Revisa la malla curricular completa semestre por semestre, créditos, materias y descarga el PDF oficial.",
    card_plan_go: "Ver plan ISW →",

    bot_badge: "Asistente Virtual Oficial · ISW",
    bot_title: "¿Tienes dudas sobre la carrera o el ingreso?",
    bot_desc:
      "PotroBot responde al instante sobre fechas de admisión, evaluación diagnóstica de ingreso, costos de inscripción, becas y vida estudiantil en ITSON.",
    bot_chip_1: "¿Cómo me inscribo?",
    bot_chip_2: "Plan de estudios",
    bot_chip_3: "Becas y apoyos",
    bot_chip_4: "Campus disponibles",
    bot_cta: "Iniciar conversación con PotroBot",
    bot_cta_full: "Abrir chat completo →",
    potro_hint: "¡Haz clic aquí para abrir el chat!",

    adm_eyebrow: "Admisión 2027",
    adm_title: "Tu camino hacia ITSON en cuatro pasos.",
    adm_1_t: "Registro en línea",
    adm_1_d:
      "Crea tu solicitud de ingreso en el portal oficial de admisiones de ITSON y carga tu documentación básica.",
    adm_2_t: "Evaluación diagnóstica",
    adm_2_d:
      "Completa el proceso de valoración académica institucional en línea o en la sede asignada.",
    adm_3_t: "Resultados",
    adm_3_d:
      "Consulta la publicación oficial de aspirantes aceptados directamente en el portal de admisiones.",
    adm_4_t: "Inscripción",
    adm_4_d:
      "Entrega tu certificado de bachillerato, selecciona tu horario e inicia clases en agosto.",
    adm_cta: "Ir al portal de admisión oficial ↗",

    foot_desc:
      "Instituto Tecnológico de Sonora · Programa educativo de Ingeniería en Software.",
    foot_col1: "Explorar",
    foot_col2: "Contacto Obregón",
    foot_col3: "Otros Campus",
    foot_campus_obregon: "Campus Náinari · Edificio 1800",
    foot_campus_guaymas: "Campus Guaymas",
    foot_campus_navojoa: "Campus Navojoa",
    foot_copy: "© 2026 Instituto Tecnológico de Sonora · Ingeniería en Software"
  },
  en: {
    pageTitle: "Software Engineering — ITSON",
    nav_isw: "ISW",
    nav_campus: "Campus",
    nav_paths: "Routes",
    nav_bot: "Virtual Assistant",
    nav_supports: "Financial Aid",
    nav_plan: "Curriculum",

    hero_kicker: "ITSON · Bachelor's Degree",
    hero_title: "Software <em>Engineering</em>",
    hero_lead:
      "Design, build, and scale technological solutions with modern architecture, technical rigor, and real-world impact from Sonora to the world.",
    hero_cta_plan: "Explore curriculum",
    hero_cta_bot: "Chat with PotroBot",
    hero_scroll_hint: "Scroll to tour Building 1800",

    story_1_tag: "01 · Building 1800 · Náinari Campus",
    story_1_title: "Home of Software Engineering",
    story_1_desc:
      "Located in the academic core of Náinari Campus, Building 1800 houses the interactive classrooms and collaboration spaces of the Computing & Design department.",
    story_2_tag: "02 · Ground & Upper Floors",
    story_2_title: "Development & Testing Labs",
    story_2_desc:
      "Equipped for programming, requirements engineering, databases, web/mobile development, and team-based agile workflows from your very first semesters.",
    story_3_tag: "03 · Academic Advising",
    story_3_title: "Faculty Offices & Mentoring",
    story_3_desc:
      "Direct access to research professors, capstone project mentoring, and academic coordination in Office 31.",

    about_eyebrow: "About the program",
    about_title: "Hands-on education to build technology with purpose.",
    about_sub:
      "An accredited program focused on applied engineering, collaborative development, and direct industry connection.",
    about_p1:
      "The <strong>Software Engineering (ISW)</strong> degree at Instituto Tecnológico de Sonora prepares professionals to lead the complete software lifecycle: requirements analysis, enterprise architecture, web and mobile development, quality assurance (QA), cybersecurity, and cloud deployment.",
    about_p2:
      "Through an <strong>8-semester competency-based educational model</strong>, from your very first semesters you will build real systems using agile methodologies (Scrum/Kanban) in specialized labs at <strong>Building 1800 (Náinari Campus)</strong>, as well as our <strong>Guaymas and Navojoa</strong> campuses.",
    about_p3:
      "<strong>Applying or already enrolled?</strong> If you are new to the field, you will learn programming from scratch up to distributed architectures. If you are already an ISW student, you gain access to industry certifications, internships, capstone projects, and direct links with regional and global tech companies.",
    stat_1_val: "8",
    stat_1_lbl: "Semesters · Competency-based model",
    stat_2_val: "3",
    stat_2_lbl: "Campuses: Obregón, Guaymas & Navojoa",
    stat_3_val: "Bldg. 1800",
    stat_3_lbl: "Computer & software engineering labs",
    stat_4_val: "2027",
    stat_4_lbl: "Admissions cycle open",

    pillar_1_tag: "For applicants",
    pillar_1_title: "No prior coding experience needed",
    pillar_1_desc:
      "Start with logic, algorithms, and structured programming fundamentals, progressing step-by-step into databases, requirements engineering, and full-stack development.",
    pillar_2_tag: "Facilities",
    pillar_2_title: "Building 1800 Labs",
    pillar_2_desc:
      "Access agile development rooms, networking labs, software testing suites, digital innovation spaces, and personalized academic advising offices at Náinari Campus.",
    pillar_3_tag: "Career outlook",
    pillar_3_title: "High global employability",
    pillar_3_desc:
      "Work as a Full-Stack Engineer, Cloud Architect, Tech Lead, DevOps Engineer, QA Specialist, or launch your own technology startup.",

    offers_eyebrow: "What we offer",
    offers_title: "Everything you need for your university journey.",
    offers_sub:
      "Explore the campus, plan your transit routes, ask our virtual assistant, and review scholarships or the curriculum.",

    card_campus_tag: "Tour",
    card_campus_title: "Náinari Campus",
    card_campus_desc:
      "Discover the facilities, computer labs, sports areas, and study spaces across the campus.",
    card_campus_go: "Explore campus →",

    card_paths_tag: "Mobility",
    card_paths_title: "Transit Routes",
    card_paths_desc:
      "Check urban bus lines in Ciudad Obregón, nearby stops, and how to get to the campus.",
    card_paths_go: "View routes →",

    card_bot_tag: "University AI",
    card_bot_title: "Virtual Assistant",
    card_bot_desc:
      "Ask about admissions, tuition, scholarships, schedules, and ISW services with instant 24/7 answers.",
    card_bot_go: "Open PotroBot →",

    card_supports_tag: "Funding",
    card_supports_title: "Scholarships & Aid",
    card_supports_desc:
      "Explore institutional, socioeconomic, athletic scholarships, and external funding opportunities.",
    card_supports_go: "View aid →",

    card_plan_tag: "Curriculum",
    card_plan_title: "Study Plan",
    card_plan_desc:
      "Browse the full semester-by-semester curriculum, credits, courses, and download the official PDF.",
    card_plan_go: "View ISW plan →",

    bot_badge: "Official Virtual Assistant · ISW",
    bot_title: "Have questions about the major or admissions?",
    bot_desc:
      "PotroBot answers instantly about admission dates, diagnostic admission assessment, enrollment fees, scholarships, and student life at ITSON.",
    bot_chip_1: "How do I apply?",
    bot_chip_2: "Curriculum",
    bot_chip_3: "Scholarships & aid",
    bot_chip_4: "Available campuses",
    bot_cta: "Start chatting with PotroBot",
    bot_cta_full: "Open full chat →",
    potro_hint: "Click here to open the chat!",

    adm_eyebrow: "2027 Admissions",
    adm_title: "Your path to ITSON in four steps.",
    adm_1_t: "Online Registration",
    adm_1_d:
      "Create your application on the official ITSON admissions portal and upload your basic records.",
    adm_2_t: "Diagnostic Assessment",
    adm_2_d:
      "Complete the institutional academic assessment online or at your assigned campus location.",
    adm_3_t: "Results",
    adm_3_d:
      "Check the official list of admitted applicants directly on the admissions portal.",
    adm_4_t: "Enrollment",
    adm_4_d:
      "Submit your high school diploma, choose your schedule, and start classes in August.",
    adm_cta: "Go to official admissions portal ↗",

    foot_desc:
      "Instituto Tecnológico de Sonora · Software Engineering Undergraduate Program.",
    foot_col1: "Explore",
    foot_col2: "Obregón Contact",
    foot_col3: "Other Campuses",
    foot_campus_obregon: "Náinari Campus · Building 1800",
    foot_campus_guaymas: "Guaymas Campus",
    foot_campus_navojoa: "Navojoa Campus",
    foot_copy: "© 2026 Instituto Tecnológico de Sonora · Software Engineering"
  }
};

function getLang() {
  const saved = localStorage.getItem(STORAGE_LANG);
  return saved === "en" ? "en" : "es";
}

function getTheme() {
  const saved = localStorage.getItem(STORAGE_THEME);
  return saved === "dark" ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_THEME, theme);

  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  document.querySelectorAll("#theme, #themeTop").forEach((btn) => {
    btn.setAttribute("aria-label", label);
    if (!btn.querySelector(".theme-orbit")) {
      btn.textContent = theme === "dark" ? "☀️" : "🌙";
    }
  });
}

function applyHomeLanguage(lang) {
  localStorage.setItem(STORAGE_LANG, lang);
  document.documentElement.lang = lang;

  const nextLabel = lang === "es" ? "EN" : "ES";
  document.querySelectorAll("#lang, #langTop").forEach((btn) => {
    btn.textContent = nextLabel;
  });

  const dict = HOME_I18N[lang];
  if (dict) {
    if (document.body.dataset.page === "home") {
      document.title = dict.pageTitle;
    }
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });
  }

  updateFloatingWidgetLanguage(lang);
  window.dispatchEvent(new CustomEvent("itson:langchange", { detail: { lang } }));
}

/* =========================================================
   1. PROGRESSIVE SCROLL REVEAL (IntersectionObserver)
   ========================================================= */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    ".section-head, .about-copy p, .stat-card, .pillar-card, .stream-card, .bot-banner, .adm-step"
  );

  targets.forEach((el, idx) => {
    el.classList.add("reveal-fade");
    el.style.transitionDelay = `${(idx % 4) * 70}ms`;
  });

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* =========================================================
   2. FLOATING PILLS & FOOTER 8-BIT MARQUEE
   ========================================================= */
function initFloatingPills() {
  const pills = document.getElementById("floatingPills");
  const hero = document.getElementById("hero");
  const topBar = document.getElementById("heroTopBar");

  if (!pills) return;

  if (!hero) {
    pills.classList.add("visible");
    return;
  }

  const updateVisibility = () => {
    const triggerY = Math.max(140, hero.offsetHeight - window.innerHeight * 0.85);
    if (window.scrollY > triggerY) {
      pills.classList.add("visible");
      if (topBar) topBar.classList.add("hidden-on-scroll");
    } else {
      pills.classList.remove("visible");
      if (topBar) topBar.classList.remove("hidden-on-scroll");
    }
  };

  updateVisibility();
  window.addEventListener("scroll", updateVisibility, { passive: true });
}

function initFooterCartel() {
  const cartel = document.getElementById("cartel");
  const run = document.getElementById("run");
  if (!cartel || !run) return;

  const isSubpage = window.location.pathname.includes("/pages/");
  const prefix = isSubpage ? "../assets/" : "assets/";
  const src = `${prefix}PI2_icon.png`;

  const makeItems = () => {
    let html = "";
    for (let i = 0; i < 18; i++) {
      html += `<span><img src="${src}" alt="ITSON 8-bit" loading="lazy"></span>`;
    }
    return html;
  };

  run.innerHTML = makeItems() + makeItems();
}

/* =========================================================
   3. MANUAL HORIZONTAL SCROLL CAROUSEL ("Te ofrecemos")
   ========================================================= */
function initOffersCarousel() {
  const viewport = document.getElementById("offersViewport");
  const prevBtn = document.getElementById("offersPrev");
  const nextBtn = document.getElementById("offersNext");
  if (!viewport) return;

  const step = 364;

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      viewport.scrollBy({ left: -step, behavior: "smooth" });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      viewport.scrollBy({ left: step, behavior: "smooth" });
    });
  }

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  let dragged = false;

  viewport.addEventListener("mousedown", (e) => {
    isDown = true;
    dragged = false;
    viewport.classList.add("is-dragging");
    startX = e.pageX - viewport.offsetLeft;
    scrollLeft = viewport.scrollLeft;
  });

  window.addEventListener("mouseup", () => {
    if (!isDown) return;
    isDown = false;
    viewport.classList.remove("is-dragging");
  });

  viewport.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    const x = e.pageX - viewport.offsetLeft;
    const walk = (x - startX) * 1.35;
    if (Math.abs(walk) > 6) dragged = true;
    viewport.scrollLeft = scrollLeft - walk;
  });

  viewport.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (dragged) {
        e.preventDefault();
        dragged = false;
      }
    });
  });

  viewport.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        const atStart = viewport.scrollLeft <= 0 && e.deltaY < 0;
        const atEnd =
          viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 2 &&
          e.deltaY > 0;
        if (!atStart && !atEnd) {
          e.preventDefault();
          viewport.scrollLeft += e.deltaY;
        }
      }
    },
    { passive: false }
  );
}

/* =========================================================
   4. SCROLL-DRIVEN 3D WALKTHROUGH (EDIFICIO 1800 + FOTOS REALES)
   ========================================================= */
function initHero3DBuilding() {
  const container = document.getElementById("hero3dContainer");
  const canvas = document.getElementById("heroBuildingCanvas");
  const textBlock = document.getElementById("heroTextBlock");
  const hero = document.getElementById("hero");
  const progressFill = document.getElementById("heroProgressFill");
  const storyCards = document.querySelectorAll(".hero-story-card");

  if (!container || !canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x061128, 0.025);

  const camera = new THREE.PerspectiveCamera(
    42,
    container.clientWidth / Math.max(1, container.clientHeight),
    0.1,
    120
  );
  camera.position.set(10.5, 5.8, 13.5);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);

  const ambientLight = new THREE.AmbientLight(0x93c5fd, 0.9);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
  keyLight.position.set(12, 18, 10);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.95);
  rimLight.position.set(-14, 8, -10);
  scene.add(rimLight);

  const gridHelper = new THREE.GridHelper(40, 40, 0x38bdf8, 0x1e3a8a);
  gridHelper.position.y = -0.02;
  gridHelper.material.opacity = 0.24;
  gridHelper.material.transparent = true;
  scene.add(gridHelper);

  const buildingGroup = new THREE.Group();
  buildingGroup.position.set(3.2, 0, 0);
  scene.add(buildingGroup);

  // Carga automática de fotos reales del Edificio 1800 (assets/edificio-1800-1.jpg ... 4.jpg)
  // proyectadas como paneles arquitectónicos 3D en cada fachada si existen en assets/
  function attachRealPhotoPanels() {
    const rawList = (container.dataset.photos || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (!rawList.length) return;

    const texLoader = new THREE.TextureLoader();
    const placements = [
      { pos: [1.1, 1.65, 1.64], rotY: 0, size: [5.4, 2.35] },
      { pos: [4.34, 1.65, -0.3], rotY: Math.PI / 2, size: [3.4, 2.35] },
      { pos: [0, 1.65, -2.24], rotY: Math.PI, size: [7.8, 2.35] },
      { pos: [-4.34, 1.65, -0.3], rotY: -Math.PI / 2, size: [3.4, 2.35] }
    ];

    rawList.forEach((src, i) => {
      if (!placements[i]) return;
      texLoader.load(
        src,
        (tex) => {
          const p = placements[i];
          const panel = new THREE.Mesh(
            new THREE.PlaneGeometry(p.size[0], p.size[1]),
            new THREE.MeshBasicMaterial({ map: tex })
          );
          panel.position.set(p.pos[0], p.pos[1], p.pos[2]);
          panel.rotation.y = p.rotY;
          buildingGroup.add(panel);
        },
        undefined,
        () => {
          // Si la foto aún no está subida, conserva la geometría limpia sin error
        }
      );
    });
  }

  function buildProceduralEdificio1800() {
    const plazaMat = new THREE.MeshStandardMaterial({
      color: 0x0f254e,
      roughness: 0.7,
      metalness: 0.2
    });
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.45,
      metalness: 0.12
    });
    const blueWingMat = new THREE.MeshStandardMaterial({
      color: 0x1f6fe5,
      roughness: 0.35,
      metalness: 0.3
    });
    const darkTrimMat = new THREE.MeshStandardMaterial({
      color: 0x0b1936,
      roughness: 0.5,
      metalness: 0.4
    });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      roughness: 0.15,
      metalness: 0.85
    });

    const plaza = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.24, 7.6), plazaMat);
    plaza.position.y = 0.12;
    buildingGroup.add(plaza);

    const mainBody = new THREE.Mesh(new THREE.BoxGeometry(8.6, 2.7, 3.8), wallMat);
    mainBody.position.set(0, 1.58, -0.3);
    buildingGroup.add(mainBody);

    const tower = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.4, 4.2), blueWingMat);
    tower.position.set(-2.6, 1.92, -0.2);
    buildingGroup.add(tower);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.22, 4.15), darkTrimMat);
    roof.position.set(0, 3.02, -0.3);
    buildingGroup.add(roof);

    const midBand = new THREE.Mesh(new THREE.BoxGeometry(8.75, 0.18, 3.95), darkTrimMat);
    midBand.position.set(0, 1.62, -0.3);
    buildingGroup.add(midBand);

    for (let floor = 0; floor < 2; floor++) {
      const y = 0.95 + floor * 1.3;
      for (let i = -3; i <= 3; i++) {
        if (i === -2) continue;
        const winFront = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.65, 0.08), glassMat);
        winFront.position.set(i * 1.12, y, 1.61);
        buildingGroup.add(winFront);

        const winBack = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.65, 0.08), glassMat);
        winBack.position.set(i * 1.12, y, -2.21);
        buildingGroup.add(winBack);
      }
    }

    const signCanvas = document.createElement("canvas");
    signCanvas.width = 256;
    signCanvas.height = 128;
    const ctx = signCanvas.getContext("2d");
    ctx.fillStyle = "#07122a";
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, 244, 116);
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 54px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("1800", 128, 66);
    ctx.fillStyle = "#7dd3fc";
    ctx.font = "700 22px sans-serif";
    ctx.fillText("ITSON · ISW", 128, 102);

    const signTex = new THREE.CanvasTexture(signCanvas);
    const signBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(1.75, 0.88),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    signBoard.position.set(-2.6, 2.7, 1.92);
    buildingGroup.add(signBoard);

    attachRealPhotoPanels();
  }

  const glbPath = container.dataset.glb;
  if (glbPath && typeof THREE.GLTFLoader !== "undefined") {
    const loader = new THREE.GLTFLoader();
    loader.load(
      glbPath,
      (gltf) => {
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        model.scale.setScalar(8.5 / maxDim);
        buildingGroup.add(model);
      },
      undefined,
      () => {
        buildProceduralEdificio1800();
      }
    );
  } else {
    buildProceduralEdificio1800();
  }

  // Interactive drag + Scroll-Driven Camera Tour
  let userDragRotY = 0;
  let isPointerDragging = false;
  let prevPointerX = 0;

  container.addEventListener("pointerdown", (e) => {
    isPointerDragging = true;
    prevPointerX = e.clientX;
  });

  window.addEventListener("pointerup", () => {
    isPointerDragging = false;
  });

  window.addEventListener("pointermove", (e) => {
    if (!isPointerDragging) return;
    const deltaX = e.clientX - prevPointerX;
    prevPointerX = e.clientX;
    userDragRotY += deltaX * 0.0065;
  });

  let scrollProgress = 0;
  function updateScrollWalkthrough() {
    if (!hero) return;
    const maxScroll = Math.max(1, hero.offsetHeight - window.innerHeight);
    scrollProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll));

    if (progressFill) {
      progressFill.style.width = `${(scrollProgress * 100).toFixed(1)}%`;
    }

    // Stage 0 (0.00 - 0.22): Main Title
    // Stage 1 (0.22 - 0.50): Story 1
    // Stage 2 (0.50 - 0.78): Story 2
    // Stage 3 (0.78 - 1.00): Story 3
    if (textBlock) {
      if (scrollProgress > 0.2) {
        textBlock.classList.add("is-dimmed");
      } else {
        textBlock.classList.remove("is-dimmed");
      }
    }

    let activeStep = 0;
    if (scrollProgress >= 0.22 && scrollProgress < 0.5) activeStep = 1;
    else if (scrollProgress >= 0.5 && scrollProgress < 0.78) activeStep = 2;
    else if (scrollProgress >= 0.78) activeStep = 3;

    storyCards.forEach((card) => {
      const stepNum = Number(card.dataset.step);
      card.classList.toggle("is-active", stepNum === activeStep);
    });
  }

  updateScrollWalkthrough();
  window.addEventListener("scroll", updateScrollWalkthrough, { passive: true });

  window.addEventListener("resize", () => {
    if (!container) return;
    const w = container.clientWidth;
    const h = Math.max(1, container.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  let currentCamX = 10.5;
  let currentCamY = 5.8;
  let currentCamZ = 13.5;
  let currentRotY = -0.35;

  function animate() {
    requestAnimationFrame(animate);

    // Camera & Building trajectory driven smoothly by scrollProgress
    const targetRotY = -0.35 + scrollProgress * Math.PI * 1.15 + userDragRotY;
    const targetCamX = 10.5 - Math.sin(scrollProgress * Math.PI) * 5.2;
    const targetCamY = 5.8 - scrollProgress * 2.1;
    const targetCamZ = 13.5 - scrollProgress * 4.4;

    currentRotY += (targetRotY - currentRotY) * 0.08;
    currentCamX += (targetCamX - currentCamX) * 0.08;
    currentCamY += (targetCamY - currentCamY) * 0.08;
    currentCamZ += (targetCamZ - currentCamZ) * 0.08;

    buildingGroup.rotation.y = currentRotY;
    camera.position.set(currentCamX, currentCamY, currentCamZ);
    camera.lookAt(1.8, 1.5, 0);

    renderer.render(scene, camera);
  }

  animate();
}

/* =========================================================
   5. INTERACTIVE 3D POTRO MASCOT POINTING TO POTROBOT
   ========================================================= */
function initPotro3DMascot() {
  const stage = document.getElementById("potro3dStage");
  const canvas = document.getElementById("potroMascotCanvas");
  if (!stage || !canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    38,
    stage.clientWidth / Math.max(1, stage.clientHeight),
    0.1,
    50
  );
  camera.position.set(0, 1.35, 5.4);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(stage.clientWidth, stage.clientHeight);

  const amb = new THREE.AmbientLight(0xffffff, 0.9);
  scene.add(amb);

  const dir = new THREE.DirectionalLight(0xffffff, 1.25);
  dir.position.set(4, 6, 5);
  scene.add(dir);

  const blueGlow = new THREE.PointLight(0x38bdf8, 1.4, 12);
  blueGlow.position.set(-2.5, 2, 2.5);
  scene.add(blueGlow);

  const potroGroup = new THREE.Group();
  scene.add(potroGroup);

  const coatMat = new THREE.MeshStandardMaterial({
    color: 0x1f6fe5,
    roughness: 0.35,
    metalness: 0.25
  });
  const armorMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.3,
    metalness: 0.2
  });
  const maneMat = new THREE.MeshStandardMaterial({
    color: 0x07122a,
    roughness: 0.45,
    metalness: 0.3
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.75,
    roughness: 0.1
  });

  const baseRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.06, 16, 48),
    visorMat
  );
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = -1.25;
  potroGroup.add(baseRing);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.78, 1.35, 24), coatMat);
  torso.position.y = -0.35;
  potroGroup.add(torso);

  const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.55, 0.25), armorMat);
  chestPlate.position.set(0, -0.25, 0.62);
  potroGroup.add(chestPlate);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.48, 0.72, 20), coatMat);
  neck.position.set(0, 0.55, 0.08);
  neck.rotation.x = 0.22;
  potroGroup.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.05, 0.22);
  potroGroup.add(headGroup);

  const cranium = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.68, 0.76), armorMat);
  headGroup.add(cranium);

  const muzzle = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.44, 0.62), coatMat);
  muzzle.position.set(0, -0.1, 0.52);
  headGroup.add(muzzle);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.2, 0.36), visorMat);
  visor.position.set(0, 0.08, 0.24);
  headGroup.add(visor);

  const earGeo = new THREE.ConeGeometry(0.13, 0.42, 12);
  const earL = new THREE.Mesh(earGeo, maneMat);
  earL.position.set(-0.22, 0.52, -0.12);
  earL.rotation.z = 0.18;
  headGroup.add(earL);

  const earR = new THREE.Mesh(earGeo, maneMat);
  earR.position.set(0.22, 0.52, -0.12);
  earR.rotation.z = -0.18;
  headGroup.add(earR);

  for (let m = 0; m < 4; m++) {
    const spike = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.28), maneMat);
    spike.position.set(0, 0.44 - m * 0.26, -0.35 - m * 0.08);
    spike.rotation.x = -0.35;
    headGroup.add(spike);
  }

  const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.9, 16), armorMat);
  leftArm.position.set(-0.88, -0.25, 0.1);
  leftArm.rotation.z = 0.28;
  potroGroup.add(leftArm);

  const pointingArmGroup = new THREE.Group();
  pointingArmGroup.position.set(0.84, 0.05, 0.15);
  pointingArmGroup.rotation.set(0.45, 0.25, -0.82);
  potroGroup.add(pointingArmGroup);

  const rightArm = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.95, 16), armorMat);
  rightArm.position.y = -0.42;
  pointingArmGroup.add(rightArm);

  const pointerBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 16), visorMat);
  pointerBeacon.position.y = -0.95;
  pointingArmGroup.add(pointerBeacon);

  let hoverBoost = false;
  stage.addEventListener("mouseenter", () => {
    hoverBoost = true;
  });
  stage.addEventListener("mouseleave", () => {
    hoverBoost = false;
  });

  const triggerOpenChat = () => {
    openPotroBotModal();
  };
  stage.addEventListener("click", triggerOpenChat);
  stage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerOpenChat();
    }
  });

  window.addEventListener("resize", () => {
    if (!stage) return;
    const w = stage.clientWidth;
    const h = Math.max(1, stage.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  let t = 0;
  function animateMascot() {
    requestAnimationFrame(animateMascot);
    t += hoverBoost ? 0.06 : 0.03;

    potroGroup.position.y = Math.sin(t) * 0.1;
    potroGroup.rotation.y = Math.sin(t * 0.6) * 0.28 + 0.18;
    headGroup.rotation.y = Math.sin(t * 0.9) * 0.16;
    headGroup.rotation.z = Math.cos(t * 0.7) * 0.06;

    pointingArmGroup.rotation.z = -0.82 + Math.sin(t * 2.2) * 0.14;
    pointerBeacon.scale.setScalar(1 + Math.sin(t * 3) * 0.18);

    renderer.render(scene, camera);
  }

  animateMascot();
}

/* =========================================================
   6. GLOBAL FLOATING POTROBOT WIDGET (Sin EXANI-II)
   ========================================================= */
const WIDGET_KB = {
  es: {
    title: "PotroBot · ISW",
    subtitle: "En línea · ITSON",
    welcome:
      "¡Hola! Soy PotroBot. Pregúntame sobre la carrera de Ingeniería en Software, admisión 2027, campus, becas, rutas o plan de estudios.",
    placeholder: "Escribe tu pregunta...",
    send: "Enviar",
    suggestions: [
      "¿Cuánto dura ISW?",
      "Admisión 2027",
      "Becas y apoyos",
      "Campus disponibles"
    ],
    entries: [
      {
        keys: ["carrera", "isw", "software", "duracion", "semestre", "trata", "estudia"],
        answer:
          "Ingeniería en Software (ISW) dura 8 semestres bajo un modelo por competencias. Aprendes programación, arquitectura de software, desarrollo web/móvil, bases de datos, QA y nube desde los primeros semestres."
      },
      {
        keys: ["admision", "ingreso", "inscribo", "evaluacion", "examen", "2027", "convocatoria"],
        answer:
          "Para Admisión 2027: 1) Regístrate en itson.mx/admisiones, 2) Realiza tu evaluación diagnóstica institucional, 3) Consulta resultados en línea y 4) Completa tu inscripción para iniciar clases en agosto."
      },
      {
        keys: ["campus", "nainari", "obregon", "guaymas", "navojoa", "edificio", "1800"],
        answer:
          "ISW se imparte en Campus Ciudad Obregón (Unidad Náinari, Edificio 1800), Campus Guaymas y Campus Navojoa."
      },
      {
        keys: ["beca", "apoyo", "financiamiento", "costo", "pago"],
        answer:
          "ITSON ofrece becas institucionales por promedio, socioeconómicas, deportivas, culturales y acceso a convocatorias federales. Consulta los requisitos detallados en la sección Apoyos."
      },
      {
        keys: ["ruta", "camion", "transporte", "llegar", "linea"],
        answer:
          "Puedes consultar todas las líneas de transporte urbano (UNE) hacia Campus Náinari en Ciudad Obregón dentro de la sección Rutas del portal."
      },
      {
        keys: ["plan", "materia", "curricula", "pdf", "credito"],
        answer:
          "El plan de estudios cuenta con 8 semestres estructurados por bloques de competencias. Puedes explorarlo materia por materia o descargar PlanISW.pdf en la sección Plan de estudios."
      }
    ],
    fallback:
      "No encontré información exacta sobre esa consulta específica. Para atención directa comunícate con la responsable del programa en Ciudad Obregón:<br><br><strong>Mtra. Martha Eloisa Larrínaga H.</strong><br>Cubículo 31 · Edificio 1800<br>Correo: <a href='mailto:isw-obregon@itson.edu.mx'>isw-obregon@itson.edu.mx</a><br>Tel: +52 (644) 410-90-01 ext. 1531"
  },
  en: {
    title: "PotroBot · ISW",
    subtitle: "Online · ITSON",
    welcome:
      "Hi! I'm PotroBot. Ask me about the Software Engineering degree, 2027 admissions, campuses, scholarships, bus routes, or curriculum.",
    placeholder: "Type your question...",
    send: "Send",
    suggestions: [
      "Program duration",
      "2027 Admissions",
      "Scholarships",
      "Available campuses"
    ],
    entries: [
      {
        keys: ["major", "isw", "software", "duration", "semester", "about", "study"],
        answer:
          "Software Engineering (ISW) is an 8-semester competency-based degree covering programming, software architecture, web/mobile development, databases, QA, and cloud deployment."
      },
      {
        keys: ["admission", "apply", "assessment", "exam", "2027", "enroll"],
        answer:
          "For 2027 Admissions: 1) Register online at itson.mx/admisiones, 2) Complete the institutional diagnostic assessment, 3) Check admitted results online, and 4) Complete enrollment to begin in August."
      },
      {
        keys: ["campus", "nainari", "obregon", "guaymas", "navojoa", "building", "1800"],
        answer:
          "ISW is offered at Ciudad Obregón Campus (Náinari Unit, Building 1800), Guaymas Campus, and Navojoa Campus."
      },
      {
        keys: ["scholarship", "aid", "financial", "tuition", "cost"],
        answer:
          "ITSON offers academic merit, socioeconomic, athletic, and cultural scholarships, plus external grants. Check full details in the Financial Aid section."
      },
      {
        keys: ["route", "bus", "transit", "get", "line"],
        answer:
          "You can explore all urban transit bus lines (UNE) heading to Náinari Campus in Ciudad Obregón in the Routes section."
      },
      {
        keys: ["plan", "curriculum", "course", "pdf", "credit"],
        answer:
          "The 8-semester curriculum is organized by competency blocks. Browse every course or download PlanISW.pdf in the Curriculum section."
      }
    ],
    fallback:
      "I couldn't find exact details for that specific inquiry. For direct assistance, please contact the program coordinator in Ciudad Obregón:<br><br><strong>Mtra. Martha Eloisa Larrínaga H.</strong><br>Office 31 · Building 1800<br>Email: <a href='mailto:isw-obregon@itson.edu.mx'>isw-obregon@itson.edu.mx</a><br>Phone: +52 (644) 410-90-01 ext. 1531"
  }
};

function normalizeText(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function getBotReply(query, lang) {
  const dict = WIDGET_KB[lang] || WIDGET_KB.es;
  const clean = normalizeText(query);

  let bestEntry = null;
  let bestScore = 0;

  dict.entries.forEach((entry) => {
    let score = 0;
    entry.keys.forEach((kw) => {
      if (clean.includes(kw)) score += 1;
    });
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  });

  return bestScore > 0 && bestEntry ? bestEntry.answer : dict.fallback;
}

function openPotroBotModal() {
  const modal = document.getElementById("potrobotGlobalModal");
  const input = document.getElementById("potrobotWidgetInput");
  if (!modal) return;
  modal.classList.add("is-open");
  if (input) setTimeout(() => input.focus(), 120);
}

function updateFloatingWidgetLanguage(lang) {
  const modal = document.getElementById("potrobotGlobalModal");
  if (!modal) return;
  const dict = WIDGET_KB[lang] || WIDGET_KB.es;

  const titleEl = modal.querySelector("[data-pb-title]");
  const subEl = modal.querySelector("[data-pb-sub]");
  const inputEl = document.getElementById("potrobotWidgetInput");
  const sendBtn = modal.querySelector("[data-pb-send]");
  const sugWrap = modal.querySelector("[data-pb-suggestions]");
  const firstBotMsg = modal.querySelector(".pb-msg.bot[data-pb-welcome]");

  if (titleEl) titleEl.textContent = dict.title;
  if (subEl) subEl.textContent = dict.subtitle;
  if (inputEl) inputEl.placeholder = dict.placeholder;
  if (sendBtn) sendBtn.textContent = dict.send;
  if (firstBotMsg) firstBotMsg.innerHTML = dict.welcome;

  if (sugWrap) {
    sugWrap.innerHTML = dict.suggestions
      .map((q) => `<button type="button" data-pb-q="${q}">${q}</button>`)
      .join("");
  }
}

function initFloatingPotroBot() {
  if (document.getElementById("potrobotGlobalFab")) return;

  const isSubpage = window.location.pathname.includes("/pages/");
  const avatarSrc = `${isSubpage ? "../assets/" : "assets/"}PotroAsistente.png`;
  const lang = getLang();
  const dict = WIDGET_KB[lang] || WIDGET_KB.es;

  const fab = document.createElement("button");
  fab.type = "button";
  fab.id = "potrobotGlobalFab";
  fab.className = "potrobot-fab";
  fab.setAttribute("aria-label", "Abrir PotroBot");
  fab.innerHTML = `<img src="${avatarSrc}" alt="PotroBot"><span class="potrobot-fab-badge"></span>`;

  const modal = document.createElement("aside");
  modal.id = "potrobotGlobalModal";
  modal.className = "potrobot-modal";
  modal.setAttribute("aria-label", "Chat rápido PotroBot");
  modal.innerHTML = `
    <div class="potrobot-modal-head">
      <div class="potrobot-modal-title">
        <img src="${avatarSrc}" alt="PotroBot">
        <div>
          <strong data-pb-title>${dict.title}</strong>
          <span data-pb-sub>${dict.subtitle}</span>
        </div>
      </div>
      <button type="button" class="potrobot-modal-close" id="potrobotCloseBtn" aria-label="Cerrar">✕</button>
    </div>
    <div class="potrobot-modal-body" id="potrobotWidgetMsgs">
      <div class="pb-msg bot" data-pb-welcome="true">${dict.welcome}</div>
    </div>
    <div class="potrobot-suggestions" data-pb-suggestions>
      ${dict.suggestions.map((q) => `<button type="button" data-pb-q="${q}">${q}</button>`).join("")}
    </div>
    <form class="potrobot-modal-form" id="potrobotWidgetForm">
      <input type="text" id="potrobotWidgetInput" placeholder="${dict.placeholder}" autocomplete="off">
      <button type="submit" data-pb-send>${dict.send}</button>
    </form>
  `;

  document.body.appendChild(fab);
  document.body.appendChild(modal);

  const msgsBox = document.getElementById("potrobotWidgetMsgs");
  const form = document.getElementById("potrobotWidgetForm");
  const input = document.getElementById("potrobotWidgetInput");
  const closeBtn = document.getElementById("potrobotCloseBtn");

  const appendMessage = (text, sender) => {
    const div = document.createElement("div");
    div.className = `pb-msg ${sender}`;
    if (sender === "user") {
      div.textContent = text;
    } else {
      div.innerHTML = text;
    }
    msgsBox.appendChild(div);
    msgsBox.scrollTop = msgsBox.scrollHeight;
  };

  const handleUserQuestion = (rawText) => {
    const text = rawText.trim();
    if (!text) return;
    appendMessage(text, "user");
    const reply = getBotReply(text, getLang());
    setTimeout(() => appendMessage(reply, "bot"), 180);
  };

  fab.addEventListener("click", () => {
    modal.classList.toggle("is-open");
    if (modal.classList.contains("is-open")) {
      setTimeout(() => input.focus(), 120);
    }
  });

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("is-open");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    handleUserQuestion(input.value);
    input.value = "";
  });

  modal.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-pb-q]");
    if (chip) {
      handleUserQuestion(chip.getAttribute("data-pb-q"));
    }
  });

  const openFromBannerBtn = document.getElementById("openWidgetFromMascot");
  if (openFromBannerBtn) {
    openFromBannerBtn.addEventListener("click", openPotroBotModal);
  }
}

/* =========================================================
   INIT ALL
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(getTheme());
  applyHomeLanguage(getLang());
  initFloatingPills();
  initFooterCartel();
  initScrollReveal();
  initOffersCarousel();
  initFloatingPotroBot();
  initHero3DBuilding();
  initPotro3DMascot();

  document.querySelectorAll("#theme, #themeTop").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = getTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  });

  document.querySelectorAll("#lang, #langTop").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = getLang() === "es" ? "en" : "es";
      applyHomeLanguage(next);
    });
  });
});