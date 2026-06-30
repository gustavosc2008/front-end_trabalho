// =====================================================================
// FICHA TÉCNICA DO FUNCIONÁRIO
// Consome a fonte única de dados em js/dados.js (FUNCIONARIOS, statusEpi,
// expiryPct, statusFuncionario, parseDateBR, hojeSemHora).
// =====================================================================

let ftFuncionarioId = null;
let ftActiveFilter = 'all';

function ftLerIdDaUrl() {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    return idParam ? Number(idParam) : null;
}

function ftDaysLabel(days) {
    if (days < 0)   return `${Math.abs(days)}d vencida`;
    if (days === 0) return 'Vence hoje';
    return `${days}d restantes`;
}

function ftSetFuncionario(id) {
    ftFuncionarioId = id;
    ftActiveFilter = 'all';
    ftRender();
}

function ftSetFilter(f) {
    ftActiveFilter = f;
    ftRender();
}

function ftRender() {
    const mainPanel = document.getElementById('mainPanel');
    if (!mainPanel) return; // só executa na página de funcionários
    if (typeof FUNCIONARIOS === 'undefined') return; // dados.js não carregado

    const hoje = hojeSemHora();

    // Se nenhum id válido foi escolhido ainda, usa o da URL ou o primeiro da lista
    if (ftFuncionarioId === null || !FUNCIONARIOS.some(f => f.id === ftFuncionarioId)) {
        ftFuncionarioId = ftLerIdDaUrl() || FUNCIONARIOS[0].id;
    }

    const emp = FUNCIONARIOS.find(f => f.id === ftFuncionarioId) || FUNCIONARIOS[0];

    const counts = { ok: 0, aviso: 0, perigo: 0 };
    emp.epis.forEach(e => counts[statusEpi(e, hoje).cls]++);

    const filtered = emp.epis.filter(e =>
        ftActiveFilter === 'all' || statusEpi(e, hoje).cls === ftActiveFilter
    );

    const FILTRO_LABEL = { ok: 'válidos', aviso: 'em atenção', perigo: 'vencidos' };

    const cardsHtml = filtered.length === 0
        ? `<div class="epi-vazio">Nenhum EPI ${FILTRO_LABEL[ftActiveFilter] || ''} para ${emp.name}.</div>`
        : filtered.map(epi => {
        const { cls, label, days } = statusEpi(epi, hoje);
        const pct = expiryPct(epi, hoje);
        return `
        <div class="epi-card ${cls}">
          <div class="epi-header">
            <div class="epi-icon">${epi.icon}</div>
            <div class="epi-title-block">
              <div class="epi-name">${epi.name}</div>
              <div class="epi-brand">${epi.brand}</div>
            </div>
            <div class="status-badge"><div class="dot"></div>${label}</div>
          </div>
          <div class="epi-body">
            <div class="field"><div class="label">Modelo</div><div class="value">${epi.model}</div></div>
            <div class="field"><div class="label">Lote</div><div class="value">${epi.lot}</div></div>
            <div class="field"><div class="label">Data de Entrega</div><div class="value">${epi.delivery}</div></div>
            <div class="field"><div class="label">Validade</div><div class="value">${epi.expiry}</div></div>
            ${epi.ca ? `<div class="field full"><div class="label">N° do C.A.</div><div class="value">${epi.ca}</div></div>` : ''}
          </div>
          <div class="epi-footer">
            <div class="expiry-bar-wrap">
              <div class="expiry-label">Vida útil utilizada — ${pct}%</div>
              <div class="expiry-bar"><div class="expiry-fill" style="width:${pct}%"></div></div>
            </div>
            <div class="days-left">${ftDaysLabel(days)}</div>
          </div>
        </div>`;
    }).join('');

    // seletor de funcionário (já que agora há vários)
    const seletorHtml = FUNCIONARIOS.map(f => `
        <option value="${f.id}" ${f.id === emp.id ? 'selected' : ''}>${f.name} — ${f.sector}</option>
    `).join('');

    mainPanel.innerHTML = `
    <div class="campo" style="margin-bottom: 20px;">
        <label for="seletorFuncionario">Funcionário:</label>
        <select id="seletorFuncionario" onchange="ftSetFuncionario(Number(this.value))">
            ${seletorHtml}
        </select>
    </div>

    <div class="perfil-strip">
      <div class="perfil-avatar-lg" style="background:${emp.color}22;color:${emp.color}">${emp.initials}</div>
      <div class="perfil-info">
        <div class="perfil-name">${emp.name}</div>
        <div class="perfil-role">${emp.role}</div>
        <div class="perfil-meta">
          <span class="meta-tag">${emp.mat}</span>
          <span class="meta-tag">${emp.sector}</span>
          <span class="meta-tag">CA: ${emp.ca}</span>
        </div>
      </div>
      <div class="summary">
        <div class="summary-pill pill-ok${ftActiveFilter==='ok'?' active':''}" onclick="ftSetFilter('ok')">    <div class="pill-num">${counts.ok}</div>     <div class="pill-lbl">Válidos</div></div>
        <div class="summary-pill pill-aviso${ftActiveFilter==='aviso'?' active':''}" onclick="ftSetFilter('aviso')">   <div class="pill-num">${counts.aviso}</div>   <div class="pill-lbl">Atenção</div></div>
        <div class="summary-pill pill-perigo${ftActiveFilter==='perigo'?' active':''}" onclick="ftSetFilter('perigo')"> <div class="pill-num">${counts.perigo}</div> <div class="pill-lbl">Vencidos</div></div>
      </div>
    </div>

    <div class="filter-bar">
      <button class="filter-btn${ftActiveFilter==='all'?' active':''}" onclick="ftSetFilter('all')">Todos (${emp.epis.length})</button>
      ${counts.ok>0     ? `<button class="filter-btn f-ok${ftActiveFilter==='ok'?' active':''}"         onclick="ftSetFilter('ok')">✓ Válidos (${counts.ok})</button>`     : ''}
      ${counts.aviso>0   ? `<button class="filter-btn f-aviso${ftActiveFilter==='aviso'?' active':''}"     onclick="ftSetFilter('aviso')">⚠ Atenção (${counts.aviso})</button>`   : ''}
      ${counts.perigo>0 ? `<button class="filter-btn f-perigo${ftActiveFilter==='perigo'?' active':''}" onclick="ftSetFilter('perigo')">✕ Vencidos (${counts.perigo})</button>` : ''}
    </div>

    <div class="section-label">Equipamentos de Proteção Individual</div>
    <div class="epi-grid">${cardsHtml}</div>
  `;
}

// ── INIT ─────────────────────────────────────────────────────
ftRender();
