// =====================================================================
// ALERTAS DE VALIDADE (Vencimentos)
// Consome a fonte única de dados em js/dados.js (FUNCIONARIOS, statusEpi,
// hojeSemHora, buildAlerts).
// =====================================================================

function alDaysLabel(days) {
    if (days < 0) return `Venceu há ${Math.abs(days)} dias`;
    return `Vence em ${days} dias`;
}

function alCardsHtml(lista) {
    return lista.map(({ emp, epi, status }) => {
        const cls = status.cls === 'perigo' ? 'al-perigo' : 'al-aviso';
        const icon = status.cls === 'perigo' ? '🚨' : '⚠️';
        const tagCls = status.cls === 'perigo' ? 'perigo' : 'aviso';
        const tagTxt = alDaysLabel(status.days);

        return `
        <div class="alert-card ${cls}">
            <div class="alert-icon-wrap">${icon}</div>
            <div class="alert-info">
                <div class="alert-top">
                    <span class="alert-name">${emp.name}</span>
                    <span class="alert-emp">— ${emp.role}</span>
                </div>
                <div class="alert-epi">${epi.icon} ${epi.name} · ${epi.brand} ${epi.model}</div>
                <div class="alert-meta">
                    <span class="al-tag ${tagCls}">${tagTxt}</span>
                    <span class="al-tag ${tagCls}">Validade: ${epi.expiry}</span>
                    <span class="al-tag ${tagCls}">${emp.sector} · ${emp.mat}</span>
                </div>
            </div>
            <a class="alert-action-btn" href="funcionarios.html?id=${emp.id}">Ver ficha →</a>
        </div>`;
    }).join('');
}

function alRender() {
    const container = document.getElementById('alertasContainer');
    if (!container) return; // só executa na página de vencimentos
    if (typeof buildAlerts !== 'function') return; // dados.js não carregado

    const alerts = buildAlerts();
    const perigoAlerts = alerts.filter(a => a.status.cls === 'perigo');
    const avisoAlerts = alerts.filter(a => a.status.cls === 'aviso');

    if (alerts.length === 0) {
        container.innerHTML = `
        <div class="empty-state">
            <div class="empty-icon">✅</div>
            <div class="empty-title">Tudo em dia!</div>
            <div class="empty-sub">Nenhum EPI vencido ou próximo ao vencimento.</div>
        </div>`;
        return;
    }

    let html = '';

    if (perigoAlerts.length > 0) {
        html += `
        <div class="section-label">🚨 Vencidos — ação imediata (${perigoAlerts.length})</div>
        <div class="alert-list" style="margin-bottom: 28px">${alCardsHtml(perigoAlerts)}</div>`;
    }

    if (avisoAlerts.length > 0) {
        html += `
        <div class="section-label">⚠️ Próximos ao vencimento (${avisoAlerts.length})</div>
        <div class="alert-list">${alCardsHtml(avisoAlerts)}</div>`;
    }

    container.innerHTML = html;
}

// ── INIT ─────────────────────────────────────────────────────
alRender();
