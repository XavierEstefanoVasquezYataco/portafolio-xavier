/**
 * MOCKUPS.JS
 * Simulaciones, Vistas Previas Compactas y Prototipos Interactivos para los 8 Proyectos
 * Centro de Recuperación de Datos — Xavier Estefano Vásquez Yataco
 */

(function () {
  'use strict';

  // 1. Plantillas de vistas previas compactas para las tarjetas
  const MOCKUP_PREVIEWS = {
    'mockup-escolar': `
      <div class="mini-preview-header">
        <div class="mini-preview-logo">EM</div>
        <div>
          <div class="mini-preview-title">EduManager Pro</div>
          <div class="mini-preview-sub">Dashboard Escolar · Java / Web</div>
        </div>
      </div>
      <div class="mini-preview-kpis">
        <div class="mini-kpi-item"><span class="mini-kpi-label">Matrículas</span><span class="mini-kpi-val">1,248</span></div>
        <div class="mini-kpi-item cyan"><span class="mini-kpi-label">Docentes</span><span class="mini-kpi-val">86</span></div>
        <div class="mini-kpi-item amber"><span class="mini-kpi-label">Pendientes</span><span class="mini-kpi-val">S/ 18.4K</span></div>
      </div>
      <div class="mini-bars-row">
        <div class="mini-bar" style="height:72%"></div>
        <div class="mini-bar" style="height:88%"></div>
        <div class="mini-bar" style="height:64%"></div>
        <div class="mini-bar" style="height:80%"></div>
        <div class="mini-bar" style="height:56%"></div>
      </div>
    `,

    'mockup-minimarket': `
      <div class="mini-preview-header">
        <div class="mini-preview-logo">MI</div>
        <div>
          <div class="mini-preview-title">Minimarket La Esquina</div>
          <div class="mini-preview-sub">Inventario Java SE · MVC & MySQL</div>
        </div>
      </div>
      <div class="mini-preview-kpis">
        <div class="mini-kpi-item"><span class="mini-kpi-label">Productos</span><span class="mini-kpi-val">128</span></div>
        <div class="mini-kpi-item cyan"><span class="mini-kpi-label">Stock Total</span><span class="mini-kpi-val">1,864</span></div>
        <div class="mini-kpi-item amber"><span class="mini-kpi-label">Valoriz.</span><span class="mini-kpi-val">S/ 12.4K</span></div>
      </div>
      <div style="background:rgba(14,29,44,0.7); border:1px solid rgba(0,255,163,0.15); border-radius:4px; padding:3px 6px; font-family:var(--font-mono); font-size:0.62rem; color:var(--mk-cyan); display:flex; justify-content:space-between;">
        <span>PM-001 Arroz 5kg</span>
        <span style="color:var(--mk-green);">Stock: 24 OK</span>
      </div>
    `,

    'mockup-powerbi': `
      <div class="mini-preview-header">
        <div class="mini-preview-logo">PB</div>
        <div>
          <div class="mini-preview-title">Dashboard Análisis Ventas</div>
          <div class="mini-preview-sub">Power BI · DAX & Modelo Estrella</div>
        </div>
      </div>
      <div class="mini-preview-kpis">
        <div class="mini-kpi-item"><span class="mini-kpi-label">Ventas</span><span class="mini-kpi-val">S/ 2.4M</span></div>
        <div class="mini-kpi-item cyan"><span class="mini-kpi-label">Ticket Prom</span><span class="mini-kpi-val">S/ 86.4</span></div>
        <div class="mini-kpi-item amber"><span class="mini-kpi-label">YoY</span><span class="mini-kpi-val">+12.6%</span></div>
      </div>
      <div class="mini-bars-row">
        <div class="mini-bar cyan" style="height:48%"></div>
        <div class="mini-bar cyan" style="height:62%"></div>
        <div class="mini-bar cyan" style="height:55%"></div>
        <div class="mini-bar cyan" style="height:78%"></div>
        <div class="mini-bar cyan" style="height:92%"></div>
        <div class="mini-bar cyan" style="height:68%"></div>
      </div>
    `,

    'mockup-rpg': `
      <div class="mini-preview-header">
        <div class="mini-preview-logo">RPG</div>
        <div>
          <div class="mini-preview-title">Mini Aventura RPG v2</div>
          <div class="mini-preview-sub">C++20 · Motor de Combate por Turnos</div>
        </div>
      </div>
      <div class="mini-arena-preview">
        <div style="display:flex; align-items:center; gap:6px;">
          <span>🛡️</span>
          <div style="font-family:var(--font-mono); font-size:0.65rem; color:var(--mk-green);">GUERRERO [78%]</div>
        </div>
        <span style="font-size:0.75rem; color:var(--mk-cyan);">VS</span>
        <div style="display:flex; align-items:center; gap:6px;">
          <div style="font-family:var(--font-mono); font-size:0.65rem; color:var(--mk-red);">GOBLIN [42%]</div>
          <span>👹</span>
        </div>
      </div>
      <div style="text-align:center; font-family:var(--font-mono); font-size:0.62rem; color:var(--mk-muted);">
        [RAMA MEJORA-V2 // GESTIÓN ESTRICTA DE MEMORIA]
      </div>
    `,

    'mockup-sumaq': `
      <div class="mini-preview-header">
        <div class="mini-preview-logo">SG</div>
        <div>
          <div class="mini-preview-title">Sumaq Gym Pro</div>
          <div class="mini-preview-sub">Portal Fitness · TypeScript Estricto</div>
        </div>
      </div>
      <div class="mini-preview-kpis">
        <div class="mini-kpi-item"><span class="mini-kpi-label">Socios</span><span class="mini-kpi-val">342</span></div>
        <div class="mini-kpi-item cyan"><span class="mini-kpi-label">Asistencia</span><span class="mini-kpi-val">84 hoy</span></div>
        <div class="mini-kpi-item amber"><span class="mini-kpi-label">Aforo</span><span class="mini-kpi-val">68%</span></div>
      </div>
      <div style="display:flex; gap:4px; font-family:var(--font-mono); font-size:0.62rem;">
        <span style="background:rgba(0,255,163,0.15); border:1px solid rgba(0,255,163,0.3); color:var(--mk-green); padding:2px 6px; border-radius:3px; flex:1; text-align:center;">Black Pass</span>
        <span style="background:rgba(0,240,255,0.15); border:1px solid rgba(0,240,255,0.3); color:var(--mk-cyan); padding:2px 6px; border-radius:3px; flex:1; text-align:center;">Smart Pass</span>
      </div>
    `,

    'mockup-optica': `
      <div class="mini-preview-header">
        <div class="mini-preview-logo">RL</div>
        <div>
          <div class="mini-preview-title">Óptica Renzo Lens</div>
          <div class="mini-preview-sub">Catálogo & Cotizador Oftálmico JS</div>
        </div>
      </div>
      <div class="mini-preview-kpis">
        <div class="mini-kpi-item"><span class="mini-kpi-label">Monturas</span><span class="mini-kpi-val">215</span></div>
        <div class="mini-kpi-item cyan"><span class="mini-kpi-label">Cotizaciones</span><span class="mini-kpi-val">1,420</span></div>
        <div class="mini-kpi-item amber"><span class="mini-kpi-label">Blue Def.</span><span class="mini-kpi-val">76%</span></div>
      </div>
      <div style="background:rgba(14,29,44,0.7); border:1px solid rgba(0,240,255,0.2); border-radius:4px; padding:3px 6px; font-family:var(--font-mono); font-size:0.62rem; color:#fff; display:flex; justify-content:space-between;">
        <span>Titanio Ultra-Flex</span>
        <span style="color:var(--mk-cyan);">Presupuesto: S/ 240</span>
      </div>
    `,

    'mockup-musikeros': `
      <div class="mini-preview-header">
        <div class="mini-preview-logo">MK</div>
        <div>
          <div class="mini-preview-title">Los Musikeros Oficial</div>
          <div class="mini-preview-sub">Producción Netlify Edge · Despliegue CI/CD</div>
        </div>
      </div>
      <div class="mini-preview-kpis">
        <div class="mini-kpi-item"><span class="mini-kpi-label">Host</span><span class="mini-kpi-val">Netlify</span></div>
        <div class="mini-kpi-item cyan"><span class="mini-kpi-label">Seguridad</span><span class="mini-kpi-val">HTTPS</span></div>
        <div class="mini-kpi-item amber"><span class="mini-kpi-label">Diseño</span><span class="mini-kpi-val">Mobile 1st</span></div>
      </div>
      <div class="mini-equalizer-preview">
        <div class="mini-eq-bar" style="animation-delay:0.1s"></div>
        <div class="mini-eq-bar" style="animation-delay:0.3s"></div>
        <div class="mini-eq-bar" style="animation-delay:0.5s"></div>
        <div class="mini-eq-bar" style="animation-delay:0.2s"></div>
        <div class="mini-eq-bar" style="animation-delay:0.4s"></div>
        <div class="mini-eq-bar" style="animation-delay:0.15s"></div>
      </div>
    `,

    'mockup-jobagent': `
      <div class="mini-preview-header">
        <div class="mini-preview-logo">JA</div>
        <div>
          <div class="mini-preview-title">xavier-job-agent</div>
          <div class="mini-preview-sub">Prototipo Local · Procesamiento NLP Python</div>
        </div>
      </div>
      <div class="mini-preview-kpis">
        <div class="mini-kpi-item"><span class="mini-kpi-label">Entorno</span><span class="mini-kpi-val">Python</span></div>
        <div class="mini-kpi-item cyan"><span class="mini-kpi-label">Módulo</span><span class="mini-kpi-val">NLP</span></div>
        <div class="mini-kpi-item amber"><span class="mini-kpi-label">Estado</span><span class="mini-kpi-val">Prototipo</span></div>
      </div>
      <div style="background:#04090f; border:1px solid rgba(0,255,163,0.2); border-radius:4px; padding:3px 6px; font-family:var(--font-mono); font-size:0.62rem; color:var(--mk-green);">
        &gt; [PROTOTIPO LOCAL // NLP CV MATCHING]
      </div>
    `
  };

  // 2. Plantillas ampliadas e interactivas para el modal de detalles
  const MOCKUP_FULL_TEMPLATES = {
    'mockup-escolar': {
      title: 'EduManager Pro — Sistema de Gestión Escolar',
      html: `
        <article class="mockup-article">
          <div class="mockup-scan"></div>
          <header class="mockup-top">
            <div class="mockup-brand">
              <div class="mockup-logo">EM</div>
              <div>
                <h2>EduManager Pro</h2>
                <small>Sistema de Gestión Escolar · Panel administrativo (LBA-0x5C19)</small>
              </div>
            </div>
            <div class="mockup-tag">MOCKUP ILUSTRATIVO</div>
          </header>
          <div class="mockup-body">
            <div class="mockup-head">
              <div>
                <h3>Dashboard administrativo y pedagógico</h3>
                <p>Indicadores académicos, administrativos y tesorería en tiempo real.</p>
              </div>
              <div class="mockup-btns">
                <button type="button" class="mockup-btn ghost" id="btnExportEscolar">Exportar Datos</button>
                <button type="button" class="mockup-btn" id="btnNewRecordEscolar">+ Nuevo registro</button>
              </div>
            </div>

            <section class="mockup-kpis">
              <div class="mockup-kpi"><small>Alumnos matriculados</small><b>1,248</b><span>+8.4% periodo anterior</span></div>
              <div class="mockup-kpi cyan"><small>Docentes activos</small><b>86</b><span>42 cursos activos</span></div>
              <div class="mockup-kpi amber"><small>Pagos pendientes</small><b>S/ 18,450</b><span>142 registros por cobrar</span></div>
              <div class="mockup-kpi red"><small>Pagos vencidos</small><b>27</b><span>Requieren seguimiento</span></div>
            </section>

            <section class="mockup-grid">
              <div class="mockup-card">
                <h4>Matrículas por grado <span>· Periodo académico</span></h4>
                <div class="mockup-bars">
                  <div class="mockup-bar"><i style="height:72%"></i><span>1° (72%)</span></div>
                  <div class="mockup-bar"><i style="height:88%"></i><span>2° (88%)</span></div>
                  <div class="mockup-bar"><i style="height:64%"></i><span>3° (64%)</span></div>
                  <div class="mockup-bar"><i style="height:79%"></i><span>4° (79%)</span></div>
                  <div class="mockup-bar"><i style="height:56%"></i><span>5° (56%)</span></div>
                </div>
              </div>

              <div class="mockup-card">
                <h4>Estado de pagos <span>· Tesorería</span></h4>
                <div class="mockup-donut"><div>Estado<br>financiero</div></div>
                <div class="mockup-legend">
                  <div><span><i class="mockup-dot" style="background:var(--mk-green)"></i>Pagado</span><b>46%</b></div>
                  <div><span><i class="mockup-dot" style="background:var(--mk-cyan)"></i>Pendiente</span><b>26%</b></div>
                  <div><span><i class="mockup-dot" style="background:var(--mk-amber)"></i>Por vencer</span><b>18%</b></div>
                  <div><span><i class="mockup-dot" style="background:#31536b"></i>Vencido</span><b>10%</b></div>
                </div>
              </div>
            </section>

            <section class="mockup-card" style="margin-top:12px">
              <h4>Últimos registros académicos <span>· Auditoría</span></h4>
              <div class="mockup-table-container">
                <table>
                  <thead><tr><th>Estudiante</th><th>Grado</th><th>Curso</th><th>Promedio</th><th>Estado</th></tr></thead>
                  <tbody>
                    <tr><td>Carlos Ruiz</td><td>4° Secundaria</td><td>Matemática</td><td>17.5</td><td><span class="mockup-pill ok">Aprobado</span></td></tr>
                    <tr><td>Lucía Torres</td><td>3° Secundaria</td><td>Comunicación</td><td>18.0</td><td><span class="mockup-pill ok">Aprobado</span></td></tr>
                    <tr><td>Diego Ramírez</td><td>5° Secundaria</td><td>Ciencias</td><td>11.0</td><td><span class="mockup-pill warn">En proceso</span></td></tr>
                  </tbody>
                </table>
              </div>
            </section>
            <div id="escolarActionMsg" class="mockup-battle-log" style="display:none; margin-top:10px;"></div>
            <p class="mockup-note">MOCKUP ILUSTRATIVO · BASADO EN FUNCIONALIDADES DOCUMENTADAS</p>
          </div>
        </article>
      `
    },

    'mockup-minimarket': {
      title: 'Minimarket La Esquina — Control de Inventario',
      html: `
        <article class="mockup-article">
          <div class="mockup-scan"></div>
          <header class="mockup-top">
            <div class="mockup-brand">
              <div class="mockup-logo">MI</div>
              <div>
                <h2>Minimarket La Esquina</h2>
                <small>Sistema de Inventario · Java MVC & MySQL (LBA-0x2E8D)</small>
              </div>
            </div>
            <div class="mockup-tag">MOCKUP ILUSTRATIVO</div>
          </header>
          <div class="mockup-body">
            <div class="mockup-head">
              <div>
                <h3>Gestión de existencias y precios</h3>
                <p>Control de kardex, productos, alertas de reposición y valorización en tiempo real.</p>
              </div>
              <div class="mockup-btns">
                <input type="text" id="minimarketSearchInput" placeholder="Filtrar producto..." style="background:var(--mk-panel); border:1px solid var(--mk-line); color:#fff; padding:6px 10px; border-radius:6px; font-size:0.75rem; font-family:var(--font-mono); outline:none;">
                <button type="button" class="mockup-btn" id="btnRegisterProduct">+ Registrar producto</button>
              </div>
            </div>

            <section class="mockup-kpis">
              <div class="mockup-kpi"><small>Productos registrados</small><b id="kpiMinimarketTotal">128</b><span>4 categorías activas</span></div>
              <div class="mockup-kpi cyan"><small>Stock total</small><b>1,864</b><span>unidades disponibles</span></div>
              <div class="mockup-kpi amber"><small>Stock bajo</small><b>7</b><span>productos por reponer</span></div>
              <div class="mockup-kpi red"><small>Valor inventario</small><b>S/ 12,480</b><span>precio de compra</span></div>
            </section>

            <section class="mockup-card">
              <h4>Productos <span>· CRUD y control de stock relacional MySQL</span></h4>
              <div class="mockup-table-container">
                <table id="minimarketTable">
                  <thead><tr><th>Código</th><th>Producto</th><th>Categoría</th><th>Stock</th><th>Precio venta</th><th>Estado</th></tr></thead>
                  <tbody>
                    <tr><td>PM-001</td><td>Arroz 5 kg</td><td>Abarrotes</td><td>24</td><td>S/ 18.00</td><td><span class="mockup-pill ok">Activo</span></td></tr>
                    <tr><td>PM-014</td><td>Leche evaporada</td><td>Lácteos</td><td>3</td><td>S/ 4.50</td><td><span class="mockup-pill warn">Stock bajo</span></td></tr>
                    <tr><td>PM-027</td><td>Galletas chocolate</td><td>Snacks</td><td>48</td><td>S/ 2.80</td><td><span class="mockup-pill ok">Activo</span></td></tr>
                    <tr><td>PM-032</td><td>Jabón líquido</td><td>Limpieza</td><td>0</td><td>S/ 7.90</td><td><span class="mockup-pill bad">Agotado</span></td></tr>
                  </tbody>
                </table>
              </div>
            </section>
            <div id="minimarketActionMsg" class="mockup-battle-log" style="display:none; margin-top:10px;"></div>
            <p class="mockup-note">MOCKUP ILUSTRATIVO · BASADO EN FUNCIONALIDADES DOCUMENTADAS</p>
          </div>
        </article>
      `
    },

    'mockup-powerbi': {
      title: 'Power BI — Dashboard de Análisis de Ventas',
      html: `
        <article class="mockup-article">
          <div class="mockup-scan"></div>
          <header class="mockup-top">
            <div class="mockup-brand">
              <div class="mockup-logo">PB</div>
              <div>
                <h2>Dashboard de Análisis de Ventas</h2>
                <small>Power BI · Análisis comercial minorista (LBA-0x1D0F)</small>
              </div>
            </div>
            <div class="mockup-tag">MOCKUP ILUSTRATIVO</div>
          </header>
          <div class="mockup-body">
            <div class="mockup-head">
              <div>
                <h3>Rendimiento comercial y métricas DAX</h3>
                <p>Análisis de ventas, ticket promedio, transacciones y clientes recurrentes.</p>
              </div>
              <div class="mockup-btns">
                <button type="button" class="mockup-btn ghost" id="btnTogglePowerBIFilter">Filtro: Año 2026</button>
                <button type="button" class="mockup-btn" id="btnRefreshPowerBI">Actualizar DAX</button>
              </div>
            </div>

            <section class="mockup-kpis">
              <div class="mockup-kpi"><small>Ventas totales</small><b id="pbSalesKpi">S/ 2.4M</b><span id="pbSalesDelta">+12.6% interanual</span></div>
              <div class="mockup-kpi cyan"><small>Ticket promedio</small><b>S/ 86.40</b><span>por transacción</span></div>
              <div class="mockup-kpi amber"><small>Transacciones</small><b>27,780</b><span>últimos 12 meses</span></div>
              <div class="mockup-kpi red"><small>Clientes recurrentes</small><b>38%</b><span>del total de clientes</span></div>
            </section>

            <section class="mockup-grid">
              <div class="mockup-card">
                <h4>Ventas mensuales <span>· Comparativa DAX YoY</span></h4>
                <div class="mockup-bars">
                  <div class="mockup-bar cyan"><i style="height:48%"></i><span>Ene</span></div>
                  <div class="mockup-bar cyan"><i style="height:62%"></i><span>Feb</span></div>
                  <div class="mockup-bar cyan"><i style="height:55%"></i><span>Mar</span></div>
                  <div class="mockup-bar cyan"><i style="height:78%"></i><span>Abr</span></div>
                  <div class="mockup-bar cyan"><i style="height:91%"></i><span>May</span></div>
                  <div class="mockup-bar cyan"><i style="height:68%"></i><span>Jun</span></div>
                </div>
              </div>

              <div class="mockup-card">
                <h4>Ventas por categoría <span>· Participación dimensional</span></h4>
                <div class="mockup-donut"><div>Distribución<br>de ventas</div></div>
                <div class="mockup-legend">
                  <div><span><i class="mockup-dot" style="background:var(--mk-cyan)"></i>Tecnología</span><b>38%</b></div>
                  <div><span><i class="mockup-dot" style="background:var(--mk-green)"></i>Hogar</span><b>27%</b></div>
                  <div><span><i class="mockup-dot" style="background:var(--mk-amber)"></i>Oficina</span><b>21%</b></div>
                  <div><span><i class="mockup-dot" style="background:#31536b"></i>Otros</span><b>14%</b></div>
                </div>
              </div>
            </section>
            <div id="powerbiActionMsg" class="mockup-battle-log" style="display:none; margin-top:10px;"></div>
            <p class="mockup-note">MOCKUP ILUSTRATIVO · BASADO EN KPIS Y MODELO DE DATOS DOCUMENTADOS</p>
          </div>
        </article>
      `
    },

    'mockup-rpg': {
      title: 'Mini Aventura RPG v2 — Motor de Combate C++',
      html: `
        <article class="mockup-article">
          <div class="mockup-scan"></div>
          <header class="mockup-top">
            <div class="mockup-brand">
              <div class="mockup-logo">RPG</div>
              <div>
                <h2>Mini Aventura RPG v2</h2>
                <small>C++20 · Raylib 5.5 · Combate por turnos (LBA-0x4A1E)</small>
              </div>
            </div>
            <div class="mockup-tag">MOCKUP ILUSTRATIVO</div>
          </header>
          <div class="mockup-body">
            <div class="mockup-head">
              <div>
                <h3>Combate por turnos interactivo</h3>
                <p>Simulación reactiva del motor de juego desarrollado en C++.</p>
              </div>
              <div class="mockup-btns">
                <button type="button" class="mockup-btn ghost" id="rpgResetBtn">Reiniciar Duelo</button>
              </div>
            </div>

            <div class="mockup-game">
              <div class="mockup-arena">
                <div class="mockup-hp left">
                  <small id="rpgHeroLabel">GUERRERO · Nivel 4 [78/100 HP]</small>
                  <div class="mockup-track"><div id="rpgHeroHpFill" class="mockup-fill" style="width:78%"></div></div>
                </div>

                <div class="mockup-hp right">
                  <small id="rpgEnemyLabel">GOBLIN DEL BOSQUE [42/100 HP]</small>
                  <div class="mockup-track"><div id="rpgEnemyHpFill" class="mockup-fill" style="width:42%"></div></div>
                </div>

                <div id="rpgHeroSprite" class="mockup-hero">🛡️</div>
                <div id="rpgEnemySprite" class="mockup-enemy">👹</div>
                <div class="mockup-ground"></div>
              </div>

              <div id="rpgBattleLog" class="mockup-battle-log">
                <span>&gt; Tu turno. Selecciona una acción de combate.</span>
                <span id="rpgTurnBadge" style="color:var(--mk-green);">TURNO 1</span>
              </div>

              <div class="mockup-combat">
                <button type="button" id="btnRpgAttack">⚔️ Atacar</button>
                <button type="button" id="btnRpgHeavy">💥 Golpe Fuerte</button>
                <button type="button" id="btnRpgPotion">🧪 Poción</button>
                <button type="button" id="btnRpgFlee">🏃 Huir</button>
              </div>
            </div>
            <p class="mockup-note">MOCKUP ILUSTRATIVO · BASADO EN MECÁNICAS DE C++ DOCUMENTADAS EN REPOSITORIO</p>
          </div>
        </article>
      `
    },

    'mockup-sumaq': {
      title: 'Sumaq Gym Pro — Sistema de Gestión Fitness',
      html: `
        <article class="mockup-article">
          <div class="mockup-scan"></div>
          <header class="mockup-top">
            <div class="mockup-brand">
              <div class="mockup-logo">SG</div>
              <div>
                <h2>Sumaq Gym Pro</h2>
                <small>Gestión Fitness · TypeScript Estricto (LBA-0x7F2A)</small>
              </div>
            </div>
            <div class="mockup-tag">MOCKUP ILUSTRATIVO</div>
          </header>
          <div class="mockup-body">
            <div class="mockup-head">
              <div>
                <h3>Control de membresías y atletas</h3>
                <p>Planes de suscripción con contratos de datos tipados en TypeScript.</p>
              </div>
              <div class="mockup-btns">
                <button type="button" class="mockup-btn" id="btnRegisterMemberGym">+ Nuevo Socio</button>
              </div>
            </div>

            <section class="mockup-kpis">
              <div class="mockup-kpi"><small>Socios activos</small><b id="gymActiveCount">342</b><span>+14 nuevos este mes</span></div>
              <div class="mockup-kpi cyan"><small>Asistencias hoy</small><b>84</b><span>Aforo en sala: 68%</span></div>
              <div class="mockup-kpi amber"><small>Por vencer</small><b>12</b><span>Recordatorios enviados</span></div>
              <div class="mockup-kpi red"><small>Ingresos mes</small><b>S/ 14,800</b><span>Meta alcanzada 92%</span></div>
            </section>

            <section class="mockup-card">
              <h4>Planes de entrenamiento <span>· Selección interactiva</span></h4>
              <div class="gym-plans-grid">
                <div class="gym-plan-card active" data-plan="Black Pass" data-price="S/ 120.00">
                  <div class="gym-plan-name">Black Pass</div>
                  <div class="gym-plan-price">S/ 120 / mes</div>
                  <div class="gym-plan-desc">Acceso total + Sala de pesas + Spinning</div>
                </div>
                <div class="gym-plan-card" data-plan="Smart Pass" data-price="S/ 90.00">
                  <div class="gym-plan-name">Smart Pass</div>
                  <div class="gym-plan-price">S/ 90 / mes</div>
                  <div class="gym-plan-desc">Horario diurno + Musculación</div>
                </div>
                <div class="gym-plan-card" data-plan="Estudiante UTP" data-price="S/ 70.00">
                  <div class="gym-plan-name">Estudiante UTP</div>
                  <div class="gym-plan-price">S/ 70 / mes</div>
                  <div class="gym-plan-desc">Tarifa universitaria con carné</div>
                </div>
              </div>
            </section>

            <div id="gymActionMsg" class="mockup-battle-log" style="margin-top:10px;">
              <span>&gt; Plan seleccionado: <strong>Black Pass (S/ 120.00/mes)</strong>. Contrato TypeScript verificado.</span>
            </div>
            <p class="mockup-note">MOCKUP ILUSTRATIVO · BASADO EN INTERFACES DOCUMENTADAS EN EL REPOSITORIO</p>
          </div>
        </article>
      `
    },

    'mockup-optica': {
      title: 'Óptica Renzo Lens — Catálogo & Cotizador Oftálmico',
      html: `
        <article class="mockup-article">
          <div class="mockup-scan"></div>
          <header class="mockup-top">
            <div class="mockup-brand">
              <div class="mockup-logo">RL</div>
              <div>
                <h2>Óptica Renzo Lens</h2>
                <small>Catálogo & Cotizador Oftálmico · JavaScript Nativo (LBA-0x9B01)</small>
              </div>
            </div>
            <div class="mockup-tag">MOCKUP ILUSTRATIVO</div>
          </header>
          <div class="mockup-body">
            <div class="mockup-head">
              <div>
                <h3>Cotizador interactivo de fórmulas refractivas</h3>
                <p>Selección de monturas y cálculo dinámico de presupuestos de lunas.</p>
              </div>
            </div>

            <section class="mockup-kpis">
              <div class="mockup-kpi"><small>Monturas catálogo</small><b>215</b><span>Colección activa 2026</span></div>
              <div class="mockup-kpi cyan"><small>Presupuestos</small><b>1,420</b><span>Generados este mes</span></div>
              <div class="mockup-kpi amber"><small>Filtro Blue</small><b>76%</b><span>Preferencia de clientes</span></div>
              <div class="mockup-kpi red"><small>Custodia</small><b>Privado</b><span>Proyecto de cliente</span></div>
            </section>

            <section class="mockup-card">
              <h4>Tratamiento de lunas graduadas <span>· Calculador reactivo</span></h4>
              <div class="optica-selector-box">
                <div class="optica-option active" data-treatment="Antirreflejo UV" data-cost="240">
                  <div class="optica-option-title">Antirreflejo UV</div>
                  <div class="optica-option-price">Presupuesto: S/ 240.00</div>
                  <small style="color:var(--mk-muted); font-size:0.65rem;">Lunas orgánicas estándar</small>
                </div>
                <div class="optica-option" data-treatment="Blue Defense (Filtro Azul)" data-cost="290">
                  <div class="optica-option-title">Blue Defense</div>
                  <div class="optica-option-price">Presupuesto: S/ 290.00</div>
                  <small style="color:var(--mk-muted); font-size:0.65rem;">Protección pantallas digitales</small>
                </div>
                <div class="optica-option" data-treatment="Fotocromático Transitions" data-cost="360">
                  <div class="optica-option-title">Fotocromático</div>
                  <div class="optica-option-price">Presupuesto: S/ 360.00</div>
                  <small style="color:var(--mk-muted); font-size:0.65rem;">Oscurecimiento con luz solar</small>
                </div>
              </div>
            </section>

            <div id="opticaActionMsg" class="mockup-battle-log" style="margin-top:10px;">
              <span>&gt; Configuración actual: Montura Titanio + Antirreflejo UV = <strong>S/ 240.00</strong></span>
            </div>
            <p class="mockup-note">MOCKUP ILUSTRATIVO · CASO DE ESTUDIO TÉCNICO COMERCIAL</p>
          </div>
        </article>
      `
    },

    'mockup-musikeros': {
      title: 'Los Musikeros Oficial — Producción Netlify Edge',
      html: `
        <article class="mockup-article">
          <div class="mockup-scan"></div>
          <header class="mockup-top">
            <div class="mockup-brand">
              <div class="mockup-logo">MK</div>
              <div>
                <h2>Los Musikeros Oficial</h2>
                <small>Plataforma Web en Producción Netlify (LBA-0x83B4)</small>
              </div>
            </div>
            <div class="mockup-tag">MOCKUP ILUSTRATIVO</div>
          </header>
          <div class="mockup-body">
            <div class="mockup-head">
              <div>
                <h3>Presencia digital de alto rendimiento</h3>
                <p>Sitio web optimizado con CDN global y reproductor de repertorio en producción.</p>
              </div>
              <div class="mockup-btns">
                <a href="https://musikeros.netlify.app" target="_blank" rel="noopener noreferrer" class="mockup-btn">Visitar Sitio en Vivo ↗</a>
              </div>
            </div>

            <section class="mockup-kpis">
              <div class="mockup-kpi"><small>Despliegue</small><b>Netlify</b><span>Edge CDN Global</span></div>
              <div class="mockup-kpi cyan"><small>Seguridad</small><b>HTTPS</b><span>Certificado SSL Activo</span></div>
              <div class="mockup-kpi amber"><small>Frontend</small><b>HTML5/CSS3</b><span>Diseño nativo responsivo</span></div>
              <div class="mockup-kpi red"><small>Dominio</small><b>.app</b><span>musikeros.netlify.app</span></div>
            </section>

            <section class="mockup-card">
              <h4>Reproductor de repertorio <span>· Simulación de audio</span></h4>
              <div class="musikeros-player">
                <div class="musikeros-track-info">
                  <button type="button" class="musikeros-play-btn" id="btnToggleMusikerosAudio">▶</button>
                  <div>
                    <div style="font-size:0.85rem; font-weight:700; color:#fff;" id="musikerosTrackTitle">Los Musikeros — Mix Cumbias del Recuerdo</div>
                    <small style="color:var(--mk-muted); font-family:var(--font-mono);" id="musikerosTrackStatus">Pausado · Presiona Play para escuchar</small>
                  </div>
                </div>
                <div class="musikeros-equalizer-bars" id="musikerosEqVisual">
                  <div class="musikeros-eq-col"></div>
                  <div class="musikeros-eq-col"></div>
                  <div class="musikeros-eq-col"></div>
                  <div class="musikeros-eq-col"></div>
                  <div class="musikeros-eq-col"></div>
                </div>
              </div>
            </section>
            <p class="mockup-note">MOCKUP ILUSTRATIVO · BASADO EN EL SITIO REAL DESPLEGADO EN PRODUCCIÓN NETLIFY</p>
          </div>
        </article>
      `
    },

    'mockup-jobagent': {
      title: 'xavier-job-agent — Agente de IA para Postulaciones',
      html: `
        <article class="mockup-article">
          <div class="mockup-scan"></div>
          <header class="mockup-top">
            <div class="mockup-brand">
              <div class="mockup-logo">JA</div>
              <div>
                <h2>xavier-job-agent</h2>
                <small>Motor de IA & Matching de Empleo Técnico en Python (LBA-0x6E02)</small>
              </div>
            </div>
            <div class="mockup-tag">MOCKUP ILUSTRATIVO</div>
          </header>
          <div class="mockup-body">
            <div class="mockup-head">
              <div>
                <h3>Análisis semántico de ofertas laborales</h3>
                <p>Pipeline NLP en Python para extracción de requisitos y evaluación de afinidad de perfil.</p>
              </div>
              <div class="mockup-btns">
                <button type="button" class="mockup-btn" id="btnRunJobAgentSim">▶ Simular Análisis NLP</button>
              </div>
            </div>

            <section class="mockup-kpis">
              <div class="mockup-kpi"><small>Entorno</small><b>Python 3.x</b><span>Motor de análisis</span></div>
              <div class="mockup-kpi cyan"><small>Módulo</small><b>NLP</b><span>Extracción de requisitos</span></div>
              <div class="mockup-kpi amber"><small>Estado</small><b>Prototipo</b><span>Desarrollo local</span></div>
              <div class="mockup-kpi red"><small>Privacidad</small><b>Local</b><span>Sin telemetría externa</span></div>
            </section>

            <section class="mockup-card">
              <h4>Consola de análisis semántico <span>· Salida CLI en tiempo real</span></h4>
              <div class="job-agent-console" id="jobAgentConsoleOutput">
                <div class="job-agent-line dim">[PROTOTIPO LOCAL] Inicializando pipeline NLP en Python.</div>
                <div class="job-agent-line green">&gt; Ingestando descripción: "Practicante de Soporte TI & Análisis de Datos (Power BI / Python)".</div>
                <div class="job-agent-line">&gt; Requisitos clave detectados: PC-3000, Power BI / DAX, SQL, Python.</div>
                <div class="job-agent-line green">&gt; Concordancia con CV de Xavier Vásquez: Alta compatibilidad técnica verificada.</div>
              </div>
            </section>
            <p class="mockup-note">MOCKUP ILUSTRATIVO · PROTOTIPO EXPERIMENTAL EN DESARROLLO LOCAL</p>
          </div>
        </article>
      `
    }
  };

  /**
   * Inicializa la interactividad de cualquier mockup ampliado dentro de un contenedor
   */
  function initMockupInteractivity(mockupId, scope) {
    if (!scope) return;

    if (mockupId === 'mockup-rpg') {
      setupRpg(scope);
    } else if (mockupId === 'mockup-minimarket') {
      setupMinimarket(scope);
    } else if (mockupId === 'mockup-powerbi') {
      setupPowerBI(scope);
    } else if (mockupId === 'mockup-escolar') {
      setupEscolar(scope);
    } else if (mockupId === 'mockup-sumaq') {
      setupSumaq(scope);
    } else if (mockupId === 'mockup-optica') {
      setupOptica(scope);
    } else if (mockupId === 'mockup-musikeros') {
      setupMusikeros(scope);
    } else if (mockupId === 'mockup-jobagent') {
      setupJobAgent(scope);
    }
  }

  // Sub-lógicas interactivas
  function setupRpg(scope) {
    let heroHp = 78, enemyHp = 42, turn = 1, potions = 2, over = false;
    const hFill = scope.querySelector('#rpgHeroHpFill');
    const eFill = scope.querySelector('#rpgEnemyHpFill');
    const hLabel = scope.querySelector('#rpgHeroLabel');
    const eLabel = scope.querySelector('#rpgEnemyLabel');
    const hSprite = scope.querySelector('#rpgHeroSprite');
    const eSprite = scope.querySelector('#rpgEnemySprite');
    const bLog = scope.querySelector('#rpgBattleLog');
    const tBadge = scope.querySelector('#rpgTurnBadge');

    const btnAtk = scope.querySelector('#btnRpgAttack');
    const btnHvy = scope.querySelector('#btnRpgHeavy');
    const btnPot = scope.querySelector('#btnRpgPotion');
    const btnFlee = scope.querySelector('#btnRpgFlee');
    const btnReset = scope.querySelector('#rpgResetBtn');

    function update() {
      if (hFill) hFill.style.width = `${Math.max(0, Math.min(100, heroHp))}%`;
      if (eFill) eFill.style.width = `${Math.max(0, Math.min(100, enemyHp))}%`;
      if (hLabel) hLabel.textContent = `GUERRERO · Nivel 4 [${heroHp}/100 HP]`;
      if (eLabel) eLabel.textContent = `GOBLIN DEL BOSQUE [${enemyHp}/100 HP]`;
      if (tBadge) tBadge.textContent = `TURNO ${turn}`;
    }

    function msg(txt, color) {
      if (!bLog) return;
      const s = bLog.querySelector('span:first-child');
      if (s) {
        s.textContent = txt;
        s.style.color = color || '';
      }
    }

    function enemyTurn() {
      if (enemyHp <= 0) {
        over = true;
        msg('🎉 ¡Victoria! Goblin derrotado. +150 EXP.', 'var(--mk-green)');
        return;
      }
      setTimeout(() => {
        if (over) return;
        const dmg = Math.floor(Math.random() * 8) + 6;
        heroHp = Math.max(0, heroHp - dmg);
        hSprite?.classList.add('hit');
        setTimeout(() => hSprite?.classList.remove('hit'), 350);
        update();
        if (heroHp <= 0) {
          over = true;
          msg('💀 Fuiste derrotado por el Goblin. Presiona "Reiniciar Duelo".', 'var(--mk-red)');
        } else {
          turn++;
          update();
          msg(`> Goblin contraataca infligiendo ${dmg} pts de daño. Tu turno.`);
        }
      }, 650);
    }

    btnAtk?.addEventListener('click', () => {
      if (over) return;
      const dmg = Math.floor(Math.random() * 7) + 12;
      enemyHp = Math.max(0, enemyHp - dmg);
      eSprite?.classList.add('hit');
      setTimeout(() => eSprite?.classList.remove('hit'), 350);
      update();
      msg(`> ¡Golpeas al Goblin causando ${dmg} de daño!`);
      enemyTurn();
    });

    btnHvy?.addEventListener('click', () => {
      if (over) return;
      if (Math.random() > 0.25) {
        const dmg = Math.floor(Math.random() * 10) + 24;
        enemyHp = Math.max(0, enemyHp - dmg);
        eSprite?.classList.add('hit');
        setTimeout(() => eSprite?.classList.remove('hit'), 350);
        update();
        msg(`> ¡CRÍTICO! Golpe pesado asesta ${dmg} pts de daño.`);
      } else {
        msg('> ¡El Golpe Pesado falló! El enemigo esquivó.');
      }
      enemyTurn();
    });

    btnPot?.addEventListener('click', () => {
      if (over) return;
      if (potions > 0) {
        potions--;
        heroHp = Math.min(100, heroHp + 30);
        update();
        msg(`> Bebiste una poción: +30 HP restaurados (${potions} restantes).`);
        enemyTurn();
      } else {
        msg('> No te quedan pociones curativas en el inventario.');
      }
    });

    btnFlee?.addEventListener('click', () => {
      if (over) return;
      if (Math.random() > 0.5) {
        over = true;
        msg('💨 Lograste escapar del combate con éxito.');
      } else {
        msg('> No pudiste escapar. El Goblin bloquea la salida.');
        enemyTurn();
      }
    });

    btnReset?.addEventListener('click', () => {
      heroHp = 78; enemyHp = 42; turn = 1; potions = 2; over = false;
      update();
      msg('> Duelo reiniciado. Selecciona tu acción.');
    });

    update();
  }

  function setupMinimarket(scope) {
    const sInput = scope.querySelector('#minimarketSearchInput');
    const table = scope.querySelector('#minimarketTable');
    const btnReg = scope.querySelector('#btnRegisterProduct');
    const msg = scope.querySelector('#minimarketActionMsg');

    sInput?.addEventListener('input', () => {
      const q = sInput.value.toLowerCase().trim();
      table?.querySelectorAll('tbody tr').forEach(r => {
        r.style.display = r.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });

    btnReg?.addEventListener('click', () => {
      const tb = table?.querySelector('tbody');
      if (!tb) return;
      const nextId = `PM-0${tb.children.length + 10}`;
      const newRow = document.createElement('tr');
      newRow.innerHTML = `<td>${nextId}</td><td>Aceite vegetal 1L</td><td>Abarrotes</td><td>18</td><td>S/ 9.20</td><td><span class="mockup-pill ok">Activo</span></td>`;
      tb.appendChild(newRow);
      const kpi = scope.querySelector('#kpiMinimarketTotal');
      if (kpi) kpi.textContent = parseInt(kpi.textContent, 10) + 1;
      if (msg) {
        msg.style.display = 'flex';
        msg.innerHTML = `<span>[MySQL JDBC] Producto registrado con éxito: ${nextId} - Aceite vegetal 1L</span>`;
        setTimeout(() => { msg.style.display = 'none'; }, 3500);
      }
    });
  }

  function setupPowerBI(scope) {
    const btn = scope.querySelector('#btnTogglePowerBIFilter');
    const sales = scope.querySelector('#pbSalesKpi');
    const delta = scope.querySelector('#pbSalesDelta');
    const refresh = scope.querySelector('#btnRefreshPowerBI');
    const msg = scope.querySelector('#powerbiActionMsg');
    let yr = 2026;

    btn?.addEventListener('click', () => {
      yr = yr === 2026 ? 2025 : 2026;
      btn.textContent = `Filtro: Año ${yr}`;
      if (sales) sales.textContent = yr === 2026 ? 'S/ 2.4M' : 'S/ 1.9M';
      if (delta) delta.textContent = yr === 2026 ? '+12.6% interanual' : 'Periodo base de cálculo';
    });

    refresh?.addEventListener('click', () => {
      if (msg) {
        msg.style.display = 'flex';
        msg.innerHTML = `<span>[Power Query ETL] Modelo dimensional recargado con éxito. Modelo estrella y medidas DAX verificadas.</span>`;
        setTimeout(() => { msg.style.display = 'none'; }, 3500);
      }
    });
  }

  function setupEscolar(scope) {
    const exp = scope.querySelector('#btnExportEscolar');
    const nRec = scope.querySelector('#btnNewRecordEscolar');
    const msg = scope.querySelector('#escolarActionMsg');

    exp?.addEventListener('click', () => {
      if (msg) {
        msg.style.display = 'flex';
        msg.innerHTML = `<span>[Exportación] Reporte académico consolidado generado en formato XLS/PDF.</span>`;
        setTimeout(() => { msg.style.display = 'none'; }, 3500);
      }
    });

    nRec?.addEventListener('click', () => {
      if (msg) {
        msg.style.display = 'flex';
        msg.innerHTML = `<span>[Formulario] Apertura de ficha de matrícula para el periodo 2026-I.</span>`;
        setTimeout(() => { msg.style.display = 'none'; }, 3500);
      }
    });
  }

  function setupSumaq(scope) {
    const cards = scope.querySelectorAll('.gym-plan-card');
    const msg = scope.querySelector('#gymActionMsg span');
    cards.forEach(c => {
      c.addEventListener('click', () => {
        cards.forEach(x => x.classList.remove('active'));
        c.classList.add('active');
        const plan = c.getAttribute('data-plan');
        const price = c.getAttribute('data-price');
        if (msg) msg.innerHTML = `&gt; Plan seleccionado: <strong>${plan} (${price})</strong>. Contrato TypeScript verificado.`;
      });
    });

    const btn = scope.querySelector('#btnRegisterMemberGym');
    const kpi = scope.querySelector('#gymActiveCount');
    btn?.addEventListener('click', () => {
      if (kpi) kpi.textContent = parseInt(kpi.textContent, 10) + 1;
      if (msg) msg.innerHTML = `&gt; [TypeScript] Nuevo socio registrado. Total activos: <strong>${kpi?.textContent}</strong>.`;
    });
  }

  function setupOptica(scope) {
    const options = scope.querySelectorAll('.optica-option');
    const msg = scope.querySelector('#opticaActionMsg span');
    options.forEach(opt => {
      opt.addEventListener('click', () => {
        options.forEach(x => x.classList.remove('active'));
        opt.classList.add('active');
        const name = opt.getAttribute('data-treatment');
        const cost = opt.getAttribute('data-cost');
        if (msg) msg.innerHTML = `&gt; Configuración actualizada: Montura Titanio + ${name} = <strong>S/ ${cost}.00</strong>`;
      });
    });
  }

  function setupMusikeros(scope) {
    const btn = scope.querySelector('#btnToggleMusikerosAudio');
    const status = scope.querySelector('#musikerosTrackStatus');
    const eq = scope.querySelector('#musikerosEqVisual');
    let playing = false;

    btn?.addEventListener('click', () => {
      playing = !playing;
      if (playing) {
        btn.textContent = '⏸';
        if (status) status.textContent = 'En reproducción [3:24 / 4:18] · 320 kbps High Quality';
        eq?.querySelectorAll('.musikeros-eq-col').forEach(c => {
          c.style.animationPlayState = 'running';
        });
      } else {
        btn.textContent = '▶';
        if (status) status.textContent = 'Pausado · Presiona Play para escuchar';
        eq?.querySelectorAll('.musikeros-eq-col').forEach(c => {
          c.style.animationPlayState = 'paused';
        });
      }
    });
  }

  function setupJobAgent(scope) {
    const btn = scope.querySelector('#btnRunJobAgentSim');
    const consoleOut = scope.querySelector('#jobAgentConsoleOutput');

    btn?.addEventListener('click', () => {
      if (!consoleOut) return;
      const newLine = document.createElement('div');
      newLine.className = 'job-agent-line green';
      newLine.textContent = `> [${new Date().toLocaleTimeString()}] Vacante TI analizada: "Analista de Datos Junior". Concordancia: Alta afinidad técnica.`;
      consoleOut.appendChild(newLine);
      consoleOut.scrollTop = consoleOut.scrollHeight;
    });
  }

  // API pública
  window.MockupManager = {
    getPreviewHtml: (id) => MOCKUP_PREVIEWS[id] || '',
    getFullTemplate: (id) => MOCKUP_FULL_TEMPLATES[id] || null,
    initMockupInteractivity
  };
})();
