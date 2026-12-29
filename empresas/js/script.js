/* ============================================================
   HÉLLICA CRISTINA — Advocacia trabalhista para empresas
   Scripts: menu, cabeçalho ao rolar, situações que preenchem
   o contato, formulário para o WhatsApp e entrada suave.
   O conteúdo da página funciona mesmo sem este arquivo.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Constantes de contato ---------- */
  var WHATSAPP = "5563992371552";

  /* ---------- Cabeçalho: fundo ao rolar a página ---------- */
  function iniciarCabecalho() {
    var header = document.getElementById("header");
    function aoRolar() {
      header.classList.toggle("scrolled", window.scrollY > 40);
    }
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();
  }

  /* ---------- Menu mobile: abrir, fechar e tecla Esc ---------- */
  function iniciarMenu() {
    var botao = document.getElementById("menuBtn");
    var nav = document.getElementById("nav");
    function fechar() {
      nav.classList.remove("open");
      botao.setAttribute("aria-expanded", "false");
    }
    botao.addEventListener("click", function () {
      var aberto = nav.classList.toggle("open");
      botao.setAttribute("aria-expanded", String(aberto));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", fechar);
    });
    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape" && nav.classList.contains("open")) {
        fechar();
        botao.focus();
      }
    });
  }

  /* ---------- Situações: selecionar preenche o assunto ---------- */
  function iniciarSituacoes() {
    var campoTema = document.getElementById("tema");
    var cartoes = document.querySelectorAll(".sit");
    cartoes.forEach(function (cartao) {
      cartao.addEventListener("click", function () {
        cartoes.forEach(function (outro) { outro.classList.remove("sel"); });
        cartao.classList.add("sel");
        campoTema.value = cartao.getAttribute("data-tema");
        document.getElementById("contato").scrollIntoView({ behavior: "smooth" });
        window.setTimeout(function () {
          document.getElementById("nome").focus({ preventScroll: true });
        }, 700);
      });
    });
  }

  /* ---------- Formulário: valida e monta a mensagem ---------- */
  function iniciarFormulario() {
    var form = document.getElementById("form");
    var nome = document.getElementById("nome");
    var erroNome = document.getElementById("nome-erro");

    /* Limpa o erro assim que a pessoa começa a corrigir */
    nome.addEventListener("input", function () {
      erroNome.hidden = true;
      nome.closest(".field").classList.remove("invalido");
      nome.removeAttribute("aria-invalid");
    });

    form.addEventListener("submit", function (evento) {
      evento.preventDefault();
      var valorNome = nome.value.trim();
      if (!valorNome) {
        erroNome.hidden = false;
        nome.closest(".field").classList.add("invalido");
        nome.setAttribute("aria-invalid", "true");
        nome.focus();
        return;
      }
      var empresa = document.getElementById("empresa").value.trim();
      var tema = document.getElementById("tema").value;
      var resumo = document.getElementById("mensagem").value.trim();
      var texto = "Olá, Dra. Héllica. Meu nome é " + valorNome +
        (empresa ? ", da empresa " + empresa : "") +
        ". Gostaria de uma consulta sobre: " + tema + "." +
        (resumo ? "\n\nResumo: " + resumo : "");
      window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
    });
  }

  /* ---------- Entrada suave das seções ao rolar ---------- */
  function iniciarReveal() {
    var itens = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      itens.forEach(function (item) { item.classList.add("in"); });
      return;
    }
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("in");
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });
    itens.forEach(function (item) { observador.observe(item); });
  }

  /* ---------- Ano atual no rodapé ---------- */
  function iniciarAno() {
    document.getElementById("ano").textContent = new Date().getFullYear();
  }

  /* ---------- Inicialização ---------- */
  iniciarCabecalho();
  iniciarMenu();
  iniciarSituacoes();
  iniciarFormulario();
  iniciarReveal();
  iniciarAno();
})();
