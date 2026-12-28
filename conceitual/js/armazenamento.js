/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * ONDE SALVAR O PROJETO — perguntado no início de cada projeto:
 *  - "Neste computador": como sempre — guardado neste navegador; o ZIP leva para outro lugar.
 *  - "Na nuvem da equipe (MEGA)": pede a conta da equipe (explicando por que o MEGA) e passa a salvar SÓ lá: o projeto
 *    não fica mais guardado neste navegador; cada alteração é enviada sozinha para
 *    SistemaProjetoConceitual/Projetos/<pasta>/<pasta>-atual.zip, com uma versão datada a cada hora de trabalho.
 *    Ao abrir o sistema de novo, entra na nuvem (senha lembrada pelo navegador) e abre a versão mais nova.
 * Fotos e desenhos ficam numa memória de trabalho do navegador enquanto se usa (precisam estar lá para montar o ZIP).
 */

'use strict';

const MODO_CHAVE = 'pc_modo';            // '' (não escolhido) | 'pc' | 'nuvem'
const PASTA_CHAVE = 'pc_nuvem_projeto';  // pasta do projeto atual na nuvem
const ARM = { pendente: false, enviando: false, denovo: false, ultimo: null, erro: '', timer: null, ultimaVersao: 0, carregado: false, abrindoDaNuvem: false, perguntando: false };

function modoArmazenamento() { try { return localStorage.getItem(MODO_CHAVE) || ''; } catch (e) { return ''; } }
function pastaNuvemAtual() { try { return localStorage.getItem(PASTA_CHAVE) || ''; } catch (e) { return ''; } }
function definirModo(m, pastaNome) {
    try {
        if (m) localStorage.setItem(MODO_CHAVE, m); else localStorage.removeItem(MODO_CHAVE);
        if (pastaNome !== undefined) { if (pastaNome) localStorage.setItem(PASTA_CHAVE, pastaNome); else localStorage.removeItem(PASTA_CHAVE); }
    } catch (e) { /* navegador sem armazenamento */ }
}
const emNuvem = () => modoArmazenamento() === 'nuvem';

// ---------------------------------------------------------------- salvar: no navegador ou só na nuvem

const salvarNoNavegador = PC.salvar.bind(PC);
PC.salvar = function (motivo = '') {
    if (!emNuvem()) return salvarNoNavegador(motivo);
    this.p.metadata.modificado = new Date().toISOString();
    try { localStorage.removeItem(PC_CHAVE); } catch (e) { /* ok */ }
    if (ARM.carregado) { ARM.pendente = true; agendarEnvio(); }
    this.ouvintes.forEach(f => { try { f(motivo); } catch (e) { console.error(e); } });
};
/** Trocar de projeto (novo, exemplo, abrir ZIP, importar QFD…) com a nuvem ligada: o novo projeto volta a perguntar onde salvar. */
const substituirOriginal = PC.substituir.bind(PC);
PC.substituir = function (novo) {
    if (emNuvem() && !ARM.abrindoDaNuvem) {
        definirModo('', '');
        ARM.carregado = false; ARM.pendente = false; ARM.ultimo = null; ARM.ultimaVersao = 0;
        if (novo && typeof novo === 'object') delete novo.nuvemPasta;
    }
    return substituirOriginal(novo);
};

function agendarEnvio(ms = 6000) { clearTimeout(ARM.timer); ARM.timer = setTimeout(enviarAgora, ms); atualizarSelo(); }

/** Pasta do projeto na nuvem: fica fixa mesmo se o nome do projeto mudar. */
function pastaDoProjeto(p) {
    if (!p.nuvemPasta) {
        p.nuvemPasta = nomeSeguro(p.projeto.nome || 'projeto-sem-nome');
        // projeto novo com o nome da pasta do projeto anterior (ex.: dois "sem nome"): pasta nova, para não misturar
        if (ARM.pastaAnterior && p.nuvemPasta === ARM.pastaAnterior) p.nuvemPasta += '-' + carimboLocal();
    }
    return p.nuvemPasta;
}

/** Envia o projeto: substitui o "-atual.zip" e, a cada hora de trabalho, guarda também uma versão datada. */
function enviarAtual(p) { return naFilaNuvem(() => enviarAtualAgora(p)); }
async function enviarAtualAgora(p) {
    const { projetos } = await pastasBase();
    const nome = pastaDoProjeto(p);
    await juntarPastasRepetidas(projetos, nome);
    const dir = await pasta(projetos, nome);
    const blob = await gerarZipDoProjeto(p);
    const antigos = filhosDe(dir).filter(f => !f.directory && f.name === `${nome}-atual.zip`);
    await enviar(dir, `${nome}-atual.zip`, blob);
    for (const a of antigos) { try { await a.delete(true); } catch (e) { /* fica a anterior também */ } }
    if (Date.now() - ARM.ultimaVersao > 3600e3) {
        await enviar(dir, `${nome}-${carimboLocal()}.zip`, blob);
        ARM.ultimaVersao = Date.now();
    }
    definirModo('nuvem', nome);
}

async function enviarAgora() {
    clearTimeout(ARM.timer);
    if (!emNuvem() || !ARM.carregado) return;
    if (ARM.enviando) { ARM.denovo = true; return; }
    if (!ARM.pendente) { atualizarSelo(); return; }
    if (!nuvemConectada()) { ARM.erro = 'entre na nuvem para salvar'; atualizarSelo(); return; }
    ARM.enviando = true; ARM.pendente = false; ARM.erro = ''; atualizarSelo();
    try { await enviarAtual(PC.raiz); ARM.ultimo = new Date(); }
    catch (e) { ARM.pendente = true; ARM.erro = 'não salvou na nuvem (' + (e.message || e) + '); tento de novo em 1 min'; }
    finally {
        ARM.enviando = false; atualizarSelo();
        if (ARM.denovo) { ARM.denovo = false; ARM.pendente = true; agendarEnvio(1500); }
        else if (ARM.pendente && ARM.erro && nuvemConectada()) agendarEnvio(60000);
    }
}
/** Espera terminar o envio que estiver pendente (antes de trocar de projeto). */
async function esvaziarNuvem() {
    if (!emNuvem() || !ARM.carregado) return;
    if (ARM.pendente && nuvemConectada()) { avisar('Salvando na nuvem antes…', 'ok', 30000); await enviarAgora(); }
    for (let i = 0; i < 120 && ARM.enviando; i++) await new Promise(r => setTimeout(r, 250));
}

// ---------------------------------------------------------------- situação visível (topo e menu)

function textoSituacao() {
    if (!emNuvem()) return null;
    if (!ARM.carregado) return { t: '☁ nuvem: abrir o projeto', classe: 'falta' };
    if (ARM.enviando) return { t: '☁ salvando na nuvem…', classe: 'enviando' };
    if (ARM.erro) return { t: '☁ ' + ARM.erro, classe: 'falta' };
    if (ARM.pendente) return { t: '☁ alterações a enviar…', classe: 'enviando' };
    return { t: ARM.ultimo ? `☁ salvo na nuvem às ${ARM.ultimo.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : '☁ na nuvem da equipe', classe: 'ok' };
}
/** Com a nuvem ligada, "Baixar ZIP completo" vira "Salvar projeto completo no MEGA" (o ZIP vai para a nuvem da equipe). */
function trocarBotoesZip() {
    const nuvem = emNuvem();
    document.querySelectorAll('[data-acao="baixar-zip"]:not([data-copia]), [data-acao="arm-salvar-completo"]').forEach(b => {
        if (!b.dataset.textoZip) { b.dataset.textoZip = b.textContent; b.dataset.tituloZip = b.title || ''; }
        const curto = b.classList.contains('topbar-zip');
        b.dataset.acao = nuvem ? 'arm-salvar-completo' : 'baixar-zip';
        b.textContent = nuvem ? (curto ? '☁ Salvar no MEGA' : '☁ Salvar projeto completo no MEGA') : b.dataset.textoZip;
        b.title = nuvem ? 'Salvar agora o projeto completo (dados, fotos, diagramas e relatório) na nuvem da equipe, com uma versão datada' : b.dataset.tituloZip;
    });
}

function atualizarSelo() {
    trocarBotoesZip();
    const s = textoSituacao(), selo = $('#topbar-selo'), est = $('#sidebar-estado');
    if (selo) {
        if (!selo.dataset.original) selo.dataset.original = selo.textContent;
        selo.textContent = s ? s.t : selo.dataset.original;
        selo.className = 'topbar-selo' + (s ? ' selo-nuvem selo-' + s.classe : '');
        selo.title = s ? 'Este projeto é salvo só na nuvem da equipe (MEGA). Clique para salvar agora.' : 'Os dados ficam guardados neste navegador; baixe o ZIP para levar a outro computador';
        if (s) { selo.setAttribute('role', 'button'); selo.tabIndex = 0; selo.dataset.acao = 'arm-salvar-agora'; } else { selo.removeAttribute('role'); selo.removeAttribute('tabindex'); delete selo.dataset.acao; }
    }
    if (est && s) {
        const span = est.querySelector('span');
        if (span) span.textContent = s.t;
    }
    document.body.classList.toggle('modo-nuvem', emNuvem());
    const faixa = $('#faixa-nuvem');
    if (faixa) faixa.remove();
    if (s && s.classe === 'falta' && ARM.carregado) {
        const d = document.createElement('div');
        d.id = 'faixa-nuvem'; d.className = 'faixa-nuvem'; d.setAttribute('role', 'status');
        d.innerHTML = `<span>${esc(s.t)}</span><button type="button" class="btn btn-primary btn-sm" data-acao="arm-salvar-agora">Entrar e salvar agora</button>`;
        document.body.appendChild(d);
    }
}

// ---------------------------------------------------------------- pergunta no início do projeto

function perguntarArmazenamento() {
    if (ARM.perguntando || document.querySelector('.esb-fundo')) return;
    ARM.perguntando = true;
    const fundo = document.createElement('div');
    fundo.className = 'esb-fundo';
    fundo.innerHTML = `<div class="esb-janela janela-modo" role="dialog" aria-modal="true" aria-labelledby="modo-titulo">
        <h2 id="modo-titulo">Onde salvar este projeto?</h2>
        <p class="nota">Escolha uma vez; dá para mudar depois no Início.</p>
        <div class="opcoes-modo">
            <button type="button" class="opcao" data-modo="pc"><b>💻 Neste computador</b><span>Fica guardado neste navegador, como sempre. Para levar a outro computador ou fazer cópia, use "Baixar ZIP".</span></button>
            <button type="button" class="opcao" data-modo="nuvem"><b>☁ Na nuvem da equipe (MEGA)</b><span>Pede o e-mail e a senha da conta da equipe. Salva sozinho na nuvem a cada alteração e <b>não fica guardado neste computador</b>. Só quem tem a senha acessa.</span></button>
        </div>
        <div class="modo-porque"><b>Por que o MEGA?</b> A criptografia é de ponta a ponta: a chave vem da senha da equipe, então nem o MEGA consegue ler os projetos — diferente de Google Drive, OneDrive e Dropbox, que guardam a chave. ${htmlPorQueMega()}</div>
    </div>`;
    document.body.appendChild(fundo);
    fundo.querySelector('[data-modo=pc]').focus();
    fundo.addEventListener('click', async e => {
        const b = e.target.closest('[data-modo]');
        if (!b) return;
        fundo.remove(); ARM.perguntando = false;
        if (b.dataset.modo === 'pc') { definirModo('pc'); salvarNoNavegador(); atualizarSelo(); renderPagina(true); avisar('Salvando neste computador. Use "Baixar ZIP" para levar a outro lugar.'); }
        else await passarParaNuvem();
    });
}

/** Liga a nuvem para o projeto atual: entra na conta, envia e para de guardar no navegador. */
async function passarParaNuvem() {
    try { await nuvemGarantir(); }
    catch (e) { avisar('Sem entrar na nuvem o projeto continua neste computador. Você pode escolher a nuvem depois no Início.', 'erro', 8000); if (!modoArmazenamento()) definirModo('pc'); salvarNoNavegador(); atualizarSelo(); renderPagina(true); return; }
    pastaDoProjeto(PC.raiz); // mesmo nome = mesma pasta: o projeto passa a ser a versão mais nova dela (sobrescreve o "-atual")
    definirModo('nuvem', PC.raiz.nuvemPasta);
    ARM.carregado = true; ARM.pendente = true; ARM.ultimaVersao = 0;
    avisar('Enviando o projeto para a nuvem da equipe…', 'ok', 60000);
    await enviarAgora();
    if (ARM.erro) { avisar('A nuvem não respondeu: ' + ARM.erro + '. O projeto continua aberto aqui; não feche a página até aparecer "salvo na nuvem".', 'erro', 12000); return; }
    try { localStorage.removeItem(PC_CHAVE); } catch (e) { /* ok */ }
    renderPagina(true);
    avisar(`Projeto salvo na nuvem da equipe (pasta "${PC.raiz.nuvemPasta}"). A partir de agora ele é salvo só lá, sozinho.`, 'ok', 9000);
}

// ---------------------------------------------------------------- abrir da nuvem ao entrar no sistema

function telaAbrirDaNuvem(erro = '') {
    let t = $('#tela-nuvem');
    if (!t) { t = document.createElement('div'); t.id = 'tela-nuvem'; t.className = 'esb-fundo'; document.body.appendChild(t); }
    t.innerHTML = `<div class="esb-janela janela-modo" role="dialog" aria-modal="true">
        <h2>☁ Projeto na nuvem da equipe</h2>
        <p>Este computador está usando a nuvem da equipe para o projeto <b>${esc(pastaNuvemAtual() || '—')}</b>. Ele não fica guardado aqui: entre para abrir a versão mais nova.</p>
        ${erro ? `<p class="nuvem-erro" role="alert">${esc(erro)}</p>` : ''}
        <div class="botoes">
            <button type="button" class="btn btn-primary" data-acao="arm-abrir-nuvem">Entrar e abrir</button>
            <button type="button" class="btn btn-secondary" data-acao="arm-sair-nuvem" title="Volta a salvar neste computador, começando um projeto vazio (o da nuvem continua lá)">Usar este computador sem a nuvem</button>
        </div>
    </div>`;
}
async function abrirDaNuvemAoIniciar() {
    const nome = pastaNuvemAtual();
    if (!nome) { definirModo(''); return; }
    telaAbrirDaNuvem();
    try {
        await nuvemGarantir();
        avisar('Abrindo da nuvem…', 'ok', 60000);
        const lst = await listarProjetosNuvem();
        const pr = lst.find(x => x.nome === nome);
        if (!pr || !pr.versoes[0]) throw new Error(`A pasta "${nome}" não está na nuvem da equipe (foi apagada ou renomeada?).`);
        const ultima = pr.versoes[0];
        const blob = await baixar(ultima);
        const { dados } = await lerZipOuJson(new File([blob], ultima.name, { type: 'application/zip' }));
        const novo = normalizarProjeto(dados);
        novo.nuvemPasta = nome;
        PC.p = novo;
        ARM.carregado = true; ARM.pendente = false; ARM.erro = ''; ARM.ultimo = quandoArquivo(ultima) || new Date();
        const t = $('#tela-nuvem'); if (t) t.remove();
        renderPagina();
        avisar(`Projeto "${novo.projeto.nome || nome}" aberto da nuvem da equipe.`);
    } catch (e) {
        $('#aviso').classList.remove('visivel');
        telaAbrirDaNuvem(e.message || String(e));
    }
}

// ---------------------------------------------------------------- cartão no Início

function htmlModoArmazenamento() {
    const m = modoArmazenamento();
    if (m === 'nuvem') return `<p class="modo-atual">Este projeto é salvo <b>só na nuvem da equipe</b> (pasta "${esc(pastaNuvemAtual() || PC.raiz.nuvemPasta || '')}"), sozinho, a cada alteração; uma versão datada fica guardada a cada hora de trabalho.
        <button type="button" class="btn-link" data-acao="arm-pc">Passar a salvar neste computador</button></p>`;
    return `<p class="modo-atual">Este projeto é salvo <b>neste computador</b>. <button type="button" class="btn-link" data-acao="arm-nuvem">Passar a salvar só na nuvem da equipe</button></p>`;
}

// ---------------------------------------------------------------- ações e ganchos

Object.assign(ACOES, {
    'arm-salvar-agora': async () => {
        if (!emNuvem()) return;
        if (!ARM.carregado) { abrirDaNuvemAoIniciar(); return; }
        try { await nuvemGarantir(); } catch (e) { return; }
        ARM.pendente = true; ARM.erro = '';
        await enviarAgora();
        if (!ARM.erro) avisar('Salvo na nuvem da equipe.');
    },
    'arm-salvar-completo': async () => {
        if (!emNuvem()) return baixarZip();
        if (!ARM.carregado) { abrirDaNuvemAoIniciar(); return; }
        try { await nuvemGarantir(); } catch (e) { return; }
        avisar('Salvando o projeto completo no MEGA…', 'ok', 60000);
        ARM.pendente = true; ARM.erro = ''; ARM.ultimaVersao = 0; // força a versão datada
        await enviarAgora();
        if (ARM.erro) { avisar(ARM.erro, 'erro', 9000); return; }
        let extras = '';
        try {
            const { biblioteca } = await pastasBase();
            const n = await juntarBibliotecaNuvem(biblioteca, itensDoProjeto(PC.raiz));
            const c = typeof sincronizarComponentesNuvem === 'function' ? (await sincronizarComponentesNuvem(componentesDoProjeto(PC.raiz))).novosNaNuvem : 0;
            if (n || c) extras = ` ${n} princípio(s) novo(s) na biblioteca e ${c} item(ns) novo(s) no banco de componentes da equipe.`;
        } catch (e) { /* o projeto já está salvo */ }
        avisar(`Projeto completo salvo no MEGA (pasta "${PC.raiz.nuvemPasta}"), com uma versão datada.${extras}`, 'ok', 8000);
    },
    'arm-abrir-nuvem': () => abrirDaNuvemAoIniciar(),
    'arm-sair-nuvem': () => {
        if (!confirm('Usar este computador sem a nuvem? Começa um projeto vazio salvo aqui; o projeto da nuvem continua lá e pode ser aberto depois em "Abrir projeto da nuvem".')) return;
        definirModo('pc', ''); ARM.carregado = false;
        const t = $('#tela-nuvem'); if (t) t.remove();
        PC.p = normalizarProjeto({}); salvarNoNavegador(); renderPagina();
    },
    'arm-pc': async () => {
        if (!confirm('Passar a salvar neste computador? O projeto fica guardado neste navegador; as versões já salvas na nuvem continuam lá.')) return;
        await esvaziarNuvem();
        definirModo('pc', ''); ARM.carregado = false;
        salvarNoNavegador(); atualizarSelo(); renderPagina(true);
        avisar('Agora o projeto é salvo neste computador.');
    },
    'arm-nuvem': () => passarParaNuvem()
});

/** Antes de trocar de projeto com a nuvem ligada, termina o envio do atual (as fotos dele ainda precisam estar aqui). */
['novo', 'exemplo', 'abrir', 'importar-qfd', 'qfd-navegador', 'base-anterior'].forEach(k => {
    const orig = ACOES[k];
    if (!orig) return;
    ACOES[k] = async (...a) => { await esvaziarNuvem(); return orig(...a); };
});
/** Abrir uma versão da nuvem com a nuvem ligada: passa a salvar nessa pasta. */
if (ACOES['nuvem-abrir-versao']) {
    const orig = ACOES['nuvem-abrir-versao'];
    ACOES['nuvem-abrir-versao'] = async b => {
        await esvaziarNuvem();
        const pr = App.nuvemLista && App.nuvemLista[+b.dataset.i];
        const eraNuvem = emNuvem();
        ARM.abrindoDaNuvem = eraNuvem;
        try { await orig(b); } finally { ARM.abrindoDaNuvem = false; }
        if (eraNuvem && pr) { PC.raiz.nuvemPasta = pr.nome; definirModo('nuvem', pr.nome); ARM.carregado = true; ARM.pendente = false; ARM.ultimo = new Date(); try { localStorage.removeItem(PC_CHAVE); } catch (e) { /* ok */ } atualizarSelo(); }
    };
}

/** Depois de cada tela: atualiza a situação e pergunta onde salvar quando o projeto começa. */
const renderPaginaOriginal = renderPagina;
renderPagina = function (...a) {
    renderPaginaOriginal(...a);
    atualizarSelo();
    if (emNuvem() && !ARM.carregado) { if (!$('#tela-nuvem') && !NUVEM.conectando) abrirDaNuvemAoIniciar(); return; }
    if (!modoArmazenamento() && projetoTemConteudo(PC.raiz)) setTimeout(() => { if (!modoArmazenamento() && projetoTemConteudo(PC.raiz)) perguntarArmazenamento(); }, 400);
};

window.addEventListener('beforeunload', e => {
    if (emNuvem() && ARM.carregado && (ARM.pendente || ARM.enviando)) { e.preventDefault(); e.returnValue = ''; enviarAgora(); }
});
document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.id === 'topbar-selo' && e.target.dataset.acao) { e.preventDefault(); ACOES['arm-salvar-agora'](); }
});

// ---------------------------------------------------------------- carregar outro projeto: é novo? mesma pasta do MEGA?

/**
 * Antes de abrir um ZIP, importar um QFD, carregar o exemplo ou começar um projeto novo, pergunta:
 *  1) se é um projeto NOVO (todos os campos limpos) ou o MESMO projeto (abrir: versão do arquivo; QFD: atualiza o atual);
 *  2) com a nuvem ligada, se salva na MESMA pasta do MEGA, numa pasta NOVA ou neste computador.
 * Antes, importar um QFD com um projeto aberto juntava os dois, e um projeto novo podia cair na pasta do anterior.
 * Devolve { novo, nuvem: 'mesma'|'nova'|'pc'|null } ou null (cancelado).
 */
function perguntarTroca(tipo) {
    const tem = projetoTemConteudo(PC.raiz), nuvem = emNuvem(), pasta = pastaNuvemAtual();
    const perguntaNovo = tipo === 'abrir' || tipo === 'qfd';
    if (!tem && !nuvem) return Promise.resolve({ novo: true, nuvem: null });
    return new Promise(ok => {
        const fundo = document.createElement('div');
        fundo.className = 'esb-fundo';
        const opc = (nome, v, titulo, texto, marcado) => `<label class="opcao opcao-radio"><input type="radio" name="${nome}" value="${v}"${marcado ? ' checked' : ''}> <b>${titulo}</b><span>${texto}</span></label>`;
        const textoMesmo = tipo === 'qfd' ? 'Atualiza o projeto aberto com o QFD; o que já foi feito aqui é mantido.' : 'Abre a versão do arquivo no lugar da atual.';
        fundo.innerHTML = `<div class="esb-janela janela-modo" role="dialog" aria-modal="true" aria-labelledby="troca-titulo">
            <h2 id="troca-titulo">${perguntaNovo ? 'Este é um projeto novo?' : tipo === 'exemplo' ? 'Carregar o exemplo' : 'Começar um projeto novo'}</h2>
            ${tem ? `<p class="nota">Projeto aberto agora: <b>${esc(PC.raiz.projeto.nome || '(sem nome)')}</b>.${tipo !== 'qfd' ? ' Ele sai deste navegador: baixe o ZIP antes se quiser guardá-lo.' : ''}</p>` : ''}
            ${perguntaNovo ? `<div class="opcoes-modo" data-grupo="novo">
                ${opc('troca-novo', 'sim', '✚ Sim, é um projeto novo', 'Começa com todos os campos limpos e só então traz o arquivo. Nada do projeto aberto passa para ele.', true)}
                ${opc('troca-novo', 'nao', '↻ Não, é o mesmo projeto', textoMesmo, false)}
            </div>` : ''}
            ${nuvem ? `<div class="opcoes-modo" data-grupo="nuvem">
                <h3 style="margin:.4rem 0 0">Salvar na mesma pasta do MEGA (“${esc(pasta || '—')}”)?</h3>
                ${opc('troca-nuvem', 'mesma', '☁ Sim, na mesma pasta', 'O projeto passa a ser a versão mais nova dessa pasta; as versões datadas anteriores continuam lá.', false)}
                ${opc('troca-nuvem', 'nova', '☁ Não, numa pasta nova do MEGA', 'Cria outra pasta na nuvem da equipe, com o nome do projeto.', true)}
                ${opc('troca-nuvem', 'pc', '💻 Não, neste computador', 'Para de usar a nuvem para este projeto (fica guardado neste navegador).', false)}
            </div>` : ''}
            <div class="botoes"><button type="button" class="btn btn-primary" data-r="ok">Continuar</button><button type="button" class="btn btn-secondary" data-r="cancelar">Cancelar</button></div>
        </div>`;
        document.body.appendChild(fundo);
        let mexeuNuvem = false;
        const grupoNuvem = fundo.querySelector('[data-grupo=nuvem]');
        const val = n => (fundo.querySelector(`input[name="${n}"]:checked`) || {}).value;
        const ajustar = () => {
            if (!grupoNuvem) return;
            const mesmoQfd = tipo === 'qfd' && val('troca-novo') === 'nao';
            grupoNuvem.hidden = mesmoQfd; // atualizar o projeto aberto não muda onde ele é salvo
            if (!mexeuNuvem && perguntaNovo) fundo.querySelector(`input[name="troca-nuvem"][value="${val('troca-novo') === 'sim' ? 'nova' : 'mesma'}"]`).checked = true;
        };
        fundo.addEventListener('change', e => { if (e.target.name === 'troca-nuvem') mexeuNuvem = true; ajustar(); });
        ajustar();
        fundo.addEventListener('click', e => {
            const b = e.target.closest('[data-r]'); if (!b) return;
            fundo.remove();
            if (b.dataset.r !== 'ok') return ok(null);
            const novo = perguntaNovo ? val('troca-novo') === 'sim' : true;
            const n = nuvem && !(tipo === 'qfd' && !novo) ? val('troca-nuvem') : null;
            ARM.escolha = n ? { nuvem: n, pasta } : null;
            ok({ novo, nuvem: n });
        });
        fundo.querySelector('[data-r=ok]').focus();
    });
}

/** Mesma pasta do MEGA: a troca de projeto não desliga a nuvem e o novo projeto fica com a pasta atual. */
const substituirComEscolha = PC.substituir;
PC.substituir = function (novo) {
    const e = ARM.escolha;
    if (e && e.nuvem === 'mesma' && emNuvem() && novo && typeof novo === 'object') {
        novo.nuvemPasta = e.pasta;
        ARM.abrindoDaNuvem = true;
        try { return substituirComEscolha.call(this, novo); } finally { ARM.abrindoDaNuvem = false; }
    }
    if (e && e.nuvem) ARM.pastaAnterior = e.pasta;
    return substituirComEscolha.call(this, novo);
};

/** Depois de trocar de projeto: salva onde a pessoa escolheu. */
async function depoisDaTroca() {
    const e = ARM.escolha; ARM.escolha = null;
    if (!e) return;
    if (e.nuvem === 'mesma') { definirModo('nuvem', e.pasta); ARM.carregado = true; ARM.pendente = true; ARM.ultimaVersao = 0; agendarEnvio(1500); avisar(`O projeto será salvo na mesma pasta do MEGA (“${e.pasta}”).`, 'ok', 7000); }
    else if (e.nuvem === 'nova') await passarParaNuvem();
    else if (e.nuvem === 'pc') { definirModo('pc'); salvarNoNavegador(); atualizarSelo(); avisar('Salvando neste computador. Use "Baixar ZIP" para levar a outro lugar.'); }
}
