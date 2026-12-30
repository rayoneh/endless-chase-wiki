// As contas de força do jogo (forca.gd, conjuntos.gd, reacoes.gd, heroi_fenda.gd, skills.gd) sobre os números de dados.js.
// ferramentas/conferir_contas.py compara cada resultado com o código do próprio jogo.
(function (raiz) {
'use strict';
var J = raiz.WIKI.jogo;
function lim(v, a, b) { return Math.max(a, Math.min(b, v)); }
function arr(v) { return Math.floor(v + 0.5); } // roundi, para números positivos
// Teto que perdoa a poeira dos decimais: 66.00000000000001 vale 66, como no jogo quase sempre.
function teto(v) { return Math.ceil(v); }

// Limite de nível (limite.gd): cada herói usa itens até J.folga níveis acima do dele. O que passa disso conta como o nível do limite.
function limite(n) { return Math.min(n + J.folga, J.nivelMax); }
function vale(nivelItem, nivelHeroi) { return Math.min(nivelItem, limite(nivelHeroi)); }
function limitada(b) { // a mesma build, com os níveis que entram na conta
  function i(x) { return x && x.n > limite(b.n) ? Object.assign({}, x, { n: limite(b.n) }) : x; }
  var p = {}, s; for (s in b.p) p[s] = i(b.p[s]);
  return Object.assign({}, b, { a: b.a.map(i), p: p });
}

// O valor principal de um item de conjunto é um pouco menor, conforme o grupo dele.
function peso(c) { return c ? J.forca.conjunto[J.conjuntos[c].grupo] : 1; }
// ---- arma: { k: 'Espada|Fogo' ou 'Espada|Fogo|guerreiro', n: nível, r: raridade }
function arma(a) {
  var p = a.k.split('|'), t = J.tipos[p[0]], e = J.elementos[p[1]];
  return { k: a.k, tipo: p[0], el: p[1], conj: p[2] || '', n: a.n, r: a.r,
    dano: t.dano * e.dano * (1 + J.forca.arma * (a.n - 1)) * (1 + J.forca.raridade * a.r) * peso(p[2]),
    alcance: t.alcance * (e.alcance || 1), recarga: t.recarga * (e.ritmo || 1), critico: t.critico + (e.critico || 0),
    peso: t.peso + (e.peso || 0), recSkill: e.skill || 1, forcaSkill: t.skill, longe: t.longe, marca: t.marca };
}
function chaves() { // as 60 comuns e as de conjunto
  var l = [], t, e, c, k;
  for (t in J.tipos) for (e in J.elementos) l.push(t + '|' + e);
  for (c in J.conjuntos) for (k in J.conjuntos[c].armas) l.push(k + '|' + c);
  return l;
}
// ---- peça: { c: '' ou conjunto, n: nível, r: raridade }
function peca(slot, x) {
  if (!x) return 0;
  var p = J.pecas[slot], v = p.base + (x.n - 1) * p.nivel + x.r * p.raridade;
  v *= peso(x.c);
  return p.inteiro ? arr(v) : v;
}
function dono(c, h) { return !!c && J.conjuntos[c].dono === h; } // conjunto da Fenda ou relíquia na mão de quem é dele
// Quanto o herói tira dos atributos de um conjunto: o dono, mais; os outros, menos no conjunto da Fenda. Sem herói: o valor de base.
function parte(c, h) { return !h ? 1 : dono(c, h) ? J.forca.doDono : J.conjuntos[c].grupo === 'fenda' ? J.forca.deOutro : 1; }
function atributos(da, n, r, vezes) { // atributos de uma peça ou arma de conjunto
  var f = (1 + J.conjNivel * (n - 1) + J.conjRaridade * r) * (vezes || 1), o = {}, s;
  for (s in da) o[s] = da[s] * f;
  return o;
}
function vestidas(b, c) { return Object.keys(b.p).filter(function (s) { return b.p[s] && b.p[s].c === c; }).length; }
function completo(b) { var c = J.conjuntos[b.h]; return !!c && !!c.reacao && vestidas(b, b.h) === 4; } // as 4 peças do conjunto do próprio herói
function soma(t, da) { for (var s in da) t[s] = (t[s] || 0) + da[s]; }

function nivelHab(h, id, pontos) { return lim((pontos[id] || 0) + (J.arvores[h][0].id === id ? 1 : 0), 0, J.habMax); }

// ---- quanto cada skill acerta em um inimigo sozinho e parado
function pulsos(dur, tic) { // conta quadro a quadro, como efeito_skill.gd a 60 quadros por segundo
  var t = 0, x = 0, n = 0, d = 1 / 60;
  for (;;) { t += d; x -= d; if (x <= 0) { x = tic; n++; } if (t >= dur) return n; }
}
function orbita(n) { // o inimigo fica na linha do giro
  var t = 0, d = 1 / 60, ja = -99, q = 0, i, a;
  for (;;) {
    t += d;
    for (i = 0; i < n; i++) { a = t * 4.6 + Math.PI * 2 * i / n; if (ja + 0.5 <= t && 2 * 80 * Math.abs(Math.sin(a / 2)) <= 38) { ja = t; q++; } }
    if (t >= 5) return q;
  }
}
// Algumas skills batem mais ou menos que as outras do mesmo jeito (o ajuste "forca" de skills.gd).
function forcaDe(p) { return p.forca === undefined ? 1 : p.forca; }
// Devolve a lista de golpes, em partes do dano total da skill (forcaDe entra depois). fim: inimigo com menos de 40% da vida.
function golpes(jeito, p, maior, fim) {
  var n = p.n, l = [], i;
  function vezes(q, v) { for (i = 0; i < q; i++) l.push(v); return l; }
  switch (jeito) {
    case 'giro': n = p.voltas || 1; return vezes(n, (1 + 0.12 * (n - 1)) / n);
    case 'leque': // quantas do leque pegam em alguém a uns 3 m
      for (i = 0; i < n; i++) if (Math.abs(Math.sin(-p.abre / 2 + p.abre * i / (n - 1))) * 100 <= 24) l.push(0.5);
      return l;
    case 'rajada': return vezes(n, 2.3 / n);
    case 'chuva': var q = 1 + (n - 1) * lim((p.raio * maior + 12 - 10) / 65, 0, 1); l = vezes(Math.floor(q), 1.5 / n); if (q % 1) l.push([1.5 / n, q % 1]); return l;
    case 'investida': case 'explosao': case 'linha': case 'salto': case 'escudo': case 'espinhos': return [1];
    case 'retalho': return vezes(n, 2.1 / n);
    case 'corrente': return [0.95];
    case 'vortice': return vezes(pulsos(1.5, 0.3), 0.2);
    case 'zona': return vezes(pulsos(p.dur, 0.5), 0.16);
    case 'orbita': return vezes(orbita(n), 0.2);
    case 'bumerangue': return [0.65, 0.65];
    case 'ondas': return vezes(n, 1.4 / n);
    case 'passo': return [1.35];
    case 'reforco': return [0.4];
    case 'drena': return [0.85];
    case 'torre': return vezes(pulsos(p.dur, 0.65), 0.22);
    case 'minas': return [0.75];
    case 'clones': return vezes(n, 1.9 / n);
    case 'marca': case 'estrela': return [0.6];
    case 'cometa': return [1.1];
    case 'recuo': return vezes(n, 0.6);
    case 'teleguiadas': return vezes(n, 2.4 / n);
    case 'tornado': return vezes(pulsos(p.dur, 0.4), 0.24);
    case 'execucao': return [fim ? 3.4 : 1.7];
  }
  return [];
}
// O que a skill faz, para as tabelas: quantos acertos possíveis, quanto do golpe cada um dá e quanto dura.
function resumo(k) {
  var f = fichaSkill(k), j = f[1], p = f[2], n = p.n, F = J.tipos[k.split('|')[0]].skill, q = 1, v = 1, dur = 0;
  switch (j) {
    case 'giro': q = p.voltas || 1; v = (1 + 0.12 * (q - 1)) / q; break;
    case 'leque': q = n; v = 0.5; break;
    case 'rajada': q = n; v = 2.3 / n; break;
    case 'chuva': q = n; v = 1.5 / n; break;
    case 'retalho': q = n; v = 2.1 / n; break;
    case 'corrente': q = n; v = 0.95; break;
    case 'vortice': q = pulsos(1.5, 0.3); v = 0.2; dur = 1.5; break;
    case 'zona': q = pulsos(p.dur, 0.5); v = 0.16; dur = p.dur; break;
    case 'orbita': q = 0; v = 0.2; dur = 5; break;
    case 'bumerangue': q = 2; v = 0.65; break;
    case 'ondas': q = n; v = 1.4 / n; break;
    case 'passo': v = 1.35; break;
    case 'reforco': v = 0.4; dur = p.seg; break;
    case 'drena': v = 0.85; break;
    case 'torre': q = pulsos(p.dur, 0.65); v = 0.22; dur = p.dur; break;
    case 'minas': q = n; v = 0.75; break;
    case 'clones': q = n; v = 1.9 / n; break;
    case 'marca': case 'estrela': case 'recuo': q = n; v = 0.6; break;
    case 'cometa': v = 1.1; break;
    case 'teleguiadas': q = n; v = 2.4 / n; break;
    case 'tornado': q = pulsos(p.dur, 0.4); v = 0.24; dur = p.dur; break;
    case 'execucao': v = 1.7; break;
  }
  return { q: q, v: v * F * forcaDe(p), dur: dur, jeito: j, dobra: j === 'execucao' };
}
function fichaSkill(k) { var p = k.split('|'); return J.skills[k] || J.skills[p[0] + '|' + p[1]]; }

// O golpe sai entre 92% e 108% da base e arredonda para cima. Devolve [valor, chance] de cada número possível.
function sorteio(base, chance, critico) {
  var m = {}, c = lim(chance, 0, 1);
  [[1, 1 - c], [critico, c]].forEach(function (x) {
    if (!x[1]) return;
    var a = base * 0.92 * x[0], b = base * 1.08 * x[0], v = Math.ceil(a), de = a, ate;
    for (; de < b; v++) { ate = Math.min(v, b); if (ate > de) m[v] = (m[v] || 0) + x[1] * (ate - de) / (b - a); de = Math.max(de, v); }
  });
  return Object.keys(m).map(function (v) { return [+v, m[v]]; });
}
function media(l, f) { return l.reduce(function (s, x) { return s + f(x[0]) * x[1]; }, 0); }

/* build = { h: herói, n: nível, a: [2 armas], m: arma na mão (0 ou 1), p: { Capacete: peça ou null, ... },
             t: { habilidade: pontos }, u: [até 2 ativas], c: { centelha ou especial: nível },
             s: { chefe, cheio, fim, sangue, embalo } } */
function calcular(b, im) {
  b = limitada(b);
  var H = J.herois[b.h], e = arma(b.a[im === undefined ? b.m : im]), S = {}, s = b.s || {}, k, id;
  J.arvores[b.h].forEach(function (h) { var n = nivelHab(b.h, h.id, b.t); if (h.stat && n) { var o = {}; o[h.stat] = h.v[n - 1]; soma(S, o); } });
  for (k in b.p) if (b.p[k] && b.p[k].c) soma(S, atributos(J.conjuntos[b.p[k].c].pecas[k].da, b.p[k].n, b.p[k].r, parte(b.p[k].c, b.h)));
  if (e.conj) soma(S, atributos(J.conjuntos[e.conj].armas[e.tipo + '|' + e.el].da, e.n, e.r, parte(e.conj, b.h)));
  for (id in b.c) if (b.c[id]) { var o = {}, ce = centelha(id); o[ce.stat] = ce.v[b.c[id] - 1]; soma(S, o); }
  function B(x) { return S[x] || 0; }
  var r = { arma: e, soma: S };
  var favorita = H.favoritas.indexOf(e.tipo) >= 0;
  r.favorita = favorita;
  r.danoArma = e.dano * (dono(e.conj, b.h) ? J.forca.armaDono : 1) * H.dano * (favorita ? J.favorita : 1) * (1 + J.forca.heroi * (b.n - 1));
  r.base = r.danoArma * (1 + B('dano') + B('embalo') * (s.embalo || 0) + (s.sangue ? B('sangue') : 0));
  r.contra = 1 + (s.chefe ? B('contra_chefe') : 0) + (s.cheio ? B('abertura') : s.fim ? B('execucao') : 0);
  r.vida = arr((H.vida + J.forca.vida * (b.n - 1) + Math.trunc(peca('Capacete', b.p.Capacete))) * (1 + B('vida_pct')) + B('vida'));
  r.reducao = Math.min(peca('Armadura', b.p.Armadura) + B('reducao'), 0.75);
  r.aguenta = r.vida / (1 - r.reducao);
  r.velocidade = H.velocidade * (1 + peca('Botas', b.p.Botas) + B('velocidade') + e.peso);
  r.critico = e.critico + peca('Amuleto', b.p.Amuleto) + H.critico + B('critico');
  r.multCritico = 1.5 + B('dano_critico');
  r.ritmo = (1 + B('vel_ataque')) / e.recarga;
  r.alcance = e.alcance * (1 + B('alcance'));
  r.esquiva = H.esquiva * (1 - Math.min(B('esquiva'), 0.65));
  var rec = 1 - Math.min(B('recarga'), 0.6);
  r.recSkill = H.skill * e.recSkill * rec;
  var fs = fichaSkill(e.k); if (fs[1] === 'escudo') r.recSkill = Math.max(r.recSkill, 6); // a skill que vira escudo tem um mínimo
  r.toque = Math.min(b.c.brasa && e.el === 'Fogo' ? 1 : B('toque'), 1); r.eco = Math.min(B('eco'), 1);
  // golpe comum
  var dist = sorteio(r.base, r.critico, r.multCritico), f = r.contra;
  r.golpe = media(sorteio(r.base, 0, 1), function (v) { return teto(v * f); });
  r.golpeCritico = media(sorteio(r.base, 1, r.multCritico), function (v) { return teto(v * f); });
  r.golpeMedio = media(dist, function (v) { return teto(v * f); });
  var perf = B('perfeito'); // Golpe perfeito: um a cada 5 acertos sai crítico e mais forte
  r.dps = (perf ? (4 * r.golpeMedio + r.golpeCritico * (1 + perf)) / 5 : r.golpeMedio) * r.ritmo;
  // skill da arma, em um inimigo só
  var gs = golpes(fs[1], fs[2], 1 + B('alcance'), s.fim);
  r.golpesSkill = gs; r.jeito = fs[1];
  r.skill = media(dist, function (v) {
    var d = Math.ceil(v * e.forcaSkill) * forcaDe(fs[2]);
    return gs.reduce(function (t, g) { var p = 1; if (g.length) { p = g[1]; g = g[0]; } return t + p * teto(Math.max(1, arr(d * g)) * f); }, 0);
  });
  r.dpsSkill = r.skill * (1 + r.eco) / r.recSkill;
  if (fs[1] === 'reforco') { // enquanto dura, os golpes comuns saem mais rápido (e com mais crítico)
    var da = fs[2].da, dur = Math.min(fs[2].seg, r.recSkill);
    var g2 = media(sorteio(r.base, r.critico + (da.critico || 0), r.multCritico), function (v) { return teto(v * f); });
    r.dpsSkill += (g2 * (1 + B('vel_ataque') + da.vel_ataque) / e.recarga - r.dps) * dur / r.recSkill;
  }
  r.total = r.dps + r.dpsSkill;
  r.fratura = e.el === 'Terra' ? r.total * 1.25 : 0; // com o alvo fraturado (inimigo.gd): 25% a mais em tudo
  // habilidades do herói: sem sorteio e sem crítico
  r.habs = J.arvores[b.h].filter(function (h) { return h.recarga && nivelHab(b.h, h.id, b.t); }).map(function (h) {
    var v = h.v[nivelHab(b.h, h.id, b.t) - 1], d = Math.max(1, arr(r.base * v * (1 + B('hab')))), q = { chuva: 4, vazio: 5 }[h.id] || 1;
    var bate = ['grito', 'muralha', 'instinto', 'barreira', 'tempo'].indexOf(h.id) < 0;
    return { id: h.id, v: v, recarga: h.recarga * rec, dano: bate ? teto(d * f) : 0, vezes: q };
  });
  // danos que saem sozinhos
  r.outros = {};
  function mais(n, v) { if (v) r.outros[n] = teto(Math.max(1, arr(r.base * v)) * f); }
  var daSkill = e.forcaSkill / 2.6; // espinhos e corte pesam pela força da skill: arma lenta ou rápida, dá quase o mesmo
  mais('espinhos', B('espinhos') * daSkill); mais('rastro', B('corte_esquiva') * daSkill); mais('orbes', B('orbes')); mais('brasa', B('brasa'));
  if (B('meteoro')) mais('meteoro', 3);
  if (B('ricochete')) r.outros.ricochete = media(dist, function (v) { return teto(Math.max(1, Math.ceil(v * B('ricochete'))) * f); });
  mais('encantada', B('encantada')); mais('temporal', B('temporal'));
  r.troca = B('troca');
  r.completo = completo(b);
  r.reage = reage(b, im === undefined ? b.m : im, r, S);
  return r;
}

// ---- a reação das duas armas, quando é a arma i que fecha a dupla. Tudo em um inimigo sozinho, sem os críticos nas partes do efeito.
// Uma força (F) é o golpe da arma vezes a força da skill dela; cada reação bate uma parte disso, uma ou mais vezes.
function partes(k, cheio) { // [quantas batidas no mesmo inimigo, parte de F em cada uma]
  var x = J.reacoes[k], l;
  if (k === 'Agua+Gelo') l = [[1, x.f], [1, 0.6]];
  else if (k === 'Agua+Fogo' || k === 'Fogo+Terra') l = [[Math.ceil(x.dura / 0.5 - 1e-9), x.f]];
  else if (k === 'Fogo+Raio') l = [[Math.ceil(x.dura / 0.5 - 1e-9), x.f]];
  else l = [[1, x.f]];
  if (cheio && k === 'Fogo+Terra') l.push([8, 0.08 / J.forca.completa]); // a poça de baixo do Guerreiro não leva o bônus do conjunto
  return l;
}
function reage(b, i, r, S) {
  var o = b.a[1 - i]; if (!o || b.a.length !== 2) return null;
  var e = r.arma, w = arma(o), k = reacao(w.el, e.el); if (!k) return null;
  var cheio = r.completo && J.conjuntos[b.h].reacao === k, F = r.base * e.forcaSkill * (1 + (S.reacao || 0)) * (cheio ? J.forca.completa : 1), f = r.contra, l = partes(k, cheio);
  var efeito = l.reduce(function (t, x) { return t + x[0] * teto(Math.max(1, arr(F * x[1])) * f); }, 0);
  var golpe = r.golpeMedio * J.marca.golpe;
  // o que a reação deixa no inimigo e vira dano desta arma
  var depois = k === 'Fogo+Gelo' ? r.total * 0.3 * J.reacoes[k].dura : 0;
  var seguros = Math.max(k === 'Gelo+Raio' ? 3 : 0, cheio && b.h === 'arqueira' ? 3 : 0);
  if (seguros) depois += seguros * (r.golpeCritico - r.golpeMedio);
  if (cheio && b.h === 'arqueira' && !(b.s && b.s.cheio)) depois += r.total * ((1 + (b.s && b.s.chefe ? S.contra_chefe || 0 : 0) + (S.abertura || 0)) / f - 1) * J.reacoes[k].dura; // quem está na Friagem conta como primeiro golpe
  if (cheio && b.h === 'arcano') depois += r.dps * 0.15 / (1 + (S.vel_ataque || 0)) * 4;
  // o mais depressa que dá para repetir no mesmo inimigo: o descanso, encher a marca com a outra arma e este golpe
  var cada = J.marca.descanso + w.marca * w.recarga / (1 + (S.vel_ataque || 0)) + e.recarga / (1 + (S.vel_ataque || 0));
  return { k: k, cheio: cheio, F: F, golpe: golpe, efeito: efeito, depois: depois, cada: cada, total: r.total + (golpe - r.golpeMedio + efeito + depois) / cada };
}

function centelha(id) { return J.centelhas[id] || J.especiais[id]; }
function gastos(t) { var s = 0, k; for (k in t) s += t[k]; return s; }
function podeAbrir(h, t, camada) { // pontos nas camadas de baixo
  var s = 0; J.arvores[h].forEach(function (x) { if (x.camada < camada) s += t[x.id] || 0; }); return s >= J.abrir[camada];
}
function arvoreVale(h, t) { return J.arvores[h].every(function (x) { return !t[x.id] || podeAbrir(h, t, x.camada); }); }
function reacao(a, b) { var k = [a, b].sort().join('+'); return a !== b && J.reacoes[k] ? k : ''; } // a chave da dupla, vazia se não reage
function reacoes(els) {
  var l = [];
  for (var i = 0; i < els.length; i++) for (var j = i + 1; j < els.length; j++) if (reacao(els[i], els[j])) { var k = [els[i], els[j]].sort().join('+'); if (l.indexOf(k) < 0) l.push(k); }
  return l;
}
raiz.Conta = { limite: limite, vale: vale, arma: arma, resumo: resumo, chaves: chaves, peca: peca, atributos: atributos, parte: parte, dono: dono, vestidas: vestidas, completo: completo, centelha: centelha, reacao: reacao, partes: partes, calcular: calcular, golpes: golpes, fichaSkill: fichaSkill, nivelHab: nivelHab, gastos: gastos, podeAbrir: podeAbrir, arvoreVale: arvoreVale, reacoes: reacoes, sorteio: sorteio, pulsos: pulsos };
})(typeof window !== 'undefined' ? window : globalThis);
