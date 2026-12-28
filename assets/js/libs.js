/* Copyright (c) 2026 Marlon Sigales. Todos os direitos reservados. Copiar, reproduzir ou alterar este código exige autorização do autor (ver LICENSE). */
/**
 * Bibliotecas pesadas (PDF, exemplo e MEGA) fora da abertura: cada uma entra quando é usada (await Libs.usar('pdf')) ou, sem pressa,
 * alguns segundos depois de a tela abrir — assim o sistema continua servindo se a internet cair no meio do uso. Quem ligou a
 * economia de dados no navegador só baixa quando usar.
 */
const Libs = (function () {
  'use strict';
  const VERSAO = ((document.currentScript && document.currentScript.src.match(/\?v=\w+/)) || [''])[0];
  const ARQ = {
    pdf: ['lib/pdfmake.min.js', 'lib/vfs_fonts.js', 'assets/js/templates.js'],
    exemplo: ['assets/js/exemplo.js'],
    mega: ['lib/megajs.min.js'],
    conceitual: ['conceitual/conceitual.js'],
  };
  const prontas = {};
  const script = (src) => new Promise((ok, falha) => {
    const s = document.createElement('script');
    s.src = src + VERSAO; s.onload = ok;
    s.onerror = () => { s.remove(); falha(new Error(`não consegui carregar ${src} (sem internet?). Tente de novo.`)); };
    document.head.appendChild(s);
  });
  function usar(nome) {
    if (!prontas[nome]) {
      prontas[nome] = (async () => { for (const a of ARQ[nome]) await script(a); })();
      prontas[nome].catch(() => { delete prontas[nome]; }); // falhou: a próxima tentativa baixa de novo
    }
    return prontas[nome];
  }
  window.addEventListener('load', () => {
    if (navigator.connection && navigator.connection.saveData) return;
    setTimeout(async () => { for (const n of ['conceitual', 'pdf', 'mega', 'exemplo']) { try { await usar(n); } catch (e) { return; } } }, 4000);
  });
  return { usar };
})();
