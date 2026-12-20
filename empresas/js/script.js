/* ============================================================
   HÉLLICA CRISTINA — Versão luxo — empresas/empregador
   Arquivo de scripts: menu, animações ao rolar, acordeões e
   formulário que monta a mensagem do WhatsApp.
   ============================================================ */

(function(){
  "use strict";
  var WA = "5563992371552";
  var frentes = [
    {num:"I", titulo:"Defesa em reclamações trabalhistas",
     texto:"A empresa foi citada ou recebeu notificação? A defesa começa pela análise completa do caso: documentos, prazos, provas e os pedidos feitos contra a empresa. A partir daí, define-se a estratégia — contestar, produzir provas, recorrer ou negociar — sempre com clareza sobre riscos e custos.",
     itens:["Análise da reclamação e dos prazos","Elaboração da defesa e das provas","Audiências e acompanhamento do processo","Recursos e fase de execução"]},
    {num:"II", titulo:"Prevenção e compliance trabalhista",
     texto:"A maioria dos passivos nasce de rotinas desorganizadas: jornada sem controle, funções acumuladas sem registro, verbas pagas por fora. A frente preventiva revisa a operação da empresa e ajusta o que gera risco, antes que vire processo.",
     itens:["Auditoria preventiva de rotinas e documentos","Revisão de jornada, horas extras e banco de horas","Políticas internas e regulamento da empresa","Adequação de práticas à legislação vigente"]},
    {num:"III", titulo:"Consultoria para RH e gestão",
     texto:"Um canal direto para as decisões do dia a dia: contratar, promover, advertir, demitir. A consultoria dá respaldo jurídico às escolhas da gestão e evita que decisões simples se transformem em passivo.",
     itens:["Orientação em admissões e desligamentos","Medidas disciplinares com segurança","Gestão de afastamentos e estabilidade","Suporte contínuo ao RH e à diretoria"]},
    {num:"IV", titulo:"Acordos e negociações",
     texto:"Nem todo conflito precisa virar processo — e nem todo processo precisa ir até o fim. Negociar bem, no momento certo, costuma custar menos do que litigar por anos. A condução da negociação protege a empresa e encerra o assunto com segurança jurídica.",
     itens:["Acordos extrajudiciais homologados","Negociação em processos em andamento","Rescisões negociadas (art. 484-A da CLT)","Estratégia de valores e condições"]},
    {num:"V", titulo:"Contratos e documentos internos",
     texto:"Contrato de trabalho genérico, copiado da internet, raramente protege a empresa. Documentos bem desenhados — para a função, o setor e a realidade da operação — são a primeira linha de defesa do empregador.",
     itens:["Contratos de trabalho sob medida","Contratos com prestadores e terceirizados","Termos de confidencialidade e não concorrência","Aditivos, políticas e comunicados internos"]},
    {num:"VI", titulo:"Treinamento de lideranças",
     texto:"Gerentes e supervisores são a voz da empresa no dia a dia — e muitas reclamações nascem de uma conversa mal conduzida. Treinar lideranças em boas práticas trabalhistas reduz conflitos e fortalece a cultura da empresa.",
     itens:["Boas práticas na gestão de pessoas","Prevenção de assédio e discriminação","Como conduzir advertências e feedbacks","Conduta em desligamentos delicados"]}
  ];
  var situacoes = [
    {tema:"Recebi uma notificação ou citação trabalhista", titulo:"Chegou uma citação", texto:"A empresa foi notificada de uma reclamação e o prazo já está correndo."},
    {tema:"Ex-funcionário ameaça processar a empresa", titulo:"Ameaça de processo", texto:"Um ex-colaborador sinalizou que vai buscar a Justiça do Trabalho."},
    {tema:"Quero organizar a empresa para evitar processos", titulo:"Casa desorganizada", texto:"Jornada, contratos e rotinas de RH precisam de revisão preventiva."},
    {tema:"Demissão delicada ou funcionário com estabilidade", titulo:"Demissão delicada", texto:"Desligamento que exige cuidado: estabilidade, afastamento ou conflito."},
    {tema:"Quero negociar um acordo trabalhista", titulo:"Acordo em vista", texto:"Encerrar um conflito negociando, com segurança e custo previsível."},
    {tema:"Terceirização ou contratação de prestadores", titulo:"Terceiros e PJ", texto:"Contratar prestadores e empresas sem criar vínculo ou passivo oculto."}
  ];
  var faqs = [
    {q:"Recebi uma citação trabalhista. Qual é o primeiro passo?",
     a:"Não ignore o prazo. Reúna a notificação, o contrato do ex-funcionário, registros de ponto, holerites e o termo de rescisão, e procure orientação de imediato. A defesa é construída a partir desses documentos, e o tempo de análise faz diferença na estratégia."},
    {q:"Vale a pena fazer acordo ou é melhor defender até o fim?",
     a:"Depende do caso: dos pedidos feitos, das provas disponíveis, do custo do processo ao longo dos anos e do impacto na operação. Na consulta, esses cenários são apresentados com números e riscos, para a decisão ser da empresa — informada, não no escuro."},
    {q:"Minha empresa é pequena. Preciso mesmo de consultoria trabalhista?",
     a:"Empresas menores costumam ser as mais expostas, porque acumulam funções e nem sempre têm RH estruturado. Uma revisão preventiva das rotinas costuma custar uma fração de um único processo — e evita que o problema aconteça."},
    {q:"Como funciona o atendimento on-line?",
     a:"As consultas acontecem por vídeo ou WhatsApp, e os documentos são enviados digitalmente. O acompanhamento de processos e da consultoria é feito à distância, com comunicação direta com a advogada, sem intermediários."},
    {q:"As informações da minha empresa ficam em sigilo?",
     a:"Sim. O sigilo profissional é garantido pelo Estatuto da Advocacia (Lei nº 8.906/94) e cobre tudo o que for compartilhado na consulta, mesmo que a empresa não siga com a contratação."},
    {q:"Você atende empresas de quais cidades?",
     a:"O escritório é on-line, o que permite atender empresas em todo o Brasil. A advogada é inscrita na OAB/TO sob o nº 10.784."}
  ];

  var fl = document.getElementById("frentesList");
  frentes.forEach(function(f, i){
    var div = document.createElement("div");
    div.className = "frente reveal";
    div.innerHTML =
      '<button class="frente-head" aria-expanded="false">' +
        '<span class="num">' + f.num + '.</span>' +
        '<h3>' + f.titulo + '</h3>' +
        '<span class="plus" aria-hidden="true">+</span>' +
      '</button>' +
      '<div class="frente-body"><div class="frente-body-in">' +
        '<p>' + f.texto + '</p>' +
        '<ul>' + f.itens.map(function(x){ return "<li>" + x + "</li>"; }).join("") + '</ul>' +
      '</div></div>';
    fl.appendChild(div);
    var head = div.querySelector(".frente-head"), body = div.querySelector(".frente-body");
    head.addEventListener("click", function(){
      var open = div.classList.toggle("open");
      head.setAttribute("aria-expanded", open);
      body.style.maxHeight = open ? body.scrollHeight + "px" : "0px";
    });
    if (i === 0) { div.classList.add("open"); head.setAttribute("aria-expanded","true"); requestAnimationFrame(function(){ body.style.maxHeight = body.scrollHeight + "px"; }); }
  });

  var temaSel = document.getElementById("tema");
  situacoes.forEach(function(s){
    var o = document.createElement("option"); o.value = s.tema; o.textContent = s.tema; temaSel.appendChild(o);
  });
  var outro = document.createElement("option"); outro.value = "Outro assunto trabalhista da empresa"; outro.textContent = "Outro assunto"; temaSel.appendChild(outro);

  var grid = document.getElementById("sitGrid");
  situacoes.forEach(function(s, i){
    var b = document.createElement("button");
    b.type = "button"; b.className = "sit";
    b.innerHTML = '<span class="n">Nº ' + (i+1) + '</span><h3>' + s.titulo + '</h3><p>' + s.texto + '</p><span class="go">Selecionar e falar →</span>';
    b.addEventListener("click", function(){
      grid.querySelectorAll(".sit").forEach(function(x){ x.classList.remove("sel"); });
      b.classList.add("sel");
      temaSel.value = s.tema;
      document.getElementById("contato").scrollIntoView({behavior:"smooth"});
      setTimeout(function(){ document.getElementById("nome").focus({preventScroll:true}); }, 700);
    });
    grid.appendChild(b);
  });

  var faqList = document.getElementById("faqList");
  faqs.forEach(function(f){
    var div = document.createElement("div");
    div.className = "faq-item";
    div.innerHTML = '<button class="faq-q" aria-expanded="false"><span>' + f.q + '</span><span class="plus" aria-hidden="true">+</span></button>' +
      '<div class="faq-a"><p>' + f.a + '</p></div>';
    faqList.appendChild(div);
    var q = div.querySelector(".faq-q"), a = div.querySelector(".faq-a");
    q.addEventListener("click", function(){
      var open = div.classList.toggle("open");
      q.setAttribute("aria-expanded", open);
      a.style.maxHeight = open ? a.scrollHeight + "px" : "0px";
    });
  });

  document.getElementById("form").addEventListener("submit", function(e){
    e.preventDefault();
    var nome = document.getElementById("nome").value.trim();
    var empresa = document.getElementById("empresa").value.trim();
    var tema = temaSel.value;
    var msg = document.getElementById("mensagem").value.trim();
    var texto = "Olá, Dra. Héllica. Meu nome é " + nome +
      (empresa ? ", da empresa " + empresa : "") +
      ". Gostaria de uma consulta sobre: " + tema + "." +
      (msg ? "\n\nResumo: " + msg : "");
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(texto), "_blank");
  });

  var header = document.getElementById("header");
  addEventListener("scroll", function(){ header.classList.toggle("scrolled", scrollY > 40); }, {passive:true});
  var menuBtn = document.getElementById("menuBtn"), nav = document.getElementById("nav");
  menuBtn.addEventListener("click", function(){
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", function(){ nav.classList.remove("open"); }); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(en){ if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, {threshold:.12});
    document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in"); });
  }

  document.getElementById("ano").textContent = new Date().getFullYear();
})();
