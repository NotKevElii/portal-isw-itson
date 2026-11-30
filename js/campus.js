/* =========================================================
   js/campus.js — Interactive 3D Top-Down Campus Náinari Map
   ========================================================= */

(function () {
  const CAMPUS_I18N = {
    es: {
      pageTitle: "Campus Náinari — Ingeniería en Software · ITSON",
      nav_isw: "ISW",
      nav_campus: "Campus",
      nav_paths: "Rutas",
      nav_bot: "Asistente virtual",
      nav_supports: "Apoyos",
      nav_plan: "Plan de estudios",

      eyebrow: "Unidad Náinari · Ciudad Obregón",
      hero_title: "Bienvenido al campus Nainari",
      hero_lead:
        "Ubica fácilmente el Edificio de Ingeniería en Software (LV-1800) y los puntos clave del campus con nuestro mapa 3D en vista superior y guía peatonal interactiva.",

      guide_title: "¿Primera vez en el campus? Así funciona:",
      guide_step_1:
        "<strong>1. Explora el mapa 3D:</strong> Arrastra para rotar, usa la rueda para acercar o haz clic en cualquier edificio o punto del plano para trazar cómo llegar al <strong>Edificio LV-1800 (Software)</strong>.",
      guide_step_2:
        '<strong>2. Sal desde Software:</strong> En el directorio inferior, presiona <em>"Cómo llegar"</em> en cualquier edificio para ver la ruta desde el LV-1800 hacia ese destino.',
      guide_step_3:
        "<strong>3. Llévalo contigo:</strong> Descarga el plano oficial en tu celular para consultarlo sin conexión.",

      badge_to_1800: "Ruta peatonal → Edificio LV-1800 (Software)",
      badge_from_1800: "Ruta desde Edificio LV-1800 → Destino seleccionado",
      btn_reset_view: "Vista superior 3D",
      btn_download_map: "⬇ Descargar Mapa",

      legend_1800: "Edificio LV-1800 (ISW)",
      legend_point: "Punto seleccionado",
      legend_path: "Ruta peatonal",
      canvas_hint:
        "Clic en un edificio o suelo para trazar ruta · Arrastra para girar · Rueda para zoom",

      panel_tag_to: "Cómo llegar a Software (LV-1800)",
      panel_tag_from: "Cómo llegar desde Software (LV-1800)",
      metric_dist: "Distancia aprox.",
      metric_time: "Caminata estimada",
      steps_heading: "Indicaciones paso a paso",
      quick_origins_lbl: "Accesos rápidos hacia el Edificio 1800:",

      dir_eyebrow: "Directorio Campus Náinari",
      dir_title: "Edificios y puntos clave del campus",
      dir_sub:
        'Selecciona <strong>"Cómo llegar"</strong> en cualquier tarjeta para trazar el recorrido peatonal desde el Edificio de Ingeniería en Software (LV-1800) hasta ese punto.',

      btn_how_to: "Cómo llegar desde LV-1800 →",
      btn_focus_1800: "Centrar en mapa 3D",
      tip_label: "Dato útil:",

      custom_point_name: "Punto seleccionado en el mapa",
      custom_point_sub: "Recorrido peatonal hacia el Edificio LV-1800",
      custom_steps: [
        "Desde el punto que marcaste en el plano, incorpórate al andador peatonal principal más cercano.",
        "Dirígete hacia el sector noroeste del campus, tomando como referencia el Polideportivo y las canchas azules.",
        "Ubica el bloque LV-1800 (Edificio de Ingeniería en Software), situado justo entre el Polideportivo y las canchas."
      ],

      foot_col1: "Explorar",
      foot_col2: "Contacto Obregón",
      foot_col3: "Otros Campus",
      foot_campus_obregon: "Campus Náinari · Edificio 1800",
      foot_campus_guaymas: "Campus Guaymas",
      foot_campus_navojoa: "Campus Navojoa",
      foot_copy: "© 2026 Instituto Tecnológico de Sonora · Ingeniería en Software"
    },
    en: {
      pageTitle: "Náinari Campus — Software Engineering · ITSON",
      nav_isw: "ISW",
      nav_campus: "Campus",
      nav_paths: "Routes",
      nav_bot: "Virtual Assistant",
      nav_supports: "Financial Aid",
      nav_plan: "Curriculum",

      eyebrow: "Náinari Unit · Ciudad Obregón",
      hero_title: "Welcome to Nainari Campus",
      hero_lead:
        "Easily locate the Software Engineering Building (LV-1800) and key campus landmarks with our top-down 3D map and interactive pedestrian route guide.",

      guide_title: "First time on campus? Here is how it works:",
      guide_step_1:
        "<strong>1. Explore the 3D map:</strong> Drag to rotate, scroll to zoom, or click any building or spot on the map to trace how to reach <strong>Building LV-1800 (Software)</strong>.",
      guide_step_2:
        '<strong>2. Start from Software:</strong> In the directory below, click <em>"How to get there"</em> on any building to trace the route from LV-1800 to that destination.',
      guide_step_3:
        "<strong>3. Take it with you:</strong> Download the official campus map to your phone for offline reference.",

      badge_to_1800: "Pedestrian route → Building LV-1800 (Software)",
      badge_from_1800: "Route from Building LV-1800 → Selected destination",
      btn_reset_view: "3D Top-Down View",
      btn_download_map: "⬇ Download Map",

      legend_1800: "Building LV-1800 (ISW)",
      legend_point: "Selected point",
      legend_path: "Pedestrian path",
      canvas_hint:
        "Click a building or ground point to trace route · Drag to rotate · Scroll to zoom",

      panel_tag_to: "How to reach Software (LV-1800)",
      panel_tag_from: "How to get there from Software (LV-1800)",
      metric_dist: "Approx. distance",
      metric_time: "Est. walking time",
      steps_heading: "Step-by-step directions",
      quick_origins_lbl: "Quick entrances toward Building 1800:",

      dir_eyebrow: "Náinari Campus Directory",
      dir_title: "Key campus buildings & landmarks",
      dir_sub:
        'Click <strong>"How to get there"</strong> on any card to trace the pedestrian walk from the Software Engineering Building (LV-1800) to that location.',

      btn_how_to: "How to get there from LV-1800 →",
      btn_focus_1800: "Center on 3D map",
      tip_label: "Helpful tip:",

      custom_point_name: "Selected map point",
      custom_point_sub: "Pedestrian walk toward Building LV-1800",
      custom_steps: [
        "From your selected pin on the map, join the nearest main pedestrian walkway.",
        "Head toward the northwest sector of the campus, using the Sports Complex (Polideportivo) and blue courts as landmarks.",
        "Locate block LV-1800 (Software Engineering Building), positioned right between the Polideportivo and the courts."
      ],

      foot_col1: "Explore",
      foot_col2: "Obregón Contact",
      foot_col3: "Other Campuses",
      foot_campus_obregon: "Náinari Campus · Building 1800",
      foot_campus_guaymas: "Guaymas Campus",
      foot_campus_navojoa: "Navojoa Campus",
      foot_copy: "© 2026 Instituto Tecnológico de Sonora · Software Engineering"
    }
  };

  /* Normalized coordinates (0..1) mapped directly onto assets/Campus.jpg */
  const CAMPUS_BUILDINGS = [
    {
      id: "lv1800",
      code: "LV-1800",
      isSoftwareHome: true,
      quickOrigin: false,
      x: 0.33,
      y: 0.44,
      w: 0.065,
      d: 0.036,
      h: 0.55,
      color: 0x1f6fe5,
      zone: { es: "Sector Noroeste · ISW", en: "Northwest Sector · ISW" },
      name: {
        es: "Edificio 1800 (Ingeniería en Software)",
        en: "Building 1800 (Software Engineering)"
      },
      shortLabel: { es: "LV-1800 · ISW", en: "LV-1800 · ISW" },
      desc: {
        es: "Sede principal de Ingeniería en Software y Computación y Diseño. Alberga laboratorios de desarrollo, salas ágiles y la coordinación del programa (Cubículo 31).",
        en: "Main headquarters for Software Engineering and Computing & Design. Houses development labs, agile rooms, and program coordination (Office 31)."
      },
      tip: {
        es: "Referencia rápida: está justo al este del Polideportivo y frente a las canchas azules.",
        en: "Quick landmark: located right east of the Polideportivo and across from the blue courts."
      },
      to1800Steps: {
        es: [
          "Ya te encuentras en el Edificio LV-1800, sede de Ingeniería en Software.",
          "En planta baja y alta encontrarás los laboratorios de cómputo y aulas de proyecto; en el Cubículo 31 está la coordinación ISW."
        ],
        en: [
          "You are already at Building LV-1800, home of Software Engineering.",
          "Computer labs and project classrooms are on both floors; ISW coordination is in Office 31."
        ]
      },
      from1800Steps: {
        es: [
          "Punto de partida: Explanada frontal del Edificio LV-1800.",
          "Desde aquí puedes desplazarte por el andador central hacia cualquiera de los servicios del campus."
        ],
        en: [
          "Starting point: Front plaza of Building LV-1800.",
          "From here you can walk along the central pathway to any campus service."
        ]
      },
      waypoints: [
        [0.33, 0.44]
      ]
    },
    {
      id: "kino_gate",
      code: "ACCESO KINO",
      isSoftwareHome: false,
      quickOrigin: true,
      x: 0.16,
      y: 0.34,
      w: 0.048,
      d: 0.048,
      h: 0.34,
      color: 0x0ea5e9,
      zone: { es: "Acceso Oeste · Calle Kino", en: "West Entrance · Kino St." },
      name: {
        es: "Estacionamiento y Acceso Calle Kino",
        en: "Calle Kino Parking & West Entrance"
      },
      shortLabel: { es: "Acceso Kino", en: "Kino Entrance" },
      desc: {
        es: "Entrada principal sobre Calle Kino junto al estacionamiento noroeste. Es el acceso más cercano y directo para llegar caminando al Edificio 1800.",
        en: "Main entrance on Calle Kino next to the northwest parking lot. It is the closest and most direct walking entrance to Building 1800."
      },
      tip: {
        es: "Si llegas en camión por Calle Kino o estacionas al norte, caminarás menos de 3 minutos al 1800.",
        en: "If you arrive by bus on Calle Kino or park on the north side, it is under a 3-minute walk to 1800."
      },
      to1800Steps: {
        es: [
          "Ingresa por el acceso peatonal de Calle Kino rodeando el estacionamiento norte hacia el este.",
          "Camina bordeando el costado norte del Polideportivo hasta salir al andador central.",
          "Gira ligeramente a la derecha: frente a ti verás el Edificio LV-1800 (Software)."
        ],
        en: [
          "Enter through the Calle Kino pedestrian gate walking east past the north parking lot.",
          "Walk along the north side of the Polideportivo until reaching the central walkway.",
          "Turn slightly right: Building LV-1800 (Software) is directly ahead."
        ]
      },
      from1800Steps: {
        es: [
          "Sal del Edificio LV-1800 hacia el oeste rodeando el costado norte del Polideportivo.",
          "Continúa recto por el andador del estacionamiento noroeste hasta la caseta de Calle Kino."
        ],
        en: [
          "Exit Building LV-1800 heading west around the north side of the Polideportivo.",
          "Continue straight along the northwest parking walkway to the Calle Kino gate."
        ]
      },
      waypoints: [
        [0.16, 0.34],
        [0.24, 0.36],
        [0.29, 0.42],
        [0.33, 0.44]
      ]
    },
    {
      id: "biblioteca",
      code: "BIBLIOTECA",
      isSoftwareHome: false,
      quickOrigin: true,
      x: 0.61,
      y: 0.66,
      w: 0.068,
      d: 0.068,
      h: 0.52,
      color: 0xc26d53,
      zone: { es: "Sector Centro-Este", en: "Center-East Sector" },
      name: {
        es: "Biblioteca Central ITSON",
        en: "ITSON Central Library"
      },
      shortLabel: { es: "Biblioteca", en: "Library" },
      desc: {
        es: "Espacio climatizado con salas de estudio individual y grupal, préstamo de libros técnicos, cubículos de equipo y acceso a bases de datos científicas.",
        en: "Air-conditioned facility with individual and group study rooms, technical book loans, team booths, and scientific database access."
      },
      tip: {
        es: "Ideal para horas libres entre clases; lleva tu credencial o matrícula para apartar salas grupales.",
        en: "Ideal for breaks between classes; bring your student ID to reserve group study rooms."
      },
      to1800Steps: {
        es: [
          "Sal de la Biblioteca hacia el oeste pasando frente a Registro Escolar y la rotonda de CISCO.",
          "Toma el andador arbolado con dirección noroeste pasando a un costado de LV-1200.",
          "Continúa 40 metros al norte hasta llegar al Edificio LV-1800."
        ],
        en: [
          "Exit the Library heading west past Student Records (Registro Escolar) and the CISCO rotunda.",
          "Take the tree-lined walkway heading northwest past building LV-1200.",
          "Continue 40 meters north to reach Building LV-1800."
        ]
      },
      from1800Steps: {
        es: [
          "Sal del Edificio LV-1800 hacia el sur pasando frente a LV-1200 y la zona de Tutorías.",
          "Continúa hacia el sureste pasando entre CISCO y Registro Escolar.",
          "Verás el edificio terracota de la Biblioteca Central justo frente a ti."
        ],
        en: [
          "Exit Building LV-1800 heading south past LV-1200 and the Tutoring area.",
          "Continue southeast passing between CISCO and Student Records.",
          "You will see the terracotta Central Library building right in front of you."
        ]
      },
      waypoints: [
        [0.61, 0.66],
        [0.50, 0.65],
        [0.40, 0.60],
        [0.35, 0.50],
        [0.33, 0.44]
      ]
    },
    {
      id: "polideportivo",
      code: "POLIDEPORTIVO",
      isSoftwareHome: false,
      quickOrigin: false,
      x: 0.22,
      y: 0.44,
      w: 0.095,
      d: 0.056,
      h: 0.48,
      color: 0xd9a05b,
      zone: { es: "Sector Oeste", en: "West Sector" },
      name: {
        es: "Polideportivo ITSON",
        en: "ITSON Sports Complex (Polideportivo)"
      },
      shortLabel: { es: "Polideportivo", en: "Polideportivo" },
      desc: {
        es: "Complejo techado para básquetbol, voleibol, eventos institucionales, ceremonias de bienvenida y actividades deportivas universitarias.",
        en: "Indoor arena for basketball, volleyball, institutional events, welcome ceremonies, and varsity sports activities."
      },
      tip: {
        es: "Es el vecino inmediato del Edificio 1800; si ves el Polideportivo, estás a 30 pasos de Software.",
        en: "It is right next door to Building 1800; if you see the Polideportivo, you are 30 steps from Software."
      },
      to1800Steps: {
        es: [
          "Sal por el costado este del Polideportivo hacia el andador interior.",
          "Cruza el pasillo peatonal: el Edificio LV-1800 está exactamente enfrente."
        ],
        en: [
          "Exit the east side of the Polideportivo toward the inner walkway.",
          "Cross the pedestrian path: Building LV-1800 is directly across."
        ]
      },
      from1800Steps: {
        es: [
          "Sal del Edificio LV-1800 por su acceso oeste.",
          "Cruza el andador central y entrarás directamente a la explanada del Polideportivo."
        ],
        en: [
          "Exit Building LV-1800 via its west entrance.",
          "Cross the central walkway to arrive directly at the Polideportivo plaza."
        ]
      },
      waypoints: [
        [0.22, 0.44],
        [0.28, 0.44],
        [0.33, 0.44]
      ]
    },
    {
      id: "cafeteria",
      code: "CAFETERÍA · PASILLO H",
      isSoftwareHome: false,
      quickOrigin: false,
      x: 0.55,
      y: 0.74,
      w: 0.062,
      d: 0.044,
      h: 0.36,
      color: 0xea580c,
      zone: { es: "Sector Centro-Sur", en: "Center-South Sector" },
      name: {
        es: "Cafetería Central y Pasillo H",
        en: "Central Cafeteria & Hallway H"
      },
      shortLabel: { es: "Cafetería", en: "Cafeteria" },
      desc: {
        es: "Área principal de alimentos, desayunos, comidas corridas, snacks y mesas de convivencia al aire libre en el corredor central.",
        en: "Main dining area offering breakfast, hot meals, snacks, and outdoor seating along the central corridor."
      },
      tip: {
        es: "En horas pico (10:00–13:00) conviene pedir con anticipación; también hay un punto de snacks cerca de Alberca.",
        en: "During peak hours (10 AM–1 PM) plan ahead; there is also a snack kiosk near the Pool."
      },
      to1800Steps: {
        es: [
          "Desde la Cafetería / Pasillo H camina hacia el norte pasando junto a Registro Escolar.",
          "Continúa rumbo a CISCO y toma el andador que sube hacia el noroeste.",
          "Pasa LV-1200 y llegarás al Edificio LV-1800."
        ],
        en: [
          "From the Cafeteria / Hallway H walk north past Student Records.",
          "Continue toward CISCO and take the walkway heading northwest.",
          "Pass LV-1200 to arrive at Building LV-1800."
        ]
      },
      from1800Steps: {
        es: [
          "Sal del Edificio LV-1800 hacia el sur pasando por LV-1200 y la rotonda de CISCO.",
          "Continúa hacia el sureste bordeando Registro Escolar hasta llegar a Pasillo H y Cafetería."
        ],
        en: [
          "Exit Building LV-1800 heading south past LV-1200 and the CISCO rotunda.",
          "Continue southeast past Student Records until reaching Hallway H and the Cafeteria."
        ]
      },
      waypoints: [
        [0.55, 0.74],
        [0.49, 0.70],
        [0.41, 0.63],
        [0.35, 0.50],
        [0.33, 0.44]
      ]
    },
    {
      id: "registro",
      code: "REGISTRO · CIA",
      isSoftwareHome: false,
      quickOrigin: false,
      x: 0.49,
      y: 0.68,
      w: 0.056,
      d: 0.044,
      h: 0.42,
      color: 0x0284c7,
      zone: { es: "Centro del Campus", en: "Campus Center" },
      name: {
        es: "Registro Escolar y Servicios Escolares",
        en: "Student Records & Registrar (CIA)"
      },
      shortLabel: { es: "Registro Escolar", en: "Student Records" },
      desc: {
        es: "Ventanillas para trámites de inscripción, constancias de estudio, credenciales universitarias, kardex, certificados y atención escolar.",
        en: "Service counters for enrollment procedures, enrollment certificates, student ID cards, transcripts, and academic administration."
      },
      tip: {
        es: "Ubicado justo entre el edificio circular CISCO y la Biblioteca Central.",
        en: "Located right between the circular CISCO building and the Central Library."
      },
      to1800Steps: {
        es: [
          "Sal de Registro Escolar hacia el oeste pasando frente al edificio circular CISCO.",
          "Sigue el andador principal hacia el noroeste pasando LV-1200 hasta el Edificio LV-1800."
        ],
        en: [
          "Exit Student Records heading west past the circular CISCO building.",
          "Follow the main walkway northwest past LV-1200 to Building LV-1800."
        ]
      },
      from1800Steps: {
        es: [
          "Desde el Edificio LV-1800 camina hacia el sur pasando frente a LV-1200.",
          "Al llegar a la rotonda de CISCO, gira ligeramente al este hacia Registro Escolar."
        ],
        en: [
          "From Building LV-1800 walk south past LV-1200.",
          "Upon reaching the CISCO rotunda, turn slightly east toward Student Records."
        ]
      },
      waypoints: [
        [0.49, 0.68],
        [0.41, 0.64],
        [0.35, 0.50],
        [0.33, 0.44]
      ]
    },
    {
      id: "av1700",
      code: "AV-1700",
      isSoftwareHome: false,
      quickOrigin: false,
      x: 0.32,
      y: 0.67,
      w: 0.052,
      d: 0.036,
      h: 0.44,
      color: 0xd97706,
      zone: { es: "Sector Centro-Oeste", en: "Center-West Sector" },
      name: {
        es: "Edificio AV-1700",
        en: "Building AV-1700"
      },
      shortLabel: { es: "AV-1700", en: "AV-1700" },
      desc: {
        es: "Aulas audiovisuales y salones de materias de tronco común, matemáticas, ciencias básicas y seminarios.",
        en: "Audiovisual classrooms for core curriculum courses, mathematics, basic sciences, and seminars."
      },
      tip: {
        es: "Muchos alumnos de primeros semestres combinan clases entre AV-1700 y LV-1800; el traslado toma 2 minutos.",
        en: "Many first-year students have classes split between AV-1700 and LV-1800; walking between them takes 2 minutes."
      },
      to1800Steps: {
        es: [
          "Sal del Edificio AV-1700 hacia el norte pasando frente al área de Tutorías y LV-1300.",
          "Continúa recto pasando LV-1200 hasta llegar al Edificio LV-1800."
        ],
        en: [
          "Exit Building AV-1700 heading north past the Tutoring area and LV-1300.",
          "Continue straight past LV-1200 to arrive at Building LV-1800."
        ]
      },
      from1800Steps: {
        es: [
          "Sal del Edificio LV-1800 hacia el sur pasando frente a LV-1200 y LV-1300.",
          "Continúa pasando la plaza de Tutorías hasta encontrar el bloque AV-1700."
        ],
        en: [
          "Exit Building LV-1800 heading south past LV-1200 and LV-1300.",
          "Continue past the Tutoring plaza to find block AV-1700."
        ]
      },
      waypoints: [
        [0.32, 0.67],
        [0.33, 0.56],
        [0.33, 0.49],
        [0.33, 0.44]
      ]
    },
    {
      id: "lv1200",
      code: "LV-1200",
      isSoftwareHome: false,
      quickOrigin: false,
      x: 0.33,
      y: 0.49,
      w: 0.062,
      d: 0.032,
      h: 0.44,
      color: 0xeab308,
      zone: { es: "Sector Noroeste", en: "Northwest Sector" },
      name: {
        es: "Edificio LV-1200",
        en: "Building LV-1200"
      },
      shortLabel: { es: "LV-1200", en: "LV-1200" },
      desc: {
        es: "Edificio de laboratorios y aulas contiguo al 1800, utilizado frecuentemente para prácticas de ingeniería, talleres y asignaturas complementarias.",
        en: "Laboratory and classroom building adjacent to 1800, frequently used for engineering labs, workshops, and complementary courses."
      },
      tip: {
        es: "Es el edificio inmediato al sur del LV-1800; solo los separa un pasillo peatonal.",
        en: "It sits immediately south of LV-1800, separated only by a narrow pedestrian walkway."
      },
      to1800Steps: {
        es: [
          "Sal por el acceso norte del Edificio LV-1200.",
          "Cruza el andador de 15 metros y entrarás directamente al Edificio LV-1800."
        ],
        en: [
          "Exit through the north entrance of Building LV-1200.",
          "Cross the 15-meter walkway to enter Building LV-1800 directly."
        ]
      },
      from1800Steps: {
        es: [
          "Sal por el acceso sur del Edificio LV-1800.",
          "Cruza el pasillo peatonal inmediato hacia el edificio LV-1200."
        ],
        en: [
          "Exit through the south entrance of Building LV-1800.",
          "Cross the adjacent pedestrian walkway directly into building LV-1200."
        ]
      },
      waypoints: [
        [0.33, 0.49],
        [0.33, 0.44]
      ]
    },
    {
      id: "idiomas",
      code: "CENTRO DE IDIOMAS",
      isSoftwareHome: false,
      quickOrigin: false,
      x: 0.41,
      y: 0.68,
      w: 0.064,
      d: 0.064,
      h: 0.5,
      color: 0xb45309,
      zone: { es: "Rotonda Central · CISCO", en: "Central Rotunda · CISCO" },
      name: {
        es: "Centro de Idiomas / Edificio Circular CISCO",
        en: "Language Center / Circular CISCO Building"
      },
      shortLabel: { es: "Idiomas / CISCO", en: "Languages / CISCO" },
      desc: {
        es: "Punto de referencia icónico de forma circular en el corazón del campus. Aquí se gestionan cursos de inglés, certificaciones de idioma y aulas especializadas.",
        en: "Iconic circular landmark in the heart of the campus where English courses, language certifications, and specialized labs are coordinated."
      },
      tip: {
        es: "Por su forma redonda es el mejor punto de orientación visual si te pierdes dentro del campus.",
        en: "Its round shape makes it the best visual landmark if you ever lose your bearings on campus."
      },
      to1800Steps: {
        es: [
          "Desde la rotonda del edificio circular CISCO, toma el andador hacia el noroeste.",
          "Pasa a un costado de LV-1300 y LV-1200 hasta llegar al Edificio LV-1800."
        ],
        en: [
          "From the circular CISCO rotunda, take the walkway heading northwest.",
          "Walk past LV-1300 and LV-1200 to arrive at Building LV-1800."
        ]
      },
      from1800Steps: {
        es: [
          "Sal del Edificio LV-1800 hacia el sur pasando frente a LV-1200 y LV-1300.",
          "Al desembocar en la plaza central verás de frente el edificio circular CISCO / Idiomas."
        ],
        en: [
          "Exit Building LV-1800 heading south past LV-1200 and LV-1300.",
          "As you enter the central plaza you will see the circular CISCO / Language building right ahead."
        ]
      },
      waypoints: [
        [0.41, 0.68],
        [0.37, 0.58],
        [0.33, 0.49],
        [0.33, 0.44]
      ]
    },
    {
      id: "estacionamiento_sur",
      code: "ESTACIONAMIENTO SUR",
      isSoftwareHome: false,
      quickOrigin: true,
      x: 0.46,
      y: 0.83,
      w: 0.14,
      d: 0.042,
      h: 0.25,
      color: 0x475569,
      zone: { es: "Acceso Ave. Antonio Caso", en: "Ave. Antonio Caso Entrance" },
      name: {
        es: "Estacionamiento Principal (Ave. Antonio Caso)",
        en: "Main Parking Lot (Ave. Antonio Caso)"
      },
      shortLabel: { es: "Estacionamiento Sur", en: "South Parking" },
      desc: {
        es: "Estacionamiento principal sobre Ave. Antonio Caso y parada habitual de rutas urbanas UNE. Conecta mediante andadores arbolados con todo el campus.",
        en: "Main parking area along Ave. Antonio Caso and primary stop for UNE urban bus routes. Connects via tree-lined walkways to the entire campus."
      },
      tip: {
        es: "Si llegas en camión urbano sobre Ave. Antonio Caso, entra por aquí y camina recto hacia el norte.",
        en: "If you arrive by city bus on Ave. Antonio Caso, enter here and walk straight north."
      },
      to1800Steps: {
        es: [
          "Ingresa desde el estacionamiento de Ave. Antonio Caso hacia el norte pasando junto a CAD y CISCO.",
          "Continúa por el andador principal pasando LV-1300 y LV-1200.",
          "Al final del corredor verás el Edificio LV-1800 (Ingeniería en Software)."
        ],
        en: [
          "Enter from the Ave. Antonio Caso parking lot heading north past CAD and CISCO.",
          "Continue along the main walkway past LV-1300 and LV-1200.",
          "At the end of the corridor you will find Building LV-1800 (Software Engineering)."
        ]
      },
      from1800Steps: {
        es: [
          "Sal del Edificio LV-1800 hacia el sur pasando frente a LV-1200, LV-1300 y el edificio circular CISCO.",
          "Continúa recto pasando CAD hasta salir al estacionamiento sur sobre Ave. Antonio Caso."
        ],
        en: [
          "Exit Building LV-1800 heading south past LV-1200, LV-1300, and the circular CISCO building.",
          "Continue straight past CAD to reach the south parking lot on Ave. Antonio Caso."
        ]
      },
      waypoints: [
        [0.46, 0.83],
        [0.41, 0.75],
        [0.38, 0.62],
        [0.34, 0.50],
        [0.33, 0.44]
      ]
    }
  ];

  const PLANE_W = 10;
  const PLANE_D = 12.2;

  function normToWorld(nx, ny) {
    return new THREE.Vector3(
      (nx - 0.5) * PLANE_W,
      0.08,
      (ny - 0.5) * PLANE_D
    );
  }

  function worldToNorm(wx, wz) {
    return {
      x: Math.max(0.05, Math.min(0.95, wx / PLANE_W + 0.5)),
      y: Math.max(0.05, Math.min(0.95, wz / PLANE_D + 0.5))
    };
  }

  function estimateMetrics(points) {
    let totalUnits = 0;
    for (let i = 1; i < points.length; i++) {
      const dx = (points[i][0] - points[i - 1][0]) * 680;
      const dy = (points[i][1] - points[i - 1][1]) * 820;
      totalUnits += Math.hypot(dx, dy);
    }
    const meters = Math.max(25, Math.round(totalUnits / 5) * 5);
    const mins = Math.max(1, Math.round(meters / 75));
    return { meters, mins };
  }

  let currentLang = localStorage.getItem("lang") === "en" ? "en" : "es";
  let currentMode = "to1800"; // "to1800" | "from1800"
  let activeBuildingId = "kino_gate";
  let customPin = null;

  /* =========================================================
     THREE.JS TOP-DOWN 3D CAMPUS SCENE
     ========================================================= */
  const viewport = document.getElementById("campus3dViewport");
  const canvas = document.getElementById("campus3dCanvas");
  const labelsLayer = document.getElementById("campus3dLabels");

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x061126);

  const camera = new THREE.PerspectiveCamera(
    38,
    viewport.clientWidth / Math.max(1, viewport.clientHeight),
    0.1,
    100
  );

  // Default elevated top-down perspective focused clearly on Campus Náinari & LV-1800
  const DEFAULT_TARGET = new THREE.Vector3(-0.6, 0, -0.3);
  let camTarget = DEFAULT_TARGET.clone();
  let targetCamTarget = DEFAULT_TARGET.clone();
  let spherical = { radius: 13.8, theta: 0.0, phi: 0.42 };
  let targetSpherical = { radius: 13.8, theta: 0.0, phi: 0.42 };

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(viewport.clientWidth, viewport.clientHeight);
  renderer.shadowMap.enabled = true;

  // Lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.88);
  scene.add(ambient);

  const sunLight = new THREE.DirectionalLight(0xffffff, 0.78);
  sunLight.position.set(8, 16, 10);
  sunLight.castShadow = true;
  scene.add(sunLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.35);
  rimLight.position.set(-10, 10, -8);
  scene.add(rimLight);

  // Base Board + Campus.jpg Ground Plane
  const boardMesh = new THREE.Mesh(
    new THREE.BoxGeometry(PLANE_W + 0.35, 0.24, PLANE_D + 0.35),
    new THREE.MeshStandardMaterial({ color: 0x0f254e, roughness: 0.7 })
  );
  boardMesh.position.y = -0.13;
  scene.add(boardMesh);

  const texLoader = new THREE.TextureLoader();
  const campusTex = texLoader.load("../assets/Campus.jpg");
  campusTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const groundPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(PLANE_W, PLANE_D),
    new THREE.MeshStandardMaterial({
      map: campusTex,
      roughness: 0.82,
      metalness: 0.05
    })
  );
  groundPlane.rotation.x = -Math.PI / 2;
  groundPlane.receiveShadow = true;
  scene.add(groundPlane);

  // 3D Extruded Buildings & Interactive Meshes
  const buildingMeshes = [];
  const labelElements = {};
  let pulseRing1800 = null;
  let activePinGroup = null;
  let routeGroup = new THREE.Group();
  scene.add(routeGroup);

  CAMPUS_BUILDINGS.forEach((b) => {
    const pos = normToWorld(b.x, b.y);
    const geo =
      b.id === "idiomas"
        ? new THREE.CylinderGeometry(b.w * PLANE_W * 0.52, b.w * PLANE_W * 0.52, b.h, 28)
        : new THREE.BoxGeometry(b.w * PLANE_W, b.h, b.d * PLANE_D);

    const mat = new THREE.MeshStandardMaterial({
      color: b.color,
      emissive: b.isSoftwareHome ? 0x1d4ed8 : 0x000000,
      emissiveIntensity: b.isSoftwareHome ? 0.55 : 0.12,
      roughness: 0.38,
      metalness: 0.2
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos.x, b.h / 2, pos.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id };
    scene.add(mesh);
    buildingMeshes.push(mesh);

    // Highlight Beacon Ring for Building LV-1800
    if (b.isSoftwareHome) {
      const ringGeo = new THREE.RingGeometry(0.42, 0.56, 36);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85
      });
      pulseRing1800 = new THREE.Mesh(ringGeo, ringMat);
      pulseRing1800.rotation.x = -Math.PI / 2;
      pulseRing1800.position.set(pos.x, 0.03, pos.z);
      scene.add(pulseRing1800);
    }

    // Floating HTML Tag projected from 3D building top
    const tag = document.createElement("button");
    tag.type = "button";
    tag.className = `map-3d-tag${b.isSoftwareHome ? " is-isw" : ""}`;
    tag.textContent = b.shortLabel[currentLang];
    tag.addEventListener("click", (e) => {
      e.stopPropagation();
      selectBuildingOnMap(b.id, "to1800");
    });
    labelsLayer.appendChild(tag);
    labelElements[b.id] = { el: tag, worldPos: new THREE.Vector3(pos.x, b.h + 0.16, pos.z) };
  });

  // Active Origin/Destination Pin Marker
  activePinGroup = new THREE.Group();
  const pinCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.42, 18),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.5 })
  );
  pinCone.rotation.x = Math.PI;
  pinCone.position.y = 0.25;
  const pinSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 18, 18),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.6 })
  );
  pinSphere.position.y = 0.52;
  activePinGroup.add(pinCone, pinSphere);
  scene.add(activePinGroup);

  function build3DRoutePath(normPoints) {
    while (routeGroup.children.length > 0) {
      routeGroup.remove(routeGroup.children[0]);
    }
    if (!normPoints || normPoints.length < 2) return;

    const vecs = normPoints.map(([nx, ny]) => normToWorld(nx, ny));
    const curve = new THREE.CatmullRomCurve3(vecs, false, "catmullrom", 0.15);
    const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.065, 12, false);
    const tubeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.85,
      roughness: 0.2
    });
    const tube = new THREE.Mesh(tubeGeo, tubeMat);
    routeGroup.add(tube);

    // Waypoint glowing spheres along the path
    const dotGeo = new THREE.SphereGeometry(0.085, 12, 12);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    vecs.forEach((v) => {
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.copy(v);
      routeGroup.add(dot);
    });
  }

  /* =========================================================
     SELECTION, ROUTE CALCULATION & UI RENDERING
     ========================================================= */
  function selectBuildingOnMap(buildingId, mode = "to1800", focusCamera = true) {
    const b = CAMPUS_BUILDINGS.find((item) => item.id === buildingId);
    if (!b) return;

    customPin = null;
    activeBuildingId = buildingId;
    currentMode = mode;

    const targetWorld = normToWorld(b.x, b.y);
    activePinGroup.position.set(targetWorld.x, b.h, targetWorld.z);
    activePinGroup.visible = !b.isSoftwareHome;

    // Update tag highlight states
    Object.keys(labelElements).forEach((id) => {
      const el = labelElements[id].el;
      el.classList.toggle("is-selected", id === buildingId && !b.isSoftwareHome);
    });

    const pts = mode === "from1800" ? [...b.waypoints].reverse() : b.waypoints;
    build3DRoutePath(pts);

    if (focusCamera) {
      const b1800 = CAMPUS_BUILDINGS[0];
      const midX = ((b.x + b1800.x) * 0.5 - 0.5) * PLANE_W;
      const midZ = ((b.y + b1800.y) * 0.5 - 0.5) * PLANE_D;
      targetCamTarget.set(midX, 0, midZ);
      targetSpherical.radius = 12.2;
      targetSpherical.phi = 0.4;
    }

    renderRoutePanel();
  }

  function selectCustomPointOnGround(nx, ny) {
    customPin = { x: nx, y: ny };
    activeBuildingId = null;
    currentMode = "to1800";

    const wPos = normToWorld(nx, ny);
    activePinGroup.position.set(wPos.x, 0.05, wPos.z);
    activePinGroup.visible = true;

    Object.keys(labelElements).forEach((id) => {
      labelElements[id].el.classList.remove("is-selected");
    });

    // Route from custom pin via central walkway junction to LV-1800
    const junction = [Math.min(0.45, Math.max(0.28, nx)), Math.min(0.62, Math.max(0.44, ny))];
    const pts = [
      [nx, ny],
      junction,
      [0.33, 0.44]
    ];
    build3DRoutePath(pts);
    renderRoutePanel(pts);
  }

  function renderRoutePanel(customPts = null) {
    const dict = CAMPUS_I18N[currentLang];
    const badge = document.getElementById("routeDirectionBadge");
    const tagEl = document.getElementById("routeTag");
    const titleEl = document.getElementById("routeTitle");
    const subEl = document.getElementById("routeSubtitle");
    const distEl = document.getElementById("routeDistance");
    const timeEl = document.getElementById("routeTime");
    const stepsEl = document.getElementById("routeStepsList");

    if (badge) {
      badge.textContent =
        currentMode === "from1800" ? dict.badge_from_1800 : dict.badge_to_1800;
      badge.classList.toggle("is-from-1800", currentMode === "from1800");
    }

    if (tagEl) {
      tagEl.textContent =
        currentMode === "from1800" ? dict.panel_tag_from : dict.panel_tag_to;
    }

    if (customPin && customPts) {
      const { meters, mins } = estimateMetrics(customPts);
      titleEl.textContent = `${dict.custom_point_name} → LV-1800`;
      subEl.textContent = dict.custom_point_sub;
      distEl.textContent = `${meters} m`;
      timeEl.textContent = `${mins} min`;
      stepsEl.innerHTML = dict.custom_steps
        .map((st, idx) => `<li><span class="step-bullet">${idx + 1}</span><span>${st}</span></li>`)
        .join("");
    } else {
      const b = CAMPUS_BUILDINGS.find((item) => item.id === activeBuildingId) || CAMPUS_BUILDINGS[1];
      const pts = currentMode === "from1800" ? [...b.waypoints].reverse() : b.waypoints;
      const { meters, mins } = estimateMetrics(pts);

      if (b.isSoftwareHome) {
        titleEl.textContent = b.name[currentLang];
        subEl.textContent = b.zone[currentLang];
        distEl.textContent = "0 m";
        timeEl.textContent = "0 min";
      } else if (currentMode === "from1800") {
        titleEl.textContent = `LV-1800 → ${b.name[currentLang]}`;
        subEl.textContent = b.zone[currentLang];
        distEl.textContent = `${meters} m`;
        timeEl.textContent = `${mins} min`;
      } else {
        titleEl.textContent = `${b.name[currentLang]} → LV-1800`;
        subEl.textContent = b.zone[currentLang];
        distEl.textContent = `${meters} m`;
        timeEl.textContent = `${mins} min`;
      }

      const stepsArr =
        currentMode === "from1800" ? b.from1800Steps[currentLang] : b.to1800Steps[currentLang];
      stepsEl.innerHTML = stepsArr
        .map((st, idx) => `<li><span class="step-bullet">${idx + 1}</span><span>${st}</span></li>`)
        .join("");
    }

    // Update active state on quick chips
    document.querySelectorAll(".quick-chip-btn").forEach((btn) => {
      btn.classList.toggle(
        "is-active",
        !customPin && btn.dataset.originId === activeBuildingId && currentMode === "to1800"
      );
    });
  }

  function renderQuickOrigins() {
    const wrap = document.getElementById("quickOriginChips");
    if (!wrap) return;
    const origins = CAMPUS_BUILDINGS.filter((b) => b.quickOrigin);
    wrap.innerHTML = origins
      .map(
        (b) =>
          `<button type="button" class="quick-chip-btn" data-origin-id="${b.id}">${b.shortLabel[currentLang]}</button>`
      )
      .join("");

    wrap.querySelectorAll(".quick-chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectBuildingOnMap(btn.dataset.originId, "to1800", true);
      });
    });
  }

  function renderBuildingsDirectory() {
    const grid = document.getElementById("buildingsGrid");
    if (!grid) return;
    const dict = CAMPUS_I18N[currentLang];

    grid.innerHTML = CAMPUS_BUILDINGS.map((b) => {
      const btnText = b.isSoftwareHome ? dict.btn_focus_1800 : dict.btn_how_to;
      const btnClass = b.isSoftwareHome ? "btn-how-to-get is-origin-btn" : "btn-how-to-get";
      return `
        <article class="bldg-card${b.isSoftwareHome ? " is-home-1800" : ""}">
          <div>
            <div class="bldg-card-top">
              <span class="bldg-code">${b.code}</span>
              <span class="bldg-zone">${b.zone[currentLang]}</span>
            </div>
            <h3>${b.name[currentLang]}</h3>
            <p>${b.desc[currentLang]}</p>
            <div class="bldg-tip">
              <strong>${dict.tip_label}</strong> ${b.tip[currentLang]}
            </div>
          </div>
          <div class="bldg-card-actions">
            <button type="button" class="${btnClass}" data-dir-bldg="${b.id}">
              ${btnText}
            </button>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-dir-bldg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.dirBldg;
        const mode = id === "lv1800" ? "to1800" : "from1800";
        selectBuildingOnMap(id, mode, true);
        viewport.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  /* =========================================================
     ORBIT / PAN / ZOOM & RAYCASTING INTERACTION
     ========================================================= */
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let isDragging = false;
  let dragMoved = false;
  let prevX = 0;
  let prevY = 0;

  viewport.addEventListener("pointerdown", (e) => {
    isDragging = true;
    dragMoved = false;
    prevX = e.clientX;
    prevY = e.clientY;
  });

  window.addEventListener("pointerup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    if (!dragMoved && viewport.contains(e.target)) {
      handleMapClick(e);
    }
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    if (Math.hypot(dx, dy) > 5) dragMoved = true;
    prevX = e.clientX;
    prevY = e.clientY;

    targetSpherical.theta -= dx * 0.0065;
    targetSpherical.phi = Math.max(0.14, Math.min(1.05, targetSpherical.phi - dy * 0.0055));
  });

  viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      targetSpherical.radius = Math.max(
        6.5,
        Math.min(20.5, targetSpherical.radius + e.deltaY * 0.008)
      );
    },
    { passive: false }
  );

  function handleMapClick(e) {
    const rect = viewport.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const bldgHits = raycaster.intersectObjects(buildingMeshes, false);
    if (bldgHits.length > 0) {
      const hitId = bldgHits[0].object.userData.buildingId;
      selectBuildingOnMap(hitId, "to1800", false);
      return;
    }

    const groundHits = raycaster.intersectObject(groundPlane, false);
    if (groundHits.length > 0) {
      const pt = groundHits[0].point;
      const norm = worldToNorm(pt.x, pt.z);
      selectCustomPointOnGround(norm.x, norm.y);
    }
  }

  document.getElementById("resetCameraBtn").addEventListener("click", () => {
    targetCamTarget.copy(DEFAULT_TARGET);
    targetSpherical = { radius: 13.8, theta: 0.0, phi: 0.42 };
  });

  window.addEventListener("resize", () => {
    const w = viewport.clientWidth;
    const h = Math.max(1, viewport.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  function updateProjectedLabels() {
    const w = viewport.clientWidth;
    const h = viewport.clientHeight;
    Object.keys(labelElements).forEach((id) => {
      const item = labelElements[id];
      const projected = item.worldPos.clone().project(camera);
      const x = (projected.x * 0.5 + 0.5) * w;
      const y = (-projected.y * 0.5 + 0.5) * h;
      const inView = projected.z < 1 && x >= -30 && x <= w + 30 && y >= -20 && y <= h + 20;
      item.el.style.display = inView ? "block" : "none";
      if (inView) {
        item.el.style.left = `${x.toFixed(1)}px`;
        item.el.style.top = `${y.toFixed(1)}px`;
      }
    });
  }

  let clock = 0;
  function animate() {
    requestAnimationFrame(animate);
    clock += 0.04;

    spherical.radius += (targetSpherical.radius - spherical.radius) * 0.1;
    spherical.theta += (targetSpherical.theta - spherical.theta) * 0.1;
    spherical.phi += (targetSpherical.phi - spherical.phi) * 0.1;
    camTarget.lerp(targetCamTarget, 0.1);

    const sinPhi = Math.sin(spherical.phi);
    camera.position.set(
      camTarget.x + spherical.radius * sinPhi * Math.sin(spherical.theta),
      camTarget.y + spherical.radius * Math.cos(spherical.phi),
      camTarget.z + spherical.radius * sinPhi * Math.cos(spherical.theta)
    );
    camera.lookAt(camTarget);

    if (pulseRing1800) {
      const s = 1 + Math.sin(clock) * 0.16;
      pulseRing1800.scale.set(s, s, 1);
      pulseRing1800.material.opacity = 0.55 + Math.cos(clock) * 0.25;
    }

    if (activePinGroup && activePinGroup.visible) {
      activePinGroup.position.y += Math.sin(clock * 1.4) * 0.0025;
    }

    updateProjectedLabels();
    renderer.render(scene, camera);
  }

  /* =========================================================
     LANGUAGE SYNC WITH app.js
     ========================================================= */
  function applyCampusLanguage(lang) {
    currentLang = lang === "en" ? "en" : "es";
    const dict = CAMPUS_I18N[currentLang];
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-campus-i18n]").forEach((el) => {
      const key = el.getAttribute("data-campus-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    CAMPUS_BUILDINGS.forEach((b) => {
      if (labelElements[b.id]) {
        labelElements[b.id].el.textContent = b.shortLabel[currentLang];
      }
    });

    renderQuickOrigins();
    renderBuildingsDirectory();
    if (customPin) {
      const junction = [
        Math.min(0.45, Math.max(0.28, customPin.x)),
        Math.min(0.62, Math.max(0.44, customPin.y))
      ];
      renderRoutePanel([[customPin.x, customPin.y], junction, [0.33, 0.44]]);
    } else {
      renderRoutePanel();
    }
  }

  window.addEventListener("itson:langchange", (e) => {
    if (e.detail && e.detail.lang) {
      applyCampusLanguage(e.detail.lang);
    }
  });

  // Initial render
  applyCampusLanguage(currentLang);
  selectBuildingOnMap("kino_gate", "to1800", false);
  animate();
})();