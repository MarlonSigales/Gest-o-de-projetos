/* © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE). */
/* GERADO por conceitual/montar.js a partir de conceitual/js e conceitual/css: não editar aqui. */
window.Conceitual = {
css: "*{margin: 0; padding: 0; box-sizing: border-box;}\n:host{--teal: #085357;\n  --teal-claro: #1b6064;\n  --verde: #409580;\n  --verde-escuro: #337a68;\n  --limao: #a8e156;\n  --verde-claro: #eef7f4;\n  --fundo: #f4f7f6;\n  --borda: #d5e0dd;\n  --texto: #1d2b2b;\n  --suave: #5f6f6d;\n  --perigo: #b3261e;\n  --amarelo: #d4a017;\n  --sidebar: 250px;\n  --topbar: 60px;}\ngp-janela{scroll-padding-top: calc(var(--topbar) + 10px);}\ngp-corpo{font-family: 'Segoe UI', Roboto, Tahoma, Arial, sans-serif; line-height: 1.55; color: var(--texto); background: var(--fundo); overflow-x: clip;}\na{color: var(--verde-escuro);}\nimg{max-width: 100%;}\nh1,h2,h3,h4{color: var(--teal); line-height: 1.25;}\nh2{font-size: 1.08rem; margin-bottom: 0.6rem;}\nh3{font-size: 0.98rem; margin: 0.9rem 0 0.4rem; color: var(--verde-escuro);}\nul,ol{padding-left: 1.3rem;}\nsmall{color: var(--suave);}\nkbd{background: #fff; border: 1px solid var(--borda); border-radius: 4px; padding: 0 4px; font-size: 0.8em;}\n.topbar{position: sticky; top: 0; z-index: 50; height: var(--topbar); display: flex; align-items: center; gap: 0.9rem; padding: 0 1rem;\n  background: #fff; border-bottom: 1px solid var(--borda); box-shadow: 0 1px 4px rgba(0,0,0,.05);}\n.topbar-marca{display: flex; align-items: center; gap: 0.55rem; text-decoration: none; color: var(--teal); font-weight: 700; font-size: 1.08rem; white-space: nowrap;}\n.topbar-marca img{height: 36px; width: auto;}\n.topbar-projeto{min-width: 0; flex: 1 1 auto; color: var(--suave); font-size: 0.92rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-left: 0.9rem; border-left: 1px solid var(--borda);}\n.topbar-selo{font-size: 0.75rem; color: var(--verde-escuro); background: var(--verde-claro); border: 1px solid #cfe5dd; border-radius: 12px; padding: 1px 9px; white-space: nowrap;}\n.topbar-zip{white-space: nowrap;}\n.sidebar-toggle{display: none; border: 0; background: none; cursor: pointer; color: var(--teal); padding: 0.3rem 0.45rem; border-radius: 6px;}\n.sidebar-toggle::before{content: \"☰\"; font-size: 1.45rem; line-height: 1;}\n.sidebar-toggle:hover{background: var(--verde-claro);}\n.app-corpo{display: flex; align-items: flex-start; min-height: calc(100vh - var(--topbar));}\n.app-conteudo{flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; min-height: calc(100vh - var(--topbar));}\n.main-content{flex: 1 0 auto; padding: 0.6rem 0 1rem; outline: none;}\n.container{max-width: 1240px; margin: 0 auto; padding: 0 20px;}\n.sidebar{flex: 0 0 var(--sidebar); width: var(--sidebar); background: var(--teal); color: #fff; display: flex; flex-direction: column;\n  position: sticky; top: var(--topbar); height: calc(100vh - var(--topbar)); height: calc(100dvh - var(--topbar)); overflow: hidden; z-index: 40;}\n.sidebar nav{flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 0.5rem 0;}\n.sidebar-grupo{display: block; margin: 0.7rem 1.1rem 0.2rem; font-size: 0.7rem; letter-spacing: .08em; text-transform: uppercase; color: #9fc6bf;}\n.sidebar-link{display: flex; align-items: center; gap: 0.6rem; padding: 0.55rem 1.1rem; color: #e6f1ef; text-decoration: none; font-size: 0.93rem; border-left: 3px solid transparent;}\n.sidebar-link:hover{background: rgba(255,255,255,.07); color: #fff;}\n.sidebar-link.ativo{background: var(--teal-claro); border-left-color: var(--limao); color: #fff; font-weight: 600;}\n.sidebar-num{flex: 0 0 22px; width: 22px; min-width: 22px; height: 22px; aspect-ratio: 1 / 1; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;\n  font-size: 0.75rem; font-weight: 700; line-height: 1; background: rgba(255,255,255,.15); color: #fff;}\n.sidebar-link.etapa-feito .sidebar-num{background: var(--verde);}\n.sidebar-link.etapa-andamento .sidebar-num{background: var(--amarelo);}\n.sidebar-link.etapa-proxima{box-shadow: inset 0 0 0 1px rgba(168,225,86,.55);}\n.sidebar-link.etapa-proxima::after{content: \"próximo\"; margin-left: auto; font-size: 0.66rem; font-weight: 700; color: var(--teal); background: var(--limao);\n  border-radius: 10px; padding: 1px 7px; text-transform: uppercase; letter-spacing: .03em;}\n.sidebar-arquivo{flex: none; padding: 0.7rem 0.9rem 0.9rem; border-top: 1px solid rgba(255,255,255,.15); display: flex; flex-direction: column; gap: 0.4rem;}\n.sidebar-arquivo-rotulo{color: #cfe4df; font-size: 0.7rem; text-transform: uppercase; letter-spacing: .06em;}\n.sidebar-arquivo-estado{color: #cfe4df; font-size: 0.78rem; line-height: 1.3; overflow-wrap: anywhere;}\n.sidebar-arquivo-estado span{display: block; opacity: .8;}\n.sidebar-arquivo-btn{font: inherit; font-size: 0.9rem; font-weight: 700; text-align: left; cursor: pointer; border: 0; border-radius: 6px; padding: 0.45rem 0.7rem; background: var(--limao); color: #16361f;}\n.sidebar-arquivo-btn:hover{filter: brightness(1.05);}\n.sidebar-arquivo-mais summary{color: #cfe4df; font-size: 0.82rem; cursor: pointer; padding: 0.15rem 0;}\n.sidebar-arquivo-mais div{display: flex; flex-direction: column; gap: 2px; margin-top: 0.3rem;}\n.sidebar-arquivo-link{font: inherit; text-align: left; background: none; border: 0; cursor: pointer; color: #e6f1ef; font-size: 0.82rem; padding: 0.22rem 0.3rem; border-radius: 4px;}\n.sidebar-arquivo-link:hover{background: rgba(255,255,255,.08); color: #fff;}\n.sidebar-fundo{display: none;}\n@media (min-width: 901px) and (max-height: 640px){.sidebar-link{padding: 0.36rem 1.1rem;}\n.sidebar-arquivo{flex-direction: row; flex-wrap: wrap;}\n.sidebar-arquivo-rotulo,.sidebar-arquivo-estado,.sidebar-arquivo-mais{flex-basis: 100%;}}\n.page-titulo{padding: 1.1rem 0 0.8rem;}\n.page-titulo h1{font-size: 1.5rem; display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap;}\n.titulo-num{display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; flex: 0 0 34px; border-radius: 50%; background: var(--limao); color: var(--teal); font-size: 1.05rem;}\n.page-titulo p{color: var(--suave); font-size: 0.95rem; max-width: 900px; margin-top: 0.2rem;}\n.etapa-conclusao{display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.5rem;}\n.etapa-conclusao:empty{display: none;}\n.etapa-selo-ok{display: inline-block; font-size: 0.82rem; font-weight: 700; color: #1f5f45; background: #e2f4ea; border: 1px solid #b9dcd2; border-radius: 12px; padding: 2px 10px;}\n.etapa-conclusao-dica{font-size: 0.8rem; color: #6b7a78;}\n.card{background: #fff; border: 1px solid var(--borda); border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,.05), 0 4px 14px rgba(0,0,0,.035);\n  padding: 1.1rem 1.25rem; margin-bottom: 1rem; min-width: 0;}\n.card-topo{display: flex; align-items: center; justify-content: space-between; gap: 0.6rem; flex-wrap: wrap; margin-bottom: 0.4rem;}\n.card-topo h2,.card-topo h3{margin: 0;}\n.botoes{display: flex; gap: 0.45rem; flex-wrap: wrap; align-items: center; margin-top: 0.4rem;}\n.card-topo .botoes{margin-top: 0;}\n.nota{color: var(--suave); font-size: 0.86rem; margin: 0.2rem 0 0.7rem;}\n.grade-2{display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 0 1rem;}\n.grade-campos{display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 0.7rem 1rem;}\n.grade-campos .largo{grid-column: 1 / -1;}\nlabel{display: block; font-size: 0.86rem; font-weight: 600; color: var(--suave);}\nlabel > input,label > textarea,label > select{margin-top: 0.2rem;}\ninput[type=text],input[type=number],input[type=email],input[type=password],textarea,select{width: 100%; font: inherit; font-size: 0.93rem; color: var(--texto); background: #fff; border: 1px solid var(--borda); border-radius: 6px; padding: 0.45rem 0.6rem; min-width: 0;}\ntextarea{resize: vertical; line-height: 1.45;}\ninput:focus,textarea:focus,select:focus{outline: none; border-color: var(--verde); box-shadow: 0 0 0 2px rgba(64,149,128,.2);}\ninput[type=checkbox],input[type=radio]{accent-color: var(--verde); width: 16px; height: 16px; vertical-align: middle;}\ninput[type=color]{width: 46px; height: 34px; border: 1px solid var(--borda); border-radius: 6px; padding: 2px; background: #fff; display: block; margin-top: 0.2rem;}\n.campo-destaque{font-size: 0.95rem; color: var(--teal);}\n.campo-destaque input,.campo-destaque select{font-size: 1.05rem; padding: 0.55rem 0.7rem; margin-bottom: 0.3rem;}\n.campo-inline{display: inline-flex; align-items: center; gap: 0.5rem; margin-bottom: 0.4rem;}\n.campo-inline select{width: auto; margin: 0;}\n.btn{display: inline-flex; align-items: center; justify-content: center; gap: 0.35rem; font: inherit; font-size: 0.92rem; font-weight: 600; line-height: 1.25; cursor: pointer; text-decoration: none;\n  border-radius: 6px; padding: 0.5rem 0.95rem; border: 1px solid transparent; max-width: 100%; transition: background .15s, border-color .15s;}\n.btn-primary{background: var(--verde); color: #fff;}\n.btn-primary:hover{background: var(--verde-escuro);}\n.btn-secondary{background: #fff; color: var(--texto); border-color: var(--borda);}\n.btn-secondary:hover{border-color: var(--verde); color: var(--teal);}\n.btn-danger{background: #fff; color: var(--perigo); border-color: #e7b9b5;}\n.btn-danger:hover{background: #fdeceb;}\n.btn-sm{padding: 0.32rem 0.7rem; font-size: 0.85rem;}\n.btn-link{font: inherit; background: none; border: 0; color: var(--verde-escuro); cursor: pointer; padding: 0.15rem 0; text-align: left; font-size: 0.88rem;}\n.btn-link:hover{text-decoration: underline;}\n.btn-icone{font: inherit; background: none; border: 1px solid transparent; border-radius: 5px; width: 28px; height: 28px; flex: 0 0 28px; cursor: pointer; color: var(--suave);}\n.btn-icone:hover:not(:disabled){border-color: var(--borda); color: var(--perigo); background: #fff;}\n.btn-icone:disabled{opacity: .3; cursor: default;}\n.btn-icone.perigo:hover{color: var(--perigo);}\n.chips{display: flex; flex-wrap: wrap; gap: 0.35rem; align-items: center; margin-top: 0.6rem;}\n.chips-rotulo{font-size: 0.8rem; color: var(--suave); margin-right: 0.2rem;}\n.chip{font: inherit; font-size: 0.82rem; border: 1px dashed #9cc7bb; background: var(--verde-claro); color: var(--teal); border-radius: 14px; padding: 0.18rem 0.7rem; cursor: pointer; max-width: 100%; text-align: left;}\n.chip:hover{border-style: solid; background: #e1f2ec;}\n.vazio{border: 1px dashed var(--borda); border-radius: 8px; padding: 1rem; color: var(--suave); background: #fbfdfc; text-align: center; font-size: 0.92rem;}\n.vazio .btn{margin-top: 0.5rem;}\n.aviso-inline{color: #8a5a00; background: #fff6df; border-left: 4px solid var(--amarelo); padding: 0.4rem 0.7rem; font-size: 0.86rem; margin: 0.4rem 0;}\ndetails.dicas{margin-top: 0.4rem;}\ndetails.dicas > summary{cursor: pointer; font-weight: 600; color: var(--verde-escuro); font-size: 0.9rem;}\ndetails.dicas > div{margin-top: 0.5rem; font-size: 0.9rem;}\ndetails.dicas li{margin-bottom: 0.25rem;}\n.selo-qfd,.selo-cat{display: inline-block; font-size: 0.66rem; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; border-radius: 8px; padding: 0 6px; margin-left: 4px; vertical-align: middle;}\n.selo-qfd{background: #e2f4ea; color: #1f5f45;}\n.selo-cat{background: #fff1c9; color: #7a5a00;}\n.num-f{display: inline-block; font-size: 0.78rem; font-weight: 700; color: var(--verde); background: var(--verde-claro); border-radius: 6px; padding: 0 5px;}\n.contador{font-size: 0.82rem; color: var(--suave);}\n.ponto{display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 5px; vertical-align: middle;}\n.falta{color: #b3261e;}\n.tabela-rolagem{overflow-x: auto; -webkit-overflow-scrolling: touch; margin: 0.3rem 0 0.6rem;}\n.tabela{width: 100%; border-collapse: collapse; font-size: 0.88rem;}\n.tabela th{background: var(--verde); color: #fff; text-align: left; font-weight: 700; font-size: 0.8rem; padding: 0.45rem 0.55rem; border: 1px solid #cfdcda; white-space: nowrap;}\n.tabela th.fora{background: #9fb3ae;}\n.tabela td{padding: 0.3rem 0.45rem; border: 1px solid #dde6e4; vertical-align: middle;}\n.tabela tbody tr:nth-child(even){background: #f7faf9;}\n.tabela tfoot th,.tabela tfoot td{background: var(--verde-claro); color: var(--teal); font-weight: 700;}\n.tabela input[type=text],.tabela input[type=number],.tabela select{padding: 0.3rem 0.45rem; font-size: 0.88rem;}\n.tabela .col-num{text-align: right; white-space: nowrap; width: 1%;}\n.tabela .col-num input{width: 5.2rem; text-align: right;}\n.tabela .col-centro{text-align: center; width: 1%;}\n.tabela .col-cod{white-space: nowrap; width: 1%; font-weight: 600; color: var(--teal);}\n.tabela .col-acao{width: 1%;}\n.tabela .pequeno{font-size: 0.8rem; color: var(--suave); min-width: 180px;}\n.tabela-esp td:nth-child(2){min-width: 220px;}\n.tabela-esp td:nth-child(3){min-width: 120px;}\n.tabela-esp td:nth-child(4) select{min-width: 150px;}\n.tabela-esp td:nth-child(7){min-width: 180px;}\n.tabela-resultado .linha-melhor td{background: #eef7d9;}\n.fora{color: #9aa7a5;}\n.resp{min-width: 84px;}\n.resp-sim{background: #e9f6ee;}\n.resp-nao{background: #fdeceb;}\n.resp-talvez,.resp-condicional{background: #fff6df;}\n.resp-viavel{background: #e9f6ee;}\n.ref{color: var(--teal);}\n.lista-editavel{list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.35rem;}\n.lista-editavel li{display: flex; gap: 0.4rem; align-items: center;}\n.lista-editavel .peso{width: 5.4rem; flex: 0 0 5.4rem; text-align: right;}\n.lista-incomp{list-style: none; padding: 0; margin-top: 0.5rem;}\n.lista-incomp li{padding: 0.3rem 0; border-bottom: 1px solid #edf2f1; font-size: 0.9rem; display: flex; gap: 0.3rem; align-items: center; flex-wrap: wrap;}\n.lista-incomp li .btn-icone{margin-left: auto;}\n.checklist{list-style: none; padding: 0;}\n.checklist li{margin-bottom: 0.4rem;}\n.checklist label{font-weight: 400; color: var(--texto); font-size: 0.9rem; display: flex; gap: 0.5rem; align-items: flex-start;}\n.checklist input{margin-top: 3px; flex: none;}\n.passos-abstracao{list-style: none; padding: 0; display: grid; gap: 0.7rem;}\n.passos-abstracao b{color: var(--teal);}\n.incomp-form{display: flex; gap: 0.4rem; flex-wrap: wrap; align-items: center;}\n.incomp-form select{flex: 1 1 180px; width: auto;}\n.incomp-form input{flex: 2 1 200px; width: auto;}\n.comecar h2{margin-bottom: 0.8rem;}\n.comecar-opcoes{display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 0.7rem;}\n.opcao{font: inherit; text-align: left; cursor: pointer; text-decoration: none; color: var(--texto); background: #fbfdfc; border: 1px solid var(--borda); border-radius: 8px; padding: 0.85rem 1rem;\n  display: flex; flex-direction: column; gap: 0.25rem; min-width: 0; transition: border-color .15s, box-shadow .15s;}\n.opcao:hover{border-color: var(--verde); box-shadow: 0 2px 10px rgba(64,149,128,.15);}\n.opcao b{color: var(--teal); font-size: 1rem;}\n.opcao span{font-size: 0.85rem; color: var(--suave);}\n.proximo-passo{display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; justify-content: space-between; background: #fbfdf6; border: 1px solid var(--borda);\n  border-left: 5px solid var(--limao); border-radius: 8px; padding: 0.9rem 1.1rem; margin-bottom: 1rem;}\n.proximo-passo-texto{flex: 1 1 320px; min-width: 0;}\n.proximo-passo-rotulo{display: inline-block; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; background: var(--limao); color: var(--teal); border-radius: 10px; padding: 1px 8px; margin-right: 0.3rem;}\n.proximo-passo-resumo{color: var(--suave);}\n.proximo-passo-barra{height: 7px; background: #e3ecea; border-radius: 4px; overflow: hidden; margin: 0.5rem 0 0.25rem; max-width: 520px;}\n.proximo-passo-barra i{display: block; height: 100%; background: var(--verde);}\n.cartoes-etapas{display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr)); gap: 0.6rem; margin-bottom: 1rem;}\n.cartao-etapa{display: flex; gap: 0.6rem; align-items: flex-start; text-decoration: none; color: var(--texto); background: #fff; border: 1px solid var(--borda); border-left: 4px solid #c9d6d3; border-radius: 8px; padding: 0.65rem 0.8rem; min-width: 0;}\n.cartao-etapa:hover{border-color: var(--verde);}\n.cartao-etapa .sidebar-num{background: #c9d6d3; margin-top: 2px;}\n.cartao-etapa.estado-feito{border-left-color: var(--verde);}\n.cartao-etapa.estado-feito .sidebar-num{background: var(--verde);}\n.cartao-etapa.estado-andamento{border-left-color: var(--amarelo);}\n.cartao-etapa.estado-andamento .sidebar-num{background: var(--amarelo);}\n.cartao-etapa b{display: block; color: var(--teal); font-size: 0.95rem;}\n.cartao-etapa small{display: block; font-size: 0.8rem;}\ndetails.sobre > summary{cursor: pointer;}\ndetails.sobre > summary h2{display: inline;}\n.fluxo-metodo{counter-reset: f; list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 0.6rem; margin: 0.8rem 0;}\n.fluxo-metodo li{counter-increment: f; background: var(--verde-claro); border-radius: 8px; padding: 0.7rem 0.8rem 0.7rem 2.6rem; position: relative; font-size: 0.86rem;}\n.fluxo-metodo li::before{content: counter(f); position: absolute; left: 0.7rem; top: 0.7rem; width: 24px; height: 24px; border-radius: 50%; background: var(--verde); color: #fff; font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 0.8rem;}\n.fluxo-metodo b{display: block; color: var(--teal);}\n.fluxos-coluna{background: #fff; border: 1px solid var(--borda); border-radius: 8px; padding: 1rem 1.1rem; margin-bottom: 1rem; min-width: 0;}\n.fluxos-coluna h3{margin-top: 0; font-size: 1.05rem; color: var(--teal);}\n.fluxo-tipo{margin-bottom: 0.7rem;}\n.fluxo-tipo h4{font-size: 0.86rem; display: flex; align-items: center; gap: 0.4rem; color: var(--suave); margin-bottom: 0.25rem;}\n.fluxo-energia h4{color: #b5462f;}\n.fluxo-material h4{color: var(--teal);}\n.fluxo-sinal h4{color: #2f6fb3;}\n.fluxo-item{display: flex; gap: 0.3rem; margin-bottom: 0.3rem;}\n.caixa-preta-area{overflow-x: auto;}\n.caixa-preta{width: 100%; max-width: 760px; min-width: 520px; height: auto; display: block; margin: 0 auto;}\n.legenda-fluxos{display: flex; gap: 1rem; flex-wrap: wrap; font-size: 0.82rem; color: var(--suave);}\n.legenda-fluxos span{display: inline-flex; align-items: center; gap: 0.3rem;}\n.abas-estruturas{display: flex; gap: 0.35rem; flex-wrap: wrap; border-bottom: 1px solid var(--borda); padding-bottom: 0.6rem; margin-bottom: 0.7rem;}\n.aba{font: inherit; font-size: 0.9rem; cursor: pointer; border: 1px solid var(--borda); background: #fff; border-radius: 16px; padding: 0.3rem 0.85rem; color: var(--texto); max-width: 100%;}\n.aba.ativa{background: var(--teal); color: #fff; border-color: var(--teal);}\n.estrutura-campos{display: grid; grid-template-columns: minmax(min(100%, 200px), 1fr) minmax(min(100%, 300px), 2fr); gap: 0.6rem 1rem;}\n.card-editor{padding: 0.7rem;}\n.arvore-funcoes,.arvore-funcoes ol{list-style: none; padding-left: 1rem;}\n.arvore-funcoes{padding-left: 0;}\n.arvore-funcoes li{margin: 0.18rem 0;}\n.tag-nivel{font-size: 0.72rem; color: var(--suave); background: #f0f4f3; border-radius: 8px; padding: 0 6px; margin-left: 4px;}\n.editor-diagrama{display: flex; flex-direction: column; gap: 0.45rem;}\n.dg-barra{display: flex; gap: 0.5rem 1rem; flex-wrap: wrap; align-items: center;}\n.dg-grupo{display: flex; gap: 0.3rem; flex-wrap: wrap; align-items: center;}\n.dg-rotulo{font-size: 0.82rem; color: var(--suave); font-weight: 600;}\n.dg-tipo.ativo{color: #fff;}\n.dg-tipo-energia.ativo{background: #b5462f; border-color: #b5462f;}\n.dg-tipo-material.ativo{background: var(--teal); border-color: var(--teal);}\n.dg-tipo-sinal.ativo{background: #2f6fb3; border-color: #2f6fb3;}\n.dg-menu{position: relative;}\n.dg-menu > summary{list-style: none;}\n.dg-menu > summary::-webkit-details-marker{display: none;}\n.dg-menu > div{position: absolute; z-index: 20; top: calc(100% + 4px); left: 0; background: #fff; border: 1px solid var(--borda); border-radius: 8px; box-shadow: 0 6px 18px rgba(0,0,0,.12); display: flex; flex-direction: column; min-width: 190px; padding: 0.3rem;}\n.dg-menu > div button{font: inherit; font-size: 0.88rem; text-align: left; background: none; border: 0; padding: 0.4rem 0.6rem; border-radius: 5px; cursor: pointer;}\n.dg-menu > div button:hover{background: var(--verde-claro);}\n.dg-trilha{display: flex; flex-wrap: wrap; gap: 0.2rem 0.35rem; align-items: center; font-size: 0.85rem; color: var(--suave);}\n.dg-trilha button{font: inherit; background: none; border: 0; color: var(--verde-escuro); cursor: pointer; padding: 0.1rem 0.25rem; border-radius: 4px;}\n.dg-trilha button:hover{background: var(--verde-claro);}\n.dg-trilha button.atual{color: var(--teal); font-weight: 700; background: var(--verde-claro);}\n.dg-aviso{min-height: 1.3em; font-size: 0.85rem; color: #7a5a00;}\n.dg-aviso:empty{min-height: 0;}\n.dg-aviso.pisca{color: var(--perigo);}\n.dg-corpo{display: grid; grid-template-columns: minmax(0, 1fr) 280px; gap: 0.6rem;}\n.dg-tela{position: relative; min-width: 0;}\n.dg-svg{display: block; width: 100%; height: clamp(380px, 64vh, 680px); background: #fff; border: 1px solid var(--borda); border-radius: 8px; touch-action: none; user-select: none; -webkit-user-select: none; cursor: grab; outline: none;\n  background-image: radial-gradient(#e4ebe9 1px, transparent 1px); background-size: 20px 20px; font-family: 'Segoe UI', Roboto, Arial, sans-serif;}\n.dg-svg:focus-visible{box-shadow: 0 0 0 2px rgba(64,149,128,.35);}\n.dg-svg:active{cursor: grabbing;}\n.dg-modo-ligar .dg-svg{cursor: crosshair;}\n.dg-no{cursor: move;}\n.dg-modo-ligar .dg-no,.dg-modo-ligar .dg-porta{cursor: pointer;}\n.dg-modo-ligar .dg-no:hover rect:first-of-type{stroke: var(--amarelo);}\n.dg-lig{cursor: pointer;}\n.dg-redim{cursor: nwse-resize;}\n.dg-legenda{position: absolute; left: 8px; bottom: 8px; display: flex; gap: 0.7rem; flex-wrap: wrap; background: rgba(255,255,255,.9); border: 1px solid var(--borda); border-radius: 6px; padding: 0.2rem 0.5rem; font-size: 0.76rem; color: var(--suave); pointer-events: none;}\n.dg-legenda span{display: inline-flex; align-items: center; gap: 0.25rem;}\n.dg-painel{background: #fbfdfc; border: 1px solid var(--borda); border-radius: 8px; padding: 0.8rem; font-size: 0.88rem; min-width: 0; overflow-y: auto; max-height: clamp(380px, 64vh, 680px);}\n.dg-painel h4{color: var(--teal); font-size: 0.95rem; margin-bottom: 0.2rem;}\n.dg-painel label{margin-top: 0.5rem;}\n.dg-painel small{font-weight: 400;}\n.dg-tag{font-size: 0.8rem; color: var(--suave); margin-bottom: 0.3rem; overflow-wrap: anywhere;}\n.dg-acoes{display: flex; gap: 0.35rem; flex-wrap: wrap; margin-top: 0.7rem;}\n.dg-dica{font-size: 0.8rem; color: var(--suave); margin-top: 0.6rem;}\n.dg-ajuda{padding-left: 1.1rem; font-size: 0.82rem; margin-bottom: 0.6rem;}\n.dg-ajuda li{margin-bottom: 0.25rem;}\n.dg-alerta{background: #fff6df; border-left: 4px solid var(--amarelo); padding: 0.4rem 0.6rem; font-size: 0.82rem; margin: 0.5rem 0;}\n.dg-sugestoes{display: flex; flex-wrap: wrap; gap: 0.3rem;}\n.dg-tipos{border: 0; margin-top: 0.5rem;}\n.dg-tipos legend{font-size: 0.86rem; font-weight: 600; color: var(--suave);}\n.dg-radio{display: flex !important; align-items: center; gap: 0.4rem; font-weight: 400 !important; color: var(--texto) !important; margin-top: 0.25rem !important; cursor: pointer;}\n.grade-principios{display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr)); gap: 0.7rem;}\n.principio{display: flex; flex-direction: column; border: 1px solid var(--borda); border-radius: 8px; background: #fbfdfc; overflow: hidden; min-width: 0;}\n.principio-foto{position: relative; height: 130px; background: #f0f4f3; display: flex; align-items: center; justify-content: center;}\n.principio-foto img{max-height: 130px; width: 100%; object-fit: contain; background: #fff;}\n.foto-vazia{font: inherit; border: 0; background: none; cursor: pointer; color: var(--suave); display: flex; flex-direction: column; align-items: center; gap: 0.15rem; font-size: 1.5rem; width: 100%; height: 100%;}\n.foto-vazia span{font-size: 0.8rem;}\n.foto-vazia:hover{background: var(--verde-claro); color: var(--teal);}\n.foto-acoes{position: absolute; right: 6px; bottom: 6px; display: flex; gap: 4px;}\n.foto-acoes button{font: inherit; font-size: 0.75rem; border: 1px solid var(--borda); background: rgba(255,255,255,.92); border-radius: 5px; padding: 1px 7px; cursor: pointer;}\n.principio-campos{padding: 0.6rem; display: flex; flex-direction: column; gap: 0.4rem;}\n.principio-linha{display: flex; gap: 0.35rem; align-items: center;}\n.principio-linha input{font-weight: 600;}\n.ordem{flex: 0 0 22px; width: 22px; height: 22px; border-radius: 50%; background: var(--teal); color: #fff; font-size: 0.75rem; font-weight: 700; display: flex; align-items: center; justify-content: center;}\n.principio-acoes{display: flex; gap: 0.2rem; justify-content: flex-end;}\n.principio-novo{font: inherit; border: 2px dashed var(--borda); background: none; border-radius: 8px; color: var(--verde-escuro); font-weight: 600; cursor: pointer; min-height: 120px;}\n.principio-novo:hover{border-color: var(--verde); background: var(--verde-claro);}\n.img-faltando{font-size: 0.75rem; color: var(--suave);}\n.variantes{display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 0.6rem;}\n.variante{font: inherit; display: inline-flex; align-items: center; gap: 0.45rem; cursor: pointer; border: 2px solid var(--borda); background: #fff; border-radius: 20px; padding: 0.3rem 0.85rem 0.3rem 0.5rem; font-size: 0.9rem; font-weight: 600; color: var(--texto); max-width: 100%;}\n.variante b{width: 14px; height: 14px; border-radius: 50%; background: var(--cor); flex: none;}\n.variante small{font-weight: 400; font-size: 0.75rem;}\n.variante.ativa{border-color: var(--cor); box-shadow: 0 0 0 2px color-mix(in srgb, var(--cor) 25%, transparent);}\n.variante-edicao{display: grid; grid-template-columns: minmax(min(100%, 180px), 1fr) minmax(min(100%, 260px), 2fr) auto auto; gap: 0.5rem 0.8rem; align-items: end;}\n.variante-edicao .botoes{margin: 0;}\n.card-matriz{padding-bottom: 0.6rem;}\n.mm-rolagem{overflow-x: auto; -webkit-overflow-scrolling: touch;}\n.mm-envoltorio{position: relative; width: max-content; min-width: 100%;}\n.matriz-morfologica{border-collapse: separate; border-spacing: 6px; position: relative; z-index: 1;}\n.matriz-morfologica thead th{background: var(--verde); color: #fff; font-size: 0.8rem; padding: 0.35rem 0.5rem; border-radius: 5px; text-align: center;}\n.matriz-morfologica thead th:first-child{text-align: left;}\n.matriz-morfologica tbody th{background: var(--verde-claro); color: var(--teal); font-size: 0.86rem; text-align: left; padding: 0.4rem 0.6rem; border-radius: 6px; width: 190px; min-width: 150px; max-width: 220px; vertical-align: middle;}\n.matriz-morfologica td{padding: 0; vertical-align: middle;}\n.mm-cel{font: inherit; position: relative; width: 150px; min-height: 64px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.2rem; text-align: center;\n  cursor: pointer; background: rgba(255,255,255,.88); border: 1px solid var(--borda); border-radius: 8px; padding: 0.4rem; font-size: 0.82rem; color: var(--texto);}\n.mm-cel:hover{border-color: var(--verde);}\n.mm-cel.escolhida{border: 3px solid var(--cor); padding: calc(0.4rem - 2px); font-weight: 600; background: color-mix(in srgb, var(--cor) 8%, #fff);}\n.mm-cel.conflito{outline: 2px dashed var(--perigo); outline-offset: 2px;}\n.mm-cel img{max-height: 54px; max-width: 100%; object-fit: contain;}\n.mm-pontos{display: flex; gap: 3px; justify-content: center; font-style: normal;}\n.mm-pontos b{width: 9px; height: 9px; border-radius: 50%; display: block;}\n.mm-alerta{position: absolute; top: 2px; right: 5px; font-style: normal; color: var(--perigo);}\n.mm-vazia{text-align: center;}\n.mm-linhas{position: absolute; left: 0; top: 0; pointer-events: none; z-index: 0;}\n.combinacao{border: 1px solid var(--borda); border-radius: 8px; padding: 0.5rem 0.7rem; margin-top: 0.5rem; display: flex; gap: 0.6rem; align-items: center; justify-content: space-between; flex-wrap: wrap;}\n.combinacao ol{list-style: none; padding: 0; font-size: 0.84rem; flex: 1 1 260px; display: flex; flex-wrap: wrap; gap: 0.15rem 0.8rem;}\n.grade-concepcao{display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 180px), 1fr)); gap: 0.6rem;}\n.concepcao-item{border: 1px solid var(--borda); border-radius: 8px; overflow: hidden; background: #fbfdfc; margin: 0;}\n.concepcao-item img,.sem-foto{height: 110px; width: 100%; object-fit: contain; background: #fff; display: flex; align-items: center; justify-content: center; color: #9aa7a5; font-size: 0.8rem;}\n.concepcao-item figcaption{padding: 0.45rem 0.6rem; font-size: 0.8rem; color: var(--suave);}\n.concepcao-item figcaption b{display: block; color: var(--texto); font-size: 0.9rem;}\n.grade-esbocos{display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr)); gap: 0.7rem;}\n.esboco{position: relative; margin: 0; border: 1px solid var(--borda); border-radius: 8px; padding: 0.4rem; background: #fff;}\n.esboco img{width: 100%; height: 180px; object-fit: contain; display: block; margin-bottom: 0.3rem;}\n.esboco .btn-icone{position: absolute; top: 6px; right: 6px; background: #fff;}\n.relatorio-acoes{display: flex; gap: 0.5rem; flex-wrap: wrap;}\n.relatorio-previa{overflow-x: auto;}\n.etapa-nav{display: flex; justify-content: space-between; gap: 0.8rem; flex-wrap: wrap; max-width: 1240px; width: 100%; margin: 0.2rem auto 1.5rem; padding: 0 20px;}\n.etapa-nav:empty{display: none;}\n.etapa-nav .btn{flex-direction: column; align-items: flex-start; gap: 0; padding: 0.6rem 1rem; white-space: normal;}\n.etapa-nav .btn small{font-size: 0.7rem; font-weight: 600; opacity: .85; text-transform: uppercase; letter-spacing: .04em; color: inherit;}\n.etapa-nav .etapa-nav-proxima{margin-left: auto; align-items: flex-end; text-align: right;}\n.footer{background: var(--teal); color: #d8e9e5; padding: 1rem 0; font-size: 0.82rem; text-align: center; margin-top: auto;}\n.footer p{margin: 0.25rem 0;}\n.footer a{color: var(--limao); overflow-wrap: anywhere;}\n.footer-logos{display: inline-flex; gap: 1.2rem; flex-wrap: wrap; justify-content: center; background: #fff; border-radius: 8px; padding: 0.4rem 0.8rem; margin-bottom: 0.4rem; max-width: 100%;}\n.footer-logos img{height: 44px; width: auto;}\n.footer-credits{line-height: 1.5;}\n.aviso-flutuante{position: fixed; left: 50%; bottom: 1.2rem; transform: translate(-50%, 30px); z-index: 100; max-width: min(92vw, 560px); background: var(--teal); color: #fff;\n  padding: 0.65rem 1rem; border-radius: 8px; box-shadow: 0 6px 20px rgba(0,0,0,.2); font-size: 0.9rem; transition: transform .25s, opacity .25s; pointer-events: none; opacity: 0; visibility: hidden;}\n.aviso-flutuante.visivel{transform: translate(-50%, 0); opacity: 1; visibility: visible;}\n.aviso-flutuante.erro{background: var(--perigo);}\n:where(.ate-1100) .dg-corpo{grid-template-columns: 1fr;}\n:where(.ate-1100) .dg-painel{max-height: none;}\n:where(.ate-1100) .variante-edicao{grid-template-columns: 1fr 1fr;}\n:where(.ate-900) .sidebar-toggle{display: inline-block;}\n:where(.ate-900) .sidebar{position: fixed; left: 0; top: var(--topbar); transform: translateX(-105%); transition: transform .2s; box-shadow: 4px 0 20px rgba(0,0,0,.2);}\n:where(.ate-900) gp-corpo.sidebar-aberta .sidebar{transform: none;}\n:where(.ate-900) gp-corpo.sidebar-aberta .sidebar-fundo{display: block; position: fixed; inset: var(--topbar) 0 0 0; background: rgba(0,0,0,.3); z-index: 35;}\n:where(.ate-900) .container{padding: 0 14px;}\n:where(.ate-900) .etapa-nav{padding: 0 14px;}\n:where(.ate-900) .card{padding: 0.9rem;}\n:where(.ate-900) .topbar-selo{display: none;}\n:where(.ate-600) .topbar{gap: 0.5rem; padding: 0 0.6rem;}\n:where(.ate-600) .topbar-marca span{display: none;}\n:where(.ate-600) .topbar-projeto{padding-left: 0.5rem;}\n:where(.ate-600) .topbar-zip{padding: 0.4rem 0.6rem; font-size: 0.82rem;}\n:where(.ate-600) .page-titulo h1{font-size: 1.22rem;}\n:where(.ate-600) .etapa-nav .btn{flex: 1 1 100%;}\n:where(.ate-600) .etapa-nav .etapa-nav-proxima{order: -1;}\n:where(.ate-600) .btn{white-space: normal;}\n:where(.ate-600) .estrutura-campos,:where(.ate-600) .variante-edicao{grid-template-columns: 1fr;}\n:where(.ate-600) .dg-svg{height: 62vh;}\n:where(.ate-600) .mm-cel{width: 120px;}\n:where(.ate-600) .matriz-morfologica tbody th{width: 130px; min-width: 120px;}\n:where(.ate-600) .footer-logos img{height: 34px;}\n\n.tabela td input[type=text]{min-width: 170px;}\n.tabela td:first-child input[type=text]{min-width: 260px;}\n.topbar .topbar-zip{white-space: nowrap; flex: none;}\n.tipo-projeto{margin-top: 0.9rem;}\n.tipo-rotulo{font-size: 0.86rem; font-weight: 600; color: var(--suave); display: block; margin-bottom: 0.35rem;}\n.tipos{display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.25rem;}\n.tipo{font: inherit; font-size: 0.88rem; cursor: pointer; border: 1px solid var(--borda); background: #fff; color: var(--texto); border-radius: 18px; padding: 0.3rem 0.8rem; max-width: 100%;}\n.tipo:hover{border-color: var(--verde);}\n.tipo.ativo{background: var(--teal); border-color: var(--teal); color: #fff; font-weight: 600;}\n.preencher{border-left: 5px solid var(--limao);}\n.preencher details > summary{cursor: pointer; font-weight: 600; color: var(--verde-escuro); font-size: 0.9rem;}\n.lista-preenchido{margin-top: 0.4rem; font-size: 0.88rem;}\n.lista-preenchido li{margin-bottom: 0.2rem;}\n.pendencias{list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.35rem;}\n.pendencias li{display: flex; gap: 0.6rem; align-items: baseline; flex-wrap: wrap; padding: 0.45rem 0.6rem; border-radius: 6px; background: #f7faf9; font-size: 0.9rem;}\n.pendencias li > span:nth-child(2){flex: 1 1 260px; min-width: 0;}\n.pend-sinal{flex: 0 0 20px; width: 20px; height: 20px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.78rem; color: #fff; background: #9fb3ae;}\n.pend-alta{background: #fdf0ef !important;}\n.pend-alta .pend-sinal{background: var(--perigo);}\n.pend-media{background: #fff8e6 !important;}\n.pend-media .pend-sinal{background: var(--amarelo);}\n.pend-info .pend-sinal{background: #2f6fb3;}\n.barra-maturidade{display: flex; height: 14px; border-radius: 7px; overflow: hidden; background: #e3ecea; margin: 0.3rem 0 0.5rem;}\n.barra-maturidade i{display: block; height: 100%;}\n.resp-mat-mercado{background: #e9f6ee;}\n.resp-mat-adaptar{background: #fff6df;}\n.resp-mat-desenvolver{background: #fdeceb;}\n.chip-fixo{display: inline-flex; align-items: center; gap: 0.25rem; background: var(--verde-claro); border-radius: 14px; padding: 0 0 0 0.5rem; margin: 0.1rem 0.25rem 0.1rem 0; font-size: 0.84rem;}\n.chip-fixo .btn-icone{width: 24px; height: 24px; flex-basis: 24px;}\n.tabela td.pior-nos{color: var(--perigo); font-weight: 700;}\n.cartao-ia{border-left: 5px solid #2f6fb3;}\n.passos-ia{padding-left: 1.2rem; display: grid; gap: 0.6rem; font-size: 0.92rem;}\n.passos-ia textarea{margin-top: 0.35rem;}\n.ia-prompt{white-space: pre-wrap; background: #f7faf9; border: 1px solid var(--borda); border-radius: 6px; padding: 0.7rem; font-size: 0.8rem; max-height: 360px; overflow: auto; margin-top: 0.6rem;}\n.principio-mais{font-size: 0.82rem;}\n.principio-mais summary{cursor: pointer; color: var(--verde-escuro);}\n.principio-mais p{margin-top: 0.2rem; overflow-wrap: anywhere;}\n.selo-ia{background: #e3edf9; color: #1f4f86;}\n.selo-qfd{background: #e2f4ea; color: #1f5f45;}\n.chips-fluxo{margin-top: 0.25rem;}\n.chips-fluxo .chip{font-size: 0.76rem; padding: 0.1rem 0.55rem;}\n.foto-vazia{display: flex; flex-direction: row; align-items: stretch; justify-content: center; gap: 0; font-size: 1rem;}\n.foto-vazia button{font: inherit; flex: 1 1 0; border: 0; background: none; cursor: pointer; color: var(--suave); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.15rem; font-size: 1.35rem;}\n.foto-vazia button + button{border-left: 1px dashed var(--borda);}\n.foto-vazia button span{font-size: 0.76rem;}\n.foto-vazia button:hover{background: var(--verde-claro); color: var(--teal);}\n@media (hover: hover) and (pointer: fine){.so-toque{display: none !important;}}\ngp-corpo.esb-aberto{overflow: hidden;}\n.esb-fundo{position: fixed; inset: 0; z-index: 200; background: rgba(8, 40, 42, .55); display: flex; align-items: center; justify-content: center; padding: 10px;}\n.esb-janela{background: #fff; border-radius: 10px; width: min(100%, 1000px); max-height: 100%; display: flex; flex-direction: column; gap: 0.5rem; padding: 0.8rem; box-shadow: 0 10px 40px rgba(0,0,0,.3);}\n.esb-topo{display: flex; gap: 0.6rem; align-items: baseline; flex-wrap: wrap; color: var(--teal);}\n.esb-dica{font-size: 0.82rem; color: var(--suave);}\n.esb-ferramentas{display: flex; gap: 0.4rem; align-items: center; flex-wrap: wrap;}\n.esb-cor{width: 32px; height: 32px; border-radius: 50%; border: 3px solid #fff; box-shadow: 0 0 0 1px var(--borda); background: var(--c, #fff); cursor: pointer; font-size: 0.9rem;}\n.esb-cor.ativa{box-shadow: 0 0 0 3px var(--limao);}\n.esb-espessura{display: inline-flex; align-items: center; gap: 0.3rem; font-weight: 400;}\n.esb-area{flex: 1 1 auto; min-height: 0; display: flex; justify-content: center;}\n.esb-area canvas{width: 100%; max-height: calc(100dvh - 200px); aspect-ratio: 3 / 2; object-fit: contain; border: 1px solid var(--borda); border-radius: 6px; touch-action: none; cursor: crosshair; background: #fff;}\n.esb-rodape{display: flex; justify-content: flex-end; gap: 0.5rem; flex-wrap: wrap;}\n.principio-custo{display: flex; gap: 0.35rem;}\n.principio-custo select{flex: 1 1 50%;}\n.principio-custo input{flex: 1 1 50%;}\n.chip-bib{border-color: #b9c9e6; background: #eef3fb; color: #1f4f86;}\n.links-patentes{font-size: 0.8rem;}\n.cartao-bib > summary{cursor: pointer;}\n.cartao-bib > summary h2{display: inline;}\n.selo-biblioteca{background: #eef3fb; color: #1f4f86;}\n.tour{position: fixed; inset: 0; z-index: 300;}\n.tour-foco{position: fixed; border-radius: 8px; box-shadow: 0 0 0 9999px rgba(8, 40, 42, .55); border: 3px solid var(--limao); transition: all .2s; pointer-events: none;}\n.tour-balao{position: fixed; background: #fff; border-radius: 10px; padding: 0.8rem 0.9rem; box-shadow: 0 10px 30px rgba(0,0,0,.3); font-size: 0.92rem;}\n.tour-balao small{color: var(--suave);}\n.tour-balao p{margin: 0.2rem 0 0.6rem;}\n.tour-botoes{display: flex; justify-content: flex-end; gap: 0.4rem;}\n.tabela-fmea textarea{min-width: 150px; font-size: 0.84rem;}\n.tabela-fmea select{min-width: 54px; padding: 0.25rem;}\n.tabela-fmea tr.fmea-critico td{background: #fdf0ef;}\n.cartao-nuvem{border-left: 5px solid #2f6fb3;}\n.lista-nuvem{list-style: none; padding: 0; margin-top: 0.6rem; display: flex; flex-direction: column; gap: 0.4rem;}\n.lista-nuvem li{display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap; padding: 0.45rem 0.6rem; background: #f7faf9; border-radius: 6px;}\n.lista-nuvem li b{flex: 1 1 200px; min-width: 0; overflow-wrap: anywhere;}\n.lista-nuvem select{width: auto; max-width: 100%;}\n.nuvem-form{width: min(100%, 440px); gap: 0.6rem;}\n.nuvem-form h2{margin: 0;}\n.nuvem-erro{color: var(--perigo); font-size: 0.86rem; min-height: 1.2em; margin: 0;}\n.balao-info{display: inline-block; position: relative; font-size: 0.86rem;}\n.balao-info > summary{display: inline; cursor: pointer; color: #2f6fb3; font-weight: 600; list-style: none;}\n.balao-info > summary::-webkit-details-marker{display: none;}\n.balao-info-corpo{position: absolute; z-index: 60; left: 0; top: calc(100% + 6px); width: min(460px, calc(100vw - 40px)); background: #fff; color: var(--texto);\n  border: 1px solid var(--borda); border-left: 4px solid #2f6fb3; border-radius: 8px; box-shadow: 0 8px 26px rgba(0,0,0,.18); padding: 0.7rem 0.9rem; font-weight: 400;}\n.balao-info-corpo p,.balao-info-corpo li{margin: 0.25rem 0; line-height: 1.45;}\n.balao-info-corpo ul{padding-left: 1.1rem;}\n.balao-info-fonte{font-size: 0.78rem; color: var(--suave);}\n.nuvem-form .balao-info-corpo{position: static; width: auto; box-shadow: none; margin-top: 0.4rem;}\n:where(.ate-600) .balao-info{display: block;}\n:where(.ate-600) .balao-info-corpo{position: static; width: auto; margin-top: 0.4rem;}\n.grade-evolucao{display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 0.8rem;}\n.evolucao{border: 1px solid var(--borda); border-top: 4px solid var(--cor); border-radius: 8px; padding: 0.7rem; background: #fbfdfc; min-width: 0;}\n.evolucao h3{margin: 0 0 0.3rem; color: var(--teal);}\n.evolucao-esboco{position: relative; margin-top: 0.6rem; height: 130px; background: #f0f4f3; border-radius: 6px; display: flex; align-items: center; justify-content: center; overflow: hidden;}\n.evolucao-esboco img{max-height: 130px; width: 100%; object-fit: contain; background: #fff;}\n.evolucao-esboco .btn-icone{position: absolute; top: 6px; right: 6px; background: #fff;}\n.tabela-final .ponto-fraco{background: #fdeceb !important;}\n.resp-n1,.resp-n2{background: #fdeceb;}\n.resp-n4,.resp-n5{background: #e9f6ee;}\n.recomendacao{display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap;}\n.aviso-base{background: #eef6f8; border-left: 4px solid var(--teal); padding: 0.5rem 0.7rem; border-radius: 4px;}\n.revisao-alterada{background: #fff6dd;}\n.revisao-nova{background: #e9f6ee;}\n.revisao-removida{background: #fdeceb; text-decoration: line-through;}\n.campo-participantes{display: block; margin: 0.4rem 0 0.6rem;}\n.campo-participantes input{display: block; width: 100%; max-width: 560px; box-sizing: border-box;}\n.tabela-final select{min-width: 7.6rem;}\n.selo-terco{display: block; font-size: 0.68rem; font-weight: 600; margin-top: 2px; text-align: right;}\n.terco-superior{color: #1f5f45;}\n.terco-medio{color: #8a6d0b;}\n.terco-inferior{color: #6b7775;}\n.preenchido-auto{border-left: 4px solid var(--teal); background: #f2f9f6;}\n.preenchido-auto ul{margin: 0.3rem 0 0; padding-left: 1.2rem;}\n.pendencias-pagina{margin: 0 0 1rem;}\n.mini-foto{position: relative; width: 64px; height: 48px;}\n.mini-foto img{width: 64px; height: 48px; object-fit: cover; border-radius: 4px; background: #fff;}\n.mini-foto .btn-icone{position: absolute; top: -6px; right: -6px; background: #fff; padding: 0 4px;}\n.foto-vazia.mini{display: flex; gap: 2px; width: auto; min-height: 0;}\n.foto-vazia.mini button{padding: 4px 6px; font-size: 0.9rem; min-height: 36px;}\n.tabela-portadores tr.papel-determinante td:first-child{box-shadow: inset 4px 0 0 #2f7d57;}\n.leiaute.escolhido{box-shadow: 0 0 0 2px #2f7d57;}\n.titulo-campo{font-weight: 700; font-size: 1.02rem; color: var(--teal); border: 1px solid transparent; background: transparent; width: 100%; min-width: 0;}\n.titulo-campo:hover,.titulo-campo:focus{border-color: var(--borda); background: #fff;}\n.grafico-te{display: flex; gap: 1rem; align-items: center; flex-wrap: wrap; margin-top: 0.8rem;}\n.grafico-te p{flex: 1 1 220px; margin: 0;}\n.selo-det{color: #2f7d57; font-weight: 600;}\n.chip.chip-ativo{background: #e3f3eb; border-color: #2f7d57; color: #1f5f45; font-weight: 600;}\n.ciclo{list-style: none; padding: 0; margin: 0; display: grid; gap: 0.5rem;}\n.ciclo li{border: 1px solid var(--borda); border-left: 5px solid #c9d5d2; border-radius: 6px; padding: 0.5rem 0.7rem; display: grid; gap: 0.35rem;}\n.ciclo li.ciclo-feito{border-left-color: #2f7d57; background: #f3faf6;}\n.ciclo li.ciclo-reprovou{border-left-color: #c0392b; background: #fdf3f2;}\n.ciclo-linha{display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap;}\n.ciclo-linha b{flex: 1 1 180px;}\n.ciclo input[type=text]{width: 100%; box-sizing: border-box;}\n.custo-resumo{margin-top: 0.6rem; font-size: 1rem;}\n.resumo-adeq{display: flex; gap: 0.5rem; margin-bottom: 0.5rem;}\n.resumo-adeq span{padding: 0.25rem 0.7rem; border-radius: 999px; font-weight: 700;}\n.adeq-ok{background: #e3f3eb; color: #1f5f45;}\n.adeq-x{background: #fdeceb; color: #a12a1e;}\n.adeq-q{background: #eef1f0; color: #55625f;}\n.tabela-adeq tr.adeq-ok td:first-child{box-shadow: inset 4px 0 0 #2f7d57;}\n.tabela-adeq tr.adeq-x td:first-child{box-shadow: inset 4px 0 0 #c0392b;}\n.tabela-check td:nth-child(2){min-width: 220px;}\n.tabela-check tr.linha-alerta td{background: #fff4f2;}\n.resp-na{background: #eef1f0;}\n.tabela-partes input[type=text]{min-width: 7rem;}\n.cartao-prelim .cartoes-etapas{margin-top: 0.6rem;}\n.sidebar-link.etapa-prelim .sidebar-num{font-size: 0.7rem;}\n.link-ia{margin: 0 0 0.6rem; font-size: 0.9rem;}\n.link-ia a{color: var(--teal);}\n.leiaute .card-topo{flex-wrap: nowrap; align-items: center;}\n.leiaute .card-topo .btn-icone{flex: none;}\n.tabela-adeq .col-meta{white-space: nowrap;}\n.tabela-adeq select{min-width: 8.6rem;}\n:where(.ate-680) .tabela-check thead,:where(.ate-680) .tabela-partes thead,:where(.ate-680) .tabela-adeq thead{display: none;}\n:where(.ate-680) .tabela-check,:where(.ate-680) .tabela-check tbody,:where(.ate-680) .tabela-check tr,:where(.ate-680) .tabela-check td,:where(.ate-680) .tabela-partes,:where(.ate-680) .tabela-partes tbody,:where(.ate-680) .tabela-partes tr,:where(.ate-680) .tabela-partes td,:where(.ate-680) .tabela-adeq,:where(.ate-680) .tabela-adeq tbody,:where(.ate-680) .tabela-adeq tr,:where(.ate-680) .tabela-adeq td{display: block; width: 100%; box-sizing: border-box;}\n:where(.ate-680) .tabela-check tr,:where(.ate-680) .tabela-partes tbody tr,:where(.ate-680) .tabela-adeq tr{border: 1px solid var(--borda); border-radius: 8px; margin-bottom: 0.6rem; padding: 0.4rem 0.5rem; background: #fff;}\n:where(.ate-680) .tabela-check td,:where(.ate-680) .tabela-partes td,:where(.ate-680) .tabela-adeq td{border: 0 !important; padding: 0.2rem 0 !important; min-width: 0 !important;}\n:where(.ate-680) .tabela-partes td[data-rotulo]:not([data-rotulo=\"\"])::before,:where(.ate-680) .tabela-adeq td[data-rotulo]::before{content: attr(data-rotulo); display: block; font-size: 0.72rem; color: #55625f; text-transform: uppercase; letter-spacing: .04em;}\n:where(.ate-680) .tabela-partes tfoot,:where(.ate-680) .tabela-partes tfoot tr{display: block;}\n:where(.ate-680) .tabela-partes tfoot th,:where(.ate-680) .tabela-partes tfoot td{display: inline-block; border: 0;}\n:where(.ate-680) .tabela-check select,:where(.ate-680) .tabela-check input,:where(.ate-680) .tabela-partes input,:where(.ate-680) .tabela-partes select,:where(.ate-680) .tabela-adeq input,:where(.ate-680) .tabela-adeq select{width: 100% !important;}\n:where(.ate-680) .tabela-adeq .col-meta{white-space: normal;}\n:where(.ate-680) .tabela-partes tbody tr{display: grid !important; grid-template-columns: 1fr 1fr; column-gap: 0.6rem;}\n:where(.ate-680) .tabela-partes tbody td:first-child{grid-column: 1 / -1;}\n:where(.ate-680) .tabela-partes td input,:where(.ate-680) .tabela-adeq td input{max-width: none !important; min-width: 0 !important;}\n:where(.ate-680) .tabela-partes td.col-acao{text-align: right;}\n:where(.ate-680) .tabela-partes td,:where(.ate-680) .tabela-adeq td,:where(.ate-680) .tabela-check td{width: auto !important;}\n.indicacao{display: flex; gap: 0.4rem; align-items: center; flex-wrap: wrap; margin-top: 0.3rem;}\n.ind-ok small{color: #1f5f45;}\n.ind-x small{color: #a12a1e;}\n.janela-modo{width: min(100%, 640px); overflow-y: auto; padding: 1.1rem;}\n.janela-modo h2{margin: 0; color: var(--teal);}\n.opcoes-modo{display: grid; gap: 0.6rem;}\n.opcoes-modo .opcao{text-align: left;}\n.modo-porque{font-size: 0.88rem; background: #f3f8f6; border-radius: 8px; padding: 0.6rem 0.7rem;}\n.modo-atual{margin: 0.4rem 0 0.6rem;}\n.topbar-selo.selo-nuvem{cursor: pointer;}\n.topbar-selo.selo-enviando{background: #fff6df; border-color: #ecd9a1; color: #7a5c00;}\n.topbar-selo.selo-falta{background: #fdeceb; border-color: #f2c4bf; color: #a12a1e;}\n.faixa-nuvem{position: fixed; left: 50%; bottom: 12px; transform: translateX(-50%); z-index: 150; background: #fdeceb; color: #a12a1e; border: 1px solid #f2c4bf;\n  border-radius: 10px; padding: 0.5rem 0.7rem; display: flex; gap: 0.6rem; align-items: center; flex-wrap: wrap; max-width: calc(100% - 24px); box-shadow: 0 4px 16px rgba(0,0,0,.15);}\ngp-corpo:not(.modo-nuvem) .so-nuvem{display: none !important;}\n.lista-docs{list-style: none; padding: 0; display: grid; gap: 0.35rem;}\n.lista-docs label{display: inline-flex; gap: 0.45rem; align-items: center;}\n\n.historico{list-style: none; padding: 0; margin: 0.6rem 0 0; display: grid; gap: 0.5rem;}\n.historico li{border: 1px solid var(--borda); border-left: 5px solid #d4a017; border-radius: 6px; padding: 0.5rem 0.7rem; background: #fff; display: grid; gap: 0.35rem;}\n.historico li.hist-ok{border-left-color: #2f7d57;}\n.hist-topo{display: flex; gap: 0.5rem; align-items: baseline; flex-wrap: wrap;}\n.hist-topo b{flex: 1 1 220px;}\n.hist-topo small{color: #6b7775;}\n.hist-etapa{font-size: 0.72rem; font-weight: 700; background: #e3f3eb; color: #1f5f45; border-radius: 10px; padding: 0 7px;}\n.hist-mudanca{font-size: 0.85rem; color: #55625f; overflow-wrap: anywhere;}\n.hist-antes{text-decoration: line-through;}\n.hist-depois{color: #1d2b28; font-weight: 600;}\n.hist-campos{display: grid; grid-template-columns: minmax(130px, 170px) 1fr; gap: 0.5rem;}\n.hist-campos textarea{width: 100%; box-sizing: border-box;}\n:where(.ate-600) .hist-campos{grid-template-columns: 1fr;}\n.rodada{border: 1px solid var(--borda); border-left: 5px solid #d4a017; border-radius: 8px; padding: 0.5rem 0.8rem; margin-top: 0.6rem; background: #fff;}\n.rodada.rodada-aprovado{border-left-color: #2f7d57;}\n.rodada.rodada-reprovado{border-left-color: #c0392b;}\n.rodada > summary{cursor: pointer; display: flex; gap: 0.5rem; align-items: baseline; flex-wrap: wrap; padding: 0.2rem 0;}\n.rodada > summary small{color: #6b7775;}\n.rodada-conclusao{margin-left: auto; font-size: 0.82rem; font-weight: 600; color: #55625f;}\n.rodada h3{margin: 0.8rem 0 0.3rem; font-size: 0.98rem;}\n.rodada textarea{width: 100%; box-sizing: border-box;}\n.btn-link.perigo{color: #a12a1e;}\n.calculo{border: 1px solid var(--borda); border-radius: 8px; padding: 0.6rem 0.8rem; margin-top: 0.6rem; background: #fbfdfc;}\n.calculo .card-topo{flex-wrap: nowrap; align-items: center;}\n.memoria{margin: 0.5rem 0 0; background: #f2f7f5; border-radius: 6px; padding: 0.5rem 0.6rem; overflow-wrap: anywhere;}\n.efeitos{margin: 0.3rem 0; padding-left: 1.2rem;}\n#calc-tipo{max-width: 100%;}\n.escolha-fluxo{margin-top: .8rem;}\n.bloco-simpl .bloco-escolha{margin: .3rem 0 .6rem;}\n.bloco-sugestoes ul{list-style: none; padding: 0; margin: .4rem 0 .6rem; display: grid; gap: .4rem;}\n.bloco-sugestoes li{border: 1px solid #d5e0dd; border-radius: 6px; padding: .45rem .6rem; display: block;}\n.bloco-sugestoes li.escolhida{border-color: #409580; background: #eef7f4;}\n.bloco-sugestoes li .btn{float: right; margin-left: .5rem;}\n.bloco-sugestoes small{color: #5b6b6b;}\n.plano-testes td:first-child{white-space: nowrap;}\n.bloco-sugestoes summary{cursor: pointer; color: #085357; font-weight: 600; margin: .3rem 0;}\n.bloco-outra{display: flex; gap: .5rem; align-items: center;}\n.bloco-outra input{flex: 1; min-width: 0;}\n.bloco-outra .btn{white-space: nowrap;}\n.passos-dev{padding-left: 1.2rem; display: grid; gap: .8rem;}\n.passos-dev > li > label{display: block; margin-top: .3rem;}\n.bloco-dev h3{margin-top: 1rem;}\n.bloco-dev table input,.bloco-dev table select{width: 100%; min-width: 70px;}\n.abas-parte{display: flex; gap: .4rem; margin: 0 0 1rem; border-bottom: 2px solid #d5e0dd; flex-wrap: wrap;}\n.aba-parte{border: 1px solid #d5e0dd; border-bottom: none; background: #f4f8f7; padding: .55rem 1rem; border-radius: 8px 8px 0 0; cursor: pointer; font-weight: 600; color: #085357;}\n.aba-parte small{display: block; font-weight: 400; color: #5b6b6b;}\n.aba-parte.ativa{background: #085357; color: #fff; border-color: #085357;}\n.aba-parte.ativa small{color: #d9efe9;}\n.cartao-aceite{border-left: 4px solid #d4a017;}\n.cartao-aceite.aceite-aceito{border-left-color: #409580;}\n.cartao-aceite.aceite-recusado,.cartao-aceite.aceite-alterado{border-left-color: #c0392b;}\n.selo-aceite{font-size: .85rem; font-weight: 600; padding: .15rem .55rem; border-radius: 999px; background: #fdf3d8; color: #7a5a00;}\n.aceite-aceito .selo-aceite{background: #e3f3ee; color: #1f5f45;}\n.aceite-recusado .selo-aceite,.aceite-alterado .selo-aceite{background: #fdecea; color: #a12a1e;}\n.lista-aceite{margin: .3rem 0 .6rem 1.1rem;}\n.botoes-aceite{align-items: end;}\n.so-leitura-eletrica .editor-diagrama,.so-leitura-eletrica .dg-tela{opacity: .92;}\n.opcao-radio{display: grid; grid-template-columns: auto 1fr; column-gap: .55rem; align-items: start;}\n.opcao-radio input{grid-row: span 2; margin-top: .25rem;}\n.opcao-radio:has(input:checked){border-color: var(--verde); background: #eef7f4;}\n.janela-modo .botoes{display: flex; gap: .5rem; flex-wrap: wrap; margin-top: .4rem;}\n.selo-patente{background: #fdf0e1; color: #8a4b0f;}\n.selo-artigo{background: #f1ecfa; color: #5b3a8f;}\n.cartao-banco{border-left: 4px solid #8a4b0f;}",
corpo: "<header class=\"topbar\">\n<button type=\"button\" class=\"sidebar-toggle\" aria-label=\"Abrir o menu de etapas\" aria-expanded=\"false\"></button>\n<a href=\"#/inicio\" class=\"topbar-marca\" title=\"Início\">\n<span>Projeto Conceitual</span>\n</a>\n<span class=\"topbar-projeto\" title=\"Nome do projeto (editar no Início)\"><span id=\"topbar-projeto-nome\">Sem projeto</span></span>\n<span class=\"topbar-selo\" id=\"topbar-selo\" title=\"Os dados ficam guardados neste navegador; baixe o ZIP para levar a outro computador\">guardado no navegador</span>\n<button type=\"button\" class=\"btn btn-primary topbar-zip\" data-acao=\"baixar-zip\" title=\"Baixar o projeto completo (dados, fotos, diagramas e relatório)\">Baixar ZIP</button>\n</header>\n<div class=\"app-corpo\">\n<aside class=\"sidebar\" id=\"sidebar\">\n<nav id=\"sidebar-nav\" aria-label=\"Etapas do projeto conceitual\"></nav>\n<div class=\"sidebar-arquivo\">\n<span class=\"sidebar-arquivo-rotulo\">Arquivo do projeto</span>\n<span class=\"sidebar-arquivo-estado\" id=\"sidebar-estado\"></span>\n<button type=\"button\" class=\"sidebar-arquivo-btn\" data-acao=\"baixar-zip\">⬇ Baixar ZIP completo</button>\n<details class=\"sidebar-arquivo-mais\">\n<summary>Mais opções</summary>\n<div>\n<button type=\"button\" class=\"sidebar-arquivo-link\" data-acao=\"ir-nuvem\">☁ Nuvem da equipe</button>\n<button type=\"button\" class=\"sidebar-arquivo-link so-nuvem\" data-acao=\"baixar-zip\" data-copia=\"1\">⬇ Baixar uma cópia em ZIP</button>\n<button type=\"button\" class=\"sidebar-arquivo-link\" data-acao=\"abrir\">📂 Abrir projeto (.zip)</button>\n<button type=\"button\" class=\"sidebar-arquivo-link\" data-acao=\"importar-qfd\">⇪ Importar do QFD (.json)</button>\n<button type=\"button\" class=\"sidebar-arquivo-link\" data-acao=\"exemplo\">🚲 Carregar exemplo</button>\n<button type=\"button\" class=\"sidebar-arquivo-link\" data-acao=\"novo\">✚ Novo projeto</button>\n<button type=\"button\" class=\"sidebar-arquivo-link\" data-acao=\"tour\">❓ Como usar (tour)</button>\n</div>\n</details>\n</div>\n<a class=\"link-central\" href=\"https://ufpel-smart-agriculture.github.io/central-de-app/\" title=\"Voltar à Central de Aplicativos\" style=\"display:flex;align-items:center;gap:.45rem;padding:.7rem 1.1rem;color:inherit;font-size:.85rem;text-decoration:none;border-top:1px solid rgba(255,255,255,.18)\"><svg width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex:none\"><rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/></svg><span>Central de Aplicativos</span></a>\n</aside>\n<div class=\"sidebar-fundo\" data-acao=\"fechar-menu\"></div>\n<div class=\"app-conteudo\">\n<main class=\"main-content\" id=\"app\" tabindex=\"-1\"></main>\n<nav class=\"etapa-nav\" id=\"etapa-nav\" aria-label=\"Navegação entre etapas\"></nav>\n</div>\n</div>\n<div class=\"aviso-flutuante\" id=\"aviso\" role=\"status\" aria-live=\"polite\"></div>\n<input type=\"file\" id=\"arq-abrir\" accept=\".zip,.json,application/zip,application/json\" hidden>\n<input type=\"file\" id=\"arq-qfd\" accept=\".json,application/json\" hidden>\n<input type=\"file\" id=\"arq-imagem\" accept=\"image/*\" hidden>\n<input type=\"file\" id=\"arq-varios\" accept=\".zip,.json,application/zip,application/json\" multiple hidden>\n<input type=\"file\" id=\"arq-camera\" accept=\"image/*\" capture=\"environment\" hidden>\n<datalist id=\"dl-verbos\"></datalist>",
larguras: [600,680,900,1100],
/** Uma seção do sistema: o ambiente (janela, documento, endereço, armazenamento) vem de assets/js/conceitual-secao.js. */
abrir(AMBIENTE_) {
'use strict';
const { window, document, location, history, localStorage, PC_BASE } = AMBIENTE_;
// ==== js/icones.js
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

// ==== js/dados.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * ============================================================================
 * PROJETO CONCEITUAL — MODELO DE DADOS, ARMAZENAMENTO E CÁLCULOS
 * ============================================================================
 *
 * Roteiro do projeto conceitual de Spagnolo (2011, Fig. 11), com base em Pahl et al. (2005)
 * e Reis (2003):
 *   1 Verificar o escopo do problema (especificações, restrições, abstração orientada)
 *   2 Estabelecer a estrutura funcional (função global, estruturas alternativas, seleção — Ferreira, 1997)
 *   3 Pesquisar princípios de solução (métodos convencionais, intuitivos e discursivos — Quadro 1)
 *   4 Combinar princípios de solução (matriz morfológica)
 *   5 Selecionar e avaliar concepções (viabilidade, tecnologia, passa/não passa, matriz de avaliação)
 *   6 Evoluir a concepção selecionada
 *
 * O projeto fica no navegador (localStorage); as fotos e esboços ficam no IndexedDB e vão no ZIP.
 */

'use strict';

const PC_VERSAO = 2;
const PC_CHAVE = 'pc_projeto';

const TIPOS_FLUXO = { energia: 'Energia', material: 'Material', sinal: 'Sinal' };
const TIPOS_NO = { funcao: 'Função', externo: 'Bloco lateral (externo)' };

/** Tipo de projeto: muda o catálogo, os modelos de estrutura e os fluxos sugeridos. */
const TIPOS_PROJETO = {
    mecanico: { nome: 'Mecânico', icone: '⚙', exemplo: 'máquina, mecanismo, estrutura, roda' },
    eletrico: { nome: 'Elétrico', icone: '⚡', exemplo: 'quadro elétrico, energia solar, motor, instalação' },
    automacao: { nome: 'Automação / eletrônico', icone: '🔌', exemplo: 'sensores, controlador, IoT, embarcado' },
    agricola: { nome: 'Máquina agrícola', icone: '🌱', exemplo: 'semeadora, pulverizador, colhedora, secador' },
    misto: { nome: 'Misto (mecânico + elétrico + automação)', icone: '🧩', exemplo: 'máquina com motor elétrico e controle' }
};

/** Maturidade do princípio de solução (alimenta a análise de TRL no Gestão de Projetos). */
const MATURIDADES = {
    mercado: { nome: 'Existe pronto no mercado', trl: '7 a 9', cor: '#409580' },
    adaptar: { nome: 'Existe, mas precisa adaptar', trl: '4 a 6', cor: '#d4a017' },
    desenvolver: { nome: 'Precisa ser desenvolvido', trl: '1 a 3', cor: '#c0392b' }
};
/** Custo relativo do princípio (quando não se sabe o valor em R$). */
const CUSTOS = { baixo: { nome: 'Barato', peso: 1 }, medio: { nome: 'Médio', peso: 5 }, alto: { nome: 'Caro', peso: 10 } };
const ORIGENS_PRINCIPIO = { manual: 'equipe', catalogo: 'catálogo', ia: 'IA', qfd: 'ideia do QFD', biblioteca: 'biblioteca', modulo: 'solução existente', patente: 'patente', artigo: 'artigo' };

/** Quadro 1 — métodos de busca por princípios de solução (Reis, 2003, apud Spagnolo, 2011) */
const METODOS_BUSCA = {
    convencionais: { rotulo: 'Convencionais', itens: ['Pesquisa bibliográfica', 'Análise de sistemas naturais', 'Análise de sistemas técnicos existentes', 'Analogias', 'Medições e testes em modelos'] },
    intuitivos: { rotulo: 'Intuitivos', itens: ['Brainstorming', 'Método 635', 'Método Delphi', 'Sinergia', 'Analogia direta', 'Analogia simbólica', 'Combinação de métodos'] },
    discursivos: { rotulo: 'Discursivos', itens: ['Estudo sistemático de sistemas técnicos', 'Esquemas de classificação', 'Catálogo de projeto', 'TRIZ', 'Matriz morfológica'] }
};

/** Passos da abstração orientada (Pahl et al., 2005, como em Spagnolo, 2011, 5.2.1) */
const PASSOS_ABSTRACAO = [
    'Omitir preferências pessoais',
    'Omitir requisitos sem relação direta com a função e com as restrições essenciais',
    'Transformar informações quantitativas em qualitativas e reduzi-las ao essencial',
    'Generalizar os requisitos do passo anterior',
    'Formular o problema sem inclusão de solução'
];

/** Diretrizes para a estrutura funcional (Back et al., 2008) e para variá-la (Pahl et al., 2005) */
const DIRETRIZES_ESTRUTURA = [
    'Decompor a função global em funções parciais identificadas nas especificações ou nas interfaces; cada declaração com um verbo e um substantivo.',
    'Se uma função parcial não permitir identificar um princípio de solução, decompô-la até o nível de funções elementares.',
    'Identificar as entradas e saídas de cada bloco, indicando em cada seta se é energia, material ou sinal.',
    'Começar pelo fluxo principal e depois completar com os fluxos auxiliares.',
    'Verificar em cada nível se há princípios de solução ou módulos de outros sistemas que possam ser adaptados.',
    'Havendo estruturas alternativas, comparar cada uma com as especificações e selecionar e otimizar a melhor.'
];
const VARIACOES_ESTRUTURA = ['Dividir ou combinar as subfunções', 'Mudar a disposição de subfunções individuais', 'Variar o tipo de ligação (série ou paralelo)', 'Alterar as fronteiras do sistema',
    'Variar o arranjo do sistema: um elemento central para várias unidades, um por unidade ou vários por unidade (ex.: um dosador para várias linhas, um por linha, vários por linha — Reis, 2003)'];

/** Disponibilidade de tecnologia (Reis, 2003): perguntas padrão */
const PERGUNTAS_TECNOLOGIA = [
    'A tecnologia pode ser produzida por processos conhecidos?',
    'Os parâmetros funcionais críticos são conhecidos?',
    'A sensibilidade dos parâmetros operacionais é conhecida?',
    'Os modos de falha são conhecidos?'
];

/** Cores das concepções (variantes) na matriz morfológica */
const CORES_VARIANTES = ['#409580', '#d4a017', '#c0392b', '#2f6fb3', '#8e44ad', '#e67e22', '#16a085', '#7f8c8d'];

// ============================================================================
// UTILITÁRIOS
// ============================================================================

function uid(pref = 'id') {
    return pref + '_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-3);
}
function esc(t) {
    return String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
const escAttr = esc;
function semAcento(t) {
    return String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
function clonar(o) { return JSON.parse(JSON.stringify(o)); }
function txt(x, max = 2000) { return String(x ?? '').slice(0, max); }
function lista(x) { return Array.isArray(x) ? x : []; }

// ============================================================================
// MODELO
// ============================================================================

function criarFluxos() { return { energia: [], material: [], sinal: [] }; }

function criarProjetoVazio() {
    return {
        schemaVersion: PC_VERSAO,
        projeto: { nome: '', cliente: '', instituicao: '', responsavel: '', equipe: [] },
        origemQFD: null,                 // { arquivo, importadoEm }
        tipoProjeto: '',                 // chave de TIPOS_PROJETO
        fluxo: '',                       // '' = completo (Pahl, Reis); 'simplificado' = elétrico/eletrônico/automação (Marwedel)
        blocos: {},                      // fluxo simplificado: { [funcId]: { decisao: 'reuso'|'desenvolver', principioId, alocacao: 'hw'|'sw'|'hwsw', plataforma, testes } }
        qfdBackup: null,                 // backup completo do QFD (vai para o Gestão de Projetos junto com as funções)
        concorrentes: [],                // { id, nome, idQFD, notas: { [necessidadeId]: 1..5 } }
        notasNosso: {},                  // notas do nosso produto atual no QFD { [necessidadeId]: 1..5 }
        referencias: [],                 // estado da técnica do QFD { id, tipo, identificacao, titulo, resumo, link }
        ideiasQFD: [],                   // caderno de ideias do QFD { id, titulo, descricao, status, especIds }
        ia: { importadoEm: '', resumo: '' },
        funcoesQFD: [],                  // requisitos "formadores de função" do QFD
        ultimoPreenchimento: null,
        baseAnterior: null,              // { nome, em } quando o projeto partiu de outro (revisão das especificações)
        preliminar: preliminarVazio(),   // fase 3 de Reis (2003): leiautes, verificações, protótipo, adequação
        fmea: [],                        // FMEA da concepção { id, funcId, modo, efeito, causa, s, o, d, acao }
        // 1 Escopo
        especificacoes: [],              // { id, codigo, descricao, sentido, meta, unidade, avaliacao, aspectos, peso, dificuldade, origem, ehCusto, funcao, funcoesIds }
        necessidades: [],                // requisitos dos clientes { id, descricao, peso }
        restricoes: [],                  // { id, texto }
        abstracao: ['', '', '', '', ''],
        formulacao: '',
        // 2 Estrutura funcional
        funcaoGlobal: { nome: '', entradas: criarFluxos(), saidas: criarFluxos() },
        estruturas: [],                  // ver criarEstrutura()
        estruturaEscolhida: null,
        diretrizes: {},                  // { indice: true } diretrizes de Back et al. aplicadas
        selecaoEstrutura: { tecnicos: {}, custos: [], notasCusto: {} }, // Ferreira (1997)
        // 3 e 4 Princípios e matriz morfológica (por estrutura escolhida, chave = id da função)
        principios: {},                  // { [funcId]: [ { id, nome, descricao, imagem, metodo, sugerido, origem, maturidade, concorrentes, fonte, imagemUrl, vantagens, desvantagens } ] }
        incompatibilidades: [],          // { id, a, b, nota }  (ids de princípios)
        variantes: [],                   // { id, nome, cor, escolhas: { [funcId]: princId }, descricao }
        // 5 Seleção (Reis, 2003)
        selecao: {
            viabilidade: {},             // { [varId]: { estado: 'viavel'|'condicional'|'nao', razao } }
            tecnologia: { perguntas: PERGUNTAS_TECNOLOGIA.map(t => ({ id: uid('pt'), texto: t })), respostas: {} },
            passa: { perguntas: [], respostas: {} },
            avaliacao: { referencia: null, criterios: [], notas: {} },
            evolucao: {},                // Reis 2.6 { [varId]: { massa, dimensoes, observacoes, imagem } }
            final: { notas: {}, participantes: '' } // Reis 2.7 { notas: { [varId]: { [especId]: 1..5 } } }
        },
        // 6 Concepção
        concepcao: { varianteId: null, descricao: '', imagens: [], complementos: [], proximosPassos: '' },
        etapasConcluidas: [],
        metadata: { criado: new Date().toISOString(), modificado: new Date().toISOString() }
    };
}

/** Estrutura de funções: nós (funções e blocos laterais) e ligações (energia, material, sinal), em níveis. */
function criarEstrutura(nome = 'Estrutura 1') {
    const global = { id: uid('fn'), tipo: 'funcao', nome: 'Função global', pai: null, x: 330, y: 150, w: 190, h: 80, descricao: '', global: true };
    return { id: uid('est'), nome, descricao: '', nos: [global], ligacoes: [], fronteira: {} };
}

/** Projeto preliminar (Reis, 2003, fase 3; Spagnolo, 2011, etapas 05–11; Sigales, 2021 e 2025). */
function preliminarVazio() {
    return {
        iniciado: false,
        determinantes: {},                       // { [especId]: true } requisitos que definem tamanho, arranjo, material (3.1.1)
        envelope: { c: '', l: '', a: '', obs: '' },
        interfaces: [],                          // { id, texto, medida } (3.1.2)
        esbocoRestricoes: null,
        portadores: [],                          // { id, funcId, principioId, nome, papel, parametro, material, processo, origem, fornecedor, qtd, custo, imagem } (3.1.3, 3.1.6, 3.2.1, 3.3.3)
        leiautes: [],                            // { id, nome, arranjo, dimensoes, massa, imagem, obs, notas: { [especId]: 1..5 }, custo } (3.1.4, 3.1.5, 3.2.4)
        leiauteEscolhido: null,
        diretrizes: {},                          // { [chave]: { r: 'sim'|'nao'|'na', acao } } (3.2.2)
        verificacao: {},                         // { [chave]: { r, acao } } (3.3.2, Quadro 4.4)
        prototipo: {
            proposito: [], aproximacao: '', abrangencia: '', variaveis: '', norma: '', respostas: '', analise: '',
            datas: { inicio: '', teste: '', decisao: '' },
            ciclo: [],                           // { id, etapa, data, situacao: ''|'feito'|'reprovou', notas, imagem }
            rodadas: [],                         // rodadas de teste: metodologia e resultados a cada rodada de modificações
            custo: { potenciaW: null, horas: null, tarifa: null, kg: null, precoKg: null, outros: null }
        },
        adequacao: {},                           // { [especId]: { valor, estado: 'ok'|'x'|'?', motivo } }
        fechamento: fechamentoVazio(),           // 3.3.1, 3.3.3 e Spagnolo (2011), etapas 10–11
        licoes: [],                              // lições aprendidas das recorrências { id: 'rd:<rodada>' | 'cy:<ciclo>', licao, data }
        historico: []                            // ganho de conhecimento: { id, em, etapa, caminho, item, rotulo, antes, depois, tipo, aprendizado }
    };
}
function fechamentoVazio() {
    return {
        pontos: {},                              // { [chave]: { resolvido, acao } } pontos fracos a eliminar (3.3.1)
        incorporar: '',                          // bons pontos dos leiautes descartados
        definitivo: { descricao: '', dimensoes: '', massa: '', imagem: null },
        documentos: {},                          // { [chave]: true }
        analise: '', trabalhosFuturos: '',
        patente: { busca: false, novidade: '', decisao: '', obs: '' }
    };
}
function normalizarPreliminar(x) {
    const b = preliminarVazio();
    x = x && typeof x === 'object' ? x : {};
    const o = Object.assign(b, x);
    o.determinantes = Object.assign({}, x.determinantes || {});
    o.envelope = Object.assign(preliminarVazio().envelope, x.envelope || {});
    o.interfaces = lista(x.interfaces).map(i => Object.assign({ id: uid('if'), texto: '', medida: '' }, i));
    o.portadores = lista(x.portadores).map(i => Object.assign({ id: uid('pt'), funcId: '', principioId: '', nome: '', papel: 'demais', parametro: '', material: '', processo: '', origem: 'fabricado', fornecedor: '', qtd: 1, custo: null, imagem: null }, i));
    o.leiautes = lista(x.leiautes).map(i => Object.assign({ id: uid('lt'), nome: '', arranjo: '', dimensoes: '', massa: '', imagem: null, obs: '', custo: null }, i, { notas: Object.assign({}, i.notas || {}) }));
    o.diretrizes = Object.assign({}, x.diretrizes || {});
    o.verificacao = Object.assign({}, x.verificacao || {});
    const pr = x.prototipo || {};
    o.prototipo = Object.assign(preliminarVazio().prototipo, pr, {
        proposito: lista(pr.proposito), datas: Object.assign({ inicio: '', teste: '', decisao: '' }, pr.datas || {}),
        ciclo: lista(pr.ciclo).map(c => Object.assign({ id: uid('cy'), etapa: '', data: '', situacao: '', notas: '', imagem: null }, c)),
        rodadas: lista(pr.rodadas).map(r => Object.assign({ id: uid('rd'), nome: '', data: '', tipo: '', modificacoes: '', conclusao: '', observacoes: '', imagem: null, criadaEm: '' }, r, {
            metodologia: Object.assign({ variaveis: '', norma: '', procedimento: '', amostras: '', respostas: '', analise: '' }, r.metodologia || {}),
            resultados: lista(r.resultados).map(x => Object.assign({ id: uid('rs'), especId: '', condicao: '', repeticoes: '', valor: '', obs: '' }, x))
        })),
        custo: Object.assign(preliminarVazio().prototipo.custo, pr.custo || {})
    });
    o.adequacao = Object.assign({}, x.adequacao || {});
    o.licoes = lista(x.licoes).map(l => Object.assign({ id: '', licao: '', data: '' }, l));
    o.historico = lista(x.historico).map(h => Object.assign({ id: uid('hk'), em: '', etapa: '', caminho: '', item: '', rotulo: '', antes: '', depois: '', tipo: '', aprendizado: '' }, h));
    const f = x.fechamento || {};
    o.fechamento = Object.assign(fechamentoVazio(), f, {
        pontos: Object.assign({}, f.pontos || {}), documentos: Object.assign({}, f.documentos || {}),
        definitivo: Object.assign(fechamentoVazio().definitivo, f.definitivo || {}), patente: Object.assign(fechamentoVazio().patente, f.patente || {})
    });
    return o;
}

const REVISOES_ESPEC = { mantida: 'Mantida', alterada: 'Alterada', nova: 'Nova', removida: 'Retirada' };

/**
 * Parte de um projeto anterior (como na dissertação, que partiu das especificações e da matriz morfológica de Reis, 2003):
 * mantém especificações, funções, princípios e concepções; zera a escolha final, a evolução e o FMEA; marca cada
 * especificação como "mantida" para a equipe de especialistas revisar.
 */
function projetoAPartirDe(anterior) {
    const n = normalizarProjeto(JSON.parse(JSON.stringify(anterior)));
    n.baseAnterior = { nome: anterior.projeto && anterior.projeto.nome || 'projeto anterior', em: new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10) };
    n.projeto.nome = `${n.baseAnterior.nome} — nova versão`;
    n.especificacoes.forEach(e => { e.revisao = 'mantida'; });
    n.selecao.evolucao = {}; n.selecao.final = { notas: {}, participantes: '' };
    n.concepcao.varianteId = null;
    n.fmea = [];
    n.metadata.created = new Date().toISOString();
    return n;
}

/** Terço de importância de cada especificação (ordem pelo peso): superior, médio ou inferior — como em Reis (2003) e Sigales (2021). */
function tercosEspec(p) {
    const ativas = p.especificacoes.filter(e => e.revisao !== 'removida').slice().sort((a, b) => (+b.peso || 0) - (+a.peso || 0));
    const n = ativas.length, out = {};
    ativas.forEach((e, i) => { out[e.id] = i < Math.ceil(n / 3) ? 'superior' : i < Math.ceil(2 * n / 3) ? 'medio' : 'inferior'; });
    return out;
}
function seloTerco(p, e) {
    const t = tercosEspec(p)[e.id];
    return t ? `<span class="selo-terco terco-${t}" title="Terço ${t === 'medio' ? 'médio' : t} de importância">${t === 'superior' ? 'sup.' : t === 'medio' ? 'méd.' : 'inf.'}</span>` : '';
}

/** Desenvolvimento de um bloco (fluxo simplificado): ciclo de Nilsson e Riedel, passos de Nise e testes de software. */
function normalizarDevBloco(d) {
    d = d && typeof d === 'object' ? d : {};
    const c = d.circuito || {}, k = d.controle || {}, sw = d.software || {};
    const ok3 = v => ['ok', 'x'].includes(v) ? v : '';
    return {
        circuito: { conceito: txt(c.conceito), modelo: txt(c.modelo), ferramenta: txt(c.ferramenta, 80), simulacao: txt(c.simulacao),
            componentes: lista(c.componentes).map(x => Object.assign({ id: uid('cp'), componente: '', grandeza: '', trabalho: '', pico: '', falha: '' }, x)) },
        controle: { sistema: txt(k.sistema), diagrama: txt(k.diagrama), esquema: txt(k.esquema), modelo: txt(k.modelo), representacao: ['laplace', 'estados'].includes(k.representacao) ? k.representacao : '',
            reducao: txt(k.reducao), projeto: txt(k.projeto), sensibilidade: txt(k.sensibilidade), robustez: txt(k.robustez), conflito: !!k.conflito, reespecificacao: txt(k.reespecificacao),
            parametros: lista(k.parametros).map(x => Object.assign({ id: uid('pm'), nome: '', valor: '', unidade: '', como: '' }, x)),
            testes: lista(k.testes).map(x => Object.assign({ id: uid('te'), entrada: 'degrau', resultado: '', atende: '' }, x, { atende: ok3(x.atende) })) },
        software: { testes: txt(sw.testes) },
        iteracoes: lista(d.iteracoes).map(x => Object.assign({ id: uid('it'), data: '', etapa: 'simulacao', descricao: '', medido: '', atende: '', decisao: '' }, x, { atende: ok3(x.atende) }))
    };
}

/** Completa campos ausentes sem apagar nada (projetos antigos, importados ou corrompidos). */
function normalizarProjeto(p) {
    const base = criarProjetoVazio();
    p = p && typeof p === 'object' ? p : {};
    const out = Object.assign(base, p);
    out.projeto = Object.assign(base.projeto, p.projeto || {});
    out.projeto.equipe = lista(out.projeto.equipe).map(x => txt(x, 120));
    out.especificacoes = lista(p.especificacoes).map(e => Object.assign({ id: uid('es'), codigo: '', descricao: '', sentido: 'none', meta: '', unidade: '', avaliacao: '', aspectos: '', peso: 0, dificuldade: null, origem: 'manual', ehCusto: false, funcao: '' }, e, { funcoesIds: lista(e.funcoesIds).map(String) }));
    out.necessidades = lista(p.necessidades).map(n => Object.assign({ id: uid('nc'), descricao: '', peso: 0 }, n));
    out.restricoes = lista(p.restricoes).map(r => Object.assign({ id: uid('rs'), texto: '' }, r));
    out.abstracao = [0, 1, 2, 3, 4].map(i => txt(lista(p.abstracao)[i] || ''));
    out.funcaoGlobal = Object.assign({ nome: '' }, p.funcaoGlobal || {});
    ['entradas', 'saidas'].forEach(l => {
        const f = (p.funcaoGlobal || {})[l] || {};
        out.funcaoGlobal[l] = { energia: lista(f.energia).map(String), material: lista(f.material).map(String), sinal: lista(f.sinal).map(String) };
    });
    out.estruturas = lista(p.estruturas).map(e => ({
        id: e.id || uid('est'), nome: txt(e.nome || 'Estrutura', 80), descricao: txt(e.descricao),
        nos: lista(e.nos).map(n => Object.assign({ id: uid('fn'), tipo: 'funcao', nome: '', pai: null, x: 40, y: 40, w: 170, h: 70, descricao: '' }, n)),
        ligacoes: lista(e.ligacoes).filter(l => l && l.de && l.para).map(l => Object.assign({ id: uid('lg'), tipo: 'material', rotulo: '', pai: null }, l)),
        fronteira: Object.assign({}, e.fronteira || {})
    }));
    if (out.estruturaEscolhida && !out.estruturas.some(e => e.id === out.estruturaEscolhida)) out.estruturaEscolhida = null;
    if (!out.estruturaEscolhida && out.estruturas.length) out.estruturaEscolhida = out.estruturas[0].id;
    out.diretrizes = Object.assign({}, p.diretrizes || {});
    out.selecaoEstrutura = Object.assign({ tecnicos: {}, custos: [], notasCusto: {} }, p.selecaoEstrutura || {});
    out.selecaoEstrutura.custos = lista(out.selecaoEstrutura.custos).map(c => Object.assign({ id: uid('ec'), descricao: '', peso: 0 }, c));
    out.principios = {};
    Object.entries(p.principios || {}).forEach(([k, l]) => {
        out.principios[k] = lista(l).map(x => {
            const y = Object.assign({ id: uid('pr'), nome: '', descricao: '', imagem: null, metodo: '', sugerido: false, origem: '', maturidade: '', fonte: '', imagemUrl: '', vantagens: '', desvantagens: '' }, x);
            y.concorrentes = lista(x.concorrentes).map(c => txt(c, 120));
            if (!y.origem) y.origem = y.sugerido ? 'catalogo' : 'manual';
            if (!MATURIDADES[y.maturidade]) y.maturidade = '';
            if (!CUSTOS[y.custo]) y.custo = '';
            y.custoValor = y.custoValor === null || y.custoValor === undefined || y.custoValor === '' || !isFinite(+y.custoValor) ? null : +y.custoValor;
            return y;
        });
    });
    out.incompatibilidades = lista(p.incompatibilidades).filter(x => x && x.a && x.b).map(x => Object.assign({ id: uid('ic'), nota: '' }, x));
    out.variantes = lista(p.variantes).map((v, i) => Object.assign({ id: uid('vr'), nome: `Concepção ${i + 1}`, cor: CORES_VARIANTES[i % CORES_VARIANTES.length], escolhas: {}, descricao: '' }, v));
    const s = p.selecao || {};
    out.selecao = {
        viabilidade: Object.assign({}, s.viabilidade || {}),
        tecnologia: { perguntas: lista((s.tecnologia || {}).perguntas).length ? s.tecnologia.perguntas : base.selecao.tecnologia.perguntas, respostas: Object.assign({}, (s.tecnologia || {}).respostas || {}) },
        passa: { perguntas: lista((s.passa || {}).perguntas), respostas: Object.assign({}, (s.passa || {}).respostas || {}) },
        avaliacao: Object.assign({ referencia: null, criterios: [], notas: {} }, s.avaliacao || {}),
        evolucao: Object.assign({}, s.evolucao || {}),
        final: Object.assign({ notas: {}, participantes: '' }, s.final || {}),
        mcdac: s.mcdac && Array.isArray(s.mcdac.notas) ? s.mcdac : null // ranking trazido do app MCDA-C
    };
    out.selecao.final.notas = Object.assign({}, out.selecao.final.notas);
    out.selecao.avaliacao.criterios = lista(out.selecao.avaliacao.criterios).map(c => Object.assign({ id: uid('cr'), texto: '', peso: 1 }, c));
    out.concepcao = Object.assign(base.concepcao, p.concepcao || {});
    out.concepcao.imagens = lista(out.concepcao.imagens);
    out.concepcao.complementos = lista(out.concepcao.complementos);
    out.etapasConcluidas = lista(p.etapasConcluidas).filter(x => typeof x === 'string');
    if (!TIPOS_PROJETO[out.tipoProjeto]) out.tipoProjeto = '';
    out.fluxo = p.fluxo === 'simplificado' ? 'simplificado' : '';
    out.especificacoes.forEach(e => { if (!['mecanico', 'eletrico', 'ambas'].includes(e.disciplina)) e.disciplina = ''; });
    out.parteEletrica = p.parteEletrica && typeof p.parteEletrica === 'object' && !p.ehParteEletrica ? normalizarProjeto(Object.assign({}, p.parteEletrica, { ehParteEletrica: true })) : null;
    out.ehParteEletrica = !!p.ehParteEletrica;
    out.aceites = {};
    Object.entries(p.aceites && typeof p.aceites === 'object' ? p.aceites : {}).forEach(([k, a]) => {
        if (!a || typeof a !== 'object') return;
        const dec = d => d && typeof d === 'object' && ['aceito', 'recusado'].includes(d.decisao) ? { decisao: d.decisao, por: txt(d.por, 120), em: txt(d.em, 40), motivo: txt(d.motivo, 1000), hash: txt(d.hash, 40) } : null;
        out.aceites[k] = { enviado: a.enviado && typeof a.enviado === 'object' ? { por: txt(a.enviado.por, 120), em: txt(a.enviado.em, 40), hash: txt(a.enviado.hash, 40) } : null,
            coordenador: dec(a.coordenador), gestor: dec(a.gestor) };
    });
    out.blocos = {};
    Object.entries(p.blocos && typeof p.blocos === 'object' ? p.blocos : {}).forEach(([k, b]) => {
        if (!b || typeof b !== 'object') return;
        out.blocos[k] = { decisao: ['reuso', 'desenvolver'].includes(b.decisao) ? b.decisao : '', principioId: txt(b.principioId, 60), alocacao: ['hw', 'sw', 'hwsw'].includes(b.alocacao) ? b.alocacao : '',
            plataforma: txt(b.plataforma, 300), testes: txt(b.testes, 1000), metodo: ['circuito', 'controle', 'software'].includes(b.metodo) ? b.metodo : '', dev: normalizarDevBloco(b.dev) };
    });
    out.concorrentes = lista(p.concorrentes).map(c => Object.assign({ id: uid('cc'), nome: '', notas: {} }, c, { notas: Object.assign({}, c.notas || {}) }));
    out.notasNosso = Object.assign({}, p.notasNosso || {});
    out.referencias = lista(p.referencias).map(r => Object.assign({ id: uid('rf'), tipo: '', identificacao: '', titulo: '', resumo: '', link: '' }, r));
    out.ideiasQFD = lista(p.ideiasQFD).map(r => Object.assign({ id: uid('id'), titulo: '', descricao: '', status: '' }, r, { especIds: lista(r.especIds) }));
    out.ia = Object.assign({ importadoEm: '', resumo: '' }, p.ia || {});
    out.funcoesQFD = lista(p.funcoesQFD).map(String);
    // documentos do banco de soluções já usados em cada função (os apagados não voltam)
    out.refsPrincipios = Object.fromEntries(Object.entries(p.refsPrincipios && typeof p.refsPrincipios === 'object' ? p.refsPrincipios : {}).map(([k, v]) => [k, lista(v).map(String)]));
    out.fmea = lista(p.fmea).map(l => Object.assign({ id: uid('fm'), funcId: '', modo: '', efeito: '', causa: '', s: 5, o: 5, d: 5, acao: '' }, l));
    out.ultimoPreenchimento = p.ultimoPreenchimento && Array.isArray(p.ultimoPreenchimento.itens) ? p.ultimoPreenchimento : null;
    out.qfdBackup = p.qfdBackup && typeof p.qfdBackup === 'object' ? p.qfdBackup : null;
    out.preliminar = normalizarPreliminar(p.preliminar);
    out.baseAnterior = p.baseAnterior && typeof p.baseAnterior === 'object' ? { nome: txt(p.baseAnterior.nome, 160), em: txt(p.baseAnterior.em, 40) } : null;
    out.metadata = Object.assign(base.metadata, p.metadata || {});
    out.schemaVersion = PC_VERSAO;
    return out;
}

// ============================================================================
// ARMAZENAMENTO (localStorage) — uma instância global: PC
// ============================================================================

/** Pasta do sistema: vazia na página própria; o endereço da pasta quando roda dentro do Gestão (montar.js). */
function pastaPc() { return typeof PC_BASE === 'string' ? PC_BASE : ''; }

const PC = {
    _raiz: null,
    parte: '',      // '' = projeto (ou parte mecânica do misto); 'eletrica' = parte elétrica do projeto misto
    ouvintes: [],
    /** O projeto inteiro (o que é salvo, exportado e vai no ZIP). */
    get raiz() { return this._raiz; },
    /** A parte em que se trabalha agora: o projeto ou, no misto, a parte elétrica. Atribuir troca o projeto inteiro. */
    get p() { const r = this._raiz; return r && this.parte === 'eletrica' && r.parteEletrica ? r.parteEletrica : r; },
    set p(v) { this._raiz = v; },
    carregar() {
        let dados = null;
        try { dados = JSON.parse(localStorage.getItem(PC_CHAVE) || 'null'); } catch (e) { dados = null; }
        this._raiz = normalizarProjeto(dados);
        return this.p;
    },
    salvar(motivo = '') {
        const r = this._raiz, agora = new Date().toISOString();
        r.metadata.modificado = agora;
        if (r.parteEletrica) r.parteEletrica.metadata.modificado = agora;
        try {
            localStorage.setItem(PC_CHAVE, JSON.stringify(r));
        } catch (e) {
            throw new Error('Não foi possível guardar no navegador (armazenamento cheio?). Baixe o ZIP do projeto.');
        }
        this.ouvintes.forEach(f => { try { f(motivo); } catch (e) { console.error(e); } });
    },
    substituir(novo) { this._raiz = normalizarProjeto(novo); this.salvar('substituir'); },
    aoMudar(f) { this.ouvintes.push(f); },
    estrutura(id) {
        const p = this.p;
        return p.estruturas.find(e => e.id === (id || p.estruturaEscolhida)) || p.estruturas[0] || null;
    }
};
/** As partes do projeto (a raiz e, no misto, a parte elétrica). */
function partesDo(r) { return r ? [r].concat(r.parteEletrica ? [r.parteEletrica] : []) : []; }

// ============================================================================
// IMAGENS (IndexedDB): fotos de princípios de solução e esboços da concepção
// ============================================================================

const Imagens = {
    db: null, cacheUrl: new Map(),
    abrir() {
        if (this.db) return Promise.resolve(this.db);
        return new Promise((ok, falha) => {
            if (!window.indexedDB) { falha(new Error('Este navegador não guarda imagens (IndexedDB indisponível).')); return; }
            const r = indexedDB.open('pc_imagens', 1);
            r.onupgradeneeded = () => r.result.createObjectStore('imagens', { keyPath: 'id' });
            r.onsuccess = () => { this.db = r.result; ok(this.db); };
            r.onerror = () => falha(r.error);
        });
    },
    async _tx(modo, fn) {
        const db = await this.abrir();
        return new Promise((ok, falha) => {
            const t = db.transaction('imagens', modo), st = t.objectStore('imagens');
            const r = fn(st);
            t.oncomplete = () => ok(r && 'result' in r ? r.result : undefined);
            t.onerror = () => falha(t.error);
        });
    },
    /** Reduz a imagem (lado maior ≤ 1200 px, JPEG) para não pesar no ZIP; SVG e GIF ficam como estão. */
    async preparar(arquivo) {
        if (!arquivo || !/^image\//.test(arquivo.type)) throw new Error('Escolha um arquivo de imagem (foto, desenho, print).');
        if (/svg|gif/.test(arquivo.type)) return { blob: arquivo, tipo: arquivo.type };
        const url = URL.createObjectURL(arquivo);
        try {
            const img = await new Promise((ok, falha) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => falha(new Error('Imagem inválida.')); i.src = url; });
            const k = Math.min(1, 1200 / Math.max(img.naturalWidth, img.naturalHeight));
            const c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
            const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
            const blob = await new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.85));
            return { blob: blob || arquivo, tipo: blob ? 'image/jpeg' : arquivo.type };
        } finally { URL.revokeObjectURL(url); }
    },
    async salvar(arquivo, nome = '') {
        const { blob, tipo } = await this.preparar(arquivo);
        const id = uid('img');
        await this._tx('readwrite', st => st.put({ id, blob, tipo, nome: txt(nome || arquivo.name || '', 120) }));
        return id;
    },
    async gravarBruto(id, blob, tipo, nome = '') { await this._tx('readwrite', st => st.put({ id, blob, tipo, nome })); this.cacheUrl.delete(id); },
    async ler(id) { if (!id) return null; try { return await this._tx('readonly', st => st.get(id)); } catch (e) { return null; } },
    async url(id) {
        if (!id) return '';
        if (this.cacheUrl.has(id)) return this.cacheUrl.get(id);
        const r = await this.ler(id);
        const u = r && r.blob ? URL.createObjectURL(r.blob) : '';
        this.cacheUrl.set(id, u);
        return u;
    },
    async apagar(id) { if (!id) return; await this._tx('readwrite', st => st.delete(id)); const u = this.cacheUrl.get(id); if (u) URL.revokeObjectURL(u); this.cacheUrl.delete(id); },
    async todas() { try { return await this._tx('readonly', st => st.getAll()); } catch (e) { return []; } },
    async limpar() { await this._tx('readwrite', st => st.clear()); this.cacheUrl.forEach(u => u && URL.revokeObjectURL(u)); this.cacheUrl.clear(); }
};

/** Ids de imagens que o projeto usa (para o ZIP e para limpar sobras). */
function imagensUsadas(p) {
    const ids = new Set();
    Object.values(p.principios).forEach(l => l.forEach(x => x.imagem && ids.add(x.imagem)));
    p.concepcao.imagens.forEach(x => x && x.id && ids.add(x.id));
    Object.values(p.selecao.evolucao || {}).forEach(e => e && e.imagem && ids.add(e.imagem));
    const pl = p.preliminar || {};
    [pl.esbocoRestricoes].concat(lista(pl.portadores).map(x => x.imagem), lista(pl.leiautes).map(x => x.imagem), [((pl.fechamento || {}).definitivo || {}).imagem], lista((pl.prototipo || {}).ciclo).map(x => x.imagem), lista((pl.prototipo || {}).rodadas).map(x => x.imagem)).forEach(id => id && ids.add(id));
    return [...ids];
}

// ============================================================================
// ESTRUTURA DE FUNÇÕES: navegação na árvore
// ============================================================================

function noGlobal(est) { return est ? est.nos.find(n => n.global) || est.nos.find(n => n.tipo === 'funcao' && !n.pai) : null; }
function nosDoNivel(est, pai) { return est.nos.filter(n => (n.pai || null) === (pai || null)); }
function ligacoesDoNivel(est, pai) { return est.ligacoes.filter(l => (l.pai || null) === (pai || null)); }
function funcoesFilhas(est, id) { return est.nos.filter(n => n.pai === id && n.tipo === 'funcao'); }
function ancestrais(est, id) {
    const out = []; let n = est.nos.find(x => x.id === id);
    while (n) { out.unshift(n); n = n.pai ? est.nos.find(x => x.id === n.pai) : null; }
    return out;
}
/** Nível da função: 0 global, 1 parcial, 2+ elementar (conforme Spagnolo, 2011, Fig. 13) */
function nivelFuncao(est, id) { return ancestrais(est, id).filter(n => n.tipo === 'funcao').length - 1; }
function rotuloNivel(est, n) {
    if (n.tipo !== 'funcao') return 'bloco lateral';
    const k = nivelFuncao(est, n.id);
    return k === 0 ? 'função global' : funcoesFilhas(est, n.id).length ? (k === 1 ? 'função parcial' : 'função parcial (desdobrada)') : (k === 1 ? 'função parcial' : 'função elementar');
}
/** Funções sem desdobramento (folhas): são as linhas da matriz morfológica. */
function funcoesFolha(est) {
    if (!est) return [];
    const out = [];
    const visita = (id) => funcoesFilhas(est, id).forEach(f => { if (funcoesFilhas(est, f.id).length) visita(f.id); else out.push(f); });
    const g = noGlobal(est);
    if (!g) return out;
    if (!funcoesFilhas(est, g.id).length) return [g];
    visita(g.id);
    return out;
}
/** Rótulo hierárquico "1.2" de uma função dentro da estrutura. */
function numeroFuncao(est, id) {
    const cad = ancestrais(est, id).filter(n => n.tipo === 'funcao');
    if (cad.length <= 1) return '0';
    return cad.slice(1).map((n, i) => funcoesFilhas(est, cad[i].id).findIndex(x => x.id === n.id) + 1).join('.');
}

// ============================================================================
// IMPORTAÇÃO DO QFD (backup JSON do Sistema QFD)
// ============================================================================

/**
 * QFD aberto neste navegador: o Sistema QFD, o Projeto Conceitual e o Gestão de Projetos ficam no mesmo endereço
 * (marlonsigales.github.io), então dividem o armazenamento do navegador. Lê o projeto do QFD sem precisar baixar arquivo.
 * Devolve { dados, nome, modificado } ou null.
 */
function lerQFDDoNavegador() {
    try {
        const d = JSON.parse(localStorage.getItem('qfd_data') || 'null');
        if (!d || typeof d !== 'object') return null;
        if (!Array.isArray(d.especificacoesProjeto)) d.especificacoesProjeto = [];
        if (!ehBackupQFD(d) || !d.requisitosProjeto.length) return null;
        return { dados: d, nome: (d.projeto && d.projeto.nome) || 'projeto sem nome', modificado: (d.metadata && d.metadata.lastModified) || '' };
    } catch (e) { return null; }
}

function ehBackupQFD(d) {
    return !!(d && typeof d === 'object' && Array.isArray(d.requisitosCliente) && Array.isArray(d.requisitosProjeto) && Array.isArray(d.especificacoesProjeto));
}

const SIMBOLO_META = { '>=': '≥', '<=': '≤', '=': '=', 'entre': 'entre', 'intervalo': 'entre' };
function textoMetaQFD(e) {
    if (!e) return '';
    if (e.metaTexto) return String(e.metaTexto);
    if (e.valorMeta === null || e.valorMeta === undefined || e.valorMeta === '') return '';
    const un = e.unidadeMedida ? ' ' + e.unidadeMedida : '';
    if (e.valorMax !== null && e.valorMax !== undefined && e.valorMax !== '') return `${e.valorMeta} a ${e.valorMax}${un}`;
    const s = SIMBOLO_META[e.tipoMeta] || '';
    return `${s ? s + ' ' : ''}${e.valorMeta}${un}${e.tolerancia ? ' ± ' + e.tolerancia : ''}`.trim();
}

/** Backups antigos do QFD (sem tipoMeta/valorMeta) guardavam a meta em "valorUnitario"; o sinal vem do sentido de melhoria. */
function metaAntigaQFD(e, r) {
    if (!e || e.tipoMeta || e.valorMeta || !String(e.valorUnitario || '').trim()) return '';
    const s = { up: '≥', down: '≤', none: '=' }[(r || {}).sentidoMelhoria] || '';
    const un = String(e.unidadeMedida || '').trim(), v = String(e.valorUnitario).trim();
    return `${s ? s + ' ' : ''}${/^(R\$|US\$|\$|€)$/.test(un) ? un + ' ' + v : (v + ' ' + un).trim()}`;
}

/**
 * Traz do QFD: dados do projeto, especificações (na ordem de importância), requisitos dos clientes,
 * abstração e formulação do Fechamento e a função global com os fluxos. Requisitos marcados no QFD como
 * "formadores de função" viram funções parciais da estrutura (se ela ainda não tiver funções).
 * O que já foi preenchido aqui e não vem do QFD é mantido. Devolve um resumo.
 */
function importarQFD(p, d, arquivo = '') {
    if (!ehBackupQFD(d)) throw new Error('O arquivo não é um backup do Sistema QFD.');
    const pj = d.projeto || {};
    ['nome', 'cliente', 'instituicao'].forEach(k => { if (pj[k] && !p.projeto[k]) p.projeto[k] = txt(pj[k], 160); });
    if (Array.isArray(pj.equipe) && pj.equipe.length && !p.projeto.equipe.length) p.projeto.equipe = pj.equipe.map(x => txt(x, 120));

    const noQFD = r => !r.classificacao;
    const rps = d.requisitosProjeto.filter(noQFD).slice().sort((a, b) => (b.pesoRelativo || 0) - (a.pesoRelativo || 0));
    const manuais = p.especificacoes.filter(e => e.origem !== 'qfd');
    const antigas = new Map(p.especificacoes.filter(e => e.origem === 'qfd').map(e => [e.idQFD, e]));
    const novas = rps.map((r, i) => {
        const esp = d.especificacoesProjeto.find(e => e.requisitoProjetoId === r.id) || {};
        const ant = antigas.get(r.id) || {};
        const desc = String(r.descricao || '');
        return Object.assign({}, ant, {
            id: ant.id || uid('es'), idQFD: r.id, codigo: `RP${d.requisitosProjeto.findIndex(x => x.id === r.id) + 1}`, descricao: desc,
            sentido: ['up', 'down', 'none'].includes(r.sentidoMelhoria) ? r.sentidoMelhoria : 'none',
            meta: textoMetaQFD(esp) || metaAntigaQFD(esp, r), unidade: esp.unidadeMedida || '', avaliacao: esp.formaAvaliacao || (esp.valorUnitario && !esp.tipoMeta ? esp.observacao || '' : ''), aspectos: esp.aspectosIndesejaveis || '',
            peso: +r.pesoRelativo || 0, dificuldade: r.dificuldadeTecnica ?? null, origem: 'qfd', ordem: i + 1, funcoesIds: lista(ant.funcoesIds), funcao: ant.funcao || '',
            ehCusto: ant.ehCusto !== undefined ? ant.ehCusto : /custo|preço|preco|r\$/i.test(desc)
        });
    });
    p.especificacoes = novas.concat(manuais);

    const ncAnt = new Map(p.necessidades.map(n => [n.idQFD, n]));
    p.necessidades = d.requisitosCliente.filter(noQFD).slice().sort((a, b) => (b.peso || 0) - (a.peso || 0))
        .map(r => Object.assign({}, ncAnt.get(r.id) || {}, { id: (ncAnt.get(r.id) || {}).id || uid('nc'), idQFD: r.id, descricao: String(r.descricao || ''), peso: +r.peso || 0 }));

    const f = d.fechamento || {};
    if (Array.isArray(f.abstracao)) f.abstracao.forEach((t, i) => { if (i < 5 && t && !p.abstracao[i]) p.abstracao[i] = String(t); });
    const escolhida = lista(f.formulacoes).find(x => x.id === f.formulacaoEscolhida);
    if (!p.formulacao) p.formulacao = String((escolhida && escolhida.texto) || p.abstracao[4] || '');
    const fg = f.funcaoGlobal || {};
    if (fg.nome && !p.funcaoGlobal.nome) p.funcaoGlobal.nome = String(fg.nome);
    ['entradas', 'saidas'].forEach(l => Object.keys(TIPOS_FLUXO).forEach(t => {
        const vindos = lista((fg[l] || {})[t]).map(String);
        if (vindos.length && !p.funcaoGlobal[l][t].length) p.funcaoGlobal[l][t] = vindos;
    }));

    const formadores = d.requisitosCliente.concat(d.requisitosProjeto).filter(r => r.classificacao === 'funcao').map(r => String(r.descricao || ''));
    // funções vindas do QFD (requisitos "formadores de função"): entram na estrutura no preenchimento automático
    p.funcoesQFD = formadores;
    const criouEstrutura = false;
    if (p.estruturas.length) {
        const est = p.estruturas[0], g = noGlobal(est);
        if (g && !funcoesFilhas(est, g.id).length && formadores.length) acrescentarFuncoes(est, g.id, formadores);
    }
    if (!p.selecao.passa.perguntas.length) p.selecao.passa.perguntas = p.necessidades.map(n => ({ id: uid('pp'), texto: perguntaDaNecessidade(n.descricao) }));
    if (!p.selecao.avaliacao.criterios.length) p.selecao.avaliacao.criterios = p.necessidades.map(n => ({ id: uid('cr'), texto: n.descricao, peso: Math.round((n.peso || 0) * 1000) / 10 || 1 }));
    // concorrentes e notas dos clientes (avaliação competitiva)
    const ac = d.avaliacaoCompetitiva || {};
    const ncPorQFD = new Map(p.necessidades.map(n => [n.idQFD, n.id]));
    const notasDe = pid => {
        const o = {};
        lista(ac.notasCliente).filter(x => x.produtoId === pid && ncPorQFD.has(x.requisitoClienteId)).forEach(x => { o[ncPorQFD.get(x.requisitoClienteId)] = +x.nota || 0; });
        return o;
    };
    const ccAnt = new Map(p.concorrentes.map(c => [c.idQFD, c]));
    const vindos = lista(ac.produtos).filter(x => x.tipo === 'concorrente').map(x => Object.assign({}, ccAnt.get(x.id) || {}, { id: (ccAnt.get(x.id) || {}).id || uid('cc'), idQFD: x.id, nome: txt(x.nome, 120), notas: notasDe(x.id) }));
    p.concorrentes = vindos.concat(p.concorrentes.filter(c => !c.idQFD));
    p.notasNosso = notasDe('nosso');
    // estado da técnica (normas, produtos, patentes, artigos)
    const rfAnt = new Map(p.referencias.map(x => [x.idQFD, x]));
    p.referencias = lista(d.referencias).map(x => Object.assign({}, rfAnt.get(x.id) || {}, { id: (rfAnt.get(x.id) || {}).id || uid('rf'), idQFD: x.id, tipo: txt(x.tipo, 40), identificacao: txt(x.identificacao, 120), titulo: txt(x.titulo, 300), resumo: txt(x.resumo, 1200), link: txt(x.link, 500) }))
        .concat(p.referencias.filter(x => !x.idQFD));
    // ideias de solução do caderno de ideias: viram sugestões de princípios
    const espPorQFD = new Map(p.especificacoes.filter(e => e.idQFD).map(e => [e.idQFD, e.id]));
    p.ideiasQFD = lista((d.cadernoIdeias || {}).ideias).filter(x => x.titulo || x.descricao).map(x => ({
        id: uid('id'), idQFD: x.id, titulo: txt(x.titulo || x.descricao, 160), descricao: txt(x.descricao, 800), status: txt(x.status, 30),
        especIds: lista(x.requisitos).filter(q => q.tipo === 'projeto' && espPorQFD.has(q.id)).map(q => espPorQFD.get(q.id))
    }));
    p.qfdBackup = clonar(d);
    if (!p.tipoProjeto) p.tipoProjeto = detectarTipoProjeto(p);
    p.origemQFD = { arquivo: txt(arquivo, 160), importadoEm: new Date().toISOString() };
    return { especificacoes: novas.length, necessidades: p.necessidades.length, formadores: formadores.length, criouEstrutura };
}

/** Palpite do tipo de projeto pelo vocabulário das especificações e necessidades (o usuário pode trocar). */
function detectarTipoProjeto(p) {
    const t = semAcento([p.projeto.nome, p.formulacao, p.funcaoGlobal.nome].concat(p.especificacoes.map(e => e.descricao), p.necessidades.map(n => n.descricao)).join(' '));
    const conta = re => (t.match(re) || []).length;
    const pts = {
        eletrico: conta(/eletric|tensao|corrente|potencia|bateria|volt|\bkw|\bw\b|inversor|solar|fotovolt|disjunt|cabo|aterr/g),
        automacao: conta(/sensor|control|automa|software|comunica|sinal|wifi|bluetooth|iot|dado|monitor|embarc|microcontrol|precisao|app\b/g),
        agricola: conta(/semente|plant|pulveriz|colh|grao|graos|solo|lavoura|aduba|fertiliz|trator|agric|dosa|secag|cultiv/g),
        mecanico: conta(/massa|carga|resist|rigidez|desgaste|rolamento|eixo|engrenag|estrutura|chassi|quadro|roda|mola/g)
    };
    const ord = Object.entries(pts).sort((a, b) => b[1] - a[1]);
    if (!ord[0][1]) return 'mecanico';
    const fortes = ord.filter(([, v]) => v >= Math.max(2, ord[0][1] * 0.6)).map(([k]) => k);
    if (fortes.length >= 2 && fortes.some(k => k === 'eletrico' || k === 'automacao') && fortes.some(k => k === 'mecanico' || k === 'agricola')) return 'misto';
    return ord[0][0];
}

/** Funções da estrutura ligadas a uma especificação: escolhidas à mão (funcoesIds) ou com o mesmo nome da "função relacionada". */
function funcoesDaEspec(est, e) {
    if (!est) return [];
    const ids = new Set(lista(e.funcoesIds));
    const nome = semAcento(e.funcao || '').trim();
    return est.nos.filter(n => n.tipo === 'funcao' && !n.global && (ids.has(n.id) || (nome && semAcento(n.nome).trim() === nome)));
}

function perguntaDaNecessidade(t) {
    const s = String(t || '').trim().replace(/[.?!]+$/, '');
    if (!s) return '';
    return `A concepção atende "${s.charAt(0).toLowerCase() + s.slice(1)}"?`;
}

/**
 * Estrutura inicial a partir da função global do QFD: o bloco da função global, blocos laterais à esquerda
 * (de onde vêm as entradas) e à direita (para onde vão as saídas), com uma ligação por fluxo (energia,
 * material, sinal). Dentro da função global, as funções parciais vindas dos requisitos formadores de função.
 */
/** Nomes dos blocos laterais criados a partir da função global (os mesmos na criação e na sincronização). */
const NOMES_LADO_FG = { energia: { entradas: 'Fonte de energia', saidas: 'Ambiente (energia)' }, material: { entradas: 'Origem do material', saidas: 'Destino do material' }, sinal: { entradas: 'Usuário (comandos)', saidas: 'Usuário (informações)' } };
/** Nomes usados por versões anteriores da sincronização (para reconhecer os blocos já criados). */
const NOMES_LADO_FG_ANTIGOS = { energia: { entradas: ['Fonte de potência'], saidas: ['Ambiente'] }, material: { entradas: [], saidas: [] }, sinal: { entradas: ['Usuário'], saidas: [] } };

function montarEstruturaInicial(p, funcoesIniciais = []) {
    const est = criarEstrutura('Estrutura 1');
    const g = noGlobal(est);
    g.nome = p.funcaoGlobal.nome || p.formulacao || 'Função global';
    const fg = p.funcaoGlobal;
    const nFluxos = Math.max(...['entradas', 'saidas'].map(l => Object.values(fg[l]).reduce((t, v) => t + v.length, 0)), 1);
    g.h = Math.max(80, nFluxos * 34 + 16); g.y = 170 - g.h / 2 + 40; g.x = 420; g.w = 200;
    const lados = [['entradas', 20, 'Origem'], ['saidas', 850, 'Destino']];
    const nomesLado = NOMES_LADO_FG;
    lados.forEach(([lado, x]) => {
        const tipos = Object.keys(TIPOS_FLUXO).filter(t => fg[lado][t].length);
        tipos.forEach((t, k) => {
            const ext = { id: uid('ex'), tipo: 'externo', nome: nomesLado[t][lado], pai: null, x, y: 40 + k * 120 + (3 - tipos.length) * 40, w: 170, h: 60, descricao: '' };
            est.nos.push(ext);
            fg[lado][t].forEach(rot => est.ligacoes.push({ id: uid('lg'), tipo: t, rotulo: rot, pai: null, de: lado === 'entradas' ? ext.id : g.id, para: lado === 'entradas' ? g.id : ext.id }));
        });
    });
    if (funcoesIniciais.length) acrescentarFuncoes(est, g.id, funcoesIniciais);
    return est;
}

function acrescentarFuncoes(est, paiId, nomes) {
    const existentes = funcoesFilhas(est, paiId);
    nomes.forEach((nome, i) => {
        const k = existentes.length + i;
        est.nos.push({ id: uid('fn'), tipo: 'funcao', nome: txt(nome, 120), pai: paiId, x: 60 + (k % 4) * 210, y: 60 + Math.floor(k / 4) * 130, w: 170, h: 70, descricao: '' });
    });
}

// ============================================================================
// MATRIZ MORFOLÓGICA E COMBINAÇÕES
// ============================================================================

function principiosDe(p, funcId) { return p.principios[funcId] || (p.principios[funcId] = []); }
function incompativeis(p, a, b) { return p.incompatibilidades.some(x => (x.a === a && x.b === b) || (x.a === b && x.b === a)); }

/** Número total de combinações (produto do número de princípios de cada função com pelo menos um). */
function totalCombinacoes(p, est) {
    const linhas = funcoesFolha(est).map(f => principiosDe(p, f.id).length).filter(n => n > 0);
    return linhas.length ? linhas.reduce((a, b) => a * b, 1) : 0;
}

/**
 * Combinações compatíveis, das mais promissoras para as menos: os princípios são postos em ordem de
 * adequação em cada linha (Roozenburg & Eekels, 1995), então somar as posições dá a preferência.
 * Respeita as incompatibilidades marcadas (Pahl et al., 2005, critério a).
 */
function gerarCombinacoes(p, est, limite = 20) {
    const fs = funcoesFolha(est).filter(f => principiosDe(p, f.id).length);
    if (!fs.length) return [];
    const out = [];
    let visitados = 0;
    const MAX_VISITAS = 200000;
    const busca = (k, escolha, custo) => {
        if (visitados++ > MAX_VISITAS) return;
        if (k === fs.length) { out.push({ escolhas: Object.assign({}, escolha), custo }); return; }
        const f = fs[k];
        principiosDe(p, f.id).forEach((pr, pos) => {
            if (Object.values(escolha).some(outro => incompativeis(p, outro, pr.id))) return;
            escolha[f.id] = pr.id;
            busca(k + 1, escolha, custo + pos);
            delete escolha[f.id];
        });
    };
    busca(0, {}, 0);
    out.sort((a, b) => a.custo - b.custo);
    return out.slice(0, limite);
}

/**
 * Custo estimado de uma concepção: soma dos valores (R$) dos princípios escolhidos quando todos têm valor;
 * senão, o nível médio (barato/médio/caro) dos que têm faixa. Devolve { valor, parcial, comValor, nivel, faltam, total }.
 */
function custoConcepcao(p, est, v) {
    const xs = funcoesFolha(est).map(f => acharPrincipio(p, v.escolhas[f.id])).filter(Boolean);
    const comValor = xs.filter(x => x.custoValor !== null && x.custoValor !== undefined && isFinite(x.custoValor));
    const parcial = comValor.reduce((t, x) => t + (+x.custoValor), 0);
    const niveis = xs.map(x => x.custo ? CUSTOS[x.custo].peso : null).filter(n => n !== null);
    const media = niveis.length ? niveis.reduce((a, b) => a + b, 0) / niveis.length : null;
    const nivel = media === null ? '' : media < 3.5 ? 'baixo' : media < 7.5 ? 'medio' : 'alto';
    return { valor: xs.length && comValor.length === xs.length ? parcial : null, parcial, comValor: comValor.length, nivel, media, faltam: xs.filter(x => !x.custo && (x.custoValor === null || x.custoValor === undefined)).length, total: xs.length };
}
function textoCusto(c) {
    if (!c) return '—';
    if (c.valor !== null) return 'R$ ' + c.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const partes = [];
    if (c.nivel) partes.push(CUSTOS[c.nivel].nome);
    if (c.comValor) partes.push(`R$ ${c.parcial.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} em ${c.comValor}/${c.total}`);
    return partes.join(' · ') || '—';
}

/** A variante usa algum par incompatível? Lista os pares. */
function conflitosVariante(p, v) {
    const ids = Object.values(v.escolhas || {}), out = [];
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) if (incompativeis(p, ids[i], ids[j])) out.push([ids[i], ids[j]]);
    return out;
}

function acharPrincipio(p, id) {
    for (const [f, l] of Object.entries(p.principios)) { const x = l.find(y => y.id === id); if (x) return Object.assign({ funcId: f }, x); }
    return null;
}

// ============================================================================
// SELEÇÃO DA ESTRUTURA FUNCIONAL (Ferreira, 1997, apud Spagnolo, 2011, Fig. 12)
// ============================================================================

const ESCALA_DT = { 1: 'Fraco', 5: 'Satisfatório', 10: 'Excelente' };
const ESCALA_CUSTO = { 1: 'Baixo', 5: 'Médio', 10: 'Alto' };

/**
 * IDT = Σ (peso relativo do requisito técnico × desempenho técnico 1/5/10);
 * IDC = Σ (valor relativo da especificação de custo × custo 1/5/10). Maior IDT/IDC é melhor.
 */
function indicesFerreira(p) {
    const tec = p.especificacoes.filter(e => !e.ehCusto);
    const sel = p.selecaoEstrutura;
    return p.estruturas.map(est => {
        const dt = sel.tecnicos[est.id] || {}, ct = sel.notasCusto[est.id] || {};
        const avalT = tec.filter(e => dt[e.id]);
        const idt = avalT.reduce((s, e) => s + (+e.peso || 0) * 100 * (+dt[e.id] || 0), 0);
        const avalC = sel.custos.filter(c => ct[c.id]);
        const idc = avalC.reduce((s, c) => s + (+c.peso || 0) * (+ct[c.id] || 0), 0);
        return { id: est.id, nome: est.nome, idt, idc, razao: idc > 0 ? idt / idc : null, completoT: tec.length > 0 && avalT.length === tec.length, completoC: sel.custos.length > 0 && avalC.length === sel.custos.length };
    });
}

// ============================================================================
// SELEÇÃO DA CONCEPÇÃO (Reis, 2003, apud Spagnolo, 2011, 4.2.5)
// ============================================================================

/** Situação de cada variante nas quatro técnicas, em sequência (só segue quem passou na anterior). */
function resultadoSelecao(p) {
    const s = p.selecao;
    const nPerg = s.tecnologia.perguntas.length, nPassa = s.passa.perguntas.length;
    const av = s.avaliacao, ref = av.referencia;
    return p.variantes.map(v => {
        const via = (s.viabilidade[v.id] || {}).estado || '';
        const rt = s.tecnologia.respostas[v.id] || {};
        const naoTec = s.tecnologia.perguntas.filter(q => rt[q.id] === 'nao').length, respTec = s.tecnologia.perguntas.filter(q => rt[q.id]).length;
        const rp = s.passa.respostas[v.id] || {};
        const naoPassa = s.passa.perguntas.filter(q => rp[q.id] === 'nao').length, respPassa = s.passa.perguntas.filter(q => rp[q.id]).length;
        const notas = av.notas[v.id] || {};
        const soma = av.criterios.reduce((t, c) => t + (+notas[c.id] || 0), 0);
        const pesoTot = av.criterios.reduce((t, c) => t + (+c.peso || 0), 0);
        const ponderada = pesoTot ? av.criterios.reduce((t, c) => t + (+c.peso || 0) * (+notas[c.id] || 0), 0) / pesoTot : 0;
        const ehRef = v.id === ref;
        const etapa1 = via === 'viavel' || via === 'condicional';
        const etapa2 = etapa1 && respTec === nPerg && nPerg > 0 && naoTec <= Math.floor(nPerg / 2);
        const etapa3 = etapa2 && respPassa === nPassa && (nPassa === 0 || naoPassa <= Math.floor(nPassa / 3));
        return { id: v.id, nome: v.nome, cor: v.cor, viabilidade: via, naoTec, respTec, nPerg, naoPassa, respPassa, nPassa, soma, ponderada, ehRef,
            etapa1, etapa2, etapa3, promissora: etapa3 && (ehRef || soma > 0) };
    });
}

// ============================================================================
// SITUAÇÃO DAS ETAPAS
// ============================================================================

const ETAPAS = [
    ['escopo', '1', 'Escopo do problema'],
    ['funcao-global', '2', 'Função global'],
    ['estrutura', '3', 'Estrutura funcional'],
    ['principios', '4', 'Princípios de solução'],
    ['matriz', '5', 'Matriz morfológica'],
    ['selecao', '6', 'Seleção da concepção'],
    ['concepcao', '7', 'Concepção selecionada'],
    ['analises', '8', 'Análises e TRL'],
    ['relatorio', '9', 'Relatório']
];

function statusEtapas(p) {
    const est = PC.estrutura ? (p.estruturas.find(e => e.id === p.estruturaEscolhida) || p.estruturas[0]) : null;
    const folhas = funcoesFolha(est);
    const comPrinc = folhas.filter(f => (p.principios[f.id] || []).length > 0).length;
    const comDois = folhas.filter(f => (p.principios[f.id] || []).length >= 2).length;
    const nAbs = p.abstracao.filter(t => t.trim()).length;
    const s = (feito, andamento, resumo) => ({ estado: feito ? 'feito' : andamento ? 'andamento' : 'vazio', resumo });
    const r = resultadoSelecao(p);
    const out = {
        'escopo': s(p.especificacoes.length > 0 && nAbs === 5 && p.formulacao.trim(), p.especificacoes.length || nAbs || p.formulacao.trim(), `${p.especificacoes.length} especificação(ões) · abstração ${nAbs}/5`),
        'funcao-global': s(p.funcaoGlobal.nome.trim() && ['entradas', 'saidas'].every(l => Object.values(p.funcaoGlobal[l]).some(x => x.length)), p.funcaoGlobal.nome.trim(), p.funcaoGlobal.nome.trim() ? 'função global definida' : 'sem função global'),
        'estrutura': s(est && folhas.length >= 2 && est.ligacoes.some(l => l.pai), est && folhas.length > 1, `${p.estruturas.length} estrutura(s) · ${folhas.length} função(ões) elementar(es)`),
        'principios': s(folhas.length > 0 && comDois === folhas.length, comPrinc > 0, `${comPrinc}/${folhas.length} função(ões) com princípios`),
        'matriz': s(p.variantes.length >= 2 && p.variantes.every(v => folhas.every(f => v.escolhas[f.id])), p.variantes.length > 0, `${p.variantes.length} concepção(ões)`),
        'selecao': s(r.length > 0 && !!p.selecao.avaliacao.referencia && r.some(x => x.promissora), r.some(x => x.viabilidade), r.length ? `${r.filter(x => x.promissora).length} promissora(s)` : 'sem concepções'),
        'concepcao': s(p.concepcao.varianteId && p.concepcao.descricao.trim(), p.concepcao.varianteId || p.concepcao.descricao.trim(), p.concepcao.varianteId ? 'concepção escolhida' : 'não escolhida'),
        'analises': s(false, false, ''),
        'relatorio': s(false, false, 'gerar ao final')
    };
    if (typeof pendencias === 'function') {
        const pend = pendencias(p), altas = pend.filter(x => x.nivel === 'alta').length, medias = pend.filter(x => x.nivel === 'media').length;
        out.analises = s(est && !altas && !medias && out.concepcao.estado === 'feito', est && folhas.length > 0, altas + medias ? `${altas} importante(s), ${medias} a melhorar` : 'nada pendente');
    }
    out.relatorio = s(out.concepcao.estado === 'feito', out.estrutura.estado !== 'vazio', out.concepcao.estado === 'feito' ? 'pronto para gerar' : 'pode gerar a qualquer momento');
    if (typeof statusSimplificado === 'function' && p.fluxo === 'simplificado') Object.assign(out, statusSimplificado(p, out));
    if (typeof statusPreliminar === 'function') Object.assign(out, statusPreliminar(p));
    p.etapasConcluidas.forEach(id => { if (out[id] && out[id].estado !== 'feito') out[id] = { estado: 'feito', resumo: out[id].resumo + ' · marcada como concluída', marcada: true }; });
    return out;
}

/** Etapas do conceitual conforme o fluxo do projeto (completo ou simplificado de Marwedel). */
function etapasConceitual(p) { return (p || PC.p) && (p || PC.p).fluxo === 'simplificado' && typeof ETAPAS_SIMPL !== 'undefined' ? ETAPAS_SIMPL : ETAPAS; }
/** Etapas do conceitual seguidas das do preliminar (quando o módulo está carregado). */
function todasEtapas(p) { const c = etapasConceitual(p); return typeof ETAPAS_PRELIM !== 'undefined' ? c.concat(ETAPAS_PRELIM) : c; }

function proximaEtapa(p, st) {
    st = st || statusEtapas(p);
    const L = etapasConceitual(p), e = L.find(([id]) => id !== 'relatorio' && st[id].estado !== 'feito'), r = L[L.length - 1];
    return e ? { id: e[0], numero: e[1], nome: e[2] } : { id: 'relatorio', numero: r[1], nome: r[2] };
}

// ============================================================================
// ZIP COMPLETO: projeto.json + imagens/ + diagramas/ + relatório (HTML) + backup QFD de origem
// ============================================================================

function nomeSeguro(t) {
    return semAcento(t || 'projeto-conceitual').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'projeto-conceitual';
}
function extensao(tipo) { return { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/svg+xml': 'svg', 'image/gif': 'gif', 'image/webp': 'webp' }[tipo] || 'bin'; }

/**
 * Monta o ZIP do projeto. extras: { diagramas: [{ nome, svg }], relatorioHtml } (gerados pela interface).
 */
async function montarZip(p, extras = {}) {
    if (typeof JSZip === 'undefined') throw new Error('Biblioteca de ZIP não carregada.');
    const zip = new JSZip();
    const usadas = new Set(imagensUsadas(p));
    const imgs = (await Imagens.todas()).filter(x => usadas.has(x.id));
    const mapa = {};
    imgs.forEach(x => { const arq = `imagens/${x.id}.${extensao(x.tipo)}`; mapa[x.id] = arq; zip.file(arq, x.blob); });
    zip.file('projeto-conceitual.json', JSON.stringify(Object.assign({}, p, { arquivosImagens: mapa }), null, 2));
    lista(extras.diagramas).forEach(d => zip.file(`diagramas/${nomeSeguro(d.nome)}.svg`, d.svg));
    lista(extras.arquivos).forEach(a => zip.file(a.caminho, a.blob));
    if (typeof exportarParaGestao === 'function' && p.estruturas.length) zip.file('gestao-conceitual.json', JSON.stringify(exportarParaGestao(p), null, 2));
    if (p.qfdBackup) zip.file('qfd-backup.json', JSON.stringify(p.qfdBackup, null, 2));
    if (extras.relatorioHtml) zip.file('relatorio.html', typeof extras.relatorioHtml === 'function' ? extras.relatorioHtml(mapa) : extras.relatorioHtml);
    if (extras.relatorioPreliminarHtml && p.preliminar && p.preliminar.iniciado) zip.file('relatorio-preliminar.html', extras.relatorioPreliminarHtml(mapa));
    zip.file('LEIA-ME.txt', [
        'Projeto conceitual exportado pelo Sistema de Projeto Conceitual.',
        '', '- projeto-conceitual.json: todos os dados (abra em "Abrir projeto" para continuar de onde parou).',
        '- imagens/: fotos e esboços dos princípios de solução e da concepção.',
        '- diagramas/: estruturas de funções em SVG (abrem no navegador, Inkscape, Word, PowerPoint).',
        '- relatorio.html: relatório completo (abra no navegador; para PDF, use Imprimir → Salvar como PDF).',
        '- relatorio-preliminar.html: relatório do projeto preliminar (quando iniciado).',
        '- gestao-conceitual.json: funções, princípios e concepção para o Gestão de Projetos (árvore TRL); o Gestão também aceita este ZIP inteiro.',
        '- qfd-backup.json: o backup do QFD de onde o projeto partiu.'
    ].join('\n'));
    return zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
}

/** Lê um ZIP exportado (ou o JSON sozinho). Devolve o projeto normalizado; grava as imagens. */
async function lerZipOuJson(arquivo) {
    if (/\.json$/i.test(arquivo.name) || arquivo.type === 'application/json') {
        const d = JSON.parse((await arquivo.text()).replace(/^﻿/, ''));
        return { dados: d, qfd: ehBackupQFD(d) };
    }
    if (typeof JSZip === 'undefined') throw new Error('Biblioteca de ZIP não carregada.');
    const zip = await JSZip.loadAsync(arquivo);
    const entrada = zip.file('projeto-conceitual.json') || zip.file(/\.json$/i).find(f => !/^__MACOSX/.test(f.name));
    if (!entrada) throw new Error('O ZIP não tem o arquivo projeto-conceitual.json.');
    const d = JSON.parse((await entrada.async('string')).replace(/^﻿/, ''));
    if (ehBackupQFD(d)) return { dados: d, qfd: true };
    const mapa = d.arquivosImagens || {};
    for (const [id, caminho] of Object.entries(mapa)) {
        const f = zip.file(caminho);
        if (!f) continue;
        const blob = await f.async('blob');
        const tipo = { jpg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml', gif: 'image/gif', webp: 'image/webp' }[caminho.split('.').pop()] || 'application/octet-stream';
        await Imagens.gravarBruto(id, new Blob([blob], { type: tipo }), tipo, caminho.split('/').pop());
    }
    delete d.arquivosImagens;
    return { dados: d, qfd: false };
}

// ==== js/catalogo.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * CATÁLOGO DE PRINCÍPIOS DE SOLUÇÃO
 * Pré-preenche a matriz morfológica: para cada função elementar (verbo + substantivo), procura no catálogo
 * os princípios de solução conhecidos (catálogos de projeto — métodos discursivos, Quadro 1 de Reis, 2003;
 * análise de sistemas técnicos existentes). Os itens entram marcados como "sugestão do catálogo" e o
 * projetista apaga, reordena ou acrescenta os seus.
 *
 * Cada entrada: verbos (radicais, sem acento), objetos (radicais; vazio = qualquer), princípios.
 */

'use strict';

/** Verbos usuais de funções técnicas (Pahl et al., 2005; Back et al., 2008) para autocompletar nomes. */
const VERBOS_FUNCAO = [
    'Absorver', 'Acionar', 'Acumular', 'Ajustar', 'Alimentar', 'Alinhar', 'Amortecer', 'Amplificar', 'Apoiar', 'Aquecer', 'Armazenar',
    'Bombear', 'Captar', 'Carregar', 'Classificar', 'Cobrir', 'Colher', 'Comandar', 'Comprimir', 'Conduzir', 'Conectar', 'Controlar',
    'Converter', 'Cortar', 'Desacoplar', 'Descarregar', 'Detectar', 'Direcionar', 'Dissipar', 'Distribuir', 'Dosar', 'Elevar',
    'Esfriar', 'Fixar', 'Frear', 'Girar', 'Guiar', 'Indicar', 'Isolar', 'Limpar', 'Medir', 'Misturar', 'Mover', 'Posicionar',
    'Proteger', 'Pulverizar', 'Receber', 'Reduzir', 'Regular', 'Rolar', 'Secar', 'Selar', 'Separar', 'Sustentar', 'Transmitir',
    'Transportar', 'Triturar', 'Vedar',
    'Aterrar', 'Comunicar', 'Condicionar', 'Diagnosticar', 'Energizar', 'Filtrar', 'Informar', 'Localizar', 'Monitorar', 'Processar', 'Registrar'
];

const CATALOGO_PRINCIPIOS = [
    // ---------- energia mecânica ----------
    { verbos: ['transmit', 'conduz', 'transfer'], objetos: ['torque', 'moviment', 'rotac', 'potenc', 'forca'], principios: [
        ['Corrente e rodas dentadas', 'Transmissão por corrente de rolos; boa eficiência, admite distância entre eixos.'],
        ['Correia sincronizadora', 'Correia dentada; silenciosa, sem lubrificação, sem deslizamento.'],
        ['Correia em V / plana', 'Transmissão por atrito; amortece choques, pode deslizar.'],
        ['Engrenagens', 'Par de engrenagens cilíndricas ou cônicas; compacta, relação fixa.'],
        ['Eixo cardã', 'Árvore com juntas universais; transmite entre eixos desalinhados.'],
        ['Transmissão hidráulica', 'Bomba e motor hidráulico; flexível no arranjo, perdas maiores.']
    ] },
    { verbos: ['transmit', 'conduz', 'distribu', 'transfer'], objetos: ['carga', 'esforc', 'peso'], principios: [
        ['Raios tensionados', 'Elementos finos trabalhando à tração entre cubo e aro.'],
        ['Disco monobloco', 'Placa contínua entre cubo e aro; rígida, mais pesada.'],
        ['Braços (3 a 5) em compósito', 'Poucos braços rígidos de fibra; leve, caro.'],
        ['Treliça', 'Barras articuladas formando triângulos; leve e rígida.'],
        ['Viga ou perfil estrutural', 'Perfil laminado ou dobrado trabalhando à flexão.']
    ] },
    { verbos: ['convert', 'transform', 'gerar', 'produz'], objetos: ['eletric'], principios: [
        ['Motor elétrico CC', 'Controle simples de velocidade; escovas exigem manutenção.'],
        ['Motor CC sem escovas (BLDC)', 'Alta eficiência, precisa de controlador.'],
        ['Motor de indução trifásico', 'Robusto e barato, precisa de inversor para variar a velocidade.'],
        ['Motor de passo', 'Posicionamento em malha aberta; torque cai com a rotação.'],
        ['Servomotor', 'Posição e velocidade controladas em malha fechada.'],
        ['Solenoide / atuador linear elétrico', 'Movimento linear curto ou com fuso.']
    ] },
    { verbos: ['convert', 'transform', 'gerar'], objetos: ['hidraul', 'pressao', 'fluido', 'oleo'], principios: [
        ['Cilindro hidráulico', 'Força elevada em movimento linear.'],
        ['Motor hidráulico', 'Torque elevado em baixa rotação.'],
        ['Bomba de engrenagens', 'Simples e robusta, vazão fixa.'],
        ['Bomba de pistões axiais', 'Vazão variável, alta pressão.']
    ] },
    { verbos: ['convert', 'transform', 'gerar'], objetos: ['pneumat', 'ar comprim'], principios: [
        ['Cilindro pneumático', 'Movimento rápido e limpo, força limitada.'],
        ['Motor pneumático', 'Seguro em ambientes inflamáveis.'],
        ['Músculo pneumático', 'Atuador flexível de contração.']
    ] },
    { verbos: ['convert', 'transform', 'gerar', 'acion'], objetos: ['humana', 'muscular', 'pedal', 'manual', 'operador'], principios: [
        ['Pedivela e pedais', 'Força das pernas em movimento rotativo.'],
        ['Manivela', 'Força do braço em rotação.'],
        ['Alavanca', 'Amplifica a força com curso maior.'],
        ['Volante manual', 'Ajustes finos por rotação.']
    ] },
    { verbos: ['reduz', 'amplific', 'ajust', 'vari', 'alter'], objetos: ['velocid', 'rotac', 'torque', 'relac'], principios: [
        ['Redutor de engrenagens', 'Relação fixa, compacto.'],
        ['Câmbio de marchas (descarrilhador)', 'Várias relações escalonadas.'],
        ['Cubo com marchas internas', 'Marchas protegidas no cubo; pouca manutenção.'],
        ['CVT por polias variáveis', 'Variação contínua da relação.'],
        ['Inversor de frequência', 'Varia a rotação do motor elétrico.'],
        ['Parafuso sem-fim e coroa', 'Grande redução, irreversível.']
    ] },
    { verbos: ['armazen', 'acumul', 'guard'], objetos: ['energ', 'eletric', 'carga'], principios: [
        ['Bateria de íons de lítio', 'Alta densidade de energia.'],
        ['Bateria chumbo-ácido', 'Barata, pesada.'],
        ['Supercapacitor', 'Carga e descarga rápidas, pouca energia.'],
        ['Mola', 'Energia potencial elástica.'],
        ['Volante de inércia', 'Energia cinética de rotação.'],
        ['Acumulador hidropneumático', 'Energia em fluido sob pressão.']
    ] },
    { verbos: ['frear', 'parar', 'dissip', 'desaceler', 'deter', 'reduz'], objetos: ['moviment', 'velocid', 'frenag', 'energ', 'roda', 'rotac', 'calor'], principios: [
        ['Freio na pista do aro (V-brake)', 'Sapatas sobre o aro; leve e barato, perde eficiência com água.'],
        ['Freio a disco mecânico', 'Pinça acionada por cabo; boa eficiência em chuva.'],
        ['Freio a disco hidráulico', 'Maior força e modulação; manutenção especializada.'],
        ['Freio a tambor no cubo', 'Fechado, pouca manutenção, mais pesado.'],
        ['Contra-pedal', 'Freio no cubo acionado pedalando para trás.'],
        ['Freio regenerativo', 'Motor elétrico como gerador; recupera energia.']
    ] },
    { verbos: ['amortec', 'absorv', 'atenu', 'isol'], objetos: ['impact', 'vibrac', 'choque', 'ruido', 'oscil'], principios: [
        ['Pneu de baixa pressão (largo)', 'O ar do pneu absorve as irregularidades.'],
        ['Mola helicoidal com amortecedor', 'Suspensão com dissipação viscosa.'],
        ['Elastômero (coxim de borracha)', 'Simples, sem manutenção.'],
        ['Amortecedor a ar', 'Rigidez ajustável pela pressão.'],
        ['Estrutura flexível (deflexão controlada)', 'Componentes projetados para fletir.']
    ] },
    { verbos: ['sustent', 'suport', 'apoi', 'resist'], objetos: [], principios: [
        ['Quadro tubular soldado', 'Tubos unidos por solda; robusto e de fácil fabricação.'],
        ['Chassi em perfis dobrados', 'Chapas dobradas e parafusadas.'],
        ['Monobloco em compósito', 'Peça única moldada; leve e caro.'],
        ['Treliça espacial', 'Barras formando triângulos; leve e rígida.'],
        ['Fundido ou injetado', 'Forma complexa em peça única, para grandes lotes.']
    ] },
    { verbos: ['gir', 'rot', 'permit', 'apoi', 'mancal'], objetos: ['eixo', 'rotac', 'gir', 'cubo', 'mancal'], principios: [
        ['Rolamento de esferas de contato angular (cone e copo)', 'Ajustável, desmontável, exige regulagem.'],
        ['Rolamento selado (cartucho)', 'Montado pronto, protegido de água e poeira.'],
        ['Bucha de bronze', 'Simples e barata, atrito maior.'],
        ['Mancal de rolos cônicos', 'Suporta cargas radiais e axiais elevadas.'],
        ['Mancal hidrodinâmico', 'Filme de óleo; sem contato em regime.']
    ] },
    { verbos: ['fix', 'prend', 'conect', 'unir', 'acopl', 'mont'], objetos: [], principios: [
        ['Parafuso e porca', 'Desmontável, exige ferramenta.'],
        ['Blocagem rápida (excêntrico)', 'Monta e desmonta sem ferramenta.'],
        ['Eixo passante (thru-axle)', 'Rígido e alinhado, rosqueado no garfo.'],
        ['Solda', 'Permanente, sem folgas.'],
        ['Rebite', 'Permanente, sem calor.'],
        ['Encaixe por pressão / engate rápido', 'Montagem rápida, sem ferramenta.'],
        ['Adesivo estrutural', 'Distribui as tensões; união permanente.']
    ] },
    { verbos: ['contat', 'rol', 'tracion', 'aderir', 'apoi', 'desloc', 'mover'], objetos: ['solo', 'chao', 'piso', 'terreno', 'via'], principios: [
        ['Pneu com câmara de ar', 'Barato e fácil de reparar.'],
        ['Pneu sem câmara (tubeless) com selante', 'Menos furos, pressão menor.'],
        ['Pneu maciço / sem ar', 'Não fura; mais pesado e menos confortável.'],
        ['Esteira', 'Grande área de contato, baixa compactação do solo.'],
        ['Rodado duplo', 'Distribui a carga, mais tração.']
    ] },
    { verbos: ['guiar', 'direcion', 'orient', 'conduz', 'alinh'], objetos: [], principios: [
        ['Guia linear com patins', 'Movimento retilíneo preciso.'],
        ['Barra de direção e articulação', 'Direção mecânica.'],
        ['Direção hidráulica', 'Menor esforço do operador.'],
        ['Trilho / canaleta', 'Guia simples por contato.'],
        ['Guidão', 'Comando manual direto.']
    ] },
    { verbos: ['proteg', 'cobr', 'isol', 'ved', 'sel'], objetos: [], principios: [
        ['Carenagem em chapa', 'Proteção mecânica contra contato.'],
        ['Retentor / vedação labial', 'Impede a entrada de água e poeira.'],
        ['Fole (sanfona)', 'Protege peças móveis.'],
        ['Pintura eletrostática / galvanização', 'Proteção contra corrosão.'],
        ['Invólucro com grau IP', 'Proteção de eletrônicos.']
    ] },
    { verbos: ['elev', 'levant', 'ergu', 'iç'], objetos: [], principios: [
        ['Cilindro hidráulico', 'Força alta em curso linear.'],
        ['Fuso de esferas', 'Precisão e irreversibilidade com freio.'],
        ['Talha / guincho de cabo', 'Grandes cursos.'],
        ['Mecanismo pantográfico (tesoura)', 'Elevação compacta.'],
        ['Elevador de canecas', 'Transporte vertical de granéis.']
    ] },
    { verbos: ['transport', 'mover', 'conduz', 'desloc', 'aliment', 'carreg', 'descarreg'], objetos: ['grao', 'semente', 'granel', 'produto', 'material', 'massa', 'po', 'insumo', 'fertiliz'], principios: [
        ['Rosca sem-fim (helicoide)', 'Transporte fechado de granéis.'],
        ['Esteira transportadora', 'Contínua, para produtos variados.'],
        ['Transporte pneumático', 'Tubulação com ar; trajetos flexíveis.'],
        ['Calha vibratória', 'Dosa e transporta com vibração.'],
        ['Elevador de canecas', 'Transporte vertical.'],
        ['Por gravidade (tremonha e calha)', 'Sem acionamento.']
    ] },
    // ---------- agrícolas ----------
    { verbos: ['dos', 'distribu', 'meter', 'singular', 'individualiz'], objetos: ['semente', 'grao'], principios: [
        ['Disco perfurado horizontal', 'Mecânico, simples; depende da classificação da semente.'],
        ['Dosador pneumático a vácuo', 'Alta precisão de espaçamento, maior custo.'],
        ['Dedos prensores', 'Bom para sementes graúdas e irregulares (milho).'],
        ['Rotor acanalado', 'Fluxo contínuo para sementes miúdas (trigo, arroz).'],
        ['Disco inclinado', 'Singulariza sem classificação rigorosa.']
    ] },
    { verbos: ['dos', 'distribu', 'aplic'], objetos: ['fertiliz', 'adubo', 'calcar', 'corretiv', 'insumo'], principios: [
        ['Rosca dosadora (helicoide)', 'Dosagem volumétrica proporcional à rotação.'],
        ['Rotor dentado', 'Para fertilizantes granulados.'],
        ['Esteira com comporta', 'Distribuição a lanço ou em linha.'],
        ['Disco centrífugo (lanço)', 'Larga faixa de aplicação.']
    ] },
    { verbos: ['cort', 'romp', 'secc'], objetos: ['palha', 'resid', 'cobert'], principios: [
        ['Disco de corte liso', 'Bom em palha seca, exige carga vertical.'],
        ['Disco ondulado', 'Mobiliza mais solo, corta palha úmida.'],
        ['Disco recortado', 'Mais agressivo no corte.'],
        ['Facão / lâmina', 'Simples, embucha com muita palha.']
    ] },
    { verbos: ['abr', 'sulc', 'mobiliz', 'escarific'], objetos: ['sulco', 'solo', 'terra'], principios: [
        ['Haste sulcadora', 'Rompe camadas compactadas; maior força de tração.'],
        ['Disco duplo defasado', 'Menor mobilização e esforço.'],
        ['Disco simples', 'Para solos sem compactação.'],
        ['Botinha / sulcador tipo enxada', 'Barato, para solo preparado.']
    ] },
    { verbos: ['cobr', 'fech', 'compact', 'firm'], objetos: ['sulco', 'semente', 'solo'], principios: [
        ['Rodas compactadoras em V', 'Fecha o sulco com pressão lateral.'],
        ['Roda compactadora única', 'Simples, pressão sobre a linha.'],
        ['Correntes arrastadas', 'Cobre sem compactar.'],
        ['Discos cobridores', 'Puxam o solo sobre o sulco.']
    ] },
    { verbos: ['colh', 'arranc', 'recolh', 'cort'], objetos: ['planta', 'grao', 'fruto', 'cultura', 'colmo', 'espiga', 'forrag'], principios: [
        ['Barra de corte com navalhas', 'Corte alternativo junto ao solo.'],
        ['Molinete', 'Conduz as plantas à barra de corte.'],
        ['Plataforma de espigas (rolos espigadores)', 'Para milho.'],
        ['Recolhedor (pick-up) de dedos', 'Recolhe material enleirado.'],
        ['Vibrador de tronco', 'Derriça frutos (café, citros).']
    ] },
    { verbos: ['separ', 'classific', 'limp', 'peneir', 'selecion', 'debulh', 'trilh'], objetos: [], principios: [
        ['Peneiras vibratórias', 'Separa por tamanho.'],
        ['Ventilador / coluna de ar', 'Separa por massa e forma (impurezas leves).'],
        ['Mesa densimétrica', 'Separa por densidade.'],
        ['Cilindro trilhador e côncavo', 'Debulha por impacto e atrito.'],
        ['Ciclone', 'Separa partículas do ar.'],
        ['Separador óptico (câmera)', 'Separa por cor ou defeito.'],
        ['Trieur (cilindro alveolado)', 'Separa por comprimento.']
    ] },
    { verbos: ['sec', 'desidrat'], objetos: [], principios: [
        ['Secador de fluxo contínuo com ar aquecido', 'Grande capacidade.'],
        ['Secagem estacionária em silo', 'Ar natural ou pouco aquecido; lenta.'],
        ['Secagem solar', 'Barata, depende do clima.'],
        ['Secador rotativo', 'Mistura enquanto seca.']
    ] },
    { verbos: ['pulveriz', 'aplic', 'asperg'], objetos: ['liquid', 'calda', 'defensiv', 'agua', 'produto'], principios: [
        ['Bicos hidráulicos de jato plano', 'Gotas médias; uso geral.'],
        ['Bicos com indução de ar', 'Gotas grossas, menos deriva.'],
        ['Atomizador rotativo (disco)', 'Gotas uniformes, baixo volume.'],
        ['Turbopulverizador (ar)', 'Penetra na copa das plantas.'],
        ['Pulverização eletrostática', 'Melhora a deposição.']
    ] },
    { verbos: ['mistur', 'homogeneiz', 'agit'], objetos: [], principios: [
        ['Misturador de pás', 'Uso geral.'],
        ['Misturador helicoidal (vertical)', 'Para rações e granéis.'],
        ['Tambor rotativo', 'Suave, para produtos frágeis.'],
        ['Agitação por retorno de bomba', 'Mantém caldas homogêneas.']
    ] },
    { verbos: ['tritur', 'moer', 'moa', 'picar', 'fragment', 'quebr'], objetos: [], principios: [
        ['Moinho de martelos', 'Robusto, para grãos e fibras.'],
        ['Moinho de rolos', 'Granulometria uniforme.'],
        ['Faca rotativa (picador)', 'Para forragem.'],
        ['Britador de mandíbulas', 'Para materiais duros.']
    ] },
    { verbos: ['bomb', 'succion', 'recalc', 'escoar'], objetos: [], principios: [
        ['Bomba centrífuga', 'Vazão alta, pressão moderada.'],
        ['Bomba de diafragma', 'Resiste a produtos químicos.'],
        ['Bomba de pistão', 'Pressão alta.'],
        ['Bomba de engrenagens', 'Fluidos viscosos.']
    ] },
    { verbos: ['aquec', 'esquent'], objetos: [], principios: [
        ['Resistência elétrica', 'Controle simples.'],
        ['Queimador a gás / lenha', 'Energia barata, exige exaustão.'],
        ['Trocador de calor', 'Aproveita calor residual.'],
        ['Coletor solar', 'Energia gratuita, intermitente.'],
        ['Indução', 'Aquecimento rápido de peças metálicas.']
    ] },
    { verbos: ['esfri', 'resfri', 'refriger'], objetos: [], principios: [
        ['Ventilação forçada', 'Simples, limitada à temperatura do ar.'],
        ['Ciclo de compressão de vapor', 'Temperaturas abaixo do ambiente.'],
        ['Evaporação de água', 'Barato em clima seco.'],
        ['Dissipador aletado', 'Passivo.'],
        ['Pastilha Peltier', 'Compacta, baixa eficiência.']
    ] },
    // ---------- sinais e controle ----------
    { verbos: ['med', 'detect', 'sent', 'perceb', 'monitor', 'identific', 'verific', 'capt'], objetos: ['posic', 'distanc', 'desloc', 'presenc', 'nivel'], principios: [
        ['Sensor indutivo', 'Detecta metal sem contato.'],
        ['Sensor capacitivo', 'Detecta materiais diversos, inclusive grãos.'],
        ['Sensor óptico (barreira / reflexivo)', 'Detecção rápida, sensível a poeira.'],
        ['Ultrassom', 'Mede distância e nível.'],
        ['Encoder', 'Posição angular ou linear.'],
        ['Chave fim de curso', 'Contato mecânico simples.']
    ] },
    { verbos: ['med', 'detect', 'sent', 'monitor', 'capt'], objetos: ['velocid', 'rotac'], principios: [
        ['Sensor de efeito Hall com ímã', 'Robusto e barato.'],
        ['Encoder óptico', 'Alta resolução.'],
        ['Radar / GNSS', 'Velocidade de deslocamento real.'],
        ['Tacogerador', 'Sinal analógico proporcional.']
    ] },
    { verbos: ['med', 'detect', 'sent', 'monitor', 'capt'], objetos: ['forca', 'carga', 'pressao', 'peso', 'massa', 'torque'], principios: [
        ['Célula de carga (extensômetro)', 'Força e peso com boa exatidão.'],
        ['Transdutor de pressão piezorresistivo', 'Pressão em fluidos.'],
        ['Sensor piezoelétrico', 'Forças dinâmicas e impactos.'],
        ['Torquímetro rotativo', 'Torque em eixos girando.']
    ] },
    { verbos: ['med', 'detect', 'sent', 'monitor', 'capt'], objetos: ['temperat', 'umidad', 'clima'], principios: [
        ['Termopar', 'Ampla faixa de temperatura.'],
        ['Termorresistência (PT100)', 'Exatidão.'],
        ['Termistor NTC', 'Barato.'],
        ['Sensor capacitivo de umidade', 'Umidade do ar ou do grão.'],
        ['Infravermelho', 'Sem contato.']
    ] },
    { verbos: ['control', 'regul', 'comand', 'process', 'gerenci', 'acion'], objetos: [], principios: [
        ['Comando mecânico (alavancas e cabos)', 'Sem energia elétrica.'],
        ['Microcontrolador (Arduino, ESP32)', 'Barato e flexível.'],
        ['CLP', 'Robusto, padrão industrial.'],
        ['Controle hidráulico proporcional', 'Para grandes potências.'],
        ['Relés e contatores', 'Lógica simples.']
    ] },
    { verbos: ['indic', 'inform', 'mostr', 'exib', 'sinaliz', 'alert', 'comunic'], objetos: [], principios: [
        ['Mostrador analógico', 'Leitura rápida de tendência.'],
        ['Display LCD / OLED', 'Valores numéricos e menus.'],
        ['Lâmpadas / LEDs indicadores', 'Estados simples.'],
        ['Sinal sonoro', 'Alertas sem olhar.'],
        ['Aplicativo no celular (Bluetooth / Wi-Fi)', 'Interface rica, sem painel físico.']
    ] },
    { verbos: ['receb', 'entr', 'insir', 'introduz'], objetos: ['comand', 'sinal', 'ordem', 'ajust', 'usuario', 'operador'], principios: [
        ['Botões e chaves', 'Comando direto.'],
        ['Manete / alavanca', 'Comando proporcional.'],
        ['Tela sensível ao toque', 'Comandos variados.'],
        ['Pedal', 'Mãos livres.'],
        ['Controle remoto', 'Comando à distância.']
    ] },
    { verbos: ['receb', 'aliment', 'abastec', 'carreg', 'armazen', 'acumul', 'conter'], objetos: ['grao', 'semente', 'produto', 'material', 'insumo', 'granel', 'fertiliz'], principios: [
        ['Reservatório (tremonha) em chapa', 'Robusto, escoamento por gravidade.'],
        ['Reservatório em polietileno', 'Leve, não corrói.'],
        ['Silo bolsa', 'Armazenagem temporária barata.'],
        ['Big bag com descarga inferior', 'Abastecimento rápido.']
    ] },
    { verbos: ['convert', 'transform'], objetos: ['moviment', 'rotac', 'linear', 'alternativ'], principios: [
        ['Biela-manivela', 'Rotação ↔ movimento alternativo.'],
        ['Came e seguidor', 'Movimento programado pelo perfil do came.'],
        ['Pinhão e cremalheira', 'Rotação → movimento linear.'],
        ['Fuso (parafuso de potência)', 'Rotação → linear com grande redução.'],
        ['Excêntrico', 'Oscilação simples e robusta.']
    ] },
    { verbos: ['acion', 'receb', 'mov', 'aliment'], objetos: ['mecanism', 'acionamento', 'dosador', 'rotor', 'eixo de acion'], principios: [
        ['Roda de terra (acionamento pelo rodado)', 'Dose proporcional ao deslocamento, sem energia externa; patina.'],
        ['Tomada de potência (TDP) do trator', 'Muita potência disponível; rotação fixa.'],
        ['Motor hidráulico do trator', 'Rotação ajustável, usa o sistema hidráulico existente.'],
        ['Motor elétrico com controle', 'Rotação variável por comando (taxa variável).'],
        ['Motor a combustão próprio', 'Independe do trator; peso e manutenção.']
    ] },
    { verbos: ['deposit', 'coloc', 'enterr', 'semear', 'plant'], objetos: ['solo', 'sulco', 'insumo', 'semente', 'muda'], principios: [
        ['Tubo condutor por gravidade', 'Simples; a semente pode quicar e perder o espaçamento.'],
        ['Condutor com esteira (escova)', 'Leva a semente até o fundo do sulco sem quicar.'],
        ['Ejetor pneumático', 'Lança a semente com velocidade controlada.'],
        ['Roda puncionadora', 'Abre a cova e deposita sem sulco contínuo.'],
        ['Distribuição a lanço', 'Rápida, sem precisão de posição.']
    ] },
    // ---------- elétrico ----------
    { verbos: ['receb', 'aliment', 'fornec', 'energiz', 'suprir', 'captar'], objetos: ['energia eletr', 'eletric', 'alimentac', 'tensao', 'rede', 'potencia'], principios: [
        ['Rede elétrica 127/220 V', 'Energia contínua e barata onde há rede; exige instalação e proteção.'],
        ['Bateria com BMS (lítio)', 'Autonomia sem rede; o BMS protege contra sobrecarga e descarga profunda.'],
        ['Painel fotovoltaico + controlador MPPT', 'Energia no campo, sem rede; depende de sol e de armazenamento.'],
        ['Bateria/alternador do trator (12 V)', 'Aproveita a energia já disponível na máquina; potência limitada.'],
        ['Gerador a combustão', 'Alta potência sem rede; ruído e manutenção.'],
        ['Alimentação pelo cabo de dados (PoE / USB)', 'Um cabo só para energia e dados; baixa potência.']
    ] },
    { verbos: ['convert', 'transform', 'regul', 'ajust', 'adequ', 'reduz', 'elev'], objetos: ['tensao', 'eletric', 'ca ', 'cc ', 'ca-cc', 'cc-cc', 'alimentac', 'potencia eletr', 'corrente alternada', 'corrente continua'], principios: [
        ['Fonte chaveada CA-CC', 'Compacta e eficiente; gera ruído de alta frequência.'],
        ['Conversor CC-CC abaixador (buck)', 'Reduz a tensão com alta eficiência (ex.: 12 V → 5 V).'],
        ['Conversor CC-CC elevador (boost)', 'Eleva a tensão de baterias.'],
        ['Regulador linear (LDO)', 'Simples e sem ruído; desperdiça energia em calor.'],
        ['Transformador + retificador', 'Robusto e isolado; pesado.'],
        ['Inversor CC-CA', 'Gera corrente alternada a partir de bateria/painel.']
    ] },
    { verbos: ['proteg', 'isol', 'seccion', 'interromp', 'limit'], objetos: ['circuito', 'eletric', 'sobrecorrente', 'curto', 'surto', 'sobretensao', 'instalac', 'choque', 'equipamento'], principios: [
        ['Fusível', 'Barato e rápido; precisa ser trocado depois de atuar.'],
        ['Disjuntor termomagnético', 'Protege contra sobrecarga e curto; rearmável.'],
        ['Dispositivo DR (diferencial residual)', 'Protege as pessoas contra choque elétrico.'],
        ['DPS (protetor de surto)', 'Desvia surtos de tensão (raios, manobras).'],
        ['Diodo TVS / varistor', 'Protege a eletrônica contra picos de tensão.'],
        ['Fusível rearmável (PTC)', 'Volta a conduzir sozinho depois de esfriar.'],
        ['Relé térmico de sobrecarga', 'Protege motores contra sobreaquecimento.']
    ] },
    { verbos: ['acion', 'comand', 'chave', 'ligar', 'aliment', 'control'], objetos: ['motor', 'carga', 'atuador', 'bomba', 'valvula', 'solenoide', 'lampada', 'resistencia'], principios: [
        ['Contator', 'Liga cargas de potência por comando de baixa tensão; robusto.'],
        ['Relé eletromecânico', 'Simples e barato; desgaste mecânico dos contatos.'],
        ['Relé de estado sólido (SSR)', 'Sem desgaste e silencioso; aquece.'],
        ['MOSFET com PWM', 'Controla a potência de cargas CC com eficiência.'],
        ['Ponte H / driver de motor CC', 'Controla sentido e velocidade de motores CC.'],
        ['Inversor de frequência', 'Controla a velocidade de motores de indução.'],
        ['Soft-starter', 'Partida suave de motores, menos pico de corrente.']
    ] },
    { verbos: ['distribu', 'conduz', 'levar', 'transmit'], objetos: ['energia', 'eletric', 'potencia eletr', 'alimentac'], principios: [
        ['Quadro de distribuição com barramento', 'Organiza e protege os circuitos.'],
        ['Régua de bornes', 'Ligações organizadas e fáceis de manter.'],
        ['Chicote elétrico com conectores', 'Montagem rápida em série; padrão automotivo.'],
        ['Cabos em eletroduto / eletrocalha', 'Proteção mecânica dos cabos.']
    ] },
    { verbos: ['conect', 'lig', 'unir', 'acopl'], objetos: ['eletric', 'cabo', 'fio', 'sinal', 'conector', 'chicote'], principios: [
        ['Conector circular IP67 (M12)', 'Estanque, padrão em sensores industriais.'],
        ['Conector automotivo (tipo Deutsch)', 'Resiste a vibração, água e poeira.'],
        ['Borne de mola / parafuso', 'Simples para painéis.'],
        ['Terminal crimpado', 'Ligação confiável e rápida.'],
        ['Solda em placa', 'Permanente e compacta.']
    ] },
    { verbos: ['aterr', 'isol', 'blind'], objetos: [], principios: [
        ['Haste de aterramento', 'Escoa correntes de fuga e surtos.'],
        ['Isolamento galvânico (optoacoplador / transformador)', 'Separa circuitos de potência e de controle.'],
        ['Cabo blindado aterrado em um ponto', 'Reduz interferência nos sinais.'],
        ['Dupla isolação (classe II)', 'Dispensa aterramento do equipamento.']
    ] },
    { verbos: ['med', 'monitor', 'sent', 'capt', 'detect'], objetos: ['corrente', 'tensao', 'consumo', 'energia', 'potencia'], principios: [
        ['Resistor shunt + amplificador', 'Barato e preciso em CC.'],
        ['Sensor de corrente por efeito Hall', 'Isolado, mede CC e CA.'],
        ['Transformador de corrente (TC)', 'Para CA, sem contato elétrico.'],
        ['Divisor resistivo', 'Mede tensão com o conversor A/D.'],
        ['Medidor de energia com Modbus', 'Pronto para integrar ao controle.'],
        ['CI monitor de energia (ex.: INA219)', 'Tensão, corrente e potência por I2C.']
    ] },
    // ---------- automação e eletrônica ----------
    { verbos: ['capt', 'med', 'detect', 'sent', 'ler', 'perceb', 'adquir'], objetos: ['sinal', 'processo', 'grandeza', 'variavel', 'sensor', 'leitura'], principios: [
        ['Sensor analógico com saída 0–10 V / 4–20 mA', 'Padrão industrial, fácil de ligar ao CLP.'],
        ['Sensor digital (I2C / SPI)', 'Ligação direta ao microcontrolador, já calibrado.'],
        ['Sensor óptico / infravermelho', 'Rápido, sem contato; sensível a sujeira.'],
        ['Câmera e visão computacional', 'Vê muitas coisas ao mesmo tempo; exige processamento.'],
        ['Chave / sensor de contato', 'Simples e barato para presença ou fim de curso.'],
        ['Sensor capacitivo', 'Detecta produtos não metálicos (grãos, líquidos).']
    ] },
    { verbos: ['condicion', 'amplific', 'filtr', 'adequ', 'convert', 'digitaliz', 'trat'], objetos: ['sinal', 'leitura', 'medida', 'sensor', 'analog'], principios: [
        ['Amplificador operacional', 'Amplifica e adapta a faixa do sinal.'],
        ['Amplificador de instrumentação', 'Para sinais pequenos (célula de carga, termopar).'],
        ['Filtro RC / filtro ativo', 'Remove ruído antes da leitura.'],
        ['Conversor A/D externo (16–24 bits)', 'Mais resolução que o do microcontrolador.'],
        ['Transmissor 4–20 mA', 'Sinal robusto a longas distâncias.'],
        ['Filtro digital no software (média, Kalman)', 'Sem componentes extras.']
    ] },
    { verbos: ['process', 'calcul', 'decid', 'execut', 'control', 'gerenci', 'comput'], objetos: ['dado', 'sinal', 'informac', 'logica', 'algoritmo', 'leitura', 'process', 'malha'], principios: [
        ['Microcontrolador (ESP32, STM32, Arduino)', 'Barato, baixo consumo, tempo real.'],
        ['CLP (controlador lógico programável)', 'Robusto e padrão industrial.'],
        ['Computador de placa única (Raspberry Pi)', 'Processamento alto, visão e Linux.'],
        ['FPGA', 'Processamento paralelo muito rápido.'],
        ['Controle PID em software', 'Malha fechada simples e conhecida.'],
        ['Controle adaptativo / preditivo', 'Melhor desempenho com variações do processo; mais complexo.']
    ] },
    { verbos: ['comunic', 'transmit', 'envi', 'troc', 'conect', 'integr'], objetos: ['dado', 'sinal', 'informac', 'rede', 'nuvem', 'celular', 'trator', 'remot', 'mensag'], principios: [
        ['CAN / ISOBUS', 'Padrão em máquinas agrícolas e veículos.'],
        ['RS-485 com Modbus RTU', 'Robusto, longa distância, industrial.'],
        ['Ethernet / Modbus TCP', 'Alta taxa, redes industriais.'],
        ['Wi-Fi com MQTT', 'Envio à nuvem/IoT onde há rede.'],
        ['Bluetooth Low Energy', 'Ligação com o celular, curto alcance.'],
        ['LoRa / LoRaWAN', 'Longo alcance no campo, poucos dados.'],
        ['Rede celular 4G / NB-IoT', 'Cobertura ampla; custo de dados.']
    ] },
    { verbos: ['armazen', 'registr', 'grav', 'guard', 'salv'], objetos: ['dado', 'informac', 'registro', 'histor', 'leitura', 'medic'], principios: [
        ['Cartão SD', 'Grande capacidade, removível.'],
        ['Memória flash interna / EEPROM', 'Sem peças extras; pouca capacidade.'],
        ['Banco de dados em nuvem', 'Acesso remoto e histórico ilimitado; depende de conexão.'],
        ['Datalogger dedicado', 'Pronto para uso.']
    ] },
    { verbos: ['localiz', 'posicion', 'georreferenc', 'naveg', 'guiar', 'orient'], objetos: ['posic', 'local', 'gps', 'gnss', 'campo', 'maquina', 'trajet', 'coordenad'], principios: [
        ['Receptor GNSS (GPS)', 'Posição com erro de metros.'],
        ['GNSS RTK', 'Posição centimétrica; precisa de base/correção.'],
        ['Unidade inercial (IMU)', 'Orientação e movimento; deriva com o tempo.'],
        ['Encoder de roda (odometria)', 'Distância percorrida; erra com patinagem.'],
        ['Visão computacional', 'Segue linhas da cultura; sensível à luz.']
    ] },
    { verbos: ['diagnost', 'supervision', 'verific', 'detect', 'monitor'], objetos: ['falha', 'erro', 'defeito', 'funcionamento', 'estado'], principios: [
        ['Watchdog', 'Reinicia o controle se o software travar.'],
        ['Autodiagnóstico por software', 'Testa sensores e atuadores ao ligar.'],
        ['Registro de falhas (log)', 'Ajuda a manutenção a achar a causa.'],
        ['LED / buzzer de estado', 'Mostra o problema ao operador.'],
        ['Alerta no celular', 'Avisa à distância.']
    ] },
    { verbos: ['ved', 'sel', 'estanq'], objetos: [], principios: [
        ['Anel O-ring', 'Vedação estática simples.'],
        ['Retentor labial', 'Vedação de eixos girando.'],
        ['Selo mecânico', 'Vedação de bombas.'],
        ['Junta plana', 'Entre flanges.']
    ] }
];

/**
 * Modelos de estrutura de funções (cadeias típicas), inseridos no nível aberto do diagrama.
 * Cada função diz que fluxos da fronteira pode receber (recebe) e entregar (entrega), para a ligação automática.
 */
const MODELOS_ESTRUTURA = {
    automacao: { nome: 'Cadeia de automação (sensor → controle → atuador)', tipo: 'automacao', funcoes: [
        { nome: 'Captar o sinal do processo', recebe: ['material', 'sinal'] },
        { nome: 'Condicionar o sinal' },
        { nome: 'Processar e decidir', recebe: ['sinal'] },
        { nome: 'Acionar o atuador', entrega: ['energia', 'material'] },
        { nome: 'Informar o usuário', entrega: ['sinal'] },
        { nome: 'Comunicar os dados', entrega: ['sinal'] },
        { nome: 'Alimentar o sistema eletricamente', recebe: ['energia'] }
    ], ligacoes: [[0, 1, 'sinal', 'Sinal do sensor'], [1, 2, 'sinal', 'Sinal condicionado'], [2, 3, 'sinal', 'Comando'], [2, 4, 'sinal', 'Estado'], [2, 5, 'sinal', 'Dados'],
        [6, 2, 'energia', 'Energia elétrica'], [6, 3, 'energia', 'Energia de potência']] },
    eletrico: { nome: 'Sistema elétrico (alimentação → proteção → conversão → carga)', tipo: 'eletrico', funcoes: [
        { nome: 'Receber a energia elétrica', recebe: ['energia'] },
        { nome: 'Proteger o circuito' },
        { nome: 'Converter a tensão' },
        { nome: 'Distribuir a energia' },
        { nome: 'Acionar a carga', recebe: ['sinal'], entrega: ['energia', 'material'] },
        { nome: 'Medir o consumo', entrega: ['sinal'] }
    ], ligacoes: [[0, 1, 'energia', 'Energia da rede'], [1, 2, 'energia', 'Energia protegida'], [2, 3, 'energia', 'Tensão adequada'], [3, 4, 'energia', 'Energia para a carga'], [3, 5, 'sinal', 'Corrente e tensão']] },
    agricola: { nome: 'Aplicação de insumo (armazenar → dosar → depositar)', tipo: 'agricola', funcoes: [
        { nome: 'Armazenar o insumo', recebe: ['material'] },
        { nome: 'Dosar o insumo', recebe: ['sinal'] },
        { nome: 'Conduzir o insumo' },
        { nome: 'Abrir o sulco', recebe: ['energia'] },
        { nome: 'Depositar o insumo no solo', entrega: ['material'] },
        { nome: 'Cobrir e compactar o sulco', entrega: ['material'] },
        { nome: 'Acionar os mecanismos', recebe: ['energia'] }
    ], ligacoes: [[0, 1, 'material', 'Insumo'], [1, 2, 'material', 'Insumo dosado'], [2, 4, 'material', 'Insumo'], [3, 4, 'material', 'Sulco aberto'], [4, 5, 'material', 'Insumo no sulco'], [6, 1, 'energia', 'Rotação']] },
    mecanico: { nome: 'Sistema mecânico (receber → transmitir → atuar)', tipo: 'mecanico', funcoes: [
        { nome: 'Receber a energia de acionamento', recebe: ['energia'] },
        { nome: 'Transmitir o movimento' },
        { nome: 'Converter o movimento' },
        { nome: 'Atuar sobre o objeto', recebe: ['material'], entrega: ['material', 'energia'] },
        { nome: 'Sustentar os componentes', recebe: ['material'] },
        { nome: 'Comandar o sistema', recebe: ['sinal'], entrega: ['sinal'] }
    ], ligacoes: [[0, 1, 'energia', 'Torque'], [1, 2, 'energia', 'Rotação'], [2, 3, 'energia', 'Movimento útil'], [5, 1, 'sinal', 'Comando'], [4, 3, 'material', 'Apoio']] }
};

/** Modelos na ordem de interesse para o tipo de projeto. */
function modelosParaTipo(tipo) {
    const todos = Object.entries(MODELOS_ESTRUTURA);
    if (!tipo || tipo === 'misto') return todos;
    return todos.sort((a, b) => (b[1].tipo === tipo) - (a[1].tipo === tipo));
}

/** Fluxos típicos da função global por tipo de projeto (chips de sugestão). */
const FLUXOS_SUGERIDOS = {
    energia: ['Energia elétrica da rede', 'Energia da bateria', 'Energia solar', 'Torque do motor', 'Rotação da tomada de potência', 'Energia humana', 'Calor dissipado', 'Movimento útil', 'Energia hidráulica'],
    material: ['Insumo (sementes, adubo)', 'Produto a processar', 'Ar', 'Água', 'Peso suportado', 'Produto processado', 'Resíduos', 'Poeira e umidade do ambiente'],
    sinal: ['Comando do operador', 'Ajuste de dose / setpoint', 'Leitura do sensor', 'Sinal de GPS / velocidade', 'Dados enviados', 'Alarme / indicação', 'Estado do sistema', 'Ruído / vibração']
};

/** Princípios do catálogo para uma função (melhores correspondências primeiro). Devolve [{nome, descricao}]. */
function sugerirPrincipios(nomeFuncao, limite = 8) {
    const n = ' ' + semAcento(nomeFuncao).replace(/[^a-z0-9 ]+/g, ' ') + ' ';
    const palavras = n.trim().split(/\s+/);
    const verbo = palavras[0] || '';
    const pontuadas = [];
    CATALOGO_PRINCIPIOS.forEach((e, i) => {
        const okVerbo = e.verbos.some(v => verbo.startsWith(v)) ? 2 : (e.verbos.some(v => n.includes(' ' + v)) ? 1 : 0);
        const nObj = e.objetos.filter(o => n.includes(o)).length;
        if (!okVerbo && !nObj) return;
        if (e.objetos.length && !nObj) { if (!okVerbo) return; pontuadas.push([okVerbo * 0.5, i, e]); return; }
        if (!okVerbo && e.objetos.length && nObj) { pontuadas.push([nObj * 1.2, i, e]); return; }
        pontuadas.push([okVerbo * 2 + nObj * 3 + (e.objetos.length ? 1 : 0), i, e]);
    });
    pontuadas.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
    const melhores = pontuadas.filter(x => x[0] >= (pontuadas[0] ? pontuadas[0][0] * 0.6 : 0)).slice(0, 2);
    const out = [], vistos = new Set();
    melhores.forEach(([, , e]) => e.principios.forEach(([nome, descricao]) => {
        const k = semAcento(nome);
        if (!vistos.has(k)) { vistos.add(k); out.push({ nome, descricao }); }
    }));
    return out.slice(0, limite);
}

// ==== js/diagrama.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * EDITOR DA ESTRUTURA DE FUNÇÕES (diagrama de blocos)
 * - Blocos de função e blocos laterais (usuário, fonte de potência, ambiente… — Spagnolo, 2011, Fig. 38).
 * - Ligações de energia (linha simples), material (linha dupla) e sinal (tracejada) com rótulo — mesma
 *   convenção da caixa-preta do QFD.
 * - Níveis: cada função pode ser aberta para editar as funções internas (parciais → elementares). Dentro de
 *   uma função, os fluxos que entram e saem dela no nível de cima aparecem como "portas" na fronteira.
 * - Fronteira do sistema desenhada em volta das funções do nível.
 * - Exporta cada nível em SVG (para o ZIP e o relatório).
 */

'use strict';

const COR_FLUXO = { energia: '#b5462f', material: '#085357', sinal: '#2f6fb3' };
const PORTA_STUB = 120;

// ============================================================================
// MANUTENÇÃO DA ESTRUTURA (exclusões em cascata)
// ============================================================================

function descendentes(est, id) {
    const out = [];
    const visita = pid => est.nos.filter(n => n.pai === pid).forEach(n => { out.push(n.id); visita(n.id); });
    visita(id);
    return out;
}

/** Remove a ligação e as ligações internas que usam a porta dela. */
function removerLigacao(est, id) {
    const remover = new Set([id]);
    let mudou = true;
    while (mudou) {
        mudou = false;
        est.ligacoes.forEach(l => {
            if (remover.has(l.id)) return;
            const usa = [l.de, l.para].some(x => typeof x === 'string' && x.startsWith('porta:') && remover.has(x.slice(6)));
            if (usa) { remover.add(l.id); mudou = true; }
        });
    }
    est.ligacoes = est.ligacoes.filter(l => !remover.has(l.id));
}

/** Remove o bloco, as funções internas, as ligações e os princípios ligados (e as escolhas nas concepções). */
function removerNo(p, est, id) {
    const ids = new Set([id, ...descendentes(est, id)]);
    est.ligacoes.filter(l => ids.has(l.de) || ids.has(l.para) || ids.has(l.pai)).map(l => l.id).forEach(lid => removerLigacao(est, lid));
    est.nos = est.nos.filter(n => !ids.has(n.id));
    ids.forEach(fid => {
        const prs = (p.principios[fid] || []).map(x => x.id);
        delete p.principios[fid];
        p.incompatibilidades = p.incompatibilidades.filter(x => !prs.includes(x.a) && !prs.includes(x.b));
        p.variantes.forEach(v => delete v.escolhas[fid]);
    });
}

/** Copia uma estrutura inteira com ids novos (para criar alternativas). Devolve a cópia e o mapa de ids. */
function duplicarEstrutura(est, nome) {
    const mapa = {};
    const nova = clonar(est);
    nova.id = uid('est'); nova.nome = nome || est.nome + ' (cópia)';
    nova.nos.forEach(n => { mapa[n.id] = uid(n.tipo === 'funcao' ? 'fn' : 'ex'); });
    nova.ligacoes.forEach(l => { mapa['lig:' + l.id] = uid('lg'); });
    const tr = x => {
        if (x == null) return x;
        if (typeof x === 'string' && x.startsWith('porta:')) return 'porta:' + (mapa['lig:' + x.slice(6)] || x.slice(6));
        return mapa[x] || x;
    };
    nova.nos.forEach(n => { n.id = mapa[n.id]; n.pai = tr(n.pai); });
    nova.ligacoes.forEach(l => { l.id = mapa['lig:' + l.id]; l.de = tr(l.de); l.para = tr(l.para); l.pai = tr(l.pai); });
    return { estrutura: nova, mapa };
}

// ============================================================================
// GEOMETRIA DE UM NÍVEL
// ============================================================================

function quebrarTexto(t, max) {
    const pal = String(t || '').split(/\s+/).filter(Boolean), linhas = [];
    let cur = '';
    pal.forEach(w => {
        if (!cur) cur = w;
        else if ((cur + ' ' + w).length <= max) cur += ' ' + w;
        else { linhas.push(cur); cur = w; }
    });
    if (cur) linhas.push(cur);
    return linhas.map(l => l.length > max + 4 ? l.slice(0, max + 2) + '…' : l);
}

function caixa(ns, pad) {
    if (!ns.length) return null;
    const x1 = Math.min(...ns.map(n => n.x)) - pad, y1 = Math.min(...ns.map(n => n.y)) - pad;
    const x2 = Math.max(...ns.map(n => n.x + n.w)) + pad, y2 = Math.max(...ns.map(n => n.y + n.h)) + pad;
    return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
}

/** Portas: fluxos que entram/saem da função "pai" no nível de cima. */
function portasDoNivel(est, pai) {
    if (!pai) return { entradas: [], saidas: [] };
    const f = est.nos.find(n => n.id === pai);
    if (!f) return { entradas: [], saidas: [] };
    const doCima = est.ligacoes.filter(l => (l.pai || null) === (f.pai || null));
    return { entradas: doCima.filter(l => l.para === pai), saidas: doCima.filter(l => l.de === pai) };
}

function geometriaNivel(est, pai) {
    pai = pai || null;
    const nos = nosDoNivel(est, pai);
    const funcoes = nos.filter(n => n.tipo === 'funcao');
    const pt = portasDoNivel(est, pai);
    let fr = caixa(funcoes, pai ? 50 : 30);
    if (fr && pai) { fr.x -= 50; fr.w += 100; }
    if (!fr && pai) fr = { x: 200, y: 80, w: 420, h: 260 };
    if (fr && pai) {
        const minH = Math.max(pt.entradas.length, pt.saidas.length) * 48 + 40;
        if (fr.h < minH) { fr.y -= (minH - fr.h) / 2; fr.h = minH; }
    }
    const portas = {};
    if (fr) {
        const distribui = (lista, x, lado) => lista.forEach((l, i) => {
            portas['porta:' + l.id] = { id: 'porta:' + l.id, lig: l, lado, x, y: fr.y + fr.h * (i + 1) / (lista.length + 1) };
        });
        distribui(pt.entradas, fr.x, 'entrada');
        distribui(pt.saidas, fr.x + fr.w, 'saida');
    }
    const porId = {};
    nos.forEach(n => porId[n.id] = n);
    const ligs = ligacoesDoNivel(est, pai).filter(l => (porId[l.de] || portas[l.de]) && (porId[l.para] || portas[l.para]));
    const centro = id => porId[id] ? { x: porId[id].x + porId[id].w / 2, y: porId[id].y + porId[id].h / 2 } : { x: portas[id].x, y: portas[id].y };

    // lados de saída/entrada e distribuição dos pontos ao longo de cada lado
    const pontas = [];
    ligs.forEach(l => {
        const a = centro(l.de), b = centro(l.para);
        const dx = b.x - a.x, dy = b.y - a.y;
        let sa, sb;
        if (portas[l.de]) { sa = 'R'; sb = portas[l.para] ? 'L' : (Math.abs(dx) >= Math.abs(dy) * 0.6 || dx > 0 ? 'L' : (dy > 0 ? 'T' : 'B')); }
        else if (portas[l.para]) { sb = 'L'; sa = Math.abs(dx) >= Math.abs(dy) * 0.6 || dx > 0 ? 'R' : (dy > 0 ? 'B' : 'T'); }
        else if (Math.abs(dx) >= Math.abs(dy) * 0.8) { sa = dx >= 0 ? 'R' : 'L'; sb = dx >= 0 ? 'L' : 'R'; }
        else { sa = dy >= 0 ? 'B' : 'T'; sb = dy >= 0 ? 'T' : 'B'; }
        pontas.push({ l, ponta: 'de', no: l.de, lado: sa, outro: b });
        pontas.push({ l, ponta: 'para', no: l.para, lado: sb, outro: a });
    });
    const pos = {};
    const grupos = {};
    pontas.forEach(pp => { if (porId[pp.no]) (grupos[pp.no + '|' + pp.lado] = grupos[pp.no + '|' + pp.lado] || []).push(pp); });
    Object.values(grupos).forEach(g => {
        const n = porId[g[0].no], lado = g[0].lado, horiz = lado === 'L' || lado === 'R';
        g.sort((p1, p2) => horiz ? p1.outro.y - p2.outro.y : p1.outro.x - p2.outro.x);
        g.forEach((pp, i) => {
            const f = (i + 1) / (g.length + 1);
            const ptn = lado === 'L' ? { x: n.x, y: n.y + n.h * f } : lado === 'R' ? { x: n.x + n.w, y: n.y + n.h * f }
                : lado === 'T' ? { x: n.x + n.w * f, y: n.y } : { x: n.x + n.w * f, y: n.y + n.h };
            pos[pp.l.id + '|' + pp.ponta] = Object.assign(ptn, { lado });
        });
    });
    pontas.forEach(pp => { if (portas[pp.no]) pos[pp.l.id + '|' + pp.ponta] = { x: portas[pp.no].x, y: portas[pp.no].y, lado: pp.lado }; });
    // linhas que saem do mesmo lado de um bloco descem/sobem em colunas próprias (não se sobrepõem)
    const desvio = {};
    Object.values(grupos).forEach(g => {
        const saem = g.filter(pp => pp.ponta === 'de');
        saem.forEach((pp, i) => { desvio[pp.l.id] = (i - (saem.length - 1) / 2) * 14; });
    });

    const linhas = ligs.map(l => {
        const a = pos[l.id + '|de'], b = pos[l.id + '|para'];
        const pts = [a];
        const sai = { R: [1, 0], L: [-1, 0], B: [0, 1], T: [0, -1] };
        const horizA = a.lado === 'L' || a.lado === 'R', horizB = b.lado === 'L' || b.lado === 'R';
        if (horizA && horizB) {
            if (Math.abs(a.y - b.y) > 0.5) {
                let mx = (a.x + b.x) / 2 + (desvio[l.id] || 0) * (a.lado === 'R' ? -1 : 1);
                if ((a.lado === 'R' && mx < a.x + 16) || (a.lado === 'L' && mx > a.x - 16)) {
                    // volta: sai 20 px, desce/sobe por fora e entra
                    const ax = a.x + sai[a.lado][0] * 22, bx = b.x + sai[b.lado][0] * 22;
                    const my = (a.y + b.y) / 2;
                    pts.push({ x: ax, y: a.y }, { x: ax, y: my }, { x: bx, y: my }, { x: bx, y: b.y });
                } else pts.push({ x: mx, y: a.y }, { x: mx, y: b.y });
            }
        } else if (!horizA && !horizB) {
            if (Math.abs(a.x - b.x) > 0.5) { const my = (a.y + b.y) / 2; pts.push({ x: a.x, y: my }, { x: b.x, y: my }); }
        } else if (horizA) pts.push({ x: b.x, y: a.y });
        else pts.push({ x: a.x, y: b.y });
        pts.push(b);
        // ponto do rótulo: segmento horizontal mais longo (o texto cabe melhor); senão, o vertical mais longo
        let melhor = -1, rot = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, vertical: false, len: 80 };
        for (let i = 0; i < pts.length - 1; i++) {
            const dx = Math.abs(pts[i + 1].x - pts[i].x), dy = Math.abs(pts[i + 1].y - pts[i].y);
            const nota = dx > 1 ? dx * 1.8 : dy;
            if (nota > melhor) { melhor = nota; rot = { x: (pts[i].x + pts[i + 1].x) / 2, y: (pts[i].y + pts[i + 1].y) / 2, vertical: dx <= 1, len: dx > 1 ? dx : 150 }; }
        }
        return { l, pts, rot };
    });

    const todos = nos.map(n => ({ x: n.x, y: n.y, w: n.w, h: n.h }));
    if (fr) todos.push({ x: fr.x - (pt.entradas.length ? PORTA_STUB + 10 : 0), y: fr.y - 24, w: fr.w + (pt.entradas.length ? PORTA_STUB + 10 : 0) + (pt.saidas.length ? PORTA_STUB + 10 : 0), h: fr.h + 30 });
    const bbox = caixa(todos, 30) || { x: 0, y: 0, w: 800, h: 500 };
    return { nos, fr, portas, linhas, bbox };
}

// ============================================================================
// DESENHO (SVG) — usado pelo editor, pela exportação e pelo relatório
// ============================================================================

function portaLigada(est, l) {
    const id = [l.de, l.para].find(x => String(x).startsWith('porta:'));
    return id ? est.ligacoes.find(x => x.id === id.slice(6)) : null;
}

function svgSeta(pts, tipo, extra = '') {
    const cor = COR_FLUXO[tipo] || '#333';
    const n = pts.length;
    const a = pts[n - 2], b = pts[n - 1];
    const L = Math.hypot(b.x - a.x, b.y - a.y) || 1, ux = (b.x - a.x) / L, uy = (b.y - a.y) / L;
    const cab = 11, larg = 5.5;
    const fim = { x: b.x - ux * cab, y: b.y - uy * cab };
    const corpo = pts.slice(0, -1).concat([fim]);
    const d = 'M' + corpo.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L');
    let s = '';
    if (tipo === 'material') {
        s += `<path d="${d}" fill="none" stroke="${cor}" stroke-width="7" stroke-linejoin="miter" ${extra}/>`;
        s += `<path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="miter"/>`;
    } else {
        s += `<path d="${d}" fill="none" stroke="${cor}" stroke-width="2" ${tipo === 'sinal' ? 'stroke-dasharray="7 5"' : ''} ${extra}/>`;
    }
    const p1 = `${b.x.toFixed(1)},${b.y.toFixed(1)}`;
    const p2 = `${(fim.x - uy * larg).toFixed(1)},${(fim.y + ux * larg).toFixed(1)}`;
    const p3 = `${(fim.x + uy * larg).toFixed(1)},${(fim.y - ux * larg).toFixed(1)}`;
    return s + `<polygon points="${p1} ${p2} ${p3}" fill="${cor}"/>`;
}

/**
 * Escolhe onde pôr o rótulo de uma ligação: tenta o meio de cada segmento (do mais longo para o mais curto), acima e
 * abaixo (ou dos dois lados, se vertical), deslizando ao longo do segmento; fica com a posição que menos se sobrepõe
 * a blocos e a outros rótulos. Marca a área usada em "ocupados".
 */
function posicionarRotulo(texto, pts, ocupados) {
    const segs = [];
    for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], dx = Math.abs(b.x - a.x), dy = Math.abs(b.y - a.y);
        segs.push({ a, b, vertical: dx < 1, len: dx < 1 ? dy : dx });
    }
    segs.sort((p, q) => (q.vertical ? q.len * 0.6 : q.len) - (p.vertical ? p.len * 0.6 : p.len));
    const caixa = (x, y, ancora, linhas) => {
        const w = Math.max(...linhas.map(t => t.length), 2) * 6.4, h = linhas.length * 14;
        const x0 = ancora === 'middle' ? x - w / 2 : ancora === 'end' ? x - w : x;
        return { x: x0, y: y - 11, w, h };
    };
    const sobrep = (c) => ocupados.concat(ocupados.tracos || []).reduce((t, o) => {
        const ix = Math.max(0, Math.min(c.x + c.w, o.x + o.w) - Math.max(c.x, o.x)), iy = Math.max(0, Math.min(c.y + c.h, o.y + o.h) - Math.max(c.y, o.y));
        return t + ix * iy * (o.peso || 1);
    }, 0);
    let melhor = null;
    segs.forEach((sg, k) => {
        const max = sg.vertical ? 18 : Math.max(14, Math.min(30, Math.floor((sg.len - 8) / 6.4)));
        const linhas = quebrarTexto(texto, max).slice(0, 3);
        const nl = linhas.length;
        [0.5, 0.3, 0.7, 0.15, 0.85].forEach(f => {
            const mx = sg.a.x + (sg.b.x - sg.a.x) * f, my = sg.a.y + (sg.b.y - sg.a.y) * f;
            const cands = sg.vertical
                ? [{ x: mx + 8, y: my, ancora: 'start' }, { x: mx - 8, y: my, ancora: 'end' }]
                : [{ x: mx, y: my - 8 - (nl - 1) * 14, ancora: 'middle' }, { x: mx, y: my + 18, ancora: 'middle' }];
            cands.forEach((c, j) => {
                const cx = caixa(c.x, c.y, c.ancora, linhas);
                const custo = sobrep(cx) * 10 + k * 40 + Math.abs(f - 0.5) * 60 + j * 15;
                if (!melhor || custo < melhor.custo) melhor = Object.assign({ custo, caixa: cx, max, yTexto: c.y + (nl - 1) * 7 }, c);
            });
        });
    });
    if (!melhor) return { x: pts[0].x, y: pts[0].y, ancora: 'start', max: 24 };
    ocupados.push(melhor.caixa);
    return { x: melhor.x, y: melhor.yTexto, ancora: melhor.ancora, max: melhor.max };
}

function svgRotulo(x, y, texto, cor, ancora = 'middle', max = 24) {
    if (!texto) return '';
    const linhas = quebrarTexto(texto, max).slice(0, 3);
    return `<text x="${x.toFixed(1)}" y="${(y - (linhas.length - 1) * 7).toFixed(1)}" font-size="11.5" text-anchor="${ancora}" fill="${cor}" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">` +
        linhas.map((t, i) => `<tspan x="${x.toFixed(1)}" dy="${i ? 14 : 0}">${esc(t)}</tspan>`).join('') + '</text>';
}

/**
 * Desenha um nível. opcoes: { interativo, sel: {tipo,id}, origem, destaque: Set de ids }.
 * Devolve { svg (conteúdo), bbox }.
 */
function desenharNivel(est, pai, opcoes = {}) {
    const g = geometriaNivel(est, pai);
    const it = !!opcoes.interativo;
    const sel = opcoes.sel || {};
    let s = '';
    if (g.fr) {
        s += `<rect x="${g.fr.x}" y="${g.fr.y}" width="${g.fr.w}" height="${g.fr.h}" rx="10" fill="${pai ? '#fbfdfc' : 'none'}" stroke="#8aa5a0" stroke-width="1.4" stroke-dasharray="10 6"/>`;
        const nomePai = pai ? (est.nos.find(n => n.id === pai) || {}).nome : '';
        s += `<text x="${g.fr.x + 10}" y="${g.fr.y - 8}" font-size="11.5" fill="#5f6f6d" font-style="italic">${esc(pai ? 'Fronteira: ' + (nomePai || 'função') : 'Fronteira do sistema')}</text>`;
    }
    // portas
    Object.values(g.portas).forEach(pt => {
        const t = pt.lig.tipo, cor = COR_FLUXO[t];
        const pts = pt.lado === 'entrada' ? [{ x: pt.x - PORTA_STUB, y: pt.y }, { x: pt.x, y: pt.y }] : [{ x: pt.x, y: pt.y }, { x: pt.x + PORTA_STUB, y: pt.y }];
        const ehOrigem = opcoes.origem === pt.id;
        s += `<g ${it ? `data-porta="${escAttr(pt.id)}" class="dg-porta${ehOrigem ? ' origem' : ''}"` : ''}>` + svgSeta(pts, t);
        s += svgRotulo(pt.lado === 'entrada' ? pt.x - PORTA_STUB + 4 : pt.x + 8, pt.y - 10 - (Math.min(3, quebrarTexto(pt.lig.rotulo || '', 17).length) - 1) * 7, pt.lig.rotulo || TIPOS_FLUXO[t], cor, 'start', 17);
        s += `<circle cx="${pt.x}" cy="${pt.y}" r="${it ? 6 : 3.5}" fill="#fff" stroke="${cor}" stroke-width="2"/>`;
        if (it) s += `<circle cx="${pt.x}" cy="${pt.y}" r="14" fill="transparent"/>`;
        s += '</g>';
    });
    // rótulos não podem cair em cima de blocos nem de outros rótulos
    const ocupados = g.nos.map(n => ({ x: n.x - 2, y: n.y - 2, w: n.w + 4, h: n.h + 4 }));
    Object.values(g.portas).forEach(pt => { const lin = quebrarTexto(pt.lig.rotulo || '', 17).slice(0, 3); ocupados.push({ x: pt.lado === 'entrada' ? pt.x - PORTA_STUB + 4 : pt.x + 8, y: pt.y - 10 - (lin.length - 1) * 7 - 12 - (lin.length - 1) * 7, w: Math.max(...lin.map(t => t.length), 4) * 6.4, h: lin.length * 14 + 4 }); });
    // as próprias linhas também atrapalham a leitura (peso menor que blocos e rótulos)
    const tracos = [];
    g.linhas.forEach(({ pts }) => { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; tracos.push({ x: Math.min(a.x, b.x) - 3, y: Math.min(a.y, b.y) - 3, w: Math.abs(b.x - a.x) + 6, h: Math.abs(b.y - a.y) + 6, peso: 0.35 }); } });
    ocupados.tracos = tracos;
    // ligações
    g.linhas.forEach(({ l, pts, rot }) => {
        const ativo = sel.tipo === 'lig' && sel.id === l.id;
        s += `<g ${it ? `data-lig="${escAttr(l.id)}" class="dg-lig${ativo ? ' sel' : ''}"` : ''}>`;
        if (it) s += `<path d="M${pts.map(p => `${p.x},${p.y}`).join(' L')}" fill="none" stroke="${ativo ? 'rgba(168,225,86,.65)' : 'transparent'}" stroke-width="14" stroke-linejoin="round"/>`;
        s += svgSeta(pts, l.tipo);
        const portaL = portaLigada(est, l);
        const repete = portaL && semAcento(portaL.rotulo).includes(semAcento(l.rotulo));
        if (l.rotulo && !repete) {
            const r = posicionarRotulo(l.rotulo, pts, ocupados);
            s += svgRotulo(r.x, r.y, l.rotulo, COR_FLUXO[l.tipo], r.ancora, r.max);
        }
        s += '</g>';
    });
    // blocos
    g.nos.forEach(n => {
        const ativo = sel.tipo === 'no' && sel.id === n.id;
        const ehF = n.tipo === 'funcao';
        const filhos = ehF ? funcoesFilhas(est, n.id).length : 0;
        const origem = opcoes.origem === n.id;
        const cls = it ? ` data-no="${escAttr(n.id)}" class="dg-no${ativo ? ' sel' : ''}${origem ? ' origem' : ''}"` : '';
        s += `<g${cls}>`;
        if (filhos) s += `<rect x="${n.x + 5}" y="${n.y + 5}" width="${n.w}" height="${n.h}" rx="4" fill="#d6ebe4" stroke="#085357" stroke-width="1.2"/>`;
        s += ehF
            ? `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="4" fill="${n.global ? '#dff0e9' : '#eef7f4'}" stroke="#085357" stroke-width="${n.global ? 2.6 : 2}"/>`
            : `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="14" fill="#f3f4f4" stroke="#6b7a78" stroke-width="1.6"/>`;
        if (ativo || origem) s += `<rect x="${n.x - 4}" y="${n.y - 4}" width="${n.w + 8}" height="${n.h + 8}" rx="${ehF ? 7 : 17}" fill="none" stroke="${origem ? '#d4a017' : '#a8e156'}" stroke-width="3"/>`;
        const linhas = quebrarTexto(n.nome || (ehF ? 'Função sem nome' : 'Bloco'), Math.max(8, Math.floor((n.w - 14) / 7.1))).slice(0, Math.max(1, Math.floor((n.h - 10) / 15)));
        const y0 = n.y + n.h / 2 - (linhas.length - 1) * 7.5 + 4.5;
        s += `<text x="${n.x + n.w / 2}" y="${y0}" font-size="12.5" text-anchor="middle" fill="${ehF ? '#0b3b3e' : '#3c4847'}" font-weight="${ehF ? 600 : 500}">` +
            linhas.map((t, i) => `<tspan x="${n.x + n.w / 2}" dy="${i ? 15 : 0}">${esc(t)}</tspan>`).join('') + '</text>';
        if (ehF && !n.global) s += `<text x="${n.x + 5}" y="${n.y + 12}" font-size="9.5" fill="#409580" font-weight="700">F${esc(numeroFuncao(est, n.id))}</text>`;
        if (filhos && it) s += `<text x="${n.x + n.w - 6}" y="${n.y + n.h - 5}" font-size="10" text-anchor="end" fill="#409580">▸ ${filhos}</text>`;
        if (it && ativo) s += `<rect data-redim="${escAttr(n.id)}" class="dg-redim" x="${n.x + n.w - 6}" y="${n.y + n.h - 6}" width="12" height="12" fill="#a8e156" stroke="#085357"/>`;
        s += '</g>';
    });
    return { svg: s, bbox: g.bbox, geo: g };
}

function legendaSvg(x, y) {
    const item = (t, i) => svgSeta([{ x: x + i * 120, y }, { x: x + i * 120 + 40, y }], t) + `<text x="${x + i * 120 + 46}" y="${y + 4}" font-size="11" fill="#3c4847">${TIPOS_FLUXO[t]}</text>`;
    return Object.keys(TIPOS_FLUXO).map(item).join('');
}

/** SVG independente de um nível (para exportar, para o ZIP e para o relatório). */
function svgNivelCompleto(est, pai, titulo = '') {
    const { svg, bbox } = desenharNivel(est, pai);
    const topo = titulo ? 34 : 6, base = 34;
    const x = bbox.x, y = bbox.y - topo, w = Math.max(bbox.w, 380), h = bbox.h + topo + base;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x.toFixed(0)} ${y.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" font-family="Segoe UI, Roboto, Arial, sans-serif">` +
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>` +
        (titulo ? `<text x="${x + 12}" y="${y + 22}" font-size="14" font-weight="700" fill="#085357">${esc(titulo)}</text>` : '') +
        svg + legendaSvg(x + 14, y + h - 16) + '</svg>';
}

/** Níveis com conteúdo (o nível de cima e cada função desdobrada), para exportar todos. */
function niveisComConteudo(est) {
    const out = [{ pai: null, titulo: `${est.nome} — nível 0 (função global)` }];
    const visita = id => funcoesFilhas(est, id).forEach(f => { if (funcoesFilhas(est, f.id).length) { out.push({ pai: f.id, titulo: `${est.nome} — F${numeroFuncao(est, f.id)} ${f.nome}` }); visita(f.id); } });
    const g = noGlobal(est);
    if (g && funcoesFilhas(est, g.id).length) { out.push({ pai: g.id, titulo: `${est.nome} — desdobramento da função global` }); visita(g.id); }
    return out;
}

// ============================================================================
// ORGANIZAÇÃO AUTOMÁTICA (camadas da esquerda para a direita)
// ============================================================================

function organizarNivel(est, pai) {
    const nos = nosDoNivel(est, pai);
    if (!nos.length) return;
    const ids = new Set(nos.map(n => n.id));
    const pt = portasDoNivel(est, pai);
    const ligs = ligacoesDoNivel(est, pai);
    const entra = {}, sai = {};
    nos.forEach(n => { entra[n.id] = []; sai[n.id] = []; });
    ligs.forEach(l => { if (ids.has(l.de) && ids.has(l.para)) { sai[l.de].push(l.para); entra[l.para].push(l.de); } });
    const portaDe = new Set(ligs.filter(l => String(l.de).startsWith('porta:')).map(l => l.para));
    const funcoes = nos.filter(n => n.tipo === 'funcao');
    const externos = nos.filter(n => n.tipo !== 'funcao');
    // camada = maior caminho a partir das fontes (ciclos interrompidos pela visita)
    const camada = {};
    const calc = (id, pilha) => {
        if (camada[id] !== undefined) return camada[id];
        if (pilha.has(id)) return 0;
        pilha.add(id);
        const ant = entra[id].filter(x => funcoes.some(f => f.id === x));
        const c = ant.length ? Math.max(...ant.map(a => calc(a, pilha) + 1)) : 0;
        pilha.delete(id);
        return (camada[id] = c);
    };
    funcoes.forEach(f => calc(f.id, new Set()));
    funcoes.forEach(f => { if (portaDe.has(f.id) && !entra[f.id].length) camada[f.id] = 0; });
    const nCam = funcoes.length ? Math.max(...funcoes.map(f => camada[f.id])) + 1 : 1;
    const xBase = pai ? 300 : 420, passoX = 290, passoY = 135;
    const colunas = {};
    funcoes.forEach(f => (colunas[camada[f.id]] = colunas[camada[f.id]] || []).push(f));
    Object.entries(colunas).forEach(([c, fs]) => {
        fs.sort((a, b) => a.y - b.y);
        fs.forEach((f, i) => { f.w = f.w || 170; f.h = f.h || 70; f.x = xBase + c * passoX; f.y = 80 + i * passoY + (Math.max(...Object.values(colunas).map(v => v.length)) - fs.length) * passoY / 2; });
    });
    // blocos laterais: quem só envia fica à esquerda, quem só recebe à direita, os demais embaixo
    const esq = externos.filter(e => sai[e.id].length && !entra[e.id].length);
    const dir = externos.filter(e => entra[e.id].length && !sai[e.id].length);
    const baixo = externos.filter(e => !esq.includes(e) && !dir.includes(e));
    const altura = Math.max(...Object.values(colunas).map(v => v.length), 1) * passoY;
    const xEsq = xBase - (pai ? 520 : 400), xDir = xBase + (nCam - 1) * passoX + 170 + (pai ? 330 : 230);
    esq.forEach((e, i) => { e.x = xEsq; e.y = 80 + (altura - esq.length * 110) / 2 + i * 110; });
    dir.forEach((e, i) => { e.x = xDir; e.y = 80 + (altura - dir.length * 110) / 2 + i * 110; });
    baixo.forEach((e, i) => { e.x = xBase + i * 220; e.y = 80 + altura + 60; });
    void pt;
}

// ============================================================================
// MODELOS E LIGAÇÃO AUTOMÁTICA (para pré-preencher)
// ============================================================================

/**
 * Liga os fluxos da fronteira (portas) que ainda estão soltos às funções do nível: cada entrada vai para a primeira
 * função que "recebe" aquele tipo (ou a primeira função); cada saída sai da última que "entrega" aquele tipo (ou da última).
 */
/** Quantas palavras importantes dois textos têm em comum (para ligar "Torque dos pedais" a "Receber o torque dos pedais"). */
function palavrasEmComum(a, b) {
    const pal = t => new Set(semAcento(t).split(/[^a-z0-9]+/).filter(w => w.length > 3).map(w => w.slice(0, 6)));
    const A = pal(a), B = pal(b);
    let n = 0; A.forEach(w => { if (B.has(w)) n++; });
    return n;
}
function maisParecida(funcs, rotulo) {
    let melhor = null, m = 0;
    funcs.forEach(f => { const k = palavrasEmComum(f.nome, rotulo); if (k > m) { m = k; melhor = f; } });
    return melhor;
}

function ligarFronteira(est, pai, funcs, recebe = {}, entrega = {}) {
    if (!pai || !funcs.length) return 0;
    const pt = portasDoNivel(est, pai);
    const ligs = ligacoesDoNivel(est, pai);
    let n = 0;
    pt.entradas.forEach(l => {
        if (ligs.some(x => x.de === 'porta:' + l.id)) return;
        const alvo = funcs.find(f => (recebe[f.id] || []).includes(l.tipo)) || maisParecida(funcs, l.rotulo) || funcs[0];
        est.ligacoes.push({ id: uid('lg'), tipo: l.tipo, rotulo: l.rotulo, pai, de: 'porta:' + l.id, para: alvo.id }); n++;
    });
    pt.saidas.forEach(l => {
        if (ligs.some(x => x.para === 'porta:' + l.id)) return;
        const origem = funcs.slice().reverse().find(f => (entrega[f.id] || []).includes(l.tipo)) || maisParecida(funcs, l.rotulo) || funcs[funcs.length - 1];
        est.ligacoes.push({ id: uid('lg'), tipo: l.tipo, rotulo: l.rotulo, pai, de: origem.id, para: 'porta:' + l.id }); n++;
    });
    return n;
}

/** Insere um modelo de estrutura (MODELOS_ESTRUTURA) no nível; liga os fluxos da fronteira e organiza. Devolve as funções criadas. */
function aplicarModelo(est, pai, chave) {
    const m = MODELOS_ESTRUTURA[chave];
    if (!m) return [];
    const existentes = new Set(nosDoNivel(est, pai).filter(n => n.tipo === 'funcao').map(n => semAcento(n.nome)));
    const recebe = {}, entrega = {};
    const criadas = m.funcoes.map(f => {
        const ja = nosDoNivel(est, pai).find(n => n.tipo === 'funcao' && semAcento(n.nome) === semAcento(f.nome));
        const n = ja || { id: uid('fn'), tipo: 'funcao', nome: f.nome, pai, x: 0, y: 0, w: 170, h: 70, descricao: '' };
        if (!ja) est.nos.push(n);
        recebe[n.id] = f.recebe || []; entrega[n.id] = f.entrega || [];
        return n;
    });
    m.ligacoes.forEach(([a, b, tipo, rotulo]) => {
        const de = criadas[a].id, para = criadas[b].id;
        if (!est.ligacoes.some(l => l.pai === pai && l.de === de && l.para === para && l.tipo === tipo)) est.ligacoes.push({ id: uid('lg'), tipo, rotulo, pai, de, para });
    });
    ligarFronteira(est, pai, criadas, recebe, entrega);
    organizarNivel(est, pai);
    void existentes;
    return criadas;
}

/** Encadeia funções soltas (sem nenhuma ligação) pelo fluxo principal — rascunho para o usuário ajustar. */
function encadearFuncoes(est, pai, tipo = 'material') {
    const funcs = nosDoNivel(est, pai).filter(n => n.tipo === 'funcao');
    const ligs = ligacoesDoNivel(est, pai);
    const soltas = funcs.filter(f => !ligs.some(l => l.de === f.id || l.para === f.id));
    if (soltas.length < 2 && !(soltas.length === 1 && funcs.length === 1)) { ligarFronteira(est, pai, funcs); return; }
    for (let i = 0; i < soltas.length - 1; i++) est.ligacoes.push({ id: uid('lg'), tipo, rotulo: '', pai, de: soltas[i].id, para: soltas[i + 1].id });
    ligarFronteira(est, pai, soltas);
}

// ============================================================================
// DESFAZER / REFAZER (Ctrl+Z, Ctrl+Y ou Ctrl+Shift+Z)
// ============================================================================
/** Pilhas por estrutura: sobrevivem ao redesenho da página (o editor é recriado a cada render). */
const DG_HIST = new Map();
const DG_HIST_MAX = 80;
/** Foto do que o editor pode mudar: blocos e ligações da estrutura, princípios, incompatibilidades e escolhas das variantes. */
function dgFoto(p, est) {
    return JSON.stringify({ nos: est.nos, ligacoes: est.ligacoes, principios: p.principios, incompat: p.incompatibilidades, escolhas: (p.variantes || []).map(v => [v.id, v.escolhas]) });
}
function dgAplicarFoto(p, est, foto) {
    const f = JSON.parse(foto);
    est.nos = f.nos; est.ligacoes = f.ligacoes; p.principios = f.principios; p.incompatibilidades = f.incompat;
    const m = new Map(f.escolhas);
    (p.variantes || []).forEach(v => { if (m.has(v.id)) v.escolhas = m.get(v.id); });
}
const ehCampoTexto = el => !!(el && el.closest && el.closest('input, textarea, select, [contenteditable="true"]'));

// ============================================================================
// EDITOR INTERATIVO
// ============================================================================

class EditorDiagrama {
    /**
     * opcoes: { estrutura(): est, projeto(): p, aoMudar(), sugestoes(): [nomes] }
     */
    constructor(raiz, opcoes) {
        this.raiz = raiz; this.o = opcoes;
        this.pai = null; this.sel = {}; this.modo = 'mover'; this.tipoLig = 'material'; this.origem = null;
        this.view = null; this.arrasto = null;
        this.iniciarHistorico();
        this.montar();
    }

    // ---------- desfazer / refazer ----------
    iniciarHistorico() {
        const est = this.est;
        const chave = est ? est.id : '';
        if (!DG_HIST.has(chave)) DG_HIST.set(chave, { desfazer: [], refazer: [] });
        this.hist = DG_HIST.get(chave);
        this.base = est ? dgFoto(this.o.projeto(), est) : '';
        this.grupo = null;
        // atalho de teclado: vale com o foco no diagrama ou fora de campos de texto (nos campos, Ctrl+Z desfaz o texto)
        this._teclaDoc = e => {
            if (!this.raiz.isConnected) { document.removeEventListener('keydown', this._teclaDoc); return; }
            if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
            const k = e.key.toLowerCase();
            if (k !== 'z' && k !== 'y') return;
            if (ehCampoTexto(e.target)) return;
            if (document.querySelector('.esb-fundo canvas')) return; // o esboço aberto tem o próprio desfazer
            e.preventDefault();
            if (k === 'y' || e.shiftKey) this.refazer(); else this.desfazer();
        };
        document.addEventListener('keydown', this._teclaDoc);
    }
    /** Guarda o estado anterior se algo mudou. grupo: digitação contínua no mesmo campo vira um só passo. */
    registrar(grupo = null) {
        const est = this.est;
        if (!est) return;
        const foto = dgFoto(this.o.projeto(), est);
        if (foto === this.base) return;
        const continua = grupo && this.grupo && this.grupo.chave === grupo && Date.now() - this.grupo.t < 1500;
        if (!continua) {
            this.hist.desfazer.push(this.base);
            if (this.hist.desfazer.length > DG_HIST_MAX) this.hist.desfazer.shift();
            this.hist.refazer.length = 0;
        }
        this.grupo = grupo ? { chave: grupo, t: Date.now() } : null;
        this.base = foto;
        this.renderHistorico();
    }
    desfazer() { this.passoHistorico(this.hist.desfazer, this.hist.refazer, 'Desfeito.', 'Nada para desfazer.'); }
    refazer() { this.passoHistorico(this.hist.refazer, this.hist.desfazer, 'Refeito.', 'Nada para refazer.'); }
    passoHistorico(de, para, ok, vazio) {
        // ajustes automáticos feitos depois do último passo (tamanho dos blocos, normalização ao salvar) não viram passo
        if (this.est) this.base = dgFoto(this.o.projeto(), this.est);
        if (!de.length) { this.avisar(vazio); return; }
        const est = this.est, p = this.o.projeto();
        para.push(this.base);
        const foto = de.pop();
        dgAplicarFoto(p, est, foto);
        this.base = foto; this.grupo = null;
        if (this.pai && !est.nos.some(n => n.id === this.pai)) this.pai = null;
        this.sel = {}; this.origem = null;
        this.render();
        this.o.aoMudar();
        this.avisar(ok);
    }
    renderHistorico() {
        if (!this.raiz) return;
        const d = this.raiz.querySelector('[data-dg="desfazer"]'), r = this.raiz.querySelector('[data-dg="refazer"]');
        if (d) d.disabled = !this.hist.desfazer.length;
        if (r) r.disabled = !this.hist.refazer.length;
    }
    get est() { return this.o.estrutura(); }

    montar() {
        this.raiz.innerHTML = `
        <div class="dg-barra">
            <div class="dg-grupo">
                <button type="button" class="btn btn-secondary btn-sm" data-dg="desfazer" title="Desfazer (Ctrl+Z)" aria-label="Desfazer">↶</button>
                <button type="button" class="btn btn-secondary btn-sm" data-dg="refazer" title="Refazer (Ctrl+Y ou Ctrl+Shift+Z)" aria-label="Refazer">↷</button>
                <button type="button" class="btn btn-primary btn-sm" data-dg="add-funcao" title="Acrescentar um bloco de função neste nível">+ Função</button>
                <details class="dg-menu dg-menu-modelo"><summary class="btn btn-secondary btn-sm" title="Insere uma cadeia típica de funções já ligada">+ Modelo pronto ▾</summary><div></div></details>
                <details class="dg-menu"><summary class="btn btn-secondary btn-sm">+ Bloco lateral ▾</summary>
                    <div>${['Usuário', 'Fonte de potência', 'Ambiente', 'Outro sistema', 'Outro bloco'].map(n => `<button type="button" data-dg="add-externo" data-nome="${escAttr(n)}">${esc(n)}</button>`).join('')}</div>
                </details>
            </div>
            <div class="dg-grupo dg-ligar" role="group" aria-label="Ligar blocos">
                <span class="dg-rotulo">Ligar:</span>
                ${Object.entries(TIPOS_FLUXO).map(([t, r]) => `<button type="button" class="btn btn-secondary btn-sm dg-tipo dg-tipo-${t}" data-dg="ligar" data-tipo="${t}" title="Clique no bloco de origem e depois no de destino">${r}</button>`).join('')}
            </div>
            <div class="dg-grupo">
                <button type="button" class="btn btn-secondary btn-sm" data-dg="organizar" title="Organiza os blocos da esquerda para a direita, seguindo os fluxos">Organizar</button>
                <button type="button" class="btn btn-secondary btn-sm" data-dg="ajustar" title="Mostrar tudo">Ajustar</button>
                <button type="button" class="btn btn-secondary btn-sm" data-dg="zoom-" aria-label="Diminuir">−</button>
                <button type="button" class="btn btn-secondary btn-sm" data-dg="zoom+" aria-label="Aumentar">+</button>
                <button type="button" class="btn btn-secondary btn-sm" data-dg="svg" title="Baixar este nível em SVG">SVG</button>
            </div>
        </div>
        <nav class="dg-trilha" aria-label="Nível do diagrama"></nav>
        <div class="dg-aviso" role="status"></div>
        <div class="dg-corpo">
            <div class="dg-tela"><svg class="dg-svg" xmlns="http://www.w3.org/2000/svg" tabindex="0" aria-label="Estrutura de funções"></svg>
                <div class="dg-legenda">${Object.keys(TIPOS_FLUXO).map(t => `<span><svg width="34" height="10">${svgSeta([{ x: 1, y: 5 }, { x: 33, y: 5 }], t)}</svg>${TIPOS_FLUXO[t]}</span>`).join('')}</div>
            </div>
            <aside class="dg-painel"></aside>
        </div>`;
        const tipo = (this.o.projeto() || {}).tipoProjeto;
        this.raiz.querySelector('.dg-menu-modelo > div').innerHTML = modelosParaTipo(tipo).map(([k, m], i) =>
            `<button type="button" data-dg="modelo" data-modelo="${k}">${i === 0 && tipo && tipo !== 'misto' ? '★ ' : ''}${esc(m.nome)}</button>`).join('');
        this.svg = this.raiz.querySelector('.dg-svg');
        this.painel = this.raiz.querySelector('.dg-painel');
        this.raiz.addEventListener('click', e => this.cliqueBarra(e));
        this.svg.addEventListener('pointerdown', e => this.baixo(e));
        this.svg.addEventListener('pointermove', e => this.mover(e));
        this.svg.addEventListener('pointerup', e => this.cima(e));
        this.svg.addEventListener('pointercancel', e => this.cima(e));
        this.svg.addEventListener('dblclick', e => this.duplo(e));
        this.svg.addEventListener('wheel', e => { e.preventDefault(); this.zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, this.ponto(e)); }, { passive: false });
        this.svg.addEventListener('keydown', e => this.tecla(e));
        this.painel.addEventListener('input', e => this.editarPainel(e));
        this.painel.addEventListener('change', e => this.editarPainel(e));
        this.painel.addEventListener('click', e => this.cliquePainel(e));
        this.ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => this.aplicarView()) : null;
        if (this.ro) this.ro.observe(this.svg);
        this.render(true);
        this.renderHistorico();
    }

    destruir() { if (this.ro) this.ro.disconnect(); document.removeEventListener('keydown', this._teclaDoc); }

    // ---------- desenho ----------
    render(ajustar = false) {
        const est = this.est;
        if (!est) { this.svg.innerHTML = ''; return; }
        if (this.pai && !est.nos.some(n => n.id === this.pai)) this.pai = null;
        if (this.sel.id && !(est.nos.some(n => n.id === this.sel.id) || est.ligacoes.some(l => l.id === this.sel.id))) this.sel = {};
        const { svg, bbox } = desenharNivel(est, this.pai, { interativo: true, sel: this.sel, origem: this.origem });
        this.bbox = bbox;
        this.svg.innerHTML = svg;
        if (ajustar || !this.view) this.ajustar(); else this.aplicarView();
        this.renderTrilha(); this.renderPainel(); this.renderModo();
    }
    renderModo() {
        this.raiz.querySelectorAll('.dg-tipo').forEach(b => b.classList.toggle('ativo', this.modo === 'ligar' && b.dataset.tipo === this.tipoLig));
        this.raiz.classList.toggle('dg-modo-ligar', this.modo === 'ligar');
        const av = this.raiz.querySelector('.dg-aviso');
        av.textContent = this.modo === 'ligar'
            ? (this.origem ? `Ligação de ${TIPOS_FLUXO[this.tipoLig].toLowerCase()}: agora clique no bloco de destino. (Esc cancela)` : `Ligação de ${TIPOS_FLUXO[this.tipoLig].toLowerCase()}: clique no bloco (ou na porta da fronteira) de origem. (Esc cancela)`)
            : '';
    }
    renderTrilha() {
        const est = this.est;
        const cad = this.pai ? ancestrais(est, this.pai) : [];
        const t = this.raiz.querySelector('.dg-trilha');
        t.innerHTML = `<span>Nível:</span> <button type="button" data-dg="nivel" data-id="" class="${this.pai ? '' : 'atual'}">Função global e blocos laterais</button>` +
            cad.map(n => ` <span aria-hidden="true">›</span> <button type="button" data-dg="nivel" data-id="${escAttr(n.id)}" class="${n.id === this.pai ? 'atual' : ''}">${n.global ? 'Dentro da função global' : 'F' + esc(numeroFuncao(est, n.id)) + ' ' + esc(n.nome)}</button>`).join('');
    }
    aplicarView() {
        if (!this.view) return;
        const r = this.svg.getBoundingClientRect();
        const W = r.width || 800, H = r.height || 500;
        this.svg.setAttribute('viewBox', `${this.view.x} ${this.view.y} ${W / this.view.k} ${H / this.view.k}`);
    }
    ajustar() {
        const r = this.svg.getBoundingClientRect();
        const W = r.width || 800, H = r.height || 500, b = this.bbox;
        // em tela estreita não encolhe a ponto de ficar ilegível: mostra a parte da esquerda e o resto se arrasta
        const kMin = W < 700 ? 0.55 : 0.2;
        const k = Math.max(kMin, Math.min(W / b.w, H / b.h, 1.4));
        this.view = { k, x: W / k >= b.w ? b.x - (W / k - b.w) / 2 : b.x, y: H / k >= b.h ? b.y - (H / k - b.h) / 2 : b.y };
        this.aplicarView();
    }
    zoom(f, centro) {
        if (!this.view) return;
        const r = this.svg.getBoundingClientRect();
        const c = centro || { x: this.view.x + r.width / this.view.k / 2, y: this.view.y + r.height / this.view.k / 2 };
        const k = Math.max(0.2, Math.min(4, this.view.k * f));
        this.view.x = c.x - (c.x - this.view.x) * this.view.k / k;
        this.view.y = c.y - (c.y - this.view.y) * this.view.k / k;
        this.view.k = k;
        this.aplicarView();
    }
    ponto(e) {
        const r = this.svg.getBoundingClientRect();
        return { x: this.view.x + (e.clientX - r.left) / this.view.k, y: this.view.y + (e.clientY - r.top) / this.view.k };
    }
    mudou(rerender = true) { this.registrar(); if (rerender) this.render(); this.o.aoMudar(); }

    // ---------- barra ----------
    cliqueBarra(e) {
        const b = e.target.closest('[data-dg]');
        if (!b || !this.raiz.contains(b)) return;
        const a = b.dataset.dg, est = this.est;
        if (a === 'desfazer') this.desfazer();
        else if (a === 'refazer') this.refazer();
        else if (a === 'add-funcao') this.novoNo('funcao', 'Nova função');
        else if (a === 'add-externo') { b.closest('details').open = false; this.novoNo('externo', b.dataset.nome === 'Outro bloco' ? 'Bloco lateral' : b.dataset.nome); }
        else if (a === 'ligar') {
            if (this.modo === 'ligar' && this.tipoLig === b.dataset.tipo) { this.modo = 'mover'; this.origem = null; }
            else { this.modo = 'ligar'; this.tipoLig = b.dataset.tipo; this.origem = null; }
            this.render();
        }
        else if (a === 'modelo') {
            b.closest('details').open = false;
            if (!this.pai) { const g = noGlobal(est); if (g) this.pai = g.id; }
            const atuais = nosDoNivel(est, this.pai).filter(n => n.tipo === 'funcao');
            let substituir = false;
            if (atuais.length) {
                const internas = atuais.reduce((t, f) => t + descendentes(est, f.id).length, 0);
                substituir = confirm(`Este nível já tem ${atuais.length} função(ões)${internas ? ` (com ${internas} bloco(s) interno(s))` : ''}.\n\nOK = SUBSTITUIR pelas funções do modelo (as atuais saem, com as ligações e os princípios delas)\nCancelar = outra opção`);
                if (!substituir && !confirm('Acrescentar as funções do modelo às que já existem neste nível (misturando as duas)?\n\nOK = acrescentar · Cancelar = não inserir o modelo')) return;
            }
            if (substituir) {
                const p = this.o.projeto();
                atuais.forEach(f => removerNo(p, est, f.id));
                // ligações entre blocos laterais e a fronteira que ficaram soltas também saem; os fluxos da fronteira continuam
            }
            const n = aplicarModelo(est, this.pai, b.dataset.modelo).length;
            this.sel = {}; this.mudou(false); this.render(true);
            this.avisar(`${n} funções do modelo ${substituir ? 'no lugar das anteriores' : 'inseridas'} e ligadas. Renomeie, apague ou religue o que não servir (Ctrl+Z desfaz).`);
        }
        else if (a === 'organizar') { organizarNivel(est, this.pai); this.mudou(false); this.render(true); }
        else if (a === 'ajustar') this.ajustar();
        else if (a === 'zoom+') this.zoom(1.2);
        else if (a === 'zoom-') this.zoom(1 / 1.2);
        else if (a === 'svg') this.baixarSvg();
        else if (a === 'nivel') this.abrirNivel(b.dataset.id || null);
    }
    abrirNivel(id) { this.pai = id || null; this.sel = {}; this.origem = null; this.render(true); }

    novoNo(tipo, nome) {
        const est = this.est;
        const r = this.svg.getBoundingClientRect();
        const cx = this.view.x + r.width / this.view.k / 2, cy = this.view.y + r.height / this.view.k / 2;
        const n = { id: uid(tipo === 'funcao' ? 'fn' : 'ex'), tipo, nome, pai: this.pai, w: 170, h: tipo === 'funcao' ? 70 : 60, descricao: '' };
        // procura um lugar livre perto do centro da tela
        const livres = nosDoNivel(est, this.pai);
        let x = cx - 85, y = cy - 35, k = 0;
        while (livres.some(o => Math.abs(o.x - x) < 180 && Math.abs(o.y - y) < 85) && k < 40) { k++; x = cx - 85 + ((k % 5) - 2) * 200; y = cy - 35 + Math.floor(k / 5) * 100 * (k % 2 ? 1 : -1); }
        n.x = Math.round(x); n.y = Math.round(y);
        est.nos.push(n);
        this.sel = { tipo: 'no', id: n.id };
        this.mudou();
        const inp = this.painel.querySelector('[data-campo="nome"]');
        if (inp) { inp.focus(); inp.select(); }
    }

    baixarSvg() {
        const est = this.est;
        const pai = this.pai ? est.nos.find(n => n.id === this.pai) : null;
        const titulo = pai ? `${est.nome} — ${pai.global ? 'dentro da função global' : 'F' + numeroFuncao(est, pai.id) + ' ' + pai.nome}` : `${est.nome} — função global`;
        baixarArquivo(new Blob([svgNivelCompleto(est, this.pai, titulo)], { type: 'image/svg+xml' }), nomeSeguro(titulo) + '.svg');
    }

    // ---------- ponteiro ----------
    alvo(e) {
        const r = e.target.closest('[data-redim]'); if (r) return { tipo: 'redim', id: r.dataset.redim };
        const n = e.target.closest('[data-no]'); if (n) return { tipo: 'no', id: n.dataset.no };
        const p = e.target.closest('[data-porta]'); if (p) return { tipo: 'porta', id: p.dataset.porta };
        const l = e.target.closest('[data-lig]'); if (l) return { tipo: 'lig', id: l.dataset.lig };
        return null;
    }
    baixo(e) {
        if (e.button !== undefined && e.button !== 0) return;
        // dois dedos: zoom de pinça
        this.dedos = this.dedos || new Map();
        this.dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (this.dedos.size === 2) {
            const [a, b] = [...this.dedos.values()];
            this.arrasto = { tipo: 'pinca', d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, k0: this.view.k };
            return;
        }
        const a = this.alvo(e), p = this.ponto(e), est = this.est;
        this.svg.focus({ preventScroll: true });
        if (this.modo === 'ligar' && a && (a.tipo === 'no' || a.tipo === 'porta')) {
            if (!this.origem) {
                if (a.tipo === 'porta' && !a.id.startsWith('porta:')) return;
                const pt = geometriaNivel(est, this.pai).portas[a.id];
                if (pt && pt.lado === 'saida') { this.avisar('Uma porta de saída só recebe ligações. Comece pela função de dentro.'); return; }
                this.origem = a.id; this.render(); return;
            }
            if (a.id === this.origem) { this.origem = null; this.render(); return; }
            const pt = geometriaNivel(est, this.pai).portas[a.id];
            if (pt && pt.lado === 'entrada') { this.avisar('Uma porta de entrada só envia. Escolha uma função ou a porta de saída.'); return; }
            const l = { id: uid('lg'), tipo: this.tipoLig, rotulo: '', pai: this.pai, de: this.origem, para: a.id };
            const doPorta = String(this.origem).startsWith('porta:') ? est.ligacoes.find(x => x.id === this.origem.slice(6)) : null;
            const paraPorta = String(a.id).startsWith('porta:') ? est.ligacoes.find(x => x.id === a.id.slice(6)) : null;
            const ref = doPorta || paraPorta;
            if (ref) { l.tipo = ref.tipo; l.rotulo = ref.rotulo; }
            est.ligacoes.push(l);
            this.origem = null; this.modo = 'mover';
            this.sel = { tipo: 'lig', id: l.id };
            this.mudou();
            const inp = this.painel.querySelector('[data-campo="rotulo"]');
            if (inp) { inp.focus(); inp.select(); }
            return;
        }
        // duplo clique / toque duplo num bloco: abre as funções internas. Detectado aqui porque o desenho é refeito a cada
        // clique (o evento dblclick chega no fundo do SVG, não no bloco) e porque no toque o dblclick nem sempre existe
        if (a && a.tipo === 'no') {
            const agora = Date.now();
            if (this._toque && this._toque.id === a.id && agora - this._toque.t < 450) { this._toque = null; this._abriuEm = agora; this.ativarNo(a.id); return; }
            this._toque = { id: a.id, t: agora };
        }
        if (a && a.tipo === 'redim') {
            const n = est.nos.find(x => x.id === a.id);
            this.arrasto = { tipo: 'redim', n, x0: p.x, y0: p.y, w0: n.w, h0: n.h };
        } else if (a && a.tipo === 'no') {
            const n = est.nos.find(x => x.id === a.id);
            this.sel = { tipo: 'no', id: n.id };
            this.arrasto = { tipo: 'no', n, dx: p.x - n.x, dy: p.y - n.y, moveu: false };
            this.render();
        } else if (a && a.tipo === 'lig') {
            this.sel = { tipo: 'lig', id: a.id }; this.render();
        } else if (a && a.tipo === 'porta') {
            this.sel = {}; this.render();
            this.avisar('Esta é uma porta da fronteira: o fluxo vem do nível de cima. Use "Ligar" para conectá-la a uma função interna.');
        } else {
            if (this.sel.id || this.origem) { this.sel = {}; this.origem = null; this.render(); }
            this.arrasto = { tipo: 'pan', cx: e.clientX, cy: e.clientY, vx: this.view.x, vy: this.view.y };
        }
        try { this.svg.setPointerCapture(e.pointerId); } catch (er) { /* sem captura */ }
    }
    mover(e) {
        if (this.dedos && this.dedos.has(e.pointerId)) this.dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
        const a = this.arrasto;
        if (!a) return;
        if (a.tipo === 'pinca') {
            if (!this.dedos || this.dedos.size < 2) return;
            const [p1, p2] = [...this.dedos.values()];
            const d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
            const centro = this.ponto({ clientX: (p1.x + p2.x) / 2, clientY: (p1.y + p2.y) / 2 });
            this.zoom(a.k0 * d / a.d0 / this.view.k, centro);
            return;
        }
        if (a.tipo === 'pan') {
            this.view.x = a.vx - (e.clientX - a.cx) / this.view.k;
            this.view.y = a.vy - (e.clientY - a.cy) / this.view.k;
            this.aplicarView(); return;
        }
        const p = this.ponto(e);
        if (a.tipo === 'no') {
            const nx = Math.round((p.x - a.dx) / 5) * 5, ny = Math.round((p.y - a.dy) / 5) * 5;
            if (nx !== a.n.x || ny !== a.n.y) { a.n.x = nx; a.n.y = ny; a.moveu = true; this.redesenharLeve(); }
        } else if (a.tipo === 'redim') {
            a.n.w = Math.max(100, Math.round((a.w0 + p.x - a.x0) / 5) * 5);
            a.n.h = Math.max(44, Math.round((a.h0 + p.y - a.y0) / 5) * 5);
            a.moveu = true; this.redesenharLeve();
        }
    }
    redesenharLeve() {
        const { svg, bbox } = desenharNivel(this.est, this.pai, { interativo: true, sel: this.sel, origem: this.origem });
        this.svg.innerHTML = svg; this.bbox = bbox;
    }
    cima(e) {
        if (this.dedos && e) this.dedos.delete(e.pointerId);
        const a = this.arrasto; this.arrasto = null;
        if (a && (a.tipo === 'no' || a.tipo === 'redim') && a.moveu) this.mudou();
    }
    duplo(e) {
        if (Date.now() - (this._abriuEm || 0) < 700) return; // já aberto pelo toque duplo
        let a = this.alvo(e);
        if (!a) { const el = document.elementFromPoint(e.clientX, e.clientY); if (el && this.svg.contains(el)) a = this.alvo({ target: el }); }
        if (!a || a.tipo !== 'no') return;
        this.ativarNo(a.id);
    }
    ativarNo(id) {
        const n = this.est.nos.find(x => x.id === id);
        if (!n) return;
        if (this.arrasto && this.arrasto.n === n) this.arrasto = null;
        if (n.tipo === 'funcao') this.abrirNivel(n.id);
        else { const inp = this.painel.querySelector('[data-campo="nome"]'); if (inp) { inp.focus(); inp.select(); } }
    }
    tecla(e) {
        if (e.key === 'Escape') { this.modo = 'mover'; this.origem = null; this.render(); }
        else if ((e.key === 'Delete' || e.key === 'Backspace') && this.sel.id) { e.preventDefault(); this.excluirSel(); }
    }
    avisar(t) {
        const av = this.raiz.querySelector('.dg-aviso');
        av.textContent = t; av.classList.add('pisca');
        clearTimeout(this._av); this._av = setTimeout(() => { av.classList.remove('pisca'); this.renderModo(); }, 3500);
    }
    excluirSel() {
        const est = this.est, p = this.o.projeto();
        if (this.sel.tipo === 'no') {
            const n = est.nos.find(x => x.id === this.sel.id);
            if (!n) return;
            if (n.global) { this.avisar('A função global não pode ser excluída (renomeie em vez disso).'); return; }
            const dentro = descendentes(est, n.id).length;
            if (dentro && !confirm(`"${n.nome}" tem ${dentro} bloco(s) interno(s), que também serão excluídos. Continuar?`)) return;
            removerNo(p, est, n.id);
        } else if (this.sel.tipo === 'lig') removerLigacao(est, this.sel.id);
        this.sel = {};
        this.mudou();
    }

    // ---------- painel de propriedades ----------
    renderPainel() {
        const est = this.est, s = this.sel;
        if (s.tipo === 'no') {
            const n = est.nos.find(x => x.id === s.id);
            const ehF = n.tipo === 'funcao';
            const filhos = ehF ? funcoesFilhas(est, n.id) : [];
            this.painel.innerHTML = `
                <h4>${ehF ? (n.global ? 'Função global' : 'Função F' + esc(numeroFuncao(est, n.id))) : 'Bloco lateral'}</h4>
                <p class="dg-tag">${esc(rotuloNivel(est, n))}</p>
                <label>Nome ${ehF ? '<small>(verbo + substantivo)</small>' : ''}
                    <input type="text" data-campo="nome" value="${escAttr(n.nome)}" maxlength="120" ${ehF ? 'list="dl-verbos"' : ''}></label>
                ${n.global ? '' : `<label>Tipo de bloco
                    <select data-campo="tipo"><option value="funcao" ${ehF ? 'selected' : ''}>Função</option><option value="externo" ${ehF ? '' : 'selected'}>Bloco lateral (fora da fronteira)</option></select></label>`}
                <label>Observação <textarea data-campo="descricao" rows="2" maxlength="600">${esc(n.descricao || '')}</textarea></label>
                <div class="dg-acoes">
                    ${ehF ? `<button type="button" class="btn btn-primary btn-sm" data-pn="abrir">${filhos.length ? `Abrir funções internas (${filhos.length})` : 'Desdobrar em funções internas'}</button>` : ''}
                    ${n.global ? '' : '<button type="button" class="btn btn-danger btn-sm" data-pn="excluir">Excluir</button>'}
                </div>
                ${ehF && !filhos.length && !n.global ? '<p class="dg-dica">Sem funções internas, esta é uma <b>função elementar</b>: vira uma linha da matriz morfológica.</p>' : ''}`;
        } else if (s.tipo === 'lig') {
            const l = est.ligacoes.find(x => x.id === s.id);
            const nome = id => String(id).startsWith('porta:') ? 'fronteira (' + ((est.ligacoes.find(x => x.id === id.slice(6)) || {}).rotulo || 'fluxo') + ')' : (est.nos.find(n => n.id === id) || {}).nome || '?';
            this.painel.innerHTML = `
                <h4>Ligação</h4>
                <p class="dg-tag">${esc(nome(l.de))} → ${esc(nome(l.para))}</p>
                <fieldset class="dg-tipos"><legend>Fluxo</legend>
                    ${Object.entries(TIPOS_FLUXO).map(([t, r]) => `<label class="dg-radio"><input type="radio" name="dg-tipo-lig" data-campo="tipo-lig" value="${t}" ${l.tipo === t ? 'checked' : ''}><svg width="34" height="10">${svgSeta([{ x: 1, y: 5 }, { x: 33, y: 5 }], t)}</svg>${r}</label>`).join('')}
                </fieldset>
                <label>Rótulo (o que flui) <input type="text" data-campo="rotulo" value="${escAttr(l.rotulo)}" maxlength="80" placeholder="Ex.: torque, grãos, sinal de comando"></label>
                <div class="dg-acoes">
                    <button type="button" class="btn btn-secondary btn-sm" data-pn="inverter">Inverter sentido</button>
                    <button type="button" class="btn btn-danger btn-sm" data-pn="excluir">Excluir</button>
                </div>`;
        } else {
            const nos = nosDoNivel(est, this.pai);
            const pt = portasDoNivel(est, this.pai);
            const ligs = ligacoesDoNivel(est, this.pai);
            const soltas = pt.entradas.concat(pt.saidas).filter(l => !ligs.some(x => x.de === 'porta:' + l.id || x.para === 'porta:' + l.id));
            const sugest = (this.o.sugestoes ? this.o.sugestoes() : []).filter(nm => !est.nos.some(n => semAcento(n.nome) === semAcento(nm)));
            this.painel.innerHTML = `
                <h4>Como usar</h4>
                <ul class="dg-ajuda">
                    <li><b>Arraste</b> os blocos; arraste o fundo para navegar; zoom com a roda do mouse, com dois dedos ou com − e +.</li>
                    <li><b>Ligar</b>: escolha Energia, Material ou Sinal, clique na origem e depois no destino.</li>
                    <li><b>Duplo clique</b> numa função abre as funções internas (desdobramento).</li>
                    <li>Clique numa linha ou bloco para editar; <kbd>Delete</kbd> exclui.</li>
                </ul>
                <p class="dg-tag">${nos.filter(n => n.tipo === 'funcao').length} função(ões) · ${nos.filter(n => n.tipo !== 'funcao').length} bloco(s) lateral(is) · ${ligs.length} ligação(ões) neste nível</p>
                ${soltas.length ? `<div class="dg-alerta">Fluxos da fronteira ainda não ligados a funções internas: ${soltas.map(l => `<b>${esc(l.rotulo || TIPOS_FLUXO[l.tipo])}</b>`).join(', ')}.</div>` : ''}
                ${sugest.length ? `<h4>Funções sugeridas pelas especificações</h4><div class="dg-sugestoes">${sugest.slice(0, 12).map(nm => `<button type="button" class="chip" data-pn="sugestao" data-nome="${escAttr(nm)}">+ ${esc(nm)}</button>`).join('')}</div>` : ''}`;
        }
    }
    editarPainel(e) {
        const c = e.target.dataset.campo;
        if (!c) return;
        const est = this.est;
        if (this.sel.tipo === 'no') {
            const n = est.nos.find(x => x.id === this.sel.id);
            if (c === 'nome') n.nome = e.target.value;
            else if (c === 'descricao') n.descricao = e.target.value;
            else if (c === 'tipo' && e.type === 'change') {
                if (e.target.value === 'externo' && funcoesFilhas(est, n.id).length) { alert('Esta função tem funções internas. Exclua-as antes de transformá-la em bloco lateral.'); e.target.value = 'funcao'; return; }
                n.tipo = e.target.value;
                if (n.tipo === 'externo') removerNo(this.o.projeto(), { nos: [], ligacoes: [] }, n.id); // limpa princípios da antiga função
                this.mudou(); return;
            }
        } else if (this.sel.tipo === 'lig') {
            const l = est.ligacoes.find(x => x.id === this.sel.id);
            if (c === 'rotulo') l.rotulo = e.target.value;
            else if (c === 'tipo-lig') { l.tipo = e.target.value; this.mudou(); return; }
        }
        this.redesenharLeve();
        this.registrar(`${this.sel.tipo}:${this.sel.id}:${c}`);
        this.o.aoMudar();
    }
    cliquePainel(e) {
        const b = e.target.closest('[data-pn]');
        if (!b) return;
        const est = this.est;
        if (b.dataset.pn === 'excluir') this.excluirSel();
        else if (b.dataset.pn === 'abrir') this.abrirNivel(this.sel.id);
        else if (b.dataset.pn === 'inverter') {
            const l = est.ligacoes.find(x => x.id === this.sel.id);
            if ([l.de, l.para].some(x => String(x).startsWith('porta:'))) { this.avisar('Ligações com a fronteira têm sentido fixo (o do nível de cima).'); return; }
            [l.de, l.para] = [l.para, l.de]; this.mudou();
        } else if (b.dataset.pn === 'sugestao') {
            if (!this.pai) { const g = noGlobal(est); if (g) this.pai = g.id; }
            this.novoNo('funcao', b.dataset.nome);
        }
    }
}

// ==== js/relatorio.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * RELATÓRIO DO PROJETO CONCEITUAL — mesmo design do Gestão de Projetos e do QFD (capa pontilhada com os
 * quadrados verde e limão, títulos "1 TÍTULO" com linha limão, tabelas de cabeçalho verde e linhas zebradas).
 * Um só gerador para a prévia, para o PDF (impressão do navegador) e para o relatorio.html do ZIP.
 */

'use strict';

const RELATORIO_CSS = `
.rel { font-family: Roboto, "Segoe UI", Arial, sans-serif; color: #1d2b2b; background: #e9efed; padding: 1rem; border-radius: 8px; }
.rel * { box-sizing: border-box; }
.rel .pagina { background: #fff; max-width: 210mm; margin: 0 auto 1rem; box-shadow: 0 6px 24px rgba(16,24,40,.10); border: 1px solid #d5e0dd; border-radius: 4px; overflow: hidden; }
.rel .capa { position: relative; min-height: 270mm; display: flex; flex-direction: column; padding: 2.2rem 2.6rem 2.4rem; background: #fff; overflow: hidden; }
.rel .capa .fundo { position: absolute; left: 0; top: 0; width: 42%; }
.rel .capa::before { content: ""; position: absolute; right: 0; bottom: 9%; width: 11%; height: 31%; background: #409580; }
.rel .capa::after { content: ""; position: absolute; right: 0; bottom: 0; width: 28.5%; height: 9.5%; background: #a8e156; }
.rel .capa-logos { display: flex; gap: 1.4rem; flex-wrap: wrap; position: relative; }
.rel .capa-logos img { height: 46px; width: auto; }
.rel .capa-centro { margin-top: 30%; position: relative; padding-left: 4.2rem; }
.rel .capa-centro::before { content: ""; position: absolute; left: 0; top: 0.1rem; width: 2.6rem; height: 2.6rem; background: #409580; }
.rel .capa-centro::after { content: ""; position: absolute; left: 2.2rem; top: 2.3rem; width: 1.9rem; height: 1.9rem; background: #a8e156; }
.rel .capa-tipo { color: #085357; font-size: 1.9rem; line-height: 1.2; margin: 0 0 1.4rem; text-transform: uppercase; }
.rel .capa h1 { font-size: 1.45rem; color: #085357; margin: 0 0 0.9rem; }
.rel .capa-centro p { margin: 0.1rem 0; color: #085357; font-size: 0.92rem; }
.rel .capa-centro p b { color: #1d2b2b; }
.rel .capa-equipe { margin-top: 2.2rem; padding-left: 4.2rem; font-size: 0.92rem; position: relative; }
.rel .capa-equipe ul { margin: 0.2rem 0 0; padding-left: 1.1rem; }
.rel .capa-rodape { margin-top: auto; padding-right: 32%; font-size: 0.92rem; position: relative; }
.rel .capa-rodape p:first-child { font-size: 1.15rem; color: #085357; margin-bottom: 0.2rem; }
.rel .capa-rodape small { color: #5f6f6d; }
.rel .secao { padding: 1rem 2.25rem 0.9rem; }
.rel h2 { border-bottom: 2px solid #a8e156; padding: 0 0 0.3rem; margin: 0.5rem 0 0.8rem; color: #085357; font-size: 1.15rem; text-transform: uppercase; letter-spacing: 0.01em; }
.rel h2 .n { margin-right: 0.35rem; }
.rel h3 { color: #409580; font-size: 0.98rem; margin: 0.9rem 0 0.35rem; }
.rel p, .rel li { font-size: 0.92rem; line-height: 1.5; }
.rel .pre { white-space: pre-wrap; }
.rel table { width: 100%; border-collapse: collapse; border: 1px solid #cfdcda; margin: 0.4rem 0 0.6rem; }
.rel th { background: #409580; color: #fff; font-size: 0.8rem; font-weight: 700; text-align: left; padding: 0.4rem 0.5rem; border: 1px solid #cfdcda; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.rel td { font-size: 0.82rem; padding: 0.35rem 0.5rem; border: 1px solid #cfdcda; vertical-align: top; }
.rel tbody tr:nth-child(even) { background: #f4f8f7; }
.rel .num { text-align: right; white-space: nowrap; }
.rel .centro { text-align: center; }
.rel .figura { margin: 0.6rem 0 1rem; text-align: center; break-inside: avoid; }
.rel .figura svg, .rel .figura img { max-width: 100%; height: auto; }
.rel .figura figcaption { font-size: 0.8rem; color: #5f6f6d; margin-top: 0.3rem; }
.rel .destaque { border-left: 4px solid #409580; background: #eef7f4; padding: 0.6rem 0.8rem; margin: 0.5rem 0; }
.rel .ponto { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 4px; vertical-align: middle; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.rel .mm td { text-align: center; vertical-align: middle; }
.rel .mm th[scope=row] { background: #eef7f4; color: #0b3b3e; }
.rel .mm img { display: block; max-width: 90px; max-height: 64px; margin: 0 auto 3px; object-fit: contain; }
.rel .mm .marcas { display: block; margin-top: 2px; }
.rel .foto { max-width: 120px; max-height: 90px; object-fit: contain; }
.rel .galeria { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 0.6rem; }
.rel .galeria figure { margin: 0; text-align: center; border: 1px solid #d5e0dd; padding: 0.4rem; break-inside: avoid; }
.rel .galeria img { max-width: 100%; max-height: 160px; object-fit: contain; }
.rel .galeria figcaption { font-size: 0.78rem; }
.rel .ok { color: #1f5f45; font-weight: 700; }
.rel .nok { color: #b3261e; font-weight: 700; }
.rel .melhor { background: #eef7d9 !important; }
.rel .legenda-fluxos { font-size: 0.8rem; color: #5f6f6d; }
.rel .referencias li { margin-bottom: 0.3rem; }
@media print {
  @page { size: A4; margin: 14mm 12mm; }
  .rel { background: #fff; padding: 0; }
  .rel .pagina { box-shadow: none; border: 0; max-width: none; margin: 0; }
  .rel .capa { min-height: 0; height: 268mm; break-after: page; -webkit-print-color-adjust: exact; print-color-adjust: exact; padding: 1.2rem 1.4rem; }
  .rel .secao { padding: 0.2rem 0; }
  .rel h2 { break-after: avoid; }
  .rel tr, .rel .figura { break-inside: avoid; }
}`;

/**
 * Corpo do relatório. opcoes:
 *  dataImg: true → <img data-img="id"> (a prévia preenche depois);
 *  imgSrc(id) → endereço da imagem (ZIP: "imagens/x.jpg"; HTML único: data URL);
 *  recurso(nome) → endereço dos logos e da imagem da capa ('' para omitir).
 */
function corpoRelatorio(p, opcoes = {}) {
    const recurso = opcoes.recurso || (n => pastaPc() + 'img/' + n);
    const img = (id, alt, cls = '') => {
        if (!id) return '';
        if (opcoes.dataImg) return `<img data-img="${escAttr(id)}" alt="${escAttr(alt || '')}" class="${cls}">`;
        const src = opcoes.imgSrc ? opcoes.imgSrc(id) : '';
        return src ? `<img src="${escAttr(src)}" alt="${escAttr(alt || '')}" class="${cls}">` : '';
    };
    const est = PC.estrutura ? (p.estruturas.find(e => e.id === p.estruturaEscolhida) || p.estruturas[0]) : null;
    const folhas = funcoesFolha(est);
    const nomePr = id => (acharPrincipio(p, id) || {}).nome || '—';
    const data = new Date().toLocaleDateString('pt-BR');
    let n = 0;
    const secao = (titulo, html) => html ? `<section class="secao"><h2><span class="n">${++n}</span>${esc(titulo)}</h2>${html}</section>` : '';
    const vazio = t => `<p><i>${esc(t)}</i></p>`;
    const logo = (arq, alt) => recurso(arq) ? `<img src="${escAttr(recurso(arq))}" alt="${escAttr(alt)}">` : '';

    const capa = `<div class="capa">
        ${recurso('relatorio-fundo-capa.png') ? `<img class="fundo" src="${escAttr(recurso('relatorio-fundo-capa.png'))}" alt="">` : ''}
        <div class="capa-logos">${logo('logo-inovaagro.png', 'Inova Agro')}${logo('logo-nimeq.png', 'NIMEq')}${logo('logo-instagri.png', 'InstAgri')}</div>
        <div class="capa-centro">
            <p class="capa-tipo">Relatório de<br>projeto ${opcoes.tipo === 'preliminar' ? 'preliminar' : 'conceitual'}</p>
            <h1>${esc(p.projeto.nome || 'Projeto sem nome')}</h1>
            ${p.projeto.cliente ? `<p><b>Cliente:</b> ${esc(p.projeto.cliente)}</p>` : ''}
            ${p.projeto.instituicao ? `<p><b>Instituição:</b> ${esc(p.projeto.instituicao)}</p>` : ''}
            ${p.projeto.responsavel ? `<p><b>Responsável:</b> ${esc(p.projeto.responsavel)}</p>` : ''}
        </div>
        ${p.projeto.equipe.length ? `<div class="capa-equipe"><b>Equipe</b><ul>${p.projeto.equipe.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
        <div class="capa-rodape"><p>${data}</p><small>Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII</small></div>
    </div>`;

    // 1 Escopo
    const sentido = { up: '↑', down: '↓', none: '=' };
    const escopo = (p.especificacoes.length ? `<h3>Especificações de projeto</h3><table><thead><tr><th>Cód.</th><th>Especificação</th><th>Meta</th><th>Sentido</th><th>Peso</th><th>Função relacionada</th>${p.baseAnterior ? '<th>Revisão</th>' : ''}</tr></thead><tbody>
        ${p.especificacoes.map(e => `<tr><td>${esc(e.codigo)}</td><td>${esc(e.descricao)}${e.ehCusto ? ' <i>(custo)</i>' : ''}</td><td>${esc(e.meta)}</td><td class="centro">${sentido[e.sentido] || ''}</td><td class="num">${pct(e.peso)}%</td><td>${esc(e.funcao || '')}</td>${p.baseAnterior ? `<td>${esc(REVISOES_ESPEC[e.revisao || 'nova'])}</td>` : ''}</tr>`).join('')}</tbody></table>${p.baseAnterior ? `<p>Projeto desenvolvido a partir de <b>${esc(p.baseAnterior.nome)}</b>; especificações revisadas pela equipe.</p>` : ''}` : vazio('Sem especificações.'))
        + (p.necessidades.length ? `<h3>Necessidades dos clientes</h3><table><thead><tr><th>Necessidade</th><th>Peso</th></tr></thead><tbody>${p.necessidades.map(x => `<tr><td>${esc(x.descricao)}</td><td class="num">${pct(x.peso)}%</td></tr>`).join('')}</tbody></table>` : '')
        + (p.restricoes.length ? `<h3>Restrições</h3><ul>${p.restricoes.map(r => `<li>${esc(r.texto)}</li>`).join('')}</ul>` : '')
        + (p.abstracao.some(t => t.trim()) ? `<h3>Abstração orientada</h3><table><tbody>${PASSOS_ABSTRACAO.map((t, i) => `<tr><td style="width:32%"><b>${i + 1}.</b> ${esc(t)}</td><td class="pre">${esc(p.abstracao[i])}</td></tr>`).join('')}</tbody></table>` : '')
        + (p.formulacao ? `<h3>Formulação do problema</h3><p class="destaque">${esc(p.formulacao)}</p>` : '')
        + (p.origemQFD ? `<p><small>Especificações importadas do QFD (${esc(p.origemQFD.arquivo || 'backup')}).</small></p>` : '');

    // 2 Função global
    const fg = p.funcaoGlobal;
    const temFluxo = ['entradas', 'saidas'].some(l => Object.values(fg[l]).some(x => x.length));
    const funcaoGlobal = fg.nome || temFluxo ? `<p><b>Função global:</b> ${esc(fg.nome)}</p>
        <figure class="figura">${svgCaixaPretaPC(fg)}<figcaption>Caixa-preta — energia (linha simples), material (linha dupla), sinal (tracejada).</figcaption></figure>` : '';

    // 3 Estrutura funcional
    let estrutura = '';
    if (est) {
        const arvore = f => { const fs = funcoesFilhas(est, f.id); return `<li>${f.global ? '' : `<b>F${esc(numeroFuncao(est, f.id))}</b> `}${esc(f.nome)} <i>(${esc(rotuloNivel(est, f))})</i>${fs.length ? `<ul>${fs.map(arvore).join('')}</ul>` : ''}</li>`; };
        const g = noGlobal(est);
        estrutura += `<p>Estrutura escolhida: <b>${esc(est.nome)}</b>${est.descricao ? ' — ' + esc(est.descricao.replace(/[.\s]+$/, '')) : ''}. ${folhas.length} função(ões) elementar(es).</p>`;
        estrutura += niveisComConteudo(est).map(nv => `<figure class="figura">${svgNivelCompleto(est, nv.pai, nv.titulo)}</figure>`).join('');
        if (g) estrutura += `<h3>Desdobramento das funções</h3><ul>${arvore(g)}</ul>`;
        const outras = p.estruturas.filter(e => e.id !== est.id);
        if (outras.length) {
            estrutura += `<h3>Estruturas alternativas</h3>` + outras.map(e => `<p><b>${esc(e.nome)}</b>${e.descricao ? ' — ' + esc(e.descricao) : ''}</p>` +
                niveisComConteudo(e).map(nv => `<figure class="figura">${svgNivelCompleto(e, nv.pai, nv.titulo)}</figure>`).join('')).join('');
            const ind = indicesFerreira(p);
            if (ind.some(x => x.idt || x.idc)) {
                const comR = ind.filter(x => x.razao !== null), mel = comR.length ? comR.reduce((a, b) => b.razao > a.razao ? b : a) : null;
                estrutura += `<h3>Seleção da estrutura (Ferreira, 1997)</h3><table><thead><tr><th>Estrutura</th><th>IDT</th><th>IDC</th><th>IDT/IDC</th></tr></thead><tbody>
                    ${ind.map(x => `<tr class="${mel && mel.id === x.id ? 'melhor' : ''}"><td>${esc(x.nome)}${x.id === p.estruturaEscolhida ? ' ★' : ''}</td><td class="num">${x.idt.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}</td><td class="num">${x.idc.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}</td><td class="num">${x.razao === null ? '—' : x.razao.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}</td></tr>`).join('')}</tbody></table>
                    <p><small>IDT = Σ (peso do requisito técnico × desempenho 1/5/10); IDC = Σ (valor relativo do custo × custo 1/5/10).</small></p>`;
            }
        }
    }

    // 4 Princípios
    const principios = folhas.some(f => principiosDe(p, f.id).length) ? folhas.map(f => {
        const prs = principiosDe(p, f.id);
        return `<h3>F${esc(numeroFuncao(est, f.id))} ${esc(f.nome)}</h3>` + (prs.length ? `<table><thead><tr><th>#</th><th>Princípio</th><th>Descrição</th><th>Método / origem</th><th>Maturidade</th><th>Imagem</th></tr></thead><tbody>
            ${prs.map((x, i) => `<tr><td>${i + 1}</td><td><b>${esc(x.nome)}</b>${x.concorrentes && x.concorrentes.length ? `<br><small>Usado por: ${esc(x.concorrentes.join(', '))}</small>` : ''}</td><td>${esc(x.descricao)}${x.fonte ? `<br><small>Fonte: ${esc(x.fonte)}</small>` : ''}</td><td>${esc(x.metodo)}${x.origem && x.origem !== 'manual' ? `<br><small>${esc(ORIGENS_PRINCIPIO[x.origem] || '')}</small>` : ''}</td><td>${MATURIDADES[x.maturidade] ? esc(MATURIDADES[x.maturidade].nome) + `<br><small>TRL ${MATURIDADES[x.maturidade].trl}</small>` : '—'}</td><td class="centro">${img(x.imagem, x.nome, 'foto')}</td></tr>`).join('')}</tbody></table>` : vazio('Sem princípios.'));
    }).join('') : '';

    // 5 Matriz morfológica
    let matriz = '';
    if (folhas.some(f => principiosDe(p, f.id).length)) {
        const nCol = Math.max(...folhas.map(f => principiosDe(p, f.id).length));
        matriz = `<table class="mm"><thead><tr><th>Função</th>${Array.from({ length: nCol }, (_, i) => `<th>${i + 1}</th>`).join('')}</tr></thead><tbody>
            ${folhas.map(f => `<tr><th scope="row">F${esc(numeroFuncao(est, f.id))} ${esc(f.nome)}</th>${Array.from({ length: nCol }, (_, i) => {
                const x = principiosDe(p, f.id)[i];
                if (!x) return '<td></td>';
                const marcas = p.variantes.filter(v => v.escolhas[f.id] === x.id);
                return `<td>${img(x.imagem, x.nome)}${esc(x.nome)}${marcas.length ? `<span class="marcas">${marcas.map(v => `<span class="ponto" style="background:${escAttr(v.cor)}" title="${escAttr(v.nome)}"></span>`).join('')}</span>` : ''}</td>`;
            }).join('')}</tr>`).join('')}</tbody></table>`;
        if (p.variantes.length) {
            matriz += `<p class="legenda-fluxos">${p.variantes.map(v => `<span class="ponto" style="background:${escAttr(v.cor)}"></span>${esc(v.nome)}`).join(' &nbsp; ')}</p>`;
            matriz += `<h3>Concepções</h3><table><thead><tr><th>Função</th>${p.variantes.map(v => `<th>${esc(v.nome)}</th>`).join('')}</tr></thead><tbody>
                ${folhas.map(f => `<tr><td>F${esc(numeroFuncao(est, f.id))} ${esc(f.nome)}</td>${p.variantes.map(v => `<td>${v.escolhas[f.id] ? esc(nomePr(v.escolhas[f.id])) : '—'}</td>`).join('')}</tr>`).join('')}
                <tr><td><b>Custo estimado</b></td>${p.variantes.map(v => `<td><b>${esc(textoCusto(custoConcepcao(p, est, v)))}</b></td>`).join('')}</tr>
                ${p.variantes.some(v => v.descricao) ? `<tr><td><i>Ideia</i></td>${p.variantes.map(v => `<td><i>${esc(v.descricao)}</i></td>`).join('')}</tr>` : ''}</tbody></table>`;
        }
        if (p.incompatibilidades.length) matriz += `<h3>Incompatibilidades</h3><ul>${p.incompatibilidades.map(i => `<li>${esc(nomePr(i.a))} ✕ ${esc(nomePr(i.b))}${i.nota ? ' — ' + esc(i.nota) : ''}</li>`).join('')}</ul>`;
    }

    // 6 Seleção
    let selecao = '';
    if (p.variantes.length) {
        const s = p.selecao, r = resultadoSelecao(p);
        const R = id => r.find(x => x.id === id);
        const resp = { sim: 'Sim', nao: 'Não', talvez: 'Talvez' };
        const cab = p.variantes.map(v => `<th>${esc(v.nome)}</th>`).join('');
        selecao += `<h3>Julgamento da viabilidade</h3><table><thead><tr><th>Concepção</th><th>Julgamento</th><th>Razão</th></tr></thead><tbody>
            ${p.variantes.map(v => { const vb = s.viabilidade[v.id] || {}; return `<tr><td>${esc(v.nome)}</td><td>${esc(ESTADOS_VIAB_REL[vb.estado] || '—')}</td><td>${esc(vb.razao || '')}</td></tr>`; }).join('')}</tbody></table>`;
        if (s.tecnologia.perguntas.length) selecao += `<h3>Disponibilidade de tecnologia</h3><table><thead><tr><th>Pergunta</th>${cab}</tr></thead><tbody>
            ${s.tecnologia.perguntas.map(q => `<tr><td>${esc(q.texto)}</td>${p.variantes.map(v => `<td class="centro">${R(v.id).etapa1 ? esc(resp[(s.tecnologia.respostas[v.id] || {})[q.id]] || '—') : '<i>descartada</i>'}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
        if (s.passa.perguntas.length) selecao += `<h3>Exame passa / não passa</h3><table><thead><tr><th>Pergunta</th>${cab}</tr></thead><tbody>
            ${s.passa.perguntas.map(q => `<tr><td>${esc(q.texto)}</td>${p.variantes.map(v => `<td class="centro">${R(v.id).etapa2 ? esc(resp[(s.passa.respostas[v.id] || {})[q.id]] || '—') : '<i>descartada</i>'}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
        const ref = s.avaliacao.referencia;
        if (ref && s.avaliacao.criterios.length) {
            const sinal = { 1: '+', 0: 'S', '-1': '−' };
            selecao += `<h3>Matriz de avaliação (referência: ${esc((p.variantes.find(v => v.id === ref) || {}).nome || '')})</h3><table><thead><tr><th>Critério</th><th>Peso</th>${cab}</tr></thead><tbody>
                ${s.avaliacao.criterios.map(c => `<tr><td>${esc(c.texto)}</td><td class="num">${+c.peso || 0}</td>${p.variantes.map(v => `<td class="centro">${v.id === ref ? 'S' : R(v.id).etapa3 ? esc(sinal[String((s.avaliacao.notas[v.id] || {})[c.id])] || '—') : '<i>descartada</i>'}</td>`).join('')}</tr>`).join('')}
                <tr><td colspan="2"><b>Soma</b></td>${p.variantes.map(v => `<td class="centro"><b>${v.id === ref ? 0 : R(v.id).etapa3 ? R(v.id).soma : ''}</b></td>`).join('')}</tr></tbody></table>`;
        }
        const evo = typeof concepcoesEmEvolucao === 'function' ? concepcoesEmEvolucao(p) : [];
        if (evo.length) {
            const est = p.estruturas.find(e => e.id === p.estruturaEscolhida) || p.estruturas[0];
            selecao += `<h3>Evolução das concepções promissoras (Reis, 2003, etapa 2.6)</h3><table><thead><tr><th>Concepção</th><th>Massa</th><th>Dimensões</th><th>Custo</th><th>Observações</th></tr></thead><tbody>
                ${evo.map(v => { const e = s.evolucao[v.id] || {}; return `<tr><td>${esc(v.nome)}</td><td>${esc(e.massa || '—')}</td><td>${esc(e.dimensoes || '—')}</td><td>${esc(est ? textoCusto(custoConcepcao(p, est, v)) : '')}</td><td>${esc(e.observacoes || '')}</td></tr>`; }).join('')}</tbody></table>`;
            const af = avaliacaoFinal(p);
            if (af.linhas.some(l => l.nota !== null)) {
                selecao += `<h3>Avaliação final pelas especificações (Reis, 2003, etapa 2.7)</h3>${s.final.participantes ? `<p>Avaliadores: ${esc(s.final.participantes)}</p>` : ''}<table><thead><tr><th>Especificação</th><th>Peso</th>${evo.map(v => `<th>${esc(v.nome)}</th>`).join('')}</tr></thead><tbody>
                ${p.especificacoes.map(e => `<tr><td>${esc(e.descricao)}</td><td class="num">${pct(e.peso)}%</td>${evo.map(v => { const n = (s.final.notas[v.id] || {})[e.id]; return `<td class="centro">${n ? (n <= 2 && af.tercos[e.id] === 'superior' ? `<b class="nok">${n}</b>` : n) : '—'}</td>`; }).join('')}</tr>`).join('')}
                <tr><td colspan="2"><b>Nota ponderada (1 a 5)</b></td>${evo.map(v => { const l = af.linhas.find(x => x.id === v.id); return `<td class="centro"><b>${l.nota === null ? '—' : l.nota.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}</b></td>`; }).join('')}</tr></tbody></table>
                ${af.recomendada ? `<p>Recomendada: <b>${esc(af.recomendada.nome)}</b>${af.recomendada.motivo ? ' — ' + esc(af.recomendada.motivo) : ''}. Em vermelho, pontos fracos (nota 1 ou 2 em especificação do terço superior).</p>` : ''}`;
            }
        }
        selecao += `<h3>Resultado</h3><table><thead><tr><th>Concepção</th><th>Viabilidade</th><th>Tecnologia</th><th>Passa/não passa</th><th>Promissora</th></tr></thead><tbody>
            ${r.map(x => `<tr class="${p.concepcao.varianteId === x.id ? 'melhor' : ''}"><td>${esc(x.nome)}${p.concepcao.varianteId === x.id ? ' ★' : ''}</td><td>${x.etapa1 ? '<span class="ok">passa</span>' : x.viabilidade ? '<span class="nok">não passa</span>' : '—'}</td><td>${x.etapa2 ? '<span class="ok">passa</span>' : x.etapa1 ? '<span class="nok">não passa</span>' : ''}</td><td>${x.etapa3 ? '<span class="ok">passa</span>' : x.etapa2 ? '<span class="nok">não passa</span>' : ''}</td><td>${x.promissora ? '<span class="ok">sim</span>' : ''}</td></tr>`).join('')}</tbody></table>`;
    }

    // 7 Concepção
    let concepcao = '';
    const v = p.variantes.find(x => x.id === p.concepcao.varianteId);
    if (v) {
        const c = p.concepcao;
        concepcao += `<p>Concepção selecionada: <b>${esc(v.nome)}</b>${v.descricao ? ' — ' + esc(v.descricao) : ''}</p>`;
        if (c.descricao) concepcao += `<p class="destaque pre">${esc(c.descricao)}</p>`;
        concepcao += `<table><thead><tr><th>Função</th><th>Princípio de solução</th><th>Imagem</th></tr></thead><tbody>${folhas.map(f => { const x = acharPrincipio(p, v.escolhas[f.id]); return `<tr><td>F${esc(numeroFuncao(est, f.id))} ${esc(f.nome)}</td><td><b>${x ? esc(x.nome) : '—'}</b>${x && x.descricao ? '<br>' + esc(x.descricao) : ''}</td><td class="centro">${x ? img(x.imagem, x.nome, 'foto') : ''}</td></tr>`; }).join('')}</tbody></table>`;
        if (c.imagens.length) concepcao += `<h3>Esboços e fotos</h3><div class="galeria">${c.imagens.map(im => `<figure>${img(im.id, im.legenda)}<figcaption>${esc(im.legenda || '')}</figcaption></figure>`).join('')}</div>`;
        if (c.complementos.length) concepcao += `<h3>Complementos de outras concepções</h3><ul>${c.complementos.map(k => `<li><b>${esc(nomePr(k.principioId))}</b>${k.nota ? ' — ' + esc(k.nota) : ''}</li>`).join('')}</ul>`;
        if (p.fmea.length) concepcao += `<h3>FMEA da concepção</h3><table><thead><tr><th>Função</th><th>Modo de falha</th><th>Efeito</th><th>Causa</th><th>S</th><th>O</th><th>D</th><th>RPN</th><th>Ação</th></tr></thead><tbody>
            ${p.fmea.slice().sort((a, b) => rpn(b) - rpn(a)).map(l => { const f = est.nos.find(n => n.id === l.funcId); return `<tr class="${fmeaCritico(l) ? 'melhor' : ''}"><td>${f ? 'F' + esc(numeroFuncao(est, f.id)) + ' ' + esc(f.nome) : ''}</td><td>${esc(l.modo)}</td><td>${esc(l.efeito)}</td><td>${esc(l.causa)}</td><td class="centro">${+l.s}</td><td class="centro">${+l.o}</td><td class="centro">${+l.d}</td><td class="centro"><b>${rpn(l)}</b></td><td>${esc(l.acao)}</td></tr>`; }).join('')}</tbody></table><p><small>RPN = S × O × D; em destaque os críticos (RPN ≥ ${FMEA_LIMITE} ou S ≥ 9).</small></p>`;
        if (c.proximosPassos) concepcao += `<h3>Próximos passos</h3><p class="pre">${esc(c.proximosPassos)}</p>`;
    }

    // 8 Análises: maturidade (TRL), desdobramento e pendências
    let analises = '';
    if (est && typeof linhasMaturidade === 'function') {
        const lm = linhasMaturidade(p);
        if (v) analises += `<h3>Maturidade das soluções da concepção (para o TRL)</h3><table><thead><tr><th>Função</th><th>Princípio</th><th>Maturidade</th><th>TRL provável</th></tr></thead><tbody>
            ${lm.map(({ f, x }) => `<tr><td>F${esc(numeroFuncao(est, f.id))} ${esc(f.nome)}</td><td>${x ? esc(x.nome) : '—'}</td><td>${x && MATURIDADES[x.maturidade] ? esc(MATURIDADES[x.maturidade].nome) : '—'}</td><td class="centro">${x && MATURIDADES[x.maturidade] ? MATURIDADES[x.maturidade].trl : '—'}</td></tr>`).join('')}</tbody></table>`;
        if (p.especificacoes.length) analises += `<h3>Desdobramento: especificação → função</h3><table><thead><tr><th>Especificação</th><th>Funções que atendem</th></tr></thead><tbody>
            ${p.especificacoes.map(e => `<tr><td>${esc(e.descricao)}</td><td>${esc(funcoesDaEspec(est, e).map(n => 'F' + numeroFuncao(est, n.id) + ' ' + n.nome).join('; ')) || (e.ehCusto ? '— (custo)' : '<b>nenhuma</b>')}</td></tr>`).join('')}</tbody></table>`;
        const pend = pendencias(p).filter(x => x.nivel !== 'info');
        if (pend.length) analises += `<h3>Pendências</h3><ul>${pend.map(x => `<li>${esc(x.texto)}</li>`).join('')}</ul>`;
    }

    const referencias = `<ul class="referencias">
        <li>BACK, N.; OGLIARI, A.; DIAS, A.; SILVA, J. C. <i>Projeto integrado de produtos: planejamento, concepção e modelagem</i>. Barueri: Manole, 2008.</li>
        <li>FERREIRA, M. G. G. <i>Utilização de modelos para a representação de produtos no projeto conceitual</i>. Dissertação (Mestrado) — UFSC, Florianópolis, 1997.</li>
        <li>PAHL, G.; BEITZ, W.; FELDHUSEN, J.; GROTE, K.-H. <i>Projeto na engenharia</i>. 6. ed. São Paulo: Edgard Blücher, 2005.</li>
        <li>REIS, A. V. <i>Desenvolvimento de concepções para a dosagem e deposição de precisão para sementes miúdas</i>. Tese (Doutorado) — UFSC, Florianópolis, 2003.</li>
        <li>ROOZENBURG, N. F. M.; EEKELS, J. <i>Product design: fundamentals and methods</i>. Chichester: Wiley, 1995.</li>
        <li>SPAGNOLO, R. T. <i>Integração da qualidade no projeto conceitual de máquinas agrícolas</i>. Tese (Doutorado) — UFPel, Pelotas, 2011.</li></ul>`;

    if (opcoes.tipo === 'preliminar' && typeof secoesRelatorioPreliminar === 'function') {
        const secs = secoesRelatorioPreliminar(p, img).concat(typeof secoesFechamento === 'function' ? secoesFechamento(p, img) : []);
        const refsPrelim = `<ul class="refs">
            <li>GEITNER, F. K.; EIERMAN, R. G. <i>Machinery component maintenance and repair</i>. 2022 (diferença entre teste e ensaio, como citado em Sigales, 2025).</li>
            <li>PAHL, G.; BEITZ, W.; FELDHUSEN, J.; GROTE, K.-H. <i>Projeto na engenharia</i>. São Paulo: Edgard Blücher, 2005 (2007).</li>
            <li>REIS, A. V. <i>Desenvolvimento de concepções para a dosagem e deposição de precisão para sementes miúdas</i>. Tese (Doutorado) — UFSC, Florianópolis, 2003.</li>
            <li>SIGALES, M. S. <i>Dosador de sementes pneumático com cilindro vertical acionado eletricamente</i>. Dissertação (Mestrado) — PPG-SPAF, UFPel, Pelotas, 2021.</li>
            <li>SIGALES, M. S. Tese (Doutorado) — PPG-SPAF, UFPel, Pelotas, 2025 (dosador pneumático de cilindro vertical acionado eletricamente com controle robusto).</li>
            <li>SPAGNOLO, R. T. <i>Integração da qualidade no projeto conceitual de máquinas agrícolas</i>. Tese (Doutorado) — UFPel, Pelotas, 2011.</li>
            <li>ULRICH, K. T.; EPPINGER, S. D. <i>Product design and development</i>. New York: McGraw-Hill (planejamento de protótipos, como citado em Reis, 2003).</li></ul>`;
        return `<div class="rel"><div class="pagina">${capa}</div><div class="pagina">
            ${secao('Concepção de partida (projeto conceitual)', concepcao)}
            ${secs.map(([t, h]) => secao(t, h)).join('')}
            ${secao('Referências', refsPrelim)}
        </div></div>`;
    }
    if (p.fluxo === 'simplificado' && typeof secoesRelatorioSimpl === 'function') {
        const sm = secoesRelatorioSimpl(p);
        const refsSimpl = referencias.replace('<ul class="referencias">', `<ul class="referencias"><li>${REF_MARWEDEL}</li>${typeof REF_NILSSON !== 'undefined' ? `<li>${REF_NILSSON}</li><li>${REF_NISE}</li>` : ''}`);
        return `<div class="rel"><div class="pagina">${capa}</div><div class="pagina">
        ${secao('Especificação', escopo)}
        ${secao('Função global', funcaoGlobal)}
        ${secao('Diagrama de blocos', estrutura)}
        ${secao('Soluções dos blocos: reuso e hardware × software', sm.blocos)}
        ${secao('Desenvolvimento dos blocos (Nilsson e Riedel; Nise)', sm.desenvolvimento || '')}
        ${secao('Concepção', concepcao)}
        ${secao('Plano de testes (Modelo V)', sm.testes)}
        ${secao('Análises e TRL', analises)}
        ${secao('Referências', refsSimpl)}
    </div></div>`;
    }
    return `<div class="rel"><div class="pagina">${capa}</div><div class="pagina">
        ${secao('Escopo do problema', escopo)}
        ${secao('Função global', funcaoGlobal)}
        ${secao('Estrutura funcional', estrutura)}
        ${secao('Princípios de solução', principios)}
        ${secao('Matriz morfológica', matriz)}
        ${secao('Seleção da concepção', selecao)}
        ${secao('Concepção selecionada', concepcao)}
        ${secao('Análises e TRL', analises)}
        ${secao('Referências', referencias)}
    </div></div>`;
}

const ESTADOS_VIAB_REL = { viavel: 'Viável', condicional: 'Condicionalmente viável', nao: 'Não viável' };

/** Documento HTML completo (para o ZIP ou para baixar). */
function documentoRelatorio(p, imgSrc, recurso, tipo = 'conceitual') {
    return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Relatório de projeto ${tipo === 'preliminar' ? 'preliminar' : 'conceitual'} — ${esc(p.projeto.nome || 'projeto')}</title>
<style>body{margin:0;background:#e9efed}${RELATORIO_CSS}</style></head><body>
${corpoRelatorio(p, { imgSrc, recurso: recurso || (n => pastaPc() + 'img/' + n), tipo })}
</body></html>`;
}

// ==== js/exemplo.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * EXEMPLO: roda de bicicleta urbana — continuação do exemplo do Sistema QFD. Todas as etapas preenchidas,
 * com duas estruturas alternativas, princípios com imagens, quatro concepções e a seleção completa.
 */

'use strict';

/** Trecho do backup do QFD do exemplo (o mesmo que o Sistema QFD exporta). */
const EXEMPLO_QFD = {"projeto":{"nome":"Roda de bicicleta urbana (exemplo)","cliente":"Ciclistas urbanos","instituicao":"Projeto de exemplo do tutorial","equipe":["Equipe de projeto — exemplo"]},"requisitosCliente":[{"id":"aedd7b76-292b-46c6-9b15-f51f3bbb0d87","descricao":"Ser leve","classificacao":"","peso":0.14285714285714285},{"id":"7e2969d9-ec25-4f85-b2b0-718e73789bd0","descricao":"Ser resistente a buracos e meio-fio","classificacao":"","peso":0.5714285714285714},{"id":"f92e953d-6f94-4da3-9a35-e16e0c29a6a7","descricao":"Ter baixo custo","classificacao":"","peso":0.25},{"id":"da723f2f-7b59-451a-b44c-1a74cce38a9e","descricao":"Ter manutenção fácil","classificacao":"","peso":0},{"id":"5198cffc-f47c-4863-b201-2abb3ed1e520","descricao":"Ter rodagem suave e silenciosa","classificacao":"","peso":0.03571428571428571},{"id":"84d6ddd6-0be2-4c97-accc-39c5bd1bacd7","descricao":"Transmitir o movimento dos pedais ao solo","classificacao":"funcao","peso":0}],"requisitosProjeto":[{"id":"efaef15e-506c-4b70-ae7e-bb42a5c9d34b","descricao":"Massa da roda (g)","classificacao":"","sentidoMelhoria":"down","dificuldadeTecnica":3,"importanciaAbsoluta":73,"pesoRelativo":0.17761557177615572,"observacao":"Roda completa, com aro, raios, cubo e fita, sem pneu."},{"id":"19b7beec-d522-4e3a-8a7b-74d08523f248","descricao":"Carga radial suportada (N)","classificacao":"","sentidoMelhoria":"up","dificuldadeTecnica":4,"importanciaAbsoluta":148,"pesoRelativo":0.36009732360097324,"observacao":"Carga sem deformação permanente do aro."},{"id":"34b94b38-b261-41dc-9a4a-f9dc8fb9336e","descricao":"Custo de fabricação (R$)","classificacao":"","sentidoMelhoria":"down","dificuldadeTecnica":2,"importanciaAbsoluta":63,"pesoRelativo":0.15328467153284672,"observacao":""},{"id":"fe615369-be28-4942-bb34-7da791abf416","descricao":"Número de raios (un)","classificacao":"","sentidoMelhoria":"none","dificuldadeTecnica":1,"importanciaAbsoluta":70,"pesoRelativo":0.170316301703163,"observacao":""},{"id":"82c2df14-d0d6-4c03-b36d-1bba0bd086d5","descricao":"Tempo de troca da câmara (min)","classificacao":"","sentidoMelhoria":"down","dificuldadeTecnica":2,"importanciaAbsoluta":0,"pesoRelativo":0,"observacao":""},{"id":"ebc1a46b-1b63-463f-aacb-cb896474938e","descricao":"Desvio lateral do aro (mm)","classificacao":"","sentidoMelhoria":"down","dificuldadeTecnica":4,"importanciaAbsoluta":57,"pesoRelativo":0.1386861313868613,"observacao":"Empeno medido girando a roda no cavalete."}],"especificacoesProjeto":[{"requisitoProjetoId":"efaef15e-506c-4b70-ae7e-bb42a5c9d34b","unidadeMedida":"g","tipoMeta":"<=","valorMeta":1800,"valorMax":null,"tolerancia":null,"metaTexto":"","aspectosIndesejaveis":"RP2: Carga radial suportada (N) (correlação --)","formaAvaliacao":"Pesagem em balança","valorUnitario":null,"observacao":""},{"requisitoProjetoId":"19b7beec-d522-4e3a-8a7b-74d08523f248","unidadeMedida":"N","tipoMeta":">=","valorMeta":1500,"valorMax":null,"tolerancia":null,"metaTexto":"","aspectosIndesejaveis":"RP1: Massa da roda (g) (correlação --)","formaAvaliacao":"Simulação em bancada de teste","valorUnitario":null,"observacao":""},{"requisitoProjetoId":"34b94b38-b261-41dc-9a4a-f9dc8fb9336e","unidadeMedida":"R$","tipoMeta":"<=","valorMeta":180,"valorMax":null,"tolerancia":null,"metaTexto":"","aspectosIndesejaveis":"","formaAvaliacao":"Soma dos valores gastos com material, processos e mão de obra","valorUnitario":null,"observacao":""},{"requisitoProjetoId":"fe615369-be28-4942-bb34-7da791abf416","unidadeMedida":"un","tipoMeta":"=","valorMeta":32,"valorMax":null,"tolerancia":0,"metaTexto":"","aspectosIndesejaveis":"","formaAvaliacao":"Contagem em laboratório","valorUnitario":null,"observacao":""},{"requisitoProjetoId":"82c2df14-d0d6-4c03-b36d-1bba0bd086d5","unidadeMedida":"min","tipoMeta":"<=","valorMeta":5,"valorMax":null,"tolerancia":null,"metaTexto":"","aspectosIndesejaveis":"","formaAvaliacao":"Cronometragem em laboratório","valorUnitario":null,"observacao":""},{"requisitoProjetoId":"ebc1a46b-1b63-463f-aacb-cb896474938e","unidadeMedida":"mm","tipoMeta":"<=","valorMeta":0.5,"valorMax":null,"tolerancia":null,"metaTexto":"","aspectosIndesejaveis":"","formaAvaliacao":"Medição com relógio comparador","valorUnitario":null,"observacao":"Medido a 10 mm da borda do aro."}],"avaliacaoCompetitiva":{"produtos":[{"id":"nosso","nome":"Nosso produto","tipo":"nosso"},{"id":"00611ef9-079d-47fa-8d7c-2bc306847166","nome":"Roda de aço aro 26","tipo":"concorrente"},{"id":"6a349fd9-e3e4-4870-8411-f5c81a2e446d","nome":"Roda de alumínio parede dupla","tipo":"concorrente"}],"notasCliente":[{"requisitoClienteId":"aedd7b76-292b-46c6-9b15-f51f3bbb0d87","produtoId":"nosso","nota":3},{"requisitoClienteId":"7e2969d9-ec25-4f85-b2b0-718e73789bd0","produtoId":"nosso","nota":3},{"requisitoClienteId":"f92e953d-6f94-4da3-9a35-e16e0c29a6a7","produtoId":"nosso","nota":4},{"requisitoClienteId":"da723f2f-7b59-451a-b44c-1a74cce38a9e","produtoId":"nosso","nota":3},{"requisitoClienteId":"5198cffc-f47c-4863-b201-2abb3ed1e520","produtoId":"nosso","nota":3},{"requisitoClienteId":"aedd7b76-292b-46c6-9b15-f51f3bbb0d87","produtoId":"00611ef9-079d-47fa-8d7c-2bc306847166","nota":2},{"requisitoClienteId":"7e2969d9-ec25-4f85-b2b0-718e73789bd0","produtoId":"00611ef9-079d-47fa-8d7c-2bc306847166","nota":4},{"requisitoClienteId":"f92e953d-6f94-4da3-9a35-e16e0c29a6a7","produtoId":"00611ef9-079d-47fa-8d7c-2bc306847166","nota":5},{"requisitoClienteId":"da723f2f-7b59-451a-b44c-1a74cce38a9e","produtoId":"00611ef9-079d-47fa-8d7c-2bc306847166","nota":3},{"requisitoClienteId":"5198cffc-f47c-4863-b201-2abb3ed1e520","produtoId":"00611ef9-079d-47fa-8d7c-2bc306847166","nota":2},{"requisitoClienteId":"aedd7b76-292b-46c6-9b15-f51f3bbb0d87","produtoId":"6a349fd9-e3e4-4870-8411-f5c81a2e446d","nota":5},{"requisitoClienteId":"7e2969d9-ec25-4f85-b2b0-718e73789bd0","produtoId":"6a349fd9-e3e4-4870-8411-f5c81a2e446d","nota":3},{"requisitoClienteId":"f92e953d-6f94-4da3-9a35-e16e0c29a6a7","produtoId":"6a349fd9-e3e4-4870-8411-f5c81a2e446d","nota":2},{"requisitoClienteId":"da723f2f-7b59-451a-b44c-1a74cce38a9e","produtoId":"6a349fd9-e3e4-4870-8411-f5c81a2e446d","nota":4},{"requisitoClienteId":"5198cffc-f47c-4863-b201-2abb3ed1e520","produtoId":"6a349fd9-e3e4-4870-8411-f5c81a2e446d","nota":4}],"valoresTecnicos":[{"requisitoProjetoId":"efaef15e-506c-4b70-ae7e-bb42a5c9d34b","produtoId":"nosso","valor":"1950"},{"requisitoProjetoId":"19b7beec-d522-4e3a-8a7b-74d08523f248","produtoId":"nosso","valor":"1400"},{"requisitoProjetoId":"34b94b38-b261-41dc-9a4a-f9dc8fb9336e","produtoId":"nosso","valor":"170"},{"requisitoProjetoId":"fe615369-be28-4942-bb34-7da791abf416","produtoId":"nosso","valor":"32"},{"requisitoProjetoId":"82c2df14-d0d6-4c03-b36d-1bba0bd086d5","produtoId":"nosso","valor":"6"},{"requisitoProjetoId":"ebc1a46b-1b63-463f-aacb-cb896474938e","produtoId":"nosso","valor":"0,6"},{"requisitoProjetoId":"efaef15e-506c-4b70-ae7e-bb42a5c9d34b","produtoId":"00611ef9-079d-47fa-8d7c-2bc306847166","valor":"2600"},{"requisitoProjetoId":"19b7beec-d522-4e3a-8a7b-74d08523f248","produtoId":"00611ef9-079d-47fa-8d7c-2bc306847166","valor":"1800"},{"requisitoProjetoId":"34b94b38-b261-41dc-9a4a-f9dc8fb9336e","produtoId":"00611ef9-079d-47fa-8d7c-2bc306847166","valor":"90"},{"requisitoProjetoId":"fe615369-be28-4942-bb34-7da791abf416","produtoId":"00611ef9-079d-47fa-8d7c-2bc306847166","valor":"36"},{"requisitoProjetoId":"82c2df14-d0d6-4c03-b36d-1bba0bd086d5","produtoId":"00611ef9-079d-47fa-8d7c-2bc306847166","valor":"8"},{"requisitoProjetoId":"ebc1a46b-1b63-463f-aacb-cb896474938e","produtoId":"00611ef9-079d-47fa-8d7c-2bc306847166","valor":"1,2"},{"requisitoProjetoId":"efaef15e-506c-4b70-ae7e-bb42a5c9d34b","produtoId":"6a349fd9-e3e4-4870-8411-f5c81a2e446d","valor":"1700"},{"requisitoProjetoId":"19b7beec-d522-4e3a-8a7b-74d08523f248","produtoId":"6a349fd9-e3e4-4870-8411-f5c81a2e446d","valor":"1300"},{"requisitoProjetoId":"34b94b38-b261-41dc-9a4a-f9dc8fb9336e","produtoId":"6a349fd9-e3e4-4870-8411-f5c81a2e446d","valor":"260"},{"requisitoProjetoId":"fe615369-be28-4942-bb34-7da791abf416","produtoId":"6a349fd9-e3e4-4870-8411-f5c81a2e446d","valor":"28"},{"requisitoProjetoId":"82c2df14-d0d6-4c03-b36d-1bba0bd086d5","produtoId":"6a349fd9-e3e4-4870-8411-f5c81a2e446d","valor":"4"},{"requisitoProjetoId":"ebc1a46b-1b63-463f-aacb-cb896474938e","produtoId":"6a349fd9-e3e4-4870-8411-f5c81a2e446d","valor":"0,3"}]},"referencias":[{"id":"71429f0c-d75b-4ee1-aaf6-72dd54f789d6","tipo":"norma","identificacao":"ISO 4210-7","titulo":"Bicicletas — requisitos de segurança — métodos de ensaio de rodas e aros","resumo":"Define os ensaios de resistência de rodas e aros; base para a meta de carga radial e para o desvio lateral.","link":"","requisitos":[{"tipo":"cliente","id":"7e2969d9-ec25-4f85-b2b0-718e73789bd0"},{"tipo":"projeto","id":"19b7beec-d522-4e3a-8a7b-74d08523f248"},{"tipo":"projeto","id":"ebc1a46b-1b63-463f-aacb-cb896474938e"}]},{"id":"65d42ab7-3332-451d-a554-6c31aa14f15e","tipo":"produto","identificacao":"","titulo":"Roda de alumínio parede dupla (concorrente)","resumo":"Mais leve e com menor empeno, porém mais cara; referência para massa e desvio lateral.","link":"","requisitos":[{"tipo":"projeto","id":"efaef15e-506c-4b70-ae7e-bb42a5c9d34b"},{"tipo":"projeto","id":"ebc1a46b-1b63-463f-aacb-cb896474938e"}]}],"cadernoIdeias":{"ideias":[{"id":"2bd4abc3-0753-4699-a245-1e18ddf3c81c","titulo":"Aro de alumínio com parede dupla","descricao":"Reduz a massa mantendo a rigidez; avaliar o custo no projeto conceitual.","status":"promissora","requisitos":[{"tipo":"projeto","id":"efaef15e-506c-4b70-ae7e-bb42a5c9d34b"},{"tipo":"projeto","id":"19b7beec-d522-4e3a-8a7b-74d08523f248"}]},{"id":"c311c04e-2004-4af2-8af7-1b470bfcba99","titulo":"Câmara com válvula de engate rápido","descricao":"","status":"nova","requisitos":[{"tipo":"cliente","id":"da723f2f-7b59-451a-b44c-1a74cce38a9e"}]}]},"fechamento":{"abstracao":["Requisitos de cliente: ser leve, resistente, de baixo custo, de manutenção fácil e de rodagem suave.\nRetirada a preferência pela cor do aro.","- Carga radial suportada (≥ 1500 N)\n- Massa da roda (≤ 1800 g)\n- Número de raios (= 32 un)\n- Custo de fabricação (≤ R$ 180)","- Carga radial suportada o maior possível\n- Massa da roda o menor possível\n- Número de raios adequado\n- Custo de fabricação o menor possível","- Suportar cargas elevadas\n- Ter massa reduzida","Sustentar e rolar a bicicleta, suportando cargas elevadas com massa reduzida."],"formulacoes":[{"id":"469b14d0-87a0-418e-9d1e-6aea1b61763c","texto":"Fazer uma roda de alumínio com 32 raios"},{"id":"44a6799c-0cba-48bb-9262-9b5a3b5fc066","texto":"Fazer uma roda leve e resistente"},{"id":"7631eb65-1793-4dff-97cb-d9e882aeac94","texto":"Sustentar e rolar a bicicleta com segurança"}],"formulacaoEscolhida":"7631eb65-1793-4dff-97cb-d9e882aeac94","funcaoGlobal":{"nome":"Sustentar e rolar a bicicleta","entradas":{"energia":["Torque dos pedais"],"material":["Peso do ciclista e da bicicleta"],"sinal":["Comando de freio"]},"saidas":{"energia":["Movimento de rolagem","Calor por atrito"],"material":["Carga transmitida ao solo"],"sinal":["Ruído de rolagem"]}}},"metadata":{"created":"2026-10-27T03:36:45.057Z","lastModified":"2026-10-27T03:36:45.090Z","schemaVersion":11}};

/** Desenhos simples (SVG) para mostrar o uso de fotos/esboços nos princípios e na concepção. */
const EXEMPLO_DESENHOS = {
    raios: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160"><rect width="200" height="160" fill="#fff"/><circle cx="100" cy="80" r="66" fill="none" stroke="#333" stroke-width="7"/><circle cx="100" cy="80" r="58" fill="none" stroke="#777" stroke-width="2"/>${Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8; return `<line x1="${100 + 6 * Math.cos(a + 0.3)}" y1="${80 + 6 * Math.sin(a + 0.3)}" x2="${100 + 57 * Math.cos(a)}" y2="${80 + 57 * Math.sin(a)}" stroke="#555" stroke-width="1.2"/>`; }).join('')}<circle cx="100" cy="80" r="8" fill="#409580"/></svg>`,
    disco: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160"><rect width="200" height="160" fill="#fff"/><circle cx="100" cy="80" r="66" fill="#d9dfde" stroke="#333" stroke-width="7"/><circle cx="100" cy="80" r="40" fill="none" stroke="#b9c3c1" stroke-width="2"/><circle cx="100" cy="80" r="9" fill="#409580"/></svg>`,
    bracos: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160"><rect width="200" height="160" fill="#fff"/><circle cx="100" cy="80" r="66" fill="none" stroke="#333" stroke-width="9"/>${[0, 120, 240].map(g => `<path d="M100 80 L${100 + 60 * Math.cos((g - 90) * Math.PI / 180) - 7} ${80 + 60 * Math.sin((g - 90) * Math.PI / 180)} L${100 + 60 * Math.cos((g - 90) * Math.PI / 180) + 7} ${80 + 60 * Math.sin((g - 90) * Math.PI / 180)} Z" fill="#1d2b2b"/>`).join('')}<circle cx="100" cy="80" r="10" fill="#409580"/></svg>`,
    freioDisco: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160"><rect width="200" height="160" fill="#fff"/><circle cx="90" cy="85" r="55" fill="#c9d1d0" stroke="#555" stroke-width="3"/><circle cx="90" cy="85" r="20" fill="#fff" stroke="#555" stroke-width="3"/>${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `<circle cx="${90 + 38 * Math.cos(a)}" cy="${85 + 38 * Math.sin(a)}" r="4" fill="#fff"/>`; }).join('')}<rect x="120" y="20" width="44" height="40" rx="8" fill="#b5462f"/><text x="142" y="45" font-size="11" text-anchor="middle" fill="#fff" font-family="Arial">pinça</text></svg>`,
    vbrake: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160"><rect width="200" height="160" fill="#fff"/><path d="M30 150 A90 90 0 0 1 170 150" fill="none" stroke="#333" stroke-width="10"/><rect x="58" y="70" width="12" height="40" fill="#b5462f"/><rect x="130" y="70" width="12" height="40" fill="#b5462f"/><path d="M64 70 L80 25 L120 25 L136 70" fill="none" stroke="#555" stroke-width="4"/></svg>`,
    rolamento: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 160"><rect width="200" height="160" fill="#fff"/><circle cx="100" cy="80" r="60" fill="#c9d1d0" stroke="#555" stroke-width="3"/><circle cx="100" cy="80" r="28" fill="#fff" stroke="#555" stroke-width="3"/>${Array.from({ length: 9 }, (_, i) => { const a = i * 2 * Math.PI / 9; return `<circle cx="${100 + 44 * Math.cos(a)}" cy="${80 + 44 * Math.sin(a)}" r="10" fill="#8a9593" stroke="#333"/>`; }).join('')}</svg>`,
    esboco: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220"><rect width="320" height="220" fill="#fffef6"/><g fill="none" stroke="#2c3e50" stroke-width="2" stroke-linecap="round"><circle cx="160" cy="110" r="88"/><circle cx="160" cy="110" r="78"/><circle cx="160" cy="110" r="12"/>${Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8; return `<line x1="${160 + 12 * Math.cos(a + 0.4)}" y1="${110 + 12 * Math.sin(a + 0.4)}" x2="${160 + 78 * Math.cos(a)}" y2="${110 + 78 * Math.sin(a)}"/>`; }).join('')}<circle cx="160" cy="110" r="30" stroke="#b5462f"/></g><text x="200" y="30" font-family="Comic Sans MS, cursive" font-size="13" fill="#2c3e50">disco 160 mm</text><text x="12" y="210" font-family="Comic Sans MS, cursive" font-size="13" fill="#2c3e50">32 raios aço · blocagem rápida · pneu 700x38</text></svg>`
};

async function guardarDesenho(chave) {
    const svg = EXEMPLO_DESENHOS[chave];
    const id = uid('img');
    try { await Imagens.gravarBruto(id, new Blob([svg], { type: 'image/svg+xml' }), 'image/svg+xml', chave + '.svg'); return id; }
    catch (e) { return null; }
}

/** Monta o projeto de exemplo completo. */
async function criarExemplo() {
    const p = criarProjetoVazio();
    importarQFD(p, clonar(EXEMPLO_QFD), 'qfd-exemplo-roda-de-bicicleta.json');
    p.projeto.nome = 'Roda de bicicleta urbana (exemplo)';
    p.projeto.responsavel = 'Equipe de projeto — exemplo';
    p.restricoes = [
        { id: uid('rs'), texto: 'Compatível com quadros urbanos aro 700c (espaçamento do cubo de 100 mm na dianteira e 135 mm na traseira)' },
        { id: uid('rs'), texto: 'Atender à ABNT NBR 14714 (bicicletas — requisitos de segurança)' },
        { id: uid('rs'), texto: 'Usar processos de fabricação disponíveis nos fornecedores locais' }
    ];
    p.tipoProjeto = 'mecanico';
    const funcaoDe = { 'Carga radial': 'Transmitir a carga do cubo ao aro', 'Massa': 'Transmitir a carga do cubo ao aro', 'Desvio lateral': 'Permitir a rotação no eixo', 'Tempo de troca': 'Fixar a roda ao quadro', 'Número de raios': 'Transmitir a carga do cubo ao aro' };
    p.especificacoes.forEach(e => {
        const k = Object.keys(funcaoDe).find(x => e.descricao.startsWith(x));
        if (k) e.funcao = funcaoDe[k];
        if (/custo/i.test(e.descricao)) e.ehCusto = true;
    });
    p.diretrizes = { 0: true, 1: true, 2: true, 3: true, 4: true, 5: true };

    // ---------- Estrutura 1: freio na roda ----------
    p.estruturas = [];
    const est = montarEstruturaInicial(p, []);
    est.nome = 'Estrutura 1 — freio na roda';
    est.descricao = 'A roda inclui o freio (disco, tambor ou pista no aro).';
    const g = noGlobal(est);
    const L0 = rot => est.ligacoes.find(l => !l.pai && semAcento(l.rotulo).startsWith(semAcento(rot)));
    const porta = rot => 'porta:' + L0(rot).id;
    const F = (nome, pai = g.id) => { const n = { id: uid('fn'), tipo: 'funcao', nome, pai, x: 0, y: 0, w: 170, h: 70, descricao: '' }; est.nos.push(n); return n; };
    const lig = (de, para, tipo, rotulo, pai = g.id) => est.ligacoes.push({ id: uid('lg'), de, para, tipo, rotulo, pai });
    const f1 = F('Fixar a roda ao quadro'), f6 = F('Receber o torque dos pedais'), f2 = F('Permitir a rotação no eixo'),
        f3 = F('Transmitir a carga do cubo ao aro'), f4 = F('Transmitir a carga ao solo'), f5 = F('Frear a roda');
    lig(porta('Peso'), f1.id, 'material', 'Peso');
    lig(f1.id, f2.id, 'material', 'Carga no eixo');
    lig(f2.id, f3.id, 'material', 'Carga no cubo');
    lig(f3.id, f4.id, 'material', 'Carga no aro');
    lig(f4.id, porta('Carga'), 'material', 'Carga ao solo');
    lig(porta('Torque'), f6.id, 'energia', 'Torque');
    lig(f6.id, f3.id, 'energia', 'Torque no cubo');
    lig(f3.id, f4.id, 'energia', 'Rotação do aro');
    lig(f4.id, porta('Movimento'), 'energia', 'Movimento');
    lig(porta('Comando'), f5.id, 'sinal', 'Comando de freio');
    lig(f5.id, f3.id, 'energia', 'Torque de frenagem');
    lig(f5.id, porta('Calor'), 'energia', 'Calor');
    lig(f4.id, porta('Ruído'), 'sinal', 'Ruído');
    // dentro de "Transmitir a carga ao solo"
    const f41 = F('Amortecer os impactos', f4.id), f42 = F('Contatar o solo', f4.id);
    const P4 = rot => 'porta:' + est.ligacoes.find(l => l.pai === g.id && (l.para === f4.id || l.de === f4.id) && l.rotulo === rot).id;
    lig(P4('Carga no aro'), f41.id, 'material', 'Carga no aro', f4.id);
    lig(f41.id, f42.id, 'material', 'Carga amortecida', f4.id);
    lig(f42.id, P4('Carga ao solo'), 'material', 'Carga ao solo', f4.id);
    lig(P4('Rotação do aro'), f42.id, 'energia', 'Rotação', f4.id);
    lig(f42.id, P4('Movimento'), 'energia', 'Movimento', f4.id);
    lig(f42.id, P4('Ruído'), 'sinal', 'Ruído', f4.id);
    organizarNivel(est, null); organizarNivel(est, g.id); organizarNivel(est, f4.id);
    p.estruturas.push(est);
    p.estruturaEscolhida = est.id;

    // ---------- Estrutura 2: freio fora da fronteira ----------
    const { estrutura: est2, mapa } = duplicarEstrutura(est, 'Estrutura 2 — freio no quadro');
    est2.descricao = 'Alterar as fronteiras do sistema: o freio fica no quadro e age sobre o aro.';
    removerNo(p, est2, mapa[f5.id]);
    ['Comando', 'Calor'].forEach(r => { const l = est2.ligacoes.find(x => !x.pai && semAcento(x.rotulo).startsWith(semAcento(r))); if (l) removerLigacao(est2, l.id); });
    est2.nos = est2.nos.filter(n => n.pai || n.tipo === 'funcao' || est2.ligacoes.some(l => l.de === n.id || l.para === n.id));
    organizarNivel(est2, null);
    p.estruturas.push(est2);

    // seleção da estrutura (Ferreira, 1997)
    const esp = nome => p.especificacoes.find(e => e.descricao.startsWith(nome));
    const dt = (a, b) => [a, b];
    const notas = { 'Massa': dt(5, 10), 'Carga': dt(10, 10), 'Número': dt(10, 5), 'Tempo': dt(10, 5), 'Desvio': dt(10, 5) };
    p.selecaoEstrutura.tecnicos = { [est.id]: {}, [est2.id]: {} };
    Object.entries(notas).forEach(([k, [a, b]]) => { const e = esp(k); if (e) { p.selecaoEstrutura.tecnicos[est.id][e.id] = a; p.selecaoEstrutura.tecnicos[est2.id][e.id] = b; } });
    const custo = esp('Custo');
    p.selecaoEstrutura.custos = [{ id: uid('ec'), descricao: custo.descricao, peso: Math.round(custo.peso * 1000) / 10, especId: custo.id }];
    p.selecaoEstrutura.notasCusto = { [est.id]: { [p.selecaoEstrutura.custos[0].id]: 5 }, [est2.id]: { [p.selecaoEstrutura.custos[0].id]: 5 } };

    // ---------- Princípios de solução ----------
    const imgs = {};
    for (const k of Object.keys(EXEMPLO_DESENHOS)) imgs[k] = await guardarDesenho(k);
    // [nome, descrição, método, imagem, maturidade, concorrentes que usam]
    const PR = (f, lista) => { p.principios[f.id] = lista.map(([nome, descricao, metodo, img, maturidade, conc]) => ({ id: uid('pr'), nome, descricao, metodo, imagem: img ? imgs[img] : null, sugerido: false, origem: 'manual', maturidade: maturidade || 'mercado', concorrentes: conc || [], fonte: '', imagemUrl: '', vantagens: '', desvantagens: '' })); return p.principios[f.id]; };
    const ACO = 'Roda de aço aro 26', ALU = 'Roda de alumínio parede dupla';
    const [qr, , ep] = PR(f1, [
        ['Blocagem rápida (excêntrico)', 'Monta e desmonta sem ferramenta; prática para trocar a câmara.', 'Análise de sistemas técnicos existentes', null, 'mercado', [ALU]],
        ['Eixo com porcas', 'Simples e barato; exige chave e dificulta a troca.', 'Análise de sistemas técnicos existentes', null, 'mercado', [ACO]],
        ['Eixo passante (thru-axle)', 'Rígido e bem alinhado; exige garfo e quadro próprios.', 'Pesquisa bibliográfica']]);
    const [selado, cone, bucha] = PR(f2, [
        ['Rolamento selado (cartucho)', 'Protegido de água e poeira; troca como peça pronta.', 'Catálogo de projeto', 'rolamento', 'mercado', [ALU]],
        ['Rolamento de esferas cone e copo', 'Ajustável e barato; exige regulagem e lubrificação.', 'Análise de sistemas técnicos existentes', null, 'mercado', [ACO]],
        ['Bucha de bronze', 'Muito simples; atrito maior e desgaste.', 'Brainstorming']]);
    const [raios, bracos, disco] = PR(f3, [
        ['Raios de aço tensionados (32)', 'Leve, resistente e consertável; padrão do mercado.', 'Análise de sistemas técnicos existentes', 'raios', 'mercado', [ACO, ALU]],
        ['Braços (3) em compósito', 'Rígido e aerodinâmico; caro e difícil de consertar.', 'Pesquisa bibliográfica', 'bracos', 'adaptar'],
        ['Disco monobloco', 'Sem manutenção de raios; pesado e sensível a vento lateral.', 'Analogia direta', 'disco', 'adaptar']]);
    const [camara, tubeless, macico] = PR(f42, [
        ['Pneu com câmara de ar', 'Barato e fácil de reparar.', 'Análise de sistemas técnicos existentes', null, 'mercado', [ACO, ALU]],
        ['Pneu tubeless com selante', 'Fura menos e roda com pressão menor; montagem mais difícil.', 'Pesquisa bibliográfica'],
        ['Pneu maciço / sem ar', 'Nunca fura; pesado e pouco confortável.', 'Brainstorming', null, 'adaptar']]);
    const [largo, perfil, elast] = PR(f41, [
        ['Pneu largo de baixa pressão', 'O ar do pneu absorve buracos e trepidação.', 'Análise de sistemas técnicos existentes'],
        ['Aro de perfil baixo (flexível)', 'O aro flete um pouco e alivia os impactos.', 'Analogia direta', null, 'adaptar'],
        ['Elastômero no cubo', 'Coxim de borracha entre eixo e cubo.', 'Método 635', null, 'desenvolver']]);
    const [discoF, vb, tambor, contra] = PR(f5, [
        ['Freio a disco mecânico', 'Eficiente na chuva; acionado por cabo.', 'Catálogo de projeto', 'freioDisco'],
        ['Freio na pista do aro (V-brake)', 'Leve e barato; perde eficiência com água e gasta o aro.', 'Análise de sistemas técnicos existentes', 'vbrake', 'mercado', [ACO, ALU]],
        ['Freio a tambor no cubo', 'Fechado e quase sem manutenção; mais pesado.', 'Catálogo de projeto'],
        ['Contra-pedal', 'Freia pedalando para trás; só para a roda traseira.', 'Análise de sistemas técnicos existentes']]);
    const [cassete, rosca, interno] = PR(f6, [
        ['Cubo livre com cassete (freehub)', 'Rolamentos mais afastados no eixo; padrão atual.', 'Análise de sistemas técnicos existentes'],
        ['Roda livre rosqueada', 'Barata; eixo mais sujeito a empenar.', 'Análise de sistemas técnicos existentes', null, 'mercado', [ACO]],
        ['Cubo com marchas internas', 'Marchas protegidas no cubo; mais pesado e caro.', 'Pesquisa bibliográfica'],
        ['Pinhão fixo', 'Simples, sem roda livre; pouco prático na cidade.', 'Brainstorming']]);
    // princípios das funções que só existem na estrutura 2 seguem os da estrutura 1 (mesmo nome)
    est2.nos.filter(n => n.tipo === 'funcao').forEach(n => { const orig = est.nos.find(o => mapa[o.id] === n.id); if (orig && p.principios[orig.id]) p.principios[n.id] = p.principios[orig.id].map(x => Object.assign({}, x, { id: uid('pr'), imagem: null })); });

    // custo estimado de cada princípio (R$ por roda, valores ilustrativos)
    const CUSTO_EX = { 'Blocagem': 15, 'Eixo com porcas': 6, 'Eixo passante': 45, 'Rolamento selado': 20, 'Rolamento de esferas': 10, 'Bucha': 4,
        'Raios de aço': 45, 'Braços': 600, 'Disco monobloco': 220, 'Pneu com câmara': 25, 'Pneu tubeless': 60, 'Pneu maciço': 70,
        'Pneu largo': 5, 'Aro de perfil': 20, 'Elastômero': 25, 'Freio a disco': 40, 'Freio na pista': 20, 'Freio a tambor': 70, 'Contra-pedal': 55,
        'Cubo livre': 28, 'Roda livre': 15, 'Cubo com marchas': 260, 'Pinhão fixo': 12 };
    Object.values(p.principios).flat().forEach(x => {
        const k = Object.keys(CUSTO_EX).find(c => x.nome.startsWith(c));
        if (k) { x.custoValor = CUSTO_EX[k]; x.custo = CUSTO_EX[k] < 20 ? 'baixo' : CUSTO_EX[k] < 100 ? 'medio' : 'alto'; }
    });
    // desdobramento especificação → função (ligações feitas à mão na etapa Análises)
    const fPorNome = n => est.nos.find(x => x.nome === n);
    const ligaEsp = { 'Massa': [f3, f2], 'Carga radial': [f3, f42], 'Número de raios': [f3], 'Desvio lateral': [f2, f3], 'Tempo de troca': [f1, f42] };
    p.especificacoes.forEach(e => { const k = Object.keys(ligaEsp).find(x => e.descricao.startsWith(x)); if (k) e.funcoesIds = ligaEsp[k].map(n => n.id); });
    void fPorNome;
    p.incompatibilidades = [
        { id: uid('ic'), a: macico.id, b: largo.id, nota: 'Pneu maciço não trabalha com pressão de ar.' },
        { id: uid('ic'), a: contra.id, b: cassete.id, nota: 'O contra-pedal exige cubo próprio, sem roda livre de cassete.' },
        { id: uid('ic'), a: tambor.id, b: interno.id, nota: 'Tambor e marchas internas disputam o mesmo cubo.' }
    ];

    // ---------- Concepções ----------
    const V = (nome, cor, descricao, lista) => { const v = { id: uid('vr'), nome, cor, descricao, escolhas: {} }; lista.forEach(([f, x]) => v.escolhas[f.id] = x.id); p.variantes.push(v); return v; };
    const c1 = V('Urbana robusta', '#409580', 'Componentes de mercado com freio a disco', [[f1, qr], [f2, selado], [f3, raios], [f42, camara], [f41, largo], [f5, discoF], [f6, cassete]]);
    const c2 = V('Baixo custo', '#d4a017', 'A mais barata, com peças comuns', [[f1, { id: (p.principios[f1.id][1]).id }], [f2, cone], [f3, raios], [f42, camara], [f41, largo], [f5, vb], [f6, rosca]]);
    const c3 = V('Sem manutenção', '#c0392b', 'Nada para regular ou encher', [[f1, { id: p.principios[f1.id][1].id }], [f2, bucha], [f3, disco], [f42, macico], [f41, elast], [f5, contra], [f6, interno]]);
    const c4 = V('Leve de alto desempenho', '#2f6fb3', 'Compósito e eixo passante', [[f1, ep], [f2, selado], [f3, bracos], [f42, tubeless], [f41, perfil], [f5, discoF], [f6, cassete]]);

    // ---------- Seleção ----------
    const s = p.selecao;
    s.viabilidade = {
        [c1.id]: { estado: 'viavel', razao: 'Todos os componentes existem no mercado.' },
        [c2.id]: { estado: 'viavel', razao: 'Solução tradicional, já fabricada.' },
        [c3.id]: { estado: 'condicional', razao: 'Depende de achar pneu maciço com massa aceitável.' },
        [c4.id]: { estado: 'condicional', razao: 'Braços em compósito exigem molde e cura controlada.' }
    };
    const pt = s.tecnologia.perguntas.map(q => q.id);
    const resp = (ids, vals) => Object.fromEntries(ids.map((id, i) => [id, vals[i]]));
    s.tecnologia.respostas = {
        [c1.id]: resp(pt, ['sim', 'sim', 'sim', 'sim']),
        [c2.id]: resp(pt, ['sim', 'sim', 'sim', 'sim']),
        [c3.id]: resp(pt, ['sim', 'sim', 'nao', 'sim']),
        [c4.id]: resp(pt, ['nao', 'sim', 'nao', 'nao'])
    };
    const pp = s.passa.perguntas.map(q => q.id);
    const ordemNec = p.necessidades.map(n => n.descricao);
    const R = (mapaResp) => Object.fromEntries(pp.map((id, i) => [id, mapaResp[ordemNec[i]] || 'sim']));
    s.passa.respostas = {
        [c1.id]: R({ 'Ter baixo custo': 'talvez' }),
        [c2.id]: R({ 'Ser leve': 'talvez', 'Ter manutenção fácil': 'talvez' }),
        [c3.id]: R({ 'Ser leve': 'nao', 'Ter rodagem suave e silenciosa': 'nao' }),
        [c4.id]: R({})
    };
    s.avaliacao.referencia = c2.id;
    const cr = Object.fromEntries(s.avaliacao.criterios.map(c => [c.texto, c.id]));
    s.avaliacao.notas = {
        [c1.id]: { [cr['Ser leve']]: 0, [cr['Ser resistente a buracos e meio-fio']]: 1, [cr['Ter baixo custo']]: -1, [cr['Ter manutenção fácil']]: 1, [cr['Ter rodagem suave e silenciosa']]: 1 }
    };

    // Evolução das promissoras e avaliação final pelas especificações (Reis, 2003, etapas 2.6 e 2.7)
    const estimativas = { [c1.id]: ['1,75 kg', 'Ø 622 × 25 mm (aro 700c)', 'Massa somada por componente (aro 520 g, raios 32 × 6 g, cubos 480 g, disco 120 g, pneu/câmara 440 g). Disco e blocagem compatíveis com o quadro.'],
        [c2.id]: ['2,30 kg', 'Ø 622 × 25 mm', 'Aro de aço pesa mais; peças comuns no mercado.'] };
    concepcoesEmEvolucao(p).forEach(v => { const e = estimativas[v.id]; if (e) s.evolucao[v.id] = { massa: e[0], dimensoes: e[1], observacoes: e[2], imagem: null }; });
    s.final.participantes = 'Projetista, mecânico de oficina, ciclista usuário e responsável por compras';
    // notas 1–5 por especificação (Urbana robusta equilibrada; Baixo custo pesada demais: ponto fraco em massa)
    const notasFinais = { [c1.id]: [5, 4, 5, 3, 4, 3], [c2.id]: [4, 2, 4, 5, 3, 3] };
    const ordemEsp = [/Carga/, /Massa/, /raios/, /Custo/, /Desvio/, /troca/];
    concepcoesEmEvolucao(p).forEach(v => { const nn = notasFinais[v.id]; if (!nn) return; s.final.notas[v.id] = {};
        p.especificacoes.forEach(e => { const k = ordemEsp.findIndex(r => r.test(e.descricao)); if (k >= 0) s.final.notas[v.id][e.id] = nn[k]; }); });
    sugerirNotasFinais(p); // completa o que faltar

    // ---------- Concepção ----------
    p.concepcao.varianteId = c1.id;
    p.concepcao.descricao = rascunhoDescricaoExemplo(p, est, c1) + '\n\nO freio a disco mantém a eficiência na chuva e não desgasta o aro; os raios de aço tensionados dão resistência a buracos e meio-fio com massa baixa e conserto fácil.';
    p.concepcao.imagens = imgs.esboco ? [{ id: imgs.esboco, legenda: 'Esboço da concepção: 32 raios, disco de 160 mm, blocagem rápida' }] : [];
    p.concepcao.complementos = [{ id: uid('cp'), principioId: tubeless.id, nota: 'Oferecer aro compatível com tubeless como opcional, para reduzir furos.' }];
    p.concepcao.proximosPassos = PROXIMOS_PASSOS_PADRAO_EX;
    // FMEA da concepção: modos de falha sugeridos e ação nos críticos
    sugerirFMEA(p);
    p.fmea.forEach(l => { if (fmeaCritico(l)) l.acao = /Fratura|frenagem/i.test(l.modo) ? 'Ensaio no protótipo (ISO 4210-7) e revisão do dimensionamento' : 'Torque de aperto no manual e inspeção na revisão'; });
    // ---------- Projeto preliminar (início): pré-preenchido a partir da concepção, com algumas respostas ----------
    if (typeof preencherPreliminar === 'function') {
        preencherPreliminar(p);
        const pl = p.preliminar;
        pl.envelope = { c: '640', l: '120', a: '640', obs: 'Roda 700c dentro do garfo de 100 mm e da folga do quadro' };
        const param = { 'cubo': 'Cubo 32 furos, eixo passante 12 × 100 mm', 'raio': '32 raios de aço inox 2,0 mm, cruzamento 3', 'disco': 'Rotor de 160 mm, 6 parafusos', 'aro': 'Aro 622 × 25 mm, parede dupla' };
        pl.portadores.filter(x => x.papel !== 'auxiliar').forEach(x => { const k = Object.keys(param).find(k => semAcento(x.nome).includes(k)); if (k) x.parametro = param[k]; });
        pl.leiauteEscolhido = pl.leiautes[0].id;
        pl.leiautes[1].nome = 'Leiaute B — cubo com freio integrado'; pl.leiautes[1].dimensoes = 'Ø 622 × 25 mm'; pl.leiautes[1].massa = '1,95 kg'; pl.leiautes[1].custo = 210;
        ['clareza', 'simplicidade', 'seguranca', 'montagem', 'padronizacao', 'manutencao'].forEach(k => { pl.diretrizes[k] = { r: 'sim', acao: '' }; });
        pl.diretrizes.corrosao = { r: 'nao', acao: 'Raios em inox e aro anodizado' };
        pl.verificacao.funcao = { r: 'sim', acao: '' };
        pl.prototipo.ciclo[0].situacao = 'feito'; pl.prototipo.ciclo[0].notas = 'Roda montada com peças de mercado';
    }
    return normalizarProjeto(p);
}

const PROXIMOS_PASSOS_PADRAO_EX = '- Dimensionar aro, raios e cubo para a carga radial de 1500 N\n- Escolher o rotor (160 mm) e a pinça mecânica\n- Desenho de conjunto da roda com o cubo de 100 mm\n- Verificar a massa total (meta ≤ 1800 g) e o custo (≤ R$ 180)\n- Montar protótipo e ensaiar o desvio lateral do aro';

function rascunhoDescricaoExemplo(p, est, v) {
    const partes = funcoesFolha(est).filter(f => v.escolhas[f.id]).map(f => `${f.nome.charAt(0).toLowerCase() + f.nome.slice(1)}: ${(acharPrincipio(p, v.escolhas[f.id]) || {}).nome}`);
    return `A concepção "${v.nome}" sustenta e rola a bicicleta com: ${partes.join('; ')}.`;
}

// ==== js/app.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * APLICAÇÃO: casca (menu de etapas, rotas, salvar automático), ligação dos campos aos dados, arquivo do
 * projeto (ZIP, abrir, importar do QFD, exemplo) e página inicial. As páginas das etapas estão em etapas.js.
 */

'use strict';

const App = {
    pagina: 'inicio',
    editor: null,
    salvoEm: null,
    _timer: null
};

// ============================================================================
// UTILIDADES DE INTERFACE
// ============================================================================

function $(s, r = document) { return r.querySelector(s); }
function $$(s, r = document) { return [...r.querySelectorAll(s)]; }

function avisar(msg, tipo = 'ok', ms = 3500) {
    const a = $('#aviso');
    a.textContent = msg;
    a.className = 'aviso-flutuante visivel ' + tipo;
    clearTimeout(avisar._t);
    avisar._t = setTimeout(() => a.classList.remove('visivel'), ms);
}

function baixarArquivo(blob, nome) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = nome;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function escolherArquivo(input) {
    return new Promise(ok => {
        const el = typeof input === 'string' ? $(input) : input;
        el.value = '';
        el.onchange = () => ok(el.files && el.files[0] ? el.files[0] : null);
        el.click();
    });
}

/** Preenche os <img data-img="id"> com as fotos guardadas no navegador. */
async function hidratarImagens(raiz = document) {
    for (const img of $$('img[data-img]', raiz)) {
        const u = await Imagens.url(img.dataset.img);
        if (u) img.src = u; else img.replaceWith(Object.assign(document.createElement('span'), { className: 'img-faltando', textContent: 'imagem não encontrada' }));
    }
}

/** Deixa o resultado pronto para o Gestão de Projetos abrir no mesmo navegador (sem baixar arquivo). */
function publicarParaGestao() {
    try {
        const p = PC.raiz;
        // projeto salvo só na nuvem: nada dele fica neste computador (o Gestão usa o arquivo baixado)
        if (typeof modoArmazenamento === 'function' && modoArmazenamento() === 'nuvem') { localStorage.removeItem('pc_para_gestao'); return; }
        if (!p.estruturas.length || typeof exportarParaGestao !== 'function') return;
        localStorage.setItem('pc_para_gestao', JSON.stringify(exportarParaGestao(p)));
    } catch (e) { /* sem espaço: o arquivo para o Gestão continua disponível para baixar */ }
}

/** Cartão "Usar o QFD deste navegador" (quando o Sistema QFD foi usado neste navegador). */
function htmlQFDNavegador(p) {
    const q = lerQFDDoNavegador();
    if (!q) return '';
    const jaUsado = p.origemQFD && p.origemQFD.navegador && q.modificado && q.modificado <= (p.origemQFD.qfdModificado || '');
    if (jaUsado) return '';
    const quando = q.modificado ? new Date(q.modificado).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
    return `<section class="card qfd-navegador">
        <div class="card-topo"><h2>📥 Há um QFD neste navegador</h2>
            <button type="button" class="btn btn-primary" data-acao="qfd-navegador">Usar este QFD</button></div>
        <p class="nota">Projeto <b>${esc(q.nome)}</b>${quando ? `, alterado em ${quando}` : ''}. Não precisa baixar nem escolher arquivo: tudo do QFD entra e as etapas são pré-preenchidas.${p.origemQFD ? ' O que você já fez aqui é mantido.' : ''}</p>
    </section>`;
}

function projetoTemConteudo(p) {
    return !!(p.projeto.nome || p.especificacoes.length || p.estruturas.length || p.variantes.length);
}

// ============================================================================
// SALVAR (automático, a cada alteração)
// ============================================================================

function salvar(adiado = false) {
    clearTimeout(App._timer);
    const faz = () => {
        try { PC.salvar(); App.salvoEm = new Date(); atualizarCasca(); publicarParaGestao(); }
        catch (e) { avisar(e.message, 'erro', 8000); }
    };
    if (adiado) App._timer = setTimeout(faz, 350); else faz();
}

// ============================================================================
// LIGAÇÃO CAMPO ↔ DADOS: data-campo="projeto.nome" | "especificacoes#ID.meta" | "selecao.viabilidade.ID.razao"
// ============================================================================

function alvoCaminho(obj, caminho, criar = true) {
    const segs = caminho.split('.');
    for (let i = 0; i < segs.length - 1; i++) {
        const s = segs[i];
        if (s.includes('#')) {
            const [arr, id] = s.split('#');
            obj = (obj[arr] || []).find(x => x.id === id);
        } else if (/^\d+$/.test(s) && Array.isArray(obj)) obj = obj[+s];
        else {
            if (obj[s] === undefined || obj[s] === null) { if (!criar) return null; obj[s] = {}; }
            obj = obj[s];
        }
        if (!obj) return null;
    }
    return { obj, chave: segs[segs.length - 1] };
}
function valorDoCampo(el) {
    const t = el.dataset.tipo;
    if (el.type === 'checkbox') return el.checked;
    if (t === 'num') { if (String(el.value).trim() === '') return null; const v = parseFloat(String(el.value).replace(',', '.')); return isFinite(v) ? v : null; }
    if (t === 'linhas') return el.value.split('\n').map(s => s.trim()).filter(Boolean);
    if (t === 'nulo') return el.value === '' ? null : el.value;
    if (t === 'pct') { const v = parseFloat(String(el.value).replace(',', '.')); return isFinite(v) ? v / 100 : 0; }
    return el.value;
}
function aoEditarCampo(e) {
    const el = e.target;
    if (!el.dataset || !el.dataset.campo || el.closest('.dg-painel')) return;
    const alvo = alvoCaminho(PC.p, el.dataset.campo);
    if (!alvo) return;
    alvo.obj[alvo.chave] = valorDoCampo(el);
    const final = e.type === 'change';
    if (final && el.dataset.rerender !== undefined) { salvar(); renderPagina(true); return; }
    salvar(!final);
    if (el.dataset.campo === 'projeto.nome') atualizarCasca();
}

// ============================================================================
// CASCA: menu de etapas, topo, navegação anterior/próxima
// ============================================================================

const PAGINAS = {};   // preenchido em etapas.js: { id: { titulo, sub, render(p) → html, depois(raiz, p) } }

function atualizarCasca() {
    const p = PC.p;
    const st = statusEtapas(p);
    const prox = proximaEtapa(p, st);
    $('#topbar-projeto-nome').textContent = p.projeto.nome || 'Projeto sem nome';
    $('#sidebar-nav').innerHTML =
        `<a href="#/inicio" class="sidebar-link ${App.pagina === 'inicio' ? 'ativo' : ''}"><span class="sidebar-num">⌂</span><span>Início</span></a>
         <span class="sidebar-grupo">Etapas${p.fluxo === 'simplificado' ? ' <small>(fluxo simplificado)</small>' : ''}</span>` +
        etapasConceitual(p).map(linkEtapa).join('') +
        (typeof ETAPAS_PRELIM !== 'undefined' ? `<span class="sidebar-grupo">Projeto preliminar${p.concepcao.varianteId ? '' : ' <small>(após a concepção)</small>'}</span>` + ETAPAS_PRELIM.map(linkEtapa).join('') : '');
    function linkEtapa([id, num, nome]) {
        const s = st[id];
        const cls = ['sidebar-link', App.pagina === id ? 'ativo' : '', 'etapa-' + s.estado, prox.id === id && s.estado !== 'feito' ? 'etapa-proxima' : '', id.startsWith('p-') ? 'etapa-prelim' : ''].join(' ');
        return `<a href="#/${id}" class="${cls}" title="${escAttr(s.resumo)}"><span class="sidebar-num">${s.estado === 'feito' ? '✓' : num}</span><span>${esc(nome)}</span></a>`;
    }
    const ativo = document.querySelector('#sidebar-nav .ativo');
    if (ativo && ativo.scrollIntoView) ativo.scrollIntoView({ block: 'nearest' });
    const hora = App.salvoEm ? App.salvoEm.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '';
    $('#sidebar-estado').innerHTML = `${p.projeto.nome ? esc(p.projeto.nome) : 'Projeto sem nome'}<span>${hora ? 'salvo no navegador às ' + hora : 'guardado neste navegador'}</span>`;
    // navegação no fim da página
    const TODAS = todasEtapas();
    const i = TODAS.findIndex(([id]) => id === App.pagina);
    const nav = $('#etapa-nav');
    if (i < 0) { nav.innerHTML = ''; return; }
    const ant = i > 0 ? TODAS[i - 1] : null, pos = TODAS[i + 1];
    nav.innerHTML =
        (ant ? `<a class="btn btn-secondary" href="#/${ant[0]}"><small>← Voltar</small>${ant[1]}. ${esc(ant[2])}</a>` : `<a class="btn btn-secondary" href="#/inicio"><small>← Voltar</small>Início</a>`) +
        (pos ? `<a class="btn btn-primary etapa-nav-proxima" href="#/${pos[0]}"><small>Próxima etapa →</small>${pos[1]}. ${esc(pos[2])}</a>` : '');
    const conc = $('#etapa-conclusao');
    if (conc) conc.innerHTML = htmlConclusao(App.pagina, st);
}

function htmlConclusao(id, st) {
    if (id === 'relatorio' || !st[id]) return '';
    const marcada = PC.p.etapasConcluidas.includes(id);
    if (st[id].estado === 'feito' && !marcada) return '<span class="etapa-selo-ok">✓ Etapa concluída</span>';
    if (marcada) return `<span class="etapa-selo-ok">✓ Marcada como concluída</span> <button type="button" class="btn btn-secondary btn-sm" data-acao="desmarcar-etapa" data-id="${id}">Desfazer</button>`;
    return `<button type="button" class="btn btn-secondary btn-sm btn-concluir" data-acao="marcar-etapa" data-id="${id}">✓ Marcar etapa como concluída</button>
            <span class="etapa-conclusao-dica">Use quando esta etapa não precisar ser preenchida por completo.</span>`;
}

function rota() {
    const h = (location.hash || '').replace(/^#\/?/, '').split('?')[0];
    return PAGINAS[h] ? h : 'inicio';
}

function renderPagina(manterRolagem = false) {
    const y = window.scrollY;
    const id = rota();
    const mudouPagina = id !== App.pagina;
    App.pagina = id;
    if (App.editor) { App.editor.destruir(); App.editor = null; }
    const pg = PAGINAS[id];
    const p = PC.p;
    const raiz = $('#app');
    const num = (todasEtapas().find(e => e[0] === id) || [])[1];
    const tit = (p.fluxo === 'simplificado' && typeof TITULOS_SIMPL !== 'undefined' && TITULOS_SIMPL[id]) || [pg.titulo, pg.sub];
    raiz.innerHTML = `<div class="container">
        <header class="page-titulo">
            <h1>${num ? `<span class="titulo-num">${num}</span>` : ''}${esc(tit[0])}</h1>
            ${tit[1] ? `<p>${tit[1]}</p>` : ''}
            <div class="etapa-conclusao" id="etapa-conclusao"></div>
        </header>
        ${pg.render(p)}
    </div>`;
    document.body.dataset.pagina = id;
    atualizarCasca();
    if (pg.depois) pg.depois(raiz, p);
    hidratarImagens(raiz);
    if (id === 'inicio' && typeof iniciarTour === 'function') setTimeout(() => { if (App.pagina === 'inicio' && !document.querySelector('.tour')) iniciarTour(false); }, 600);
    if (manterRolagem && !mudouPagina) window.scrollTo(0, y);
    else { window.scrollTo(0, 0); raiz.focus({ preventScroll: true }); }
    document.body.classList.remove('sidebar-aberta');
    $('.sidebar-toggle').setAttribute('aria-expanded', 'false');
}

// ============================================================================
// AÇÕES GLOBAIS (data-acao)
// ============================================================================

const ACOES = {
    'baixar-zip': () => baixarZip(),
    'abrir': () => abrirProjeto(),
    'importar-qfd': () => importarDoQFD(),
    'exemplo': () => carregarExemplo(),
    'novo': () => novoProjeto(),
    'ir-nuvem': () => { location.hash = '#/inicio'; setTimeout(() => { const c = $('.cartao-nuvem'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 100); },
    'tour': () => { location.hash = '#/inicio'; setTimeout(() => iniciarTour(true), 700); },
    'qfd-navegador': async () => {
        const q = lerQFDDoNavegador();
        if (!q) { avisar('Não achei o QFD neste navegador. Use "Importar do QFD" com o arquivo de backup.', 'erro'); return; }
        if (await importarArquivoQFD({ name: `QFD deste navegador (${q.nome})` }, q.dados)) { PC.raiz.origemQFD.navegador = true; PC.raiz.origemQFD.qfdModificado = q.modificado; salvar(); renderPagina(true); }
    },
    'fechar-menu': () => { document.body.classList.remove('sidebar-aberta'); },
    'marcar-etapa': b => { if (!PC.p.etapasConcluidas.includes(b.dataset.id)) PC.p.etapasConcluidas.push(b.dataset.id); salvar(); },
    'desmarcar-etapa': b => { PC.p.etapasConcluidas = PC.p.etapasConcluidas.filter(x => x !== b.dataset.id); salvar(); },
    'ir': b => { location.hash = '#/' + b.dataset.id; },
    'tipo-projeto': b => { PC.p.tipoProjeto = b.dataset.tipo; salvar(); renderPagina(true); avisar(`Tipo: ${TIPOS_PROJETO[b.dataset.tipo].nome}. As sugestões passam a considerar este tipo.`); },
    'preencher-tudo': () => {
        const feito = preencherTudo(PC.p);
        salvar(); renderPagina(true);
        avisar(feito.length ? `${feito.length} item(ns) preenchido(s). Veja a lista e revise.` : 'Nada vazio para preencher: tudo já tem conteúdo.', 'ok', 6000);
    }
};

document.addEventListener('click', e => {
    const b = e.target.closest('[data-acao]');
    if (!b) return;
    const f = ACOES[b.dataset.acao];
    if (!f) return;
    e.preventDefault();
    Promise.resolve(f(b, e)).catch(er => { console.error(er); avisar(er.message || String(er), 'erro', 8000); });
});
document.addEventListener('input', aoEditarCampo);
document.addEventListener('change', aoEditarCampo);

// ============================================================================
// ARQUIVO DO PROJETO
// ============================================================================

function diagramasDoProjeto(p) {
    const out = [];
    p.estruturas.forEach(est => niveisComConteudo(est).forEach(nv => out.push({ nome: nv.titulo, svg: svgNivelCompleto(est, nv.pai, nv.titulo) })));
    return out;
}

const RECURSOS_RELATORIO = ['logo-inovaagro.png', 'logo-nimeq.png', 'logo-instagri.png', 'relatorio-fundo-capa.png'];

/** Logos e fundo da capa (para o relatório do ZIP). Aberto direto do disco (file://) pode não carregar: aí ficam de fora. */
async function carregarRecursos() {
    const out = {};
    for (const n of RECURSOS_RELATORIO) {
        try { const r = await fetch(pastaPc() + 'img/' + n); if (r.ok) out[n] = await r.blob(); } catch (e) { /* sem o arquivo */ }
    }
    return out;
}
function blobParaDataUrl(b) { return new Promise(ok => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(b); }); }

async function baixarZip() {
    const p = PC.raiz;
    avisar('Montando o ZIP…', 'ok', 2000);
    const blob = await gerarZipDoProjeto(p);
    baixarArquivo(blob, `${nomeSeguro(p.projeto.nome || 'projeto-conceitual')}-${new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)}.zip`);
    avisar('ZIP baixado: dados, fotos, diagramas (SVG) e relatório.');
}

/** Pergunta se o projeto é novo e onde salvar (armazenamento.js); sem ele, a confirmação simples de antes. */
function perguntarTrocaProjeto(tipo) {
    if (typeof perguntarTroca === 'function') return perguntarTroca(tipo);
    if (!projetoTemConteudo(PC.raiz)) return Promise.resolve({ novo: true, nuvem: null });
    if (tipo === 'qfd') return Promise.resolve(confirm('Este QFD é de um projeto novo? OK = projeto novo (campos limpos); Cancelar = atualizar o projeto aberto.') ? { novo: true } : { novo: false });
    return Promise.resolve(confirm('Isto substitui o projeto atual neste navegador. Baixe o ZIP antes se quiser guardá-lo. Continuar?') ? { novo: true } : null);
}
async function depoisDaTrocaProjeto() { if (typeof depoisDaTroca === 'function') await depoisDaTroca(); }

async function abrirProjeto() {
    const arq = await escolherArquivo('#arq-abrir');
    if (!arq) return;
    if (/\.json$/i.test(arq.name)) {
        const t = JSON.parse((await arq.text()).replace(/^﻿/, ''));
        if (ehBackupQFD(t)) return importarArquivoQFD(arq, t);
    }
    const { dados, qfd } = await lerZipOuJson(arq);
    if (qfd) return importarArquivoQFD(arq, dados);
    if (!(await perguntarTrocaProjeto('abrir'))) return;
    // as fotos do projeto anterior saem; as do arquivo entram
    const anteriores = imagensUsadas(PC.raiz);
    const novo = normalizarProjeto(dados);
    const usadas = new Set(imagensUsadas(novo));
    for (const id of anteriores) if (!usadas.has(id)) await Imagens.apagar(id);
    PC.substituir(novo);
    App.salvoEm = new Date();
    location.hash = '#/inicio';
    renderPagina();
    avisar(`Projeto "${novo.projeto.nome || 'sem nome'}" aberto.`);
    await depoisDaTrocaProjeto();
}

async function importarDoQFD() {
    const arq = await escolherArquivo('#arq-qfd');
    if (!arq) return;
    const d = JSON.parse((await arq.text()).replace(/^﻿/, ''));
    return importarArquivoQFD(arq, d);
}

async function importarArquivoQFD(arq, d) {
    if (!ehBackupQFD(d)) throw new Error('Este arquivo não é um backup do Sistema QFD (Backup & Export → Exportar backup).');
    const escolha = await perguntarTrocaProjeto('qfd');
    if (!escolha) return false;
    if (escolha.novo && projetoTemConteudo(PC.raiz)) { // projeto novo: limpa tudo antes de trazer o QFD (nada do anterior passa)
        for (const id of imagensUsadas(PC.raiz)) await Imagens.apagar(id);
        PC.substituir(criarProjetoVazio());
    }
    const r = importarQFD(PC.raiz, d, arq.name);
    const feito = preencherTudo(PC.raiz);   // o que der para montar a partir do QFD já sai pronto (só completa o vazio)
    salvar();
    location.hash = '#/inicio';
    renderPagina();
    avisar(`QFD importado: ${r.especificacoes} especificação(ões), ${r.necessidades} necessidade(s), ${PC.raiz.concorrentes.length} concorrente(s). ${feito.length} item(ns) pré-preenchido(s): revise no Início.`, 'ok', 7000);
    await depoisDaTrocaProjeto();
    return true;
}

async function carregarExemplo() {
    if (!(await perguntarTrocaProjeto('exemplo'))) return;
    for (const id of imagensUsadas(PC.raiz)) await Imagens.apagar(id);
    const p = await criarExemplo();
    PC.substituir(p);
    App.salvoEm = new Date();
    location.hash = '#/inicio';
    renderPagina();
    avisar('Exemplo carregado: roda de bicicleta urbana (continuação do exemplo do QFD).');
    await depoisDaTrocaProjeto();
}

async function novoProjeto() {
    if (!(await perguntarTrocaProjeto('novo'))) return;
    for (const id of imagensUsadas(PC.raiz)) await Imagens.apagar(id);
    PC.substituir(criarProjetoVazio());
    App.salvoEm = new Date();
    location.hash = '#/inicio';
    renderPagina();
    await depoisDaTrocaProjeto();
}

// ============================================================================
// PÁGINA INICIAL
// ============================================================================

PAGINAS.inicio = {
    titulo: 'Projeto Conceitual',
    sub: 'Do fim do QFD à concepção escolhida: escopo, estrutura de funções, princípios de solução, matriz morfológica e seleção — seguindo Pahl et al. (2005), Reis (2003) e Spagnolo (2011).',
    render(p) {
        const st = statusEtapas(p), prox = proximaEtapa(p, st);
        const ETS = etapasConceitual(p);
        const nEtapas = ETS.length - 1;
        const feitas = ETS.filter(([id]) => id !== 'relatorio' && st[id].estado === 'feito').length;
        const tem = projetoTemConteudo(p);
        const comecar = `
        <section class="card comecar">
            <h2>${tem ? 'Arquivo do projeto' : 'Como começar'}</h2>
            <div class="comecar-opcoes">
                <button type="button" class="opcao" data-acao="importar-qfd"><b>⇪ Importar do QFD</b><span>Use o backup (.json) do Sistema QFD: especificações, necessidades e função global já entram preenchidas.</span></button>
                <button type="button" class="opcao" data-acao="abrir"><b>📂 Abrir projeto</b><span>Continue um projeto baixado antes (.zip).</span></button>
                <button type="button" class="opcao" data-acao="exemplo"><b>🚲 Ver o exemplo</b><span>Roda de bicicleta urbana, com todas as etapas preenchidas.</span></button>
                ${tem ? '<button type="button" class="opcao" data-acao="novo"><b>✚ Novo projeto</b><span>Começar do zero (o atual é apagado deste navegador).</span></button>'
                      : '<a class="opcao" href="#/escopo"><b>✎ Começar em branco</b><span>Preencha as especificações à mão.</span></a>'}
            </div>
        </section>`;
        if (!tem) return htmlQFDNavegador(p) + comecar + (typeof htmlCartaoNuvem === 'function' ? htmlCartaoNuvem() : '') + htmlFluxoMetodo();
        return `${htmlQFDNavegador(p)}
        <div class="proximo-passo">
            <div class="proximo-passo-texto">
                <span class="proximo-passo-rotulo">Próximo passo</span> <b>${prox.numero}. ${esc(prox.nome)}</b>
                <span class="proximo-passo-resumo">— ${esc(st[prox.id].resumo)}</span>
                <div class="proximo-passo-barra"><i style="width:${Math.round(feitas / nEtapas * 100)}%"></i></div>
                <small>${feitas} de ${nEtapas} etapas concluídas</small>
            </div>
            <a class="btn btn-primary" href="#/${prox.id}">Continuar →</a>
        </div>
        <section class="card">
            <h2>Projeto</h2>
            <div class="grade-campos">
                <label>Nome do projeto <input type="text" data-campo="projeto.nome" value="${escAttr(p.projeto.nome)}" maxlength="160"></label>
                <label>Cliente <input type="text" data-campo="projeto.cliente" value="${escAttr(p.projeto.cliente)}" maxlength="160"></label>
            </div>
            ${p.origemQFD ? (/[?&]gp=1/.test(location.search) ? `<p class="nota">Especificações e necessidades vêm do QFD do projeto (projeto informacional do Gestão) e se atualizam sozinhas; última atualização em ${new Date(p.origemQFD.importadoEm).toLocaleString('pt-BR')}.</p>` : `<p class="nota">Dados vindos do QFD: <b>${esc(p.origemQFD.arquivo || 'backup')}</b>, importado em ${new Date(p.origemQFD.importadoEm).toLocaleString('pt-BR')}.</p>`) : ''}
            ${htmlTipoProjeto(p)}
        </section>
        ${htmlPreenchimento(p)}
        ${htmlInicioPreliminar(p, st)}
        <section class="cartoes-etapas">
            ${ETS.map(([id, num, nome]) => `<a class="cartao-etapa estado-${st[id].estado}" href="#/${id}">
                <span class="sidebar-num">${st[id].estado === 'feito' ? '✓' : num}</span>
                <span><b>${esc(nome)}</b><small>${esc(st[id].resumo)}</small></span></a>`).join('')}
        </section>
        ${comecar}
        ${typeof htmlCartaoNuvem === 'function' ? htmlCartaoNuvem() : ''}
        ${htmlFluxoMetodo(true)}`;
    }
};

/** Cartão do projeto preliminar no Início: aparece quando a concepção já foi escolhida. */
function htmlInicioPreliminar(p, st) {
    if (typeof ETAPAS_PRELIM === 'undefined' || !p.concepcao.varianteId) return '';
    const feitas = ETAPAS_PRELIM.filter(([id]) => st[id].estado === 'feito').length;
    const prox = ETAPAS_PRELIM.find(([id]) => st[id].estado !== 'feito');
    return `<section class="card cartao-prelim">
        <div class="card-topo"><h2>Projeto preliminar</h2>${prox ? `<a class="btn btn-primary" href="#/${prox[0]}">${p.preliminar.iniciado ? 'Continuar' : 'Começar'}: ${prox[1]}. ${esc(prox[2])} →</a>` : '<span class="etapa-selo-ok">✓ concluído</span>'}</div>
        <p class="nota">${p.preliminar.iniciado ? `${feitas} de ${ETAPAS_PRELIM.length} etapas concluídas.` : 'A concepção está escolhida. Ao abrir, o preliminar já vem preenchido a partir dela: requisitos determinantes, interfaces, portadores, dois leiautes, peças padronizadas, plano do protótipo e adequação às especificações.'}</p>
        <div class="cartoes-etapas">${ETAPAS_PRELIM.map(([id, num, nome]) => `<a class="cartao-etapa estado-${st[id].estado}" href="#/${id}"><span class="sidebar-num">${st[id].estado === 'feito' ? '✓' : num}</span><span><b>${esc(nome)}</b><small>${esc(st[id].resumo)}</small></span></a>`).join('')}</div>
    </section>`;
}

/** Escolha do tipo de projeto (muda catálogo, modelos e sugestões). */
function htmlTipoProjeto(p) {
    return `<div class="tipo-projeto"><span class="tipo-rotulo">Tipo de projeto${p.tipoProjeto ? '' : ' <b class="falta">(escolha um)</b>'}:</span>
        <div class="tipos" role="radiogroup" aria-label="Tipo de projeto">${Object.entries(TIPOS_PROJETO).map(([k, t]) => `<button type="button" role="radio" aria-checked="${p.tipoProjeto === k}" class="tipo ${p.tipoProjeto === k ? 'ativo' : ''}" data-acao="tipo-projeto" data-tipo="${k}" title="${escAttr(t.exemplo)}"><span aria-hidden="true">${t.icone}</span> ${esc(t.nome)}</button>`).join('')}</div>
        <small>Muda as sugestões do catálogo, os modelos prontos de estrutura e os fluxos sugeridos.</small></div>${typeof htmlEscolhaFluxo === 'function' ? htmlEscolhaFluxo(p) : ''}`;
}

/** Botão "preencher o que der" e o resumo do último preenchimento automático. */
function htmlPreenchimento(p) {
    const u = p.ultimoPreenchimento;
    const nomeEt = id => (todasEtapas(p).find(e => e[0] === id) || [])[2] || id;
    return `<section class="card preencher">
        <div class="card-topo"><h2>✨ Preenchimento automático</h2>
            <button type="button" class="btn btn-primary" data-acao="preencher-tudo">Preencher o que estiver vazio</button></div>
        <p class="nota">Monta um rascunho de todas as etapas com o que veio do QFD, o catálogo e os modelos prontos. <b>Nunca apaga</b> o que você já fez; só completa o que está vazio. Depois é só revisar.</p>
        ${u && u.itens.length ? `<details ${Date.now() - new Date(u.em).getTime() < 3600e3 ? 'open' : ''}><summary>O que foi preenchido em ${new Date(u.em).toLocaleString('pt-BR')} (${u.itens.length}) — revise</summary>
            <ul class="lista-preenchido">${u.itens.map(x => `<li><a href="#/${x.etapa}">${esc(nomeEt(x.etapa))}</a>: ${esc(x.texto)}</li>`).join('')}</ul></details>` : ''}
    </section>`;
}

function htmlFluxoMetodo(recolhido = false) {
    const passos = [
        ['Verificar o escopo', 'Especificações e restrições do QFD; abstração orientada em 5 passos; formular o problema sem solução.'],
        ['Estabelecer a estrutura funcional', 'Função global com entradas e saídas de energia, material e sinal; desdobrar em funções parciais e elementares; comparar estruturas alternativas.'],
        ['Pesquisar princípios de solução', 'Para cada função elementar: métodos convencionais, intuitivos e discursivos (Quadro 1).'],
        ['Combinar princípios', 'Matriz morfológica: combinar princípios compatíveis em concepções.'],
        ['Selecionar a concepção', 'Viabilidade, disponibilidade de tecnologia, passa/não passa e matriz de avaliação.'],
        ['Evoluir a concepção', 'Descrever, esboçar e completar com bons princípios das concepções descartadas.']
    ];
    return `<details class="card sobre" ${recolhido ? '' : 'open'}>
        <summary><h2>O método</h2></summary>
        <ol class="fluxo-metodo">${passos.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join('')}</ol>
        <p class="nota">Baseado no modelo de Spagnolo (2011, Fig. 11), que integra Pahl et al. (2005) e Reis (2003). Tudo fica guardado neste navegador; para levar a outro computador ou entregar, use <b>Baixar ZIP</b> (dados, fotos, diagramas em SVG e relatório).</p>
    </details>`;
}

// ============================================================================
// INÍCIO
// ============================================================================

function iniciar() {
    if (!document.getElementById('app')) return; // página de testes
    PC.carregar();
    $('#dl-verbos').innerHTML = VERBOS_FUNCAO.map(v => `<option value="${escAttr(v)} ">`).join('');
    $('.sidebar-toggle').addEventListener('click', () => {
        const aberto = document.body.classList.toggle('sidebar-aberta');
        $('.sidebar-toggle').setAttribute('aria-expanded', String(aberto));
    });
    window.addEventListener('hashchange', () => { if (!pedidoDoQFD()) renderPagina(); });
    window.addEventListener('storage', e => {
        if (e.key !== PC_CHAVE) return;
        if (typeof modoArmazenamento === 'function' && modoArmazenamento() === 'nuvem') return; // projeto da nuvem: não vem do navegador
        PC.carregar(); renderPagina(true);
    });
    renderPagina();
    pedidoDoQFD();
}

/**
 * Aberto pelo botão do fim do QFD (#/inicio?qfd=navegador): importa sozinho o QFD deste navegador.
 * Tira o pedido do endereço, para recarregar a página não importar de novo. Devolve true se tratou o pedido.
 */
function pedidoDoQFD() {
    if (!/[?&]qfd=navegador\b/.test(location.hash)) return false;
    history.replaceState(null, '', location.pathname + location.search + '#/inicio');
    renderPagina();
    const q = lerQFDDoNavegador();
    if (!q) { avisar('O QFD não está neste navegador (outro computador ou outro navegador?). Use "Importar do QFD" com o arquivo de backup.', 'erro', 9000); return true; }
    setTimeout(() => ACOES['qfd-navegador'](), 50);
    return true;
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else setTimeout(iniciar, 0);

// ==== js/etapas.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * PÁGINAS DAS ETAPAS: escopo, função global, estrutura funcional, princípios de solução, matriz morfológica,
 * seleção da concepção, concepção selecionada e relatório.
 */

'use strict';

const NOMES_SENTIDO = { up: '↑ maior é melhor', down: '↓ menor é melhor', none: '= valor-alvo' };

function dica(html, titulo = 'Como fazer') {
    return `<details class="dicas"><summary>${titulo}</summary><div>${html}</div></details>`;
}
function vazio(html) { return `<div class="vazio">${html}</div>`; }
function pct(x) { return ((+x || 0) * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 }); }
function imgTag(id, alt = '', cls = '') { return id ? `<img data-img="${escAttr(id)}" alt="${escAttr(alt)}" class="${cls}" loading="lazy">` : ''; }
function estEscolhida() { return PC.estrutura(); }
function nomeFuncaoCompleto(est, f) { return `F${numeroFuncao(est, f.id)} ${f.nome || 'função sem nome'}`; }

// ============================================================================
// 1 ESCOPO DO PROBLEMA
// ============================================================================

const FUNCAO_DA_ESPEC = [
    [/carga|peso|esfor[cç]o|resist/, 'Suportar a carga'], [/torque|pot[eê]ncia/, 'Transmitir o torque'], [/velocidade|rota[cç][aã]o|rpm/, 'Transmitir o movimento'],
    [/freio|frenagem|parada|desacelera/, 'Frear o movimento'], [/vaz[aã]o|fluxo/, 'Conduzir o fluxo'], [/temperatura/, 'Controlar a temperatura'],
    [/umidade/, 'Medir a umidade'], [/ru[ií]do|vibra|impacto|conforto/, 'Amortecer as vibrações'], [/semente/, 'Dosar as sementes'], [/gr[aã]o/, 'Transportar os grãos'],
    [/profundidade/, 'Controlar a profundidade'], [/troca|montagem|desmont/, 'Fixar os componentes'], [/desvio|alinhamento|empeno|lateral/, 'Guiar a rotação'],
    [/capacidade|volume/, 'Armazenar o produto'], [/autonomia|bateria/, 'Armazenar energia'], [/precis[aã]o|espa[cç]amento|dose/, 'Dosar o produto']
];
function sugerirFuncaoDaEspec(e) {
    if (e.ehCusto) return '';
    const d = semAcento(e.descricao);
    if (/massa|custo|preco|prazo/.test(d) && !/carga/.test(d)) return '';
    const m = FUNCAO_DA_ESPEC.find(([re]) => re.test(d));
    return m ? m[1] : '';
}

function textoAbstracaoSugerido(p, i) {
    const esp = p.especificacoes;
    const sentidoTxt = { up: 'o maior possível', down: 'o menor possível', none: 'adequado' };
    const limpa = d => String(d).replace(/\s*\([^)]*\)\s*$/, '');
    if (i === 0) return p.necessidades.length ? 'Requisitos: ' + p.necessidades.map(n => n.descricao.charAt(0).toLowerCase() + n.descricao.slice(1)).join('; ') + '.\nPreferências pessoais retiradas: (anote aqui)' : '';
    if (i === 1) return esp.filter(e => e.peso > 0 || e.origem === 'manual').map(e => `- ${e.descricao}${e.meta ? ' (' + e.meta + ')' : ''}`).join('\n');
    if (i === 2) return esp.filter(e => e.peso > 0 || e.origem === 'manual').map(e => `- ${limpa(e.descricao)} ${sentidoTxt[e.sentido] || 'adequado'}`).join('\n');
    if (i === 3) return esp.slice().sort((a, b) => b.peso - a.peso).slice(0, 3).map(e => `- ${limpa(e.descricao)} ${sentidoTxt[e.sentido] || ''}`.trim()).join('\n');
    if (i === 4) return p.funcaoGlobal.nome || p.formulacao || '';
    return '';
}

PAGINAS.escopo = {
    titulo: 'Escopo do problema',
    sub: 'Confira as especificações vindas do QFD, registre as restrições e use a abstração orientada para chegar ao problema essencial, formulado sem solução.',
    render(p) {
        const esp = p.especificacoes;
        const linhas = esp.map(e => `<tr>
            <td class="col-cod">${esc(e.codigo || '—')}${e.origem === 'qfd' ? '<span class="selo-qfd" title="Veio do QFD">QFD</span>' : ''}</td>
            <td><input type="text" data-campo="especificacoes#${e.id}.descricao" value="${escAttr(e.descricao)}" maxlength="200" aria-label="Especificação"></td>
            <td><input type="text" data-campo="especificacoes#${e.id}.meta" value="${escAttr(e.meta)}" maxlength="80" aria-label="Meta" placeholder="Ex.: ≤ 1800 g"></td>
            <td><select data-campo="especificacoes#${e.id}.sentido" aria-label="Sentido de melhoria">${Object.entries(NOMES_SENTIDO).map(([k, v]) => `<option value="${k}" ${e.sentido === k ? 'selected' : ''}>${v}</option>`).join('')}</select></td>
            <td class="col-num"><input type="number" min="0" max="100" step="0.1" data-campo="especificacoes#${e.id}.peso" data-tipo="pct" value="${pct(e.peso).replace(',', '.')}" aria-label="Peso relativo (%)">${seloTerco(p, e)}</td>
            <td class="col-centro"><input type="checkbox" data-campo="especificacoes#${e.id}.ehCusto" ${e.ehCusto ? 'checked' : ''} aria-label="É especificação de custo"></td>
            <td><input type="text" list="dl-verbos" data-campo="especificacoes#${e.id}.funcao" value="${escAttr(e.funcao || '')}" maxlength="120" placeholder="—" aria-label="Função relacionada"></td>
            ${p.baseAnterior ? `<td><select data-campo="especificacoes#${e.id}.revisao" data-rerender class="revisao-${escAttr(e.revisao || 'nova')}" aria-label="Revisão">${Object.entries(REVISOES_ESPEC).map(([k, v]) => `<option value="${k}" ${(e.revisao || 'nova') === k ? 'selected' : ''}>${v}</option>`).join('')}</select></td>` : ''}
            <td class="col-acao"><button type="button" class="btn-icone" data-acao="esp-del" data-id="${e.id}" title="Excluir" aria-label="Excluir">✕</button></td>
        </tr>`).join('');
        return `
        <section class="card">
            <h2>Dados do projeto</h2>
            <div class="grade-campos">
                <label>Nome do projeto <input type="text" data-campo="projeto.nome" value="${escAttr(p.projeto.nome)}" maxlength="160"></label>
                <label>Cliente <input type="text" data-campo="projeto.cliente" value="${escAttr(p.projeto.cliente)}" maxlength="160"></label>
                <label>Instituição / empresa <input type="text" data-campo="projeto.instituicao" value="${escAttr(p.projeto.instituicao)}" maxlength="160"></label>
                <label>Responsável <input type="text" data-campo="projeto.responsavel" value="${escAttr(p.projeto.responsavel)}" maxlength="120"></label>
                <label class="largo">Equipe (um nome por linha) <textarea rows="2" data-campo="projeto.equipe" data-tipo="linhas">${esc(p.projeto.equipe.join('\n'))}</textarea></label>
            </div>
        </section>

        <section class="card">
            <div class="card-topo"><h2>Especificações de projeto</h2>
                <div class="botoes">
                    <button type="button" class="btn btn-secondary btn-sm" data-acao="importar-qfd">⇪ Importar/atualizar do QFD</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-acao="base-anterior" title="Começar a partir de um projeto já feito (ZIP): reaproveita especificações, funções, princípios e concepções">↺ Partir de projeto anterior</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-acao="esp-sugerir-funcoes" title="Preenche a coluna Função relacionada onde estiver vazia">Sugerir funções</button>
                    <button type="button" class="btn btn-primary btn-sm" data-acao="esp-add">+ Especificação</button>
                </div>
            </div>
            ${p.baseAnterior ? `<p class="aviso-base">Este projeto parte de <b>${esc(p.baseAnterior.nome)}</b> (${esc(p.baseAnterior.em)}). Revise cada especificação com a equipe de especialistas e marque na coluna <b>Revisão</b> se foi mantida, alterada, é nova ou foi retirada. ${(() => { const c = {}; p.especificacoes.forEach(e => { const k = e.revisao || 'nova'; c[k] = (c[k] || 0) + 1; }); return Object.entries(REVISOES_ESPEC).filter(([k]) => c[k]).map(([k, v]) => `${v}: ${c[k]}`).join(' · '); })()}</p>` : ''}
            <p class="nota">Ordenadas pela importância do QFD. O selo abaixo do peso mostra o terço de importância (superior, médio, inferior), como nas tabelas de especificações de Reis (2003) e Sigales (2021). Marque as de <b>custo</b> (entram no índice de custo da seleção da estrutura) e, quando houver, a <b>função relacionada</b>: ela aparece como sugestão de bloco no diagrama (desdobramento especificação → função).</p>
            ${esp.length ? `<div class="tabela-rolagem"><table class="tabela tabela-esp">
                <thead><tr><th>Cód.</th><th>Especificação</th><th>Meta</th><th>Sentido</th><th>Peso %</th><th>Custo</th><th>Função relacionada</th>${p.baseAnterior ? '<th>Revisão</th>' : ''}<th></th></tr></thead>
                <tbody>${linhas}</tbody></table></div>`
                : vazio('Nenhuma especificação ainda. <b>Importe o backup do QFD</b> (traz as especificações com metas e pesos) ou acrescente à mão.')}
        </section>

        <div class="grade-2">
        <section class="card">
            <div class="card-topo"><h2>Necessidades dos clientes</h2><button type="button" class="btn btn-secondary btn-sm" data-acao="nec-add">+ Necessidade</button></div>
            <p class="nota">Viram as perguntas do exame passa/não passa e os critérios da matriz de avaliação (etapa 6).</p>
            ${p.necessidades.length ? `<ul class="lista-editavel">${p.necessidades.map(n => `<li>
                <input type="text" data-campo="necessidades#${n.id}.descricao" value="${escAttr(n.descricao)}" maxlength="200" aria-label="Necessidade">
                <input type="number" class="peso" min="0" max="100" step="0.1" data-campo="necessidades#${n.id}.peso" data-tipo="pct" value="${pct(n.peso).replace(',', '.')}" aria-label="Peso (%)" title="Peso (%)">
                <button type="button" class="btn-icone" data-acao="nec-del" data-id="${n.id}" aria-label="Excluir">✕</button></li>`).join('')}</ul>` : vazio('Sem necessidades. Elas vêm do QFD ou podem ser escritas aqui.')}
        </section>
        <section class="card">
            <div class="card-topo"><h2>Restrições</h2><button type="button" class="btn btn-secondary btn-sm" data-acao="rest-add">+ Restrição</button></div>
            <p class="nota">Limites que toda concepção deve respeitar (normas, orçamento, processos disponíveis, prazos).</p>
            ${p.restricoes.length ? `<ul class="lista-editavel">${p.restricoes.map(r => `<li>
                <input type="text" data-campo="restricoes#${r.id}.texto" value="${escAttr(r.texto)}" maxlength="240" aria-label="Restrição">
                <button type="button" class="btn-icone" data-acao="rest-del" data-id="${r.id}" aria-label="Excluir">✕</button></li>`).join('')}</ul>` : ''}
            <div class="chips">${['Atender às normas de segurança aplicáveis', 'Respeitar o orçamento do projeto', 'Usar processos de fabricação disponíveis', 'Cumprir o prazo do projeto']
                .filter(t => !p.restricoes.some(r => r.texto === t)).map(t => `<button type="button" class="chip" data-acao="rest-sug" data-texto="${escAttr(t)}">+ ${esc(t)}</button>`).join('')}</div>
        </section>
        </div>

        <section class="card">
            <div class="card-topo"><h2>Abstração orientada</h2>
                <button type="button" class="btn btn-secondary btn-sm" data-acao="abs-prefill" title="Preenche os passos vazios a partir das especificações">Pré-preencher os passos vazios</button></div>
            <p class="nota">Cinco passos para chegar ao essencial do problema (Pahl et al., 2005). Se o QFD tiver o fechamento preenchido, os passos já vêm prontos.</p>
            <ol class="passos-abstracao">${PASSOS_ABSTRACAO.map((t, i) => `<li><label><b>${i + 1}. ${esc(t)}</b>
                <textarea rows="${i < 3 ? 4 : 2}" data-campo="abstracao.${i}">${esc(p.abstracao[i])}</textarea></label></li>`).join('')}</ol>
        </section>

        <section class="card">
            <h2>Formulação do problema</h2>
            <label>Problema essencial, <b>sem indicar a solução</b> (diga o que fazer, não como)
                <textarea rows="2" data-campo="formulacao" placeholder="Ex.: Sustentar e rolar a bicicleta com segurança">${esc(p.formulacao)}</textarea></label>
            ${p.abstracao[4] && p.abstracao[4] !== p.formulacao ? `<button type="button" class="btn btn-secondary btn-sm" data-acao="form-de-abs">Usar o texto do passo 5</button>` : ''}
            ${dica('<p>Evite palavras que já são solução ("roda de alumínio", "motor elétrico"). Uma formulação neutra abre espaço para mais princípios de solução. Ex.: "Fazer uma roda de alumínio com 32 raios" → "Sustentar e rolar a bicicleta com segurança".</p>', 'Exemplo')}
        </section>`;
    }
};

Object.assign(ACOES, {
    'base-anterior': async () => {
        if (projetoTemConteudo(PC.p) && !confirm('Isto substitui o projeto atual neste navegador por uma nova versão do projeto anterior. Se quiser guardar o atual, baixe o ZIP antes. Continuar?')) return;
        const arq = await escolherArquivo('#arq-abrir');
        if (!arq) return;
        const { dados, qfd } = await lerZipOuJson(arq);
        if (qfd) { avisar('Esse arquivo é um backup do QFD, não um projeto conceitual. Use "Importar do QFD".'); return; }
        const novo = projetoAPartirDe(dados);
        PC.substituir(novo); salvar(); renderPagina();
        avisar(`Nova versão a partir de "${novo.baseAnterior.nome}". Revise as especificações (coluna Revisão) e depois as funções e princípios.`);
    },
    'esp-add': () => { PC.p.especificacoes.push({ id: uid('es'), codigo: 'E' + (PC.p.especificacoes.filter(e => e.origem !== 'qfd').length + 1), descricao: '', sentido: 'none', meta: '', unidade: '', avaliacao: '', aspectos: '', peso: 0, dificuldade: null, origem: 'manual', ehCusto: false, funcao: '', funcoesIds: [], revisao: PC.p.baseAnterior ? 'nova' : undefined }); salvar(); renderPagina(true); },
    'esp-del': b => { const e = PC.p.especificacoes.find(x => x.id === b.dataset.id); if (e && e.descricao && !confirm(`Excluir "${e.descricao}"?`)) return; PC.p.especificacoes = PC.p.especificacoes.filter(x => x.id !== b.dataset.id); salvar(); renderPagina(true); },
    'esp-sugerir-funcoes': () => { let n = 0; PC.p.especificacoes.forEach(e => { if (!e.funcao) { const f = sugerirFuncaoDaEspec(e); if (f) { e.funcao = f; n++; } } }); salvar(); renderPagina(true); avisar(n ? `${n} função(ões) sugerida(s). Revise e ajuste.` : 'Nenhuma sugestão nova (as especificações de massa e custo não geram função).'); },
    'nec-add': () => { PC.p.necessidades.push({ id: uid('nc'), descricao: '', peso: 0 }); salvar(); renderPagina(true); },
    'nec-del': b => { PC.p.necessidades = PC.p.necessidades.filter(x => x.id !== b.dataset.id); salvar(); renderPagina(true); },
    'rest-add': () => { PC.p.restricoes.push({ id: uid('rs'), texto: '' }); salvar(); renderPagina(true); },
    'rest-sug': b => { PC.p.restricoes.push({ id: uid('rs'), texto: b.dataset.texto }); salvar(); renderPagina(true); },
    'rest-del': b => { PC.p.restricoes = PC.p.restricoes.filter(x => x.id !== b.dataset.id); salvar(); renderPagina(true); },
    'abs-prefill': () => { const p = PC.p; let n = 0; p.abstracao = p.abstracao.map((t, i) => { if (t.trim()) return t; const s = textoAbstracaoSugerido(p, i); if (s) n++; return s; }); if (!p.formulacao && p.abstracao[4]) p.formulacao = p.abstracao[4]; salvar(); renderPagina(true); avisar(n ? `${n} passo(s) pré-preenchido(s). Revise o texto.` : 'Nada a pré-preencher: os passos já têm texto ou faltam especificações.'); },
    'form-de-abs': () => { PC.p.formulacao = PC.p.abstracao[4]; salvar(); renderPagina(true); }
});

// ============================================================================
// 2 FUNÇÃO GLOBAL
// ============================================================================

function svgCaixaPretaPC(fg) {
    const lista = lado => Object.keys(TIPOS_FLUXO).flatMap(t => (fg[lado][t] || []).filter(Boolean).map(texto => ({ tipo: t, texto })));
    const ent = lista('entradas'), sai = lista('saidas');
    const W = 720, passo = 48, topo = 30;
    const H = Math.max(ent.length, sai.length, 2) * passo + topo * 2;
    const cx = 270, cw = 180;
    const fl = (itens, x1, x2, xt) => itens.map((f, i) => {
        const y = topo + passo * i + passo / 2 + (H - topo * 2 - passo * itens.length) / 2;
        return svgSeta([{ x: x1, y }, { x: x2, y }], f.tipo) + `<text x="${xt}" y="${y - 10}" font-size="12" fill="${COR_FLUXO[f.tipo]}">${esc(quebrarTexto(f.texto, 32)[0] || '')}</text>`;
    }).join('');
    const nome = quebrarTexto(fg.nome || 'Função global', 20).slice(0, 5);
    const y0 = H / 2 - (nome.length - 1) * 9 + 5;
    return `<svg class="caixa-preta" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Função global" font-family="Segoe UI, Roboto, Arial, sans-serif">
        <rect x="${cx}" y="18" width="${cw}" height="${H - 36}" rx="6" fill="#dff0e9" stroke="#085357" stroke-width="2.4"/>
        ${nome.map((l, i) => `<text x="${cx + cw / 2}" y="${y0 + i * 18}" text-anchor="middle" font-size="14" font-weight="700" fill="#085357">${esc(l)}</text>`).join('')}
        ${fl(ent, 10, cx, 10)}${fl(sai, cx + cw, W - 10, cx + cw + 10)}</svg>`;
}

function legendaFluxosHtml() {
    return `<div class="legenda-fluxos">${Object.keys(TIPOS_FLUXO).map(t => `<span><svg width="40" height="12">${svgSeta([{ x: 1, y: 6 }, { x: 39, y: 6 }], t)}</svg> ${TIPOS_FLUXO[t]}</span>`).join('')}</div>`;
}

/**
 * Deixa os fluxos do nível de cima da estrutura iguais aos da função global (nível 0):
 *  - fluxos que continuam iguais ficam como estão;
 *  - fluxo renomeado na função global é renomeado na estrutura (mantém as ligações internas que usam a porta dele);
 *  - fluxo que saiu da função global sai da estrutura (com as ligações internas que usavam a porta dele);
 *  - fluxo novo entra, ligado ao bloco lateral do mesmo tipo e lado;
 *  - blocos laterais que ficaram sem nenhuma ligação saem.
 * Com aplicar = false só conta o que mudaria (para a confirmação). Devolve { novos, renomeados, removidos, blocos }.
 */
function sincronizarFuncaoGlobal(p, est, aplicar = true) {
    const r = { novos: 0, renomeados: [], removidos: [], blocos: 0 };
    const g = noGlobal(est);
    if (!g) return r;
    if (aplicar && p.funcaoGlobal.nome) g.nome = p.funcaoGlobal.nome;
    const remover = [];
    ['entradas', 'saidas'].forEach(lado => Object.keys(TIPOS_FLUXO).forEach(t => {
        const desejados = p.funcaoGlobal[lado][t].map(x => String(x).trim()).filter(Boolean);
        const atuais = est.ligacoes.filter(l => !l.pai && l.tipo === t && (lado === 'entradas' ? l.para === g.id : l.de === g.id));
        const livres = atuais.slice(), faltam = [];
        desejados.forEach(rot => {
            const i = livres.findIndex(l => semAcento(l.rotulo || '') === semAcento(rot));
            if (i >= 0) livres.splice(i, 1); else faltam.push(rot);
        });
        // pares sobra/falta do mesmo tipo e lado: é renomeação (preserva a porta e o que está ligado a ela)
        while (livres.length && faltam.length) {
            const l = livres.shift(), rot = faltam.shift();
            r.renomeados.push(`${l.rotulo || '(sem nome)'} → ${rot}`);
            if (aplicar) l.rotulo = rot;
        }
        livres.forEach(l => { r.removidos.push(l.rotulo || TIPOS_FLUXO[t]); remover.push(l.id); });
        faltam.forEach(rot => {
            r.novos++;
            if (!aplicar) return;
            const nomes = [NOMES_LADO_FG[t][lado], ...NOMES_LADO_FG_ANTIGOS[t][lado]];
            // bloco lateral do mesmo tipo e lado já usado por outro fluxo; senão um com o nome padrão; senão cria
            const usado = est.ligacoes.find(l => !l.pai && l.tipo === t && (lado === 'entradas' ? l.para === g.id : l.de === g.id) && !remover.includes(l.id));
            let ext = usado ? est.nos.find(x => x.id === (lado === 'entradas' ? usado.de : usado.para) && x.tipo === 'externo') : null;
            if (!ext) ext = est.nos.find(x => !x.pai && x.tipo === 'externo' && nomes.includes(x.nome));
            if (!ext) {
                const doLado = est.nos.filter(x => !x.pai && x.tipo === 'externo' && (lado === 'entradas' ? x.x < g.x : x.x > g.x));
                ext = { id: uid('ex'), tipo: 'externo', nome: NOMES_LADO_FG[t][lado], pai: null, x: lado === 'entradas' ? g.x - 300 : g.x + g.w + 130, y: g.y - 60 + doLado.length * 110, w: 170, h: 60, descricao: '' };
                est.nos.push(ext);
            }
            est.ligacoes.push({ id: uid('lg'), tipo: t, rotulo: rot, pai: null, de: lado === 'entradas' ? ext.id : g.id, para: lado === 'entradas' ? g.id : ext.id });
        });
    }));
    if (aplicar) {
        remover.forEach(id => removerLigacao(est, id));
        // blocos laterais do nível de cima que ficaram sem ligação nenhuma
        const soltos = est.nos.filter(x => !x.pai && x.tipo === 'externo' && !est.ligacoes.some(l => !l.pai && (l.de === x.id || l.para === x.id)));
        r.blocos = soltos.length;
        est.nos = est.nos.filter(x => !soltos.includes(x));
    }
    return r;
}

PAGINAS['funcao-global'] = {
    titulo: 'Função global',
    sub: 'A função global descreve o que o sistema faz, com as entradas e saídas de energia, material e sinal (caixa-preta). Ela é o ponto de partida da estrutura de funções.',
    render(p) {
        const fg = p.funcaoGlobal;
        const coluna = lado => `<div class="fluxos-coluna"><h3>${lado === 'entradas' ? 'Entradas' : 'Saídas'}</h3>
            ${Object.entries(TIPOS_FLUXO).map(([t, r]) => `<div class="fluxo-tipo fluxo-${t}"><h4><svg width="34" height="10">${svgSeta([{ x: 1, y: 5 }, { x: 33, y: 5 }], t)}</svg> ${r}</h4>
                ${fg[lado][t].map((v, i) => `<div class="fluxo-item"><input type="text" data-campo="funcaoGlobal.${lado}.${t}.${i}" value="${escAttr(v)}" maxlength="80" aria-label="${r} (${lado})">
                    <button type="button" class="btn-icone" data-acao="fg-del" data-lado="${lado}" data-tipo="${t}" data-i="${i}" aria-label="Excluir">✕</button></div>`).join('')}
                <button type="button" class="btn-link" data-acao="fg-add" data-lado="${lado}" data-tipo="${t}">+ ${r.toLowerCase()}</button>
                <div class="chips chips-fluxo">${FLUXOS_SUGERIDOS[t].filter(x => !fg[lado][t].includes(x)).slice(0, 5).map(x => `<button type="button" class="chip" data-acao="fg-sug" data-lado="${lado}" data-tipo="${t}" data-texto="${escAttr(x)}">+ ${esc(x)}</button>`).join('')}</div></div>`).join('')}</div>`;
        const est = estEscolhida();
        return `
        <section class="card">
            <label class="campo-destaque">Função global <small>(verbo + substantivo, sem solução)</small>
                <input type="text" list="dl-verbos" data-campo="funcaoGlobal.nome" value="${escAttr(fg.nome)}" maxlength="120" placeholder="Ex.: Sustentar e rolar a bicicleta"></label>
            ${!fg.nome && p.formulacao ? `<button type="button" class="btn btn-secondary btn-sm" data-acao="fg-da-formulacao">Usar a formulação do problema: "${esc(p.formulacao)}"</button>` : ''}
        </section>
        <div class="grade-2">${coluna('entradas')}${coluna('saidas')}</div>
        <section class="card">
            <div class="card-topo"><h2>Caixa-preta</h2>${legendaFluxosHtml()}</div>
            <div class="caixa-preta-area" id="caixa-preta">${svgCaixaPretaPC(fg)}</div>
            <div class="botoes">
                ${est ? `<button type="button" class="btn btn-primary" data-acao="fg-sincronizar" title="Acrescenta, renomeia e remove fluxos para a estrutura ficar igual à função global">Atualizar a estrutura "${esc(est.nome)}" com a função global</button>
                         <button type="button" class="btn btn-secondary" data-acao="fg-nova-estrutura" title="Cria outra estrutura do zero; a atual continua">Criar outra estrutura a partir da função global</button>
                         <a class="btn btn-secondary" href="#/estrutura">Abrir a estrutura funcional →</a>`
                      : `<button type="button" class="btn btn-primary" data-acao="fg-criar-estrutura">Criar a estrutura funcional a partir da função global →</button>`}
            </div>
        </section>
        ${dica(`<ul>
            <li><b>Energia</b>: mecânica, elétrica, térmica, hidráulica… (ex.: torque dos pedais, calor por atrito).</li>
            <li><b>Material</b>: o que entra e sai fisicamente (ex.: grãos, ar, peso suportado, carga transmitida).</li>
            <li><b>Sinal</b>: informação e comandos (ex.: comando de freio, indicação de nível, ruído).</li>
            <li>De onde vêm as entradas e para onde vão as saídas viram os <b>blocos laterais</b> do diagrama: usuário, fonte de potência, ambiente (Spagnolo, 2011, Fig. 38).</li>
            <li>Funções gerais (Pahl et al., 2005): <i>canalizar, converter, alterar, conectar, armazenar</i>.</li></ul>`)}`;
    },
    depois(raiz) {
        raiz.addEventListener('input', e => { if (e.target.dataset.campo && e.target.dataset.campo.startsWith('funcaoGlobal')) $('#caixa-preta').innerHTML = svgCaixaPretaPC(PC.p.funcaoGlobal); });
    }
};

Object.assign(ACOES, {
    'fg-add': b => { PC.p.funcaoGlobal[b.dataset.lado][b.dataset.tipo].push(''); salvar(); renderPagina(true); const ins = $$(`[data-campo^="funcaoGlobal.${b.dataset.lado}.${b.dataset.tipo}."]`); if (ins.length) ins[ins.length - 1].focus(); },
    'fg-sug': b => { PC.p.funcaoGlobal[b.dataset.lado][b.dataset.tipo].push(b.dataset.texto); salvar(); renderPagina(true); },
    'fg-del': b => { PC.p.funcaoGlobal[b.dataset.lado][b.dataset.tipo].splice(+b.dataset.i, 1); salvar(); renderPagina(true); },
    'fg-da-formulacao': () => { PC.p.funcaoGlobal.nome = PC.p.formulacao; salvar(); renderPagina(true); },
    'fg-criar-estrutura': () => {
        const p = PC.p;
        const funcs = [...new Set(p.especificacoes.map(e => e.funcao).filter(Boolean))];
        p.estruturas.push(montarEstruturaInicial(p, funcs));
        p.estruturaEscolhida = p.estruturas[p.estruturas.length - 1].id;
        salvar(); location.hash = '#/estrutura';
    },
    'fg-sincronizar': () => {
        const est = estEscolhida();
        const prev = sincronizarFuncaoGlobal(PC.p, est, false);
        if (prev.removidos.length && !confirm(`A estrutura "${est.nome}" tem fluxos que não estão mais na função global e serão removidos (com as ligações internas que os usam):\n\n- ${prev.removidos.join('\n- ')}\n\nContinuar?`)) return;
        const r = sincronizarFuncaoGlobal(PC.p, est);
        salvar();
        const partes = [r.novos && `${r.novos} fluxo(s) novo(s)`, r.renomeados.length && `${r.renomeados.length} renomeado(s)`, r.removidos.length && `${r.removidos.length} removido(s)`, r.blocos && `${r.blocos} bloco(s) lateral(is) sem ligação removido(s)`].filter(Boolean);
        avisar(partes.length ? `Estrutura atualizada pela função global: ${partes.join(', ')}.` : 'A estrutura já está igual à função global.');
    },
    'fg-nova-estrutura': () => {
        const p = PC.p;
        const funcs = [...new Set(p.especificacoes.map(e => e.funcao).filter(Boolean))];
        const est = montarEstruturaInicial(p, funcs);
        est.nome = `Estrutura ${p.estruturas.length + 1}`;
        p.estruturas.push(est);
        p.estruturaEscolhida = est.id;
        salvar(); location.hash = '#/estrutura';
        avisar(`"${est.nome}" criada a partir da função global e escolhida. As anteriores continuam (compare-as na seleção da estrutura ou exclua as que não quiser).`);
    }
});

// ============================================================================
// 3 ESTRUTURA FUNCIONAL
// ============================================================================

function htmlArvoreFuncoes(est) {
    const g = noGlobal(est);
    if (!g) return '';
    const item = f => {
        const filhos = funcoesFilhas(est, f.id);
        return `<li><button type="button" class="btn-link" data-acao="est-abrir-nivel" data-id="${f.id}" title="Ver no diagrama">${f.global ? '' : `<span class="num-f">F${esc(numeroFuncao(est, f.id))}</span> `}${esc(f.nome || 'sem nome')}</button>
            <span class="tag-nivel">${esc(rotuloNivel(est, f))}</span>${filhos.length ? `<ol>${filhos.map(item).join('')}</ol>` : ''}</li>`;
    };
    return `<ol class="arvore-funcoes">${item(g)}</ol>`;
}

function htmlFerreira(p) {
    if (p.estruturas.length < 2) return vazio('Crie ao menos duas estruturas (botão <b>Duplicar para variar</b>) e altere uma delas — dividir ou juntar funções, mudar a ordem, ligar em série ou paralelo, mudar a fronteira — para compará-las aqui.');
    const sel = p.selecaoEstrutura;
    const tec = p.especificacoes.filter(e => !e.ehCusto);
    const opDT = (estId, eid) => `<select data-campo="selecaoEstrutura.tecnicos.${estId}.${eid}" data-tipo="num" data-rerender aria-label="Desempenho técnico">
        <option value="">—</option>${Object.entries(ESCALA_DT).map(([v, r]) => `<option value="${v}" ${+((sel.tecnicos[estId] || {})[eid]) === +v ? 'selected' : ''}>${v} ${r}</option>`).join('')}</select>`;
    const opC = (estId, cid) => `<select data-campo="selecaoEstrutura.notasCusto.${estId}.${cid}" data-tipo="num" data-rerender aria-label="Custo">
        <option value="">—</option>${Object.entries(ESCALA_CUSTO).map(([v, r]) => `<option value="${v}" ${+((sel.notasCusto[estId] || {})[cid]) === +v ? 'selected' : ''}>${v} ${r}</option>`).join('')}</select>`;
    const ind = indicesFerreira(p);
    const comRazao = ind.filter(x => x.razao !== null);
    const melhor = comRazao.length ? comRazao.reduce((a, b) => b.razao > a.razao ? b : a) : null;
    return `
    <h3>Desempenho técnico (DT): 1 fraco · 5 satisfatório · 10 excelente</h3>
    <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Requisito técnico</th><th>Peso (PR)</th>${p.estruturas.map(e => `<th>${esc(e.nome)}</th>`).join('')}</tr></thead>
    <tbody>${tec.map(e => `<tr><td>${esc(e.descricao)}</td><td class="col-num">${pct(e.peso)}%</td>${p.estruturas.map(s => `<td>${opDT(s.id, e.id)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${2 + p.estruturas.length}">Sem especificações técnicas.</td></tr>`}</tbody></table></div>
    <div class="card-topo"><h3>Custo: 1 baixo · 5 médio · 10 alto</h3>
        <div class="botoes"><button type="button" class="btn btn-secondary btn-sm" data-acao="fer-custos-espec">Trazer especificações de custo</button><button type="button" class="btn btn-secondary btn-sm" data-acao="fer-custo-add">+ Item de custo</button></div></div>
    <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Especificação de custo</th><th>Valor relativo (ECR)</th>${p.estruturas.map(e => `<th>${esc(e.nome)}</th>`).join('')}<th></th></tr></thead>
    <tbody>${sel.custos.map(c => `<tr><td><input type="text" data-campo="selecaoEstrutura.custos#${c.id}.descricao" value="${escAttr(c.descricao)}" aria-label="Item de custo"></td>
        <td class="col-num"><input type="number" min="0" step="0.1" data-campo="selecaoEstrutura.custos#${c.id}.peso" data-tipo="num" data-rerender value="${+c.peso || 0}" aria-label="Valor relativo"></td>
        ${p.estruturas.map(s => `<td>${opC(s.id, c.id)}</td>`).join('')}<td><button type="button" class="btn-icone" data-acao="fer-custo-del" data-id="${c.id}" aria-label="Excluir">✕</button></td></tr>`).join('') || `<tr><td colspan="${3 + p.estruturas.length}">Acrescente os itens de custo (ex.: custo de fabricação, de manutenção).</td></tr>`}</tbody></table></div>
    <h3>Resultado</h3>
    <div class="tabela-rolagem"><table class="tabela tabela-resultado"><thead><tr><th>Estrutura</th><th>IDT = Σ PR × DT</th><th>IDC = Σ ECR × custo</th><th>IDT / IDC</th></tr></thead>
    <tbody>${ind.map(x => `<tr class="${melhor && x.id === melhor.id ? 'linha-melhor' : ''}"><td>${esc(x.nome)}${x.id === p.estruturaEscolhida ? ' ★' : ''}</td>
        <td class="col-num">${x.idt.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}${x.completoT ? '' : ' <small>(incompleto)</small>'}</td>
        <td class="col-num">${x.idc.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}${x.completoC ? '' : ' <small>(incompleto)</small>'}</td>
        <td class="col-num"><b>${x.razao === null ? '—' : x.razao.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}</b></td></tr>`).join('')}</tbody></table></div>
    ${melhor ? `<p>Maior relação desempenho/custo: <b>${esc(melhor.nome)}</b>. ${melhor.id === p.estruturaEscolhida ? 'É a estrutura escolhida.' : `<button type="button" class="btn btn-primary btn-sm" data-acao="est-escolher" data-id="${melhor.id}">Seguir com ${esc(melhor.nome)}</button>`}</p>` : '<p class="nota">Preencha as notas para calcular os índices.</p>'}`;
}

PAGINAS.estrutura = {
    titulo: 'Estrutura funcional',
    sub: 'Desdobre a função global em funções parciais e elementares, ligadas por fluxos de energia, material e sinal. Os blocos laterais mostram o que está fora do sistema.',
    render(p) {
        if (!p.estruturas.length) return `<section class="card">${vazio(`Ainda não há estrutura. <button type="button" class="btn btn-primary" data-acao="fg-criar-estrutura">Criar a partir da função global</button>
            <br><small>A estrutura começa com a função global, os blocos laterais e os fluxos da caixa-preta${p.especificacoes.some(e => e.funcao) ? ', e com as funções relacionadas às especificações' : ''}.</small>`)}</section>`;
        if (!App.estEditando || !p.estruturas.some(e => e.id === App.estEditando)) App.estEditando = p.estruturaEscolhida;
        const est = PC.estrutura(App.estEditando);
        return `
        <section class="card estruturas-barra">
            <div class="abas-estruturas" role="tablist">${p.estruturas.map(e => `<button type="button" role="tab" class="aba ${e.id === est.id ? 'ativa' : ''}" data-acao="est-editar" data-id="${e.id}" aria-selected="${e.id === est.id}">${e.id === p.estruturaEscolhida ? '★ ' : ''}${esc(e.nome)}</button>`).join('')}</div>
            <div class="estrutura-campos">
                <label>Nome <input type="text" data-campo="estruturas#${est.id}.nome" value="${escAttr(est.nome)}" maxlength="80"></label>
                <label class="largo">O que muda nesta alternativa <input type="text" data-campo="estruturas#${est.id}.descricao" value="${escAttr(est.descricao)}" maxlength="300" placeholder="Ex.: freio fora da fronteira (no quadro)"></label>
            </div>
            <div class="botoes">
                ${est.id === p.estruturaEscolhida ? '<span class="etapa-selo-ok">★ Estrutura escolhida para as próximas etapas</span>' : `<button type="button" class="btn btn-primary btn-sm" data-acao="est-escolher" data-id="${est.id}">★ Seguir com esta estrutura</button>`}
                <button type="button" class="btn btn-secondary btn-sm" data-acao="est-duplicar">Duplicar para variar</button>
                <button type="button" class="btn btn-secondary btn-sm" data-acao="est-nova" title="Cria outra estrutura funcional (alternativa), a partir da função global; a atual continua">+ Nova estrutura funcional</button>
                <button type="button" class="btn btn-secondary btn-sm" data-acao="est-svgs">Baixar todos os níveis (SVG)</button>
                ${p.estruturas.length > 1 ? '<button type="button" class="btn btn-danger btn-sm" data-acao="est-excluir">Excluir esta estrutura</button>' : ''}
            </div>
        </section>
        <section class="card card-editor"><div id="editor-estrutura" class="editor-diagrama"></div></section>
        <div class="grade-2">
            <section class="card"><h2>Funções desta estrutura</h2><p class="nota">As funções sem desdobramento (elementares) serão as linhas da matriz morfológica.</p><div id="lista-funcoes">${htmlArvoreFuncoes(est)}</div></section>
            <section class="card"><h2>Diretrizes (Back et al., 2008)</h2>
                <ul class="checklist">${DIRETRIZES_ESTRUTURA.map((t, i) => `<li><label><input type="checkbox" data-campo="diretrizes.${i}" ${p.diretrizes[i] ? 'checked' : ''}> ${esc(t)}</label></li>`).join('')}</ul>
                <h3>Para criar alternativas (Pahl et al., 2005)</h3><ul>${VARIACOES_ESTRUTURA.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
            </section>
        </div>
        <section class="card" id="ferreira"><h2>Seleção da estrutura (Ferreira, 1997)</h2>
            <p class="nota">Compara as estruturas pelo índice de desempenho técnico (IDT), usando os pesos do QFD, e pelo índice de custo (IDC). Vence a maior relação IDT/IDC.</p>
            ${htmlFerreira(p)}</section>`;
    },
    depois(raiz, p) {
        const el = $('#editor-estrutura');
        if (!el) return;
        App.editor = new EditorDiagrama(el, {
            estrutura: () => PC.estrutura(App.estEditando),
            projeto: () => PC.p,
            aoMudar: () => { salvar(true); const l = $('#lista-funcoes'); if (l) l.innerHTML = htmlArvoreFuncoes(PC.estrutura(App.estEditando)); },
            sugestoes: () => [...new Set(PC.p.especificacoes.map(e => (e.funcao || '').trim()).filter(Boolean))]
        });
        if (App.nivelInicial) { App.editor.abrirNivel(App.nivelInicial); App.nivelInicial = null; }
        else { const g = noGlobal(PC.estrutura(App.estEditando)); if (g && funcoesFilhas(PC.estrutura(App.estEditando), g.id).length) App.editor.abrirNivel(g.id); }
    }
};

Object.assign(ACOES, {
    'est-editar': b => { App.estEditando = b.dataset.id; renderPagina(true); },
    'est-escolher': b => { PC.p.estruturaEscolhida = b.dataset.id; App.estEditando = b.dataset.id; salvar(); renderPagina(true); avisar('Estrutura escolhida: as próximas etapas usam as funções dela.'); },
    'est-duplicar': () => {
        const p = PC.p, est = PC.estrutura(App.estEditando);
        const { estrutura, mapa } = duplicarEstrutura(est, `Estrutura ${p.estruturas.length + 1}`);
        estrutura.descricao = '';
        // os princípios já pesquisados acompanham as funções copiadas
        Object.entries(mapa).forEach(([velho, novo]) => { if (p.principios[velho]) p.principios[novo] = p.principios[velho].map(x => Object.assign({}, x, { id: uid('pr') })); });
        p.estruturas.push(estrutura); App.estEditando = estrutura.id;
        salvar(); renderPagina(true); avisar('Cópia criada. Mude algo nela (ordem, fronteira, divisão das funções) para comparar.');
    },
    'est-nova': () => { const p = PC.p; const e = montarEstruturaInicial(p, []); e.nome = `Estrutura ${p.estruturas.length + 1}`; p.estruturas.push(e); App.estEditando = e.id; salvar(); renderPagina(true); },
    'est-excluir': () => {
        const p = PC.p, est = PC.estrutura(App.estEditando);
        if (!confirm(`Excluir "${est.nome}" e os princípios das funções dela?`)) return;
        est.nos.filter(n => n.tipo === 'funcao').forEach(n => { delete p.principios[n.id]; p.variantes.forEach(v => delete v.escolhas[n.id]); });
        p.estruturas = p.estruturas.filter(e => e.id !== est.id);
        if (p.estruturaEscolhida === est.id) p.estruturaEscolhida = p.estruturas[0].id;
        App.estEditando = p.estruturaEscolhida; salvar(); renderPagina(true);
    },
    'est-abrir-nivel': b => {
        const est = PC.estrutura(App.estEditando || PC.p.estruturaEscolhida);
        const n = est.nos.find(x => x.id === b.dataset.id);
        if (!n || !App.editor) return;
        App.editor.abrirNivel(n.pai || null); App.editor.sel = { tipo: 'no', id: n.id }; App.editor.render();
        $('#editor-estrutura').scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    'est-svgs': async () => {
        const est = PC.estrutura(App.estEditando);
        const zip = new JSZip();
        niveisComConteudo(est).forEach(nv => zip.file(nomeSeguro(nv.titulo) + '.svg', svgNivelCompleto(est, nv.pai, nv.titulo)));
        baixarArquivo(await zip.generateAsync({ type: 'blob' }), nomeSeguro(est.nome) + '-diagramas.zip');
    },
    'fer-custos-espec': () => {
        const p = PC.p; let n = 0;
        p.especificacoes.filter(e => e.ehCusto).forEach(e => { if (!p.selecaoEstrutura.custos.some(c => c.especId === e.id)) { p.selecaoEstrutura.custos.push({ id: uid('ec'), descricao: e.descricao, peso: Math.round((e.peso || 0) * 1000) / 10 || 1, especId: e.id }); n++; } });
        salvar(); renderPagina(true); avisar(n ? `${n} item(ns) de custo trazido(s).` : 'Nenhuma especificação marcada como custo no Escopo (coluna "Custo").');
    },
    'fer-custo-add': () => { PC.p.selecaoEstrutura.custos.push({ id: uid('ec'), descricao: '', peso: 1 }); salvar(); renderPagina(true); },
    'fer-custo-del': b => { PC.p.selecaoEstrutura.custos = PC.p.selecaoEstrutura.custos.filter(c => c.id !== b.dataset.id); salvar(); renderPagina(true); }
});

// ============================================================================
// 4 PRINCÍPIOS DE SOLUÇÃO
// ============================================================================

function selectMetodo(campo, valor) {
    return `<select data-campo="${campo}" aria-label="Método de busca"><option value="">Método de busca…</option>
        ${Object.values(METODOS_BUSCA).map(g => `<optgroup label="${escAttr(g.rotulo)}">${g.itens.map(m => `<option ${valor === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}</optgroup>`).join('')}
        ${valor && !Object.values(METODOS_BUSCA).some(g => g.itens.includes(valor)) ? `<option selected>${esc(valor)}</option>` : ''}</select>`;
}

function htmlQuadroMetodos() {
    return `<div class="tabela-rolagem"><table class="tabela"><thead><tr>${Object.values(METODOS_BUSCA).map(g => `<th>${esc(g.rotulo)}</th>`).join('')}</tr></thead>
        <tbody><tr>${Object.values(METODOS_BUSCA).map(g => `<td><ul>${g.itens.map(m => `<li>${esc(m)}</li>`).join('')}</ul></td>`).join('')}</tr></tbody></table></div>
        <p class="nota">Quadro 1 — Métodos de busca por princípios de solução (Reis, 2003, apud Spagnolo, 2011).</p>`;
}

PAGINAS.principios = {
    titulo: 'Princípios de solução',
    sub: 'Para cada função elementar, levante princípios de solução diferentes entre si. O catálogo já sugere os conhecidos; acrescente fotos, esboços e os seus.',
    render(p) {
        const est = estEscolhida();
        const folhas = funcoesFolha(est);
        if (!est || !folhas.length) return `<section class="card">${vazio('Monte primeiro a <a href="#/estrutura">estrutura funcional</a>: as funções elementares viram as linhas desta etapa e da matriz morfológica.')}</section>`;
        const semNada = folhas.filter(f => !principiosDe(p, f.id).length).length;
        return `
        <section class="card">
            <div class="card-topo"><h2>${folhas.length} funções elementares · estrutura "${esc(est.nome)}"</h2>
                <button type="button" class="btn btn-primary btn-sm" data-acao="pr-catalogo-todas">Pré-preencher com o catálogo</button></div>
            <p class="nota">${semNada ? `${semNada} função(ões) ainda sem princípios. ` : ''}O pré-preenchimento acrescenta princípios conhecidos para cada função (marcados como <span class="selo-cat">catálogo</span>); apague os que não servem. A ordem conta: deixe os mais adequados primeiro (Roozenburg e Eekels, 1995).</p>
            ${dica(htmlQuadroMetodos(), 'Métodos de busca (Quadro 1)')}
        </section>
        ${htmlCartaoIA(p)}
        ${htmlCartaoBiblioteca()}
        ${htmlIdeiasSoltas(p, est)}
        ${folhas.map(f => {
            const prs = principiosDe(p, f.id);
            const cad = ancestrais(est, f.id).slice(1, -1).filter(n => !n.global);
            const sug = sugerirPrincipios(f.nome).filter(s => !prs.some(x => semAcento(x.nome) === semAcento(s.nome)));
            const bib = sugerirDaBiblioteca(f.nome).filter(s => !prs.some(x => semAcento(x.nome) === semAcento(s.nome)));
            return `<section class="card funcao-principios" id="f-${f.id}">
                <div class="card-topo"><h2><span class="num-f">F${esc(numeroFuncao(est, f.id))}</span> ${esc(f.nome || 'função sem nome')}</h2>
                    <span class="contador">${prs.length} princípio(s)</span></div>
                ${cad.length ? `<p class="nota">Dentro de: ${cad.map(n => esc(n.nome)).join(' › ')}</p>` : ''}
                <div class="grade-principios">
                ${prs.map((x, i) => `<article class="principio">
                    <div class="principio-foto">${x.imagem ? `${imgTag(x.imagem, x.nome)}<div class="foto-acoes"><button type="button" data-acao="pr-foto" data-f="${f.id}" data-id="${x.id}">Trocar</button><button type="button" data-acao="pr-foto-del" data-f="${f.id}" data-id="${x.id}">Remover</button></div>`
                        : `<div class="foto-vazia">
                            <button type="button" class="so-toque" data-acao="pr-foto" data-cam="1" data-f="${f.id}" data-id="${x.id}">📷<span>Tirar foto</span></button>
                            <button type="button" data-acao="pr-foto" data-f="${f.id}" data-id="${x.id}">🖼<span>Imagem</span></button>
                            <button type="button" data-acao="pr-desenho" data-f="${f.id}" data-id="${x.id}">✏<span>Desenhar</span></button></div>`}</div>
                    <div class="principio-campos">
                        <div class="principio-linha"><span class="ordem">${i + 1}</span><input type="text" data-campo="principios.${f.id}#${x.id}.nome" value="${escAttr(x.nome)}" maxlength="120" aria-label="Princípio de solução" placeholder="Nome do princípio">${x.origem && x.origem !== 'manual' ? `<span class="selo-cat selo-${x.origem}" title="Origem">${esc(ORIGENS_PRINCIPIO[x.origem] || x.origem)}</span>` : ''}</div>
                        <textarea rows="2" data-campo="principios.${f.id}#${x.id}.descricao" maxlength="600" placeholder="Como funciona, vantagens e limitações" aria-label="Descrição">${esc(x.descricao)}</textarea>
                        ${selectMetodo(`principios.${f.id}#${x.id}.metodo`, x.metodo)}
                        <select data-campo="principios.${f.id}#${x.id}.maturidade" aria-label="Maturidade" class="resp-mat-${x.maturidade || 'vazia'}" data-rerender>
                            <option value="">Maturidade (para o TRL)…</option>${Object.entries(MATURIDADES).map(([k, m]) => `<option value="${k}" ${x.maturidade === k ? 'selected' : ''}>${esc(m.nome)} · TRL ${m.trl}</option>`).join('')}</select>
                        <div class="principio-custo"><select data-campo="principios.${f.id}#${x.id}.custo" data-rerender aria-label="Custo">
                            <option value="">Custo…</option>${Object.entries(CUSTOS).map(([k, c]) => `<option value="${k}" ${x.custo === k ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select>
                            <input type="number" min="0" step="0.01" data-campo="principios.${f.id}#${x.id}.custoValor" data-tipo="num" value="${x.custoValor ?? ''}" placeholder="R$ (opcional)" aria-label="Custo em reais"></div>
                        <details class="principio-mais"><summary>${x.concorrentes.length ? `Usado por: ${esc(x.concorrentes.join(', '))}` : 'Patentes e mais informações'}</summary>
                            ${htmlLinksPatentes(x.nome, f.nome)}
                            ${x.vantagens ? `<p><b>+</b> ${esc(x.vantagens)}</p>` : ''}${x.desvantagens ? `<p><b>−</b> ${esc(x.desvantagens)}</p>` : ''}
                            ${x.fonte ? `<p>Fonte: ${linkOuTexto(x.fonte)}</p>` : ''}${x.imagemUrl && !x.imagem ? `<p><a href="${escAttr(x.imagemUrl)}" target="_blank" rel="noopener">🔗 ver imagem indicada pela IA</a></p>` : ''}</details>
                        <div class="principio-acoes">
                            <button type="button" class="btn-icone" data-acao="pr-mover" data-f="${f.id}" data-id="${x.id}" data-d="-1" ${i ? '' : 'disabled'} title="Mais adequado (para a esquerda)" aria-label="Mover para antes">◀</button>
                            <button type="button" class="btn-icone" data-acao="pr-mover" data-f="${f.id}" data-id="${x.id}" data-d="1" ${i < prs.length - 1 ? '' : 'disabled'} title="Menos adequado" aria-label="Mover para depois">▶</button>
                            <button type="button" class="btn-icone perigo" data-acao="pr-del" data-f="${f.id}" data-id="${x.id}" title="Excluir" aria-label="Excluir">✕</button>
                        </div>
                    </div></article>`).join('')}
                    <button type="button" class="principio-novo" data-acao="pr-add" data-f="${f.id}">+ Princípio</button>
                </div>
                ${bib.length ? `<div class="chips"><span class="chips-rotulo">Da biblioteca da equipe:</span>${bib.map(s => `<button type="button" class="chip chip-bib" data-acao="pr-bib" data-f="${f.id}" data-nome="${escAttr(s.nome)}" title="${escAttr((s.descricao || '') + (s.projeto ? ' — usado em ' + s.projeto : ''))}">+ ${esc(s.nome)}</button>`).join('')}</div>` : ''}
                ${sug.length ? `<div class="chips"><span class="chips-rotulo">Do catálogo:</span>${sug.map(s => `<button type="button" class="chip" data-acao="pr-sug" data-f="${f.id}" data-nome="${escAttr(s.nome)}" data-desc="${escAttr(s.descricao)}" title="${escAttr(s.descricao)}">+ ${esc(s.nome)}</button>`).join('')}</div>` : ''}
            </section>`;
        }).join('')}`;
    }
};

function linkOuTexto(t) {
    const u = String(t || '').trim();
    return /^https?:\/\/\S+$/i.test(u) ? `<a href="${escAttr(u)}" target="_blank" rel="noopener">${esc(u.length > 70 ? u.slice(0, 67) + '…' : u)}</a>` : esc(u);
}

/** Ideias do caderno do QFD que não ficaram ligadas a nenhuma função (para o usuário pôr onde quiser). */
function htmlIdeiasSoltas(p, est) {
    const usadas = new Set(Object.values(p.principios).flat().map(x => semAcento(x.nome)));
    const soltas = p.ideiasQFD.filter(i => !usadas.has(semAcento(i.titulo)));
    if (!soltas.length) return '';
    const folhas = funcoesFolha(est);
    return `<section class="card"><h2>💡 Ideias do QFD ainda sem função</h2><p class="nota">Vieram do caderno de ideias do QFD. Escolha a função e clique para virar princípio.</p>
        <ul class="lista-incomp">${soltas.map(i => `<li><b>${esc(i.titulo)}</b>${i.descricao ? ` — <small>${esc(i.descricao)}</small>` : ''}
            <select data-ideia="${i.id}" aria-label="Função"><option value="">Pôr na função…</option>${folhas.map(f => `<option value="${f.id}">F${esc(numeroFuncao(est, f.id))} ${esc(f.nome)}</option>`).join('')}</select></li>`).join('')}</ul></section>`;
}

PAGINAS.principios.depois = raiz => {
    raiz.addEventListener('change', e => {
        const s = e.target.closest('[data-ideia]');
        if (!s || !s.value) return;
        const p = PC.p, i = p.ideiasQFD.find(x => x.id === s.dataset.ideia);
        principiosDe(p, s.value).push({ id: uid('pr'), nome: i.titulo, descricao: i.descricao, imagem: null, metodo: 'Brainstorming', sugerido: true, origem: 'qfd', maturidade: '', concorrentes: [], fonte: 'Caderno de ideias do QFD', imagemUrl: '', vantagens: '', desvantagens: '' });
        salvar(); renderPagina(true);
    });
};

function acharPr(fid, id) { return principiosDe(PC.p, fid).find(x => x.id === id); }

Object.assign(ACOES, {
    'pr-add': b => {
        const l = principiosDe(PC.p, b.dataset.f);
        const x = { id: uid('pr'), nome: '', descricao: '', imagem: null, metodo: '', sugerido: false, origem: 'manual', maturidade: '', concorrentes: [], fonte: '', imagemUrl: '', vantagens: '', desvantagens: '' };
        l.push(x); salvar(); renderPagina(true);
        const el = $(`[data-campo="principios.${b.dataset.f}#${x.id}.nome"]`); if (el) el.focus();
    },
    'pr-sug': b => { principiosDe(PC.p, b.dataset.f).push({ id: uid('pr'), nome: b.dataset.nome, descricao: b.dataset.desc || '', imagem: null, metodo: 'Catálogo de projeto', sugerido: true, origem: 'catalogo', maturidade: 'mercado', concorrentes: [], fonte: '', imagemUrl: '', vantagens: '', desvantagens: '' }); salvar(); renderPagina(true); },
    'pr-bib': b => {
        const i = sugerirDaBiblioteca(PC.estrutura().nos.find(n => n.id === b.dataset.f).nome, 50).find(x => x.nome === b.dataset.nome);
        if (!i) return;
        principiosDe(PC.p, b.dataset.f).push({ id: uid('pr'), nome: i.nome, descricao: i.descricao, imagem: null, metodo: i.metodo || 'Análise de sistemas técnicos existentes', sugerido: true, origem: 'biblioteca', maturidade: i.maturidade, custo: i.custo, custoValor: null, concorrentes: i.concorrentes, fonte: i.fonte || (i.projeto ? 'Projeto ' + i.projeto : ''), imagemUrl: '', vantagens: '', desvantagens: '' });
        salvar(); renderPagina(true);
    },
    'pr-catalogo-todas': () => {
        const p = PC.p; let n = 0;
        funcoesFolha(estEscolhida()).forEach(f => {
            const l = principiosDe(p, f.id);
            sugerirPrincipios(f.nome).forEach(s => { if (!l.some(x => semAcento(x.nome) === semAcento(s.nome))) { l.push({ id: uid('pr'), nome: s.nome, descricao: s.descricao, imagem: null, metodo: 'Catálogo de projeto', sugerido: true, origem: 'catalogo', maturidade: 'mercado', concorrentes: [], fonte: '', imagemUrl: '', vantagens: '', desvantagens: '' }); n++; } });
        });
        salvar(); renderPagina(true);
        avisar(n ? `${n} princípio(s) acrescentado(s) do catálogo. Apague os que não servem.` : 'O catálogo não tem sugestões novas para estas funções. Use os métodos do Quadro 1.');
    },
    'pr-del': async b => {
        const p = PC.p, x = acharPr(b.dataset.f, b.dataset.id);
        if (!x) return;
        if (x.nome && !confirm(`Excluir o princípio "${x.nome}"?`)) return;
        if (x.imagem) await Imagens.apagar(x.imagem);
        p.principios[b.dataset.f] = principiosDe(p, b.dataset.f).filter(y => y.id !== x.id);
        p.incompatibilidades = p.incompatibilidades.filter(i => i.a !== x.id && i.b !== x.id);
        p.variantes.forEach(v => { if (v.escolhas[b.dataset.f] === x.id) delete v.escolhas[b.dataset.f]; });
        salvar(); renderPagina(true);
    },
    'pr-mover': b => {
        const l = principiosDe(PC.p, b.dataset.f), i = l.findIndex(x => x.id === b.dataset.id), j = i + +b.dataset.d;
        if (i < 0 || j < 0 || j >= l.length) return;
        [l[i], l[j]] = [l[j], l[i]]; salvar(); renderPagina(true);
    },
    'pr-desenho': async b => {
        const x = acharPr(b.dataset.f, b.dataset.id);
        const arq = await abrirEsboco(`Esboço: ${x.nome || 'princípio de solução'}`);
        if (!arq) return;
        const id = await Imagens.salvar(arq, x.nome);
        if (x.imagem) await Imagens.apagar(x.imagem);
        x.imagem = id; salvar(); renderPagina(true);
    },
    'pr-foto': async b => {
        const arq = await escolherArquivo(b.dataset.cam ? '#arq-camera' : '#arq-imagem');
        if (!arq) return;
        const x = acharPr(b.dataset.f, b.dataset.id);
        const id = await Imagens.salvar(arq, x.nome);
        if (x.imagem) await Imagens.apagar(x.imagem);
        x.imagem = id; salvar(); renderPagina(true);
    },
    'pr-foto-del': async b => { const x = acharPr(b.dataset.f, b.dataset.id); if (x.imagem) await Imagens.apagar(x.imagem); x.imagem = null; salvar(); renderPagina(true); }
});

// ============================================================================
// 5 MATRIZ MORFOLÓGICA
// ============================================================================

/** Escolhe n combinações bem diferentes entre si (para montar concepções iniciais). */
function combinacoesDiversas(combos, n) {
    if (!combos.length) return [];
    const out = [combos[0]];
    const dist = (a, b) => Object.keys(a.escolhas).filter(k => a.escolhas[k] !== b.escolhas[k]).length;
    while (out.length < n) {
        let melhor = null, md = -1;
        combos.forEach(c => { if (out.includes(c)) return; const d = Math.min(...out.map(o => dist(o, c))) - c.custo * 0.01; if (d > md) { md = d; melhor = c; } });
        if (!melhor || md <= 0) break;
        out.push(melhor);
    }
    return out;
}

function novaVariante(p, escolhas = {}) {
    const i = p.variantes.length;
    const v = { id: uid('vr'), nome: `Concepção ${i + 1}`, cor: CORES_VARIANTES.find(c => !p.variantes.some(x => x.cor === c)) || CORES_VARIANTES[i % CORES_VARIANTES.length], escolhas: Object.assign({}, escolhas), descricao: '' };
    p.variantes.push(v);
    return v;
}

PAGINAS.matriz = {
    titulo: 'Matriz morfológica',
    sub: 'Combine um princípio de cada função para formar concepções. Escolha a concepção ativa e clique nos princípios; as linhas coloridas mostram cada combinação.',
    render(p) {
        const est = estEscolhida();
        const folhas = funcoesFolha(est);
        if (!est || !folhas.length) return `<section class="card">${vazio('Monte primeiro a <a href="#/estrutura">estrutura funcional</a>.')}</section>`;
        const nCol = Math.max(1, ...folhas.map(f => principiosDe(p, f.id).length));
        if (!App.varAtiva || !p.variantes.some(v => v.id === App.varAtiva)) App.varAtiva = p.variantes[0] ? p.variantes[0].id : null;
        const ativa = p.variantes.find(v => v.id === App.varAtiva);
        const total = totalCombinacoes(p, est);
        const conflitosAtiva = ativa ? conflitosVariante(p, ativa).flat() : [];
        const linha = f => {
            const prs = principiosDe(p, f.id);
            const celulas = [];
            for (let i = 0; i < nCol; i++) {
                const x = prs[i];
                if (!x) { celulas.push(i === prs.length ? `<td class="mm-vazia"><button type="button" class="btn-link" data-acao="mm-add" data-f="${f.id}">+ princípio</button></td>` : '<td class="mm-vazia"></td>'); continue; }
                const quem = p.variantes.filter(v => v.escolhas[f.id] === x.id);
                const ehAtiva = ativa && ativa.escolhas[f.id] === x.id;
                celulas.push(`<td><button type="button" class="mm-cel ${ehAtiva ? 'escolhida' : ''} ${ehAtiva && conflitosAtiva.includes(x.id) ? 'conflito' : ''}" data-acao="mm-escolher" data-f="${f.id}" data-id="${x.id}"
                    data-mm="${f.id}|${x.id}" ${ehAtiva ? `style="--cor:${ativa.cor}"` : ''} title="${escAttr(x.descricao || x.nome)}">
                    ${x.imagem ? imgTag(x.imagem, x.nome, 'mm-img') : ''}<span>${esc(x.nome || 'sem nome')}</span>
                    ${quem.length ? `<i class="mm-pontos">${quem.map(v => `<b style="background:${v.cor}" title="${escAttr(v.nome)}"></b>`).join('')}</i>` : ''}
                    ${ehAtiva && conflitosAtiva.includes(x.id) ? '<em class="mm-alerta" title="Incompatível com outro princípio escolhido">⚠</em>' : ''}</button></td>`);
            }
            return `<tr><th scope="row"><span class="num-f">F${esc(numeroFuncao(est, f.id))}</span> ${esc(f.nome || 'sem nome')}</th>${celulas.join('')}</tr>`;
        };
        const todosPr = folhas.flatMap(f => principiosDe(p, f.id).map(x => ({ f, x })));
        const opPr = sel => `<option value="">Escolha…</option>${folhas.map(f => `<optgroup label="${escAttr(nomeFuncaoCompleto(est, f))}">${principiosDe(p, f.id).map(x => `<option value="${x.id}" ${sel === x.id ? 'selected' : ''}>${esc(x.nome || 'sem nome')}</option>`).join('')}</optgroup>`).join('')}`;
        const nomePr = id => { const x = acharPrincipio(p, id); return x ? x.nome : '?'; };
        return `
        <section class="card">
            <div class="card-topo"><h2>Concepções</h2>
                <div class="botoes">
                    <button type="button" class="btn btn-primary btn-sm" data-acao="mm-var-nova">+ Nova concepção</button>
                    ${!p.variantes.length && folhas.every(f => principiosDe(p, f.id).length) ? '<button type="button" class="btn btn-secondary btn-sm" data-acao="mm-auto">Montar 3 concepções automaticamente</button>' : ''}
                </div></div>
            ${p.variantes.length ? `<div class="variantes" role="radiogroup" aria-label="Concepção ativa">${p.variantes.map(v => {
                const falta = folhas.filter(f => !v.escolhas[f.id]).length, conf = conflitosVariante(p, v).length;
                return `<button type="button" role="radio" aria-checked="${v.id === App.varAtiva}" class="variante ${v.id === App.varAtiva ? 'ativa' : ''}" style="--cor:${v.cor}" data-acao="mm-var-ativar" data-id="${v.id}">
                    <b></b>${esc(v.nome)}<small>${falta ? `faltam ${falta}` : 'completa'}${conf ? ' · ⚠ incompatível' : ''}</small></button>`;
            }).join('')}</div>
            ${ativa ? `<div class="variante-edicao">
                <label>Nome <input type="text" data-campo="variantes#${ativa.id}.nome" value="${escAttr(ativa.nome)}" maxlength="60"></label>
                <label class="largo">Ideia desta concepção <input type="text" data-campo="variantes#${ativa.id}.descricao" value="${escAttr(ativa.descricao)}" maxlength="300" placeholder="Ex.: a mais simples e barata"></label>
                <label>Cor <input type="color" data-campo="variantes#${ativa.id}.cor" data-rerender value="${escAttr(ativa.cor)}"></label>
                <div class="botoes"><button type="button" class="btn btn-secondary btn-sm" data-acao="mm-var-dup">Duplicar</button><button type="button" class="btn btn-danger btn-sm" data-acao="mm-var-del">Excluir</button></div>
            </div>` : ''}` : vazio('Nenhuma concepção ainda. Crie uma e clique em um princípio por linha, ou peça para montar automaticamente.')}
        </section>

        <section class="card card-matriz">
            <div class="card-topo"><h2>Matriz</h2><span class="contador">${total.toLocaleString('pt-BR')} combinações possíveis</span></div>
            <div class="mm-rolagem"><div class="mm-envoltorio">
                <table class="matriz-morfologica"><thead><tr><th>Função</th>${Array.from({ length: nCol }, (_, i) => `<th>Princípio ${i + 1}</th>`).join('')}</tr></thead>
                <tbody>${folhas.map(linha).join('')}</tbody></table>
                <svg class="mm-linhas" aria-hidden="true"></svg>
            </div></div>
            <p class="nota">${ativa ? `Clique para escolher o princípio de cada função na <b style="color:${ativa.cor}">${esc(ativa.nome)}</b>; clique de novo para desmarcar.` : 'Crie uma concepção para começar a combinar.'} Para mudar fotos e descrições, vá a <a href="#/principios">Princípios de solução</a>.</p>
        </section>

        <div class="grade-2">
        <section class="card">
            <h2>Combinações sugeridas</h2>
            <p class="nota">Combina os princípios respeitando as incompatibilidades e dando preferência aos primeiros de cada linha (os mais adequados).</p>
            <button type="button" class="btn btn-secondary btn-sm" data-acao="mm-gerar">Sugerir combinações compatíveis</button>
            <div id="mm-sugestoes">${(App.combinacoes || []).map((c, i) => `<div class="combinacao"><ol>${folhas.filter(f => c.escolhas[f.id]).map(f => `<li><span class="num-f">F${esc(numeroFuncao(est, f.id))}</span> ${esc(nomePr(c.escolhas[f.id]))}</li>`).join('')}</ol>
                <button type="button" class="btn btn-primary btn-sm" data-acao="mm-usar" data-i="${i}">Usar como concepção</button></div>`).join('')}</div>
        </section>
        <section class="card">
            <h2>Incompatibilidades</h2>
            <p class="nota">Pares de princípios que não funcionam juntos (Pahl et al., 2005: combinar só princípios compatíveis).</p>
            ${todosPr.length > 1 ? `<div class="incomp-form">
                <select id="inc-a" aria-label="Princípio A">${opPr('')}</select><span>✕</span><select id="inc-b" aria-label="Princípio B">${opPr('')}</select>
                <input type="text" id="inc-nota" placeholder="Por quê? (opcional)" maxlength="160" aria-label="Motivo">
                <button type="button" class="btn btn-secondary btn-sm" data-acao="mm-inc-add">Marcar</button></div>` : ''}
            <ul class="lista-incomp">${p.incompatibilidades.map(i => `<li><b>${esc(nomePr(i.a))}</b> ✕ <b>${esc(nomePr(i.b))}</b>${i.nota ? ` — ${esc(i.nota)}` : ''} <button type="button" class="btn-icone" data-acao="mm-inc-del" data-id="${i.id}" aria-label="Excluir">✕</button></li>`).join('')}</ul>
        </section>
        </div>

        ${htmlCartaoIA(p, true)}
        ${p.variantes.length ? `<section class="card"><h2>Resumo das concepções</h2>
            <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Função</th>${p.variantes.map(v => `<th><span class="ponto" style="background:${v.cor}"></span>${esc(v.nome)}</th>`).join('')}</tr></thead>
            <tbody>${folhas.map(f => `<tr><td><span class="num-f">F${esc(numeroFuncao(est, f.id))}</span> ${esc(f.nome)}</td>${p.variantes.map(v => `<td>${v.escolhas[f.id] ? esc(nomePr(v.escolhas[f.id])) : '<span class="falta">—</span>'}</td>`).join('')}</tr>`).join('')}</tbody>
            <tfoot><tr><th>Custo estimado</th>${p.variantes.map(v => `<td>${esc(textoCusto(custoConcepcao(p, est, v)))}</td>`).join('')}</tr></tfoot></table></div>
            <p class="nota">O custo vem do campo "Custo" de cada princípio (Barato/Médio/Caro ou o valor em R$), em Princípios de solução.</p>
        </section>` : ''}
        ${dica(`<ol><li>Combine só princípios <b>compatíveis</b>.</li><li>Só os que atendem às <b>especificações</b> e ao orçamento.</li><li>Concentre-se nas combinações <b>promissoras</b> e registre o porquê.</li></ol><p>Critérios para limitar as combinações (Pahl et al., 2005).</p>`, 'Critérios para combinar')}`;
    },
    depois(raiz) {
        desenharLinhasMatriz();
        if (!App._mmResize) { App._mmResize = true; window.addEventListener('resize', () => { if (App.pagina === 'matriz') desenharLinhasMatriz(); }); }
        $$('.mm-img', raiz).forEach(img => img.addEventListener('load', desenharLinhasMatriz));
    }
};

/** Linhas que ligam os princípios escolhidos de cada concepção (como na matriz feita à mão). */
function desenharLinhasMatriz() {
    const env = $('.mm-envoltorio'), svg = $('.mm-linhas');
    if (!env || !svg) return;
    const p = PC.p, est = estEscolhida(), folhas = funcoesFolha(est);
    const r0 = env.getBoundingClientRect();
    svg.setAttribute('width', env.scrollWidth); svg.setAttribute('height', env.scrollHeight);
    svg.setAttribute('viewBox', `0 0 ${env.scrollWidth} ${env.scrollHeight}`);
    const n = p.variantes.length;
    svg.innerHTML = p.variantes.map((v, k) => {
        const pts = folhas.map(f => v.escolhas[f.id] ? $(`[data-mm="${f.id}|${v.escolhas[f.id]}"]`, env) : null).filter(Boolean).map(el => {
            const r = el.getBoundingClientRect();
            return [r.left - r0.left + r.width / 2 + (k - (n - 1) / 2) * 6, r.top - r0.top + r.height / 2];
        });
        if (pts.length < 2) return '';
        const ativa = v.id === App.varAtiva;
        return `<polyline points="${pts.map(q => q.map(c => c.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${v.cor}" stroke-width="${ativa ? 4 : 2.5}" stroke-opacity="${ativa ? 0.9 : 0.55}" stroke-linejoin="round" stroke-linecap="round"/>` +
            pts.map(q => `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${ativa ? 5 : 3.5}" fill="${v.cor}"/>`).join('');
    }).join('');
}

Object.assign(ACOES, {
    'mm-var-nova': () => { const v = novaVariante(PC.p); App.varAtiva = v.id; salvar(); renderPagina(true); },
    'mm-var-ativar': b => { App.varAtiva = b.dataset.id; renderPagina(true); },
    'mm-var-dup': () => { const p = PC.p, a = p.variantes.find(v => v.id === App.varAtiva); const v = novaVariante(p, a.escolhas); v.nome = a.nome + ' (variação)'; App.varAtiva = v.id; salvar(); renderPagina(true); },
    'mm-var-del': () => {
        const p = PC.p, a = p.variantes.find(v => v.id === App.varAtiva);
        if (!confirm(`Excluir "${a.nome}"?`)) return;
        p.variantes = p.variantes.filter(v => v.id !== a.id);
        ['viabilidade'].forEach(k => delete p.selecao[k][a.id]);
        delete p.selecao.tecnologia.respostas[a.id]; delete p.selecao.passa.respostas[a.id]; delete p.selecao.avaliacao.notas[a.id];
        if (p.selecao.avaliacao.referencia === a.id) p.selecao.avaliacao.referencia = null;
        if (p.concepcao.varianteId === a.id) p.concepcao.varianteId = null;
        App.varAtiva = null; salvar(); renderPagina(true);
    },
    'mm-escolher': b => {
        const p = PC.p;
        let v = p.variantes.find(x => x.id === App.varAtiva);
        if (!v) { v = novaVariante(p); App.varAtiva = v.id; }
        if (v.escolhas[b.dataset.f] === b.dataset.id) delete v.escolhas[b.dataset.f]; else v.escolhas[b.dataset.f] = b.dataset.id;
        salvar(); renderPagina(true);
    },
    'mm-add': b => {
        const nome = prompt('Nome do novo princípio de solução:');
        if (!nome || !nome.trim()) return;
        principiosDe(PC.p, b.dataset.f).push({ id: uid('pr'), nome: nome.trim(), descricao: '', imagem: null, metodo: '', sugerido: false, origem: 'manual', maturidade: '', concorrentes: [], fonte: '', imagemUrl: '', vantagens: '', desvantagens: '' });
        salvar(); renderPagina(true);
    },
    'mm-gerar': () => {
        const p = PC.p, est = estEscolhida();
        const existentes = new Set(p.variantes.map(v => JSON.stringify(Object.keys(v.escolhas).sort().map(k => v.escolhas[k]))));
        App.combinacoes = gerarCombinacoes(p, est, 60).filter(c => !existentes.has(JSON.stringify(Object.keys(c.escolhas).sort().map(k => c.escolhas[k])))).slice(0, 6);
        renderPagina(true);
        if (!App.combinacoes.length) avisar('Nenhuma combinação compatível nova. Acrescente princípios ou revise as incompatibilidades.', 'erro');
    },
    'mm-usar': b => { const c = App.combinacoes[+b.dataset.i]; const v = novaVariante(PC.p, c.escolhas); App.varAtiva = v.id; App.combinacoes.splice(+b.dataset.i, 1); salvar(); renderPagina(true); },
    'mm-auto': () => {
        const p = PC.p, est = estEscolhida();
        const cs = combinacoesDiversas(gerarCombinacoes(p, est, 400), 3);
        cs.forEach(c => novaVariante(p, c.escolhas));
        App.varAtiva = p.variantes[0] ? p.variantes[0].id : null;
        salvar(); renderPagina(true);
        avisar(cs.length ? `${cs.length} concepção(ões) montada(s), bem diferentes entre si. Ajuste à vontade.` : 'Não há combinações compatíveis.', cs.length ? 'ok' : 'erro');
    },
    'mm-inc-add': () => {
        const a = $('#inc-a').value, b = $('#inc-b').value, nota = $('#inc-nota').value.trim();
        if (!a || !b || a === b) { avisar('Escolha dois princípios diferentes.', 'erro'); return; }
        const p = PC.p;
        if (incompativeis(p, a, b)) { avisar('Este par já está marcado.'); return; }
        const fa = acharPrincipio(p, a), fb = acharPrincipio(p, b);
        if (fa.funcId === fb.funcId) { avisar('Os dois são da mesma função: uma concepção nunca usa os dois juntos.', 'erro'); return; }
        p.incompatibilidades.push({ id: uid('ic'), a, b, nota });
        salvar(); renderPagina(true);
    },
    'mm-inc-del': b => { PC.p.incompatibilidades = PC.p.incompatibilidades.filter(i => i.id !== b.dataset.id); salvar(); renderPagina(true); }
});

// ============================================================================
// 6 SELEÇÃO DA CONCEPÇÃO (Reis, 2003)
// ============================================================================

const ESTADOS_VIAB = { viavel: 'Viável', condicional: 'Condicionalmente viável', nao: 'Não viável' };

/**
 * Ida e volta com o app MCDA-C (mesmo site): as concepções e os critérios vão, e o ranking volta, pelo armazenamento do navegador.
 * É um apoio à decisão: não troca os quatro filtros nem escolhe a concepção sozinho.
 */
const MCDAC = { url: 'https://marlonsigales.github.io/metodologia-multicriterio-de-apoio-a-decisao/index.html', ida: 'mcdac_receber', volta: 'mcdac_resultado' };
function htmlMcdac(p) {
    const m = p.selecao.mcdac, crit = p.selecao.avaliacao.criterios.filter(c => (c.texto || '').trim()), pode = p.variantes.length >= 2 && crit.length >= 2;
    return `<section class="card">
            <h2>Decisão multicritério no MCDA-C (opcional)</h2>
            <p class="nota">Quando as concepções ficam parecidas na matriz, o MCDA-C compara com escalas e pesos justificados. As concepções e os critérios da matriz acima já vão preenchidos; no fim, use lá "Enviar ao Projeto Conceitual" e traga o ranking aqui.</p>
            <div class="botoes"><button type="button" class="btn btn-secondary btn-sm" data-acao="mcdac-ida" ${pode ? '' : 'disabled'}>Avaliar no MCDA-C ↗</button>
                <button type="button" class="btn btn-secondary btn-sm" data-acao="mcdac-volta">Trazer o ranking</button>${m ? '<button type="button" class="btn btn-secondary btn-sm" data-acao="mcdac-tirar">Remover</button>' : ''}</div>
            ${pode ? '' : '<p class="nota">Precisa de pelo menos 2 concepções e 2 critérios na matriz de avaliação.</p>'}
            ${m ? `<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Ordem</th><th>Concepção</th><th>Pontuação global</th></tr></thead><tbody>${m.notas.map((x, i) => `<tr><td class="col-num">${i + 1}º</td><td>${esc(x.nome)}${p.variantes.some(v => v.nome.trim() === x.nome) ? '' : ' <span class="pequeno">(não está mais entre as concepções)</span>'}</td><td class="col-num">${(+x.v).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}</td></tr>`).join('')}</tbody></table></div>
            <p class="nota">Trazido em ${esc(new Date(m.quando).toLocaleString('pt-BR'))}. Neutro = 0 e Bom = 100.</p>` : ''}
        </section>`;
}

PAGINAS.selecao = {
    titulo: 'Seleção da concepção',
    sub: 'Quatro filtros em sequência (Reis, 2003): só segue para o próximo a concepção que passou no anterior. As promissoras são evoluídas (massa, dimensões, custo, esboço) e avaliadas de novo pelas especificações.',
    render(p) {
        if (!p.variantes.length) return `<section class="card">${vazio('Monte as concepções na <a href="#/matriz">matriz morfológica</a> primeiro.')}</section>`;
        const s = p.selecao, r = resultadoSelecao(p);
        const R = id => r.find(x => x.id === id);
        const cab = (filtro) => p.variantes.map(v => `<th class="${filtro && !filtro(R(v.id)) ? 'fora' : ''}"><span class="ponto" style="background:${v.cor}"></span>${esc(v.nome)}</th>`).join('');
        const desc = v => { const est = estEscolhida(); return funcoesFolha(est).filter(f => v.escolhas[f.id]).map(f => (acharPrincipio(p, v.escolhas[f.id]) || {}).nome).join(' · '); };
        const respSel = (campo, val, ops, ativo) => ativo ? `<select data-campo="${campo}" data-rerender class="resp resp-${val || 'vazia'}">${['<option value="">—</option>'].concat(Object.entries(ops).map(([k, t]) => `<option value="${k}" ${val === k ? 'selected' : ''}>${t}</option>`)).join('')}</select>` : '<span class="fora">—</span>';
        const refOk = s.avaliacao.referencia && R(s.avaliacao.referencia) && R(s.avaliacao.referencia).etapa3;
        const naMatriz = p.variantes.filter(v => R(v.id).etapa3);
        const melhor = r.filter(x => x.promissora).sort((a, b) => b.ponderada - a.ponderada || b.soma - a.soma)[0];
        return `
        <section class="card">
            <h2>1. Julgamento da viabilidade</h2>
            <p class="nota">Avalie cada concepção pela experiência da equipe: viável, condicionalmente viável (depende de algo) ou não viável — e diga por quê.</p>
            <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Concepção</th><th>Princípios</th><th>Julgamento</th><th>Razão</th></tr></thead>
            <tbody>${p.variantes.map(v => { const vb = s.viabilidade[v.id] || {}; return `<tr><td><span class="ponto" style="background:${v.cor}"></span><b>${esc(v.nome)}</b></td><td class="pequeno">${esc(desc(v))}</td>
                <td>${respSel(`selecao.viabilidade.${v.id}.estado`, vb.estado, ESTADOS_VIAB, true)}</td>
                <td><input type="text" data-campo="selecao.viabilidade.${v.id}.razao" value="${escAttr(vb.razao || '')}" maxlength="300" aria-label="Razão"></td></tr>`; }).join('')}</tbody></table></div>
        </section>

        <section class="card">
            <div class="card-topo"><h2>2. Disponibilidade de tecnologia</h2><button type="button" class="btn btn-secondary btn-sm" data-acao="sel-perg-add" data-k="tecnologia">+ Pergunta</button></div>
            <p class="nota">Para as viáveis: a tecnologia está madura? Passa quem responder "sim" a pelo menos metade das perguntas.</p>
            <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Pergunta</th>${cab(x => x.etapa1)}<th></th></tr></thead>
            <tbody>${s.tecnologia.perguntas.map(q => `<tr><td><input type="text" data-campo="selecao.tecnologia.perguntas#${q.id}.texto" value="${escAttr(q.texto)}" aria-label="Pergunta"></td>
                ${p.variantes.map(v => `<td>${respSel(`selecao.tecnologia.respostas.${v.id}.${q.id}`, (s.tecnologia.respostas[v.id] || {})[q.id], { sim: 'Sim', nao: 'Não' }, R(v.id).etapa1)}</td>`).join('')}
                <td><button type="button" class="btn-icone" data-acao="sel-perg-del" data-k="tecnologia" data-id="${q.id}" aria-label="Excluir">✕</button></td></tr>`).join('')}</tbody></table></div>
        </section>

        <section class="card">
            <div class="card-topo"><h2>3. Exame passa / não passa</h2>
                <div class="botoes"><button type="button" class="btn btn-secondary btn-sm" data-acao="sel-passa-necess">Gerar perguntas das necessidades</button><button type="button" class="btn btn-secondary btn-sm" data-acao="sel-perg-add" data-k="passa">+ Pergunta</button></div></div>
            <p class="nota">As necessidades dos clientes viram perguntas de sim/talvez/não. Passa quem tiver "não" em no máximo um terço delas.</p>
            <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Pergunta</th>${cab(x => x.etapa2)}<th></th></tr></thead>
            <tbody>${s.passa.perguntas.map(q => `<tr><td><input type="text" data-campo="selecao.passa.perguntas#${q.id}.texto" value="${escAttr(q.texto)}" aria-label="Pergunta"></td>
                ${p.variantes.map(v => `<td>${respSel(`selecao.passa.respostas.${v.id}.${q.id}`, (s.passa.respostas[v.id] || {})[q.id], { sim: 'Sim', talvez: 'Talvez', nao: 'Não' }, R(v.id).etapa2)}</td>`).join('')}
                <td><button type="button" class="btn-icone" data-acao="sel-perg-del" data-k="passa" data-id="${q.id}" aria-label="Excluir">✕</button></td></tr>`).join('') || `<tr><td colspan="${p.variantes.length + 2}">Sem perguntas. Gere a partir das necessidades.</td></tr>`}</tbody></table></div>
        </section>

        <section class="card">
            <div class="card-topo"><h2>4. Matriz de avaliação</h2><button type="button" class="btn btn-secondary btn-sm" data-acao="sel-crit-add">+ Critério</button></div>
            <p class="nota">Compare com uma concepção de referência: <b>+</b> melhor, <b>S</b> igual, <b>−</b> pior. As que somarem mais que a referência são as promissoras.</p>
            <label class="campo-inline">Referência <select data-campo="selecao.avaliacao.referencia" data-tipo="nulo" data-rerender><option value="">Escolha…</option>${naMatriz.map(v => `<option value="${v.id}" ${s.avaliacao.referencia === v.id ? 'selected' : ''}>${esc(v.nome)}</option>`).join('')}</select></label>
            ${naMatriz.length ? '' : '<p class="aviso-inline">Nenhuma concepção passou nos filtros 1 a 3 ainda.</p>'}
            <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Critério</th><th>Peso</th>${cab(x => x.etapa3)}<th></th></tr></thead>
            <tbody>${s.avaliacao.criterios.map(c => `<tr><td><input type="text" data-campo="selecao.avaliacao.criterios#${c.id}.texto" value="${escAttr(c.texto)}" aria-label="Critério"></td>
                <td class="col-num"><input type="number" min="0" step="0.1" data-campo="selecao.avaliacao.criterios#${c.id}.peso" data-tipo="num" data-rerender value="${+c.peso || 0}" aria-label="Peso"></td>
                ${p.variantes.map(v => `<td>${v.id === s.avaliacao.referencia ? '<b class="ref">S</b>' : R(v.id).etapa3 && refOk
                    ? `<select data-campo="selecao.avaliacao.notas.${v.id}.${c.id}" data-tipo="num" data-rerender class="resp">${[['', '—'], ['1', '+'], ['0', 'S'], ['-1', '−']].map(([k, t]) => `<option value="${k}" ${String((s.avaliacao.notas[v.id] || {})[c.id] ?? '') === k ? 'selected' : ''}>${t}</option>`).join('')}</select>` : '<span class="fora">—</span>'}</td>`).join('')}
                <td><button type="button" class="btn-icone" data-acao="sel-crit-del" data-id="${c.id}" aria-label="Excluir">✕</button></td></tr>`).join('')}</tbody>
            <tfoot><tr><th colspan="2">Soma (+ menos −)</th>${p.variantes.map(v => `<td class="col-num">${R(v.id).etapa3 && refOk ? (v.id === s.avaliacao.referencia ? '0' : R(v.id).soma) : ''}</td>`).join('')}<td></td></tr>
            <tr><th colspan="2">Média ponderada</th>${p.variantes.map(v => `<td class="col-num">${R(v.id).etapa3 && refOk ? (v.id === s.avaliacao.referencia ? '0' : R(v.id).ponderada.toLocaleString('pt-BR', { maximumFractionDigits: 2 })) : ''}</td>`).join('')}<td></td></tr></tfoot></table></div>
        </section>

        ${htmlMcdac(p)}
        ${htmlEvolucao(p)}
        ${htmlAvaliacaoFinal(p)}
        <section class="card">
            <h2>Resultado</h2>
            <div class="tabela-rolagem"><table class="tabela tabela-resultado"><thead><tr><th>Concepção</th><th>1 Viabilidade</th><th>2 Tecnologia</th><th>3 Passa/não passa</th><th>4 Avaliação</th><th>Custo estimado</th><th></th></tr></thead>
            <tbody>${r.map(x => `<tr class="${melhor && melhor.id === x.id ? 'linha-melhor' : ''}"><td><span class="ponto" style="background:${x.cor}"></span><b>${esc(x.nome)}</b></td>
                <td>${x.viabilidade ? (x.etapa1 ? '✓ ' : '✗ ') + ESTADOS_VIAB[x.viabilidade] : '…'}</td>
                <td>${!x.etapa1 ? '' : x.respTec < x.nPerg ? `… ${x.respTec}/${x.nPerg}` : x.etapa2 ? `✓ ${x.naoTec} não` : `✗ ${x.naoTec} não`}</td>
                <td>${!x.etapa2 ? '' : x.respPassa < x.nPassa ? `… ${x.respPassa}/${x.nPassa}` : x.etapa3 ? `✓ ${x.naoPassa} não` : `✗ ${x.naoPassa} não`}</td>
                <td>${!x.etapa3 ? '' : x.ehRef ? 'referência' : refOk ? `${x.soma > 0 ? '+' : ''}${x.soma} (${x.ponderada.toLocaleString('pt-BR', { maximumFractionDigits: 2 })})` : '…'}</td>
                <td class="pequeno">${esc(textoCusto(custoConcepcao(p, estEscolhida(), p.variantes.find(v => v.id === x.id))))}</td>
                <td>${x.etapa3 ? (p.concepcao.varianteId === x.id ? '<span class="etapa-selo-ok">escolhida</span>' : `<button type="button" class="btn btn-secondary btn-sm" data-acao="sel-escolher" data-id="${x.id}">Escolher</button>`) : ''}</td></tr>`).join('')}</tbody></table></div>
            ${melhor ? `<p>Melhor avaliada: <b>${esc(melhor.nome)}</b>. ${p.concepcao.varianteId === melhor.id ? '' : `<button type="button" class="btn btn-primary btn-sm" data-acao="sel-escolher" data-id="${melhor.id}">Seguir com ${esc(melhor.nome)} →</button>`}</p>` : ''}
        </section>`;
    }
};

Object.assign(ACOES, {
    'sel-perg-add': b => { PC.p.selecao[b.dataset.k].perguntas.push({ id: uid('pp'), texto: '' }); salvar(); renderPagina(true); },
    'sel-perg-del': b => { const k = PC.p.selecao[b.dataset.k]; k.perguntas = k.perguntas.filter(q => q.id !== b.dataset.id); salvar(); renderPagina(true); },
    'sel-passa-necess': () => {
        const p = PC.p; let n = 0;
        p.necessidades.forEach(nc => { const t = perguntaDaNecessidade(nc.descricao); if (t && !p.selecao.passa.perguntas.some(q => q.texto === t)) { p.selecao.passa.perguntas.push({ id: uid('pp'), texto: t }); n++; } });
        if (!p.selecao.avaliacao.criterios.length) p.selecao.avaliacao.criterios = p.necessidades.map(nc => ({ id: uid('cr'), texto: nc.descricao, peso: Math.round((nc.peso || 0) * 1000) / 10 || 1 }));
        salvar(); renderPagina(true); avisar(n ? `${n} pergunta(s) criada(s).` : 'Sem necessidades novas (veja o Escopo).');
    },
    'mcdac-ida': () => {
        const p = PC.p, crit = p.selecao.avaliacao.criterios.filter(c => (c.texto || '').trim());
        try { localStorage.setItem(MCDAC.ida, JSON.stringify({ nome: `Concepção: ${p.projeto.nome || 'projeto'}`, alternativas: p.variantes.map(v => v.nome.trim()), criterios: crit.map(c => ({ nome: c.texto.trim(), peso: +c.peso || 0 })) })); }
        catch (e) { avisar('O navegador não deixou passar os dados ao MCDA-C.', 'erro'); return; }
        window.open(MCDAC.url, '_blank', 'noopener');
    },
    'mcdac-volta': () => {
        let d = null; try { d = JSON.parse(localStorage.getItem(MCDAC.volta) || 'null'); } catch (e) { d = null; }
        const nomes = PC.p.variantes.map(v => v.nome.trim());
        if (!d || !Array.isArray(d.notas) || !d.notas.length) { avisar('Ainda não há ranking enviado pelo MCDA-C neste navegador.', 'aviso'); return; }
        const notas = d.notas.filter(x => x && nomes.includes(x.nome) && isFinite(x.v)).map(x => ({ nome: String(x.nome), v: +x.v })).sort((a, b) => b.v - a.v);
        if (!notas.length) { avisar(`O último ranking do MCDA-C ("${d.nome || 'sem nome'}") não é destas concepções.`, 'aviso'); return; }
        PC.p.selecao.mcdac = { quando: +d.quando || Date.now(), notas }; salvar(); renderPagina(true); avisar(`Ranking trazido: ${notas.length} concepção(ões).`);
    },
    'mcdac-tirar': () => { PC.p.selecao.mcdac = null; salvar(); renderPagina(true); },
    'sel-crit-add': () => { PC.p.selecao.avaliacao.criterios.push({ id: uid('cr'), texto: '', peso: 1 }); salvar(); renderPagina(true); },
    'sel-crit-del': b => { const a = PC.p.selecao.avaliacao; a.criterios = a.criterios.filter(c => c.id !== b.dataset.id); salvar(); renderPagina(true); },
    'sel-escolher': b => { PC.p.concepcao.varianteId = b.dataset.id; salvar(); location.hash = '#/concepcao'; }
});

// ============================================================================
// 7 CONCEPÇÃO SELECIONADA
// ============================================================================

function rascunhoDescricao(p, v) {
    const est = estEscolhida();
    const partes = funcoesFolha(est).filter(f => v.escolhas[f.id]).map(f => { const x = acharPrincipio(p, v.escolhas[f.id]) || {}; return `${f.nome.charAt(0).toLowerCase() + f.nome.slice(1)} por ${x.nome ? x.nome.charAt(0).toLowerCase() + x.nome.slice(1) : '—'}`; });
    return `A concepção "${v.nome}" ${p.funcaoGlobal.nome ? 'cumpre a função global "' + p.funcaoGlobal.nome.toLowerCase() + '" ao ' : 'realiza as funções ao '}${partes.join('; ')}.${v.descricao ? ' ' + v.descricao.charAt(0).toUpperCase() + v.descricao.slice(1) + (/[.!?]$/.test(v.descricao) ? '' : '.') : ''}`;
}
const PROXIMOS_PASSOS_PADRAO = '- Definir as dimensões principais e o arranjo dos componentes\n- Fazer os desenhos de conjunto (esboço em escala)\n- Verificar as especificações críticas com cálculos preliminares\n- Incorporar os bons princípios das concepções descartadas\n- Planejar protótipo / modelo de testes para os pontos de maior risco';
/** Próximos passos conforme o tipo de projeto: os fluxos elétrico, de controle e embarcado reunidos na tese de Sigales (2025, seção 2.1). */
const PASSOS_POR_TIPO = {
    eletrico: '- Ciclo do projeto elétrico (Nilsson e Riedel, adaptado por Sigales, 2021): modelo do circuito → simulação (SPICE, Simulink) → protótipo físico → medição em bancada; repetir até atender às especificações\n- Escolher os componentes pelos limites de trabalho, de pico e de falha (tensão, corrente, potência dissipada, frequência), com fator de segurança',
    automacao: '- Controle (Nise): diagrama de blocos → esquema → modelo matemático (levantar em laboratório os parâmetros do motor ou da planta) → projetar e testar; se os requisitos forem conflitantes, reespecificar\n- Embarcado (Marwedel): separar o que é hardware e o que é software, reaproveitar módulos já validados (com controle de versões) e planejar testes de uso e de mau uso',
    agricola: '- Interface com a máquina: aproveitar o suporte padrão do fabricante quando existir (ex.: berço do dosador), para trocar sem modificar a máquina\n- Planejar o ensaio normatizado (ex.: ISO 7256-1 para dosadores) separado dos testes pontuais das especificações'
};
function proximosPassosPara(p) {
    const t = p.tipoProjeto, extra = t === 'misto' ? [PASSOS_POR_TIPO.eletrico, PASSOS_POR_TIPO.automacao] : PASSOS_POR_TIPO[t] ? [PASSOS_POR_TIPO[t]] : [];
    return [PROXIMOS_PASSOS_PADRAO].concat(extra).join('\n');
}

PAGINAS.concepcao = {
    titulo: 'Concepção selecionada',
    sub: 'Descreva a concepção escolhida, acrescente esboços e fotos e traga bons princípios das concepções descartadas (Spagnolo, 2011, etapa 6).',
    render(p) {
        if (!p.variantes.length) return `<section class="card">${vazio('Monte as concepções na <a href="#/matriz">matriz morfológica</a> e selecione uma na <a href="#/selecao">etapa 6</a>.')}</section>`;
        const v = p.variantes.find(x => x.id === p.concepcao.varianteId);
        const est = estEscolhida(), folhas = funcoesFolha(est);
        const c = p.concepcao;
        const naoUsados = v ? folhas.flatMap(f => principiosDe(p, f.id).filter(x => x.id !== v.escolhas[f.id]).map(x => ({ f, x }))) : [];
        return `
        <section class="card">
            <label class="campo-destaque">Concepção escolhida
                <select data-campo="concepcao.varianteId" data-tipo="nulo" data-rerender><option value="">Escolha…</option>${p.variantes.map(x => `<option value="${x.id}" ${x.id === c.varianteId ? 'selected' : ''}>${esc(x.nome)}</option>`).join('')}</select></label>
            ${!v ? '<p class="nota">Dica: a etapa 6 indica a melhor avaliada.</p>' : ''}
        </section>
        ${v ? `
        <section class="card">
            <h2>Princípios de solução da concepção</h2>
            <div class="grade-concepcao">${folhas.map(f => { const x = acharPrincipio(p, v.escolhas[f.id]); return `<figure class="concepcao-item">
                ${x && x.imagem ? imgTag(x.imagem, x.nome) : '<div class="sem-foto">sem foto</div>'}
                <figcaption><span class="num-f">F${esc(numeroFuncao(est, f.id))}</span> ${esc(f.nome)}<b>${x ? esc(x.nome) : '<span class="falta">não escolhido</span>'}</b></figcaption></figure>`; }).join('')}</div>
        </section>
        <section class="card">
            <div class="card-topo"><h2>Descrição</h2><button type="button" class="btn btn-secondary btn-sm" data-acao="conc-rascunho">Rascunhar a partir dos princípios</button></div>
            <textarea rows="6" data-campo="concepcao.descricao" placeholder="Como a concepção funciona, arranjo dos componentes, pontos fortes e riscos">${esc(c.descricao)}</textarea>
        </section>
        <section class="card">
            <div class="card-topo"><h2>Esboços e fotos</h2><div class="botoes">
                <button type="button" class="btn btn-primary btn-sm so-toque" data-acao="conc-img-add" data-cam="1">📷 Tirar foto</button>
                <button type="button" class="btn btn-secondary btn-sm" data-acao="conc-img-add">🖼 Acrescentar imagem</button>
                <button type="button" class="btn btn-secondary btn-sm" data-acao="conc-desenho">✏ Desenhar esboço</button></div></div>
            ${c.imagens.length ? `<div class="grade-esbocos">${c.imagens.map(im => `<figure class="esboco">${imgTag(im.id, im.legenda)}
                <input type="text" data-campo="concepcao.imagens#${im.id}.legenda" value="${escAttr(im.legenda || '')}" placeholder="Legenda" maxlength="160" aria-label="Legenda">
                <button type="button" class="btn-icone perigo" data-acao="conc-img-del" data-id="${im.id}" aria-label="Remover">✕</button></figure>`).join('')}</div>`
                : vazio('Fotografe um esboço feito à mão, um modelo ou uma referência. As imagens vão no ZIP e no relatório.')}
        </section>
        <section class="card">
            <h2>Complementos de outras concepções</h2>
            <p class="nota">Bons princípios das concepções descartadas que podem melhorar a escolhida.</p>
            ${naoUsados.length ? `<div class="incomp-form"><select id="comp-pr" aria-label="Princípio">${folhas.map(f => `<optgroup label="${escAttr(nomeFuncaoCompleto(est, f))}">${principiosDe(p, f.id).filter(x => x.id !== v.escolhas[f.id]).map(x => `<option value="${x.id}">${esc(x.nome)}</option>`).join('')}</optgroup>`).join('')}</select>
                <input type="text" id="comp-nota" placeholder="Como aproveitar" maxlength="200" aria-label="Como aproveitar"><button type="button" class="btn btn-secondary btn-sm" data-acao="conc-comp-add">Acrescentar</button></div>` : ''}
            <ul class="lista-incomp">${c.complementos.map(k => { const x = acharPrincipio(p, k.principioId); return `<li><b>${esc(x ? x.nome : '?')}</b>${k.nota ? ' — ' + esc(k.nota) : ''} <button type="button" class="btn-icone" data-acao="conc-comp-del" data-id="${k.id}" aria-label="Excluir">✕</button></li>`; }).join('')}</ul>
        </section>
        ${htmlFMEA(p)}
        <section class="card">
            <div class="card-topo"><h2>Próximos passos (evoluir a concepção)</h2>${c.proximosPassos ? '' : '<button type="button" class="btn btn-secondary btn-sm" data-acao="conc-passos">Sugerir</button>'}</div>
            <textarea rows="6" data-campo="concepcao.proximosPassos">${esc(c.proximosPassos)}</textarea>
            <a class="btn btn-primary" href="#/relatorio">Gerar o relatório →</a>
        </section>` : ''}`;
    }
};

Object.assign(ACOES, {
    'conc-rascunho': () => {
        const p = PC.p, v = p.variantes.find(x => x.id === p.concepcao.varianteId);
        if (p.concepcao.descricao.trim() && !confirm('Substituir o texto atual pelo rascunho?')) return;
        p.concepcao.descricao = rascunhoDescricao(p, v); salvar(); renderPagina(true);
    },
    'conc-passos': () => { PC.p.concepcao.proximosPassos = proximosPassosPara(PC.p); salvar(); renderPagina(true); },
    'conc-desenho': async () => {
        const arq = await abrirEsboco('Esboço da concepção');
        if (!arq) return;
        const id = await Imagens.salvar(arq, 'esboço');
        PC.p.concepcao.imagens.push({ id, legenda: 'Esboço ' + (PC.p.concepcao.imagens.length + 1) });
        salvar(); renderPagina(true);
    },
    'conc-img-add': async b => {
        const arq = await escolherArquivo(b && b.dataset.cam ? '#arq-camera' : '#arq-imagem');
        if (!arq) return;
        const id = await Imagens.salvar(arq, arq.name);
        PC.p.concepcao.imagens.push({ id, legenda: arq.name.replace(/\.[^.]+$/, '') });
        salvar(); renderPagina(true);
    },
    'conc-img-del': async b => { await Imagens.apagar(b.dataset.id); PC.p.concepcao.imagens = PC.p.concepcao.imagens.filter(i => i.id !== b.dataset.id); salvar(); renderPagina(true); },
    'conc-comp-add': () => { const id = $('#comp-pr').value; if (!id) return; PC.p.concepcao.complementos.push({ id: uid('cp'), principioId: id, nota: $('#comp-nota').value.trim() }); salvar(); renderPagina(true); },
    'conc-comp-del': b => { PC.p.concepcao.complementos = PC.p.concepcao.complementos.filter(k => k.id !== b.dataset.id); salvar(); renderPagina(true); }
});

// ============================================================================
// 8 RELATÓRIO
// ============================================================================

PAGINAS.relatorio = {
    titulo: 'Relatório',
    sub: 'Relatório completo do projeto conceitual. Para PDF, use Imprimir → Salvar como PDF. O ZIP leva o relatório, os dados, as fotos e os diagramas.',
    render(p) {
        return `<section class="card relatorio-acoes">
            <button type="button" class="btn btn-primary" data-acao="rel-imprimir">🖨 Imprimir / Salvar PDF</button>
            <button type="button" class="btn btn-secondary" data-acao="baixar-zip">⬇ Baixar ZIP completo</button>
            <button type="button" class="btn btn-secondary" data-acao="rel-html">Baixar só o relatório (HTML)</button>
        </section>
        <div id="relatorio-previa" class="relatorio-previa"><style>${RELATORIO_CSS}</style>${corpoRelatorio(p, { dataImg: true })}</div>`;
    }
};

Object.assign(ACOES, {
    'rel-imprimir': async () => { await hidratarImagens($('#relatorio-previa')); window.print(); },
    'rel-html': async () => {
        // HTML único, com as imagens embutidas (abre em qualquer lugar)
        const p = PC.p, mapa = {};
        for (const id of imagensUsadas(p)) {
            const r = await Imagens.ler(id);
            if (r && r.blob) mapa[id] = await new Promise(ok => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(r.blob); });
        }
        const rec = await carregarRecursos(), urls = {};
        for (const [n, b] of Object.entries(rec)) urls[n] = await blobParaDataUrl(b);
        baixarArquivo(new Blob([documentoRelatorio(p, id => mapa[id] || '', n => urls[n] || '')], { type: 'text/html' }), nomeSeguro(p.projeto.nome || 'projeto-conceitual') + '-relatorio.html');
    }
});

// ==== js/esboco.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * ESBOÇO À MÃO: tela de desenho com o dedo, a caneta ou o mouse (celular, tablet ou computador).
 * abrirEsboco(titulo) devolve um File PNG (ou null se a pessoa cancelar).
 */

'use strict';

function abrirEsboco(titulo = 'Desenhar esboço') {
    return new Promise(resolve => {
        const fundo = document.createElement('div');
        fundo.className = 'esb-fundo';
        fundo.innerHTML = `<div class="esb-janela" role="dialog" aria-modal="true" aria-label="${escAttr(titulo)}">
            <div class="esb-topo"><b>${esc(titulo)}</b><span class="esb-dica">Desenhe com o dedo, a caneta ou o mouse.</span></div>
            <div class="esb-ferramentas">
                ${[['#1d2b2b', 'Preto'], ['#b5462f', 'Vermelho'], ['#2f6fb3', 'Azul'], ['#409580', 'Verde']].map(([c, n], i) => `<button type="button" class="esb-cor ${i ? '' : 'ativa'}" data-cor="${c}" style="--c:${c}" aria-label="${n}" title="${n}"></button>`).join('')}
                <button type="button" class="esb-cor" data-cor="borracha" title="Borracha" aria-label="Borracha">⌫</button>
                <label class="esb-espessura">Traço <input type="range" min="1" max="16" value="3" aria-label="Espessura do traço"></label>
                <button type="button" class="btn btn-secondary btn-sm" data-esb="desfazer" title="Desfazer (Ctrl+Z)">↶ Desfazer</button>
                <button type="button" class="btn btn-secondary btn-sm" data-esb="refazer" title="Refazer (Ctrl+Y ou Ctrl+Shift+Z)">↷ Refazer</button>
                <button type="button" class="btn btn-secondary btn-sm" data-esb="limpar">Limpar</button>
            </div>
            <div class="esb-area"><canvas></canvas></div>
            <div class="esb-rodape">
                <button type="button" class="btn btn-secondary" data-esb="cancelar">Cancelar</button>
                <button type="button" class="btn btn-primary" data-esb="salvar">✓ Usar este desenho</button>
            </div></div>`;
        document.body.appendChild(fundo);
        document.body.classList.add('esb-aberto');
        const cv = fundo.querySelector('canvas'), area = fundo.querySelector('.esb-area');
        const W = 1200, H = 800;
        cv.width = W; cv.height = H;
        const g = cv.getContext('2d');
        const pinta = () => { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); };
        pinta();
        let cor = '#1d2b2b', esp = 3, desenhando = false, ultimo = null, mexeu = false;
        const historico = [], refazer = [];
        const foto = () => g.getImageData(0, 0, W, H);
        const guardar = () => { historico.push(foto()); if (historico.length > 30) historico.shift(); refazer.length = 0; };
        const desfazer = () => { const h = historico.pop(); if (h) { refazer.push(foto()); g.putImageData(h, 0, 0); } };
        const refaz = () => { const h = refazer.pop(); if (h) { historico.push(foto()); g.putImageData(h, 0, 0); } };
        const ponto = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
        cv.addEventListener('pointerdown', e => {
            e.preventDefault();
            guardar();
            desenhando = true; ultimo = ponto(e); mexeu = true;
            try { cv.setPointerCapture(e.pointerId); } catch (er) { /* ok */ }
            g.beginPath(); g.arc(ultimo.x, ultimo.y, (cor === 'borracha' ? esp * 4 : esp * (e.pressure > 0 && e.pointerType === 'pen' ? 0.5 + e.pressure : 1)) / 2, 0, Math.PI * 2);
            g.fillStyle = cor === 'borracha' ? '#fff' : cor; g.fill();
        });
        cv.addEventListener('pointermove', e => {
            if (!desenhando) return;
            const p = ponto(e);
            g.strokeStyle = cor === 'borracha' ? '#fff' : cor;
            g.lineWidth = cor === 'borracha' ? esp * 4 : esp * (e.pressure > 0 && e.pointerType === 'pen' ? 0.5 + e.pressure : 1);
            g.lineCap = 'round'; g.lineJoin = 'round';
            g.beginPath(); g.moveTo(ultimo.x, ultimo.y); g.lineTo(p.x, p.y); g.stroke();
            ultimo = p;
        });
        const fim = () => { desenhando = false; };
        cv.addEventListener('pointerup', fim); cv.addEventListener('pointercancel', fim); cv.addEventListener('pointerleave', fim);
        fundo.querySelector('input[type=range]').addEventListener('input', e => { esp = +e.target.value; });
        const fechar = (r) => { fundo.remove(); document.body.classList.remove('esb-aberto'); document.removeEventListener('keydown', tecla); resolve(r); };
        const tecla = e => {
            if (e.key === 'Escape') { fechar(null); return; }
            if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
            const k = e.key.toLowerCase();
            if (k === 'z' && !e.shiftKey) { e.preventDefault(); desfazer(); }
            else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); refaz(); }
        };
        document.addEventListener('keydown', tecla);
        fundo.addEventListener('click', e => {
            const c = e.target.closest('[data-cor]');
            if (c) { cor = c.dataset.cor; fundo.querySelectorAll('.esb-cor').forEach(b => b.classList.toggle('ativa', b === c)); return; }
            const b = e.target.closest('[data-esb]');
            if (!b) return;
            const a = b.dataset.esb;
            if (a === 'desfazer') desfazer();
            else if (a === 'refazer') refaz();
            else if (a === 'limpar') { guardar(); pinta(); }
            else if (a === 'cancelar') { if (!mexeu || confirm('Descartar o desenho?')) fechar(null); }
            else if (a === 'salvar') {
                if (!mexeu) { fechar(null); return; }
                cv.toBlob(bl => fechar(bl ? new File([bl], 'esboco.png', { type: 'image/png' }) : null), 'image/png');
            }
        });
        void area;
    });
}

// ==== js/biblioteca.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * BIBLIOTECA DA EQUIPE E BUSCA DE PATENTES
 * - A biblioteca guarda os princípios de solução usados nos projetos da equipe (exporta/importa um .json) e passa a
 *   sugeri-los nas funções parecidas, junto com o catálogo.
 * - Cada princípio tem atalhos para buscar patentes (Google Patents, Espacenet) e o INPI.
 */

'use strict';

const BIB_CHAVE = 'pc_biblioteca';
const FORMATO_BIBLIOTECA = 'projeto-conceitual-biblioteca';

function lerBiblioteca() {
    try { const b = JSON.parse(localStorage.getItem(BIB_CHAVE) || 'null'); return b && Array.isArray(b.itens) ? b : { itens: [] }; }
    catch (e) { return { itens: [] }; }
}
function gravarBiblioteca(b) { try { localStorage.setItem(BIB_CHAVE, JSON.stringify(b)); return true; } catch (e) { return false; } }

/** Itens da biblioteca a partir de um projeto: cada princípio com a função a que serviu. */
function itensDoProjeto(p) {
    return p.estruturas.flatMap(est => funcoesFolha(est).flatMap(f => principiosDe(p, f.id).filter(x => x.nome && x.origem !== 'catalogo').map(x => ({
        funcao: f.nome, nome: x.nome, descricao: x.descricao, metodo: x.metodo, maturidade: x.maturidade, custo: x.custo,
        concorrentes: x.concorrentes, fonte: x.fonte, projeto: p.projeto.nome || ''
    }))));
}

/** Junta itens na biblioteca sem repetir (mesma função + mesmo princípio). Devolve quantos entraram. */
function juntarBiblioteca(b, itens) {
    const chave = i => semAcento(i.funcao) + '|' + semAcento(i.nome);
    const tem = new Set(b.itens.map(chave));
    let n = 0;
    itens.forEach(i => {
        if (!i || !i.nome || !i.funcao || tem.has(chave(i))) return;
        b.itens.push({ funcao: txt(i.funcao, 160), nome: txt(i.nome, 120), descricao: txt(i.descricao, 600), metodo: txt(i.metodo, 80),
            maturidade: MATURIDADES[i.maturidade] ? i.maturidade : '', custo: CUSTOS[i.custo] ? i.custo : '',
            concorrentes: lista(i.concorrentes).map(c => txt(c, 120)), fonte: txt(i.fonte, 400), projeto: txt(i.projeto, 160) });
        tem.add(chave(i)); n++;
    });
    return n;
}

/** Princípios da biblioteca para uma função (mesma função ou com 2+ palavras importantes em comum). */
function sugerirDaBiblioteca(nomeFuncao, limite = 8) {
    const b = lerBiblioteca();
    const alvo = semAcento(nomeFuncao);
    return b.itens.map(i => ({ i, k: semAcento(i.funcao) === alvo ? 10 : palavrasEmComum(i.funcao, nomeFuncao) }))
        .filter(x => x.k >= 2).sort((a, b) => b.k - a.k).slice(0, limite).map(x => x.i);
}

/** Endereços de busca de patentes para um princípio (com o nome da função para dar contexto). */
function linksPatentes(principio, funcao) {
    const q = [principio, funcao].filter(Boolean).join(' ');
    const e = encodeURIComponent(q);
    return {
        google: `https://patents.google.com/?q=${encodeURIComponent('(' + principio + ')')}${funcao ? '&q=' + encodeURIComponent('(' + funcao + ')') : ''}`,
        espacenet: `https://worldwide.espacenet.com/patent/search?q=${e}`,
        inpi: 'https://busca.inpi.gov.br/pePI/jsp/patentes/PatenteSearchBasico.jsp',
        consulta: q
    };
}

function htmlLinksPatentes(principio, funcao) {
    const lk = linksPatentes(principio, funcao);
    return `<p class="links-patentes">🔎 Buscar patentes: <a href="${escAttr(lk.google)}" target="_blank" rel="noopener">Google Patents</a> · <a href="${escAttr(lk.espacenet)}" target="_blank" rel="noopener">Espacenet</a> · <a href="${escAttr(lk.inpi)}" target="_blank" rel="noopener" title="No INPI, pesquise por: ${escAttr(lk.consulta)}">INPI</a></p>`;
}

/** Lê projetos (ZIP ou JSON do Projeto Conceitual) ou bibliotecas e devolve os itens. */
async function itensDeArquivo(arq) {
    if (/\.zip$/i.test(arq.name)) {
        const zip = await JSZip.loadAsync(arq);
        const f = zip.file('projeto-conceitual.json');
        if (!f) return [];
        return itensDoProjeto(normalizarProjeto(JSON.parse((await f.async('string')).replace(/^\uFEFF/, ''))));
    }
    const d = JSON.parse((await arq.text()).replace(/^\uFEFF/, ''));
    if (d && d.formato === FORMATO_BIBLIOTECA) return lista(d.itens);
    if (d && Array.isArray(d.estruturas)) return itensDoProjeto(normalizarProjeto(d));
    return [];
}

/** Endereço de uma biblioteca compartilhada (ex.: arquivo num repositório do GitHub, link "raw"). */
function urlBiblioteca() { try { return localStorage.getItem('pc_biblioteca_url') || ''; } catch (e) { return ''; } }
async function atualizarDaUrl(silencioso = false) {
    const u = urlBiblioteca();
    if (!u) return 0;
    try {
        const r = await fetch(u, { cache: 'no-store' });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const d = await r.json();
        if (!d || d.formato !== FORMATO_BIBLIOTECA) throw new Error('o arquivo não é uma biblioteca de princípios');
        const b = lerBiblioteca(), n = juntarBiblioteca(b, d.itens);
        gravarBiblioteca(b);
        try { localStorage.setItem('pc_biblioteca_lida', new Date().toISOString()); } catch (e) { /* ok */ }
        return n;
    } catch (e) {
        if (!silencioso) throw new Error(`Não consegui ler a biblioteca compartilhada (${e.message}). Confira o endereço; links do Google Drive/OneDrive não deixam ler pelo navegador — use um arquivo público do GitHub (botão "Raw").`);
        return 0;
    }
}

Object.assign(ACOES, {
    'bib-varios': async () => {
        const el = $('#arq-varios'); el.value = '';
        const arqs = await new Promise(ok => { el.onchange = () => ok([...el.files]); el.click(); });
        if (!arqs.length) return;
        const b = lerBiblioteca();
        let n = 0, lidos = 0;
        for (const a of arqs) { try { const it = await itensDeArquivo(a); if (it.length) lidos++; n += juntarBiblioteca(b, it); } catch (e) { /* arquivo que não é projeto */ } }
        gravarBiblioteca(b); renderPagina(true);
        avisar(`${lidos} de ${arqs.length} arquivo(s) lidos; ${n} princípio(s) novo(s) na biblioteca.`, 'ok', 6000);
    },
    'bib-url': async () => {
        const u = prompt('Endereço da biblioteca compartilhada (arquivo .json público; ex.: link "Raw" de um repositório do GitHub). Deixe vazio para desligar.', urlBiblioteca());
        if (u === null) return;
        try { localStorage.setItem('pc_biblioteca_url', u.trim()); } catch (e) { /* ok */ }
        if (!u.trim()) { renderPagina(true); return; }
        const n = await atualizarDaUrl();
        renderPagina(true); avisar(`Biblioteca compartilhada lida: ${n} princípio(s) novo(s).`);
    },
    'bib-exportar': () => {
        const p = PC.raiz, b = { formato: FORMATO_BIBLIOTECA, versao: 1, geradoEm: new Date().toISOString(), itens: [] };
        juntarBiblioteca(b, lerBiblioteca().itens);
        juntarBiblioteca(b, itensDoProjeto(p));
        if (!b.itens.length) { avisar('Ainda não há princípios da equipe para exportar (os do catálogo não entram).', 'erro'); return; }
        baixarArquivo(new Blob([JSON.stringify(b, null, 2)], { type: 'application/json' }), 'biblioteca-de-principios.json');
        avisar(`${b.itens.length} princípio(s) na biblioteca. Mande o arquivo para a equipe importar.`);
    },
    'bib-importar': async () => {
        const arq = await escolherArquivo('#arq-abrir');
        if (!arq) return;
        const itens = await itensDeArquivo(arq);
        if (!itens.length) throw new Error('Não achei princípios neste arquivo (use a biblioteca .json ou o ZIP de um projeto).');
        const b = lerBiblioteca(), n = juntarBiblioteca(b, itens);
        if (!gravarBiblioteca(b)) throw new Error('Não coube no navegador.');
        renderPagina(true);
        avisar(`${n} princípio(s) novo(s) na biblioteca da equipe. Eles aparecem como sugestão nas funções parecidas.`);
    },
    'bib-guardar': () => {
        const b = lerBiblioteca(), n = juntarBiblioteca(b, itensDoProjeto(PC.p));
        gravarBiblioteca(b); renderPagina(true);
        avisar(n ? `${n} princípio(s) deste projeto guardado(s) na biblioteca da equipe (neste navegador).` : 'Os princípios deste projeto já estão na biblioteca.');
    }
});

/** Cartão da biblioteca na etapa de princípios. */
function htmlCartaoBiblioteca() {
    if (urlBiblioteca() && !htmlCartaoBiblioteca.lido) { htmlCartaoBiblioteca.lido = true; atualizarDaUrl(true).then(n => { if (n) { avisar(`${n} princípio(s) novo(s) da biblioteca compartilhada.`); renderPagina(true); } }); }
    const n = lerBiblioteca().itens.length;
    return `<details class="card cartao-bib"><summary><h2>📚 Biblioteca da equipe <small>(${n} princípio${n === 1 ? '' : 's'})</small></h2></summary>
        <p class="nota">Princípios usados em projetos anteriores da equipe. Os que servem para funções parecidas aparecem como sugestão em cada função, junto com o catálogo.</p>
        <div class="botoes">
            <button type="button" class="btn btn-secondary btn-sm" data-acao="bib-guardar">Guardar os princípios deste projeto</button>
            <button type="button" class="btn btn-secondary btn-sm" data-acao="bib-varios" title="Selecione vários ZIPs de projetos (ou bibliotecas) de uma vez">⬆ Juntar projetos antigos (.zip)</button>
            <button type="button" class="btn btn-secondary btn-sm" data-acao="bib-importar">⬆ Importar biblioteca</button>
            <button type="button" class="btn btn-secondary btn-sm" data-acao="bib-exportar">⬇ Exportar biblioteca</button>
            <button type="button" class="btn btn-secondary btn-sm" data-acao="bib-url">🔗 Biblioteca compartilhada${urlBiblioteca() ? ' (ligada)' : ''}</button>
        </div>
        <p class="nota"><b>Melhor caminho para a equipe:</b> a <a href="#/inicio" data-acao="ir-nuvem">nuvem da equipe</a> (conta MEGA com senha) junta a biblioteca de todos os projetos sozinha.</p>
        <p class="nota">Sem nuvem: a biblioteca fica neste navegador. Para a equipe toda, guarde <b>um único arquivo</b> (Exportar) numa pasta compartilhada e cada um importa; importar de novo não duplica. Ou deixe o arquivo num repositório público do GitHub e ligue a "Biblioteca compartilhada": ela é lida sozinha ao abrir esta etapa.</p></details>`;
}

// ==== js/tour.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * TOUR: 5 balões na primeira visita (pula o que não está na tela). Reabre em "Mais opções → Como usar".
 */

'use strict';

const TOUR_CHAVE = 'pc_tour_visto';

function passosTour() {
    return [
        { sel: '.qfd-navegador, [data-acao="importar-qfd"].opcao', texto: '<b>Comece pelo QFD.</b> Use o QFD deste navegador ou o arquivo de backup: quase tudo já vem preenchido.' },
        { sel: '.tipos', texto: '<b>Diga o tipo de projeto.</b> Muda as sugestões de soluções e os modelos prontos.' },
        { sel: '.preencher', texto: '<b>Preenchimento automático.</b> Monta um rascunho de todas as etapas. Ele nunca apaga o que você já fez.' },
        { sel: '#sidebar-nav', menu: true, texto: '<b>As etapas, em ordem.</b> Verde = pronta, amarela = começada, "próximo" = onde continuar.' },
        { sel: '.topbar-zip', texto: '<b>Baixe o ZIP</b> para guardar ou mandar o projeto. Tudo fica salvo sozinho neste navegador.' }
    ];
}

function iniciarTour(forcar = false) {
    try { if (!forcar && localStorage.getItem(TOUR_CHAVE)) return; } catch (e) { /* sem armazenamento: mostra */ }
    const visivel = el => el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
    const passos = passosTour().map(p => {
        const el = [...document.querySelectorAll(p.sel)].find(visivel);
        return el ? Object.assign({ el }, p) : null;
    }).filter(Boolean);
    if (!passos.length) return;
    let i = 0;
    const camada = document.createElement('div');
    camada.className = 'tour';
    camada.innerHTML = '<div class="tour-foco"></div><div class="tour-balao" role="dialog" aria-live="polite"><div class="tour-texto"></div><div class="tour-botoes"><button type="button" class="btn btn-secondary btn-sm" data-tour="pular">Pular</button><button type="button" class="btn btn-primary btn-sm" data-tour="proximo">Próximo</button></div></div>';
    document.body.appendChild(camada);
    const foco = camada.querySelector('.tour-foco'), balao = camada.querySelector('.tour-balao');
    const fim = () => { if (!camada.isConnected) return; camada.remove(); window.removeEventListener('resize', mostra); try { localStorage.setItem(TOUR_CHAVE, '1'); } catch (e) { /* ok */ } };
    function mostra() {
        const p = passos[i];
        p.el.scrollIntoView({ block: 'center', behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
        const r = p.el.getBoundingClientRect();
        Object.assign(foco.style, { left: r.left - 6 + 'px', top: r.top - 6 + 'px', width: r.width + 12 + 'px', height: r.height + 12 + 'px' });
        camada.querySelector('.tour-texto').innerHTML = `<small>${i + 1} de ${passos.length}</small><p>${p.texto}</p>`;
        camada.querySelector('[data-tour=proximo]').textContent = i === passos.length - 1 ? 'Entendi' : 'Próximo';
        const bw = Math.min(320, window.innerWidth - 24);
        balao.style.width = bw + 'px';
        const abaixo = r.bottom + 16 + 150 < window.innerHeight;
        balao.style.top = (abaixo ? r.bottom + 14 : Math.max(10, r.top - 14 - balao.offsetHeight)) + 'px';
        balao.style.left = Math.max(12, Math.min(window.innerWidth - bw - 12, r.left)) + 'px';
    }
    camada.addEventListener('click', e => {
        const b = e.target.closest('[data-tour]');
        if (!b) return;
        if (b.dataset.tour === 'pular' || i === passos.length - 1) fim(); else { i++; mostra(); }
    });
    window.addEventListener('resize', mostra);
    window.addEventListener('hashchange', fim, { once: true }); // mudou de página: o tour some (e não volta sozinho)
    mostra();
}

// ==== js/avaliacao.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * EVOLUIR E AVALIAR AS CONCEPÇÕES (Reis, 2003, etapas 2.6 e 2.7)
 * 2.6 — as concepções promissoras são desenvolvidas até permitir o cálculo aproximado de custos, pesos e dimensões
 *       gerais, com esboço em escala (French, 1985, apud Reis, 2003).
 * 2.7 — nova matriz de avaliação, agora com as ESPECIFICAÇÕES de projeto como critérios (pesos do QFD). A escolha não
 *       se baseia só no número: uma concepção com nota alta pode ter um ponto fraco pronunciado; preferir a de perfil
 *       equilibrado (Pahl & Beitz, 1996, apud Reis, 2003).
 */

'use strict';

const ESCALA_FINAL = { 1: 'Muito ruim', 2: 'Ruim', 3: 'Regular', 4: 'Bom', 5: 'Muito bom' };

/** Especificações em uso (as retiradas na revisão de um projeto anterior ficam de fora). */
function especsAtivas(p) { return p.especificacoes.filter(e => e.revisao !== 'removida'); }

/** Concepções que seguem para a evolução: as promissoras da seleção (se nenhuma, as que passaram no passa/não passa). */
function concepcoesEmEvolucao(p) {
    const r = resultadoSelecao(p);
    let ids = r.filter(x => x.promissora).map(x => x.id);
    if (!ids.length) ids = r.filter(x => x.etapa3).map(x => x.id);
    return p.variantes.filter(v => ids.includes(v.id));
}

/**
 * Avaliação final: nota média ponderada (1 a 5) pelas especificações, pontos fracos (nota ≤ 2 numa especificação de
 * terço superior de importância) e a recomendada (maior nota sem ponto fraco, se estiver a menos de 10% da maior).
 */
function avaliacaoFinal(p) {
    const vs = concepcoesEmEvolucao(p), esp = especsAtivas(p), notas = p.selecao.final.notas;
    const pesoMedio = esp.length ? esp.reduce((t, e) => t + (+e.peso || 0), 0) / esp.length : 0;
    const tercos = tercosEspec(p); // ponto fraco = nota 1 ou 2 numa especificação do terço superior (como em Reis, 2003, e Sigales, 2025)
    const linhas = vs.map(v => {
        const n = notas[v.id] || {};
        const avaliadas = esp.filter(e => +n[e.id] >= 1);
        const somaP = avaliadas.reduce((t, e) => t + (+e.peso || 0), 0);
        const nota = somaP ? avaliadas.reduce((t, e) => t + (+e.peso || 0) * (+n[e.id]), 0) / somaP
            : (avaliadas.length ? avaliadas.reduce((t, e) => t + (+n[e.id]), 0) / avaliadas.length : null);
        const fracos = esp.filter(e => +n[e.id] >= 1 && +n[e.id] <= 2 && tercos[e.id] === 'superior');
        return { id: v.id, nome: v.nome, cor: v.cor, nota, completo: esp.length > 0 && avaliadas.length === esp.length, fracos, avaliadas: avaliadas.length };
    });
    const com = linhas.filter(x => x.nota !== null).sort((a, b) => b.nota - a.nota);
    let recomendada = com[0] || null;
    if (recomendada && recomendada.fracos.length) {
        const eq = com.find(x => !x.fracos.length && x.nota >= recomendada.nota * 0.9);
        if (eq) recomendada = Object.assign({}, eq, { motivo: `"${com[0].nome}" tem nota maior, mas tem ponto fraco em ${com[0].fracos.map(e => e.descricao).join(', ')}; "${eq.nome}" é mais equilibrada.` });
    }
    return { linhas, recomendada, pesoMedio, tercos };
}

function htmlEvolucao(p) {
    const vs = concepcoesEmEvolucao(p);
    if (!vs.length) return '';
    const est = estEscolhida(), ev = p.selecao.evolucao;
    return `<section class="card">
        <h2>5. Evoluir as concepções promissoras</h2>
        <p class="nota">Desenvolva cada concepção até dar para estimar <b>massa, dimensões gerais e custo</b>, com um esboço em escala (Reis, 2003, etapa 2.6). O custo vem dos princípios; a massa e as dimensões são estimativas rápidas.</p>
        <div class="grade-evolucao">${vs.map(v => { const e = ev[v.id] || {}; return `<article class="evolucao" style="--cor:${escAttr(v.cor)}">
            <h3><span class="ponto" style="background:${escAttr(v.cor)}"></span>${esc(v.nome)}</h3>
            <p class="pequeno">Custo estimado: <b>${esc(textoCusto(custoConcepcao(p, est, v)))}</b></p>
            <div class="grade-campos">
                <label>Massa estimada <input type="text" data-campo="selecao.evolucao.${v.id}.massa" value="${escAttr(e.massa || '')}" placeholder="ex.: 1,7 kg" maxlength="40"></label>
                <label>Dimensões gerais <input type="text" data-campo="selecao.evolucao.${v.id}.dimensoes" value="${escAttr(e.dimensoes || '')}" placeholder="ex.: Ø 700 × 40 mm" maxlength="80"></label>
                <label class="largo">Cálculos aproximados e compatibilidade entre as funções <textarea rows="2" data-campo="selecao.evolucao.${v.id}.observacoes" maxlength="1200">${esc(e.observacoes || '')}</textarea></label>
            </div>
            <div class="evolucao-esboco">${e.imagem ? `${imgTag(e.imagem, 'Esboço ' + v.nome)}<button type="button" class="btn-icone perigo" data-acao="evo-img-del" data-id="${v.id}" aria-label="Remover esboço">✕</button>`
                : `<div class="foto-vazia"><button type="button" class="so-toque" data-acao="evo-img" data-cam="1" data-id="${v.id}">📷<span>Tirar foto</span></button><button type="button" data-acao="evo-img" data-id="${v.id}">🖼<span>Imagem</span></button><button type="button" data-acao="evo-desenho" data-id="${v.id}">✏<span>Esboço</span></button></div>`}</div>
        </article>`; }).join('')}</div>
    </section>`;
}

function htmlAvaliacaoFinal(p) {
    const vs = concepcoesEmEvolucao(p);
    if (!vs.length || !especsAtivas(p).length) return '';
    const af = avaliacaoFinal(p), notas = p.selecao.final.notas;
    const L = id => af.linhas.find(x => x.id === id);
    return `<section class="card">
        <div class="card-topo"><h2>6. Avaliação final pelas especificações</h2>
            <button type="button" class="btn btn-secondary btn-sm" data-acao="final-sugerir" title="Preenche as notas vazias a partir da matriz de avaliação e da maturidade (revise)">Sugerir notas</button></div>
        <p class="nota">Agora os critérios são as <b>especificações de projeto</b>, com os pesos do QFD (Reis, 2003, etapa 2.7). Nota de 1 (muito ruim) a 5 (muito bom). Não escolha só pelo número: <b>ponto fraco</b> (nota 1 ou 2 numa especificação do terço superior) pesa contra.</p>
        <label class="campo-participantes">Quem avaliou (Reis ampliou a equipe nesta etapa) <input type="text" data-campo="selecao.final.participantes" value="${escAttr(p.selecao.final.participantes || '')}" placeholder="projeto, produção, campo, manutenção…" maxlength="300"></label>
        <div class="tabela-rolagem"><table class="tabela tabela-final"><thead><tr><th>Especificação</th><th>Peso</th>${vs.map(v => `<th><span class="ponto" style="background:${escAttr(v.cor)}"></span>${esc(v.nome)}</th>`).join('')}</tr></thead>
        <tbody>${especsAtivas(p).map(e => `<tr><td>${esc(e.descricao)}${e.meta ? ` <small>(${esc(e.meta)})</small>` : ''}</td><td class="col-num">${pct(e.peso)}%${seloTerco(p, e)}</td>
            ${vs.map(v => { const n = (notas[v.id] || {})[e.id]; const fraco = L(v.id).fracos.includes(e); return `<td class="${fraco ? 'ponto-fraco' : ''}"><select data-campo="selecao.final.notas.${v.id}.${e.id}" data-tipo="num" data-rerender class="resp resp-n${n || ''}" aria-label="Nota">
                <option value="">—</option>${Object.entries(ESCALA_FINAL).map(([k, t]) => `<option value="${k}" ${+n === +k ? 'selected' : ''}>${k} ${t}</option>`).join('')}</select></td>`; }).join('')}</tr>`).join('')}</tbody>
        <tfoot><tr><th colspan="2">Nota ponderada (1 a 5)</th>${vs.map(v => { const l = L(v.id); return `<td class="col-num"><b>${l.nota === null ? '—' : l.nota.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}</b>${l.completo ? '' : ' <small>(incompleta)</small>'}</td>`; }).join('')}</tr>
        <tr><th colspan="2">Perfil</th>${vs.map(v => `<td>${perfilSvg(p, v)}</td>`).join('')}</tr></tfoot></table></div>
        ${af.recomendada ? `<p class="recomendacao">Recomendada: <b>${esc(af.recomendada.nome)}</b>${af.recomendada.motivo ? ` — ${esc(af.recomendada.motivo)}` : af.recomendada.fracos.length ? ` (atenção ao ponto fraco: ${esc(af.recomendada.fracos.map(e => e.descricao).join(', '))})` : ' — sem pontos fracos pronunciados.'}
            ${p.concepcao.varianteId === af.recomendada.id ? '<span class="etapa-selo-ok">escolhida</span>' : `<button type="button" class="btn btn-primary btn-sm" data-acao="sel-escolher" data-id="${af.recomendada.id}">Seguir com ${esc(af.recomendada.nome)} →</button>`}</p>` : ''}
    </section>`;
}

/** Barrinhas das notas por especificação (mostra o "perfil" irregular). */
function perfilSvg(p, v) {
    const n = p.selecao.final.notas[v.id] || {}, esp = especsAtivas(p);
    if (!esp.length) return '';
    const w = Math.max(60, esp.length * 10), h = 34;
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Perfil de ${escAttr(v.nome)}">${esp.map((e, i) => {
        const k = +n[e.id] || 0, bh = k * 6;
        return `<rect x="${i * 10 + 1}" y="${h - bh - 2}" width="8" height="${bh}" fill="${k && k <= 2 ? '#c0392b' : v.cor}"><title>${esc(e.descricao)}: ${k || '—'}</title></rect>`;
    }).join('')}<line x1="0" y1="${h - 2}" x2="${w}" y2="${h - 2}" stroke="#9aa7a5"/></svg>`;
}

/** Sugere as notas vazias: parte de 3 e soma o "+/−" da matriz de avaliação do critério com mesmo texto; tecnologia a desenvolver tira 1. */
function sugerirNotasFinais(p) {
    const vs = concepcoesEmEvolucao(p), s = p.selecao;
    let n = 0;
    vs.forEach(v => {
        const notas = s.final.notas[v.id] || (s.final.notas[v.id] = {});
        const desenvolver = Object.values(v.escolhas).some(id => (acharPrincipio(p, id) || {}).maturidade === 'desenvolver');
        especsAtivas(p).forEach(e => {
            if (notas[e.id]) return;
            let k = 3;
            const c = s.avaliacao.criterios.find(cr => palavrasEmComum(cr.texto, e.descricao) >= 1);
            if (c && v.id !== s.avaliacao.referencia) k += +((s.avaliacao.notas[v.id] || {})[c.id] || 0);
            if (desenvolver) k -= 1;
            notas[e.id] = Math.min(5, Math.max(1, k)); n++;
        });
    });
    return n;
}

Object.assign(ACOES, {
    'final-sugerir': () => { const n = sugerirNotasFinais(PC.p); salvar(); renderPagina(true); avisar(n ? `${n} nota(s) sugerida(s) — confira uma a uma; são só um ponto de partida.` : 'Todas as notas já estão preenchidas.'); },
    'evo-img': async b => {
        const arq = await escolherArquivo(b.dataset.cam ? '#arq-camera' : '#arq-imagem');
        if (!arq) return;
        const ev = PC.p.selecao.evolucao[b.dataset.id] || (PC.p.selecao.evolucao[b.dataset.id] = {});
        const id = await Imagens.salvar(arq, 'esboço da concepção');
        if (ev.imagem) await Imagens.apagar(ev.imagem);
        ev.imagem = id; salvar(); renderPagina(true);
    },
    'evo-desenho': async b => {
        const v = PC.p.variantes.find(x => x.id === b.dataset.id);
        const arq = await abrirEsboco(`Esboço em escala: ${v ? v.nome : 'concepção'}`);
        if (!arq) return;
        const ev = PC.p.selecao.evolucao[b.dataset.id] || (PC.p.selecao.evolucao[b.dataset.id] = {});
        const id = await Imagens.salvar(arq, 'esboço da concepção');
        if (ev.imagem) await Imagens.apagar(ev.imagem);
        ev.imagem = id; salvar(); renderPagina(true);
    },
    'evo-img-del': async b => { const ev = PC.p.selecao.evolucao[b.dataset.id] || {}; if (ev.imagem) await Imagens.apagar(ev.imagem); ev.imagem = null; salvar(); renderPagina(true); }
});

// ==== js/fmea.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * FMEA DA CONCEPÇÃO: o que pode falhar em cada função da concepção escolhida. Os modos de falha são sugeridos pelo
 * verbo/objeto da função e pela maturidade do princípio; a equipe ajusta S (severidade), O (ocorrência) e
 * D (detecção), de 1 a 10. RPN = S × O × D. Vai para o Gestão de Projetos (FMEA do projeto preliminar → Riscos).
 */

'use strict';

const FMEA_LIMITE = 100;   // mesmo critério do Gestão de Projetos: RPN ≥ 100 ou S ≥ 9 é crítico

/**
 * [radicais da função, modo, efeito, causa, S, O, D, contexto?]. Cada radical casa com o INÍCIO de uma palavra da função
 * (radical com espaço casa com o trecho); com "contexto", alguma palavra do contexto também precisa estar na função.
 */
const MODOS_FALHA = [
    [['transmit', 'conduz'], 'Escorregamento ou quebra do elemento de transmissão', 'A função seguinte para de receber o esforço', 'Sobrecarga, desgaste, montagem errada', 7, 3, 3],
    [['sustent', 'suport', 'apoi', 'carga'], 'Fratura ou deformação excessiva', 'Perda da estrutura, risco ao usuário', 'Carga acima da prevista, fadiga, material errado', 9, 2, 4],
    [['fix', 'prend', 'mont', 'trav'], 'Afrouxamento da fixação', 'Folga, desalinhamento ou soltura', 'Vibração, torque de aperto baixo', 8, 3, 3],
    [['gir', 'rot', 'mancal', 'eixo'], 'Desgaste ou travamento do mancal', 'Atrito alto, ruído, parada', 'Contaminação, falta de lubrificação', 6, 3, 4],
    [['ved', 'proteg', 'isol'], 'Entrada de água ou poeira', 'Corrosão e falha dos componentes internos', 'Vedação danificada ou mal especificada', 6, 4, 3],
    [['frear', 'dissip'], 'Perda de eficiência de frenagem', 'Distância de parada maior, risco ao usuário', 'Água, desgaste, contaminação', 9, 3, 3],
    [['amortec', 'absorv'], 'Amortecimento insuficiente', 'Impactos chegam à estrutura e ao usuário', 'Pressão/rigidez fora do previsto', 5, 3, 4],
    [['contat', 'solo', 'rol'], 'Perda de contato ou de pressão (furo)', 'Perda de tração e de controle', 'Objetos cortantes, pressão baixa', 7, 4, 3],
    [['dosa', 'dose', 'dosag', 'distribu'], 'Falha ou duplicidade na dosagem', 'Dose fora da especificação', 'Produto fora do padrão, rotação errada, entupimento', 7, 4, 4, ['dosa', 'dose', 'dosag', 'sement', 'adub', 'insum', 'grao', 'calda', 'fertiliz', 'produto', 'liquid']],
    [['transport', 'aliment', 'carreg'], 'Entupimento do fluxo de material', 'Interrupção da operação', 'Umidade, impurezas, embuchamento', 6, 4, 3],
    [['cort', 'abr', 'sulc'], 'Corte ou abertura insuficiente', 'Trabalho incompleto', 'Desgaste do elemento, regulagem errada', 6, 3, 4],
    [['aliment', 'energiz', 'receb', 'fornec'], 'Falta de energia (bateria descarregada, rede caída)', 'O sistema para', 'Autonomia insuficiente, falha da fonte', 7, 3, 3, ['energ', 'eletr', 'bateri', 'tensao', 'potenc', 'corrente', 'rede']],
    [['ajust', 'alinh', 'centr', 'tension', 'regul'], 'Perda do ajuste (desalinhamento ou perda de tensão)', 'Desvio, vibração ou desgaste prematuro', 'Aperto desigual, vibração, acomodação dos componentes', 5, 5, 3],
    [['convert', 'regul'], 'Tensão ou potência fora da faixa', 'Componentes desligam ou queimam', 'Fonte subdimensionada, aquecimento', 7, 2, 4],
    [['proteg', 'circuito'], 'Proteção não atua ou atua sem motivo', 'Queima de componentes ou paradas indevidas', 'Proteção mal dimensionada', 8, 2, 5],
    [['acion', 'atuador', 'comand'], 'Atuador não responde ou superaquece', 'A ação não acontece', 'Driver/contato danificado, sobrecarga', 7, 3, 3],
    [['med', 'capt', 'detect', 'sent', 'monitor'], 'Leitura errada (deriva, sujeira, ruído)', 'Decisão de controle errada', 'Calibração, contaminação, interferência', 7, 4, 4],
    [['process', 'decid', 'control'], 'Travamento ou erro do software', 'Controle perde a ação', 'Erro de programação, memória, ruído elétrico', 8, 2, 5],
    [['comunic', 'transmit dado', 'envi'], 'Perda de comunicação', 'Dados não chegam; sem comando remoto', 'Alcance, interferência, cabo/conector', 5, 4, 3],
    [['indic', 'inform', 'mostr'], 'Informação errada ou ilegível', 'Operador toma decisão errada', 'Tela no sol, falha do sinal', 5, 3, 3],
    [['armazen', 'registr', 'guard'], 'Perda de dados ou de produto armazenado', 'Histórico ou produto perdido', 'Memória cheia, falha de gravação, vazamento', 5, 2, 4]
];

/** Sugestões para uma função (no máximo 2), considerando a maturidade do princípio escolhido. */
function sugerirModosFalha(funcao, principio) {
    const n = semAcento(funcao.nome), palavras = n.split(/[^a-z0-9]+/).filter(Boolean);
    const casa = k => (k.includes(' ') ? n.includes(k) : palavras.some(w => w.startsWith(k)));
    const vistos = new Set();
    const out = MODOS_FALHA.filter(([chaves, modo, , , , , , ctx]) => chaves.some(casa) && (!ctx || ctx.some(casa)) && !vistos.has(modo) && vistos.add(modo)).slice(0, 2)
        .map(([, modo, efeito, causa, s, o, d]) => ({ modo, efeito, causa, s, o, d }));
    if (!out.length) out.push({ modo: `Não ${funcao.nome.charAt(0).toLowerCase() + funcao.nome.slice(1)} (falha total ou parcial)`, efeito: 'O produto não cumpre esta função', causa: 'A definir pela equipe', s: 6, o: 3, d: 4 });
    if (principio && principio.maturidade === 'desenvolver') out.push({ modo: `Comportamento desconhecido de "${principio.nome}" (tecnologia a desenvolver)`, efeito: 'Desempenho abaixo das especificações', causa: 'Falta de testes e de experiência com o princípio', s: 7, o: 6, d: 7 });
    else if (principio && principio.maturidade === 'adaptar') out.push({ modo: `Adaptação de "${principio.nome}" não funciona como previsto`, efeito: 'Retrabalho e atraso', causa: 'Condições diferentes da aplicação original', s: 5, o: 4, d: 4 });
    return out;
}

const rpn = x => (+x.s || 0) * (+x.o || 0) * (+x.d || 0);
const fmeaCritico = x => rpn(x) >= FMEA_LIMITE || +x.s >= 9;

/** Preenche a FMEA da concepção escolhida (só as funções que ainda não têm linhas). Devolve quantas linhas entraram. */
function sugerirFMEA(p) {
    const est = p.estruturas.find(e => e.id === p.estruturaEscolhida) || p.estruturas[0];
    const v = p.variantes.find(x => x.id === p.concepcao.varianteId);
    if (!est || !v) return 0;
    let n = 0;
    funcoesFolha(est).forEach(f => {
        if (p.fmea.some(l => l.funcId === f.id)) return;
        const pr = acharPrincipio(p, v.escolhas[f.id]);
        sugerirModosFalha(f, pr).forEach(m => { p.fmea.push(Object.assign({ id: uid('fm'), funcId: f.id, acao: '', sugerido: true }, m)); n++; });
    });
    return n;
}

function htmlFMEA(p) {
    const est = p.estruturas.find(e => e.id === p.estruturaEscolhida) || p.estruturas[0];
    const v = p.variantes.find(x => x.id === p.concepcao.varianteId);
    if (!est || !v) return '';
    const n10 = val => Array.from({ length: 10 }, (_, i) => `<option ${+val === i + 1 ? 'selected' : ''}>${i + 1}</option>`).join('');
    const nomeF = (id, l) => { if (l && l.origem === 'rodada') return `Rodada de teste: ${l.rodadaNome || ''}`; const f = est.nos.find(n => n.id === id); return f ? `F${numeroFuncao(est, f.id)} ${f.nome}` : '(função removida)'; };
    const linhas = p.fmea.slice().sort((a, b) => rpn(b) - rpn(a));
    const criticos = p.fmea.filter(fmeaCritico).length;
    return `<section class="card">
        <div class="card-topo"><h2>O que pode falhar (FMEA da concepção)</h2>
            <div class="botoes"><button type="button" class="btn btn-secondary btn-sm" data-acao="fmea-sugerir">Sugerir modos de falha</button><button type="button" class="btn btn-secondary btn-sm" data-acao="fmea-add">+ Linha</button></div></div>
        <p class="nota">Para cada função: como ela pode falhar, o efeito e a causa. Notas de 1 a 10 — <b>S</b> gravidade, <b>O</b> chance de acontecer, <b>D</b> dificuldade de perceber antes. <b>RPN = S × O × D</b>; RPN ≥ ${FMEA_LIMITE} ou S ≥ 9 é crítico${criticos ? ` (<b>${criticos}</b> agora)` : ''}. Vai para o Gestão de Projetos (FMEA → Riscos).</p>
        ${linhas.length ? `<div class="tabela-rolagem"><table class="tabela tabela-fmea"><thead><tr><th>Função</th><th>Modo de falha</th><th>Efeito</th><th>Causa</th><th>S</th><th>O</th><th>D</th><th>RPN</th><th>Ação</th><th></th></tr></thead>
        <tbody>${linhas.map(l => `<tr class="${fmeaCritico(l) ? 'fmea-critico' : ''}"><td class="pequeno">${esc(nomeF(l.funcId, l))}</td>
            <td><textarea rows="2" data-campo="fmea#${l.id}.modo" aria-label="Modo de falha">${esc(l.modo)}</textarea></td>
            <td><textarea rows="2" data-campo="fmea#${l.id}.efeito" aria-label="Efeito">${esc(l.efeito)}</textarea></td>
            <td><textarea rows="2" data-campo="fmea#${l.id}.causa" aria-label="Causa">${esc(l.causa)}</textarea></td>
            ${['s', 'o', 'd'].map(k => `<td><select data-campo="fmea#${l.id}.${k}" data-tipo="num" data-rerender aria-label="${k.toUpperCase()}">${n10(l[k])}</select></td>`).join('')}
            <td class="col-num"><b>${rpn(l)}</b></td>
            <td><textarea rows="2" data-campo="fmea#${l.id}.acao" placeholder="O que fazer" aria-label="Ação">${esc(l.acao)}</textarea></td>
            <td><button type="button" class="btn-icone" data-acao="fmea-del" data-id="${l.id}" aria-label="Excluir">✕</button></td></tr>`).join('')}</tbody></table></div>`
            : vazio('Clique em <b>Sugerir modos de falha</b>: cada função da concepção ganha os modos de falha típicos para você ajustar.')}
        ${dica(`<p>Comece pelas linhas com maior RPN. A ação pode ser mudar o princípio, prever um teste no protótipo, um sensor para detectar a falha ou uma instrução de manutenção.</p>`, 'Como usar')}
    </section>`;
}

Object.assign(ACOES, {
    'fmea-sugerir': () => { const n = sugerirFMEA(PC.p); salvar(); renderPagina(true); avisar(n ? `${n} modo(s) de falha sugerido(s). Ajuste as notas.` : 'Todas as funções já têm linhas na FMEA.'); },
    'fmea-add': () => {
        const p = PC.p, est = PC.estrutura(), f = funcoesFolha(est)[0];
        p.fmea.push({ id: uid('fm'), funcId: f ? f.id : '', modo: '', efeito: '', causa: '', s: 5, o: 5, d: 5, acao: '', sugerido: false });
        salvar(); renderPagina(true);
    },
    'fmea-del': b => { PC.p.fmea = PC.p.fmea.filter(l => l.id !== b.dataset.id); salvar(); renderPagina(true); }
});

// ==== js/nuvem.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * NUVEM DA EQUIPE (MEGA): cada equipe usa a sua conta MEGA (grátis). Só quem tem o e-mail e a senha da conta entra;
 * nada fica público (não se cria link de compartilhamento). O MEGA criptografa tudo no navegador, e este sistema não
 * tem servidor: os dados vão direto do navegador para a conta da equipe.
 *
 * Pastas na conta:
 *   SistemaProjetoConceitual/Projetos/<projeto>/<projeto>-<data>.zip   (cada salvamento é uma versão)
 *   SistemaProjetoConceitual/Biblioteca/biblioteca.json                (biblioteca completa da equipe)
 *
 * A senha é guardada pelo gerenciador de senhas do navegador (não por este sistema).
 * Biblioteca usada: megajs (cliente JavaScript do MEGA, código aberto, não oficial), carregada só quando a nuvem é usada.
 */

'use strict';

const NUVEM = {
    pastaRaiz: 'SistemaProjetoConceitual',
    fontes: [
        typeof PC_BASE === 'string' ? PC_BASE + 'lib/megajs.mjs' : '../lib/megajs.mjs', // cópia local (relativa a este arquivo); a de fora fica só de reserva
        'https://cdn.jsdelivr.net/npm/megajs@1/dist/main.browser-es.mjs',
        'https://esm.sh/megajs@1'
    ],
    mega: null,        // módulo megajs
    storage: null,     // sessão aberta
    email: '',
    conectando: null
};

function nuvemConectada() { return !!NUVEM.storage; }
function emailLembrado() { try { return localStorage.getItem('pc_nuvem_email') || ''; } catch (e) { return ''; } }

async function carregarMega() {
    if (NUVEM.mega) return NUVEM.mega;
    let erro = null;
    for (const u of NUVEM.fontes) {
        try { NUVEM.mega = await import(u); if (NUVEM.mega && NUVEM.mega.Storage) return NUVEM.mega; } catch (e) { erro = e; }
    }
    throw new Error('Não consegui carregar o acesso ao MEGA (sem internet ou bloqueado pela rede). ' + (erro ? erro.message : ''));
}

/** Entra na conta da equipe. */
async function nuvemEntrar(email, senha) {
    const mega = await carregarMega();
    const st = new mega.Storage({ email, password: senha, userAgent: 'SistemaProjetoConceitual/1.0', keepalive: false });
    try { await st.ready; }
    catch (e) { throw new Error(/EBLOCKED|ENOENT|EKEY|-9|-16|password|senha/i.test(String(e && e.message)) ? 'E-mail ou senha da nuvem não conferem.' : 'O MEGA recusou a entrada: ' + (e && e.message || e)); }
    NUVEM.storage = st; NUVEM.email = email;
    try { localStorage.setItem('pc_nuvem_email', email); } catch (e) { /* ok */ }
    return st;
}

function nuvemSair() {
    try { if (NUVEM.storage && NUVEM.storage.close) NUVEM.storage.close(); } catch (e) { /* ok */ }
    NUVEM.storage = null; NUVEM.email = '';
    try { localStorage.removeItem('pc_nuvem_email'); } catch (e) { /* ok */ }
    try { if (navigator.credentials && navigator.credentials.preventSilentAccess) { const r = navigator.credentials.preventSilentAccess(); if (r && r.catch) r.catch(() => {}); } } catch (e) { /* ok */ }
}

/** Pede ao navegador a senha guardada (Chrome/Edge); nos outros, o formulário é preenchido pelo próprio navegador. */
async function senhaDoNavegador() {
    try {
        if (!window.PasswordCredential || !navigator.credentials) return null;
        const c = await navigator.credentials.get({ password: true, mediation: 'optional' });
        return c && c.password ? { email: c.id, senha: c.password } : null;
    } catch (e) { return null; }
}
async function guardarNoNavegador(email, senha) {
    try { if (window.PasswordCredential && navigator.credentials) await navigator.credentials.store(new PasswordCredential({ id: email, password: senha, name: 'Nuvem da equipe (MEGA)' })); } catch (e) { /* o navegador oferece pelo formulário */ }
}

/** Garante a conexão: usa a senha guardada pelo navegador; se não houver, abre o formulário de entrada. */
async function nuvemGarantir() {
    if (NUVEM.storage) return NUVEM.storage;
    if (NUVEM.conectando) return NUVEM.conectando;
    NUVEM.conectando = (async () => {
        const g = await senhaDoNavegador();
        if (g) { try { return await nuvemEntrar(g.email, g.senha); } catch (e) { /* senha mudou: pede de novo */ } }
        return formularioEntrada();
    })();
    try { return await NUVEM.conectando; } finally { NUVEM.conectando = null; }
}

function formularioEntrada() {
    return new Promise((resolve, reject) => {
        const fundo = document.createElement('div');
        fundo.className = 'esb-fundo';
        fundo.innerHTML = `<form class="esb-janela nuvem-form" method="post" action="#" autocomplete="on">
            <h2>☁ Nuvem da equipe (MEGA)</h2>
            <p class="nota">Entre com a conta MEGA <b>da equipe</b>. Só quem tem esta senha vê os projetos. O navegador vai oferecer para lembrar a senha.</p>
            <label>E-mail da conta <input type="email" name="username" autocomplete="username" required value="${escAttr(emailLembrado())}"></label>
            <label>Senha <input type="password" name="password" autocomplete="current-password" required></label>
            <p class="nuvem-erro" role="alert"></p>
            <div class="esb-rodape">
                <button type="button" class="btn btn-secondary" data-n="cancelar">Cancelar</button>
                <button type="submit" class="btn btn-primary">Entrar</button>
            </div>
            <p class="nota">Não tem conta? Crie uma conta grátis em mega.io com um e-mail da equipe, baixe a chave de recuperação e passe a senha só para quem é da equipe. Quando alguém sair, troque a senha.</p>
            ${htmlPorQueMega()}
        </form>`;
        document.body.appendChild(fundo);
        const form = fundo.querySelector('form'), erro = fundo.querySelector('.nuvem-erro');
        (form.username.value ? form.password : form.username).focus();
        const fechar = () => fundo.remove();
        fundo.querySelector('[data-n=cancelar]').addEventListener('click', () => { fechar(); reject(new Error('Entrada na nuvem cancelada.')); });
        form.addEventListener('submit', async e => {
            e.preventDefault();
            const email = form.username.value.trim(), senha = form.password.value;
            erro.textContent = 'Entrando…';
            form.querySelector('[type=submit]').disabled = true;
            try {
                const st = await nuvemEntrar(email, senha);
                await guardarNoNavegador(email, senha);
                fechar(); resolve(st);
            } catch (er) { erro.textContent = er.message; form.querySelector('[type=submit]').disabled = false; }
        });
    });
}

// ---------------------------------------------------------------- pastas e arquivos

const filhosDe = pasta => (pasta && pasta.children) || [];
/**
 * Pasta pelo nome: usa a que existe; se duas chamadas pedirem a mesma pasta ao mesmo tempo, cria uma só
 * (antes, salvamentos simultâneos criavam pastas repetidas com o mesmo nome).
 */
const CRIANDO_PASTA = new Map();
async function pasta(mae, nome) {
    const ja = filhosDe(mae).find(f => f.directory && f.name === nome);
    if (ja) return ja;
    const chave = mae, porNome = CRIANDO_PASTA.get(chave) || new Map();
    CRIANDO_PASTA.set(chave, porNome);
    if (porNome.has(nome)) return porNome.get(nome);
    const pr = (async () => { try { return await mae.mkdir(nome); } finally { setTimeout(() => porNome.delete(nome), 2000); } })();
    porNome.set(nome, pr);
    return pr;
}
/** Junta pastas repetidas com o mesmo nome (criadas antes da correção): move os arquivos para a primeira e apaga as vazias. */
async function juntarPastasRepetidas(mae, nome) {
    const iguais = filhosDe(mae).filter(f => f.directory && f.name === nome);
    if (iguais.length < 2) return 0;
    const [principal, ...extras] = iguais;
    let n = 0;
    for (const d of extras) {
        for (const f of [...filhosDe(d)]) { if (typeof f.moveTo === 'function') { try { await f.moveTo(principal); n++; } catch (e) { /* fica onde está */ } } }
        if (!filhosDe(d).length) { try { await d.delete(true); } catch (e) { /* fica */ } }
    }
    return n;
}
/** Uma operação de gravação na nuvem por vez (evita "-atual.zip" e pastas repetidos). */
let filaNuvem = Promise.resolve();
function naFilaNuvem(f) { const r = filaNuvem.then(f, f); filaNuvem = r.catch(() => {}); return r; }
async function pastasBase() {
    const st = await nuvemGarantir();
    const raiz = await pasta(st.root, NUVEM.pastaRaiz);
    return { st, raiz, projetos: await pasta(raiz, 'Projetos'), biblioteca: await pasta(raiz, 'Biblioteca') };
}
async function enviar(pastaDestino, nome, blob) {
    const dados = new Uint8Array(await blob.arrayBuffer());
    const up = pastaDestino.upload({ name: nome, size: dados.length }, dados);
    return up.complete;
}
async function baixar(arquivo) {
    const b = await arquivo.downloadBuffer();
    return new Blob([b]);
}
/** Data e hora locais para o nome do arquivo: 2026-10-27_23h07 */
function carimboLocal(d = new Date()) { const z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}_${z(d.getHours())}h${z(d.getMinutes())}`; }
const quandoArquivo = f => (f.timestamp ? new Date(f.timestamp * 1000) : null);

/** Projetos da nuvem: [{ nome, pasta, versoes: [arquivo ...] (mais nova primeiro) }]. Pastas repetidas com o mesmo nome contam como um projeto só. */
async function listarProjetosNuvem() {
    const { projetos } = await pastasBase();
    const porNome = new Map();
    filhosDe(projetos).filter(f => f.directory).forEach(d => {
        const pr = porNome.get(d.name) || { nome: d.name, pasta: d, versoes: [] };
        pr.versoes.push(...filhosDe(d).filter(f => !f.directory && /\.zip$/i.test(f.name)));
        porNome.set(d.name, pr);
    });
    return [...porNome.values()].map(pr => Object.assign(pr, { versoes: pr.versoes.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0)) }))
        .sort((a, b) => ((b.versoes[0] || {}).timestamp || 0) - ((a.versoes[0] || {}).timestamp || 0));
}

/** Salva o projeto atual (ZIP completo) e junta os princípios dele na biblioteca da nuvem. */
function salvarNaNuvem(p) { return naFilaNuvem(() => salvarNaNuvemAgora(p)); }
async function salvarNaNuvemAgora(p) {
    const { projetos, biblioteca } = await pastasBase();
    const nome = p.nuvemPasta || nomeSeguro(p.projeto.nome || 'projeto-sem-nome');
    await juntarPastasRepetidas(projetos, nome);
    const dir = await pasta(projetos, nome);
    const blob = await gerarZipDoProjeto(p);
    await enviar(dir, `${nome}-${carimboLocal()}.zip`, blob);
    const n = await juntarBibliotecaNuvem(biblioteca, itensDoProjeto(p));
    // componentes padronizados, materiais e fornecedores do projeto vão para o banco da equipe
    let componentes = 0;
    if (typeof sincronizarComponentesNuvem === 'function') { try { componentes = (await sincronizarComponentesNuvem(componentesDoProjeto(p))).novosNaNuvem; } catch (e) { /* o projeto já foi salvo */ } }
    return { pasta: nome, biblioteca: n, componentes };
}

/** Lê a biblioteca da nuvem, junta itens e regrava (uma só cópia). Também atualiza a biblioteca deste navegador. */
async function juntarBibliotecaNuvem(pastaBib, itens) {
    const atual = filhosDe(pastaBib).find(f => !f.directory && f.name === 'biblioteca.json');
    const b = { formato: FORMATO_BIBLIOTECA, versao: 1, itens: [] };
    if (atual) { try { const d = JSON.parse(await (await baixar(atual)).text()); juntarBiblioteca(b, lista(d.itens)); } catch (e) { /* arquivo ilegível: recomeça */ } }
    const n = juntarBiblioteca(b, itens);
    b.geradoEm = new Date().toISOString();
    if (n || !atual) {
        await enviar(pastaBib, 'biblioteca.json', new Blob([JSON.stringify(b, null, 2)], { type: 'application/json' }));
        if (atual) { try { await atual.delete(true); } catch (e) { /* fica a anterior também */ } }
    }
    const local = lerBiblioteca(); juntarBiblioteca(local, b.itens); gravarBiblioteca(local);
    return n;
}

/** Remonta a biblioteca da nuvem lendo a versão mais nova de cada projeto da equipe. */
async function remontarBibliotecaNuvem() {
    const lst = await listarProjetosNuvem();
    const itens = [];
    for (const pr of lst) {
        if (!pr.versoes[0]) continue;
        try { itens.push(...await itensDeArquivo(new File([await baixar(pr.versoes[0])], pr.versoes[0].name))); } catch (e) { /* versão ilegível */ }
    }
    const { biblioteca } = await pastasBase();
    const n = await juntarBibliotecaNuvem(biblioteca, itens);
    return { projetos: lst.length, novos: n };
}

/** ZIP completo do projeto (o mesmo do botão "Baixar ZIP"). */
async function gerarZipDoProjeto(p) {
    const rec = typeof carregarRecursos === 'function' ? await carregarRecursos() : {};
    return montarZip(p, {
        diagramas: diagramasDoProjeto(p),
        arquivos: Object.entries(rec).map(([n, b]) => ({ caminho: 'img/' + n, blob: b })),
        relatorioHtml: mapa => documentoRelatorio(p, id => mapa[id] || '', n => rec[n] ? 'img/' + n : ''),
        relatorioPreliminarHtml: mapa => documentoRelatorio(p, id => mapa[id] || '', n => rec[n] ? 'img/' + n : '', 'preliminar')
    });
}

// ---------------------------------------------------------------- interface

/** Balão "Por que o MEGA?": motivo da escolha e cuidados (termos de uso conforme o conhecimento de out/2026; podem mudar). */
function htmlPorQueMega() {
    return `<details class="balao-info"><summary title="Por que usamos o MEGA?">ⓘ Por que o MEGA?</summary><div class="balao-info-corpo">
        <p><b>Os arquivos continuam seus.</b> Nos termos de uso do Google Drive, OneDrive, Dropbox e MEGA você mantém a propriedade e só dá uma licença para o serviço guardar e processar os arquivos.</p>
        <p><b>A diferença é quem consegue ler.</b> Google Drive, OneDrive e Dropbox criptografam, mas guardam a chave: tecnicamente podem ler o conteúdo (para procurar vírus e material ilegal, aplicar as regras de uso ou atender ordem judicial). No MEGA a criptografia é de ponta a ponta: a chave vem da senha da equipe e o MEGA não consegue ler os arquivos nem os nomes deles — é uma limitação técnica, não só uma promessa.</p>
        <p><b>O que o MEGA ainda vê:</b> o e-mail da conta, o endereço de acesso (IP), o espaço usado e quando os arquivos foram enviados; isso pode ser entregue por ordem judicial.</p>
        <p><b>Cuidados:</b></p>
        <ul>
            <li>Perdeu a senha sem a chave de recuperação, perdeu os dados (o MEGA não consegue recuperar). Ao criar a conta, baixe a <b>chave de recuperação</b> e guarde em lugar seguro.</li>
            <li>Link público do MEGA leva a chave junto: este sistema nunca cria link; não crie links para estas pastas.</li>
            <li>Contas grátis muito tempo sem uso podem ser apagadas pelo MEGA: entre de vez em quando.</li>
            <li>Uma conta por equipe; quando alguém sair, troque a senha.</li>
        </ul>
        <p class="balao-info-fonte">Baseado nos termos de uso e na forma como cada serviço funciona (out/2026). Os termos mudam: confira os atuais antes de guardar dados sigilosos.</p>
    </div></details>`;
}

function htmlCartaoNuvem() {
    const on = nuvemConectada(), em = NUVEM.email || emailLembrado();
    return `<section class="card cartao-nuvem">
        <div class="card-topo"><h2>☁ Nuvem da equipe</h2><span class="contador">${on ? `conectado: ${esc(NUVEM.email)}` : em ? `conta: ${esc(em)}` : 'MEGA — só a equipe acessa'}</span></div>
        <p class="nota">Guarda os projetos e a biblioteca da equipe numa conta MEGA <b>da equipe</b>, protegida por senha; nada fica público. Cada salvamento vira uma versão; a biblioteca junta os princípios de todos os projetos. ${htmlPorQueMega()}</p>
        ${typeof htmlModoArmazenamento === 'function' ? htmlModoArmazenamento() : ''}
        <div class="botoes">
            <button type="button" class="btn btn-primary btn-sm" data-acao="nuvem-salvar">☁⬆ ${typeof modoArmazenamento === 'function' && modoArmazenamento() === 'nuvem' ? 'Guardar uma versão datada agora' : 'Salvar este projeto na nuvem'}</button>
            <button type="button" class="btn btn-secondary btn-sm" data-acao="nuvem-abrir">☁⬇ Abrir projeto da nuvem</button>
            <button type="button" class="btn btn-secondary btn-sm" data-acao="nuvem-biblioteca">📚 Atualizar a biblioteca com a nuvem</button>
            ${on || em ? '<button type="button" class="btn btn-secondary btn-sm" data-acao="nuvem-sair">Sair da nuvem</button>' : ''}
        </div>
        <div id="nuvem-lista"></div>
    </section>`;
}

async function comAviso(texto, f) {
    await nuvemGarantir();   // primeiro a senha; o aviso de "trabalhando" só depois
    avisar(texto, 'ok', 60000);
    try { return await f(); } finally { /* a mensagem final substitui esta */ }
}

Object.assign(ACOES, {
    'nuvem-salvar': async () => {
        const r = await comAviso('Salvando na nuvem da equipe…', () => salvarNaNuvem(PC.raiz));
        renderPagina(true);
        avisar(`Salvo na nuvem: pasta "${r.pasta}"${r.biblioteca ? `; ${r.biblioteca} princípio(s) novo(s) na biblioteca da equipe` : ''}${r.componentes ? `; ${r.componentes} componente(s)/material(is) novo(s) no banco da equipe` : ''}.`, 'ok', 7000);
    },
    'nuvem-abrir': async () => {
        const lst = await comAviso('Lendo os projetos da equipe…', listarProjetosNuvem);
        $('#aviso').classList.remove('visivel');
        const alvo = $('#nuvem-lista');
        if (!alvo) return;
        App.nuvemLista = lst;
        alvo.innerHTML = lst.length ? `<ul class="lista-nuvem">${lst.map((pr, i) => `<li><b>${esc(pr.nome)}</b> <small>${pr.versoes.length} versão(ões)${pr.versoes[0] && quandoArquivo(pr.versoes[0]) ? ' · última em ' + quandoArquivo(pr.versoes[0]).toLocaleString('pt-BR') : ''}</small>
            ${pr.versoes.length ? `<select data-nuvem-versao="${i}" aria-label="Versão">${pr.versoes.map((v, k) => `<option value="${k}">${esc(quandoArquivo(v) ? quandoArquivo(v).toLocaleString('pt-BR') : v.name)}</option>`).join('')}</select>
            <button type="button" class="btn btn-primary btn-sm" data-acao="nuvem-abrir-versao" data-i="${i}">Abrir</button>` : ''}</li>`).join('')}</ul>`
            : vazio('Nenhum projeto na nuvem da equipe ainda. Use "Salvar este projeto na nuvem".');
    },
    'nuvem-abrir-versao': async b => {
        const pr = App.nuvemLista[+b.dataset.i];
        const sel = $(`[data-nuvem-versao="${b.dataset.i}"]`);
        const arq = pr.versoes[sel ? +sel.value : 0];
        if (projetoTemConteudo(PC.raiz) && !confirm(`Abrir "${pr.nome}" da nuvem substitui o projeto deste navegador (o que estiver salvo na nuvem continua lá). Continuar?`)) return;
        const blob = await comAviso('Baixando da nuvem…', () => baixar(arq));
        const anteriores = imagensUsadas(PC.raiz);
        const { dados } = await lerZipOuJson(new File([blob], arq.name, { type: 'application/zip' }));
        const novo = normalizarProjeto(dados);
        const usadas = new Set(imagensUsadas(novo));
        for (const id of anteriores) if (!usadas.has(id)) await Imagens.apagar(id);
        PC.substituir(novo); App.salvoEm = new Date();
        location.hash = '#/inicio'; renderPagina();
        avisar(`Projeto "${novo.projeto.nome || pr.nome}" aberto da nuvem.`);
    },
    'nuvem-biblioteca': async () => {
        const r = await comAviso('Juntando os princípios de todos os projetos da equipe…', remontarBibliotecaNuvem);
        renderPagina(true);
        avisar(`Biblioteca da equipe atualizada: ${r.projetos} projeto(s) lidos, ${r.novos} princípio(s) novo(s).`, 'ok', 7000);
    },
    'nuvem-sair': () => { nuvemSair(); renderPagina(true); avisar('Saiu da nuvem neste navegador.'); }
});

// balões de informação fecham ao clicar fora deles
document.addEventListener('click', e => {
    document.querySelectorAll('details.balao-info[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; });
});

// ==== js/armazenamento.js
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

// ==== js/assistente.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * PREENCHIMENTO AUTOMÁTICO: monta um rascunho de todas as etapas a partir do que veio do QFD, para o usuário
 * só revisar. Nunca apaga nem troca o que já foi preenchido; só completa o que está vazio.
 */

'use strict';

/** Fluxos genéricos da função global por tipo de projeto (só entram se a função global não tiver nenhum). */
const FLUXOS_PADRAO = {
    mecanico: { entradas: { energia: ['Energia de acionamento'], material: ['Carga / objeto a processar'], sinal: ['Comando do operador'] }, saidas: { energia: ['Movimento útil', 'Perdas (calor, ruído)'], material: ['Objeto processado'], sinal: ['Indicação ao operador'] } },
    eletrico: { entradas: { energia: ['Energia elétrica da fonte'], material: [], sinal: ['Comando de liga/desliga'] }, saidas: { energia: ['Energia para a carga', 'Calor dissipado'], material: [], sinal: ['Indicação de estado', 'Medida de consumo'] } },
    automacao: { entradas: { energia: ['Energia elétrica'], material: ['Processo monitorado'], sinal: ['Comando / setpoint do usuário', 'Grandeza do processo'] }, saidas: { energia: ['Ação do atuador'], material: ['Processo controlado'], sinal: ['Dados e alarmes'] } },
    agricola: { entradas: { energia: ['Potência do trator'], material: ['Insumo', 'Solo'], sinal: ['Regulagem do operador'] }, saidas: { energia: ['Perdas por atrito'], material: ['Insumo depositado', 'Solo trabalhado'], sinal: ['Indicação de funcionamento'] } },
    misto: { entradas: { energia: ['Energia elétrica', 'Energia mecânica'], material: ['Material a processar'], sinal: ['Comando do usuário'] }, saidas: { energia: ['Movimento útil', 'Calor dissipado'], material: ['Material processado'], sinal: ['Dados e indicações'] } }
};

/** Modelo de estrutura usado quando o QFD traz poucas funções. */
const MODELO_DO_TIPO = { mecanico: ['mecanico'], eletrico: ['eletrico'], automacao: ['automacao'], agricola: ['agricola'], misto: ['mecanico', 'automacao'] };

/**
 * Preenche tudo o que der. Devolve a lista do que foi feito: [{ etapa, texto }] (para o usuário revisar).
 */
function preencherTudo(p) {
    const feito = [];
    const anota = (etapa, texto) => feito.push({ etapa, texto });

    // tipo de projeto
    if (!p.tipoProjeto) { p.tipoProjeto = detectarTipoProjeto(p); anota('escopo', `Tipo de projeto estimado: ${TIPOS_PROJETO[p.tipoProjeto].nome} (troque no Início se não for).`); }

    // 1 escopo
    let nAbs = 0;
    p.abstracao = p.abstracao.map((t, i) => { if (t.trim()) return t; const s = textoAbstracaoSugerido(p, i); if (s) nAbs++; return s; });
    if (nAbs) anota('escopo', `${nAbs} passo(s) da abstração orientada escritos a partir das especificações.`);
    if (!p.formulacao.trim() && (p.abstracao[4] || p.funcaoGlobal.nome)) { p.formulacao = p.abstracao[4] || p.funcaoGlobal.nome; anota('escopo', 'Formulação do problema copiada do passo 5 da abstração.'); }
    let nFun = 0;
    p.especificacoes.forEach(e => { if (!e.funcao) { const f = sugerirFuncaoDaEspec(e); if (f) { e.funcao = f; nFun++; } } });
    if (nFun) anota('escopo', `${nFun} especificação(ões) ganharam uma função relacionada.`);

    // 2 função global
    const fg = p.funcaoGlobal;
    if (!fg.nome.trim() && p.formulacao.trim()) { fg.nome = p.formulacao.trim(); anota('funcao-global', 'Função global = formulação do problema.'); }
    const semFluxo = ['entradas', 'saidas'].every(l => Object.values(fg[l]).every(x => !x.length));
    if (semFluxo) {
        const pad = FLUXOS_PADRAO[p.tipoProjeto] || FLUXOS_PADRAO.mecanico;
        ['entradas', 'saidas'].forEach(l => Object.keys(TIPOS_FLUXO).forEach(t => { fg[l][t] = pad[l][t].slice(); }));
        anota('funcao-global', 'Entradas e saídas genéricas do tipo de projeto (troque pelos fluxos reais).');
    }

    // 3 estrutura funcional
    const funcsEspec = [...new Set(p.funcoesQFD.concat(p.especificacoes.map(e => (e.funcao || '').trim())).filter(Boolean))];
    if (!p.estruturas.length) {
        p.estruturas.push(montarEstruturaInicial(p, []));
        p.estruturaEscolhida = p.estruturas[0].id;
        anota('estrutura', 'Estrutura 1 criada com a função global, os blocos laterais e os fluxos da caixa-preta.');
    }
    const est = PC.estrutura ? (p.estruturas.find(e => e.id === p.estruturaEscolhida) || p.estruturas[0]) : p.estruturas[0];
    const g = noGlobal(est);
    if (g && !funcoesFilhas(est, g.id).length) {
        if (funcsEspec.length) { acrescentarFuncoes(est, g.id, funcsEspec); anota('estrutura', `${funcsEspec.length} função(ões) vindas do QFD e das especificações.`); }
        if (funcoesFilhas(est, g.id).length < 3) {
            (MODELO_DO_TIPO[p.tipoProjeto] || ['mecanico']).forEach(k => aplicarModelo(est, g.id, k));
            anota('estrutura', `Funções do modelo "${(MODELO_DO_TIPO[p.tipoProjeto] || ['mecanico']).map(k => MODELOS_ESTRUTURA[k].nome).join('" e "')}" acrescentadas e ligadas.`);
        }
        const principal = ['material', 'energia', 'sinal'].find(t => fg.entradas[t].length) || 'material';
        encadearFuncoes(est, g.id, principal);
        organizarNivel(est, g.id);
        anota('estrutura', 'Funções ligadas em sequência e aos fluxos da fronteira (rascunho: confira as setas).');
    }
    // desdobramento especificação → função
    p.especificacoes.forEach(e => { if (!lista(e.funcoesIds).length) e.funcoesIds = funcoesDaEspec(est, e).map(n => n.id); });

    // 4 princípios: ideias do QFD + catálogo
    const folhas = funcoesFolha(est);
    let nIdeia = 0, nCat = 0;
    p.ideiasQFD.forEach(ide => {
        const alvo = ide.especIds.map(id => p.especificacoes.find(e => e.id === id)).filter(Boolean)
            .flatMap(e => funcoesDaEspec(est, e)).flatMap(f => funcoesFilhas(est, f.id).length ? folhasDe(est, f.id) : [f]);
        [...new Set(alvo)].forEach(f => {
            const l = principiosDe(p, f.id);
            if (l.some(x => semAcento(x.nome) === semAcento(ide.titulo))) return;
            l.push({ id: uid('pr'), nome: ide.titulo, descricao: ide.descricao, imagem: null, metodo: 'Brainstorming', sugerido: true, origem: 'qfd', maturidade: '', concorrentes: [], fonte: 'Caderno de ideias do QFD', imagemUrl: '', vantagens: '', desvantagens: '' });
            nIdeia++;
        });
    });
    let nBib = 0;
    if (typeof sugerirDaBiblioteca === 'function') folhas.forEach(f => {
        const l = principiosDe(p, f.id);
        sugerirDaBiblioteca(f.nome, 3).forEach(i => {
            if (l.some(x => semAcento(x.nome) === semAcento(i.nome))) return;
            l.push({ id: uid('pr'), nome: i.nome, descricao: i.descricao, imagem: null, metodo: i.metodo || 'Análise de sistemas técnicos existentes', sugerido: true, origem: 'biblioteca', maturidade: i.maturidade, custo: i.custo, custoValor: null, concorrentes: i.concorrentes || [], fonte: i.fonte || '', imagemUrl: '', vantagens: '', desvantagens: '' });
            nBib++;
        });
    });
    if (nBib) anota('principios', `${nBib} princípio(s) da biblioteca da equipe (projetos anteriores).`);
    folhas.forEach(f => {
        const l = principiosDe(p, f.id);
        if (l.length >= 3) return;
        sugerirPrincipios(f.nome, 4).forEach(s => {
            if (l.length >= 4 || l.some(x => semAcento(x.nome) === semAcento(s.nome))) return;
            l.push({ id: uid('pr'), nome: s.nome, descricao: s.descricao, imagem: null, metodo: 'Catálogo de projeto', sugerido: true, origem: 'catalogo', maturidade: 'mercado', concorrentes: [], fonte: '', imagemUrl: '', vantagens: '', desvantagens: '' });
            nCat++;
        });
    });
    if (nIdeia) anota('principios', `${nIdeia} ideia(s) do caderno de ideias do QFD viraram princípios.`);
    if (nCat) anota('principios', `${nCat} princípio(s) do catálogo. Para pesquisar mais (concorrentes, patentes), use o pacote para IA.`);
    const semPrincipio = folhas.filter(f => !principiosDe(p, f.id).length);
    if (semPrincipio.length) anota('principios', `Sem sugestão para: ${semPrincipio.map(f => f.nome).join('; ')} — preencha à mão ou com a IA.`);

    // 5 matriz: 3 concepções diferentes
    if (!p.variantes.length && folhas.length && folhas.every(f => principiosDe(p, f.id).length)) {
        const cs = combinacoesDiversas(gerarCombinacoes(p, est, 400), 3);
        const nomes = ['Mais simples', 'Alternativa', 'Inovadora'];
        cs.forEach((c, i) => { const v = novaVariante(p, c.escolhas); v.nome = nomes[i] || v.nome; });
        if (cs.length) anota('matriz', `${cs.length} concepção(ões) montadas automaticamente, bem diferentes entre si.`);
    }

    // 6 seleção: perguntas e critérios das necessidades
    if (!p.selecao.passa.perguntas.length && p.necessidades.length) { p.selecao.passa.perguntas = p.necessidades.map(n => ({ id: uid('pp'), texto: perguntaDaNecessidade(n.descricao) })); anota('selecao', 'Perguntas do passa/não passa geradas das necessidades.'); }
    if (!p.selecao.avaliacao.criterios.length && p.necessidades.length) { p.selecao.avaliacao.criterios = p.necessidades.map(n => ({ id: uid('cr'), texto: n.descricao, peso: Math.round((n.peso || 0) * 1000) / 10 || 1 })); anota('selecao', 'Critérios da matriz de avaliação com os pesos do QFD.'); }

    if (feito.length) p.ultimoPreenchimento = { em: new Date().toISOString(), itens: feito };
    return feito;
}

/** Funções elementares abaixo de uma função. */
function folhasDe(est, id) {
    const fs = funcoesFilhas(est, id);
    return fs.length ? fs.flatMap(f => folhasDe(est, f.id)) : [est.nos.find(n => n.id === id)];
}

// ==== js/ia.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * PESQUISA COM IA (multiagente): monta um pacote (prompt + contexto + imagens) para qualquer assistente de IA
 * (ChatGPT, Claude, Gemini, Copilot…) pesquisar princípios de solução a partir dos concorrentes, de patentes e da
 * literatura, e devolver um JSON num formato fixo, que esta ferramenta importa direto para a matriz morfológica.
 */

'use strict';

const IA_FORMATO = 'projeto-conceitual-ia';

function slug(t, n = 40) { return nomeSeguro(t).slice(0, n) || 'item'; }

/** Contexto estruturado do projeto para a IA (vai como contexto.json e resumido no prompt). */
function contextoIA(p) {
    const est = PC.estrutura ? (p.estruturas.find(e => e.id === p.estruturaEscolhida) || p.estruturas[0]) : null;
    const folhas = funcoesFolha(est);
    const fluxosDe = (f) => {
        if (!est) return { entradas: [], saidas: [] };
        const nivel = ligacoesDoNivel(est, f.pai);
        const nome = id => String(id).startsWith('porta:') ? 'fronteira' : (est.nos.find(n => n.id === id) || {}).nome || '?';
        return {
            entradas: nivel.filter(l => l.para === f.id).map(l => `${TIPOS_FLUXO[l.tipo]}: ${l.rotulo || '—'} (de ${nome(l.de)})`),
            saidas: nivel.filter(l => l.de === f.id).map(l => `${TIPOS_FLUXO[l.tipo]}: ${l.rotulo || '—'} (para ${nome(l.para)})`)
        };
    };
    const arvore = [];
    if (est) {
        const visita = (id, prof) => funcoesFilhas(est, id).forEach(f => { arvore.push({ codigo: 'F' + numeroFuncao(est, f.id), nome: f.nome, nivel: prof, elementar: !funcoesFilhas(est, f.id).length }); visita(f.id, prof + 1); });
        const g = noGlobal(est); if (g) visita(g.id, 1);
    }
    return {
        formato: 'projeto-conceitual-contexto', versao: 1,
        projeto: p.projeto.nome, cliente: p.projeto.cliente,
        tipoProjeto: TIPOS_PROJETO[p.tipoProjeto] ? TIPOS_PROJETO[p.tipoProjeto].nome : 'não informado',
        problema: p.formulacao,
        funcaoGlobal: { nome: p.funcaoGlobal.nome, entradas: p.funcaoGlobal.entradas, saidas: p.funcaoGlobal.saidas },
        especificacoes: p.especificacoes.map(e => ({ codigo: e.codigo, especificacao: e.descricao, meta: e.meta, sentido: { up: 'quanto maior melhor', down: 'quanto menor melhor', none: 'valor-alvo' }[e.sentido], pesoPercentual: Math.round((e.peso || 0) * 1000) / 10, custo: !!e.ehCusto })),
        necessidades: p.necessidades.map(n => ({ necessidade: n.descricao, pesoPercentual: Math.round((n.peso || 0) * 1000) / 10 })),
        restricoes: p.restricoes.map(r => r.texto).filter(Boolean),
        concorrentes: p.concorrentes.map(c => ({ nome: c.nome, melhorQueNos: p.necessidades.filter(n => (c.notas[n.id] || 0) > (p.notasNosso[n.id] || 0)).map(n => n.descricao), piorQueNos: p.necessidades.filter(n => c.notas[n.id] && (c.notas[n.id] || 0) < (p.notasNosso[n.id] || 0)).map(n => n.descricao) })),
        estadoDaTecnica: p.referencias.map(r => ({ tipo: r.tipo, identificacao: r.identificacao, titulo: r.titulo, resumo: r.resumo, link: r.link })),
        estruturaDeFuncoes: arvore,
        funcoesElementares: folhas.map(f => ({
            codigo: 'F' + numeroFuncao(est, f.id), funcao: f.nome, ...fluxosDe(f),
            especificacoesLigadas: p.especificacoes.filter(e => funcoesDaEspec(est, e).some(x => x.id === f.id || ancestrais(est, f.id).some(a => a.id === x.id))).map(e => e.descricao),
            principiosJaLevantados: principiosDe(p, f.id).map(x => ({ nome: x.nome, descricao: x.descricao, origem: ORIGENS_PRINCIPIO[x.origem] || '', imagem: x.imagem ? arquivoImagemIA(est, f, x) : '' }))
        }))
    };
}

function arquivoImagemIA(est, f, x) { return `imagens/F${numeroFuncao(est, f.id)}-${slug(x.nome, 30)}`; } // a extensão vem do tipo da imagem

/** Texto do prompt (multiagente), em português, com o formato de resposta. */
function promptIA(p) {
    const c = contextoIA(p);
    const lista = (arr, f) => arr.length ? arr.map(f).join('\n') : '- (nenhum)';
    const temImg = c.funcoesElementares.some(f => f.principiosJaLevantados.some(x => x.imagem)) || p.concepcao.imagens.length;
    const exemploCod = (c.funcoesElementares[0] || {}).codigo || 'F1';
    return `# Pesquisa de princípios de solução — projeto conceitual
Projeto: **${c.projeto || 'sem nome'}**${c.cliente ? ` · Cliente: ${c.cliente}` : ''} · Tipo: ${c.tipoProjeto}

Você vai trabalhar como uma **equipe de 4 agentes**. Se a sua plataforma permite vários agentes (ou pesquisa profunda / navegação na web), rode os agentes 1, 2 e 3 em paralelo e o 4 no fim. Se não permite, faça as 4 etapas em sequência, uma depois da outra. **Use pesquisa na web** sempre que puder.

## Agentes
1. **Agente de concorrentes** — para cada função elementar, descubra **como os concorrentes resolvem** essa função (os da lista abaixo e outros produtos do mercado). Use catálogos, manuais, fotos e vídeos dos fabricantes. Diga qual concorrente usa qual princípio.
2. **Agente de patentes e literatura** — procure em Google Patents, Espacenet, INPI e artigos científicos (Google Acadêmico, ScienceDirect, IEEE, MDPI) princípios diferentes dos de mercado. Cite a patente ou o artigo.
3. **Agente especialista (${c.tipoProjeto})** — proponha princípios por outros efeitos físicos e tecnologias novas (métodos discursivos: catálogos de projeto, TRIZ, esquemas de classificação; e intuitivos: analogias, sistemas naturais).
4. **Agente integrador e crítico** — junte tudo, **tire repetições**, descarte o que fere as especificações ou as restrições, ordene os princípios **do mais adequado para o menos adequado** em cada função, classifique a maturidade, aponte incompatibilidades entre princípios de funções diferentes e monte **3 concepções** (uma combinação por concepção, bem diferentes entre si). No fim, confira se o JSON está válido.

## O problema
${c.problema || '(sem formulação)'}

**Função global:** ${c.funcaoGlobal.nome || '—'}
- Entradas: ${fluxosTexto(c.funcaoGlobal.entradas)}
- Saídas: ${fluxosTexto(c.funcaoGlobal.saidas)}

## Especificações de projeto (do QFD; peso = importância)
${lista(c.especificacoes, e => `- ${e.codigo ? e.codigo + ' ' : ''}${e.especificacao}${e.meta ? ` — meta ${e.meta}` : ''} (${e.sentido}; peso ${e.pesoPercentual}%)${e.custo ? ' [custo]' : ''}`)}

## Necessidades dos clientes
${lista(c.necessidades, n => `- ${n.necessidade} (peso ${n.pesoPercentual}%)`)}

## Restrições
${lista(c.restricoes, r => `- ${r}`)}

## Concorrentes (use-os como base)
${lista(c.concorrentes, k => `- **${k.nome}**${k.melhorQueNos.length ? ` — os clientes acham melhor que o nosso em: ${k.melhorQueNos.join('; ')}` : ''}${k.piorQueNos.length ? ` — pior em: ${k.piorQueNos.join('; ')}` : ''}`)}
${c.concorrentes.length ? 'Descubra os princípios de solução que fazem esses concorrentes serem melhores nos pontos citados.' : 'Não há concorrentes cadastrados: identifique os principais produtos do mercado para este problema.'}

## Estado da técnica já levantado
${lista(c.estadoDaTecnica, r => `- [${r.tipo || 'ref.'}] ${[r.identificacao, r.titulo].filter(Boolean).join(' — ')}${r.resumo ? `: ${r.resumo}` : ''}${r.link ? ` (${r.link})` : ''}`)}

## Estrutura de funções
${lista(c.estruturaDeFuncoes, f => `${'  '.repeat(f.nivel - 1)}- ${f.codigo} ${f.nome}${f.elementar ? '' : ' (desdobrada)'}`)}

## Funções elementares — pesquise princípios para CADA UMA
${c.funcoesElementares.map(f => `### ${f.codigo} ${f.funcao}
${f.entradas.length ? `- Entra: ${f.entradas.join('; ')}\n` : ''}${f.saidas.length ? `- Sai: ${f.saidas.join('; ')}\n` : ''}${f.especificacoesLigadas.length ? `- Especificações ligadas: ${f.especificacoesLigadas.join('; ')}\n` : ''}- Já levantados pela equipe (não repita; pode complementar): ${f.principiosJaLevantados.length ? f.principiosJaLevantados.map(x => x.nome + (x.imagem ? ` [foto: ${x.imagem}]` : '')).join('; ') : 'nenhum'}`).join('\n\n')}
${temImg ? `
## Imagens anexadas
As imagens anexadas (pasta \`imagens/\` e \`esbocos/\` do pacote) mostram princípios e esboços que a equipe já considerou; o nome do arquivo começa pelo código da função. **Olhe as imagens** para entender o que já existe e proponha alternativas diferentes.` : ''}

## Regras
- Responda em português do Brasil.
- De 3 a 6 princípios por função, **fisicamente diferentes** entre si (não só marcas diferentes do mesmo princípio).
- Não invente: fabricantes, patentes, artigos e links precisam existir. Se não tiver certeza, deixe o campo vazio.
- "imagemUrl" só com link direto de uma imagem que existe (foto do produto, figura da patente); senão, deixe vazio.
- "maturidade": "mercado" (existe pronto para comprar), "adaptar" (existe, mas precisa adaptar) ou "desenvolver" (precisa ser desenvolvido).
- "custo": custo relativo do princípio para este produto — "baixo", "medio" ou "alto".
- "metodo": um destes — Pesquisa bibliográfica; Análise de sistemas naturais; Análise de sistemas técnicos existentes; Analogias; Medições e testes em modelos; Brainstorming; Método 635; Método Delphi; Sinergia; Analogia direta; Analogia simbólica; Combinação de métodos; Estudo sistemático de sistemas técnicos; Esquemas de classificação; Catálogo de projeto; TRIZ; Matriz morfológica.
- Use exatamente os códigos das funções (${exemploCod}, …).

## Formato da resposta (obrigatório)
Termine a resposta com **um único bloco JSON** neste formato (o sistema importa esse bloco direto para a matriz morfológica):

\`\`\`json
{
  "formato": "${IA_FORMATO}",
  "versao": 1,
  "concorrentes": [
    { "nome": "Nome do produto/fabricante", "descricao": "o que é", "fonte": "link" }
  ],
  "funcoes": [
    {
      "codigo": "${exemploCod}",
      "funcao": ${JSON.stringify((c.funcoesElementares[0] || {}).funcao || 'nome da função')},
      "principios": [
        {
          "nome": "Nome curto do princípio",
          "descricao": "Como funciona, em uma ou duas frases",
          "metodo": "Análise de sistemas técnicos existentes",
          "concorrentes": ["Produto que usa este princípio"],
          "maturidade": "mercado",
          "custo": "baixo",
          "vantagens": "…",
          "desvantagens": "…",
          "fonte": "link ou referência (patente, artigo, catálogo)",
          "imagemUrl": ""
        }
      ]
    }
  ],
  "incompatibilidades": [
    { "a": "F1 :: nome do princípio", "b": "F2 :: nome do princípio", "motivo": "por que não funcionam juntos" }
  ],
  "concepcoes": [
    { "nome": "Nome da concepção", "ideia": "a ideia em uma frase", "escolhas": { "${exemploCod}": "nome do princípio escolhido" } }
  ],
  "observacoes": "riscos, lacunas, sugestões"
}
\`\`\`
`;
}

function fluxosTexto(f) {
    const partes = Object.keys(TIPOS_FLUXO).filter(t => (f[t] || []).length).map(t => `${TIPOS_FLUXO[t]}: ${f[t].join(', ')}`);
    return partes.length ? partes.join(' · ') : '—';
}

/** Pacote ZIP para a IA: prompt.md, contexto.json, imagens dos princípios e esboços, LEIA-ME. */
async function montarPacoteIA(p) {
    const zip = new JSZip();
    const est = PC.estrutura ? (p.estruturas.find(e => e.id === p.estruturaEscolhida) || p.estruturas[0]) : null;
    zip.file('prompt.md', promptIA(p));
    zip.file('contexto.json', JSON.stringify(contextoIA(p), null, 2));
    for (const f of funcoesFolha(est)) {
        for (const x of principiosDe(p, f.id).filter(y => y.imagem)) {
            const r = await Imagens.ler(x.imagem);
            if (r && r.blob) zip.file(arquivoImagemIA(est, f, x) + '.' + extensao(r.tipo), r.blob);
        }
    }
    for (const im of p.concepcao.imagens) {
        const r = await Imagens.ler(im.id);
        if (r && r.blob) zip.file(`esbocos/${slug(im.legenda || im.id)}.${extensao(r.tipo)}`, r.blob);
    }
    zip.file('LEIA-ME.txt', [
        'COMO USAR ESTE PACOTE',
        '1. Abra um assistente de IA (ChatGPT, Claude, Gemini, Copilot…). De preferência com pesquisa na web / pesquisa profunda ligada.',
        '2. Anexe as imagens das pastas imagens/ e esbocos/ (se houver) e o arquivo contexto.json.',
        '3. Copie todo o texto de prompt.md e cole como mensagem.',
        '4. Quando a IA terminar, copie a resposta inteira (ou só o bloco JSON do fim).',
        '5. No Sistema de Projeto Conceitual, etapa "Princípios de solução", cole em "Colar a resposta da IA" e clique em Importar.'
    ].join('\n'));
    return zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
}

/** Acha o JSON na resposta (com ou sem ```json, com texto antes e depois). */
function extrairJsonIA(texto) {
    const t = String(texto || '').replace(/^﻿/, '');
    const blocos = [...t.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)].map(m => m[1]);
    const candidatos = blocos.reverse().concat([t]);
    for (const c of candidatos) {
        const i = c.indexOf('{'), j = c.lastIndexOf('}');
        if (i < 0 || j <= i) continue;
        try { return JSON.parse(c.slice(i, j + 1)); } catch (e) {
            try { return JSON.parse(c.slice(i, j + 1).replace(/,\s*([}\]])/g, '$1').replace(/[“”]/g, '"')); } catch (e2) { /* tenta o próximo */ }
        }
    }
    throw new Error('Não achei um JSON válido na resposta. Copie a resposta inteira da IA (ou o bloco que começa com { e termina com }).');
}

/**
 * Importa a resposta da IA: princípios por função (pelo código F… ou pelo nome), concorrentes, incompatibilidades
 * e concepções. Não apaga nada; princípio com o mesmo nome é completado. Devolve um resumo.
 */
function importarRespostaIA(p, dados) {
    if (!dados || typeof dados !== 'object' || !Array.isArray(dados.funcoes)) throw new Error('A resposta não está no formato pedido (falta a lista "funcoes").');
    const est = PC.estrutura ? (p.estruturas.find(e => e.id === p.estruturaEscolhida) || p.estruturas[0]) : null;
    const folhas = funcoesFolha(est);
    const porCodigo = new Map(folhas.map(f => [('F' + numeroFuncao(est, f.id)).toUpperCase(), f]));
    const acharF = (cod, nome) => porCodigo.get(String(cod || '').trim().toUpperCase().replace(/^(?!F)/, 'F'))
        || folhas.find(f => semAcento(f.nome) === semAcento(nome || ''))
        || folhas.find(f => nome && semAcento(f.nome).includes(semAcento(nome)));
    const r = { principios: 0, completados: 0, semFuncao: [], concorrentes: 0, incompatibilidades: 0, concepcoes: 0, imagens: [] };
    const metodosValidos = Object.values(METODOS_BUSCA).flatMap(g => g.itens);
    dados.funcoes.forEach(fx => {
        const f = acharF(fx.codigo, fx.funcao);
        if (!f) { r.semFuncao.push(fx.codigo || fx.funcao || '?'); return; }
        const l = principiosDe(p, f.id);
        lista(fx.principios).forEach(px => {
            const nome = txt(px.nome, 120).trim();
            if (!nome) return;
            const campos = {
                descricao: txt(px.descricao, 600), metodo: metodosValidos.find(m => semAcento(m) === semAcento(px.metodo || '')) || txt(px.metodo, 80),
                concorrentes: lista(px.concorrentes).map(c => txt(c, 120)).filter(Boolean), maturidade: MATURIDADES[px.maturidade] ? px.maturidade : '', custo: CUSTOS[semAcento(px.custo || '')] ? semAcento(px.custo) : '',
                vantagens: txt(px.vantagens, 400), desvantagens: txt(px.desvantagens, 400), fonte: txt(px.fonte, 400),
                imagemUrl: /^https?:\/\/\S+$/i.test(String(px.imagemUrl || '').trim()) ? String(px.imagemUrl).trim().slice(0, 600) : ''
            };
            const ja = l.find(x => semAcento(x.nome) === semAcento(nome));
            if (ja) {
                Object.entries(campos).forEach(([k, v]) => { if (Array.isArray(v) ? v.length && !ja[k].length : v && !ja[k]) ja[k] = v; });
                r.completados++;
                if (ja.imagemUrl && !ja.imagem) r.imagens.push(ja);
                return;
            }
            const novo = Object.assign({ id: uid('pr'), nome, imagem: null, sugerido: true, origem: 'ia' }, campos);
            l.push(novo); r.principios++;
            if (novo.imagemUrl) r.imagens.push(novo);
        });
    });
    // concorrentes
    lista(dados.concorrentes).forEach(c => {
        const nome = txt(c && c.nome, 120).trim();
        if (!nome || p.concorrentes.some(x => semAcento(x.nome) === semAcento(nome))) return;
        p.concorrentes.push({ id: uid('cc'), nome, descricao: txt(c.descricao, 300), fonte: txt(c.fonte, 400), notas: {}, origem: 'ia' });
        r.concorrentes++;
    });
    // "F1 :: nome" → princípio
    const acharP = (ref) => {
        const [cod, ...resto] = String(ref || '').split('::');
        const nome = resto.join('::').trim() || cod.trim();
        const fs = resto.length ? [acharF(cod.trim(), '')].filter(Boolean) : folhas;
        for (const f of fs) { const x = principiosDe(p, f.id).find(y => semAcento(y.nome) === semAcento(nome)); if (x) return x; }
        return null;
    };
    lista(dados.incompatibilidades).forEach(i => {
        const a = acharP(i && i.a), b = acharP(i && i.b);
        if (!a || !b || a.id === b.id || incompativeis(p, a.id, b.id)) return;
        p.incompatibilidades.push({ id: uid('ic'), a: a.id, b: b.id, nota: txt(i.motivo, 200) });
        r.incompatibilidades++;
    });
    lista(dados.concepcoes).forEach(cx => {
        const escolhas = {};
        Object.entries((cx && cx.escolhas) || {}).forEach(([cod, nome]) => {
            const f = acharF(cod, cod);
            if (!f) return;
            const x = principiosDe(p, f.id).find(y => semAcento(y.nome) === semAcento(nome));
            if (x) escolhas[f.id] = x.id;
        });
        if (!Object.keys(escolhas).length) return;
        const v = novaVariante(p, escolhas);
        v.nome = 'IA: ' + txt(cx.nome || v.nome, 50); v.descricao = txt(cx.ideia, 300);
        r.concepcoes++;
    });
    p.ia = { importadoEm: new Date().toISOString(), resumo: txt(dados.observacoes, 2000) };
    return r;
}

/** Tenta guardar as imagens indicadas pela IA (muitos sites bloqueiam: aí fica só o link). */
async function baixarImagensIA(itens) {
    let ok = 0;
    for (const x of itens) {
        try {
            const resp = await fetch(x.imagemUrl, { mode: 'cors' });
            if (!resp.ok) continue;
            const blob = await resp.blob();
            if (!/^image\//.test(blob.type)) continue;
            x.imagem = await Imagens.salvar(new File([blob], 'ia.' + (blob.type.split('/')[1] || 'jpg'), { type: blob.type }), x.nome);
            ok++;
        } catch (e) { /* bloqueado pelo site: fica o link */ }
    }
    return ok;
}

/** Cartão "Pesquisar com IA" (usado nas etapas de princípios e matriz). */
function htmlCartaoIA(p, compacto = false) {
    const ultima = p.ia && p.ia.importadoEm ? `<p class="nota">Última resposta importada em ${new Date(p.ia.importadoEm).toLocaleString('pt-BR')}.${p.ia.resumo ? ` Observações da IA: <i>${esc(p.ia.resumo.slice(0, 400))}</i>` : ''}</p>` : '';
    if (compacto) return `<section class="card cartao-ia"><div class="card-topo"><h2>🤖 Pesquisar com IA</h2><a class="btn btn-secondary btn-sm" href="#/principios">Abrir em Princípios de solução →</a></div>
        <p class="nota">Gere um pacote para uma IA pesquisar concorrentes, patentes e novos princípios e montar concepções; a resposta volta direto para esta matriz.</p>${ultima}</section>`;
    return `<section class="card cartao-ia">
        <h2>🤖 Pesquisar com IA (concorrentes, patentes, novas ideias)</h2>
        <ol class="passos-ia">
            <li><b>Baixe o pacote</b> (pedido pronto + fotos + contexto) ou só copie o pedido.
                <div class="botoes"><button type="button" class="btn btn-primary btn-sm" data-acao="ia-pacote">⬇ Baixar pacote para a IA</button>
                <button type="button" class="btn btn-secondary btn-sm" data-acao="ia-copiar">📋 Copiar o pedido</button>
                <button type="button" class="btn btn-secondary btn-sm" data-acao="ia-ver">Ver o pedido</button></div></li>
            <li><b>Abra a sua IA</b> (ChatGPT, Claude, Gemini, Copilot… de preferência com pesquisa na web), anexe as fotos e o contexto.json do pacote e cole o pedido.</li>
            <li><b>Cole aqui a resposta</b> da IA (inteira, ou só o bloco JSON) e clique em Importar.
                <textarea id="ia-resposta" rows="4" placeholder="Cole aqui a resposta da IA…" aria-label="Resposta da IA"></textarea>
                <div class="botoes"><button type="button" class="btn btn-primary btn-sm" data-acao="ia-importar">⇩ Importar a resposta</button></div></li>
        </ol>
        <pre id="ia-prompt" class="ia-prompt" hidden></pre>
        ${ultima}
    </section>`;
}

Object.assign(ACOES, {
    'ia-pacote': async () => {
        const p = PC.p;
        if (!funcoesFolha(PC.estrutura()).length) { avisar('Monte primeiro a estrutura de funções.', 'erro'); return; }
        const blob = await montarPacoteIA(p);
        baixarArquivo(blob, `${nomeSeguro(p.projeto.nome || 'projeto')}-pacote-ia.zip`);
        avisar('Pacote baixado: abra o LEIA-ME.txt dentro dele.');
    },
    'ia-copiar': async () => {
        const t = promptIA(PC.p);
        try { await navigator.clipboard.writeText(t); avisar('Pedido copiado. Cole na sua IA.'); }
        catch (e) { const pre = $('#ia-prompt'); pre.hidden = false; pre.textContent = t; avisar('Não deu para copiar sozinho: selecione o texto abaixo e copie.', 'erro'); }
    },
    'ia-ver': () => { const pre = $('#ia-prompt'); pre.hidden = !pre.hidden; if (!pre.hidden) pre.textContent = promptIA(PC.p); },
    'ia-importar': async () => {
        const texto = ($('#ia-resposta') || {}).value || '';
        if (!texto.trim()) { avisar('Cole a resposta da IA na caixa.', 'erro'); return; }
        const r = importarRespostaIA(PC.p, extrairJsonIA(texto));
        salvar();
        renderPagina(true);
        avisar(`IA: ${r.principios} princípio(s) novo(s), ${r.completados} completado(s), ${r.concorrentes} concorrente(s), ${r.incompatibilidades} incompatibilidade(s), ${r.concepcoes} concepção(ões).${r.semFuncao.length ? ` Funções não encontradas: ${r.semFuncao.join(', ')}.` : ''}`, 'ok', 9000);
        if (r.imagens.length) {
            const n = await baixarImagensIA(r.imagens);
            if (n) { salvar(); renderPagina(true); }
            avisar(`${n} de ${r.imagens.length} imagem(ns) da IA guardada(s)${n < r.imagens.length ? '; as outras ficam como link (o site não deixa baixar)' : ''}.`, 'ok', 7000);
        }
    }
});

// ==== js/banco-solucoes.js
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

// ==== js/analises.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * ANÁLISES: o que falta (pendências), rastreabilidade especificação → função → princípio, maturidade (TRL) das funções
 * da concepção escolhida, concorrentes — e a exportação das funções para o Gestão de Projetos (análise de TRL).
 */

'use strict';

const FORMATO_GESTAO = 'projeto-conceitual-gestao';

function estDoProjeto(p) { return p.estruturas.find(e => e.id === p.estruturaEscolhida) || p.estruturas[0] || null; }

/** Lista do que falta ou merece atenção. nivel: 'alta' | 'media' | 'info'. */
function pendencias(p) {
    const out = [];
    const add = (nivel, texto, etapa) => out.push({ nivel, texto, etapa });
    const est = estDoProjeto(p);
    if (!p.especificacoes.length) add('alta', 'Sem especificações: importe o backup do QFD.', 'escopo');
    if (!p.formulacao.trim()) add('alta', 'Falta a formulação do problema.', 'escopo');
    if (p.abstracao.some(t => !t.trim())) add('media', `Abstração orientada: ${p.abstracao.filter(t => !t.trim()).length} passo(s) vazio(s).`, 'escopo');
    if (!p.funcaoGlobal.nome.trim()) add('alta', 'Falta o nome da função global.', 'funcao-global');
    if (!est) { add('alta', 'Falta a estrutura de funções.', 'estrutura'); return out; }
    const semF = p.especificacoes.filter(e => !e.ehCusto && !funcoesDaEspec(est, e).length);
    if (semF.length) add('alta', `Especificação sem função (indica função faltando): ${semF.map(e => e.descricao).join('; ')}.`, 'analises');
    const folhas = funcoesFolha(est);
    const sem = folhas.filter(f => !principiosDe(p, f.id).length), um = folhas.filter(f => principiosDe(p, f.id).length === 1);
    if (sem.length) add('alta', `Funções sem princípio de solução: ${sem.map(f => f.nome).join('; ')}.`, 'principios');
    if (um.length) add('media', `Funções com um só princípio (sem alternativa): ${um.map(f => f.nome).join('; ')}.`, 'principios');
    const soltas = [];
    est.nos.filter(n => n.tipo === 'funcao' && funcoesFilhas(est, n.id).length).forEach(n => {
        const pt = portasDoNivel(est, n.id), ligs = ligacoesDoNivel(est, n.id);
        pt.entradas.concat(pt.saidas).forEach(l => { if (!ligs.some(x => x.de === 'porta:' + l.id || x.para === 'porta:' + l.id)) soltas.push(`${l.rotulo || TIPOS_FLUXO[l.tipo]} (em ${n.nome})`); });
    });
    if (soltas.length) add('media', `Fluxos que entram/saem e não chegam a nenhuma função interna: ${soltas.join('; ')}.`, 'estrutura');
    const isoladas = est.nos.filter(n => n.tipo === 'funcao' && !n.global && !est.ligacoes.some(l => l.de === n.id || l.para === n.id));
    if (isoladas.length) add('media', `Funções sem nenhuma ligação no diagrama: ${isoladas.map(f => f.nome).join('; ')}.`, 'estrutura');
    if (!p.variantes.length) add('alta', 'Nenhuma concepção montada na matriz morfológica.', 'matriz');
    p.variantes.forEach(v => {
        const falta = folhas.filter(f => !v.escolhas[f.id]).length;
        if (falta) add('media', `"${v.nome}" sem princípio em ${falta} função(ões).`, 'matriz');
        if (conflitosVariante(p, v).length) add('alta', `"${v.nome}" usa princípios incompatíveis.`, 'matriz');
    });
    if (p.baseAnterior && p.especificacoes.length && p.especificacoes.every(e => e.revisao === 'mantida'))
        add('info', `Projeto partiu de "${p.baseAnterior.nome}": nenhuma especificação foi revisada ainda (todas "mantida"). Confirme com a equipe.`, 'escopo');
    if (typeof concepcoesEmEvolucao === 'function') {
        const evo = concepcoesEmEvolucao(p);
        if (evo.length && p.especificacoes.length && !evo.some(v => Object.keys(p.selecao.final.notas[v.id] || {}).length))
            add('media', 'Falta a avaliação final das concepções promissoras pelas especificações (Reis, etapa 2.7).', 'selecao');
        const semEvo = evo.filter(v => { const e = p.selecao.evolucao[v.id] || {}; return !(e.massa || e.dimensoes || e.imagem); });
        if (semEvo.length) add('info', `Concepções promissoras sem estimativa de massa/dimensões ou esboço: ${semEvo.map(v => v.nome).join(', ')}.`, 'selecao');
    }
    const semJulg = p.variantes.filter(v => !(p.selecao.viabilidade[v.id] || {}).estado);
    if (p.variantes.length && semJulg.length) add('media', `Seleção: falta julgar a viabilidade de ${semJulg.map(v => v.nome).join(', ')}.`, 'selecao');
    const v = p.variantes.find(x => x.id === p.concepcao.varianteId);
    if (p.variantes.length && !v) add('alta', 'Nenhuma concepção escolhida.', 'concepcao');
    if (v) {
        const semMat = folhas.filter(f => { const x = acharPrincipio(p, v.escolhas[f.id]); return x && !x.maturidade; });
        if (semMat.length) add('media', `Maturidade não informada (TRL) em: ${semMat.map(f => f.nome).join('; ')}.`, 'analises');
        const dev = folhas.filter(f => { const x = acharPrincipio(p, v.escolhas[f.id]); return x && x.maturidade === 'desenvolver'; });
        if (dev.length) add('info', `Funções que precisam ser desenvolvidas (TRL baixo, maior risco): ${dev.map(f => f.nome).join('; ')}.`, 'analises');
        if (!p.concepcao.descricao.trim()) add('media', 'A concepção escolhida está sem descrição.', 'concepcao');
        if (typeof fmeaCritico === 'function') {
            if (!p.fmea.length) add('media', 'FMEA da concepção não feita (o que pode falhar em cada função).', 'concepcao');
            const crit = p.fmea.filter(l => fmeaCritico(l) && !String(l.acao || '').trim());
            if (crit.length) add('media', `FMEA: ${crit.length} modo(s) de falha crítico(s) sem ação definida.`, 'concepcao');
        }
    }
    return out;
}

/** Linhas da tabela de maturidade: função elementar → princípio da concepção escolhida. */
function linhasMaturidade(p) {
    const est = estDoProjeto(p), v = p.variantes.find(x => x.id === p.concepcao.varianteId);
    return funcoesFolha(est).map(f => ({ f, x: v ? acharPrincipio(p, v.escolhas[f.id]) : null, especs: p.especificacoes.filter(e => funcoesDaEspec(est, e).some(n => n.id === f.id || ancestrais(est, f.id).some(a => a.id === n.id))) }));
}

// ============================================================================
// EXPORTAÇÃO PARA O GESTÃO DE PROJETOS (projeto conceitual → árvore TRL)
// ============================================================================

/**
 * Formato do Gestão de Projetos (produto.etapas.conceitual): funções parciais → subfunções, com princípios (um por linha)
 * e o escolhido; desdobramento das especificações; concepções. Leva junto o backup do QFD, para o Gestão importar tudo
 * de uma vez.
 */
function notaFinalTexto(p, id) {
    if (typeof avaliacaoFinal !== 'function') return '';
    const l = avaliacaoFinal(p).linhas.find(x => x.id === id);
    if (!l || l.nota === null) return '';
    const e = p.selecao.evolucao[id] || {};
    return `Avaliação pelas especificações: ${l.nota.toLocaleString('pt-BR', { maximumFractionDigits: 2 })} de 5` + (l.fracos.length ? ` (ponto fraco: ${l.fracos.map(f => f.descricao).join(', ')})` : '') +
        (e.massa ? `; massa estimada ${e.massa}` : '') + (e.dimensoes ? `; dimensões ${e.dimensoes}` : '');
}

function exportarParaGestao(p) {
    const est = estDoProjeto(p);
    const v = p.variantes.find(x => x.id === p.concepcao.varianteId);
    const g = est ? noGlobal(est) : null;
    const gid = id => 'pc_' + id;
    const mapaGestao = {};          // id da função aqui → id da função/subfunção no Gestão
    const funcoes = (g ? funcoesFilhas(est, g.id) : []).map(f => {
        const folhas = funcoesFilhas(est, f.id).length ? folhasDe(est, f.id) : [f];
        mapaGestao[f.id] = gid(f.id);
        descendentes(est, f.id).forEach(id => { mapaGestao[id] = gid(f.id); }); // intermediárias: a função parcial (as folhas são trocadas abaixo)
        const subfuncoes = folhas.map(sf => {
            const prs = principiosDe(p, sf.id);
            const esc = v ? acharPrincipio(p, v.escolhas[sf.id]) : null;
            const sid = sf.id === f.id ? gid(sf.id) + '_e' : gid(sf.id);
            mapaGestao[sf.id] = sid;
            return {
                id: sid, nome: sf.nome, codigo: 'F' + numeroFuncao(est, sf.id),
                principios: prs.map(x => x.nome).filter(Boolean).join('\n'),
                escolhido: esc ? esc.nome : '',
                maturidade: esc ? esc.maturidade : '', maturidadeTexto: esc && MATURIDADES[esc.maturidade] ? MATURIDADES[esc.maturidade].nome : '',
                trlFaixa: esc && MATURIDADES[esc.maturidade] ? MATURIDADES[esc.maturidade].trl : '',
                concorrentes: esc ? esc.concorrentes : [], fonte: esc ? esc.fonte : ''
            };
        });
        return { id: gid(f.id), nome: f.nome, codigo: 'F' + numeroFuncao(est, f.id), subfuncoes };
    });
    const fluxos = lado => Object.keys(TIPOS_FLUXO).filter(t => p.funcaoGlobal[lado][t].length).map(t => `${TIPOS_FLUXO[t]}: ${p.funcaoGlobal[lado][t].join(', ')}`).join('\n');
    const desdobramento = {};
    p.especificacoes.forEach(e => {
        const ids = [...new Set(funcoesDaEspec(est, e).map(n => mapaGestao[n.id]).filter(Boolean))];
        if (ids.length) desdobramento[e.idQFD ? 'qfd_' + e.idQFD : gid(e.id)] = { funcoes: ids, obs: e.funcao ? `Função relacionada: ${e.funcao}` : '' };
    });
    const r = resultadoSelecao(p);
    const folhasTodas = funcoesFolha(est);
    const concepcoes = p.variantes.map(x => {
        const rr = r.find(y => y.id === x.id) || {};
        return {
            id: gid(x.id), nome: x.nome, selecionada: x.id === p.concepcao.varianteId,
            descricao: (x.id === p.concepcao.varianteId && p.concepcao.descricao ? p.concepcao.descricao + '\n\n' : (x.descricao ? x.descricao + '\n\n' : '')) +
                folhasTodas.filter(f => x.escolhas[f.id]).map(f => `${f.nome}: ${(acharPrincipio(p, x.escolhas[f.id]) || {}).nome}`).join('\n'),
            custoEstimado: textoCusto(custoConcepcao(p, est, x)),
            avaliacao: ['Custo estimado: ' + textoCusto(custoConcepcao(p, est, x)), rr.viabilidade ? 'Viabilidade: ' + ({ viavel: 'viável', condicional: 'condicionalmente viável', nao: 'não viável' }[rr.viabilidade]) : '',
                rr.etapa2 ? 'Tecnologia disponível' : '', rr.etapa3 ? 'Passou no passa/não passa' : '', rr.promissora ? 'Promissora na matriz de avaliação' : '', notaFinalTexto(p, x.id)].filter(Boolean).join('; ')
        };
    });
    return {
        formato: FORMATO_GESTAO, versao: 1, geradoEm: new Date().toISOString(),
        projeto: { nome: p.projeto.nome, cliente: p.projeto.cliente },
        qfd: p.qfdBackup || null,
        especificacoesManuais: p.especificacoes.filter(e => !e.idQFD).map(e => ({ id: gid(e.id), requisito: e.descricao, criterioAceite: e.meta })),
        fmea: (p.fmea || []).map(l => { const f = est ? est.nos.find(n => n.id === l.funcId) : null; return { id: gid(l.id), item: f ? `F${numeroFuncao(est, f.id)} ${f.nome}` : l.origem === 'rodada' ? `Rodada de teste: ${l.rodadaNome || ''}` : '', modo: l.modo, efeito: l.efeito, causa: l.causa, s: +l.s || 5, o: +l.o || 5, d: +l.d || 5, acao: l.acao }; }),
        conceitual: { funcaoGlobal: { nome: p.funcaoGlobal.nome, entradas: fluxos('entradas'), saidas: fluxos('saidas') }, funcoes, desdobramento, concepcoes }
    };
}

// ============================================================================
// PÁGINA
// ============================================================================

PAGINAS.analises = {
    titulo: 'Análises e TRL',
    sub: 'O que falta, de onde vem cada função, quão madura é cada solução e como estamos frente aos concorrentes. As funções daqui são as usadas na análise de TRL do Gestão de Projetos.',
    render(p) {
        const est = estDoProjeto(p);
        const pend = pendencias(p);
        const ordem = { alta: 0, media: 1, info: 2 };
        pend.sort((a, b) => ordem[a.nivel] - ordem[b.nivel]);
        const nome = id => (todasEtapas().find(e => e[0] === id) || [])[2] || '';
        const linhas = linhasMaturidade(p);
        const v = p.variantes.find(x => x.id === p.concepcao.varianteId);
        const cont = { mercado: 0, adaptar: 0, desenvolver: 0, '': 0 };
        linhas.forEach(l => { cont[l.x ? l.x.maturidade : ''] = (cont[l.x ? l.x.maturidade : ''] || 0) + 1; });
        const total = linhas.length || 1;
        const funcsOp = est ? est.nos.filter(n => n.tipo === 'funcao' && !n.global) : [];
        return `
        <section class="card">
            <div class="card-topo"><h2>O que falta</h2><span class="contador">${pend.filter(x => x.nivel === 'alta').length} importante(s) · ${pend.filter(x => x.nivel === 'media').length} a melhorar</span></div>
            ${pend.length ? `<ul class="pendencias">${pend.map(x => `<li class="pend-${x.nivel}"><span class="pend-sinal">${x.nivel === 'alta' ? '!' : x.nivel === 'media' ? '•' : 'i'}</span><span>${esc(x.texto)}</span>
                ${x.etapa !== 'analises' ? `<a class="btn-link" href="#/${x.etapa}">ir para ${esc(nome(x.etapa))} →</a>` : ''}</li>`).join('')}</ul>`
                : '<p class="etapa-selo-ok">✓ Nada pendente. Gere o relatório e envie as funções ao Gestão de Projetos.</p>'}
        </section>

        <section class="card">
            <div class="card-topo"><h2>Enviar ao Gestão de Projetos (TRL)</h2>
                <button type="button" class="btn btn-primary" data-acao="gestao-baixar">⬇ Baixar arquivo para o Gestão</button></div>
            <p class="nota">Um arquivo só, com o QFD${p.qfdBackup ? '' : ' (não há backup do QFD neste projeto: só as funções vão)'}, as funções e subfunções, os princípios, a concepção escolhida e a maturidade.
            No Gestão de Projetos, abra <b>Projeto de produto → Projeto conceitual</b> e use <b>Importar resultado</b> (ou importe no lugar do JSON do QFD): a estrutura de funções vira a árvore TRL.</p>
            <p class="nota">${est ? `${est ? funcoesFilhas(est, (noGlobal(est) || {}).id).length : 0} função(ões) parcial(is) e ${funcoesFolha(est).length} subfunção(ões) vão para o TRL${v ? `, com os princípios da concepção "${esc(v.nome)}"` : ' (escolha a concepção para mandar o princípio escolhido)'}.` : 'Monte a estrutura de funções primeiro.'}</p>
        </section>

        <section class="card">
            <h2>Maturidade das soluções (TRL) — concepção ${v ? `"${esc(v.nome)}"` : 'não escolhida'}</h2>
            ${v ? `<div class="barra-maturidade" role="img" aria-label="Distribuição da maturidade">${Object.entries(MATURIDADES).map(([k, m]) => cont[k] ? `<i style="width:${cont[k] / total * 100}%;background:${m.cor}" title="${escAttr(m.nome)}: ${cont[k]}"></i>` : '').join('')}${cont[''] ? `<i style="width:${cont[''] / total * 100}%;background:#c9d6d3" title="sem informação: ${cont['']}"></i>` : ''}</div>
            <p class="legenda-fluxos">${Object.entries(MATURIDADES).map(([k, m]) => `<span><span class="ponto" style="background:${m.cor}"></span>${esc(m.nome)} (TRL ${m.trl}): <b>${cont[k] || 0}</b></span>`).join('')}<span><span class="ponto" style="background:#c9d6d3"></span>sem informação: <b>${cont[''] || 0}</b></span></p>
            <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Função</th><th>Princípio escolhido</th><th>Maturidade</th><th>TRL provável</th><th>Concorrentes que usam</th><th>Especificações atendidas</th></tr></thead>
            <tbody>${linhas.map(({ f, x, especs }) => `<tr><td><span class="num-f">F${esc(numeroFuncao(est, f.id))}</span> ${esc(f.nome)}</td>
                <td>${x ? esc(x.nome) : '<span class="falta">não escolhido</span>'}</td>
                <td>${x ? `<select data-campo="principios.${f.id}#${x.id}.maturidade" data-rerender class="resp resp-mat-${x.maturidade || 'vazia'}"><option value="">—</option>${Object.entries(MATURIDADES).map(([k, m]) => `<option value="${k}" ${x.maturidade === k ? 'selected' : ''}>${esc(m.nome)}</option>`).join('')}</select>` : ''}</td>
                <td class="col-num">${x && MATURIDADES[x.maturidade] ? MATURIDADES[x.maturidade].trl : '—'}</td>
                <td class="pequeno">${x ? esc(x.concorrentes.join(', ')) : ''}</td>
                <td class="pequeno">${esc(especs.map(e => e.descricao).join('; ')) || '<span class="falta">nenhuma</span>'}</td></tr>`).join('')}</tbody></table></div>`
                : vazio('Escolha a concepção (etapa 7) para ver a maturidade de cada solução.')}
        </section>

        <section class="card">
            <h2>Especificação → função (desdobramento)</h2>
            <p class="nota">Cada especificação deve ser atendida por ao menos uma função; especificação sem função indica função faltando. Ligue ou desligue aqui (as de custo não precisam de função).</p>
            ${est && p.especificacoes.length ? `<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Especificação</th><th>Peso</th><th>Funções que atendem</th><th>Ligar</th></tr></thead>
            <tbody>${p.especificacoes.map(e => { const fs = funcoesDaEspec(est, e); return `<tr><td>${esc(e.descricao)}${e.meta ? ` <small>(${esc(e.meta)})</small>` : ''}${e.ehCusto ? ' <small>[custo]</small>' : ''}</td><td class="col-num">${pct(e.peso)}%</td>
                <td>${fs.map(n => `<span class="chip-fixo"><span class="num-f">F${esc(numeroFuncao(est, n.id))}</span> ${esc(n.nome)} <button type="button" class="btn-icone" data-acao="rast-del" data-esp="${e.id}" data-f="${n.id}" aria-label="Desligar">✕</button></span>`).join('') || (e.ehCusto ? '<small>—</small>' : '<span class="falta">nenhuma</span>')}</td>
                <td><select data-rast="${e.id}" aria-label="Ligar função"><option value="">+ função…</option>${funcsOp.filter(n => !fs.includes(n)).map(n => `<option value="${n.id}">F${esc(numeroFuncao(est, n.id))} ${esc(n.nome)}</option>`).join('')}</select></td></tr>`; }).join('')}</tbody></table></div>`
                : vazio('Sem especificações ou sem estrutura de funções.')}
        </section>

        ${p.concorrentes.length ? `<section class="card"><h2>Concorrentes</h2>
            <p class="nota">Notas dos clientes no QFD (1 a 5) e os princípios que cada concorrente usa (vindos da pesquisa com IA ou digitados nos princípios).</p>
            ${p.necessidades.length && p.concorrentes.some(c => Object.keys(c.notas).length) ? `<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Necessidade</th><th>Nosso</th>${p.concorrentes.map(c => `<th>${esc(c.nome)}</th>`).join('')}</tr></thead>
            <tbody>${p.necessidades.map(n => `<tr><td>${esc(n.descricao)}</td><td class="col-num">${p.notasNosso[n.id] || '—'}</td>${p.concorrentes.map(c => { const a = c.notas[n.id], b = p.notasNosso[n.id]; return `<td class="col-num ${a && b && a > b ? 'pior-nos' : ''}">${a || '—'}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
            <ul class="lista-incomp">${p.concorrentes.map(c => { const usa = Object.values(p.principios).flat().filter(x => x.concorrentes.some(k => semAcento(k).includes(semAcento(c.nome)) || semAcento(c.nome).includes(semAcento(k)))); return `<li><b>${esc(c.nome)}</b>: ${usa.length ? esc(usa.map(x => x.nome).join('; ')) : '<small>nenhum princípio ligado ainda</small>'}</li>`; }).join('')}</ul>
        </section>` : ''}`;
    },
    depois(raiz) {
        raiz.addEventListener('change', e => {
            const s = e.target.closest('[data-rast]');
            if (!s || !s.value) return;
            const esp = PC.p.especificacoes.find(x => x.id === s.dataset.rast);
            const est = estDoProjeto(PC.p);
            esp.funcoesIds = [...new Set(funcoesDaEspec(est, esp).map(n => n.id).concat(s.value))];
            salvar(); renderPagina(true);
        });
    }
};

Object.assign(ACOES, {
    'rast-del': b => {
        const p = PC.p, esp = p.especificacoes.find(x => x.id === b.dataset.esp), est = estDoProjeto(p);
        const n = est.nos.find(x => x.id === b.dataset.f);
        esp.funcoesIds = funcoesDaEspec(est, esp).map(x => x.id).filter(id => id !== b.dataset.f);
        if (n && semAcento(esp.funcao) === semAcento(n.nome)) esp.funcao = '';
        salvar(); renderPagina(true);
    },
    'gestao-baixar': () => {
        const p = PC.p;
        if (!p.estruturas.length) { avisar('Monte a estrutura de funções primeiro.', 'erro'); return; }
        baixarArquivo(new Blob([JSON.stringify(exportarParaGestao(p), null, 2)], { type: 'application/json' }), `${nomeSeguro(p.projeto.nome || 'projeto')}-para-gestao.json`);
        avisar('Arquivo baixado. No Gestão de Projetos: Projeto de produto → Projeto conceitual → Importar resultado.', 'ok', 7000);
    }
});

// ==== js/componentes.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * BANCO DA EQUIPE: COMPONENTES PADRONIZADOS, MATERIAIS E FORNECEDORES
 * Reis (2003), tarefa 3.2.1: preferir soluções padronizadas e de catálogo; cap. 8: a falta de dados de projetos anteriores
 * dificultou o preliminar. Este banco junta o que cada projeto usou — no navegador e na nuvem da equipe (MEGA, só com senha,
 * em SistemaProjetoConceitual/Cadastros/componentes.json) — sem repetir. Preço só com a data da cotação; nada é inventado.
 */

'use strict';

const COMP_CHAVE = 'pc_componentes';
const FORMATO_COMPONENTES = 'projeto-conceitual-componentes';
const TIPOS_CADASTRO = { componente: 'Componente comprado', material: 'Material' };

/** Lista inicial (sem preço: cotar). Nomes e normas usuais; a equipe completa com fornecedor e preço. */
const COMPONENTES_BASE = [
    ['componente', 'Fixação', 'Parafuso sextavado', 'ISO 4017 (DIN 933), aço classe 8.8 zincado', 'un'],
    ['componente', 'Fixação', 'Porca sextavada', 'ISO 4032 (DIN 934), classe 8', 'un'],
    ['componente', 'Fixação', 'Arruela lisa', 'ISO 7089 (DIN 125)', 'un'],
    ['componente', 'Fixação', 'Parafuso Allen cabeça cilíndrica', 'ISO 4762 (DIN 912)', 'un'],
    ['componente', 'Mancal', 'Rolamento rígido de esferas 6202-2RS', '15 × 35 × 11 mm, vedado', 'un'],
    ['componente', 'Mancal', 'Rolamento rígido de esferas 606ZZ', '6 × 17 × 6 mm, blindado', 'un'],
    ['componente', 'Mancal', 'Mancal com rolamento UCP 204', 'eixo 20 mm, ferro fundido', 'un'],
    ['componente', 'Vedação', 'Anel O-ring NBR 70', 'medida conforme AS568 ou ISO 3601', 'un'],
    ['componente', 'Vedação', 'Retentor radial', 'NBR, medida conforme o eixo', 'un'],
    ['componente', 'Transmissão', 'Corrente de rolos ASA 40', 'passo 1/2"', 'm'],
    ['componente', 'Transmissão', 'Correia em V perfil A', 'comprimento conforme o projeto', 'un'],
    ['componente', 'Transmissão', 'Engrenagem de dentes retos', 'módulo e número de dentes conforme o projeto', 'un'],
    ['componente', 'Acionamento', 'Motor CC com redução 12 V', 'torque e rotação conforme o projeto', 'un'],
    ['componente', 'Acionamento', 'Motor de passo NEMA 17', '1,8°/passo', 'un'],
    ['componente', 'Eletrônica', 'Microcontrolador ESP32', 'Wi-Fi/Bluetooth, 3,3 V', 'un'],
    ['componente', 'Eletrônica', 'Driver de motor (ponte H)', 'corrente conforme o motor', 'un'],
    ['componente', 'Eletrônica', 'Sensor indutivo de proximidade', 'PNP/NPN, 10–30 V', 'un'],
    ['componente', 'Eletrônica', 'Encoder incremental', 'pulsos por volta conforme a resolução', 'un'],
    ['componente', 'Eletrônica', 'Caixa de proteção IP65', 'policarbonato ou ABS', 'un'],
    ['componente', 'Eletrônica', 'Conector circular à prova d’água', 'IP67', 'un'],
    ['componente', 'Elétrica', 'Fusível automotivo de lâmina', 'corrente conforme o circuito', 'un'],
    ['componente', 'Elétrica', 'Cabo PP flexível', 'bitola conforme a corrente', 'm'],
    ['material', 'Aço', 'Aço SAE 1020', 'baixo carbono, soldável; chapas e barras', 'kg'],
    ['material', 'Aço', 'Aço SAE 1045', 'médio carbono; eixos e peças com esforço', 'kg'],
    ['material', 'Aço', 'Aço inox AISI 304', 'resistente à corrosão', 'kg'],
    ['material', 'Alumínio', 'Alumínio 6061-T6', 'leve, usinável', 'kg'],
    ['material', 'Plástico', 'PLA (impressão 3D)', 'protótipo; pouca resistência ao calor', 'kg'],
    ['material', 'Plástico', 'PETG (impressão 3D)', 'protótipo mais resistente que o PLA', 'kg'],
    ['material', 'Plástico', 'Nylon PA6', 'peças de desgaste, engrenagens', 'kg'],
    ['material', 'Plástico', 'Polipropileno (PP)', 'injeção; resistente a produtos químicos', 'kg'],
    ['material', 'Borracha', 'Borracha NBR', 'vedações; resiste a óleo', 'kg']
].map(([tipo, categoria, nome, especificacao, unidade]) => ({ tipo, categoria, nome, especificacao, unidade, preco: null, dataPreco: '', fornecedor: '', contato: '', cidade: '', prazo: '', obs: '', projeto: 'lista básica' }));

function lerComponentes() {
    try { const b = JSON.parse(localStorage.getItem(COMP_CHAVE) || 'null'); if (b && Array.isArray(b.itens)) return b; } catch (e) { /* recomeça */ }
    return { formato: FORMATO_COMPONENTES, versao: 1, itens: COMPONENTES_BASE.map(x => Object.assign({}, x)) };
}
/** Fornecedores do banco: { nome, contato, cidade, fornece, prazo, condicoes, avaliacao (1–5), obs }. Juntar pelo nome. */
const CAMPOS_FORN = [['nome', 'Fornecedor'], ['contato', 'Contato (telefone, e-mail, site)'], ['cidade', 'Cidade'], ['fornece', 'O que fornece'], ['prazo', 'Prazo'], ['condicoes', 'Condições'], ['avaliacao', 'Avaliação (1–5)'], ['obs', 'Observações']];
function itemFornecedor(f) { const o = {}; CAMPOS_FORN.forEach(([k]) => { o[k] = txt(f[k] ?? '', 300); }); o.nome = o.nome.trim(); return o; }
function juntarFornecedores(b, lst) {
    b.fornecedores = lista(b.fornecedores);
    let novos = 0;
    lista(lst).forEach(bruto => {
        if (!bruto || !String(bruto.nome || '').trim()) return;
        const f = itemFornecedor(bruto), ja = b.fornecedores.find(x => semAcento(x.nome) === semAcento(f.nome));
        if (!ja) { b.fornecedores.push(f); novos++; return; }
        CAMPOS_FORN.forEach(([k]) => { if (!String(ja[k] || '').trim() && f[k]) ja[k] = f[k]; });
    });
    // quem aparece como fornecedor de algum item também entra na lista
    b.itens.forEach(i => { if (i.fornecedor && !b.fornecedores.some(x => semAcento(x.nome) === semAcento(i.fornecedor))) { b.fornecedores.push(itemFornecedor({ nome: i.fornecedor, cidade: i.cidade, contato: i.contato, prazo: i.prazo })); novos++; } });
    return novos;
}
function cotacoesDe(b, nome) { return b.itens.filter(i => i.fornecedor && semAcento(i.fornecedor) === semAcento(nome) && i.preco !== null); }

function gravarComponentes(b) { try { localStorage.setItem(COMP_CHAVE, JSON.stringify(b)); return true; } catch (e) { return false; } }

const chaveComp = i => `${i.tipo}|${semAcento(i.nome)}|${semAcento(i.especificacao || '')}`;

/** Normaliza um item vindo de projeto, arquivo, nuvem ou IA. */
function itemComponente(i) {
    const preco = i.preco === '' || i.preco === undefined || i.preco === null ? null : +String(i.preco).replace(',', '.');
    return {
        tipo: TIPOS_CADASTRO[i.tipo] ? i.tipo : 'componente', categoria: txt(i.categoria, 60), nome: txt(i.nome, 140).trim(),
        especificacao: txt(i.especificacao, 300), unidade: txt(i.unidade || 'un', 12), preco: isFinite(preco) ? preco : null,
        dataPreco: txt(i.dataPreco, 20), fornecedor: txt(i.fornecedor, 160), contato: txt(i.contato, 160), cidade: txt(i.cidade, 80),
        prazo: txt(i.prazo, 60), obs: txt(i.obs, 400), projeto: txt(i.projeto, 160), fonte: txt(i.fonte, 400)
    };
}

/**
 * Junta itens sem repetir (mesmo tipo + nome + especificação). Se o item já existe, completa os campos vazios e fica
 * com o preço de cotação mais recente. Devolve { novos, atualizados }.
 */
function juntarComponentes(b, itens) {
    const mapa = new Map(b.itens.map(i => [chaveComp(i), i]));
    let novos = 0, atualizados = 0;
    itens.forEach(bruto => {
        if (!bruto || !String(bruto.nome || '').trim()) return;
        const i = itemComponente(bruto), k = chaveComp(i), ja = mapa.get(k);
        if (!ja) { b.itens.push(i); mapa.set(k, i); novos++; return; }
        let mudou = false;
        Object.keys(i).forEach(c => { if ((ja[c] === '' || ja[c] === null || ja[c] === undefined) && i[c] !== '' && i[c] !== null) { ja[c] = i[c]; mudou = true; } });
        if (i.preco !== null && i.dataPreco && (!ja.dataPreco || i.dataPreco > ja.dataPreco)) { ja.preco = i.preco; ja.dataPreco = i.dataPreco; if (i.fornecedor) ja.fornecedor = i.fornecedor; mudou = true; }
        if (mudou) atualizados++;
    });
    return { novos, atualizados };
}

/** O que o projeto usou: peças compradas (componentes) e materiais das peças fabricadas, com fornecedor e custo. */
function componentesDoProjeto(p) {
    const pl = p.preliminar || {}, hoje = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10), out = [];
    lista(pl.portadores).forEach(x => {
        if (x.origem === 'comprado' && x.nome) out.push({ tipo: 'componente', categoria: x.papel === 'auxiliar' ? 'Função auxiliar' : '', nome: x.nome, especificacao: x.parametro, unidade: 'un',
            preco: x.custo, dataPreco: x.custo !== null && x.custo !== '' ? hoje : '', fornecedor: x.fornecedor, projeto: p.projeto.nome || '' });
        if (x.material) out.push({ tipo: 'material', nome: x.material, especificacao: '', unidade: 'kg', projeto: p.projeto.nome || '' });
    });
    return out;
}

/** Sugestões do banco para um texto (nome de função, portador ou material). */
function sugerirComponentes(texto, tipo, limite = 6) {
    const b = lerComponentes(), t = semAcento(texto || '');
    return b.itens.filter(i => (!tipo || i.tipo === tipo) && (palavrasEmComum(texto, i.nome + ' ' + i.categoria + ' ' + i.especificacao) >= 1 || (t && semAcento(i.categoria) && t.includes(semAcento(i.categoria)))))
        .slice(0, limite);
}
function acharComponente(nome) { const n = semAcento(nome || ''); return lerComponentes().itens.find(i => semAcento(i.nome) === n) || null; }

/** Listas para autocompletar (datalist) nos campos de nome, material e fornecedor. */
function htmlListasComponentes() {
    const b = lerComponentes();
    const fornecedores = [...new Set(b.itens.map(i => i.fornecedor).concat(lista(b.fornecedores).map(f => f.nome)).filter(Boolean))];
    return `<datalist id="dl-componentes">${b.itens.filter(i => i.tipo === 'componente').map(i => `<option value="${escAttr(i.nome)}">${esc(i.especificacao)}</option>`).join('')}</datalist>
        <datalist id="dl-materiais">${b.itens.filter(i => i.tipo === 'material').map(i => `<option value="${escAttr(i.nome)}">${esc(i.especificacao)}</option>`).join('')}</datalist>
        <datalist id="dl-fornecedores">${fornecedores.map(f => `<option value="${escAttr(f)}">`).join('')}</datalist>`;
}

// ---------------------------------------------------------------- nuvem (MEGA, só com senha)

async function pastaCadastros() { const { raiz } = await pastasBase(); return pasta(raiz, 'Cadastros'); }

/** Lê o cadastro da nuvem, junta itens (deste navegador e do projeto) e regrava uma única cópia. */
async function sincronizarComponentesNuvem(itensExtras = []) {
    const dir = await pastaCadastros();
    const atual = filhosDe(dir).find(f => !f.directory && f.name === 'componentes.json');
    const nuvem = { formato: FORMATO_COMPONENTES, versao: 1, itens: [] };
    let fornNuvem = [];
    if (atual) { try { const d = JSON.parse(await (await baixar(atual)).text()); juntarComponentes(nuvem, lista(d.itens)); fornNuvem = lista(d.fornecedores); } catch (e) { /* ilegível: recomeça */ } }
    const local = lerComponentes();
    const r = juntarComponentes(nuvem, local.itens.concat(itensExtras));
    juntarFornecedores(nuvem, fornNuvem); const fn = juntarFornecedores(nuvem, local.fornecedores);
    if (fn) r.atualizados++;
    nuvem.geradoEm = new Date().toISOString();
    if (r.novos || r.atualizados || !atual) {
        await enviar(dir, 'componentes.json', new Blob([JSON.stringify(nuvem, null, 2)], { type: 'application/json' }));
        if (atual) { try { await atual.delete(true); } catch (e) { /* fica a anterior também */ } }
    }
    juntarComponentes(local, nuvem.itens); juntarFornecedores(local, nuvem.fornecedores); gravarComponentes(local);
    return { total: nuvem.itens.length, novosNaNuvem: r.novos, fornecedores: nuvem.fornecedores.length };
}

// ---------------------------------------------------------------- tela

function htmlCartaoComponentes(p) {
    const b = lerComponentes(), doProj = componentesDoProjeto(p);
    const comPreco = b.itens.filter(i => i.preco !== null).length;
    return `<section class="card cartao-componentes" id="banco-componentes">
        <div class="card-topo"><h2>🗄 Banco da equipe: componentes, materiais e fornecedores</h2></div>
        <p class="nota">${b.itens.length} item(ns) no banco (${comPreco} com preço cotado). Os campos de nome, material e fornecedor já sugerem o que está aqui; escolha da lista em vez de digitar. Preço só com a data da cotação.</p>
        <div class="botoes">
            <button type="button" class="btn btn-primary btn-sm" data-acao="comp-guardar">Guardar os deste projeto (${doProj.length})</button>
            <button type="button" class="btn btn-secondary btn-sm" data-acao="comp-nuvem">☁ Juntar com a nuvem da equipe</button>
            <button type="button" class="btn btn-secondary btn-sm" data-acao="comp-exportar">⬇ Baixar arquivo</button>
            <button type="button" class="btn btn-secondary btn-sm" data-acao="comp-importar">⇪ Juntar arquivo de outra pessoa</button>
        </div>
        <details><summary>Ver o banco</summary>
            <div class="tabela-rolagem"><table class="tabela tabela-comp"><thead><tr><th>Tipo</th><th>Nome</th><th>Especificação</th><th>Preço</th><th>Fornecedor</th><th>Projeto</th></tr></thead>
            <tbody>${b.itens.map(i => `<tr><td>${esc(TIPOS_CADASTRO[i.tipo])}</td><td>${esc(i.nome)}</td><td>${esc(i.especificacao)}</td><td class="col-num">${i.preco !== null ? 'R$ ' + i.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) + (i.dataPreco ? `<small> (${esc(i.dataPreco)})</small>` : '') : '<small>cotar</small>'}</td><td>${esc(i.fornecedor)}${i.cidade ? ` <small>${esc(i.cidade)}</small>` : ''}</td><td><small>${esc(i.projeto)}</small></td></tr>`).join('')}</tbody></table></div>
        </details>
        ${htmlFornecedores(b)}
    </section>`;
}

function htmlFornecedores(b) {
    juntarFornecedores(b, []);
    const F = b.fornecedores;
    return `<details ${App.verForn ? 'open' : ''} data-forn-painel><summary>Fornecedores (${F.length})</summary>
        <p class="nota">Cadastro da equipe (vale para todos os projetos). As cotações vêm dos itens do banco com esse fornecedor e preço.</p>
        <div class="tabela-rolagem"><table class="tabela tabela-partes tabela-forn"><thead><tr>${CAMPOS_FORN.map(([, t]) => `<th>${esc(t)}</th>`).join('')}<th>Cotações</th><th></th></tr></thead><tbody>
        ${F.map((f, i) => `<tr>${CAMPOS_FORN.map(([k, t]) => `<td data-rotulo="${escAttr(t)}">${k === 'avaliacao' ? `<select data-forn="${i}" data-forn-campo="${k}" aria-label="${escAttr(t)}"><option value="">—</option>${[1, 2, 3, 4, 5].map(n => `<option ${String(f[k]) === String(n) ? 'selected' : ''}>${n}</option>`).join('')}</select>` : `<input type="text" data-forn="${i}" data-forn-campo="${k}" value="${escAttr(f[k] || '')}" maxlength="300" aria-label="${escAttr(t)}">`}</td>`).join('')}
            <td data-rotulo="Cotações" class="pequeno">${cotacoesDe(b, f.nome).map(c => `${esc(c.nome)}: R$ ${c.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}${c.dataPreco ? ' (' + esc(c.dataPreco) + ')' : ''}`).join('<br>') || '—'}</td>
            <td class="col-acao"><button type="button" class="btn-icone" data-acao="forn-del" data-i="${i}" aria-label="Excluir">✕</button></td></tr>`).join('') || `<tr><td colspan="${CAMPOS_FORN.length + 2}">Nenhum fornecedor ainda.</td></tr>`}</tbody></table></div>
        <div class="botoes"><button type="button" class="btn btn-secondary btn-sm" data-acao="forn-add">+ Fornecedor</button></div>
    </details>`;
}
document.addEventListener('change', e => {
    const el = e.target;
    if (!el || !el.dataset || el.dataset.forn === undefined) return;
    const b = lerComponentes(); juntarFornecedores(b, []);
    const f = b.fornecedores[+el.dataset.forn];
    if (!f) return;
    f[el.dataset.fornCampo] = txt(el.value, 300);
    gravarComponentes(b);
});
document.addEventListener('toggle', e => { if (e.target && e.target.matches && e.target.matches('[data-forn-painel]')) App.verForn = e.target.open; }, true);

Object.assign(ACOES, {
    'forn-add': () => { const b = lerComponentes(); juntarFornecedores(b, []); b.fornecedores.push(itemFornecedor({ nome: '' })); gravarComponentes(b); App.verForn = true; renderPagina(true); },
    'forn-del': b0 => { const b = lerComponentes(); juntarFornecedores(b, []); const f = b.fornecedores[+b0.dataset.i];
        const usados = f && f.nome ? b.itens.filter(i => semAcento(i.fornecedor || '') === semAcento(f.nome)).length : 0;
        if (usados) { avisar(`"${f.nome}" é o fornecedor de ${usados} item(ns) do banco: troque o fornecedor desses itens antes de excluir.`, 'erro', 8000); return; }
        if (f && f.nome && !confirm(`Excluir o fornecedor "${f.nome}" do banco da equipe?`)) return; b.fornecedores.splice(+b0.dataset.i, 1); gravarComponentes(b); renderPagina(true); },
    'comp-guardar': () => {
        const b = lerComponentes(), r = juntarComponentes(b, componentesDoProjeto(PC.p));
        gravarComponentes(b); renderPagina(true);
        avisar(r.novos || r.atualizados ? `Banco da equipe: ${r.novos} novo(s), ${r.atualizados} atualizado(s). Use "Juntar com a nuvem" para a equipe ver.` : 'Nada novo: marque peças como "comprado" ou preencha materiais na lista de partes.');
    },
    'comp-nuvem': async () => {
        if (typeof nuvemGarantir !== 'function') return;
        const r = await comAviso('Juntando o banco de componentes com a nuvem da equipe…', () => sincronizarComponentesNuvem(componentesDoProjeto(PC.p)));
        renderPagina(true);
        avisar(`Banco da equipe na nuvem: ${r.total} item(ns) (${r.novosNaNuvem} novo(s)).`, 'ok', 7000);
    },
    'comp-exportar': () => {
        const b = lerComponentes(); b.geradoEm = new Date().toISOString();
        baixarArquivo(new Blob([JSON.stringify(b, null, 2)], { type: 'application/json' }), 'componentes-da-equipe.json');
    },
    'comp-importar': async () => {
        const arq = await escolherArquivo('#arq-abrir');
        if (!arq) return;
        let d; try { d = JSON.parse((await arq.text()).replace(/^﻿/, '')); } catch (e) { avisar('Arquivo ilegível: use o "componentes-da-equipe.json" baixado por aqui.', 'erro'); return; }
        const b = lerComponentes(), r = juntarComponentes(b, lista(d.itens)); juntarFornecedores(b, d.fornecedores);
        gravarComponentes(b); renderPagina(true);
        avisar(`${r.novos} item(ns) novo(s), ${r.atualizados} atualizado(s).`);
    }
});

// ==== js/preliminar.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * PROJETO PRELIMINAR — continua no mesmo projeto depois da concepção escolhida.
 * Roteiro de Reis (2003), fase 3, como detalhado por Sigales (2021, 2025): 3.1 leiautes preliminares e desenhos de forma,
 * 3.2 leiautes detalhados, 3.3 finalizar verificações → leiaute definitivo; planejamento do protótipo (Reis, 4.6; Ulrich e
 * Eppinger); ciclo do protótipo de Spagnolo (2011, etapas 06–10); adequação às especificações (Sigales, 2021, Tabela 9;
 * 2025, Tabela 21). Regra de usabilidade: tudo o que dá vem pré-preenchido do conceitual; a pessoa confere e escolhe.
 */

'use strict';

const ETAPAS_PRELIM = [
    ['p-requisitos', 'P1', 'Requisitos e restrições'],
    ['p-leiautes', 'P2', 'Portadores e leiautes'],
    ['p-detalhes', 'P3', 'Funções auxiliares e diretrizes'],
    ['p-verificacoes', 'P4', 'Verificações e lista de partes'],
    ['p-prototipo', 'P5', 'Protótipo e testes'],
    ['p-adequacao', 'P6', 'Adequação às especificações']
];

const PAPEIS = { determinante: 'Determinante', demais: 'Demais', auxiliar: 'Auxiliar' };
const ORIGENS_PECA = { fabricado: 'Fabricada', comprado: 'Comprada (padronizada)' };
const ARRANJOS = ['Compacto (tudo num só conjunto)', 'Modular (subconjuntos separáveis)', 'Um elemento central para várias unidades', 'Um por unidade', 'Vários por unidade'];
const RESPOSTAS_CHECK = { sim: 'Sim', nao: 'Não', na: 'Não se aplica' };
const ESTADOS_ADEQ = { ok: 'ok atendido', x: 'x não atendido', '?': '? a avaliar' };
const MOTIVOS_ADEQ = ['Depende do leiaute definitivo', 'Depende do material definitivo (fadiga, vida útil, intervalo de manutenção)', 'Falta teste ou ensaio', 'Contradiz a física: rever a especificação no projeto informacional', 'Falta confirmar o valor (teste ou medição)'];
const MOTIVO_CONFIRMAR = MOTIVOS_ADEQ[4];

/** Funções auxiliares usuais (Reis, 3.2.1) com a solução padronizada típica. */
const AUXILIARES = [
    { funcao: 'Fixar as partes', solucao: 'Parafuso sextavado', tipos: '*' },
    { funcao: 'Vedar', solucao: 'Anel O-ring NBR 70', tipos: '*' },
    { funcao: 'Apoiar o eixo (mancal)', solucao: 'Rolamento rígido de esferas 6202-2RS', tipos: '*' },
    { funcao: 'Proteger as partes móveis', solucao: 'Carenagem / proteção fixa', tipos: '*' },
    { funcao: 'Proteger a eletrônica', solucao: 'Caixa de proteção IP65', tipos: 'eletrico automacao misto agricola' },
    { funcao: 'Conectar energia e sinais', solucao: 'Conector circular à prova d’água', tipos: 'eletrico automacao misto agricola' },
    { funcao: 'Proteger o circuito', solucao: 'Fusível automotivo de lâmina', tipos: 'eletrico automacao misto' },
    { funcao: 'Lubrificar', solucao: 'Graxeira / rolamento vedado', tipos: 'mecanico agricola misto' },
    { funcao: 'Acoplar à máquina', solucao: 'Suporte padrão do fabricante', tipos: 'agricola mecanico misto' }
];

/** Interfaces e restrições usuais por tipo de projeto (Reis, 3.1.2; Sigales, 2025, 4.1). */
const INTERFACES_TIPO = {
    agricola: ['Engate de três pontos (ISO 730), categoria I ou II', 'Tomada de potência (ISO 500), 540 ou 1000 rpm', 'Espaçamento entre linhas', 'Altura livre do solo', 'Suporte padrão do fabricante (ex.: berço do dosador)', 'Mangueira de ar/vácuo no diâmetro mais comum do mercado'],
    eletrico: ['Tensão de alimentação (ex.: 12 V do trator, 220 V)', 'Conector e bitola do cabo', 'Grau de proteção IP da caixa', 'Aterramento e proteção do circuito'],
    automacao: ['Comunicação (ISOBUS ISO 11783, CAN, MQTT/Wi-Fi)', 'Tensão de alimentação', 'Fixação dos sensores', 'Grau de proteção IP da caixa'],
    mecanico: ['Pontos de fixação', 'Eixos e furações de montagem', 'Espaço para montagem e manutenção'],
    comum: ['Limite do equipamento de protótipo (ex.: impressora 3D de 30 × 30 × 30 cm)']
};
INTERFACES_TIPO.misto = INTERFACES_TIPO.mecanico.concat(INTERFACES_TIPO.eletrico.slice(0, 2), INTERFACES_TIPO.automacao.slice(0, 1));

/** Regras básicas e DfX (Reis, 3.2.2; Pahl et al., Figura 21 de Sigales, 2025), em perguntas sim/não. */
const DIRETRIZES = [
    ['clareza', 'Clareza', 'Cada peça tem uma função clara e o funcionamento é previsível?'],
    ['simplicidade', 'Simplicidade', 'O número de peças e de formas diferentes já é o mínimo?'],
    ['seguranca', 'Segurança', 'Partes móveis, quentes e elétricas estão protegidas?'],
    ['fadiga', 'Fadiga e ruptura', 'Peças com carga repetida foram verificadas para fadiga e ruptura?'],
    ['dilatacao', 'Dilatação e alongamento', 'Calor e esforço não travam nem soltam os encaixes?'],
    ['corrosao', 'Corrosão', 'Materiais e acabamentos resistem ao ambiente (umidade, adubo, defensivos)?'],
    ['ergonomia', 'Ergonomia', 'Operar e regular é fácil, sem esforço excessivo nem posição ruim?'],
    ['estetica', 'Estética', 'A aparência comunica a função e deixa espaço para a marca?'],
    ['manufatura', 'Manufatura', 'Usa processos disponíveis e formas simples (cantos arredondados, paredes uniformes)?'],
    ['montagem', 'Montagem', 'Monta à mão, sem ferramenta especial e sem chance de montar errado?'],
    ['normas', 'Normas', 'As normas aplicáveis foram identificadas e atendidas?'],
    ['manutencao', 'Manutenção', 'Peças de desgaste são fáceis de inspecionar e trocar?'],
    ['reciclagem', 'Reciclagem', 'Os materiais podem ser separados e reaproveitados no fim da vida?'],
    ['risco', 'Mínimo risco', 'Uma falha não causa dano maior (falha segura)?'],
    ['padronizacao', 'Padronização', 'Usa peças padronizadas e de catálogo sempre que possível?'],
    ['custo', 'Custo', 'O custo previsto cabe na meta da especificação de custo?'],
    ['confiabilidade', 'Confiabilidade e teste', 'Cada função pode ser testada sozinha?'],
    ['suprimentos', 'Cadeia de suprimentos', 'As peças compradas têm mais de um fornecedor?'],
    ['ip', 'Proteção da eletrônica (IP)', 'A eletrônica tem grau de proteção IP adequado ao ambiente?', 'eletrico automacao misto agricola']
];

/** Lista de verificação do projeto preliminar (Reis, 2003, Quadro 4.4, a partir de Pahl et al.). */
const VERIFICACAO = [
    ['funcao', 'Função', 'A função prevista é cumprida? As funções auxiliares necessárias estão resolvidas?'],
    ['principio', 'Princípio', 'Os princípios escolhidos produzem os efeitos e as vantagens esperadas? Que perturbações podem ocorrer?'],
    ['leiaute', 'Leiaute', 'Resistência, deformação, estabilidade, desgaste, folgas e espaço estão sob controle?'],
    ['seguranca', 'Segurança', 'Os fatores de segurança do usuário, do ambiente e da máquina foram considerados?'],
    ['ergonomia', 'Ergonomia', 'Esforço, alcance, visibilidade e ruído para quem opera foram considerados?'],
    ['producao', 'Produção', 'Processo, custo e prazo de fabricação foram analisados?'],
    ['qualidade', 'Controle de qualidade', 'As verificações necessárias podem ser feitas durante e depois da fabricação?'],
    ['montagem', 'Montagem', 'A montagem é simples, rápida e sem ambiguidade?'],
    ['transporte', 'Transporte', 'Transporte interno e externo e armazenamento foram considerados?'],
    ['operacao', 'Operação', 'Vibração, ruído e manuseio em uso real foram considerados?'],
    ['reciclagem', 'Reciclagem', 'Reaproveitamento e descarte foram considerados?'],
    ['manutencao', 'Manutenção', 'Inspeção, manutenção e reparo são fáceis de fazer e de verificar?'],
    ['custos', 'Custos', 'Os limites de custo serão respeitados? Há custos extras de operação?'],
    ['cronograma', 'Cronograma', 'Os prazos serão cumpridos? O que poderia acelerá-los?']
];

const PROPOSITOS = { aprendizado: 'Aprender (o conceito funciona?)', comunicacao: 'Comunicar (mostrar a ideia)', integracao: 'Integrar as partes', marco: 'Marco do projeto (decidir se segue)' };
const CICLO_PADRAO = ['Construção do protótipo', 'Teste preliminar', 'Ajuste e adequação de componentes', 'Teste definitivo', 'Análise e discussão dos resultados'];

/** Modelo de ensaio de dosador (Sigales, 2025, Tabela 9, a partir de Coelho, 1996, e da ISO 7256-1). */
const MODELO_ENSAIO_DOSADOR = {
    norma: 'ISO 7256-1 (ensaio de dosadores em bancada) e Coelho (1996)',
    variaveis: 'Velocidade de deslocamento (≥ 3 níveis, as usadas em campo); densidade de semeadura (≥ 3: mínima, média, máxima); nível do reservatório (cheio, 1/2, 1/4); inclinação (−11° a 11°, ≥ 3 níveis)',
    respostas: 'Espaçamentos aceitáveis, múltiplos e falhos (%); danificação de sementes (%); capacidade de trabalho (sementes/s)',
    analise: '≥ 4 repetições (5 recomendadas) de ≥ 250 amostras por tratamento; ANOVA de um fator e teste de Tukey; média móvel exponencialmente ponderada quando a distribuição não for normal'
};

// ---------------------------------------------------------------- utilidades

function estDoP(p) { return p.estruturas.find(e => e.id === p.estruturaEscolhida) || p.estruturas[0] || null; }
function concepcaoEscolhida(p) { return p.variantes.find(v => v.id === p.concepcao.varianteId) || null; }
function especsUsadas(p) { return p.especificacoes.filter(e => e.revisao !== 'removida'); }

/** Lê número de um texto ("1,75 kg", "≤ R$ 180", "1800 g"). */
function numeroDe(t) { const m = String(t ?? '').replace(/\s/g, '').match(/-?\d+(?:[.,]\d+)?/); return m ? parseFloat(m[0].replace(',', '.')) : null; }
function kgDe(t) { const n = numeroDe(t); if (n === null) return null; return /\bg\b|\dg$|gramas?/i.test(String(t)) && !/kg/i.test(String(t)) ? n / 1000 : n; }

/** A meta "≤ 1800 g", ">= 1500", "= 32" e o valor obtido: true/false, ou null se não der para comparar (5% no "="). */
function atendeMeta(e, valor) {
    const v = numeroDe(valor), meta = String(e.meta || '');
    const alvo = numeroDe(meta);
    if (v === null || alvo === null) return null;
    if (/≤|<=|<|máx|max/i.test(meta)) return v <= alvo;
    if (/≥|>=|>|mín|min/i.test(meta)) return v >= alvo;
    if (/=|±/.test(meta) || e.sentido === 'none') return Math.abs(v - alvo) <= Math.abs(alvo) * 0.05;
    if (e.sentido === 'down') return v <= alvo;
    if (e.sentido === 'up') return v >= alvo;
    return null;
}

const RX_DETERMINANTE = /massa|peso|dimens|di[aâ]metro|largura|altura|comprimento|espa[cç]amento|dist[aâ]ncia|carga|for[cç]a|torque|pot[eê]ncia|volume|vaz[aã]o|capacidade|press[aã]o|velocidade|rota[cç][aã]o|material|espessura|raio|tens[aã]o|corrente|raios|inclina/i;
function ehDeterminante(e) { return !e.ehCusto && RX_DETERMINANTE.test(`${e.descricao} ${e.unidade || ''}`); }

/** A função elementar f atende a alguma especificação determinante? (pela própria função ou por uma de cima) */
function funcaoDeterminante(p, est, f) {
    const det = especsUsadas(p).filter(e => p.preliminar.determinantes[e.id]);
    const cadeia = new Set(ancestrais(est, f.id).map(n => n.id).concat(f.id));
    return det.some(e => funcoesDaEspec(est, e).some(n => cadeia.has(n.id)));
}

function custoLista(p) {
    return p.preliminar.portadores.reduce((t, x) => t + (x.custo !== null && x.custo !== '' && isFinite(+x.custo) ? +x.custo * (+x.qtd || 1) : 0), 0);
}
function custoPrototipo(p) {
    const c = p.preliminar.prototipo.custo, n = v => (v === null || v === '' || !isFinite(+v) ? 0 : +v);
    const energia = n(c.potenciaW) / 1000 * n(c.horas) * n(c.tarifa), material = n(c.kg) * n(c.precoKg);
    const compradas = p.preliminar.portadores.filter(x => x.origem === 'comprado').reduce((t, x) => t + n(x.custo) * (+x.qtd || 1), 0);
    return { energia, material, compradas, outros: n(c.outros), total: energia + material + compradas + n(c.outros) };
}
/** "Ø 622 × 25 mm" → { c: 622, l: 25, a: 622 }; "640 × 120 × 640" → c, l, a. Só em mm (converte cm e m). */
function envelopeDe(t) {
    const s = String(t || ''), nums = [...s.matchAll(/\d+(?:[.,]\d+)?/g)].map(m => parseFloat(m[0].replace(',', '.')));
    if (!nums.length) return null;
    const f = /\bm\b/.test(s) && !/mm/.test(s) ? 1000 : /cm/.test(s) ? 10 : 1, n = nums.map(x => String(Math.round(x * f * 10) / 10));
    if (/[ØøΦ⌀]/.test(s) && n.length >= 2) return { c: n[0], l: n[1], a: n[0] };
    if (n.length >= 3) return { c: n[0], l: n[1], a: n[2] };
    return null;
}
/** Indicação pela meta enquanto o resultado não foi confirmado, com o botão para confirmar. */
function indicacaoAdequacao(e, a) {
    if ((a.estado || '?') !== '?' || !a.valor) return '';
    const r = atendeMeta(e, a.valor);
    if (r === null) return '<small class="indicacao">sem meta numérica: confirme olhando o resultado</small>';
    return `<div class="indicacao ${r ? 'ind-ok' : 'ind-x'}"><small>pela meta: ${r ? 'atende' : 'não atende'}</small>
        <button type="button" class="btn btn-secondary btn-sm" data-acao="pl-adeq-confirmar" data-id="${e.id}" data-r="${r ? 'ok' : 'x'}">Confirmar ${r ? 'ok' : 'x'}</button></div>`;
}
const reais = v => 'R$ ' + (+v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Nota técnica (0–1, notas 1–5 ponderadas pelas especificações) e econômica (0–1, menor custo = 1) de cada leiaute. */
function avaliarLeiautes(p) {
    const esp = especsUsadas(p).filter(e => !e.ehCusto), L = p.preliminar.leiautes;
    const custos = L.map(l => (l.custo !== null && l.custo !== '' && isFinite(+l.custo) && +l.custo > 0 ? +l.custo : null));
    const menor = Math.min(...custos.filter(c => c !== null));
    return L.map((l, i) => {
        const av = esp.filter(e => +l.notas[e.id] >= 1), sp = av.reduce((t, e) => t + (+e.peso || 0), 0);
        const tec = av.length ? (sp ? av.reduce((t, e) => t + (+e.peso || 0) * +l.notas[e.id], 0) / sp : av.reduce((t, e) => t + +l.notas[e.id], 0) / av.length) / 5 : null;
        const eco = custos[i] !== null && isFinite(menor) ? menor / custos[i] : null;
        const dist = tec !== null && eco !== null ? Math.hypot(1 - tec, 1 - eco) : null;
        return { id: l.id, nome: l.nome, tec, eco, dist, avaliadas: av.length, total: esp.length };
    });
}

// ---------------------------------------------------------------- pré-preenchimento a partir do conceitual

/**
 * Preenche o que estiver vazio a partir do conceitual. Nunca apaga. Devolve a lista do que fez (para mostrar ao usuário).
 */
function preencherPreliminar(p) {
    const pl = p.preliminar, est = estDoP(p), v = concepcaoEscolhida(p), feitos = [];
    if (!v || !est) return feitos;
    const esp = especsUsadas(p);
    // 3.1.1 requisitos determinantes
    if (!Object.keys(pl.determinantes).length) {
        esp.filter(ehDeterminante).forEach(e => { pl.determinantes[e.id] = true; });
        const n = Object.keys(pl.determinantes).length;
        if (n) feitos.push(`${n} especificação(ões) marcada(s) como determinante(s) (tamanho, arranjo, material)`);
    }
    // 3.1.2 envelope e interfaces
    const evo = (p.selecao.evolucao || {})[v.id] || {};
    if (!pl.envelope.obs && evo.dimensoes) {
        pl.envelope.obs = `Dimensões gerais estimadas na seleção: ${evo.dimensoes}`;
        const env = envelopeDe(evo.dimensoes);
        if (env && !pl.envelope.c && !pl.envelope.l && !pl.envelope.a) Object.assign(pl.envelope, env);
        feitos.push('espaço disponível a partir das dimensões estimadas da concepção (confira: é o tamanho do produto, aumente se houver folga)');
    }
    if (!pl.interfaces.length) {
        (INTERFACES_TIPO[p.tipoProjeto] || INTERFACES_TIPO.mecanico).concat(INTERFACES_TIPO.comum).forEach(t => pl.interfaces.push({ id: uid('if'), texto: t, medida: '' }));
        feitos.push(`${pl.interfaces.length} interface(s)/restrição(ões) usuais do tipo de projeto (apague as que não valem)`);
    }
    if (!pl.esbocoRestricoes && evo.imagem) pl.esbocoRestricoes = evo.imagem;
    // 3.1.3 e 3.1.6 portadores de efeito físico: um por função da concepção
    if (!pl.portadores.some(x => x.papel !== 'auxiliar')) {
        funcoesFolha(est).forEach(f => {
            const pr = acharPrincipio(p, v.escolhas[f.id]);
            if (!pr) return;
            pl.portadores.push({ id: uid('pt'), funcId: f.id, principioId: pr.id, nome: pr.nome, papel: funcaoDeterminante(p, est, f) ? 'determinante' : 'demais',
                parametro: '', material: '', processo: '', origem: 'fabricado', fornecedor: '', qtd: 1, custo: pr.custoValor ?? null, imagem: pr.imagem || null });
        });
        const n = pl.portadores.filter(x => x.papel !== 'auxiliar').length;
        if (n) feitos.push(`${n} portador(es) de efeito físico criado(s), um por função da concepção, com princípio, foto e custo`);
    }
    // 3.1.4 leiautes preliminares: o da concepção evoluída e uma alternativa de arranjo
    if (!pl.leiautes.length) {
        const notas = Object.assign({}, (p.selecao.final.notas || {})[v.id] || {});
        const c = custoConcepcao(p, est, v);
        pl.leiautes.push({ id: uid('lt'), nome: `Leiaute A — ${v.nome}`, arranjo: ARRANJOS[0], dimensoes: evo.dimensoes || '', massa: evo.massa || '', imagem: evo.imagem || null,
            obs: evo.observacoes || '', notas, custo: c && c.valor !== null ? c.valor : null });
        pl.leiautes.push({ id: uid('lt'), nome: 'Leiaute B — arranjo alternativo', arranjo: ARRANJOS[1], dimensoes: '', massa: '', imagem: null, obs: '', notas: {}, custo: null });
        feitos.push('2 leiautes iniciados (A com as estimativas e notas da concepção; B para outro arranjo)');
    }
    // 3.2.1 funções auxiliares com solução padronizada do banco da equipe
    if (!pl.portadores.some(x => x.papel === 'auxiliar')) {
        const tipo = p.tipoProjeto || 'mecanico';
        AUXILIARES.filter(a => a.tipos === '*' || a.tipos.split(' ').includes(tipo)).slice(0, 5).forEach(a => {
            const c = typeof acharComponente === 'function' ? acharComponente(a.solucao) : null;
            pl.portadores.push({ id: uid('pt'), funcId: '', principioId: '', nome: a.solucao, papel: 'auxiliar', parametro: c ? c.especificacao : '', material: '', processo: '',
                origem: 'comprado', fornecedor: c ? c.fornecedor : '', qtd: 1, custo: c ? c.preco : null, imagem: null, funcaoAux: a.funcao });
        });
        feitos.push('funções auxiliares usuais com peças padronizadas do banco da equipe (fixar, vedar, apoiar, proteger…)');
    }
    // 3.3.2 verificação: ações já conhecidas da FMEA da concepção
    const criticos = (p.fmea || []).filter(l => fmeaCritico(l));
    if (criticos.length && !(pl.verificacao.seguranca || {}).acao) {
        pl.verificacao.seguranca = Object.assign({ r: '' }, pl.verificacao.seguranca || {}, { acao: 'Da FMEA da concepção: ' + criticos.map(l => `${l.modo}${l.acao ? ' → ' + l.acao : ''}`).join('; ') });
        feitos.push(`${criticos.length} modo(s) de falha crítico(s) da FMEA levados para a verificação`);
    }
    // planejamento do protótipo (Reis, 4.6)
    const pr = pl.prototipo;
    const arriscadas = funcoesFolha(est).filter(f => { const x = acharPrincipio(p, v.escolhas[f.id]); return x && (x.maturidade === 'desenvolver' || x.maturidade === 'adaptar'); });
    if (!pr.proposito.length) { pr.proposito = arriscadas.length ? ['aprendizado', 'marco'] : ['integracao', 'marco']; }
    if (!pr.aproximacao) pr.aproximacao = 'fisico';
    if (!pr.abrangencia) pr.abrangencia = arriscadas.length && arriscadas.length < funcoesFolha(est).length ? 'focado' : 'completo';
    if (!pr.variaveis && arriscadas.length) pr.variaveis = 'Funções a testar primeiro (tecnologia a adaptar ou desenvolver): ' + arriscadas.map(f => `F${numeroFuncao(est, f.id)} ${f.nome}`).join('; ');
    if (!pr.norma) {
        const normas = (p.referencias || []).filter(r => /norma/i.test(r.tipo || '') || /\b(ISO|ABNT|NBR|IEC|ASTM|DIN)\b/.test(r.identificacao || ''));
        if (normas.length) pr.norma = normas.map(r => [r.identificacao, r.titulo].filter(Boolean).join(' — ')).join('; ');
        else if (/dosad/i.test(`${p.projeto.nome} ${p.funcaoGlobal.nome}`)) pr.norma = MODELO_ENSAIO_DOSADOR.norma;
    }
    if (!pr.respostas) {
        const t = tercosEspec(p);
        const sup = esp.filter(e => t[e.id] === 'superior');
        if (sup.length) pr.respostas = sup.map(e => `${e.descricao}${e.meta ? ' (meta ' + e.meta + ')' : ''}${e.avaliacao ? ' — ' + e.avaliacao : ''}`).join('; ');
    }
    if (!pr.analise) pr.analise = 'Comparar cada resultado com a meta da especificação; repetir o teste (≥ 3 vezes) quando houver variação; registrar foto e data.';
    if (!pr.ciclo.length) { CICLO_PADRAO.forEach(etapa => pr.ciclo.push({ id: uid('cy'), etapa, data: '', situacao: '', notas: '', imagem: null })); feitos.push('plano do protótipo e ciclo construção → teste preliminar → ajuste → teste definitivo → análise'); }
    if (pr.custo.kg === null) { const kg = kgDe(evo.massa); if (kg !== null) pr.custo.kg = Math.round(kg * 1000) / 1000; }
    // adequação às especificações: valor conhecido e motivo provável do que ainda não dá para avaliar
    esp.forEach(e => {
        const a = pl.adequacao[e.id] || (pl.adequacao[e.id] = { valor: '', estado: '', motivo: '' });
        if (!a.valor) {
            if (e.ehCusto) { const c = custoLista(p) || (custoConcepcao(p, est, v) || {}).valor; if (c) a.valor = String(Math.round(c * 100) / 100); }
            else if (/massa|peso/i.test(e.descricao) && evo.massa) { const kg = kgDe(evo.massa); a.valor = kg === null ? '' : /\(g\)|\bg\b/.test(`${e.descricao} ${e.unidade}`) && !/kg/i.test(`${e.descricao} ${e.unidade}`) ? String(Math.round(kg * 1000)) : String(kg); }
        }
        // fica "?" até a equipe confirmar (Sigales, 2025, Tabela 21): estimativa não é verificação
        if (!a.estado) a.estado = '?';
        if (a.estado === '?' && !a.motivo && a.valor) a.motivo = MOTIVO_CONFIRMAR;
        if (a.estado === '?' && !a.motivo) {
            const t = `${e.descricao} ${e.avaliacao}`;
            a.motivo = /vida|fadiga|confiab|durab|intervalo/i.test(t) ? MOTIVOS_ADEQ[1] : /ensaio|bancada|laborat|campo|simula|medi|contagem|cronomet/i.test(t) ? MOTIVOS_ADEQ[2] : MOTIVOS_ADEQ[0];
        }
    });
    pl.iniciado = true;
    return feitos;
}

/** Garante o pré-preenchimento na primeira visita (concepção escolhida). */
function garantirPreliminar(p) {
    if (p.preliminar.iniciado || !concepcaoEscolhida(p)) return;
    const feitos = preencherPreliminar(p);
    if (feitos.length) {
        p.ultimoPreenchimento = { em: new Date().toISOString(), itens: feitos.map(t => ({ etapa: 'p-requisitos', texto: t })).concat(lista((p.ultimoPreenchimento || {}).itens)) };
        App.preliminarAviso = feitos;
    }
    salvar();
}

// ---------------------------------------------------------------- pendências do preliminar

function pendenciasPreliminar(p) {
    const out = [], add = (nivel, texto, etapa) => out.push({ nivel, texto, etapa });
    const pl = p.preliminar;
    if (!concepcaoEscolhida(p)) { add('alta', 'Escolha a concepção na etapa 7 do conceitual antes de começar o preliminar.', 'concepcao'); return out; }
    if (!Object.values(pl.determinantes).some(Boolean)) add('alta', 'Marque os requisitos determinantes (tamanho, arranjo, material).', 'p-requisitos');
    if (!pl.envelope.c && !pl.envelope.l && !pl.envelope.a) add('media', 'Informe o espaço disponível (comprimento × largura × altura).', 'p-requisitos');
    const semParam = pl.portadores.filter(x => x.papel === 'determinante' && !x.parametro);
    if (semParam.length) add('media', `Portadores determinantes sem parâmetro característico: ${semParam.map(x => x.nome).join(', ')}.`, 'p-leiautes');
    if (pl.leiautes.filter(l => l.dimensoes || l.imagem).length < 2 && pl.leiautes.length < 2) add('media', 'Faça pelo menos dois leiautes para comparar (Reis, 3.1.4).', 'p-leiautes');
    if (!pl.leiauteEscolhido) add('alta', 'Escolha o leiaute (avaliação técnica e econômica).', 'p-leiautes');
    const dir = diretrizesDoTipo(p);
    const semResp = dir.filter(d => !(pl.diretrizes[d[0]] || {}).r);
    if (semResp.length) add('media', `Diretrizes sem resposta: ${semResp.length} de ${dir.length}.`, 'p-detalhes');
    const naoSemAcao = dir.filter(d => (pl.diretrizes[d[0]] || {}).r === 'nao' && !(pl.diretrizes[d[0]] || {}).acao);
    if (naoSemAcao.length) add('alta', `Diretrizes com "Não" e sem ação: ${naoSemAcao.map(d => d[1]).join(', ')}.`, 'p-detalhes');
    const verSem = VERIFICACAO.filter(d => !(pl.verificacao[d[0]] || {}).r);
    if (verSem.length) add('media', `Lista de verificação (Quadro 4.4): ${verSem.length} item(ns) sem resposta.`, 'p-verificacoes');
    const verNao = VERIFICACAO.filter(d => (pl.verificacao[d[0]] || {}).r === 'nao' && !(pl.verificacao[d[0]] || {}).acao);
    if (verNao.length) add('alta', `Verificação com "Não" e sem ação: ${verNao.map(d => d[1]).join(', ')}.`, 'p-verificacoes');
    const compSemForn = pl.portadores.filter(x => x.origem === 'comprado' && !x.fornecedor);
    if (compSemForn.length) add('info', `Peças compradas sem fornecedor: ${compSemForn.map(x => x.nome).join(', ')}.`, 'p-verificacoes');
    const fabSemMat = pl.portadores.filter(x => x.origem === 'fabricado' && !x.material);
    if (fabSemMat.length) add('media', `Peças fabricadas sem material: ${fabSemMat.map(x => x.nome).join(', ')}.`, 'p-verificacoes');
    if (pl.prototipo.ciclo.some(c => c.situacao === 'reprovou')) add('alta', 'Um teste reprovou: volte às verificações (3.3) e ajuste o leiaute, depois repita o teste.', 'p-verificacoes');
    const t = tercosEspec(p);
    const supSem = especsUsadas(p).filter(e => t[e.id] === 'superior' && (pl.adequacao[e.id] || {}).estado !== 'ok');
    if (supSem.length) add('media', `Especificações do terço superior ainda não atendidas: ${supSem.map(e => e.descricao).join('; ')}.`, 'p-adequacao');
    const fisica = especsUsadas(p).filter(e => (pl.adequacao[e.id] || {}).motivo === MOTIVOS_ADEQ[3]);
    if (fisica.length) add('alta', `Rever no QFD/informacional (contradiz a física): ${fisica.map(e => e.descricao).join('; ')}.`, 'p-adequacao');
    return out;
}
function diretrizesDoTipo(p) { const t = p.tipoProjeto || 'mecanico'; return DIRETRIZES.filter(d => !d[3] || d[3].split(' ').includes(t)); }

function statusPreliminar(p) {
    const pl = p.preliminar, s = (feito, andamento, resumo) => ({ estado: feito ? 'feito' : andamento ? 'andamento' : 'vazio', resumo });
    if (!concepcaoEscolhida(p)) return Object.fromEntries(ETAPAS_PRELIM.map(([id]) => [id, s(false, false, 'escolha a concepção antes')]));
    const nDet = Object.values(pl.determinantes).filter(Boolean).length;
    const dir = diretrizesDoTipo(p), dirR = dir.filter(d => (pl.diretrizes[d[0]] || {}).r).length;
    const verR = VERIFICACAO.filter(d => (pl.verificacao[d[0]] || {}).r).length;
    const ciclo = pl.prototipo.ciclo, cicloOk = ciclo.filter(c => c.situacao === 'feito').length;
    const esp = especsUsadas(p), adeqOk = esp.filter(e => (pl.adequacao[e.id] || {}).estado === 'ok').length;
    const avaliadas = esp.filter(e => ['ok', 'x'].includes((pl.adequacao[e.id] || {}).estado)).length;
    return {
        'p-requisitos': s(nDet > 0 && (pl.envelope.c || pl.envelope.l || pl.envelope.a), nDet > 0 || pl.interfaces.length, `${nDet} determinante(s) · ${pl.interfaces.length} interface(s)`),
        'p-leiautes': s(!!pl.leiauteEscolhido, pl.portadores.length > 0, `${pl.portadores.filter(x => x.papel !== 'auxiliar').length} portador(es) · ${pl.leiautes.length} leiaute(s)${pl.leiauteEscolhido ? ' · escolhido' : ''}`),
        'p-detalhes': s(dir.length && dirR === dir.length, dirR > 0, `diretrizes ${dirR}/${dir.length}`),
        'p-verificacoes': s(verR === VERIFICACAO.length, verR > 0, `verificação ${verR}/${VERIFICACAO.length} · ${pl.portadores.length} peça(s)`),
        'p-prototipo': s(ciclo.length && cicloOk === ciclo.length, cicloOk > 0 || pl.prototipo.variaveis, `${cicloOk}/${ciclo.length} passo(s) do ciclo`),
        'p-adequacao': s(esp.length && adeqOk === esp.length, avaliadas > 0, `${adeqOk} de ${esp.length} atendida(s)`)
    };
}

// ---------------------------------------------------------------- pedaços de tela

function htmlSemConcepcao() {
    return `<section class="card">${vazio('O projeto preliminar começa da <b>concepção escolhida</b>. Termine a <a href="#/selecao">seleção</a> e escolha a concepção na <a href="#/concepcao">etapa 7</a>; depois volte aqui: quase tudo já vem preenchido.')}</section>`;
}

/** Topo de cada página do preliminar: o que foi preenchido sozinho e o que falta nesta página. */
function htmlTopoPreliminar(p, pagina) {
    const aviso = App.preliminarAviso;
    App.preliminarAviso = null;
    const pend = pendenciasPreliminar(p).filter(x => x.etapa === pagina);
    return `${aviso && aviso.length ? `<section class="card preenchido-auto"><h2>✨ Preenchido a partir do conceitual — confira</h2><ul>${aviso.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>` : ''}
        ${pagina !== 'p-requisitos' && typeof htmlCartaoIAPreliminar === 'function' ? '<p class="link-ia"><button type="button" class="btn-link" data-acao="ir-ia-prelim">🤖 A IA pode sugerir parâmetros, materiais, peças padronizadas, respostas e plano de ensaio →</button></p>' : ''}
        ${pend.length ? `<ul class="pendencias pendencias-pagina">${pend.map(x => `<li class="pend-${x.nivel}"><span class="pend-sinal">${x.nivel === 'alta' ? '!' : x.nivel === 'media' ? '•' : 'i'}</span><span>${esc(x.texto)}</span></li>`).join('')}</ul>` : '<p class="etapa-selo-ok pendencias-pagina">✓ Nada pendente nesta etapa.</p>'}`;
}

function selectSimNao(caminho, valor, rotulo) {
    return `<select data-campo="${caminho}" data-rerender class="resp resp-${valor === 'sim' ? 'sim' : valor === 'nao' ? 'nao' : valor === 'na' ? 'na' : 'vazio'}" aria-label="${escAttr(rotulo)}">
        <option value="">—</option>${Object.entries(RESPOSTAS_CHECK).map(([k, t]) => `<option value="${k}" ${valor === k ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
}
function fotoPortador(x, acaoBase, extra = '') {
    return x.imagem ? `<div class="mini-foto">${imgTag(x.imagem, x.nome)}<button type="button" class="btn-icone perigo" data-acao="${acaoBase}-del" data-id="${x.id}" ${extra} aria-label="Remover imagem">✕</button></div>`
        : `<div class="foto-vazia mini"><button type="button" class="so-toque" data-acao="${acaoBase}" data-cam="1" data-id="${x.id}" ${extra} aria-label="Tirar foto">📷</button><button type="button" data-acao="${acaoBase}" data-id="${x.id}" ${extra} aria-label="Escolher imagem">🖼</button><button type="button" data-acao="${acaoBase}-desenho" data-id="${x.id}" ${extra} aria-label="Desenhar">✏</button></div>`;
}

// ---------------------------------------------------------------- P1 requisitos e restrições (Reis 3.1.1, 3.1.2)

PAGINAS['p-requisitos'] = {
    titulo: 'Requisitos e restrições',
    sub: 'Primeiro passo do projeto preliminar (Reis, 2003, tarefas 3.1.1 e 3.1.2): quais especificações definem tamanho, arranjo e material, e qual o espaço e as ligações com o resto da máquina.',
    render(p) {
        if (!concepcaoEscolhida(p)) return htmlSemConcepcao();
        garantirPreliminar(p);
        const pl = p.preliminar, esp = especsUsadas(p), v = concepcaoEscolhida(p);
        const sugIf = (INTERFACES_TIPO[p.tipoProjeto] || INTERFACES_TIPO.mecanico).concat(INTERFACES_TIPO.comum).filter(t => !pl.interfaces.some(i => i.texto === t));
        return `${htmlTopoPreliminar(p, 'p-requisitos')}
        <section class="card">
            <div class="card-topo"><h2>Concepção escolhida: ${esc(v.nome)}</h2><a class="btn btn-secondary btn-sm" href="#/concepcao">Ver a concepção</a></div>
            <p class="nota">${esc((p.concepcao.descricao || v.descricao || '').slice(0, 400))}${(p.concepcao.descricao || '').length > 400 ? '…' : ''}</p>
        </section>
        <section class="card">
            <div class="card-topo"><h2>1. Requisitos determinantes (3.1.1)</h2>
                <button type="button" class="btn btn-secondary btn-sm" data-acao="pl-det-sugerir" title="Marca as que falam de massa, dimensões, carga, potência, velocidade…">Marcar as sugeridas</button></div>
            <p class="nota">Marque as especificações que <b>definem o tamanho, o arranjo ou o material</b> (ex.: diâmetros, cargas, potência, espessura). Elas guiam os primeiros desenhos. Já vêm marcadas pelas palavras da especificação.</p>
            <div class="tabela-rolagem"><table class="tabela"><thead><tr><th class="col-centro">Define?</th><th>Especificação</th><th>Meta</th><th>Peso</th></tr></thead>
            <tbody>${esp.map(e => `<tr><td class="col-centro"><input type="checkbox" data-campo="preliminar.determinantes.${e.id}" data-rerender ${pl.determinantes[e.id] ? 'checked' : ''} aria-label="Determinante"></td>
                <td>${esc(e.descricao)}</td><td>${esc(e.meta || '')}</td><td class="col-num">${pct(e.peso)}%${seloTerco(p, e)}</td></tr>`).join('')}</tbody></table></div>
        </section>
        <section class="card">
            <h2>2. Espaço disponível e ligações (3.1.2)</h2>
            <p class="nota">O "envelope" é a caixa onde o produto precisa caber. Use mm.</p>
            <div class="grade-campos envelope">
                <label>Comprimento (mm) <input type="text" inputmode="decimal" data-campo="preliminar.envelope.c" value="${escAttr(pl.envelope.c)}" maxlength="20"></label>
                <label>Largura (mm) <input type="text" inputmode="decimal" data-campo="preliminar.envelope.l" value="${escAttr(pl.envelope.l)}" maxlength="20"></label>
                <label>Altura (mm) <input type="text" inputmode="decimal" data-campo="preliminar.envelope.a" value="${escAttr(pl.envelope.a)}" maxlength="20"></label>
                <label class="largo">Observações <input type="text" data-campo="preliminar.envelope.obs" value="${escAttr(pl.envelope.obs)}" maxlength="300"></label>
            </div>
            <h3>Interfaces e restrições</h3>
            ${pl.interfaces.length ? `<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Interface / restrição</th><th>Medida ou valor</th><th></th></tr></thead><tbody>
                ${pl.interfaces.map(i => `<tr><td><input type="text" data-campo="preliminar.interfaces#${i.id}.texto" value="${escAttr(i.texto)}" maxlength="200" aria-label="Interface"></td>
                <td><input type="text" data-campo="preliminar.interfaces#${i.id}.medida" value="${escAttr(i.medida)}" maxlength="120" placeholder="ex.: cat. II, 540 rpm, 12 V" aria-label="Medida"></td>
                <td class="col-acao"><button type="button" class="btn-icone" data-acao="pl-if-del" data-id="${i.id}" aria-label="Excluir">✕</button></td></tr>`).join('')}</tbody></table></div>` : ''}
            <div class="chips">${sugIf.map(t => `<button type="button" class="chip" data-acao="pl-if-sug" data-texto="${escAttr(t)}">+ ${esc(t)}</button>`).join('')}<button type="button" class="chip" data-acao="pl-if-add">+ Outra</button></div>
            <h3>Desenho em escala das restrições</h3>
            <div class="evolucao-esboco">${pl.esbocoRestricoes ? `${imgTag(pl.esbocoRestricoes, 'Esboço das restrições')}<button type="button" class="btn-icone perigo" data-acao="pl-esb-del" aria-label="Remover">✕</button>`
                : `<div class="foto-vazia"><button type="button" class="so-toque" data-acao="pl-esb" data-cam="1">📷<span>Tirar foto</span></button><button type="button" data-acao="pl-esb">🖼<span>Imagem</span></button><button type="button" data-acao="pl-esb-desenho">✏<span>Esboço</span></button></div>`}</div>
        </section>
        ${typeof htmlCartaoIAPreliminar === 'function' ? htmlCartaoIAPreliminar(p) : ''}`;
    }
};

// ---------------------------------------------------------------- P2 portadores e leiautes (3.1.3–3.1.6, 3.2.4)

PAGINAS['p-leiautes'] = {
    titulo: 'Portadores e leiautes',
    sub: 'Cada função da concepção vira uma peça ou conjunto ("portador de efeito físico"). Faça dois ou mais leiautes e escolha pela avaliação técnica e econômica (Reis, 2003, tarefas 3.1.3 a 3.1.6 e 3.2.4).',
    render(p) {
        if (!concepcaoEscolhida(p)) return htmlSemConcepcao();
        garantirPreliminar(p);
        const pl = p.preliminar, est = estDoP(p), esp = especsUsadas(p).filter(e => !e.ehCusto);
        const nomeF = id => { const f = est && est.nos.find(n => n.id === id); return f ? `F${numeroFuncao(est, f.id)} ${f.nome}` : ''; };
        const principais = pl.portadores.filter(x => x.papel !== 'auxiliar');
        const av = avaliarLeiautes(p);
        const melhor = av.filter(a => a.dist !== null).sort((a, b) => a.dist - b.dist)[0];
        return `${htmlTopoPreliminar(p, 'p-leiautes')}
        <section class="card">
            <h2>1. Portadores de efeito físico (3.1.3 e 3.1.6)</h2>
            <p class="nota">Comece pelos <b>determinantes</b> (os que atendem às especificações marcadas em P1). O <b>parâmetro característico</b> é a medida que define a peça (ex.: diâmetro do disco, número de furos, rotação, potência).</p>
            <div class="tabela-rolagem"><table class="tabela tabela-portadores"><thead><tr><th>Foto</th><th>Função</th><th>Portador (peça/conjunto)</th><th>Papel</th><th>Parâmetro característico</th></tr></thead>
            <tbody>${principais.map(x => `<tr class="papel-${x.papel}"><td>${fotoPortador(x, 'pl-pt-img')}</td><td class="pequeno">${esc(nomeF(x.funcId))}</td>
                <td><input type="text" data-campo="preliminar.portadores#${x.id}.nome" value="${escAttr(x.nome)}" maxlength="140" aria-label="Portador"></td>
                <td><select data-campo="preliminar.portadores#${x.id}.papel" data-rerender aria-label="Papel">${Object.entries(PAPEIS).filter(([k]) => k !== 'auxiliar').map(([k, t]) => `<option value="${k}" ${x.papel === k ? 'selected' : ''}>${t}</option>`).join('')}</select></td>
                <td><input type="text" data-campo="preliminar.portadores#${x.id}.parametro" value="${escAttr(x.parametro)}" maxlength="200" placeholder="ex.: Ø 180 mm, 32 furos, 60 rpm" aria-label="Parâmetro"></td></tr>`).join('') || `<tr><td colspan="5">Nenhum portador. <button type="button" class="btn btn-secondary btn-sm" data-acao="pl-refazer-portadores">Criar a partir da concepção</button></td></tr>`}</tbody></table></div>
        </section>
        <section class="card">
            <div class="card-topo"><h2>2. Leiautes preliminares (3.1.4)</h2><button type="button" class="btn btn-primary btn-sm" data-acao="pl-lt-add">+ Leiaute</button></div>
            <p class="nota">Um leiaute é o arranjo geral em escala (foto do CAD, do modelo ou desenho à mão). Varie o <b>arranjo</b> para ter alternativas reais.</p>
            <div class="grade-evolucao">${pl.leiautes.map(l => `<article class="evolucao leiaute ${pl.leiauteEscolhido === l.id ? 'escolhido' : ''}" style="--cor:${pl.leiauteEscolhido === l.id ? '#2f7d57' : '#9aa7a5'}">
                <div class="card-topo"><input class="titulo-campo" type="text" data-campo="preliminar.leiautes#${l.id}.nome" value="${escAttr(l.nome)}" maxlength="100" aria-label="Nome do leiaute">
                    <button type="button" class="btn-icone" data-acao="pl-lt-del" data-id="${l.id}" aria-label="Excluir leiaute">✕</button></div>
                <div class="grade-campos">
                    <label class="largo">Arranjo <select data-campo="preliminar.leiautes#${l.id}.arranjo">${['<option value="">—</option>'].concat(ARRANJOS.map(a => `<option ${l.arranjo === a ? 'selected' : ''}>${esc(a)}</option>`)).join('')}</select></label>
                    <label>Dimensões gerais <input type="text" data-campo="preliminar.leiautes#${l.id}.dimensoes" value="${escAttr(l.dimensoes)}" maxlength="80" placeholder="C × L × A"></label>
                    <label>Massa estimada <input type="text" data-campo="preliminar.leiautes#${l.id}.massa" value="${escAttr(l.massa)}" maxlength="40"></label>
                    <label>Custo estimado (R$) <input type="text" inputmode="decimal" data-campo="preliminar.leiautes#${l.id}.custo" data-tipo="num" data-rerender value="${l.custo ?? ''}" maxlength="20"></label>
                    <label class="largo">Observações <textarea rows="2" data-campo="preliminar.leiautes#${l.id}.obs" maxlength="800">${esc(l.obs)}</textarea></label>
                </div>
                <div class="evolucao-esboco">${l.imagem ? `${imgTag(l.imagem, l.nome)}<button type="button" class="btn-icone perigo" data-acao="pl-lt-img-del" data-id="${l.id}" aria-label="Remover">✕</button>`
                    : `<div class="foto-vazia"><button type="button" class="so-toque" data-acao="pl-lt-img" data-cam="1" data-id="${l.id}">📷<span>Tirar foto</span></button><button type="button" data-acao="pl-lt-img" data-id="${l.id}">🖼<span>Imagem</span></button><button type="button" data-acao="pl-lt-img-desenho" data-id="${l.id}">✏<span>Esboço</span></button></div>`}</div>
            </article>`).join('')}</div>
        </section>
        ${pl.leiautes.length ? `<section class="card">
            <div class="card-topo"><h2>3. Escolher o leiaute (3.1.5 e 3.2.4)</h2><button type="button" class="btn btn-secondary btn-sm" data-acao="pl-lt-notas" title="Usa as notas da avaliação final da concepção onde estiver vazio">Sugerir notas</button></div>
            <p class="nota">Nota de 1 (muito ruim) a 5 (muito bom) em cada especificação técnica; o custo entra no valor econômico. O melhor é o mais perto do canto de cima à direita (técnico e econômico altos).</p>
            <div class="tabela-rolagem"><table class="tabela tabela-final"><thead><tr><th>Especificação</th><th>Peso</th>${pl.leiautes.map(l => `<th>${esc(l.nome)}</th>`).join('')}</tr></thead>
            <tbody>${esp.map(e => `<tr><td>${esc(e.descricao)}${p.preliminar.determinantes[e.id] ? ' <small class="selo-det">determinante</small>' : ''}</td><td class="col-num">${pct(e.peso)}%${seloTerco(p, e)}</td>
                ${pl.leiautes.map(l => { const n = l.notas[e.id]; return `<td><select data-campo="preliminar.leiautes#${l.id}.notas.${e.id}" data-tipo="num" data-rerender class="resp resp-n${n || ''}" aria-label="Nota"><option value="">—</option>${Object.entries(ESCALA_FINAL).map(([k, t]) => `<option value="${k}" ${+n === +k ? 'selected' : ''}>${k} ${t}</option>`).join('')}</select></td>`; }).join('')}</tr>`).join('')}</tbody>
            <tfoot><tr><th colspan="2">Valor técnico (0 a 1)</th>${av.map(a => `<td class="col-num"><b>${a.tec === null ? '—' : a.tec.toFixed(2)}</b></td>`).join('')}</tr>
                <tr><th colspan="2">Valor econômico (0 a 1)</th>${av.map(a => `<td class="col-num"><b>${a.eco === null ? '—' : a.eco.toFixed(2)}</b></td>`).join('')}</tr>
                <tr><th colspan="2"></th>${pl.leiautes.map(l => `<td>${pl.leiauteEscolhido === l.id ? '<span class="etapa-selo-ok">escolhido</span>' : `<button type="button" class="btn btn-secondary btn-sm" data-acao="pl-lt-escolher" data-id="${l.id}">Escolher</button>`}</td>`).join('')}</tr></tfoot></table></div>
            <div class="grafico-te">${graficoTecnicoEconomico(av, pl.leiauteEscolhido)}
                <p>${melhor ? `Mais equilibrado: <b>${esc(melhor.nome)}</b>.` : 'Dê notas e custo aos leiautes para ver o gráfico.'} Pode também <b>fundir</b> leiautes: copie os pontos fortes de um para o outro e avalie de novo (Reis, 3.3.1).</p></div>
        </section>` : ''}`;
    }
};

function graficoTecnicoEconomico(av, escolhido) {
    const W = 220, H = 220, m = 28, X = v => m + v * (W - 2 * m), Y = v => H - m - v * (H - 2 * m);
    const pts = av.filter(a => a.tec !== null && a.eco !== null);
    return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Valor técnico × econômico">
        <rect x="${m}" y="${m}" width="${W - 2 * m}" height="${H - 2 * m}" fill="#f6faf8" stroke="#c9d5d2"/>
        <line x1="${X(0)}" y1="${Y(0)}" x2="${X(1)}" y2="${Y(1)}" stroke="#c9d5d2" stroke-dasharray="4 4"/>
        <text x="${W / 2}" y="${H - 6}" font-size="10" text-anchor="middle" fill="#55625f">valor técnico →</text>
        <text x="10" y="${H / 2}" font-size="10" text-anchor="middle" fill="#55625f" transform="rotate(-90 10 ${H / 2})">valor econômico →</text>
        ${pts.map((a, i) => `<g><circle cx="${X(a.tec)}" cy="${Y(a.eco)}" r="${a.id === escolhido ? 8 : 6}" fill="${a.id === escolhido ? '#2f7d57' : '#d4a017'}"><title>${esc(a.nome)}</title></circle>
            <text x="${X(a.tec) + 9}" y="${Y(a.eco) + 4}" font-size="11" fill="#1d2b28">${String.fromCharCode(65 + av.indexOf(a))}</text></g>`).join('')}</svg>`;
}

// ---------------------------------------------------------------- P3 funções auxiliares e diretrizes (3.2.1–3.2.3)

PAGINAS['p-detalhes'] = {
    titulo: 'Funções auxiliares e diretrizes',
    sub: 'Resolva as funções auxiliares (fixar, vedar, apoiar, proteger…) com peças padronizadas sempre que der, e confira o leiaute com as regras básicas e o "projeto para X" (Reis, 2003, tarefas 3.2.1 a 3.2.3).',
    render(p) {
        if (!concepcaoEscolhida(p)) return htmlSemConcepcao();
        garantirPreliminar(p);
        const pl = p.preliminar, aux = pl.portadores.filter(x => x.papel === 'auxiliar'), tipo = p.tipoProjeto || 'mecanico';
        const sug = AUXILIARES.filter(a => (a.tipos === '*' || a.tipos.split(' ').includes(tipo)) && !aux.some(x => x.funcaoAux === a.funcao));
        const dir = diretrizesDoTipo(p);
        return `${htmlTopoPreliminar(p, 'p-detalhes')}
        ${htmlListasComponentes()}
        <section class="card">
            <h2>1. Funções auxiliares com peças padronizadas (3.2.1)</h2>
            <p class="nota">Escolha a peça da lista (vem do banco da equipe); especificação, fornecedor e preço entram sozinhos quando existirem lá.</p>
            ${aux.length ? `<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Função auxiliar</th><th>Peça padronizada</th><th>Especificação</th><th>Qtd.</th><th></th></tr></thead><tbody>
                ${aux.map(x => `<tr><td><input type="text" data-campo="preliminar.portadores#${x.id}.funcaoAux" value="${escAttr(x.funcaoAux || '')}" maxlength="100" aria-label="Função auxiliar"></td>
                <td><input type="text" list="dl-componentes" data-campo="preliminar.portadores#${x.id}.nome" data-acao-mudar="pl-comp" data-id="${x.id}" value="${escAttr(x.nome)}" maxlength="140" aria-label="Peça"></td>
                <td><input type="text" data-campo="preliminar.portadores#${x.id}.parametro" value="${escAttr(x.parametro)}" maxlength="200" aria-label="Especificação"></td>
                <td class="col-num"><input type="number" min="0" step="1" data-campo="preliminar.portadores#${x.id}.qtd" data-tipo="num" value="${x.qtd ?? 1}" aria-label="Quantidade" style="width:4.5rem"></td>
                <td class="col-acao"><button type="button" class="btn-icone" data-acao="pl-pt-del" data-id="${x.id}" aria-label="Excluir">✕</button></td></tr>`).join('')}</tbody></table></div>` : ''}
            <div class="chips">${sug.map(a => `<button type="button" class="chip" data-acao="pl-aux-sug" data-funcao="${escAttr(a.funcao)}" data-solucao="${escAttr(a.solucao)}">+ ${esc(a.funcao)}</button>`).join('')}<button type="button" class="chip" data-acao="pl-aux-add">+ Outra</button></div>
        </section>
        <section class="card">
            <h2>2. Regras básicas e "projeto para X" (3.2.2)</h2>
            <p class="nota">Responda olhando o leiaute escolhido. Cada <b>Não</b> precisa de uma ação (vira pendência até ter).</p>
            <div class="tabela-rolagem"><table class="tabela tabela-check"><thead><tr><th>Item</th><th>Pergunta</th><th>Resposta</th><th>Ação / observação</th></tr></thead><tbody>
            ${dir.map(([k, nome, perg]) => { const d = pl.diretrizes[k] || {}; return `<tr class="${d.r === 'nao' && !d.acao ? 'linha-alerta' : ''}"><td><b>${esc(nome)}</b></td><td>${esc(perg)}</td><td>${selectSimNao(`preliminar.diretrizes.${k}.r`, d.r, nome)}</td>
                <td><input type="text" data-campo="preliminar.diretrizes.${k}.acao" value="${escAttr(d.acao || '')}" maxlength="300" placeholder="${d.r === 'nao' ? 'o que fazer?' : ''}" aria-label="Ação"></td></tr>`; }).join('')}</tbody></table></div>
            ${dica('<p>Regras básicas de Pahl et al.: <b>claro</b> (função e efeito previsíveis), <b>simples</b> (poucas peças e formas) e <b>seguro</b>. Para peças plásticas que vão para injeção (Sigales, 2021): cantos arredondados, paredes finas e uniformes, nervuras de 0,2 a 0,7 da espessura da parede, ângulo de saída e tolerâncias que considerem a contração.</p>', 'Dicas')}
        </section>
        ${htmlCartaoComponentes(p)}`;
    }
};

// ---------------------------------------------------------------- P4 verificações e lista de partes (3.3.1–3.3.3)

PAGINAS['p-verificacoes'] = {
    titulo: 'Verificações e lista de partes',
    sub: 'Procure erros e fatores de perturbação com a lista de verificação e feche a lista de partes preliminar — o que leva ao leiaute definitivo (Reis, 2003, tarefas 3.3.1 a 3.3.3).',
    render(p) {
        if (!concepcaoEscolhida(p)) return htmlSemConcepcao();
        garantirPreliminar(p);
        const pl = p.preliminar, total = custoLista(p);
        const especCusto = especsUsadas(p).find(e => e.ehCusto);
        const metaCusto = especCusto ? numeroDe(especCusto.meta) : null;
        const crit = (p.fmea || []).filter(l => fmeaCritico(l));
        return `${htmlTopoPreliminar(p, 'p-verificacoes')}
        ${htmlListasComponentes()}
        <section class="card">
            <h2>1. Erros e fatores de perturbação (3.3.2)</h2>
            <p class="nota">Lista de verificação de Reis (2003, Quadro 4.4). Cada <b>Não</b> precisa de ação. ${crit.length ? `A FMEA da concepção tem <b>${crit.length} modo(s) crítico(s)</b> — já levados para "Segurança".` : ''}</p>
            <div class="tabela-rolagem"><table class="tabela tabela-check"><thead><tr><th>Item</th><th>Pergunta</th><th>Resposta</th><th>Ação / observação</th></tr></thead><tbody>
            ${VERIFICACAO.map(([k, nome, perg]) => { const d = pl.verificacao[k] || {}; return `<tr class="${d.r === 'nao' && !d.acao ? 'linha-alerta' : ''}"><td><b>${esc(nome)}</b></td><td>${esc(perg)}</td><td>${selectSimNao(`preliminar.verificacao.${k}.r`, d.r, nome)}</td>
                <td><input type="text" data-campo="preliminar.verificacao.${k}.acao" value="${escAttr(d.acao || '')}" maxlength="500" aria-label="Ação"></td></tr>`; }).join('')}</tbody></table></div>
            ${dica(`<table class="tabela"><thead><tr><th>Tipo de falha</th><th>Medidas</th></tr></thead><tbody>
                <tr><td>Geometria (espaço errado, configuração defeituosa)</td><td>Modelagem 3D, tolerâncias e revisão de projeto</td></tr>
                <tr><td>Função (não cumpre, interface ruim)</td><td>FMEA, árvore de falhas, QFD, validação</td></tr>
                <tr><td>Leiaute (cinemática, esforços)</td><td>Experimento, teste de campo, simulação (elementos finitos, multicorpos)</td></tr>
                <tr><td>Processo (documentos, versões)</td><td>Controle de versões dos desenhos e documentos</td></tr></tbody></table><p>Pahl et al. (2007), na Figura 22 de Sigales (2025).</p>`, 'Que medida usar para cada falha')}
        </section>
        <section class="card">
            <div class="card-topo"><h2>2. Lista de partes preliminar (3.3.3)</h2><button type="button" class="btn btn-secondary btn-sm" data-acao="pl-peca-add">+ Peça</button></div>
            <p class="nota">Já traz os portadores e as peças auxiliares. Material e fornecedor sugerem do banco da equipe.</p>
            <div class="tabela-rolagem"><table class="tabela tabela-partes"><thead><tr><th>Peça</th><th>Qtd.</th><th>Origem</th><th>Material</th><th>Processo</th><th>Fornecedor</th><th>Custo unit. (R$)</th><th>Total</th><th></th></tr></thead><tbody>
            ${pl.portadores.map(x => `<tr><td data-rotulo="Peça"><input type="text" ${x.origem === 'comprado' ? 'list="dl-componentes"' : ''} data-campo="preliminar.portadores#${x.id}.nome" data-acao-mudar="pl-comp" data-id="${x.id}" value="${escAttr(x.nome)}" maxlength="140" aria-label="Peça"></td>
                <td data-rotulo="Qtd." class="col-num"><input type="number" min="0" step="1" data-campo="preliminar.portadores#${x.id}.qtd" data-tipo="num" data-rerender value="${x.qtd ?? 1}" aria-label="Quantidade" style="width:4.5rem"></td>
                <td data-rotulo="Origem"><select data-campo="preliminar.portadores#${x.id}.origem" data-rerender aria-label="Origem">${Object.entries(ORIGENS_PECA).map(([k, t]) => `<option value="${k}" ${x.origem === k ? 'selected' : ''}>${t}</option>`).join('')}</select></td>
                <td data-rotulo="Material">${x.origem === 'fabricado' ? `<input type="text" list="dl-materiais" data-campo="preliminar.portadores#${x.id}.material" value="${escAttr(x.material)}" maxlength="80" aria-label="Material">` : '<small>—</small>'}</td>
                <td data-rotulo="Processo">${x.origem === 'fabricado' ? `<input type="text" list="dl-processos" data-campo="preliminar.portadores#${x.id}.processo" value="${escAttr(x.processo)}" maxlength="80" aria-label="Processo">` : '<small>—</small>'}</td>
                <td data-rotulo="Fornecedor"><input type="text" list="dl-fornecedores" data-campo="preliminar.portadores#${x.id}.fornecedor" value="${escAttr(x.fornecedor)}" maxlength="120" aria-label="Fornecedor"></td>
                <td data-rotulo="Custo unit. (R$)" class="col-num"><input type="text" inputmode="decimal" data-campo="preliminar.portadores#${x.id}.custo" data-tipo="num" data-rerender value="${x.custo ?? ''}" maxlength="14" aria-label="Custo unitário" style="width:6rem"></td>
                <td data-rotulo="Total" class="col-num">${x.custo !== null && x.custo !== '' ? reais(+x.custo * (+x.qtd || 1)) : '—'}</td>
                <td data-rotulo="" class="col-acao"><button type="button" class="btn-icone" data-acao="pl-pt-del" data-id="${x.id}" aria-label="Excluir">✕</button></td></tr>`).join('')}</tbody>
            <tfoot><tr><th colspan="7">Total${especCusto ? ` (meta: ${esc(especCusto.meta || '—')})` : ''}</th><td class="col-num"><b class="${metaCusto !== null && total > metaCusto ? 'nok' : ''}">${reais(total)}</b></td><td></td></tr></tfoot></table></div>
            <datalist id="dl-processos">${['Impressão 3D (protótipo)', 'Injeção plástica', 'Usinagem', 'Corte a laser e dobra', 'Solda', 'Fundição', 'Estampagem', 'Montagem de placa eletrônica'].map(t => `<option value="${t}">`).join('')}</datalist>
            ${metaCusto !== null && total > metaCusto ? `<p class="nok">O total passa da meta de custo em ${reais(total - metaCusto)}. Procure peças padronizadas mais baratas ou simplifique.</p>` : ''}
        </section>
        ${htmlCartaoComponentes(p)}`;
    }
};

// ---------------------------------------------------------------- P5 protótipo e testes (Reis 4.6; Spagnolo etapas 06–10)

PAGINAS['p-prototipo'] = {
    titulo: 'Protótipo e testes',
    sub: 'Planeje o protótipo em quatro perguntas (Reis, 2003, item 4.6, a partir de Ulrich e Eppinger) e acompanhe o ciclo construção → teste preliminar → ajuste → teste definitivo (Spagnolo, 2011).',
    render(p) {
        if (!concepcaoEscolhida(p)) return htmlSemConcepcao();
        garantirPreliminar(p);
        const pr = p.preliminar.prototipo, c = custoPrototipo(p);
        return `${htmlTopoPreliminar(p, 'p-prototipo')}
        <section class="card">
            <h2>1. Para que serve o protótipo?</h2>
            <div class="chips">${Object.entries(PROPOSITOS).map(([k, t]) => `<button type="button" class="chip ${pr.proposito.includes(k) ? 'chip-ativo' : ''}" aria-pressed="${pr.proposito.includes(k)}" data-acao="pl-proposito" data-k="${k}">${pr.proposito.includes(k) ? '✓ ' : ''}${esc(t)}</button>`).join('')}</div>
            <h2>2. Que tipo de protótipo?</h2>
            <div class="grade-campos">
                <label>Aproximação <select data-campo="preliminar.prototipo.aproximacao"><option value="">—</option><option value="fisico" ${pr.aproximacao === 'fisico' ? 'selected' : ''}>Físico (peças reais, impressão 3D)</option><option value="analitico" ${pr.aproximacao === 'analitico' ? 'selected' : ''}>Analítico (simulação, cálculo)</option></select></label>
                <label>Abrangência <select data-campo="preliminar.prototipo.abrangencia"><option value="">—</option><option value="completo" ${pr.abrangencia === 'completo' ? 'selected' : ''}>Completo (o produto todo)</option><option value="focado" ${pr.abrangencia === 'focado' ? 'selected' : ''}>Focado (só as funções de risco)</option></select></label>
            </div>
        </section>
        <section class="card">
            <div class="card-topo"><h2>3. Plano geral de teste e ensaio <small>(base de cada rodada)</small></h2>
                <button type="button" class="btn btn-secondary btn-sm" data-acao="pl-ensaio-dosador" title="Sigales (2025), Tabela 9, a partir de Coelho (1996) e da ISO 7256-1">Usar modelo de ensaio de dosador</button></div>
            <p class="nota"><b>Teste</b> confere uma especificação de forma pontual (contar, medir, cronometrar). <b>Ensaio</b> é a operação repetida e normatizada (Geitner e Eierman, 2022, em Sigales, 2025).</p>
            <div class="grade-campos">
                <label class="largo">O que variar (variáveis e níveis) <textarea rows="2" data-campo="preliminar.prototipo.variaveis" maxlength="1500">${esc(pr.variaveis)}</textarea></label>
                <label class="largo">Norma ou método <input type="text" data-campo="preliminar.prototipo.norma" value="${escAttr(pr.norma)}" maxlength="300"></label>
                <label class="largo">O que medir (respostas) <textarea rows="2" data-campo="preliminar.prototipo.respostas" maxlength="1500">${esc(pr.respostas)}</textarea></label>
                <label class="largo">Como analisar <textarea rows="2" data-campo="preliminar.prototipo.analise" maxlength="1000">${esc(pr.analise)}</textarea></label>
            </div>
            <h2>4. Datas</h2>
            <div class="grade-campos">
                <label>Início <input type="date" data-campo="preliminar.prototipo.datas.inicio" value="${escAttr(pr.datas.inicio)}"></label>
                <label>Teste <input type="date" data-campo="preliminar.prototipo.datas.teste" value="${escAttr(pr.datas.teste)}"></label>
                <label>Decisão <input type="date" data-campo="preliminar.prototipo.datas.decisao" value="${escAttr(pr.datas.decisao)}"></label>
            </div>
        </section>
        <section class="card">
            <h2>Ciclo do protótipo</h2>
            <p class="nota">Se um teste <b>reprovar</b>, volte às <a href="#/p-verificacoes">verificações</a>, ajuste e repita (execução recursiva, como em Sigales, 2021 e 2025). Para achar a causa, teste ligando e desligando um suspeito por vez e anote a medida de cada combinação.</p>
            <ol class="ciclo">${pr.ciclo.map(x => `<li class="ciclo-${x.situacao || 'afazer'}"><div class="ciclo-linha">
                <b>${esc(x.etapa)}</b>
                <select data-campo="preliminar.prototipo.ciclo#${x.id}.situacao" data-rerender aria-label="Situação"><option value="">a fazer</option><option value="feito" ${x.situacao === 'feito' ? 'selected' : ''}>✓ feito / aprovado</option><option value="reprovou" ${x.situacao === 'reprovou' ? 'selected' : ''}>✗ reprovou</option></select>
                <input type="date" data-campo="preliminar.prototipo.ciclo#${x.id}.data" value="${escAttr(x.data)}" aria-label="Data"></div>
                <input type="text" data-campo="preliminar.prototipo.ciclo#${x.id}.notas" value="${escAttr(x.notas)}" maxlength="600" placeholder="resultado, medidas, o que mudou" aria-label="Notas">
                ${x.situacao === 'reprovou' ? '<a class="btn-link" href="#/p-verificacoes">Voltar às verificações →</a>' : ''}</li>`).join('')}</ol>
        </section>
        <section class="card">
            <h2>Custo do protótipo</h2>
            <p class="nota">Material: kg × preço (ou a estimativa do programa da impressora 3D). Peças compradas vêm da lista de partes. <b>Não é o custo de produção</b> (Sigales, 2025).</p>
            <div class="grade-campos custo-prot">
                <label>Potência do equipamento (W) <input type="text" inputmode="decimal" data-campo="preliminar.prototipo.custo.potenciaW" data-tipo="num" data-rerender value="${pr.custo.potenciaW ?? ''}"></label>
                <label>Horas de uso <input type="text" inputmode="decimal" data-campo="preliminar.prototipo.custo.horas" data-tipo="num" data-rerender value="${pr.custo.horas ?? ''}"></label>
                <label>Tarifa (R$/kWh) <input type="text" inputmode="decimal" data-campo="preliminar.prototipo.custo.tarifa" data-tipo="num" data-rerender value="${pr.custo.tarifa ?? ''}" placeholder="da conta de luz"></label>
                <label>Material (kg) <input type="text" inputmode="decimal" data-campo="preliminar.prototipo.custo.kg" data-tipo="num" data-rerender value="${pr.custo.kg ?? ''}"></label>
                <label>Preço do material (R$/kg) <input type="text" inputmode="decimal" data-campo="preliminar.prototipo.custo.precoKg" data-tipo="num" data-rerender value="${pr.custo.precoKg ?? ''}"></label>
                <label>Outros (R$) <input type="text" inputmode="decimal" data-campo="preliminar.prototipo.custo.outros" data-tipo="num" data-rerender value="${pr.custo.outros ?? ''}"></label>
            </div>
            <p class="custo-resumo">Energia ${reais(c.energia)} + material ${reais(c.material)} + peças compradas ${reais(c.compradas)} + outros ${reais(c.outros)} = <b>${reais(c.total)}</b></p>
        </section>`;
    }
};

// ---------------------------------------------------------------- P6 adequação às especificações

PAGINAS['p-adequacao'] = {
    titulo: 'Adequação às especificações',
    sub: 'Para cada especificação: o valor obtido e se atende (ok), não atende (x) ou ainda não foi avaliada (?), com o motivo — como nas Tabelas 9 de Sigales (2021) e 21 de Sigales (2025).',
    render(p) {
        if (!concepcaoEscolhida(p)) return htmlSemConcepcao();
        garantirPreliminar(p);
        const pl = p.preliminar, esp = especsUsadas(p), t = tercosEspec(p);
        const cont = { ok: 0, x: 0, '?': 0 };
        esp.forEach(e => { const s = (pl.adequacao[e.id] || {}).estado || '?'; cont[s] = (cont[s] || 0) + 1; });
        return `${htmlTopoPreliminar(p, 'p-adequacao')}
        <section class="card">
            <div class="resumo-adeq"><span class="adeq-ok">ok ${cont.ok}</span><span class="adeq-x">x ${cont.x}</span><span class="adeq-q">? ${cont['?']}</span></div>
            <p class="nota">O resultado fica <b>?</b> até a equipe <b>confirmar</b> com teste ou medição, como na tese (estimativa não é verificação). Ao digitar o valor, o sistema indica se a meta seria atendida (tolerância de 5% em "="); confirme com o botão. Prefira atender primeiro o <b>terço superior</b>.</p>
            <div class="tabela-rolagem"><table class="tabela tabela-adeq"><thead><tr><th>Especificação</th><th>Meta</th><th>Como avaliar</th><th>Valor obtido</th><th>Resultado</th><th>Motivo (se ? ou x)</th></tr></thead><tbody>
            ${esp.map(e => { const a = pl.adequacao[e.id] || {}; return `<tr class="adeq-${a.estado === 'ok' ? 'ok' : a.estado === 'x' ? 'x' : 'q'}"><td data-rotulo="Especificação">${esc(e.descricao)}${seloTerco(p, e)}</td><td data-rotulo="Meta" class="col-meta">${esc(e.meta || '')}</td><td data-rotulo="Como avaliar" class="pequeno">${esc(e.avaliacao || '')}</td>
                <td data-rotulo="Valor obtido"><input type="text" data-campo="preliminar.adequacao.${e.id}.valor" data-acao-mudar="pl-adeq-valor" data-id="${e.id}" value="${escAttr(a.valor || '')}" maxlength="60" aria-label="Valor obtido" style="width:7rem"></td>
                <td data-rotulo="Resultado"><select data-campo="preliminar.adequacao.${e.id}.estado" data-rerender aria-label="Resultado">${Object.entries(ESTADOS_ADEQ).map(([k, tx]) => `<option value="${k}" ${(a.estado || '?') === k ? 'selected' : ''}>${tx}</option>`).join('')}</select>${indicacaoAdequacao(e, a)}</td>
                <td data-rotulo="Motivo">${a.estado === 'ok' ? '' : `<select data-campo="preliminar.adequacao.${e.id}.motivo" data-rerender aria-label="Motivo"><option value="">—</option>${MOTIVOS_ADEQ.map(m => `<option ${a.motivo === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}</select>`}</td></tr>`; }).join('')}</tbody></table></div>
            ${dica('<p>Compare também com um produto comercial medido no <b>mesmo</b> teste (os concorrentes do QFD estão em Princípios). Especificação herdada de outro tipo de produto pode não fazer sentido: marque "Contradiz a física" e reveja no QFD.</p>', 'Dicas')}
        </section>`;
    }
};

// ---------------------------------------------------------------- relatório

/** Seções do relatório do projeto preliminar: [[título, html], …] (Reis, 2003, fase 3; fechamento em fechamento.js). */
function secoesRelatorioPreliminar(p, img) {
    const pl = p.preliminar;
    if (!pl || !pl.iniciado) return [];
    const est = estDoP(p), t = tercosEspec(p), esp = especsUsadas(p);
    const nomeF = id => { const f = est && est.nos.find(n => n.id === id); return f ? `F${numeroFuncao(est, f.id)} ${f.nome}` : ''; };
    const lt = pl.leiautes.find(l => l.id === pl.leiauteEscolhido);
    const resp = o => `${RESPOSTAS_CHECK[(o || {}).r] || '—'}${(o || {}).acao ? ' — ' + esc(o.acao) : ''}`;
    const fig = (id, leg) => id && img ? `<figure>${img(id, leg)}<figcaption>${esc(leg)}</figcaption></figure>` : '';
    return [
        ['Requisitos determinantes e restrições', `<p>Especificações que definem tamanho, arranjo e material (Reis, 2003, tarefa 3.1.1):</p><ul>${esp.filter(e => pl.determinantes[e.id]).map(e => `<li>${esc(e.descricao)}${e.meta ? ' (' + esc(e.meta) + ')' : ''}</li>`).join('') || '<li>—</li>'}</ul>
            <p>Espaço disponível: ${esc([pl.envelope.c, pl.envelope.l, pl.envelope.a].map(x => x || '?').join(' × '))} mm. ${esc(pl.envelope.obs)}</p>
            ${pl.interfaces.length ? `<table><thead><tr><th>Interface / restrição</th><th>Valor</th></tr></thead><tbody>${pl.interfaces.map(i => `<tr><td>${esc(i.texto)}</td><td>${esc(i.medida)}</td></tr>`).join('')}</tbody></table>` : ''}
            ${fig(pl.esbocoRestricoes, 'Restrições em escala')}`],
        ['Portadores de efeito físico e leiautes', `<table><thead><tr><th>Função</th><th>Portador</th><th>Papel</th><th>Parâmetro característico</th></tr></thead><tbody>
            ${pl.portadores.filter(x => x.papel !== 'auxiliar').map(x => `<tr><td>${esc(nomeF(x.funcId))}</td><td>${esc(x.nome)}</td><td>${esc(PAPEIS[x.papel])}</td><td>${esc(x.parametro)}</td></tr>`).join('')}</tbody></table>
            <h3>Leiautes preliminares e seleção (técnico × econômico)</h3><table><thead><tr><th>Leiaute</th><th>Arranjo</th><th>Dimensões</th><th>Massa</th><th>Técnico</th><th>Econômico</th></tr></thead><tbody>
            ${avaliarLeiautes(p).map((a, i) => { const l = pl.leiautes[i]; return `<tr class="${l.id === pl.leiauteEscolhido ? 'melhor' : ''}"><td>${esc(l.nome)}${l.id === pl.leiauteEscolhido ? ' ★' : ''}</td><td>${esc(l.arranjo)}</td><td>${esc(l.dimensoes)}</td><td>${esc(l.massa)}</td><td class="num">${a.tec === null ? '—' : a.tec.toFixed(2)}</td><td class="num">${a.eco === null ? '—' : a.eco.toFixed(2)}</td></tr>`; }).join('')}</tbody></table>
            ${lt ? fig(lt.imagem, lt.nome) : ''}`],
        ['Funções auxiliares e diretrizes', `<table><thead><tr><th>Função auxiliar</th><th>Peça padronizada</th><th>Especificação</th><th>Qtd.</th></tr></thead><tbody>
            ${pl.portadores.filter(x => x.papel === 'auxiliar').map(x => `<tr><td>${esc(x.funcaoAux || '')}</td><td>${esc(x.nome)}</td><td>${esc(x.parametro)}</td><td class="num">${x.qtd ?? 1}</td></tr>`).join('') || '<tr><td colspan="4">—</td></tr>'}</tbody></table>
            <h3>Regras básicas e projeto para X (DfX)</h3><table><tbody>${diretrizesDoTipo(p).map(([k, n]) => `<tr><td>${esc(n)}</td><td>${resp(pl.diretrizes[k])}</td></tr>`).join('')}</tbody></table>`],
        ['Verificações e lista de partes', `<h3>Lista de verificação (Reis, 2003, Quadro 4.4)</h3><table><tbody>${VERIFICACAO.map(([k, n]) => `<tr><td>${esc(n)}</td><td>${resp(pl.verificacao[k])}</td></tr>`).join('')}</tbody></table>
            <h3>Lista de partes preliminar</h3><table><thead><tr><th>Peça</th><th>Qtd.</th><th>Origem</th><th>Material / processo</th><th>Fornecedor</th><th>Total</th></tr></thead><tbody>
            ${pl.portadores.map(x => `<tr><td>${esc(x.nome)}</td><td class="num">${x.qtd ?? 1}</td><td>${esc(ORIGENS_PECA[x.origem])}</td><td>${esc([x.material, x.processo].filter(Boolean).join(' · '))}</td><td>${esc(x.fornecedor)}</td><td class="num">${x.custo !== null && x.custo !== '' ? reais(+x.custo * (+x.qtd || 1)) : '—'}</td></tr>`).join('')}
            <tr><td colspan="5"><b>Total</b></td><td class="num"><b>${reais(custoLista(p))}</b></td></tr></tbody></table>
            ${(p.fmea || []).length ? `<h3>FMEA</h3><table><thead><tr><th>Modo de falha</th><th>Efeito</th><th>S</th><th>O</th><th>D</th><th>RPN</th><th>Ação</th></tr></thead><tbody>${p.fmea.map(l => `<tr class="${fmeaCritico(l) ? 'melhor' : ''}"><td>${esc(l.modo)}</td><td>${esc(l.efeito)}</td><td class="num">${l.s}</td><td class="num">${l.o}</td><td class="num">${l.d}</td><td class="num"><b>${rpn(l)}</b></td><td>${esc(l.acao)}</td></tr>`).join('')}</tbody></table>` : ''}`],
        ['Protótipo e testes', `<p><b>Para:</b> ${esc(pl.prototipo.proposito.map(k => PROPOSITOS[k]).join('; ') || '—')}. <b>Tipo:</b> ${esc({ fisico: 'físico', analitico: 'analítico' }[pl.prototipo.aproximacao] || '—')}, ${esc({ completo: 'completo', focado: 'focado' }[pl.prototipo.abrangencia] || '—')}.</p>
            <table><tbody><tr><td>Variáveis</td><td>${esc(pl.prototipo.variaveis || '—')}</td></tr><tr><td>Norma ou método</td><td>${esc(pl.prototipo.norma || '—')}</td></tr><tr><td>Respostas</td><td>${esc(pl.prototipo.respostas || '—')}</td></tr><tr><td>Análise</td><td>${esc(pl.prototipo.analise || '—')}</td></tr>
            <tr><td>Datas</td><td>início ${esc(pl.prototipo.datas.inicio || '—')} · teste ${esc(pl.prototipo.datas.teste || '—')} · decisão ${esc(pl.prototipo.datas.decisao || '—')}</td></tr></tbody></table>
            <h3>Ciclo do protótipo (Spagnolo, 2011)</h3><table><thead><tr><th>Etapa</th><th>Data</th><th>Situação</th><th>Notas</th></tr></thead><tbody>${pl.prototipo.ciclo.map(x => `<tr><td>${esc(x.etapa)}</td><td>${esc(x.data)}</td><td>${x.situacao === 'feito' ? 'feito' : x.situacao === 'reprovou' ? '<span class="nok">reprovou</span>' : 'a fazer'}</td><td>${esc(x.notas)}</td></tr>`).join('')}</tbody></table>
            <p>Custo do protótipo: ${reais(custoPrototipo(p).total)} (energia, material, peças compradas e outros; não é o custo de produção).</p>`],
        ['Adequação às especificações', `<table><thead><tr><th>Especificação</th><th>Terço</th><th>Meta</th><th>Obtido</th><th>Resultado</th><th>Motivo</th></tr></thead><tbody>
            ${esp.map(e => { const a = pl.adequacao[e.id] || {}; return `<tr><td>${esc(e.descricao)}</td><td>${esc({ superior: 'superior', medio: 'médio', inferior: 'inferior' }[t[e.id]] || '')}</td><td>${esc(e.meta)}</td><td>${esc(a.valor || '')}</td><td class="centro">${a.estado === 'ok' ? '<span class="ok">ok</span>' : a.estado === 'x' ? '<span class="nok">x</span>' : '?'}</td><td>${a.estado === 'ok' ? '' : esc(a.motivo || '')}</td></tr>`; }).join('')}</tbody></table>
            <p><i>ok — atendido; x — definitivamente não atendido; ? — ainda não avaliado ou não confirmado (Sigales, 2025).</i></p>`]
    ];
}
/** Resumo em uma seção (usado onde só cabe um bloco). */
function htmlRelatorioPreliminar(p, img) { return secoesRelatorioPreliminar(p, img).map(([t, h]) => `<h3>${esc(t)}</h3>${h}`).join(''); }

// ---------------------------------------------------------------- ações

const acharPt = id => PC.p.preliminar.portadores.find(x => x.id === id);
const acharLt = id => PC.p.preliminar.leiautes.find(x => x.id === id);
async function imagemPara(obj, campo, b, legenda) {
    const arq = b.dataset.desenho ? await abrirEsboco(legenda) : await escolherArquivo(b.dataset.cam ? '#arq-camera' : '#arq-imagem');
    if (!arq) return;
    const id = await Imagens.salvar(arq, legenda);
    if (obj[campo]) await Imagens.apagar(obj[campo]);
    obj[campo] = id; salvar(); renderPagina(true);
}
async function apagarImagem(obj, campo) { if (obj[campo]) await Imagens.apagar(obj[campo]); obj[campo] = null; salvar(); renderPagina(true); }

Object.assign(ACOES, {
    'ir-ia-prelim': () => {
        location.hash = '#/p-requisitos';
        setTimeout(() => { const c = $('#ia-prelim'); if (c) { c.querySelector('details').open = true; c.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, 250);
    },
    'pl-det-sugerir': () => { const pl = PC.p.preliminar; let n = 0; especsUsadas(PC.p).filter(ehDeterminante).forEach(e => { if (!pl.determinantes[e.id]) { pl.determinantes[e.id] = true; n++; } }); salvar(); renderPagina(true); avisar(n ? `${n} marcada(s).` : 'Nenhuma sugestão nova.'); },
    'pl-if-sug': b => { PC.p.preliminar.interfaces.push({ id: uid('if'), texto: b.dataset.texto, medida: '' }); salvar(); renderPagina(true); },
    'pl-if-add': () => { PC.p.preliminar.interfaces.push({ id: uid('if'), texto: '', medida: '' }); salvar(); renderPagina(true); },
    'pl-if-del': b => { PC.p.preliminar.interfaces = PC.p.preliminar.interfaces.filter(x => x.id !== b.dataset.id); salvar(); renderPagina(true); },
    'pl-esb': b => imagemPara(PC.p.preliminar, 'esbocoRestricoes', b, 'Restrições em escala'),
    'pl-esb-desenho': b => { b.dataset.desenho = '1'; return imagemPara(PC.p.preliminar, 'esbocoRestricoes', b, 'Restrições em escala'); },
    'pl-esb-del': () => apagarImagem(PC.p.preliminar, 'esbocoRestricoes'),
    'pl-pt-img': b => imagemPara(acharPt(b.dataset.id), 'imagem', b, acharPt(b.dataset.id).nome),
    'pl-pt-img-desenho': b => { b.dataset.desenho = '1'; return imagemPara(acharPt(b.dataset.id), 'imagem', b, acharPt(b.dataset.id).nome); },
    'pl-pt-img-del': b => apagarImagem(acharPt(b.dataset.id), 'imagem'),
    'pl-pt-del': b => { const x = acharPt(b.dataset.id); if (x && x.nome && !confirm(`Excluir "${x.nome}"?`)) return; PC.p.preliminar.portadores = PC.p.preliminar.portadores.filter(y => y.id !== b.dataset.id); salvar(); renderPagina(true); },
    'pl-refazer-portadores': () => { const p = PC.p; p.preliminar.portadores = p.preliminar.portadores.filter(x => x.papel === 'auxiliar'); const f = preencherPreliminar(p); salvar(); renderPagina(true); avisar(f.join('; ') || 'Nada a criar.'); },
    'pl-lt-add': () => { const L = PC.p.preliminar.leiautes; L.push({ id: uid('lt'), nome: `Leiaute ${String.fromCharCode(65 + L.length)}`, arranjo: ARRANJOS[L.length % ARRANJOS.length], dimensoes: '', massa: '', imagem: null, obs: '', notas: {}, custo: null }); salvar(); renderPagina(true); },
    'pl-lt-del': b => { const pl = PC.p.preliminar, l = acharLt(b.dataset.id); if (!confirm(`Excluir "${l.nome}"?`)) return; pl.leiautes = pl.leiautes.filter(x => x.id !== l.id); if (pl.leiauteEscolhido === l.id) pl.leiauteEscolhido = null; salvar(); renderPagina(true); },
    'pl-lt-img': b => imagemPara(acharLt(b.dataset.id), 'imagem', b, acharLt(b.dataset.id).nome),
    'pl-lt-img-desenho': b => { b.dataset.desenho = '1'; return imagemPara(acharLt(b.dataset.id), 'imagem', b, `Leiaute em escala: ${acharLt(b.dataset.id).nome}`); },
    'pl-lt-img-del': b => apagarImagem(acharLt(b.dataset.id), 'imagem'),
    'pl-lt-escolher': b => { PC.p.preliminar.leiauteEscolhido = b.dataset.id; salvar(); renderPagina(true); avisar('Leiaute escolhido. Siga para as funções auxiliares e diretrizes.'); },
    'pl-lt-notas': () => {
        const p = PC.p, v = concepcaoEscolhida(p), base = (p.selecao.final.notas || {})[v ? v.id : ''] || {};
        let n = 0;
        p.preliminar.leiautes.forEach(l => especsUsadas(p).filter(e => !e.ehCusto).forEach(e => { if (!l.notas[e.id] && base[e.id]) { l.notas[e.id] = base[e.id]; n++; } }));
        salvar(); renderPagina(true); avisar(n ? `${n} nota(s) copiada(s) da avaliação final da concepção. Ajuste o que mudou em cada leiaute.` : 'Sem notas para copiar: faça a avaliação final na Seleção ou dê as notas aqui.');
    },
    'pl-aux-sug': b => {
        const c = typeof acharComponente === 'function' ? acharComponente(b.dataset.solucao) : null;
        PC.p.preliminar.portadores.push({ id: uid('pt'), funcId: '', principioId: '', nome: b.dataset.solucao, papel: 'auxiliar', funcaoAux: b.dataset.funcao, parametro: c ? c.especificacao : '', material: '', processo: '', origem: 'comprado', fornecedor: c ? c.fornecedor : '', qtd: 1, custo: c ? c.preco : null, imagem: null });
        salvar(); renderPagina(true);
    },
    'pl-aux-add': () => { PC.p.preliminar.portadores.push({ id: uid('pt'), funcId: '', principioId: '', nome: '', papel: 'auxiliar', funcaoAux: '', parametro: '', material: '', processo: '', origem: 'comprado', fornecedor: '', qtd: 1, custo: null, imagem: null }); salvar(); renderPagina(true); },
    'pl-peca-add': () => { PC.p.preliminar.portadores.push({ id: uid('pt'), funcId: '', principioId: '', nome: '', papel: 'demais', parametro: '', material: '', processo: '', origem: 'fabricado', fornecedor: '', qtd: 1, custo: null, imagem: null }); salvar(); renderPagina(true); },
    'pl-adeq-confirmar': b => {
        const a = PC.p.preliminar.adequacao[b.dataset.id];
        if (!a) return;
        a.estado = b.dataset.r; if (a.estado === 'ok') a.motivo = ''; else if (a.motivo === MOTIVO_CONFIRMAR) a.motivo = '';
        salvar(); renderPagina(true);
    },
    'pl-proposito': b => { const pr = PC.p.preliminar.prototipo, k = b.dataset.k; pr.proposito = pr.proposito.includes(k) ? pr.proposito.filter(x => x !== k) : pr.proposito.concat(k); salvar(); renderPagina(true); },
    'pl-ensaio-dosador': () => {
        const pr = PC.p.preliminar.prototipo, campos = ['norma', 'variaveis', 'respostas', 'analise'];
        if (campos.some(c => pr[c] && pr[c] !== MODELO_ENSAIO_DOSADOR[c]) && !confirm('Substituir norma, variáveis, respostas e análise pelo modelo de ensaio de dosador?')) return;
        campos.forEach(c => { pr[c] = MODELO_ENSAIO_DOSADOR[c]; }); salvar(); renderPagina(true);
    }
});

/** Ao escolher uma peça do banco, completa especificação, fornecedor e preço vazios. Ao digitar o valor obtido, calcula ok/x. */
document.addEventListener('change', e => {
    const el = e.target;
    if (!el.dataset || !el.dataset.acaoMudar) return;
    const p = PC.p;
    if (el.dataset.acaoMudar === 'pl-comp') {
        const x = acharPt(el.dataset.id), c = typeof acharComponente === 'function' ? acharComponente(el.value) : null;
        if (!x || !c) return;
        if (!x.parametro) x.parametro = c.especificacao;
        if (!x.fornecedor) x.fornecedor = c.fornecedor;
        if ((x.custo === null || x.custo === '') && c.preco !== null) x.custo = c.preco;
        if (c.tipo === 'componente') x.origem = 'comprado';
        salvar(); renderPagina(true);
    } else if (el.dataset.acaoMudar === 'pl-adeq-valor') {
        const e2 = p.especificacoes.find(s => s.id === el.dataset.id), a = p.preliminar.adequacao[el.dataset.id] || (p.preliminar.adequacao[el.dataset.id] = {});
        a.valor = el.value;
        // valor novo precisa de confirmação: volta para "?" até a equipe confirmar
        if (a.estado !== '?' || !a.motivo) { a.estado = '?'; a.motivo = MOTIVO_CONFIRMAR; }
        salvar(); renderPagina(true);
    }
});

// ==== js/fechamento.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * FIM DO PROJETO PRELIMINAR: LEIAUTE DEFINITIVO E RELATÓRIO
 * Reis (2003): 3.3.1 otimizar e completar (eliminar os pontos fracos achados no caminho, aproveitar o que era bom nos
 * leiautes descartados) e 3.3.3 lista de partes preliminar e documentos para produção → leiaute definitivo.
 * Spagnolo (2011): etapas 10 (análise e discussão dos resultados) e 11 (relatórios, artigos e patentes).
 * Sigales (2025): lista de peças definitiva, documentos de montagem, uso e segurança; trabalhos futuros; instrumentos
 * criados no projeto também podem ser patenteados (o sensor de pressão da tese foi depositado).
 */

'use strict';

ETAPAS_PRELIM.push(['p-fechamento', 'P7', 'Leiaute definitivo e relatório']);

const DOCUMENTOS = [
    ['lista', 'Lista de partes (peças, quantidades, materiais, fornecedores)', p => p.preliminar.portadores.length > 0 && p.preliminar.portadores.every(x => x.nome && (x.origem === 'comprado' || x.material))],
    ['conjunto', 'Desenhos de conjunto e das peças principais (CAD), com as versões', null],
    ['montagem', 'Instruções de montagem', null],
    ['uso', 'Manual de uso e de segurança', null],
    ['manutencao', 'Plano de manutenção (peças de desgaste, intervalos)', null],
    ['testes', 'Registro dos testes e ensaios (resultados, fotos, datas)', p => p.preliminar.prototipo.ciclo.length > 0 && p.preliminar.prototipo.ciclo.every(c => c.situacao === 'feito')]
];
const DECISOES_PATENTE = { depositar: 'Depositar antes de publicar', sigilo: 'Manter em sigilo (segredo industrial)', publicar: 'Sem novidade patenteável: publicar', avaliar: 'Avaliar com o NIT da instituição' };

/** Pontos fracos achados no caminho (3.3.1), montados sozinhos a partir das etapas anteriores. */
function pontosFracosPreliminar(p) {
    const pl = p.preliminar, out = [], t = tercosEspec(p);
    const add = (chave, origem, texto, acao = '') => out.push({ chave, origem, texto, acao });
    const lt = pl.leiautes.find(l => l.id === pl.leiauteEscolhido);
    if (lt) especsUsadas(p).filter(e => t[e.id] === 'superior' && +lt.notas[e.id] >= 1 && +lt.notas[e.id] <= 2).forEach(e => add('lt-' + e.id, 'Leiaute', `Nota ${lt.notas[e.id]} em "${e.descricao}" (terço superior)`));
    diretrizesDoTipo(p).forEach(([k, n]) => { const d = pl.diretrizes[k] || {}; if (d.r === 'nao') add('dir-' + k, 'Diretriz', n, d.acao); });
    VERIFICACAO.forEach(([k, n]) => { const d = pl.verificacao[k] || {}; if (d.r === 'nao') add('ver-' + k, 'Verificação', n, d.acao); });
    (p.fmea || []).filter(l => fmeaCritico(l)).forEach(l => add('fm-' + l.id, 'FMEA', `${l.modo} (RPN ${rpn(l)})`, l.acao));
    especsUsadas(p).forEach(e => { const a = pl.adequacao[e.id] || {}; if (a.estado === 'x') add('ad-' + e.id, 'Especificação', `Não atende: ${e.descricao}${e.meta ? ' (meta ' + e.meta + ')' : ''}`, a.motivo); });
    pl.prototipo.ciclo.filter(c => c.situacao === 'reprovou').forEach(c => add('cy-' + c.id, 'Teste', `${c.etapa} reprovou${c.notas ? ': ' + c.notas : ''}`));
    return out;
}

/** Pré-preenche o fechamento a partir do que já foi feito. Nunca apaga. */
function preencherFechamento(p) {
    const pl = p.preliminar, f = pl.fechamento, lt = pl.leiautes.find(l => l.id === pl.leiauteEscolhido), feitos = [];
    if (lt) {
        const d = f.definitivo;
        if (!d.dimensoes && lt.dimensoes) d.dimensoes = lt.dimensoes;
        if (!d.massa && lt.massa) d.massa = lt.massa;
        if (!d.imagem && lt.imagem) d.imagem = lt.imagem;
        if (!d.descricao) {
            d.descricao = `${lt.nome}${lt.arranjo ? ' — arranjo: ' + lt.arranjo.toLowerCase() : ''}. ` +
                pl.portadores.filter(x => x.papel !== 'auxiliar').map(x => `${x.nome}${x.parametro ? ' (' + x.parametro + ')' : ''}`).join('; ') + '.' + (lt.obs ? ' ' + lt.obs : '');
            feitos.push('descrição do leiaute definitivo a partir do leiaute escolhido');
        }
    }
    if (!f.incorporar) {
        const desc = pl.leiautes.filter(l => l.id !== pl.leiauteEscolhido && (l.obs || l.arranjo));
        if (desc.length) f.incorporar = desc.map(l => `${l.nome}: ${[l.arranjo, l.obs].filter(Boolean).join(' — ')}`).join('\n');
    }
    DOCUMENTOS.forEach(([k, , auto]) => { if (auto && f.documentos[k] === undefined && auto(p)) f.documentos[k] = true; });
    return feitos;
}

function rascunhoAnalise(p) {
    const pl = p.preliminar, esp = especsUsadas(p), t = tercosEspec(p);
    const cont = { ok: 0, x: 0, '?': 0 };
    esp.forEach(e => { cont[(pl.adequacao[e.id] || {}).estado || '?']++; });
    const sup = esp.filter(e => t[e.id] === 'superior');
    const supOk = sup.filter(e => (pl.adequacao[e.id] || {}).estado === 'ok');
    const lt = pl.leiautes.find(l => l.id === pl.leiauteEscolhido);
    const ciclo = pl.prototipo.ciclo, feitos = ciclo.filter(c => c.situacao === 'feito').length;
    const meta = esp.find(e => e.ehCusto);
    return [
        `O leiaute escolhido foi "${lt ? lt.nome : '—'}"${lt && lt.arranjo ? ' (' + lt.arranjo.toLowerCase() + ')' : ''}, entre ${pl.leiautes.length} leiaute(s) avaliado(s) por critérios técnicos e econômicos.`,
        `Das ${esp.length} especificações, ${cont.ok} foram atendidas, ${cont.x} não foram atendidas e ${cont['?']} ainda não foram avaliadas ou confirmadas; no terço superior de importância, ${supOk.length} de ${sup.length} estão atendidas.`,
        `O protótipo cumpriu ${feitos} de ${ciclo.length} passos do ciclo de construção e testes; custo do protótipo: ${reais(custoPrototipo(p).total)}.`,
        `A lista de partes soma ${reais(custoLista(p))}${meta ? ` para a meta de ${meta.meta}` : ''}.`,
        pontosFracosPreliminar(p).filter(x => !(pl.fechamento.pontos[x.chave] || {}).resolvido).length ? `Ainda há ${pontosFracosPreliminar(p).filter(x => !(pl.fechamento.pontos[x.chave] || {}).resolvido).length} ponto(s) fraco(s) em aberto (ver trabalhos futuros).` : 'Os pontos fracos identificados foram tratados.'
    ].join(' ');
}
function rascunhoTrabalhosFuturos(p) {
    const pl = p.preliminar, linhas = [];
    especsUsadas(p).forEach(e => { const a = pl.adequacao[e.id] || {}; if (a.estado !== 'ok') linhas.push(`- ${a.estado === 'x' ? 'Resolver' : 'Verificar'} "${e.descricao}"${e.meta ? ' (meta ' + e.meta + ')' : ''}${a.motivo ? ': ' + a.motivo.toLowerCase() : ''}.`); });
    pontosFracosPreliminar(p).filter(x => !(pl.fechamento.pontos[x.chave] || {}).resolvido && x.origem !== 'Especificação').forEach(x => linhas.push(`- ${x.origem}: ${x.texto}${x.acao ? ' → ' + x.acao : ''}.`));
    return linhas.join('\n');
}

function pendenciasFechamento(p) {
    const out = [], add = (nivel, texto) => out.push({ nivel, texto, etapa: 'p-fechamento' });
    if (!p.preliminar.iniciado) return out;
    const f = p.preliminar.fechamento;
    const abertos = pontosFracosPreliminar(p).filter(x => !(f.pontos[x.chave] || {}).resolvido);
    if (abertos.length) add('media', `${abertos.length} ponto(s) fraco(s) sem marcar como resolvido (3.3.1).`);
    if (!f.definitivo.descricao || (!f.definitivo.dimensoes && !f.definitivo.imagem)) add('alta', 'Descreva o leiaute definitivo (descrição, dimensões e imagem).');
    const docs = DOCUMENTOS.filter(([k]) => !f.documentos[k]);
    if (docs.length) add('media', `Documentos para a produção ainda não prontos: ${docs.length} de ${DOCUMENTOS.length}.`);
    if (!f.analise.trim()) add('media', 'Escreva a análise e discussão dos resultados (há um rascunho automático).');
    if (!f.patente.busca) add('info', 'Faça a busca de anterioridade antes de publicar (links na página).');
    if (f.patente.busca && !f.patente.decisao) add('media', 'Registre a decisão sobre patente antes de publicar.');
    return out;
}

/** Seções do fechamento no relatório do preliminar. */
function secoesFechamento(p, img) {
    const pl = p.preliminar;
    if (!pl || !pl.iniciado) return [];
    const f = pl.fechamento, pf = pontosFracosPreliminar(p);
    return [
        ['Otimização e pontos fracos', pf.length ? `<table><thead><tr><th>Origem</th><th>Ponto fraco</th><th>Ação</th><th>Situação</th></tr></thead><tbody>${pf.map(x => { const r = f.pontos[x.chave] || {}; return `<tr><td>${esc(x.origem)}</td><td>${esc(x.texto)}</td><td>${esc(r.acao || x.acao || '')}</td><td>${r.resolvido ? '<span class="ok">resolvido</span>' : '<span class="nok">em aberto</span>'}</td></tr>`; }).join('')}</tbody></table>` : '<p>Nenhum ponto fraco registrado.</p>'
            + (f.incorporar ? `<p><b>Aproveitado dos leiautes descartados:</b> ${esc(f.incorporar).replace(/\n/g, '<br>')}</p>` : '')],
        ['Leiaute definitivo', `<p>${esc(f.definitivo.descricao || '—')}</p><p><b>Dimensões gerais:</b> ${esc(f.definitivo.dimensoes || '—')} · <b>Massa:</b> ${esc(f.definitivo.massa || '—')}</p>
            ${f.definitivo.imagem && img ? `<figure>${img(f.definitivo.imagem, 'Leiaute definitivo')}<figcaption>Leiaute definitivo</figcaption></figure>` : ''}
            <h3>Documentos para a produção</h3><ul>${DOCUMENTOS.map(([k, n]) => `<li>${f.documentos[k] ? '✓' : '☐'} ${esc(n)}</li>`).join('')}</ul>`],
        ['Análise e discussão dos resultados', `<p>${esc(f.analise || '—').replace(/\n/g, '<br>')}</p>`],
        ['Trabalhos futuros', f.trabalhosFuturos ? `<p>${esc(f.trabalhosFuturos).replace(/\n/g, '<br>')}</p>` : '<p>—</p>'],
        ['Propriedade intelectual', `<p>Busca de anterioridade: ${f.patente.busca ? 'feita' : 'não feita'}. ${f.patente.novidade ? 'Possível novidade: ' + esc(f.patente.novidade) + '. ' : ''}Decisão: ${esc(DECISOES_PATENTE[f.patente.decisao] || '—')}. ${esc(f.patente.obs || '')}</p>`]
    ];
}

PAGINAS['p-fechamento'] = {
    titulo: 'Leiaute definitivo e relatório',
    sub: 'Último passo do preliminar: eliminar os pontos fracos, fechar o leiaute definitivo e os documentos (Reis, 2003, tarefas 3.3.1 e 3.3.3), analisar os resultados, decidir sobre patente e gerar o relatório do projeto preliminar (Spagnolo, 2011, etapas 10 e 11).',
    render(p) {
        if (!concepcaoEscolhida(p)) return htmlSemConcepcao();
        garantirPreliminar(p);
        const feitos = preencherFechamento(p);
        if (feitos.length) salvar();
        const pl = p.preliminar, f = pl.fechamento, pf = pontosFracosPreliminar(p), v = concepcaoEscolhida(p), est = estDoP(p);
        const lt = pl.leiautes.find(l => l.id === pl.leiauteEscolhido);
        const env = [pl.envelope.c, pl.envelope.l, pl.envelope.a].map(numeroDe);
        const dims = (typeof envelopeDe === 'function' ? envelopeDe(f.definitivo.dimensoes) : null);
        const cabe = dims && env.every(x => x !== null) ? ['c', 'l', 'a'].every((k, i) => +dims[k] <= env[i]) : null;
        const pend = pendenciasFechamento(p);
        const principios = est && v ? funcoesFolha(est).map(fn => acharPrincipio(p, v.escolhas[fn.id])).filter(Boolean) : [];
        return `${pend.length ? `<ul class="pendencias pendencias-pagina">${pend.map(x => `<li class="pend-${x.nivel}"><span class="pend-sinal">${x.nivel === 'alta' ? '!' : x.nivel === 'media' ? '•' : 'i'}</span><span>${esc(x.texto)}</span></li>`).join('')}</ul>` : '<p class="etapa-selo-ok pendencias-pagina">✓ Nada pendente: gere o relatório.</p>'}
        <section class="card">
            <h2>1. Otimizar: eliminar os pontos fracos (3.3.1)</h2>
            <p class="nota">Juntados sozinhos das etapas anteriores (leiaute, diretrizes, verificação, FMEA, especificações e testes). Marque o que foi resolvido; se algo exigir mudar o leiaute, volte à etapa e repita (execução recursiva).</p>
            ${pf.length ? `<div class="tabela-rolagem"><table class="tabela tabela-check"><thead><tr><th>Origem</th><th>Ponto fraco</th><th>Ação</th><th>Resolvido?</th></tr></thead><tbody>
                ${pf.map(x => { const r = f.pontos[x.chave] || {}; return `<tr class="${r.resolvido ? '' : 'linha-alerta'}"><td><b>${esc(x.origem)}</b></td><td>${esc(x.texto)}</td>
                <td><input type="text" data-campo="preliminar.fechamento.pontos.${x.chave}.acao" value="${escAttr(r.acao || x.acao || '')}" maxlength="400" aria-label="Ação"></td>
                <td class="col-centro"><input type="checkbox" data-campo="preliminar.fechamento.pontos.${x.chave}.resolvido" data-rerender ${r.resolvido ? 'checked' : ''} aria-label="Resolvido"></td></tr>`; }).join('')}</tbody></table></div>` : vazio('Nenhum ponto fraco encontrado nas etapas anteriores.')}
            <label class="campo-participantes">Bons pontos dos leiautes descartados para aproveitar <textarea rows="2" data-campo="preliminar.fechamento.incorporar" maxlength="1500">${esc(f.incorporar)}</textarea></label>
        </section>
        <section class="card">
            <h2>2. Leiaute definitivo (3.3.3)</h2>
            <p class="nota">Vem do leiaute escolhido${lt ? ` (<b>${esc(lt.nome)}</b>)` : ''}; atualize com o que mudou nos testes e na otimização.</p>
            <div class="grade-campos">
                <label class="largo">Descrição <textarea rows="3" data-campo="preliminar.fechamento.definitivo.descricao" maxlength="3000">${esc(f.definitivo.descricao)}</textarea></label>
                <label>Dimensões gerais <input type="text" data-campo="preliminar.fechamento.definitivo.dimensoes" data-rerender value="${escAttr(f.definitivo.dimensoes)}" maxlength="80" placeholder="C × L × A (mm)"></label>
                <label>Massa <input type="text" data-campo="preliminar.fechamento.definitivo.massa" value="${escAttr(f.definitivo.massa)}" maxlength="40"></label>
            </div>
            ${cabe === null ? '' : `<p class="${cabe ? 'ok' : 'nok'}">${cabe ? '✓ Cabe no espaço disponível' : '✗ Passa do espaço disponível'} (${esc(env.join(' × '))} mm).</p>`}
            <div class="evolucao-esboco">${f.definitivo.imagem ? `${imgTag(f.definitivo.imagem, 'Leiaute definitivo')}<button type="button" class="btn-icone perigo" data-acao="fe-img-del" aria-label="Remover">✕</button>`
                : `<div class="foto-vazia"><button type="button" class="so-toque" data-acao="fe-img" data-cam="1">📷<span>Tirar foto</span></button><button type="button" data-acao="fe-img">🖼<span>Imagem do CAD</span></button><button type="button" data-acao="fe-img-desenho">✏<span>Esboço</span></button></div>`}</div>
            <h3>Documentos para a produção</h3>
            <ul class="lista-docs">${DOCUMENTOS.map(([k, n, auto]) => `<li><label><input type="checkbox" data-campo="preliminar.fechamento.documentos.${k}" data-rerender ${f.documentos[k] ? 'checked' : ''}> ${esc(n)}</label>${auto ? ' <small>(marcado sozinho quando completo)</small>' : ''}</li>`).join('')}</ul>
        </section>
        <section class="card">
            <div class="card-topo"><h2>3. Análise e discussão dos resultados</h2><button type="button" class="btn btn-secondary btn-sm" data-acao="fe-rascunho" data-campo-alvo="analise">${f.analise ? 'Refazer o rascunho' : 'Rascunhar a partir dos dados'}</button></div>
            <textarea rows="5" data-campo="preliminar.fechamento.analise" maxlength="6000" aria-label="Análise e discussão">${esc(f.analise)}</textarea>
            <div class="card-topo"><h3>Trabalhos futuros</h3><button type="button" class="btn btn-secondary btn-sm" data-acao="fe-rascunho" data-campo-alvo="trabalhosFuturos">${f.trabalhosFuturos ? 'Refazer a lista' : 'Listar o que ficou em aberto'}</button></div>
            <textarea rows="4" data-campo="preliminar.fechamento.trabalhosFuturos" maxlength="6000" aria-label="Trabalhos futuros">${esc(f.trabalhosFuturos)}</textarea>
        </section>
        <section class="card">
            <h2>4. Patente antes de publicar</h2>
            <p class="nota">Publicar (artigo, apresentação, feira) antes de depositar tira a novidade. Busque anterioridade nos princípios escolhidos e também nos instrumentos e dispositivos criados para os testes.</p>
            ${principios.length && typeof htmlLinksPatentes === 'function' ? `<details><summary>Buscas prontas por princípio (${principios.length})</summary>${principios.map(x => `<div><b>${esc(x.nome)}</b>${htmlLinksPatentes(x.nome, '')}</div>`).join('')}</details>` : ''}
            <div class="grade-campos">
                <label class="largo"><span><input type="checkbox" data-campo="preliminar.fechamento.patente.busca" data-rerender ${f.patente.busca ? 'checked' : ''}> Busca de anterioridade feita</span></label>
                <label class="largo">O que pode ser novo (produto, mecanismo, instrumento de teste…) <input type="text" data-campo="preliminar.fechamento.patente.novidade" value="${escAttr(f.patente.novidade)}" maxlength="400"></label>
                <label>Decisão <select data-campo="preliminar.fechamento.patente.decisao" data-rerender><option value="">—</option>${Object.entries(DECISOES_PATENTE).map(([k, t]) => `<option value="${k}" ${f.patente.decisao === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
                <label>Observações <input type="text" data-campo="preliminar.fechamento.patente.obs" value="${escAttr(f.patente.obs)}" maxlength="400"></label>
            </div>
        </section>
        <section class="card relatorio-acoes">
            <h2>5. Relatório do projeto preliminar</h2>
            <p class="nota">Reúne todas as etapas P1 a P7 com os dados, as tabelas e as imagens. Também vai no ZIP (relatorio-preliminar.html) e no salvamento na nuvem.</p>
            <div class="botoes">
                <button type="button" class="btn btn-primary" data-acao="relp-imprimir">🖨 Imprimir / Salvar PDF</button>
                <button type="button" class="btn btn-secondary" data-acao="relp-html">⬇ Baixar o relatório (HTML)</button>
                <button type="button" class="btn btn-secondary" data-acao="relp-ver">${App.verRelPrelim ? 'Esconder a prévia' : 'Ver a prévia aqui'}</button>
            </div>
        </section>
        ${App.verRelPrelim ? `<div id="relatorio-previa" class="relatorio-previa"><style>${RELATORIO_CSS}</style>${corpoRelatorio(p, { dataImg: true, tipo: 'preliminar' })}</div>` : ''}`;
    }
};

// ---------------------------------------------------------------- status, pendências e ações

const statusPreliminarBase = statusPreliminar;
statusPreliminar = function (p) {
    const out = statusPreliminarBase(p), f = p.preliminar.fechamento;
    if (!concepcaoEscolhida(p)) { out['p-fechamento'] = { estado: 'vazio', resumo: 'escolha a concepção antes' }; return out; }
    const docs = DOCUMENTOS.filter(([k]) => f.documentos[k]).length;
    const feito = !!f.definitivo.descricao && docs === DOCUMENTOS.length && !!f.analise.trim();
    out['p-fechamento'] = { estado: feito ? 'feito' : (f.definitivo.descricao || docs || f.analise) ? 'andamento' : 'vazio', resumo: `documentos ${docs}/${DOCUMENTOS.length}${f.analise ? ' · análise escrita' : ''}` };
    return out;
};
const pendenciasPreliminarBase = pendenciasPreliminar;
pendenciasPreliminar = function (p) { return pendenciasPreliminarBase(p).concat(concepcaoEscolhida(p) ? pendenciasFechamento(p) : []); };

async function documentoRelPrelimComImagens(p) {
    const mapa = {};
    for (const id of imagensUsadas(p)) {
        const r = await Imagens.ler(id);
        if (r && r.blob) mapa[id] = await new Promise(ok => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(r.blob); });
    }
    const rec = await carregarRecursos(), urls = {};
    for (const [n, b] of Object.entries(rec)) urls[n] = await blobParaDataUrl(b);
    return documentoRelatorio(p, id => mapa[id] || '', n => urls[n] || '', 'preliminar');
}

Object.assign(ACOES, {
    'fe-rascunho': b => {
        const f = PC.p.preliminar.fechamento, alvo = b.dataset.campoAlvo;
        if (f[alvo] && !confirm('Substituir o texto atual pelo rascunho?')) return;
        f[alvo] = alvo === 'analise' ? rascunhoAnalise(PC.p) : rascunhoTrabalhosFuturos(PC.p);
        salvar(); renderPagina(true); avisar('Rascunho pronto: revise e complete com a sua análise.');
    },
    'fe-img': b => imagemPara(PC.p.preliminar.fechamento.definitivo, 'imagem', b, 'Leiaute definitivo'),
    'fe-img-desenho': b => { b.dataset.desenho = '1'; return imagemPara(PC.p.preliminar.fechamento.definitivo, 'imagem', b, 'Leiaute definitivo'); },
    'fe-img-del': () => apagarImagem(PC.p.preliminar.fechamento.definitivo, 'imagem'),
    'relp-ver': () => { App.verRelPrelim = !App.verRelPrelim; renderPagina(true); },
    'relp-imprimir': async () => {
        if (!App.verRelPrelim) { App.verRelPrelim = true; renderPagina(true); }
        await hidratarImagens($('#relatorio-previa'));
        document.body.classList.add('imprimindo-rel');
        window.print();
        setTimeout(() => document.body.classList.remove('imprimindo-rel'), 500);
    },
    'relp-html': async () => {
        const p = PC.p;
        baixarArquivo(new Blob([await documentoRelPrelimComImagens(p)], { type: 'text/html' }), nomeSeguro(p.projeto.nome || 'projeto') + '-relatorio-preliminar.html');
    }
});

// ==== js/historico.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * HISTÓRICO DE GANHO DE CONHECIMENTO DO PROJETO PRELIMINAR
 * Reis (2003, cap. 7) registra o ganho de conhecimento ao longo das fases; Sigales (2021, 2025) executa as tarefas de
 * forma recursiva, e cada volta muda alguma coisa. Aqui, toda mudança feita no preliminar (P1–P6) vira uma linha do
 * histórico, sozinha; na última página (P7) a equipe escreve o que foi melhorado ou aprendido com cada mudança.
 * Mudanças seguidas no mesmo campo, sem anotação, viram uma linha só (não enche o histórico enquanto se digita).
 */

'use strict';

const HIST = { p: null, base: null, juntarMin: 30 };
const TIPOS_GANHO = { melhoria: 'Melhoria', correcao: 'Correção de erro', aprendizado: 'Aprendizado', decisao: 'Decisão' };
const NOMES_CAMPO = {
    nome: 'nome', papel: 'papel', parametro: 'parâmetro característico', material: 'material', processo: 'processo', origem: 'origem',
    fornecedor: 'fornecedor', qtd: 'quantidade', custo: 'custo', imagem: 'imagem', funcaoAux: 'função auxiliar', texto: 'texto', medida: 'medida',
    arranjo: 'arranjo', dimensoes: 'dimensões', massa: 'massa', obs: 'observações', r: 'resposta', acao: 'ação', valor: 'valor obtido',
    estado: 'resultado', motivo: 'motivo', etapa: 'etapa', data: 'data', situacao: 'situação', notas: 'notas', c: 'comprimento', l: 'largura', a: 'altura',
    variaveis: 'variáveis do teste', norma: 'norma ou método', respostas: 'respostas medidas', analise: 'análise', aproximacao: 'tipo (físico/analítico)',
    abrangencia: 'abrangência', proposito: 'propósito', inicio: 'data de início', teste: 'data do teste', decisao: 'data da decisão',
    potenciaW: 'potência', horas: 'horas de uso', tarifa: 'tarifa', kg: 'material (kg)', precoKg: 'preço do material', outros: 'outros custos'
};
const LISTAS_HIST = ['interfaces', 'portadores', 'leiautes'];

/** Retrato do preliminar: { caminho: valor } das folhas, sem o fechamento, o histórico e a IA. */
function retratoPreliminar(pl) {
    const out = {};
    const vai = (v, cam) => {
        if (cam === 'prototipo.rodadas' || cam === 'prototipo.diagnosticos' || cam === 'calculos' || cam === 'comparacao' || cam === 'eficiencia') return; // registros de teste e cálculo já são o próprio registro
        if (v === null || v === undefined || typeof v !== 'object') { out[cam] = v === undefined ? null : v; return; }
        if (Array.isArray(v)) {
            if (v.length && typeof v[0] === 'object' && v[0] && v[0].id) v.forEach(x => vai(x, `${cam}#${x.id}`));
            else if (v.length || /proposito$/.test(cam)) out[cam] = JSON.stringify(v); // lista de objetos vazia: nada
            return;
        }
        Object.entries(v).forEach(([k, x]) => { if (k !== 'id') vai(x, cam ? `${cam}.${k}` : k); });
    };
    Object.entries(pl).forEach(([k, v]) => { if (!['fechamento', 'historico', 'ia', 'iniciado'].includes(k)) vai(v, k); });
    return out;
}

function textoValor(caminho, v, p) {
    if (v === null || v === undefined || v === '') return 'vazio';
    if (v === true) return 'sim'; if (v === false) return 'não';
    const ult = caminho.split('.').pop();
    if (ult === 'r') return RESPOSTAS_CHECK[v] || v;
    if (ult === 'papel') return PAPEIS[v] || v;
    if (ult === 'origem') return ORIGENS_PECA[v] || v;
    if (ult === 'situacao') return { feito: 'feito/aprovado', reprovou: 'reprovou' }[v] || 'a fazer';
    if (ult === 'imagem' || /esbocoRestricoes$/.test(caminho)) return 'imagem';
    if (caminho === 'leiauteEscolhido') { const l = p.preliminar.leiautes.find(x => x.id === v); return l ? l.nome : 'leiaute excluído'; }
    if (ult === 'proposito') { try { return JSON.parse(v).map(k => PROPOSITOS[k] || k).join(', ') || 'vazio'; } catch (e) { return String(v); } }
    const t = String(v);
    return t.length > 90 ? t.slice(0, 87) + '…' : t;
}

/** Rótulo legível, etapa e item de um caminho. */
function descreverCaminho(caminho, p) {
    const pl = p.preliminar, seg = caminho.split('.'), esp = id => (p.especificacoes.find(e => e.id === id) || {}).descricao || 'especificação';
    const campo = k => NOMES_CAMPO[k] || k;
    const [lista, id] = seg[0].split('#');
    if (id) {
        if (lista === 'portadores') {
            const x = pl.portadores.find(y => y.id === id) || {};
            const et = x.papel === 'auxiliar' ? 'p-detalhes' : ['material', 'processo', 'fornecedor', 'custo', 'qtd', 'origem'].includes(seg[1]) ? 'p-verificacoes' : 'p-leiautes';
            return { etapa: et, item: id, rotulo: `Peça "${x.nome || 'sem nome'}": ${campo(seg[1])}` };
        }
        if (lista === 'leiautes') {
            const l = pl.leiautes.find(y => y.id === id) || {};
            return { etapa: 'p-leiautes', item: id, rotulo: seg[1] === 'notas' ? `Leiaute "${l.nome || ''}": nota em "${esp(seg[2])}"` : `Leiaute "${l.nome || ''}": ${campo(seg[1])}` };
        }
        if (lista === 'interfaces') { const i = pl.interfaces.find(y => y.id === id) || {}; return { etapa: 'p-requisitos', item: id, rotulo: `Interface "${i.texto || ''}": ${campo(seg[1])}` }; }
    }
    switch (seg[0]) {
        case 'determinantes': return { etapa: 'p-requisitos', rotulo: `Requisito determinante "${esp(seg[1])}"` };
        case 'envelope': return { etapa: 'p-requisitos', rotulo: `Espaço disponível: ${campo(seg[1])}` };
        case 'esbocoRestricoes': return { etapa: 'p-requisitos', rotulo: 'Desenho em escala das restrições' };
        case 'leiauteEscolhido': return { etapa: 'p-leiautes', rotulo: 'Leiaute escolhido' };
        case 'diretrizes': { const d = DIRETRIZES.find(x => x[0] === seg[1]); return { etapa: 'p-detalhes', rotulo: `Diretriz "${d ? d[1] : seg[1]}": ${campo(seg[2])}` }; }
        case 'verificacao': { const d = VERIFICACAO.find(x => x[0] === seg[1]); return { etapa: 'p-verificacoes', rotulo: `Verificação "${d ? d[1] : seg[1]}": ${campo(seg[2])}` }; }
        case 'adequacao': return { etapa: 'p-adequacao', rotulo: `Especificação "${esp(seg[1])}": ${campo(seg[2])}` };
        case 'prototipo': {
            const [l2, id2] = (seg[1] || '').split('#');
            if (l2 === 'ciclo') { const c = pl.prototipo.ciclo.find(y => y.id === id2) || {}; return { etapa: 'p-prototipo', item: id2, rotulo: `Ciclo do protótipo "${c.etapa || ''}": ${campo(seg[2])}` }; }
            return { etapa: 'p-prototipo', rotulo: `Protótipo: ${campo(seg[seg.length - 1])}` };
        }
        default: return { etapa: 'p-requisitos', rotulo: caminho };
    }
}

function nomeDoItem(lista, x) { return lista === 'portadores' ? `Peça "${x.nome || 'sem nome'}"` : lista === 'leiautes' ? `Leiaute "${x.nome || ''}"` : `Interface "${x.texto || ''}"`; }

/** Compara com o último retrato e acrescenta ao histórico o que mudou. Devolve quantas linhas mudaram. */
function registrarMudancasPreliminar(p) {
    const pl = p && p.preliminar;
    if (!pl || !pl.iniciado) { HIST.p = p; HIST.base = null; return 0; }
    const atual = retratoPreliminar(pl);
    if (HIST.p !== p || !HIST.base) { HIST.p = p; HIST.base = atual; return 0; } // projeto aberto agora: só tira o retrato
    const antes = HIST.base, agora = Date.now(), H = pl.historico;
    let n = 0;
    const recente = h => !h.aprendizado && !h.tipo && agora - Date.parse(h.em) < HIST.juntarMin * 60e3;
    // peças, leiautes e interfaces incluídos ou excluídos: uma linha por item
    const idsDe = (snap, lista) => new Set(Object.keys(snap).filter(k => k.startsWith(lista + '#')).map(k => k.split('.')[0].split('#')[1]));
    const tratados = new Set();
    LISTAS_HIST.forEach(lista => {
        const a = idsDe(antes, lista), d = idsDe(atual, lista);
        d.forEach(id => {
            if (a.has(id)) return;
            tratados.add(id);
            const x = pl[lista].find(y => y.id === id) || {};
            H.push({ id: uid('hk'), em: new Date().toISOString(), etapa: lista === 'leiautes' ? 'p-leiautes' : lista === 'interfaces' ? 'p-requisitos' : (x.papel === 'auxiliar' ? 'p-detalhes' : 'p-verificacoes'),
                caminho: `${lista}#${id}`, item: id, rotulo: `${nomeDoItem(lista, x)} incluído(a)`, antes: '', depois: 'incluído', tipo: '', aprendizado: '' });
            n++;
        });
        a.forEach(id => {
            if (d.has(id)) return;
            tratados.add(id);
            const inc = H.find(h => h.item === id && h.depois === 'incluído' && recente(h));
            if (inc) { H.splice(H.indexOf(inc), 1); n++; return; } // incluído e excluído sem anotação: some
            const nome = antes[`${lista}#${id}.nome`] || antes[`${lista}#${id}.texto`] || '';
            H.push({ id: uid('hk'), em: new Date().toISOString(), etapa: lista === 'leiautes' ? 'p-leiautes' : lista === 'interfaces' ? 'p-requisitos' : 'p-verificacoes',
                caminho: `${lista}#${id}`, item: id, rotulo: `${lista === 'portadores' ? 'Peça' : lista === 'leiautes' ? 'Leiaute' : 'Interface'} "${nome}" excluído(a)`, antes: 'existia', depois: 'excluído', tipo: '', aprendizado: '' });
            n++;
        });
    });
    // campos alterados
    new Set(Object.keys(antes).concat(Object.keys(atual))).forEach(cam => {
        const va = antes[cam] ?? null, vd = atual[cam] ?? null;
        if (va === vd || ((va === null || va === '' || va === false) && (vd === null || vd === '' || vd === false))) return;
        const idItem = (cam.split('.')[0].split('#')[1]) || '';
        if (idItem && tratados.has(idItem)) return;
        // campos de um item incluído há pouco e ainda sem anotação: atualizam a linha da inclusão
        const inc = idItem && H.find(h => h.item === idItem && h.depois === 'incluído' && recente(h));
        if (inc) { const lista = cam.split('#')[0], x = (pl[lista] || []).find(y => y.id === idItem); if (x) inc.rotulo = `${nomeDoItem(lista, x)} incluído(a)`; return; }
        const ult = [...H].reverse().find(h => h.caminho === cam);
        if (ult && recente(ult)) {
            ult.depois = textoValor(cam, vd, p); ult.em = new Date().toISOString();
            if (ult.depois === ult.antes) H.splice(H.indexOf(ult), 1);
            n++; return;
        }
        const d = descreverCaminho(cam, p);
        H.push({ id: uid('hk'), em: new Date().toISOString(), etapa: d.etapa, caminho: cam, item: d.item || '', rotulo: d.rotulo,
            antes: textoValor(cam, va, p), depois: textoValor(cam, vd, p), tipo: '', aprendizado: '' });
        n++;
    });
    if (H.length > 600) H.splice(0, H.length - 600);
    HIST.base = atual;
    return n;
}

// toda gravação passa por aqui: registra antes de salvar
const salvarComHistorico = PC.salvar;
PC.salvar = function (motivo = '') {
    try { registrarMudancasPreliminar(this.p); } catch (e) { console.error('histórico', e); }
    return salvarComHistorico.call(this, motivo);
};

// projeto aberto ou trocado: tira o retrato antes de mostrar (a primeira mudança também entra)
const renderPaginaSemHist = renderPagina;
renderPagina = function (...a) {
    if (HIST.p !== PC.p) { try { registrarMudancasPreliminar(PC.p); } catch (e) { /* segue */ } }
    return renderPaginaSemHist(...a);
};

// ---------------------------------------------------------------- tela (P7) e relatório

function nomeEtapaPrelim(id) { return (ETAPAS_PRELIM.find(e => e[0] === id) || [])[2] || ''; }
function numEtapaPrelim(id) { return (ETAPAS_PRELIM.find(e => e[0] === id) || [])[1] || ''; }

function htmlHistorico(p) {
    const H = p.preliminar.historico, so = App.histSoVazias;
    const lst = [...H].reverse().filter(h => !so || !h.aprendizado);
    const vazias = H.filter(h => !h.aprendizado).length;
    return `<section class="card" id="historico-ganho">
        <div class="card-topo"><h2>6. Histórico de ganho de conhecimento</h2>
            <span class="contador">${H.length} mudança(s) · ${vazias} sem anotação</span></div>
        <p class="nota">Cada mudança feita no preliminar entra aqui sozinha. Escreva <b>o que foi melhorado ou aprendido</b> e por quê — é o ganho de conhecimento do projeto (Reis, 2003, cap. 7), que vai para o relatório e serve aos próximos projetos.</p>
        ${H.length ? `<div class="botoes"><button type="button" class="btn btn-secondary btn-sm" data-acao="hist-filtro">${so ? 'Mostrar todas' : 'Mostrar só as sem anotação'}</button></div>
        <ol class="historico">${lst.map(h => `<li class="${h.aprendizado ? 'hist-ok' : 'hist-vazio'}">
            <div class="hist-topo"><span class="hist-etapa">${esc(numEtapaPrelim(h.etapa))}</span><b>${esc(h.rotulo)}</b><small>${new Date(h.em).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</small>
                <button type="button" class="btn-icone" data-acao="hist-del" data-id="${h.id}" title="Apagar esta linha" aria-label="Apagar">✕</button></div>
            ${h.antes || h.depois ? `<div class="hist-mudanca"><span class="hist-antes">${esc(h.antes || 'vazio')}</span> → <span class="hist-depois">${esc(h.depois || 'vazio')}</span></div>` : ''}
            <div class="hist-campos">
                <select data-campo="preliminar.historico#${h.id}.tipo" aria-label="Tipo"><option value="">tipo…</option>${Object.entries(TIPOS_GANHO).map(([k, t]) => `<option value="${k}" ${h.tipo === k ? 'selected' : ''}>${t}</option>`).join('')}</select>
                <textarea rows="2" data-campo="preliminar.historico#${h.id}.aprendizado" maxlength="1500" placeholder="O que melhorou ou o que aprendemos com esta mudança? Por quê?" aria-label="O que foi melhorado">${esc(h.aprendizado)}</textarea>
            </div></li>`).join('')}</ol>` : vazio('Ainda não houve mudanças no preliminar depois do pré-preenchimento. Cada alteração em P1–P6 aparece aqui.')}
    </section>`;
}

function secaoRelatorioHistorico(p) {
    const H = (p.preliminar.historico || []).filter(h => h.aprendizado || h.tipo);
    const total = (p.preliminar.historico || []).length;
    if (!total) return [];
    return [['Ganho de conhecimento', `<p>${total} mudança(s) registrada(s) no projeto preliminar; ${H.length} com o que foi melhorado ou aprendido.</p>
        ${H.length ? `<table><thead><tr><th>Quando</th><th>Etapa</th><th>Mudança</th><th>Tipo</th><th>O que foi melhorado / aprendido</th></tr></thead><tbody>
        ${H.map(h => `<tr><td>${esc(new Date(h.em).toLocaleDateString('pt-BR'))}</td><td>${esc(nomeEtapaPrelim(h.etapa))}</td><td>${esc(h.rotulo)}${h.antes || h.depois ? `<br><small>${esc(h.antes || 'vazio')} → ${esc(h.depois || 'vazio')}</small>` : ''}</td><td>${esc(TIPOS_GANHO[h.tipo] || '')}</td><td>${esc(h.aprendizado)}</td></tr>`).join('')}</tbody></table>` : ''}`]];
}

// a página P7 ganha o histórico antes do relatório; o relatório ganha a seção
const renderFechamentoBase = PAGINAS['p-fechamento'].render;
PAGINAS['p-fechamento'].render = function (p) {
    const html = renderFechamentoBase(p);
    if (!concepcaoEscolhida(p)) return html;
    const marca = '<section class="card relatorio-acoes">';
    return html.includes(marca) ? html.replace(marca, htmlHistorico(p) + marca) : html + htmlHistorico(p);
};
const secoesFechamentoBase = secoesFechamento;
secoesFechamento = function (p, img) { return secoesFechamentoBase(p, img).concat(secaoRelatorioHistorico(p)); };
const pendFechHist = pendenciasFechamento;
pendenciasFechamento = function (p) {
    const out = pendFechHist(p), n = (p.preliminar.historico || []).filter(h => !h.aprendizado).length;
    if (n) out.push({ nivel: 'media', texto: `${n} mudança(s) no histórico sem anotar o que foi melhorado ou aprendido.`, etapa: 'p-fechamento' });
    return out;
};

Object.assign(ACOES, {
    'hist-filtro': () => { App.histSoVazias = !App.histSoVazias; renderPagina(true); },
    'hist-del': b => {
        const H = PC.p.preliminar.historico, h = H.find(x => x.id === b.dataset.id);
        if (h && h.aprendizado && !confirm('Apagar esta linha e a anotação?')) return;
        PC.p.preliminar.historico = H.filter(x => x.id !== b.dataset.id); salvar(); renderPagina(true);
    }
});

// ==== js/rodadas.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * RODADAS DE TESTE — metodologia e resultados a cada rodada de modificações.
 * Sigales (2021, 2025): o preliminar é executado de forma recursiva; a tese registra o protótipo anterior e cada nova
 * verificação (ex.: "Verificação 1", "Verificação 2" da Tabela 10) com o mesmo procedimento e as medidas de cada uma.
 * Cada rodada guarda: o que foi modificado desde a anterior (trazido do histórico), a metodologia usada (copiada da
 * rodada anterior para só mudar o que mudou), os resultados por especificação e condição, e a conclusão.
 * Os valores podem ir para a adequação às especificações, onde ficam "?" até a equipe confirmar.
 */

'use strict';

const TIPOS_RODADA = { preliminar: 'Teste preliminar', ajuste: 'Teste após ajuste', definitivo: 'Teste definitivo', ensaio: 'Ensaio normatizado' };
const CONCLUSOES_RODADA = { aprovado: '✓ Aprovado — segue', ajustar: '↻ Ajustar e testar de novo', reprovado: '✗ Reprovado — rever o leiaute' };

function rodadasDe(p) { return p.preliminar.prototipo.rodadas; }

/** Nova rodada: copia a metodologia e as linhas de resultado da anterior (ou do plano geral) e traz as mudanças do histórico. */
function novaRodada(p) {
    const pr = p.preliminar.prototipo, R = pr.rodadas, ant = R[R.length - 1];
    const met = ant ? Object.assign({}, ant.metodologia) : { variaveis: pr.variaveis, norma: pr.norma, procedimento: '', amostras: '', respostas: pr.respostas, analise: pr.analise };
    let linhas;
    if (ant) linhas = ant.resultados.map(x => ({ id: uid('rs'), especId: x.especId, condicao: x.condicao, repeticoes: x.repeticoes, valor: '', obs: '' }));
    else {
        const t = tercosEspec(p), ordem = { superior: 0, medio: 1, inferior: 2 };
        linhas = especsUsadas(p).filter(e => (p.preliminar.adequacao[e.id] || {}).estado !== 'ok')
            .sort((a, b) => (ordem[t[a.id]] ?? 3) - (ordem[t[b.id]] ?? 3))
            .map(e => ({ id: uid('rs'), especId: e.id, condicao: '', repeticoes: '', valor: '', obs: '' }));
    }
    const r = { id: uid('rd'), nome: `Rodada ${R.length + 1}`, data: new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10), tipo: ant ? 'ajuste' : 'preliminar',
        modificacoes: ant ? mudancasDesde(p, ant.criadaEm || ant.data) : '', metodologia: met, resultados: linhas, conclusao: '', observacoes: '', imagem: null, criadaEm: new Date().toISOString() };
    R.push(r);
    return r;
}

/** Mudanças do histórico de ganho de conhecimento desde uma data, em texto (uma por linha). */
function mudancasDesde(p, desde) {
    const t0 = desde ? Date.parse(desde) : 0;
    return (p.preliminar.historico || []).filter(h => Date.parse(h.em) >= t0)
        .map(h => `- ${h.rotulo}${h.antes || h.depois ? `: ${h.antes || 'vazio'} → ${h.depois || 'vazio'}` : ''}${h.aprendizado ? ` (${h.aprendizado})` : ''}`).join('\n');
}

/** Leva os valores da rodada para a adequação (ficam "?" até a equipe confirmar). Devolve quantos. */
function levarRodadaParaAdequacao(p, r) {
    let n = 0;
    r.resultados.filter(x => x.especId && String(x.valor).trim()).forEach(x => {
        const a = p.preliminar.adequacao[x.especId] || (p.preliminar.adequacao[x.especId] = { valor: '', estado: '?', motivo: '' });
        if (a.valor === x.valor && a.estado !== '?') return; // já confirmado com este valor
        a.valor = String(x.valor); a.estado = '?'; a.motivo = MOTIVO_CONFIRMAR; a.rodada = r.nome;
        n++;
    });
    return n;
}

function htmlRodadas(p) {
    const R = rodadasDe(p), esp = especsUsadas(p);
    const nomeE = id => (esp.find(e => e.id === id) || {}).descricao || '';
    const opcoesEsp = sel => `<option value="">— (outra medida)</option>${esp.map(e => `<option value="${e.id}" ${sel === e.id ? 'selected' : ''}>${esc(e.descricao)}${e.meta ? ' (' + esc(e.meta) + ')' : ''}</option>`).join('')}`;
    return `<section class="card" id="rodadas">
        <div class="card-topo"><h2>Rodadas de teste</h2><button type="button" class="btn btn-primary btn-sm" data-acao="rod-nova">+ Nova rodada</button></div>
        <p class="nota">Cada rodada de modificações tem a <b>sua</b> metodologia e os <b>seus</b> resultados. A nova rodada copia a metodologia da anterior (mude só o que mudou) e traz do histórico o que foi modificado desde então.</p>
        ${R.length ? R.map((r, i) => `<details class="rodada rodada-${r.conclusao || 'aberta'}" ${i === R.length - 1 ? 'open' : ''}>
            <summary><b>${esc(r.nome)}</b> <small>${esc(TIPOS_RODADA[r.tipo] || '')}${r.data ? ' · ' + esc(new Date(r.data + 'T12:00:00').toLocaleDateString('pt-BR')) : ''}</small>
                <span class="rodada-conclusao">${esc(CONCLUSOES_RODADA[r.conclusao] || 'em andamento')}</span></summary>
            <div class="grade-campos">
                <label>Nome <input type="text" data-campo="preliminar.prototipo.rodadas#${r.id}.nome" value="${escAttr(r.nome)}" maxlength="80"></label>
                <label>Data <input type="date" data-campo="preliminar.prototipo.rodadas#${r.id}.data" value="${escAttr(r.data)}"></label>
                <label>Tipo <select data-campo="preliminar.prototipo.rodadas#${r.id}.tipo">${Object.entries(TIPOS_RODADA).map(([k, t]) => `<option value="${k}" ${r.tipo === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
            </div>
            <div class="card-topo"><h3>O que foi modificado desde a rodada anterior</h3>${i ? `<button type="button" class="btn btn-secondary btn-sm" data-acao="rod-mudancas" data-id="${r.id}">Trazer do histórico</button>` : ''}</div>
            <textarea rows="3" data-campo="preliminar.prototipo.rodadas#${r.id}.modificacoes" maxlength="4000" placeholder="${i ? 'peças trocadas, medidas alteradas, vedações, ajustes…' : 'primeira rodada: protótipo como construído'}" aria-label="Modificações">${esc(r.modificacoes)}</textarea>
            <h3>Metodologia desta rodada</h3>
            <div class="grade-campos">
                <label class="largo">O que variar (variáveis e níveis) <textarea rows="2" data-campo="preliminar.prototipo.rodadas#${r.id}.metodologia.variaveis" maxlength="1500">${esc(r.metodologia.variaveis)}</textarea></label>
                <label>Norma ou método <input type="text" data-campo="preliminar.prototipo.rodadas#${r.id}.metodologia.norma" value="${escAttr(r.metodologia.norma)}" maxlength="300"></label>
                <label>Amostras e repetições <input type="text" data-campo="preliminar.prototipo.rodadas#${r.id}.metodologia.amostras" value="${escAttr(r.metodologia.amostras)}" maxlength="200" placeholder="ex.: 5 repetições de 250 sementes"></label>
                <label class="largo">Procedimento (passo a passo, equipamentos, instrumentos) <textarea rows="2" data-campo="preliminar.prototipo.rodadas#${r.id}.metodologia.procedimento" maxlength="3000">${esc(r.metodologia.procedimento)}</textarea></label>
                <label class="largo">O que medir (respostas) <textarea rows="2" data-campo="preliminar.prototipo.rodadas#${r.id}.metodologia.respostas" maxlength="1500">${esc(r.metodologia.respostas)}</textarea></label>
                <label class="largo">Como analisar <textarea rows="2" data-campo="preliminar.prototipo.rodadas#${r.id}.metodologia.analise" maxlength="1500">${esc(r.metodologia.analise)}</textarea></label>
            </div>
            <div class="card-topo"><h3>Resultados desta rodada</h3><button type="button" class="btn btn-secondary btn-sm" data-acao="rod-linha" data-id="${r.id}">+ Linha</button></div>
            <div class="tabela-rolagem"><table class="tabela tabela-partes tabela-resultados"><thead><tr><th>Especificação / medida</th><th>Condição</th><th>Repetições</th><th>Valor obtido</th><th>Observação</th><th></th></tr></thead><tbody>
                ${r.resultados.map(x => { const e = esp.find(y => y.id === x.especId), ind = e && String(x.valor).trim() ? atendeMeta(e, x.valor) : null; return `<tr>
                <td data-rotulo="Especificação"><select data-campo="preliminar.prototipo.rodadas#${r.id}.resultados#${x.id}.especId" data-rerender aria-label="Especificação">${opcoesEsp(x.especId)}</select></td>
                <td data-rotulo="Condição"><input type="text" data-campo="preliminar.prototipo.rodadas#${r.id}.resultados#${x.id}.condicao" value="${escAttr(x.condicao)}" maxlength="200" placeholder="ex.: 5 km/h, 0°" aria-label="Condição"></td>
                <td data-rotulo="Repetições"><input type="text" data-campo="preliminar.prototipo.rodadas#${r.id}.resultados#${x.id}.repeticoes" value="${escAttr(x.repeticoes)}" maxlength="40" aria-label="Repetições" style="width:6rem"></td>
                <td data-rotulo="Valor obtido"><input type="text" data-campo="preliminar.prototipo.rodadas#${r.id}.resultados#${x.id}.valor" data-rerender value="${escAttr(x.valor)}" maxlength="60" aria-label="Valor obtido" style="width:7rem">${ind === null ? '' : `<small class="${ind ? 'ok' : 'nok'}"> ${ind ? 'atende' : 'não atende'} a meta</small>`}</td>
                <td data-rotulo="Observação"><input type="text" data-campo="preliminar.prototipo.rodadas#${r.id}.resultados#${x.id}.obs" value="${escAttr(x.obs)}" maxlength="400" aria-label="Observação"></td>
                <td class="col-acao"><button type="button" class="btn-icone" data-acao="rod-linha-del" data-id="${r.id}" data-linha="${x.id}" aria-label="Excluir linha">✕</button></td></tr>`; }).join('') || `<tr><td colspan="6">Sem linhas. Use "+ Linha".</td></tr>`}</tbody></table></div>
            <div class="grade-campos">
                <label>Conclusão da rodada <select data-campo="preliminar.prototipo.rodadas#${r.id}.conclusao" data-rerender><option value="">em andamento</option>${Object.entries(CONCLUSOES_RODADA).map(([k, t]) => `<option value="${k}" ${r.conclusao === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
                <label class="largo">Observações e conclusões <textarea rows="2" data-campo="preliminar.prototipo.rodadas#${r.id}.observacoes" maxlength="3000">${esc(r.observacoes)}</textarea></label>
            </div>
            <div class="botoes">
                <button type="button" class="btn btn-secondary btn-sm" data-acao="rod-adequacao" data-id="${r.id}" title="Os valores entram como ? e esperam a confirmação da equipe">Levar os valores para a adequação →</button>
                ${r.conclusao === 'ajustar' || r.conclusao === 'reprovado' ? '<a class="btn-link" href="#/p-verificacoes">Fazer as modificações (P2–P4) e depois abrir uma nova rodada →</a>' : ''}
                ${R.length > 1 ? `<button type="button" class="btn-link perigo" data-acao="rod-del" data-id="${r.id}">Excluir esta rodada</button>` : ''}
            </div>
        </details>`).join('') : vazio('Nenhuma rodada ainda. Use "+ Nova rodada" quando o protótipo estiver pronto para testar.')}
        ${R.length > 1 ? htmlComparacaoRodadas(p) : ''}
    </section>`;
}

/** Tabela lado a lado: o mesmo item medido em cada rodada (como a Tabela 10 da tese). */
function htmlComparacaoRodadas(p, paraRelatorio = false) {
    const R = rodadasDe(p), esp = especsUsadas(p);
    const chaves = [];
    R.forEach(r => r.resultados.forEach(x => { const k = `${x.especId}|${x.condicao}`; if ((x.especId || x.condicao) && String(x.valor).trim() && !chaves.includes(k)) chaves.push(k); }));
    if (!chaves.length) return '';
    const nome = k => { const [id, c] = k.split('|'); return `${(esp.find(e => e.id === id) || {}).descricao || 'medida'}${c ? ' — ' + c : ''}`; };
    const val = (r, k) => { const x = r.resultados.find(y => `${y.especId}|${y.condicao}` === k); return x && String(x.valor).trim() ? x.valor : '—'; };
    const tab = `<table class="${paraRelatorio ? '' : 'tabela'}"><thead><tr><th>Especificação / medida</th>${R.map(r => `<th>${esc(r.nome)}</th>`).join('')}</tr></thead><tbody>
        ${chaves.map(k => `<tr><td>${esc(nome(k))}</td>${R.map(r => `<td class="${paraRelatorio ? 'num' : 'col-num'}">${esc(val(r, k))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    return paraRelatorio ? tab : `<h3>Comparação entre as rodadas</h3><div class="tabela-rolagem">${tab}</div>`;
}

// ---------------------------------------------------------------- ganchos: página P5, relatório, pendências

const renderPrototipoBase = PAGINAS['p-prototipo'].render;
PAGINAS['p-prototipo'].render = function (p) {
    const html = renderPrototipoBase(p);
    if (!concepcaoEscolhida(p)) return html;
    if (!rodadasDe(p).length && p.preliminar.iniciado) { novaRodada(p); salvar(); }
    const marca = '<section class="card">\n            <h2>Ciclo do protótipo</h2>';
    return html.includes(marca) ? html.replace(marca, htmlRodadas(p) + marca) : html + htmlRodadas(p);
};

const secoesPrelimBase = secoesRelatorioPreliminar;
secoesRelatorioPreliminar = function (p, img) {
    const s = secoesPrelimBase(p, img), R = rodadasDe(p), esp = especsUsadas(p);
    if (!R.length) return s;
    const nomeE = id => (esp.find(e => e.id === id) || {}).descricao || 'medida';
    const html = `<h3>Rodadas de teste</h3>${R.map(r => `<h4>${esc(r.nome)} — ${esc(TIPOS_RODADA[r.tipo] || '')}${r.data ? ' (' + esc(new Date(r.data + 'T12:00:00').toLocaleDateString('pt-BR')) + ')' : ''}: ${esc(CONCLUSOES_RODADA[r.conclusao] || 'em andamento')}</h4>
        ${r.modificacoes ? `<p><b>Modificações:</b><br>${esc(r.modificacoes).replace(/\n/g, '<br>')}</p>` : ''}
        <table><tbody>${[['Variáveis', r.metodologia.variaveis], ['Norma ou método', r.metodologia.norma], ['Amostras e repetições', r.metodologia.amostras], ['Procedimento', r.metodologia.procedimento], ['Respostas', r.metodologia.respostas], ['Análise', r.metodologia.analise]].filter(([, v]) => v).map(([k, v]) => `<tr><td>${k}</td><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
        ${r.resultados.some(x => String(x.valor).trim()) ? `<table><thead><tr><th>Especificação / medida</th><th>Condição</th><th>Repetições</th><th>Valor</th><th>Observação</th></tr></thead><tbody>${r.resultados.filter(x => String(x.valor).trim()).map(x => `<tr><td>${esc(nomeE(x.especId))}</td><td>${esc(x.condicao)}</td><td>${esc(x.repeticoes)}</td><td class="num">${esc(x.valor)}</td><td>${esc(x.obs)}</td></tr>`).join('')}</tbody></table>` : '<p><i>Sem resultados registrados.</i></p>'}
        ${r.observacoes ? `<p>${esc(r.observacoes)}</p>` : ''}`).join('')}
        ${R.length > 1 ? '<h3>Comparação entre as rodadas</h3>' + htmlComparacaoRodadas(p, true) : ''}`;
    const i = s.findIndex(([t]) => t === 'Protótipo e testes');
    if (i >= 0) s[i] = [s[i][0], s[i][1] + html]; else s.push(['Rodadas de teste', html]);
    return s;
};

const pendRodBase = pendenciasPreliminar;
pendenciasPreliminar = function (p) {
    const out = pendRodBase(p);
    if (!concepcaoEscolhida(p) || !p.preliminar.iniciado) return out;
    const R = rodadasDe(p), ult = R[R.length - 1];
    R.slice(0, -1).filter(r => !r.resultados.some(x => String(x.valor).trim())).forEach(r => out.push({ nivel: 'media', texto: `${r.nome} sem resultados registrados.`, etapa: 'p-prototipo' }));
    if (ult && (ult.conclusao === 'ajustar' || ult.conclusao === 'reprovado')) out.push({ nivel: 'alta', texto: `${ult.nome}: ${ult.conclusao === 'ajustar' ? 'pede ajuste' : 'reprovada'} — faça as modificações e abra uma nova rodada de teste.`, etapa: 'p-prototipo' });
    if (ult && ult.conclusao && !ult.metodologia.procedimento) out.push({ nivel: 'info', texto: `${ult.nome}: descreva o procedimento do teste (para repetir igual na próxima rodada).`, etapa: 'p-prototipo' });
    return out;
};

const acharRod = id => rodadasDe(PC.p).find(r => r.id === id);
Object.assign(ACOES, {
    'rod-nova': () => {
        const R = rodadasDe(PC.p), ult = R[R.length - 1];
        if (ult && !ult.conclusao && !confirm(`${ult.nome} ainda está em andamento. Abrir uma nova rodada mesmo assim?`)) return;
        const r = novaRodada(PC.p); salvar(); renderPagina(true);
        setTimeout(() => { const el = document.querySelector('#rodadas details:last-of-type'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 100);
        avisar(`${r.nome} aberta: a metodologia veio da anterior${r.modificacoes ? ' e as modificações do histórico' : ''}. Mude só o que mudou.`);
    },
    'rod-mudancas': b => {
        const R = rodadasDe(PC.p), i = R.findIndex(r => r.id === b.dataset.id), r = R[i], ant = R[i - 1];
        const t = mudancasDesde(PC.p, ant ? (ant.criadaEm || ant.data) : '');
        if (!t) { avisar('Nenhuma mudança no histórico desde a rodada anterior.'); return; }
        if (r.modificacoes && !confirm('Substituir o texto pelas mudanças do histórico?')) return;
        r.modificacoes = t; salvar(); renderPagina(true);
    },
    'rod-linha': b => { acharRod(b.dataset.id).resultados.push({ id: uid('rs'), especId: '', condicao: '', repeticoes: '', valor: '', obs: '' }); salvar(); renderPagina(true); },
    'rod-linha-del': b => { const r = acharRod(b.dataset.id); r.resultados = r.resultados.filter(x => x.id !== b.dataset.linha); salvar(); renderPagina(true); },
    'rod-del': b => { const r = acharRod(b.dataset.id); if (!confirm(`Excluir "${r.nome}" com a metodologia e os resultados?`)) return; PC.p.preliminar.prototipo.rodadas = rodadasDe(PC.p).filter(x => x !== r); salvar(); renderPagina(true); },
    'rod-adequacao': b => {
        const n = levarRodadaParaAdequacao(PC.p, acharRod(b.dataset.id)); salvar(); renderPagina(true);
        avisar(n ? `${n} valor(es) levado(s) para a adequação — confirme lá (ficam "?" até a equipe confirmar).` : 'Nada a levar: preencha o valor obtido nas linhas ligadas a uma especificação.');
    }
});

// ==== js/licoes.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * LIÇÕES APRENDIDAS DAS RECORRÊNCIAS DO PROJETO PRELIMINAR
 * O preliminar é executado de forma recursiva (Sigales, 2021, 2025): cada volta — uma nova rodada de teste depois de
 * "ajustar"/"reprovado", ou um passo do ciclo do protótipo que reprovou — é uma recorrência. Cada recorrência vira uma
 * lição aprendida: o que aconteceu, o que foi mudado e o resultado vêm sozinhos das rodadas; a equipe escreve a lição
 * (o que fazer diferente da próxima vez). As lições vão para o relatório e para as Lições aprendidas do Gestão de Projetos.
 */

'use strict';

/** Recorrências encontradas no preliminar, já com o texto montado. */
function recorrenciasPreliminar(p) {
    const pr = p.preliminar.prototipo, R = pr.rodadas || [], out = [];
    const conc = r => (typeof CONCLUSOES_RODADA !== 'undefined' && CONCLUSOES_RODADA[r.conclusao]) || 'sem conclusão';
    R.forEach((r, i) => {
        if (!i) return;
        const ant = R[i - 1];
        out.push({
            id: 'rd:' + r.id, data: r.data || (r.criadaEm || '').slice(0, 10), titulo: `${ant.nome} → ${r.nome}`,
            situacao: `${ant.nome}: ${conc(ant).replace(/^[✓↻✗]\s*/, '')}${ant.observacoes ? ' — ' + ant.observacoes : ''}`,
            acao: r.modificacoes || '', resultado: r.conclusao ? `${r.nome}: ${conc(r).replace(/^[✓↻✗]\s*/, '')}` : `${r.nome}: em andamento`,
            fechada: !!r.conclusao
        });
    });
    pr.ciclo.filter(c => c.situacao === 'reprovou').forEach(c => out.push({
        id: 'cy:' + c.id, data: c.data || '', titulo: `${c.etapa} reprovou`, situacao: `${c.etapa}: reprovou${c.notas ? ' — ' + c.notas : ''}`,
        acao: '', resultado: 'voltar às verificações (3.3) e repetir', fechada: true
    }));
    return out;
}

function licaoDe(p, id) {
    let l = p.preliminar.licoes.find(x => x.id === id);
    if (!l) { l = { id, licao: '', data: '' }; p.preliminar.licoes.push(l); }
    return l;
}

/** Lições prontas para o Gestão de Projetos (aba Lições aprendidas: data, descrição, recomendação). */
function licoesParaGestao(p) {
    return recorrenciasPreliminar(p).map(r => {
        const l = p.preliminar.licoes.find(x => x.id === r.id) || {};
        return { origem: 'projeto-preliminar', idOrigem: r.id, data: r.data || new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10),
            descricao: `[Projeto preliminar — recorrência] ${r.situacao}${r.acao ? '\nModificações: ' + r.acao.replace(/\n/g, '; ') : ''}\nResultado: ${r.resultado}`,
            recomendacao: l.licao || '' };
    }).filter(x => x.recomendacao || x.descricao);
}

function htmlLicoes(p) {
    const rec = recorrenciasPreliminar(p);
    return `<section class="card" id="licoes-aprendidas">
        <div class="card-topo"><h2>7. Lições aprendidas das recorrências</h2><span class="contador">${rec.length} recorrência(s) · ${rec.filter(r => !(p.preliminar.licoes.find(l => l.id === r.id) || {}).licao).length} sem lição</span></div>
        <p class="nota">Cada volta do preliminar — nova rodada de teste depois de ajustar ou reprovar, ou um passo do protótipo que reprovou — é uma recorrência. O que aconteceu, o que mudou e o resultado vêm sozinhos; escreva a <b>lição</b>: o que fazer diferente da próxima vez. Vai para o relatório e para as Lições aprendidas do Gestão de Projetos.</p>
        ${rec.length ? `<ol class="historico licoes">${rec.map(r => { const l = p.preliminar.licoes.find(x => x.id === r.id) || {}; return `<li class="${l.licao ? 'hist-ok' : 'hist-vazio'}">
            <div class="hist-topo"><b>${esc(r.titulo)}</b><small>${r.data ? esc(new Date(r.data + 'T12:00:00').toLocaleDateString('pt-BR')) : ''}</small></div>
            <div class="hist-mudanca"><b>O que aconteceu:</b> ${esc(r.situacao)}</div>
            ${r.acao ? `<div class="hist-mudanca"><b>O que foi mudado:</b><br>${esc(r.acao).replace(/\n/g, '<br>')}</div>` : ''}
            <div class="hist-mudanca"><b>Resultado:</b> ${esc(r.resultado)}</div>
            <textarea rows="2" data-campo="preliminar.licoes#${escAttr(r.id)}.licao" data-licao="${escAttr(r.id)}" maxlength="2000" placeholder="Lição: o que fazer diferente da próxima vez (no projeto, no protótipo, no teste)?" aria-label="Lição aprendida">${esc(l.licao || '')}</textarea>
        </li>`; }).join('')}</ol>` : vazio('Nenhuma recorrência ainda. Quando uma rodada de teste pedir ajuste e você abrir outra (ou um passo do protótipo reprovar), a lição aparece aqui.')}
    </section>`;
}

// a linha da lição precisa existir antes de digitar (o campo grava em preliminar.licoes#id.licao)
document.addEventListener('focusin', e => {
    const id = e.target && e.target.dataset && e.target.dataset.licao;
    if (id && PC.p && PC.p.preliminar) licaoDe(PC.p, id);
});

// ---------------------------------------------------------------- ganchos: P7, relatório, pendências, Gestão

const renderFechLicoes = PAGINAS['p-fechamento'].render;
PAGINAS['p-fechamento'].render = function (p) {
    const html = renderFechLicoes(p);
    if (!concepcaoEscolhida(p)) return html;
    const marca = '<section class="card relatorio-acoes">';
    return html.includes(marca) ? html.replace(marca, htmlLicoes(p) + marca) : html + htmlLicoes(p);
};

const secoesFechLicoes = secoesFechamento;
secoesFechamento = function (p, img) {
    const s = secoesFechLicoes(p, img), rec = recorrenciasPreliminar(p);
    if (!rec.length) return s;
    return s.concat([['Lições aprendidas', `<table><thead><tr><th>Recorrência</th><th>O que aconteceu</th><th>O que foi mudado</th><th>Resultado</th><th>Lição</th></tr></thead><tbody>
        ${rec.map(r => { const l = p.preliminar.licoes.find(x => x.id === r.id) || {}; return `<tr><td>${esc(r.titulo)}</td><td>${esc(r.situacao)}</td><td>${esc(r.acao).replace(/\n/g, '<br>')}</td><td>${esc(r.resultado)}</td><td>${esc(l.licao || '—')}</td></tr>`; }).join('')}</tbody></table>`]]);
};

const pendFechLicoes = pendenciasFechamento;
pendenciasFechamento = function (p) {
    const out = pendFechLicoes(p);
    const sem = recorrenciasPreliminar(p).filter(r => r.fechada && !(p.preliminar.licoes.find(l => l.id === r.id) || {}).licao);
    if (sem.length) out.push({ nivel: 'media', texto: `${sem.length} recorrência(s) sem lição aprendida anotada.`, etapa: 'p-fechamento' });
    return out;
};

if (typeof exportarParaGestao === 'function') {
    const exportarSemLicoes = exportarParaGestao;
    exportarParaGestao = function (p) {
        const d = exportarSemLicoes(p);
        if (p.preliminar && p.preliminar.iniciado) d.licoes = licoesParaGestao(p);
        return d;
    };
}

// ==== js/ferramentas-prelim.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * FERRAMENTAS DO PROJETO PRELIMINAR (acrescentadas sem mudar o que já existe):
 *  - Dimensionamento com memória de cálculo (Reis, 2003, 3.2.2 "cálculos detalhados"): eixo, parafuso, rolamento (L10),
 *    motor, cabo (queda de tensão), bateria (autonomia), transmissão por corrente/correia. O resultado diz se atende à meta.
 *  - Material e processo pela exigência da peça (indicativo, para começar a escolha; confirmar com fornecedor/catálogo).
 *  - Diagnóstico de falha liga/desliga (Sigales, 2025, Tabelas 10–12): cada suspeito ligado/desligado, a medida de cada
 *    combinação e o efeito médio de cada um, para achar a causa.
 *  - Comparação com produtos comerciais medidos no mesmo teste e eficiência energética (Sigales, 2021, 2025).
 */

'use strict';

// ---------------------------------------------------------------- dados (normalização sem mexer em dados.js)

const preliminarVazioSemFerramentas = preliminarVazio;
preliminarVazio = function () {
    const o = preliminarVazioSemFerramentas();
    o.calculos = []; o.prototipo.diagnosticos = []; o.comparacao = { produtos: [], valores: {}, teste: '' }; o.eficiencia = [];
    return o;
};
const normalizarPreliminarSemFerramentas = normalizarPreliminar;
normalizarPreliminar = function (x) {
    const o = normalizarPreliminarSemFerramentas(x);
    const src = (x && typeof x === 'object') ? x : {};
    o.calculos = lista(src.calculos).map(c => Object.assign({ id: uid('cl'), tipo: 'eixo', nome: '', especId: '', obs: '' }, c, { entradas: Object.assign({}, c.entradas || {}) }));
    const pr = src.prototipo || {};
    o.prototipo.diagnosticos = lista(pr.diagnosticos).map(d => Object.assign({ id: uid('dg'), nome: '', medida: '', sentido: 'maior', conclusao: '' }, d, {
        suspeitos: lista(d.suspeitos).map(s => Object.assign({ id: uid('sp'), nome: '' }, s)),
        linhas: lista(d.linhas).map(l => Object.assign({ id: uid('dl'), valor: '', obs: '' }, l, { estados: Object.assign({}, l.estados || {}) }))
    }));
    const cp = src.comparacao || {};
    o.comparacao = { produtos: lista(cp.produtos).map(q => Object.assign({ id: uid('cp'), nome: '' }, q)), valores: Object.assign({}, cp.valores || {}), teste: cp.teste || '' };
    o.eficiencia = lista(src.eficiencia).map(e => Object.assign({ id: uid('ef'), nome: '', entradaW: null, saidaW: null, obs: '' }, e));
    return o;
};

const num = v => { if (v === null || v === undefined || String(v).trim() === '') return null; const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : null; };
const fmt = (v, d = 2) => (v === null || !isFinite(v) ? '—' : v.toLocaleString('pt-BR', { maximumFractionDigits: d }));

// ---------------------------------------------------------------- 32 · calculadoras

const BITOLAS_MM2 = [0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50];
const ROSCAS_AT = [['M3', 5.03], ['M4', 8.78], ['M5', 14.2], ['M6', 20.1], ['M8', 36.6], ['M10', 58], ['M12', 84.3], ['M16', 157], ['M20', 245], ['M24', 353]]; // área resistente à tração (ISO 898-1)

/** Cada calculadora: campos de entrada e a função que devolve { valor, unidade, texto (memória de cálculo) }. */
const CALCULADORAS = {
    eixo: {
        nome: 'Eixo — flexão e torção (diâmetro mínimo)',
        campos: [['M', 'Momento fletor máximo (N·m)'], ['T', 'Torque (N·m)'], ['sadm', 'Tensão admissível do material (MPa)', 'ex.: aço SAE 1045 ≈ 100 a 150 com fator de segurança']],
        calc: e => {
            const M = num(e.M) || 0, T = num(e.T) || 0, s = num(e.sadm);
            if (!s || (!M && !T)) return null;
            const d = Math.cbrt(32 / (Math.PI * s * 1e6) * Math.sqrt(M * M + T * T)) * 1000;
            return { valor: d, unidade: 'mm', texto: `d = [32 / (π · σadm) · √(M² + T²)]^(1/3) = [32 / (π · ${fmt(s)} MPa) · √(${fmt(M)}² + ${fmt(T)}²)]^(1/3) = ${fmt(d)} mm (critério da máxima tensão de cisalhamento; arredonde para cima e confira concentração de tensões e fadiga).` };
        }
    },
    parafuso: {
        nome: 'Parafuso — tração (rosca mínima)',
        campos: [['F', 'Força axial por parafuso (N)'], ['Sp', 'Resistência de prova (MPa)', 'classe 8.8 ≈ 600; 10.9 ≈ 830; 4.6 ≈ 225'], ['n', 'Fator de segurança', 'ex.: 2']],
        calc: e => {
            const F = num(e.F), Sp = num(e.Sp), n = num(e.n) || 1;
            if (!F || !Sp) return null;
            const At = F * n / Sp, r = ROSCAS_AT.find(([, a]) => a >= At);
            return { valor: At, unidade: 'mm² (área resistente)', texto: `At = F · n / Sp = ${fmt(F)} N · ${fmt(n)} / ${fmt(Sp)} MPa = ${fmt(At)} mm² → rosca mínima ${r ? r[0] + ' (At = ' + fmt(r[1]) + ' mm²)' : 'acima de M24: use mais parafusos'}.` };
        }
    },
    rolamento: {
        nome: 'Rolamento — vida L10',
        campos: [['C', 'Capacidade dinâmica C (kN)', 'do catálogo'], ['P', 'Carga dinâmica equivalente P (kN)'], ['rpm', 'Rotação (rpm)'], ['tipo', 'Tipo: esferas ou rolos', 'esferas | rolos']],
        calc: e => {
            const C = num(e.C), P = num(e.P), n = num(e.rpm), p = /rolo/i.test(e.tipo || '') ? 10 / 3 : 3;
            if (!C || !P || !n) return null;
            const L = Math.pow(C / P, p), h = L * 1e6 / (60 * n);
            return { valor: h, unidade: 'h', texto: `L10 = (C/P)^${p === 3 ? '3' : '10/3'} = (${fmt(C)}/${fmt(P)})^${p === 3 ? '3' : '10/3'} = ${fmt(L)} milhões de voltas; L10h = L10 · 10⁶ / (60 · n) = ${fmt(h, 0)} h a ${fmt(n, 0)} rpm.` };
        }
    },
    motor: {
        nome: 'Motor — potência pelo torque e rotação',
        campos: [['T', 'Torque na carga (N·m)'], ['rpm', 'Rotação (rpm)'], ['eta', 'Rendimento da transmissão (%)', 'ex.: 85']],
        calc: e => {
            const T = num(e.T), n = num(e.rpm), eta = (num(e.eta) || 100) / 100;
            if (!T || !n) return null;
            const w = 2 * Math.PI * n / 60, P = T * w / eta;
            return { valor: P, unidade: 'W', texto: `ω = 2π · n / 60 = ${fmt(w)} rad/s; P = T · ω / η = ${fmt(T)} · ${fmt(w)} / ${fmt(eta)} = ${fmt(P, 1)} W (escolha o motor com folga; confira o torque de partida).` };
        }
    },
    cabo: {
        nome: 'Cabo — bitola pela queda de tensão (cobre)',
        campos: [['I', 'Corrente (A)'], ['L', 'Comprimento do cabo, só a ida (m)'], ['V', 'Tensão (V)'], ['queda', 'Queda de tensão máxima (%)', 'ex.: 3']],
        calc: e => {
            const I = num(e.I), L = num(e.L), V = num(e.V), q = num(e.queda) || 3;
            if (!I || !L || !V) return null;
            const rho = 0.0172, dV = V * q / 100, S = 2 * rho * L * I / dV, b = BITOLAS_MM2.find(x => x >= S);
            return { valor: S, unidade: 'mm²', texto: `S = 2 · ρ · L · I / ΔV = 2 · 0,0172 · ${fmt(L)} · ${fmt(I)} / ${fmt(dV)} V = ${fmt(S)} mm² → bitola comercial ${b ? b.toLocaleString('pt-BR') + ' mm²' : 'acima de 50 mm²'} (confira também a capacidade de corrente da bitola).` };
        }
    },
    bateria: {
        nome: 'Bateria — autonomia',
        campos: [['Ah', 'Capacidade (Ah)'], ['V', 'Tensão (V)'], ['W', 'Potência média consumida (W)'], ['dod', 'Profundidade de descarga usada (%)', 'chumbo ≈ 50; lítio ≈ 80']],
        calc: e => {
            const Ah = num(e.Ah), V = num(e.V), W = num(e.W), dod = (num(e.dod) || 80) / 100;
            if (!Ah || !V || !W) return null;
            const h = Ah * V * dod / W;
            return { valor: h, unidade: 'h', texto: `Autonomia = Ah · V · DoD / P = ${fmt(Ah)} · ${fmt(V)} · ${fmt(dod)} / ${fmt(W)} W = ${fmt(h)} h.` };
        }
    },
    transmissao: {
        nome: 'Transmissão por corrente ou correia',
        campos: [['n1', 'Rotação da motora (rpm)'], ['n2', 'Rotação desejada na movida (rpm)'], ['z1', 'Dentes da motora (ou diâmetro, mm)'], ['d', 'Diâmetro primitivo da motora (mm)', 'para a velocidade da corrente/correia']],
        calc: e => {
            const n1 = num(e.n1), n2 = num(e.n2), z1 = num(e.z1), d = num(e.d);
            if (!n1 || !n2) return null;
            const i = n1 / n2, z2 = z1 ? z1 * i : null, v = d ? Math.PI * d * n1 / 60000 : null;
            return { valor: i, unidade: '(relação)', texto: `i = n1 / n2 = ${fmt(n1)} / ${fmt(n2)} = ${fmt(i, 3)}${z2 ? `; movida com ${fmt(z2, 1)} (arredonde para um inteiro e recalcule n2)` : ''}${v ? `; velocidade = π · d · n1 / 60000 = ${fmt(v)} m/s` : ''}.` };
        }
    }
};

function resultadoCalculo(c) { const k = CALCULADORAS[c.tipo]; try { return k ? k.calc(c.entradas || {}) : null; } catch (e) { return null; } }

function htmlCalculos(p) {
    const pl = p.preliminar, esp = especsUsadas(p);
    return `<section class="card" id="dimensionamento">
        <div class="card-topo"><h2>Dimensionamento com memória de cálculo</h2>
            <div class="botoes"><select id="calc-tipo" aria-label="Tipo de cálculo">${Object.entries(CALCULADORAS).map(([k, c]) => `<option value="${k}">${esc(c.nome)}</option>`).join('')}</select>
            <button type="button" class="btn btn-primary btn-sm" data-acao="calc-add">+ Cálculo</button></div></div>
        <p class="nota">Cálculos prontos com a fórmula e os números à vista (vão para o relatório). Ligue a uma especificação para ver se atende à meta. São contas de pré-dimensionamento: confirme com norma, catálogo e simulação.</p>
        ${pl.calculos.length ? pl.calculos.map(c => {
            const k = CALCULADORAS[c.tipo] || CALCULADORAS.eixo, r = resultadoCalculo(c), e = esp.find(x => x.id === c.especId);
            const at = r && e ? atendeMeta(e, String(r.valor)) : null;
            return `<article class="calculo">
                <div class="card-topo"><b>${esc(k.nome)}</b><button type="button" class="btn-icone" data-acao="calc-del" data-id="${c.id}" aria-label="Excluir cálculo">✕</button></div>
                <div class="grade-campos">
                    <label>Para (peça ou item) <input type="text" data-campo="preliminar.calculos#${c.id}.nome" value="${escAttr(c.nome)}" maxlength="120" placeholder="ex.: eixo do cubo"></label>
                    ${k.campos.map(([cp, rot, dicaC]) => `<label>${esc(rot)} <input type="text" inputmode="decimal" data-campo="preliminar.calculos#${c.id}.entradas.${cp}" data-rerender value="${escAttr(c.entradas[cp] ?? '')}" maxlength="30" ${dicaC ? `placeholder="${escAttr(dicaC)}"` : ''}></label>`).join('')}
                    <label>Especificação ligada <select data-campo="preliminar.calculos#${c.id}.especId" data-rerender><option value="">—</option>${esp.map(x => `<option value="${x.id}" ${c.especId === x.id ? 'selected' : ''}>${esc(x.descricao)}${x.meta ? ' (' + esc(x.meta) + ')' : ''}</option>`).join('')}</select></label>
                </div>
                <p class="memoria">${r ? `<b>Resultado: ${fmt(r.valor, r.unidade === 'h' ? 0 : 2)} ${esc(r.unidade)}</b>${at === null ? '' : at ? ' <span class="ok">— atende à meta</span>' : ' <span class="nok">— não atende à meta</span>'}<br><small>${esc(r.texto)}</small>` : '<small>Preencha os valores para calcular.</small>'}</p>
            </article>`; }).join('') : vazio('Nenhum cálculo ainda. Escolha o tipo e clique em "+ Cálculo".')}
    </section>`;
}

// ---------------------------------------------------------------- 33 · material e processo pela exigência

const EXIGENCIAS = { resistencia: 'Resistência mecânica', corrosao: 'Umidade e corrosão', massa: 'Baixa massa', custo: 'Baixo custo', desgaste: 'Desgaste e atrito', temperatura: 'Temperatura', prototipo: 'Protótipo rápido' };
/** Notas indicativas de 1 a 5 (comparação entre si, não substitui o catálogo). */
const MATERIAIS_EXIG = [
    ['Aço SAE 1020', { resistencia: 3, corrosao: 1, massa: 1, custo: 5, desgaste: 2, temperatura: 4, prototipo: 2 }, 'Corte a laser e dobra; solda; usinagem', 'pintar ou zincar contra corrosão'],
    ['Aço SAE 1045', { resistencia: 4, corrosao: 1, massa: 1, custo: 4, desgaste: 4, temperatura: 4, prototipo: 2 }, 'Usinagem; tratamento térmico', 'eixos e peças com esforço'],
    ['Aço inox AISI 304', { resistencia: 3, corrosao: 5, massa: 1, custo: 2, desgaste: 3, temperatura: 5, prototipo: 2 }, 'Corte a laser e dobra; solda TIG; usinagem', 'contato com adubo, defensivos e água'],
    ['Alumínio 6061-T6', { resistencia: 3, corrosao: 4, massa: 5, custo: 3, desgaste: 2, temperatura: 3, prototipo: 3 }, 'Usinagem; extrusão; corte a laser', 'leve; anodizar'],
    ['PLA (impressão 3D)', { resistencia: 1, corrosao: 3, massa: 5, custo: 5, desgaste: 1, temperatura: 1, prototipo: 5 }, 'Impressão 3D (protótipo) → injeção', 'amolece perto de 55 °C; poroso: vedar com resina'],
    ['PETG (impressão 3D)', { resistencia: 2, corrosao: 4, massa: 5, custo: 4, desgaste: 2, temperatura: 2, prototipo: 4 }, 'Impressão 3D (protótipo)', 'mais resistente ao calor e ao impacto que o PLA'],
    ['Nylon PA6', { resistencia: 3, corrosao: 3, massa: 4, custo: 3, desgaste: 5, temperatura: 3, prototipo: 3 }, 'Usinagem; injeção', 'absorve umidade (muda de medida)'],
    ['Polipropileno (PP)', { resistencia: 2, corrosao: 5, massa: 5, custo: 5, desgaste: 2, temperatura: 2, prototipo: 2 }, 'Injeção; rotomoldagem', 'resiste a produtos químicos'],
    ['Borracha NBR', { resistencia: 1, corrosao: 4, massa: 4, custo: 4, desgaste: 3, temperatura: 3, prototipo: 2 }, 'Moldagem (peça de catálogo)', 'vedações; resiste a óleo']
];
function materiaisPorExigencia(sel) {
    const ks = Object.keys(EXIGENCIAS).filter(k => sel[k]);
    if (!ks.length) return [];
    return MATERIAIS_EXIG.map(([nome, n, proc, obs]) => ({ nome, proc, obs, nota: ks.reduce((t, k) => t + (n[k] || 0), 0) / ks.length, min: Math.min(...ks.map(k => n[k] || 0)) }))
        .sort((a, b) => b.nota - a.nota || b.min - a.min).slice(0, 4);
}
function htmlMaterialExigencia(p) {
    const sel = App.exigencias || {}, sug = materiaisPorExigencia(sel);
    const fabricadas = p.preliminar.portadores.filter(x => x.origem === 'fabricado');
    return `<section class="card" id="material-exigencia">
        <h2>Escolher material e processo pela exigência</h2>
        <p class="nota">Marque o que a peça precisa; a lista mostra os materiais mais indicados (notas indicativas de 1 a 5, comparando os materiais entre si — confirme no catálogo do fornecedor).</p>
        <div class="chips">${Object.entries(EXIGENCIAS).map(([k, t]) => `<button type="button" class="chip ${sel[k] ? 'chip-ativo' : ''}" aria-pressed="${!!sel[k]}" data-acao="exig" data-k="${k}">${sel[k] ? '✓ ' : ''}${esc(t)}</button>`).join('')}</div>
        ${sug.length ? `<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Material</th><th>Nota</th><th>Processo</th><th>Cuidado</th><th>Usar na peça</th></tr></thead><tbody>
            ${sug.map((m, i) => `<tr><td><b>${esc(m.nome)}</b></td><td class="col-num">${fmt(m.nota, 1)}${m.min <= 1 ? ' <small class="nok">ponto fraco</small>' : ''}</td><td>${esc(m.proc)}</td><td class="pequeno">${esc(m.obs)}</td>
            <td>${fabricadas.length ? `<select data-mat="${i}" aria-label="Peça"><option value="">escolha a peça…</option>${fabricadas.map(x => `<option value="${x.id}">${esc(x.nome)}${x.material ? ' (' + esc(x.material) + ')' : ''}</option>`).join('')}</select>` : '<small>sem peças fabricadas</small>'}</td></tr>`).join('')}</tbody></table></div>` : ''}
    </section>`;
}

// ---------------------------------------------------------------- 39 · diagnóstico de falha liga/desliga

function combinacoes(n) { const out = []; for (let m = (1 << n) - 1; m >= 0; m--) out.push([...Array(n)].map((_, i) => !!(m & (1 << (n - 1 - i))))); return out; }
/** Efeito médio de cada suspeito: média da medida com ele LIGADO − média com ele DESLIGADO (só linhas com valor). */
function efeitosDiagnostico(d) {
    const linhas = d.linhas.filter(l => num(l.valor) !== null);
    return d.suspeitos.map(s => {
        const on = linhas.filter(l => l.estados[s.id]).map(l => num(l.valor)), off = linhas.filter(l => !l.estados[s.id]).map(l => num(l.valor));
        const m = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
        const ef = m(on) !== null && m(off) !== null ? m(on) - m(off) : null;
        return { id: s.id, nome: s.nome, efeito: ef, nOn: on.length, nOff: off.length };
    }).sort((a, b) => Math.abs(b.efeito ?? 0) - Math.abs(a.efeito ?? 0));
}
function htmlDiagnosticos(p) {
    const D = p.preliminar.prototipo.diagnosticos;
    return `<section class="card" id="diagnostico">
        <div class="card-topo"><h2>Diagnóstico de falha (liga/desliga)</h2><button type="button" class="btn btn-secondary btn-sm" data-acao="dg-add">+ Diagnóstico</button></div>
        <p class="nota">Quando um teste falha e há vários suspeitos (ex.: vedações), teste cada combinação ligando e desligando um suspeito de cada vez e anote a medida (Sigales, 2025, Tabelas 10–12). O efeito médio mostra qual suspeito mais pesa. Ligado = o item está presente/atuando (ex.: vedação colocada).</p>
        ${D.map(d => { const ef = efeitosDiagnostico(d), top = ef.find(x => x.efeito !== null); return `<article class="calculo">
            <div class="card-topo"><input class="titulo-campo" type="text" data-campo="preliminar.prototipo.diagnosticos#${d.id}.nome" value="${escAttr(d.nome)}" maxlength="120" placeholder="Nome (ex.: Estanqueidade do cilindro)" aria-label="Nome do diagnóstico">
                <button type="button" class="btn-icone" data-acao="dg-del" data-id="${d.id}" aria-label="Excluir">✕</button></div>
            <div class="grade-campos">
                <label>Medida (com unidade) <input type="text" data-campo="preliminar.prototipo.diagnosticos#${d.id}.medida" value="${escAttr(d.medida)}" maxlength="80" placeholder="ex.: pressão no cilindro (mmHg)"></label>
                <label>Melhor quando a medida é <select data-campo="preliminar.prototipo.diagnosticos#${d.id}.sentido" data-rerender><option value="maior" ${d.sentido !== 'menor' ? 'selected' : ''}>maior (em módulo)</option><option value="menor" ${d.sentido === 'menor' ? 'selected' : ''}>menor</option></select></label>
            </div>
            <h3>Suspeitos (até 5)</h3>
            <div class="chips">${d.suspeitos.map(s => `<span class="chip chip-fixo"><input type="text" data-campo="preliminar.prototipo.diagnosticos#${d.id}.suspeitos#${s.id}.nome" value="${escAttr(s.nome)}" maxlength="60" aria-label="Suspeito" style="width:11rem"><button type="button" class="btn-icone" data-acao="dg-susp-del" data-id="${d.id}" data-s="${s.id}" aria-label="Tirar">✕</button></span>`).join('')}
                ${d.suspeitos.length < 5 ? `<button type="button" class="chip" data-acao="dg-susp" data-id="${d.id}">+ Suspeito</button>` : ''}
                ${d.suspeitos.length ? `<button type="button" class="chip" data-acao="dg-comb" data-id="${d.id}" title="Cria uma linha para cada combinação liga/desliga">Gerar as ${1 << d.suspeitos.length} combinações</button>` : ''}</div>
            ${d.linhas.length ? `<div class="tabela-rolagem"><table class="tabela"><thead><tr>${d.suspeitos.map(s => `<th class="col-centro">${esc(s.nome || 'suspeito')}</th>`).join('')}<th>${esc(d.medida || 'Medida')}</th><th>Observação</th><th></th></tr></thead><tbody>
                ${d.linhas.map(l => `<tr>${d.suspeitos.map(s => `<td class="col-centro"><input type="checkbox" data-campo="preliminar.prototipo.diagnosticos#${d.id}.linhas#${l.id}.estados.${s.id}" data-rerender ${l.estados[s.id] ? 'checked' : ''} aria-label="${escAttr(s.nome)} ligado"></td>`).join('')}
                <td><input type="text" inputmode="decimal" data-campo="preliminar.prototipo.diagnosticos#${d.id}.linhas#${l.id}.valor" data-rerender value="${escAttr(l.valor)}" maxlength="20" style="width:7rem" aria-label="Medida"></td>
                <td><input type="text" data-campo="preliminar.prototipo.diagnosticos#${d.id}.linhas#${l.id}.obs" value="${escAttr(l.obs)}" maxlength="200" aria-label="Observação"></td>
                <td class="col-acao"><button type="button" class="btn-icone" data-acao="dg-linha-del" data-id="${d.id}" data-l="${l.id}" aria-label="Excluir linha">✕</button></td></tr>`).join('')}</tbody></table></div>
                <h3>Efeito de cada suspeito</h3>
                <ul class="efeitos">${ef.map(x => `<li><b>${esc(x.nome || 'suspeito')}</b>: ${x.efeito === null ? 'faltam medidas com ele ligado e desligado' : `${x.efeito >= 0 ? '+' : ''}${fmt(x.efeito)} ${esc((d.medida.match(/\(([^)]+)\)/) || [])[1] || '')} em média quando ligado`}</li>`).join('')}</ul>
                ${top ? `<p class="recomendacao">Maior efeito: <b>${esc(top.nome)}</b> — é por onde começar a correção.</p>` : ''}` : ''}
            <label class="campo-participantes">Conclusão (causa achada e correção) <textarea rows="2" data-campo="preliminar.prototipo.diagnosticos#${d.id}.conclusao" maxlength="1500">${esc(d.conclusao)}</textarea></label>
        </article>`; }).join('') || vazio('Nenhum diagnóstico. Use quando um teste falhar e houver mais de uma causa possível.')}
    </section>`;
}

// ---------------------------------------------------------------- 40 · produtos comerciais e eficiência energética

function htmlComparacaoComercial(p) {
    const pl = p.preliminar, cp = pl.comparacao, esp = especsUsadas(p);
    if (!cp.produtos.length && (p.concorrentes || []).length) { cp.produtos = p.concorrentes.filter(c => c.nome).map(c => ({ id: uid('cp'), nome: c.nome })); }
    const val = (pid, eid) => ((cp.valores[pid] || {})[eid] ?? '');
    const marca = (e, v) => { const r = String(v).trim() ? atendeMeta(e, v) : null; return r === null ? '' : r ? ' <small class="ok">✓</small>' : ' <small class="nok">✗</small>'; };
    return `<section class="card" id="comparacao-comercial">
        <div class="card-topo"><h2>Comparação com produtos comerciais (mesmo teste)</h2><button type="button" class="btn btn-secondary btn-sm" data-acao="cmp-add">+ Produto</button></div>
        <p class="nota">Meça um produto do mercado no <b>mesmo</b> teste e nas mesmas condições, como a tese fez com um dosador comercial. Os concorrentes do QFD já entram como colunas.</p>
        <label class="campo-participantes">Teste e condições usados <input type="text" data-campo="preliminar.comparacao.teste" value="${escAttr(cp.teste)}" maxlength="300" placeholder="ex.: bancada, 5 km/h, 0°, 5 repetições"></label>
        ${cp.produtos.length ? `<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Especificação</th><th>Meta</th><th>Nosso</th>${cp.produtos.map(q => `<th><input type="text" data-campo="preliminar.comparacao.produtos#${q.id}.nome" value="${escAttr(q.nome)}" maxlength="80" aria-label="Produto" style="min-width:8rem"><button type="button" class="btn-icone" data-acao="cmp-del" data-id="${q.id}" aria-label="Tirar">✕</button></th>`).join('')}</tr></thead><tbody>
            ${esp.map(e => { const nosso = (pl.adequacao[e.id] || {}).valor || ''; return `<tr><td>${esc(e.descricao)}</td><td class="col-meta">${esc(e.meta || '')}</td><td class="col-num">${esc(nosso || '—')}${marca(e, nosso)}</td>
                ${cp.produtos.map(q => `<td><input type="text" data-campo="preliminar.comparacao.valores.${q.id}.${e.id}" data-rerender value="${escAttr(val(q.id, e.id))}" maxlength="40" style="width:6rem" aria-label="Valor">${marca(e, val(q.id, e.id))}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div>` : ''}
    </section>
    <section class="card" id="eficiencia">
        <div class="card-topo"><h2>Eficiência energética</h2><button type="button" class="btn btn-secondary btn-sm" data-acao="ef-add">+ Medição</button></div>
        <p class="nota">η = potência útil na saída ÷ potência na entrada. Compare as alternativas (ex.: acionamento elétrico × transmissão mecânica, como na dissertação).</p>
        ${pl.eficiencia.length ? `<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Alternativa / condição</th><th>Entrada (W)</th><th>Saída útil (W)</th><th>η</th><th>Observação</th><th></th></tr></thead><tbody>
            ${pl.eficiencia.map(x => { const a = num(x.entradaW), b = num(x.saidaW), eta = a && b !== null ? b / a * 100 : null; return `<tr><td><input type="text" data-campo="preliminar.eficiencia#${x.id}.nome" value="${escAttr(x.nome)}" maxlength="120" aria-label="Alternativa"></td>
                <td><input type="text" inputmode="decimal" data-campo="preliminar.eficiencia#${x.id}.entradaW" data-rerender value="${escAttr(x.entradaW ?? '')}" style="width:6rem" aria-label="Entrada"></td>
                <td><input type="text" inputmode="decimal" data-campo="preliminar.eficiencia#${x.id}.saidaW" data-rerender value="${escAttr(x.saidaW ?? '')}" style="width:6rem" aria-label="Saída"></td>
                <td class="col-num"><b>${eta === null ? '—' : fmt(eta, 1) + '%'}</b>${eta !== null && eta > 100 ? ' <small class="nok">confira: acima de 100%</small>' : ''}</td>
                <td><input type="text" data-campo="preliminar.eficiencia#${x.id}.obs" value="${escAttr(x.obs)}" maxlength="200" aria-label="Observação"></td>
                <td class="col-acao"><button type="button" class="btn-icone" data-acao="ef-del" data-id="${x.id}" aria-label="Excluir">✕</button></td></tr>`; }).join('')}</tbody></table></div>` : ''}
    </section>`;
}

// ---------------------------------------------------------------- ganchos nas páginas e no relatório (só acrescentam)

function inserirAntes(html, marca, novo) { return html.includes(marca) ? html.replace(marca, novo + marca) : html + novo; }

const renderVerifFerr = PAGINAS['p-verificacoes'].render;
PAGINAS['p-verificacoes'].render = function (p) {
    let html = renderVerifFerr(p);
    if (!concepcaoEscolhida(p)) return html;
    try { html = inserirAntes(html, '<section class="card cartao-componentes"', htmlCalculos(p) + htmlMaterialExigencia(p)); } catch (e) { console.error(e); }
    return html;
};
const renderProtFerr = PAGINAS['p-prototipo'].render;
PAGINAS['p-prototipo'].render = function (p) {
    let html = renderProtFerr(p);
    if (!concepcaoEscolhida(p)) return html;
    try { html = inserirAntes(html, '<section class="card">\n            <h2>Ciclo do protótipo</h2>', htmlDiagnosticos(p)); } catch (e) { console.error(e); }
    return html;
};
const renderAdeqFerr = PAGINAS['p-adequacao'].render;
PAGINAS['p-adequacao'].render = function (p) {
    let html = renderAdeqFerr(p);
    if (!concepcaoEscolhida(p)) return html;
    try { html += htmlComparacaoComercial(p); } catch (e) { console.error(e); }
    return html;
};

const secoesPrelimFerr = secoesRelatorioPreliminar;
secoesRelatorioPreliminar = function (p, img) {
    const s = secoesPrelimFerr(p, img), pl = p.preliminar;
    try {
        const calc = pl.calculos.map(c => ({ c, r: resultadoCalculo(c) })).filter(x => x.r);
        if (calc.length) s.splice(Math.max(0, s.findIndex(([t]) => t === 'Verificações e lista de partes')), 0, ['Dimensionamento', `<table><thead><tr><th>Cálculo</th><th>Para</th><th>Resultado</th><th>Memória de cálculo</th></tr></thead><tbody>
            ${calc.map(({ c, r }) => `<tr><td>${esc((CALCULADORAS[c.tipo] || {}).nome || c.tipo)}</td><td>${esc(c.nome)}</td><td class="num">${fmt(r.valor, r.unidade === 'h' ? 0 : 2)} ${esc(r.unidade)}</td><td>${esc(r.texto)}</td></tr>`).join('')}</tbody></table>`]);
        const D = pl.prototipo.diagnosticos.filter(d => d.linhas.some(l => num(l.valor) !== null));
        if (D.length) s.push(['Diagnóstico de falhas (liga/desliga)', D.map(d => `<h3>${esc(d.nome || 'Diagnóstico')} — ${esc(d.medida)}</h3><table><thead><tr>${d.suspeitos.map(x => `<th>${esc(x.nome)}</th>`).join('')}<th>Medida</th></tr></thead><tbody>
            ${d.linhas.map(l => `<tr>${d.suspeitos.map(x => `<td class="centro">${l.estados[x.id] ? '1' : '0'}</td>`).join('')}<td class="num">${esc(l.valor)}</td></tr>`).join('')}</tbody></table>
            <p>Efeito médio (ligado − desligado): ${efeitosDiagnostico(d).map(x => `${esc(x.nome)} ${x.efeito === null ? '—' : fmt(x.efeito)}`).join('; ')}.${d.conclusao ? ' ' + esc(d.conclusao) : ''}</p>`).join('')]);
        const cp = pl.comparacao, esp = especsUsadas(p);
        if (cp.produtos.length && cp.produtos.some(q => Object.values(cp.valores[q.id] || {}).some(v => String(v).trim()))) s.push(['Comparação com produtos comerciais', `${cp.teste ? `<p>Teste: ${esc(cp.teste)}</p>` : ''}<table><thead><tr><th>Especificação</th><th>Meta</th><th>Nosso</th>${cp.produtos.map(q => `<th>${esc(q.nome)}</th>`).join('')}</tr></thead><tbody>
            ${esp.map(e => `<tr><td>${esc(e.descricao)}</td><td>${esc(e.meta)}</td><td class="num">${esc((pl.adequacao[e.id] || {}).valor || '—')}</td>${cp.produtos.map(q => `<td class="num">${esc((cp.valores[q.id] || {})[e.id] || '—')}</td>`).join('')}</tr>`).join('')}</tbody></table>`]);
        const ef = pl.eficiencia.filter(x => num(x.entradaW) && num(x.saidaW) !== null);
        if (ef.length) s.push(['Eficiência energética', `<table><thead><tr><th>Alternativa</th><th>Entrada (W)</th><th>Saída (W)</th><th>η</th></tr></thead><tbody>${ef.map(x => `<tr><td>${esc(x.nome)}</td><td class="num">${fmt(num(x.entradaW))}</td><td class="num">${fmt(num(x.saidaW))}</td><td class="num">${fmt(num(x.saidaW) / num(x.entradaW) * 100, 1)}%</td></tr>`).join('')}</tbody></table>`]);
    } catch (e) { console.error(e); }
    return s;
};

// ---------------------------------------------------------------- ações

const acharDg = id => PC.p.preliminar.prototipo.diagnosticos.find(d => d.id === id);
Object.assign(ACOES, {
    'calc-add': () => { const t = ($('#calc-tipo') || {}).value || 'eixo'; PC.p.preliminar.calculos.push({ id: uid('cl'), tipo: t, nome: '', especId: '', obs: '', entradas: {} }); salvar(); renderPagina(true); },
    'calc-del': b => { if (!confirm('Excluir este cálculo?')) return; PC.p.preliminar.calculos = PC.p.preliminar.calculos.filter(c => c.id !== b.dataset.id); salvar(); renderPagina(true); },
    'exig': b => { App.exigencias = Object.assign({}, App.exigencias || {}); App.exigencias[b.dataset.k] = !App.exigencias[b.dataset.k]; renderPagina(true); },
    'dg-add': () => { PC.p.preliminar.prototipo.diagnosticos.push({ id: uid('dg'), nome: '', medida: '', sentido: 'maior', conclusao: '', suspeitos: [], linhas: [] }); salvar(); renderPagina(true); },
    'dg-del': b => { if (!confirm('Excluir este diagnóstico?')) return; const pr = PC.p.preliminar.prototipo; pr.diagnosticos = pr.diagnosticos.filter(d => d.id !== b.dataset.id); salvar(); renderPagina(true); },
    'dg-susp': b => { const d = acharDg(b.dataset.id); if (d.suspeitos.length >= 5) return; d.suspeitos.push({ id: uid('sp'), nome: '' }); salvar(); renderPagina(true); },
    'dg-susp-del': b => { const d = acharDg(b.dataset.id); d.suspeitos = d.suspeitos.filter(s => s.id !== b.dataset.s); d.linhas.forEach(l => delete l.estados[b.dataset.s]); salvar(); renderPagina(true); },
    'dg-comb': b => {
        const d = acharDg(b.dataset.id);
        if (d.linhas.some(l => String(l.valor).trim()) && !confirm('Já há medidas anotadas. Acrescentar só as combinações que faltam?')) return;
        const chave = l => d.suspeitos.map(s => (l.estados[s.id] ? 1 : 0)).join('');
        const tem = new Set(d.linhas.map(chave));
        combinacoes(d.suspeitos.length).forEach(c => { const estados = {}; d.suspeitos.forEach((s, i) => { estados[s.id] = c[i]; }); const l = { id: uid('dl'), estados, valor: '', obs: '' }; if (!tem.has(chave(l))) d.linhas.push(l); });
        salvar(); renderPagina(true);
    },
    'dg-linha-del': b => { const d = acharDg(b.dataset.id); d.linhas = d.linhas.filter(l => l.id !== b.dataset.l); salvar(); renderPagina(true); },
    'cmp-add': () => { PC.p.preliminar.comparacao.produtos.push({ id: uid('cp'), nome: '' }); salvar(); renderPagina(true); },
    'cmp-del': b => { const cp = PC.p.preliminar.comparacao; cp.produtos = cp.produtos.filter(q => q.id !== b.dataset.id); delete cp.valores[b.dataset.id]; salvar(); renderPagina(true); },
    'ef-add': () => { PC.p.preliminar.eficiencia.push({ id: uid('ef'), nome: '', entradaW: null, saidaW: null, obs: '' }); salvar(); renderPagina(true); },
    'ef-del': b => { PC.p.preliminar.eficiencia = PC.p.preliminar.eficiencia.filter(x => x.id !== b.dataset.id); salvar(); renderPagina(true); }
});

/** Escolher a peça na tabela de materiais aplica o material e o processo (só se a peça ainda não tiver). */
document.addEventListener('change', e => {
    const el = e.target;
    if (!el || !el.dataset || el.dataset.mat === undefined || !el.value) return;
    const m = materiaisPorExigencia(App.exigencias || {})[+el.dataset.mat], x = PC.p.preliminar.portadores.find(y => y.id === el.value);
    if (!m || !x) return;
    if (x.material && !confirm(`"${x.nome}" já tem material (${x.material}). Trocar por ${m.nome}?`)) { el.value = ''; return; }
    x.material = m.nome; if (!x.processo) x.processo = m.proc.split(';')[0].trim();
    salvar(); renderPagina(true); avisar(`${x.nome}: ${m.nome}.`);
});

// ==== js/ia-preliminar.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * PEDIDO PARA IA NO PROJETO PRELIMINAR
 * Monta um pedido para uma IA multiagente (com pesquisa na web) com o contexto do preliminar e um formato JSON fixo de
 * resposta ("projeto-preliminar-ia"). A importação só completa o que está vazio, nunca apaga; componentes e materiais
 * sugeridos entram também no banco da equipe. Preço só com fonte e data; sem fonte, fica "cotar".
 */

'use strict';

const IA_PRELIM_FORMATO = 'projeto-preliminar-ia';

function contextoIAPreliminar(p) {
    const est = estDoP(p), v = concepcaoEscolhida(p), pl = p.preliminar, t = tercosEspec(p);
    const nomeF = id => { const f = est && est.nos.find(n => n.id === id); return f ? `F${numeroFuncao(est, f.id)}` : ''; };
    const nomeFn = id => { const f = est && est.nos.find(n => n.id === id); return f ? f.nome : ''; };
    return {
        projeto: p.projeto.nome, tipo: TIPOS_PROJETO[p.tipoProjeto] ? TIPOS_PROJETO[p.tipoProjeto].nome : '', funcaoGlobal: p.funcaoGlobal.nome,
        concepcao: v ? { nome: v.nome, descricao: p.concepcao.descricao || v.descricao, evolucao: (p.selecao.evolucao || {})[v.id] || {} } : null,
        especificacoes: especsUsadas(p).map(e => ({ codigo: e.codigo, descricao: e.descricao, meta: e.meta, peso: Math.round((+e.peso || 0) * 1000) / 10, terco: t[e.id], determinante: !!pl.determinantes[e.id], comoAvaliar: e.avaliacao, custo: !!e.ehCusto })),
        envelope: pl.envelope, interfaces: pl.interfaces.map(i => ({ texto: i.texto, medida: i.medida })),
        portadores: pl.portadores.filter(x => x.papel !== 'auxiliar').map(x => ({ codigo: nomeF(x.funcId), funcao: nomeFn(x.funcId), portador: x.nome, papel: x.papel, parametro: x.parametro, material: x.material })),
        auxiliares: pl.portadores.filter(x => x.papel === 'auxiliar').map(x => ({ funcao: x.funcaoAux, peca: x.nome, especificacao: x.parametro })),
        leiautes: pl.leiautes.map(l => ({ nome: l.nome, arranjo: l.arranjo, dimensoes: l.dimensoes, massa: l.massa })),
        fmeaCriticos: (p.fmea || []).filter(l => fmeaCritico(l)).map(l => ({ modo: l.modo, efeito: l.efeito, causa: l.causa, acao: l.acao })),
        concorrentes: (p.concorrentes || []).map(c => c.nome).filter(Boolean),
        normasConhecidas: (p.referencias || []).filter(r => /\b(ISO|ABNT|NBR|IEC|ASTM|DIN)\b/.test(`${r.identificacao} ${r.titulo}`)).map(r => `${r.identificacao} ${r.titulo}`.trim()),
        bancoDaEquipe: (typeof lerComponentes === 'function' ? lerComponentes().itens : []).map(i => `${i.nome}${i.especificacao ? ' — ' + i.especificacao : ''}`).slice(0, 80),
        chavesDiretrizes: diretrizesDoTipo(p).map(d => ({ chave: d[0], item: d[1], pergunta: d[2] })),
        chavesVerificacao: VERIFICACAO.map(d => ({ chave: d[0], item: d[1], pergunta: d[2] }))
    };
}

function promptIAPreliminar(p) {
    const c = contextoIAPreliminar(p);
    const exemplo = {
        formato: IA_PRELIM_FORMATO, versao: 1,
        portadores: [{ codigo: 'F1', parametro: 'Ø 180 mm, 32 furos de 4 mm', material: 'Aço SAE 1020', processo: 'Corte a laser', justificativa: 'por que', fonte: 'https://…' }],
        auxiliares: [{ funcao: 'Vedar', peca: 'Anel O-ring NBR 70', especificacao: 'AS568-030', quantidade: 2 }],
        componentes: [{ tipo: 'componente', categoria: 'Vedação', nome: 'Anel O-ring NBR 70', especificacao: 'AS568-030', unidade: 'un', preco: null, dataPreco: '', fornecedor: 'Nome do fornecedor', cidade: '', fonte: 'https://…' }],
        interfaces: [{ texto: 'Tomada de potência (ISO 500)', medida: '540 rpm', fonte: '' }],
        diretrizes: [{ chave: 'montagem', resposta: 'nao', acao: 'trocar parafusos por encaixe rápido' }],
        verificacao: [{ chave: 'seguranca', resposta: 'sim', acao: '' }],
        modosFalha: [{ codigo: 'F2', modo: 'vazamento de vácuo', efeito: 'falhas na dosagem', causa: 'folga na vedação', s: 7, o: 5, d: 4, acao: 'teste de fumaça' }],
        planoEnsaio: { proposito: ['aprendizado', 'marco'], aproximacao: 'fisico', abrangencia: 'focado', variaveis: '', norma: '', respostas: '', analise: '' },
        adequacao: [{ especificacao: 'E1', valorEstimado: '', estado: '?', motivo: 'Falta teste ou ensaio' }],
        observacoes: 'riscos e pontos a confirmar'
    };
    return `# Pedido: apoio ao PROJETO PRELIMINAR (leiaute) — responder em JSON

Você vai trabalhar como uma equipe de 4 agentes. Pesquise na web quando puder e **cite a fonte** de cada dado técnico, norma, fornecedor ou preço. **Não invente**: sem fonte, deixe vazio (preço = null, "cotar").

1. **Engenheiro de projeto** — para cada portador (peça/conjunto) proponha o parâmetro característico (medidas que o definem), o material e o processo de fabricação, respeitando as especificações determinantes, o espaço disponível e as interfaces.
2. **Compras e padronização** — para as funções auxiliares (fixar, vedar, apoiar, proteger, conectar…) e peças compráveis, indique peças **padronizadas** (norma ou código de catálogo), preferindo as do banco da equipe; fornecedores no Brasil quando possível, com cidade, preço e data da cotação **somente com fonte**.
3. **Qualidade e ensaios** — responda às listas de diretrizes (DfX) e de verificação (Reis, 2003, Quadro 4.4) com "sim", "nao" ou "na" e uma ação para cada "nao"; aponte modos de falha (S, O, D de 1 a 10) e um plano de teste/ensaio com norma aplicável. Diferencie teste (verificação pontual de uma especificação) de ensaio (normatizado e repetido).
4. **Integrador** — junte tudo e responda **só com um bloco JSON** no formato do exemplo, usando os códigos (F1, E1…) e as chaves exatamente como dados abaixo. Estimativas de adequação: "ok", "x" ou "?" com motivo.

## Contexto do projeto
\`\`\`json
${JSON.stringify(c, null, 2)}
\`\`\`

## Formato da resposta (copie a estrutura; listas podem ter quantos itens forem necessários)
\`\`\`json
${JSON.stringify(exemplo, null, 2)}
\`\`\`

Regras: respostas em português; "chave" de diretrizes e verificação somente das listas chavesDiretrizes e chavesVerificacao; "resposta" somente "sim", "nao" ou "na"; "estado" somente "ok", "x" ou "?"; "proposito" somente aprendizado, comunicacao, integracao, marco; "aproximacao" fisico ou analitico; "abrangencia" completo ou focado.`;
}

/** Importa a resposta: completa só o que está vazio. Devolve um resumo do que entrou. */
function importarRespostaIAPreliminar(p, d) {
    if (!d || typeof d !== 'object') throw new Error('Resposta vazia.');
    if (!['portadores', 'auxiliares', 'componentes', 'diretrizes', 'verificacao', 'planoEnsaio', 'adequacao', 'interfaces', 'modosFalha'].some(k => d[k])) throw new Error('A resposta não está no formato pedido (faltam as listas "portadores", "diretrizes"…).');
    const pl = p.preliminar, est = estDoP(p), r = { portadores: 0, auxiliares: 0, componentes: 0, respostas: 0, falhas: 0, adequacao: 0, interfaces: 0, plano: 0 };
    const porCodigo = cod => { const f = est && funcoesFolha(est).find(n => `F${numeroFuncao(est, n.id)}` === String(cod || '').trim().toUpperCase()); return f ? f.id : null; };
    const vazio = v => v === undefined || v === null || String(v).trim() === '';
    lista(d.portadores).forEach(x => {
        const fid = porCodigo(x.codigo);
        const alvo = pl.portadores.find(y => (fid && y.funcId === fid) || (x.portador && semAcento(y.nome) === semAcento(x.portador)));
        if (!alvo) return;
        let mudou = false;
        ['parametro', 'material', 'processo'].forEach(k => { if (vazio(alvo[k]) && !vazio(x[k])) { alvo[k] = txt(x[k], 200); mudou = true; } });
        if (mudou) r.portadores++;
    });
    lista(d.auxiliares).forEach(x => {
        if (vazio(x.peca)) return;
        const ja = pl.portadores.find(y => y.papel === 'auxiliar' && (semAcento(y.nome) === semAcento(x.peca) || (x.funcao && semAcento(y.funcaoAux || '') === semAcento(x.funcao))));
        if (ja) { if (vazio(ja.parametro) && !vazio(x.especificacao)) { ja.parametro = txt(x.especificacao, 200); r.auxiliares++; } return; }
        pl.portadores.push({ id: uid('pt'), funcId: '', principioId: '', nome: txt(x.peca, 140), papel: 'auxiliar', funcaoAux: txt(x.funcao, 100), parametro: txt(x.especificacao, 200), material: '', processo: '', origem: 'comprado', fornecedor: '', qtd: +x.quantidade || 1, custo: null, imagem: null });
        r.auxiliares++;
    });
    if (lista(d.componentes).length && typeof lerComponentes === 'function') {
        const b = lerComponentes(), j = juntarComponentes(b, lista(d.componentes).map(c => Object.assign({}, c, { projeto: `${p.projeto.nome || ''} (IA)`, preco: c.fonte ? c.preco : null, dataPreco: c.fonte ? c.dataPreco : '' })));
        gravarComponentes(b); r.componentes = j.novos + j.atualizados;
        // fornecedor e preço das peças compradas, quando vierem
        lista(d.componentes).forEach(c => { pl.portadores.filter(x => x.origem === 'comprado' && semAcento(x.nome) === semAcento(c.nome || '')).forEach(x => { if (vazio(x.fornecedor) && c.fornecedor) x.fornecedor = txt(c.fornecedor, 120); if ((x.custo === null || x.custo === '') && c.preco !== null && c.preco !== undefined && c.fonte) x.custo = +c.preco; }); });
    }
    lista(d.interfaces).forEach(x => { if (vazio(x.texto) || pl.interfaces.some(i => semAcento(i.texto) === semAcento(x.texto))) return; pl.interfaces.push({ id: uid('if'), texto: txt(x.texto, 200), medida: txt(x.medida, 120) }); r.interfaces++; });
    const resposta = v => ({ sim: 'sim', nao: 'nao', 'não': 'nao', na: 'na' })[semAcento(String(v || '')).trim()] || '';
    [['diretrizes', diretrizesDoTipo(p)], ['verificacao', VERIFICACAO]].forEach(([campo, validas]) => {
        const chaves = new Set(validas.map(x => x[0]));
        lista(d[campo]).forEach(x => {
            if (!chaves.has(x.chave)) return;
            const o = pl[campo][x.chave] || (pl[campo][x.chave] = { r: '', acao: '' });
            let mudou = false;
            if (!o.r && resposta(x.resposta)) { o.r = resposta(x.resposta); mudou = true; }
            if (vazio(o.acao) && !vazio(x.acao)) { o.acao = txt(x.acao, 500); mudou = true; }
            if (mudou) r.respostas++;
        });
    });
    lista(d.modosFalha).forEach(x => {
        if (vazio(x.modo) || (p.fmea || []).some(l => semAcento(l.modo) === semAcento(x.modo))) return;
        const n = v => Math.min(10, Math.max(1, Math.round(+v) || 5));
        p.fmea.push({ id: uid('fm'), funcId: porCodigo(x.codigo) || '', modo: txt(x.modo, 200), efeito: txt(x.efeito, 300), causa: txt(x.causa, 300), s: n(x.s), o: n(x.o), d: n(x.d), acao: txt(x.acao, 300) });
        r.falhas++;
    });
    const pe = d.planoEnsaio || {}, pr = pl.prototipo;
    ['variaveis', 'norma', 'respostas', 'analise'].forEach(k => { if (vazio(pr[k]) && !vazio(pe[k])) { pr[k] = txt(pe[k], 1500); r.plano++; } });
    if (!pr.proposito.length && Array.isArray(pe.proposito)) pr.proposito = pe.proposito.filter(k => PROPOSITOS[k]);
    if (!pr.aproximacao && ['fisico', 'analitico'].includes(pe.aproximacao)) pr.aproximacao = pe.aproximacao;
    if (!pr.abrangencia && ['completo', 'focado'].includes(pe.abrangencia)) pr.abrangencia = pe.abrangencia;
    lista(d.adequacao).forEach(x => {
        const e = especsUsadas(p).find(s => s.codigo === x.especificacao || semAcento(s.descricao) === semAcento(x.especificacao || ''));
        if (!e) return;
        const a = pl.adequacao[e.id] || (pl.adequacao[e.id] = { valor: '', estado: '', motivo: '' });
        let mudou = false;
        if (vazio(a.valor) && !vazio(x.valorEstimado)) { a.valor = txt(x.valorEstimado, 60); mudou = true; }
        // a IA só estima: o resultado continua "?" até a equipe confirmar
        if (!a.estado) a.estado = '?';
        if (vazio(a.motivo) && a.estado === '?') { a.motivo = !vazio(a.valor) ? MOTIVO_CONFIRMAR : MOTIVOS_ADEQ.includes(x.motivo) ? x.motivo : ''; if (a.motivo) mudou = true; }
        if (mudou) r.adequacao++;
    });
    pl.ia = { importadoEm: new Date().toISOString(), observacoes: txt(d.observacoes, 2000) };
    return r;
}

function htmlCartaoIAPreliminar(p) {
    const ia = p.preliminar.ia;
    return `<section class="card cartao-ia" id="ia-prelim">
        <details><summary><b>🤖 Pedir ajuda a uma IA para o preliminar</b> — parâmetros, materiais, peças padronizadas e fornecedores, diretrizes, falhas e plano de ensaio</summary>
        <ol class="passos-ia">
            <li><b>Copie o pedido</b> (já leva todo o contexto deste projeto e o formato da resposta).
                <div class="botoes"><button type="button" class="btn btn-primary btn-sm" data-acao="iap-copiar">📋 Copiar o pedido</button>
                <button type="button" class="btn btn-secondary btn-sm" data-acao="iap-baixar">⬇ Baixar como arquivo</button>
                <button type="button" class="btn btn-secondary btn-sm" data-acao="iap-ver">Ver o pedido</button></div></li>
            <li><b>Cole na sua IA</b> (ChatGPT, Claude, Gemini… de preferência com pesquisa na web).</li>
            <li><b>Cole aqui a resposta</b> e importe. Só completa o que está vazio; peças e materiais sugeridos entram no banco da equipe.
                <textarea id="iap-resposta" rows="4" placeholder="Cole aqui a resposta da IA…" aria-label="Resposta da IA"></textarea>
                <div class="botoes"><button type="button" class="btn btn-primary btn-sm" data-acao="iap-importar">⇩ Importar a resposta</button></div></li>
        </ol>
        <pre id="iap-prompt" class="ia-prompt" hidden></pre>
        ${ia ? `<p class="nota">Última resposta importada em ${new Date(ia.importadoEm).toLocaleString('pt-BR')}.${ia.observacoes ? ` Observações da IA: <i>${esc(ia.observacoes.slice(0, 500))}</i>` : ''}</p>` : ''}
        </details>
    </section>`;
}

Object.assign(ACOES, {
    'iap-copiar': async () => {
        const t = promptIAPreliminar(PC.p);
        try { await navigator.clipboard.writeText(t); avisar('Pedido copiado. Cole na sua IA.'); }
        catch (e) { const pre = $('#iap-prompt'); pre.hidden = false; pre.textContent = t; avisar('Não deu para copiar sozinho: selecione o texto abaixo e copie.', 'erro'); }
    },
    'iap-baixar': () => baixarArquivo(new Blob([promptIAPreliminar(PC.p)], { type: 'text/markdown' }), `${nomeSeguro(PC.p.projeto.nome || 'projeto')}-pedido-ia-preliminar.md`),
    'iap-ver': () => { const pre = $('#iap-prompt'); pre.hidden = !pre.hidden; if (!pre.hidden) pre.textContent = promptIAPreliminar(PC.p); },
    'iap-importar': () => {
        const texto = ($('#iap-resposta') || {}).value || '';
        if (!texto.trim()) { avisar('Cole a resposta da IA na caixa.', 'erro'); return; }
        const r = importarRespostaIAPreliminar(PC.p, extrairJsonIA(texto));
        salvar(); renderPagina(true);
        avisar(`IA: ${r.portadores} portador(es) completado(s), ${r.auxiliares} peça(s) auxiliar(es), ${r.componentes} item(ns) no banco da equipe, ${r.respostas} resposta(s) de diretrizes/verificação, ${r.falhas} modo(s) de falha, ${r.adequacao} adequação(ões), ${r.plano} campo(s) do plano de ensaio. Revise.`, 'ok', 10000);
    }
});

// ==== js/fmea-prelim.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * FMEA ↔ PROJETO PRELIMINAR (a cada salvamento):
 * - A verificação de segurança do preliminar (P4) acompanha os modos de falha críticos da FMEA (sem repetir), enquanto
 *   o texto for o gerado; se a equipe escrever o seu, ele fica.
 * - Rodadas de teste reprovadas ou "ajustar e testar de novo" com especificação fora da meta viram linhas da FMEA
 *   (origem "rodada"); quando uma rodada seguinte atende a meta, a ação registra que foi resolvido. Notas e textos
 *   que a equipe mudar nessas linhas ficam.
 */

'use strict';

const PREFIXO_VERIF_FMEA = 'Da FMEA da concepção: ';

function atualizarVerificacaoFmea(p) {
    const pl = p.preliminar; if (!pl || !pl.verificacao) return;
    const atual = (pl.verificacao.seguranca || {}).acao || '';
    if (atual && !atual.startsWith(PREFIXO_VERIF_FMEA)) return; // a equipe escreveu o seu
    const vistos = new Set(), itens = [];
    (p.fmea || []).filter(l => fmeaCritico(l) && String(l.modo || '').trim()).sort((a, b) => rpn(b) - rpn(a)).forEach(l => {
        const k = semAcento(l.modo).trim(); if (vistos.has(k)) return; vistos.add(k);
        itens.push(`${l.modo}${l.acao ? ' → ' + l.acao : ''}`);
    });
    const novo = itens.length ? PREFIXO_VERIF_FMEA + itens.join('; ') : '';
    if (novo !== atual) pl.verificacao.seguranca = Object.assign({ r: '' }, pl.verificacao.seguranca || {}, { acao: novo });
}

function sincronizarFmeaRodadas(p) {
    const R = (p.preliminar && p.preliminar.prototipo && p.preliminar.prototipo.rodadas) || [];
    if (!R.length || typeof atendeMeta !== 'function') return;
    const esp = typeof especsUsadas === 'function' ? especsUsadas(p) : p.especificacoes;
    p.fmea = p.fmea || [];
    R.forEach((r, i) => {
        if (!['reprovado', 'ajustar'].includes(r.conclusao)) return;
        (r.resultados || []).forEach(x => {
            const e = esp.find(y => y.id === x.especId);
            if (!e || !String(x.valor || '').trim() || atendeMeta(e, x.valor) !== false) return;
            const id = `fm_rd_${r.id}_${x.especId}`;
            let l = p.fmea.find(y => y.id === id);
            const efeito = `Medido ${x.valor}${x.condicao ? ` (${x.condicao})` : ''}; meta ${e.meta || '—'}`;
            if (!l) {
                l = { id, funcId: (e.funcoesIds || [])[0] || '', origem: 'rodada', rodadaId: r.id, rodadaNome: r.nome, especId: e.id,
                    modo: `${e.descricao} fora da meta${x.obs ? ' — ' + x.obs : ''}`, efeito, causa: r.observacoes || 'A investigar',
                    s: 7, o: 6, d: 2, acao: (R[i + 1] && R[i + 1].modificacoes) || '', sugerido: true };
                p.fmea.push(l);
            } else { l.efeito = efeito; l.rodadaNome = r.nome; if (!l.acao && R[i + 1] && R[i + 1].modificacoes) l.acao = R[i + 1].modificacoes; }
            // resolvido numa rodada seguinte?
            const depois = R.slice(i + 1).find(y => (y.resultados || []).some(z => z.especId === e.id && String(z.valor || '').trim() && atendeMeta(e, z.valor) === true));
            const marca = depois ? `✓ atendido na ${depois.nome}` : '';
            if (marca && !String(l.acao).includes(marca)) l.acao = (l.acao ? l.acao + ' — ' : '') + marca;
        });
    });
}

{
    const salvarAntesFmea = PC.salvar;
    PC.salvar = function (motivo) {
        try { (typeof partesDo === 'function' ? partesDo(this.raiz) : [this.p]).forEach(x => { if (x) { sincronizarFmeaRodadas(x); atualizarVerificacaoFmea(x); } }); } catch (e) { console.warn('FMEA ↔ preliminar', e); }
        return salvarAntesFmea.apply(this, arguments);
    };
}

// ==== js/simplificado.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * FLUXO SIMPLIFICADO PARA PROJETOS ELÉTRICOS, ELETRÔNICOS, EMBARCADOS E DE AUTOMAÇÃO (todoQA 56)
 * Segue o fluxo de projeto simplificado de Marwedel (Embedded System Design, Springer): especificação →
 * diagrama de blocos → repositório de projeto (componentes de hardware e software de sistema já existentes) →
 * mapeamento da aplicação (o que é hardware e o que é software) → avaliação e validação → teste.
 * Simplificações em relação ao fluxo completo (Pahl, Reis):
 * - sem abstração em 5 passos, matriz morfológica longa e seleção entre concepções: cada bloco recebe uma solução;
 * - quando já existe uma solução para o bloco (módulo pronto no mercado, solução já usada pela equipe ou princípio
 *   "existe pronto"), o sistema sugere usá-la: o bloco reaproveitado só precisa do teste de integração;
 * - os blocos a desenvolver são mapeados em hardware, software ou ambos, com a plataforma;
 * - o plano de testes segue o Modelo V (unidade → integração → sistema → aceitação, com uso e mau uso).
 */

'use strict';

const ETAPAS_SIMPL = [
    ['escopo', '1', 'Especificação'],
    ['funcao-global', '2', 'Função global'],
    ['estrutura', '3', 'Diagrama de blocos'],
    ['blocos', '4', 'Soluções dos blocos'],
    ['concepcao', '5', 'Concepção e plano de testes'],
    ['analises', '6', 'Análises e TRL'],
    ['relatorio', '7', 'Relatório']
];
/** Títulos das páginas no fluxo simplificado: [título, subtítulo]. */
const TITULOS_SIMPL = {
    escopo: ['Especificação', 'Especificações do QFD (o que o sistema deve atender) e a formulação do problema. No fluxo simplificado não é preciso fazer a abstração em 5 passos.'],
    estrutura: ['Diagrama de blocos', 'Os blocos do sistema e o que passa entre eles: energia, sinal e material. Use o modelo pronto de automação ou de sistema elétrico e ajuste.'],
    blocos: ['Soluções dos blocos', 'Para cada bloco: usar uma solução que já existe (só falta o teste de integração) ou desenvolver, dizendo se é hardware, software ou os dois (Marwedel).'],
    concepcao: ['Concepção e plano de testes', 'A concepção é o conjunto das soluções dos blocos. Descreva-a, faça a FMEA e confira o plano de testes do Modelo V.']
};
const TIPOS_SIMPLIFICAVEIS = ['eletrico', 'automacao', 'misto'];
const ALOCACOES = { hw: 'Hardware', sw: 'Software', hwsw: 'Hardware + software' };
const REF_MARWEDEL = 'MARWEDEL, P. <i>Embedded system design: embedded systems foundations of cyber-physical systems, and the Internet of Things</i>. 4. ed. Cham: Springer, 2021.';

/**
 * Soluções que já existem no mercado para blocos comuns de projetos elétricos, eletrônicos e de automação.
 * [radicais procurados no nome do bloco, [[nome, descrição, alocação], …]]
 */
const MODULOS_PRONTOS = [
    [['aliment', 'energiz', 'fonte', 'receber a energia', 'bateria', 'suprir', 'armazenar energia', 'armazenar a energia', 'acumular'], [
        ['Fonte chaveada CA-CC (trilho DIN)', 'Converte 127/220 V CA em 5, 12 ou 24 V CC, com proteção contra curto e sobretensão; certificada.', 'hw'],
        ['Conversor CC-CC (buck/boost)', 'Ajusta a tensão da bateria ou da fonte para a eletrônica, com eficiência acima de 85 %.', 'hw'],
        ['Bateria de lítio com BMS', 'Pacote com proteção de carga, descarga, corrente e temperatura.', 'hw'],
        ['Controlador de carga solar MPPT', 'Carrega a bateria a partir do painel fotovoltaico.', 'hw']]],
    [['proteg', 'seguranc', 'surto'], [
        ['Disjuntor termomagnético', 'Proteção contra sobrecarga e curto-circuito (curva conforme a carga).', 'hw'],
        ['Dispositivo de proteção contra surtos (DPS)', 'Desvia surtos da rede e de descargas atmosféricas.', 'hw'],
        ['Fusível e porta-fusível', 'Proteção simples e barata de ramais e da eletrônica.', 'hw'],
        ['Watchdog do microcontrolador', 'Reinicia o programa travado; já existe no microcontrolador, só configurar.', 'sw']]],
    [['convert', 'transform', 'tensao', 'inverter'], [
        ['Conversor CC-CC (buck/boost)', 'Módulo pronto para baixar ou elevar a tensão contínua.', 'hw'],
        ['Inversor CC-CA', 'Gera tensão alternada a partir da bateria.', 'hw'],
        ['Transformador', 'Isola e adapta a tensão alternada.', 'hw']]],
    [['distribu', 'barrament', 'quadro'], [
        ['Quadro de distribuição com barramento e bornes', 'Distribui a energia entre os circuitos, com identificação.', 'hw'],
        ['Régua de bornes / conectores de engate rápido', 'Ligações padronizadas e fáceis de trocar.', 'hw']]],
    [['medi', 'capt', 'detect', 'sensor', 'monitor', 'sentir', 'ler '], [
        ['Sensor de temperatura digital (DS18B20) ou PT100 com transmissor 4–20 mA', 'Leitura de temperatura pronta, calibrada de fábrica.', 'hw'],
        ['Célula de carga com amplificador HX711', 'Medida de força ou massa com conversor dedicado.', 'hw'],
        ['Sensor de corrente (efeito Hall ou TC)', 'Mede a corrente sem interromper o circuito.', 'hw'],
        ['Multimedidor de energia com Modbus', 'Tensão, corrente, potência e consumo prontos para ler.', 'hw'],
        ['Encoder incremental', 'Posição e velocidade de eixos.', 'hw'],
        ['Sensor indutivo ou capacitivo de proximidade', 'Detecta presença de peças ou de material.', 'hw'],
        ['Unidade inercial (IMU) MPU-6050', 'Aceleração e giro em três eixos.', 'hw'],
        ['Receptor GNSS (GPS)', 'Posição e velocidade por satélite.', 'hw']]],
    [['condicion', 'filtr', 'amplific', 'digitaliz', 'adequar o sinal'], [
        ['Conversor A/D de 16 bits (ADS1115)', 'Digitaliza sinais analógicos com boa resolução, via I²C.', 'hw'],
        ['Amplificador de instrumentação (INA125)', 'Amplifica sinais pequenos de pontes e sensores.', 'hw'],
        ['Transmissor de sinal 4–20 mA', 'Sinal robusto a ruído em cabos longos.', 'hw'],
        ['Optoacoplador / isolador de sinal', 'Isola a eletrônica de controle da potência.', 'hw'],
        ['Filtro digital (média móvel, Kalman) em biblioteca', 'Filtragem no programa, sem componente a mais.', 'sw']]],
    [['process', 'control', 'decid', 'comand', 'regul', 'gerenc', 'calcul'], [
        ['Microcontrolador ESP32', 'Processamento com Wi-Fi e Bluetooth; grande base de bibliotecas.', 'hwsw'],
        ['Microcontrolador STM32 ou Arduino', 'Processamento de tempo real com periféricos prontos.', 'hwsw'],
        ['Controlador lógico programável (CLP)', 'Controle industrial robusto, programado em ladder ou texto estruturado.', 'hwsw'],
        ['Computador embarcado (Raspberry Pi)', 'Linux, visão computacional e interfaces web.', 'hwsw'],
        ['Biblioteca de controle PID', 'Controlador PID pronto e testado (só ajustar os ganhos).', 'sw'],
        ['Sistema operacional de tempo real (FreeRTOS)', 'Tarefas com prioridade e temporização garantida.', 'sw']]],
    [['acion', 'atua', 'motor', 'mover', 'girar', 'aquec', 'carga', 'valvul'], [
        ['Driver de motor CC em ponte H (BTS7960)', 'Aciona e inverte motores CC com PWM.', 'hw'],
        ['Driver de motor de passo (TMC2209)', 'Micropasso silencioso, com detecção de travamento.', 'hw'],
        ['Controlador de motor BLDC (ESC)', 'Acionamento de motor sem escovas.', 'hw'],
        ['Inversor de frequência', 'Velocidade variável de motor de indução trifásico.', 'hw'],
        ['Módulo de relé ou contator', 'Liga e desliga cargas com isolação.', 'hw'],
        ['Relé de estado sólido (SSR)', 'Chaveamento silencioso e rápido de cargas resistivas.', 'hw']]],
    [['comunic', 'transmit', 'enviar', 'rede', 'dados', 'conect'], [
        ['Wi-Fi com MQTT (ESP32)', 'Envia dados para a nuvem ou um servidor local.', 'hwsw'],
        ['LoRa / LoRaWAN (SX1276)', 'Longo alcance e baixo consumo no campo.', 'hwsw'],
        ['RS-485 com Modbus RTU (MAX485)', 'Rede industrial com cabos longos.', 'hwsw'],
        ['Barramento CAN (MCP2515) / ISOBUS', 'Rede de máquinas e implementos.', 'hwsw'],
        ['Modem 4G / NB-IoT', 'Conexão onde não há Wi-Fi.', 'hwsw'],
        ['Bluetooth Low Energy', 'Ligação com o celular a curta distância.', 'hwsw']]],
    [['inform', 'indic', 'exib', 'mostr', 'alert', 'sinaliz', 'usuario', 'operador', 'interag'], [
        ['Display OLED ou LCD', 'Mostra valores e estados no equipamento.', 'hw'],
        ['IHM com tela de toque', 'Interface pronta para operador industrial.', 'hwsw'],
        ['LED e buzzer de estado', 'Indicação simples de funcionamento e falha.', 'hw'],
        ['Painel web (Node-RED ou Grafana)', 'Gráficos e comandos pelo navegador.', 'sw'],
        ['Aplicativo de celular via BLE', 'Configuração e leitura pelo telefone.', 'sw']]],
    [['registr', 'armazenar dados', 'armazenar os dados', 'grav', 'guardar dados', 'guardar os dados', 'historic'], [
        ['Cartão microSD (sistema de arquivos FAT)', 'Registro local de dados em CSV.', 'hwsw'],
        ['Relógio de tempo real (DS3231)', 'Data e hora corretas mesmo sem energia.', 'hw'],
        ['Banco de dados de séries temporais (InfluxDB)', 'Histórico na nuvem ou num servidor local.', 'sw']]],
    [['localiz', 'posicion', 'guiar', 'navegar'], [
        ['Receptor GNSS RTK', 'Posição com precisão centimétrica.', 'hw'],
        ['Encoder absoluto', 'Posição angular sem perder a referência.', 'hw']]],
    [['aterr', 'isol', 'vedar', 'abrig', 'acondicion'], [
        ['Caixa com grau de proteção IP65', 'Abriga a eletrônica contra poeira e jatos de água.', 'hw'],
        ['Prensa-cabos e conectores com vedação', 'Entrada de cabos sem perder o grau IP.', 'hw'],
        ['Haste e barramento de aterramento', 'Segurança das pessoas e referência para o ruído.', 'hw']]],
    [['dissip', 'resfri', 'esfri', 'ventil', 'calor'], [
        ['Dissipador com ventilador', 'Retira o calor dos semicondutores de potência.', 'hw'],
        ['Controle de ventilação por termostato', 'Liga a ventilação só quando precisa.', 'hw']]]
];

function fluxoSimplificado(p) { return !!p && p.fluxo === 'simplificado'; }
function estSimpl(p) { return p.estruturas.find(e => e.id === p.estruturaEscolhida) || p.estruturas[0] || null; }
function blocoDe(p, fid) { return p.blocos[fid] || (p.blocos[fid] = { decisao: '', principioId: '', alocacao: '', plataforma: '', testes: '' }); }

/** Módulos prontos que servem para um bloco (pelo nome). */
function modulosParaBloco(nome) {
    const n = ' ' + semAcento(nome).replace(/[^a-z0-9 ]+/g, ' ') + ' ';
    const pont = MODULOS_PRONTOS.map(([chaves, mods], i) => [chaves.filter(c => n.includes(c.includes(' ') ? c : ' ' + c) || n.includes(c)).length, i, mods]).filter(x => x[0] > 0);
    pont.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
    const out = [], vistos = new Set();
    pont.slice(0, 2).forEach(([, , mods]) => mods.forEach(([nome, descricao, alocacao]) => { const k = semAcento(nome); if (!vistos.has(k)) { vistos.add(k); out.push({ nome, descricao, alocacao }); } }));
    return out.slice(0, 7);
}

/**
 * Soluções que já existem para o bloco, na ordem de preferência: as do próprio projeto marcadas "existe pronto",
 * as já usadas pela equipe (biblioteca de projetos anteriores) e os módulos prontos do mercado.
 */
function solucoesExistentes(p, f) {
    const out = [], vistos = new Set();
    const add = (x) => { const k = semAcento(x.nome); if (!x.nome || vistos.has(k)) return; vistos.add(k); out.push(x); };
    principiosDe(p, f.id).filter(x => x.maturidade === 'mercado' && x.origem !== 'catalogo' && !/^desenvolver/i.test(x.nome))
        .forEach(x => add({ nome: x.nome, descricao: x.descricao, fonte: x.origem === 'modulo' ? (x.fonte || 'Solução existente') : 'Já neste projeto', tipo: 'projeto', principioId: x.id, alocacao: x.alocacao || '' }));
    if (typeof sugerirDaBiblioteca === 'function') sugerirDaBiblioteca(f.nome, 4).forEach(i => add({ nome: i.nome, descricao: i.descricao, fonte: `Já usada pela equipe${i.projeto ? ' no projeto ' + i.projeto : ''}`, tipo: 'biblioteca', alocacao: '' }));
    modulosParaBloco(f.nome).forEach(m => add({ nome: m.nome, descricao: m.descricao, fonte: 'Módulo pronto no mercado', tipo: 'modulo', alocacao: m.alocacao }));
    return out;
}

/** Usa uma solução existente no bloco (cria o princípio, se preciso). */
function usarSolucaoExistente(p, f, s) {
    const l = principiosDe(p, f.id);
    let x = s.principioId ? l.find(y => y.id === s.principioId) : l.find(y => semAcento(y.nome) === semAcento(s.nome));
    if (!x) {
        x = { id: uid('pr'), nome: s.nome, descricao: s.descricao || '', imagem: null, metodo: 'Repositório de projeto (Marwedel)', sugerido: true, origem: 'modulo', maturidade: 'mercado',
            concorrentes: [], fonte: s.fonte || '', imagemUrl: '', vantagens: 'Já existe e está validada: só falta o teste de integração.', desvantagens: '', alocacao: s.alocacao || '' };
        l.push(x);
    } else if (!x.maturidade) x.maturidade = 'mercado';
    const b = blocoDe(p, f.id);
    Object.assign(b, { decisao: 'reuso', principioId: x.id });
    if (!b.alocacao && (s.alocacao || x.alocacao)) b.alocacao = s.alocacao || x.alocacao;
}

/** Marca o bloco para desenvolver (princípio "Desenvolver …", TRL baixo). */
function desenvolverBloco(p, f, alocacao) {
    const l = principiosDe(p, f.id), b = blocoDe(p, f.id);
    let x = l.find(y => y.id === b.principioId && y.origem !== 'modulo') || l.find(y => /^desenvolver/i.test(y.nome));
    if (!x) {
        x = { id: uid('pr'), nome: `Desenvolver: ${f.nome.charAt(0).toLowerCase() + f.nome.slice(1)}`, descricao: '', imagem: null, metodo: 'Desenvolvimento próprio', sugerido: false, origem: 'manual',
            maturidade: 'desenvolver', concorrentes: [], fonte: '', imagemUrl: '', vantagens: '', desvantagens: '' };
        l.push(x);
    }
    Object.assign(b, { decisao: 'desenvolver', principioId: x.id });
    if (alocacao) b.alocacao = alocacao;
    else if (!b.alocacao) b.alocacao = /process|control|decid|calcul|registr|comunic|inform/.test(semAcento(f.nome)) ? 'sw' : 'hw';
}

/** A concepção do fluxo simplificado é uma só: a combinação das soluções escolhidas nos blocos. */
function sincronizarConcepcaoSimpl(p) {
    if (!fluxoSimplificado(p)) return;
    const est = estSimpl(p); if (!est) return;
    const folhas = funcoesFolha(est), escolhas = {};
    folhas.forEach(f => { const b = p.blocos[f.id]; if (b && b.principioId && principiosDe(p, f.id).some(x => x.id === b.principioId)) escolhas[f.id] = b.principioId; });
    if (!Object.keys(escolhas).length) return;
    let v = p.variantes.find(x => x.id === p.concepcao.varianteId) || p.variantes.find(x => x.simplificada);
    if (!v) { v = typeof novaVariante === 'function' ? novaVariante(p, {}) : (p.variantes.push({ id: uid('vr'), nome: 'Concepção', cor: '#409580', escolhas: {}, descricao: '' }), p.variantes[p.variantes.length - 1]); v.nome = 'Concepção por blocos'; }
    v.simplificada = true;
    v.escolhas = Object.assign({}, v.escolhas, escolhas);
    p.concepcao.varianteId = v.id;
    p.selecao.viabilidade[v.id] = Object.assign({ estado: 'viavel', razao: 'Concepção única do fluxo simplificado (soluções dos blocos).' }, p.selecao.viabilidade[v.id] || {});
}

/** Plano de testes do Modelo V. Bloco reaproveitado: só integração. Bloco a desenvolver: unidade e integração. */
function planoTestes(p) {
    const est = estSimpl(p), linhas = [];
    if (!est) return linhas;
    const folhas = funcoesFolha(est);
    const ligacoes = (f) => est.ligacoes.filter(l => l.de === f.id || l.para === f.id).map(l => l.rotulo || TIPOS_FLUXO[l.tipo]).filter(Boolean);
    folhas.forEach(f => {
        const b = p.blocos[f.id] || {}, x = b.principioId ? acharPrincipio(p, b.principioId) : null;
        const nome = `F${numeroFuncao(est, f.id)} ${f.nome}`, sol = x ? x.nome : 'solução não definida';
        const ifs = ligacoes(f), alv = ALOCACOES[b.alocacao] || '';
        if (b.decisao === 'desenvolver') {
            linhas.push({ nivel: 'Unidade', bloco: nome, teste: b.alocacao === 'sw' ? 'Teste do programa isolado (simulação, testes unitários, casos de borda)' : b.alocacao === 'hwsw' ? 'Bancada do hardware e teste do firmware isolados' : 'Bancada: medição das grandezas do bloco com instrumentos (limites de trabalho, pico e falha)', criterio: `${sol}${alv ? ' — ' + alv.toLowerCase() : ''}${b.plataforma ? ' em ' + b.plataforma : ''}` });
        }
        linhas.push({ nivel: 'Integração', bloco: nome, teste: `Ligar ${b.decisao === 'reuso' ? 'o módulo existente' : 'o bloco'} aos vizinhos e conferir ${ifs.length ? 'as interfaces: ' + ifs.join(', ') : 'as interfaces (sinais, energia, protocolo e tempos)'}`,
            criterio: b.decisao === 'reuso' ? `${sol}: solução existente — só falta este teste` : b.testes || 'Sinais e tempos dentro do especificado' });
    });
    (typeof especsUsadas === 'function' ? especsUsadas(p) : p.especificacoes).filter(e => !e.ehCusto && (e.descricao || '').trim()).forEach(e => {
        linhas.push({ nivel: 'Sistema', bloco: 'Sistema integrado', teste: `Verificar: ${e.descricao}${e.avaliacao ? ' (' + e.avaliacao + ')' : ''}`, criterio: e.meta ? `Meta ${e.meta}${e.unidade ? ' ' + e.unidade : ''}` : 'Meta da especificação' });
    });
    linhas.push({ nivel: 'Aceitação', bloco: 'Uso', teste: 'Uso real pelo cliente nas condições do campo ou da instalação', criterio: 'Cliente aprova; especificações confirmadas em uso' });
    linhas.push({ nivel: 'Aceitação', bloco: 'Mau uso', teste: 'Entradas fora da faixa, falta e retorno de energia, cabo ou sensor desligado, comandos errados do operador', criterio: 'Falha segura, sem dano, com aviso ao usuário' });
    return linhas;
}

function htmlPlanoTestes(p) {
    const l = planoTestes(p);
    if (!l.length) return '';
    const cont = n => l.filter(x => x.nivel === n).length;
    return `<section class="card plano-testes"><div class="card-topo"><h2>Plano de testes (Modelo V)</h2></div>
        <p class="nota">Unidade ${cont('Unidade')} · integração ${cont('Integração')} · sistema ${cont('Sistema')} · aceitação ${cont('Aceitação')}. Blocos com solução existente não precisam de teste de unidade: só o de integração. Os testes de sistema seguem as especificações; os de aceitação incluem uso e mau uso.</p>
        <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Nível</th><th>Bloco</th><th>Teste</th><th>Critério</th></tr></thead><tbody>
        ${l.map(x => `<tr><td><b>${esc(x.nivel)}</b></td><td>${esc(x.bloco)}</td><td>${esc(x.teste)}</td><td>${esc(x.criterio)}</td></tr>`).join('')}</tbody></table></div></section>`;
}

// ============================================================================
// SITUAÇÃO E PENDÊNCIAS NO FLUXO SIMPLIFICADO
// ============================================================================

function statusSimplificado(p, st) {
    const est = estSimpl(p), folhas = est ? funcoesFolha(est) : [];
    const s = (feito, andamento, resumo) => ({ estado: feito ? 'feito' : andamento ? 'andamento' : 'vazio', resumo });
    const dec = folhas.filter(f => { const b = p.blocos[f.id]; return b && b.decisao && b.principioId; });
    const reuso = dec.filter(f => p.blocos[f.id].decisao === 'reuso').length;
    const out = {
        escopo: s(p.especificacoes.length > 0 && p.formulacao.trim(), p.especificacoes.length || p.formulacao.trim(), `${p.especificacoes.length} especificação(ões)`),
        blocos: s(folhas.length > 0 && dec.length === folhas.length && dec.every(f => p.blocos[f.id].decisao === 'reuso' || p.blocos[f.id].alocacao), dec.length > 0,
            folhas.length ? `${dec.length}/${folhas.length} bloco(s) com solução · ${reuso} reaproveitado(s)` : 'monte o diagrama de blocos')
    };
    ['principios', 'matriz', 'selecao'].forEach(id => { out[id] = s(true, true, 'não usado no fluxo simplificado'); });
    return out;
}

{
    const pendenciasCompleto = pendencias;
    // eslint-disable-next-line no-global-assign
    pendencias = function (p) {
        const l = pendenciasCompleto(p);
        if (!fluxoSimplificado(p)) return l;
        const out = l.filter(x => !['principios', 'matriz', 'selecao'].includes(x.etapa) && !/^Abstração orientada/.test(x.texto) && !/matriz morfológica|Nenhuma concepção escolhida/.test(x.texto));
        const est = estSimpl(p);
        if (est) {
            const folhas = funcoesFolha(est);
            const sem = folhas.filter(f => { const b = p.blocos[f.id]; return !b || !b.decisao || !b.principioId; });
            if (sem.length) out.push({ nivel: 'alta', texto: `Blocos sem solução (usar uma existente ou desenvolver): ${sem.map(f => f.nome).join('; ')}.`, etapa: 'blocos' });
            const semAloc = folhas.filter(f => { const b = p.blocos[f.id]; return b && b.decisao === 'desenvolver' && !b.alocacao; });
            if (semAloc.length) out.push({ nivel: 'media', texto: `Blocos a desenvolver sem dizer se são hardware ou software: ${semAloc.map(f => f.nome).join('; ')}.`, etapa: 'blocos' });
            const comSug = folhas.filter(f => { const b = p.blocos[f.id]; return b && b.decisao === 'desenvolver' && solucoesExistentes(p, f).some(x => x.tipo !== 'projeto'); });
            if (comSug.length) out.push({ nivel: 'info', texto: `Já existe solução pronta para blocos marcados para desenvolver: ${comSug.map(f => f.nome).join('; ')}. Reaproveitar reduz o risco: sobra só o teste de integração.`, etapa: 'blocos' });
        }
        return out;
    };
}

// ============================================================================
// INÍCIO: ESCOLHA DO FLUXO
// ============================================================================

function htmlEscolhaFluxo(p) {
    if (!TIPOS_SIMPLIFICAVEIS.includes(p.tipoProjeto) && !fluxoSimplificado(p)) return '';
    const s = fluxoSimplificado(p);
    return `<div class="tipo-projeto escolha-fluxo"><span class="tipo-rotulo">Fluxo do projeto:</span>
        <div class="tipos" role="radiogroup" aria-label="Fluxo do projeto">
            <button type="button" role="radio" aria-checked="${!s}" class="tipo ${s ? '' : 'ativo'}" data-acao="fluxo" data-fluxo="">Completo (Pahl, Reis): matriz morfológica e seleção</button>
            <button type="button" role="radio" aria-checked="${s}" class="tipo ${s ? 'ativo' : ''}" data-acao="fluxo" data-fluxo="simplificado">⚡ Simplificado (Marwedel): blocos, reuso e hardware × software</button></div>
        <small>O simplificado tem menos etapas: diagrama de blocos, solução de cada bloco (sugere usar o que já existe, que só precisa do teste de integração) e plano de testes do Modelo V.</small></div>`;
}

Object.assign(ACOES, {
    'fluxo': b => {
        PC.p.fluxo = b.dataset.fluxo === 'simplificado' ? 'simplificado' : '';
        if (fluxoSimplificado(PC.p)) prepararBlocosDoProjeto(PC.p);
        salvar(); renderPagina(true);
        avisar(fluxoSimplificado(PC.p) ? 'Fluxo simplificado: as etapas agora são especificação, função global, diagrama de blocos, soluções dos blocos, concepção e plano de testes.' : 'Fluxo completo: matriz morfológica e seleção entre concepções.', 'ok', 6000);
    },
    'blk-usar': b => {
        const p = PC.p, est = estSimpl(p), f = est && est.nos.find(n => n.id === b.dataset.f);
        if (!f) return;
        const s = solucoesExistentes(p, f)[+b.dataset.i];
        if (!s) return;
        usarSolucaoExistente(p, f, s); sincronizarConcepcaoSimpl(p); salvar(); renderPagina(true);
        avisar(`"${s.nome}" em ${f.nome}: solução existente, falta só o teste de integração.`, 'ok', 5000);
    },
    'blk-outra': b => {
        const p = PC.p, est = estSimpl(p), f = est && est.nos.find(n => n.id === b.dataset.f);
        const i = document.getElementById('blk-outra-' + b.dataset.f), nome = i ? i.value.trim() : '';
        if (!f || !nome) { avisar('Escreva o nome da solução que já existe (ex.: o módulo ou a placa usada antes).', 'erro'); return; }
        usarSolucaoExistente(p, f, { nome, descricao: '', fonte: 'Informada pela equipe', alocacao: '' }); sincronizarConcepcaoSimpl(p); salvar(); renderPagina(true);
    },
    'blk-desenvolver': b => {
        const p = PC.p, est = estSimpl(p), f = est && est.nos.find(n => n.id === b.dataset.f);
        if (!f) return;
        desenvolverBloco(p, f, b.dataset.aloc || ''); sincronizarConcepcaoSimpl(p); salvar(); renderPagina(true);
    },
    'blk-limpar': b => { const bl = PC.p.blocos[b.dataset.f]; if (bl) Object.assign(bl, { decisao: '', principioId: '' }); salvar(); renderPagina(true); },
    'blk-sugestoes': () => {
        const p = PC.p, est = estSimpl(p); if (!est) return;
        const n = aplicarSugestoesBlocos(p);
        sincronizarConcepcaoSimpl(p); salvar(); renderPagina(true);
        avisar(n.reuso + n.dev ? `${n.reuso} bloco(s) com solução existente e ${n.dev} para desenvolver. Revise.` : 'Todos os blocos já têm decisão.', 'ok', 6000);
    }
});

/** Ao entrar no fluxo simplificado: blocos que já têm a concepção escolhida herdam a decisão. */
function prepararBlocosDoProjeto(p) {
    const est = estSimpl(p); if (!est) return;
    const v = p.variantes.find(x => x.id === p.concepcao.varianteId);
    funcoesFolha(est).forEach(f => {
        const b = blocoDe(p, f.id); if (b.decisao) return;
        const x = v && v.escolhas[f.id] ? acharPrincipio(p, v.escolhas[f.id]) : null;
        if (!x) return;
        b.principioId = x.id; b.decisao = x.maturidade === 'mercado' ? 'reuso' : 'desenvolver';
    });
}

/** Blocos sem decisão: a primeira solução existente, se houver; senão, desenvolver. Devolve as contagens. */
function aplicarSugestoesBlocos(p) {
    const est = estSimpl(p), n = { reuso: 0, dev: 0 };
    if (!est) return n;
    funcoesFolha(est).forEach(f => {
        const b = blocoDe(p, f.id); if (b.decisao) return;
        const s = solucoesExistentes(p, f)[0];
        if (s) { usarSolucaoExistente(p, f, s); n.reuso++; } else { desenvolverBloco(p, f); n.dev++; }
    });
    return n;
}

// ============================================================================
// PÁGINA: SOLUÇÕES DOS BLOCOS
// ============================================================================

PAGINAS.blocos = {
    titulo: 'Soluções dos blocos',
    sub: TITULOS_SIMPL.blocos[1],
    render(p) {
        const est = estSimpl(p), folhas = est ? funcoesFolha(est) : [];
        if (!folhas.length) return `<section class="card">${vazio('Monte primeiro o <a href="#/estrutura">diagrama de blocos</a> (use o modelo pronto de automação ou de sistema elétrico).')}</section>`;
        const dec = folhas.filter(f => (p.blocos[f.id] || {}).decisao);
        const reuso = folhas.filter(f => (p.blocos[f.id] || {}).decisao === 'reuso').length;
        const cards = folhas.map(f => cartaoBloco(p, est, f)).join('');
        return `${dica(`<ol>
            <li><b>Já existe?</b> Para cada bloco, o sistema procura soluções prontas: as que a equipe já usou em outros projetos (biblioteca) e módulos do mercado. <b>Se existir, use</b>: o bloco já está validado e só precisa do teste de integração.</li>
            <li><b>Não existe:</b> marque para desenvolver e diga se é <b>hardware</b>, <b>software</b> ou os dois, e em que plataforma roda (mapeamento da aplicação, Marwedel).</li>
            <li>A concepção é montada sozinha com essas escolhas; o plano de testes (Modelo V) sai na etapa 5.</li></ol>`, 'Como fazer (Marwedel)')}
        <section class="card"><div class="card-topo"><h2>Resumo</h2>${dec.length < folhas.length ? '<button type="button" class="btn btn-primary btn-sm" data-acao="blk-sugestoes">Usar as sugestões nos blocos sem decisão</button>' : '<span class="etapa-selo-ok">✓ todos os blocos com solução</span>'}</div>
            <p class="nota">${folhas.length} bloco(s): <b>${reuso}</b> com solução existente (só teste de integração), <b>${dec.length - reuso}</b> a desenvolver, <b>${folhas.length - dec.length}</b> sem decisão.</p>
            ${htmlTabelaMapeamento(p, est, folhas)}</section>
        ${cards}`;
    }
};

function htmlTabelaMapeamento(p, est, folhas) {
    return `<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Bloco</th><th>Solução</th><th>Origem</th><th>Hardware × software</th><th>Plataforma</th></tr></thead><tbody>
        ${folhas.map(f => { const b = p.blocos[f.id] || {}, x = b.principioId ? acharPrincipio(p, b.principioId) : null;
            return `<tr><td><a href="#bl-${escAttr(f.id)}" data-acao="ir-bloco" data-f="${escAttr(f.id)}">F${esc(numeroFuncao(est, f.id))} ${esc(f.nome)}</a></td><td>${x ? esc(x.nome) : '<span class="falta">sem decisão</span>'}</td>
                <td>${b.decisao === 'reuso' ? '♻ existente' : b.decisao === 'desenvolver' ? '🛠 desenvolver' : '—'}</td><td>${esc(ALOCACOES[b.alocacao] || '—')}</td><td>${esc(b.plataforma || '—')}</td></tr>`; }).join('')}</tbody></table></div>`;
}
ACOES['ir-bloco'] = b => { const c = document.getElementById('bl-' + b.dataset.f); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

function cartaoBloco(p, est, f) {
    const b = p.blocos[f.id] || {}, x = b.principioId ? acharPrincipio(p, b.principioId) : null;
    const sug = solucoesExistentes(p, f), fid = escAttr(f.id);
    const melhor = !b.decisao && sug[0];
    const sel = `<label>Hardware × software <select data-campo="blocos.${fid}.alocacao" data-rerender><option value="">—</option>${Object.entries(ALOCACOES).map(([k, n]) => `<option value="${k}" ${b.alocacao === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`;
    let corpo = '';
    if (b.decisao === 'reuso' && x) {
        corpo = `<p class="bloco-escolha">♻ <b>${esc(x.nome)}</b> — solução existente${x.fonte ? ' (' + esc(x.fonte) + ')' : ''}. <span class="etapa-selo-ok">Falta só o teste de integração</span></p>
            <div class="grade-campos">${sel}<label>Onde entra / versão usada <input type="text" data-campo="blocos.${fid}.plataforma" value="${escAttr(b.plataforma)}" placeholder="ex.: placa principal, versão 1.2 do módulo" maxlength="300"></label></div>`;
    } else if (b.decisao === 'desenvolver' && x) {
        corpo = `<p class="bloco-escolha">🛠 <b>Desenvolver</b>${sug.some(s => s.tipo !== 'projeto') ? ` — <span class="falta">existe solução pronta (abaixo); reaproveitar reduz o risco</span>` : ''}</p>
            <div class="grade-campos"><label>O que será desenvolvido <input type="text" data-campo="principios.${fid}#${escAttr(x.id)}.nome" value="${escAttr(x.nome)}" maxlength="160"></label>${sel}
            <label>Plataforma (onde roda) <input type="text" data-campo="blocos.${fid}.plataforma" value="${escAttr(b.plataforma)}" placeholder="ex.: ESP32, CLP, placa própria" maxlength="300"></label>
            <label>Como testar este bloco (unidade) <input type="text" data-campo="blocos.${fid}.testes" value="${escAttr(b.testes)}" placeholder="ex.: bancada com fonte e osciloscópio; simulação no SPICE" maxlength="1000"></label></div>`;
    }
    const lista = sug.length ? `<${b.decisao ? 'details' : 'div'} class="bloco-sugestoes">${b.decisao ? `<summary>Outras soluções que já existem (${sug.length})</summary>` : '<b>💡 Soluções que já existem para este bloco</b>'}
        <ul>${sug.map((s, i) => `<li class="${x && semAcento(x.nome) === semAcento(s.nome) ? 'escolhida' : ''}"><b>${esc(s.nome)}</b> <small>${esc(s.fonte)}${s.alocacao ? ' · ' + esc(ALOCACOES[s.alocacao]) : ''}</small>${s.descricao ? `<br><span class="nota">${esc(s.descricao)}</span>` : ''}
            ${x && semAcento(x.nome) === semAcento(s.nome) ? '' : `<button type="button" class="btn ${i === 0 && !b.decisao ? 'btn-primary' : 'btn-secondary'} btn-sm" data-acao="blk-usar" data-f="${fid}" data-i="${i}">Usar</button>`}</li>`).join('')}</ul></${b.decisao ? 'details' : 'div'}>` : '<p class="nota">Nenhuma solução pronta conhecida para este bloco.</p>';
    return `<section class="card bloco-simpl" id="bl-${fid}">
        <div class="card-topo"><h2><span class="num-f">F${esc(numeroFuncao(est, f.id))}</span> ${esc(f.nome)}</h2>
            <div class="botoes">${b.decisao !== 'desenvolver' ? `<button type="button" class="btn btn-secondary btn-sm" data-acao="blk-desenvolver" data-f="${fid}">🛠 Desenvolver</button>` : ''}${b.decisao ? `<button type="button" class="btn btn-link btn-sm" data-acao="blk-limpar" data-f="${fid}">desfazer</button>` : ''}</div></div>
        ${melhor ? `<p class="aviso-inline">💡 Já existe solução para este bloco: <b>${esc(melhor.nome)}</b> (${esc(melhor.fonte)}). Sugestão: usar e fazer só o teste de integração.</p>` : ''}
        ${corpo}${lista}
        <div class="campo-inline bloco-outra"><input type="text" id="blk-outra-${fid}" placeholder="Outra solução que já existe (módulo, placa ou programa usado antes)" maxlength="120"><button type="button" class="btn btn-secondary btn-sm" data-acao="blk-outra" data-f="${fid}">Usar esta</button></div>
    </section>`;
}

// ============================================================================
// CONCEPÇÃO, PRELIMINAR, PREENCHIMENTO AUTOMÁTICO, RELATÓRIO E GESTÃO
// ============================================================================

{
    const renderConcepcao = PAGINAS.concepcao.render;
    PAGINAS.concepcao.render = function (p) {
        if (!fluxoSimplificado(p)) return renderConcepcao.call(this, p);
        sincronizarConcepcaoSimpl(p);
        if (!p.variantes.length) return `<section class="card">${vazio('Escolha a solução de cada bloco na <a href="#/blocos">etapa 4</a>: a concepção é montada sozinha.')}</section>`;
        return renderConcepcao.call(this, p) + htmlPlanoTestes(p);
    };
    if (PAGINAS['p-prototipo']) {
        const renderProto = PAGINAS['p-prototipo'].render;
        PAGINAS['p-prototipo'].render = function (p) { return renderProto.call(this, p) + (fluxoSimplificado(p) ? htmlPlanoTestes(p) : ''); };
    }
}

if (typeof preencherTudo === 'function') {
    const preencherCompleto = preencherTudo;
    // eslint-disable-next-line no-global-assign
    preencherTudo = function (p) {
        if (!fluxoSimplificado(p)) return preencherCompleto(p);
        const antes = { variantes: p.variantes.map(v => v.id), passa: p.selecao.passa.perguntas.length, crit: p.selecao.avaliacao.criterios.length };
        const abst = p.abstracao.slice();
        const feito = preencherCompleto(p);
        // o fluxo simplificado não usa abstração, matriz e seleção: desfaz o que o preenchimento completo criou nelas
        p.abstracao = abst;
        p.variantes = p.variantes.filter(v => antes.variantes.includes(v.id));
        if (!antes.passa) p.selecao.passa.perguntas = [];
        if (!antes.crit) p.selecao.avaliacao.criterios = [];
        const f2 = feito.filter(x => !['matriz', 'selecao', 'principios'].includes(x.etapa) && !/abstração/i.test(x.texto));
        const n = aplicarSugestoesBlocos(p);
        sincronizarConcepcaoSimpl(p);
        if (n.reuso) f2.push({ etapa: 'blocos', texto: `${n.reuso} bloco(s) com solução que já existe (só falta o teste de integração).` });
        if (n.dev) f2.push({ etapa: 'blocos', texto: `${n.dev} bloco(s) para desenvolver: diga se é hardware ou software e a plataforma.` });
        p.ultimoPreenchimento = f2.length ? { em: new Date().toISOString(), itens: f2 } : p.ultimoPreenchimento;
        return f2;
    };
}

/** Seções do relatório no fluxo simplificado (no lugar de princípios, matriz e seleção). */
function secoesRelatorioSimpl(p) {
    const est = estSimpl(p), folhas = est ? funcoesFolha(est) : [];
    const blocos = folhas.length ? `<p>Fluxo simplificado de Marwedel: para cada bloco, usar uma solução que já existe (validada, só falta o teste de integração) ou desenvolver, mapeando em hardware ou software.</p>
        <table><thead><tr><th>Bloco</th><th>Solução</th><th>Origem</th><th>Hardware × software</th><th>Plataforma</th></tr></thead><tbody>
        ${folhas.map(f => { const b = p.blocos[f.id] || {}, x = b.principioId ? acharPrincipio(p, b.principioId) : null;
            return `<tr><td>F${esc(numeroFuncao(est, f.id))} ${esc(f.nome)}</td><td>${x ? esc(x.nome) : '—'}</td><td>${b.decisao === 'reuso' ? 'existente' + (x && x.fonte ? ' (' + esc(x.fonte) + ')' : '') : b.decisao === 'desenvolver' ? 'desenvolver' : '—'}</td><td>${esc(ALOCACOES[b.alocacao] || '—')}</td><td>${esc(b.plataforma || '—')}</td></tr>`; }).join('')}</tbody></table>` : '';
    const l = planoTestes(p);
    const testes = l.length ? `<table><thead><tr><th>Nível</th><th>Bloco</th><th>Teste</th><th>Critério</th></tr></thead><tbody>${l.map(x => `<tr><td>${esc(x.nivel)}</td><td>${esc(x.bloco)}</td><td>${esc(x.teste)}</td><td>${esc(x.criterio)}</td></tr>`).join('')}</tbody></table>` : '';
    return { blocos, testes };
}

if (typeof exportarParaGestao === 'function') {
    const exportarCompleto = exportarParaGestao;
    // eslint-disable-next-line no-global-assign
    exportarParaGestao = function (p) {
        const r = exportarCompleto.apply(this, arguments);
        if (!fluxoSimplificado(p) || !r) return r;
        const est = estSimpl(p), folhas = est ? funcoesFolha(est) : [];
        const reuso = folhas.filter(f => (p.blocos[f.id] || {}).decisao === 'reuso').length, dev = folhas.filter(f => (p.blocos[f.id] || {}).decisao === 'desenvolver').length;
        r.fluxo = 'simplificado';
        r.planoTestes = planoTestes(p);
        const c = r.conceitual && r.conceitual.concepcoes.find(x => x.selecionada);
        if (c) c.avaliacao = [`Fluxo simplificado (Marwedel): ${reuso} bloco(s) com solução existente (só teste de integração) e ${dev} a desenvolver`, c.avaliacao].filter(Boolean).join('; ');
        return r;
    };
}

// salvar mantém a concepção dos blocos em dia
{
    const salvarAntesSimpl = PC.salvar;
    PC.salvar = function () {
        try { partesDo(this.raiz).forEach(x => { if (fluxoSimplificado(x)) sincronizarConcepcaoSimpl(x); }); } catch (e) { console.warn('fluxo simplificado', e); }
        return salvarAntesSimpl.apply(this, arguments);
    };
}

// ==== js/desenvolvimento.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * DESENVOLVIMENTO DOS BLOCOS (fluxo simplificado): cada bloco que não tem solução pronta segue o método da sua natureza,
 * como reunido na tese e na dissertação de Sigales (2025, seção 2.1; 2021):
 * - circuito: ciclo de projeto elétrico de Nilsson e Riedel adaptado ao modelo de consenso — conceito (transdutores,
 *   diagrama de blocos) → modelo do circuito → simulação (SPICE, Simulink, LabVIEW, Xcos) → protótipo físico (componentes
 *   pelos limites de trabalho, de pico e de falha, com fator de segurança) → medição em bancada; repete até atender e volta
 *   ao modelo quando o protótipo não atende nem com refinamento;
 * - controle: os 6 passos de Nise — sistema físico e especificações → diagrama de blocos → esquema → modelo matemático
 *   (Laplace ou espaço de estados, com parâmetros levantados em laboratório) → redução do diagrama → análise, projeto e
 *   teste (degrau, rampa, senoide; sensibilidade e robustez); requisitos conflitantes levam a reespecificar;
 * - software: testes de unidade (Marwedel) antes da integração.
 * Blocos com solução existente não passam por aqui: só têm o teste de integração.
 */

'use strict';

const METODOS_DEV = {
    circuito: { nome: 'Circuito — Nilsson e Riedel', curto: 'circuito' },
    controle: { nome: 'Controle — Nise (6 passos)', curto: 'controle' },
    software: { nome: 'Software — testes de unidade', curto: 'software' }
};
const FERRAMENTAS_SIM = ['SPICE / LTspice', 'Simulink', 'LabVIEW', 'Xcos (Scilab)', 'Proteus', 'Outra'];
const ETAPAS_ITER = { modelo: 'Modelo do circuito', simulacao: 'Simulação', prototipo: 'Protótipo físico', bancada: 'Medição em bancada', unidade: 'Teste de unidade' };
const DECISOES_ITER = { refinar: 'Refinar o protótipo e medir de novo', 'voltar-modelo': 'Voltar ao modelo do circuito', concluido: 'Atende: pronto para a integração' };
const ENTRADAS_NISE = { degrau: 'Degrau', rampa: 'Rampa', senoide: 'Senoide' };
const REF_NILSSON = 'NILSSON, J. W.; RIEDEL, S. A. <i>Circuitos elétricos</i>. 10. ed. São Paulo: Pearson, 2016.';
const REF_NISE = 'NISE, N. S. <i>Engenharia de sistemas de controle</i>. 7. ed. Rio de Janeiro: LTC, 2017.';

// a nova etapa entra depois das soluções dos blocos
if (typeof ETAPAS_SIMPL !== 'undefined' && !ETAPAS_SIMPL.some(e => e[0] === 'desenvolvimento')) {
    const i = ETAPAS_SIMPL.findIndex(e => e[0] === 'blocos');
    ETAPAS_SIMPL.splice(i + 1, 0, ['desenvolvimento', '', 'Desenvolvimento dos blocos']);
    ETAPAS_SIMPL.forEach((e, k) => { e[1] = String(k + 1); });
    TITULOS_SIMPL.desenvolvimento = ['Desenvolvimento dos blocos', 'Os blocos sem solução pronta: circuito pelo ciclo de Nilsson e Riedel, controle pelos 6 passos de Nise e software com testes de unidade. Os reaproveitados não entram aqui.'];
}

function devDe(b) { if (!b.dev || !b.dev.circuito) b.dev = normalizarDevBloco(b.dev); return b.dev; }
function metodoSugerido(f, b) {
    const n = semAcento(f.nome);
    if (/control|regul|malha|pid|posicion|velocidade|temperatura/.test(n)) return 'controle';
    if (b.alocacao === 'sw' || /process|registr|comunic|inform|calcul|decid/.test(n)) return 'software';
    return 'circuito';
}
function metodoDe(f, b) { return b.metodo || metodoSugerido(f, b); }
function blocosADesenvolver(p) {
    const est = estSimpl(p); if (!est) return [];
    return funcoesFolha(est).filter(f => (p.blocos[f.id] || {}).decisao === 'desenvolver');
}
const numSeg = t => { const m = String(t ?? '').replace(',', '.').match(/-?\d+(?:\.\d+)?/); return m ? +m[0] : null; };
/** Fator de segurança do componente = limite de falha ÷ valor de pico (ou de trabalho, sem pico). */
function fatorSeguranca(c) { const f = numSeg(c.falha), b = numSeg(c.pico) ?? numSeg(c.trabalho); return f && b ? f / b : null; }

/** Situação do desenvolvimento de um bloco: { feito, andamento, texto }. */
function situacaoDev(f, b) {
    const d = devDe(b), m = metodoDe(f, b), it = d.iteracoes, ult = it[it.length - 1];
    if (m === 'controle') {
        const k = d.controle, passos = [k.sistema, k.diagrama, k.esquema, k.modelo, k.reducao, k.projeto].filter(x => x.trim()).length;
        if (k.conflito && !k.reespecificacao.trim()) return { feito: false, andamento: true, texto: 'requisitos conflitantes: reespecificar' };
        const ok = k.testes.length && k.testes.every(t => t.atende === 'ok');
        return { feito: !!ok && passos === 6, andamento: passos > 0 || k.testes.length > 0, texto: `${passos}/6 passos · ${k.testes.filter(t => t.atende === 'ok').length}/${k.testes.length} teste(s) ok` };
    }
    const okIt = it.some(x => x.atende === 'ok' && (m === 'software' || x.etapa === 'bancada'));
    const texto = !it.length ? (m === 'software' ? 'sem testes de unidade' : 'sem iterações') : ult.atende === 'x' ? (ult.decisao === 'voltar-modelo' ? 'voltar ao modelo do circuito' : 'não atende: refinar') : okIt ? 'atende' : 'em teste';
    const ini = m === 'software' ? d.software.testes.trim() : (d.circuito.modelo.trim() || d.circuito.conceito.trim());
    return { feito: okIt && !(ult && ult.atende === 'x'), andamento: !!(ini || it.length), texto: `${it.length} iteração(ões) · ${texto}` };
}

// ---------------------------------------------------------------- situação da etapa e pendências
{
    const stBase = statusSimplificado;
    // eslint-disable-next-line no-global-assign
    statusSimplificado = function (p, st) {
        const out = stBase(p, st);
        const fs = blocosADesenvolver(p);
        if (!fs.length) out.desenvolvimento = { estado: (out.blocos || {}).estado === 'feito' ? 'feito' : 'vazio', resumo: 'nenhum bloco a desenvolver (todos com solução existente)' };
        else {
            const sit = fs.map(f => situacaoDev(f, p.blocos[f.id]));
            out.desenvolvimento = { estado: sit.every(x => x.feito) ? 'feito' : sit.some(x => x.andamento) ? 'andamento' : 'vazio', resumo: `${sit.filter(x => x.feito).length}/${fs.length} bloco(s) desenvolvido(s) e testado(s)` };
        }
        return out;
    };
    const pendBase = pendencias;
    // eslint-disable-next-line no-global-assign
    pendencias = function (p) {
        const l = pendBase(p);
        if (!fluxoSimplificado(p)) return l;
        blocosADesenvolver(p).forEach(f => {
            const b = p.blocos[f.id], s = situacaoDev(f, b), d = devDe(b);
            if (metodoDe(f, b) === 'controle' && d.controle.conflito && !d.controle.reespecificacao.trim()) l.push({ nivel: 'alta', texto: `${f.nome}: requisitos de controle conflitantes — reespecificar (Nise).`, etapa: 'desenvolvimento' });
            else if (!s.feito) l.push({ nivel: 'media', texto: `${f.nome}: desenvolvimento ${s.texto}.`, etapa: 'desenvolvimento' });
        });
        return l;
    };
    // teste de unidade do plano de testes conforme o método
    const planoBase = planoTestes;
    // eslint-disable-next-line no-global-assign
    planoTestes = function (p) {
        const l = planoBase(p), est = estSimpl(p);
        if (!est) return l;
        blocosADesenvolver(p).forEach(f => {
            const b = p.blocos[f.id], d = devDe(b), m = metodoDe(f, b), nome = `F${numeroFuncao(est, f.id)} ${f.nome}`;
            const x = l.find(y => y.nivel === 'Unidade' && y.bloco === nome);
            if (!x) return;
            if (m === 'circuito') x.teste = `Ciclo de Nilsson e Riedel: simulação${d.circuito.ferramenta ? ' (' + d.circuito.ferramenta + ')' : ''} e medição em bancada; componentes dentro dos limites de trabalho, pico e falha`;
            else if (m === 'controle') x.teste = `Nise: respostas a ${[...new Set(d.controle.testes.map(t => ENTRADAS_NISE[t.entrada]))].join(', ').toLowerCase() || 'degrau, rampa e senoide'}; sensibilidade e robustez`;
            else if (d.software.testes.trim()) x.teste = `Testes de unidade: ${d.software.testes.trim()}`;
            x.criterio = `${x.criterio} · ${situacaoDev(f, b).texto}`;
        });
        return l;
    };
}

// ---------------------------------------------------------------- página
PAGINAS.desenvolvimento = {
    titulo: 'Desenvolvimento dos blocos',
    sub: TITULOS_SIMPL.desenvolvimento ? TITULOS_SIMPL.desenvolvimento[1] : '',
    render(p) {
        const est = estSimpl(p), fs = blocosADesenvolver(p);
        if (!est || !Object.keys(p.blocos).length) return `<section class="card">${vazio('Decida primeiro a solução de cada bloco na etapa <a href="#/blocos">Soluções dos blocos</a>.')}</section>`;
        if (!fs.length) return `<section class="card">${vazio('Todos os blocos usam soluções que já existem: não há o que desenvolver, só os testes de integração (veja o plano de testes na concepção).')}</section>`;
        return `${dica(`<ul><li><b>Circuito (Nilsson e Riedel):</b> conceito com transdutores e diagrama de blocos → modelo do circuito → simulação → protótipo físico (componentes pelos limites de trabalho, de pico e de falha) → medição em bancada. Repita até atender; se o protótipo não atende nem com refinamento, volte ao modelo.</li>
            <li><b>Controle (Nise):</b> 1 sistema físico e especificações → 2 diagrama de blocos → 3 esquema → 4 modelo matemático (parâmetros levantados em laboratório) → 5 redução → 6 análise, projeto e teste. Requisitos conflitantes: reespecificar.</li>
            <li><b>Software:</b> testes de unidade antes da integração (Marwedel).</li></ul>`, 'Como fazer')}
            <section class="card"><div class="card-topo"><h2>Resumo</h2></div><div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Bloco</th><th>Método</th><th>Situação</th></tr></thead><tbody>
            ${fs.map(f => { const b = p.blocos[f.id], s = situacaoDev(f, b); return `<tr><td><a href="#dv-${escAttr(f.id)}" data-acao="ir-dev" data-f="${escAttr(f.id)}">F${esc(numeroFuncao(est, f.id))} ${esc(f.nome)}</a></td><td>${esc(METODOS_DEV[metodoDe(f, b)].nome)}</td><td>${s.feito ? '<span class="etapa-selo-ok">✓ atende</span>' : esc(s.texto)}</td></tr>`; }).join('')}
            </tbody></table></div></section>
            ${fs.map(f => cartaoDev(p, est, f)).join('')}`;
    }
};

const campoDev = (cam, rot, val, op = {}) => op.area
    ? `<label class="${op.largo ? 'largo' : ''}">${rot}<textarea rows="${op.linhas || 2}" data-campo="${cam}" placeholder="${escAttr(op.ph || '')}">${esc(val)}</textarea></label>`
    : `<label>${rot}<input type="text" data-campo="${cam}" value="${escAttr(val)}" placeholder="${escAttr(op.ph || '')}" maxlength="${op.max || 300}"></label>`;
const selDev = (cam, val, opcoes, rerender = true) => `<select data-campo="${cam}" ${rerender ? 'data-rerender' : ''}>${Object.entries(opcoes).map(([k, t]) => `<option value="${k}" ${val === k ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`;

function cartaoDev(p, est, f) {
    const b = p.blocos[f.id], d = devDe(b), m = metodoDe(f, b), fid = escAttr(f.id), base = `blocos.${fid}.dev`, s = situacaoDev(f, b);
    const x = b.principioId ? acharPrincipio(p, b.principioId) : null;
    let corpo = '';
    if (m === 'circuito') {
        const c = d.circuito;
        corpo = `<ol class="passos-dev">
            <li><b>Conceito</b>${campoDev(`${base}.circuito.conceito`, 'Transdutores e diagrama de blocos do circuito', c.conceito, { area: true, ph: 'ex.: sensor → amplificador → filtro → ADC' })}</li>
            <li><b>Modelo do circuito</b>${campoDev(`${base}.circuito.modelo`, 'Topologia, equações e valores dos componentes', c.modelo, { area: true, linhas: 3 })}</li>
            <li><b>Simulação</b><div class="grade-campos"><label>Ferramenta ${selDev(`${base}.circuito.ferramenta`, c.ferramenta, Object.fromEntries([['', '—']].concat(FERRAMENTAS_SIM.map(t => [t, t]))), false)}</label>
                ${campoDev(`${base}.circuito.simulacao`, 'Resultado da simulação', c.simulacao, { area: true })}</div></li>
            <li><b>Protótipo físico: componentes pelos limites</b>
                <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Componente</th><th>Grandeza</th><th>Trabalho</th><th>Pico</th><th>Falha</th><th>Fator de segurança</th><th></th></tr></thead><tbody>
                ${c.componentes.map(k => { const fs = fatorSeguranca(k); return `<tr>${['componente', 'grandeza', 'trabalho', 'pico', 'falha'].map(a => `<td><input type="text" data-campo="${base}.circuito.componentes#${escAttr(k.id)}.${a}" value="${escAttr(k[a])}" aria-label="${a}" maxlength="120"></td>`).join('')}
                    <td class="${fs !== null && fs < 1.5 ? 'falta' : ''}">${fs === null ? '—' : fs.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}${fs !== null && fs < 1.5 ? ' (baixo)' : ''}</td>
                    <td><button type="button" class="btn btn-link btn-sm" data-acao="dev-del" data-f="${fid}" data-lista="componentes" data-id="${escAttr(k.id)}" aria-label="Remover">✕</button></td></tr>`; }).join('')}
                </tbody></table></div><button type="button" class="btn btn-secondary btn-sm" data-acao="dev-add" data-f="${fid}" data-lista="componentes">+ Componente</button>
                <p class="nota">Ex.: MOSFET · tensão dreno-fonte · trabalho 24 V · pico 36 V · falha 60 V → fator 1,67. Abaixo de 1,5 o sistema avisa.</p></li>
            <li><b>Medição em bancada</b> — registre cada volta do ciclo abaixo.</li></ol>`;
    } else if (m === 'controle') {
        const k = d.controle;
        corpo = `<ol class="passos-dev">
            <li><b>Sistema físico e especificações</b>${campoDev(`${base}.controle.sistema`, 'Planta, atuador, sensor e requisitos (tempo de acomodação, sobressinal, erro em regime)', k.sistema, { area: true })}</li>
            <li><b>Diagrama de blocos</b>${campoDev(`${base}.controle.diagrama`, 'Referência → controlador → atuador → planta → sensor (realimentação)', k.diagrama, { area: true })}</li>
            <li><b>Esquema</b>${campoDev(`${base}.controle.esquema`, 'Esquema elétrico e mecânico do sistema', k.esquema, { area: true })}</li>
            <li><b>Modelo matemático</b><div class="grade-campos"><label>Representação ${selDev(`${base}.controle.representacao`, k.representacao, { '': '—', laplace: 'Função de transferência (Laplace)', estados: 'Espaço de estados' }, false)}</label>
                ${campoDev(`${base}.controle.modelo`, 'Modelo', k.modelo, { area: true })}</div>
                <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Parâmetro</th><th>Valor</th><th>Unidade</th><th>Como foi levantado em laboratório</th><th></th></tr></thead><tbody>
                ${k.parametros.map(x => `<tr>${['nome', 'valor', 'unidade', 'como'].map(a => `<td><input type="text" data-campo="${base}.controle.parametros#${escAttr(x.id)}.${a}" value="${escAttr(x[a])}" aria-label="${a}" maxlength="200"></td>`).join('')}
                    <td><button type="button" class="btn btn-link btn-sm" data-acao="dev-del" data-f="${fid}" data-lista="parametros" data-id="${escAttr(x.id)}" aria-label="Remover">✕</button></td></tr>`).join('')}
                </tbody></table></div><button type="button" class="btn btn-secondary btn-sm" data-acao="dev-add" data-f="${fid}" data-lista="parametros">+ Parâmetro</button></li>
            <li><b>Redução do diagrama</b>${campoDev(`${base}.controle.reducao`, 'Função de transferência em malha fechada', k.reducao, { area: true })}</li>
            <li><b>Análise, projeto e teste</b>${campoDev(`${base}.controle.projeto`, 'Controlador projetado (ex.: PI com ganhos…) e por quê', k.projeto, { area: true })}
                <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Entrada</th><th>Resultado</th><th>Atende</th><th></th></tr></thead><tbody>
                ${k.testes.map(x => `<tr><td>${selDev(`${base}.controle.testes#${escAttr(x.id)}.entrada`, x.entrada, ENTRADAS_NISE, false)}</td>
                    <td><input type="text" data-campo="${base}.controle.testes#${escAttr(x.id)}.resultado" value="${escAttr(x.resultado)}" placeholder="ex.: acomodação 1,8 s; sobressinal 6 %" maxlength="300"></td>
                    <td>${selDev(`${base}.controle.testes#${escAttr(x.id)}.atende`, x.atende, { '': '?', ok: '✓ sim', x: '✗ não' })}</td>
                    <td><button type="button" class="btn btn-link btn-sm" data-acao="dev-del" data-f="${fid}" data-lista="testes" data-id="${escAttr(x.id)}" aria-label="Remover">✕</button></td></tr>`).join('')}
                </tbody></table></div><button type="button" class="btn btn-secondary btn-sm" data-acao="dev-add" data-f="${fid}" data-lista="testes">+ Teste</button>
                <div class="grade-campos">${campoDev(`${base}.controle.sensibilidade`, 'Sensibilidade (variação dos parâmetros)', k.sensibilidade, { area: true })}${campoDev(`${base}.controle.robustez`, 'Robustez (perturbações e incertezas)', k.robustez, { area: true })}</div>
                <label class="campo-inline"><input type="checkbox" data-campo="${base}.controle.conflito" data-rerender ${k.conflito ? 'checked' : ''}> Os requisitos são conflitantes (não dá para atender todos com este controlador)</label>
                ${k.conflito ? `<p class="aviso-inline">Nise: com requisitos conflitantes, reespecifique com a equipe (etapa 1) ou mude a planta.</p>${campoDev(`${base}.controle.reespecificacao`, 'Reespecificação acordada', k.reespecificacao, { area: true })}` : ''}</li></ol>`;
    } else {
        corpo = `<div class="grade-campos">${campoDev(`${base}.software.testes`, 'Testes de unidade (o que testar, casos de borda, simulação ou hardware-in-the-loop)', d.software.testes, { area: true, linhas: 3, largo: true })}</div>`;
    }
    const iter = m === 'controle' ? '' : `<h3>${m === 'circuito' ? 'Ciclo: simulação, protótipo e bancada' : 'Execuções dos testes de unidade'}</h3>
        <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Data</th><th>Etapa</th><th>O que foi feito / medido</th><th>Atende</th><th>Decisão</th><th></th></tr></thead><tbody>
        ${d.iteracoes.map(x => `<tr><td><input type="date" data-campo="${base}.iteracoes#${escAttr(x.id)}.data" value="${escAttr(x.data)}"></td>
            <td>${selDev(`${base}.iteracoes#${escAttr(x.id)}.etapa`, x.etapa, m === 'software' ? { unidade: ETAPAS_ITER.unidade } : { modelo: ETAPAS_ITER.modelo, simulacao: ETAPAS_ITER.simulacao, prototipo: ETAPAS_ITER.prototipo, bancada: ETAPAS_ITER.bancada }, false)}</td>
            <td><input type="text" data-campo="${base}.iteracoes#${escAttr(x.id)}.medido" value="${escAttr(x.medido)}" maxlength="400"></td>
            <td>${selDev(`${base}.iteracoes#${escAttr(x.id)}.atende`, x.atende, { '': '?', ok: '✓ sim', x: '✗ não' })}</td>
            <td>${x.atende === 'x' ? selDev(`${base}.iteracoes#${escAttr(x.id)}.decisao`, x.decisao, { '': '—', refinar: DECISOES_ITER.refinar, 'voltar-modelo': DECISOES_ITER['voltar-modelo'] }) : x.atende === 'ok' ? '✓' : ''}</td>
            <td><button type="button" class="btn btn-link btn-sm" data-acao="dev-del" data-f="${fid}" data-lista="iteracoes" data-id="${escAttr(x.id)}" aria-label="Remover">✕</button></td></tr>`).join('')}
        </tbody></table></div><button type="button" class="btn btn-secondary btn-sm" data-acao="dev-add" data-f="${fid}" data-lista="iteracoes">+ ${m === 'circuito' ? 'Volta do ciclo' : 'Execução'}</button>
        ${(() => { const u = d.iteracoes[d.iteracoes.length - 1]; return u && u.atende === 'x' ? `<p class="aviso-inline">${u.decisao === 'voltar-modelo' ? 'O protótipo não atende nem com refinamento: volte ao modelo do circuito (passo 2) e simule de novo.' : 'Não atende: refine o protótipo e meça de novo; se não atender nem assim, volte ao modelo.'}</p>` : ''; })()}`;
    return `<section class="card bloco-dev" id="dv-${fid}">
        <div class="card-topo"><h2><span class="num-f">F${esc(numeroFuncao(est, f.id))}</span> ${esc(f.nome)}</h2>${s.feito ? '<span class="etapa-selo-ok">✓ desenvolvido e testado</span>' : `<span class="nota">${esc(s.texto)}</span>`}</div>
        <p class="nota">${x ? esc(x.nome) : 'Desenvolver'}${b.alocacao ? ' · ' + esc(ALOCACOES[b.alocacao]) : ''}${b.plataforma ? ' · ' + esc(b.plataforma) : ''}</p>
        <label class="campo-inline">Método ${selDev(`blocos.${fid}.metodo`, m, Object.fromEntries(Object.entries(METODOS_DEV).map(([k, v]) => [k, v.nome])))}</label>
        ${corpo}${iter}</section>`;
}

ACOES['ir-dev'] = b => { const c = document.getElementById('dv-' + b.dataset.f); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
function listaDev(d, nome) { return nome === 'componentes' ? d.circuito.componentes : nome === 'parametros' ? d.controle.parametros : nome === 'testes' ? d.controle.testes : d.iteracoes; }
ACOES['dev-add'] = b => {
    const p = PC.p, bl = p.blocos[b.dataset.f]; if (!bl) return;
    const d = devDe(bl), l = listaDev(d, b.dataset.lista), est = estSimpl(p), f = est && est.nos.find(n => n.id === b.dataset.f);
    if (b.dataset.lista === 'componentes') l.push({ id: uid('cp'), componente: '', grandeza: '', trabalho: '', pico: '', falha: '' });
    else if (b.dataset.lista === 'parametros') l.push({ id: uid('pm'), nome: '', valor: '', unidade: '', como: '' });
    else if (b.dataset.lista === 'testes') l.push({ id: uid('te'), entrada: ['degrau', 'rampa', 'senoide'][l.length % 3], resultado: '', atende: '' });
    else {
        const m = f ? metodoDe(f, bl) : 'circuito', ant = l[l.length - 1];
        const etapa = m === 'software' ? 'unidade' : !ant ? 'simulacao' : ant.decisao === 'voltar-modelo' ? 'modelo' : ant.etapa === 'simulacao' ? 'prototipo' : 'bancada';
        l.push({ id: uid('it'), data: new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10), etapa, descricao: '', medido: '', atende: '', decisao: '' });
    }
    if (!bl.metodo && f) bl.metodo = metodoDe(f, bl);
    salvar(); renderPagina(true);
};
ACOES['dev-del'] = b => {
    const bl = PC.p.blocos[b.dataset.f]; if (!bl) return;
    const l = listaDev(devDe(bl), b.dataset.lista), i = l.findIndex(x => x.id === b.dataset.id);
    if (i >= 0) l.splice(i, 1);
    salvar(); renderPagina(true);
};

// ---------------------------------------------------------------- relatório
{
    const secBase = secoesRelatorioSimpl;
    // eslint-disable-next-line no-global-assign
    secoesRelatorioSimpl = function (p) {
        const out = secBase(p), est = estSimpl(p), fs = blocosADesenvolver(p);
        out.desenvolvimento = fs.length ? fs.map(f => {
            const b = p.blocos[f.id], d = devDe(b), m = metodoDe(f, b), s = situacaoDev(f, b);
            let h = `<h3>F${esc(numeroFuncao(est, f.id))} ${esc(f.nome)} — ${esc(METODOS_DEV[m].nome)} (${esc(s.texto)})</h3>`;
            const par = (r, t) => t && t.trim() ? `<p><b>${r}:</b> <span class="pre">${esc(t)}</span></p>` : '';
            if (m === 'circuito') {
                const c = d.circuito;
                h += par('Conceito', c.conceito) + par('Modelo do circuito', c.modelo) + par(`Simulação${c.ferramenta ? ' (' + esc(c.ferramenta) + ')' : ''}`, c.simulacao);
                if (c.componentes.length) h += `<table><thead><tr><th>Componente</th><th>Grandeza</th><th>Trabalho</th><th>Pico</th><th>Falha</th><th>FS</th></tr></thead><tbody>${c.componentes.map(k => { const fsg = fatorSeguranca(k); return `<tr><td>${esc(k.componente)}</td><td>${esc(k.grandeza)}</td><td>${esc(k.trabalho)}</td><td>${esc(k.pico)}</td><td>${esc(k.falha)}</td><td>${fsg === null ? '—' : fsg.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}</td></tr>`; }).join('')}</tbody></table>`;
            } else if (m === 'controle') {
                const k = d.controle;
                h += ['sistema', 'diagrama', 'esquema', 'modelo', 'reducao', 'projeto'].map((a, i) => par(`${i + 1}. ${['Sistema físico e especificações', 'Diagrama de blocos', 'Esquema', 'Modelo matemático', 'Redução', 'Análise e projeto'][i]}`, k[a])).join('');
                if (k.parametros.length) h += `<table><thead><tr><th>Parâmetro</th><th>Valor</th><th>Unidade</th><th>Levantamento</th></tr></thead><tbody>${k.parametros.map(x => `<tr><td>${esc(x.nome)}</td><td>${esc(x.valor)}</td><td>${esc(x.unidade)}</td><td>${esc(x.como)}</td></tr>`).join('')}</tbody></table>`;
                if (k.testes.length) h += `<table><thead><tr><th>Entrada</th><th>Resultado</th><th>Atende</th></tr></thead><tbody>${k.testes.map(x => `<tr><td>${esc(ENTRADAS_NISE[x.entrada])}</td><td>${esc(x.resultado)}</td><td>${x.atende === 'ok' ? 'sim' : x.atende === 'x' ? 'não' : '—'}</td></tr>`).join('')}</tbody></table>`;
                h += par('Sensibilidade', k.sensibilidade) + par('Robustez', k.robustez) + (k.conflito ? par('Requisitos conflitantes — reespecificação', k.reespecificacao || 'pendente') : '');
            } else h += par('Testes de unidade', d.software.testes);
            if (d.iteracoes.length) h += `<table><thead><tr><th>Data</th><th>Etapa</th><th>Feito / medido</th><th>Atende</th><th>Decisão</th></tr></thead><tbody>${d.iteracoes.map(x => `<tr><td>${esc(x.data)}</td><td>${esc(ETAPAS_ITER[x.etapa] || x.etapa)}</td><td>${esc(x.medido)}</td><td>${x.atende === 'ok' ? 'sim' : x.atende === 'x' ? 'não' : '—'}</td><td>${esc(DECISOES_ITER[x.decisao] || '')}</td></tr>`).join('')}</tbody></table>`;
            return h;
        }).join('') : '';
        return out;
    };
}

// ==== js/misto.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * PROJETO MISTO EM DUAS ABAS
 * - Aba "Mecânica" (o projeto, fluxo completo de Pahl e Reis) e aba "Elétrica e automação" (parte elétrica, fluxo
 *   simplificado de Marwedel), cada uma com seu diagrama, suas soluções, sua concepção e seu preliminar.
 * - Cada especificação é marcada como mecânica, elétrica ou das duas (na aba Mecânica, etapa 1). A parte elétrica
 *   recebe as elétricas e as das duas; as das duas viram testes de integração entre as partes.
 * - O ZIP, a nuvem e o Gestão de Projetos recebem o projeto inteiro (as duas partes).
 */

'use strict';

const DISCIPLINAS = { mecanico: 'Mecânica', eletrico: 'Elétrica e automação', ambas: 'As duas' };
const RE_ELETRICO = /el[eé]tric|tens[aã]o|corrente|bateria|autonomia|consumo|sensor|sinal|control|comunica|dados|software|firmware|programa|display|tela|wi-?fi|bluetooth|lora|celular|aplicativo|led\b|alarme|automa|eletr[oô]nic|motor el|carregador|fonte de alimenta/i;

function ehMisto(r) { return !!r && r.tipoProjeto === 'misto' && !r.ehParteEletrica; }
function disciplinaSugerida(e) { return RE_ELETRICO.test(`${e.descricao || ''} ${e.unidade || ''} ${e.avaliacao || ''}`) ? 'eletrico' : 'mecanico'; }
const chaveEspec = e => e.idQFD ? 'q:' + e.idQFD : 'i:' + e.id;

// a página pode ser aberta numa das partes (?parte=eletrica, usado pelo Gestão de Projetos)
try { if (new URLSearchParams(location.search).get('parte') === 'eletrica') PC.parte = 'eletrica'; } catch (e) { /* ok */ }
const PARTE_FIXA = PC.parte === 'eletrica' || /[?&]gp=1/.test(location.search); // no Gestão, cada parte tem suas seções (sem abas)

/** Cria a parte elétrica do misto (uma vez) e mantém as especificações dela em dia com a divisão. */
function garantirParteEletrica(r) {
    if (!ehMisto(r)) return;
    r.especificacoes.forEach(e => { if (!e.disciplina) e.disciplina = disciplinaSugerida(e); });
    if (!r.parteEletrica) {
        r.parteEletrica = normalizarProjeto({ ehParteEletrica: true, fluxo: 'simplificado', tipoProjeto: 'automacao', formulacao: r.formulacao,
            funcaoGlobal: { nome: '', entradas: {}, saidas: {} } });
    }
    sincronizarParteEletrica(r);
}

function sincronizarParteEletrica(r) {
    const s = r.parteEletrica; if (!s) return;
    s.ehParteEletrica = true; s.fluxo = 'simplificado';
    if (!['eletrico', 'automacao'].includes(s.tipoProjeto)) s.tipoProjeto = 'automacao';
    s.projeto = Object.assign({}, clonar(r.projeto), { nome: `${r.projeto.nome || 'Projeto'} – parte elétrica e de automação` });
    s.origemQFD = r.origemQFD ? clonar(r.origemQFD) : null;
    s.necessidades = clonar(r.necessidades);
    s.restricoes = clonar(r.restricoes);
    if (!s.formulacao.trim() && r.formulacao.trim()) s.formulacao = r.formulacao;
    const ant = new Map(s.especificacoes.map(e => [e.chaveRaiz || chaveEspec(e), e]));
    const daRaiz = r.especificacoes.filter(e => ['eletrico', 'ambas'].includes(e.disciplina)).map(e => {
        const k = chaveEspec(e), a = ant.get(k) || {};
        return Object.assign({}, clonar(e), { id: a.id || uid('es'), chaveRaiz: k, funcoesIds: lista(a.funcoesIds), funcao: a.funcao || '', revisao: a.revisao || e.revisao });
    });
    const proprias = s.especificacoes.filter(e => !e.chaveRaiz && e.origem === 'manual'); // criadas na própria parte elétrica
    s.especificacoes = daRaiz.concat(proprias);
}

// ---------------------------------------------------------------- salvar: as duas partes em dia
{
    const salvarAntesMisto = PC.salvar;
    PC.salvar = function () {
        try { const r = this.raiz; if (ehMisto(r)) garantirParteEletrica(r); } catch (e) { console.warn('projeto misto', e); }
        return salvarAntesMisto.apply(this, arguments);
    };
    const carregarBase = PC.carregar;
    PC.carregar = function () { const out = carregarBase.apply(this, arguments); try { if (ehMisto(this.raiz)) garantirParteEletrica(this.raiz); } catch (e) { /* ok */ } return this.p; };
}

// ---------------------------------------------------------------- abas
function htmlAbasParte() {
    const r = PC.raiz;
    if (!ehMisto(r) || PARTE_FIXA) return '';
    const e = PC.parte === 'eletrica';
    return `<nav class="abas-parte" role="tablist" aria-label="Partes do projeto misto">
        <button type="button" role="tab" aria-selected="${!e}" class="aba-parte ${e ? '' : 'ativa'}" data-acao="parte" data-parte="">⚙ Mecânica <small>Pahl, Reis</small></button>
        <button type="button" role="tab" aria-selected="${e}" class="aba-parte ${e ? 'ativa' : ''}" data-acao="parte" data-parte="eletrica">⚡ Elétrica e automação <small>Marwedel</small></button></nav>`;
}
ACOES.parte = b => {
    PC.parte = b.dataset.parte === 'eletrica' ? 'eletrica' : '';
    try { sessionStorage.setItem('pc_parte', PC.parte); } catch (e) { /* ok */ }
    const id = rota();
    if (id !== 'inicio' && !todasEtapas(PC.p).some(([x]) => x === id)) { location.hash = '#/inicio'; return; }
    renderPagina();
};
if (!PARTE_FIXA) { try { if (sessionStorage.getItem('pc_parte') === 'eletrica') PC.parte = 'eletrica'; } catch (e) { /* ok */ } }

{
    const renderBase = renderPagina;
    // eslint-disable-next-line no-global-assign
    renderPagina = function () {
        if (PC.parte === 'eletrica' && PC.raiz && !PC.raiz.parteEletrica) { if (ehMisto(PC.raiz)) garantirParteEletrica(PC.raiz); else PC.parte = ''; }
        const out = renderBase.apply(this, arguments);
        const c = document.querySelector('#app .container');
        const abas = htmlAbasParte();
        if (c && abas) c.insertAdjacentHTML('afterbegin', abas);
        const p = PC.p;
        if (p && p.ehParteEletrica) {
            document.body.classList.add('parte-eletrica');
            if (App.pagina === 'escopo') { // as especificações vêm da divisão feita na parte mecânica
                c && c.querySelectorAll('.tabela-esp input, .tabela-esp select, .tabela-esp textarea, [data-acao="esp-add"], [data-acao="esp-del"]').forEach(el => { if (!(el.closest('tr') && el.closest('tr').dataset.propria)) el.disabled = true; });
                const t = c && c.querySelector('.tabela-esp');
                if (t) t.insertAdjacentHTML('beforebegin', `<p class="aviso-inline">Estas são as especificações marcadas como elétricas ou das duas partes. A lista completa e a divisão ficam na ${PARTE_FIXA ? 'parte mecânica (seção do projeto conceitual)' : 'aba Mecânica'}, etapa 1.</p>`);
            }
        } else document.body.classList.remove('parte-eletrica');
        return out;
    };
}

// ---------------------------------------------------------------- etapa 1 da parte mecânica: divisão das especificações
{
    const renderEscopo = PAGINAS.escopo.render;
    PAGINAS.escopo.render = function (p) {
        const h = renderEscopo.call(this, p);
        if (!ehMisto(p)) return h;
        garantirParteEletrica(p);
        const n = k => p.especificacoes.filter(e => e.disciplina === k).length;
        return h + `<section class="card divisao-especs"><div class="card-topo"><h2>Divisão das especificações entre as partes</h2></div>
            <p class="nota">Projeto misto: cada parte tem a sua aba. Mecânica ${n('mecanico')} · elétrica e automação ${n('eletrico')} · as duas ${n('ambas')}. As das duas entram nas duas partes e viram testes de integração entre elas.</p>
            <div class="tabela-rolagem"><table class="tabela"><thead><tr><th>Especificação</th><th>Meta</th><th>Parte</th></tr></thead><tbody>
            ${p.especificacoes.map(e => `<tr><td>${esc(e.codigo ? e.codigo + ' ' : '')}${esc(e.descricao)}</td><td>${esc(e.meta || '—')}</td>
                <td><select data-campo="especificacoes#${escAttr(e.id)}.disciplina" data-rerender aria-label="Parte de ${escAttr(e.descricao)}">${Object.entries(DISCIPLINAS).map(([k, t]) => `<option value="${k}" ${e.disciplina === k ? 'selected' : ''}>${t}</option>`).join('')}</select></td></tr>`).join('')}
            </tbody></table></div></section>`;
    };
}

// ---------------------------------------------------------------- Início da parte elétrica
{
    const tipoBase = htmlTipoProjeto;
    // eslint-disable-next-line no-global-assign
    htmlTipoProjeto = function (p) {
        if (p.ehParteEletrica) return `<p class="nota">Parte elétrica e de automação do projeto misto: fluxo simplificado (Marwedel). As especificações vêm da divisão feita na parte mecânica.</p>`;
        const h = tipoBase(p);
        return ehMisto(p) ? h + `<p class="nota">Projeto misto: a parte mecânica segue o fluxo completo (Pahl, Reis) e a parte elétrica e de automação, o simplificado (Marwedel), ${PARTE_FIXA ? 'nas seções próprias' : 'na aba ⚡ Elétrica e automação'}.</p>` : h;
    };
    if (typeof htmlEscolhaFluxo === 'function') {
        const fluxoBase = htmlEscolhaFluxo;
        // eslint-disable-next-line no-global-assign
        htmlEscolhaFluxo = function (p) { return p.ehParteEletrica || ehMisto(p) ? '' : fluxoBase(p); };
    }
}

// ---------------------------------------------------------------- só as especificações da parte
{
    const usadasBase = especsUsadas;
    // eslint-disable-next-line no-global-assign
    especsUsadas = function (p) { const l = usadasBase(p); return ehMisto(p) ? l.filter(e => e.disciplina !== 'eletrico') : l; };
    const pendBase = pendencias;
    // eslint-disable-next-line no-global-assign
    pendencias = function (p) {
        const l = pendBase(p);
        if (!ehMisto(p)) return l;
        const est = estDoProjeto(p);
        const out = l.filter(x => !/^Especificação sem função/.test(x.texto));
        if (est) {
            const semF = p.especificacoes.filter(e => !e.ehCusto && e.disciplina !== 'eletrico' && !funcoesDaEspec(est, e).length);
            if (semF.length) out.unshift({ nivel: 'alta', texto: `Especificação sem função (indica função faltando): ${semF.map(e => e.descricao).join('; ')}.`, etapa: 'analises' });
        }
        const pe = p.parteEletrica;
        if (pe && !pe.estruturas.length) out.push({ nivel: 'media', texto: 'A parte elétrica e de automação ainda não começou (diagrama de blocos).', etapa: 'inicio' });
        return out;
    };
}

// ---------------------------------------------------------------- projeto inteiro: biblioteca, imagens, Gestão
{
    const itensBase = itensDoProjeto;
    // eslint-disable-next-line no-global-assign
    itensDoProjeto = function (p) { return itensBase(p).concat(p && p.parteEletrica ? itensBase(p.parteEletrica) : []); };
    const imgsBase = imagensUsadas;
    // eslint-disable-next-line no-global-assign
    imagensUsadas = function (p) { return [...new Set(imgsBase(p).concat(p && p.parteEletrica ? imgsBase(p.parteEletrica) : []))]; };

    const exportarBase = exportarParaGestao;
    // eslint-disable-next-line no-global-assign
    exportarParaGestao = function (p) {
        const r = exportarBase(p);
        if (!ehMisto(p) || !p.parteEletrica || !r) return r;
        const pe = p.parteEletrica;
        if (!pe.estruturas.length) { r.misto = true; return r; }
        const e = exportarBase(pe);
        const E = s => s ? 'E' + s : s;
        r.misto = true;
        r.conceitual.funcoes = r.conceitual.funcoes.concat(e.conceitual.funcoes.map(f => Object.assign({}, f, { nome: `${f.nome} (elétrica)`, codigo: E(f.codigo),
            subfuncoes: f.subfuncoes.map(sf => Object.assign({}, sf, { codigo: E(sf.codigo) })) })));
        Object.entries(e.conceitual.desdobramento).forEach(([k, d]) => {
            const espE = pe.especificacoes.find(x => (x.idQFD ? 'qfd_' + x.idQFD : 'pc_' + x.id) === k);
            const raizK = espE && espE.chaveRaiz && espE.chaveRaiz.startsWith('i:') ? 'pc_' + espE.chaveRaiz.slice(2) : k;
            const a = r.conceitual.desdobramento[raizK];
            r.conceitual.desdobramento[raizK] = a ? { funcoes: [...new Set(a.funcoes.concat(d.funcoes))], obs: [a.obs, d.obs].filter(Boolean).join('; ') } : d;
        });
        r.conceitual.concepcoes = r.conceitual.concepcoes.concat(e.conceitual.concepcoes.map(c => Object.assign({}, c, { nome: `Parte elétrica: ${c.nome}` })));
        r.fmea = (r.fmea || []).concat((e.fmea || []).map(l => Object.assign({}, l, { item: `[Elétrica] ${l.item || ''}`.trim() })));
        const ambas = p.especificacoes.filter(x => x.disciplina === 'ambas' && (x.descricao || '').trim());
        r.planoTestes = (e.planoTestes || []).concat(ambas.map(x => ({ nivel: 'Integração', bloco: 'Mecânica × elétrica', teste: `Verificar com as duas partes montadas: ${x.descricao}`, criterio: x.meta ? `Meta ${x.meta}${x.unidade ? ' ' + x.unidade : ''}` : 'Meta da especificação' })));
        if (typeof resumoAceites === 'function') r.aceiteEletrica = resumoAceites(pe);
        return r;
    };
}

// ==== js/aceite.js
/**
 * © 2026 Sistema de Projeto Conceitual — Inova Agro UFPel EMBRAPII. Todos os direitos reservados; copiar, reproduzir ou alterar exige autorização do autor (ver LICENSE).
 *
 * PARTE ELÉTRICA: SÓ A EQUIPE RESPONSÁVEL FAZ; COORDENADOR E GESTOR ACEITAM OU RECUSAM
 * Vale para projetos elétricos e de automação/eletrônica e para a parte elétrica dos projetos mistos.
 * - Fora as especificações, cada etapa é feita pela equipe da área elétrica (definida na aba Áreas do Gestão de Projetos);
 *   os demais veem só para leitura.
 * - A equipe envia a etapa para aceite; o coordenador e o gestor aceitam ou recusam (com motivo). Se a etapa mudar depois
 *   do envio, o aceite volta a ficar pendente até um novo envio.
 * - Quem é quem vem do Gestão de Projetos (nome e e-mail configurados no navegador, comparados com as Áreas, o
 *   coordenador e o grupo de gestão). Não é senha: com o login (item 52 do Gestão) passa a valer por conta.
 *   Fora do Gestão, o sistema só mostra a situação dos aceites.
 */

'use strict';

const ETAPAS_LIVRES = ['inicio', 'escopo', 'analises', 'relatorio']; // especificações e páginas de leitura: todos
const PAPEIS_NOMES = { equipe: 'equipe da área elétrica', coordenador: 'coordenador', gestor: 'gestor' };
const ACOES_LIVRES = ['ac-aceitar', 'ac-recusar', 'ir', 'ir-bloco', 'ir-dev', 'parte', 'tour', 'fechar-menu'];

const CTX_ACEITE = (() => {
    try {
        const q = new URLSearchParams(location.search);
        if (q.get('gp') !== '1' || !q.has('papeis')) return { noGestao: false, papeis: [], usuario: '' };
        return { noGestao: true, papeis: q.get('papeis').split(',').filter(Boolean), usuario: q.get('usuario') || '' };
    } catch (e) { return { noGestao: false, papeis: [], usuario: '' }; }
})();

/** O projeto (ou a parte) é elétrico: tipo elétrico/automação, ou a parte elétrica do misto. */
function parteRestrita(p) { return !!p && (p.ehParteEletrica || (p.tipoProjeto !== 'misto' && ['eletrico', 'automacao'].includes(p.tipoProjeto))); }
function etapasComAceite(p) { return todasEtapas(p).map(e => e[0]).filter(id => !ETAPAS_LIVRES.includes(id)); }
const ehEquipe = () => CTX_ACEITE.papeis.includes('equipe') || CTX_ACEITE.papeis.includes('livre');
/** Esta página está fechada para edição para quem está usando? */
function edicaoBloqueada(p, id) { return CTX_ACEITE.noGestao && parteRestrita(p) && !ETAPAS_LIVRES.includes(id) && !ehEquipe(); }

function hashTexto(t) { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
function conteudoEtapa(p, id) {
    const sem = o => JSON.parse(JSON.stringify(o, (k, v) => (k === 'metadata' ? undefined : v)));
    switch (id) {
        case 'funcao-global': return sem(p.funcaoGlobal);
        case 'estrutura': return sem(p.estruturas);
        case 'principios': return sem(p.principios);
        case 'matriz': return sem({ v: p.variantes, i: p.incompatibilidades });
        case 'selecao': return sem(p.selecao);
        case 'blocos': return sem({ b: Object.fromEntries(Object.entries(p.blocos).map(([k, b]) => [k, { decisao: b.decisao, principioId: b.principioId, alocacao: b.alocacao, plataforma: b.plataforma }])), pr: p.principios });
        case 'desenvolvimento': return sem(Object.fromEntries(Object.entries(p.blocos).map(([k, b]) => [k, { metodo: b.metodo, dev: b.dev, testes: b.testes }])));
        case 'concepcao': return sem({ c: p.concepcao, f: p.fmea });
        default: return id.startsWith('p-') ? sem(p.preliminar) : null;
    }
}
const hashEtapa = (p, id) => hashTexto(JSON.stringify(conteudoEtapa(p, id) ?? ''));

/** Situação do aceite de uma etapa. */
function estadoAceite(p, id) {
    const a = p.aceites[id];
    if (!a || !a.enviado) return { estado: 'nao-enviado', texto: 'não enviada para aceite' };
    if (a.enviado.hash !== hashEtapa(p, id)) return { estado: 'alterado', texto: 'alterada depois do envio: enviar de novo' };
    const dec = [a.coordenador, a.gestor].filter(d => d && d.hash === a.enviado.hash);
    if (dec.some(d => d.decisao === 'recusado')) return { estado: 'recusado', texto: 'recusada' };
    const ok = d => d && d.hash === a.enviado.hash && d.decisao === 'aceito';
    if (ok(a.coordenador) && ok(a.gestor)) return { estado: 'aceito', texto: 'aceita pelo coordenador e pelo gestor' };
    return { estado: 'aguardando', texto: `aguardando ${[!ok(a.coordenador) && 'coordenador', !ok(a.gestor) && 'gestor'].filter(Boolean).join(' e ')}` };
}

/** Resumo dos aceites (vai para o Gestão de Projetos). */
function resumoAceites(p) {
    if (!parteRestrita(p)) return null;
    const nomes = Object.fromEntries(todasEtapas(p).map(e => [e[0], e[2]]));
    return etapasComAceite(p).map(id => {
        const a = p.aceites[id] || {}, e = estadoAceite(p, id);
        const d = x => x && a.enviado && x.hash === a.enviado.hash ? { decisao: x.decisao, por: x.por, em: x.em, motivo: x.motivo } : null;
        return { etapa: id, nome: nomes[id] || id, estado: e.estado, texto: e.texto, enviadoPor: a.enviado ? a.enviado.por : '', enviadoEm: a.enviado ? a.enviado.em : '', coordenador: d(a.coordenador), gestor: d(a.gestor) };
    });
}

function htmlCartaoAceite(p, id) {
    if (!parteRestrita(p) || ETAPAS_LIVRES.includes(id) || !todasEtapas(p).some(e => e[0] === id)) return '';
    const a = p.aceites[id] || {}, e = estadoAceite(p, id), P = CTX_ACEITE.papeis;
    const dec = (x, rot) => x && a.enviado && x.hash === a.enviado.hash ? `<li><b>${rot}:</b> ${x.decisao === 'aceito' ? '✓ aceitou' : '✗ recusou'} — ${esc(x.por || '')}, ${esc((x.em || '').replace('T', ' ').slice(0, 16))}${x.motivo ? ` · “${esc(x.motivo)}”` : ''}</li>` : `<li><b>${rot}:</b> pendente</li>`;
    let botoes = '';
    if (CTX_ACEITE.noGestao) {
        if (ehEquipe() && e.estado !== 'aceito' && e.estado !== 'aguardando') botoes += `<button type="button" class="btn btn-primary btn-sm" data-acao="ac-enviar" data-id="${id}">Enviar para aceite</button>`;
        const pode = ['coordenador', 'gestor'].filter(x => P.includes(x));
        if (pode.length && a.enviado && e.estado !== 'alterado') botoes += `<label class="largo">Motivo (obrigatório para recusar)<textarea rows="2" id="ac-motivo-${id}" maxlength="1000"></textarea></label>
            ${pode.map(x => `<button type="button" class="btn btn-primary btn-sm" data-acao="ac-aceitar" data-id="${id}" data-papel="${x}">✓ Aceitar como ${PAPEIS_NOMES[x]}</button><button type="button" class="btn btn-danger btn-sm" data-acao="ac-recusar" data-id="${id}" data-papel="${x}">✗ Recusar como ${PAPEIS_NOMES[x]}</button>`).join('')}`;
    }
    return `<section class="card cartao-aceite aceite-${e.estado}"><div class="card-topo"><h2>Aceite desta etapa</h2><span class="selo-aceite">${esc(e.texto)}</span></div>
        <p class="nota">Parte elétrica: só a equipe da área elétrica faz esta etapa; o coordenador e o gestor aceitam ou recusam.${a.enviado ? ` Enviada por ${esc(a.enviado.por || '—')} em ${esc(a.enviado.em.replace('T', ' ').slice(0, 16))}.` : ''}${CTX_ACEITE.noGestao ? '' : ' O envio e o aceite são feitos no Gestão de Projetos.'}</p>
        ${a.enviado ? `<ul class="lista-aceite">${dec(a.coordenador, 'Coordenador')}${dec(a.gestor, 'Gestor')}</ul>` : ''}
        ${botoes ? `<div class="grade-campos botoes-aceite">${botoes}</div>` : ''}</section>`;
}

Object.assign(ACOES, {
    'ac-enviar': b => {
        const p = PC.p, id = b.dataset.id;
        if (!ehEquipe()) return;
        p.aceites[id] = { enviado: { por: CTX_ACEITE.usuario, em: new Date().toISOString(), hash: hashEtapa(p, id) }, coordenador: null, gestor: null };
        salvar(); renderPagina(true); avisar('Etapa enviada para o aceite do coordenador e do gestor.', 'ok', 5000);
    },
    'ac-aceitar': b => decidirAceite(b, 'aceito'),
    'ac-recusar': b => decidirAceite(b, 'recusado')
});
function decidirAceite(b, decisao) {
    const p = PC.p, id = b.dataset.id, papel = b.dataset.papel, a = p.aceites[id];
    if (!a || !a.enviado || !CTX_ACEITE.papeis.includes(papel)) return;
    const m = document.getElementById('ac-motivo-' + id), motivo = m ? m.value.trim() : '';
    if (decisao === 'recusado' && !motivo) { avisar('Escreva o motivo da recusa: ele volta para a equipe.', 'erro'); if (m) m.focus(); return; }
    a[papel] = { decisao, por: CTX_ACEITE.usuario, em: new Date().toISOString(), motivo, hash: a.enviado.hash };
    salvar(); renderPagina(true); avisar(decisao === 'aceito' ? 'Aceite registrado.' : 'Recusa registrada: a equipe vê o motivo.', 'ok', 5000);
}

// ---------------------------------------------------------------- página: cartão de aceite e somente leitura
{
    const renderBase = renderPagina;
    // eslint-disable-next-line no-global-assign
    renderPagina = function () {
        const out = renderBase.apply(this, arguments);
        const p = PC.p, id = App.pagina, c = document.querySelector('#app .container');
        if (!c || !p) return out;
        const card = htmlCartaoAceite(p, id);
        const tit = c.querySelector('.page-titulo');
        if (card && tit) tit.insertAdjacentHTML('afterend', card);
        const bloq = edicaoBloqueada(p, id);
        document.body.classList.toggle('so-leitura-eletrica', bloq);
        if (bloq) {
            c.querySelectorAll('input, select, textarea, button').forEach(el => {
                if (el.closest('.cartao-aceite') || el.closest('.abas-parte') || (el.dataset.acao && ACOES_LIVRES.includes(el.dataset.acao))) return;
                el.disabled = true;
            });
            if (tit) tit.insertAdjacentHTML('afterend', `<p class="aviso-inline aviso-so-leitura">🔒 Somente leitura: na parte elétrica, quem faz esta etapa é a equipe da área elétrica (aba Áreas do Gestão). Você ${CTX_ACEITE.papeis.some(x => x === 'coordenador' || x === 'gestor') ? 'aceita ou recusa no cartão abaixo' : 'pode acompanhar'}.</p>`);
        }
        return out;
    };
    const barra = e => {
        const p = PC.p; if (!p || !edicaoBloqueada(p, App.pagina)) return;
        const t = e.target;
        if (t.closest && (t.closest('.cartao-aceite') || t.closest('.abas-parte'))) return;
        if (e.type === 'click') { const b = t.closest && t.closest('[data-acao]'); if (!b || ACOES_LIVRES.includes(b.dataset.acao)) return; }
        e.stopImmediatePropagation(); e.preventDefault();
    };
    ['input', 'change', 'click', 'pointerdown', 'mousedown', 'dblclick', 'keydown'].forEach(tp => document.addEventListener(tp, ev => {
        if (['pointerdown', 'mousedown', 'dblclick', 'keydown'].includes(tp)) { if (!(ev.target.closest && ev.target.closest('.editor-diagrama, .dg-tela, .esboco'))) return; }
        barra(ev);
    }, true));
}

// ---------------------------------------------------------------- Gestão: situação dos aceites junto com o resultado
{
    const exportarAntesAceite = exportarParaGestao;
    // eslint-disable-next-line no-global-assign
    exportarParaGestao = function (p) {
        const r = exportarAntesAceite(p);
        if (r && parteRestrita(p)) r.aceiteEletrica = resumoAceites(p);
        return r;
    };
}

return {
get PC_VERSAO(){return PC_VERSAO;},
get PC_CHAVE(){return PC_CHAVE;},
get TIPOS_FLUXO(){return TIPOS_FLUXO;},
get TIPOS_NO(){return TIPOS_NO;},
get TIPOS_PROJETO(){return TIPOS_PROJETO;},
get MATURIDADES(){return MATURIDADES;},
get CUSTOS(){return CUSTOS;},
get ORIGENS_PRINCIPIO(){return ORIGENS_PRINCIPIO;},
get METODOS_BUSCA(){return METODOS_BUSCA;},
get PASSOS_ABSTRACAO(){return PASSOS_ABSTRACAO;},
get DIRETRIZES_ESTRUTURA(){return DIRETRIZES_ESTRUTURA;},
get VARIACOES_ESTRUTURA(){return VARIACOES_ESTRUTURA;},
get PERGUNTAS_TECNOLOGIA(){return PERGUNTAS_TECNOLOGIA;},
get CORES_VARIANTES(){return CORES_VARIANTES;},
get uid(){return uid;},set uid(v){uid=v;},
get esc(){return esc;},set esc(v){esc=v;},
get escAttr(){return escAttr;},
get semAcento(){return semAcento;},set semAcento(v){semAcento=v;},
get clonar(){return clonar;},set clonar(v){clonar=v;},
get txt(){return txt;},set txt(v){txt=v;},
get lista(){return lista;},set lista(v){lista=v;},
get criarFluxos(){return criarFluxos;},set criarFluxos(v){criarFluxos=v;},
get criarProjetoVazio(){return criarProjetoVazio;},set criarProjetoVazio(v){criarProjetoVazio=v;},
get criarEstrutura(){return criarEstrutura;},set criarEstrutura(v){criarEstrutura=v;},
get preliminarVazio(){return preliminarVazio;},set preliminarVazio(v){preliminarVazio=v;},
get fechamentoVazio(){return fechamentoVazio;},set fechamentoVazio(v){fechamentoVazio=v;},
get normalizarPreliminar(){return normalizarPreliminar;},set normalizarPreliminar(v){normalizarPreliminar=v;},
get REVISOES_ESPEC(){return REVISOES_ESPEC;},
get projetoAPartirDe(){return projetoAPartirDe;},set projetoAPartirDe(v){projetoAPartirDe=v;},
get tercosEspec(){return tercosEspec;},set tercosEspec(v){tercosEspec=v;},
get seloTerco(){return seloTerco;},set seloTerco(v){seloTerco=v;},
get normalizarDevBloco(){return normalizarDevBloco;},set normalizarDevBloco(v){normalizarDevBloco=v;},
get normalizarProjeto(){return normalizarProjeto;},set normalizarProjeto(v){normalizarProjeto=v;},
get pastaPc(){return pastaPc;},set pastaPc(v){pastaPc=v;},
get PC(){return PC;},
get partesDo(){return partesDo;},set partesDo(v){partesDo=v;},
get Imagens(){return Imagens;},
get imagensUsadas(){return imagensUsadas;},set imagensUsadas(v){imagensUsadas=v;},
get noGlobal(){return noGlobal;},set noGlobal(v){noGlobal=v;},
get nosDoNivel(){return nosDoNivel;},set nosDoNivel(v){nosDoNivel=v;},
get ligacoesDoNivel(){return ligacoesDoNivel;},set ligacoesDoNivel(v){ligacoesDoNivel=v;},
get funcoesFilhas(){return funcoesFilhas;},set funcoesFilhas(v){funcoesFilhas=v;},
get ancestrais(){return ancestrais;},set ancestrais(v){ancestrais=v;},
get nivelFuncao(){return nivelFuncao;},set nivelFuncao(v){nivelFuncao=v;},
get rotuloNivel(){return rotuloNivel;},set rotuloNivel(v){rotuloNivel=v;},
get funcoesFolha(){return funcoesFolha;},set funcoesFolha(v){funcoesFolha=v;},
get numeroFuncao(){return numeroFuncao;},set numeroFuncao(v){numeroFuncao=v;},
get lerQFDDoNavegador(){return lerQFDDoNavegador;},set lerQFDDoNavegador(v){lerQFDDoNavegador=v;},
get ehBackupQFD(){return ehBackupQFD;},set ehBackupQFD(v){ehBackupQFD=v;},
get SIMBOLO_META(){return SIMBOLO_META;},
get textoMetaQFD(){return textoMetaQFD;},set textoMetaQFD(v){textoMetaQFD=v;},
get metaAntigaQFD(){return metaAntigaQFD;},set metaAntigaQFD(v){metaAntigaQFD=v;},
get importarQFD(){return importarQFD;},set importarQFD(v){importarQFD=v;},
get detectarTipoProjeto(){return detectarTipoProjeto;},set detectarTipoProjeto(v){detectarTipoProjeto=v;},
get funcoesDaEspec(){return funcoesDaEspec;},set funcoesDaEspec(v){funcoesDaEspec=v;},
get perguntaDaNecessidade(){return perguntaDaNecessidade;},set perguntaDaNecessidade(v){perguntaDaNecessidade=v;},
get NOMES_LADO_FG(){return NOMES_LADO_FG;},
get NOMES_LADO_FG_ANTIGOS(){return NOMES_LADO_FG_ANTIGOS;},
get montarEstruturaInicial(){return montarEstruturaInicial;},set montarEstruturaInicial(v){montarEstruturaInicial=v;},
get acrescentarFuncoes(){return acrescentarFuncoes;},set acrescentarFuncoes(v){acrescentarFuncoes=v;},
get principiosDe(){return principiosDe;},set principiosDe(v){principiosDe=v;},
get incompativeis(){return incompativeis;},set incompativeis(v){incompativeis=v;},
get totalCombinacoes(){return totalCombinacoes;},set totalCombinacoes(v){totalCombinacoes=v;},
get gerarCombinacoes(){return gerarCombinacoes;},set gerarCombinacoes(v){gerarCombinacoes=v;},
get custoConcepcao(){return custoConcepcao;},set custoConcepcao(v){custoConcepcao=v;},
get textoCusto(){return textoCusto;},set textoCusto(v){textoCusto=v;},
get conflitosVariante(){return conflitosVariante;},set conflitosVariante(v){conflitosVariante=v;},
get acharPrincipio(){return acharPrincipio;},set acharPrincipio(v){acharPrincipio=v;},
get ESCALA_DT(){return ESCALA_DT;},
get ESCALA_CUSTO(){return ESCALA_CUSTO;},
get indicesFerreira(){return indicesFerreira;},set indicesFerreira(v){indicesFerreira=v;},
get resultadoSelecao(){return resultadoSelecao;},set resultadoSelecao(v){resultadoSelecao=v;},
get ETAPAS(){return ETAPAS;},
get statusEtapas(){return statusEtapas;},set statusEtapas(v){statusEtapas=v;},
get etapasConceitual(){return etapasConceitual;},set etapasConceitual(v){etapasConceitual=v;},
get todasEtapas(){return todasEtapas;},set todasEtapas(v){todasEtapas=v;},
get proximaEtapa(){return proximaEtapa;},set proximaEtapa(v){proximaEtapa=v;},
get nomeSeguro(){return nomeSeguro;},set nomeSeguro(v){nomeSeguro=v;},
get extensao(){return extensao;},set extensao(v){extensao=v;},
get montarZip(){return montarZip;},set montarZip(v){montarZip=v;},
get lerZipOuJson(){return lerZipOuJson;},set lerZipOuJson(v){lerZipOuJson=v;},
get VERBOS_FUNCAO(){return VERBOS_FUNCAO;},
get CATALOGO_PRINCIPIOS(){return CATALOGO_PRINCIPIOS;},
get MODELOS_ESTRUTURA(){return MODELOS_ESTRUTURA;},
get modelosParaTipo(){return modelosParaTipo;},set modelosParaTipo(v){modelosParaTipo=v;},
get FLUXOS_SUGERIDOS(){return FLUXOS_SUGERIDOS;},
get sugerirPrincipios(){return sugerirPrincipios;},set sugerirPrincipios(v){sugerirPrincipios=v;},
get COR_FLUXO(){return COR_FLUXO;},
get PORTA_STUB(){return PORTA_STUB;},
get descendentes(){return descendentes;},set descendentes(v){descendentes=v;},
get removerLigacao(){return removerLigacao;},set removerLigacao(v){removerLigacao=v;},
get removerNo(){return removerNo;},set removerNo(v){removerNo=v;},
get duplicarEstrutura(){return duplicarEstrutura;},set duplicarEstrutura(v){duplicarEstrutura=v;},
get quebrarTexto(){return quebrarTexto;},set quebrarTexto(v){quebrarTexto=v;},
get caixa(){return caixa;},set caixa(v){caixa=v;},
get portasDoNivel(){return portasDoNivel;},set portasDoNivel(v){portasDoNivel=v;},
get geometriaNivel(){return geometriaNivel;},set geometriaNivel(v){geometriaNivel=v;},
get portaLigada(){return portaLigada;},set portaLigada(v){portaLigada=v;},
get svgSeta(){return svgSeta;},set svgSeta(v){svgSeta=v;},
get posicionarRotulo(){return posicionarRotulo;},set posicionarRotulo(v){posicionarRotulo=v;},
get svgRotulo(){return svgRotulo;},set svgRotulo(v){svgRotulo=v;},
get desenharNivel(){return desenharNivel;},set desenharNivel(v){desenharNivel=v;},
get legendaSvg(){return legendaSvg;},set legendaSvg(v){legendaSvg=v;},
get svgNivelCompleto(){return svgNivelCompleto;},set svgNivelCompleto(v){svgNivelCompleto=v;},
get niveisComConteudo(){return niveisComConteudo;},set niveisComConteudo(v){niveisComConteudo=v;},
get organizarNivel(){return organizarNivel;},set organizarNivel(v){organizarNivel=v;},
get palavrasEmComum(){return palavrasEmComum;},set palavrasEmComum(v){palavrasEmComum=v;},
get maisParecida(){return maisParecida;},set maisParecida(v){maisParecida=v;},
get ligarFronteira(){return ligarFronteira;},set ligarFronteira(v){ligarFronteira=v;},
get aplicarModelo(){return aplicarModelo;},set aplicarModelo(v){aplicarModelo=v;},
get encadearFuncoes(){return encadearFuncoes;},set encadearFuncoes(v){encadearFuncoes=v;},
get DG_HIST(){return DG_HIST;},
get DG_HIST_MAX(){return DG_HIST_MAX;},
get dgFoto(){return dgFoto;},set dgFoto(v){dgFoto=v;},
get dgAplicarFoto(){return dgAplicarFoto;},set dgAplicarFoto(v){dgAplicarFoto=v;},
get ehCampoTexto(){return ehCampoTexto;},
get EditorDiagrama(){return EditorDiagrama;},
get RELATORIO_CSS(){return RELATORIO_CSS;},
get corpoRelatorio(){return corpoRelatorio;},set corpoRelatorio(v){corpoRelatorio=v;},
get ESTADOS_VIAB_REL(){return ESTADOS_VIAB_REL;},
get documentoRelatorio(){return documentoRelatorio;},set documentoRelatorio(v){documentoRelatorio=v;},
get EXEMPLO_QFD(){return EXEMPLO_QFD;},
get EXEMPLO_DESENHOS(){return EXEMPLO_DESENHOS;},
get guardarDesenho(){return guardarDesenho;},set guardarDesenho(v){guardarDesenho=v;},
get criarExemplo(){return criarExemplo;},set criarExemplo(v){criarExemplo=v;},
get PROXIMOS_PASSOS_PADRAO_EX(){return PROXIMOS_PASSOS_PADRAO_EX;},
get rascunhoDescricaoExemplo(){return rascunhoDescricaoExemplo;},set rascunhoDescricaoExemplo(v){rascunhoDescricaoExemplo=v;},
get App(){return App;},
get $(){return $;},set $(v){$=v;},
get $$(){return $$;},set $$(v){$$=v;},
get avisar(){return avisar;},set avisar(v){avisar=v;},
get baixarArquivo(){return baixarArquivo;},set baixarArquivo(v){baixarArquivo=v;},
get escolherArquivo(){return escolherArquivo;},set escolherArquivo(v){escolherArquivo=v;},
get hidratarImagens(){return hidratarImagens;},set hidratarImagens(v){hidratarImagens=v;},
get publicarParaGestao(){return publicarParaGestao;},set publicarParaGestao(v){publicarParaGestao=v;},
get htmlQFDNavegador(){return htmlQFDNavegador;},set htmlQFDNavegador(v){htmlQFDNavegador=v;},
get projetoTemConteudo(){return projetoTemConteudo;},set projetoTemConteudo(v){projetoTemConteudo=v;},
get salvar(){return salvar;},set salvar(v){salvar=v;},
get alvoCaminho(){return alvoCaminho;},set alvoCaminho(v){alvoCaminho=v;},
get valorDoCampo(){return valorDoCampo;},set valorDoCampo(v){valorDoCampo=v;},
get aoEditarCampo(){return aoEditarCampo;},set aoEditarCampo(v){aoEditarCampo=v;},
get PAGINAS(){return PAGINAS;},
get atualizarCasca(){return atualizarCasca;},set atualizarCasca(v){atualizarCasca=v;},
get htmlConclusao(){return htmlConclusao;},set htmlConclusao(v){htmlConclusao=v;},
get rota(){return rota;},set rota(v){rota=v;},
get renderPagina(){return renderPagina;},set renderPagina(v){renderPagina=v;},
get ACOES(){return ACOES;},
get diagramasDoProjeto(){return diagramasDoProjeto;},set diagramasDoProjeto(v){diagramasDoProjeto=v;},
get RECURSOS_RELATORIO(){return RECURSOS_RELATORIO;},
get carregarRecursos(){return carregarRecursos;},set carregarRecursos(v){carregarRecursos=v;},
get blobParaDataUrl(){return blobParaDataUrl;},set blobParaDataUrl(v){blobParaDataUrl=v;},
get baixarZip(){return baixarZip;},set baixarZip(v){baixarZip=v;},
get perguntarTrocaProjeto(){return perguntarTrocaProjeto;},set perguntarTrocaProjeto(v){perguntarTrocaProjeto=v;},
get depoisDaTrocaProjeto(){return depoisDaTrocaProjeto;},set depoisDaTrocaProjeto(v){depoisDaTrocaProjeto=v;},
get abrirProjeto(){return abrirProjeto;},set abrirProjeto(v){abrirProjeto=v;},
get importarDoQFD(){return importarDoQFD;},set importarDoQFD(v){importarDoQFD=v;},
get importarArquivoQFD(){return importarArquivoQFD;},set importarArquivoQFD(v){importarArquivoQFD=v;},
get carregarExemplo(){return carregarExemplo;},set carregarExemplo(v){carregarExemplo=v;},
get novoProjeto(){return novoProjeto;},set novoProjeto(v){novoProjeto=v;},
get htmlInicioPreliminar(){return htmlInicioPreliminar;},set htmlInicioPreliminar(v){htmlInicioPreliminar=v;},
get htmlTipoProjeto(){return htmlTipoProjeto;},set htmlTipoProjeto(v){htmlTipoProjeto=v;},
get htmlPreenchimento(){return htmlPreenchimento;},set htmlPreenchimento(v){htmlPreenchimento=v;},
get htmlFluxoMetodo(){return htmlFluxoMetodo;},set htmlFluxoMetodo(v){htmlFluxoMetodo=v;},
get iniciar(){return iniciar;},set iniciar(v){iniciar=v;},
get pedidoDoQFD(){return pedidoDoQFD;},set pedidoDoQFD(v){pedidoDoQFD=v;},
get NOMES_SENTIDO(){return NOMES_SENTIDO;},
get dica(){return dica;},set dica(v){dica=v;},
get vazio(){return vazio;},set vazio(v){vazio=v;},
get pct(){return pct;},set pct(v){pct=v;},
get imgTag(){return imgTag;},set imgTag(v){imgTag=v;},
get estEscolhida(){return estEscolhida;},set estEscolhida(v){estEscolhida=v;},
get nomeFuncaoCompleto(){return nomeFuncaoCompleto;},set nomeFuncaoCompleto(v){nomeFuncaoCompleto=v;},
get FUNCAO_DA_ESPEC(){return FUNCAO_DA_ESPEC;},
get sugerirFuncaoDaEspec(){return sugerirFuncaoDaEspec;},set sugerirFuncaoDaEspec(v){sugerirFuncaoDaEspec=v;},
get textoAbstracaoSugerido(){return textoAbstracaoSugerido;},set textoAbstracaoSugerido(v){textoAbstracaoSugerido=v;},
get svgCaixaPretaPC(){return svgCaixaPretaPC;},set svgCaixaPretaPC(v){svgCaixaPretaPC=v;},
get legendaFluxosHtml(){return legendaFluxosHtml;},set legendaFluxosHtml(v){legendaFluxosHtml=v;},
get sincronizarFuncaoGlobal(){return sincronizarFuncaoGlobal;},set sincronizarFuncaoGlobal(v){sincronizarFuncaoGlobal=v;},
get htmlArvoreFuncoes(){return htmlArvoreFuncoes;},set htmlArvoreFuncoes(v){htmlArvoreFuncoes=v;},
get htmlFerreira(){return htmlFerreira;},set htmlFerreira(v){htmlFerreira=v;},
get selectMetodo(){return selectMetodo;},set selectMetodo(v){selectMetodo=v;},
get htmlQuadroMetodos(){return htmlQuadroMetodos;},set htmlQuadroMetodos(v){htmlQuadroMetodos=v;},
get linkOuTexto(){return linkOuTexto;},set linkOuTexto(v){linkOuTexto=v;},
get htmlIdeiasSoltas(){return htmlIdeiasSoltas;},set htmlIdeiasSoltas(v){htmlIdeiasSoltas=v;},
get acharPr(){return acharPr;},set acharPr(v){acharPr=v;},
get combinacoesDiversas(){return combinacoesDiversas;},set combinacoesDiversas(v){combinacoesDiversas=v;},
get novaVariante(){return novaVariante;},set novaVariante(v){novaVariante=v;},
get desenharLinhasMatriz(){return desenharLinhasMatriz;},set desenharLinhasMatriz(v){desenharLinhasMatriz=v;},
get ESTADOS_VIAB(){return ESTADOS_VIAB;},
get MCDAC(){return MCDAC;},
get htmlMcdac(){return htmlMcdac;},set htmlMcdac(v){htmlMcdac=v;},
get rascunhoDescricao(){return rascunhoDescricao;},set rascunhoDescricao(v){rascunhoDescricao=v;},
get PROXIMOS_PASSOS_PADRAO(){return PROXIMOS_PASSOS_PADRAO;},
get PASSOS_POR_TIPO(){return PASSOS_POR_TIPO;},
get proximosPassosPara(){return proximosPassosPara;},set proximosPassosPara(v){proximosPassosPara=v;},
get abrirEsboco(){return abrirEsboco;},set abrirEsboco(v){abrirEsboco=v;},
get BIB_CHAVE(){return BIB_CHAVE;},
get FORMATO_BIBLIOTECA(){return FORMATO_BIBLIOTECA;},
get lerBiblioteca(){return lerBiblioteca;},set lerBiblioteca(v){lerBiblioteca=v;},
get gravarBiblioteca(){return gravarBiblioteca;},set gravarBiblioteca(v){gravarBiblioteca=v;},
get itensDoProjeto(){return itensDoProjeto;},set itensDoProjeto(v){itensDoProjeto=v;},
get juntarBiblioteca(){return juntarBiblioteca;},set juntarBiblioteca(v){juntarBiblioteca=v;},
get sugerirDaBiblioteca(){return sugerirDaBiblioteca;},set sugerirDaBiblioteca(v){sugerirDaBiblioteca=v;},
get linksPatentes(){return linksPatentes;},set linksPatentes(v){linksPatentes=v;},
get htmlLinksPatentes(){return htmlLinksPatentes;},set htmlLinksPatentes(v){htmlLinksPatentes=v;},
get itensDeArquivo(){return itensDeArquivo;},set itensDeArquivo(v){itensDeArquivo=v;},
get urlBiblioteca(){return urlBiblioteca;},set urlBiblioteca(v){urlBiblioteca=v;},
get atualizarDaUrl(){return atualizarDaUrl;},set atualizarDaUrl(v){atualizarDaUrl=v;},
get htmlCartaoBiblioteca(){return htmlCartaoBiblioteca;},set htmlCartaoBiblioteca(v){htmlCartaoBiblioteca=v;},
get TOUR_CHAVE(){return TOUR_CHAVE;},
get passosTour(){return passosTour;},set passosTour(v){passosTour=v;},
get iniciarTour(){return iniciarTour;},set iniciarTour(v){iniciarTour=v;},
get ESCALA_FINAL(){return ESCALA_FINAL;},
get especsAtivas(){return especsAtivas;},set especsAtivas(v){especsAtivas=v;},
get concepcoesEmEvolucao(){return concepcoesEmEvolucao;},set concepcoesEmEvolucao(v){concepcoesEmEvolucao=v;},
get avaliacaoFinal(){return avaliacaoFinal;},set avaliacaoFinal(v){avaliacaoFinal=v;},
get htmlEvolucao(){return htmlEvolucao;},set htmlEvolucao(v){htmlEvolucao=v;},
get htmlAvaliacaoFinal(){return htmlAvaliacaoFinal;},set htmlAvaliacaoFinal(v){htmlAvaliacaoFinal=v;},
get perfilSvg(){return perfilSvg;},set perfilSvg(v){perfilSvg=v;},
get sugerirNotasFinais(){return sugerirNotasFinais;},set sugerirNotasFinais(v){sugerirNotasFinais=v;},
get FMEA_LIMITE(){return FMEA_LIMITE;},
get MODOS_FALHA(){return MODOS_FALHA;},
get sugerirModosFalha(){return sugerirModosFalha;},set sugerirModosFalha(v){sugerirModosFalha=v;},
get rpn(){return rpn;},
get fmeaCritico(){return fmeaCritico;},
get sugerirFMEA(){return sugerirFMEA;},set sugerirFMEA(v){sugerirFMEA=v;},
get htmlFMEA(){return htmlFMEA;},set htmlFMEA(v){htmlFMEA=v;},
get NUVEM(){return NUVEM;},
get nuvemConectada(){return nuvemConectada;},set nuvemConectada(v){nuvemConectada=v;},
get emailLembrado(){return emailLembrado;},set emailLembrado(v){emailLembrado=v;},
get carregarMega(){return carregarMega;},set carregarMega(v){carregarMega=v;},
get nuvemEntrar(){return nuvemEntrar;},set nuvemEntrar(v){nuvemEntrar=v;},
get nuvemSair(){return nuvemSair;},set nuvemSair(v){nuvemSair=v;},
get senhaDoNavegador(){return senhaDoNavegador;},set senhaDoNavegador(v){senhaDoNavegador=v;},
get guardarNoNavegador(){return guardarNoNavegador;},set guardarNoNavegador(v){guardarNoNavegador=v;},
get nuvemGarantir(){return nuvemGarantir;},set nuvemGarantir(v){nuvemGarantir=v;},
get formularioEntrada(){return formularioEntrada;},set formularioEntrada(v){formularioEntrada=v;},
get filhosDe(){return filhosDe;},
get CRIANDO_PASTA(){return CRIANDO_PASTA;},
get pasta(){return pasta;},set pasta(v){pasta=v;},
get juntarPastasRepetidas(){return juntarPastasRepetidas;},set juntarPastasRepetidas(v){juntarPastasRepetidas=v;},
get filaNuvem(){return filaNuvem;},set filaNuvem(v){filaNuvem=v;},
get naFilaNuvem(){return naFilaNuvem;},set naFilaNuvem(v){naFilaNuvem=v;},
get pastasBase(){return pastasBase;},set pastasBase(v){pastasBase=v;},
get enviar(){return enviar;},set enviar(v){enviar=v;},
get baixar(){return baixar;},set baixar(v){baixar=v;},
get carimboLocal(){return carimboLocal;},set carimboLocal(v){carimboLocal=v;},
get quandoArquivo(){return quandoArquivo;},
get listarProjetosNuvem(){return listarProjetosNuvem;},set listarProjetosNuvem(v){listarProjetosNuvem=v;},
get salvarNaNuvem(){return salvarNaNuvem;},set salvarNaNuvem(v){salvarNaNuvem=v;},
get salvarNaNuvemAgora(){return salvarNaNuvemAgora;},set salvarNaNuvemAgora(v){salvarNaNuvemAgora=v;},
get juntarBibliotecaNuvem(){return juntarBibliotecaNuvem;},set juntarBibliotecaNuvem(v){juntarBibliotecaNuvem=v;},
get remontarBibliotecaNuvem(){return remontarBibliotecaNuvem;},set remontarBibliotecaNuvem(v){remontarBibliotecaNuvem=v;},
get gerarZipDoProjeto(){return gerarZipDoProjeto;},set gerarZipDoProjeto(v){gerarZipDoProjeto=v;},
get htmlPorQueMega(){return htmlPorQueMega;},set htmlPorQueMega(v){htmlPorQueMega=v;},
get htmlCartaoNuvem(){return htmlCartaoNuvem;},set htmlCartaoNuvem(v){htmlCartaoNuvem=v;},
get comAviso(){return comAviso;},set comAviso(v){comAviso=v;},
get MODO_CHAVE(){return MODO_CHAVE;},
get PASTA_CHAVE(){return PASTA_CHAVE;},
get ARM(){return ARM;},
get modoArmazenamento(){return modoArmazenamento;},set modoArmazenamento(v){modoArmazenamento=v;},
get pastaNuvemAtual(){return pastaNuvemAtual;},set pastaNuvemAtual(v){pastaNuvemAtual=v;},
get definirModo(){return definirModo;},set definirModo(v){definirModo=v;},
get emNuvem(){return emNuvem;},
get salvarNoNavegador(){return salvarNoNavegador;},
get substituirOriginal(){return substituirOriginal;},
get agendarEnvio(){return agendarEnvio;},set agendarEnvio(v){agendarEnvio=v;},
get pastaDoProjeto(){return pastaDoProjeto;},set pastaDoProjeto(v){pastaDoProjeto=v;},
get enviarAtual(){return enviarAtual;},set enviarAtual(v){enviarAtual=v;},
get enviarAtualAgora(){return enviarAtualAgora;},set enviarAtualAgora(v){enviarAtualAgora=v;},
get enviarAgora(){return enviarAgora;},set enviarAgora(v){enviarAgora=v;},
get esvaziarNuvem(){return esvaziarNuvem;},set esvaziarNuvem(v){esvaziarNuvem=v;},
get textoSituacao(){return textoSituacao;},set textoSituacao(v){textoSituacao=v;},
get trocarBotoesZip(){return trocarBotoesZip;},set trocarBotoesZip(v){trocarBotoesZip=v;},
get atualizarSelo(){return atualizarSelo;},set atualizarSelo(v){atualizarSelo=v;},
get perguntarArmazenamento(){return perguntarArmazenamento;},set perguntarArmazenamento(v){perguntarArmazenamento=v;},
get passarParaNuvem(){return passarParaNuvem;},set passarParaNuvem(v){passarParaNuvem=v;},
get telaAbrirDaNuvem(){return telaAbrirDaNuvem;},set telaAbrirDaNuvem(v){telaAbrirDaNuvem=v;},
get abrirDaNuvemAoIniciar(){return abrirDaNuvemAoIniciar;},set abrirDaNuvemAoIniciar(v){abrirDaNuvemAoIniciar=v;},
get htmlModoArmazenamento(){return htmlModoArmazenamento;},set htmlModoArmazenamento(v){htmlModoArmazenamento=v;},
get renderPaginaOriginal(){return renderPaginaOriginal;},
get perguntarTroca(){return perguntarTroca;},set perguntarTroca(v){perguntarTroca=v;},
get substituirComEscolha(){return substituirComEscolha;},
get depoisDaTroca(){return depoisDaTroca;},set depoisDaTroca(v){depoisDaTroca=v;},
get FLUXOS_PADRAO(){return FLUXOS_PADRAO;},
get MODELO_DO_TIPO(){return MODELO_DO_TIPO;},
get preencherTudo(){return preencherTudo;},set preencherTudo(v){preencherTudo=v;},
get folhasDe(){return folhasDe;},set folhasDe(v){folhasDe=v;},
get IA_FORMATO(){return IA_FORMATO;},
get slug(){return slug;},set slug(v){slug=v;},
get contextoIA(){return contextoIA;},set contextoIA(v){contextoIA=v;},
get arquivoImagemIA(){return arquivoImagemIA;},set arquivoImagemIA(v){arquivoImagemIA=v;},
get promptIA(){return promptIA;},set promptIA(v){promptIA=v;},
get fluxosTexto(){return fluxosTexto;},set fluxosTexto(v){fluxosTexto=v;},
get montarPacoteIA(){return montarPacoteIA;},set montarPacoteIA(v){montarPacoteIA=v;},
get extrairJsonIA(){return extrairJsonIA;},set extrairJsonIA(v){extrairJsonIA=v;},
get importarRespostaIA(){return importarRespostaIA;},set importarRespostaIA(v){importarRespostaIA=v;},
get baixarImagensIA(){return baixarImagensIA;},set baixarImagensIA(v){baixarImagensIA=v;},
get htmlCartaoIA(){return htmlCartaoIA;},set htmlCartaoIA(v){htmlCartaoIA=v;},
get BANCO_TIPOS(){return BANCO_TIPOS;},
get BANCO_PARADAS(){return BANCO_PARADAS;},
get bancoPalavras(){return bancoPalavras;},set bancoPalavras(v){bancoPalavras=v;},
get bancoPrincipiosDoc(){return bancoPrincipiosDoc;},
get bancoDocumentos(){return bancoDocumentos;},set bancoDocumentos(v){bancoDocumentos=v;},
get bancoChave(){return bancoChave;},
get bancoNome(){return bancoNome;},set bancoNome(v){bancoNome=v;},
get principiosDoBanco(){return principiosDoBanco;},set principiosDoBanco(v){principiosDoBanco=v;},
get promptBancoIA(){return promptBancoIA;},set promptBancoIA(v){promptBancoIA=v;},
get htmlCartaoBanco(){return htmlCartaoBanco;},set htmlCartaoBanco(v){htmlCartaoBanco=v;},
get bancoAutomatico(){return bancoAutomatico;},set bancoAutomatico(v){bancoAutomatico=v;},
get FORMATO_GESTAO(){return FORMATO_GESTAO;},
get estDoProjeto(){return estDoProjeto;},set estDoProjeto(v){estDoProjeto=v;},
get pendencias(){return pendencias;},set pendencias(v){pendencias=v;},
get linhasMaturidade(){return linhasMaturidade;},set linhasMaturidade(v){linhasMaturidade=v;},
get notaFinalTexto(){return notaFinalTexto;},set notaFinalTexto(v){notaFinalTexto=v;},
get exportarParaGestao(){return exportarParaGestao;},set exportarParaGestao(v){exportarParaGestao=v;},
get COMP_CHAVE(){return COMP_CHAVE;},
get FORMATO_COMPONENTES(){return FORMATO_COMPONENTES;},
get TIPOS_CADASTRO(){return TIPOS_CADASTRO;},
get COMPONENTES_BASE(){return COMPONENTES_BASE;},
get lerComponentes(){return lerComponentes;},set lerComponentes(v){lerComponentes=v;},
get CAMPOS_FORN(){return CAMPOS_FORN;},
get itemFornecedor(){return itemFornecedor;},set itemFornecedor(v){itemFornecedor=v;},
get juntarFornecedores(){return juntarFornecedores;},set juntarFornecedores(v){juntarFornecedores=v;},
get cotacoesDe(){return cotacoesDe;},set cotacoesDe(v){cotacoesDe=v;},
get gravarComponentes(){return gravarComponentes;},set gravarComponentes(v){gravarComponentes=v;},
get chaveComp(){return chaveComp;},
get itemComponente(){return itemComponente;},set itemComponente(v){itemComponente=v;},
get juntarComponentes(){return juntarComponentes;},set juntarComponentes(v){juntarComponentes=v;},
get componentesDoProjeto(){return componentesDoProjeto;},set componentesDoProjeto(v){componentesDoProjeto=v;},
get sugerirComponentes(){return sugerirComponentes;},set sugerirComponentes(v){sugerirComponentes=v;},
get acharComponente(){return acharComponente;},set acharComponente(v){acharComponente=v;},
get htmlListasComponentes(){return htmlListasComponentes;},set htmlListasComponentes(v){htmlListasComponentes=v;},
get pastaCadastros(){return pastaCadastros;},set pastaCadastros(v){pastaCadastros=v;},
get sincronizarComponentesNuvem(){return sincronizarComponentesNuvem;},set sincronizarComponentesNuvem(v){sincronizarComponentesNuvem=v;},
get htmlCartaoComponentes(){return htmlCartaoComponentes;},set htmlCartaoComponentes(v){htmlCartaoComponentes=v;},
get htmlFornecedores(){return htmlFornecedores;},set htmlFornecedores(v){htmlFornecedores=v;},
get ETAPAS_PRELIM(){return ETAPAS_PRELIM;},
get PAPEIS(){return PAPEIS;},
get ORIGENS_PECA(){return ORIGENS_PECA;},
get ARRANJOS(){return ARRANJOS;},
get RESPOSTAS_CHECK(){return RESPOSTAS_CHECK;},
get ESTADOS_ADEQ(){return ESTADOS_ADEQ;},
get MOTIVOS_ADEQ(){return MOTIVOS_ADEQ;},
get MOTIVO_CONFIRMAR(){return MOTIVO_CONFIRMAR;},
get AUXILIARES(){return AUXILIARES;},
get INTERFACES_TIPO(){return INTERFACES_TIPO;},
get DIRETRIZES(){return DIRETRIZES;},
get VERIFICACAO(){return VERIFICACAO;},
get PROPOSITOS(){return PROPOSITOS;},
get CICLO_PADRAO(){return CICLO_PADRAO;},
get MODELO_ENSAIO_DOSADOR(){return MODELO_ENSAIO_DOSADOR;},
get estDoP(){return estDoP;},set estDoP(v){estDoP=v;},
get concepcaoEscolhida(){return concepcaoEscolhida;},set concepcaoEscolhida(v){concepcaoEscolhida=v;},
get especsUsadas(){return especsUsadas;},set especsUsadas(v){especsUsadas=v;},
get numeroDe(){return numeroDe;},set numeroDe(v){numeroDe=v;},
get kgDe(){return kgDe;},set kgDe(v){kgDe=v;},
get atendeMeta(){return atendeMeta;},set atendeMeta(v){atendeMeta=v;},
get RX_DETERMINANTE(){return RX_DETERMINANTE;},
get ehDeterminante(){return ehDeterminante;},set ehDeterminante(v){ehDeterminante=v;},
get funcaoDeterminante(){return funcaoDeterminante;},set funcaoDeterminante(v){funcaoDeterminante=v;},
get custoLista(){return custoLista;},set custoLista(v){custoLista=v;},
get custoPrototipo(){return custoPrototipo;},set custoPrototipo(v){custoPrototipo=v;},
get envelopeDe(){return envelopeDe;},set envelopeDe(v){envelopeDe=v;},
get indicacaoAdequacao(){return indicacaoAdequacao;},set indicacaoAdequacao(v){indicacaoAdequacao=v;},
get reais(){return reais;},
get avaliarLeiautes(){return avaliarLeiautes;},set avaliarLeiautes(v){avaliarLeiautes=v;},
get preencherPreliminar(){return preencherPreliminar;},set preencherPreliminar(v){preencherPreliminar=v;},
get garantirPreliminar(){return garantirPreliminar;},set garantirPreliminar(v){garantirPreliminar=v;},
get pendenciasPreliminar(){return pendenciasPreliminar;},set pendenciasPreliminar(v){pendenciasPreliminar=v;},
get diretrizesDoTipo(){return diretrizesDoTipo;},set diretrizesDoTipo(v){diretrizesDoTipo=v;},
get statusPreliminar(){return statusPreliminar;},set statusPreliminar(v){statusPreliminar=v;},
get htmlSemConcepcao(){return htmlSemConcepcao;},set htmlSemConcepcao(v){htmlSemConcepcao=v;},
get htmlTopoPreliminar(){return htmlTopoPreliminar;},set htmlTopoPreliminar(v){htmlTopoPreliminar=v;},
get selectSimNao(){return selectSimNao;},set selectSimNao(v){selectSimNao=v;},
get fotoPortador(){return fotoPortador;},set fotoPortador(v){fotoPortador=v;},
get graficoTecnicoEconomico(){return graficoTecnicoEconomico;},set graficoTecnicoEconomico(v){graficoTecnicoEconomico=v;},
get secoesRelatorioPreliminar(){return secoesRelatorioPreliminar;},set secoesRelatorioPreliminar(v){secoesRelatorioPreliminar=v;},
get htmlRelatorioPreliminar(){return htmlRelatorioPreliminar;},set htmlRelatorioPreliminar(v){htmlRelatorioPreliminar=v;},
get acharPt(){return acharPt;},
get acharLt(){return acharLt;},
get imagemPara(){return imagemPara;},set imagemPara(v){imagemPara=v;},
get apagarImagem(){return apagarImagem;},set apagarImagem(v){apagarImagem=v;},
get DOCUMENTOS(){return DOCUMENTOS;},
get DECISOES_PATENTE(){return DECISOES_PATENTE;},
get pontosFracosPreliminar(){return pontosFracosPreliminar;},set pontosFracosPreliminar(v){pontosFracosPreliminar=v;},
get preencherFechamento(){return preencherFechamento;},set preencherFechamento(v){preencherFechamento=v;},
get rascunhoAnalise(){return rascunhoAnalise;},set rascunhoAnalise(v){rascunhoAnalise=v;},
get rascunhoTrabalhosFuturos(){return rascunhoTrabalhosFuturos;},set rascunhoTrabalhosFuturos(v){rascunhoTrabalhosFuturos=v;},
get pendenciasFechamento(){return pendenciasFechamento;},set pendenciasFechamento(v){pendenciasFechamento=v;},
get secoesFechamento(){return secoesFechamento;},set secoesFechamento(v){secoesFechamento=v;},
get statusPreliminarBase(){return statusPreliminarBase;},
get pendenciasPreliminarBase(){return pendenciasPreliminarBase;},
get documentoRelPrelimComImagens(){return documentoRelPrelimComImagens;},set documentoRelPrelimComImagens(v){documentoRelPrelimComImagens=v;},
get HIST(){return HIST;},
get TIPOS_GANHO(){return TIPOS_GANHO;},
get NOMES_CAMPO(){return NOMES_CAMPO;},
get LISTAS_HIST(){return LISTAS_HIST;},
get retratoPreliminar(){return retratoPreliminar;},set retratoPreliminar(v){retratoPreliminar=v;},
get textoValor(){return textoValor;},set textoValor(v){textoValor=v;},
get descreverCaminho(){return descreverCaminho;},set descreverCaminho(v){descreverCaminho=v;},
get nomeDoItem(){return nomeDoItem;},set nomeDoItem(v){nomeDoItem=v;},
get registrarMudancasPreliminar(){return registrarMudancasPreliminar;},set registrarMudancasPreliminar(v){registrarMudancasPreliminar=v;},
get salvarComHistorico(){return salvarComHistorico;},
get renderPaginaSemHist(){return renderPaginaSemHist;},
get nomeEtapaPrelim(){return nomeEtapaPrelim;},set nomeEtapaPrelim(v){nomeEtapaPrelim=v;},
get numEtapaPrelim(){return numEtapaPrelim;},set numEtapaPrelim(v){numEtapaPrelim=v;},
get htmlHistorico(){return htmlHistorico;},set htmlHistorico(v){htmlHistorico=v;},
get secaoRelatorioHistorico(){return secaoRelatorioHistorico;},set secaoRelatorioHistorico(v){secaoRelatorioHistorico=v;},
get renderFechamentoBase(){return renderFechamentoBase;},
get secoesFechamentoBase(){return secoesFechamentoBase;},
get pendFechHist(){return pendFechHist;},
get TIPOS_RODADA(){return TIPOS_RODADA;},
get CONCLUSOES_RODADA(){return CONCLUSOES_RODADA;},
get rodadasDe(){return rodadasDe;},set rodadasDe(v){rodadasDe=v;},
get novaRodada(){return novaRodada;},set novaRodada(v){novaRodada=v;},
get mudancasDesde(){return mudancasDesde;},set mudancasDesde(v){mudancasDesde=v;},
get levarRodadaParaAdequacao(){return levarRodadaParaAdequacao;},set levarRodadaParaAdequacao(v){levarRodadaParaAdequacao=v;},
get htmlRodadas(){return htmlRodadas;},set htmlRodadas(v){htmlRodadas=v;},
get htmlComparacaoRodadas(){return htmlComparacaoRodadas;},set htmlComparacaoRodadas(v){htmlComparacaoRodadas=v;},
get renderPrototipoBase(){return renderPrototipoBase;},
get secoesPrelimBase(){return secoesPrelimBase;},
get pendRodBase(){return pendRodBase;},
get acharRod(){return acharRod;},
get recorrenciasPreliminar(){return recorrenciasPreliminar;},set recorrenciasPreliminar(v){recorrenciasPreliminar=v;},
get licaoDe(){return licaoDe;},set licaoDe(v){licaoDe=v;},
get licoesParaGestao(){return licoesParaGestao;},set licoesParaGestao(v){licoesParaGestao=v;},
get htmlLicoes(){return htmlLicoes;},set htmlLicoes(v){htmlLicoes=v;},
get renderFechLicoes(){return renderFechLicoes;},
get secoesFechLicoes(){return secoesFechLicoes;},
get pendFechLicoes(){return pendFechLicoes;},
get preliminarVazioSemFerramentas(){return preliminarVazioSemFerramentas;},
get normalizarPreliminarSemFerramentas(){return normalizarPreliminarSemFerramentas;},
get num(){return num;},
get fmt(){return fmt;},
get BITOLAS_MM2(){return BITOLAS_MM2;},
get ROSCAS_AT(){return ROSCAS_AT;},
get CALCULADORAS(){return CALCULADORAS;},
get resultadoCalculo(){return resultadoCalculo;},set resultadoCalculo(v){resultadoCalculo=v;},
get htmlCalculos(){return htmlCalculos;},set htmlCalculos(v){htmlCalculos=v;},
get EXIGENCIAS(){return EXIGENCIAS;},
get MATERIAIS_EXIG(){return MATERIAIS_EXIG;},
get materiaisPorExigencia(){return materiaisPorExigencia;},set materiaisPorExigencia(v){materiaisPorExigencia=v;},
get htmlMaterialExigencia(){return htmlMaterialExigencia;},set htmlMaterialExigencia(v){htmlMaterialExigencia=v;},
get combinacoes(){return combinacoes;},set combinacoes(v){combinacoes=v;},
get efeitosDiagnostico(){return efeitosDiagnostico;},set efeitosDiagnostico(v){efeitosDiagnostico=v;},
get htmlDiagnosticos(){return htmlDiagnosticos;},set htmlDiagnosticos(v){htmlDiagnosticos=v;},
get htmlComparacaoComercial(){return htmlComparacaoComercial;},set htmlComparacaoComercial(v){htmlComparacaoComercial=v;},
get inserirAntes(){return inserirAntes;},set inserirAntes(v){inserirAntes=v;},
get renderVerifFerr(){return renderVerifFerr;},
get renderProtFerr(){return renderProtFerr;},
get renderAdeqFerr(){return renderAdeqFerr;},
get secoesPrelimFerr(){return secoesPrelimFerr;},
get acharDg(){return acharDg;},
get IA_PRELIM_FORMATO(){return IA_PRELIM_FORMATO;},
get contextoIAPreliminar(){return contextoIAPreliminar;},set contextoIAPreliminar(v){contextoIAPreliminar=v;},
get promptIAPreliminar(){return promptIAPreliminar;},set promptIAPreliminar(v){promptIAPreliminar=v;},
get importarRespostaIAPreliminar(){return importarRespostaIAPreliminar;},set importarRespostaIAPreliminar(v){importarRespostaIAPreliminar=v;},
get htmlCartaoIAPreliminar(){return htmlCartaoIAPreliminar;},set htmlCartaoIAPreliminar(v){htmlCartaoIAPreliminar=v;},
get PREFIXO_VERIF_FMEA(){return PREFIXO_VERIF_FMEA;},
get atualizarVerificacaoFmea(){return atualizarVerificacaoFmea;},set atualizarVerificacaoFmea(v){atualizarVerificacaoFmea=v;},
get sincronizarFmeaRodadas(){return sincronizarFmeaRodadas;},set sincronizarFmeaRodadas(v){sincronizarFmeaRodadas=v;},
get ETAPAS_SIMPL(){return ETAPAS_SIMPL;},
get TITULOS_SIMPL(){return TITULOS_SIMPL;},
get TIPOS_SIMPLIFICAVEIS(){return TIPOS_SIMPLIFICAVEIS;},
get ALOCACOES(){return ALOCACOES;},
get REF_MARWEDEL(){return REF_MARWEDEL;},
get MODULOS_PRONTOS(){return MODULOS_PRONTOS;},
get fluxoSimplificado(){return fluxoSimplificado;},set fluxoSimplificado(v){fluxoSimplificado=v;},
get estSimpl(){return estSimpl;},set estSimpl(v){estSimpl=v;},
get blocoDe(){return blocoDe;},set blocoDe(v){blocoDe=v;},
get modulosParaBloco(){return modulosParaBloco;},set modulosParaBloco(v){modulosParaBloco=v;},
get solucoesExistentes(){return solucoesExistentes;},set solucoesExistentes(v){solucoesExistentes=v;},
get usarSolucaoExistente(){return usarSolucaoExistente;},set usarSolucaoExistente(v){usarSolucaoExistente=v;},
get desenvolverBloco(){return desenvolverBloco;},set desenvolverBloco(v){desenvolverBloco=v;},
get sincronizarConcepcaoSimpl(){return sincronizarConcepcaoSimpl;},set sincronizarConcepcaoSimpl(v){sincronizarConcepcaoSimpl=v;},
get planoTestes(){return planoTestes;},set planoTestes(v){planoTestes=v;},
get htmlPlanoTestes(){return htmlPlanoTestes;},set htmlPlanoTestes(v){htmlPlanoTestes=v;},
get statusSimplificado(){return statusSimplificado;},set statusSimplificado(v){statusSimplificado=v;},
get htmlEscolhaFluxo(){return htmlEscolhaFluxo;},set htmlEscolhaFluxo(v){htmlEscolhaFluxo=v;},
get prepararBlocosDoProjeto(){return prepararBlocosDoProjeto;},set prepararBlocosDoProjeto(v){prepararBlocosDoProjeto=v;},
get aplicarSugestoesBlocos(){return aplicarSugestoesBlocos;},set aplicarSugestoesBlocos(v){aplicarSugestoesBlocos=v;},
get htmlTabelaMapeamento(){return htmlTabelaMapeamento;},set htmlTabelaMapeamento(v){htmlTabelaMapeamento=v;},
get cartaoBloco(){return cartaoBloco;},set cartaoBloco(v){cartaoBloco=v;},
get secoesRelatorioSimpl(){return secoesRelatorioSimpl;},set secoesRelatorioSimpl(v){secoesRelatorioSimpl=v;},
get METODOS_DEV(){return METODOS_DEV;},
get FERRAMENTAS_SIM(){return FERRAMENTAS_SIM;},
get ETAPAS_ITER(){return ETAPAS_ITER;},
get DECISOES_ITER(){return DECISOES_ITER;},
get ENTRADAS_NISE(){return ENTRADAS_NISE;},
get REF_NILSSON(){return REF_NILSSON;},
get REF_NISE(){return REF_NISE;},
get devDe(){return devDe;},set devDe(v){devDe=v;},
get metodoSugerido(){return metodoSugerido;},set metodoSugerido(v){metodoSugerido=v;},
get metodoDe(){return metodoDe;},set metodoDe(v){metodoDe=v;},
get blocosADesenvolver(){return blocosADesenvolver;},set blocosADesenvolver(v){blocosADesenvolver=v;},
get numSeg(){return numSeg;},
get fatorSeguranca(){return fatorSeguranca;},set fatorSeguranca(v){fatorSeguranca=v;},
get situacaoDev(){return situacaoDev;},set situacaoDev(v){situacaoDev=v;},
get campoDev(){return campoDev;},
get selDev(){return selDev;},
get cartaoDev(){return cartaoDev;},set cartaoDev(v){cartaoDev=v;},
get listaDev(){return listaDev;},set listaDev(v){listaDev=v;},
get DISCIPLINAS(){return DISCIPLINAS;},
get RE_ELETRICO(){return RE_ELETRICO;},
get ehMisto(){return ehMisto;},set ehMisto(v){ehMisto=v;},
get disciplinaSugerida(){return disciplinaSugerida;},set disciplinaSugerida(v){disciplinaSugerida=v;},
get chaveEspec(){return chaveEspec;},
get PARTE_FIXA(){return PARTE_FIXA;},
get garantirParteEletrica(){return garantirParteEletrica;},set garantirParteEletrica(v){garantirParteEletrica=v;},
get sincronizarParteEletrica(){return sincronizarParteEletrica;},set sincronizarParteEletrica(v){sincronizarParteEletrica=v;},
get htmlAbasParte(){return htmlAbasParte;},set htmlAbasParte(v){htmlAbasParte=v;},
get ETAPAS_LIVRES(){return ETAPAS_LIVRES;},
get PAPEIS_NOMES(){return PAPEIS_NOMES;},
get ACOES_LIVRES(){return ACOES_LIVRES;},
get CTX_ACEITE(){return CTX_ACEITE;},
get parteRestrita(){return parteRestrita;},set parteRestrita(v){parteRestrita=v;},
get etapasComAceite(){return etapasComAceite;},set etapasComAceite(v){etapasComAceite=v;},
get ehEquipe(){return ehEquipe;},
get edicaoBloqueada(){return edicaoBloqueada;},set edicaoBloqueada(v){edicaoBloqueada=v;},
get hashTexto(){return hashTexto;},set hashTexto(v){hashTexto=v;},
get conteudoEtapa(){return conteudoEtapa;},set conteudoEtapa(v){conteudoEtapa=v;},
get hashEtapa(){return hashEtapa;},
get estadoAceite(){return estadoAceite;},set estadoAceite(v){estadoAceite=v;},
get resumoAceites(){return resumoAceites;},set resumoAceites(v){resumoAceites=v;},
get htmlCartaoAceite(){return htmlCartaoAceite;},set htmlCartaoAceite(v){htmlCartaoAceite=v;},
get decidirAceite(){return decidirAceite;},set decidirAceite(v){decidirAceite=v;}
};
}
};
