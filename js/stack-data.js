/**
 * STACK-DATA.JS
 * Catálogo agrupado (4 especialidades · 26 tecnologías) del Stack Tecnológico
 * oficial de Xavier Estefano Vásquez Yataco.
 * Íconos SVG vectoriales calibrados con contraste WCAG AA sobre Piedra Cálida y Tinta.
 */

window.PORTFOLIO_STACK = [
  {
    id: 'datos',
    pillar: 'datos',
    title: 'Datos & BI',
    kicker: 'Analítica · ETL · DAX',
    accent: '#FF4F17',
    accentText: '#B83207',
    softBg: 'rgba(255, 79, 23, 0.065)',
    borderTint: 'rgba(212, 57, 8, 0.24)',
    items: [
      {
        name: 'Power BI',
        brandColor: '#E6AD10',
        tooltip: 'DAX · Modelo Estrella · Dashboard Ventas',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="18" width="5.5" height="10" rx="1.6" fill="#B5710A"/>
          <rect x="12.5" y="12" width="5.5" height="16" rx="1.6" fill="#D99B0E"/>
          <rect x="21" y="5" width="6" height="23" rx="1.8" fill="#F2C811"/>
        </svg>`
      },
      {
        name: 'DAX',
        brandColor: '#FF4F17',
        tooltip: 'KPIs: Ventas Totales, Ticket Promedio y Transacciones',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="5" width="24" height="22" rx="5" fill="#141413"/>
          <path d="M9.5 21.5l3.6-11h1.8l3.6 11M10.8 18h6.4" stroke="#F2C811" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M21.5 11.5v9M19.5 16h4" stroke="#FF4F17" stroke-width="2" stroke-linecap="round"/>
        </svg>`
      },
      {
        name: 'Power Query (ETL)',
        brandColor: '#107C41',
        tooltip: 'Limpieza, normalización y tipado automatizado de datasets',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M5 7h22l-8.5 9.6V24l-5 2.5v-9.9L5 7z" fill="#107C41"/>
          <path d="M5 7h22l-3.6 4H8.6L5 7z" fill="#33C481"/>
        </svg>`
      },
      {
        name: 'Modelado Estrella',
        brandColor: '#D97706',
        tooltip: 'Tabla de Hechos + Dimensiones Cliente, Producto y Fecha',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 16L8 8M16 16l8-8M16 16l-8 8M16 16l8 8" stroke="#D97706" stroke-width="2" stroke-linecap="round"/>
          <circle cx="8" cy="8" r="3" fill="#FF4F17"/>
          <circle cx="24" cy="8" r="3" fill="#FF4F17"/>
          <circle cx="8" cy="24" r="3" fill="#FF4F17"/>
          <circle cx="24" cy="24" r="3" fill="#FF4F17"/>
          <rect x="12" y="12" width="8" height="8" rx="2" fill="#141413" stroke="#F2C811" stroke-width="1.6"/>
        </svg>`
      },
      {
        name: 'Python (Pandas/EDA)',
        brandColor: '#3776AB',
        tooltip: 'EDA, DataFrames y visualización · 150h (Nota 19)',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M15.8 4c-5.4 0-5.1 2.3-5.1 2.3v2.4h5.2v.8H8.6S5 9.1 5 14.7s3.1 5.4 3.1 5.4H10v-2.6s-.1-3.1 3.1-3.1h5.3s3 .1 3-2.9V6.8S21.9 4 15.8 4zm-2.9 1.7a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" fill="#3776AB"/>
          <path d="M16.2 28c5.4 0 5.1-2.3 5.1-2.3v-2.4h-5.2v-.8h7.3s3.6.4 3.6-5.2-3.1-5.4-3.1-5.4H22v2.6s.1 3.1-3.1 3.1h-5.3s-3-.1-3 2.9v4.7S10.1 28 16.2 28zm2.9-1.7a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" fill="#E6AD10"/>
        </svg>`
      },
      {
        name: 'SQL / MySQL',
        brandColor: '#4479A1',
        tooltip: 'Consultas relacionales y CRUD completo en Java + MySQL',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="8.5" rx="10" ry="4" fill="#4479A1"/>
          <path d="M6 8.5v6c0 2.2 4.5 4 10 4s10-1.8 10-4v-6c0 2.2-4.5 4-10 4s-10-1.8-10-4z" fill="#2E6288"/>
          <path d="M6 16v7.5c0 2.2 4.5 4 10 4s10-1.8 10-4V16c0 2.2-4.5 4-10 4s-10-1.8-10-4z" fill="#4479A1"/>
          <circle cx="22.5" cy="21.5" r="3.5" fill="#F29111"/>
          <path d="M21 21.5h3M22.5 20v3" stroke="#141413" stroke-width="1.3" stroke-linecap="round"/>
        </svg>`
      },
      {
        name: 'Excel (Intermedio)',
        brandColor: '#217346',
        tooltip: 'Tablas dinámicas y cuadre de envíos · UPC 20h & EXACT',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="11" y="5" width="16" height="22" rx="2.2" fill="#185C37"/>
          <rect x="19" y="5" width="8" height="11" rx="1.5" fill="#33C481"/>
          <rect x="19" y="16" width="8" height="11" rx="1.5" fill="#107C41"/>
          <rect x="4" y="9" width="14" height="14" rx="2.2" fill="#217346"/>
          <path d="M8 12.5l6 7M14 12.5l-6 7" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
        </svg>`
      }
    ]
  },
  {
    id: 'software',
    pillar: 'software',
    title: 'Software & Web',
    kicker: 'MVC · POO · Frontend',
    accent: '#2563EB',
    accentText: '#1D4ED8',
    softBg: 'rgba(37, 99, 235, 0.065)',
    borderTint: 'rgba(37, 99, 235, 0.26)',
    items: [
      {
        name: 'Java (MVC)',
        brandColor: '#EA2D2E',
        tooltip: 'App de escritorio para Barbería bajo patrón MVC + JDBC',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M14.5 14c-1.8-1.5.8-3.4.8-5.3 0-1.2-.8-2.2-1.5-2.7M19 13.3c-1.4-1.3.7-2.6.7-4.2 0-.9-.5-1.6-1-2.1" stroke="#EA2D2E" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M8.5 16.5h12.5v3.8c0 3-2.5 5.2-6.25 5.2S8.5 23.3 8.5 20.3v-3.8z" fill="#5382A1"/>
          <path d="M21 17.5h2.2a2.3 2.3 0 0 1 0 4.6H21" stroke="#5382A1" stroke-width="1.9" stroke-linecap="round"/>
          <path d="M7 27.5c3.5 1.1 11.5 1.1 15.5 0" stroke="#EA2D2E" stroke-width="1.8" stroke-linecap="round"/>
        </svg>`
      },
      {
        name: 'C++ (POO)',
        brandColor: '#00599C',
        tooltip: 'Estructuras de datos, POO y algoritmos en Ing. de Software UTP',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 3l11.2 6.5v13L16 29 4.8 22.5v-13L16 3z" fill="#00599C"/>
          <path d="M16 3l11.2 6.5v13L16 29V3z" fill="#004482" fill-opacity="0.55"/>
          <path d="M16 9.2a6.8 6.8 0 1 0 5.9 10.2l-2.8-1.6a3.6 3.6 0 1 1 0-3.6l2.8-1.6A6.8 6.8 0 0 0 16 9.2z" fill="#FFFFFF"/>
          <path d="M21 15h3m-1.5-1.5v3M25 15h3m-1.5-1.5v3" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`
      },
      {
        name: 'TypeScript',
        brandColor: '#3178C6',
        tooltip: 'Tipado estático para componentes frontend mantenibles',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="4" fill="#3178C6"/>
          <path d="M8.5 14h8v2.2h-2.8V24h-2.4v-7.8H8.5V14zm14.9 2.1c-.5-.6-1.2-.9-2.1-.9-.8 0-1.4.3-1.4 1 0 .6.5.9 1.6 1.3l.8.3c1.8.6 2.8 1.5 2.8 3.2 0 2-1.5 3.2-3.8 3.2-1.9 0-3.2-.8-3.9-2.1l1.7-1c.4.8 1.1 1.3 2.1 1.3.9 0 1.6-.4 1.6-1.1 0-.7-.5-1-1.7-1.4l-.8-.3c-1.7-.6-2.6-1.5-2.6-3.1 0-1.8 1.4-3 3.5-3 1.5 0 2.6.5 3.4 1.6l-1.6 1z" fill="#FFFFFF"/>
        </svg>`
      },
      {
        name: 'JavaScript',
        brandColor: '#D6B60B',
        tooltip: 'Interactividad SPA, Three.js y lógica web en Los Musikeros',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="4" fill="#F7DF1E"/>
          <path d="M14.5 14v8.2c0 1.6-.9 2.4-2.3 2.4-1 0-1.7-.4-2.2-1.1l1.4-1.1c.3.4.6.7 1 .7.5 0 .8-.3.8-1V14h1.3zM23 15.6c-.4-.7-1-1.1-1.9-1.1-.8 0-1.4.4-1.4 1 0 .7.5 1 1.6 1.4l.7.3c1.6.6 2.5 1.4 2.5 3 0 1.8-1.4 3-3.5 3-1.7 0-2.9-.8-3.5-2l1.5-.9c.4.7.9 1.2 1.9 1.2.9 0 1.5-.4 1.5-1.1 0-.7-.5-1-1.6-1.5l-.7-.3c-1.5-.6-2.4-1.4-2.4-2.9 0-1.6 1.3-2.8 3.2-2.8 1.4 0 2.4.5 3.1 1.6l-1 .9z" fill="#141413"/>
        </svg>`
      },
      {
        name: 'HTML5',
        brandColor: '#E34F26',
        tooltip: 'Semántica accesible WCAG AA, SEO y estructura web nativa',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M6 4l1.8 20.6L16 27.5l8.2-2.9L26 4H6z" fill="#E34F26"/>
          <path d="M16 6v19.6l6.6-2.3L24 6h-8z" fill="#EF652A"/>
          <path d="M10.4 10h11.2l-.3 2.8H13.4l.3 2.8h7.3l-.7 7.1-4.3 1.4-4.3-1.4-.3-3.2h2.7l.2 1.5 1.7.6 1.7-.6.2-2.7h-6.8l-.7-8.3z" fill="#FFFFFF"/>
        </svg>`
      },
      {
        name: 'CSS3',
        brandColor: '#1572B6',
        tooltip: 'Grid responsivo, animaciones 60fps y sistemas de diseño',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M6 4l1.8 20.6L16 27.5l8.2-2.9L26 4H6z" fill="#1572B6"/>
          <path d="M16 6v19.6l6.6-2.3L24 6h-8z" fill="#33A9DC"/>
          <path d="M10.5 10h11l-.3 2.8H16l5 .1-.7 7.8-4.3 1.4-4.3-1.4-.3-3.2h2.7l.2 1.5 1.7.6 1.7-.6.2-2.5h-6.9l-.3-2.8h5.7l.2-1h-6.1l-.3-2.7z" fill="#FFFFFF"/>
        </svg>`
      }
    ]
  },
  {
    id: 'forense',
    pillar: 'forense',
    title: 'Forense & TI',
    kicker: 'Laboratorio · Soporte',
    accent: '#059669',
    accentText: '#046C4E',
    softBg: 'rgba(5, 150, 105, 0.065)',
    borderTint: 'rgba(5, 150, 105, 0.24)',
    items: [
      {
        name: 'PC-3000 Forense',
        brandColor: '#059669',
        tooltip: '~7 casos/día de recuperación crítica en DNP CORP',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4.5" y="4" width="23" height="24" rx="3.2" fill="#141413"/>
          <circle cx="16" cy="14" r="6.8" stroke="#F4F3EF" stroke-width="1.5"/>
          <path d="M16 7.2a6.8 6.8 0 0 1 6.8 6.8" stroke="#10B981" stroke-width="2.1" stroke-linecap="round"/>
          <circle cx="16" cy="14" r="2.2" fill="#F4F3EF"/>
          <path d="M10.5 23.5l4.4-6.2" stroke="#F4F3EF" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="10.2" cy="23.8" r="1.5" fill="#10B981"/>
          <circle cx="22.8" cy="23.8" r="1.2" fill="#F4F3EF"/>
        </svg>`
      },
      {
        name: 'UFS Explorer',
        brandColor: '#0D9488',
        tooltip: 'Reconstrucción de sistemas de archivos y clonación segura',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="6" width="24" height="20" rx="4" fill="#0F766E"/>
          <circle cx="15" cy="15.5" r="5" stroke="#FFFFFF" stroke-width="2"/>
          <path d="M19 19.5l4 3.5" stroke="#5EEAD4" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="15" cy="15.5" r="1.8" fill="#5EEAD4"/>
        </svg>`
      },
      {
        name: 'R-Studio',
        brandColor: '#0284C7',
        tooltip: 'Recuperación lógica avanzada de particiones e integridad',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#0284C7"/>
          <path d="M11 23V9h6.2c2.5 0 4.1 1.4 4.1 3.7 0 1.8-1 3.1-2.7 3.5l3.2 6.8h-3l-2.8-6.2h-2.4V23H11zm2.6-8.4h3.2c1.2 0 1.9-.7 1.9-1.8s-.7-1.7-1.9-1.7h-3.2v3.5z" fill="#FFFFFF"/>
        </svg>`
      },
      {
        name: 'CMD / Diskpart',
        brandColor: '#10B981',
        tooltip: 'Auditoría de hardware y diagnóstico de unidades en DNP CORP',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="3.5" y="5.5" width="25" height="21" rx="3.5" fill="#141413"/>
          <path d="M9.5 12.5l4 3.5-4 3.5" stroke="#10B981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M16 19.5h6.5" stroke="#F4F3EF" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`
      },
      {
        name: 'Mantenimiento TI',
        brandColor: '#059669',
        tooltip: 'Mantenimiento preventivo y correctivo de PC, laptops y servidores',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#059669"/>
          <path d="M21.2 10.8a4.2 4.2 0 0 0-5.4 5.4l-5.3 5.3a1.5 1.5 0 0 0 2.1 2.1l5.3-5.3a4.2 4.2 0 0 0 5.4-5.4l-2.3 2.3-2.1-2.1 2.3-2.3z" fill="#FFFFFF"/>
        </svg>`
      },
      {
        name: 'Backups & Clonación',
        brandColor: '#047857',
        tooltip: 'Clonación de discos, imágenes de sistema y respaldos masivos',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="7" width="15" height="19" rx="3" fill="#0F766E"/>
          <rect x="13" y="5" width="15" height="19" rx="3" fill="#10B981" stroke="#FFFFFF" stroke-width="1.4"/>
          <circle cx="20.5" cy="12.5" r="3" stroke="#FFFFFF" stroke-width="1.6"/>
          <path d="M16.5 20h8" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
        </svg>`
      }
    ]
  },
  {
    id: 'cloud',
    pillar: 'cloud',
    title: 'Cloud & Redes',
    kicker: 'Infraestructura · Ágil',
    accent: '#4F46E5',
    accentText: '#4338CA',
    softBg: 'rgba(79, 70, 229, 0.065)',
    borderTint: 'rgba(79, 70, 229, 0.26)',
    items: [
      {
        name: 'AWS',
        brandColor: '#FF9900',
        tooltip: 'Servicios principales, cómputo y seguridad IAM · Cert. 2026',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <text x="16" y="16.5" text-anchor="middle" fill="currentColor" font-family="Space Grotesk, sans-serif" font-size="10.2" font-weight="800" letter-spacing="-0.4">aws</text>
          <path d="M6.5 20.8c4.8 3.2 13.2 3.4 18.8.4" stroke="#FF9900" stroke-width="2.3" stroke-linecap="round"/>
          <path d="M23.2 19.6l2.8.8-1 2.7" stroke="#FF9900" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`
      },
      {
        name: 'Microsoft Azure AI',
        brandColor: '#0078D4',
        tooltip: 'Azure AI Essentials y servicios cognitivos · Cert. 2026',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M14.2 5.5L5.2 24.5h5.8l4.5-9.5 3.6 7.5-7.4 2h15.1L17.9 5.5h-3.7z" fill="#0078D4"/>
          <path d="M14.2 5.5L5.2 24.5h5.8l7-14.8-3.8-4.2z" fill="#35A6F5"/>
        </svg>`
      },
      {
        name: 'Cisco (CCNA)',
        brandColor: '#049FD9',
        tooltip: 'Direccionamiento TCP/IP, enrutamiento y soporte de redes',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="3" y="13.5" width="1.8" height="4.5" rx="0.9" fill="#049FD9"/>
          <rect x="6" y="11" width="1.8" height="7" rx="0.9" fill="#049FD9"/>
          <rect x="9" y="7" width="1.8" height="12.5" rx="0.9" fill="#049FD9"/>
          <rect x="12" y="11" width="1.8" height="7" rx="0.9" fill="#049FD9"/>
          <rect x="15.1" y="13.5" width="1.8" height="4.5" rx="0.9" fill="#049FD9"/>
          <rect x="18.2" y="11" width="1.8" height="7" rx="0.9" fill="#049FD9"/>
          <rect x="21.2" y="7" width="1.8" height="12.5" rx="0.9" fill="#049FD9"/>
          <rect x="24.2" y="11" width="1.8" height="7" rx="0.9" fill="#049FD9"/>
          <rect x="27.2" y="13.5" width="1.8" height="4.5" rx="0.9" fill="#049FD9"/>
          <text x="16" y="26.5" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="5.3" font-weight="700" letter-spacing="1.2">CISCO</text>
        </svg>`
      },
      {
        name: 'Git',
        brandColor: '#F05032',
        tooltip: 'Control de versiones, ramas y trazabilidad de código',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="16" y="3" width="18.4" height="18.4" rx="3" transform="rotate(45 16 3)" fill="#F05032"/>
          <path d="M13 10.5l6.5 6.5M16 13.5v8" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
          <circle cx="16" cy="13.5" r="2.1" fill="#FFFFFF"/>
          <circle cx="16" cy="21.5" r="2.1" fill="#FFFFFF"/>
          <circle cx="20.5" cy="17.8" r="2.1" fill="#FFFFFF"/>
        </svg>`
      },
      {
        name: 'GitHub',
        brandColor: '#6366F1',
        tooltip: 'Repositorios públicos de BI, Java MVC y desarrollo web',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M16 4C9.4 4 4 9.4 4 16c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 28 16c0-6.6-5.4-12-12-12z" fill="currentColor"/>
        </svg>`
      },
      {
        name: 'SCRUM',
        brandColor: '#4F46E5',
        tooltip: 'Gestión ágil por sprints y entregas incrementales',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="15.5" cy="15.5" r="8.5" stroke="#6366F1" stroke-width="2.6" stroke-dasharray="38 14"/>
          <path d="M22.5 8.5l2.5 4.2-4.8-.6" stroke="#6366F1" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M5 24h21.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M23.5 21.3L26.5 24l-3 2.7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`
      },
      {
        name: 'Netlify',
        brandColor: '#00C7B7',
        tooltip: 'Despliegue continuo HTTPS (Los Musikeros y Portafolio)',
        svg: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 3.5L28.5 16 16 28.5 3.5 16 16 3.5z" fill="#00C7B7"/>
          <path d="M16 8.2v15.6M8.2 16h15.6M11.5 11.5l9 9M20.5 11.5l-9 9" stroke="#141413" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="16" cy="16" r="2.6" fill="#FFFFFF"/>
        </svg>`
      }
    ]
  }
];
