// =========================
// NAVEGAÇÃO ENTRE SEÇÕES
// =========================

// Pega todos os links do menu de navegação
const links = document.querySelectorAll("nav a");

// Pega todas as seções de conteúdo (as partes da tela)
const sections = document.querySelectorAll(".content-section");

// Para cada link do menu
links.forEach((link) => {
  // Quando o link for clicado...
  link.addEventListener("click", (e) => {
    e.preventDefault(); // impede que o link recarregue a página

    // Remove a classe "active" (destaque) de todos os links
    links.forEach((l) => l.classList.remove("active"));

    // Adiciona a classe "active" no link que foi clicado
    link.classList.add("active");

    // Esconde todas as seções
    sections.forEach((sec) => sec.classList.add("hidden"));

    // Pega o destino do link (exemplo: #salas, #pagamentos)
    const target = document.querySelector(link.getAttribute("href"));

    // Mostra apenas a seção correspondente ao link clicado
    if (target) target.classList.remove("hidden");
  });
});


// =========================
// ÁREA DE RESERVAS E MODAL
// =========================

// Pega a tabela onde as reservas vão aparecer
const listaReservas = document.getElementById("tabela-reservas");

// Pega o modal (janelinha) de pagamento
const modal = document.getElementById("modalPagamento");

// Pega o botão de fechar (X) do modal
const fechar = document.querySelector(".fechar");

// Pega o título da janelinha (para mostrar o nome da sala e data)
const modalTitulo = document.getElementById("modalTitulo");


// =========================
// ABAS DO MODAL DE PAGAMENTO
// =========================

// Pega todas as abas (por exemplo: PIX, Cartão, Dinheiro)
const tabs = document.querySelectorAll(".tab");

// Pega todos os formulários dentro do modal
const forms = document.querySelectorAll(".modal-content form");

// Quando clicar em uma aba...
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // Tira a classe "active" de todas as abas
    tabs.forEach((t) => t.classList.remove("active"));

    // Deixa a aba clicada com destaque
    tab.classList.add("active");

    // Pega o nome do formulário que deve aparecer
    const target = tab.getAttribute("data-target");

    // Mostra apenas o formulário da aba clicada
    forms.forEach((form) => {
      form.classList.toggle("active", form.id === target);
    });
  });
});


// =========================
// ABRIR E FECHAR O MODAL
// =========================

// Quando clicar no botão de fechar (X)
fechar.addEventListener("click", () => {
  fecharModal(); // chama a função que fecha o modal
});

// Se clicar fora da janelinha (no fundo escuro)
window.addEventListener("click", (e) => {
  if (e.target === modal) fecharModal(); // fecha o modal
});

// Função para abrir o modal
function abrirModal() {
  modal.style.display = "flex"; // mostra o modal
  modal.setAttribute("aria-hidden", "false"); // acessibilidade
}

// Função para fechar o modal
function fecharModal() {
  modal.style.display = "none"; // esconde o modal
  modal.setAttribute("aria-hidden", "true");
}


// =========================
// RESERVAR SALA
// =========================

// Variáveis para guardar a sala e a data escolhidas
let salaSelecionada = null;
let dataSelecionada = null;

// Pega todos os botões "Reservar"
const reservarBtns = document.querySelectorAll(".reservar-btn");

// Para cada botão "Reservar"
reservarBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {

    // Acha o card (caixinha) da sala onde o botão foi clicado
    const containerSala = btn.closest(".sala");

    // Pega o nome da sala (o texto dentro do <h3>)
    const sala = containerSala.querySelector("h3").textContent;

    // Pega o campo de data (input)
    const dataInput = containerSala.querySelector(".data-reserva");

    // Pega o valor da data que a pessoa escolheu
    const data = dataInput.value;

    // Se a pessoa não escolheu uma data, mostra um aviso
    if (!data) {
      alert("Por favor, selecione uma data.");
      return; // para o código aqui
    }

    // Guarda a sala e a data para usar depois no pagamento
    salaSelecionada = sala;
    dataSelecionada = data;

    // Atualiza o título da janelinha para mostrar qual sala e data
    modalTitulo.textContent = `Pagamento — ${sala} | ${data}`;

    // Abre o modal de pagamento
    abrirModal();
  });
});


// =========================
// SIMULAÇÃO DE PAGAMENTO
// =========================

// Essa função é chamada quando o usuário escolhe um método de pagamento (ex: Pix, Cartão)
function pagar(metodo) {
  // Se não tiver sala ou data selecionada, mostra um aviso e fecha o modal
  if (!salaSelecionada || !dataSelecionada) {
    alert("Dados da reserva faltando. Reabra o modal a partir do botão Reservar.");
    fecharModal();
    return;
  }

  // Pega o corpo da tabela de reservas
  const tbody = listaReservas.querySelector("tbody");

  // Se a tabela tiver o texto "Nenhuma reserva feita ainda", apaga esse texto
  if (
    tbody.firstElementChild &&
    tbody.firstElementChild.textContent.includes("Nenhuma reserva")
  ) {
    tbody.innerHTML = "";
  }

  // Cria uma nova linha na tabela
  const tr = document.createElement("tr");

  // Adiciona as colunas com sala, data e método de pagamento
  tr.innerHTML = `
    <td>${salaSelecionada}</td>
    <td>${dataSelecionada}</td>
    <td>${metodo.toUpperCase()}</td>
  `;

  // Coloca a nova linha na tabela
  tbody.appendChild(tr);

  // Mostra uma mensagem dizendo que o pagamento foi realizado
  alert(`Pagamento via ${metodo.toUpperCase()} realizado (simulação)!\nReserva: ${salaSelecionada} em ${dataSelecionada}`);

  // Limpa as variáveis e fecha o modal
  salaSelecionada = null;
  dataSelecionada = null;
  fecharModal();
}

// =========================
// BOTÃO DE SAIR (LOGOUT)
// =========================

// Pega o botão de sair
const sairBtn = document.querySelector(".logout");

// Quando clicar no botão de sair
sairBtn.addEventListener("click", (e) => {
  e.preventDefault(); // impede que o link recarregue a página

  // Aqui poderia apagar dados salvos (exemplo: localStorage.clear())

  // Leva o usuário de volta para a página inicial
  window.location.href = "index.html";
});
