// =====================================================================
// CONFIGURAÇÕES DO SISTEMA
// Persiste as preferências do usuário em localStorage (chave 'epiConfig')
// e é consumido por: js/dados.js (statusEpi) e js/script.js (badge do menu).
// =====================================================================

const CONFIG_PADRAO = {
    nome:          '',
    cargo:         '',
    email:         '',
    diasAlerta:    60,
    badgeAlertas:  true
};

function getConfig() {
    try {
        const salvo = JSON.parse(localStorage.getItem('epiConfig'));
        return Object.assign({}, CONFIG_PADRAO, salvo || {});
    } catch (e) {
        return Object.assign({}, CONFIG_PADRAO);
    }
}

function setConfig(novaConfig) {
    const atual = getConfig();
    const mesclada = Object.assign({}, atual, novaConfig);
    localStorage.setItem('epiConfig', JSON.stringify(mesclada));
    return mesclada;
}

function resetConfig() {
    localStorage.removeItem('epiConfig');
    return getConfig();
}

// =====================================================================
// LÓGICA DA PÁGINA configuracoes.html
// =====================================================================

function cfgInit() {
    const form = document.getElementById('formConfiguracoes');
    if (!form) return; // só executa na página de Configurações

    const campoNome   = document.getElementById('cfgNome');
    const campoCargo  = document.getElementById('cfgCargo');
    const campoEmail  = document.getElementById('cfgEmail');
    const campoDias   = document.getElementById('cfgDiasAlerta');
    const campoBadge  = document.getElementById('cfgBadgeAlertas');
    const toast       = document.getElementById('cfgToast');
    const btnRestaurar = document.getElementById('cfgRestaurar');

    const statTotalFuncionarios = document.getElementById('statTotalFuncionarios');
    const statTotalEpis         = document.getElementById('statTotalEpis');
    const statAlertasAtivos     = document.getElementById('statAlertasAtivos');

    function preencherFormulario() {
        const cfg = getConfig();
        campoNome.value  = cfg.nome;
        campoCargo.value = cfg.cargo;
        campoEmail.value = cfg.email;
        campoDias.value  = cfg.diasAlerta;
        campoBadge.checked = cfg.badgeAlertas;
    }

    function preencherEstatisticas() {
        if (typeof FUNCIONARIOS === 'undefined') return;
        const hoje = hojeSemHora();
        let totalEpis = 0;
        let totalAlertas = 0;

        FUNCIONARIOS.forEach(func => {
            totalEpis += func.epis.length;
            func.epis.forEach(epi => {
                if (statusEpi(epi, hoje).cls !== 'ok') totalAlertas++;
            });
        });

        if (statTotalFuncionarios) statTotalFuncionarios.textContent = FUNCIONARIOS.length;
        if (statTotalEpis)         statTotalEpis.textContent = totalEpis;
        if (statAlertasAtivos)     statAlertasAtivos.textContent = totalAlertas;
    }

    function mostrarToast(mensagem) {
        toast.textContent = mensagem;
        toast.classList.add('visivel');
        clearTimeout(toast._timeout);
        toast._timeout = setTimeout(() => toast.classList.remove('visivel'), 2600);
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        let dias = parseInt(campoDias.value, 10);
        if (!Number.isFinite(dias) || dias < 1) dias = 1;
        if (dias > 365) dias = 365;
        campoDias.value = dias;

        setConfig({
            nome:         campoNome.value.trim(),
            cargo:        campoCargo.value.trim(),
            email:        campoEmail.value.trim(),
            diasAlerta:   dias,
            badgeAlertas: campoBadge.checked
        });

        mostrarToast('Configurações salvas com sucesso.');
        preencherEstatisticas();
    });

    btnRestaurar.addEventListener('click', function () {
        resetConfig();
        preencherFormulario();
        preencherEstatisticas();
        mostrarToast('Configurações restauradas para o padrão.');
    });

    preencherFormulario();
    preencherEstatisticas();
}

cfgInit();
