// Espera o site carregar completamente antes de rodar o código
document.addEventListener("DOMContentLoaded", function () {

  // Pega as janelinhas (modais) de login e de cadastro
  const loginModal = document.getElementById("login-modal");
  const cadastroModal = document.getElementById("cadastro-modal");

  // Pega os botões ou links que abrem essas janelinhas
  const loginLink = document.getElementById("loginLink");
  const cadastroLink = document.getElementById("cadastroLink");
  const cadastroLinkInterno = document.getElementById("cadastroLinkInterno");

  // Pega todos os botões de "X" que servem pra fechar as janelas
  const closeButtons = document.querySelectorAll(".close-button");

  // Quando clicar no link de login
  loginLink.addEventListener("click", function (e) {
    e.preventDefault(); // impede o botão de fazer algo padrão, tipo recarregar a página
    loginModal.style.display = "block"; // mostra a janelinha de login
  });

  // Quando clicar no link de cadastro
  cadastroLink.addEventListener("click", function (e) {
    e.preventDefault();
    cadastroModal.style.display = "block"; // mostra a janelinha de cadastro
  });

  // Quando estiver na janela de login e clicar em "Cadastre-se aqui"
  cadastroLinkInterno.addEventListener("click", function (e) {
    e.preventDefault();
    loginModal.style.display = "none"; // fecha o login
    cadastroModal.style.display = "block"; // abre o cadastro
  });

  // Quando clicar no "X" (fechar), esconde as janelas
  closeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      loginModal.style.display = "none";
      cadastroModal.style.display = "none";
    });
  });

  // Se clicar fora da janela (no fundo escuro), ela fecha também
  window.addEventListener("click", function (e) {
    if (e.target === loginModal) loginModal.style.display = "none"; // fecha o login
    if (e.target === cadastroModal) cadastroModal.style.display = "none"; // fecha o cadastro
  });
});

// ===== Quando clicar em "Reservar agora" =====
document.querySelectorAll('.btn-reservar').forEach(function(btn) {
  btn.addEventListener('click', function(e) {
    e.preventDefault(); // impede que o botão faça o comportamento padrão

    // Pega o botão/link de login
    var loginLink = document.getElementById('loginLink');

    // Se o botão de login existir
    if (loginLink) {
      loginLink.click(); // finge que o usuário clicou nele (abre o modal de login)
    } else {
      // Se o botão não existir (por exemplo, em outra página)
      window.location.href = '/login.html'; // manda o usuário pra página de login
    }
  });
});

// Em resumo:

// Esse código faz o seguinte:

// Espera o site carregar.

// Acha os botões e janelas (login e cadastro).

// Abre a janela certa quando você clica no botão.

// Fecha quando clica no X ou fora dela.

// Se clicar em “Reservar agora”, abre o login primeiro.