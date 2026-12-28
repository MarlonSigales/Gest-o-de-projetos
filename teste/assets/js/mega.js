/* Copyright (c) 2026 Marlon Sigales. Todos os direitos reservados. Copiar, reproduzir ou alterar este código exige autorização do autor (ver LICENSE). */
/*
 * Nuvem MEGA (https://mega.nz): salvar e abrir o ZIP completo do projeto na conta MEGA do usuário.
 * Usa a biblioteca megajs (lib/megajs.min.js, MIT), que conversa direto com a API do MEGA a partir
 * do navegador. A criptografia é feita aqui, no navegador: o MEGA só recebe arquivos cifrados.
 *
 * Segurança:
 *  - a senha nunca é gravada; só é usada para entrar e é descartada;
 *  - a sessão (chave + id de sessão) fica em sessionStorage (some ao fechar a aba) ou, se o
 *    usuário marcar "manter conectado neste navegador", em localStorage;
 *  - "Sair" apaga a sessão guardada.
 * Os arquivos ficam na pasta CONFIG.megaPasta (padrão "Gestão de Projetos"); ao salvar de novo,
 * a versão anterior vai para a Lixeira do MEGA (recuperável por lá).
 */
'use strict';

window.Nuvem = (() => {
  const CHAVE = 'gp_mega_sessao';
  const URL_CRIAR = 'https://mega.nz/register';
  const URL_ENTRAR = 'https://mega.nz/login';
  const pastaNome = () => (window.CONFIG && CONFIG.megaPasta) || 'Gestão de Projetos';
  let storage = null;
  let conta = { email: '', nome: '' };

  const lerSessao = () => {
    for (const st of [sessionStorage, localStorage]) {
      try { const s = st.getItem(CHAVE); if (s) return JSON.parse(s); } catch (e) { /* ignora */ }
    }
    return null;
  };
  const gravarSessao = (lembrar) => {
    if (!storage) return;
    const dados = JSON.stringify({ sessao: storage.toJSON(), email: conta.email });
    try { (lembrar ? localStorage : sessionStorage).setItem(CHAVE, dados); (lembrar ? sessionStorage : localStorage).removeItem(CHAVE); } catch (e) { /* ignora */ }
  };
  const limparSessao = () => { try { sessionStorage.removeItem(CHAVE); localStorage.removeItem(CHAVE); } catch (e) { /* ignora */ } };

  /** Mensagem compreensível para os erros mais comuns da API do MEGA. */
  const traduzir = (e) => {
    const m = String((e && e.message) || e || '');
    const T = [[/EMFAREQUIRED/, 'esta conta usa verificação em duas etapas: informe o código de 6 dígitos do autenticador.'],
      [/ENOENT|EKEY/, 'e-mail, senha ou código de verificação incorretos.'],
      [/EBLOCKED/, 'conta MEGA bloqueada.'],
      [/EOVERQUOTA|EGOINGOVERQUOTA/, 'cota de armazenamento ou de transferência do MEGA esgotada.'],
      [/ERATELIMIT|ETOOMANY|EAGAIN|ETEMPUNAVAIL/, 'MEGA ocupado ou muitas tentativas; aguarde alguns minutos e tente de novo.'],
      [/ESID/, 'a sessão expirou; entre novamente.'],
      [/EACCESS/, 'sem permissão de escrita nesta pasta do MEGA.'],
      [/Failed to fetch|NetworkError|network|Load failed/i, 'sem conexão com o MEGA (verifique a internet ou bloqueadores de anúncios).']];
    const t = T.find(([r]) => r.test(m));
    return t ? t[1] : (m || 'erro desconhecido.');
  };

  const exigir = () => { if (!storage) throw new Error('Não conectado ao MEGA.'); };

  async function pasta() {
    exigir();
    const nome = pastaNome();
    let p = (storage.root.children || []).find((f) => f.directory && f.name === nome);
    if (!p) p = await storage.root.mkdir(nome);
    return p;
  }

  return {
    URL_CRIAR, URL_ENTRAR,
    get conectado() { return !!storage; },
    get conta() { return Object.assign({}, conta); },
    get pastaNome() { return pastaNome(); },
    disponivel: () => typeof window.mega !== 'undefined' && !!window.mega.Storage,
    traduzir,

    /** Entra com e-mail e senha (e código 2FA, se houver). A senha não é guardada. */
    async conectar({ email, senha, codigo, lembrar }) {
      await Libs.usar('mega').catch(() => {});
      if (!this.disponivel()) throw new Error('biblioteca do MEGA não carregada (lib/megajs.min.js).');
      email = String(email || '').trim(); senha = String(senha || '');
      if (!email || !senha) throw new Error('informe e-mail e senha da conta MEGA.');
      const opts = { email, password: senha, keepalive: false, autoload: true };
      if (String(codigo || '').trim()) opts.secondFactorCode = String(codigo).trim();
      try {
        const st = new window.mega.Storage(opts);
        await st.ready;
        storage = st;
      } catch (e) { storage = null; throw new Error(traduzir(e)); }
      conta = { email, nome: storage.name || '' };
      gravarSessao(!!lembrar);
      return this.conta;
    },

    /** Retoma a sessão guardada (sem senha). Devolve false se não houver ou tiver expirado. */
    async retomar() {
      if (storage) return true;
      const s = lerSessao();
      if (!s) return false;
      await Libs.usar('mega').catch(() => {});
      if (!this.disponivel()) return false;
      try {
        const st = window.mega.Storage.fromJSON(s.sessao);
        st.options.keepalive = false;
        await st.reload(true);
        storage = st;
        conta = { email: s.email || '', nome: st.name || '' };
        return true;
      } catch (e) { limparSessao(); storage = null; return false; }
    },

    async sair() {
      limparSessao();
      if (storage) { try { await storage.close(); } catch (e) { /* ignora */ } }
      storage = null; conta = { email: '', nome: '' };
    },

    /** Projetos (ZIPs) da pasta do sistema, mais recentes primeiro. */
    async listar() {
      const p = await pasta();
      return (p.children || []).filter((f) => !f.directory && /\.zip$/i.test(f.name))
        .map((f) => ({ id: f.nodeId, nome: f.name, tamanho: f.size || 0, data: f.timestamp ? new Date(f.timestamp * 1000) : null }))
        .sort((a, b) => (b.data || 0) - (a.data || 0));
    },

    /** Envia o ZIP; uma versão anterior com o mesmo nome vai para a Lixeira do MEGA. */
    async enviar(nome, blob, aoProgresso) {
      const p = await pasta();
      const antigos = (p.children || []).filter((f) => !f.directory && f.name === nome);
      const dados = new Uint8Array(await blob.arrayBuffer());
      try {
        const up = p.upload({ name: nome, size: dados.length }, dados);
        if (aoProgresso && up.on) up.on('progress', (i) => aoProgresso(i.bytesUploaded || 0, dados.length));
        await up.complete;
      } catch (e) { throw new Error(traduzir(e)); }
      for (const f of antigos) { try { await f.delete(false); } catch (e) { /* a versão nova já está salva */ } }
      return { nome, pasta: p.name, tamanho: dados.length };
    },

    /** Baixa um ZIP da pasta (pelo id do arquivo) e devolve um File. */
    async baixar(id) {
      exigir();
      const f = storage.files[id];
      if (!f) throw new Error('arquivo não encontrado no MEGA.');
      try {
        const buf = await f.downloadBuffer({});
        return new File([buf], f.name, { type: 'application/zip' });
      } catch (e) { throw new Error(traduzir(e)); }
    },

    /** Move um ZIP para a Lixeira do MEGA. */
    async remover(id) {
      exigir();
      const f = storage.files[id];
      if (f) await f.delete(false);
    },
  };
})();

// ================================================================== interface (caixas de carregar, salvar e configurações)
/** Monta a caixa do MEGA dentro de #megaCaixa. contexto: 'carregar' (lista para abrir) ou 'salvar' (enviar e opção ao salvar). */
App.megaPreencher = async function (contexto) {
  const caixa = $('#megaCaixa');
  if (!caixa) return;
  caixa.dataset.contexto = contexto;
  const criar = `<a href="${Nuvem.URL_CRIAR}" target="_blank" rel="noopener">Criar conta no MEGA (grátis)</a>`;
  if (!Nuvem.disponivel()) { caixa.innerHTML = '<p class="muted">Preparando o acesso ao MEGA…</p>'; await Libs.usar('mega').catch(() => {}); if (caixa !== $('#megaCaixa')) return; }
  if (!Nuvem.disponivel()) { caixa.innerHTML = `<p class="gap-neg">A biblioteca do MEGA não carregou (lib/megajs.min.js).</p><p>${criar}</p>`; return; }
  if (!Nuvem.conectado) { caixa.innerHTML = '<p class="muted">Verificando a sessão do MEGA…</p>'; await Nuvem.retomar(); }
  if (caixa !== $('#megaCaixa')) return; // a caixa foi fechada enquanto esperava
  if (!Nuvem.conectado) {
    caixa.innerHTML = `<p class="muted" style="margin-top:0">Guarde o ZIP completo do projeto (JSON, figuras, documentos e PDFs) na sua conta MEGA e abra-o em qualquer computador. Os arquivos são cifrados no navegador antes de ir para o MEGA; a senha não é gravada.</p>
    <div class="grade-campos">
      <label class="campo">E-mail da conta MEGA<input id="megaEmail" type="email" autocomplete="username" value="${esc(App.cfg.megaEmail || '')}"></label>
      <label class="campo">Senha<input id="megaSenha" type="password" autocomplete="current-password"></label>
      <label class="campo">Código de verificação em duas etapas <span class="muted">(só se a conta usar)</span><input id="megaCodigo" inputmode="numeric" maxlength="8" autocomplete="one-time-code"></label>
    </div>
    <label class="campo" style="flex-direction:row;align-items:center;gap:8px;"><input type="checkbox" id="megaLembrar"> Manter conectado neste navegador <span class="muted">(só em computador seu: quem usar este navegador acessa o seu MEGA)</span></label>
    <div class="barra"><button class="btn primario" data-acao="mega-entrar">☁ Entrar no MEGA</button> ${criar}</div>
    <p class="muted" id="megaMsg"></p>`;
    const s = $('#megaSenha'); if (s) s.addEventListener('keydown', (e) => { if (e.key === 'Enter') App.acoes['mega-entrar'](); });
    return;
  }
  const c = Nuvem.conta;
  let h = `<p style="margin-top:0">☁ Conectado ao MEGA como <b>${esc(c.email || c.nome)}</b> · pasta <b>${esc(Nuvem.pastaNome)}</b>
    <button class="btn pequeno" data-acao="mega-sair">Sair</button> <a href="${Nuvem.URL_ENTRAR}" target="_blank" rel="noopener">abrir o MEGA</a> · ${criar}</p>`;
  if (contexto === 'salvar') {
    h += `<label class="campo" style="flex-direction:row;align-items:center;gap:8px;"><input type="checkbox" id="megaAoSalvar" ${App.cfg.megaAoSalvar ? 'checked' : ''}> Enviar o ZIP completo ao MEGA a cada salvamento (neste navegador)</label>
    <div class="barra">${App.p ? '<button class="btn primario" data-acao="mega-enviar">☁ Salvar no MEGA agora</button>' : ''}<span class="muted">A versão anterior do mesmo projeto vai para a Lixeira do MEGA, de onde pode ser recuperada.</span></div>`;
  }
  h += '<div id="megaLista"><p class="muted">Carregando a lista…</p></div>';
  caixa.innerHTML = h;
  const ck = $('#megaAoSalvar');
  if (ck) ck.addEventListener('change', () => { App.cfg.megaAoSalvar = ck.checked; App.gravarCfg(); App.toast(ck.checked ? 'O ZIP será enviado ao MEGA a cada salvamento.' : 'Envio automático ao MEGA desligado.', 'ok'); });
  try {
    const l = await Nuvem.listar();
    const el = $('#megaLista'); if (!el) return;
    el.innerHTML = l.length ? `<h4>Projetos no MEGA</h4>${l.map((f) => `<div class="barra" style="margin:4px 0">
        ${contexto === 'carregar' ? `<button class="btn" data-acao="mega-abrir" data-id="${esc(f.id)}">☁ ${esc(f.nome.replace(/\.zip$/i, ''))}</button>` : `<span>☁ ${esc(f.nome)}</span>`}
        <span class="muted">${f.data ? esc(f.data.toLocaleString('pt-BR').slice(0, 17)) : ''} · ${(f.tamanho / 1048576).toFixed(1).replace('.', ',')} MB</span></div>`).join('')}`
      : `<p class="vazio">Nenhum projeto na pasta “${esc(Nuvem.pastaNome)}” do MEGA.${contexto === 'carregar' ? ' Abra um projeto e use ⚙ Configurações → MEGA para enviá-lo.' : ''}</p>`;
  } catch (e) { const el = $('#megaLista'); if (el) el.innerHTML = `<p class="gap-neg">Não foi possível listar: ${esc(Nuvem.traduzir(e))}</p>`; }
};

App.acoes['mega-entrar'] = async () => {
  const msg = $('#megaMsg'), b = document.querySelector('[data-acao="mega-entrar"]');
  const email = $('#megaEmail').value.trim();
  if (b) b.disabled = true;
  if (msg) msg.textContent = 'Entrando… (a primeira entrada pode levar alguns segundos)';
  try {
    await Nuvem.conectar({ email, senha: $('#megaSenha').value, codigo: $('#megaCodigo').value, lembrar: $('#megaLembrar').checked });
    App.cfg.megaEmail = email; App.gravarCfg();
    App.toast('Conectado ao MEGA.', 'ok');
    App.megaPreencher(($('#megaCaixa') || {}).dataset?.contexto || 'carregar');
  } catch (e) {
    if (msg) { msg.textContent = 'Não foi possível entrar: ' + e.message; msg.className = 'gap-neg'; }
    const s = $('#megaSenha'); if (s) s.value = '';
  } finally { if (b) b.disabled = false; }
};
App.acoes['mega-sair'] = async () => { await Nuvem.sair(); App.toast('Desconectado do MEGA; a sessão guardada foi apagada.'); App.megaPreencher(($('#megaCaixa') || {}).dataset?.contexto || 'carregar'); };

/** Envia o ZIP do projeto aberto (última versão salva). */
App.megaEnviar = async function () {
  if (!App.p || !App.arm) throw new Error('nenhum projeto aberto.');
  if (!Nuvem.conectado && !(await Nuvem.retomar())) throw new Error('não conectado ao MEGA (entre em ⚙ Configurações → MEGA).');
  const nome = 'gestão do projeto ' + Nucleo.nomeSeguro(App.p.projeto.nome) + '.zip';
  const r = await Nuvem.enviar(nome, await Zip.exportar(App.arm));
  App.p.log.push({ dataHora: Nucleo.agoraIso(), acao: `Enviado ao MEGA: ${r.pasta}/${r.nome}`, usuario: App.cfg.usuario || '' });
  return r;
};
App.acoes['mega-enviar'] = async (el) => {
  if (App.sujo && !confirm('Há alterações não salvas; o MEGA receberá a última versão salva. Continuar?')) return;
  el.disabled = true; el.textContent = 'Enviando ao MEGA…';
  try {
    const r = await App.megaEnviar();
    await App.arm.atualizarSemHistorico(App.p, JSON.stringify(App.p, null, 2));
    App.toast(`Salvo no MEGA: ${esc(r.pasta)}/${esc(r.nome)}`, 'ok');
    App.megaPreencher('salvar');
  } catch (e) { App.toast('MEGA: ' + esc(Nuvem.traduzir(e)), 'erro', 9000); el.disabled = false; el.textContent = '☁ Salvar no MEGA agora'; }
};

/** Abre um projeto do MEGA: vai para o navegador (substitui a cópia local do mesmo projeto, se houver). */
App.acoes['mega-abrir'] = async (el) => {
  if (!App.confirmarDescartar()) return;
  const rot = el.textContent; el.disabled = true; el.textContent = 'Baixando do MEGA…';
  try {
    const arquivo = await Nuvem.baixar(el.dataset.id);
    let { projeto, arquivos } = await Zip.ler(arquivo);
    projeto = Nucleo.normalizar(projeto);
    const locais = await ArmazemNavegador.listar();
    const local = locais.find((r) => r.id === projeto.id);
    if (local && !confirm(`Este navegador já tem o projeto “${local.nome}” (salvo em ${local.atualizado}). Substituir pela versão do MEGA?\n\nOK = substituir · Cancelar = abrir como cópia nova`)) projeto.id = Nucleo.uid('prj');
    if (!projeto.id) projeto.id = Nucleo.uid('prj');
    const arm = new ArmazemNavegador(projeto.id, projeto.projeto.nome);
    for (const a of arquivos) await arm.gravarArquivo(a.caminho, a.blob);
    projeto.log.push({ dataHora: Nucleo.agoraIso(), acao: `Aberto do MEGA: ${arquivo.name}`, usuario: App.cfg.usuario || '' });
    await arm.gravarProjeto(projeto, JSON.stringify(projeto, null, 2));
    try { localStorage.setItem('gp-ultimo', JSON.stringify({ tipo: 'navegador', id: arm.id })); } catch (e) { /* ignora */ }
    App.sujo = false;
    App.carregarEstado(projeto, arm);
    App.toast(`Projeto aberto do MEGA e guardado neste navegador: ${esc(projeto.projeto.nome)}.`, 'ok', 7000);
  } catch (e) {
    App.toast('MEGA: ' + esc(Nuvem.traduzir(e)), 'erro', 9000);
    el.disabled = false; el.textContent = rot;
  }
};

/** Chamado pelo App.salvar: envia ao MEGA se a opção estiver ligada; falha aqui não desfaz o salvamento local. */
App.megaAoSalvar = async function () {
  if (!App.cfg.megaAoSalvar || !window.Nuvem) return;
  App.toast('Enviando o ZIP ao MEGA…', '', 4000);
  try {
    const r = await App.megaEnviar();
    await App.arm.atualizarSemHistorico(App.p, JSON.stringify(App.p, null, 2));
    App.toast(`Também salvo no MEGA: ${esc(r.pasta)}/${esc(r.nome)}`, 'ok');
  } catch (e) {
    App.toast(`Salvo localmente, mas <b>não no MEGA</b>: ${esc(Nuvem.traduzir(e))}<br>Use ⚙ Configurações → MEGA para entrar de novo ou enviar.`, 'erro', 12000);
  }
};
