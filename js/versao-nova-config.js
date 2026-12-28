/* © 2026 Marlon Soares Sigales e Ádamo de Sousa Araújo (ver LICENSE). O que a versão atualizada recolhe neste aplicativo. */
(() => {
  "use strict";
  VersaoNova.iniciar({
    id: "horarios", padrao: true, chave: ".link-central", chaveAntes: true, raiz: "#app .pagina:not([hidden])", tela: () => (location.hash.replace(/^#\/?/, "").split(/[/?]/)[0] || "inicio"),
    menu: { nav: "#sidebar-nav", links: ".sidebar-link", opcionais: [/#outros/, /#indicadores/, /#relatorios/] },
    telas: {
      inicio: { frase: "<b>Siga de 1 a 5 e clique em Aleatorizar na Grade.</b>", blocos: [/^Regras que/] }, config: { frase: "<b>Que semestre é, e em que dias e horários há aula?</b>", blocos: [/^Calendário acadêmico/, /^Eventos do curso/] }, cursos: { frase: "<b>De qual curso é esta grade?</b>" },
      professores: { frase: "<b>Quem dá aula, e quando não pode?</b>" }, salas: { frase: "<b>Quais salas e laboratórios podem ser usados?</b>" }, disciplinas: { frase: "<b>Quais disciplinas, com que professor e em que sala?</b>" }, grade: { frase: "<b>Clique em Aleatorizar e resolva os conflitos.</b>" }, pdf: { frase: "<b>O que você quer imprimir?</b>" }
    }
  });
})();
