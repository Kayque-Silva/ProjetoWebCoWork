// ===============================
//  DADOS DE EXEMPLO (mock)
// ===============================
// Aqui estamos criando uma lista falsa de reservas.
// Cada objeto representa uma reserva feita.
const reservas = [
  {
    id: 1,
    data: "2025-10-25",
    horario: "09:00",
    sala: "Sala Premium",
    cliente: "Mariana Souza",
    pagamento: "pix",
    valor: 120.0,
  },
  {
    id: 2,
    data: "2025-10-25",
    horario: "13:00",
    sala: "Sala Colaborativa",
    cliente: "João Santos",
    pagamento: "cartao",
    valor: 80.0,
  },
  {
    id: 3,
    data: "2025-10-26",
    horario: "10:00",
    sala: "Sala Privativa",
    cliente: "Empresa X",
    pagamento: "boleto",
    valor: 50.0,
  },
  {
    id: 4,
    data: "2025-10-26",
    horario: "14:00",
    sala: "Sala Premium",
    cliente: "Lucas P.",
    pagamento: "pix",
    valor: 120.0,
  },
];

// ===============================
//  PEGANDO ELEMENTOS DO HTML
// ===============================
// Essas linhas pegam partes da página pelo ID (ou seletor)
// para poder mudar o conteúdo depois.
const tabelaBody = document.querySelector("#tabela-reservas tbody");
const filtroData = document.getElementById("filtro-data");
const filtroSala = document.getElementById("filtro-sala");
const btnLimpar = document.getElementById("btn-limpar");
const totalHojeEl = document.getElementById("total-hoje");
const totalMesEl = document.getElementById("total-mes");
const countDiaEl = document.getElementById("count-dia");
const countMesEl = document.getElementById("count-mes");
const resumoPagamentosEl = document.getElementById("resumo-pagamentos");
const btnExportar = document.getElementById("btn-exportar");


// ===============================
//  FUNÇÃO PARA FORMATAR MOEDA
// ===============================
// Transforma um número em formato de dinheiro brasileiro.
function fmtBRL(v) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}


// ===============================
//  POPULAR O FILTRO DE SALAS
// ===============================
// Cria opções (option) no seletor de salas, pegando os nomes das salas
// existentes no array de reservas (sem repetir).
function populaSalas() {
  // Pega todas as salas e remove duplicadas com o Set()
  const salas = [...new Set(reservas.map((r) => r.sala))];
  
  // Para cada sala encontrada, cria uma opção no select
  salas.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s;
    opt.textContent = s;
    filtroSala.appendChild(opt);
  });
}


// ===============================
//  MOSTRAR RESERVAS NA TABELA
// ===============================
function renderTabela() {
  tabelaBody.innerHTML = ""; // limpa a tabela

  const dataFiltro = filtroData.value; // data selecionada no filtro
  const salaFiltro = filtroSala.value; // sala selecionada no filtro

  // Filtra as reservas com base nos filtros escolhidos
  const list = reservas.filter((r) => {
    if (dataFiltro && r.data !== dataFiltro) return false;
    if (salaFiltro && r.sala !== salaFiltro) return false;
    return true;
  });

  // Se não tiver nenhuma reserva, mostra uma mensagem na tabela
  if (list.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML =
      '<td colspan="6" style="text-align:center;color:#777;padding:20px">Nenhuma reserva encontrada.</td>';
    tabelaBody.appendChild(tr);
    return;
  }

  // Para cada reserva filtrada, cria uma linha na tabela
  list.forEach((r) => {
    const tr = document.createElement("tr");

    // Se o pagamento for "pix" ou "cartão", marca como pago
    const statusClass =
      r.pagamento === "pix" || r.pagamento === "cartao" ? "pago" : "aguardando";

    // Cria o conteúdo da linha (as colunas)
    tr.innerHTML = `
      <td>${r.data}</td>
      <td>${r.horario}</td>
      <td>${r.sala}</td>
      <td>${r.cliente}</td>
      <td><span class="status ${statusClass}">${r.pagamento.toUpperCase()}</span></td>
      <td style="text-align:right">${fmtBRL(r.valor)}</td>
    `;

    // Adiciona a linha na tabela
    tabelaBody.appendChild(tr);
  });
}


// ===============================
//  CALCULAR TOTAIS DO DIA E DO MÊS
// ===============================
function calculaTotais() {
  const today = new Date().toISOString().slice(0, 10); // pega a data de hoje (AAAA-MM-DD)
  const currentMonth = today.slice(0, 7); // pega o mês atual (AAAA-MM)

  let totalHoje = 0,
      totalMes = 0,
      countDia = 0,
      countMes = 0;

  const resumo = {}; // vai guardar os totais por tipo de pagamento

  reservas.forEach((r) => {
    const month = r.data.slice(0, 7);

    // Se a reserva for hoje, soma nos totais do dia
    if (r.data === today) {
      totalHoje += r.valor;
      countDia++;
    }

    // Se for do mês atual, soma nos totais do mês
    if (month === currentMonth) {
      totalMes += r.valor;
      countMes++;
    }

    // Cria (ou soma) os valores do resumo por tipo de pagamento
    if (!resumo[r.pagamento]) resumo[r.pagamento] = { count: 0, total: 0 };
    resumo[r.pagamento].count++;
    resumo[r.pagamento].total += r.valor;
  });

  // Atualiza os valores no HTML
  totalHojeEl.textContent = fmtBRL(totalHoje);
  totalMesEl.textContent = fmtBRL(totalMes);
  countDiaEl.textContent = countDia;
  countMesEl.textContent = countMes;

  // Mostra o resumo dos pagamentos (ex: PIX — R$300,00 (2))
  resumoPagamentosEl.innerHTML = Object.keys(resumo)
    .map(
      (k) => `
        <div>
          <span style="text-transform:uppercase">${k}</span>
          <strong>${fmtBRL(resumo[k].total)} (${resumo[k].count})</strong>
        </div>
      `
    )
    .join("");
}


// ===============================
//  EXPORTAR TABELA PARA CSV
// ===============================
// Cria um arquivo CSV (tipo Excel) com todas as reservas
function exportarCSV() {
  // Cabeçalho do arquivo
  const header = ["id", "data", "horario", "sala", "cliente", "pagamento", "valor"];

  // Converte cada reserva para uma linha de texto
  const rows = reservas.map((r) => [
    r.id,
    r.data,
    r.horario,
    r.sala,
    r.cliente,
    r.pagamento,
    r.valor.toFixed(2),
  ]);

  // Junta tudo (separado por vírgulas)
  const csv = [header, ...rows].map((r) => r.join(",")).join("\n");

  // Cria um arquivo temporário com o conteúdo CSV
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  // Cria um link invisível pra forçar o download
  const a = document.createElement("a");
  a.href = url;
  a.download = "reservas.csv";
  a.click();

  // Libera o link da memória
  URL.revokeObjectURL(url);
}


// ===============================
//  FUNÇÃO INICIAL
// ===============================
// Essa função é chamada quando a página é carregada
function init() {
  populaSalas();   // preenche o filtro de salas
  renderTabela();  // mostra as reservas
  calculaTotais(); // calcula os totais
}


// ===============================
//  EVENTOS DOS BOTÕES E FILTROS
// ===============================

// Quando mudar a data, atualiza a tabela
filtroData.addEventListener("change", () => {
  renderTabela();
});

// Quando mudar a sala, atualiza a tabela
filtroSala.addEventListener("change", () => {
  renderTabela();
});

// Quando clicar em "Limpar filtros"
btnLimpar.addEventListener("click", () => {
  filtroData.value = "";
  filtroSala.value = "";
  renderTabela();
});

// Quando clicar em "Exportar CSV"
btnExportar.addEventListener("click", exportarCSV);


// ===============================
//  INICIA O SISTEMA
// ===============================
init();

