# Portal Web Informativo · Ingeniería en Software (ISW) — ITSON

Sitio web multipágina interactivo diseñado para aspirantes y estudiantes de la **Licenciatura en Ingeniería en Software (ISW)** del **Instituto Tecnológico de Sonora (ITSON)**, con enfoque principal en el **Campus Náinari (Edificio LV-1800)** en Ciudad Obregón, Sonora.

---

## Características principales

* **Diseño institucional y Glassmorphism:** Barra de navegación flotante estilo cápsula, paleta azul institucional ITSON (`#1f6fe5`, `#1558bd`, `#07122a`) y soporte completo para **modo claro y modo oscuro**.
* **Localización bilingüe (ES / EN):** Cambio dinámico de idioma entre español e inglés sincronizado en todas las vistas mediante almacenamiento local.
* **Mapa interactivo del Campus (`pages/itson-paths.html`):** Visualización de accesos y trayectos peatonales hacia el Edificio LV-1800 dentro de Unidad Náinari.
* **Rutas de transporte urbano UNE (`pages/paths.html`):**
  * Mapa interactivo basado en Leaflet + OpenStreetMap (sin necesidad de API keys externas).
  * Detección automática de la línea de camión más cercana al hacer clic en cualquier punto del mapa o al usar geolocalización.
  * Carrusel horizontal de líneas (`Linea 1`, `Linea 3`, `Linea 4`, `Linea 7`, `Linea 10`, `Linea 12`) con enlace directo al portal oficial de rastreo GPS en tiempo real de **UNE Sonora**.
* **Asistente Virtual PotroBot (`pages/chat-bot.html`):**
  * Base de conocimiento bilingüe con **32 preguntas frecuentes** organizadas por categorías.
  * Carrusel horizontal manual con efecto de **escáner ASCII** en cada tarjeta.
  * Respuestas segmentadas con **casillas de verificación interactivas** para desplegar únicamente los apartados de interés.
* **Catálogo de Becas y Apoyos (`pages/supports.html`):** Filtrado por categoría (Académica, Socioeconómica, Deportiva/Cultural y Externas) y tutorial interactivo de 4 pasos con checklists de seguimiento.
* **Explorador del Plan de Estudios (`pages/plan.html`):** Malla curricular de 8 semestres filtrable por semestre y área de conocimiento, más descarga directa del documento oficial `PlanISW.pdf`.

---

## Estructura del proyecto

```text
├── index.html                  # Página principal del programa ISW
├── assets/
│   ├── Itsonlogo.png           # Logotipo institucional ITSON
│   ├── PI.png                  # Emblema institucional para pie de página
│   ├── PotroAsistente.png      # Avatar del asistente virtual PotroBot
│   └── PlanISW.pdf             # Mapa curricular oficial descargable
├── css/
│   ├── styles.css              # Estilos globales, variables de tema, navbar y footer
│   ├── paths.css               # Estilos del mapa de rutas UNE y carrusel
│   ├── chat-bot.css            # Estilos de PotroBot, escáner ASCII y burbujas
│   ├── supports.css            # Estilos de becas y tutorial de 4 pasos
│   └── plan.css                # Estilos del plan de estudios y fondo ambiental
├── js/
│   ├── app.js                  # Lógica global (idioma ES/EN, tema oscuro/claro, UI)
│   ├── routes-data.js          # Coordenadas y metadatos de rutas urbanas UNE
│   ├── une-live.js             # Capa de telemetría en vivo sobre el mapa
│   ├── paths.js                # Cálculo de ruta más cercana y control de Leaflet
│   ├── chat-bot.js             # Motor de búsqueda local y banco de 32 temas
│   ├── supports.js             # Filtros de becas y progreso de checklists
│   └── plan.js                 # Filtrado por semestre y área de conocimiento
└── pages/
    ├── itson-paths.html        # Rutas internas en Campus Náinari
    ├── paths.html              # Rutas de transporte urbano hacia ITSON
    ├── chat-bot.html           # Interfaz completa de PotroBot
    ├── supports.html           # Becas y apoyos financieros
    └── plan.html               # Plan de estudios interactivo