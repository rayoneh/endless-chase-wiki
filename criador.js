// O criador de builds. As contas ficam em conta.js e os nomes em arsenal.js; aqui é só a tela.
(function (raiz) {
'use strict';
var W = raiz.WIKI, J = W.jogo, C = raiz.Conta, A = raiz.Arsenal, esc = A.esc;
var HEROIS = Object.keys(J.herois), TIPOS = Object.keys(J.tipos), ELS = Object.keys(J.elementos), CONJ = Object.keys(J.conjuntos), SLOTS = Object.keys(J.pecas), CENT = Object.keys(J.centelhas), ESP = Object.keys(J.especiais), TODAS = CENT.concat(ESP), MAX = J.nivelMax;
var b, ref = null, L = 'pt', raizEl, abre = -1, filtro = { t: '', e: '' }, recado = '', arvores = {}, antes = null;

function novo() {
  return { h: 'guerreiro', n: 20, junto: true, r: 1, m: 0, a: J.duplas.guerreiro.map(function (k) { return { k: k, n: 20, r: 1 }; }),
    p: { Capacete: { c: '', n: 20, r: 1 }, Armadura: { c: '', n: 20, r: 1 }, Botas: { c: '', n: 20, r: 1 }, Amuleto: { c: '', n: 20, r: 1 } }, t: {}, u: [J.arvores.guerreiro[0].id], c: {}, s: { embalo: 0 } };
}
function copia(x) { return JSON.parse(JSON.stringify(x)); }
function real(x) { // aplica "todos no nível do herói"
  if (!x.junto) return x;
  var y = copia(x); y.a.forEach(function (i) { i.n = y.n; i.r = y.r; }); SLOTS.forEach(function (s) { if (y.p[s]) { y.p[s].n = y.n; y.p[s].r = y.r; } });
  return y;
}
function calc(x, i) { return C.calcular(real(x), i); }

// ---- código: largura fixa, só letras minúsculas e números. Os que começam com 1 são de antes da 1.15, com até 3 armas: continuam abrindo.
function b36(v, w) { v = Math.max(0, Math.round(v)).toString(36); while (v.length < w) v = '0' + v; return v; }
function codigo(x) {
  var y = real(x), s = '2' + HEROIS.indexOf(x.h) + b36(x.n, 2) + (x.junto ? 1 : 0) + x.r + x.m;
  for (var q = 0; q < 2; q++) { var i = y.a[q], p = i.k.split('|'); s += b36(TIPOS.indexOf(p[0]), 1) + ELS.indexOf(p[1]) + b36(p[2] ? CONJ.indexOf(p[2]) + 1 : 0, 1) + b36(i.n, 2) + i.r; }
  SLOTS.forEach(function (t) { var i = y.p[t]; s += i ? b36(i.c ? CONJ.indexOf(i.c) + 2 : 1, 1) + b36(i.n, 2) + i.r : '0010'; });
  var arv = J.arvores[x.h], uso = 0;
  arv.forEach(function (h, i) { s += x.t[h.id] || 0; if (x.u.indexOf(h.id) >= 0) uso += 1 << i; });
  s += b36(uso, 2) + b36((x.s.chefe ? 1 : 0) + (x.s.cheio ? 2 : 0) + (x.s.fim ? 4 : 0) + (x.s.sangue ? 8 : 0), 1) + (x.s.embalo || 0);
  TODAS.forEach(function (c, i) { if (x.c[c]) s += b36(i, 2) + x.c[c]; });
  return s;
}
function le(s) { // devolve null se não for um código que exista no jogo
  s = String(s).trim().toLowerCase(); if (!/^(1[0-9a-z]{50,64}|2[0-9a-z]{46,64})$/.test(s)) return null;
  var velho = s.charAt(0) === '1', armas = velho ? 3 : 2, i = 1; function p(w) { var v = parseInt(s.substr(i, w), 36); i += w; return v; }
  function faixa(v, a, z) { if (!(v >= a && v <= z)) throw 0; return v; }
  try {
    var x = { h: HEROIS[faixa(p(1), 0, HEROIS.length - 1)], n: faixa(p(2), 1, MAX), junto: p(1) === 1, r: faixa(p(1), 0, 3), m: faixa(p(1), 0, armas - 1), a: [], p: {}, t: {}, u: [], c: {}, s: {} }, k;
    for (k = 0; k < armas; k++) {
      if (k === 2 && s.charAt(i) === 'z') { i += 6; continue; } // sem a terceira arma
      var t = TIPOS[faixa(p(1), 0, TIPOS.length - 1)], e = ELS[faixa(p(1), 0, 5)], c = faixa(p(1), 0, CONJ.length), q = t + '|' + e + (c ? '|' + CONJ[c - 1] : '');
      if (C.chaves().indexOf(q) < 0 || x.a.some(function (i) { return i.k === q; })) return null;
      x.a.push({ k: q, n: faixa(p(2), 1, MAX), r: faixa(p(1), 0, 3) });
    }
    if (!x.a[x.m]) return null;
    if (x.a.length > 2) { // hoje cabem duas: fica a da mão e uma que reaja com ela, ou a primeira das outras
      var mao = x.a[x.m], resto = x.a.filter(function (a) { return a !== mao; });
      x.a = [mao, resto.find(function (a) { return C.reacao(a.k.split('|')[1], mao.k.split('|')[1]); }) || resto[0]]; x.m = 0;
    }
    SLOTS.forEach(function (sl) { var c = faixa(p(1), 0, CONJ.length + 1), n = p(2), r = faixa(p(1), 0, 3); x.p[sl] = c ? { c: c > 1 ? CONJ[c - 2] : '', n: faixa(n, 1, MAX), r: r } : null; });
    var arv = J.arvores[x.h];
    arv.forEach(function (h, i) { var v = faixa(p(1), 0, J.habMax - (i ? 0 : 1)); if (v) x.t[h.id] = v; });
    var uso = p(2); arv.forEach(function (h, i) { if (uso >> i & 1 && h.recarga && C.nivelHab(x.h, h.id, x.t)) x.u.push(h.id); }); x.u = x.u.slice(0, 2);
    var st = p(1); x.s = { chefe: !!(st & 1), cheio: !!(st & 2), fim: !!(st & 4), sangue: !!(st & 8), embalo: faixa(p(1), 0, 5) };
    while (i < s.length) { var id = velho ? CENT[p(1)] : TODAS[p(2)]; if (!id) return null; x.c[id] = faixa(p(1), 1, J.centelhaNivel); }
    if (C.gastos(x.t) > x.n || !C.arvoreVale(x.h, x.t) || Object.keys(x.c).length > J.centelhasMax) return null;
    return x;
  } catch (e) { return null; }
}
// ---- a mesma build sempre vira o mesmo código: arma na mão primeiro, sem a situação da luta
function padrao(x) {
  var y = copia(real(x)), mao = y.a[y.m], itens = y.a.concat(SLOTS.map(function (s) { return y.p[s]; }).filter(Boolean));
  y.a = [mao].concat(y.a.filter(function (a) { return a !== mao; })); y.m = 0; y.s = { embalo: 0 };
  y.junto = itens.every(function (i) { return i.n === y.n && i.r === itens[0].r; }); y.r = y.junto ? itens[0].r : 0;
  return codigo(y);
}
function guarda(k, v) { try { if (v === null) localStorage.removeItem('ec-wiki-' + k); else localStorage.setItem('ec-wiki-' + k, v); } catch (e) {} }
function lembra(k) { try { return localStorage.getItem('ec-wiki-' + k); } catch (e) { return null; } }

// ---- pequenas peças de tela
function u() { return W.textos[L].ui.c; }
function t() { return W.itens[L]; }
function n(v, c) { return A.num(L, v, c); }
function sel(acao, valor, ops, rotulo, extra) {
  return '<select data-a="' + acao + '" aria-label="' + esc(rotulo) + '"' + (extra || '') + '>' + ops.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(valor) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>';
}
function rar(acao, v) { return sel(acao, v, t().raridades.map(function (x, i) { return [i, x]; }), u().raridade); }
function passo(acao, v, min, max, nome) {
  return '<span class="passo"><button type="button" data-a="' + acao + ':-" aria-label="' + esc(u().menos.replace('%', nome)) + '"' + (v <= min ? ' disabled' : '') + '>−</button><b>' + v + '</b><button type="button" data-a="' + acao + ':+" aria-label="' + esc(u().mais.replace('%', nome)) + '"' + (max ? '' : ' disabled') + '>+</button></span>';
}
function niv(acao, v) { return '<label class="niv1"><span>' + esc(u().nivel_item) + '</span><input type="number" inputmode="numeric" min="1" max="' + MAX + '" value="' + v + '" data-a="' + acao + '"></label>'; }
function passa(v) { return v > C.limite(b.n) ? '<span class="alerta">' + esc(u().acima.replace('%', C.limite(b.n)).replace('@', v - J.folga)) + '</span>' : ''; } // item acima do que o herói usa
function chave(acao, v, texto) { return '<label class="chave"><input type="checkbox" data-a="' + acao + '"' + (v ? ' checked' : '') + '><span>' + esc(texto) + '</span></label>'; }
function dif(novoV, velho, menor) { // menor: quanto menor, melhor
  if (velho === undefined || !isFinite(novoV) || !isFinite(velho)) return '';
  var d = velho ? novoV / velho - 1 : novoV ? 1 : 0; if (Math.abs(d) < 0.0005) return '';
  var bom = menor ? d < 0 : d > 0;
  return ' <i class="' + (bom ? 'bom' : 'ruim') + '">' + (d > 0 ? '+' : '-') + n(Math.abs(d) * 100, Math.abs(d) < 0.1 ? 1 : 0) + '%</i>';
}

// ---- o que cada centelha exige. As especiais do fim só agem quando há reação
var PEDEM = ['reacao', 'troca', 'magia+corpo', 'magia+ritmo'];
function forte(r) { return r.reage ? r.reage.total : r.total; } // com a reação, quando as armas reagem
function tcent(c) { return t().centelhas[c] || t().especiais[c]; }
function bloqueio(x, id) {
  var els = x.a.map(function (a) { return a.k.split('|')[1]; });
  if (id === 'brasa' && els.indexOf('Fogo') < 0) return u().falta_fogo;
  if (PEDEM.indexOf(id) >= 0 && !C.reacao(els[0], els[1])) return u().falta_par;
  return '';
}
function livres(x) { return x.n - C.gastos(x.t); }
function subir(x, id) { x.t[id] = (x.t[id] || 0) + 1; }
function podeSubir(x, h) { return livres(x) > 0 && C.nivelHab(x.h, h.id, x.t) < J.habMax && C.podeAbrir(x.h, x.t, h.camada); }

// ---- testa cada troca simples e devolve as que mais ajudam
function trocas(x) {
  var l = [], base = calc(x);
  function tenta(nome, faz, img) { var y = copia(x); faz(y); var r = calc(y); l.push({ nome: nome, faz: faz, img: img, d: forte(r) / forte(base) - 1, v: r.aguenta / base.aguenta - 1 }); }
  J.arvores[x.h].forEach(function (h) { if (h.stat && podeSubir(x, h)) { var v = C.nivelHab(x.h, h.id, x.t); tenta(t().arvores[x.h][h.id][0] + ' ' + v + ' → ' + (v + 1), function (y) { subir(y, h.id); }, 'ic_' + h.icone); } });
  CENT.forEach(function (c) { var v = x.c[c] || 0; if (v < J.centelhaNivel && !bloqueio(x, c) && (v || Object.keys(x.c).length < J.centelhasMax)) tenta(t().centelhas[c][0] + ' ' + v + ' → ' + (v + 1), function (y) { y.c[c] = v + 1; }, 'ic_' + J.centelhas[c].icone); });
  SLOTS.forEach(function (s) { [''].concat(CONJ).forEach(function (c) { var i = x.p[s]; if (i && i.c === c) return; tenta(t().slots[s] + ': ' + nomePeca(s, c), function (y) { y.p[s] = { c: c, n: i ? i.n : y.n, r: i ? i.r : y.r }; }, A.imgPeca(s, c)); }); });
  function top(k) { return l.filter(function (o) { return o[k] > 0.001; }).sort(function (p, q) { return q[k] - p[k]; }).slice(0, 4); }
  return { d: top('d'), v: top('v') };
}
function nomePeca(s, c) { return c ? t().conjuntos[c].pecas[s] : u().comum.replace('%', L === 'pt' ? t().slots[s].toLowerCase() : L === 'en' ? t().slots[s].toLowerCase() : t().slots[s]).replace(/^./, function (m) { return m.toUpperCase(); }); }

// ---- seções
function noLimite() { var y = real(b); return y.a.concat(SLOTS.map(function (s) { return y.p[s]; }).filter(Boolean)).every(function (i) { return i.n === C.limite(b.n); }); }
function sHeroi() {
  return '<section><h3>' + esc(u().heroi) + '</h3><div class="rostos" role="group" aria-label="' + esc(u().heroi) + '">' + HEROIS.map(function (h) {
    return '<button type="button" data-a="heroi:' + h + '" aria-pressed="' + (h === b.h) + '" style="--cor:' + J.herois[h].cor + '">' + A.img(h + '_baixo_0', '', 72) + '<b>' + esc(W.textos[L].paginas[h].t) + '</b></button>';
  }).join('') + '</div><label class="regua"><span>' + esc(u().nivel) + ' <b data-nivel>' + b.n + '</b></span><input type="range" min="1" max="' + MAX + '" value="' + b.n + '" data-a="nivel"></label>' +
    '<div class="linha"><span class="rot">' + esc(u().itens) + '</span>' + chave('junto', b.junto, u().junto) + (b.junto ? rar('rar', b.r) : '') + '</div><div class="linha"><span class="leve" data-limite>' + esc(u().limite.replace('%', C.limite(b.n))) + '</span>' + (noLimite() ? '' : '<button type="button" data-a="teto">' + esc(u().no_limite) + '</button>') + '</div></section>';
}
function par(k) { return k.split('+').map(function (e) { return t().elementos[e]; }).join(' + '); }
function sReacao() { // o que as duas armas fazem juntas
  var k = C.reacao(b.a[0].k.split('|')[1], b.a[1].k.split('|')[1]);
  if (!k) return '<div class="par nada"><div><b>' + esc(u().sem_reacao) + '</b><span>' + esc(u().sem_reacaoT) + '</span></div></div>';
  return '<div class="par" style="--cor:' + J.reacoes[k].cor + '">' + A.img('ic_' + J.reacoes[k].icone, '', 40) + '<div><b>' + esc(t().reacoes[k][0]) + ' <small>' + esc(par(k)) + '</small></b><span>' + esc(t().reacoes[k][1]) + '</span></div></div>';
}
function sArmas() {
  return '<section><h3>' + esc(u().armas) + '</h3><p class="leve">' + esc(u().duas) + '</p><div class="slots">' + b.a.map(function (a, i) {
    var r = calc(b, i), mao = i === b.m;
    return '<div class="slot' + (mao ? ' mao' : '') + '">' + A.img(A.imgArma(a.k), '', 56) + '<div class="tx"><b>' + esc(A.nomeArma(L, a.k)) + '</b><span class="leve">' + n(r.total, 0) + ' ' + esc(u().dps.toLowerCase()) + (r.favorita ? ' · ' + esc(u().favorita) : '') + '</span><span class="leve">' + esc(A.skill(L, a.k)[0]) + '</span></div>' +
      '<div class="bts">' + (mao ? '<span class="tag">' + esc(u().na_mao) + '</span>' : '<button type="button" data-a="mao:' + i + '">' + esc(u().usar) + '</button>') + '<button type="button" data-a="abre:' + i + '" aria-expanded="' + (abre === i) + '">' + esc(abre === i ? u().fechar : u().trocar) + '</button></div>' +
      (b.junto ? '' : '<div class="linha">' + niv('an:' + i, a.n) + rar('ar:' + i, a.r) + passa(a.n) + '</div>') + (abre === i ? sLista(i) : '') + '</div>';
  }).join('') + sReacao() + '</div></section>';
}
function sLista(i) {
  var usadas = b.a.map(function (a) { return a.k; }), l = C.chaves().filter(function (k) { var p = k.split('|'); return (!filtro.t || p[0] === filtro.t) && (!filtro.e || p[1] === filtro.e); }).map(function (k) {
    var x = copia(b); x.a[i].k = k; return [k, calc(x, i).total, C.reacao(k.split('|')[1], b.a[1 - i].k.split('|')[1])];
  }).sort(function (p, q) { return q[1] - p[1]; });
  return '<div class="lista"><div class="linha">' + sel('ft', filtro.t, [['', u().todos_tipos]].concat(TIPOS.map(function (x) { return [x, t().tipos[x]]; })), u().todos_tipos) + sel('fe', filtro.e, [['', u().todos_el]].concat(ELS.map(function (x) { return [x, t().elementos[x]]; })), u().todos_el) + '</div><p class="leve">' + esc(u().ordem) + '</p><ul>' +
    l.map(function (x) { return '<li><button type="button" data-a="pega:' + i + ':' + x[0] + '"' + (usadas.indexOf(x[0]) >= 0 ? ' aria-current="true"' : '') + '>' + A.img(A.imgArma(x[0]), '', 40) + '<span><b>' + esc(A.nomeArma(L, x[0])) + '</b><small>' + esc(A.skill(L, x[0])[0] + (x[2] ? ' · ' + t().reacoes[x[2]][0] : '')) + '</small></span><em>' + n(x[1], 0) + esc(u().seg) + '</em></button></li>'; }).join('') + '</ul></div>';
}
function selPeca(s, i) { // as 14 opções em grupos, da mais fácil à mais rara
  var v = i ? i.c || 'comum' : 'nada';
  function op(c, nome) { return '<option value="' + c + '"' + (c === v ? ' selected' : '') + '>' + esc(nome) + '</option>'; }
  return '<select data-a="pc:' + s + '" aria-label="' + esc(t().slots[s]) + '">' + op('comum', nomePeca(s, '')) + ['comum', 'fenda', 'reliquia'].map(function (g) {
    return '<optgroup label="' + esc(u().grupos[g]) + '">' + CONJ.filter(function (c) { return J.conjuntos[c].grupo === g; }).map(function (c) { return op(c, nomePeca(s, c)); }).join('') + '</optgroup>';
  }).join('') + op('nada', u().nenhuma) + '</select>';
}
function sConjunto() { // quanto falta para o conjunto do próprio herói, e o que ele faz inteiro
  var q = C.vestidas(b, b.h), k = J.conjuntos[b.h].reacao, tem = C.reacao(b.a[0].k.split('|')[1], b.a[1].k.split('|')[1]) === k, nome = t().conjuntos[b.h].nome;
  return '<div class="par' + (q === 4 && tem ? '' : ' nada') + '" style="--cor:' + J.conjuntos[b.h].cor + '">' + A.img(A.imgPeca('Capacete', b.h), '', 40) + '<div><b>' + esc(nome) + ' <small>' + q + '/4</small></b><span>' + esc((q < 4 ? u().conj_falta : tem ? u().conj_sim : u().conj_sem).replace('%', nome).replace('@', t().reacoes[k][0] + ' (' + par(k) + ')')) + '</span>' + (q === 4 ? '<span>' + esc(t().conjuntos[b.h].completo) + '</span>' : '<button type="button" data-a="veste">' + esc(u().veste) + '</button>') + '</div></div>';
}
function sPecas() {
  return '<section><h3>' + esc(u().pecas) + '</h3>' + sConjunto() + '<div class="slots">' + SLOTS.map(function (s) {
    var i = b.p[s], y = real(b).p[s]; if (y) y = { c: y.c, n: C.vale(y.n, b.n), r: y.r }; var v = C.peca(s, y), at = y && y.c ? A.lista(L, J.conjuntos[y.c].pecas[s].da, y.n, y.r, C.parte(y.c, b.h)) : [], don = i && i.c && J.conjuntos[i.c].dono;
    return '<div class="slot">' + A.img(A.imgPeca(s, i ? i.c : ''), i ? '' : 'apagado', 48) + '<div class="tx">' + selPeca(s, i) +
      '<span class="leve">' + (i ? esc(W.textos[L].ui.j.peca_da[s]) + (L === 'zh' ? '：' : ': ') + '<b>' + (J.pecas[s].inteiro ? n(v, 0) : A.pct(L, v)) + '</b>' + at.map(function (x) { return '<br>' + esc(x); }).join('') + (don ? '<br>' + esc((don === b.h ? u().dono : J.conjuntos[i.c].grupo === 'fenda' ? u().de_outro : u().sem_dono).replace('%', W.textos[L].paginas[don].t)) : '') : '') + '</span></div>' +
      (b.junto || !i ? '' : '<div class="linha">' + niv('pn:' + s, i.n) + rar('pr:' + s, i.r) + passa(i.n) + '</div>') + '</div>';
  }).join('') + '</div></section>';
}
function sArvore() {
  var li = livres(b), arv = J.arvores[b.h];
  return '<section><h3>' + esc(u().hab) + '</h3><div class="linha"><b class="livres">' + esc(li === 1 ? u().ponto : u().pontos.replace('%', li)) + '</b><button type="button" data-a="refaz"' + (C.gastos(b.t) ? '' : ' disabled') + '>' + esc(u().refazer) + '</button></div><ul class="arv">' + arv.map(function (h, i) {
    var v = C.nivelHab(b.h, h.id, b.t), ab = C.podeAbrir(b.h, b.t, h.camada), tx = t().arvores[b.h][h.id], y = copia(b); y.t[h.id] = (y.t[h.id] || 0) - 1;
    var desce = (b.t[h.id] || 0) > 0 && C.arvoreVale(b.h, y);
    return '<li class="' + (v ? '' : 'zero') + '">' + A.img('ic_' + h.icone, '', 40) + '<div><b>' + esc(tx[0]) + '</b><span>' + esc(tx[1]).replace('{v}', '<b>' + A.escreve(L, h.v[Math.max(v, 1) - 1], h.tipo) + '</b>') + '</span>' + (ab ? '' : '<span class="leve">' + esc(u().camada.replace('%', J.abrir[h.camada])) + '</span>') +
      (h.recarga && v ? chave('uso:' + h.id, b.u.indexOf(h.id) >= 0, u().levar) : '') + '</div>' + passo('hab:' + h.id, v, desce ? v - 1 : v, podeSubir(b, h), tx[0]) + '</li>';
  }).join('') + '</ul></section>';
}
function selCent() { // as 32 pelas famílias e as 10 especiais no fim
  function op(c) { var bl = bloqueio(b, c); return b.c[c] ? '' : '<option value="' + c + '"' + (bl ? ' disabled' : '') + '>' + esc(tcent(c)[0] + (bl ? ' (' + bl + ')' : '')) + '</option>'; }
  return '<select data-a="soma" aria-label="' + esc(u().somar) + '"><option value="">' + esc(u().escolhe) + '</option>' + Object.keys(J.familias).map(function (f) { return '<optgroup label="' + esc(t().familias[f]) + '">' + CENT.filter(function (c) { return J.centelhas[c].familia === f; }).map(op).join('') + '</optgroup>'; }).join('') + '<optgroup label="' + esc(u().especiais) + '">' + ESP.map(op).join('') + '</optgroup></select>';
}
function sCent() {
  var tem = Object.keys(b.c), cheio = tem.length >= J.centelhasMax;
  return '<section><h3>' + esc(u().cent) + '</h3><p class="leve">' + esc(u().centT) + '</p><ul class="arv">' + tem.map(function (c) {
    var x = C.centelha(c), tx = tcent(c), bl = bloqueio(b, c);
    return '<li>' + A.img('ic_' + x.icone, '', 40) + '<div><b>' + esc(tx[0]) + '</b><span>' + esc(tx[1]).replace('{v}', '<b>' + A.escreve(L, x.v[b.c[c] - 1], x.tipo) + '</b>') + '</span>' + (bl ? '<span class="alerta">' + esc(bl) + '</span>' : '') + '</div>' + passo('cent:' + c, b.c[c], 0, b.c[c] < J.centelhaNivel, tx[0]) + '</li>';
  }).join('') + '</ul>' + (cheio ? '' : selCent()) + '</section>';
}
function sSit() {
  var emb = calc(b).soma.embalo;
  return '<section><h3>' + esc(u().sit) + '</h3>' + ['chefe', 'cheio', 'fim', 'sangue'].map(function (k) { return chave('sit:' + k, b.s[k], u()[k]); }).join('') + (emb ? '<div class="linha"><span class="rot">' + esc(u().embalo) + '</span>' + passo('embalo', b.s.embalo || 0, 0, (b.s.embalo || 0) < 5, u().embalo) + '</div>' : '') + '</section>';
}
function dl(linhas) { return '<dl class="nums">' + linhas.filter(Boolean).map(function (x) { return '<div><dt>' + esc(x[0]) + (x[2] ? '<small class="oq">' + esc(x[2]) + '</small>' : '') + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>'; }
function sResReacao(r, o, lin) { // a arma na mão fechando a dupla
  var c = u(), g = r.reage, v = (o && o.reage) || {}; if (!g) return '<h4>' + esc(c.reagem) + '</h4><p class="leve">' + esc(c.sem_reacao) + '</p>';
  function d(k, txt, menor) { return txt + (ref ? dif(g[k], v[k], menor) : ''); }
  return '<h4>' + esc(c.reagem) + '</h4>' + dl([[c.r_total.replace('%', t().reacoes[g.k][0]), d('total', '<b>' + n(g.total, 0) + '</b>'), c.r_totalT], [c.r_golpe, d('golpe', n(g.golpe, 0))], [c.r_efeito, d('efeito', n(g.efeito, 0)), g.cheio ? c.r_cheio : ''], [c.r_cada, d('cada', n(g.cada) + A.seg(L), 1), c.r_cadaT]]);
}
function sRes() {
  var r = calc(b), o = ref ? calc(ref) : {}, c = u(), s;
  function lin(rot, k, txt, menor, oq) { return [rot, txt + (ref ? dif(r[k], o[k], menor) : ''), oq]; }
  s = '<h3>' + esc(c.res) + ' <small>' + esc(c.com.replace('%', A.nomeArma(L, b.a[b.m].k))) + '</small></h3>' + (ref ? '<p class="leve">' + esc(c.comparando) + '</p>' : '');
  s += '<h4>' + esc(c.ataque) + '</h4>' + dl([lin(c.dps, 'total', '<b>' + n(r.total, 0) + '</b>'), lin(c.golpe, 'golpe', n(r.golpe, 0)), lin(c.critico, 'golpeCritico', n(r.golpeCritico, 0)), lin(c.chance, 'critico', A.pct(L, Math.min(r.critico, 1))), lin(c.ritmo, 'ritmo', n(r.ritmo)), r.fratura && lin(c.fratura, 'fratura', n(r.fratura, 0)), lin(c.dps_golpe, 'dps', n(r.dps, 0)),
    lin(c.skill, 'skill', n(r.skill, 0), 0, c.skillT), lin(c.rec_skill, 'recSkill', n(r.recSkill) + A.seg(L), 1), lin(c.dps_skill, 'dpsSkill', n(r.dpsSkill, 0)), r.eco && lin(c.eco, 'eco', A.pct(L, r.eco)), r.toque && lin(c.toque, 'toque', A.pct(L, r.toque)), r.troca && [c.troca, '+' + A.pct(L, r.troca)]]);
  s += sResReacao(r, o, lin);
  s += '<h4>' + esc(c.defesa) + '</h4>' + dl([lin(c.aguenta, 'aguenta', '<b>' + n(r.aguenta, 0) + '</b>', 0, c.aguentaT), lin(c.vida, 'vida', n(r.vida, 0)), lin(c.reducao, 'reducao', A.pct(L, r.reducao)), lin(c.andar, 'velocidade', A.sinal(L, r.velocidade - 1)), lin(c.alcance, 'alcance', n(r.alcance)), lin(c.esquiva, 'esquiva', n(r.esquiva, 2) + A.seg(L), 1)]);
  var ha = r.habs.filter(function (h) { return b.u.indexOf(h.id) >= 0; });
  if (ha.length) s += '<h4>' + esc(c.ativas) + '</h4>' + dl(ha.map(function (h) { var a = J.arvores[b.h].find(function (x) { return x.id === h.id; });
    return [t().arvores[b.h][h.id][0], (h.dano ? (h.vezes > 1 ? h.vezes + ' × ' : '') + n(h.dano, 0) : A.escreve(L, h.v, a.tipo)) + ' <small>' + esc(c.cada.replace('%', n(h.recarga))) + '</small>']; }));
  var out = Object.keys(r.outros); if (out.length) s += '<h4>' + esc(c.outros) + '</h4>' + dl(out.map(function (k) { return [c.o[k], n(r.outros[k], 0)]; }));
  return s;
}
var sug = null;
function sAjuda() {
  sug = trocas(b); var c = u();
  function li(l, k) { return l.length ? '<ul class="ajuda">' + l.map(function (o, i) { return '<li><button type="button" data-a="ajuda:' + k + ':' + i + '">' + A.img(o.img, '', 32) + '<span>' + esc(o.nome) + '</span><i class="bom">+' + n(o[k] * 100, 1) + '%</i></button></li>'; }).join('') + '</ul>' : '<p class="leve">' + esc(c.nada) + '</p>'; }
  return '<h3>' + esc(c.ajuda) + '</h3><p class="leve">' + esc(c.ajudaT) + '</p><h4>' + esc(c.bater) + '</h4>' + li(sug.d, 'd') + '<h4>' + esc(c.aguentar) + '</h4>' + li(sug.v, 'v');
}
function sFim() {
  var c = u();
  return '<section><h3>' + esc(c.comparar) + '</h3><p class="leve">' + esc(ref ? c.comparando : c.comparaT) + '</p><div class="linha"><button type="button" class="forte" data-a="ref">' + esc(c.guardar) + '</button>' + (ref ? '<button type="button" data-a="volta">' + esc(c.voltar) + '</button><button type="button" data-a="semref">' + esc(c.parar) + '</button>' : '') + '</div></section>' +
    '<section><h3>' + esc(c.codigo) + '</h3><p class="leve">' + esc(c.codigoT) + '</p><input type="text" class="cod" data-cod aria-label="' + esc(c.codigo) + '" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + codigo(b) + '"><div class="linha"><button type="button" class="forte" data-a="copia">' + esc(c.copiar) + '</button><button type="button" data-a="cola">' + esc(c.abrir) + '</button><button type="button" data-a="zera">' + esc(c.limpar) + '</button></div>' + (W.semVotos ? '' : '<p class="leve env">' + esc(c.enviaT) + '</p><div class="linha"><a class="bt" href="#' + L + '-maisusadas--' + padrao(b) + '">' + esc(c.envia) + '</a></div>') + '<p class="recado" role="status">' + esc(recado) + '</p></section>';
}
function placar() {
  var r = calc(b), o = ref ? calc(ref) : null, c = u();
  return [[c.dps, 'total'], [c.skill, 'skill'], [c.aguenta, 'aguenta']].map(function (x) { return '<div><small>' + esc(x[0]) + '</small><b>' + n(r[x[1]], 0) + '</b>' + (o ? dif(r[x[1]], o[x[1]]) : '') + '</div>'; }).join('');
}

// ---- desenho e toques
function pinta(so) { // so: só os números, para não atrapalhar quem está arrastando a régua
  var q = function (s) { return raizEl.querySelector(s); };
  if (!raizEl.firstChild) {
    raizEl.innerHTML = '<div class="placar" aria-live="off"></div><p class="leve ver">' + esc(u().versao.replace('%', A.versao(L))) + '</p><details class="nota"><summary>' + esc(u().nota) + '</summary><dl>' + [['dps', 'dpsT'], ['skill', 'skillT'], ['aguenta', 'aguentaT'], ['reagem', 'reagemT']].map(function (x) { return '<div><dt>' + esc(u()[x[0]]) + '</dt><dd>' + esc(u()[x[1]]) + '</dd></div>'; }).join('') + '</dl></details><div class="veio"></div><div class="cols"><div class="monta"></div><div class="lado"><section class="res"></section><section class="aj"></section><div class="fimc"></div></div></div>';
  }
  var foco = document.activeElement && raizEl.contains(document.activeElement) ? document.activeElement.getAttribute('data-a') : null, rol = q('.lista ul') ? q('.lista ul').scrollTop : 0;
  q('.placar').innerHTML = placar();
  if (!so) q('.veio').innerHTML = antes ? '<p>' + esc(u().veio) + '</p><button type="button" data-a="desfaz">' + esc(u().desfaz) + '</button>' : '';
  if (so) { q('[data-nivel]').textContent = b.n; q('[data-limite]').textContent = u().limite.replace('%', C.limite(b.n)); q('.res').innerHTML = sRes(); return; }
  q('.monta').innerHTML = sHeroi() + sArmas() + sPecas() + sArvore() + sCent() + sSit();
  q('.res').innerHTML = sRes(); q('.aj').innerHTML = sAjuda(); q('.fimc').innerHTML = sFim();
  if (q('.lista ul')) q('.lista ul').scrollTop = rol;
  if (foco) { var e = Array.prototype.find.call(raizEl.querySelectorAll('[data-a]'), function (x) { return x.getAttribute('data-a') === foco && !x.disabled; }); if (e) e.focus({ preventScroll: true }); }
  guarda('build', codigo(b)); guarda('ref', ref ? codigo(ref) : null);
}
function ajusta() { // depois de baixar o nível ou trocar algo, a build continua possível no jogo
  while (livres(b) < 0 || !C.arvoreVale(b.h, b.t)) { var l = J.arvores[b.h].slice().reverse().find(function (h) { return b.t[h.id]; }); b.t[l.id]--; if (!b.t[l.id]) delete b.t[l.id]; }
  b.u = b.u.filter(function (id) { return C.nivelHab(b.h, id, b.t) > 0; });
  if (!b.u.length) b.u = [J.arvores[b.h][0].id];
}
function soltaItens() { var y = real(b); b.a = y.a; b.p = y.p; b.junto = false; }
function toque(a, v, el) {
  var p = a.split(':'), h; recado = '';
  switch (p[0]) {
    case 'heroi': arvores[b.h] = [b.t, b.u]; b.h = p[1]; b.t = (arvores[b.h] || [{}])[0]; b.u = (arvores[b.h] || [0, []])[1]; ajusta(); break;
    case 'nivel': b.n = +v; ajusta(); break;
    case 'junto': if (v) b.junto = true; else soltaItens(); break;
    case 'teto': soltaItens(); b.a.concat(SLOTS.map(function (s) { return b.p[s]; }).filter(Boolean)).forEach(function (i) { i.n = C.limite(b.n); }); break;
    case 'rar': b.r = +v; break;
    case 'mao': b.m = +p[1]; break;
    case 'abre': abre = abre === +p[1] ? -1 : +p[1]; break;
    case 'ft': filtro.t = v; break;
    case 'fe': filtro.e = v; break;
    case 'pega': var i = +p[1], j = b.a.findIndex(function (x) { return x.k === p[2]; }); if (j >= 0) b.a[j].k = b.a[i].k; b.a[i].k = p[2]; abre = -1; break;
    case 'veste': SLOTS.forEach(function (s) { var i = b.p[s]; b.p[s] = { c: b.h, n: i ? i.n : b.n, r: i ? i.r : b.r }; }); break;
    case 'an': b.a[p[1]].n = Math.max(1, Math.min(MAX, Math.round(+v) || 1)); break;
    case 'ar': b.a[p[1]].r = +v; break;
    case 'pc': b.p[p[1]] = v === 'nada' ? null : { c: v === 'comum' ? '' : v, n: b.p[p[1]] ? b.p[p[1]].n : b.n, r: b.p[p[1]] ? b.p[p[1]].r : b.r }; break;
    case 'pn': b.p[p[1]].n = Math.max(1, Math.min(MAX, Math.round(+v) || 1)); break;
    case 'pr': b.p[p[1]].r = +v; break;
    case 'hab': h = J.arvores[b.h].find(function (x) { return x.id === p[1]; }); if (p[2] === '+') { if (podeSubir(b, h)) { subir(b, h.id); if (h.recarga && b.u.length < 2 && b.u.indexOf(h.id) < 0) b.u.push(h.id); } } else { b.t[h.id]--; if (!b.t[h.id]) delete b.t[h.id]; ajusta(); } break;
    case 'uso': b.u = b.u.filter(function (x) { return x !== p[1]; }); if (v) { b.u.push(p[1]); if (b.u.length > 2) b.u.shift(); } ajusta(); break;
    case 'refaz': b.t = {}; ajusta(); break;
    case 'soma': if (v && !bloqueio(b, v)) b.c[v] = 1; break;
    case 'cent': b.c[p[1]] += p[2] === '+' ? 1 : -1; if (!b.c[p[1]]) delete b.c[p[1]]; break;
    case 'sit': b.s[p[1]] = v; if (v && p[1] === 'cheio') b.s.fim = false; if (v && p[1] === 'fim') b.s.cheio = false; break;
    case 'embalo': b.s.embalo = Math.max(0, Math.min(5, (b.s.embalo || 0) + (p[1] === '+' ? 1 : -1))); break;
    case 'ajuda': sug[p[1]][+p[2]].faz(b); break;
    case 'ref': ref = copia(b); break;
    case 'semref': ref = null; break;
    case 'volta': b = copia(ref); break;
    case 'zera': b = novo(); arvores = {}; break;
    case 'desfaz': b = antes; antes = null; ajusta(); break;
    case 'copia': copiar(); return;
    case 'cola': h = le(raizEl.querySelector('[data-cod]').value); if (h) { b = h; ajusta(); } else recado = u().invalido; break;
    default: return;
  }
  pinta();
}
function copiar() {
  var c = codigo(b), campo = raizEl.querySelector('[data-cod]'), av = raizEl.querySelector('.recado');
  campo.value = c; campo.focus({ preventScroll: true }); campo.select();
  function ok() { av.textContent = u().copiado; }
  function nao() { var foi = false; try { foi = document.execCommand('copy'); } catch (e) {} if (foi) ok(); else av.textContent = u().selecione; }
  if (raiz.navigator && navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c).then(ok, nao); else nao();
}
function eNovo(x) { return codigo(x) === codigo(novo()); }
function traz(cod) { // abre uma build que veio de outra página, sem perder a que estava montada
  var x = le(cod); if (!x) return;
  if (padrao(x) !== padrao(b)) { antes = eNovo(b) ? null : copia(b); b = x; ajusta(); }
}
function atual() { var x = b || le(lembra('build') || ''); return x && !eNovo(x) ? copia(x) : null; }
function monta(el, l, cod) {
  raizEl = el; L = l; recado = ''; abre = -1; antes = null; el.innerHTML = '';
  if (!b) { b = le(lembra('build') || '') || novo(); ref = le(lembra('ref') || ''); }
  if (cod) traz(cod);
  el.addEventListener('click', function (e) { var x = e.target.closest('button[data-a]'); if (x && !x.disabled) toque(x.getAttribute('data-a')); });
  el.addEventListener('change', function (e) { var x = e.target; if (x.hasAttribute('data-a')) toque(x.getAttribute('data-a'), x.type === 'checkbox' ? x.checked : x.value); });
  el.addEventListener('input', function (e) { var x = e.target; if (x.type === 'range') { b.n = +x.value; ajusta(); pinta(true); } });
  pinta();
}
raiz.Criador = { monta: monta, abre: function (cod) { traz(cod); pinta(); }, atual: atual, padrao: padrao, codigo: codigo, le: le, novo: novo, trocas: function (x, l) { L = l || 'pt'; return trocas(x); }, real: real, forte: forte };
})(typeof window !== 'undefined' ? window : globalThis);
