/* © 2026 Marlon Soares Sigales e Ádamo de Sousa Araújo. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização dos autores (ver LICENSE). */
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
  const ICONES = {"download":"<path d=\"M12 15V3\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><path d=\"m7 10 5 5 5-5\" />","cloud":"<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9\" />","file-text":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /><path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /><path d=\"M10 9H8\" /><path d=\"M16 13H8\" /><path d=\"M16 17H8\" />","triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /><path d=\"M12 9v4\" /><path d=\"M12 17h.01\" />","upload":"<path d=\"M12 3v12\" /><path d=\"m17 8-5-5-5 5\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /><path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />","lock-open":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /><path d=\"M7 11V7a5 5 0 0 1 9.9-1\" />","save":"<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" /><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" /><path d=\"M7 3v4a1 1 0 0 0 1 1h7\" />","external-link":"<path d=\"M15 3h6v6\" /><path d=\"M10 14 21 3\" /><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /><path d=\"m15 5 4 4\" />","inbox":"<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\" /><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11\" />","search":"<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />","chart-column":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /><path d=\"M18 17V9\" /><path d=\"M13 17V5\" /><path d=\"M8 17v-3\" />","calendar":"<path d=\"M8 2v3\" /><path d=\"M16 2v3\" /><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /><path d=\"M3 9h18\" />","notebook-pen":"<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" /><path d=\"M2 6h4\" /><path d=\"M2 10h4\" /><path d=\"M2 14h4\" /><path d=\"M2 18h4\" /><path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />","user":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /><circle cx=\"12\" cy=\"7\" r=\"4\" />","book":"<path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\" />","refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /><path d=\"M21 3v5h-5\" /><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /><path d=\"M8 16H3v5\" />","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />","hourglass":"<path d=\"M5 22h14\" /><path d=\"M5 2h14\" /><path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\" /><path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\" />","file":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /><path d=\"M14 2v5a1 1 0 0 0 1 1h5\" />","key-round":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\" /><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />","dices":"<rect width=\"12\" height=\"12\" x=\"2\" y=\"10\" rx=\"2\" ry=\"2\" /><path d=\"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6\" /><path d=\"M6 18h.01\" /><path d=\"M10 14h.01\" /><path d=\"M15 6h.01\" /><path d=\"M18 9h.01\" />","check":"<path d=\"M20 6 9 17l-5-5\" />"};
  const MAPA = {"⬇":"download","☁":"cloud","📄":"file-text","⚠":"triangle-alert","⬆":"upload","🔒":"lock","🔓":"lock-open","💾":"save","↗":"external-link","✏":"pencil","📥":"inbox","🔎":"search","📊":"chart-column","📅":"calendar","📝":"notebook-pen","👤":"user","📘":"book","🔄":"refresh-cw","🏠":"house","⏳":"hourglass","🗋":"file","🔑":"key-round","🎲":"dices","✔":"check"};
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
