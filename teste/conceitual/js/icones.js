/* © 2026 Marlon Soares Sigales. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE). */
/* Ícones: Lucide (https://lucide.dev), licença ISC — Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of
   Feather (MIT); all other copyright (c) for Lucide are held by Lucide Contributors 2022. Só os ícones usados neste app. */
/**
 * Ícones no lugar de emojis: tudo o que aparece na tela com um emoji do MAPA (textos fixos, botões que mudam de nome, avisos)
 * é trocado na hora pelo ícone SVG. Em atributos (title, aria-label, placeholder) e opções de <select> o emoji é só retirado.
 * Campos editáveis nunca são tocados. Para um símbolo novo, inclua-o no MAPA e o desenho em ICONES.
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  const ICONES = {"download":"<path d=\"M12 15V3\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><path d=\"m7 10 5 5 5-5\" />","cloud":"<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9\" />","triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /><path d=\"M12 9v4\" /><path d=\"M12 17h.01\" />","folder-open":"<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />","upload":"<path d=\"M12 3v12\" /><path d=\"m17 8-5-5-5 5\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /><path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />","settings":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />","play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />","clipboard-list":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /><path d=\"M12 11h4\" /><path d=\"M12 16h4\" /><path d=\"M8 11h.01\" /><path d=\"M8 16h.01\" />","zap":"<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\" />","lightbulb":"<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\" /><path d=\"M9 18h6\" /><path d=\"M10 22h4\" />","library":"<path d=\"m16 6 4 14\" /><path d=\"M12 6v14\" /><path d=\"M8 8v12\" /><path d=\"M4 4v16\" />","star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />","image":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /><circle cx=\"9\" cy=\"9\" r=\"2\" /><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /><path d=\"m15 5 4 4\" />","pencil-line":"<path d=\"M13 21h8\" /><path d=\"m15 5 4 4\" /><path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" />","inbox":"<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\" /><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11\" />","wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\" />","bot":"<path d=\"M12 8V4H8\" /><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\" /><path d=\"M2 14h2\" /><path d=\"M20 14h2\" /><path d=\"M15 13v2\" /><path d=\"M9 13v2\" />","search":"<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />","camera":"<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /><circle cx=\"12\" cy=\"13\" r=\"3\" />","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /><path d=\"M20 2v4\" /><path d=\"M22 4h-4\" /><circle cx=\"4\" cy=\"20\" r=\"2\" />","printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\" /><path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\" /><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\" />","plus":"<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />","circle-help":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\" /><path d=\"M12 17h.01\" />","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />","puzzle":"<path d=\"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z\" />","plug":"<path d=\"M12 22v-5\" /><path d=\"M15 8V2\" /><path d=\"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z\" /><path d=\"M9 8V2\" />","sprout":"<path d=\"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3\" /><path d=\"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4\" /><path d=\"M5 21h14\" />","bike":"<path d=\"M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17\" /><circle cx=\"16\" cy=\"5\" r=\"1\" fill=\"currentColor\" /><circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\" /><circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\" />","laptop":"<path d=\"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z\" /><path d=\"M20.054 15.987H3.946\" />","link":"<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\" /><path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\" /><path d=\"m9 15 6-6\" />","recycle":"<path d=\"M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.79 1.79 0 0 1-.004-1.784L7.196 9.5\" /><path d=\"M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.78 1.78 0 0 0 0-1.775l-1.226-2.12\" /><path d=\"m14 16-3 3 3 3\" /><path d=\"M8.293 13.596 7.196 9.5 3.1 10.598\" /><path d=\"m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.78 1.78 0 0 1 1.546.888l3.943 6.843\" /><path d=\"m13.378 9.633 4.096 1.098 1.097-4.096\" />","archive":"<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" /><path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" /><path d=\"M10 12h4\" />","delete":"<path d=\"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z\" /><path d=\"m12 9 6 6\" /><path d=\"m18 9-6 6\" />","chevron-left":"<path d=\"m15 18-6-6 6-6\" />"};
  const MAPA = {"⬇":"download","☁":"cloud","⚠":"triangle-alert","📂":"folder-open","⬆":"upload","🔒":"lock","⚙":"settings","▶":"play","📋":"clipboard-list","⚡":"zap","💡":"lightbulb","📚":"library","★":"star","🖼":"image","✏":"pencil","✎":"pencil-line","📥":"inbox","⇪":"upload","⇩":"download","🛠":"wrench","🤖":"bot","🔎":"search","📷":"camera","✨":"sparkles","🖨":"printer","✚":"plus","❓":"circle-help","⌂":"house","🧩":"puzzle","🔌":"plug","🌱":"sprout","🚲":"bike","💻":"laptop","🔗":"link","♻":"recycle","🗄":"archive","⌫":"delete","◀":"chevron-left"};
  const COR = { '🟢': '#1f9d55', '❌': '#b3261e', '⛔': '#b3261e', '🚨': '#b3261e' };
  const RE = new RegExp('(' + Object.keys(MAPA).join('|') + ')\\uFE0F?', 'gu'), TEM = new RegExp(Object.keys(MAPA).join('|'), 'u');
  const SO = new RegExp('^\\s*(' + Object.keys(MAPA).join('|') + ')\\uFE0F?\\s*$', 'u'), NS = 'http://www.w3.org/2000/svg';
  const PULA = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CANVAS', 'CODE', 'PRE']);
  const svg = (nome, cor) => (ICONES[nome] ? `<svg class="ic" width="1em" height="1em" xmlns="${NS}" viewBox="0 0 24 24" fill="none" stroke="${cor || 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome]}</svg>` : '');
  const tira = (t) => t.replace(RE, '').replace(/^\s+/, '').replace(/\s{2,}/g, ' ');
  /** Desenhos em SVG: um <text> só com o emoji vira o ícone, no mesmo lugar e tamanho; no meio de um texto, sai. */
  function trocarNoDesenho(n, p) {
    const m = SO.exec(n.nodeValue);
    if (!m || p.nodeName !== 'text' || !p.parentNode) { n.nodeValue = tira(n.nodeValue); return; }
    const est = getComputedStyle(p), tam = parseFloat(est.fontSize) || 16, x = +p.getAttribute('x') || 0, y = +p.getAttribute('y') || 0;
    const anc = est.textAnchor === 'middle' ? tam / 2 : est.textAnchor === 'end' ? tam : 0;
    const s = document.createElementNS(NS, 'svg');
    [['class', 'ic-desenho ' + (p.getAttribute('class') || '')], ['x', x - anc], ['y', y - tam * 0.85], ['width', tam], ['height', tam], ['viewBox', '0 0 24 24'], ['fill', 'none'], ['stroke', COR[m[1]] || (est.fill && est.fill !== 'none' ? est.fill : '#085357')], ['stroke-width', 2], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round']].forEach(([a, v]) => s.setAttribute(a, v));
    if (p.id) s.id = p.id;
    s.innerHTML = ICONES[MAPA[m[1]]];
    let alvo = s; const tr = p.getAttribute('transform');
    if (tr) { alvo = document.createElementNS(NS, 'g'); alvo.setAttribute('transform', tr); alvo.appendChild(s); }
    p.parentNode.replaceChild(alvo, p);
  }
  function trocarTexto(n) {
    const t = n.nodeValue, p = n.parentNode;
    if (!t || !p || !TEM.test(t) || PULA.has(p.nodeName) || p.isContentEditable) return;
    if (p.nodeName === 'OPTION' || p.nodeName === 'TITLE') { n.nodeValue = tira(t); return; }
    if (p.namespaceURI === NS) { trocarNoDesenho(n, p); return; }
    const tpl = document.createElement('template');
    const est = /^\s*\S/.test(t) ? getComputedStyle(p) : null, vao = est && /flex/.test(est.display) && parseFloat(est.columnGap) > 0; // o próprio menu já dá o espaço
    tpl.innerHTML = t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])).replace(RE, (m, k) => svg(MAPA[k], COR[k])).replace(/<\/svg> (?=\S)/g, vao ? '</svg>' : '</svg><span class="ic-esp"> </span>');
    p.replaceChild(tpl.content, n);
  }
  function trocarAtributos(el) {
    ['title', 'aria-label', 'placeholder'].forEach((a) => { const v = el.getAttribute && el.getAttribute(a); if (v && TEM.test(v)) { const l = tira(v); if (l) el.setAttribute(a, l); } });
  }
  function trocar(raiz) {
    if (raiz.nodeType === 3) { trocarTexto(raiz); return; }
    if (raiz.nodeType !== 1 || PULA.has(raiz.nodeName)) return;
    trocarAtributos(raiz);
    raiz.querySelectorAll('[title],[aria-label],[placeholder]').forEach(trocarAtributos);
    if (!TEM.test(raiz.textContent)) return;
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT), lista = [];
    while (w.nextNode()) if (TEM.test(w.currentNode.nodeValue)) lista.push(w.currentNode);
    lista.forEach(trocarTexto);
  }
  function ligar() {
    const st = document.createElement('style');
    st.textContent = '.ic{width:1em;height:1em;vertical-align:-.14em;flex:none;display:inline-block}.ic-esp{white-space:pre;display:inline-block;width:.35em}';
    document.head.appendChild(st);
    trocar(document.body);
    if (TEM.test(document.title)) document.title = tira(document.title);
    new MutationObserver((ms) => ms.forEach((m) => {
      if (m.type === 'characterData') trocarTexto(m.target);
      else if (m.type === 'attributes') trocarAtributos(m.target);
      else m.addedNodes.forEach(trocar);
    })).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'aria-label', 'placeholder'] });
  }
  window.Icones = { svg: (n) => svg(n), trocar, tira };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ligar); else ligar();
})();
