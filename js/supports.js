/* =========================================================
   js/supports.js — Scholarships Catalog, Filters & 4-Step Tutorial
   ========================================================= */

(function () {
  const I18N = {
    es: {
      pageTitle: "Apoyos y Becas — Ingeniería en Software · ITSON",
      nav_isw: "ISW",
      nav_campus: "Campus",
      nav_paths: "Rutas",
      nav_bot: "Asistente virtual",
      nav_supports: "Apoyos",
      nav_plan: "Plan de estudios",

      eyebrow: "Bienestar Estudiantil · ITSON",
      title: "Becas y Apoyos Financieros",
      lead:
        "Explora los programas de becas institucionales, socioeconómicas, deportivas y convenios disponibles para impulsar tu formación en Ingeniería en Software.",
      kpi_coverage: "Cobertura en colegiatura",
      kpi_programs: "Programas activos",

      filter_all: "Todas",
      filter_academica: "Académica",
      filter_socioeconomica: "Socioeconómica",
      filter_talento: "Deportiva y Cultural",
      filter_externa: "Externas y Convenios",

      carousel_hint:
        "Selecciona una beca para ver requisitos y cargar su guía paso a paso",
      card_cta: "Ver detalles y guía →",
      card_active: "Seleccionada ✓",

      meta_gpa: "Promedio mínimo",
      meta_window: "Periodo de trámite",
      meta_office: "Ventanilla responsable",
      req_heading: "Requisitos principales",
      btn_portal: "Ir al portal oficial de Becas ITSON ↗",

      tut_eyebrow: "Guía de Solicitud",
      tut_title: "Tutorial en 4 pasos",
      checklist_title: "Checklist de verificación del paso",
      btn_reset_checks: "Reiniciar",
      btn_prev_step: "← Paso anterior",
      btn_next_step: "Siguiente paso →",
      step_label: (n) => `Paso ${n}`,

      foot_col1: "Explorar",
      foot_col2: "Contacto Obregón",
      foot_col3: "Otros Campus",
      foot_campus_obregon: "Campus Náinari · Edificio 1800",
      foot_campus_guaymas: "Campus Guaymas",
      foot_campus_navojoa: "Campus Navojoa",
      foot_copy: "© 2026 Instituto Tecnológico de Sonora · Ingeniería en Software"
    },
    en: {
      pageTitle: "Scholarships & Financial Aid — Software Engineering · ITSON",
      nav_isw: "ISW",
      nav_campus: "Campus",
      nav_paths: "Routes",
      nav_bot: "Virtual Assistant",
      nav_supports: "Financial Aid",
      nav_plan: "Curriculum",

      eyebrow: "Student Welfare · ITSON",
      title: "Scholarships & Financial Aid",
      lead:
        "Explore institutional, socioeconomic, athletic, and external scholarship programs available to support your Software Engineering degree.",
      kpi_coverage: "Tuition coverage",
      kpi_programs: "Active programs",

      filter_all: "All",
      filter_academica: "Academic",
      filter_socioeconomica: "Socioeconomic",
      filter_talento: "Sports & Culture",
      filter_externa: "External & Agreements",

      carousel_hint:
        "Select a scholarship to inspect requirements and load its step-by-step guide",
      card_cta: "View details & guide →",
      card_active: "Selected ✓",

      meta_gpa: "Minimum GPA",
      meta_window: "Application window",
      meta_office: "Responsible office",
      req_heading: "Main requirements",
      btn_portal: "Go to official ITSON Scholarships Portal ↗",

      tut_eyebrow: "Application Guide",
      tut_title: "4-Step Tutorial",
      checklist_title: "Step verification checklist",
      btn_reset_checks: "Reset",
      btn_prev_step: "← Previous step",
      btn_next_step: "Next step →",
      step_label: (n) => `Step ${n}`,

      foot_col1: "Explore",
      foot_col2: "Obregón Contact",
      foot_col3: "Other Campuses",
      foot_campus_obregon: "Náinari Campus · Building 1800",
      foot_campus_guaymas: "Guaymas Campus",
      foot_campus_navojoa: "Navojoa Campus",
      foot_copy: "© 2026 Instituto Tecnológico de Sonora · Software Engineering"
    }
  };

  const SCHOLARSHIPS = [
    {
      id: "excelencia",
      cat: "academica",
      catLabel: { es: "Académica", en: "Academic" },
      coverage: { es: "50% – 100%", en: "50% – 100%" },
      title: {
        es: "Beca de Excelencia Académica",
        en: "Academic Excellence Scholarship"
      },
      desc: {
        es: "Reconoce el alto desempeño escolar tanto de aspirantes de nuevo ingreso con promedio sobresaliente en bachillerato como de alumnos regulares de ISW.",
        en: "Rewards top academic performance for both incoming freshmen with outstanding high school GPAs and regular ISW students."
      },
      gpa: "9.5 – 10.0",
      window: { es: "Julio y Enero", en: "July & January" },
      office: { es: "Departamento de Becas · Ed. 1000", en: "Scholarships Dept. · Bldg. 1000" },
      portalUrl: "https://www.itson.mx/servicios/becas",
      reqs: {
        es: [
          "Promedio general mínimo de 9.5 en certificado de preparatoria o semestre anterior.",
          "Ser alumno regular sin asignaturas reprobadas ni bajas extemporáneas.",
          "Carga académica completa inscrita en el periodo vigente."
        ],
        en: [
          "Minimum cumulative GPA of 9.5 on high school transcript or previous semester.",
          "Regular student status with zero failed courses or late withdrawals.",
          "Full-time course load enrolled for the active term."
        ]
      },
      steps: [
        {
          title: { es: "1. Verificación de promedio en CIA", en: "1. GPA verification in CIA portal" },
          desc: {
            es: "Ingresa al portal CIA con tu ID de alumno y confirma que tus calificaciones del ciclo anterior estén cerradas y promediadas.",
            en: "Log into the CIA portal with your student ID and verify that all prior term grades are finalized."
          },
          checks: {
            es: [
              "Contar con matrícula institucional activa",
              "Verificar promedio igual o superior a 9.5 en kardex digital"
            ],
            en: [
              "Hold an active student ID number",
              "Verify GPA of 9.5 or higher on digital transcript"
            ]
          }
        },
        {
          title: { es: "2. Llenado de solicitud en línea", en: "2. Online application form" },
          desc: {
            es: "Completa el formulario electrónico dentro de las fechas publicadas en la convocatoria semestral de Becas ITSON.",
            en: "Complete the online form within the dates published in the ITSON semester scholarship call."
          },
          checks: {
            es: [
              "Seleccionar modalidad Beca Académica / Excelencia",
              "Confirmar datos de contacto y correo @potros.itson.edu.mx"
            ],
            en: [
              "Select Academic / Excellence Scholarship track",
              "Confirm contact details and @potros.itson.edu.mx email"
            ]
          }
        },
        {
          title: { es: "3. Carga de expediente digital", en: "3. Digital file upload" },
          desc: {
            es: "Adjunta en formato PDF legible tu certificado de preparatoria (nuevo ingreso) o kardex actualizado.",
            en: "Upload a legible PDF copy of your high school certificate (freshmen) or updated transcript."
          },
          checks: {
            es: [
              "Subir documento PDF menor a 5 MB sin contraseñas",
              "Descargar acuse de registro con número de folio"
            ],
            en: [
              "Upload unlocked PDF under 5 MB",
              "Download registration receipt with tracking folio"
            ]
          }
        },
        {
          title: { es: "4. Dictamen y aplicación en estado de cuenta", en: "4. Award notice & billing update" },
          desc: {
            es: "Consulta el dictamen del Comité de Becas y verifica el descuento reflejado automáticamente en tu ficha de pago.",
            en: "Check the Scholarship Committee decision and verify the discount reflected on your tuition statement."
          },
          checks: {
            es: [
              "Revisar publicación de resultados en portal CIA",
              "Validar ajuste de saldo antes de la fecha límite de pago"
            ],
            en: [
              "Check published results on CIA portal",
              "Validate adjusted balance before payment deadline"
            ]
          }
        }
      ]
    },
    {
      id: "socioeconomica",
      cat: "socioeconomica",
      catLabel: { es: "Socioeconómica", en: "Socioeconomic" },
      coverage: { es: "25% – 75%", en: "25% – 75%" },
      title: {
        es: "Beca Socioeconómica Institucional",
        en: "Institutional Socioeconomic Aid"
      },
      desc: {
        es: "Apoyo destinado a estudiantes que requieren respaldo financiero comprobable para iniciar o continuar sus estudios universitarios en ITSON.",
        en: "Support aimed at students who demonstrate financial need to begin or continue their university studies at ITSON."
      },
      gpa: "8.0 – 8.5",
      window: { es: "Junio–Julio y Nov–Dic", en: "June–July & Nov–Dec" },
      office: { es: "Trabajo Social · Bienestar Estudiantil", en: "Social Work · Student Welfare" },
      portalUrl: "https://www.itson.mx/servicios/becas",
      reqs: {
        es: [
          "Promedio mínimo de 8.0 en el ciclo inmediato anterior.",
          "Comprobantes de ingresos familiares vigentes (último mes).",
          "Entrevista o validación socioeconómica por Trabajo Social."
        ],
        en: [
          "Minimum GPA of 8.0 in the immediately preceding academic term.",
          "Current household income statements (most recent month).",
          "Socioeconomic validation interview with Social Work."
        ]
      },
      steps: [
        {
          title: { es: "1. Estudio socioeconómico digital", en: "1. Digital socioeconomic survey" },
          desc: {
            es: "Captura la información familiar, de vivienda e ingresos en el cuestionario de Bienestar Estudiantil.",
            en: "Enter household, housing, and income details in the Student Welfare questionnaire."
          },
          checks: {
            es: [
              "Reunir CURP de integrantes del hogar",
              "Completar cuestionario socioeconómico al 100%"
            ],
            en: [
              "Gather ID/CURP for household members",
              "Complete 100% of the socioeconomic questionnaire"
            ]
          }
        },
        {
          title: { es: "2. Comprobantes de ingreso y domicilio", en: "2. Income & address proofs" },
          desc: {
            es: "Digitaliza recibos de nómina, constancia de ingresos y comprobante reciente de agua o luz.",
            en: "Scan pay stubs, income statements, and a recent utility bill."
          },
          checks: {
            es: [
              "Adjuntar comprobante de ingresos de tutores o propio",
              "Adjuntar recibo de servicio doméstico menor a 2 meses"
            ],
            en: [
              "Attach guardian or personal income proof",
              "Attach utility bill under 2 months old"
            ]
          }
        },
        {
          title: { es: "3. Entrevista de validación", en: "3. Validation interview" },
          desc: {
            es: "Atiende la cita asignada por Trabajo Social en Unidad Náinari o vía videollamada institucional.",
            en: "Attend the appointment scheduled by Social Work at Náinari Unit or via institutional video call."
          },
          checks: {
            es: [
              "Confirmar fecha y hora de entrevista en correo institucional",
              "Presentar originales en caso de requerirse cotejo"
            ],
            en: [
              "Confirm interview date/time via student email",
              "Bring originals if document verification is requested"
            ]
          }
        },
        {
          title: { es: "4. Asignación de porcentaje", en: "4. Percentage allocation" },
          desc: {
            es: "El comité asigna el porcentaje de beca aplicable a tus parcialidades semestrales.",
            en: "The committee assigns the applicable grant percentage to your semester installments."
          },
          checks: {
            es: [
              "Aceptar carta compromiso de becario en línea",
              "Mantener promedio mínimo de 8.0 para renovación"
            ],
            en: [
              "Accept online scholarship agreement",
              "Maintain minimum 8.0 GPA for renewal"
            ]
          }
        }
      ]
    },
    {
      id: "deportiva",
      cat: "talento",
      catLabel: { es: "Deportiva y Cultural", en: "Sports & Culture" },
      coverage: { es: "30% – 100%", en: "30% – 100%" },
      title: {
        es: "Beca Deportiva Potros ITSON",
        en: "Potros ITSON Athletic Scholarship"
      },
      desc: {
        es: "Dirigida a atletas seleccionados en disciplinas representativas de ITSON (fútbol, básquetbol, voleibol, natación, atletismo, béisbol, entre otras).",
        en: "Aimed at student-athletes selected for ITSON varsity teams (soccer, basketball, volleyball, swimming, track, baseball, and more)."
      },
      gpa: "8.0",
      window: { es: "Visorías semestrales", en: "Semester tryouts" },
      office: { es: "Departamento de Deportes · Polideportivo", en: "Athletics Dept. · Polideportivo" },
      portalUrl: "https://www.itson.mx/servicios/becas",
      reqs: {
        es: [
          "Aprobar visoría técnica con el entrenador de la selección representativa.",
          "Currículum deportivo con participación estatal, regional o nacional.",
          "Mantener carga académica regular y promedio mínimo de 8.0."
        ],
        en: [
          "Pass technical tryouts with the varsity team head coach.",
          "Athletic resume showing state, regional, or national competition.",
          "Maintain regular academic load and minimum 8.0 GPA."
        ]
      },
      steps: [
        {
          title: { es: "1. Registro a visorías deportivas", en: "1. Athletic tryout registration" },
          desc: {
            es: "Acude a la Coordinación de Deportes en el Polideportivo Náinari para conocer fechas de visoría de tu disciplina.",
            en: "Visit the Athletics Office at Náinari Polideportivo for tryout dates in your sport."
          },
          checks: {
            es: [
              "Preparar currículum deportivo con constancias de torneos",
              "Presentar certificado médico vigente"
            ],
            en: [
              "Prepare athletic resume with tournament certificates",
              "Present current medical clearance"
            ]
          }
        },
        {
          title: { es: "2. Evaluación técnica y física", en: "2. Technical & physical evaluation" },
          desc: {
            es: "Participa en las pruebas en cancha o alberca evaluadas por el cuerpo técnico de Potros ITSON.",
            en: "Participate in field, court, or pool trials evaluated by Potros ITSON coaching staff."
          },
          checks: {
            es: [
              "Asistir puntual con indumentaria deportiva",
              "Obtener carta de propuesta emitida por el entrenador"
            ],
            en: [
              "Attend on time with proper athletic gear",
              "Obtain recommendation letter signed by head coach"
            ]
          }
        },
        {
          title: { es: "3. Trámite administrativo de beca", en: "3. Administrative scholarship filing" },
          desc: {
            es: "Entrega la propuesta deportiva en el Departamento de Becas junto con tu horario inscrito.",
            en: "Submit the athletic recommendation to the Scholarships Dept. alongside your enrolled schedule."
          },
          checks: {
            es: [
              "Validar compatibilidad de entrenamientos con clases de ISW",
              "Firmar carta compromiso de representación institucional"
            ],
            en: [
              "Verify practice hours align with ISW class schedule",
              "Sign institutional team representation agreement"
            ]
          }
        },
        {
          title: { es: "4. Activación y seguimiento", en: "4. Activation & follow-up" },
          desc: {
            es: "El descuento se aplica a tu colegiatura y se renueva cada semestre cumpliendo asistencia deportiva y académica.",
            en: "The tuition discount applies to your account and renews each term upon meeting athletic and GPA standards."
          },
          checks: {
            es: [
              "Confirmar descuento en ficha de inscripción",
              "Cumplir con torneos CONDDE / Universiada"
            ],
            en: [
              "Confirm discount on enrollment invoice",
              "Compete in CONDDE / Universiada tournaments"
            ]
          }
        }
      ]
    },
    {
      id: "cultural",
      cat: "talento",
      catLabel: { es: "Deportiva y Cultural", en: "Sports & Culture" },
      coverage: { es: "25% – 75%", en: "25% – 75%" },
      title: {
        es: "Beca de Grupos Representativos Culturales",
        en: "Cultural Performing Groups Scholarship"
      },
      desc: {
        es: "Para estudiantes con trayectoria en música, danza folklórica, teatro, artes visuales o canto que integren los elencos oficiales de ITSON.",
        en: "For students skilled in music, folk dance, theater, visual arts, or choir joining official ITSON ensembles."
      },
      gpa: "8.0",
      window: { es: "Audiciones inicio de ciclo", en: "Start-of-term auditions" },
      office: { es: "Extensión Cultural · Campus Náinari", en: "Cultural Extension · Náinari Campus" },
      portalUrl: "https://www.itson.mx/servicios/becas",
      reqs: {
        es: [
          "Aprobar audición en Extensión Cultural.",
          "Disponibilidad para ensayos y presentaciones institucionales.",
          "Promedio mínimo de 8.0 sin materias reprobadas."
        ],
        en: [
          "Pass audition at Cultural Extension.",
          "Availability for rehearsals and institutional performances.",
          "Minimum 8.0 GPA with zero failed courses."
        ]
      },
      steps: [
        {
          title: { es: "1. Inscripción a audiciones", en: "1. Audition sign-up" },
          desc: {
            es: "Regístrate en el taller o grupo representativo de tu disciplina artística al inicio del semestre.",
            en: "Sign up for the workshop or ensemble in your artistic discipline at the start of the semester."
          },
          checks: {
            es: [
              "Seleccionar disciplina (música, danza, teatro o artes)",
              "Consultar calendario de audiciones en Extensión Cultural"
            ],
            en: [
              "Choose discipline (music, dance, theater, or arts)",
              "Check audition calendar at Cultural Extension"
            ]
          }
        },
        {
          title: { es: "2. Audición presencial", en: "2. Live audition" },
          desc: {
            es: "Presenta tu muestra artística ante los coordinadores culturales de la universidad.",
            en: "Present your artistic piece before the university's cultural coordinators."
          },
          checks: {
            es: [
              "Preparar pieza o portafolio breve",
              "Recibir dictamen de aceptación al elenco"
            ],
            en: [
              "Prepare short performance piece or portfolio",
              "Receive ensemble acceptance notice"
            ]
          }
        },
        {
          title: { es: "3. Solicitud en portal de becas", en: "3. Scholarship portal filing" },
          desc: {
            es: "Registra tu constancia de aceptación en el sistema de Becas ITSON.",
            en: "Register your acceptance letter in the ITSON Scholarships system."
          },
          checks: {
            es: [
              "Subir constancia firmada por Extensión Cultural",
              "Verificar carga de créditos mínimos inscritos"
            ],
            en: [
              "Upload letter signed by Cultural Extension",
              "Verify minimum enrolled credit load"
            ]
          }
        },
        {
          title: { es: "4. Aplicación del beneficio", en: "4. Benefit application" },
          desc: {
            es: "Visualiza el porcentaje otorgado directamente en tu estado de cuenta estudiantil.",
            en: "View the awarded percentage directly on your student billing statement."
          },
          checks: {
            es: [
              "Confirmar porcentaje aplicado en CIA",
              "Asistir regularmente a ensayos semanales"
            ],
            en: [
              "Confirm applied percentage in CIA",
              "Attend weekly rehearsals regularly"
            ]
          }
        }
      ]
    },
    {
      id: "talento_isw",
      cat: "academica",
      catLabel: { es: "Académica", en: "Academic" },
      coverage: { es: "30% – 80%", en: "30% – 80%" },
      title: {
        es: "Beca al Talento Científico y Tecnológico",
        en: "Scientific & Tech Talent Scholarship"
      },
      desc: {
        es: "Apoya a estudiantes ganadores de olimpiadas de informática, matemáticas, robótica, hackathones o concursos nacionales de desarrollo.",
        en: "Supports winners of informatics, math, or robotics olympiads, hackathons, or national software development contests."
      },
      gpa: "8.5",
      window: { es: "Convocatoria anual", en: "Annual call" },
      office: { es: "Departamento de Computación y Diseño", en: "Computing & Design Dept." },
      portalUrl: "https://www.itson.mx/servicios/becas",
      reqs: {
        es: [
          "Constancia oficial de premiación estatal, nacional o internacional.",
          "Carta de respaldo de la coordinación de Ingeniería en Software.",
          "Promedio mínimo de 8.5."
        ],
        en: [
          "Official award certificate at state, national, or international level.",
          "Endorsement letter from Software Engineering coordination.",
          "Minimum 8.5 GPA."
        ]
      },
      steps: [
        {
          title: { es: "1. Recopilación de reconocimientos", en: "1. Gathering awards" },
          desc: {
            es: "Reúne diplomas o constancias oficiales de olimpiadas (OMI, OMM) o hackathones acreditados.",
            en: "Collect official diplomas or certificates from olympiads (OMI, OMM) or accredited hackathons."
          },
          checks: {
            es: [
              "Digitalizar constancias con sello oficial",
              "Redactar breve resumen de participación técnica"
            ],
            en: [
              "Scan certificates with official seal",
              "Write brief summary of technical achievement"
            ]
          }
        },
        {
          title: { es: "2. Aval de Coordinación ISW", en: "2. ISW Coordination endorsement" },
          desc: {
            es: "Presenta tu expediente ante la coordinación de ISW en el Edificio 1800 para emitir el aval departamental.",
            en: "Present your file to ISW coordination in Building 1800 for departmental endorsement."
          },
          checks: {
            es: [
              "Solicitar cita en Cubículo 31 · Edificio 1800",
              "Obtener oficio de recomendación académica"
            ],
            en: [
              "Schedule visit at Office 31 · Building 1800",
              "Obtain academic recommendation letter"
            ]
          }
        },
        {
          title: { es: "3. Postulación ante Comité de Becas", en: "3. Submission to Scholarship Committee" },
          desc: {
            es: "Ingresa la solicitud junto con el aval departamental en la plataforma institucional.",
            en: "Submit your application together with the departmental endorsement on the institutional platform."
          },
          checks: {
            es: [
              "Adjuntar aval + constancias en un solo archivo PDF",
              "Guardar comprobante de recepción"
            ],
            en: [
              "Attach endorsement + certificates in a single PDF",
              "Save submission receipt"
            ]
          }
        },
        {
          title: { es: "4. Resolución y vinculación a proyectos", en: "4. Resolution & project involvement" },
          desc: {
            es: "Al aprobarse la beca, podrás integrarte a clubes de programación competitiva y proyectos de investigación ISW.",
            en: "Once approved, you can join competitive programming clubs and ISW research projects."
          },
          checks: {
            es: [
              "Verificar descuento aplicado en colegiatura",
              "Integrarte a equipo representativo de programación"
            ],
            en: [
              "Verify tuition discount applied",
              "Join representative programming team"
            ]
          }
        }
      ]
    },
    {
      id: "federal_jef",
      cat: "externa",
      catLabel: { es: "Externas y Convenios", en: "External & Agreements" },
      coverage: { es: "Apoyo mensual directo", en: "Direct monthly stipend" },
      title: {
        es: "Beca Federal Jóvenes Escribiendo el Futuro",
        en: "Federal Youth Writing the Future Grant"
      },
      desc: {
        es: "Beca federal de educación superior otorgada mediante transferencia directa bimestral a estudiantes inscritos en instituciones públicas como ITSON.",
        en: "Federal higher-education grant disbursed bi-monthly directly to students enrolled at public universities like ITSON."
      },
      gpa: "Regular",
      window: { es: "Septiembre y Marzo (SUBES)", en: "September & March (SUBES)" },
      office: { es: "Enlace Becas Federales ITSON", en: "ITSON Federal Grants Liaison" },
      portalUrl: "https://subes.becasbenitojuarez.gob.mx/",
      reqs: {
        es: [
          "Estar inscrito como alumno regular en licenciatura en ITSON.",
          "Activar ficha escolar en la plataforma federal SUBES.",
          "No contar con otra beca federal con el mismo fin."
        ],
        en: [
          "Be enrolled as a regular undergraduate student at ITSON.",
          "Activate student profile on the federal SUBES platform.",
          "Not hold another federal grant for the same purpose."
        ]
      },
      steps: [
        {
          title: { es: "1. Verificación de ficha escolar en ITSON", en: "1. Student record check at ITSON" },
          desc: {
            es: "ITSON reporta tu matrícula activa ante la Coordinación Nacional de Becas al iniciar el semestre.",
            en: "ITSON reports your active enrollment to the National Scholarship Agency at the start of the term."
          },
          checks: {
            es: [
              "Confirmar inscripción completa en CIA",
              "Verificar que tu CURP esté correcta en Registro Escolar"
            ],
            en: [
              "Confirm full enrollment in CIA",
              "Verify your CURP is accurate in Student Records"
            ]
          }
        },
        {
          title: { es: "2. Activación en portal SUBES", en: "2. Activation on SUBES portal" },
          desc: {
            es: "Ingresa a subes.becasbenitojuarez.gob.mx, revisa tu información escolar y presiona Activar Ficha.",
            en: "Log into subes.becasbenitojuarez.gob.mx, verify your school info, and click Activate Profile."
          },
          checks: {
            es: [
              "Iniciar sesión con CURP y contraseña SUBES",
              "Activar ficha escolar correspondiente a ITSON"
            ],
            en: [
              "Log in with CURP and SUBES password",
              "Activate student profile corresponding to ITSON"
            ]
          }
        },
        {
          title: { es: "3. Solicitud de beca y cédula", en: "3. Grant request & survey" },
          desc: {
            es: "Selecciona la convocatoria vigente y llena la cédula socioeconómica en línea.",
            en: "Select the active grant call and complete the online socioeconomic form."
          },
          checks: {
            es: [
              "Finalizar solicitud antes del cierre de plataforma",
              "Descargar acuse con folio de participación"
            ],
            en: [
              "Finalize request before platform deadline",
              "Download receipt with participation folio"
            ]
          }
        },
        {
          title: { es: "4. Tarjeta Banco del Bienestar", en: "4. Banco del Bienestar card" },
          desc: {
            es: "Consulta resultados en el Buscador de Estatus y recibe tus depósitos bimestrales.",
            en: "Check results on the Status Finder and receive your bi-monthly deposits."
          },
          checks: {
            es: [
              "Consultar estatus de beneficiario con tu CURP",
              "Acudir a entrega de tarjeta en sede indicada si eres nuevo"
            ],
            en: [
              "Check beneficiary status using your CURP",
              "Attend card pickup at designated location if new"
            ]
          }
        }
      ]
    },
    {
      id: "sonora_oportunidades",
      cat: "externa",
      catLabel: { es: "Externas y Convenios", en: "External & Agreements" },
      coverage: { es: "Estímulo económico estatal", en: "State financial stipend" },
      title: {
        es: "Becas Sonora de Oportunidades (Instituto de Becas)",
        en: "Sonora Opportunities Scholarships (State Institute)"
      },
      desc: {
        es: "Programa del Gobierno del Estado de Sonora para estudiantes universitarios inscritos en instituciones públicas del estado.",
        en: "Sonora State Government program for university students enrolled in public higher-education institutions across the state."
      },
      gpa: "8.0",
      window: { es: "Convocatoria semestral estatal", en: "Semester state call" },
      office: { es: "Instituto de Becas y Crédito Educativo de Sonora", en: "Sonora Institute of Scholarships & Credit" },
      portalUrl: "https://becasycredito.sonora.gob.mx/",
      reqs: {
        es: [
          "Ser estudiante sonorense o residente inscrito en ITSON.",
          "Constancia de inscripción y kardex emitidos por ITSON.",
          "CLABE interbancaria a nombre del estudiante."
        ],
        en: [
          "Be a Sonora student or resident enrolled at ITSON.",
          "Enrollment proof and transcript issued by ITSON.",
          "Bank CLABE account under the student's name."
        ]
      },
      steps: [
        {
          title: { es: "1. Descarga de constancia en CIA", en: "1. Download proof in CIA" },
          desc: {
            es: "Obtén tu constancia de estudios vigente y kardex desde los servicios escolares digitales de ITSON.",
            en: "Download your current enrollment proof and transcript from ITSON digital student services."
          },
          checks: {
            es: [
              "Descargar constancia de inscripción con sello digital",
              "Verificar promedio en kardex"
            ],
            en: [
              "Download digitally sealed enrollment certificate",
              "Check GPA on transcript"
            ]
          }
        },
        {
          title: { es: "2. Registro en becasycredito.sonora.gob.mx", en: "2. Register at becasycredito.sonora.gob.mx" },
          desc: {
            es: "Crea tu cuenta en el portal estatal y captura tus datos académicos y socioeconómicos.",
            en: "Create your account on the state portal and enter your academic and socioeconomic data."
          },
          checks: {
            es: [
              "Subir identificación oficial, CURP y comprobante de domicilio",
              "Adjuntar constancia de estudios ITSON"
            ],
            en: [
              "Upload photo ID, CURP, and proof of address",
              "Attach ITSON enrollment certificate"
            ]
          }
        },
        {
          title: { es: "3. Validación de cuenta bancaria", en: "3. Bank account validation" },
          desc: {
            es: "Registra una cuenta de débito propia con CLABE de 18 dígitos para dispersión del apoyo.",
            en: "Register a personal debit account with an 18-digit CLABE for fund disbursement."
          },
          checks: {
            es: [
              "Verificar que la cuenta esté a nombre del solicitante",
              "Subir carátula de estado de cuenta bancario"
            ],
            en: [
              "Confirm account is under applicant's name",
              "Upload bank statement cover page"
            ]
          }
        },
        {
          title: { es: "4. Publicación de resultados", en: "4. Results publication" },
          desc: {
            es: "Consulta tu folio en el portal del Instituto de Becas de Sonora en la fecha señalada.",
            en: "Look up your folio on the Sonora Scholarship Institute portal on the announced date."
          },
          checks: {
            es: [
              "Guardar folio de solicitud",
              "Revisar calendario de depósitos estatales"
            ],
            en: [
              "Save application folio",
              "Check state disbursement schedule"
            ]
          }
        }
      ]
    },
    {
      id: "convenio_familiar",
      cat: "socioeconomica",
      catLabel: { es: "Socioeconómica", en: "Socioeconomic" },
      coverage: { es: "15% – 30%", en: "15% – 30%" },
      title: {
        es: "Descuento por Hermanos e Hijos de Egresados / Personal",
        en: "Siblings & Alumni/Staff Family Tuition Discount"
      },
      desc: {
        es: "Beneficio institucional aplicable cuando dos o más hermanos estudian simultáneamente en ITSON o para hijos de egresados acreditados.",
        en: "Institutional benefit applicable when two or more siblings study simultaneously at ITSON or for children of accredited alumni."
      },
      gpa: "8.0",
      window: { es: "Inicio de cada semestre", en: "Start of each semester" },
      office: { es: "Crédito y Cobranza · Unidad Náinari", en: "Credit & Collections · Náinari Unit" },
      portalUrl: "https://www.itson.mx/servicios/becas",
      reqs: {
        es: [
          "Actas de nacimiento que acrediten parentesco directo.",
          "Comprobante de inscripción vigente de ambos hermanos en ITSON.",
          "No ser acumulable con otras becas superiores al porcentaje."
        ],
        en: [
          "Birth certificates proving direct family relationship.",
          "Current enrollment proof for both siblings at ITSON.",
          "Non-stackable with other grants exceeding this percentage."
        ]
      },
      steps: [
        {
          title: { es: "1. Inscripción de ambos estudiantes", en: "1. Enrollment of both students" },
          desc: {
            es: "Asegúrate de que ambos hermanos tengan su carga académica registrada en el semestre actual.",
            en: "Ensure both siblings have their course loads registered for the current semester."
          },
          checks: {
            es: [
              "Contar con los ID de alumno de ambos hermanos",
              "Verificar horarios inscritos en CIA"
            ],
            en: [
              "Have student IDs for both siblings",
              "Verify enrolled schedules in CIA"
            ]
          }
        },
        {
          title: { es: "2. Documentación de parentesco", en: "2. Relationship documentation" },
          desc: {
            es: "Reúne copias legibles de las actas de nacimiento de los solicitantes.",
            en: "Gather legible copies of the applicants' birth certificates."
          },
          checks: {
            es: [
              "Digitalizar actas de nacimiento",
              "Preparar identificaciones universitarias o oficiales"
            ],
            en: [
              "Scan birth certificates",
              "Prepare student or official photo IDs"
            ]
          }
        },
        {
          title: { es: "3. Solicitud en Crédito y Cobranza", en: "3. Request at Credit & Collections" },
          desc: {
            es: "Presenta la solicitud de descuento familiar en ventanilla o mediante correo de atención estudiantil.",
            en: "Submit the family discount request at the service window or via student billing email."
          },
          checks: {
            es: [
              "Indicar matrícula a la que se aplicará el descuento",
              "Recibir folio de autorización"
            ],
            en: [
              "Specify student ID receiving the discount",
              "Receive authorization folio"
            ]
          }
        },
        {
          title: { es: "4. Validación en parcialidades", en: "4. Installment validation" },
          desc: {
            es: "Confirma el ajuste en tu estado de cuenta antes de cubrir las parcialidades del ciclo.",
            en: "Confirm the adjustment on your billing statement before paying term installments."
          },
          checks: {
            es: [
              "Revisar estado de cuenta actualizado en CIA",
              "Renovar comprobación cada inicio de semestre"
            ],
            en: [
              "Review updated statement in CIA",
              "Renew verification at the start of each term"
            ]
          }
        }
      ]
    }
  ];

  let currentLang = localStorage.getItem("lang") === "en" ? "en" : "es";
  let activeFilter = "all";
  let selectedId = SCHOLARSHIPS[0].id;
  let activeStepIndex = 0;
  let checkedState = {};

  function getFilteredScholarships() {
    if (activeFilter === "all") return SCHOLARSHIPS;
    return SCHOLARSHIPS.filter((s) => s.cat === activeFilter);
  }

  function getSelectedScholarship() {
    const visible = getFilteredScholarships();
    let found = visible.find((s) => s.id === selectedId);
    if (!found && visible.length > 0) {
      found = visible[0];
      selectedId = found.id;
    }
    return found || SCHOLARSHIPS[0];
  }

  function renderCards() {
    const container = document.getElementById("supCards");
    if (!container) return;
    const dict = I18N[currentLang];
    const items = getFilteredScholarships();

    if (!items.some((s) => s.id === selectedId) && items.length > 0) {
      selectedId = items[0].id;
      activeStepIndex = 0;
    }

    container.innerHTML = items
      .map((item) => {
        const isSelected = item.id === selectedId;
        return `
          <button
            type="button"
            class="sup-card${isSelected ? " is-selected" : ""}"
            data-sup-id="${item.id}"
            aria-pressed="${isSelected}"
          >
            <div>
              <div class="sup-card-top">
                <span class="sup-card-cat">${item.catLabel[currentLang]}</span>
                <span class="sup-card-pct">${item.coverage[currentLang]}</span>
              </div>
              <h3>${item.title[currentLang]}</h3>
              <p>${item.desc[currentLang]}</p>
            </div>
            <div class="sup-card-foot">
              ${isSelected ? dict.card_active : dict.card_cta}
            </div>
          </button>
        `;
      })
      .join("");

    container.querySelectorAll(".sup-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-sup-id");
        if (!id || id === selectedId) return;
        selectedId = id;
        activeStepIndex = 0;
        renderAll();
      });
    });
  }

  function renderSummary() {
    const item = getSelectedScholarship();
    if (!item) return;

    const catEl = document.getElementById("sumCategory");
    const pctEl = document.getElementById("sumCoverage");
    const titleEl = document.getElementById("sumTitle");
    const descEl = document.getElementById("sumDesc");
    const gpaEl = document.getElementById("sumGpa");
    const winEl = document.getElementById("sumWindow");
    const offEl = document.getElementById("sumOffice");
    const reqsEl = document.getElementById("sumReqs");
    const linkEl = document.getElementById("sumPortalLink");

    if (catEl) catEl.textContent = item.catLabel[currentLang];
    if (pctEl) pctEl.textContent = item.coverage[currentLang];
    if (titleEl) titleEl.textContent = item.title[currentLang];
    if (descEl) descEl.textContent = item.desc[currentLang];
    if (gpaEl) gpaEl.textContent = item.gpa;
    if (winEl) winEl.textContent = item.window[currentLang];
    if (offEl) offEl.textContent = item.office[currentLang];
    if (linkEl) linkEl.href = item.portalUrl;

    if (reqsEl) {
      reqsEl.innerHTML = item.reqs[currentLang]
        .map((r) => `<li>${r}</li>`)
        .join("");
    }
  }

  function renderTutorial() {
    const item = getSelectedScholarship();
    if (!item) return;
    const dict = I18N[currentLang];
    const steps = item.steps;
    if (activeStepIndex >= steps.length) activeStepIndex = 0;

    const tabsEl = document.getElementById("tutStepTabs");
    const bodyEl = document.getElementById("tutStepBody");
    const checklistEl = document.getElementById("tutChecklist");
    const progressEl = document.getElementById("tutProgressPill");
    const prevBtn = document.getElementById("tutPrevStepBtn");
    const nextBtn = document.getElementById("tutNextStepBtn");

    let completedSteps = 0;
    steps.forEach((st, idx) => {
      const checks = st.checks[currentLang];
      const allDone = checks.every((_, cIdx) => Boolean(checkedState[`${item.id}_${idx}_${cIdx}`]));
      if (allDone) completedSteps += 1;
    });

    if (progressEl) {
      progressEl.textContent = `${completedSteps} / ${steps.length}`;
    }

    if (tabsEl) {
      tabsEl.innerHTML = steps
        .map((st, idx) => {
          const checks = st.checks[currentLang];
          const isDone = checks.every((_, cIdx) => Boolean(checkedState[`${item.id}_${idx}_${cIdx}`]));
          const isActive = idx === activeStepIndex;
          return `
            <button
              type="button"
              class="tut-tab-btn${isActive ? " is-active" : ""}${isDone ? " is-done" : ""}"
              data-step-idx="${idx}"
            >
              ${dict.step_label(idx + 1)} ${isDone ? "✓" : ""}
            </button>
          `;
        })
        .join("");

      tabsEl.querySelectorAll(".tut-tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeStepIndex = Number(btn.getAttribute("data-step-idx"));
          renderTutorial();
        });
      });
    }

    const currentStep = steps[activeStepIndex];
    if (bodyEl && currentStep) {
      bodyEl.innerHTML = `
        <h3>${currentStep.title[currentLang]}</h3>
        <p>${currentStep.desc[currentLang]}</p>
      `;
    }

    if (checklistEl && currentStep) {
      const checks = currentStep.checks[currentLang];
      checklistEl.innerHTML = checks
        .map((label, cIdx) => {
          const key = `${item.id}_${activeStepIndex}_${cIdx}`;
          const isChecked = Boolean(checkedState[key]);
          return `
            <label class="tut-check-item${isChecked ? " is-checked" : ""}">
              <input type="checkbox" data-check-key="${key}" ${isChecked ? "checked" : ""}>
              <span>${label}</span>
            </label>
          `;
        })
        .join("");

      checklistEl.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.addEventListener("change", () => {
          const k = cb.getAttribute("data-check-key");
          checkedState[k] = cb.checked;
          renderTutorial();
        });
      });
    }

    if (prevBtn) {
      prevBtn.disabled = activeStepIndex === 0;
    }
    if (nextBtn) {
      nextBtn.disabled = activeStepIndex >= steps.length - 1;
    }
  }

  function renderAll() {
    renderCards();
    renderSummary();
    renderTutorial();
  }

  function applySupportsLanguage(lang) {
    currentLang = lang === "en" ? "en" : "es";
    const dict = I18N[currentLang];
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-sup-i18n]").forEach((el) => {
      const key = el.getAttribute("data-sup-i18n");
      if (dict[key] !== undefined && typeof dict[key] !== "function") {
        el.innerHTML = dict[key];
      }
    });

    renderAll();
  }

  function initSupportsPage() {
    const filtersEl = document.getElementById("supFilters");
    if (filtersEl) {
      filtersEl.querySelectorAll(".sup-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeFilter = btn.getAttribute("data-filter") || "all";
          filtersEl.querySelectorAll(".sup-filter-btn").forEach((b) => {
            b.classList.toggle("is-active", b === btn);
          });
          activeStepIndex = 0;
          renderAll();
        });
      });
    }

    const cardsEl = document.getElementById("supCards");
    const prevCarouselBtn = document.getElementById("supPrevBtn");
    const nextCarouselBtn = document.getElementById("supNextBtn");

    if (prevCarouselBtn && cardsEl) {
      prevCarouselBtn.addEventListener("click", () => {
        cardsEl.scrollBy({ left: -296, behavior: "smooth" });
      });
    }

    if (nextCarouselBtn && cardsEl) {
      nextCarouselBtn.addEventListener("click", () => {
        cardsEl.scrollBy({ left: 296, behavior: "smooth" });
      });
    }

    const resetBtn = document.getElementById("tutResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const item = getSelectedScholarship();
        if (!item) return;
        Object.keys(checkedState).forEach((k) => {
          if (k.startsWith(`${item.id}_`)) {
            delete checkedState[k];
          }
        });
        renderTutorial();
      });
    }

    const prevStepBtn = document.getElementById("tutPrevStepBtn");
    const nextStepBtn = document.getElementById("tutNextStepBtn");

    if (prevStepBtn) {
      prevStepBtn.addEventListener("click", () => {
        if (activeStepIndex > 0) {
          activeStepIndex -= 1;
          renderTutorial();
        }
      });
    }

    if (nextStepBtn) {
      nextStepBtn.addEventListener("click", () => {
        const item = getSelectedScholarship();
        if (item && activeStepIndex < item.steps.length - 1) {
          activeStepIndex += 1;
          renderTutorial();
        }
      });
    }

    window.addEventListener("itson:langchange", (e) => {
      if (e.detail && e.detail.lang) {
        applySupportsLanguage(e.detail.lang);
      }
    });

    const observer = new MutationObserver(() => {
      renderAll();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });

    applySupportsLanguage(localStorage.getItem("lang") === "en" ? "en" : "es");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSupportsPage);
  } else {
    initSupportsPage();
  }
})();