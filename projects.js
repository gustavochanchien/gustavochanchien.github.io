// Project catalog powering index.html (and legacy index_old.html via body + carouselSlides).
window.projectsData = {
  carouselSlides: [
    {
      imageUrl: "images/telemetry.webp",
      alt: "ESP32 hot air balloon live telemetry dashboard",
      href: "https://github.com/gustavochanchien/ESP32_Basic_Telemetry",
      openInNewTab: true,
      loading: "eager"
    },
    {
      imageUrl: "images/preview-screenshots/crossdeck-dashboard.webp",
      alt: "CrossDeck live Daily Dashboard and UI demo on an Xteink X3 e-reader",
      href: "https://github.com/gustavochanchien/CrossDeck",
      openInNewTab: true,
      loading: "lazy"
    },
    {
      imageUrl: "images/epi.webp",
      alt: "Outbreak Simulator SEIRD epidemiology interface",
      href: "/outbreak-simulator",
      openInNewTab: true,
      loading: "lazy"
    },
    {
      imageUrl: "images/preview-screenshots/roundhouserunner.jpg",
      alt: "Roundhouse Runner New Mexico legislative bills, budget, and hearing dashboard",
      href: "https://roundhouserunner.com",
      openInNewTab: true,
      loading: "lazy"
    },
    {
      imageUrl: "images/preview-screenshots/crime-dash.webp",
      alt: "Albuquerque 911 incident geospatial dashboard",
      href: "/abq-crime-dashboard",
      openInNewTab: true,
      loading: "lazy"
    }
  ],

  sections: [
    {
      id: "apps",
      tabLabel: "Apps & Systems",
      title: "Apps & Systems",
      description: "Full-stack platforms, offline-first clinical tools, civic data systems, and embedded firmware.",
      items: [
        {
          featured: true,
          label: "TinyTools",
          category: "Research Paper · Embedded ML",
          title: "TinyTools — Sub-10 MB Tool-Calling LLMs for Microcontrollers",
          tags: ["PyTorch", "C99", "ESP32-S3", "INT4 Q4_0", "MTP-3", "SpanTrie FSM"],
          summary: "Research preprint and zero-dependency C99 firmware introducing a family of 0.36–4.40 MB 4-bit (Q4_0) tool-calling language models running natively on an $8 Seeed Studio XIAO ESP32-S3 Sense (8 MB PSRAM). Combines balanced byte-safe vocabulary pruning, replay + forward-KL forgetting preservation, <2 KB SpanTrie constrained decoding, lossless MTP-3 speculative decoding, and RelaxQAT—reaching 80.4% Clean EM and 70.3% real Whisper ASR EM on TinyTools-8M (5.46 MB RAM) and 25.4 tok/s on real ESP32-S3 silicon on TinyTools-1M.",
          body: "[PyTorch, C99, ESP32-S3, INT4 Q4_0, MTP-3] Research paper and C99 firmware for 0.36–4.40 MB 4-bit tool-calling language models executing natively on an ESP32-S3 microcontroller. https://doi.org/10.13140/RG.2.2.17187.69926",
          images: [
            {
              url: "images/preview-screenshots/tinytools-pipeline.webp",
              alt: "TinyTools SFT, forgetting-preservation, and ESP32-S3 deployment pipeline overview",
              fit: "contain"
            }
          ],
          links: [
            { label: "ResearchGate Paper (DOI)", url: "https://doi.org/10.13140/RG.2.2.17187.69926" },
            { label: "Paper PDF", url: "https://github.com/gustavochanchien/TinyTools/blob/main/paper/tinytools.pdf" },
            { label: "GitHub", url: "https://github.com/gustavochanchien/TinyTools" }
          ]
        },
        {
          featured: true,
          label: "CrossDeck",
          category: "Embedded OS · Open Source",
          title: "CrossDeck — Pocket E-Ink OS for Xteink & ESP32",
          tags: ["C++", "ESP32-C3/S3", "WebAssembly (wasm3)", "ESP-NOW", "PlatformIO", "PWA"],
          summary: "Open-source pocket E-Ink OS engineered to run inside 400 KB SRAM. Pairs an EPUB reading engine with a sandboxed WebAssembly app runtime, native SM-2 Anki flashcards, an offline 14-day weather dashboard, zero-router ESP-NOW multiplayer games, an 80–95 ms turbo UI waveform LUT, and a browser USB-C Web Studio.",
          body: "[C++, ESP32-C3/S3, WebAssembly, ESP-NOW, PlatformIO, PWA] Open-source pocket E-Ink OS engineered to run inside 400 KB SRAM with EPUB reading, sandboxed wasm3 apps, native Anki flashcards, ESP-NOW multiplayer, and a browser USB-C Web Studio. https://github.com/gustavochanchien/CrossDeck",
          images: [
            {
              url: "images/preview-screenshots/crossdeck-dashboard.webp",
              alt: "CrossDeck live Daily Dashboard and UI demo on an Xteink X3 e-reader",
              fit: "portrait"
            },
            {
              url: "images/preview-screenshots/crossdeck-apps.webp",
              alt: "CrossDeck Apps Launcher running on an Xteink X3 e-reader",
              fit: "portrait"
            }
          ],
          links: [
            { label: "GitHub", url: "https://github.com/gustavochanchien/CrossDeck" },
            { label: "Web Studio", url: "https://gustavochanchien.github.io/CrossDeck/" }
          ]
        },
        {
          featured: true,
          label: "Roundhouse Runner",
          category: "Civic Data · Legislative",
          title: "Roundhouse Runner — New Mexico Capitol Record",
          tags: ["JavaScript", "Python", "faster-whisper", "LegiScan", "NM CFIS", "OpenFEC"],
          summary: "New Mexico legislative platform tracking bills, floor & committee votes, verified hearing transcripts, FY budget breakdowns, and campaign finance across sessions.",
          body: "[JavaScript, Python, faster-whisper, LegiScan, NM CFIS, OpenFEC] New Mexico legislative platform tracking bills, floor & committee votes, verified hearing transcripts, FY budget breakdowns, and campaign finance across sessions. https://roundhouserunner.com",
          images: [
            {
              url: "images/preview-screenshots/roundhouserunner.jpg",
              alt: "Roundhouse Runner New Mexico legislative bills, budget, and hearing dashboard"
            }
          ],
          links: [
            { label: "Live Site", url: "https://roundhouserunner.com" }
          ]
        },
        {
          featured: true,
          label: "NM-SIBI",
          category: "Public Health · Biostatistics",
          title: "NM-SIBI — New Mexico Public Health Analytics Workbench",
          tags: ["Vue 3", "Vite", "SVG GIS", "NM-IBIS", "CDC PLACES", "Census ACS"],
          summary: "Verifiable NMDOH NM-IBIS mirror and multi-database public-health workbench (Census ACS, CDC PLACES/SVI, HRSA, EPA) with 33-county choropleth maps, equity forest plots, county scorecards, and reproducible Python/R/SAS code export.",
          body: "[Vue 3, Vite, SVG GIS, NM-IBIS, CDC PLACES, Census ACS] Verifiable NMDOH NM-IBIS mirror and multi-database public-health workbench with 33-county maps, equity forest plots, county scorecards, and Python/R/SAS code export. https://nm-sibi.com",
          images: [
            {
              url: "images/preview-screenshots/nm-sibi.webp",
              alt: "NM-SIBI New Mexico 33-county public health choropleth map and rankings"
            }
          ],
          links: [
            { label: "Live Site", url: "https://nm-sibi.com" }
          ]
        },
        {
          featured: true,
          label: "Pregunton",
          category: "Full-Stack · Public Health",
          title: "Pregunton Survey & Field Case-Management Platform",
          tags: ["Vue 3", "TypeScript", "Firebase", "Firestore", "Chart.js", "Vitest"],
          summary: "Bilingual community engagement survey and longitudinal field case-management platform built for Community Health Workers. Supports custom multi-language templates, role-based access control, code-based distribution, conditional logic, and live reporting dashboards.",
          body: "[Vue 3, TypeScript, Firebase, Firestore, Chart.js, Vitest] Bilingual community engagement survey and field case-management platform with custom templates, role-based access control, and live analytics dashboards. https://pregunton.org",
          images: [
            {
              url: "images/preview-screenshots/pregunton1.webp",
              alt: "Pregunton survey campaigns dashboard"
            },
            {
              url: "images/preview-screenshots/pregunton2.webp",
              alt: "Pregunton survey template builder"
            },
            {
              url: "images/preview-screenshots/pregunton3.webp",
              alt: "Pregunton live results analytics"
            }
          ],
          links: [
            { label: "Live App", url: "https://pregunton.org" }
          ]
        },
        {
          label: "HospitalRun v3",
          category: "Open Source · Clinical",
          title: "HospitalRun v3 — Offline-First Hospital EMR",
          tags: ["React 19", "TypeScript", "Dexie IndexedDB", "Supabase RLS", "TanStack Router", "Electron"],
          summary: "Modern offline-first hospital information system rebuilt as a PWA and Electron desktop app. Runs locally from IndexedDB with optional background sync to Supabase RLS or LAN hub-local mode, spanning patients, vitals, ICD-10/SNOMED diagnoses, pharmacy dispensary, clinical decision support rules, and 12 locales (including RTL).",
          body: "[React 19, TypeScript, Dexie IndexedDB, Supabase RLS, TanStack Router, Electron] Offline-first hospital EMR PWA and desktop app with IndexedDB local storage, Supabase sync, clinical decision support, and 12 locales. https://github.com/gustavochanchien/hospitalrun",
          images: [],
          links: [
            { label: "GitHub", url: "https://github.com/gustavochanchien/hospitalrun" },
            { label: "Interactive Demo", url: "https://taptiger.dev/demos/hospitalrun/" }
          ]
        },
        {
          label: "Engage for Equity",
          category: "Production · Survey Platform",
          title: "E² Community Engagement Survey Platform",
          tags: ["Vue 3", "Vite", "Firebase", "Google & Microsoft OAuth", "Chart.js", "Vitest"],
          summary: "Production deployment built on Pregunton for the Engage for Equity research partnership. Features unlimited multi-language template editing, cross-organization read-only survey sharing, Google and Microsoft Azure AD OAuth, custom report builders, and 188 passing automated tests.",
          body: "[Vue 3, Vite, Firebase, Google & Microsoft OAuth, Chart.js] Production multi-language community engagement survey and reporting platform deployed for Engage for Equity. https://engageforequitysurvey.web.app",
          images: [
            {
              url: "images/preview-screenshots/engage-editor.webp",
              alt: "E² bilingual English and Spanish survey template editor"
            },
            {
              url: "images/preview-screenshots/engage-campaigns.webp",
              alt: "E² survey campaign creation workflow"
            }
          ],
          links: [
            { label: "Live App", url: "https://engageforequitysurvey.web.app" },
            { label: "Interactive Demo", url: "https://taptiger.dev/demos/pregunton/" }
          ]
        },
        {
          label: "MiniEMR (DrNotes)",
          category: "Clinical · Demo",
          title: "MiniEMR — Hospitalist Clinical Charting App",
          tags: ["React 19", "TypeScript", "Firebase", "Tailwind CSS 4", "FHIR R4"],
          summary: "HIPAA-oriented patient tracking and clinical charting interface designed for hospitalist physicians. Includes multi-facility rounding lists, structured clinical notes, vitals, medications, labs, offline-first Firestore persistence, SMS MFA, and FHIR R4 export.",
          body: "[React 19, TypeScript, Firebase, Tailwind CSS 4, FHIR R4] Lightweight offline-first clinical charting app for hospitalist physicians with notes, vitals, tasks, SMS MFA, and FHIR R4 export. https://taptiger.dev/demos/mini-emr/",
          images: [],
          links: [
            { label: "Interactive Demo", url: "https://taptiger.dev/demos/mini-emr/" }
          ]
        },
        {
          label: "WhatsApp Family Agent",
          category: "AI Agent · Automation",
          title: "PicoClaw WhatsApp Agent Family Calendar Planner",
          tags: ["Python", "Gemini API", "PicoClaw", "WhatsApp Web API", "Google Cloud"],
          summary: "Architecture and build walkthrough for an autonomous WhatsApp agent that parses unstructured family group chat messages with Gemini AI and syncs events to a shared Google Calendar—engineered to run on Google Cloud's free tier for under $1/month.",
          body: "[Python, Gemini API, PicoClaw, WhatsApp Web API, Google Cloud] Autonomous WhatsApp bot using Gemini AI and PicoClaw to parse family group chats and sync events to Google Calendar under $1/month. https://medium.com/p/40d5b5e83e99",
          images: [
            {
              url: "images/mediumarticleimage.webp",
              alt: "Architecture illustration for the WhatsApp Family Calendar AI agent"
            }
          ],
          links: [
            { label: "Technical Walkthrough", url: "https://medium.com/p/40d5b5e83e99" }
          ]
        }
      ]
    },

    {
      id: "civic-gis",
      tabLabel: "Civic Data & GIS",
      title: "Civic Data & GIS",
      description: "Geospatial dashboards, computer-vision map extraction, and municipal open-data tools.",
      items: [
        {
          label: "ABQ Crime Dashboard",
          category: "GIS · Open Data",
          title: "Albuquerque 911 Incident Geospatial Dashboard",
          tags: ["JavaScript", "Leaflet", "Chart.js", "ArcGIS REST API"],
          summary: "Client-side dashboard visualizing City of Albuquerque 911 incident data across three synchronized spatial modes—dot map, density heatmap, and ZIP-code choropleth—with time-range scrubbing, call-type filters, and live KPI charts.",
          body: "[JavaScript, Leaflet, Chart.js, ArcGIS REST API] Client-side Albuquerque 911 incident dashboard with dot map, heatmap, and ZIP-code choropleth views sourced from CABQ Open Data. https://gustavochanchien.github.io/abq-crime-dashboard/",
          images: [
            {
              url: "images/preview-screenshots/crime-dash.webp",
              alt: "Albuquerque 911 dashboard map and KPI charts"
            },
            {
              url: "images/preview-screenshots/crime-dash2.webp",
              alt: "Albuquerque 911 density heatmap mode"
            }
          ],
          links: [
            { label: "Live Demo", url: "https://gustavochanchien.github.io/abq-crime-dashboard/" },
            { label: "GitHub", url: "https://github.com/gustavochanchien/abq-crime-dashboard" }
          ]
        },
        {
          label: "Pathfinding Traffic Lab",
          category: "Algorithms · OSM",
          title: "Real-Road Pathfinding & Traffic Congestion Lab",
          tags: ["JavaScript", "MapLibre GL", "OpenStreetMap", "Overpass API"],
          summary: "Interactive traffic and routing simulation built on real Albuquerque OpenStreetMap road networks and speed limits. Compares A*, Dijkstra, Greedy Best-First, BFS, and DFS side by side under live congestion dynamics.",
          body: "[JavaScript, MapLibre GL, OpenStreetMap, Overpass API] Live traffic and pathfinding lab comparing A*, Dijkstra, Greedy, BFS, and DFS on real Albuquerque OSM road networks. https://gustavochanchien.github.io/pathfinding-experiment/",
          images: [
            {
              url: "images/preview-screenshots/pathfinding2.webp",
              alt: "Multi-agent traffic congestion simulation on Albuquerque streets"
            },
            {
              url: "images/preview-screenshots/pathfinding1.webp",
              alt: "Pathfinding search frontier comparison on OpenStreetMap roads"
            }
          ],
          links: [
            { label: "Live Demo", url: "https://gustavochanchien.github.io/pathfinding-experiment/" },
            { label: "GitHub", url: "https://github.com/gustavochanchien/pathfinding-experiment" }
          ]
        },
        {
          label: "Crash Map GIS Extractor",
          category: "Computer Vision · GIS",
          title: "NM Alcohol Crash Map Coordinate Extractor",
          tags: ["Python", "OpenCV", "GeoPandas", "Shapely", "Jupyter"],
          summary: "Computer-vision notebook that extracts spatial crash points from static NMDOT map images using color masking and OpenCV feature detection, applies ground-control-point georeferencing, and exports analysis-ready GeoJSON—bypassing a ~$2,000 raw-data fee.",
          body: "[Python, OpenCV, GeoPandas, Shapely, Jupyter] Extracts crash locations from static NMDOT map images via OpenCV color masking and ground-control-point georeferencing, exporting GeoJSON. https://github.com/gustavochanchien/nm-2023-alcohol-crash-data",
          images: [
            {
              url: "https://github.com/gustavochanchien/nm-2023-alcohol-crash-data/blob/main/images/finaloutput.png?raw=true",
              alt: "Georeferenced alcohol crash points extracted from static government maps"
            }
          ],
          links: [
            { label: "GitHub", url: "https://github.com/gustavochanchien/nm-2023-alcohol-crash-data" }
          ]
        }
      ]
    },

    {
      id: "sims-hardware",
      tabLabel: "Simulations & Hardware",
      title: "Simulations & Hardware",
      description: "Client-side scientific simulations, WebGL shaders, audio-reactive visuals, and ESP32 telemetry.",
      items: [
        {
          featured: true,
          label: "Outbreak Simulator",
          category: "Epidemiology · Simulation",
          title: "SEIRD Outbreak & Epidemiology Simulator",
          tags: ["JavaScript", "HTML5 Canvas", "SEIRD Model", "CSV Export"],
          summary: "Browser-based SEIRD compartmental and agent epidemiology simulator with tunable transmission, recovery, mortality, vaccination, and mutation parameters. Tracks live R₀/Rₜ trajectories across 10 disease presets and exports matching synthetic datasets to CSV.",
          body: "[JavaScript, HTML5 Canvas] Client-side SEIRD epidemiology simulator with tunable transmission, vaccination, and mutation parameters, live R0/Rt tracking, 10 scenario presets, and CSV export. https://gustavochanchien.github.io/outbreak-simulator/",
          images: [
            {
              url: "images/epi.webp",
              alt: "Outbreak Simulator live SEIRD agent canvas and epidemic curve charts"
            }
          ],
          links: [
            { label: "Live Demo", url: "https://gustavochanchien.github.io/outbreak-simulator/" },
            { label: "GitHub", url: "https://github.com/gustavochanchien/outbreak-simulator" }
          ]
        },
        {
          label: "ECG & VCG Simulator",
          category: "Biomedical · Canvas",
          title: "12-Lead ECG & 3D Vectorcardiogram Simulator",
          tags: ["JavaScript", "HTML5 Canvas", "3D Cardiac Vector"],
          summary: "Interactive 12-lead ECG and vectorcardiogram teaching tool that projects all leads from a shared synthetic 3D cardiac dipole vector. Includes 15+ rhythm and morphology presets (AFib, LBBB, STEMI, VT, Long QT) for exploring arrhythmia geometry.",
          body: "[JavaScript, HTML5 Canvas] Interactive 12-lead ECG and 3D vectorcardiogram simulator with 15+ rhythm and morphology presets for teaching cardiac arrhythmias. https://gustavochanchien.github.io/ecg-vector-simulator/",
          images: [],
          links: [
            { label: "Live Demo", url: "https://gustavochanchien.github.io/ecg-vector-simulator/" },
            { label: "GitHub", url: "https://github.com/gustavochanchien/ecg-vector-simulator" }
          ]
        },
        {
          label: "Balloon Swarm Display",
          category: "WebGL · Vision",
          title: "Interactive Mass Ascension Balloon Simulator",
          tags: ["Three.js", "WebGL", "MediaPipe Vision", "GLSL Shaders"],
          summary: "Instanced WebGL hot air balloon swarm featuring custom envelope pattern shaders, buoyancy-driven physics, mouse hover interaction, and optional webcam hand, wrist, or full-body tracking via MediaPipe.",
          body: "[Three.js, WebGL, MediaPipe Vision, GLSL] Instanced 3D hot air balloon swarm with custom shaders, buoyancy physics, and optional webcam hand/pose tracking via MediaPipe. https://gustavochanchien.github.io/balloon-simulator/",
          images: [
            {
              url: "images/preview-screenshots/interactive_balloons.webp",
              alt: "Instanced Three.js hot air balloon swarm simulation"
            }
          ],
          links: [
            { label: "Live Demo", url: "https://gustavochanchien.github.io/balloon-simulator/" },
            { label: "GitHub", url: "https://github.com/gustavochanchien/balloon-simulator" }
          ]
        },
        {
          label: "Albuquerque Box Sim",
          category: "3D · Physics",
          title: "Albuquerque Box Hot Air Balloon Flight Sandbox",
          tags: ["JavaScript", "MapLibre GL", "HTML5 Canvas", "WebGL"],
          summary: "3D wind-layer and balloon buoyancy sandbox set over Albuquerque terrain. Models the famous Albuquerque Box wind-shear pattern with procedural multi-layer wind vectors, particle trails, terrain extrusion, and camera presets.",
          body: "[JavaScript, MapLibre GL, HTML5 Canvas, WebGL] 3D hot air balloon and multi-layer wind-field flight sandbox over Albuquerque terrain. https://gustavochanchien.github.io/albuquerque-box-game/",
          images: [
            {
              url: "images/preview-screenshots/boxsim.webp",
              alt: "Albuquerque Box 3D balloon wind-layer simulation"
            }
          ],
          links: [
            { label: "Live Demo", url: "https://gustavochanchien.github.io/albuquerque-box-game/" },
            { label: "GitHub", url: "https://github.com/gustavochanchien/albuquerque-box-game" }
          ]
        },
        {
          label: "R/C Balloon Telemetry",
          category: "ESP32 · IoT",
          title: "ESP32 Telemetry & Lift Dashboard for R/C Balloons",
          tags: ["C++", "ESP32", "I2C", "DHT11 / MPL3115A2", "OLED", "Web UI"],
          summary: "Embedded ESP32 sensor module reading envelope infrared temperature, ambient humidity, barometric pressure, and altitude—serving a real-time Wi-Fi web dashboard with flight timer and live buoyancy lift calculations for physics demonstrations.",
          body: "[C++, ESP32, I2C, Web UI] Embedded ESP32 telemetry system for R/C hot air balloons serving a live Wi-Fi dashboard with temperature, altitude, and estimated lift calculations. https://github.com/gustavochanchien/ESP32_Basic_Telemetry",
          images: [
            {
              url: "images/telemetry.webp",
              alt: "Live R/C hot air balloon flight with real-time ESP32 telemetry dashboard"
            },
            {
              url: "images/telemetry2.webp",
              alt: "ESP32 breadboard prototype with MPL3115A2 altimeter, DHT11 sensor, and OLED display"
            }
          ],
          links: [
            { label: "GitHub", url: "https://github.com/gustavochanchien/ESP32_Basic_Telemetry" }
          ]
        },
        {
          label: "Projector Light Show",
          category: "Web Audio · Visuals",
          title: "Real-Time Audio-Reactive Projector Light Show",
          tags: ["JavaScript", "HTML5 Canvas", "Web Audio API"],
          summary: "Browser-based laser and volumetric light-show visualizer inspired by Blaize V3. Includes 30+ animated presets, BPM tap/sync controls, microphone-reactive beat detection, and a dual-screen pop-out control panel built for live projection.",
          body: "[JavaScript, HTML5 Canvas, Web Audio API] Real-time browser light-show visualizer with 30+ presets, beat detection, and a dual-screen pop-out controller for live projection. https://gustavochanchien.github.io/projector-light-show/",
          images: [
            {
              url: "images/preview-screenshots/lightshow.webp",
              alt: "Projector Light Show preset visualizer and live control interface"
            }
          ],
          links: [
            { label: "Live Demo", url: "https://gustavochanchien.github.io/projector-light-show/" },
            { label: "GitHub", url: "https://github.com/gustavochanchien/projector-light-show" }
          ]
        },
        {
          label: "BoidAI",
          category: "Neuroevolution · Canvas",
          title: "BoidAI — Neuroevolutionary Swarm Flocking",
          tags: ["JavaScript", "HTML5 Canvas", "Neural Networks", "Genetic Algorithms"],
          summary: "Emergent swarm intelligence sandbox combining classic boid flocking behaviors with compact neural-network controllers evolved across generations via genetic algorithms directly on an interactive HTML5 Canvas.",
          body: "[JavaScript, HTML5 Canvas, Neural Networks, Genetic Algorithms] Emergent swarm intelligence sandbox combining boid flocking with neural networks evolved through genetic algorithms. https://github.com/gustavochanchien/boidAI",
          images: [],
          links: [
            { label: "GitHub", url: "https://github.com/gustavochanchien/boidAI" }
          ]
        }
      ]
    },

    {
      id: "extensions",
      tabLabel: "Extensions",
      title: "Browser & Editor Extensions",
      description: "Focused Manifest V3 Chrome extensions and VS Code utilities with zero remote dependencies.",
      items: [
        {
          label: "ThemeAny",
          category: "Chrome · Manifest V3",
          title: "ThemeAny — Semantic True Dark Mode",
          tags: ["JavaScript", "Chrome Manifest V3", "CSS"],
          summary: "Chrome extension that applies semantic dark themes inspired by VS Code (10 built-in palettes including Monokai Pro, Dracula, and Nord Deep) to any site, with per-domain auto-apply rules and 100% local execution.",
          body: "[JavaScript, Chrome Manifest V3, CSS] Semantic dark-mode Chrome extension with 10 VS Code-style themes, auto-apply rules, and fully local execution. https://github.com/gustavochanchien/themeany-true-darkmode",
          images: [
            {
              url: "images/preview-screenshots/themeany0.webp",
              alt: "ThemeAny theme picker popup"
            },
            {
              url: "images/preview-screenshots/themeany1.webp",
              alt: "Original light webpage before ThemeAny"
            },
            {
              url: "images/preview-screenshots/themeany2.webp",
              alt: "Webpage styled with ThemeAny semantic dark theme"
            }
          ],
          links: [
            { label: "Chrome Web Store", url: "https://chromewebstore.google.com/detail/themeany/kjihonkoamigalhkfmndehdkfnldjpfi" },
            { label: "GitHub", url: "https://github.com/gustavochanchien/themeany-true-darkmode" }
          ]
        },
        {
          label: "Footer Window Organizer",
          category: "Chrome · Manifest V3",
          title: "Footer Visual Window Organizer (Chrome Peacock)",
          tags: ["JavaScript", "Chrome Manifest V3", "Sharp"],
          summary: "Lightweight Chrome extension inspired by Peacock for VS Code. Assigns a subtle distinct color accent to each browser window so multi-window workflows stay visually scannable at a glance.",
          body: "[JavaScript, Chrome Manifest V3, Sharp] Assigns distinct color accents to Chrome windows for visual organization, inspired by VS Code Peacock. https://github.com/gustavochanchien/footer-organizer",
          images: [
            {
              url: "images/preview-screenshots/chromepeacock.webp",
              alt: "Footer Visual Window Organizer window color bar preview"
            }
          ],
          links: [
            { label: "Chrome Web Store", url: "https://chromewebstore.google.com/detail/chrome-peacock/gejflhnnmkkpegbemjefeghkolmjjjlp" },
            { label: "GitHub", url: "https://github.com/gustavochanchien/footer-organizer" }
          ]
        },
        {
          label: "Finder Tag Colors",
          category: "VS Code Extension",
          title: "VS Code Finder Tag Colors for macOS",
          tags: ["TypeScript", "VS Code API", "macOS xattr"],
          summary: "Zero-configuration VS Code extension that reads macOS Finder tag metadata from filesystem extended attributes and tints matching files and folders inside the Explorer tree.",
          body: "[TypeScript, VS Code API, macOS xattr] Zero-config VS Code extension that mirrors macOS Finder tag colors directly onto files and folders in the Explorer. https://github.com/gustavochanchien/vscode-finder-tag-colors",
          images: [],
          links: [
            { label: "GitHub", url: "https://github.com/gustavochanchien/vscode-finder-tag-colors" }
          ]
        }
      ]
    },

    {
      id: "archive",
      tabLabel: "Archive",
      title: "Archive & Experiments",
      description: "Earlier UI studies, community sites, and previous portfolio iterations preserved for reference.",
      items: [
        {
          label: "Workout Timing Concept",
          category: "UI Concept",
          title: "Tempo & Rest-Interval Workout Tracker Concept",
          tags: ["JavaScript", "HTML / CSS"],
          summary: "Interactive workout timer concept focused on structured concentric/eccentric lifting tempos, rest intervals, and personal-record tracking.",
          body: "[JavaScript] Concept workout tracker focused on concentric/eccentric lifting tempo, rest intervals, and PR logging. https://gustavochanchien.github.io/workout-concept/",
          images: [
            {
              url: "images/preview-screenshots/workout.webp",
              alt: "Workout timing tracker interface concept"
            }
          ],
          links: [
            { label: "Live Demo", url: "https://gustavochanchien.github.io/workout-concept/" }
          ]
        },
        {
          label: "Phoenix Rising",
          category: "Community Site",
          title: "Phoenix Rising R/C Balloon Club Website",
          tags: ["JavaScript", "Firebase Hosting", "Google Drive"],
          summary: "Static informational website built for the Phoenix Rising R/C Hot Air Balloon Group with photo galleries and event information.",
          body: "[JavaScript, Firebase Hosting] Static community site for the Phoenix Rising R/C Hot Air Balloon Group. https://phoenixrisingballoonclub.web.app",
          images: [
            {
              url: "images/preview-screenshots/pr.webp",
              alt: "Phoenix Rising R/C Balloon Club homepage"
            }
          ],
          links: [
            { label: "Live Site", url: "https://phoenixrisingballoonclub.web.app" }
          ]
        },
        {
          label: "XP Desktop",
          category: "Retro UI",
          title: "Windows XP Interactive Desktop Portfolio",
          tags: ["Vanilla JavaScript", "Canvas API", "Drag & Drop", "localStorage"],
          summary: "Earlier creative portfolio built in vanilla JavaScript as a working Windows XP desktop—complete with draggable icons, start menu, live weather taskbar, and launchable app windows.",
          body: "[Vanilla JavaScript, Canvas API] Creative portfolio built as an interactive Windows XP desktop with draggable icons, start menu, and app windows. https://gustavochanchien.github.io/xp-desktop/",
          images: [],
          links: [
            { label: "Live Demo", url: "https://gustavochanchien.github.io/xp-desktop/" },
            { label: "GitHub", url: "https://github.com/gustavochanchien/xp-desktop" }
          ]
        },
        {
          label: "Balloon Shader Tuner",
          category: "WebGL Study",
          title: "Hot Air Balloon Visual Parameter Tuner",
          tags: ["JavaScript", "Three.js"],
          summary: "Interactive Three.js sandbox built to tune balloon geometry, lighting, and flight behavior for the portfolio hero banner.",
          body: "[JavaScript, Three.js] Interactive Three.js sandbox for tuning hot air balloon appearance and motion parameters. https://gustavochanchien.github.io/balloon-simulator/original_simulation/original_index.html",
          images: [],
          links: [
            { label: "Live Demo", url: "https://gustavochanchien.github.io/balloon-simulator/original_simulation/original_index.html" }
          ]
        },
        {
          label: "CSS Tabs Lab",
          category: "CSS Utility",
          title: "Inverted-Radius CSS Tab Parameter Tester",
          tags: ["JavaScript", "CSS Masks"],
          summary: "Small slider-driven workbench created to tune radial-mask corner curves and stress-test edge cases for CSS folder-tab components.",
          body: "[JavaScript, CSS Masks] Interactive slider workbench for tuning inverted-radius CSS folder-tab parameters. https://gustavochanchien.github.io/tab-design-tester/",
          images: [],
          links: [
            { label: "Live Demo", url: "https://gustavochanchien.github.io/tab-design-tester/" }
          ]
        },
        {
          label: "Portfolio v1",
          category: "Legacy Site",
          title: "Original Portfolio Iteration (v1)",
          tags: ["JavaScript", "Three.js", "CSS"],
          summary: "The first version of this portfolio—featuring rounded cards, a sky-gradient hero banner, interactive balloon burners, and a sliding project carousel.",
          body: "[JavaScript, Three.js, CSS] First iteration of this portfolio with a sky-gradient hero banner and sliding project carousel. https://gustavochanchien.github.io/index_old.html",
          images: [],
          links: [
            { label: "View Archive", url: "https://gustavochanchien.github.io/index_old.html" }
          ]
        }
      ]
    }
  ]
};
