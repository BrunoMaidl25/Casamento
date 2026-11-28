(function () {
  'use strict';

  var C = window.CASAMENTO;
  var $ = function (s) { return document.querySelector(s); };
  var reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var real = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

  function aviso(texto) {
    var el = $('#aviso');
    el.textContent = texto;
    el.classList.add('ver');
    clearTimeout(aviso.t);
    aviso.t = setTimeout(function () { el.classList.remove('ver'); }, 3200);
  }

  /* ==========================================================
     MÚSICA (opcional)
     ========================================================== */
  var audio = null;
  var btnMusica = $('#btnMusica');
  if (C.musica) {
    audio = new Audio(C.musica);
    audio.loop = true;
    audio.preload = 'none';
    audio.addEventListener('error', function () { btnMusica.hidden = true; });
    audio.addEventListener('play', function () { btnMusica.classList.add('tocando'); btnMusica.setAttribute('aria-label', 'Pausar a música'); });
    audio.addEventListener('pause', function () { btnMusica.classList.remove('tocando'); btnMusica.setAttribute('aria-label', 'Tocar a música'); });
    btnMusica.hidden = false;
    btnMusica.setAttribute('aria-label', 'Tocar a música');
    btnMusica.addEventListener('click', function () { audio.paused ? audio.play() : audio.pause(); });
  }
  function tocarMusica() {
    if (audio) audio.play().catch(function () {});
  }

  /* ==========================================================
     ENVELOPE DE ABERTURA
     ========================================================== */
  var intro = $('#intro');
  var abriu = false;

  function revelar() {
    document.body.classList.remove('travado');
    document.body.classList.add('revelado');
  }

  var jaViu = false;
  try { jaViu = sessionStorage.getItem('conviteAberto') === '1'; } catch (e) {}

  if (jaViu || location.hash.length > 1) {
    intro.remove();
    revelar();
  } else {
    $('#selo').addEventListener('click', abrirEnvelope);
    $('#selo').focus({ preventScroll: true });
  }

  function abrirEnvelope() {
    if (abriu) return;
    abriu = true;
    try { sessionStorage.setItem('conviteAberto', '1'); } catch (e) {}
    tocarMusica(); // precisa ser dentro do toque, por regra dos navegadores

    if (reduzMovimento) {
      intro.classList.add('saindo');
      revelar();
      setTimeout(function () { intro.remove(); }, 700);
      return;
    }
    intro.classList.add('abrindo');
    setTimeout(function () { intro.classList.add('aba-atras'); }, 560);
    setTimeout(function () { intro.classList.add('carta-sobe'); }, 700);
    setTimeout(function () {
      intro.classList.add('saindo');
      revelar();
      chuvaDeLavanda();
    }, 1850);
    setTimeout(function () { intro.remove(); }, 2700);
  }

  function chuvaDeLavanda() {
    var camada = document.createElement('div');
    camada.className = 'petalas';
    camada.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 30; i++) {
      var p = document.createElement('span');
      p.className = Math.random() < 0.68 ? 'petala' : 'petala flor';
      p.style.left = (Math.random() * 100) + '%';
      p.style.setProperty('--x', (Math.random() * 90 - 45).toFixed(0) + 'px');
      p.style.setProperty('--r', (Math.random() * 600 - 300).toFixed(0) + 'deg');
      p.style.setProperty('--s', (0.7 + Math.random() * 0.8).toFixed(2));
      p.style.animationDuration = (4.6 + Math.random() * 3.2).toFixed(2) + 's';
      p.style.animationDelay = (Math.random() * 1.8).toFixed(2) + 's';
      camada.appendChild(p);
    }
    document.body.appendChild(camada);
    setTimeout(function () { camada.remove(); }, 10500);
  }

  /* ==========================================================
     CONTAGEM REGRESSIVA
     ========================================================== */
  var alvo = new Date(C.data).getTime();
  var elContagem = $('#contagem');
  var partes = null;

  function plural(n, um, varios) { return n === 1 ? um : varios; }
  function dois(n) { return n < 10 ? '0' + n : '' + n; }

  function montarContagem() {
    elContagem.innerHTML =
      'Faltam <b class="dias" data-p="d"></b> <span data-r="d"></span>, ' +
      '<b data-p="h"></b> <span data-r="h"></span>, ' +
      '<b data-p="m"></b> <span data-r="m"></span> e ' +
      '<b data-p="s"></b> <span data-r="s"></span> para o nosso sim.';
    partes = {};
    ['d', 'h', 'm', 's'].forEach(function (k) {
      partes[k] = elContagem.querySelector('[data-p="' + k + '"]');
      partes['r' + k] = elContagem.querySelector('[data-r="' + k + '"]');
    });
  }

  function atualizarContagem() {
    var agora = Date.now();
    var falta = alvo - agora;

    if (falta <= 0) {
      clearInterval(relogio);
      var depois = Math.floor((agora - alvo) / 86400000);
      if (depois < 1) elContagem.textContent = 'Chegou o grande dia!';
      else elContagem.innerHTML = 'Casados há <b class="dias">' + depois + '</b> ' + plural(depois, 'dia', 'dias') + '.';
      return;
    }
    if (!partes) montarContagem();
    var s = Math.floor(falta / 1000);
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), seg = s % 60;
    partes.d.textContent = d;           partes.rd.textContent = plural(d, 'dia', 'dias');
    partes.h.textContent = dois(h);     partes.rh.textContent = plural(h, 'hora', 'horas');
    partes.m.textContent = dois(m);     partes.rm.textContent = plural(m, 'minuto', 'minutos');
    partes.s.textContent = dois(seg);   partes.rs.textContent = plural(seg, 'segundo', 'segundos');
  }
  var relogio = setInterval(atualizarContagem, 1000);
  atualizarContagem();

  /* ==========================================================
     GALERIA + FOTOS AMPLIADAS
     ========================================================== */
  var galeria = $('#galeria');
  var luz = $('#luz'), trilho = $('#luzTrilho'), legenda = $('#luzLegenda');
  var origemFoco = null;

  C.fotos.forEach(function (f, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'polaroid';
    b.setAttribute('aria-label', 'Ampliar foto: ' + f.legenda);
    b.innerHTML = '<img src="' + f.arquivo + '" alt="" loading="lazy"><span></span>';
    b.querySelector('span').textContent = f.legenda;
    b.addEventListener('click', function () { abrirLuz(i, b); });
    galeria.appendChild(b);

    var fig = document.createElement('figure');
    fig.innerHTML = '<img src="' + f.arquivo + '" alt="" loading="lazy">';
    fig.querySelector('img').alt = f.legenda;
    trilho.appendChild(fig);
  });

  function indiceAtual() { return Math.round(trilho.scrollLeft / trilho.clientWidth); }
  function atualizarLegenda() {
    var f = C.fotos[indiceAtual()];
    if (f) legenda.textContent = f.legenda;
  }
  trilho.addEventListener('scroll', function () {
    clearTimeout(trilho.t);
    trilho.t = setTimeout(atualizarLegenda, 60);
  }, { passive: true });

  function abrirLuz(i, botao) {
    origemFoco = botao;
    luz.hidden = false;
    document.body.style.overflow = 'hidden';
    trilho.scrollLeft = i * trilho.clientWidth;
    atualizarLegenda();
    $('#luzFechar').focus();
  }
  function fecharLuz() {
    luz.hidden = true;
    document.body.style.overflow = '';
    if (origemFoco) origemFoco.focus({ preventScroll: true });
  }
  $('#luzFechar').addEventListener('click', fecharLuz);

  /* ==========================================================
     LOCAL, MAPA E AGENDA
     ========================================================== */
  $('#localNome').textContent = C.local.nome;
  $('#localEnd').innerHTML = '';
  $('#localEnd').append(C.local.endereco, document.createElement('br'), C.local.cidade);

  var busca = C.local.busca.trim();
  var coords = /^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/.test(busca) ? busca.replace(/\s/g, '') : null;
  var q = encodeURIComponent(busca);

  $('#linkMaps').href = 'https://www.google.com/maps/search/?api=1&query=' + q;
  $('#linkWaze').href = coords
    ? 'https://waze.com/ul?ll=' + coords + '&navigate=yes'
    : 'https://waze.com/ul?q=' + q + '&navigate=yes';
  $('#mapa').src = 'https://maps.google.com/maps?q=' + q + '&z=15&output=embed';

  function paraUTC(iso) { return new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
  var ehApple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
  var linkAgenda = $('#linkAgenda');
  if (ehApple) {
    linkAgenda.href = 'evento.ics';
    linkAgenda.removeAttribute('target');
  } else {
    linkAgenda.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent('Casamento ' + C.noiva + ' & ' + C.noivo) +
      '&dates=' + paraUTC(C.data) + '/' + paraUTC(C.termino) +
      '&location=' + encodeURIComponent(C.local.nome + ', ' + C.local.endereco + ' - ' + C.local.cidade) +
      '&details=' + encodeURIComponent('Cerimônia às 11h, seguida de almoço.');
  }

  /* ==========================================================
     CONFIRMAÇÃO DE PRESENÇA
     Com C.planilha: busca e grava na Planilha Google (Apps Script).
     Sem planilha: usa C.convidados e envia pelo WhatsApp.
     ========================================================== */
  var urlPlanilha = (C.planilha || '').trim();
  var usaPlanilha = !!urlPlanilha;
  var numeroWpp = (C.whatsapp || '').replace(/\D/g, '');
  var inputBusca = $('#buscaNome'), listaResultados = $('#resultados');
  var conviteAtual = null, quemConfirma = '';

  function normalizar(t) {
    return (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  }
  function emLista(arr) { // "A", "A e B", "A, B e C"
    return arr.length <= 1 ? arr.join('') : arr.slice(0, -1).join(', ') + ' e ' + arr[arr.length - 1];
  }
  function ehVai(p) { return normalizar(p) === 'vai'; }

  // ícone e texto do botão conforme o modo
  $('#btnEnviar .ic-wpp').style.display = usaPlanilha ? 'none' : '';
  $('#btnEnviar .ic-ok').style.display = usaPlanilha ? '' : 'none';

  if (C.confirmarAte) {
    $('#rsvpPrazo').hidden = false;
    $('#rsvpPrazo').textContent = 'Confirme até ' + C.confirmarAte + '.';
  }
  if (numeroWpp) {
    $('#linkNaoAchou').href = 'https://wa.me/' + numeroWpp + '?text=' + encodeURIComponent(
      'Olá, ' + C.noiva + ' e ' + C.noivo + '! Não encontrei meu nome na lista de convidados do site. Meu nome é: ');
  } else {
    $('#naoAchouWpp').hidden = true;
    $('#erroEnvioWpp').hidden = true;
  }

  /* ---------- lista local (modo sem planilha) ---------- */
  var indiceLocal = [];
  (C.convidados || []).forEach(function (cv, i) {
    if (!cv || !cv.nomes || !cv.nomes.length) return;
    var convite = {
      id: String(i + 1),
      pessoas: cv.nomes.map(function (n) { return { nome: n, presenca: '' }; }),
      acompanhantes: cv.acompanhantes || 0,
      acompNomes: [],
      respondidoEm: ''
    };
    cv.nomes.forEach(function (n) { indiceLocal.push({ nome: n, convite: convite, palavras: normalizar(n).split(' ') }); });
  });
  function filtrarLocal(pedacos) {
    return indiceLocal.filter(function (p) {
      return pedacos.every(function (pd) { return p.palavras.some(function (w) { return w.indexOf(pd) === 0; }); });
    });
  }
  function buscarLocal(termo) {
    var pedacos = termo.split(' ');
    var achados = filtrarLocal(pedacos);
    // nome completo não bateu? tenta só o primeiro nome (ex.: "Ney Silva" acha "Ney")
    if (!achados.length && pedacos.length > 1 && pedacos[0].length >= 3) achados = filtrarLocal([pedacos[0]]);
    return achados.slice(0, 6);
  }

  /* ---------- busca ---------- */
  var seqBusca = 0, timerBusca = null;
  var textoAjuda = $('#buscaAjuda').textContent;

  function buscarNome() {
    var digitado = inputBusca.value.trim();
    var termo = normalizar(digitado);
    var minha = ++seqBusca;
    clearTimeout(timerBusca);
    $('#naoAchou').hidden = true;
    $('#erroBusca').hidden = true;
    $('#buscaAjuda').textContent = textoAjuda;

    if (termo.replace(/ /g, '').length < 3) {
      listaResultados.hidden = true;
      listaResultados.innerHTML = '';
      return;
    }
    if (!usaPlanilha) { mostrarResultados(buscarLocal(termo)); return; }

    $('#buscaAjuda').textContent = 'Buscando…';
    timerBusca = setTimeout(function () {
      fetch(urlPlanilha + '?acao=buscar&q=' + encodeURIComponent(digitado))
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (minha !== seqBusca) return;
          if (!d.ok) throw new Error(d.erro);
          $('#buscaAjuda').textContent = textoAjuda;
          mostrarResultados(d.resultados || []);
        })
        .catch(function () {
          if (minha !== seqBusca) return;
          $('#buscaAjuda').textContent = textoAjuda;
          listaResultados.hidden = true;
          $('#erroBusca').hidden = false;
        });
    }, 350);
  }

  function mostrarResultados(lista) {
    listaResultados.innerHTML = '';
    if (!lista.length) { listaResultados.hidden = true; $('#naoAchou').hidden = false; return; }
    lista.forEach(function (r) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'resultado';
      var n = document.createElement('span');
      n.className = 'resultado-nome';
      n.textContent = r.nome;
      b.appendChild(n);
      var outros = r.convite.pessoas.map(function (p) { return p.nome; }).filter(function (x) { return x !== r.nome; });
      if (outros.length) {
        var s = document.createElement('span');
        s.className = 'resultado-com';
        s.textContent = 'Convite com ' + emLista(outros);
        b.appendChild(s);
      }
      b.addEventListener('click', function () { escolherConvidado(r); });
      li.appendChild(b);
      listaResultados.appendChild(li);
    });
    listaResultados.hidden = false;
  }

  inputBusca.addEventListener('input', buscarNome);
  inputBusca.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); var b = listaResultados.querySelector('button'); if (b) b.click(); }
  });

  /* ---------- convite escolhido ---------- */
  function escolherConvidado(r) {
    conviteAtual = r.convite;
    quemConfirma = r.nome;
    var jaRespondeu = !!conviteAtual.respondidoEm;
    $('#campoBusca').hidden = true;

    var ul = $('#listaPessoas');
    ul.innerHTML = '';
    conviteAtual.pessoas.forEach(function (p) {
      var li = document.createElement('li');
      li.innerHTML = '<label class="pessoa"><input type="checkbox"><span class="marca" aria-hidden="true"></span>' +
        '<span class="pessoa-nome"></span><span class="pessoa-status"></span></label>';
      li.querySelector('.pessoa-nome').textContent = p.nome;
      var cb = li.querySelector('input');
      cb.value = p.nome;
      cb.checked = jaRespondeu ? ehVai(p.presenca) : p.nome === r.nome;
      cb.addEventListener('change', atualizarResumo);
      ul.appendChild(li);
    });

    $('#jaRespondido').hidden = !jaRespondeu;
    if (jaRespondeu) {
      $('#jaRespondido').textContent = 'Este convite já foi respondido em ' + conviteAtual.respondidoEm +
        '. Se algo mudou, é só ajustar e enviar de novo.';
    }
    $('#conviteInstr').textContent = conviteAtual.pessoas.length > 1
      ? 'Marque quem vai ao casamento:'
      : 'Marque se você vai ao casamento:';

    var maxAcomp = conviteAtual.acompanhantes || 0;
    $('#acompCampos').innerHTML = '';
    $('#acompArea').hidden = !maxAcomp;
    if (maxAcomp) {
      $('#acompInstr').textContent = maxAcomp === 1
        ? 'Seu convite inclui 1 acompanhante. Se ele ou ela for, escreva o nome completo:'
        : 'Seu convite inclui até ' + maxAcomp + ' acompanhantes. Escreva o nome completo de quem for:';
      (conviteAtual.acompNomes || []).slice(0, maxAcomp).forEach(function (n) { adicionarAcomp(n, false); });
    }
    atualizarBotaoAcomp();

    $('#erroEnvio').hidden = true;
    $('#conviteCard').hidden = false;
    $('#campoRecado').hidden = false;
    $('#btnEnviar').hidden = false;
    atualizarResumo();
    $('#trocarNome').focus({ preventScroll: true });
    $('#conviteCard').scrollIntoView({ behavior: reduzMovimento ? 'auto' : 'smooth', block: 'start' });
  }

  function recomecar() {
    conviteAtual = null;
    ['#conviteCard', '#campoRecado', '#resumo', '#btnEnviar', '#erroEnvio'].forEach(function (s) { $(s).hidden = true; });
    $('#campoBusca').hidden = false;
    inputBusca.value = '';
    buscarNome();
  }
  $('#trocarNome').addEventListener('click', function () { recomecar(); inputBusca.focus(); });

  /* ---------- acompanhantes ---------- */
  function camposAcomp() { return Array.prototype.slice.call($('#acompCampos').querySelectorAll('input')); }
  function atualizarBotaoAcomp() {
    $('#addAcomp').hidden = !conviteAtual || camposAcomp().length >= (conviteAtual.acompanhantes || 0);
  }
  function adicionarAcomp(valor, focar) {
    var linha = document.createElement('div');
    linha.className = 'acomp-linha';
    linha.innerHTML = '<input type="text" autocomplete="off" autocapitalize="words" placeholder="Nome e sobrenome" aria-label="Nome do acompanhante">' +
      '<button type="button" class="acomp-remover" aria-label="Remover acompanhante">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
    var inp = linha.querySelector('input');
    inp.value = valor || '';
    inp.addEventListener('input', atualizarResumo);
    linha.querySelector('button').addEventListener('click', function () {
      linha.remove();
      atualizarBotaoAcomp();
      atualizarResumo();
      if (!$('#addAcomp').hidden) $('#addAcomp').focus();
    });
    $('#acompCampos').appendChild(linha);
    atualizarBotaoAcomp();
    if (focar) inp.focus();
  }
  $('#addAcomp').addEventListener('click', function () { adicionarAcomp('', true); atualizarResumo(); });

  /* ---------- resumo ---------- */
  function coletar() {
    var vao = [], naoVao = [];
    $('#listaPessoas').querySelectorAll('input').forEach(function (cb) {
      (cb.checked ? vao : naoVao).push(cb.value);
      var rotulo = cb.closest('.pessoa');
      rotulo.classList.toggle('vai', cb.checked);
      rotulo.querySelector('.pessoa-status').textContent = cb.checked ? 'Vai' : 'Não vai';
    });
    var acomp = camposAcomp().map(function (i) { return i.value.trim().replace(/\s+/g, ' '); }).filter(Boolean);
    return { vao: vao, naoVao: naoVao, acomp: acomp, total: vao.length + acomp.length };
  }

  function variasPessoas(d) { return conviteAtual.pessoas.length > 1 || d.acomp.length > 0; }

  function atualizarResumo() {
    if (!conviteAtual) return;
    var d = coletar();
    var r = $('#resumo');
    r.hidden = false;
    r.innerHTML = '';
    var t = document.createElement('p');
    t.className = 'resumo-titulo';
    t.textContent = 'Confira os nomes antes de enviar';
    r.appendChild(t);

    if (d.total) {
      var sub = document.createElement('p');
      sub.textContent = d.total === 1 ? 'Vai ao casamento:' : 'Vão ao casamento (' + d.total + ' pessoas):';
      r.appendChild(sub);
      var ul = document.createElement('ul');
      d.vao.forEach(function (n) { var li = document.createElement('li'); li.textContent = n; ul.appendChild(li); });
      d.acomp.forEach(function (n) { var li = document.createElement('li'); li.textContent = n + ' (acompanhante)'; ul.appendChild(li); });
      r.appendChild(ul);
      if (d.naoVao.length) {
        var nv = document.createElement('p');
        nv.className = 'resumo-nao';
        nv.textContent = (d.naoVao.length === 1 ? 'Não vai: ' : 'Não vão: ') + emLista(d.naoVao);
        r.appendChild(nv);
      }
    } else {
      var nada = document.createElement('p');
      nada.textContent = conviteAtual.pessoas.length > 1
        ? 'Ninguém deste convite vai ao casamento.'
        : 'Você vai avisar que não poderá ir.';
      r.appendChild(nada);
    }
    var vozPlural = conviteAtual.pessoas.length > 1;
    $('#txtEnviar').textContent = d.total
      ? (usaPlanilha ? 'Confirmar presença' : 'Confirmar presença pelo WhatsApp')
      : 'Avisar que não ' + (vozPlural ? 'poderemos' : 'poderei') + ' ir';
  }

  /* ---------- envio ---------- */
  function mensagemWhatsApp(d, recado) {
    var item = function (n) { return '• ' + n; };
    var varios = variasPessoas(d);
    var msg = 'Olá, ' + C.noiva + ' e ' + C.noivo + '! 💜\n';
    if (d.total) {
      msg += 'Confirmação de presença no casamento:\n\n' +
        '✅ ' + (d.total === 1 ? 'Vai' : 'Vão (' + d.total + ')') + ':\n' +
        d.vao.map(item).concat(d.acomp.map(function (n) { return '• ' + n + ' (acompanhante)'; })).join('\n');
      if (d.naoVao.length) msg += '\n\n❌ ' + (d.naoVao.length === 1 ? 'Não vai' : 'Não vão') + ':\n' + d.naoVao.map(item).join('\n');
    } else {
      msg += 'Infelizmente não ' + (varios ? 'poderemos' : 'poderei') + ' ir ao casamento:\n' +
        d.naoVao.map(item).join('\n') + '\n\n' +
        (varios ? 'Desejamos' : 'Desejo') + ' toda a felicidade do mundo a vocês!';
    }
    if (recado) msg += '\n\nRecado: ' + recado;
    if (conviteAtual.pessoas.length > 1) msg += '\n\n(Enviado por ' + quemConfirma + ')';
    return 'https://wa.me/' + numeroWpp + '?text=' + encodeURIComponent(msg);
  }

  function mostrarSucesso(d) {
    var varios = variasPessoas(d);
    $('#sucessoTitulo').textContent = d.total ? 'Presença confirmada!' : 'Resposta recebida';
    $('#sucessoTexto').textContent = d.total
      ? (d.total === 1 ? 'Recebemos a sua confirmação.' : 'Recebemos a confirmação de ' + d.total + ' pessoas.') +
        ' Mal podemos esperar para celebrar com ' + (varios ? 'vocês' : 'você') + '!'
      : 'Obrigado por nos avisar. Vamos sentir ' + (varios ? 'a falta de vocês' : 'sua falta') + '!';
    $('#formRsvp').hidden = true;
    $('#sucesso').hidden = false;
    $('#sucesso').focus({ preventScroll: true });
    $('#sucesso').scrollIntoView({ behavior: reduzMovimento ? 'auto' : 'smooth', block: 'center' });
    if (d.total) coracoes($('#sucesso svg'));
  }

  $('#outroConvite').addEventListener('click', function () {
    $('#sucesso').hidden = true;
    $('#formRsvp').hidden = false;
    $('#rsvpRecado').value = '';
    recomecar();
    inputBusca.focus();
  });

  $('#formRsvp').addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (!conviteAtual) { inputBusca.focus(); return; }
    var d = coletar();
    var recado = $('#rsvpRecado').value.trim();

    if (!usaPlanilha) {
      if (!numeroWpp) { aviso('Falta configurar o número do WhatsApp em js/config.js.'); return; }
      var url = mensagemWhatsApp(d, recado);
      var janela = window.open(url, '_blank');
      if (!janela) location.href = url;
      return;
    }

    var btn = $('#btnEnviar');
    var textoBotao = $('#txtEnviar').textContent;
    btn.disabled = true;
    $('#txtEnviar').textContent = 'Enviando…';
    $('#erroEnvio').hidden = true;

    fetch(urlPlanilha, {
      method: 'POST',
      body: JSON.stringify({ convite: conviteAtual.id, enviadoPor: quemConfirma, vao: d.vao, acompanhantes: d.acomp, recado: recado })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.erro);
        mostrarSucesso(d);
      })
      .catch(function () {
        if (numeroWpp) $('#linkErroWpp').href = mensagemWhatsApp(d, recado);
        $('#erroEnvio').hidden = false;
      })
      .then(function () {
        btn.disabled = false;
        $('#txtEnviar').textContent = textoBotao;
      });
  });

  /* ==========================================================
     PIX — gera o código "copia e cola" (padrão BR Code do Banco Central)
     ========================================================== */
  function semAcento(t) { return (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function campo(id, valor) { return id + (valor.length < 10 ? '0' : '') + valor.length + valor; }
  function crc16(texto) {
    var crc = 0xFFFF;
    for (var i = 0; i < texto.length; i++) {
      crc ^= texto.charCodeAt(i) << 8;
      for (var j = 0; j < 8; j++) crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xFFFF : (crc << 1) & 0xFFFF;
    }
    return ('0000' + crc.toString(16).toUpperCase()).slice(-4);
  }
  function codigoPix(valor) {
    var nome = semAcento(C.pix.nome).replace(/[^A-Za-z0-9 ]/g, '').trim().slice(0, 25) || 'RECEBEDOR';
    var cidade = semAcento(C.pix.cidade).replace(/[^A-Za-z0-9 ]/g, '').trim().slice(0, 15) || 'BRASIL';
    var p = campo('00', '01') +
      campo('26', campo('00', 'br.gov.bcb.pix') + campo('01', C.pix.chave.trim())) +
      campo('52', '0000') +
      campo('53', '986') +
      (valor > 0 ? campo('54', valor.toFixed(2)) : '') +
      campo('58', 'BR') +
      campo('59', nome) +
      campo('60', cidade) +
      campo('62', campo('05', '***')) +
      '6304';
    return p + crc16(p);
  }
  window.__codigoPix = codigoPix; // usado só nos testes

  var pixDinamico = !!(C.pix.chave && C.pix.chave.trim());

  // chave formatada para leitura (CPF: 000.000.000-00); copia sempre só os dígitos
  function chaveExibida() {
    var k = (C.pix.chave || '').trim();
    return /^\d{11}$/.test(k) ? k.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4') : k;
  }

  // caixinhas com a chave Pix (topo dos presentes e rodapé)
  if (pixDinamico) {
    document.querySelectorAll('[data-pix]').forEach(function (box) {
      box.innerHTML = '<p class="pix-info-titulo"></p><p class="pix-info-chave"></p>' +
        '<p class="pix-info-nome"></p><button type="button" class="botao pix-info-copiar">Copiar chave Pix</button>';
      box.querySelector('.pix-info-titulo').textContent = 'Chave Pix' + (C.pix.tipoChave ? ' (' + C.pix.tipoChave + ')' : '');
      box.querySelector('.pix-info-chave').textContent = chaveExibida();
      box.querySelector('.pix-info-nome').textContent = C.pix.titular || '';
      box.querySelector('button').addEventListener('click', function () {
        copiar(C.pix.chave.trim(), 'Chave Pix copiada.');
      });
    });
  } else {
    document.querySelectorAll('[data-pix]').forEach(function (box) { box.hidden = true; });
  }
  var folha = $('#folha'), fundo = $('#folhaFundo');
  var codigoAtual = '', valorAtual = 0, livre = false, gatilho = null;

  function desenharQr(texto) {
    var box = $('#qr');
    if (!texto) { box.innerHTML = ''; return; }
    var qr = qrcode(0, 'M');
    qr.addData(texto);
    qr.make();
    box.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  }

  function prepararPix() {
    var btn = $('#btnCopiar');
    btn.classList.remove('ok');
    $('#txtCopiar').textContent = 'Copiar código Pix';

    if (pixDinamico) {
      codigoAtual = codigoPix(valorAtual);
      desenharQr(codigoAtual);
      $('#folhaPasso').innerHTML = livre && !valorAtual
        ? 'No app do seu banco, escolha <strong>Pix copia e cola</strong>, cole o código e digite o valor.'
        : 'No app do seu banco, escolha <strong>Pix copia e cola</strong> e cole o código. O valor já vem preenchido.';
      var chave = $('#folhaChave');
      chave.hidden = false;
      chave.innerHTML = 'Chave Pix' + (C.pix.tipoChave ? ' (' + C.pix.tipoChave + ')' : '') +
        ': <span></span><button type="button">copiar</button><br><small></small>';
      chave.querySelector('span').textContent = chaveExibida();
      chave.querySelector('small').textContent = C.pix.titular ? 'Em nome de ' + C.pix.titular : '';
      chave.querySelector('button').onclick = function () { copiar(C.pix.chave.trim(), 'Chave Pix copiada.'); };
    } else {
      // modo simples: QR Code e código gerados no app do banco
      codigoAtual = (C.pix.copiaECola || '').trim();
      btn.hidden = !codigoAtual;
      var box = $('#qr');
      box.innerHTML = '';
      var img = new Image();
      img.alt = 'QR Code Pix';
      img.src = C.pix.imagemQr;
      img.onerror = function () { $('.qr-area').hidden = true; };
      $('.qr-area').hidden = false;
      box.appendChild(img);
      $('#folhaPasso').innerHTML = valorAtual
        ? 'No app do seu banco, use o Pix e informe o valor de <strong>' + real.format(valorAtual) + '</strong>.'
        : 'No app do seu banco, use o Pix e informe o valor que desejar.';
    }
  }

  function abrirFolha(presente, botao) {
    gatilho = botao;
    livre = !presente;
    valorAtual = presente ? presente.valor : 0;
    $('#folhaTitulo').textContent = presente ? presente.nome : 'Presente com valor livre';
    $('#folhaValor').textContent = presente ? real.format(presente.valor) : '';
    $('#campoLivre').hidden = !livre;
    $('#valorLivre').value = '';
    prepararPix();
    fundo.hidden = false;
    folha.hidden = false;
    folha.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    (livre ? $('#valorLivre') : $('#folhaTitulo')).focus({ preventScroll: true });
  }
  function fecharFolha() {
    folha.hidden = true;
    fundo.hidden = true;
    document.body.style.overflow = '';
    if (gatilho) gatilho.focus({ preventScroll: true });
  }
  $('#folhaFechar').addEventListener('click', fecharFolha);
  fundo.addEventListener('click', fecharFolha);

  $('#valorLivre').addEventListener('input', function (e) {
    var limpo = e.target.value.replace(/[^\d,]/g, '');
    var partesValor = limpo.split(',');
    if (partesValor.length > 2) limpo = partesValor[0] + ',' + partesValor.slice(1).join('');
    if (partesValor[1] && partesValor[1].length > 2) limpo = partesValor[0] + ',' + partesValor[1].slice(0, 2);
    e.target.value = limpo;
    var v = parseFloat(limpo.replace(',', '.'));
    valorAtual = isFinite(v) && v > 0 ? Math.round(v * 100) / 100 : 0;
    clearTimeout(e.target.t);
    e.target.t = setTimeout(prepararPix, 250);
  });

  function copiar(texto, mensagem) {
    function ok() { aviso(mensagem); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).then(ok, function () { copiarAntigo(texto) && ok(); });
    } else if (copiarAntigo(texto)) ok();
  }
  function copiarAntigo(texto) {
    var t = document.createElement('textarea');
    t.value = texto;
    t.setAttribute('readonly', '');
    t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t);
    t.select(); t.setSelectionRange(0, texto.length);
    var deu = false;
    try { deu = document.execCommand('copy'); } catch (e) {}
    t.remove();
    return deu;
  }

  function coracoes(origem) {
    if (reduzMovimento) return;
    var r = origem.getBoundingClientRect();
    for (var i = 0; i < 7; i++) {
      var c = document.createElement('span');
      c.className = 'coracao';
      c.textContent = '♥';
      c.style.left = (r.left + r.width / 2 - 8 + (Math.random() * 60 - 30)) + 'px';
      c.style.top = (r.top + 4) + 'px';
      c.style.setProperty('--dx', (Math.random() * 60 - 30).toFixed(0) + 'px');
      c.style.animationDelay = (i * 0.06) + 's';
      document.body.appendChild(c);
      setTimeout(function (el) { el.remove(); }, 1400, c);
    }
  }

  $('#btnCopiar').addEventListener('click', function () {
    if (!codigoAtual) return;
    var btn = this;
    copiar(codigoAtual, 'Código Pix copiado. Agora é só colar no app do banco.');
    btn.classList.add('ok');
    $('#txtCopiar').textContent = 'Código copiado';
    coracoes(btn);
  });

  // desenhos dos presentes (traço fino, 24x24)
  var ICONES = {
    pratos: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/>',
    talheres: '<path d="M5 3v4.5a2 2 0 0 0 4 0V3M7 3v18M17.5 21V3c-2.2 1.6-3.5 4.6-3.5 8.5h3.5"/>',
    copos: '<path d="M3.5 6h7l-1 13.2a1.5 1.5 0 0 1-1.5 1.3H6a1.5 1.5 0 0 1-1.5-1.3zM13.5 6h7l-1 13.2a1.5 1.5 0 0 1-1.5 1.3h-2a1.5 1.5 0 0 1-1.5-1.3zM4 11h6M14 11h6"/>',
    panelas: '<path d="M5 11h14v6.5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 17.5zM4 11h16M8 11a4 3 0 0 1 8 0M12 8V6.5M5 13H2.5M19 13h2.5"/>',
    airfryer: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M5 12h14M10 16.5h4"/><circle cx="12" cy="7.5" r="1.6"/>',
    liquidificador: '<path d="M7 3h10l-1.5 11h-7zM7.5 14h9l1 7h-11zM12 5.5v5"/><circle cx="12" cy="17.5" r=".9"/>',
    microondas: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><rect x="5" y="8" width="10" height="8" rx="1"/><circle cx="18.2" cy="9.3" r=".7"/><circle cx="18.2" cy="12" r=".7"/><path d="M17.2 15h2"/>',
    sanduicheira: '<path d="M3.5 15.5h17v1.5a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 17zM3.5 13.5c0-4 3.8-7 8.5-7s8.5 3 8.5 7zM20 10.5l2.5-1.2"/>',
    utensilios: '<path d="M8 21v-9M5.5 3h5v6.5a2.5 2.5 0 0 1-5 0zM7.2 4.8v3.4M8.8 4.8v3.4M16 3v10.5M13 15a3 3 0 0 0 6 0z"/>',
    vaso: '<path d="M9 13h6l-.4 2.3c1.6 1.2 1.6 4.6 0 5.7H9.4c-1.6-1.1-1.6-4.5 0-5.7zM12 13V7.5M12 10.5 8.8 7.6M12 9.6l3.2-2.4"/><circle cx="12" cy="5.6" r="1.6"/><circle cx="8" cy="6.6" r="1.2"/><circle cx="16" cy="6" r="1.2"/>',
    tapete: '<rect x="5" y="6" width="14" height="12" rx="1"/><path d="M12 9.6l2.4 2.4-2.4 2.4L9.6 12zM5 8H2.8M5 10.7H2.8M5 13.3H2.8M5 16H2.8M19 8h2.2M19 10.7h2.2M19 13.3h2.2M19 16h2.2"/>',
    cama: '<path d="M3 6v13M21 19v-4.5M3 15h18M5 12a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 11 12v1H5zM11 15v-3a1.5 1.5 0 0 1 1.5-1.5h6A2.5 2.5 0 0 1 21 13v1.5"/>',
    toalhas: '<rect x="4" y="13" width="16" height="6.5" rx="1.5"/><rect x="5.5" y="6.5" width="13" height="6.5" rx="1.5"/><path d="M4 16.3h16M5.5 9.8h13"/>',
    cesto: '<path d="M8 9c.4-2 1.6-3 3.2-3s2.3 1.2 4.3.6M4 9h16M5.2 9l1.4 11h10.8L18.8 9M9.3 9l.5 11M14.7 9l-.5 11M5.8 14.2h12.4"/>',
    geladeira: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M6 9h12M9 5.2v1.6M9 11.5v3"/>',
    lavadora: '<rect x="4" y="2.5" width="16" height="19" rx="2"/><path d="M4 7h16M13.5 4.8h3.5"/><circle cx="12" cy="14" r="4.5"/><circle cx="7" cy="4.8" r=".7"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2"/>',
    pressao: '<path d="M4 11h12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM3.5 11c0-2.5 2.9-4 6.5-4s6.5 1.5 6.5 4M10 7V5M8.8 5h2.4M16 10.5h5.5"/>',
    ferro: '<path d="M2.5 18c2-5 6-7.5 11.5-7.5h5.5a1.5 1.5 0 0 1 1.5 1.5v6zM8.5 12c.3-3.6 1.8-5.5 4.5-5.5h5.5a1.5 1.5 0 0 1 1.5 1.5v2.5M2.5 18H21M10 14.5h.01M13 14.5h.01M16 14.5h.01"/>',
    arroz: '<path d="M5 10.5h14v7.5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM4.5 10.5c0-3 3.4-5 7.5-5s7.5 2 7.5 5zM12 5.5V4M10 15.5h4"/>',
    espelho: '<ellipse cx="12" cy="9.8" rx="5.5" ry="7.3"/><path d="M12 17.1V21M8.5 21h7M9.4 7.2a3.2 3.2 0 0 1 2-2.2"/>',
    aspirador: '<path d="M17.5 2.5 11 17.5M15.5 2.5h3.5M5.5 17.5h8a1.5 1.5 0 0 1 1.5 1.5v1H4v-1a1.5 1.5 0 0 1 1.5-1.5zM12.4 9.8l2.6 1.2-1.6 3.6-2.6-1.2z"/>',
    presente: '<rect x="4" y="9" width="16" height="4" rx="1"/><path d="M5.5 13v7.5h13V13M12 9v11.5M12 9c-1.5-3-5-4-5-1.5S10 9 12 9zM12 9c1.5-3 5-4 5-1.5S14 9 12 9z"/>'
  };

  // lista
  var lista = $('#listaPresentes');
  C.presentes.concat([null]).forEach(function (p) {
    var li = document.createElement('li');
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'presente' + (p ? '' : ' livre');
    var desenho = ICONES[(p && p.icone) || 'presente'] || ICONES.presente;
    b.innerHTML = '<span class="p-nome"></span>' +
      '<svg class="p-icone" viewBox="0 0 24 24" aria-hidden="true">' + desenho + '</svg>' +
      '<span class="p-valor"></span>';
    b.querySelector('.p-nome').textContent = p ? p.nome : 'Presente com valor livre';
    b.querySelector('.p-valor').textContent = p ? real.format(p.valor) : 'Você escolhe';
    b.addEventListener('click', function () { abrirFolha(p, b); });
    li.appendChild(b);
    lista.appendChild(li);
  });

  /* ==========================================================
     TECLADO
     ========================================================== */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!folha.hidden) fecharFolha();
      else if (!luz.hidden) fecharLuz();
    }
    if (!luz.hidden && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      trilho.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * trilho.clientWidth, behavior: 'smooth' });
    }
  });
})();
