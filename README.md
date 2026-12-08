# Portafolio Web Profesional — Xavier Estefano Vásquez Yataco

> **Concepto Visual:** Estudio 3D Procedural (Three.js) + Portafolio Editorial **Dual Theme**:
> - **Modo Claro (Slate / Piedra suave):** `#DCE2EA`, tarjetas `#EEF2F6` / `#F4F6F9`, texto `#0F172A`, sidebar grafito `#14151A` y acento `#FF4F17`.
> - **Modo Oscuro (Púrpura Noche):** `#120F1D`, sidebar `#100D1A`, tarjetas `#1B172A`, texto `#F5F3FF` / `#A79FC2`, acentos Violeta `#8B5CF6` & Coral `#FB7185` y degradado en `Descargar CV (PDF)`.
>
> **Pilares:** Ingeniería de Software · Análisis de Datos (BI) · Soporte TI Forense  
> **Ubicación:** Lima, Perú  
> **Formación:** Estudiante de Ingeniería de Software — 7º Ciclo, Universidad Tecnológica del Perú (UTP) | **Décimo Superior (Promedio 17.94)**  
> **Sitio Web Oficial:** [portafolioxevy.netlify.app](https://portafolioxevy.netlify.app/)

---

## Arquitectura Modular

```text
Portafolio Xavier/
├── index.html                   # Documento HTML5 semántico, SEO (Open Graph / Twitter / Schema.org) y accesible (WCAG 2.1 AA)
├── css/
│   ├── tokens.css               # Variables CSS (:root Claro Slate y [data-theme="dark"] Púrpura Noche) + reduced-motion selectivo
│   ├── base.css                 # Reset editorial, superficies de navegador tematizadas, tipografía y botones
│   ├── layout.css               # Split-Screen fluido (--sidebar-current-width: 280px <-> Mini-Rail 72px), selector Claro/Oscuro y Footer
│   └── components.css           # Escena 3D Overlay + Música ambiental, Hero + KPIs Tilt, Stack Agrupado/Cinta, Acordeón, Proyectos y Certs 3D
├── js/
│   ├── vendor/three.min.js      # Three.js local (carga diferida bajo demanda solo en escritorio con WebGL)
│   ├── stack-data.js            # Catálogo agrupado de 26 tecnologías con íconos SVG vectoriales y contexto real
│   ├── jarvis-audio.js          # Motor unificado J.A.R.V.I.S. (fase1..4.mp3 con bienvenida personal en Fase 1 + respaldo masculino speechSynthesis)
│   ├── ambient-audio.js         # Instancia global persistente de música ambiental (volumen 0.15, control 100% manual en todas las vistas e Intro 3D)
│   ├── liquid-canvas.js         # Motor 3D Liquid oscuro procedural para la pantalla del Monitor 3D
│   ├── studio-3d.js             # Maqueta de escritorio 3D procedural (4 objetos Raycaster + pausa estricta de RAF)
│   ├── dashboard.js             # Stack Agrupado/Cinta, Proyectos con Drawer de Arquitectura, Certs Flip 3D y Lightbox
│   └── interactions.js          # Selector Claro/Oscuro (localStorage), Mini-Rail colapsable, Router 3 vistas, CV shimmer, KPIs Tilt y Reloj Lima
├── data/
│   ├── projects.json            # Datos estructurados, flujo de arquitectura y logros técnicos de los Proyectos Estrella
│   └── media-config.json        # Configuración multimedia opcional (video Runway y audio ambiental sin 404)
├── assets/
│   ├── audio/                   # Narración masculina J.A.R.V.I.S. (fase1..4.mp3) + música ambiental (intro-ambient.mp3)
│   ├── cv/CV_Xavier_Vasquez_Yataco.pdf
│   └── img/
│       ├── og-portafolio.png    # Tarjeta Open Graph / Twitter Card (1200x630)
│       └── certificaciones/     # Diplomas en PNG con versiones optimizadas WebP (-90% peso)
└── netlify.toml                 # Configuración de despliegue, cabeceras de seguridad y caché
```

---

## Características Principales

- **Selector de Tema `Claro` | `Oscuro` con persistencia (`localStorage`):** Ubicado en el sidebar debajo de la identidad (y compactado en botón de ícono en modo Mini-Rail y en el header móvil), con transiciones limpias entre **Slate claro** y **Púrpura Noche**.
- **Sidebar Colapsable Fluido (`Expandido 280px` ↔ `Mini-Rail 72px`):** Controlado mediante la variable maestra `--sidebar-current-width` en grid `var(--sidebar-current-width) minmax(0, 1fr)` con transición `0.25s ease`. Al colapsar, el panel derecho y todas las vistas (`Resumen`, `Proyectos`, `Certificaciones` y `Contacto`) se expanden al 100% del ancho con márgenes simétricos (`padding-inline: clamp(1.5rem, 2.5vw, 3rem)`), ícono SVG limpio de audio encendido/apagado en el Mini-Rail y cero desbordamientos en `1920×1080`, `1440×900` y `1366×768`.
- **Audio Ambiental Continuo con Control 100% Manual (`js/ambient-audio.js`):** Instancia global persistente (`window.__xvyAmbientSingleton`) que reproduce en bucle `./assets/audio/intro-ambient.mp3` a volumen suave (`0.15`, *fade-in* de `1.2s`, con respaldo Web Audio API). Permanece sonando sin cortes ni reinicios al navegar por todas las vistas o abrir/salir de la Intro 3D, apagándose únicamente cuando el visitante pulsa manualmente el botón sincronizado en el sidebar/Mini-Rail, header móvil o pantalla de Intro 3D (`Música: ON / OFF`).
- **Escena 3D de Introducción (Three.js):** Sala de operaciones interactiva con 4 objetos (`Monitor` → Proyectos, `PC-3000` → Resumen, `Laptop` → Certificaciones, `Altavoz` → recorrido guiado de 4 fases con bienvenida personal en Fase 1 y giro orbital de 360°, Fases 2–4 intactas y entrada automática al portafolio al concluir la Fase 4), `sessionStorage` para no bloquear recargas y pausa total de `requestAnimationFrame` al entrar.
- **Portafolio Editorial de 3 Vistas + Contacto:**
  1. **Resumen / Perfil:** Hero limpio sin bloques de código, 3 píldoras conectadas al Stack, 3 KPIs con contadores y tilt 3D (KPI central destacado oscuro en ambos modos), **Stack Técnico** en 4 bloques agrupados (26 tecnologías) con switch `Vista: Cinta | Por grupos`, **Experiencia Laboral** en acordeón con píldoras de impacto y **Contacto Directo**.
  2. **Proyectos Estrella:** Tarjetas con marco de ventana, filtros sin recarga y panel deslizable **`ARQUITECTURA TÉCNICA`** con diagrama paso a paso, logros técnicos y enlaces a Demo y GitHub.
  3. **Certificaciones:** 10 diplomas verificados con filtros completos (incluyendo Idiomas), **volteo 3D (`Girar diploma`)** y visor ampliado (`object-fit: contain`) frente/reverso.

---

## Vista Previa Local

```powershell
python -m http.server 8000
```

Abrir en el navegador: `http://localhost:8000/`
