// Armas, peças, habilidades e builds em português. Os números vêm de dados.js pelos quadros de arsenal.js ("$ quadro").
(function () {
var t = WIKI.textos.pt;
t.ui.cats.jogo = 'O jogo'; t.ui.cats.arsenal = 'Arsenal'; t.ui.cats.combate = 'Habilidades e builds';
t.ui.itens = 'Armas, peças e habilidades';
t.ui.j = {
  tipo: 'Tipo', dano: 'Dano', ritmo: 'Golpes por segundo', ritmo_c: 'Golpes/s', alcance_c: 'Alcance', alcance: 'Alcance', critico: 'Crítico', andar: 'Andar', normal: 'normal', luta: 'Luta', longe: 'De longe', perto: 'De perto',
  favorita_de: 'Favorita de', inicial: 'Arma inicial', conjuntos: 'Conjuntos', ate: 'até', encontro: 'Encontro', reacao: 'Reação', peca: 'Peça', da: 'Dá', n1: 'Nível 1 comum', n50: 'Nível 50 lendária', atualizacao: ' (atualização %)', degrau: 'Degrau', enche: 'Golpes para marcar', heroi: 'Herói', nivel_item: 'Nível do item',
  r_efeito: 'Dano em cada inimigo: % da skill de quem fechou a dupla.', r_conj: 'Conjunto: %', r_golpes: 'Golpes', r_armas: 'Armas', inteiro: 'Com as 4 peças, em %:', inteiroT: 'a reação fica % mais forte.',
  eco: 'Eco', eco_faz: 'O que muda', eco_pontos: 'Pontos', objetivo: 'Objetivo', premio: 'Fragmentos', segredo: '(segredo)', e_peca: '+ 1 peça épica',
  peca_da: { Capacete: 'Vida', Armadura: 'Menos dano sofrido', Botas: 'Velocidade', Amuleto: 'Chance de crítico' },
  vida: 'Vida', no_nivel: 'no nível %', da_arma: 'só o da arma', rec_skill: 'Recarga da skill', rec_esquiva: 'Recarga da esquiva', favoritas: 'Armas favoritas',
  camada: 'Camada %', aberta: 'aberta desde o começo', abre: 'abre com % pontos gastos', ativa: 'Ativa', passiva: 'Passiva', recarga: 'recarga de % s', gratis: 'nível 1 de graça', skill_de: 'Skill: %',
  dano_de: '% do dano da arma', por_acerto: ' por acerto', salto: ', 8% a menos a cada salto', dobra: ', ou @ com menos de 40% da vida', dura: ', por % s',
  el: {
    Fogo: ['10% mais dano. A skill queima: 30% do seu dano por segundo, por 3 s.', 'Na mão: bate mais forte.'], Terra: ['15% mais dano. A skill fratura: o alvo sofre 25% mais de tudo por 3 s.', 'Na mão: um pouco mais lenta e pesada.'],
    Vento: ['A skill empurra o inimigo para longe.', 'Na mão: golpes 9% mais rápidos e passo 2% mais leve.'], Gelo: ['A skill congela por 1,5 s. Em chefes, por um quarto disso.', 'Na mão: alcança 10% mais longe.'],
    Agua: ['A skill molha por 5 s, e o próximo golpe de Raio dá 50% a mais.', 'Na mão: a skill volta 15% mais cedo.'], Raio: ['A skill deixa o inimigo 50% mais lento por 3 s.', 'Na mão: 5% a mais de crítico.']
  }
};
var tipo = function (nome, sub, abre, joga, dicas) { return { t: nome, s: sub, ficha: [], x: abre + '\n\n== Como joga ==\n' + joga + '\n\n' + dicas.map(function (d) { return '* ' + d; }).join('\n') + '\n\n== Lista ==\nO primeiro número do dano é o da arma comum de nível 1. O segundo é o da lendária de nível 50. Toque no nome de um conjunto para ver as outras peças dele.\n$ arma ' }; };
var P = {
armas: { t: 'Armas', s: 'Os 10 tipos, os 6 elementos e como o dano é calculado', ficha: [['Tipos', '10'], ['Elementos', '6'], ['Comuns', '60'], ['De conjunto', '12'], ['Cabem na partida', '2'], ['Nível máximo', '50, até 10 acima do herói']], x: `
As **armas** de Endless Chase são lembranças de lutas que ganharam corpo. Cada uma junta um tipo, que decide como ela bate, e um [[elementos|elemento]], que muda um detalhe e a skill. São 60 combinações comuns e mais 12 armas de [[conjuntos|conjunto]], e não há duas com a mesma skill.

== Tipos ==
O alcance e a velocidade mudam tanto o jeito de lutar quanto o dano. Toque em um tipo para ver as armas dele.
$ tipos

Números de uma arma comum de nível 1, sem contar o herói nem o elemento.

== Elementos == elementos
Os golpes comuns só batem. Quem aplica o efeito do elemento é a [[skills|skill da arma]], sempre que acerta.
$ elementos

== Reações == reacoes
Toda dupla de elementos diferentes faz uma **reação**, e são 15. Os golpes de uma arma marcam o inimigo, e um golpe da outra fecha a dupla: ele sai 30% mais forte e solta o efeito daquela reação. Por isso as duas armas se escolhem juntas. A página [[reacoes|Reações]] explica cada uma.

== Como o dano é calculado == dano
Tudo abaixo multiplica o dano do tipo:
* **Elemento:** Fogo dá 10% a mais e Terra, 15%.
* **Nível da arma:** 2% por nível acima do primeiro. No 50, quase o dobro. Só conta até o [[equipamentos#limite|limite do herói]].
* **Raridade:** 8% por passo. Uma lendária bate 24% mais que uma comum.
* **Nível do herói:** mais 2% por nível.
* **Herói:** [[guerreiro|Murdan]] bate 10% mais forte com tudo, e cada herói dá 15% a mais com as armas favoritas dele.
* **Arma de conjunto:** as da Fenda batem 10% menos, em troca de atributos. As relíquias não perdem nada.
* **Conjunto na mão do dono:** 15% a mais, tanto na arma do conjunto da Fenda quanto na relíquia.

Cada golpe varia entre 92% e 108% desse valor. Um crítico dá uma vez e meia. Para ver a conta com o seu equipamento, use o [[builds|criador de builds]].

== Como conseguir == conseguir
* **De início:** a mochila de um jogo novo já traz 10 armas, uma de cada tipo. Na primeira vez de cada herói, ele entra na Fenda com [[reacoes#comeco|duas que já reagem]].
* **As iniciais não mudam:** essas 10 têm um cadeado e ficam sempre no nível 1. Não sobem, não fundem e não são desmontadas, então nenhum herói fica sem arma. Para uma mais forte, suba outra igual que você achar. Quem começou antes da atualização 13 tem as suas sem essa regra.
* **Chefes:** todo chefe de Fenda deixa pelo menos uma, e do degrau 10 em diante são duas. O nível acompanha o do herói e o do degrau.
* **Fragmentos:** 3 do mesmo elemento e nível viram uma arma daquele nível. O tipo é sorteado, e ela vai para a mochila.
* **Fusão:** duas do mesmo tipo, elemento e conjunto viram uma. Fica o maior nível das duas, mais um, e a melhor raridade. Nenhuma fusão passa do [[equipamentos#limite|limite de nível]].
* **Materiais:** fragmentos do mesmo elemento também sobem o nível de uma arma, sem precisar de outra igual. Veja [[equipamentos#materiais|Subir com materiais]].
* **Relíquias:** 4 armas só caem de chefes do [[dificil|modo difícil]]. Veja [[conjuntos#reliquias|Conjuntos]].
* **Desmontar:** uma arma que sobra vira fragmentos do elemento e nível dela: 1, ou 2 se for épica ou lendária. Você sempre fica com pelo menos duas armas diferentes.

Cada herói guarda as próprias armas. Veja como isso funciona em [[equipamentos#uso|Equipamentos]].

== Escolher as armas == escolher
Cada herói entra na Fenda com 2 armas, nem mais nem menos. Escolha dois elementos diferentes: assim toda luta tem uma [[reacoes|reação]] à mão.
* **Trocar e bater:** um toque na outra arma troca e já ataca. O botão dela mostra a reação que ela faria no inimigo mais perto.
* **Estrela dourada:** a arma é favorita do herói e bate 15% mais com ele. Ela aparece na mochila e na tela da Fenda.
* **Seta verde:** a arma causa mais dano por segundo que a da mão. A seta conta só os golpes comuns, sem a skill.
* **Ordenar e filtrar:** a mochila ordena por nível, elemento, tipo ou pelas que combinam com o herói. O filtro mostra só alguns tipos ou elementos, as que combinam ou as sem uso.
* **Cadeado com “herói” e um número:** a arma passa do [[equipamentos#limite|limite]]. O número é o nível que o herói precisa ter para usá-la.

== Dicas ==
* A recarga da skill é uma só para todas as armas. Trocar de arma não a zera.
* O golpe de qualquer arma de perto apaga os tiros comuns dos inimigos ao alcance dela.
* Ficar longe de todos os inimigos por muito tempo faz o mais próximo mirar um tiro rápido em você.
` },
espada: tipo('Espada', 'Equilibrada em tudo', `
A **espada** é o meio-termo entre as armas de Endless Chase. Não tem o maior dano, nem o maior alcance, nem a maior velocidade, mas também não cobra nada por isso.`,
'Acerta todos os inimigos em volta a cada golpe e não muda o seu passo. É a arma mais fácil de encaixar em qualquer build.',
['É favorita de [[guerreiro|Murdan]] e de [[arcano|Cyfren]], e os dois conjuntos têm uma.', 'A de Gelo deixa três lâminas girando em volta de você, o que rende bem contra um chefe que não sai do lugar.', 'A Corte do Vazio junta o grupo em um ponto só. Combine com uma arma que acerte área.']),
lanca: tipo('Lança', 'A mais longa das armas de perto', `
A **lança** alcança mais longe que qualquer outra arma de perto: 3 metros, contra 1,8 da espada.`,
'Esse espaço a mais permite bater e sair antes do golpe do inimigo. Em troca, você anda 3% mais devagar.',
['A de Gelo chega a 3,3 metros, o maior alcance entre as armas de perto.', 'A de Raio atravessa a sala em linha reta. Espere os inimigos se alinharem.', 'A Lança do Bastião protege você por um instante antes de explodir, e ainda reduz o dano sofrido.']),
adaga: tipo('Adaga', 'Rápida e cheia de críticos', `
A **adaga** dá 4 golpes por segundo e tem 15% de chance de crítico, a maior de todas as armas.`,
'É curta, então pede coragem para ficar colado no inimigo. Compensa com um passo 4% mais leve e um crítico que cresce depressa quando a build ajuda.',
['Com [[arqueira|Zefira]], uma adaga de Raio já começa com 32% de crítico.', 'Precisa de 4 golpes para marcar um inimigo para a [[reacoes|reação]], mas dá 4 por segundo. Tudo que age a cada golpe, como o [[centelhas#toque|Toque elemental]], rende mais em uma arma rápida.', 'A Espinho de Geada é feita para terminar a luta: a skill dobra em quem está com pouca vida.']),
machado: tipo('Machado', 'Pesado, mas ainda ágil', `
O **machado** bate quase o dobro da espada em cada golpe e fica entre ela e o martelo em velocidade.`,
'É uma arma de golpes contados. Você anda 8% mais devagar, e errar custa caro.',
['A skill do machado de Raio não é um golpe: são 4 segundos atacando 60% mais rápido.', 'O de Vento gira quatro vezes enquanto você anda, bom para atravessar um grupo.', 'O de Gelo é o melhor para dar o último golpe em um chefe.']),
martelo: tipo('Martelo', 'O golpe mais forte e o mais lento', `
O **martelo** dá 56 de dano por golpe, o maior número entre os tipos, mas só bate uma vez a cada 1,2 segundo.`,
'Cada pancada deixa o alvo com metade da velocidade por um instante. Você também paga: anda 14% mais devagar, a maior perda entre as armas.',
['Por bater tão forte de uma vez, é ótimo com o [[centelhas#primeiro|Primeiro golpe]]. E uma pancada só já marca o inimigo para a [[reacoes|reação]].', 'O de Raio planta um para-raios que ataca sozinho enquanto você se afasta.', 'Velocidade de ataque, como a do [[conjuntos#arcano|Núcleo da Fenda]], encurta a espera entre as pancadas, que é o ponto fraco dele.']),
foice: tipo('Foice', 'Varre longe e devolve vida', `
A **foice** varre em volta com 2,3 metros de alcance. A cada 5 golpes que acertam, cura 1% da vida.`,
'Bate no mesmo ritmo da lança e não pesa no passo. A cura é pequena, mas não para, e isso conta em lutas longas.',
['É favorita de [[maga|Lumira]], que usa a skill com mais frequência que os outros.', 'A de Fogo mantém duas foices girando por 5 segundos.', 'A de Terra cura mais quanto mais inimigos acertar, até quatro.']),
manopla: tipo('Manopla', 'A mais rápida, colada no inimigo', `
A **manopla** dá mais de 5 socos por segundo. Tem o menor dano por golpe e o menor alcance de todas as armas.`,
'É para quem gosta de ficar em cima do inimigo. Em troca do risco, você anda 6% mais rápido, o melhor bônus de passo.',
['A skill dela multiplica mais que a de qualquer arma, porque o golpe comum é fraco. A de Fogo dá 8 socos no mesmo alvo.', 'É favorita de [[arcano|Cyfren]], que esquiva quase sem parar.', 'Como a adaga, aproveita bem tudo que age a cada golpe.']),
cajado: tipo('Cajado', 'Atira o próprio elemento', `
O **cajado** lança um projétil do elemento dele: bola de fogo, jato de água, espinho de gelo, pedra, rajada de vento ou relâmpago.`,
'Alcança 4,5 metros e bate quase tanto quanto a espada, mas cada tiro acerta um inimigo só. Para grupos, conte com a skill.',
['É o tipo com mais armas de conjunto: três.', 'O Tornado, do cajado de Vento, persegue os inimigos e é uma das skills que mais rendem contra um alvo só.', 'Com [[maga|Lumira]], o cajado de Água recarrega a skill em 3,2 segundos, a espera mais curta do jogo sem nenhum bônus.']),
arco: tipo('Arco', 'Seguro e de longe', `
O **arco** atira a 5,2 metros e tem 10% de crítico. Cada flecha acerta o primeiro inimigo no caminho.`,
'Há uma pequena puxada antes do tiro, então mire um pouco à frente de quem está correndo. De longe você tem tempo para ler os golpes, mas nada que você faz apaga os tiros inimigos.',
['Não fique parado no canto: quem se afasta demais de todos vira alvo de um tiro rápido.', 'O de Água solta 5 flechas que perseguem, boas quando não dá para mirar.', 'O Arco Sussurrante dá bônus no primeiro golpe. Espalhe as flechas antes de focar em um só.']),
besta: tipo('Besta', 'O tiro mais longo e mais pesado', `
A **besta** alcança 6 metros, mais que qualquer outra arma, e cada virote atravessa até 3 inimigos.`,
'Recarrega devagar, com um tiro a cada 1,25 segundo, e deixa você 6% mais lento. O segredo é alinhar os alvos.',
['A de Terra monta uma besta que atira sozinha por 6 segundos. Cada tiro é fraco, mas fratura o alvo, que passa a sofrer 25% mais de tudo.', 'A de Vento solta 6 virotes sem recarregar.', 'Assim como o arco, não apaga tiros. Leve uma arma de perto junto.']),
equipamentos: { t: 'Equipamentos', s: 'Capacete, armadura, botas e amuleto', ficha: [['Lugares', '4'], ['Raridades', '4'], ['Nível máximo', '50'], ['O herói usa', 'Até 10 níveis acima do dele'], ['Limite de defesa', '75%']], x: `
Os **equipamentos** são as quatro peças que o herói veste. Cada lugar cuida de uma coisa só, e o valor cresce com o nível e a raridade. Ficam com você entre as partidas, mesmo quando o herói cai, e cada herói tem as suas.

== Peças ==
$ pecas

As peças de [[conjuntos|conjunto]] comum e da Fenda têm um valor de 5% a 10% menor que esses e trazem atributos no lugar. As das relíquias trazem os atributos sem perder nada.

O dano que você deixa de sofrer soma com habilidades e [[centelhas|centelhas]], mas para em 75%. Um quarto de cada golpe sempre passa.

== Raridade == raridade
O degrau decide a chance de cada raridade, tanto nas peças quanto nas armas.
$ raridades

Nas peças comuns que caem na Fenda, o nome já mostra a raridade: couro ou pedra nas comuns, ferro, velozes ou cristal nas raras, e nomes como Coroa Arcana e Armadura do Guardião nas épicas e lendárias.

== Como conseguir == conseguir
* **Chefes:** deixam uma peça, duas do degrau 6 em diante e três do 12 em diante. No [[dificil|modo difícil]], podem soltar também uma [[conjuntos#reliquias|relíquia]].
* **Portal do elite:** quando a saída da sala mostra dois portais, o do elite soma uma peça ao prêmio.
* **Forja:** no acampamento, 3 pedras ou 3 cristais viram uma peça de nível 1 a 3. Uma essência com 2 pedras ou cristais vira uma de nível 5 a 7. O lugar é sorteado, e dois botões forjam de uma vez tudo o que o material permite.
* **Fusão:** duas peças do mesmo lugar, conjunto e raridade viram uma, com o maior nível das duas mais um. Veja [[equipamentos#fusao|Fusão]].
* **O [[fugitivo|Fugitivo]]:** alcançá-lo em uma corrida pode render uma peça.

Peças que sobram podem ser desmontadas na mochila. Uma comum vira 1 pedra, uma rara vira 1 cristal, uma épica vira 2 cristais e uma lendária vira 1 essência. A escolha automática de sobras nunca inclui [[conjuntos#reliquias|relíquias]]. Ela também guarda o item mais fraco quando um herói que você já usa ainda não alcança o mais forte.

== Limite de nível == limite
Cada herói usa armas e peças até **10 níveis acima do dele**. No nível 1, até o 11. No 25, até o 35. Do nível 40 em diante, usa qualquer uma.
! Marca no item | O que quer dizer
| Cadeado vermelho, “herói 35” | Ainda não dá para usar. O herói precisa chegar ao nível 35.
| Faixa dourada, “vale 40” | Já estava em uso antes de o limite existir. Continua no lugar, mas conta como nível 40.

* O item da faixa dourada volta a valer inteiro quando o herói alcança o nível dele. Se você tirar antes disso, só dá para pôr de volta quando ele chegar lá, e a tela da Fenda pede um segundo toque para confirmar.
* O nível do que cai é o do herói, mais 1 a cada 2 degraus. Nos 15 degraus de uma Fenda, tudo serve na hora. A partir do degrau 23 do [[dificil|modo difícil]], pode cair algo acima do limite: guarde até o herói chegar lá.
* Um herói novo nunca fica sem armas. Se as suas passam do limite dele, o jogo dá [[reacoes#comeco|a dupla inicial]] no nível 1.

== Fusão == fusao
A aba **Fundir** da mochila mostra os pares possíveis. Uma some, e a outra sobe 1 nível.
* **Até onde vai:** nenhuma fusão passa do limite do herói. Se o item também é usado por um herói de nível mais baixo, vale o limite dele.
* **Fundir tudo:** junta só o que está guardado. Não mexe no que algum herói usa.
* **Uma por vez:** para subir algo que está em uso, toque nele e use o botão **Fundir**.
* **Fusão parada:** o aviso aparece quando há um par, mas o resultado passaria do limite. Ele diz de qual herói é o limite.
* Um item que já chegou ao limite, ou ao nível 50, não atrapalha mais a fusão dos iguais menores.
* As [[armas#conseguir|armas iniciais]] de um jogo novo não fundem. Para a primeira fusão, ache duas iguais.

== Subir com materiais == materiais
Dá para subir o nível de qualquer arma ou peça gastando materiais, sem precisar de outra igual. Toque no item na mochila: a ficha mostra o custo do próximo nível e o nível mais alto que os seus materiais pagam.
* O [[equipamentos#limite|limite]] é o mesmo da fusão: até 10 níveis acima do herói, e no máximo 50.
* Só o nível muda. A raridade continua a mesma.
* Serve para itens em uso e também para [[conjuntos#reliquias|relíquias]].
* O jogo gasta primeiro os materiais que valem menos.

=== Armas ===
Gastam fragmentos do elemento delas. Cada fragmento vale o próprio nível: 2 de nível 10 pagam o mesmo que 1 de nível 20. A tabela mostra quantos fragmentos do nível da arma custa o próximo nível.
$ custo arma

=== Peças ===
Gastam pontos: pedra e cristal valem 1, e essência vale 3. Pode misturar. A tabela mostra quantos pontos custa o próximo nível.
$ custo peca

Desmontar rende bem menos do que subir custa, então guarde o que ainda pode servir a outro herói.

== Em uso e bloqueio == uso
Cada herói tem as próprias armas, 2 por vez, e 4 peças, e elas são as mesmas no acampamento e na Fenda.
* **Primeira vez:** um herói que você nunca usou começa sem peças, e recebe uma dupla de armas ao entrar na Fenda. Vista as peças na mochila antes de sair.
* **Trocar de herói:** toque no nome do herói no alto da mochila e escolha outro na lista.
* **Dividir:** o mesmo item pode servir a mais de um herói, porque só um joga por vez. Cada um só usa até o próprio [[equipamentos#limite|limite]], então uma peça forte espera os heróis de nível mais baixo.
* **Em uso:** o rosto no canto do item mostra quem está com ele. Enquanto alguém usa, ele não pode ser desmontado nem gasto em uma fusão.
* **Bloquear:** o botão **Bloquear**, na ficha do item, põe um cadeado nele. O efeito é o mesmo, até você tocar em **Liberar**. O cadeado das [[armas#conseguir|armas iniciais]] não sai.
* **Comparar:** na ficha de um item guardado, põe os números dele ao lado do que está em uso, com o melhor em verde. Nas armas, você escolhe com qual das duas comparar. Dá para trocar dali mesmo.
* **Tocar e segurar:** mostra o nome, o nível e a raridade do item, na mochila e na escolha de armas da Fenda.
` },
conjuntos: { t: 'Conjuntos', s: 'Peças e armas com atributos próprios, das comuns às relíquias', ficha: [['Quantidade', '14'], ['Peças em cada um', '4'], ['Efeito com as 4', 'Só o do próprio herói'], ['Mais raros', 'As 4 relíquias']], x: `
Os **conjuntos** são equipamentos que trazem atributos além do valor principal. Qualquer herói usa qualquer peça, e dá para misturar. Só um caso premia vestir as quatro: o conjunto da Fenda, no próprio herói, deixa a [[reacoes|reação]] dele mais forte e com um efeito a mais.

== Grupos == grupos
! Grupo | Onde cai | Valor principal
| Comuns do começo | Qualquer Fenda, degraus 1 a 6 | 5% menor
| Comuns do meio | Qualquer Fenda, degraus 5 a 11 | 5% menor
| Da Fenda | Só na Fenda daquele herói, em qualquer degrau | 10% menor
| Relíquias | Só chefes do modo difícil, na Fenda do dono | Igual

== Como funcionam == regras
* O valor principal de uma peça de conjunto comum ou da Fenda, como a vida do capacete ou o dano da arma, é um pouco menor que o de uma igual sem conjunto. A tabela mostra quanto.
* Em troca, ela traz um ou dois atributos, que crescem 1,2% por nível e 15% por passo de raridade.
* Os atributos de uma arma só valem enquanto ela está na mão. Os das peças valem sempre.
* A chance de um item ser do conjunto da Fenda é de 32% no degrau 1 e chega a 60% no 15. Das peças restantes, metade vem de um conjunto comum, até o degrau 11.
* Falta uma peça do conjunto da Fenda? No modo difícil dá para fazer uma [[dificil#encomenda|encomenda]] e escolher o lugar dela.

== Na mão do dono == dono
* Os conjuntos da Fenda e as relíquias têm um dono. Com ele, os atributos valem 35% mais, e a arma bate 15% mais.
* Com outro herói, um conjunto da Fenda rende 30% menos. As relíquias só ficam sem o bônus.
* Com as 4 peças do conjunto da Fenda, no dono, uma reação fica 50% mais forte e ganha um efeito. As armas não contam entre as 4, mas são elas que causam a reação: leve os dois elementos.

== Relíquias == reliquias
* Cada herói tem uma, com 4 peças e 1 arma de skill própria. São os itens com os atributos mais altos do jogo.
* Não têm efeito por vestir as quatro. Dá para usar uma peça, duas ou todas.
* Só caem no [[dificil|modo difícil]], na Fenda do dono: 10% de chance no primeiro chefe da subida, mais 5% a cada chefe seguido, até 30%.
* Vêm sempre épicas ou lendárias. O jogo entrega primeiro as que faltam, então repetida só aparece com o conjunto completo.
* Uma [[dificil#encomenda|encomenda]] tem 5% de chance de vir como relíquia, no lugar que você escolheu.

Nas listas abaixo, os dois números de cada atributo são o da peça comum de nível 1 e o da lendária de nível 50. Nos conjuntos que têm dono, já com ele.

== Poeira da Estrada == andarilho
Conjunto comum, dos degraus 1 a 6 de qualquer Fenda. Andar mais e chegar inteiro.
$ conjunto andarilho

== Ferro Batido == ferro
Conjunto comum, dos degraus 1 a 6 de qualquer Fenda. Simples, pesado e confiável.
$ conjunto ferro

== Primeira Faísca == faisca
Conjunto comum, dos degraus 1 a 6 de qualquer Fenda. Bater primeiro e bater mais.
$ conjunto faisca

== Trovoada Mansa == trovoada
Conjunto comum, dos degraus 5 a 11 de qualquer Fenda. Golpes rápidos, cheios de elemento.
$ conjunto trovoada

== Jardim de Coral == coral
Conjunto comum, dos degraus 5 a 11 de qualquer Fenda. Skills mais cedo e mais fortes.
$ conjunto coral

== Cinza e Aço == cinza
Conjunto comum, dos degraus 5 a 11 de qualquer Fenda. Para quem veio atrás do chefe.
$ conjunto cinza

== Baluarte Rubro == guerreiro
Conjunto de [[guerreiro|Murdan]], na [[clareira]]. Aguentar a pancada e devolver.
$ conjunto guerreiro

== Olho da Mata == arqueira
Conjunto de [[arqueira|Zefira]], na [[floresta]]. Crítico alto e o primeiro tiro.
$ conjunto arqueira

== Véu Astral == maga
Conjunto de [[maga|Lumira]], no [[astral]]. Habilidades fortes e o tempo todo.
$ conjunto maga

== Fenda Viva == arcano
Conjunto de [[arcano|Cyfren]], na [[arcana]]. Esquivar cortando, sem parar.
$ conjunto arcano

== Última Muralha == muralha
Relíquia de [[guerreiro|Murdan]]. Só cai dos chefes da [[clareira]], no modo difícil. Ninguém passa daqui, nem o chefe.
$ conjunto muralha

== Caça ao Luar == luar
Relíquia de [[arqueira|Zefira]]. Só cai dos chefes da [[floresta]], no modo difícil. Um tiro certeiro e sumir no escuro.
$ conjunto luar

== Constelação Partida == constelacao
Relíquia de [[maga|Lumira]]. Só cai dos chefes do [[astral]], no modo difícil. Uma skill puxa a outra.
$ conjunto constelacao

== Entre Dois Mundos == travessia
Relíquia de [[arcano|Cyfren]]. Só cai dos chefes da [[arcana]], no modo difícil. Cada queda deixa o próximo golpe pior.
$ conjunto travessia
` },
habilidades: { t: 'Habilidades dos heróis', s: 'A árvore de cada um, com 4 ativas e 4 passivas', ficha: [['Por herói', '4 ativas e 4 passivas'], ['Nível máximo', '5'], ['Pontos', '1 por nível do herói'], ['Ativas na partida', '2']], x: `
Cada herói tem uma árvore com oito **habilidades**. As ativas são golpes com botão próprio, além da [[skills|skill da arma]]. As passivas valem o tempo todo.

== Como funciona == regras
* Cada nível do herói dá 1 ponto. O primeiro nível da primeira ativa vem de graça.
* As camadas abrem com 3, 8 e 14 pontos gastos.
* Dá para levar 2 ativas para a Fenda. As passivas aprendidas valem todas.
* Os pontos são gastos na aba Habilidades da mochila ou na tela da Fenda.
* Dá para refazer a árvore quando quiser, sem custo.
* No nível 39 a árvore fica completa.

O dano das ativas parte do dano da arma na mão e não tem crítico. Nos números separados por barra, cada um é um nível da habilidade.

== Murdan == guerreiro
[[guerreiro|Murdan]] fica mais perigoso quanto mais apanha.
$ arvore guerreiro

== Zefira == arqueira
[[arqueira|Zefira]] vive de crítico e de distância.
$ arvore arqueira

== Lumira == maga
[[maga|Lumira]] tem as ativas mais fortes e sabe se proteger.
$ arvore maga

== Cyfren == arcano
[[arcano|Cyfren]] mexe com o espaço, o tempo e a própria esquiva.
$ arvore arcano
` },
skills: { t: 'Skills das armas', s: 'Uma para cada arma, 72 no total', ficha: [['Quantidade', '72'], ['Recarga', '3,8 a 6 s'], ['Aplica o elemento', 'Sempre']], x: `
A **skill** é o golpe especial da arma que está na mão. Cada arma tem a sua, e ela sempre aplica o efeito do [[armas#elementos|elemento]] quando acerta.

== Como funciona == regras
* A recarga depende do herói: 6 segundos com [[guerreiro|Murdan]] e [[arqueira|Zefira]], 5 com [[arcano|Cyfren]] e 3,8 com [[maga|Lumira]].
* Armas de Água recarregam 15% mais cedo.
* As skills que viram escudo, da Lança do Bastião, do Martelo de Água e da Manopla de Gelo, levam pelo menos 6 segundos para voltar.
* A espera é uma só para todas as armas.
* Usar sem ninguém por perto também gasta a recarga.

O dano aparece como parte do dano da arma. “6 × 86%” quer dizer seis acertos, cada um com 86% de um golpe comum. Quantos deles pegam depende de onde o inimigo está.

` + ['Espada', 'Lanca', 'Adaga', 'Machado', 'Martelo', 'Foice', 'Manopla', 'Cajado', 'Arco', 'Besta'].map(function (k) { return '== ' + WIKI.itens.pt.tipos[k] + ' == ' + k.toLowerCase() + '\n$ skills ' + k; }).join('\n\n') },
centelhas: { t: 'Centelhas', s: 'As 32 forças que a Fenda empresta durante a partida, e as 10 que nascem delas', ficha: [['Comuns', '32'], ['Especiais', '10'], ['Famílias', '4'], ['Por partida', 'Até 6'], ['Nível máximo', '5'], ['Por degrau', '2']], x: `
As **centelhas** são um presente da [[fendas|Fenda]] para quem passa por ela. Só valem naquela partida: quando o herói cai ou volta, elas ficam para trás.

== Como funcionam == regras
* Aparecem depois da primeira e da terceira sala de cada degrau. Você escolhe uma entre três, ou nenhuma.
* Cabem 6 diferentes. Depois disso só aparecem melhorias das que você já tem.
* Escolher de novo a mesma sobe o nível dela, até 5.
* Quem começa de um degrau mais alto escolhe antes de entrar as que teria ganho até ali.
* Brasa viva só aparece se você levar uma arma de Fogo. Reação em cadeia e Troca afiada só aparecem com duas armas que [[reacoes|reajam]].

== Unir duas == unir
Cada centelha é de uma família: Golpe, Magia, Corpo ou Ritmo. Quem alcança o [[fugitivo|Fugitivo]] em uma corrida pode unir duas, e nasce uma **especial**.
* As famílias das duas dizem qual especial nasce. As duas somem, e abre um lugar.
* A especial nasce 1 nível acima da melhor das duas. Do degrau 9 em diante, 2 níveis acima.
* Se você já tem aquela especial, ela sobe 2 níveis.
* Em vez de unir, dá para subir 1 nível de uma centelha ou guardar a união para usar depois, pela pausa.
* Uma especial sobe de nível nas escolhas seguintes, mas não aparece como nova nem entra em outra união.

Nas listas, os números separados por barra são os níveis de 1 a 5.

== Especiais == especiais
$ especiais

== Família Golpe == golpe
$ centelhas golpe

== Família Magia == magia
$ centelhas magia

== Família Corpo == corpo
$ centelhas corpo

== Família Ritmo == ritmo
$ centelhas ritmo
` },
versoes: { t: 'Novidades do jogo', s: 'O que entrou em cada versão, da mais nova para a mais antiga', ficha: [['Versão atual', '1.15'], ['Atualização pela internet', '13'], ['Esta wiki segue', '1.15, com a atualização 13']], x: `
Estas são as mudanças de **Endless Chase** que mexem com o que esta wiki explica. O jogo mostra a lista inteira no botão **Histórico**, perto da versão na tela inicial.

== Como o jogo se atualiza == atualizar
* Ao abrir, o jogo procura uma atualização e baixa só o que mudou. A tela inicial mostra o andamento.
* A novidade passa a valer quando você fecha o jogo e abre de novo.
* Sem internet, ele abre normalmente. Se uma atualização travar o jogo, ela é desfeita sozinha.
* O canto da tela inicial mostra a versão e o número da atualização instalada.

== 1.15, atualizações 12 e 13 == quinzetreze
* A subida normal agora acaba no degrau 15. A bolsa vai direto para a mochila, e o jogo pergunta se você quer [[subida#quinze|iniciar o modo difícil]] ou voltar.
* O Sem Fim do modo normal acabou. O recorde antigo fica guardado, e quem parou no meio de um recebe a bolsa inteira.
* Um dos [[objetivos|objetivos]] secretos era do Sem Fim e passou para o modo difícil. Quem já tinha cumprido continua com ele.
* Em jogos novos, as [[armas#conseguir|armas iniciais]] ficam sempre no nível 1 e não saem da mochila.

== 1.15, atualizações 10 e 11 == quinzeonze
* Armas e peças sobem de nível [[equipamentos#materiais|com materiais]], sem precisar de repetidas.
* [[dificil#encomenda|Encomenda]] no modo difícil: escolha a peça, pague com materiais e cumpra uma prova contra o seu costume.
* A barreira invisível em volta dos buracos caiu pela metade. De frente para uma beirada ou pedra, o herói escorrega para o lado em vez de travar.

== 1.15, atualizações 8 e 9 == quinzenove
* Cada herói usa armas e peças até 10 níveis acima do dele. Veja [[equipamentos#limite|Limite de nível]].
* **Fundir tudo** não mexe mais no que está em uso, e nenhuma [[equipamentos#fusao|fusão]] passa do limite do herói.
* Uma arma ou peça de nível 50 não trava mais a fusão das iguais menores.
* A mochila ganhou o botão **Comparar**. Tocar e segurar um item [[equipamentos#uso|mostra o nome dele]].

== 1.15, atualizações 6 e 7 == quinzesete
* O [[subida#auto|automático]] luta do seu jeito, com o que o jogo [[jogar#aprende|aprendeu]] de cada herói.
* No [[dificil#leem|modo difícil]], os inimigos leem o seu jeito de jogar e ficam mais espertos nos degraus 4, 8 e 13.
* O começo do modo difícil ficou médio e igual para os quatro heróis.
* A mochila ganhou uma lista para trocar de herói e a aba Habilidades. Na Fenda, as armas do herói aparecem primeiro.

== 1.15, atualização 5 == quinzecinco
* Tudo o que você acha na subida vai para a [[subida#bolsa|bolsa]] e fica em risco. Depois de cada chefe, dá para voltar com tudo ou continuar.
* Quem cai perde os materiais e metade da experiência da subida, e salva 1 em cada 5 itens.
* [[dificil|Modo difícil]] sem fim em cada Fenda, para quem venceu o degrau 15 dela. Os Ecos passaram a ser opções dele.
* [[conjuntos#reliquias|Relíquias]] mais fortes, que agora só caem no modo difícil.
* O jogo começou a [[jogar#aprende|aprender como você luta]].

== 1.15, atualizações 1 a 4 == quinzequatro
* A marca das [[reacoes#marca|reações]] agora enche com os golpes: 4 das armas rápidas, 2 das médias, 1 das pesadas. A skill enche na hora.
* O cajado alcança bem mais longe, e o arco e a besta, um pouco mais.
* O botão Histórico mostra tudo o que mudou desde a primeira versão.

== Versão 1.15 == quinze
* O progresso pode ser guardado no Google Drive. Veja [[jogar#guardar|Guardar o progresso]].
* O celular vibra nos momentos fortes da luta.

== 1.14, atualizações 11 a 14 == quatorzequatro
* 24 [[objetivos|objetivos]] com prêmio e o [[subida#desafio|desafio da subida]].
* Dá para [[centelhas#unir|unir centelhas]] ao alcançar o Fugitivo e ver [[subida#distancia|quantos metros faltam]] para chegar nele.
* Uma subida interrompida continua de onde parou. O jogo faz uma cópia do progresso todo dia.

== 1.14, atualização 10 == quatorzedez
* São 2 armas por partida, e toda dupla de elementos diferentes faz uma [[reacoes|reação]]: eram 4, agora são 15.
* Os [[conjuntos#dono|conjuntos das Fendas]] ficaram mais fortes com o dono e ganharam um efeito com as 4 peças.
* O golpe comum do cajado bate mais forte. Entraram o tutorial e o guia de reações.

== 1.14, atualizações 4 a 9 == quatorzenove
* Mira automática, e heróis com animações completas.
* Dá para mover e aumentar os [[jogar#controles|botões da tela]] e trocar os do controle e do teclado.
* A forja ganhou dois botões para forjar tudo de uma vez, e o automático parou de prender em pedras.

== 1.14, atualização 3 == atualizacaotres
* A Fenda passou a aceitar 2 ou 3 [[armas#escolher|armas]]. Antes eram sempre 3, e hoje são sempre 2.
* A torre da [[besta#terra|Besta de Terra]] dura 6 segundos, 1 a menos, e cada tiro tem metade da força. O golpe comum e a fratura não mudaram.

== 1.14, atualização 2 == atualizacaodois
As armas de [[conjuntos#reliquias|relíquia]] batem 15% mais na mão do dono, e as quatro foram acertadas:
* **[[martelo#fogomuralha|Marreta da Muralha]]:** no lugar do bônus contra chefes, dá mais vida. Os abalos vão mais longe.
* **[[besta#geloluar|Besta do Luar]]:** no lugar do bônus no primeiro golpe, bate mais em chefes. A skill tem metade da força.
* **[[foice#raioconstelacao|Foice da Constelação]]:** tem mais chance de skill dupla e ganhou alcance no lugar do bônus de habilidade. Caem 5 estrelas em vez de 7, bem maiores.
* **[[manopla#ventotravessia|Punho dos Dois Mundos]]:** ataca mais rápido, e a skill bate cerca do dobro, em uma área maior.

== 1.14, atualização 1 == atualizacaoum
* Um recado avisa quando uma atualização fica pronta durante o jogo.

== Versão 1.14 == quatorze
* O jogo passou a se atualizar pela internet.
* A mochila ganhou filtro de armas e a ordem por “Combina”.
* A estrela dourada marca as armas favoritas do herói. A seta verde agora compara o dano por segundo, e a ficha da arma mostra esse número.

== Versão 1.13 == treze
* Cada herói tem as próprias armas e peças, e quem nunca foi usado começa sem nada. Veja [[equipamentos#uso|Em uso e bloqueio]].
* Itens em uso ou bloqueados não são desmontados nem gastos em fusão.
* A arma criada com fragmentos vai para a mochila.

== Versão 1.12 == doze
* Dez [[conjuntos|conjuntos]] novos: quatro relíquias, uma por herói, e seis comuns.
* Os quatro conjuntos das Fendas tiveram os atributos ajustados.

== Versão 1.11 == onze
* Dá para [[equipamentos#conseguir|desmontar]] armas e peças e fundir peças iguais.
* O auto play troca de arma sozinho, pela reação, pelo tipo de inimigo e pela distância.
* O jogo ocupa a tela inteira em qualquer celular e gira para os dois lados.

== Versão 1.10 == dez
* O Arcano virou Portalista, e as bênçãos viraram [[centelhas|centelhas]].
* Cores novas para os heróis, os portais e as Fendas. Cinco chefes mudaram de nome.
` },
builds: { t: 'Criador de builds', s: 'Monte um herói e veja os números antes de entrar na Fenda', ficha: [], x: `
Escolha o herói, as armas, as peças, as habilidades e as centelhas. Os números mudam na hora e usam as mesmas contas do jogo.
$ builds

== O que entra na conta == conta
* Um item acima do [[equipamentos#limite|limite de nível]] do herói conta como o nível do limite, igual ao jogo. O criador avisa quando isso acontece.
* O **dano por segundo** considera um inimigo sozinho e parado, com você batendo sem parar e usando a skill sempre que ela volta. Em uma luta de verdade o número é menor, mas serve para comparar.
* Contra grupos, armas de perto acertam todo mundo em volta, e a besta acerta até três em linha. O dano por segundo não mostra isso.
* Nas skills que soltam vários tiros, a conta usa os que pegariam em alguém a uns 3 metros.
* A [[reacoes|reação]] das duas armas aparece em uma parte só dela, com o dano por segundo já somado. A conta fecha a dupla com a arma na mão, no inimigo parado, toda vez que ele aceita outra marca.
* Ficam de fora o dano das habilidades do herói e a queimadura, porque dependem de como você joga. As habilidades aparecem à parte.
* O efeito do conjunto inteiro entra no que vira dano. A defesa e a velocidade que ele dá por uns segundos não entram.
* Centelhas que só agem em certas horas, como Revide, Dança das lâminas e Coração de pedra, não mudam os números.
* A fratura das armas de Terra também não entra no total. O resultado mostra em outra linha quanto elas dão enquanto o inimigo está fraturado.
* **Dano da skill** é o total de um uso da skill da arma em um inimigo parado, com todos os acertos e a média dos críticos. Nas skills de Raio do machado e da manopla, que aceleram os golpes, esse ganho aparece no dano por segundo.
* **Dano suportado** é quanto dano os inimigos precisam causar para derrubar você, já contando a redução de dano.
` }
};
Object.assign(t.paginas, P);
['Espada', 'Lanca', 'Adaga', 'Machado', 'Martelo', 'Foice', 'Manopla', 'Cajado', 'Arco', 'Besta'].forEach(function (k) { t.paginas[k.toLowerCase()].x += k + '\n'; });
})();
