/* © 2026 Marlon Soares Sigales (ver LICENSE). O que a versão atualizada recolhe neste aplicativo. */
(() => {
  "use strict";
  VersaoNova.iniciar({
    id: "gestao", padrao: false, chave: ".lateral .link-central", chaveAntes: true, semGuia: true,
    menu: { nav: "#abas", links: "button[data-aba]:not([hidden])", rotulo: "Mais telas", opcionais: [/^(areas|pesquisa|ideias|qualidade|licoes)$/] }
  });
})();
