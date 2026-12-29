/* ============================================================
   HÉLLICA CRISTINA — Versão moderna — trabalhador
   Arquivo de scripts: menu, animações ao rolar, acordeões e
   formulário que monta a mensagem do WhatsApp.
   ============================================================ */

/* ==========================================================
         JAVASCRIPT — interações da página
         ========================================================== */
      (function () {
        "use strict";

        var WHATSAPP = "5563992371552";

        /* ---------- 1. Sombra do cabeçalho ao rolar ---------- */
        var cabecalho = document.getElementById("cabecalho");
        function aoRolar() {
          cabecalho.classList.toggle("com-sombra", window.scrollY > 8);
        }
        window.addEventListener("scroll", aoRolar, { passive: true });
        aoRolar();

        /* ---------- 2. Menu mobile ---------- */
        var btnMenu = document.getElementById("btn-menu");
        var nav = document.getElementById("nav");
        btnMenu.addEventListener("click", function () {
          var aberta = nav.classList.toggle("aberta");
          btnMenu.setAttribute("aria-expanded", aberta ? "true" : "false");
          btnMenu.textContent = aberta ? "Fechar" : "Menu";
        });
        nav.addEventListener("click", function (evento) {
          if (evento.target.closest("a")) {
            nav.classList.remove("aberta");
            btnMenu.setAttribute("aria-expanded", "false");
            btnMenu.textContent = "Menu";
          }
        });

        /* ---------- 3. Situações: preenche o tema e desce ao contato ---------- */
        var campoTema = document.getElementById("campo-tema");
        var campoNome = document.getElementById("campo-nome");
        document.querySelectorAll(".situacao[data-tema]").forEach(function (cartao) {
          cartao.addEventListener("click", function () {
            campoTema.value = cartao.getAttribute("data-tema");
            document.getElementById("contato").scrollIntoView({ behavior: "smooth" });
            window.setTimeout(function () { campoNome.focus({ preventScroll: true }); }, 650);
          });
        });

        /* ---------- 4. Formulário: monta a mensagem do WhatsApp ---------- */
        var formulario = document.getElementById("form-contato");
        formulario.addEventListener("submit", function (evento) {
          evento.preventDefault();
          var nome = document.getElementById("campo-nome").value.trim();
          var tema = campoTema.value;
          var mensagem = document.getElementById("campo-mensagem").value.trim();
          var texto =
            "Olá, Dra. Héllica! Meu nome é " + nome + ".\n" +
            "Assunto: " + tema + ".\n" +
            "Resumo do meu caso: " + mensagem;
          window.open(
            "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto),
            "_blank",
            "noopener"
          );
        });

        /* ---------- 5. Acordeões: fecha os demais ao abrir um ---------- */
        function acordeaoExclusivo(seletor) {
          var itens = document.querySelectorAll(seletor);
          itens.forEach(function (item) {
            item.addEventListener("toggle", function () {
              if (!item.open) return;
              itens.forEach(function (outro) {
                if (outro !== item) outro.open = false;
              });
            });
          });
        }
        acordeaoExclusivo(".area");
        acordeaoExclusivo(".faq details");

        /* ---------- 6. Animação discreta ao rolar ---------- */
        var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var revelar = document.querySelectorAll(".revelar, .situacao, .faq details");
        revelar.forEach(function (el) { el.classList.add("revelar"); });
        function mostrar(el) {
          el.classList.remove("pre");
          window.setTimeout(function () {
            el.classList.remove("revelar");
            el.style.transitionDelay = "";
          }, 900);
        }
        if (!reduzMovimento && "IntersectionObserver" in window) {
          var observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
              if (entrada.isIntersecting) {
                mostrar(entrada.target);
                observador.unobserve(entrada.target);
              }
            });
          }, { threshold: 0.04, rootMargin: "0px 0px 10% 0px" });
          revelar.forEach(function (el, i) {
            /* Só esconde o que está fora da tela: sem JS ou já visível, nada some. */
            if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
              el.classList.add("pre");
              if (el.classList.contains("situacao") || el.classList.contains("passo") || el.classList.contains("diferencial")) {
                el.style.transitionDelay = (i % 3) * 70 + "ms";
              }
              observador.observe(el);
            } else {
              el.classList.remove("revelar");
            }
          });
          window.addEventListener("beforeprint", function () {
            revelar.forEach(mostrar);
          });
          /* Salto por âncora ou card: mostra tudo já, sem tela em branco no caminho. */
          document.querySelectorAll('a[href^="#"], .situacao').forEach(function (el) {
            el.addEventListener("click", function () { revelar.forEach(mostrar); });
          });
        } else {
          revelar.forEach(function (el) { el.classList.remove("revelar"); });
        }

        /* ---------- 7. Item ativo na navegação conforme a seção ---------- */
        if ("IntersectionObserver" in window) {
          var linksNav = {};
          nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
            linksNav[link.getAttribute("href").slice(1)] = link;
          });
          var observadorNav = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
              if (!entrada.isIntersecting) return;
              Object.keys(linksNav).forEach(function (id) {
                linksNav[id].classList.toggle("ativo", id === entrada.target.id);
              });
            });
          }, { rootMargin: "-38% 0px -55% 0px" });
          ["situacoes", "areas", "sobre", "como-funciona", "duvidas"].forEach(function (id) {
            var secao = document.getElementById(id);
            if (secao) observadorNav.observe(secao);
          });
        }
      })();
