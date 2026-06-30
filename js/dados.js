// =====================================================================
// FONTE ÚNICA DE DADOS — Gestão de EPIs
// Usado por: index.html (Dashboard) e funcionarios.html (Ficha Técnica)
//
// Quando migrar para back-end (React + Node + PostgreSQL), este arquivo
// é o ponto de substituição: troque FUNCIONARIOS por uma chamada de API
// que retorne o mesmo formato (array de funcionários com seus EPIs).
// =====================================================================

const FUNCIONARIOS = [
  {
    id:       1,
    name:     'João Pereira',
    role:     'Operador de Produção',
    initials: 'JP',
    color:    '#3b8beb',
    mat:      'ID-986',
    sector:   'Produção',
    turno:    'Matutino',
    contato:  '47 99999-0000',
    ca:       'GR/2031',
    epis: [
      { name:'Botas de Segurança',    brand:'Steeltoe',   icon:'👢', lot:'L-APREN-085', model:'SS-990',  delivery:'15/03/2024', expiry:'10/09/2026' },
      { name:'Capacete de Segurança', brand:'Plastcor',   icon:'⛑️', lot:'L-APREN-903', model:'FF-2008', delivery:'20/06/2024', expiry:'30/06/2026', ca:'12909' },
      { name:'Protetor Auricular',    brand:'SoundGuard', icon:'🎧', lot:'L-APREN-214', model:'DC-106',  delivery:'10/04/2024', expiry:'20/06/2028' },
      { name:'Luvas de Proteção',     brand:'HandSafe',   icon:'🧤', lot:'L-APREN-447', model:'HQ-888',  delivery:'07/04/2024', expiry:'07/06/2026' },
      { name:'Máscara Respiratória',  brand:'AirProtect', icon:'😷', lot:'L-APREN-198', model:'RS-310',  delivery:'11/04/2024', expiry:'07/04/2027' },
      { name:'Óculos de Proteção',    brand:'VisionPro',  icon:'🥽', lot:'L-APREN-566', model:'VP-77',   delivery:'20/05/2024', expiry:'18/05/2026' },
      { name:'Uniforme / Avental',    brand:'WorkShield', icon:'🦺', lot:'L-APREN-992', model:'RS-180',  delivery:'15/06/2024', expiry:'02/06/2026' },
    ]
  },
  {
    id:       2,
    name:     'Ana Souza',
    role:     'Operadora de Produção',
    initials: 'AS',
    color:    '#22c55e',
    mat:      'ID-987',
    sector:   'Produção',
    turno:    'Vespertino',
    contato:  '47 98888-0000',
    ca:       'GR/2032',
    epis: [
      { name:'Botas de Segurança',    brand:'Steeltoe',   icon:'👢', lot:'L-APREN-086', model:'SS-990',  delivery:'02/01/2025', expiry:'02/01/2028' },
      { name:'Capacete de Segurança', brand:'Plastcor',   icon:'⛑️', lot:'L-APREN-904', model:'FF-2008', delivery:'02/01/2025', expiry:'02/01/2028', ca:'12909' },
      { name:'Luvas de Proteção',     brand:'HandSafe',   icon:'🧤', lot:'L-APREN-448', model:'HQ-888',  delivery:'02/01/2025', expiry:'02/01/2027' },
      { name:'Óculos de Proteção',    brand:'VisionPro',  icon:'🥽', lot:'L-APREN-567', model:'VP-77',   delivery:'02/01/2025', expiry:'02/01/2027' },
    ]
  },
  {
    id:       3,
    name:     'Maria Fernandez',
    role:     'Analista de Qualidade',
    initials: 'MF',
    color:    '#ef4444',
    mat:      'ID-988',
    sector:   'Qualidade',
    turno:    'Noturno',
    contato:  '47 97777-0000',
    ca:       'GR/2033',
    epis: [
      { name:'Óculos de Proteção',    brand:'VisionPro',  icon:'🥽', lot:'L-APREN-568', model:'VP-77',   delivery:'10/01/2024', expiry:'10/01/2025' },
      { name:'Luvas de Proteção',     brand:'HandSafe',   icon:'🧤', lot:'L-APREN-449', model:'HQ-888',  delivery:'10/01/2024', expiry:'10/01/2025' },
      { name:'Máscara Respiratória',  brand:'AirProtect', icon:'😷', lot:'L-APREN-199', model:'RS-310',  delivery:'10/01/2024', expiry:'10/01/2025' },
      { name:'Uniforme / Avental',    brand:'WorkShield', icon:'🦺', lot:'L-APREN-993', model:'RS-180',  delivery:'10/01/2024', expiry:'10/06/2026' },
    ]
  },
  {
    id:       4,
    name:     'Bruno Costa',
    role:     'Auxiliar de Almoxarifado',
    initials: 'BC',
    color:    '#f59e0b',
    mat:      'ID-989',
    sector:   'Almoxarifado',
    turno:    'Matutino',
    contato:  '47 96666-0000',
    ca:       'GR/2034',
    epis: [
      { name:'Botas de Segurança',    brand:'Steeltoe',   icon:'👢', lot:'L-APREN-087', model:'SS-990',  delivery:'05/02/2025', expiry:'05/02/2028' },
      { name:'Luvas de Proteção',     brand:'HandSafe',   icon:'🧤', lot:'L-APREN-450', model:'HQ-888',  delivery:'05/02/2025', expiry:'05/02/2027' },
      { name:'Capacete de Segurança', brand:'Plastcor',   icon:'⛑️', lot:'L-APREN-905', model:'FF-2008', delivery:'05/02/2025', expiry:'05/08/2026', ca:'12909' },
    ]
  },
  {
    id:       5,
    name:     'Carlos Mendes',
    role:     'Técnico de Manutenção',
    initials: 'CM',
    color:    '#a855f7',
    mat:      'ID-990',
    sector:   'Manutenção',
    turno:    'Vespertino',
    contato:  '47 95555-0000',
    ca:       'GR/2035',
    epis: [
      { name:'Botas de Segurança',    brand:'Steeltoe',   icon:'👢', lot:'L-APREN-088', model:'SS-990',  delivery:'12/03/2024', expiry:'12/03/2026' },
      { name:'Capacete de Segurança', brand:'Plastcor',   icon:'⛑️', lot:'L-APREN-906', model:'FF-2008', delivery:'12/03/2024', expiry:'12/09/2026', ca:'12909' },
      { name:'Luvas de Proteção',     brand:'HandSafe',   icon:'🧤', lot:'L-APREN-451', model:'HQ-888',  delivery:'12/03/2024', expiry:'12/03/2025' },
      { name:'Protetor Auricular',    brand:'SoundGuard', icon:'🎧', lot:'L-APREN-215', model:'DC-106',  delivery:'12/03/2024', expiry:'12/03/2028' },
      { name:'Óculos de Proteção',    brand:'VisionPro',  icon:'🥽', lot:'L-APREN-569', model:'VP-77',   delivery:'12/03/2024', expiry:'10/07/2026' },
    ]
  },
];

// =====================================================================
// HELPERS DE DATA / STATUS (compartilhados)
// =====================================================================

function parseDateBR(str) {
  const [d, m, y] = str.split('/');
  return new Date(+y, +m - 1, +d);
}

function hojeSemHora() {
  const h = new Date();
  h.setHours(0, 0, 0, 0);
  return h;
}

// Lê as preferências salvas em Configurações (js/config.js).
// Se a página de configurações ainda não tiver sido aberta nenhuma vez,
// usa os valores padrão (60 dias de antecedência para o alerta).
function getDiasAlerta() {
  try {
    const cfg = JSON.parse(localStorage.getItem('epiConfig'));
    const dias = cfg && Number(cfg.diasAlerta);
    return Number.isFinite(dias) && dias > 0 ? dias : 60;
  } catch (e) {
    return 60;
  }
}

// status de um EPI individual: 'ok' | 'aviso' | 'perigo'
function statusEpi(epi, hoje) {
  const exp  = parseDateBR(epi.expiry);
  const diff = Math.round((exp - hoje) / 86400000);
  const diasAlerta = getDiasAlerta();
  if (diff < 0)          return { cls: 'perigo', label: 'Vencida',         days: diff };
  if (diff <= diasAlerta) return { cls: 'aviso',  label: 'Vence em breve',  days: diff };
  return                        { cls: 'ok',     label: 'Válida',          days: diff };
}

function expiryPct(epi, hoje) {
  const start = parseDateBR(epi.delivery);
  const end   = parseDateBR(epi.expiry);
  const pct   = Math.round(((hoje - start) / (end - start)) * 100);
  return Math.max(0, Math.min(100, pct));
}

// status agregado de um funcionário, baseado no pior status entre seus EPIs
// prioridade: perigo > aviso > ok
function statusFuncionario(funcionario, hoje) {
  let pior = 'ok';
  funcionario.epis.forEach(epi => {
    const cls = statusEpi(epi, hoje).cls;
    if (cls === 'perigo') pior = 'perigo';
    else if (cls === 'aviso' && pior !== 'perigo') pior = 'aviso';
  });
  return pior;
}

// Calcula os totais gerais (para os cards do Dashboard) somando TODOS
// os EPIs de TODOS os funcionários.
function calcularTotaisGerais() {
  const hoje = hojeSemHora();
  const totais = { ok: 0, aviso: 0, perigo: 0, totalEpis: 0 };

  FUNCIONARIOS.forEach(func => {
    func.epis.forEach(epi => {
      const cls = statusEpi(epi, hoje).cls;
      totais[cls]++;
      totais.totalEpis++;
    });
  });

  return totais;
}

// Calcula a contagem de EPIs por setor (para o gráfico de barras)
function calcularEpisPorSetor() {
  const porSetor = {};
  FUNCIONARIOS.forEach(func => {
    porSetor[func.sector] = (porSetor[func.sector] || 0) + func.epis.length;
  });
  return porSetor;
}

// =====================================================================
// ALERTAS GLOBAIS (usado pela página de Vencimentos/Alertas)
// =====================================================================

// Monta a lista de todos os EPIs (de todos os funcionários) que estão
// em 'aviso' ou 'perigo', ordenada do mais urgente (mais vencido) para
// o menos urgente.
function buildAlerts() {
  const hoje = hojeSemHora();
  const out = [];

  FUNCIONARIOS.forEach(func => {
    func.epis.forEach(epi => {
      const status = statusEpi(epi, hoje);
      if (status.cls !== 'ok') {
        out.push({ emp: func, epi: epi, status: status });
      }
    });
  });

  out.sort((a, b) => a.status.days - b.status.days);
  return out;
}
