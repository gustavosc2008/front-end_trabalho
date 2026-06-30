// =========================
// BADGE DE DATA NO HEADER
// =========================

const headerDate = document.getElementById("headerDate");

if (headerDate) {
    const agora = new Date();
    const formatada = agora.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });
    headerDate.textContent = formatada;
}


// =========================
// MENU LATERAL
// =========================

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const closeBtn = document.getElementById("closeBtn");

if (menuBtn && sidebar && closeBtn) {
    menuBtn.addEventListener("click", () => {
        sidebar.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
        sidebar.classList.remove("active");
    });
}


// =========================
// BADGE DE ALERTAS NO MENU (todas as páginas)
// =========================

const alertBadgeMenu = document.getElementById("alertBadge");

if (alertBadgeMenu && typeof buildAlerts === "function") {
    const totalAlertas = buildAlerts().length;
    const badgeAtivo = typeof getConfig === "function" ? getConfig().badgeAlertas : true;
    alertBadgeMenu.textContent = totalAlertas;
    alertBadgeMenu.style.display = (totalAlertas > 0 && badgeAtivo) ? "grid" : "none";
}


// =========================
// CARDS DO DASHBOARD (dados reais via dados.js)
// =========================

const cardEntregues = document.querySelector(".card.entregues .numero");
const cardVencimento = document.querySelector(".card.vencimento .numero");
const cardVencidos = document.querySelector(".card.vencidos .numero");

let totaisGerais = { ok: 0, aviso: 0, perigo: 0, totalEpis: 0 };

if (cardEntregues && cardVencimento && cardVencidos && typeof calcularTotaisGerais === "function") {
    totaisGerais = calcularTotaisGerais();

    cardEntregues.textContent = totaisGerais.ok;
    cardVencimento.textContent = totaisGerais.aviso;
    cardVencidos.textContent = totaisGerais.perigo;
}


// =========================
// TABELA DE FUNCIONÁRIOS (gerada via dados.js)
// =========================

const corpoTabela = document.getElementById("corpoTabelaFuncionarios");

const STATUS_LABEL = {
    ok: "Entregue",
    aviso: "Próximo do Vencimento",
    perigo: "Vencido"
};

const STATUS_CLASSE = {
    ok: "valido",
    aviso: "alerta",
    perigo: "vencido"
};

if (corpoTabela && typeof FUNCIONARIOS !== "undefined" && typeof statusFuncionario === "function") {
    const hoje = hojeSemHora();

    corpoTabela.innerHTML = FUNCIONARIOS.map(func => {
        const cls = statusFuncionario(func, hoje);
        return `
        <tr class="funcionario">
            <td><a class="link-funcionario" href="funcionarios.html?id=${func.id}">${func.name}</a></td>
            <td class="setor">${func.sector}</td>
            <td>${func.contato}</td>
            <td>${func.turno}</td>
            <td class="status ${STATUS_CLASSE[cls]}">${STATUS_LABEL[cls]}</td>
        </tr>`;
    }).join("");
}


// =========================
// GRÁFICO DE PIZZA
// =========================

const pizza = document.getElementById("graficoPizza");

if (pizza) {
    try {
        new Chart(pizza, {
            type: "pie",

            data: {
                labels: [
                    "Entregues",
                    "Próximo do Vencimento",
                    "Vencidos"
                ],

                datasets: [{
                    data: [totaisGerais.ok, totaisGerais.aviso, totaisGerais.perigo],

                    backgroundColor: [
                        "#3b8beb",
                        "#f59e0b",
                        "#ef4444"
                    ]
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: "#e6edf3" }
                    }
                }
            }
        });
    } catch (erro) {
        console.warn("Não foi possível carregar o gráfico de pizza (Chart.js indisponível):", erro);
    }
}


// =========================
// GRÁFICO DE BARRAS (EPIs por setor, via dados.js)
// =========================

const barras = document.getElementById("graficoBarras");

if (barras && typeof calcularEpisPorSetor === "function") {
    try {
        const porSetor = calcularEpisPorSetor();
        const setores = Object.keys(porSetor);
        const quantidades = Object.values(porSetor);

        new Chart(barras, {
            type: "bar",

            data: {
                labels: setores,

                datasets: [{
                    label: "Quantidade de EPIs",

                    data: quantidades,

                    backgroundColor: [
                        "#3b8beb",
                        "#22c55e",
                        "#f59e0b",
                        "#ef4444",
                        "#a855f7"
                    ],

                    borderWidth: 1
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    legend: {
                        labels: { color: "#e6edf3" }
                    }
                },

                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { color: "#7d8fa1" },
                        grid: { color: "#2a3444" }
                    },
                    x: {
                        ticks: { color: "#7d8fa1" },
                        grid: { color: "#2a3444" }
                    }
                }
            }
        });
    } catch (erro) {
        console.warn("Não foi possível carregar o gráfico de barras (Chart.js indisponível):", erro);
    }
}


// =========================
// FILTRO POR SETOR
// =========================

const filtroSetor = document.getElementById("setor");
const filtroStatus = document.getElementById("status");
const buscaFuncionario = document.getElementById("buscaFuncionario");

function aplicarFiltros() {
    const setorSelecionado = filtroSetor.value;
    const statusSelecionado = filtroStatus.value;
    const nomeBuscado = buscaFuncionario.value.toLowerCase();

    const linhasFuncionarios = document.querySelectorAll(".funcionario");

    linhasFuncionarios.forEach(linha => {
        const setorFuncionario = linha.querySelector(".setor").textContent.trim();
        const statusTexto = linha.querySelector(".status").textContent.trim();

        const setorValido =
            setorSelecionado === "Todos" || setorFuncionario === setorSelecionado;
        const statusValido =
            statusSelecionado === "Todos" ||
            statusTexto === statusSelecionado;

        const nomeFuncionario =
            linha.cells[0].textContent.toLowerCase();

        const nomeValido =
            nomeFuncionario.includes(nomeBuscado);

        if (setorValido && statusValido && nomeValido) {
            linha.style.display = "";
        } else {
            linha.style.display = "none";
        }
    });
}

if (filtroSetor && filtroStatus && buscaFuncionario) {
    filtroSetor.addEventListener("change", aplicarFiltros);
    filtroStatus.addEventListener("change", aplicarFiltros);
    buscaFuncionario.addEventListener("input", aplicarFiltros);
}