#!/usr/bin/env node
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * Monta conceitual/conceitual.js: os mesmos arquivos de js/ e css/ da página do Projeto Conceitual, num pacote só, para as
 * seções rodarem DENTRO da página do Gestão (sem página embutida). Rodar sempre que mudar algo em conceitual/:
 *     node conceitual/montar.js            monta
 *     node conceitual/montar.js --conferir só confere se está em dia (usado nos testes)
 */
'use strict';
const fs = require('fs'), path = require('path');
const ler = (a) => fs.readFileSync(path.join(__dirname, a), 'utf8');
const html = ler('index.html');

// ------------------------------------------------------------ código: na ordem da página
const arquivos = [...html.matchAll(/<script src="(js\/[\w-]+\.js)/g)].map((m) => m[1]);
const nomes = new Map(); // nome → pode ser trocado?
const partes = arquivos.map((a) => {
  const t = ler(a);
  for (const l of t.split('\n')) {
    const m = l.match(/^(?:(?:async )?(function)\*? |(const|let|var|class) )([A-Za-z_$][\w$]*)/);
    if (m && !(m[2] === 'const' && nomes.has(m[3]))) nomes.set(m[3], m[1] === 'function' || m[2] === 'let' || m[2] === 'var');
  }
  return `// ==== ${a}\n${t}`;
});
const saidas = [...nomes].map(([n, troca]) => `get ${n}(){return ${n};}${troca ? `,set ${n}(v){${n}=v;}` : ''}`).join(',\n');

// ------------------------------------------------------------ estilos: a página vira <gp-corpo>; a largura é a da seção, não a da tela
function regras(css) { // separa em [seletor, corpo]
  const out = []; let i = 0;
  while (i < css.length) {
    const a = css.indexOf('{', i); if (a < 0) break;
    let n = 1, j = a + 1; while (n && j < css.length) { if (css[j] === '{') n++; else if (css[j] === '}') n--; j++; }
    out.push([css.slice(i, a).trim(), css.slice(a + 1, j - 1)]); i = j;
  }
  return out;
}
const seletor = (s) => s.replace(/:root/g, ':host').replace(/(^|[\s,>+~])html(?=[\s,.:[]|$)/g, '$1gp-janela').replace(/(^|[\s,>+~])body(?=[\s,.:[>]|$)/g, '$1gp-corpo');
const larguras = new Set();
function converter(css, pre = '') {
  return regras(css).map(([s, c]) => {
    if (s.startsWith('@media')) {
      if (/print/.test(s)) return ''; // a impressão usa os estilos originais (folha à parte)
      const m = s.match(/^@media\s*\(max-width:\s*(\d+)px\)$/);
      if (m) { larguras.add(+m[1]); return converter(c, `:where(.ate-${m[1]}) `); }
      return `${s}{${converter(c, pre)}}`;
    }
    if (s.startsWith('@')) return `${s}{${c}}`;
    return `${s.split(/,(?![^(]*\))/).map((x) => pre + seletor(x.trim())).join(',')}{${c.trim()}}`;
  }).join('\n');
}
const css = converter(ler('css/style.css').replace(/\/\*[\s\S]*?\*\//g, ''));

// ------------------------------------------------------------ corpo da página, sem rodapé, logos e scripts (não aparecem na seção)
const corpo = html.match(/<body>([\s\S]*)<\/body>/)[1].replace(/<script[\s\S]*?<\/script>/g, '').replace(/<footer[\s\S]*?<\/footer>/g, '').replace(/<img [^>]*>/g, '')
  .replace(/<!--[\s\S]*?-->/g, '').replace(/\n\s+/g, '\n').trim();

const pacote = `/* © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE). */
/* GERADO por conceitual/montar.js a partir de conceitual/js e conceitual/css: não editar aqui. */
window.Conceitual = {
css: ${JSON.stringify(css)},
corpo: ${JSON.stringify(corpo)},
larguras: ${JSON.stringify([...larguras].sort((a, b) => a - b))},
/** Uma seção do sistema: o ambiente (janela, documento, endereço, armazenamento) vem de assets/js/conceitual-secao.js. */
abrir(AMBIENTE_) {
'use strict';
const { window, document, location, history, localStorage, PC_BASE } = AMBIENTE_;
${partes.join('\n')}
return {
${saidas}
};
}
};
`;
const destino = path.join(__dirname, 'conceitual.js');
if (process.argv.includes('--conferir')) {
  const emDia = fs.existsSync(destino) && fs.readFileSync(destino, 'utf8') === pacote;
  console.log(emDia ? 'conceitual.js em dia' : 'conceitual.js DESATUALIZADO: rode node conceitual/montar.js');
  process.exit(emDia ? 0 : 1);
}
fs.writeFileSync(destino, pacote);
console.log(`conceitual.js: ${arquivos.length} arquivos, ${nomes.size} nomes, ${Math.round(pacote.length / 1024)} KB`);
