// Quadros das páginas de armas, peças, habilidades e centelhas, montados com os números de dados.js.
// Nos textos, uma linha "$ nome argumento" chama um quadro daqui.
(function (raiz) {
'use strict';
var W = raiz.WIKI, J = W.jogo, C = raiz.Conta;
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function T(l) { return W.itens[l]; }
function U(l) { return W.textos[l].ui.j; }
function num(l, v, casas) { // 1,8 em português, 1.8 nos outros
  var c = casas === undefined ? 1 : casas, s = (Math.round(v * Math.pow(10, c) + 1e-9) / Math.pow(10, c)).toFixed(c);
  if (c) s = s.replace(/\.?0+$/, '');
  return l === 'pt' ? s.replace('.', ',') : s;
}
function pct(l, v, casas) { return num(l, v * 100, casas || 0) + '%'; }
function sinal(l, v, casas) { return (v < 0 ? '-' : '+') + pct(l, Math.abs(v), casas); }
function seg(l) { return l === 'zh' ? ' 秒' : ' s'; }
function escreve(l, v, tipo) { return tipo === '%' ? pct(l, v) : tipo === 's' ? num(l, v) + seg(l) : tipo === 'c' ? num(l, v, 2) + seg(l) : num(l, v, 0); }
function img(n, c, w) { return '<img src="img/' + n + '.png" class="px ' + (c || '') + '" alt="" width="' + (w || 48) + '" height="' + (w || 48) + '" loading="lazy">'; }
function versao(l) { return J.versao + (J.atualizacao ? U(l).atualizacao.replace('%', J.atualizacao) : ''); }
function id(s) { return s.toLowerCase().replace(/[^a-z0-9]/g, ''); }

function nomeArma(l, k) {
  var p = k.split('|'), t = T(l);
  if (p[2]) return t.conjuntos[p[2]].armas[p[0] + '|' + p[1]];
  var a = t.tipos[p[0]], e = t.elementos[p[1]];
  return l === 'pt' ? a + ' de ' + e : l === 'en' ? e + ' ' + a : e + a;
}
function imgArma(k) { var p = k.toLowerCase().split('|'); return p[2] ? 'conj_' + p[2] + '_' + p[0] + '_' + p[1] : 'arma_' + p[0] + '_' + p[1]; }
function imgPeca(slot, c) { return c ? 'conj_' + c + '_' + slot.toLowerCase() : 'equip_' + slot.toLowerCase(); }
function skill(l, k) { return T(l).skills[k] || T(l).skills[k.split('|').slice(0, 2).join('|')]; }
function icSkill(k) { return 'ic_' + J.icones[C.fichaSkill(k)[1]]; }
function danoSkill(l, k) { // "8 × 154% do dano da arma, por 4 s"
  var r = C.resumo(k), u = U(l), v = pct(l, r.v), s;
  s = r.q > 1 ? r.q + ' × ' + v : v;
  s = u.dano_de.replace('%', s);
  if (!r.q) s += u.por_acerto;
  if (r.jeito === 'corrente') s += u.salto;
  if (r.dobra) s += u.dobra.replace('@', pct(l, r.v * 2));
  if (r.dur) s += u.dura.replace('%', num(l, r.dur));
  return s;
}
function atr(l, stat, v) { var a = J.atributos[stat]; return '+' + (a[1] === 'n' ? num(l, v) : pct(l, v)) + ' ' + T(l).atributos[stat]; }
function lista(l, da, n, r, vezes) { var o = C.atributos(da, n, r, vezes); return Object.keys(o).map(function (s) { return atr(l, s, o[s]); }); }
function faixa(l, da, c) { // do nível 1 comum ao 50 lendário, com o dono do conjunto
  var v = c && J.conjuntos[c].dono ? J.forca.doDono : 1, a = C.atributos(da, 1, 0, v), b = C.atributos(da, J.nivelMax, 3, v);
  return Object.keys(a).map(function (s) { var q = J.atributos[s][1] === 'n', f = function (v) { return q ? num(l, v) : pct(l, v); };
    return '<li>' + esc(T(l).atributos[s]) + ' <b>' + f(a[s]) + '</b> ' + U(l).ate + ' <b>' + f(b[s]) + '</b></li>'; }).join('');
}
function tabela(cab, linhas, classe) {
  return '<div class="rolagem" tabindex="0" role="region" aria-label="' + esc(cab[0]) + '"><table class="num ' + (classe || '') + '"><thead><tr>' + cab.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
    linhas.map(function (r) { return '<tr' + (r.id ? ' id="' + r.id + '"' : '') + '>' + r.map(function (c, i) { return i ? '<td>' + c + '</td>' : '<th scope="row">' + c + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
}
function andar(l, v) { return Math.abs(v) < 1e-9 ? U(l).normal : sinal(l, v); }
function pagTipo(t) { return id(t); }
function link(l, p, s) { return '<a href="#' + l + '-' + p + '">' + s + '</a>'; }
function dupla(l, k) { return k.split('+').map(function (e) { return T(l).elementos[e]; }).join(' + '); }

var Q = {
  tipos: function (l) {
    var u = U(l);
    return tabela([u.tipo, u.dano, u.ritmo_c, u.alcance_c, u.critico, u.andar], Object.keys(J.tipos).map(function (t) {
      var x = J.tipos[t];
      return [link(l, pagTipo(t), img('arma_' + t.toLowerCase() + '_fogo', '', 32) + esc(T(l).tipos[t])), x.dano, num(l, 1 / x.recarga), num(l, x.alcance), pct(l, x.critico), x.peso ? sinal(l, x.peso) : '0%'];
    }), 'comfoto');
  },
  elementos: function (l) {
    var u = U(l);
    return '<ul class="cartoes">' + Object.keys(J.elementos).map(function (e) {
      return '<li>' + img('gema_' + e.toLowerCase()) + '<div><b>' + esc(T(l).elementos[e]) + '</b><p>' + esc(u.el[e][0]) + '</p><p class="leve">' + esc(u.el[e][1]) + '</p></div></li>';
    }).join('') + '</ul>';
  },
  // As 15 reações. O número é a parte da força da skill que o efeito tira de cada inimigo, somando as batidas.
  reacoes: function (l) {
    var u = U(l);
    return '<ul class="cartoes">' + Object.keys(J.reacoes).map(function (k) {
      var r = J.reacoes[k], t = T(l).reacoes[k], v = C.partes(k).reduce(function (s, p) { return s + p[0] * p[1]; }, 0), dono = Object.keys(J.conjuntos).find(function (c) { return J.conjuntos[c].reacao === k; });
      return '<li id="' + id(k) + '" style="--cor:' + r.cor + '">' + img('ic_' + r.icone) + '<div><b>' + esc(t[0]) + '</b><p class="leve">' + esc(dupla(l, k)) + '</p><p>' + esc(t[1]) + '</p><p class="leve">' + esc(u.r_efeito.replace('%', pct(l, v))) + (dono ? '<br>' + u.r_conj.replace('%', link(l, 'conjuntos--' + dono, esc(T(l).conjuntos[dono].nome))) : '') + '</p></div></li>';
    }).join('') + '</ul>';
  },
  marca: function (l) { // quantos golpes enchem a marca
    var u = U(l), g = {}; Object.keys(J.tipos).forEach(function (t) { var n = J.tipos[t].marca; (g[n] = g[n] || []).push(t); });
    return tabela([u.r_golpes, u.r_armas], Object.keys(g).sort().map(function (n) { return [n, g[n].map(function (t) { return link(l, pagTipo(t), esc(T(l).tipos[t])); }).join(l === 'zh' ? '、' : ', ')]; }), 'curta');
  },
  // As 6 armas de um tipo e as de conjunto dele
  arma: function (l, t) {
    var u = U(l), ks = C.chaves().filter(function (k) { return k.split('|')[0] === t; });
    return '<ul class="armas">' + ks.map(function (k) {
      var a = C.arma({ k: k, n: 1, r: 0 }), b = C.arma({ k: k, n: J.nivelMax, r: 3 }), s = skill(l, k), cj = a.conj;
      return '<li id="' + (id(a.el) + (cj ? id(cj) : '')) + '">' + img(imgArma(k), '', 64) + '<div><h3>' + esc(nomeArma(l, k)) + '</h3>' +
        (cj ? '<p class="leve">' + link(l, 'conjuntos--' + cj, esc(T(l).conjuntos[cj].nome)) + ' · ' + esc(T(l).elementos[a.el]) + '</p>' : '') +
        '<dl class="medidas"><div><dt>' + u.dano + '</dt><dd>' + num(l, a.dano) + ' <small>' + u.ate + ' ' + num(l, b.dano, 0) + '</small></dd></div><div><dt>' + u.ritmo + '</dt><dd>' + num(l, 1 / a.recarga) + '</dd></div><div><dt>' + u.alcance + '</dt><dd>' + num(l, a.alcance) + '</dd></div><div><dt>' + u.critico + '</dt><dd>' + pct(l, a.critico) + '</dd></div><div><dt>' + u.andar + '</dt><dd>' + andar(l, a.peso) + '</dd></div></dl>' +
        (cj ? '<ul class="atr">' + faixa(l, J.conjuntos[cj].armas[a.tipo + '|' + a.el].da, cj) + '</ul>' : '') +
        '<p class="sk">' + img(icSkill(k), '', 24) + '<span><b>' + esc(s[0]) + '</b> ' + esc(s[1]) + (l === 'zh' ? '。' : '.') + ' <span class="leve">' + esc(danoSkill(l, k)) + '</span></span></p></div></li>';
    }).join('') + '</ul>';
  },
  skills: function (l, t) {
    return '<ul class="lsk">' + C.chaves().filter(function (k) { return k.split('|')[0] === t; }).map(function (k) {
      var s = skill(l, k);
      return '<li>' + img(icSkill(k), '', 48) + '<div><b>' + esc(s[0]) + '</b> <small>' + esc(nomeArma(l, k)) + '</small><span>' + esc(s[1]) + (l === 'zh' ? '。' : '.') + '</span><span class="leve">' + esc(danoSkill(l, k)) + '</span></div></li>';
    }).join('') + '</ul>';
  },
  pecas: function (l) {
    var u = U(l);
    return tabela([u.peca, u.da, u.n1, u.n50], Object.keys(J.pecas).map(function (s) {
      var f = function (n, r) { var v = C.peca(s, { c: '', n: n, r: r }); return J.pecas[s].inteiro ? num(l, v, 0) : pct(l, v); };
      return [img('equip_' + s.toLowerCase(), '', 32) + esc(T(l).slots[s]), esc(u.peca_da[s]), f(1, 0), f(J.nivelMax, 3)];
    }), 'comfoto');
  },
  custo: function (l, o) { // o: arma (fragmentos do nível dela) ou peca (pontos). O preço do próximo nível
    var u = U(l);
    return tabela([u.nivel_item].concat(T(l).raridades), [1, 10, 20, 30, 40, J.nivelMax - 1].map(function (n) { return [String(n)].concat(J.melhoria[o].map(function (c) { return Math.ceil(c * (1 + n / 50) - 1e-9); })); }), 'curta');
  },
  raridades: function (l) {
    var u = U(l);
    return tabela([u.degrau].concat(T(l).raridades), [1, 3, 5, 8, 10, 12, 15].map(function (g) { return [String(g)].concat(J.chances[g].map(function (c) { return c ? pct(l, c, 1) : '0%'; })); }), 'curta');
  },
  conjunto: function (l, h) {
    var c = J.conjuntos[h], t = T(l).conjuntos[h], u = U(l);
    return (c.reacao ? '<p class="inteiro" style="--cor:' + c.cor + '">' + img('ic_' + J.reacoes[c.reacao].icone, '', 32) + '<span><b>' + esc(u.inteiro.replace('%', T(l).reacoes[c.reacao][0] + ' (' + dupla(l, c.reacao) + ')')) + '</b> ' + esc(u.inteiroT.replace('%', pct(l, J.forca.completa - 1))) + ' ' + esc(t.completo) + '</span></p>' : '') + '<ul class="cartoes">' + Object.keys(c.pecas).map(function (s) {
      return '<li>' + img(imgPeca(s, h), '', 48) + '<div><b>' + esc(t.pecas[s]) + '</b><p class="leve">' + esc(T(l).slots[s]) + '</p><ul class="atr">' + faixa(l, c.pecas[s].da, h) + '</ul></div></li>';
    }).join('') + Object.keys(c.armas).map(function (a) {
      var p = a.split('|');
      return '<li>' + img(imgArma(a + '|' + h), '', 48) + '<div><b>' + link(l, pagTipo(p[0]) + '--' + id(p[1]) + id(h), esc(t.armas[a])) + '</b><p class="leve">' + esc(nomeArma(l, a)) + '</p><ul class="atr">' + faixa(l, c.armas[a].da, h) + '</ul></div></li>';
    }).join('') + '</ul>';
  },
  heroi: function (l, h) {
    var u = U(l), H = J.herois[h], v2 = H.vida + J.forca.vida * (J.nivelMax - 1);
    var r = [[u.vida, H.vida + ' ' + u.no_nivel.replace('%', 1) + ', ' + v2 + ' ' + u.no_nivel.replace('%', J.nivelMax)], [u.dano, H.dano === 1 ? u.normal : sinal(l, H.dano - 1)], [u.andar, H.velocidade === 1 ? u.normal : sinal(l, H.velocidade - 1)],
      [u.critico, H.critico ? sinal(l, H.critico) : u.da_arma], [u.rec_skill, num(l, H.skill) + seg(l)], [u.rec_esquiva, num(l, H.esquiva, 2) + seg(l)],
      [u.favoritas, H.favoritas.map(function (t) { return link(l, pagTipo(t), esc(T(l).tipos[t])); }).join(l === 'zh' ? '、' : ', ') + ' (' + sinal(l, J.favorita - 1) + ' ' + u.dano.toLowerCase() + ')']];
    return '<table class="dupla semtopo"><tbody>' + r.map(function (x) { return '<tr><th scope="row">' + esc(x[0]) + '</th><td>' + x[1] + '</td></tr>'; }).join('') + '</tbody></table>';
  },
  arvore: function (l, h) {
    var u = U(l), a = J.arvores[h], s = '';
    J.abrir.forEach(function (p, c) {
      s += '<h4>' + esc(u.camada.replace('%', c + 1)) + ' <small>' + esc(p ? u.abre.replace('%', p) : u.aberta) + '</small></h4><ul class="cartoes">' + a.filter(function (x) { return x.camada === c; }).map(function (x) {
        var t = T(l).arvores[h][x.id];
        return '<li id="' + id(x.id) + '">' + img('ic_' + x.icone) + '<div><b>' + esc(t[0]) + '</b><p class="leve">' + esc(x.recarga ? u.ativa + ' · ' + u.recarga.replace('%', num(l, x.recarga)) : u.passiva) + (x === a[0] ? ' · ' + esc(u.gratis) : '') + '</p><p>' + niveis(l, t[1], x.v, x.tipo) + '</p></div></li>';
      }).join('') + '</ul>';
    });
    return s;
  },
  centelhas: function (l, g) { // g: a família
    return '<ul class="cartoes">' + Object.keys(J.centelhas).filter(function (k) { return J.centelhas[k].familia === g; }).map(function (k) { return cent(l, k, J.centelhas[k], T(l).centelhas[k], ''); }).join('') + '</ul>';
  },
  especiais: function (l) {
    return '<ul class="cartoes">' + Object.keys(J.especiais).map(function (k) { return cent(l, k, J.especiais[k], T(l).especiais[k], k.split('+').map(function (f) { return T(l).familias[f]; }).join(' + ')); }).join('') + '</ul>';
  },
  ecos: function (l) {
    var u = U(l);
    return tabela([u.eco, u.eco_faz, u.eco_pontos], Object.keys(J.ecos).map(function (k) { return [img('ic_' + J.ecos[k].icone, '', 32) + esc(T(l).ecos[k][0]), esc(T(l).ecos[k][1]), J.ecos[k].pontos]; }), 'comfoto ecos');
  },
  desafios: function (l) { return '<ul class="simples">' + Object.keys(J.desafios).map(function (k) { return '<li>' + esc(T(l).desafios[k]) + '</li>'; }).join('') + '</ul>'; },
  objetivos: function (l) {
    var u = U(l), s = '';
    Object.keys(J.objGrupos).forEach(function (g) {
      s += '<h3>' + esc(T(l).objGrupos[g]) + '</h3>' + tabela([u.objetivo, u.premio], Object.keys(J.objetivos).filter(function (k) { return J.objetivos[k].grupo === g; }).map(function (k) { var o = J.objetivos[k]; return [esc(T(l).objetivos[k]) + (o.segredo ? ' <small class="leve">' + esc(u.segredo) + '</small>' : ''), o.fragmentos + (o.peca ? ' ' + esc(u.e_peca) : '')]; }), 'metas');
    });
    return s;
  },
  duplas: function (l) { // a dupla com que cada herói começa
    var u = U(l);
    return tabela([u.heroi, u.r_armas, u.reacao], Object.keys(J.duplas).map(function (h) { var d = J.duplas[h], k = C.reacao(d[0].split('|')[1], d[1].split('|')[1]); return [link(l, h, esc(W.textos[l].paginas[h].t)), d.map(function (a) { return esc(nomeArma(l, a)); }).join('<br>'), esc(T(l).reacoes[k][0])]; }), 'curta');
  },
  builds: function () { return '<div id="criador" data-criador></div>'; },
  recomenda: function (l, h) { return raiz.Vitrine.recomenda(l, h); },
  votos: function () { return '<div id="votos"></div>'; }
};
function cent(l, k, c, t, par) { return '<li id="' + id(k) + '">' + img('ic_' + c.icone) + '<div><b>' + esc(t[0]) + '</b>' + (par ? '<p class="leve">' + esc(par) + '</p>' : '') + '<p>' + niveis(l, t[1], c.v, c.tipo) + '</p></div></li>'; }
function niveis(l, texto, v, tipo) { // {v} vira 30/38/46/55/65%
  var n = v.map(function (x) { return escreve(l, x, tipo).replace(/ (s|秒)$|%$/, ''); }).join(' / ') + (tipo === '%' ? '%' : tipo === 's' || tipo === 'c' ? seg(l) : '');
  return esc(texto).replace('{v}', '<b class="niv">' + n + '</b>');
}
function fichaTipo(l, t) { // a ficha do lado das páginas de cada tipo
  var u = U(l), x = J.tipos[t], virg = l === 'zh' ? '、' : ', ';
  var her = Object.keys(J.herois).filter(function (h) { return J.herois[h].favoritas.indexOf(t) >= 0; }), cj = Object.keys(J.conjuntos).filter(function (h) { return Object.keys(J.conjuntos[h].armas).some(function (a) { return a.split('|')[0] === t; }); });
  var ini = J.iniciais.find(function (k) { return k.split('|')[0] === t; });
  return [[u.dano, x.dano], [u.ritmo, num(l, 1 / x.recarga)], [u.alcance, num(l, x.alcance)], [u.critico, pct(l, x.critico)], [u.andar, andar(l, x.peso)], [u.enche, x.marca], [u.luta, x.longe ? u.longe : u.perto],
    [u.favorita_de, her.map(function (h) { return '[[' + h + ']]'; }).join(virg)], [u.inicial, nomeArma(l, ini)]].concat(cj.length ? [[u.conjuntos, cj.map(function (h) { return '[[conjuntos#' + h + '|' + T(l).conjuntos[h].nome + ']]'; }).join(virg)]] : []).map(function (r) { return [r[0], String(r[1])]; });
}
function indiceBusca(l) { // [nome, onde, página--seção]
  var u = U(l), r = [], t = T(l);
  C.chaves().forEach(function (k) { var p = k.split('|'), s = pagTipo(p[0]) + '--' + id(p[1]) + (p[2] ? id(p[2]) : ''); r.push([nomeArma(l, k), t.tipos[p[0]], s]); r.push([skill(l, k)[0], u.skill_de.replace('%', nomeArma(l, k)), s]); });
  Object.keys(J.conjuntos).forEach(function (h) { r.push([t.conjuntos[h].nome, u.conjuntos, 'conjuntos--' + h]); Object.keys(t.conjuntos[h].pecas).forEach(function (s) { r.push([t.conjuntos[h].pecas[s], t.conjuntos[h].nome, 'conjuntos--' + h]); }); });
  Object.keys(J.arvores).forEach(function (h) { J.arvores[h].forEach(function (x) { r.push([t.arvores[h][x.id][0], W.textos[l].paginas[h].t, 'habilidades--' + h]); }); });
  Object.keys(J.centelhas).forEach(function (k) { r.push([t.centelhas[k][0], W.textos[l].paginas.centelhas.t, 'centelhas--' + id(k)]); });
  Object.keys(J.especiais).forEach(function (k) { r.push([t.especiais[k][0], W.textos[l].paginas.centelhas.t, 'centelhas--' + id(k)]); });
  Object.keys(J.reacoes).forEach(function (k) { r.push([t.reacoes[k][0], W.textos[l].paginas.reacoes.t, 'reacoes--' + id(k)]); });
  return r;
}
raiz.Arsenal = { seg: seg, versao: versao, quadro: function (l, linha) { var p = linha.trim().split(/\s+/); return Q[p[0]] ? Q[p[0]](l, p[1]) : ''; }, tem: function (n) { return !!Q[n]; }, ficha: fichaTipo, indice: indiceBusca,
  nomeArma: nomeArma, imgArma: imgArma, imgPeca: imgPeca, skill: skill, icSkill: icSkill, danoSkill: danoSkill, lista: lista, num: num, pct: pct, sinal: sinal, escreve: escreve, esc: esc, img: img, atr: atr };
})(typeof window !== 'undefined' ? window : globalThis);
