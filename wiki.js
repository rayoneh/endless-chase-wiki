// Monta as páginas a partir de estrutura.js e conteudo/*.js. Não precisa de build.
(function (raiz) {
'use strict';
var W = raiz.WIKI;
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function pag(id) { return W.paginas.find(function (p) { return p.id === id; }); }
function txt(l, id) { return W.textos[l].paginas[id]; }
function img(n, c, alt) { return '<img src="img/' + n + '.png" class="px ' + (c || '') + '" alt="' + esc(alt || '') + '">'; }
function url(l, id, sec) { return '#' + l + '-' + id + (sec ? '--' + sec : ''); }

// [[pagina]], [[pagina|texto]], [[pagina#secao|texto]] e **negrito**
function linha(l, s) {
  return esc(s).replace(/\[\[([a-z]+)(?:#([a-z]+))?(?:\|([^\]]+))?\]\]/g, function (_, id, sec, r) {
    var t = txt(l, id);
    return '<a href="' + url(l, id, sec) + '">' + (r || (t ? esc(t.t) : id)) + '</a>';
  }).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

// Marcação: "== Título == id", "=== Subtítulo ===", "* item", "# item", "> fala | quem",
// "@ imagem | legenda", "+ imagem | nome | texto" (lista de chefes, numerada por degrau), "~ imagem | nome | texto" (sem número),
// "$ quadro argumento" (tabelas e listas de arsenal.js),
// "! cabeçalho | ...", "| célula | ...", "{{spoiler Título" ... "}}"
function corpo(l, fonte, idx) {
  var ui = W.textos[l].ui, out = [], par = [], lista = null, tab = null, fichas = null;
  function fecha() {
    if (par.length) { out.push('<p>' + linha(l, par.join(' ')) + '</p>'); par = []; }
    if (lista) { out.push('<' + lista.t + '>' + lista.i.join('') + '</' + lista.t + '>'); lista = null; }
    if (tab) {
      out.push('<table class="' + (tab.h ? (tab.h.length > 2 ? 'larga' : 'dupla') : 'dupla semtopo') + '">' +
        (tab.h ? '<thead><tr>' + tab.h.map(function (c) { return '<th scope="col">' + linha(l, c) + '</th>'; }).join('') + '</tr></thead>' : '') +
        '<tbody>' + tab.r.map(function (r) {
          return '<tr>' + r.map(function (c, i) {
            return i ? '<td' + (tab.h ? ' data-l="' + esc(tab.h[i]) + '"' : '') + '>' + linha(l, c) + '</td>' : '<th scope="row">' + linha(l, c) + '</th>';
          }).join('') + '</tr>';
        }).join('') + '</tbody></table>');
      tab = null;
    }
    if (fichas) { out.push('<ul class="bichos">' + fichas.join('') + '</ul>'); fichas = null; }
  }
  function cel(s) { // separa em "|", mas não dentro de [[...]]
    return s.replace(/\[\[[^\]]*\]\]/g, function (m) { return m.replace('|', '\u0001'); }).split('|')
      .map(function (c) { return c.replace('\u0001', '|').trim(); });
  }
  fonte.trim().split('\n').forEach(function (s) {
    var m; s = s.trim();
    if (!s) return fecha();
    if ((m = s.match(/^===\s*(.+?)\s*===$/))) { fecha(); out.push('<h3>' + linha(l, m[1]) + '</h3>'); return; }
    if ((m = s.match(/^==\s*(.+?)\s*==\s*([a-z]*)$/))) {
      fecha(); var id = m[2] || 's' + (idx.length + 1); idx.push([id, m[1]]);
      out.push('<h2 id="' + id + '">' + linha(l, m[1]) + '</h2>'); return;
    }
    if ((m = s.match(/^\{\{spoiler\s+(.+)$/))) {
      fecha(); out.push('<details class="spoiler"><summary><b>' + linha(l, m[1]) + '</b><span>' + esc(ui.toque) + '</span></summary><div>'); return;
    }
    if (s === '}}') { fecha(); out.push('</div></details>'); return; }
    if (s[0] === '>') {
      fecha(); var q = cel(s.slice(1));
      out.push('<blockquote><p>' + linha(l, q[0]) + '</p>' + (q[1] ? '<footer>' + linha(l, q[1]) + '</footer>' : '') + '</blockquote>'); return;
    }
    if ((m = s.match(/^([*#])\s+(.*)$/))) {
      var t = m[1] === '*' ? 'ul' : 'ol';
      if (!lista || lista.t !== t) { fecha(); lista = { t: t, i: [] }; }
      lista.i.push('<li>' + linha(l, m[2]) + '</li>'); return;
    }
    if (s[0] === '@') { fecha(); var g = cel(s.slice(1)); out.push('<figure>' + img(g[0]).replace(' class="px ', ' loading="lazy" width="704" height="416" class="') + '<figcaption>' + linha(l, g[1]) + '</figcaption></figure>'); return; }
    if ((m = s.match(/^([+~])\s+(.*)$/))) {
      if (!fichas) { fecha(); fichas = []; }
      var f = cel(m[2]);
      fichas.push('<li>' + img(f[0]).replace('<img ', '<img loading="lazy" width="48" height="48" ') + '<div>' + (m[1] === '+' ? '<small>' + esc(ui.degrau.replace('%', fichas.length + 1)) + '</small>' : '') +
        '<b>' + linha(l, f[1]) + '</b><span>' + linha(l, f[2]) + '</span></div></li>'); return;
    }
    if (s[0] === '$') { fecha(); out.push(raiz.Arsenal.quadro(l, s.slice(1))); return; }
    if (s[0] === '!') { fecha(); tab = { h: cel(s.slice(1)), r: [] }; return; }
    if (s[0] === '|') { if (!tab) { fecha(); tab = { h: null, r: [] }; } tab.r.push(cel(s.slice(1))); return; }
    if (lista || tab || fichas) fecha();
    par.push(s);
  });
  fecha();
  return out;
}

function ilha(p, dentro, extra) {
  return '<header class="ilha t-' + p.tema + ' ' + (extra || '') + '"><div class="ceu">' + dentro +
    '<div class="cena" aria-hidden="true">' + p.cena.map(function (n) {
      return img(n, 'q ' + (/^lugar.*casa/.test(n) ? 'predio' : /^(arvore|portal|coracao)/.test(n) ? 'alto' : /^gema/.test(n) ? 'gema' : /^(arma|equip|conj|ic)_/.test(n) ? 'item' : /^tronco/.test(n) ? 'baixo' : ''));
    }).join('') + '</div></div><div class="chao"></div></header>';
}

function artigo(l, id) {
  var p = pag(id), t = txt(l, id), ui = W.textos[l].ui;
  if (!p || !t) return '<div class="folha"><h1 tabindex="-1">' + esc(ui.naoexiste) + '</h1><p><a href="' + url(l, 'inicio') + '">' + esc(ui.voltar) + '</a></p></div>';
  var idx = [], b = corpo(l, t.x, idx);
  var corte = b.findIndex(function (h) { return /^<h2/.test(h); }); if (corte < 0) corte = b.length;
  var fic = p.tipo ? raiz.Arsenal.ficha(l, p.tipo) : t.ficha;
  var ficha = !fic.length ? '' : '<section class="ficha"' + (p.cor ? ' style="--cor:' + p.cor + '"' : '') + '><h2>' + esc(ui.ficha) + '</h2>' +
    (p.retrato || p.tipo ? '<div class="retrato">' + img(p.retrato || 'arma_' + p.id + '_fogo', '', t.t) + '</div>' : '') +
    '<dl>' + fic.map(function (f) { return '<div><dt>' + esc(f[0]) + '</dt><dd>' + linha(l, f[1]) + '</dd></div>'; }).join('') + '</dl></section>';
  var indice = idx.length > 1 ? '<nav class="indice" aria-label="' + esc(ui.indice) + '"><h2>' + esc(ui.indice) + '</h2><ul>' +
    idx.map(function (i) { return '<li><a href="' + url(l, id, i[0]) + '">' + linha(l, i[1]).replace(/<\/?a[^>]*>/g, '') + '</a></li>'; }).join('') + '</ul></nav>' : '';
  if (id === 'builds' || id === 'maisusadas') indice = '';
  return ilha(p, '<div class="titulo"><p class="cat">' + esc(ui.cats[p.cat]) + '</p><h1 tabindex="-1">' + esc(t.t) + '</h1><p class="sub">' + esc(t.s) + '</p></div>') +
    '<article class="folha t-' + p.tema + (id === 'builds' || id === 'maisusadas' ? ' toda' : '') + '"><div class="abre">' +
    (t.spoiler ? '<p class="aviso">' + esc(ui.aviso) + '</p>' : '') + b.slice(0, corte).join('') + '</div>' +
    (ficha + indice ? '<aside>' + ficha + indice + '</aside>' : '') + '<div class="texto">' + b.slice(corte).join('') + rodape(l, id, p) + '</div></article>';
}
function rodape(l, id, p) {
  var ui = W.textos[l].ui;
  return '<section class="nomes"><h2>' + esc(ui.nomes) + '</h2><dl>' + W.idiomas.map(function (i) {
    var t = W.textos[i[0]] && txt(i[0], id);
    return t ? '<div><dt>' + esc(W.textos[i[0]].ui.nome) + '</dt><dd lang="' + i[2] + '">' + esc(t.t) + '</dd></div>' : '';
  }).join('') + '</dl></section>' +
  '<section class="veja"><h2>' + esc(ui.veja) + '</h2><ul>' + p.veja.map(function (v) {
    return '<li><a href="' + url(l, v) + '"><b>' + esc(txt(l, v).t) + '</b><span>' + esc(txt(l, v).s) + '</span></a></li>';
  }).join('') + '</ul></section>';
}

function inicio(l) {
  var T = W.textos[l], ui = T.ui, h = T.inicio;
  return ilha({ tema: 'campo', cena: ['maga_lado_1', 'arqueira_lado_1', 'arcano_lado_1', 'guerreiro_lado_1', 'fugitivo_lado_1'] },
    '<h1 class="logo" tabindex="-1"><img src="img/logo.webp" width="800" height="292" alt="' + esc(ui.wiki) + '"></h1>', 'poster') +
  '<div class="casa"><p class="boas">' + esc(h.abre) + '</p>' +
  '<section><h2>' + esc(h.comeca) + '</h2><ul class="portas">' + h.portas.map(function (d) {
    return '<li><a href="' + url(l, d[0]) + '"><b>' + esc(txt(l, d[0]).t) + '</b><span>' + esc(d[1]) + '</span></a></li>';
  }).join('') + '</ul></section>' +
  '<section><h2>' + esc(h.herois) + '</h2><p>' + esc(h.heroisT) + '</p><ul class="herois">' + W.paginas.filter(function (p) { return p.heroi; }).map(function (p) {
    return '<li><a href="' + url(l, p.id) + '" style="--cor:' + p.cor + '">' + img(p.retrato) + '<b>' + esc(txt(l, p.id).t) + '</b><span>' + esc(txt(l, p.id).s) + '</span></a></li>';
  }).join('') + '</ul></section>' +
  '<section><h2>' + esc(h.fendas) + '</h2><p>' + esc(h.fendasT) + '</p><ul class="fendas">' + W.paginas.filter(function (p) { return p.fenda; }).map(function (p) {
    return '<li><a class="t-' + p.tema + '" href="' + url(l, p.id) + '">' + img(p.portal) + '<span class="tx"><b>' + esc(txt(l, p.id).t) + '</b><span>' + esc(txt(l, p.id).s) + '</span></span></a></li>';
  }).join('') + '</ul></section>' +
  '<section><h2>' + esc(h.arsenal) + '</h2><p>' + esc(h.arsenalT.replace('%', raiz.Arsenal.versao(l))) + '</p><ul class="portas">' + h.arsenalP.map(function (d) {
    return '<li><a href="' + url(l, d[0]) + '"><b>' + esc(txt(l, d[0]).t) + '</b><span>' + esc(d[1]) + '</span></a></li>';
  }).join('') + '</ul></section>' +
  '<section class="sabia"><h2>' + esc(h.sabia) + '</h2><ul>' + h.fatos.map(function (f) { return '<li>' + linha(l, f) + '</li>'; }).join('') + '</ul></section>' +
  '</div>';
}

function menu(l, atual) {
  var ui = W.textos[l].ui;
  return W.cats.map(function (c) {
    return '<h2>' + esc(ui.cats[c]) + '</h2><ul>' + W.paginas.filter(function (p) { return p.cat === c; }).map(function (p) {
      return '<li><a href="' + url(l, p.id) + '"' + (p.id === atual ? ' aria-current="page"' : '') + '>' + esc(txt(l, p.id).t) + '</a></li>';
    }).join('') + '</ul>';
  }).join('');
}

function limpo(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
function busca(l, q) {
  var ui = W.textos[l].ui; q = limpo(q.trim()); if (!q) return '';
  var r = W.paginas.map(function (p) {
    var t = txt(l, p.id);
    // O texto dos spoilers fica fora da busca.
    var x = t.x.replace(/\{\{spoiler[\s\S]*?\n\}\}/g, '').replace(/\[\[([a-z]+)(?:#[a-z]+)?(?:\|([^\]]+))?\]\]/g, function (_, id, r) { return r || txt(l, id).t; }).replace(/^\$.*$/gm, ' ').replace(/^[+~@]\s+[a-z0-9_]+\s*\|/gm, ' ').replace(/^[!|>*#=\s]+|\*\*|=+\s*[a-z]*$/gm, ' ').replace(/\s*\|\s*/g, ', ').replace(/\s+/g, ' ');
    var n = limpo(t.t).indexOf(q) >= 0 ? 0 : limpo(t.s).indexOf(q) >= 0 ? 1 : (!t.spoiler && limpo(x).indexOf(q) >= 0) ? 2 : 9;
    return { p: p, t: t, n: n };
  }).filter(function (o) { return o.n < 9; }).sort(function (a, b) { return a.n - b.n; });
  var it = q.length > 1 || l === 'zh' ? raiz.Arsenal.indice(l).filter(function (i) { return limpo(i[0]).indexOf(q) >= 0; }).slice(0, 12) : [];
  if (!r.length && !it.length) return '<p>' + esc(ui.nada) + '</p>';
  function li(u, b, s) { return '<li><a href="#' + l + '-' + u + '"><b>' + esc(b) + '</b><span>' + esc(s) + '</span></a></li>'; }
  return (r.length ? '<ul>' + r.map(function (o) { return li(o.p.id, o.t.t, o.t.s); }).join('') + '</ul>' : '') +
    (it.length ? '<h2>' + esc(ui.itens) + '</h2><ul>' + it.map(function (i) { return li(i[2], i[0], i[1]); }).join('') + '</ul>' : '');
}

raiz.WikiTela = { artigo: artigo, inicio: inicio, menu: menu, busca: busca };
if (typeof document === 'undefined') return;

// ---------------------------------------------------------------- navegador
var $ = function (i) { return document.getElementById(i); }, L = 'pt', P = '';
function guarda(k, v) { try { localStorage.setItem('ec-wiki-' + k, v); } catch (e) {} }
function le(k) { try { return localStorage.getItem('ec-wiki-' + k); } catch (e) { return null; } }
function idiomaInicial() {
  var g = le('idioma'); if (W.textos[g]) return g;
  var n = (navigator.languages || [navigator.language || 'pt']).map(function (x) { return x.slice(0, 2).toLowerCase(); });
  return n.find(function (x) { return W.textos[x]; }) || 'en';
}
function fechaMenu() { document.body.classList.remove('aberto'); $('abre-menu').setAttribute('aria-expanded', 'false'); }
function mostra(primeira) {
  var m = /^#([a-z]{2})(?:-([a-z]+))?(?:--([a-z0-9]+))?$/.exec(location.hash), sec;
  var antes = L + P, bc;
  if (m && W.textos[m[1]]) { L = m[1]; P = m[2] || 'inicio'; sec = m[3]; } else { L = idiomaInicial(); P = 'inicio'; }
  if (sec && raiz.Criador.le(sec)) { bc = sec; sec = null; }
  guarda('idioma', L); fechaMenu();
  var ui = W.textos[L].ui, cod = W.idiomas.find(function (i) { return i[0] === L; })[2];
  if (primeira || antes !== L + P) {
    document.documentElement.lang = cod;
    $('conteudo').innerHTML = P === 'inicio' ? inicio(L) : artigo(L, P);
    $('paginas').innerHTML = menu(L, P); $('casa').href = url(L, 'inicio'); $('casa').setAttribute('aria-label', ui.wiki);
    $('abre-menu').querySelector('span').textContent = ui.menu; $('pula').textContent = ui.pular;
    $('busca').placeholder = ui.busca; $('busca').setAttribute('aria-label', ui.busca); $('busca').value = ''; $('achados').innerHTML = '';
    $('spoilers-texto').textContent = ui.mostrar; $('idiomas').setAttribute('aria-label', ui.idioma);
    W.idiomas.forEach(function (i) {
      var a = $('id-' + i[0]); a.href = url(i[0], P); if (i[0] === L) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    document.title = (P !== 'inicio' && txt(L, P) ? txt(L, P).t + ' · ' : '') + ui.wiki;
    abreSpoilers(); scrollTo(0, 0);
    var cr = $('criador'); if (cr) raiz.Criador.monta(cr, L, bc);
    var vo = $('votos'); if (vo) raiz.Vitrine.monta(vo, L, bc);
    if (!primeira) { var h = $('conteudo').querySelector('h1'); if (h) h.focus({ preventScroll: true }); }
  }
  else if (bc && P === 'builds') { raiz.Criador.abre(bc); scrollTo(0, 0); }
  else if (bc && P === 'maisusadas') { raiz.Vitrine.traz(bc); scrollTo(0, 0); }
  // O código sai do endereço depois de aberto: recarregar a página não pode apagar o que foi mudado depois.
  if (bc) { try { history.replaceState(null, '', url(L, P)); } catch (e) {} }
  if (sec && $(sec)) $(sec).scrollIntoView();
}
function abreSpoilers() {
  if ($('spoilers').checked) document.querySelectorAll('details.spoiler').forEach(function (d) { d.open = true; });
}
$('spoilers').checked = le('spoilers') === '1';
$('spoilers').addEventListener('change', function () {
  guarda('spoilers', this.checked ? '1' : '0'); var v = this.checked;
  document.querySelectorAll('details.spoiler').forEach(function (d) { d.open = v; });
});
$('abre-menu').addEventListener('click', function () {
  var a = document.body.classList.toggle('aberto'); this.setAttribute('aria-expanded', a);
});
$('pula').addEventListener('click', function (e) { e.preventDefault(); var h = $('conteudo').querySelector('h1'); if (h) h.focus(); });
$('busca').addEventListener('input', function () { $('achados').innerHTML = busca(L, this.value); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechaMenu(); });
$('lateral').addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) fechaMenu(); });
// Tocar de novo no link da seção em que já se está também rola até ela.
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href^="#"]');
  if (a && a.getAttribute('href') === location.hash) { var s = location.hash.split('--')[1]; if (s && $(s)) { e.preventDefault(); $(s).scrollIntoView(); } }
});
addEventListener('hashchange', function () { mostra(false); });
mostra(true);
})(typeof window !== 'undefined' ? window : globalThis);
