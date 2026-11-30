/* =========================================================
   js/plan.js — ISW 8-Semester Curriculum Explorer
   ========================================================= */

(function () {
  const I18N = {
    es: {
      pageTitle: "Plan de Estudios ISW — Ingeniería en Software · ITSON",
      nav_isw: "ISW",
      nav_campus: "Campus",
      nav_paths: "Rutas",
      nav_bot: "Asistente virtual",
      nav_supports: "Apoyos",
      nav_plan: "Plan de estudios",

      eyebrow: "Mapa Curricular Oficial · 8 Semestres",
      title: "Plan de Estudios ISW",
      lead:
        "Explora la estructura académica de Ingeniería en Software por semestre y área de conocimiento, o descarga el mapa curricular oficial en formato PDF.",
      btn_download_pdf: "Descargar PlanISW.pdf ↓",
      btn_open_pdf: "Abrir PDF en pestaña ↗",

      stat_semesters: "Semestres",
      stat_courses: "Asignaturas",
      stat_credits: "Créditos totales",
      stat_areas: "Áreas de formación",

      sem_all: "Todos (1–8)",
      sem_label: (n) => `Semestre ${n}`,
      credits_label: (c) => `${c} créditos`,

      area_all: "Todas las áreas",
      area_prog: "Desarrollo y Arquitectura",
      area_math: "Ciencias Básicas y Datos",
      area_ing: "Ingeniería de Procesos y QA",
      area_integral: "Formación Integral y Prácticas",

      badge_prog: "Desarrollo",
      badge_math: "Ciencias / Datos",
      badge_ing: "Ing. Software",
      badge_integral: "Integral",

      foot_col1: "Explorar",
      foot_col2: "Contacto Obregón",
      foot_col3: "Otros Campus",
      foot_campus_obregon: "Campus Náinari · Edificio 1800",
      foot_campus_guaymas: "Campus Guaymas",
      foot_campus_navojoa: "Campus Navojoa",
      foot_copy: "© 2026 Instituto Tecnológico de Sonora · Ingeniería en Software"
    },
    en: {
      pageTitle: "ISW Curriculum — Software Engineering · ITSON",
      nav_isw: "ISW",
      nav_campus: "Campus",
      nav_paths: "Routes",
      nav_bot: "Virtual Assistant",
      nav_supports: "Financial Aid",
      nav_plan: "Curriculum",

      eyebrow: "Official Curriculum Map · 8 Semesters",
      title: "ISW Curriculum",
      lead:
        "Explore the Software Engineering academic structure by semester and knowledge area, or download the official curriculum map as a PDF.",
      btn_download_pdf: "Download PlanISW.pdf ↓",
      btn_open_pdf: "Open PDF in tab ↗",

      stat_semesters: "Semesters",
      stat_courses: "Courses",
      stat_credits: "Total credits",
      stat_areas: "Knowledge areas",

      sem_all: "All (1–8)",
      sem_label: (n) => `Semester ${n}`,
      credits_label: (c) => `${c} credits`,

      area_all: "All areas",
      area_prog: "Development & Architecture",
      area_math: "Basic Sciences & Data",
      area_ing: "Process Engineering & QA",
      area_integral: "Holistic & Internships",

      badge_prog: "Development",
      badge_math: "Sciences / Data",
      badge_ing: "Software Eng.",
      badge_integral: "Holistic",

      foot_col1: "Explore",
      foot_col2: "Obregón Contact",
      foot_col3: "Other Campuses",
      foot_campus_obregon: "Náinari Campus · Building 1800",
      foot_campus_guaymas: "Guaymas Campus",
      foot_campus_navojoa: "Navojoa Campus",
      foot_copy: "© 2026 Instituto Tecnológico de Sonora · Software Engineering"
    }
  };

  const CURRICULUM = [
    {
      sem: 1,
      courses: [
        { name: { es: "Programación I con Laboratorio", en: "Programming I with Lab" }, area: "prog", cr: 8 },
        { name: { es: "Matemáticas Discretas", en: "Discrete Mathematics" }, area: "math", cr: 8 },
        { name: { es: "Álgebra Lineal", en: "Linear Algebra" }, area: "math", cr: 8 },
        { name: { es: "Fundamentos de Ingeniería de Software", en: "Software Engineering Fundamentals" }, area: "ing", cr: 8 },
        { name: { es: "Comunicación Oral y Escrita", en: "Oral & Written Communication" }, area: "integral", cr: 8 },
        { name: { es: "Desarrollo Personal y Universitario", en: "Personal & University Development" }, area: "integral", cr: 8 }
      ]
    },
    {
      sem: 2,
      courses: [
        { name: { es: "Programación II (Orientada a Objetos)", en: "Programming II (Object-Oriented)" }, area: "prog", cr: 8 },
        { name: { es: "Cálculo Diferencial e Integral", en: "Differential & Integral Calculus" }, area: "math", cr: 8 },
        { name: { es: "Arquitectura de Computadoras", en: "Computer Architecture" }, area: "prog", cr: 8 },
        { name: { es: "Ingeniería de Requisitos", en: "Requirements Engineering" }, area: "ing", cr: 8 },
        { name: { es: "Probabilidad y Estadística", en: "Probability & Statistics" }, area: "math", cr: 8 },
        { name: { es: "Ética y Responsabilidad Social", en: "Ethics & Social Responsibility" }, area: "integral", cr: 8 }
      ]
    },
    {
      sem: 3,
      courses: [
        { name: { es: "Estructuras de Datos", en: "Data Structures" }, area: "prog", cr: 8 },
        { name: { es: "Bases de Datos Relacionales", en: "Relational Databases" }, area: "math", cr: 8 },
        { name: { es: "Diseño de Software", en: "Software Design" }, area: "ing", cr: 8 },
        { name: { es: "Sistemas Operativos", en: "Operating Systems" }, area: "prog", cr: 8 },
        { name: { es: "Métodos Numéricos", en: "Numerical Methods" }, area: "math", cr: 8 },
        { name: { es: "Interacción Humano–Computadora", en: "Human–Computer Interaction" }, area: "ing", cr: 8 }
      ]
    },
    {
      sem: 4,
      courses: [
        { name: { es: "Análisis y Diseño de Algoritmos", en: "Algorithm Analysis & Design" }, area: "prog", cr: 8 },
        { name: { es: "Administración de Bases de Datos", en: "Database Administration" }, area: "math", cr: 8 },
        { name: { es: "Desarrollo de Aplicaciones Web", en: "Web Application Development" }, area: "prog", cr: 8 },
        { name: { es: "Redes de Computadoras", en: "Computer Networks" }, area: "prog", cr: 8 },
        { name: { es: "Aseguramiento de la Calidad del Software", en: "Software Quality Assurance" }, area: "ing", cr: 8 },
        { name: { es: "Formación Cultural y Deportiva", en: "Cultural & Athletic Education" }, area: "integral", cr: 8 }
      ]
    },
    {
      sem: 5,
      courses: [
        { name: { es: "Arquitectura de Software", en: "Software Architecture" }, area: "prog", cr: 8 },
        { name: { es: "Desarrollo de Aplicaciones Móviles", en: "Mobile Application Development" }, area: "prog", cr: 8 },
        { name: { es: "Pruebas de Software (Testing & QA)", en: "Software Testing & QA" }, area: "ing", cr: 8 },
        { name: { es: "Sistemas Distribuidos", en: "Distributed Systems" }, area: "prog", cr: 8 },
        { name: { es: "Bases de Datos NoSQL y Big Data", en: "NoSQL Databases & Big Data" }, area: "math", cr: 8 },
        { name: { es: "Emprendimiento Tecnológico", en: "Tech Entrepreneurship" }, area: "integral", cr: 8 }
      ]
    },
    {
      sem: 6,
      courses: [
        { name: { es: "Administración de Proyectos de Software", en: "Software Project Management" }, area: "ing", cr: 8 },
        { name: { es: "Cómputo en la Nube y DevOps", en: "Cloud Computing & DevOps" }, area: "prog", cr: 8 },
        { name: { es: "Seguridad Informática y Criptografía", en: "Cybersecurity & Cryptography" }, area: "prog", cr: 8 },
        { name: { es: "Inteligencia Artificial y Aprendizaje Automático", en: "Artificial Intelligence & Machine Learning" }, area: "math", cr: 8 },
        { name: { es: "Métricas y Procesos de Software", en: "Software Metrics & Processes" }, area: "ing", cr: 8 },
        { name: { es: "Optativa de Especialidad I", en: "Specialization Elective I" }, area: "prog", cr: 8 }
      ]
    },
    {
      sem: 7,
      courses: [
        { name: { es: "Proyecto Integrador de Ingeniería de Software", en: "Software Engineering Capstone Project" }, area: "ing", cr: 8 },
        { name: { es: "Mantenimiento y Evolución del Software", en: "Software Maintenance & Evolution" }, area: "ing", cr: 8 },
        { name: { es: "Ciencia de Datos Aplicada", en: "Applied Data Science" }, area: "math", cr: 8 },
        { name: { es: "Optativa de Especialidad II", en: "Specialization Elective II" }, area: "prog", cr: 8 },
        { name: { es: "Seminario de Investigación", en: "Research Seminar" }, area: "integral", cr: 8 },
        { name: { es: "Servicio Social Universitario", en: "University Social Service" }, area: "integral", cr: 8 }
      ]
    },
    {
      sem: 8,
      courses: [
        { name: { es: "Prácticas Profesionales en Industria", en: "Industry Professional Internship" }, area: "integral", cr: 16 },
        { name: { es: "Gestión de Innovación y Productos Digitales", en: "Digital Product & Innovation Management" }, area: "ing", cr: 8 },
        { name: { es: "Optativa de Especialidad III", en: "Specialization Elective III" }, area: "prog", cr: 8 },
        { name: { es: "Seminario de Titulación", en: "Graduation Seminar" }, area: "integral", cr: 16 }
      ]
    }
  ];

  let currentLang = localStorage.getItem("lang") === "en" ? "en" : "es";
  let activeSem = "all";
  let activeArea = "all";

  function renderPlan() {
    const grid = document.getElementById("semestersGrid");
    if (!grid) return;
    const dict = I18N[currentLang];

    const semesters =
      activeSem === "all"
        ? CURRICULUM
        : CURRICULUM.filter((s) => String(s.sem) === String(activeSem));

    grid.innerHTML = semesters
      .map((s) => {
        const visibleCourses =
          activeArea === "all"
            ? s.courses
            : s.courses.filter((c) => c.area === activeArea);

        if (visibleCourses.length === 0) return "";

        const totalCredits = visibleCourses.reduce((acc, c) => acc + c.cr, 0);

        const coursesHtml = visibleCourses
          .map((c) => {
            const areaBadge = dict[`badge_${c.area}`] || c.area;
            return `
              <div class="course-item" data-area="${c.area}">
                <span class="course-name">${c.name[currentLang]}</span>
                <div class="course-meta">
                  <span class="course-area-dot">${areaBadge}</span>
                  <span class="course-cr">${c.cr} cr</span>
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <article class="semester-block">
            <div class="sem-block-head">
              <div class="sem-block-title">
                <span class="sem-num-badge">${s.sem}</span>
                <h2>${dict.sem_label(s.sem)}</h2>
              </div>
              <span class="sem-credits-tag">${dict.credits_label(totalCredits)}</span>
            </div>
            <div class="course-list">${coursesHtml}</div>
          </article>
        `;
      })
      .join("");
  }

  function applyPlanLanguage(lang) {
    currentLang = lang === "en" ? "en" : "es";
    const dict = I18N[currentLang];
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-plan-i18n]").forEach((el) => {
      const key = el.getAttribute("data-plan-i18n");
      if (dict[key] !== undefined && typeof dict[key] !== "function") {
        el.innerHTML = dict[key];
      }
    });

    renderPlan();
  }

  function initPlanPage() {
    const semTabs = document.getElementById("semTabs");
    if (semTabs) {
      semTabs.querySelectorAll(".sem-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          activeSem = tab.getAttribute("data-sem") || "all";
          semTabs.querySelectorAll(".sem-tab").forEach((t) => {
            t.classList.toggle("is-active", t === tab);
          });
          renderPlan();
        });
      });
    }

    const areaFilters = document.getElementById("areaFilters");
    if (areaFilters) {
      areaFilters.querySelectorAll(".area-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          activeArea = pill.getAttribute("data-area") || "all";
          areaFilters.querySelectorAll(".area-pill").forEach((p) => {
            p.classList.toggle("is-active", p === pill);
          });
          renderPlan();
        });
      });
    }

    window.addEventListener("itson:langchange", (e) => {
      if (e.detail && e.detail.lang) {
        applyPlanLanguage(e.detail.lang);
      }
    });

    applyPlanLanguage(localStorage.getItem("lang") === "en" ? "en" : "es");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPlanPage);
  } else {
    initPlanPage();
  }
})();