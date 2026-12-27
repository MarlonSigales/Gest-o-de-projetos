/* Copyright (c) 2026 Marlon Sigales. Todos os direitos reservados. Copiar, reproduzir ou alterar este código exige autorização do autor (ver LICENSE). */
/**
 * Projeto conceitual e preliminar DENTRO da página do Gestão (sem página embutida).
 *
 * Cada seção é o próprio sistema (conceitual/conceitual.js, montado por conceitual/montar.js) rodando com um ambiente só dela:
 * "janela", "documento" e "endereço" que valem apenas dentro da seção. Assim o código do sistema é o mesmo da página própria,
 * os estilos e os nomes não se misturam com os do Gestão, e não há página, arquivo nem estilo para recarregar a cada seção.
 *
 *   ConceitualSecao.criar({ pagina, parte, papeis, usuario, aoNavegar, aoSalvar, aoMedir, aoModal }) → { el, w, destruir, atualizar }
 *     el  elemento da seção; el.contentWindow = w (mesmo uso das páginas embutidas do QFD)
 *     w   a "janela" da seção: tudo o que o sistema define (PC, renderPagina, importarQFD…) e o que é do navegador
 */
const ConceitualSecao = (function () {
  'use strict';
  const PASTA = new URL('conceitual/', document.baseURI).href;
  const vivas = new Set(); // seções abertas (uma avisa as outras quando salva)
  const CSS_SECAO = `:host { all: initial; display: block; }
gp-janela { display: block; } gp-corpo { display: block; background: transparent !important; overflow: visible !important; font-family: "Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif !important; }
.topbar, .sidebar, .sidebar-toggle, .sidebar-fundo, #etapa-nav, .footer, #aviso, .card.comecar, .cartao-nuvem, .qfd-navegador, [data-acao="baixar-zip"], [data-acao="arm-salvar-completo"],
[data-acao="gestao-baixar"], .cartao-prelim, .titulo-num, #etapa-conclusao, .page-titulo h1 { display: none !important; }
.app-corpo { display: block !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; }
.app-conteudo { display: block !important; margin: 0 !important; padding: 0 !important; min-height: 0 !important; }
.main-content { display: flow-root; min-height: 0 !important; padding: 4px 2px 8px !important; margin: 0 !important; max-width: none !important; }
.etapa-cab, .pagina-cab { margin-top: 0 !important; }
::highlight(gp-busca) { background: #ffd54a; color: #000; }`;
  let folha = null;
  function estilos(raiz) {
    const texto = () => Conceitual.css + '\n' + CSS_SECAO;
    try {
      if (!folha) { folha = new CSSStyleSheet(); folha.replaceSync(texto()); }
      raiz.adoptedStyleSheets = [folha]; // uma folha só, já lida, para todas as seções
    } catch (e) { const s = document.createElement('style'); s.textContent = texto(); raiz.appendChild(s); }
  }
  /** Projeto sem as datas de modificação, para saber se algo mudou de fato. */
  const semData = (t) => String(t || '').replace(/"modificado":"[^"]*"/g, '');
  // com o botão do mouse (ou o dedo) apertado nada é redesenhado: um clique ou um arrasto não pode perder o alvo no meio
  let apertado = false, solta = 0;
  window.addEventListener('pointerdown', () => { clearTimeout(solta); apertado = true; }, true);
  ['pointerup', 'pointercancel', 'blur'].forEach((t) => window.addEventListener(t, () => { clearTimeout(solta); solta = setTimeout(() => { apertado = false; }, 60); }, true));
  const nativa = (f) => typeof f === 'function' && !f.prototype;

  function criar(o) {
    const el = document.createElement('div'), raiz = el.attachShadow({ mode: 'open' });
    estilos(raiz);
    const janela = document.createElement('gp-janela'), corpo = document.createElement('gp-corpo');
    corpo.setAttribute('spellcheck', 'true'); corpo.innerHTML = Conceitual.corpo; janela.appendChild(corpo); raiz.appendChild(janela);
    const principal = raiz.getElementById('app');
    // ao desenhar, o sistema põe o foco no conteúdo: aqui só quando a pessoa já está nesta seção
    const focar = principal.focus.bind(principal);
    principal.focus = (x) => { if (raiz.activeElement) focar(x); };

    // ---------------- documento, endereço e armazenamento da seção
    const doc = new Proxy(document, {
      get(alvo, n) {
        switch (n) {
          case 'body': return corpo;
          case 'head': return raiz;
          case 'documentElement': return janela;
          case 'readyState': return 'complete';
          case 'title': return 'Projeto Conceitual';
          case 'activeElement': return raiz.activeElement;
          case 'querySelector': case 'querySelectorAll': case 'getElementById': case 'elementFromPoint': case 'addEventListener': case 'removeEventListener': return raiz[n].bind(raiz);
          default: { const v = alvo[n]; return typeof v === 'function' ? v.bind(alvo) : v; }
        }
      },
      set() { return true; }, // o título da aba é o do Gestão
    });
    const lugar = {
      get hash() { return '#/' + o.pagina; },
      set hash(v) { const h = String(v).replace(/^#?\/?/, '').split('?')[0]; if (h && h !== o.pagina) setTimeout(() => { if (viva) o.aoNavegar(h); }, 0); },
      search: `?gp=1&papeis=${encodeURIComponent((o.papeis || []).join(','))}&usuario=${encodeURIComponent(o.usuario || '')}${o.parte ? '&parte=' + o.parte : ''}`,
      get href() { return PASTA + 'index.html' + this.search + this.hash; },
      origin: location.origin, pathname: new URL(PASTA).pathname + 'index.html',
    };
    const armazenamento = new Proxy(localStorage, {
      get(alvo, n) {
        if (n === 'setItem' || n === 'removeItem') return (k, v) => {
          const antes = k === 'pc_projeto' && n === 'setItem' ? semData(alvo.getItem(k)) : null;
          alvo[n](k, v);
          if (antes !== null && antes === semData(v)) return; // gravou o mesmo conteúdo (ao sair de um campo, por exemplo): nada mudou para as outras
          vivas.forEach((s) => { if (s !== secao) s.mudou(k); });
          if (o.aoSalvar) o.aoSalvar(k);
        };
        const v = alvo[n]; return typeof v === 'function' ? v.bind(alvo) : v;
      },
    });

    // ---------------- janela: primeiro o que é da seção, depois o que o sistema define, por fim o navegador
    let viva = true, sistema = {};
    const ouvintes = { storage: new Set(), hashchange: new Set() }, reais = [];
    const proprios = {
      document: doc, location: lugar, localStorage: armazenamento,
      scrollTo() { /* quem rola é a página do Gestão */ },
      print: () => imprimir(corpo),
      addEventListener(t, f, op) { if (ouvintes[t]) ouvintes[t].add(f); else { reais.push([t, f, op]); window.addEventListener(t, f, op); } },
      removeEventListener(t, f, op) { if (ouvintes[t]) ouvintes[t].delete(f); else window.removeEventListener(t, f, op); },
    };
    const w = new Proxy(window, {
      get(alvo, n) {
        if (n in proprios) return proprios[n];
        if (n in sistema) return sistema[n];
        const v = alvo[n]; return nativa(v) ? v.bind(alvo) : v;
      },
      set(alvo, n, v) { const d = Object.getOwnPropertyDescriptor(sistema, n); if (d && d.set) sistema[n] = v; else proprios[n] = v; return true; },
      has(alvo, n) { return n in proprios || n in sistema || n in alvo; },
    });
    proprios.window = proprios.self = w;
    Object.defineProperty(el, 'contentWindow', { value: w });

    // ---------------- mudanças feitas noutra seção: os dados entram já; a tela só é redesenhada quando está perto
    const secao = {
      el, w, raiz, corpo, velho: false, dadosVelhos: false,
      mudou(k) { if (k === 'pc_projeto') { this.velho = this.dadosVelhos = true; } else ouvintes.storage.forEach((f) => f({ key: k })); },
      /** Só os dados (para contas e exportação, sem redesenhar). */
      emDia() { if (this.dadosVelhos) { this.dadosVelhos = false; sistema.PC.carregar(); } return w; },
      /** Dados e tela. */
      atualizar() {
        if (!this.velho || apertado) return;
        const at = raiz.activeElement; if (at && at.matches('input:not([type=checkbox]):not([type=radio]), textarea, select')) return; // digitando aqui
        this.velho = this.dadosVelhos = false; ouvintes.storage.forEach((f) => f({ key: 'pc_projeto' }));
      },
      destruir() {
        viva = false; vivas.delete(secao); ro.disconnect(); mo.disconnect(); reais.forEach((r) => window.removeEventListener(...r));
        try { if (sistema.App && sistema.App.editor) sistema.App.editor.destruir(); } catch (e) { /* já fechado */ }
        if (modal) o.aoModal(false);
        el.remove();
      },
    };
    // quem mexe na seção sempre parte do que está salvo (só os dados; a tela é redesenhada em seguida pelo laço das seções)
    ['pointerdown', 'focusin', 'click', 'input', 'change', 'keydown'].forEach((t) => raiz.addEventListener(t, () => secao.emDia(), true));
    if (o.aoClicar) raiz.addEventListener('click', (ev) => { o.aoClicar(ev, lugar); }, true);

    // ---------------- altura e largura (as regras de tela estreita do sistema valem pela largura da seção)
    let largura = 0;
    const ro = new ResizeObserver(() => {
      const l = el.clientWidth; if (!l) return; // fora da fase atual: mantém a altura
      if (l !== largura) { largura = l; Conceitual.larguras.forEach((x) => janela.classList.toggle('ate-' + x, l <= x)); }
      o.aoMedir(Math.max(160, Math.ceil(principal.getBoundingClientRect().bottom - el.getBoundingClientRect().top) + 12));
    });
    ro.observe(principal); ro.observe(el);
    // janelas do sistema (esboço, perguntas, tour) cobrem a tela toda: a camada das seções sobe enquanto uma está aberta
    let modal = false;
    const mo = new MutationObserver(() => {
      const tem = [...corpo.children].some((x) => x.matches('.esb-fundo, .tour, [role="dialog"], [aria-modal="true"]'));
      if (tem !== modal) { modal = tem; o.aoModal(tem); }
    });
    mo.observe(corpo, { childList: true });

    vivas.add(secao);
    sistema = Conceitual.abrir({ window: w, document: doc, location: lugar, history: { replaceState() { /* o endereço é o do Gestão */ } }, localStorage: armazenamento, PC_BASE: PASTA });
    // redesenhar a seção não tira o cursor de quem está digitando nela
    const desenhar = sistema.renderPagina;
    sistema.renderPagina = function () {
      const at = raiz.activeElement, campo = at && at.dataset && at.dataset.campo && !at.closest('.dg-painel') ? at.dataset.campo : '';
      let sel = null; try { sel = campo ? [at.selectionStart, at.selectionEnd] : null; } catch (e) { /* campo sem cursor */ }
      const topo = at && at.scrollTop, r = desenhar.apply(this, arguments);
      if (campo && !raiz.activeElement?.dataset.campo) {
        const novo = principal.querySelector(`[data-campo="${CSS.escape(campo)}"]`);
        if (novo) { novo.focus({ preventScroll: true }); try { if (sel && sel[0] !== null) novo.setSelectionRange(sel[0], sel[1]); novo.scrollTop = topo; } catch (e) { /* campo sem cursor */ } }
      }
      return r;
    };
    // o que se digita ou clica aqui não chega aos atalhos e às ações do Gestão (depois de o sistema tratar)
    ['click', 'dblclick', 'input', 'change', 'keydown', 'keyup', 'keypress', 'paste', 'copy', 'cut', 'drop', 'dragover'].forEach((t) => el.addEventListener(t, (ev) => ev.stopPropagation()));
    return secao;
  }

  /** Imprime só a seção, com os estilos de impressão da página própria. */
  function imprimir(corpo) {
    const q = document.createElement('iframe'); q.style.cssText = 'position:fixed;width:0;height:0;border:0;right:0;bottom:0';
    document.body.appendChild(q);
    const d = q.contentDocument, base = d.createElement('base'), l = d.createElement('link'), s = d.createElement('style');
    base.href = PASTA; l.rel = 'stylesheet'; l.href = PASTA + 'css/style.css';
    s.textContent = CSS_SECAO.replace(/:host[^}]*}/, '').replace(/::highlight[^}]*}/, '');
    d.head.append(base, l, s);
    d.body.className = corpo.className; Object.assign(d.body.dataset, corpo.dataset);
    d.body.innerHTML = corpo.innerHTML;
    // o que foi digitado e ainda não está no HTML
    const de = corpo.querySelectorAll('input, textarea, select'), para = d.body.querySelectorAll('input, textarea, select');
    de.forEach((x, i) => { const y = para[i]; if (!y || x.type === 'file') return; if (x.type === 'checkbox' || x.type === 'radio') y.checked = x.checked; else y.value = x.value; if (y.tagName === 'TEXTAREA') y.textContent = x.value; });
    const imgs = [...d.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })));
    const css = new Promise((r) => { l.onload = l.onerror = r; setTimeout(r, 4000); });
    Promise.all([css, ...imgs]).then(() => { q.contentWindow.addEventListener('afterprint', () => setTimeout(() => q.remove(), 500)); q.contentWindow.focus(); q.contentWindow.print(); });
  }

  /** Procura um texto numa seção; devolve a posição na tela (topo) da ocorrência, já marcada, ou null. */
  function procurar(secao, termo) {
    const alvo = termo.toLowerCase(), tw = document.createTreeWalker(secao.raiz.getElementById('app'), NodeFilter.SHOW_TEXT);
    let n; while ((n = tw.nextNode())) {
      const i = n.data.toLowerCase().indexOf(alvo); if (i < 0 || !n.parentElement.getClientRects().length) continue;
      const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + termo.length);
      try { CSS.highlights.set('gp-busca', new Highlight(r)); setTimeout(() => CSS.highlights.delete('gp-busca'), 6000); } catch (e) { /* sem marca-texto */ }
      return r.getBoundingClientRect().top;
    }
    return null;
  }
  return { criar, procurar, vivas };
})();
