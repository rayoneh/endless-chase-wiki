// Esta versão da wiki não tem votação: tira a página "Builds mais usadas" e tudo que leva a ela.
(function () {
var W = WIKI;
W.semVotos = true;
W.paginas = W.paginas.filter(function (p) { return p.id !== 'maisusadas'; });
W.paginas.forEach(function (p) { p.veja = p.veja.map(function (v) { return v === 'maisusadas' ? (p.id === 'builds' ? 'reacoes' : 'equipamentos') : v; }); });
var liga = { pt: ' ou as [[maisusadas]]', en: ' or [[maisusadas]]', zh: '或[[maisusadas]]' };
Object.keys(liga).forEach(function (l) {
  var t = W.textos[l];
  delete t.paginas.maisusadas;
  t.inicio.arsenalP = t.inicio.arsenalP.filter(function (x) { return x[0] !== 'maisusadas'; });
  t.paginas.builds.x = t.paginas.builds.x.replace(liga[l], '');
});
})();
