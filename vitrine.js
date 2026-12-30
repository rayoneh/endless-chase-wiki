// Cartões de build, a página de recomendadas e a de mais usadas. Os votos em si ficam em votos.js.
(function (raiz) {
'use strict';
var W = raiz.WIKI, J = W.jogo, C = raiz.Conta, A = raiz.Arsenal, K = raiz.Criador, esc = A.esc, HEROIS = Object.keys(J.herois), POR = 20;
function u(l) { return W.textos[l].ui.v; }
function dois(l) { return l === 'zh' ? '：' : ': '; }
function junta(l, x) { return x.join(l === 'zh' ? '、' : ', '); }
function nv(l, n, b) { var v = u(l); return v.nv.replace('%', n) + (n > C.limite(b.n) ? ' (' + v.vale.replace('%', C.limite(b.n)) + ')' : ''); }
function nomePeca(l, s, c) { return c ? W.itens[l].conjuntos[c].pecas[s] : W.itens[l].slots[s]; }

// b: a build aberta. o: { titulo, tag, texto, jogar, hab, c, botoes, fechado }
function cartao(l, b, o) {
  var t = W.itens[l], y = K.real(b), h = b.h, r = C.calcular(y), v = u(l), tag = o.tag || 'h3';
  var iguais = b.junto, sub = [o.titulo ? '' : W.textos[l].paginas[h].t, v.nivel.replace('%', b.n), iguais ? v.itens.replace('%', t.raridades[b.r]) : v.misto, v.ate.replace('%', C.limite(b.n))].filter(Boolean);
  var arv = J.arvores[h], ativas = arv.filter(function (x) { return b.u.indexOf(x.id) >= 0; }), pontos = arv.filter(function (x) { return C.nivelHab(h, x.id, b.t); });
  var mao = o.hab === undefined ? 0 : o.hab, forca = C.calcular(y, mao).base / r.base - 1;
  var cent = o.c || Object.keys(b.c), batem = r.habs.filter(function (x) { return x.dano && b.u.indexOf(x.id) >= 0; }).map(function (x) { return t.arvores[h][x.id][0]; });
  var k = r.reage && r.reage.k, inteiro = C.completo(y);
  var linhas = [
    [v.pecas, '<ul class="pcs">' + Object.keys(J.pecas).map(function (s) { var p = b.p[s]; return p ? '<li>' + A.img(A.imgPeca(s, p.c), '', 32) + '<span>' + esc(nomePeca(l, s, p.c)) + (iguais ? '' : ' <small>' + esc(nv(l, p.n, b)) + '</small>') + '</span></li>' : ''; }).join('') + '</ul>'],
    [v.ativas, ativas.map(function (x) { return '<b>' + esc(t.arvores[h][x.id][0]) + '</b>'; }).join(l === 'zh' ? '、' : ', ') + (mao && batem.length ? '<br><small>' + esc(v.usa.replace('#', batem.join(l === 'pt' ? ' e ' : l === 'en' ? ' and ' : '和')).replace('@', A.nomeArma(l, b.a[mao].k)).replace('%', A.num(l, forca * 100, 0) + '%')) + '</small>' : '')],
    [v.pontos, junta(l, pontos.map(function (x) { return esc(t.arvores[h][x.id][0]) + ' <b>' + C.nivelHab(h, x.id, b.t) + '</b>'; }))],
    cent.length ? [o.c ? v.procure : v.cent, '<ul class="pcs">' + cent.map(function (c) { return '<li>' + A.img('ic_' + C.centelha(c).icone, '', 28) + '<span>' + esc((t.centelhas[c] || t.especiais[c])[0]) + (o.c ? '' : ' <b>' + b.c[c] + '</b>') + '</span></li>'; }).join('') + '</ul>'] : null
  ].filter(Boolean);
  var resto = '<dl class="det">' + linhas.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>';
  return '<article class="bd" style="--cor:' + J.herois[h].cor + '"><header>' + A.img(h + '_baixo_0', '', 56) + '<div><' + tag + '>' + esc(o.titulo || A.nomeArma(l, b.a[b.m].k)) + '</' + tag + '><p class="leve">' + esc(sub.join(' · ')) + '</p></div></header>' +
    (o.texto ? '<p>' + esc(o.texto) + '</p>' : '') +
    '<ul class="trio dupla2">' + b.a.map(function (a, i) {
      return '<li' + (i === b.m ? ' class="mao"' : '') + '>' + A.img(A.imgArma(a.k), '', 48) + '<span><b>' + esc(A.nomeArma(l, a.k)) + '</b><small>' + esc(A.skill(l, a.k)[0]) + (iguais ? '' : ' · ' + esc(nv(l, a.n, b)) + ' ' + esc(t.raridades[a.r])) + '</small></span></li>';
    }).join('') + '</ul>' +
    (k ? '<p class="faz" style="--cor:' + J.reacoes[k].cor + '">' + A.img('ic_' + J.reacoes[k].icone, '', 28) + '<span><b>' + esc(t.reacoes[k][0]) + '</b> ' + esc(t.reacoes[k][1]) + '</span></p>' : '') +
    (inteiro && J.conjuntos[h].reacao === k ? '<p class="faz" style="--cor:' + J.conjuntos[h].cor + '">' + A.img(A.imgPeca('Capacete', h), '', 28) + '<span><b>' + esc(v.completo) + '</b> ' + esc(t.conjuntos[h].completo) + '</span></p>' : '') +
    '<dl class="doisn"><div><dt>' + esc(v.dps) + '</dt><dd>' + A.num(l, r.total, 0) + '</dd>' + (k ? '<dd class="mais">' + A.num(l, r.reage.total, 0) + ' <small>' + esc(v.com_reacao.replace('%', t.reacoes[k][0])) + '</small></dd>' : '') + '</div><div><dt>' + esc(v.aguenta) + '</dt><dd>' + A.num(l, r.aguenta, 0) + '</dd></div></dl>' +
    (o.jogar ? '<p><b>' + esc(v.jogar) + dois(l) + '</b>' + esc(o.jogar) + '</p>' : '') +
    (o.fechado ? '<details' + (o.aberto ? ' open' : '') + ' data-d="' + esc(o.fechado) + '"><summary>' + esc(v.resto) + '</summary>' + resto + '</details>' : resto) +
    '<div class="linha">' + (o.botoes || '') + '<a class="bt" href="#' + l + '-builds--' + K.codigo(b) + '">' + esc(v.abrir) + '</a></div></article>';
}
function recomenda(l, h) {
  return '<div class="bds">' + W.recomendadas[h].map(function (x) {
    var t = u(l).b[h][x.id];
    return cartao(l, K.le(x.cod), { titulo: u(l)[x.id] + dois(l) + t[0], texto: t[1], jogar: t[2], hab: x.hab, c: x.c });
  }).join('') + '</div>';
}

// ---- mais usadas
var el, L, est = null, filtro = '', quero = null, ordem = null, mostra = POR, aviso = '', abertos = {};
function valida(c) { var b = K.le(c); return b && K.padrao(b) === c ? b : null; }
function lista() { // a ordem só muda ao entrar na página ou trocar de herói, para nada fugir do dedo
  var m = {}; est.lista.forEach(function (x) { m[x.c] = x; });
  var cs = est.lista.map(function (x) { return x.c; });
  function melhor(p, q) { return m[q].n - m[p].n || m[q].quando - m[p].quando; }
  if (!ordem) ordem = cs.slice().sort(melhor); else cs.sort(melhor).forEach(function (c) { if (ordem.indexOf(c) < 0) { var i = ordem.findIndex(function (o) { return !m[o] || m[o].n < m[c].n; }); ordem.splice(i < 0 ? ordem.length : i, 0, c); } });
  return ordem.map(function (c) { var b = valida(c); return b && (!filtro || b.h === filtro) ? { c: c, b: b, n: m[c] ? m[c].n : 0, meu: !!(m[c] && m[c].meu) } : null; }).filter(Boolean);
}
function botaoVoto(x) {
  var v = u(L), n = x.n === 1 ? v.um_voto : v.votos.replace('%', x.n);
  return '<button type="button" class="voto" data-v="' + x.c + '" aria-pressed="' + x.meu + '"' + (est.pode ? '' : ' disabled') + '>' + A.img('ic_coracao', '', 24) + '<span>' + esc(n) + '</span><em>' + esc(x.meu ? v.votou : v.votar) + '</em></button>';
}
function sEnviar() {
  var v = u(L), b = quero && K.le(quero), x = b && est.lista.find(function (i) { return i.c === quero; });
  if (est.fase !== 'pronto' || !est.pode) return '';
  if (!b) return '<section class="envie"><h2>' + esc(v.envie) + '</h2><p>' + esc(v.envieT) + '</p><div class="linha"><a class="bt" href="#' + L + '-builds">' + esc(v.ir) + '</a></div></section>';
  return '<section class="envie"><h2>' + esc(v.sua) + '</h2><p>' + esc(x && x.meu ? v.ja : x ? v.existe : v.suaT) + '</p>' + cartao(L, b, { fechado: 'sua', aberto: abertos.sua, botoes: x && x.meu ? '' : '<button type="button" class="forte" data-e="' + quero + '">' + esc(x ? v.votar : v.enviar) + '</button>' }) + '</section>';
}
function pinta() {
  if (!el || !est) return;
  var v = u(L), a = document.activeElement, foco = a && el.contains(a) ? ['data-v', 'data-e', 'data-h', 'data-m'].map(function (k) { return a.hasAttribute(k) ? '[' + k + '="' + a.getAttribute(k) + '"]' : ''; }).join('') : '', s;
  if (est.fase === 'espera') s = '<p class="estado">' + esc(est.atraso ? v.demora : v.espera) + '</p>';
  else if (est.fase === 'sem') s = '<p class="estado">' + esc(v.sem) + '</p>';
  else if (est.fase === 'erro') s = '<p class="estado">' + esc(v.erro) + '</p>';
  else {
    var l = lista(), nenhuma = !est.lista.length && !l.length;
    s = (est.pode ? '' : '<p class="estado">' + esc(v.olhar) + '</p>') + '<h2>' + esc(v.lista) + '</h2>' +
      (nenhuma ? '' : '<div class="chips" role="group" aria-label="' + esc(v.filtro) + '">' + [''].concat(HEROIS).map(function (h) { return '<button type="button" data-h="' + h + '" aria-pressed="' + (h === filtro) + '">' + esc(h ? W.textos[L].paginas[h].t : v.todos) + '</button>'; }).join('') + '</div>') +
      (l.length ? '<div class="bds">' + l.slice(0, mostra).map(function (x) { return cartao(L, x.b, { fechado: x.c, aberto: abertos[x.c], botoes: botaoVoto(x) }); }).join('') + '</div>' + (l.length > mostra ? '<div class="linha"><button type="button" data-m="1">' + esc(v.mais) + '</button></div>' : '') : '<p class="estado">' + esc(nenhuma ? v.vazio : v.vazioH) + '</p>') + sEnviar();
  }
  el.innerHTML = '<p class="recado" role="status">' + esc(aviso) + '</p>' + s;
  if (foco) { var f = el.querySelector(foco); if (f && !f.disabled) f.focus({ preventScroll: true }); }
}
function vota(c, sim, enviou) {
  aviso = '';
  raiz.Votos.vota(c, sim).then(function () { aviso = enviou ? u(L).enviada : ''; pinta(); }, function (e) { aviso = e && e.message === 'limite' ? u(L).limite.replace('%', raiz.Votos.LIMITE) : e && e.code === 'quota_exceeded' ? u(L).cheia : u(L).falhou; pinta(); });
}
function monta(alvo, l, cod) {
  el = alvo; L = l; ordem = null; mostra = POR; aviso = ''; var a = K.atual(); quero = cod ? K.padrao(K.le(cod)) : quero || (a ? K.padrao(a) : null);
  el.addEventListener('click', function (e) {
    var x = e.target.closest('button'); if (!x || x.disabled) return;
    if (x.hasAttribute('data-v')) vota(x.getAttribute('data-v'), x.getAttribute('aria-pressed') !== 'true');
    else if (x.hasAttribute('data-e')) vota(x.getAttribute('data-e'), true, true);
    else if (x.hasAttribute('data-h')) { filtro = x.getAttribute('data-h'); ordem = null; mostra = POR; pinta(); }
    else if (x.hasAttribute('data-m')) { mostra += POR; pinta(); }
  });
  el.addEventListener('toggle', function (e) { var d = e.target.getAttribute('data-d'); if (d) abertos[d] = e.target.open; }, true);
  raiz.Votos.liga(function (n) { est = n; if (el && el.isConnected) pinta(); });
}
function traz(cod) { quero = K.padrao(K.le(cod)); pinta(); }
raiz.Vitrine = { recomenda: recomenda, cartao: cartao, monta: monta, traz: traz };
})(typeof window !== 'undefined' ? window : globalThis);
