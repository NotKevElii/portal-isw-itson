/* =========================================================
   js/chat-bot.js — PotroBot 32-Topic Bank, ASCII Scanner & Segmented Checkboxes
   ========================================================= */

(function () {
  const UI_I18N = {
    es: {
      pageTitle: "Asistente Virtual PotroBot — Ingeniería en Software · ITSON",
      nav_isw: "ISW",
      nav_campus: "Campus",
      nav_paths: "Rutas",
      nav_bot: "Asistente virtual",
      nav_supports: "Apoyos",
      nav_plan: "Plan de estudios",

      eyebrow: "Asistente Virtual Oficial · ISW",
      title: "PotroBot · Orientación ISW",
      lead:
        "Selecciona una categoría para explorar preguntas frecuentes o escribe directamente tu consulta sobre admisión, plan de estudios, becas y servicios en ITSON.",
      status_online: "En línea · Base oficial ISW (32 temas)",

      cat_all: "Todos",
      cat_carrera: "Carrera ISW",
      cat_admision: "Admisión",
      cat_becas: "Becas y Apoyos",
      cat_campus: "Campus y Servicios",
      cat_egreso: "Prácticas y Egreso",

      track_hint: "Desliza manualmente para explorar las tarjetas de preguntas frecuentes",
      card_ask: "Consultar →",
      chat_sub: "Respuestas estructuradas por secciones seleccionables",
      btn_clear: "Limpiar conversación",
      placeholder: "Escribe tu pregunta sobre Ingeniería en Software...",
      btn_send: "Enviar",

      seg_hint: "Selecciona los apartados que deseas desplegar:",
      welcome_cat: (catName) =>
        `Mostrando consultas sobre <strong>${catName}</strong>. Elige una tarjeta arriba o escribe tu duda aquí abajo.`,
      welcome_default:
        "¡Hola! Soy <strong>PotroBot</strong>. Selecciona cualquier tarjeta superior o escribe tu pregunta sobre Ingeniería en Software en ITSON.",
      fallback:
        "No encontré información exacta sobre esa consulta en la base oficial. Para atención directa comunícate con la responsable del programa en Ciudad Obregón:<br><br><strong>Mtra. Martha Eloisa Larrínaga H.</strong><br>Cubículo 31 · Edificio 1800<br>Correo: <a href='mailto:isw-obregon@itson.edu.mx'>isw-obregon@itson.edu.mx</a><br>Tel: +52 (644) 410-90-01 ext. 1531",

      foot_col1: "Explorar",
      foot_col2: "Contacto Obregón",
      foot_col3: "Otros Campus",
      foot_campus_obregon: "Campus Náinari · Edificio 1800",
      foot_campus_guaymas: "Campus Guaymas",
      foot_campus_navojoa: "Campus Navojoa",
      foot_copy: "© 2026 Instituto Tecnológico de Sonora · Ingeniería en Software"
    },
    en: {
      pageTitle: "PotroBot Virtual Assistant — Software Engineering · ITSON",
      nav_isw: "ISW",
      nav_campus: "Campus",
      nav_paths: "Routes",
      nav_bot: "Virtual Assistant",
      nav_supports: "Financial Aid",
      nav_plan: "Curriculum",

      eyebrow: "Official Virtual Assistant · ISW",
      title: "PotroBot · ISW Guidance",
      lead:
        "Select a category to browse frequently asked questions or type your question directly about admissions, curriculum, scholarships, and ITSON services.",
      status_online: "Online · Official ISW Knowledge Base (32 topics)",

      cat_all: "All",
      cat_carrera: "ISW Degree",
      cat_admision: "Admissions",
      cat_becas: "Scholarships & Aid",
      cat_campus: "Campus & Services",
      cat_egreso: "Internships & Graduation",

      track_hint: "Scroll manually to explore frequently asked question cards",
      card_ask: "Ask now →",
      chat_sub: "Responses structured with selectable section checkboxes",
      btn_clear: "Clear conversation",
      placeholder: "Type your question about Software Engineering...",
      btn_send: "Send",

      seg_hint: "Check the sections you want to display:",
      welcome_cat: (catName) =>
        `Showing topics for <strong>${catName}</strong>. Pick a card above or type your question below.`,
      welcome_default:
        "Hi! I'm <strong>PotroBot</strong>. Pick any card above or type your question about Software Engineering at ITSON.",
      fallback:
        "I couldn't find exact details for that query in the official knowledge base. For direct assistance, please contact the program coordinator in Ciudad Obregón:<br><br><strong>Mtra. Martha Eloisa Larrínaga H.</strong><br>Office 31 · Building 1800<br>Email: <a href='mailto:isw-obregon@itson.edu.mx'>isw-obregon@itson.edu.mx</a><br>Phone: +52 (644) 410-90-01 ext. 1531",

      foot_col1: "Explore",
      foot_col2: "Obregón Contact",
      foot_col3: "Other Campuses",
      foot_campus_obregon: "Náinari Campus · Building 1800",
      foot_campus_guaymas: "Guaymas Campus",
      foot_campus_navojoa: "Navojoa Campus",
      foot_copy: "© 2026 Instituto Tecnológico de Sonora · Software Engineering"
    }
  };

  /* 32-Topic Bilingual Knowledge Bank (BANK) with Segmented Sections */
  const BANK = [
    {
      id: 1,
      cat: "carrera",
      keys: ["que es", "ingenieria en software", "trata", "objetivo", "isw", "what is", "about"],
      q: {
        es: "¿De qué trata Ingeniería en Software (ISW)?",
        en: "What is Software Engineering (ISW) about?"
      },
      intro: {
        es: "La Licenciatura en Ingeniería en Software (ISW) forma profesionales especializados en diseñar, desarrollar, probar y mantener sistemas tecnológicos de alta calidad.",
        en: "The Bachelor's in Software Engineering (ISW) trains professionals specialized in designing, developing, testing, and maintaining high-quality technological systems."
      },
      sections: [
        {
          title: { es: "Enfoque técnico", en: "Technical focus" },
          body: {
            es: "Abarca análisis de requisitos, arquitectura de software, desarrollo web/móvil, bases de datos, calidad (QA) y cómputo en la nube.",
            en: "Covers requirements analysis, software architecture, web/mobile development, databases, quality assurance (QA), and cloud computing."
          }
        },
        {
          title: { es: "Diferencia con otras carreras", en: "Difference from other majors" },
          body: {
            es: "A diferencia de carreras enfocadas solo en hardware o soporte, ISW se centra en la ingeniería de procesos, métricas, liderazgo de equipos ágiles y construcción escalable de software.",
            en: "Unlike majors focused solely on hardware or IT support, ISW focuses on process engineering, metrics, agile team leadership, and scalable software construction."
          }
        }
      ]
    },
    {
      id: 2,
      cat: "carrera",
      keys: ["duracion", "semestres", "anos", "cuanto dura", "duration", "semesters", "years"],
      q: {
        es: "¿Cuánto dura la carrera y cuál es su modalidad?",
        en: "How long is the program and what is its format?"
      },
      intro: {
        es: "El plan de estudios está diseñado para cursarse en 8 semestres (4 años) bajo un modelo educativo por competencias.",
        en: "The curriculum is designed to be completed in 8 semesters (4 years) under a competency-based educational model."
      },
      sections: [
        {
          title: { es: "Estructura semestral", en: "Semester structure" },
          body: {
            es: "Cada semestre integra asignaturas teóricas y laboratorios prácticos donde desarrollas proyectos reales en equipo.",
            en: "Each semester combines theoretical courses and hands-on labs where you build real team projects."
          }
        },
        {
          title: { es: "Flexibilidad de carga", en: "Course load flexibility" },
          body: {
            es: "Puedes adelantar o ajustar tu carga académica por bloques con acompañamiento de tu tutor asignado.",
            en: "You can advance or adjust your course load per block with guidance from your assigned faculty advisor."
          }
        }
      ]
    },
    {
      id: 3,
      cat: "carrera",
      keys: ["experiencia previa", "saber programar", "desde cero", "sin saber", "prior experience", "scratch"],
      q: {
        es: "¿Necesito saber programar antes de entrar?",
        en: "Do I need to know how to code before enrolling?"
      },
      intro: {
        es: "No necesitas experiencia previa en programación para ingresar a Ingeniería en Software.",
        en: "You do not need any prior programming experience to enroll in Software Engineering."
      },
      sections: [
        {
          title: { es: "Primeros semestres", en: "First semesters" },
          body: {
            es: "Comienzas desde fundamentos de lógica computacional, algoritmos y programación estructurada paso a paso.",
            en: "You start from computational logic fundamentals, algorithms, and structured programming step by step."
          }
        },
        {
          title: { es: "Apoyo académico", en: "Academic support" },
          body: {
            es: "Cuentas con talleres de refuerzo, asesorías de pares y laboratorios en el Edificio 1800 desde el primer día.",
            en: "You have access to reinforcement workshops, peer tutoring, and labs in Building 1800 from day one."
          }
        }
      ]
    },
    {
      id: 4,
      cat: "carrera",
      keys: ["lenguajes", "tecnologias", "herramientas", "java", "python", "web", "languages", "technologies"],
      q: {
        es: "¿Qué lenguajes y tecnologías se aprenden?",
        en: "What programming languages and technologies are taught?"
      },
      intro: {
        es: "Durante la carrera dominas múltiples paradigmas y stacks utilizados actualmente en la industria global.",
        en: "Throughout the degree you master multiple paradigms and stacks currently used in the global tech industry."
      },
      sections: [
        {
          title: { es: "Lenguajes base", en: "Core languages" },
          body: {
            es: "Java, Python, C#, JavaScript/TypeScript y SQL para desarrollo orientado a objetos, backend y análisis de datos.",
            en: "Java, Python, C#, JavaScript/TypeScript, and SQL for object-oriented development, backend, and data analysis."
          }
        },
        {
          title: { es: "Frameworks y DevOps", en: "Frameworks & DevOps" },
          body: {
            es: "HTML5/CSS3, React, Node.js, desarrollo móvil Android/iOS, control de versiones con Git/GitHub, Docker y despliegues en la nube.",
            en: "HTML5/CSS3, React, Node.js, Android/iOS mobile development, Git/GitHub version control, Docker, and cloud deployments."
          }
        }
      ]
    },
    {
      id: 5,
      cat: "carrera",
      keys: ["plan de estudios", "materias", "curricula", "reticula", "pdf", "curriculum", "courses"],
      q: {
        es: "¿Dónde consulto el plan de estudios completo?",
        en: "Where can I check the full curriculum?"
      },
      intro: {
        es: "Puedes explorar la malla curricular interactiva semestre por semestre directamente en este portal.",
        en: "You can explore the interactive semester-by-semester curriculum directly on this portal."
      },
      sections: [
        {
          title: { es: "Consulta en línea y PDF", en: "Online view & PDF" },
          body: {
            es: "Visita la sección <a href='plan.html'>Plan de estudios</a> para filtrar materias por semestre, ver créditos y descargar el documento oficial <strong>PlanISW.pdf</strong>.",
            en: "Visit the <a href='plan.html'>Curriculum</a> section to filter courses by semester, view credits, and download the official <strong>PlanISW.pdf</strong>."
          }
        }
      ]
    },
    {
      id: 6,
      cat: "carrera",
      keys: ["campus", "unidades", "donde se imparte", "obregon", "guaymas", "navojoa", "campuses"],
      q: {
        es: "¿En qué campus de ITSON se imparte ISW?",
        en: "At which ITSON campuses is ISW offered?"
      },
      intro: {
        es: "Ingeniería en Software está disponible en tres unidades académicas de ITSON en Sonora.",
        en: "Software Engineering is available across three ITSON academic units in Sonora."
      },
      sections: [
        {
          title: { es: "Campus Ciudad Obregón", en: "Ciudad Obregón Campus" },
          body: {
            es: "Unidad Náinari, Edificio LV-1800 (sede principal con laboratorios especializados y coordinación ISW en Cubículo 31).",
            en: "Náinari Unit, Building LV-1800 (main hub with specialized labs and ISW coordination in Office 31)."
          }
        },
        {
          title: { es: "Campus Guaymas y Navojoa", en: "Guaymas & Navojoa Campuses" },
          body: {
            es: "También puedes cursar el programa completo en Unidad Guaymas y Unidad Navojoa con el mismo plan acreditado.",
            en: "You can also take the full degree at Guaymas Unit and Navojoa Unit under the same accredited curriculum."
          }
        }
      ]
    },
    {
      id: 7,
      cat: "carrera",
      keys: ["acreditacion", "calidad", "ciees", "cacei", "validez", "accreditation"],
      q: {
        es: "¿La carrera cuenta con acreditación de calidad?",
        en: "Is the degree accredited for quality?"
      },
      intro: {
        es: "Sí, Ingeniería en Software en ITSON es un programa reconocido por su calidad académica nacional e internacional.",
        en: "Yes, Software Engineering at ITSON is recognized for its national and international academic quality."
      },
      sections: [
        {
          title: { es: "Organismos evaluadores", en: "Accrediting bodies" },
          body: {
            es: "Cuenta con acreditación vigente ante organismos reconocidos como CACEI / CIEES, lo que facilita movilidad estudiantil y reconocimiento profesional.",
            en: "Holds active accreditation from recognized bodies such as CACEI / CIEES, supporting student mobility and professional recognition."
          }
        }
      ]
    },
    {
      id: 8,
      cat: "admision",
      keys: ["como me inscribo", "proceso de admision", "pasos", "ingreso", "convocatoria", "apply", "admission"],
      q: {
        es: "¿Cuáles son los pasos para ingresar a ITSON?",
        en: "What are the steps to apply to ITSON?"
      },
      intro: {
        es: "El proceso de admisión se realiza en cuatro etapas principales a través del portal institucional.",
        en: "The admissions process takes place in four main stages through the institutional portal."
      },
      sections: [
        {
          title: { es: "1. Registro y documentos", en: "1. Registration & documents" },
          body: {
            es: "Crea tu solicitud en <a href='https://www.itson.mx/admisiones' target='_blank' rel='noopener'>itson.mx/admisiones</a> y sube tu CURP, acta de nacimiento y constancia o certificado de preparatoria.",
            en: "Create your application at <a href='https://www.itson.mx/admisiones' target='_blank' rel='noopener'>itson.mx/admisiones</a> and upload your ID/CURP, birth certificate, and high school transcript."
          }
        },
        {
          title: { es: "2. Evaluación diagnóstica", en: "2. Diagnostic assessment" },
          body: {
            es: "Presenta la evaluación diagnóstica institucional en la fecha asignada (modalidad en línea o presencial según convocatoria).",
            en: "Complete the institutional diagnostic assessment on your assigned date (online or on-campus per the call)."
          }
        },
        {
          title: { es: "3. Resultados e inscripción", en: "3. Results & enrollment" },
          body: {
            es: "Consulta la lista de aceptados en el portal, realiza tu pago de inscripción y selecciona tus horarios de primer semestre.",
            en: "Check admitted results on the portal, complete enrollment payment, and select your first-semester schedule."
          }
        }
      ]
    },
    {
      id: 9,
      cat: "admision",
      keys: ["fechas", "cuando inicia", "agosto", "enero", "calendario", "dates", "when"],
      q: {
        es: "¿Cuándo inician las convocatorias y clases?",
        en: "When do applications and classes start?"
      },
      intro: {
        es: "ITSON abre su convocatoria principal de nuevo ingreso durante el primer semestre del año para iniciar clases en agosto.",
        en: "ITSON opens its main freshman admissions cycle during the first half of the year to begin classes in August."
      },
      sections: [
        {
          title: { es: "Periodo agosto–diciembre", en: "August–December term" },
          body: {
            es: "El registro suele abrir entre febrero y junio, con arranque oficial de cursos en la segunda mitad de agosto.",
            en: "Registration typically opens between February and June, with classes officially starting in mid-to-late August."
          }
        },
        {
          title: { es: "Ingreso en enero", en: "January intake" },
          body: {
            es: "También se habilita convocatoria complementaria entre octubre y diciembre para iniciar en el ciclo de enero.",
            en: "A supplementary admissions window also opens between October and December for the January intake."
          }
        }
      ]
    },
    {
      id: 10,
      cat: "admision",
      keys: ["requisitos", "documentos", "papeles", "certificado", "preparatoria", "requirements", "documents"],
      q: {
        es: "¿Qué documentos necesito para mi registro?",
        en: "What documents do I need to register?"
      },
      intro: {
        es: "Para completar tu expediente de aspirante necesitarás documentación básica en formato digital y posteriormente original.",
        en: "To complete your applicant file you will need basic documentation in digital format and later original copies."
      },
      sections: [
        {
          title: { es: "Documentación básica", en: "Basic documentation" },
          body: {
            es: "CURP actualizada, acta de nacimiento, identificación oficial con fotografía y constancia de estudios de bachillerato (o certificado completo).",
            en: "Updated CURP, birth certificate, photo ID, and high school enrollment proof (or full diploma/certificate)."
          }
        }
      ]
    },
    {
      id: 11,
      cat: "admision",
      keys: ["evaluacion diagnostica", "examen", "prueba", "puntaje", "assessment", "test"],
      q: {
        es: "¿En qué consiste la evaluación diagnóstica?",
        en: "What does the diagnostic assessment cover?"
      },
      intro: {
        es: "Es una valoración académica institucional diseñada para conocer tu perfil de ingreso y ubicarte en cursos de nivelación si los requieres.",
        en: "It is an institutional academic assessment designed to understand your incoming profile and place you in leveling courses if needed."
      },
      sections: [
        {
          title: { es: "Áreas evaluadas", en: "Assessed areas" },
          body: {
            es: "Evalúa razonamiento matemático, comprensión lectora, pensamiento analítico e inglés diagnóstico.",
            en: "Evaluates mathematical reasoning, reading comprehension, analytical thinking, and diagnostic English."
          }
        }
      ]
    },
    {
      id: 12,
      cat: "admision",
      keys: ["costos", "colegiatura", "cuanto cuesta", "inscripcion", "precio", "tuition", "cost", "fees"],
      q: {
        es: "¿Cuál es el costo aproximado de inscripción y colegiatura?",
        en: "What is the approximate enrollment and tuition cost?"
      },
      intro: {
        es: "ITSON es una universidad pública autónoma con cuotas semestrales accesibles calculadas según la carga de créditos inscritos.",
        en: "ITSON is an autonomous public university with affordable semester fees calculated based on enrolled credits."
      },
      sections: [
        {
          title: { es: "Esquema de pago", en: "Payment scheme" },
          body: {
            es: "El pago comprende cuota de inscripción semestral y parcialidades por créditos; además puedes aplicar a becas que cubren desde el 25% hasta el 100%.",
            en: "Fees include semester enrollment and credit-based installments; you can also apply for scholarships covering 25% up to 100%."
          }
        }
      ]
    },
    {
      id: 13,
      cat: "admision",
      keys: ["revalidacion", "equivalencia", "cambio de carrera", "otra universidad", "transfer"],
      q: {
        es: "¿Puedo revalidar materias de otra universidad o carrera?",
        en: "Can I transfer credits from another university or major?"
      },
      intro: {
        es: "Sí, ITSON cuenta con trámites de equivalencia interna y revalidación externa de estudios.",
        en: "Yes, ITSON offers internal credit equivalence and external transfer credit procedures."
      },
      sections: [
        {
          title: { es: "Trámite en Registro Escolar", en: "Registrar procedure" },
          body: {
            es: "Debes presentar tu kardex oficial y programas de estudio ante Registro Escolar y la coordinación de ISW para dictaminar las materias acreditables.",
            en: "Submit your official transcript and course syllabi to Student Records and ISW coordination to evaluate transferable courses."
          }
        }
      ]
    },
    {
      id: 14,
      cat: "becas",
      keys: ["becas", "tipos de beca", "apoyos economicos", "scholarships", "financial aid"],
      q: {
        es: "¿Qué tipos de becas ofrece ITSON?",
        en: "What types of scholarships does ITSON offer?"
      },
      intro: {
        es: "Existen múltiples programas de becas institucionales y externas para apoyar tu permanencia universitaria.",
        en: "Multiple institutional and external scholarship programs are available to support your university studies."
      },
      sections: [
        {
          title: { es: "Becas institucionales", en: "Institutional scholarships" },
          body: {
            es: "Beca Académica (por promedio), Beca Socioeconómica, Beca Deportiva, Beca Cultural y Beca de Apoyo al Talento.",
            en: "Academic Merit Scholarship, Socioeconomic Aid, Athletic Scholarship, Cultural Scholarship, and Talent Support."
          }
        },
        {
          title: { es: "Convocatorias externas", en: "External grants" },
          body: {
            es: "Acceso a programas estatales y federales como Jóvenes Escribiendo el Futuro y becas de vinculación empresarial. Revisa detalles en <a href='supports.html'>Apoyos</a>.",
            en: "Access to state and federal grants such as Jóvenes Escribiendo el Futuro and corporate scholarships. See details in <a href='supports.html'>Financial Aid</a>."
          }
        }
      ]
    },
    {
      id: 15,
      cat: "becas",
      keys: ["beca nuevo ingreso", "primer semestre", "promedio preparatoria", "freshman scholarship"],
      q: {
        es: "¿Puedo solicitar beca desde primer semestre?",
        en: "Can I apply for a scholarship in my first semester?"
      },
      intro: {
        es: "Sí, los alumnos de nuevo ingreso pueden postularse a becas institucionales desde su primer ciclo.",
        en: "Yes, incoming freshmen can apply for institutional scholarships starting in their very first term."
      },
      sections: [
        {
          title: { es: "Criterios de solicitud", en: "Application criteria" },
          body: {
            es: "Se considera tu promedio general de bachillerato, estudio socioeconómico o trayectoria deportiva/cultural certificada.",
            en: "Your high school GPA, socioeconomic assessment, or certified athletic/cultural background is evaluated."
          }
        }
      ]
    },
    {
      id: 16,
      cat: "becas",
      keys: ["mantener beca", "promedio minimo", "renovar", "keep scholarship", "gpa"],
      q: {
        es: "¿Qué promedio necesito para conservar mi beca?",
        en: "What GPA do I need to keep my scholarship?"
      },
      intro: {
        es: "Para renovar una beca institucional debes mantener regularidad académica y cumplir con el promedio establecido por cada modalidad.",
        en: "To renew an institutional scholarship you must remain a regular student and meet the GPA set for your specific grant."
      },
      sections: [
        {
          title: { es: "Condiciones habituales", en: "Standard conditions" },
          body: {
            es: "Generalmente se solicita aprobar todas las materias del semestre (sin reprobadas) y mantener promedio mínimo de 8.5 o 9.0 según el tipo de beca.",
            en: "Typically requires passing all semester courses (zero failed courses) and maintaining a minimum GPA of 8.5 or 9.0 depending on the scholarship."
          }
        }
      ]
    },
    {
      id: 17,
      cat: "becas",
      keys: ["descuento", "convenio", "familiar", "hermanos", "discount"],
      q: {
        es: "¿Existen descuentos por convenio o familiares en ITSON?",
        en: "Are there institutional agreements or family discounts?"
      },
      intro: {
        es: "ITSON mantiene convenios con instituciones educativas, empresas y organismos públicos que otorgan porcentajes de descuento.",
        en: "ITSON maintains agreements with educational institutions, companies, and public agencies offering tuition discounts."
      },
      sections: [
        {
          title: { es: "Cómo validarlo", en: "How to validate" },
          body: {
            es: "Consulta el catálogo de convenios vigentes en el Departamento de Crédito y Cobranza o en la sección <a href='supports.html'>Apoyos</a>.",
            en: "Check active agreements at the Credit & Collections Department or in the <a href='supports.html'>Financial Aid</a> section."
          }
        }
      ]
    },
    {
      id: 18,
      cat: "campus",
      keys: ["edificio 1800", "donde esta", "ubicacion", "nainari", "laboratorios", "building 1800"],
      q: {
        es: "¿Dónde está el Edificio 1800 en Campus Náinari?",
        en: "Where is Building 1800 on Náinari Campus?"
      },
      intro: {
        es: "El Edificio LV-1800 se ubica en el sector noroeste de Unidad Náinari, justo entre el Polideportivo y las canchas deportivas.",
        en: "Building LV-1800 is located in the northwest sector of Náinari Unit, right between the Polideportivo and the sports courts."
      },
      sections: [
        {
          title: { es: "Acceso más rápido", en: "Fastest entrance" },
          body: {
            es: "Entrando por Calle Kino junto al Polideportivo caminarás menos de 2 minutos. Puedes trazar la ruta exacta en <a href='itson-paths.html'>Campus</a>.",
            en: "Entering via Calle Kino next to the Polideportivo is under a 2-minute walk. Trace the exact path in <a href='itson-paths.html'>Campus</a>."
          }
        }
      ]
    },
    {
      id: 19,
      cat: "campus",
      keys: ["camion", "rutas", "transporte", "une", "llegar", "bus", "transit"],
      q: {
        es: "¿Qué rutas de camión llegan al Campus Náinari?",
        en: "Which bus routes go to Náinari Campus?"
      },
      intro: {
        es: "Varias líneas del transporte urbano UNE conectan distintos puntos de Ciudad Obregón con Unidad Náinari.",
        en: "Several UNE urban bus lines connect different areas of Ciudad Obregón with Náinari Unit."
      },
      sections: [
        {
          title: { es: "Líneas principales", en: "Main lines" },
          body: {
            es: "Línea 1, Línea 3, Línea 4, Línea 7, Línea 10 y Línea 12 tienen paradas sobre Calle Kino y Ave. Antonio Caso. Revisa el mapa en <a href='paths.html'>Rutas</a>.",
            en: "Line 1, Line 3, Line 4, Line 7, Line 10, and Line 12 stop along Calle Kino and Ave. Antonio Caso. Check the map in <a href='paths.html'>Routes</a>."
          }
        }
      ]
    },
    {
      id: 20,
      cat: "campus",
      keys: ["horarios", "turno", "matutino", "vespertino", "clases", "schedule", "shift"],
      q: {
        es: "¿Cuáles son los horarios de clase en ISW?",
        en: "What are the class schedules in ISW?"
      },
      intro: {
        es: "El sistema universitario permite armar horarios flexibles con bloques matutinos y vespertinos.",
        en: "The university system allows you to build flexible schedules with morning and afternoon blocks."
      },
      sections: [
        {
          title: { es: "Franjas horarias", en: "Time slots" },
          body: {
            es: "Las clases se programan generalmente entre las 07:00 y las 21:00 horas, permitiéndote combinar estudio con actividades deportivas o laborales en semestres avanzados.",
            en: "Classes are generally scheduled between 7:00 AM and 9:00 PM, allowing you to balance studies with sports or part-time work in upper semesters."
          }
        }
      ]
    },
    {
      id: 21,
      cat: "campus",
      keys: ["laptop", "computadora", "equipo", "requisitos pc", "computer"],
      q: {
        es: "¿Necesito comprar una laptop desde primer día?",
        en: "Do I need to buy a laptop on day one?"
      },
      intro: {
        es: "No es obligatorio tener laptop propia desde el primer día, ya que los laboratorios del Edificio 1800 cuentan con equipo de cómputo completo.",
        en: "Owning a laptop on day one is not mandatory, as Building 1800 labs are equipped with full workstations."
      },
      sections: [
        {
          title: { es: "Recomendación para semestres intermedios", en: "Recommendation for mid-program" },
          body: {
            es: "Contar con una laptop con al menos 16 GB de RAM y procesador moderno (Core i5/Ryzen 5 o superior) resulta muy práctico para proyectos en equipo fuera de horario de laboratorio.",
            en: "Having a laptop with at least 16 GB RAM and a modern CPU (Core i5/Ryzen 5 or higher) is very helpful for team projects outside lab hours."
          }
        }
      ]
    },
    {
      id: 22,
      cat: "campus",
      keys: ["biblioteca", "libros", "estudio", "salas", "library"],
      q: {
        es: "¿Qué servicios ofrece la Biblioteca Central?",
        en: "What services does the Central Library offer?"
      },
      intro: {
        es: "La Biblioteca Central de Unidad Náinari ofrece espacios climatizados y recursos digitales especializados en ingeniería.",
        en: "The Náinari Unit Central Library provides air-conditioned spaces and specialized digital engineering resources."
      },
      sections: [
        {
          title: { es: "Recursos disponibles", en: "Available resources" },
          body: {
            es: "Préstamo de bibliografía técnica, salas de estudio grupal reservables con credencial, computadoras de consulta y acceso a IEEE Xplore / ACM.",
            en: "Technical book loans, group study rooms bookable with student ID, workstation access, and IEEE Xplore / ACM databases."
          }
        }
      ]
    },
    {
      id: 23,
      cat: "campus",
      keys: ["tutorias", "asesoria", "tutor", "ayuda academica", "tutoring", "advisor"],
      q: {
        es: "¿Cómo funcionan las tutorías académicas?",
        en: "How does academic advising work?"
      },
      intro: {
        es: "Al ingresar se te asigna un profesor tutor de Ingeniería en Software que te acompaña durante toda tu trayectoria.",
        en: "Upon enrolling you are assigned an ISW faculty advisor who guides you throughout your entire degree."
      },
      sections: [
        {
          title: { es: "Acompañamiento personalizado", en: "Personalized guidance" },
          body: {
            es: "Te orienta en la selección de materias, carga académica, canalización a asesorías de matemáticas/programación y trámites de titulación.",
            en: "Helps with course selection, workload planning, math/coding tutoring referrals, and graduation procedures."
          }
        }
      ]
    },
    {
      id: 24,
      cat: "campus",
      keys: ["deportes", "cultura", "talleres", "gimnasio", "alberca", "sports", "culture"],
      q: {
        es: "¿Hay actividades deportivas y culturales?",
        en: "Are there sports and cultural activities?"
      },
      intro: {
        es: "ITSON impulsa la formación integral con selecciones representativas, gimnasios, alberca olímpica y talleres artísticos.",
        en: "ITSON promotes holistic education with varsity teams, gyms, an Olympic pool, and arts workshops."
      },
      sections: [
        {
          title: { es: "Instalaciones en Náinari", en: "Náinari facilities" },
          body: {
            es: "Puedes inscribirte a fútbol, básquetbol, voleibol, natación, atletismo, música, teatro o danza, además de liberar créditos de formación integral.",
            en: "Join soccer, basketball, volleyball, swimming, track, music, theater, or dance, while earning holistic education credits."
          }
        }
      ]
    },
    {
      id: 25,
      cat: "campus",
      keys: ["wifi", "internet", "correo institucional", "office", "software", "licenses"],
      q: {
        es: "¿Qué beneficios digitales tengo como alumno ITSON?",
        en: "What digital perks do I get as an ITSON student?"
      },
      intro: {
        es: "Con tu matrícula institucional accedes a conectividad en todo el campus y licencias profesionales sin costo.",
        en: "With your student ID you get campus-wide Wi-Fi and free professional software licenses."
      },
      sections: [
        {
          title: { es: "Licencias y plataformas", en: "Licenses & platforms" },
          body: {
            es: "Red Wi-Fi institucional, correo @potros.itson.edu.mx, suite Microsoft 365, GitHub Student Developer Pack, JetBrains educativo y créditos en la nube.",
            en: "Campus Wi-Fi, @potros.itson.edu.mx email, Microsoft 365 suite, GitHub Student Developer Pack, educational JetBrains, and cloud credits."
          }
        }
      ]
    },
    {
      id: 26,
      cat: "egreso",
      keys: ["practicas profesionales", "estancias", "empresas", "industria", "internships"],
      q: {
        es: "¿Cómo son las prácticas profesionales en ISW?",
        en: "How do professional internships work in ISW?"
      },
      intro: {
        es: "En los últimos semestres realizas prácticas profesionales integrándote a equipos reales de desarrollo en empresas tecnológicas.",
        en: "In your final semesters you complete professional internships by joining real development teams at tech companies."
      },
      sections: [
        {
          title: { es: "Vinculación empresarial", en: "Industry partnerships" },
          body: {
            es: "ITSON mantiene convenios con empresas de software locales, nacionales e internacionales donde muchos estudiantes reciben oferta laboral antes de graduarse.",
            en: "ITSON partners with local, national, and global software firms where many students receive full-time job offers before graduating."
          }
        }
      ]
    },
    {
      id: 27,
      cat: "egreso",
      keys: ["servicio social", "horas", "comunidad", "social service"],
      q: {
        es: "¿Cuándo se realiza el servicio social?",
        en: "When do I complete social service?"
      },
      intro: {
        es: "El servicio social es un requisito formativo que puedes iniciar una vez cubierto el porcentaje de créditos establecido por reglamento.",
        en: "Social service is a graduation requirement you can start once you reach the required credit threshold."
      },
      sections: [
        {
          title: { es: "Proyectos tecnológicos", en: "Tech-focused projects" },
          body: {
            es: "Puedes participar en proyectos de impacto social desarrollando sistemas, sitios web o capacitación digital para instituciones educativas y comunitarias.",
            en: "You can join social-impact projects building systems, websites, or digital literacy programs for schools and community organizations."
          }
        }
      ]
    },
    {
      id: 28,
      cat: "egreso",
      keys: ["intercambio", "movilidad", "extranjero", "otro pais", "exchange", "abroad"],
      q: {
        es: "¿Puedo hacer intercambio estudiantil nacional o internacional?",
        en: "Can I go on a national or international student exchange?"
      },
      intro: {
        es: "Sí, ITSON cuenta con programas de movilidad académica para cursar un semestre en universidades de México y el extranjero.",
        en: "Yes, ITSON offers academic mobility programs to study a semester at universities in Mexico and abroad."
      },
      sections: [
        {
          title: { es: "Destinos y requisitos", en: "Destinations & requirements" },
          body: {
            es: "Existen convenios en Estados Unidos, Canadá, España, Colombia, Chile y universidades ANUIES; se requiere promedio competitivo y avance semestral regular.",
            en: "Agreements include universities in the US, Canada, Spain, Colombia, Chile, and ANUIES institutions; requires a competitive GPA and regular academic standing."
          }
        }
      ]
    },
    {
      id: 29,
      cat: "egreso",
      keys: ["titulacion", "graduacion", "opciones de titulacion", "tesis", "egel", "graduation"],
      q: {
        es: "¿Cuáles son las opciones de titulación?",
        en: "What are the graduation options?"
      },
      intro: {
        es: "ITSON ofrece diversas modalidades de titulación para que elijas la que mejor se adapte a tu perfil profesional.",
        en: "ITSON offers several graduation pathways so you can pick the one that best fits your career profile."
      },
      sections: [
        {
          title: { es: "Modalidades principales", en: "Main pathways" },
          body: {
            es: "Titulación por promedio (excelencia académica), examen general de egreso (EGEL-CENEVAL), proyecto profesional / tesis o estudios de posgrado.",
            en: "GPA-based honors graduation, general exit exam (EGEL-CENEVAL), professional capstone project/thesis, or graduate coursework."
          }
        }
      ]
    },
    {
      id: 30,
      cat: "egreso",
      keys: ["campo laboral", "trabajo", "empleabilidad", "sueldo", "puestos", "jobs", "career"],
      q: {
        es: "¿En qué puedo trabajar al egresar de ISW?",
        en: "What jobs can I get after graduating from ISW?"
      },
      intro: {
        es: "La Ingeniería en Software tiene una de las tasas de empleabilidad y crecimiento salarial más altas a nivel global.",
        en: "Software Engineering has one of the highest employability and salary growth rates worldwide."
      },
      sections: [
        {
          title: { es: "Roles profesionales", en: "Career roles" },
          body: {
            es: "Desarrollador Full-Stack, Ingeniero Backend/Frontend, Arquitecto de Software, Ingeniero DevOps / Cloud, Líder Técnico (Tech Lead), Ingeniero QA o emprendedor tecnológico.",
            en: "Full-Stack Developer, Backend/Frontend Engineer, Software Architect, DevOps / Cloud Engineer, Tech Lead, QA Engineer, or tech founder."
          }
        }
      ]
    },
    {
      id: 31,
      cat: "egreso",
      keys: ["ingles", "idioma", "requisito ingles", "certificacion", "english"],
      q: {
        es: "¿Qué nivel de inglés se solicita para egresar?",
        en: "What English level is required to graduate?"
      },
      intro: {
        es: "El dominio del inglés técnico es clave en la industria del software y forma parte de los requisitos de egreso.",
        en: "Technical English proficiency is key in the software industry and is part of graduation requirements."
      },
      sections: [
        {
          title: { es: "Acreditación del idioma", en: "Language accreditation" },
          body: {
            es: "Puedes acreditar el nivel requerido mediante los cursos del Centro de Idiomas ITSON (edificio circular CISCO) o presentando una certificación internacional vigente.",
            en: "You can fulfill the requirement through ITSON Language Center courses (circular CISCO building) or an accredited international exam."
          }
        }
      ]
    },
    {
      id: 32,
      cat: "campus",
      keys: ["contacto", "coordinadora", "cubiculo 31", "telefono", "correo", "contact", "coordinator"],
      q: {
        es: "¿Con quién me comunico para atención directa en ISW?",
        en: "Who do I contact for direct ISW program assistance?"
      },
      intro: {
        es: "Para orientación personalizada sobre el programa en Ciudad Obregón puedes contactar directamente a la coordinación.",
        en: "For personalized guidance about the program in Ciudad Obregón you can contact program coordination directly."
      },
      sections: [
        {
          title: { es: "Datos de contacto Obregón", en: "Obregón contact details" },
          body: {
            es: "<strong>Mtra. Martha Eloisa Larrínaga H.</strong> · Cubículo 31, Edificio 1800 (Campus Náinari).<br>Correo: <a href='mailto:isw-obregon@itson.edu.mx'>isw-obregon@itson.edu.mx</a> · Tel: +52 (644) 410-90-01 ext. 1531.",
            en: "<strong>Mtra. Martha Eloisa Larrínaga H.</strong> · Office 31, Building 1800 (Náinari Campus).<br>Email: <a href='mailto:isw-obregon@itson.edu.mx'>isw-obregon@itson.edu.mx</a> · Phone: +52 (644) 410-90-01 ext. 1531."
          }
        }
      ]
    }
  ];

  let currentLang = localStorage.getItem("lang") === "en" ? "en" : "es";
  let activeCategory = "all";
  let msgs = [];

  const chatEl = document.getElementById("chat");
  const trackEl = document.getElementById("track");
  const trackViewport = document.getElementById("trackViewport");
  const chipsWrap = document.getElementById("chips");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  /* ASCII Card Scanner Generator */
  function buildAsciiArt(item, lang) {
    const code = String(item.id).padStart(2, "0");
    const cat = item.cat.toUpperCase();
    const label = lang === "en" ? "ISW::FAQ_NODE" : "ISW::NODO_FAQ";
    return [
      `+---------------------------+`,
      `| ${label} #${code} [${cat}]`,
      `| 01001001 01010011 01010111 |`,
      `| >> SCANNING KNOWLEDGE...  |`,
      `| [||||||||||||||||||||100%]|`,
      `+---------------------------+`
    ].join("\n");
  }

  /* Render Manual Horizontal FAQ Cards (.track — NO autoScroll) */
  function renderTrackCards() {
    if (!trackEl) return;
    const dict = UI_I18N[currentLang];
    const filtered =
      activeCategory === "all"
        ? BANK
        : BANK.filter((item) => item.cat === activeCategory);

    trackEl.innerHTML = filtered
      .map((item) => {
        const catKey = `cat_${item.cat}`;
        const catLabel = dict[catKey] || item.cat;
        const num = String(item.id).padStart(2, "0");
        return `
          <button type="button" class="faq-card" data-faq-id="${item.id}">
            <div class="faq-card-top">
              <span class="faq-cat-tag">${catLabel}</span>
              <span class="faq-num">#${num}</span>
            </div>
            <h3>${item.q[currentLang]}</h3>
            <span class="faq-card-go">${dict.card_ask}</span>
            <div class="ascii-scanner" aria-hidden="true">
              <div class="ascii-scanline"></div>
              <pre>${buildAsciiArt(item, currentLang)}</pre>
            </div>
          </button>
        `;
      })
      .join("");

    if (trackViewport) {
      trackViewport.scrollTo({ left: 0, behavior: "smooth" });
    }

    trackEl.querySelectorAll(".faq-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = Number(card.getAttribute("data-faq-id"));
        const entry = BANK.find((b) => b.id === id);
        if (!entry) return;
        card.classList.add("is-scanning");
        setTimeout(() => card.classList.remove("is-scanning"), 450);
        askBankItem(entry);
      });
    });
  }

  /* Render Segmented Bot Bubble with Interactive Section Checkboxes */
  function appendSegmentedBotReply(entry) {
    const dict = UI_I18N[currentLang];
    const uid = `seg_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const sections = entry.sections || [];

    const checkboxesHtml = sections
      .map((sec, idx) => {
        const checked = idx === 0 ? "checked" : "";
        const activeCls = idx === 0 ? " is-checked" : "";
        return `
          <label class="seg-pill-label${activeCls}" data-seg-label="${uid}_${idx}">
            <input type="checkbox" data-seg-target="${uid}_${idx}" ${checked}>
            <span>${sec.title[currentLang]}</span>
          </label>
        `;
      })
      .join("");

    const panelsHtml = sections
      .map((sec, idx) => {
        const hiddenAttr = idx === 0 ? "" : "hidden";
        return `
          <div class="seg-panel" id="${uid}_${idx}" ${hiddenAttr}>
            <span class="seg-panel-title">${sec.title[currentLang]}</span>
            <div>${sec.body[currentLang]}</div>
          </div>
        `;
      })
      .join("");

    const html = `
      <div class="seg-intro">${entry.intro[currentLang]}</div>
      ${
        sections.length > 0
          ? `
        <div class="seg-controls-wrap">
          <span class="seg-controls-hint">${dict.seg_hint}</span>
          <div class="seg-checkbox-group">${checkboxesHtml}</div>
        </div>
        <div class="seg-panels">${panelsHtml}</div>
      `
          : ""
      }
    `;

    pushMessage("bot", html, true);
  }

  function pushMessage(sender, content, isHtml = false) {
    msgs.push({ sender, content, isHtml });
    if (!chatEl) return;

    const bubble = document.createElement("div");
    bubble.className = `msg ${sender}`;
    if (isHtml) {
      bubble.innerHTML = content;
    } else {
      bubble.textContent = content;
    }

    // Bind section checkbox toggles inside this bubble
    bubble.querySelectorAll('input[type="checkbox"][data-seg-target]').forEach((cb) => {
      cb.addEventListener("change", () => {
        const targetId = cb.getAttribute("data-seg-target");
        const panel = bubble.querySelector(`#${targetId}`);
        const label = bubble.querySelector(`[data-seg-label="${targetId}"]`);
        if (panel) panel.hidden = !cb.checked;
        if (label) label.classList.toggle("is-checked", cb.checked);
      });
    });

    chatEl.appendChild(bubble);
    chatEl.scrollTop = chatEl.scrollHeight;
  }

  function clearConversation(welcomeHtml) {
    msgs = [];
    if (chatEl) {
      chatEl.innerHTML = "";
    }
    if (welcomeHtml) {
      pushMessage("bot", welcomeHtml, true);
    }
  }

  function askBankItem(entry) {
    pushMessage("user", entry.q[currentLang], false);
    setTimeout(() => {
      appendSegmentedBotReply(entry);
    }, 160);
  }

  function findBestBankMatch(query) {
    const clean = normalizeText(query);
    if (!clean) return null;

    let bestItem = null;
    let bestScore = 0;

    BANK.forEach((item) => {
      let score = 0;
      item.keys.forEach((kw) => {
        if (clean.includes(normalizeText(kw))) {
          score += kw.length > 5 ? 2 : 1;
        }
      });

      const qNorm = normalizeText(item.q[currentLang]);
      clean.split(/\s+/).forEach((word) => {
        if (word.length >= 4 && qNorm.includes(word)) {
          score += 1;
        }
      });

      if (score > bestScore) {
        bestScore = score;
        bestItem = item;
      }
    });

    return bestScore > 0 ? bestItem : null;
  }

  function handleUserSubmit(rawText) {
    const text = rawText.trim();
    if (!text) return;

    pushMessage("user", text, false);
    const match = findBestBankMatch(text);

    setTimeout(() => {
      if (match) {
        appendSegmentedBotReply(match);
      } else {
        pushMessage("bot", UI_I18N[currentLang].fallback, true);
      }
    }, 180);
  }

  /* Category Chip Selection — Clears previous conversation immediately */
  if (chipsWrap) {
    chipsWrap.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const cat = chip.getAttribute("data-cat") || "all";
        activeCategory = cat;

        chipsWrap.querySelectorAll(".chip").forEach((c) => {
          c.classList.toggle("is-active", c === chip);
        });

        renderTrackCards();

        const dict = UI_I18N[currentLang];
        const catLabel = chip.textContent.trim();
        const welcome =
          cat === "all" ? dict.welcome_default : dict.welcome_cat(catLabel);
        clearConversation(welcome);
      });
    });
  }

  /* Manual Horizontal Track Prev / Next Controls */
  const prevTrackBtn = document.getElementById("trackPrevBtn");
  const nextTrackBtn = document.getElementById("trackNextBtn");

  if (prevTrackBtn && trackViewport) {
    prevTrackBtn.addEventListener("click", () => {
      trackViewport.scrollBy({ left: -282, behavior: "smooth" });
    });
  }

  if (nextTrackBtn && trackViewport) {
    nextTrackBtn.addEventListener("click", () => {
      trackViewport.scrollBy({ left: 282, behavior: "smooth" });
    });
  }

  /* Clear Chat & Form Submit */
  const clearChatBtn = document.getElementById("clearChatBtn");
  if (clearChatBtn) {
    clearChatBtn.addEventListener("click", () => {
      clearConversation(UI_I18N[currentLang].welcome_default);
    });
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleUserSubmit(chatInput.value);
      chatInput.value = "";
    });
  }

  /* Bilingual Sync with app.js */
  function applyBotLanguage(lang) {
    currentLang = lang === "en" ? "en" : "es";
    const dict = UI_I18N[currentLang];
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-bot-i18n]").forEach((el) => {
      const key = el.getAttribute("data-bot-i18n");
      if (dict[key] !== undefined && typeof dict[key] !== "function") {
        el.innerHTML = dict[key];
      }
    });

    if (chatInput) {
      chatInput.placeholder = dict.placeholder;
    }

    renderTrackCards();
    if (msgs.length <= 1) {
      clearConversation(dict.welcome_default);
    }
  }

  window.addEventListener("itson:langchange", (e) => {
    if (e.detail && e.detail.lang) {
      applyBotLanguage(e.detail.lang);
    }
  });

  applyBotLanguage(currentLang);
})();