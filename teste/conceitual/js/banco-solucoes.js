/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * BANCO DE SOLUÇÕES DO PROJETO: as patentes e os artigos do estado da técnica (aba Pesquisa do Gestão → QFD → aqui, em
 * p.referencias) viram princípios de solução das funções elementares.
 *
 * 1. Automático: ao abrir Princípios de solução, cada documento ainda não usado é comparado com cada função elementar pelas
 *    palavras importantes em comum (título e resumo × nome da função e da função-mãe). Palavras do próprio projeto (nome,
 *    função global) e palavras que aparecem em muitos documentos pesam pouco; exige 2 palavras em comum. Os escolhidos
 *    entram como sugestão (selo PATENTE ou ARTIGO), depois dos da equipe. O que for apagado não volta (p.refsPrincipios).
 *    Só com o título dá para achar a patente certa, não o princípio exato: o nome do princípio fica sendo o título.
 * 2. Pedido para a IA ler os documentos do banco (links) e devolver os princípios no formato que "Importar a resposta" lê.
 */

'use strict';

const BANCO_TIPOS = { patente: 'patente', artigo: 'artigo' };
const BANCO_PARADAS = new Set(('para com sem uma umas uns dos das pelo pela pelos pelas como sobre entre with from that this into their the and ' +
    'method metodo methods system sistema sistemas device dispositivo apparatus aparelho processo process equipamento equipment using usando ' +
    'kind tipo procedimiento maquina machine tecnica means meio meios versao version internacional por del los las una uno forma modo parte area ' +
    'mais menos outro outra cada todo toda seus suas sendo onde quando ainda').split(' '));

function bancoPalavras(t) {
    return new Set(semAcento(String(t || '')).split(/[^a-z0-9]+/).filter(w => w.length >= 4 && !BANCO_PARADAS.has(w)).map(w => w.slice(0, 5)));
}
/** Princípios de solução escritos no documento (texto, um por linha, ou lista). */
const bancoPrincipiosDoc = d => (Array.isArray(d.principios) ? d.principios : String(d.principios || '').split('\n')).map(x => String(x || '').replace(/^[-•*]\s*/, '').trim()).filter(Boolean);
/** Patentes e artigos do estado da técnica; o mesmo documento vindo do QFD e do Gestão vira um só (fica o resumo mais completo e todos os princípios). */
function bancoDocumentos(p) {
    const porChave = new Map();
    (p.referencias || []).filter(r => BANCO_TIPOS[r.tipo] && String(r.titulo || r.identificacao || '').trim()).forEach(r => {
        const k = semAcento(String(r.identificacao || r.titulo)).replace(/[^a-z0-9]/g, '');
        const ja = porChave.get(k);
        if (!ja) { porChave.set(k, Object.assign({}, r, { principios: bancoPrincipiosDoc(r) })); return; }
        if (String(r.resumo || '').length > String(ja.resumo || '').length) ja.resumo = r.resumo;
        if (!ja.link && r.link) ja.link = r.link;
        bancoPrincipiosDoc(r).forEach(x => { if (!ja.principios.some(y => semAcento(y) === semAcento(x))) ja.principios.push(x); });
    });
    return [...porChave.values()];
}
const bancoChave = r => r.idQFD || r.identificacao || semAcento(r.titulo || '').slice(0, 80);
/** Nome provisório quando o documento ainda não tem princípios: a parte em português do título, entre parênteses, quando houver. */
function bancoNome(r) {
    const t = String(r.titulo || r.identificacao || '').trim();
    const m = t.match(/\(([^()]{12,})\)?\s*$/) || t.match(/\(([^()]{12,})/);
    return (m && /[ãçéêíóõú]|\b(de|com|para|e)\b/i.test(m[1]) ? m[1].replace(/\)$/, '') : t).slice(0, 120);
}

/**
 * Acrescenta às funções elementares os princípios do banco que combinam com elas. Cada princípio escrito no documento
 * (aba Pesquisa do Gestão, ou resposta da IA) é comparado com a função; documento sem princípios entra pelo título, como
 * provisório, e é trocado pelos princípios quando eles forem escritos. Devolve { principios, funcoes, documentos }.
 */
function principiosDoBanco(p, est) {
    const docs = bancoDocumentos(p), folhas = funcoesFolha(est);
    const r = { principios: 0, funcoes: 0, documentos: docs.length, trocados: 0 };
    if (!docs.length || !folhas.length) return r;
    p.refsPrincipios = p.refsPrincipios || {};
    const contexto = bancoPalavras(`${p.projeto.nome || ''} ${p.funcaoGlobal.nome || ''}`);
    const tira = s => { contexto.forEach(w => s.delete(w)); return s; };
    // unidades: (documento, princípio); sem princípios, o próprio documento (provisório)
    const U = [];
    docs.forEach(d => {
        const base = tira(bancoPalavras(`${d.titulo} ${d.resumo || ''}`));
        if (d.principios.length) d.principios.forEach(pr => U.push({ d, nome: pr.slice(0, 120), chave: bancoChave(d) + '#' + semAcento(pr).slice(0, 60), forte: tira(bancoPalavras(pr)), base }));
        else U.push({ d, nome: bancoNome(d), chave: bancoChave(d), forte: new Set(), base, provisorio: true });
    });
    const df = {};
    docs.forEach(d => tira(bancoPalavras(`${d.titulo} ${d.resumo || ''} ${d.principios.join(' ')}`)).forEach(w => { df[w] = (df[w] || 0) + 1; }));
    const peso = w => Math.log(1 + docs.length / (df[w] || 1));
    // documento que ganhou princípios: o provisório (título), se ninguém mexeu nele, sai
    const comPr = new Map(docs.filter(d => d.principios.length).map(d => [bancoChave(d), d]));
    Object.entries(p.principios || {}).forEach(([fid, l]) => {
        for (let i = l.length - 1; i >= 0; i--) {
            const x = l[i];
            if (!BANCO_TIPOS[x.origem] || !x.sugerido) continue;
            // versões anteriores não guardavam bancoChave: o documento é reconhecido pelo número no início da fonte
            const chave = x.bancoChave || [...comPr.keys()].find(k => comPr.get(k).identificacao && String(x.fonte || '').startsWith(comPr.get(k).identificacao));
            if (!chave || !comPr.has(chave) || x.nome !== bancoNome(comPr.get(chave))) continue;
            l.splice(i, 1); r.trocados++;
            if (p.refsPrincipios[fid]) p.refsPrincipios[fid] = p.refsPrincipios[fid].filter(k => k !== chave);
        }
    });
    // notas de cada (função, princípio): o princípio precisa ter palavra própria em comum com a função (não só o resumo)
    const notas = new Map(); // função → [{u, nota}]
    const porUnidade = new Map(); // chave da unidade → [{fid, nota}]
    folhas.forEach(f => {
        const mae = f.pai ? est.nos.find(n => n.id === f.pai) : null;
        const fp = {};
        bancoPalavras(f.nome).forEach(w => { if (!contexto.has(w)) fp[w] = 1; });
        if (mae && !mae.global) bancoPalavras(mae.nome).forEach(w => { if (!contexto.has(w) && !(w in fp)) fp[w] = 0.5; });
        const usados = new Set(p.refsPrincipios[f.id] || []);
        const l = []; // candidatos ainda não usados nesta função
        U.forEach(u => {
            const com = Object.keys(fp).filter(w => u.forte.has(w) || u.base.has(w));
            const proprias = com.filter(w => u.forte.has(w)).length;
            if (com.length < 2 || (!u.provisorio && !proprias)) return;
            const nota = com.reduce((t, w) => t + fp[w] * peso(w) * (u.forte.has(w) ? 1.5 : 1), 0);
            if (nota < 3) return;
            if (!usados.has(u.chave)) l.push({ u, nota }); // a nota conta para a disputa entre funções mesmo se já foi usado aqui
            if (!porUnidade.has(u.chave)) porUnidade.set(u.chave, []);
            porUnidade.get(u.chave).push({ fid: f.id, nota });
        });
        notas.set(f.id, l);
    });
    // cada princípio vai só para as funções em que ele mais combina (até 2, e perto da melhor nota)
    const aceita = (fid, u, nota) => {
        const l = porUnidade.get(u.chave).slice().sort((a, b) => b.nota - a.nota);
        const i = l.findIndex(x => x.fid === fid);
        return i >= 0 && i < 2 && nota >= l[0].nota * 0.7;
    };
    folhas.forEach(f => {
        const l = principiosDe(p, f.id), usados = new Set(p.refsPrincipios[f.id] || []);
        let vaga = 4 - l.filter(x => BANCO_TIPOS[x.origem]).length; // até 4 do banco por função
        let n = 0;
        notas.get(f.id).filter(x => aceita(f.id, x.u, x.nota)).sort((a, b) => b.nota - a.nota).forEach(({ u }) => {
            if (vaga <= 0) return;
            usados.add(u.chave); // conta como usado mesmo se já existir com o mesmo nome (não volta depois de apagado)
            if (l.some(x => semAcento(x.nome) === semAcento(u.nome))) return;
            const d = u.d, tipo = BANCO_TIPOS[d.tipo], rot = `${tipo === 'patente' ? 'Patente' : 'Artigo'} ${d.identificacao || ''}`.trim();
            l.push({ id: uid('pr'), nome: u.nome,
                descricao: u.provisorio ? `${rot}: ${d.titulo || ''}.${d.resumo ? ' ' + d.resumo : ''} Ainda sem princípios escritos: confira no documento e reescreva o nome.` : `${rot} — ${d.titulo || ''}.${d.resumo ? ' ' + d.resumo : ''}`,
                imagem: null, metodo: tipo === 'patente' ? 'Estudo sistemático de sistemas técnicos' : 'Pesquisa bibliográfica', sugerido: true, origem: tipo, bancoChave: bancoChave(d),
                maturidade: '', concorrentes: [], fonte: [d.identificacao, d.link].filter(Boolean).join(' — '), imagemUrl: '', vantagens: '', desvantagens: '' });
            r.principios++; n++; vaga--;
        });
        p.refsPrincipios[f.id] = [...usados];
        if (n) r.funcoes++;
    });
    return r;
}

/** Pedido para a IA ler os documentos do banco e extrair os princípios (mesmo formato de resposta do pedido geral). */
function promptBancoIA(p) {
    const est = estEscolhida(), docs = bancoDocumentos(p), folhas = funcoesFolha(est);
    const geral = promptIA(p), i = geral.indexOf('## Formato da resposta');
    return `# Princípios de solução a partir das patentes e artigos do projeto (banco de soluções)
Projeto: **${p.projeto.nome || 'sem nome'}** · Função global: ${p.funcaoGlobal.nome || '—'}

Abaixo estão as **patentes e os artigos que a equipe já levantou** e as **funções elementares** do produto. Trabalhe só com esses documentos:
1. Abra o link de cada documento (ou busque pelo número/título) e leia o resumo, as reivindicações e as figuras.
2. Diga **qual função elementar** cada documento resolve e **com que princípio de solução** (o efeito físico ou o arranjo, em poucas palavras — não o nome do produto).
3. Um mesmo documento pode resolver várias funções; documentos que não resolvem nenhuma função ficam de fora.
4. Em "fonte", ponha o número da patente ou a referência do artigo e o link. Não invente documentos nem conteúdo: se não conseguir abrir um documento, diga nas observações.

## Documentos do banco de soluções (${docs.length})
${docs.length ? docs.map(d => `- [${d.tipo}] ${[d.identificacao, d.titulo].filter(Boolean).join(' — ')}${d.resumo ? `: ${d.resumo}` : ''}${d.principios.length ? ` [princípios já anotados: ${d.principios.join('; ')}]` : ''}${d.link ? ` (${d.link})` : ''}`).join('\n') : '- (nenhum: cadastre patentes e artigos na aba Pesquisa do Gestão ou no estado da técnica do QFD)'}

## Funções elementares
${folhas.map(f => `- F${numeroFuncao(est, f.id)} ${f.nome}${principiosDe(p, f.id).length ? ` (já levantados: ${principiosDe(p, f.id).map(x => x.nome).join('; ')})` : ''}`).join('\n')}

## Regras
- Responda em português do Brasil e use exatamente os códigos das funções (F…).
- Não precisa montar concepções nem concorrentes: deixe essas listas vazias.

${i >= 0 ? geral.slice(i) : ''}`;
}

function htmlCartaoBanco(p) {
    const docs = bancoDocumentos(p);
    const nPat = docs.filter(d => d.tipo === 'patente').length, nArt = docs.length - nPat;
    const vindos = Object.values(p.principios || {}).flat().filter(x => BANCO_TIPOS[x.origem]).length;
    return `<section class="card cartao-banco">
        <h2>📚 Banco de soluções do projeto (${nPat} patente${nPat === 1 ? '' : 's'}, ${nArt} artigo${nArt === 1 ? '' : 's'})</h2>
        <p class="nota">As patentes e os artigos da aba Pesquisa do Gestão (e do estado da técnica do QFD) entram <b>sozinhos</b> como princípios das funções com que combinam (selo PATENTE ou ARTIGO): ${vindos} princípio(s) vieram daqui. Quando o documento tem <b>princípios de solução</b> anotados (na aba Pesquisa do Gestão, à mão ou pelo pedido de IA de lá), entram os princípios, com o resumo; sem eles, entra o título como provisório, trocado depois pelos princípios. Para a IA ler os documentos daqui, use o pedido abaixo e importe a resposta no cartão da IA.</p>
        <div class="botoes">
            <button type="button" class="btn btn-secondary btn-sm" data-acao="banco-buscar" ${docs.length ? '' : 'disabled'}>Buscar de novo nas patentes e artigos</button>
            <button type="button" class="btn btn-primary btn-sm" data-acao="banco-copiar" ${docs.length ? '' : 'disabled'}>📋 Copiar pedido: IA lê as patentes e artigos do banco</button>
            <button type="button" class="btn btn-secondary btn-sm" data-acao="banco-ver" ${docs.length ? '' : 'disabled'}>Ver o pedido</button>
        </div>
        ${docs.length ? '' : '<p class="nota">Nenhuma patente ou artigo ainda. No Gestão, cadastre na aba “Pesquisa (patentes e referências)”: eles chegam aqui pelo QFD do projeto.</p>'}
        <pre id="banco-prompt" class="ia-prompt" hidden></pre>
    </section>`;
}

/** Roda a busca automática; devolve o resultado (não salva). */
function bancoAutomatico(p) {
    const est = estEscolhida();
    if (!est) return { principios: 0, funcoes: 0, documentos: 0 };
    return principiosDoBanco(p, est);
}

(function () {
    const pg = PAGINAS.principios;
    if (!pg) return;
    const render0 = pg.render, depois0 = pg.depois;
    pg.render = function (p) {
        const h = render0.call(this, p);
        const k = h.indexOf('<section class="card cartao-ia');
        return k >= 0 ? h.slice(0, k) + htmlCartaoBanco(p) + h.slice(k) : h + (funcoesFolha(estEscolhida()).length ? htmlCartaoBanco(p) : '');
    };
    pg.depois = function (raiz, p) {
        if (depois0) depois0.call(this, raiz, p);
        const r = bancoAutomatico(PC.p);
        if (r.principios || r.trocados) {
            salvar();
            setTimeout(() => { renderPagina(true); avisar(`${r.principios} princípio(s) vindo(s) das patentes e artigos do projeto${r.funcoes ? `, em ${r.funcoes} função(ões)` : ''}${r.trocados ? `; ${r.trocados} provisório(s) (título) trocado(s) pelos princípios do documento` : ''}. Confira os de selo PATENTE/ARTIGO.`, 'ok', 8000); }, 0);
        }
    };
})();

Object.assign(ACOES, {
    'banco-buscar': () => {
        const r = bancoAutomatico(PC.p);
        salvar(); renderPagina(true);
        avisar(r.principios ? `${r.principios} princípio(s) novo(s) das patentes e artigos, em ${r.funcoes} função(ões).` : 'Nenhum documento novo combina com as funções pelo título. Use o pedido para a IA ler os documentos.', r.principios ? 'ok' : '', 7000);
    },
    'banco-copiar': async () => {
        const t = promptBancoIA(PC.p);
        try { await navigator.clipboard.writeText(t); avisar('Pedido copiado. Cole na sua IA (de preferência com pesquisa na web) e importe a resposta no cartão da IA.'); }
        catch (e) { const pre = $('#banco-prompt'); pre.hidden = false; pre.textContent = t; avisar('Não deu para copiar sozinho: selecione o texto abaixo e copie.', 'erro'); }
    },
    'banco-ver': () => { const pre = $('#banco-prompt'); pre.hidden = !pre.hidden; if (!pre.hidden) pre.textContent = promptBancoIA(PC.p); }
});
