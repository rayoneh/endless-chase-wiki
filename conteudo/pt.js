// Textos em português do Brasil. Como escrever: veja LEIA-ME.md.
WIKI.textos.pt = {
ui: {
  nome: 'Português', wiki: 'Wiki do Endless Chase', menu: 'Menu', fechar: 'Fechar', idioma: 'Idioma',
  busca: 'Buscar na wiki', nada: 'Nenhuma página com essas palavras.', indice: 'Nesta página', ficha: 'Ficha',
  mostrar: 'Mostrar spoilers', degrau: 'Degrau %', toque: 'Contém spoiler. Toque para ler.',
  aviso: 'Esta página conta acontecimentos de depois da virada da história.',
  nomes: 'Em outros idiomas', veja: 'Continue lendo',
  naoexiste: 'Esta página ainda não existe.', voltar: 'Voltar para o início', pular: 'Pular para o texto',
  cats: { mundo: 'O mundo', historia: 'História', herois: 'Personagens', fendas: 'Fendas', wiki: 'A wiki' },
  virgula: ', '
},
inicio: {
  abre: 'Bem-vindo à wiki de Endless Chase, o roguelike de ação em que uma turma de heróis persegue, de Fenda em Fenda, alguém que sempre parece saber o próximo passo deles.',
  comeca: 'Por onde começar',
  portas: [
    ['vigilia', 'O mundo que se partiu em ilhas e só existe enquanto alguém se lembra dele.'],
    ['fugitivo', 'Capuz verde, cachecol mostarda e uma lanterna com a maior lasca do Coração.'],
    ['enredo', 'O que acontece no jogo, da abertura em diante. As partes finais ficam escondidas.']
  ],
  herois: 'Heróis', heroisT: 'Cada um acordou sozinho dentro de uma Fenda e seguiu a mesma luz até a fogueira.',
  fendas: 'Fendas', fendasT: 'Ilhas feitas de lembrança, soltas no escuro. As quatro primeiras têm a cara e a cor de quem acordou nelas.',
  sabia: 'Você sabia que…',
  fatos: [
    '…o nome [[vigilia|Vigília]] também é o turno de quem cuida do fogo à noite?',
    '…o [[floresta|Morcego Ancião]] ouviu o Coração quebrar antes de todo mundo?',
    '…em volta da [[acampamento|fogueira]] sempre sobra um tronco vazio?',
    '…o Golem Arcano foi montado por [[arcano|Cyfren]], que não lembra como se desliga?'
  ],
  arsenal: 'Armas e builds', arsenalT: 'Números tirados direto do jogo, na versão %.',
  arsenalP: [
    ['armas', '10 tipos, 6 elementos e uma skill diferente para cada uma das 72 armas.'],
    ['habilidades', 'A árvore de cada herói, com os valores de todos os níveis.'],
    ['builds', 'Monte um herói, compare com outro e descubra o que mais aumenta o dano.']
  ]
},
paginas: {
vigilia: { t: 'Vigília', s: 'O mundo de Endless Chase',
ficha: [['Tipo', 'Mundo'], ['Situação', 'Partido em ilhas'], ['Origem', 'As batidas do [[coracao|Coração]]'], ['Lugar seguro', '[[acampamento|A fogueira]]'], ['Regiões conhecidas', '[[clareira]], [[floresta]], [[arcana]] e [[astral]]']],
x: `
**Vigília** é o mundo onde se passa Endless Chase. Foi criado pelas batidas do [[coracao|Coração]], um cristal vivo que guardava a memória de tudo, e se partiu em ilhas na [[historia#quebra|Noite da Quebra]]. As ilhas que sobraram são chamadas de [[fendas|Fendas]].

== Nome ==
Vigília quer dizer ficar acordado. É também o nome do turno de quem cuida do fogo durante a noite, e as duas ideias combinam com um mundo que só existe enquanto alguém se lembra dele.

== Antes da Quebra ==
Vigília já foi um mundo inteiro, de espada, magia e máquinas antigas, dividido em muitos reinos. A cada batida o Coração se lembrava de mais alguma coisa, e o que ele lembrava virava real: chão, mar, bichos, cidades, gente.

Nenhum desses reinos tem nome conhecido hoje. O que se sabe deles vem de pedaços, como o campo de treino da [[clareira]] ou as máquinas da [[arcana]].

{{spoiler O que veio antes da Quebra
Com o tempo o mundo cresceu demais para um coração só, e as batidas foram ficando lentas. Primeiro sumiram as trilhas que ninguém usava, depois vilas inteiras. Ninguém deu falta, porque ninguém se lembrava delas. A causa era o [[fim|Fim]], que ganhava um passo entre uma batida e outra.
}}

== Depois da Quebra ==
Sem a batida, o mundo não conseguiu ficar inteiro. O que ninguém segurava caiu no escuro. O que tinha uma lembrança forte por perto se agarrou às lascas do Coração e ficou flutuando.

Hoje dá para ir de uma ilha a outra pelos portais. O único lugar que não muda é o [[acampamento]], e é de lá que os heróis saem atrás do [[fugitivo|Fugitivo]].

== Curiosidades ==
* Como Vigília teve muitos reinos e épocas, um herói pode vir de qualquer lugar dela. Basta que alguém se lembre dessa pessoa.
* O céu das Fendas mostra outras ilhas ao longe. Não se sabe quantas existem.
` },
coracao: { t: 'Coração', s: 'O cristal vivo que guardava a memória do mundo',
ficha: [['Tipo', 'Cristal vivo'], ['Situação', 'Quebrado'], ['Função', 'Lembrar de tudo o que existe'], ['Maior lasca', 'Com o [[fugitivo|Fugitivo]]'], ['Outros pedaços', 'Com os [[moradores|chefes]] e espalhados pelas [[fendas|Fendas]]']],
x: `
O **Coração** é o cristal vivo que ficava no centro de [[vigilia|Vigília]]. Ele guardava a memória do mundo, e cada batida mantinha tudo existindo. Quebrou na [[historia#quebra|Noite da Quebra]], e desde então seus pedaços são o que os heróis procuram.

> No centro de Vigília batia o Coração. O que ele lembrava, existia. | Abertura do jogo

== História ==
Antes do Coração não havia nada para lembrar, e portanto nada para esquecer. Então o cristal bateu uma vez, lembrou de si mesmo e se tornou a primeira coisa a existir. Esse momento é chamado de Primeira Batida.

Ele quebrou em uma única noite, e o barulho foi ouvido no mundo inteiro. Quem quebrou, e por quê, continua sendo um [[misterios|mistério]].

== Pedaços ==
! Pedaço | Onde está | Para que serve
| **Maior lasca** | Na lanterna do Fugitivo | Ilumina o caminho dele e abre as passagens entre as Fendas
| **Lascas** | Com o Fugitivo e com os chefes | Cada uma guarda uma batida. Quebrar uma faz a Fenda voltar ao começo
| **Fragmentos** | Espalhados pelas Fendas | Três iguais formam uma arma

Os fragmentos nunca acabam porque uma lasca quebrada não some. Ela se desfaz em migalhas, que caem pela Fenda e podem ser recolhidas de novo.

== Relação com os elementos ==
O Coração não guardava só fatos. Guardava também o sentimento que vinha junto, e cada um dos [[elementos|seis elementos]] é um tipo de lembrança.

{{spoiler O Coração e o Fim
Na Primeira Batida nasceu também a sombra do cristal, o [[fim|Fim]]. Se dá para lembrar, dá para esquecer, e um não existe sem o outro. É por isso que juntar o Coração não resolveria o problema: inteiro, ele ficaria parado em um lugar só, e o Fim já conhece o caminho.
}}

== Curiosidades ==
* Uma lembrança sozinha é fraca. É a explicação do mundo para precisar de três fragmentos em cada arma.
` },
fendas: { t: 'Fendas', s: 'As ilhas de lembrança que sobraram do mundo',
ficha: [['Tipo', 'Lugar'], ['Origem', 'Lascas do [[coracao|Coração]]'], ['Conhecidas', '4'], ['Quem vive nelas', '[[moradores|Monstros e chefes]]']],
x: `
As **Fendas** são ilhas feitas de lembrança, soltas no escuro desde que [[vigilia|Vigília]] se partiu. Cada uma tem a cara de alguém que é lembrado ali. É dentro delas que se passa a perseguição ao [[fugitivo|Fugitivo]].

== Fendas conhecidas ==
! Fenda | Herói | Cor | Elementos
| [[clareira]] | [[guerreiro]] | Vermelho | Fogo e Terra
| [[floresta]] | [[arqueira]] | Verde | Vento e Gelo
| [[arcana]] | [[arcano]] | Laranja | Água e Raio
| [[astral]] | [[maga]] | Rosa | Fogo e Água

A cor de cada Fenda é a do herói de quem ela nasceu. É também a cor do portal que leva até ela, no [[acampamento]].

== Origem ==
Uma Fenda nasce quando uma lasca do Coração encontra uma lembrança forte. A lasca dá a batida, a lembrança dá a forma.

As quatro primeiras surgiram na [[historia#quebra|Noite da Quebra]], quando lascas caíram perto dos quatro heróis. As outras nascem quando a lanterna do Fugitivo deixa cair uma lembrança pelo caminho.

== Voltas ==
Quando uma lasca se quebra dentro de uma Fenda, tudo volta ao começo, menos o que está na mão de quem passa por lá. É assim que armas, peças e memórias sobrevivem.

A volta não apaga a anterior. Uma se empilha sobre a outra, e subir os degraus é atravessar essas camadas. São quinze degraus. Do 1 ao 5 a lembrança é a de agora, e o lugar está inteiro. Do 6 ao 10 ele aparece em ruínas. Do 11 ao 15 a lembrança é tão antiga que as casas quase somem, e o chão muda de cor.

> A Fenda voltou ao começo. Você, não. | Ao cair em uma Fenda

== Salas == salas
Cada degrau tem três salas e um chefe, e os caminhos mudam a cada visita. Nem toda sala é uma luta comum.

! Sala | O que acontece
| **Luta** | Os inimigos chegam em ondas, e vencer todos abre a porta
| **Explore o lugar** | Vários cantos ligados por caminhos, cada um com a sua luta
| **Quebre as lascas** | Três lascas vivas chamam ajuda até serem quebradas
| **Resista!** | É preciso aguentar até o tempo acabar
| **Caçada** | Algo grande aparece depois dos primeiros inimigos
| **Um lugar calmo** | Não há inimigos. Dá para beber da fonte ou abrir o baú, mas só um dos dois
| **Corrida** | De vez em quando, o [[fugitivo|Fugitivo]] aparece e foge de quem tenta alcançá-lo

No fim de cada degrau dá para voltar ou seguir em frente. A página [[subida|A subida]] explica o que fica em risco, e o [[dificil|modo difícil]] espera quem chega ao alto.

== Curiosidades ==
* Os portais são rasgos que a lanterna do Fugitivo deixa abertos. Eles só firmam quando as lembranças em volta se acalmam, o que explica a porta abrir depois da luta.
* As centelhas são um presente da própria Fenda a quem passa por ela. Como pertencem ao lugar, ficam para trás na saída.
` },
acampamento: { t: 'Acampamento', s: 'A fogueira, o único lugar que não muda',
ficha: [['Tipo', 'Lugar seguro'], ['Também chamado de', 'A fogueira'], ['Quem vive ali', 'Os heróis'], ['Quem acendeu', 'Não se sabe']],
x: `
O **Acampamento** é o ponto de encontro dos heróis de Endless Chase, em volta de uma fogueira que já estava acesa quando o primeiro deles chegou. É o único lugar de [[vigilia|Vigília]] que não volta ao começo e não muda.

== História ==
Depois da [[historia#quebra|Noite da Quebra]], cada herói acordou sozinho em uma [[fendas|Fenda]], sem se lembrar da noite anterior. Todos viram a mesma luz ao longe e andaram até ela. Era a fogueira.

> A fogueira já estava acesa quando chegamos. Quem acendeu? | [[maga|Lumira]]

== O tronco vazio ==
Os heróis se sentam em troncos em volta do fogo, e sempre há um a mais. Quando alguém novo chega e ocupa o lugar vago, outro tronco vazio aparece.

> Um tronco a mais em volta do fogo. Sempre tem um. | Acampamento

{{spoiler Por que a fogueira é segura
O [[fim|Fim]] segue a maior lasca do [[coracao|Coração]]. Enquanto alguém corre com ela para longe, quem está perto do fogo pode descansar. O [[fugitivo|Fugitivo]] sabe onde a fogueira fica, e depois do [[enredo#trato|trato]] passa a se sentar ali entre uma corrida e outra.

> Só cinco minutos. Depois eu volto a correr. | Fugitivo, no tronco vazio
}}
` },
elementos: { t: 'Elementos', s: 'Os seis tipos de lembrança do Coração',
ficha: [['Quantidade', '6'], ['Origem', 'As lembranças do [[coracao|Coração]]']],
x: `
Os **elementos** são seis tipos de lembrança que o [[coracao|Coração]] guardava. Ele lembrava com sentimento, e cada sentimento ganhou uma forma. Nas armas, o elemento mostra o que a pessoa sentia na luta que ficou gravada ali.

== Lista ==
! Elemento | O que guarda | Onde aparece
| **Fogo** | Coragem | [[clareira]] e [[astral]]
| **Terra** | Lar | [[clareira]]
| **Vento** | Liberdade | [[floresta]]
| **Gelo** | Medo | [[floresta]]
| **Água** | Saudade | [[arcana]] e [[astral]]
| **Raio** | Ideia | [[arcana]]

== Encontros ==
Quando duas lembranças se encontram, elas reagem. O Fogo derrete o Gelo porque a coragem desfaz o medo. Com o Vento ele explode, porque coragem e liberdade juntas não cabem em lugar nenhum.

Na luta, toda dupla de elementos diferentes faz uma reação, e são 15. Veja [[reacoes|Reações]].

== Na luta == luta
O elemento da [[armas|arma]] muda um detalhe nela e o efeito da skill.
$ elementos

== Curiosidades ==
* Os elementos de uma Fenda falam da lembrança que a criou. A de [[arqueira|Zefira]], por exemplo, junta liberdade e medo.
` },
leis: { t: 'As sete leis', s: 'As regras que valem em toda Vigília', spoiler: 1,
ficha: [['Valem em', 'Toda [[vigilia|Vigília]]'], ['Quantidade', '7']],
x: `
As **sete leis** são as regras que explicam como [[vigilia|Vigília]] funciona depois da Quebra. Quase tudo que acontece em uma Fenda, da queda de um herói à volta de um chefe, segue uma delas.

== Lista ==
# **O que é lembrado existe.** Fendas, monstros e armas são lembranças que ganharam corpo.
# **O que para, some.** O [[coracao|Coração]] movia o mundo ao bater. Sem ele, cada um precisa se mover sozinho.
# **O [[fim|Fim]] segue a maior lasca.** Ele é a sombra do Coração, e a sombra acompanha o maior pedaço.
# **Lasca quebrada faz a Fenda voltar.** Cada lasca guarda uma batida. Quebrar solta essa batida de novo.
# **O que está na mão fica.** Segurar é o jeito mais simples de não esquecer.
# **Cada volta embaralha o antes e o depois.** A batida solta não sabe em que hora está. Por isso as memórias não têm data.
# **Lasca com lembrança forte vira Fenda.** É como surgem as [[fendas|Fendas]] novas e os heróis que acordam nelas.

== Origem ==
Parte das leis aparece na boca dos próprios personagens. A quarta e a sexta vêm de uma conversa entre [[arcano|Cyfren]] e o [[fugitivo|Fugitivo]], na memória “O preço”:

> “Quebrar uma lasca faz a Fenda voltar, mas embaralha o antes e o depois.” “Como você sabe?” “Você me contou.” | Memória “O preço”

A quinta é dita pelo Fugitivo quando ele é alcançado:

> Você me pegou. Segura firme: o que está na mão, fica. | Fugitivo
` },
historia: { t: 'Linha do tempo', s: 'Da Primeira Batida até hoje', spoiler: 1,
ficha: [['Começo', 'Primeira Batida'], ['Divisor', 'Noite da Quebra'], ['Datas exatas', 'Nenhuma']],
x: `
Esta é a **linha do tempo** de [[vigilia|Vigília]], do nascimento do [[coracao|Coração]] ao ponto em que o jogo está. Não há datas: ninguém contou os anos antes da Quebra, e depois dela o tempo deixou de andar em linha reta.

== A Primeira Batida ==
Um cristal bate uma única vez e se lembra de si mesmo. É a primeira coisa a existir. Na mesma hora nasce a sombra dele, o [[fim|Fim]].

== O mundo inteiro ==
A cada batida o Coração lembra de mais coisas, e elas se tornam reais. Surgem os reinos, as estradas e as pessoas. O Fim leva o que já passou: a dor velha, a casa vazia, a folha caída. Os dois ficam em equilíbrio por muito tempo.

== O cansaço ==
O mundo cresce demais e nada é deixado para trás. As batidas ficam lentas. Trilhas esquecidas somem primeiro, e depois vilas inteiras.

== A Noite da Quebra == quebra
O Coração quebra em uma noite só. O que se sabe dela:
* O barulho foi ouvido em todo o mundo. O [[floresta|Morcego Ancião]] ouviu primeiro.
* Alguém de capuz foi visto correndo com a maior lasca.
* Os quatro primeiros heróis estavam perto do Coração, e nenhum se lembra disso.

O mundo se parte em ilhas, as [[fendas|Fendas]]. Quem quebrou o Coração [[misterios|não se sabe]].

== O despertar ==
[[guerreiro|Murdan]], [[arqueira|Zefira]], [[maga|Lumira]] e [[arcano|Cyfren]] acordam, cada um em uma Fenda, e seguem a luz da [[acampamento|fogueira]].

== A perseguição ==
Os heróis saem atrás do [[fugitivo|Fugitivo]]. A cada captura ele quebra uma lasca, a Fenda volta ao começo e uma memória fica para trás. É aqui que o jogo começa. O resto está em [[enredo|Enredo]].

== Fora da ordem ==
As memórias deixadas pelo Fugitivo não têm data e podem ser de antes ou de depois. A mais discutida é “O plano”, em que Cyfren diz que alguém precisa pegar o Coração e correr. Ela não pode ser colocada em nenhum ponto desta linha.
` },
enredo: { t: 'Enredo', s: 'O que acontece no jogo, da abertura em diante',
ficha: [['Protagonistas', '[[guerreiro]], [[arqueira]], [[maga]] e [[arcano]]'], ['Perseguido', '[[fugitivo|O Fugitivo]]'], ['Começa em', '[[acampamento]]']],
x: `
Esta página resume o **enredo** de Endless Chase. As duas primeiras partes contam só o que se vê no começo do jogo. As seguintes ficam escondidas até você tocar nelas.

== Abertura ==
Uma noite, o [[coracao|Coração]] de [[vigilia|Vigília]] quebrou, e alguém foi visto fugindo com ele. Os heróis se encontram em volta de uma [[acampamento|fogueira]] sabendo só isso, e saem atrás do [[fugitivo|Fugitivo]] para trazer os pedaços de volta.

> Agora os heróis seguem o rastro. Quem alcançar o Fugitivo traz tudo de volta. | Abertura do jogo

== A perseguição ==
O Fugitivo atravessa as [[fendas|Fendas]] sempre uma sala à frente. Ele provoca, faz piada, deixa portais abertos e às vezes ajuda sem explicar o motivo. No alto de cada Fenda, sem mais portas para abrir, ele para e luta.

Quando perde, quebra uma lasca. A Fenda volta ao começo, ele escapa, e na mão de quem venceu fica uma memória. Em todas elas o Fugitivo aparece ao lado de um dos heróis, como quem conhece aquela pessoa há muito tempo.

== A virada == virada
{{spoiler A virada
Com memórias de quatro Fendas lado a lado na fogueira, os heróis percebem que o Fugitivo está em todas. Ele sabe do que cada um tem medo e o que cada um vai dizer antes de dizer.

> “Então ele era nosso amigo.” “Ou é um de nós. Um que ainda não chegou lá.” | Heróis, no acampamento

É aí que ele se explica:

> Eu não fujo de vocês. Eu fujo do que vem atrás de mim. Se eu parar, ele alcança todo mundo. | Fugitivo

O que vem atrás é o [[fim|Fim]]. O próprio nome, o Fugitivo não diz. Dali em diante ele para de provocar e passa a chamar os heróis para correr junto.
}}

== O trato == trato
{{spoiler O trato
Depois de mais algumas capturas, o Fugitivo não quebra a lasca. Ele se senta, com o maior pedaço do Coração na mão, e admite que já tentou de tudo. “Tudo, menos pedir ajuda”, alguém responde.

O trato é simples: um carrega a lasca e corre enquanto os outros descansam, e depois trocam. As lutas entre eles viram disputa de companheiros, para ver quem carrega naquele dia.

Quando perguntam quem ele é, ele olha para o tronco vazio:

> Pergunta de novo quando chegar todo mundo. | Fugitivo

A cena fecha com a frase que resume a história: enquanto alguém correr, não tem Fim.
}}

== Novas chegadas ==
De tempos em tempos a lanterna do Fugitivo deixa cair uma lembrança. Onde ela cai nasce uma Fenda, e lá dentro alguém acorda e segue a luz da fogueira. É assim que novos heróis entram na história.

> Lembrei de mais alguém. Vai lá conhecer. | Fugitivo
` },
fim: { t: 'Fim', s: 'A sombra do Coração', spoiler: 1,
ficha: [['Tipo', 'Força da natureza'], ['O que é', 'O esquecimento'], ['Origem', 'Primeira Batida'], ['Persegue', 'A maior lasca do [[coracao|Coração]]'], ['Pode ser vencido', 'Não']],
x: `
O **Fim** é o esquecimento de [[vigilia|Vigília]], nascido na Primeira Batida como a sombra do [[coracao|Coração]]. Não tem rosto, não fala e não odeia ninguém. É dele que o [[fugitivo|Fugitivo]] corre.

== Natureza ==
O Fim apaga o que fica parado. Durante a maior parte da história isso não era um mal: ele levava o que já tinha passado e abria espaço para coisas novas, enquanto a batida do Coração o mantinha do lado de fora.

Depois da [[historia#quebra|Noite da Quebra]], nada mais o segura. Como toda sombra, ele acompanha o que a projeta, e vai atrás do maior pedaço que sobrou.

== Por que não pode ser vencido ==
Acabar com o Fim seria acabar também com o Coração, porque um não existe sem o outro. Dá para correr dele, e foi isso que o Fugitivo escolheu fazer. Também foi por isso que os heróis aceitaram o [[enredo#trato|trato]] de correr em revezamento.

== Aparições ==
Em alguns momentos a perseguição se inverte e é o Fim que vem atrás do jogador, como uma parede de escuro. O Fugitivo só tem tempo de gritar:

> NÃO OLHA! CORRE! | Fugitivo

Quem é alcançado não some. O Fugitivo puxa a pessoa de volta no último instante.

Ele também está em três memórias: “O portão”, com [[guerreiro|Murdan]], “A última árvore”, ligada a [[arqueira|Zefira]], e “As estrelas”, com [[maga|Lumira]].

> Ele come o que fica parado. | Lumira, na memória “As estrelas”
` },
misterios: { t: 'Mistérios em aberto', s: 'O que a história ainda não respondeu', spoiler: 1,
ficha: [['Perguntas', '3'], ['Respostas confirmadas', 'Nenhuma']],
x: `
Estes são os **mistérios em aberto** de Endless Chase: perguntas que a história levanta e ainda não responde. As explicações abaixo são leituras possíveis das pistas, e nenhuma está confirmada.

== Quem é o Fugitivo? ==
Há duas teorias em volta da fogueira, e os heróis se dividem entre elas.

! Pista | Se for um antigo amigo | Se for um deles, do futuro
| Os três riscos em uma mata de que [[arqueira|Zefira]] não se lembra | Aprendeu o sinal com ela, e essa lembrança se perdeu | É ela, marcando o próprio caminho
| As duas espadas de pau com o mesmo corte | Guardou uma cópia de lembrança | É a mesma espada, em dois tempos
| “Como você sabe?” “Você me contou.” | [[arcano|Cyfren]] contou antes de uma das voltas | Cyfren ainda vai descobrir
| “Eu já vi isto florido.” | Viu o jardim antes da Quebra | Viu o jardim depois
| Sempre um tronco e uma xícara a mais | É o lugar dele | É o lugar de quem ainda vai chegar

=== O placar da fogueira ===
| **Antigo amigo** | [[guerreiro]] e [[maga]]
| **Um deles, do futuro** | [[arqueira]] e [[arcano]]

O próprio Fugitivo não ajuda muito:

> Amigo ou futuro? Boa pergunta. Corre. | Fugitivo

== Quem quebrou o Coração? ==
São dois os suspeitos.
* **O Fugitivo.** Um Coração inteiro não se carrega, mas em pedaços dá para correr com ele. Pesa contra ele uma frase dita na [[arcana]]: “Não toca em nada. Eu toquei, e olha no que deu.”
* **Os quatro heróis, juntos.** Eles estavam lá naquela noite, e pode ter sido o único jeito de tirar o Coração do lugar a tempo. Nenhum deles se lembra.

== Quem acendeu a fogueira? ==
Ela já estava acesa quando o primeiro herói chegou. O Fugitivo sabe onde ela fica. Pode ter acendido para os amigos acharem o caminho, ou porque se lembra de ter seguido aquela luz.
` },
fugitivo: { t: 'Fugitivo', s: 'Quem corre com a maior lasca do Coração',
ficha: [['Nome', 'Desconhecido'], ['Papel', 'Perseguido, chefe no alto das Fendas'], ['Carrega', 'A maior lasca do [[coracao|Coração]]'], ['Roupa', 'Capa verde-petróleo e cachecol mostarda'], ['Primeira aparição', 'Abertura do jogo']],
x: `
O **Fugitivo** é a figura encapuzada que foi vista fugindo com o [[coracao|Coração]] na [[historia#quebra|Noite da Quebra]]. Os heróis o perseguem por todas as [[fendas|Fendas]] de Endless Chase, e no alto de cada uma ele é o adversário a ser vencido.

== Aparência ==
Usa uma capa curta verde-petróleo, com o capuz sempre levantado, e um cachecol mostarda que cobre metade do rosto. Leva na mão uma lanterna acesa pela maior lasca do Coração. A luz dela muda para a cor do herói que ele está enfrentando.

Ninguém viu o rosto dele. Nesta wiki, “ele” acompanha a palavra Fugitivo e não diz nada sobre quem está debaixo do capuz.

== Personalidade ==
É rápido, brincalhão e está cansado. Provoca os heróis o tempo todo, mas as provocações costumam ter um conselho dentro:

> Se eu fosse você, não ficava nesta sala. | Fugitivo, ao fim de uma sala

> Vem! Parado é que não dá. | Fugitivo, ao fim de uma sala

Também parece conhecer bem demais quem vem atrás dele. Chama [[guerreiro|Murdan]] de grandão, sabe por que lado [[arqueira|Zefira]] vai entrar e pergunta a [[maga|Lumira]] se o chapéu ainda atrapalha no vento.

== História ==
Depois da Quebra, o Fugitivo passou a correr de Fenda em Fenda sem parar. Quando é alcançado, quebra uma lasca para fazer a Fenda voltar ao começo e foge de novo. Nessa hora se solta uma memória, que fica com quem estiver mais perto.

> Desculpa. De novo. | Fugitivo, ao quebrar uma lasca

{{spoiler Por que ele corre
O Fugitivo não foge dos heróis. Foge do [[fim|Fim]], que segue a maior lasca, e a leva para longe de todos para que ele não chegue à [[acampamento|fogueira]]. Não explica antes porque parar para conversar é deixar o Fim chegar. Provoca porque quem está irritado corre, e quem corre não some.

Quando um herói cai em uma Fenda, é ele quem gasta uma lasca para trazer a pessoa de volta.

Depois do [[enredo#trato|trato]], passa a dividir a corrida com os outros e descansa no tronco vazio.
}}

{{spoiler Identidade
Os heróis têm dois palpites: um antigo amigo de quem ninguém se lembra ou um deles, vindo do futuro. As pistas estão reunidas em [[misterios|Mistérios em aberto]].

> Quem sou eu? Pergunta quando chegar todo mundo. | Fugitivo, no acampamento
}}

== Curiosidades ==
* Antes da primeira corrida ele avisa que tem três fôlegos. São três faíscas da lanterna.
* A chama da lanterna é magia de Lumira, que não se lembra de ter dado.
` },
guerreiro: { t: 'Murdan', s: 'O Guerreiro que não deixa ninguém para trás',
ficha: [['Classe', 'Guerreiro'], ['Papel', 'Herói jogável'], ['Fenda', '[[clareira]]'], ['Elo com o Fugitivo', 'Promessa'], ['Hábito', 'Fecha os olhos antes de bater'], ['Armas favoritas', 'Espada, lança, machado e martelo'], ['Elementos da Fenda', 'Fogo e Terra']],
x: `
**Murdan**, o Guerreiro, é um dos quatro primeiros heróis de Endless Chase. É quem aguenta mais pancada no grupo e quem bate mais forte. Acordou na [[clareira]], em meio ao que sobrou de um campo de treino.

> É um ladrão só. Quanto pode demorar? | Murdan, no começo da perseguição

== Aparência ==
Tem pele negra, olhos amarelos e cabelo escuro e espetado, preso por uma faixa vermelha. Usa um cachecol cor de vinho por cima de uma armadura clara, com botas de metal.

== Personalidade ==
Murdan é direto e protetor. Fecha os olhos toda vez que vai bater, mania que o [[fugitivo|Fugitivo]] conhece e nunca deixa passar.

> Ainda fecha os olhos quando bate? | Fugitivo

== História ==
Murdan sempre foi grande demais para a idade. Quando criança, quebrava portas, ferramentas e brinquedos sem querer, e cresceu com medo de machucar alguém. Vem daí o hábito de fechar os olhos antes de bater.

Até a [[historia#quebra|Noite da Quebra]], passou anos no campo de treino que hoje é a Clareira, tentando aprender a controlar a própria força. A única pessoa da família que ele cita é a mãe, que o chamava de “grandão”. O Fugitivo usa o mesmo apelido, e foi isso que fez Murdan desconfiar de que os dois já se conheciam.

> Ele me chamou de grandão. Só minha mãe me chamava assim. | Murdan, depois da primeira captura

{{spoiler Memórias com o Fugitivo
* **O treino.** Murdan fecha os olhos ao bater, e o Fugitivo ri: “Abre. Eu levei anos para aprender isso.”
* **A promessa.** “Se eu cair, você volta?” “Volto. Você não deixa ninguém para trás. Eu sei bem.”
* **O portão.** O [[fim|Fim]] empurra um portão, e dois pares de mãos seguram. Não dá para ver onde um acaba e o outro começa.
}}

{{spoiler O que ele acha do Fugitivo
Murdan acredita que ele é um antigo amigo.

> Para mim, é amigo. Ninguém luta com tanto cuidado à toa. | Murdan, depois da virada

Depois do [[enredo#trato|trato]], é um dos que carregam a lasca para o Fugitivo poder dormir.
}}

== Atributos == atributos
$ heroi guerreiro

Tudo o que as habilidades fazem está em [[habilidades#guerreiro|Habilidades dos heróis]].

== Curiosidades ==
* Na Clareira há duas espadas de treino com o mesmo corte torto no cabo. Só Murdan corta assim, e ele jura que fez uma só.
` },
arqueira: { t: 'Zefira', s: 'A Arqueira que segue qualquer rastro',
ficha: [['Classe', 'Arqueira'], ['Papel', 'Heroína jogável'], ['Fenda', '[[floresta]]'], ['Elo com o Fugitivo', 'Rastro'], ['Hábito', 'Marca três riscos por onde passa'], ['Armas favoritas', 'Arco, adaga e besta'], ['Elementos da Fenda', 'Vento e Gelo']],
x: `
**Zefira**, a Arqueira, faz parte do grupo dos quatro primeiros heróis de Endless Chase. É a mais rápida do grupo e a que mais acerta pontos fracos. Acordou na [[floresta]], uma mata que não reconhece, mas que está cheia de marcas suas.

> As pegadas dele param, como quem espera. | Zefira, no começo da perseguição

== Aparência ==
Tem pele morena, olhos verdes e cabelo castanho cacheado, preso em dois coques, com uma folha enfiada em um deles. Veste túnica e capa verdes, com botas de couro.

== Personalidade ==
É observadora e paciente. Enquanto os outros perguntam para onde o [[fugitivo|Fugitivo]] foi, ela repara no jeito como ele pisa. Marca o caminho com três riscos, que querem dizer “por aqui”.

> Ele podia ter sumido. Escolheu deixar rastro. | Zefira, depois da primeira captura

== História ==
Antes da [[historia#quebra|Noite da Quebra]], Zefira levava cartas entre vilas aonde nenhuma estrada chegava. Marcava os caminhos seguros com três riscos, para ajudar quem viesse depois.

Não se sabe com quem aprendeu a rastrear. Os três riscos também aparecem em cortes antigos na Floresta Sombria, e ela não se lembra de ter passado por lá.

{{spoiler As últimas cartas
Com o tempo, Zefira passou a encontrar na bolsa cartas para vilas de que ninguém se lembrava, nem ela. Eram lugares que o [[fim|Fim]] já tinha levado.
}}

{{spoiler Memórias com o Fugitivo
* **O primeiro rastro.** Zefira segue pegadas por horas. No fim delas o Fugitivo espera com dois pães: “Eu sabia que você vinha pela esquerda.”
* **O sinal.** “Quem te ensinou os três riscos?” “Você.” “Eu nunca te vi.” “Eu sei.”
* **A última árvore.** Com o [[fim|Fim]] logo atrás, o Fugitivo para em cada árvore e deixa três riscos. Ele sabe quem vai procurar.
}}

{{spoiler O que ela acha do Fugitivo
Zefira acredita que ele é um deles, vindo do futuro.

> Ele pisa igual a mim. Igual mesmo. Amigo não chega a tanto. | Zefira, depois da virada

Depois do [[enredo#trato|trato]], é a vez dela de correr na frente e deixar o sinal para os outros.
}}

== Atributos == atributos
$ heroi arqueira

Tudo o que as habilidades fazem está em [[habilidades#arqueira|Habilidades dos heróis]].

== Curiosidades ==
* Uma flecha de Zefira foi encontrada limpa, encostada em uma raiz. A pena é de um pássaro que ela não conhece.
* O Fugitivo diz que ela sempre vai pela esquerda.
` },
maga: { t: 'Lumira', s: 'A Maga que nunca deixa a luz apagar',
ficha: [['Classe', 'Maga'], ['Papel', 'Heroína jogável'], ['Fenda', '[[astral]]'], ['Elo com o Fugitivo', 'Luz'], ['Hábito', 'Acende uma luz antes de dormir'], ['Armas favoritas', 'Cajado e foice'], ['Elementos da Fenda', 'Fogo e Água']],
x: `
**Lumira**, a Maga, faz parte do grupo dos quatro primeiros heróis de Endless Chase. É frágil, mas usa suas habilidades com mais frequência do que qualquer outro do grupo. Acordou no [[astral]], um jardim onde as flores só abrem perto da luz.

> A fogueira já estava acesa quando chegamos. Quem acendeu? | Lumira, no começo da perseguição

== Aparência ==
Tem pele clara, olhos rosados e cabelo prateado e comprido. Usa um vestido rosa com detalhes dourados e um chapéu pontudo grande demais para dias de vento, assunto que o [[fugitivo|Fugitivo]] faz questão de lembrar.

== Personalidade ==
É gentil e curiosa, e costuma fazer a pergunta que os outros deixaram passar. Acende uma luz toda noite antes de dormir.

== História ==
Lumira era acendedora de lamparinas. Toda noite percorria sua cidade de rua em rua, para que ninguém se perdesse no caminho de casa. Ela ainda se lembra de cada uma dessas ruas, mas não do nome da cidade. O hábito de acender uma luz antes de dormir vem dessa época.

A magia de Lumira é feita de luz, e foi por ela que surgiu a primeira ligação com o Fugitivo: a chama que arde na lanterna dele é dela. Lumira não se lembra de ter dado essa chama, e também não se lembra de ter aprendido a fazer uma assim.

> A luz da lanterna dele é minha. Como? | Lumira, depois da primeira captura

{{spoiler Memórias com o Fugitivo
* **O jardim.** Lumira planta luz e nada nasce. O Fugitivo rega mesmo assim: “Confia. Eu já vi isto florido.”
* **A chama.** “Esta luz só apaga se você parar”, diz Lumira. “Eu sei. Foi o que você me disse da outra vez.”
* **As estrelas.** As estrelas somem uma a uma. “Ele come o que fica parado”, diz Lumira, e o Fugitivo termina a frase junto com ela.
}}

{{spoiler O que ela acha do Fugitivo
Lumira acredita que ele é um antigo amigo.

> É amigo. Uma luz dessas a gente só dá a quem ama. | Lumira, depois da virada

Depois do [[enredo#trato|trato]], ela conta que o jardim começou a florir, como ele disse que ia.
}}

== Atributos == atributos
$ heroi maga

Tudo o que as habilidades fazem está em [[habilidades#maga|Habilidades dos heróis]].

== Curiosidades ==
* No Jardim Astral há um piquenique coberto de pó de estrela, com uma xícara para cada herói e uma sobrando.
` },
arcano: { t: 'Cyfren', s: 'O Portalista que faz as contas do impossível',
ficha: [['Classe', 'Portalista'], ['Papel', 'Herói jogável'], ['Fenda', '[[arcana]]'], ['Elo com o Fugitivo', 'Conta'], ['Hábito', 'Escreve contas em qualquer parede'], ['Armas favoritas', 'Cajado, espada e manopla'], ['Elementos da Fenda', 'Água e Raio']],
x: `
**Cyfren**, o Portalista, é um dos quatro primeiros heróis de Endless Chase. Estuda portais, luta esquivando quase sem parar e resolve no papel, ou na parede, o que os outros resolvem na força. Acordou na [[arcana]], entre anotações que pareciam ser dele.

> Minha conta não fecha. Sempre dá um a mais. | Cyfren, no começo da perseguição

== Aparência ==
Tem pele morena, olhos alaranjados e cabelo castanho com pontas cor de cobre, espetado para todos os lados. Usa uma armadura leve azul-marinho, uma bússola como monóculo e uma capa cor de cobre com contas escritas a giz.

== Personalidade ==
É metódico e distraído na mesma medida. Escreve contas em qualquer superfície e esquece onde deixou. O [[arcana#chefes|Golem Arcano]] é obra sua, e ele não lembra como se desliga.

== História ==
Cyfren calculava estradas e passagens entre os reinos de [[vigilia|Vigília]]. Desse trabalho, lembra melhor dos números do que dos lugares.

Já no [[acampamento]], foi Cyfren quem percebeu que as memórias do [[fugitivo|Fugitivo]] não têm data.

> A memória não tem data. Pode ser de antes. Ou de depois. | Cyfren, depois da primeira captura

Boa parte do que se sabe sobre as lascas e as voltas das Fendas vem das conversas entre os dois, em que cada um diz ter aprendido com o outro.

{{spoiler A conta das estradas
Um dia, antes da [[historia#quebra|Quebra]], Cyfren refez uma medida antiga e encontrou uma distância menor. Refez as outras, e todas tinham encolhido: o [[fim|Fim]] já estava comendo o mundo pelas beiradas. Os colegas acharam que era erro de conta. Desde então ele escreve os cálculos nas paredes, onde é mais difícil alguém apagar.
}}

{{spoiler Memórias com o Fugitivo
* **A primeira porta.** Cyfren abre um portal do tamanho de uma moeda. “Dá para passar”, diz o Fugitivo, sem nem olhar. “Não dá.” “Ainda.”
* **O preço.** “Quebrar uma lasca faz a Fenda voltar, mas embaralha o antes e o depois.” “Como você sabe?” “Você me contou.”
* **O plano.** “O [[fim|Fim]] segue o Coração. Alguém tem que pegar e correr.” O Fugitivo já está de mochila: “Você sempre demora nessa parte.”

Não se sabe se a conversa de “O plano” já aconteceu ou ainda vai acontecer.
}}

{{spoiler O que ele acha do Fugitivo
Cyfren acredita que ele é um deles, vindo do futuro.

> Ele sabe a conta que eu não terminei. Só um de nós saberia. | Cyfren, depois da virada

Depois do [[enredo#trato|trato]], perguntou ao Fugitivo de quando ele era. O Fugitivo riu e pediu lenha.
}}

== Atributos == atributos
$ heroi arcano

Tudo o que as habilidades fazem está em [[habilidades#arcano|Habilidades dos heróis]].

== Curiosidades ==
* Em uma parede cheia de contas de Cyfren, outra letra corrigiu um erro. É quase a letra dele.
* Há um recado assinado por ele que diz “Não abre esta porta hoje”. Cyfren não se lembra de ter escrito.
` },
clareira: { t: 'Clareira Fraturada', s: 'A vila-forte de Murdan',
ficha: [['Tipo', '[[fendas|Fenda]]'], ['Herói', '[[guerreiro]]'], ['Elementos', 'Fogo e Terra'], ['Lugar', 'Vila-forte com campo de treino'], ['Cor', 'Vermelha']],
x: `
A **Clareira Fraturada** é a [[fendas|Fenda]] nascida da lembrança de [[guerreiro|Murdan]]. É uma vila-forte com um campo de treino, cercada de árvores vermelhas, com o chão partido por rachaduras.

> O chão racha mais a cada volta. | [[fugitivo|Fugitivo]], na Clareira Fraturada

== Descrição ==
As casas têm telhado vermelho, e uma torre de pedra vigia o campo. Entre elas ficam bonecos de treino, suportes com espadas de pau, barris e fardos de feno. A saída é um portão de duas torres, com a grade erguida e a bandeira vermelha da vila.

== Camadas == camadas
Quanto mais alto o degrau, mais antiga e gasta é a lembrança.

@ camada_clareira_0 | Degraus 1 a 5: a vila inteira, com grama dourada e caminhos de terra
@ camada_clareira_1 | Degraus 6 a 10: telhados e muros desabados, e a grama mais alaranjada
@ camada_clareira_2 | Degraus 11 a 15: terra vermelha e pedra, com as casas quase sumindo

== Pistas ==
* **A espada de pau.** Duas espadas de treino com o mesmo corte torto no cabo. Só Murdan corta assim, e ele jura que fez uma só.
* **O lado de dentro.** Um portão que alguém segurou por dentro, sozinho. As marcas são do tamanho das mãos de Murdan.

== Chefes == chefes
+ chefe_cubo_rei | Cubo Rei | Engoliu um fragmento e se coroou
+ chefe_loba_das_colinas | Loba das Colinas | Uivou para o Coração, e só o eco respondeu
+ chefe_colosso_de_pedra | Colosso de Pedra | Era o muro do campo de treino
+ chefe_boneco_de_treino | Boneco de Treino | Apanhou anos sem reclamar. Agora reclama
+ chefe_senhor_da_clareira | Senhor da Clareira | Cuida do lugar e não gosta de visita
+ chefe_flor_faminta | Flor Faminta | Era o jardim da vila, até ninguém mais regar
+ chefe_serpente_de_areia | Serpente de Areia | A estrada da vila sumiu, e ela ficou no lugar
+ chefe_cavaleiro_sem_rei | Cavaleiro sem Rei | Guarda um trono que ninguém lembra onde fica
+ chefe_senhor_dos_cogumelos | Senhor dos Cogumelos | Cresceu nos telhados caídos e gostou da vista
+ chefe_tecela_de_barro | Tecelã de Barro | Remenda o chão que racha, com você em cima
+ chefe_vulcao_vivo | Vulcão Vivo | O chão se abriu embaixo dele
+ chefe_mascara_da_guerra | Máscara da Guerra | Alguém tirou a máscara e foi para casa
+ chefe_fenix_de_brasa | Fênix de Brasa | Já se apagou muitas vezes, e sempre esquece
+ chefe_tirano_rubro | Tirano Rubro | Quer o Coração inteiro só para ele
+ fugitivo_baixo_0 | [[fugitivo]] | Espera no alto e usa um golpe de cada um dos dois últimos chefes
` },
floresta: { t: 'Floresta Sombria', s: 'A mata marcada com três riscos',
ficha: [['Tipo', '[[fendas|Fenda]]'], ['Heroína', '[[arqueira]]'], ['Elementos', 'Vento e Gelo'], ['Lugar', 'Vila de madeira na mata'], ['Cor', 'Verde']],
x: `
A **Floresta Sombria** é a [[fendas|Fenda]] nascida da lembrança de [[arqueira|Zefira]]. É uma vila de madeira escondida em uma mata fechada de pinheiros, onde quase não entra luz.

> Fala baixo. Os morcegos também ouvem. | [[fugitivo|Fugitivo]], na Floresta Sombria

== Descrição ==
Há cabanas sobre estacas, casas dentro de troncos ocos e lampiões de luz verde. Corujas esculpidas servem de marco, e os alvos de palha ainda têm flechas cravadas. Na saída, duas árvores se curvam uma para a outra.

Os três riscos, sinal de Zefira para “por aqui”, aparecem nas casas, nos marcos e nas árvores.

== Camadas == camadas
Quanto mais alto o degrau, mais antiga e gasta é a lembrança.

@ camada_floresta_0 | Degraus 1 a 5: a vila inteira, com grama verde-escura e caminhos de terra
@ camada_floresta_1 | Degraus 6 a 10: cabanas desabadas e um verde mais frio
@ camada_floresta_2 | Degraus 11 a 15: pedra esverdeada nos caminhos, com as casas quase sumindo

== Pistas ==
* **Três riscos.** O sinal está em uma árvore, em um corte antigo. Zefira não se lembra desta mata.
* **A flecha devolvida.** Uma flecha dela, limpa, encostada em uma raiz. A pena é de um pássaro que ela não conhece.

== Chefes == chefes
+ chefe_morcego_anciao | Morcego Ancião | Ouviu o Coração quebrar antes de todos
+ chefe_golem_raiz | Golem Raiz | É a floresta se defendendo como pode
+ chefe_lobo_da_nevasca | Lobo da Nevasca | Zefira seguiu as pegadas dele uma vez. Só uma
+ chefe_rei_dos_esporos | Rei dos Esporos | Tudo o que cai na mata vira reino dele
+ chefe_senhor_das_sombras | Senhor das Sombras | Os três riscos avisavam. Eram três por um motivo
+ chefe_boca_da_mata | Boca da Mata | Viu o que vem atrás e gostou
+ chefe_aguia_do_vendaval | Águia do Vendaval | Emprestou uma pena para uma flecha e quer de volta
+ chefe_golem_glacial | Golem Glacial | Congelou na noite em que tudo quebrou
+ chefe_rainha_noturna | Rainha Noturna | Apagou a lua para caçar melhor
+ chefe_vigia_perdido | Vigia Perdido | Fez a ronda até a vila sumir, e continua fazendo
+ chefe_serpente_da_nevoa | Serpente da Névoa | Entra na névoa inteira, e sai só um pedaço
+ chefe_cacador_vazio | Caçador Vazio | Procura a presa há tanto tempo que esqueceu qual é
+ chefe_olho_sem_sono | Olho sem Sono | Alguém precisava vigiar a mata, e sobrou para ele
+ chefe_dragao_de_geada | Dragão de Geada | Dormia no fundo da mata até o barulho acordar
+ fugitivo_baixo_0 | [[fugitivo]] | Espera no alto e usa um golpe de cada um dos dois últimos chefes
` },
arcana: { t: 'Fenda Arcana', s: 'As paredes cheias de contas',
ficha: [['Tipo', '[[fendas|Fenda]]'], ['Herói', '[[arcano]]'], ['Elementos', 'Água e Raio'], ['Lugar', 'Biblioteca e observatório'], ['Cor', 'Laranja']],
x: `
A **Fenda Arcana** é a [[fendas|Fenda]] nascida da lembrança de [[arcano|Cyfren]]. É uma biblioteca a céu aberto, com um observatório ao lado. No lugar de folhas, as árvores têm cristais cor de cobre, e as paredes são cobertas de contas escritas à mão.

> Essa porta não existia ontem. | [[fugitivo|Fugitivo]], na Fenda Arcana

== Descrição ==
Uma luneta sai da cúpula de cobre do observatório, e estantes cercam um quadro cheio de contas. Pelo chão há pilhas de livros, globos, papéis soltos e lampiões de cristal. A saída é uma moldura de porta gigante, com runas acesas e nenhuma parede em volta.

Entre as quatro Fendas conhecidas, é a que mais mexe com portas e passagens. Algumas levam a lugares que já não existem.

== Camadas == camadas
Quanto mais alto o degrau, mais antiga e gasta é a lembrança.

@ camada_arcana_0 | Degraus 1 a 5: a biblioteca inteira, sobre grama azul-acinzentada
@ camada_arcana_1 | Degraus 6 a 10: cúpula e estantes desabadas, com caminhos de pedra
@ camada_arcana_2 | Degraus 11 a 15: pedra azul-acinzentada no lugar da grama, com os prédios quase sumindo

== Pistas ==
* **A outra letra.** Uma parede cheia de contas de Cyfren, em que outra letra corrigiu um erro. É quase a letra dele.
* **O recado.** “Não abre esta porta hoje”, com a assinatura de Cyfren. Ele não se lembra de ter escrito.

== Chefes == chefes
+ chefe_porteiro_das_lascas | Porteiro das Lascas | Guarda uma porta que já não existe
+ chefe_cubo_prisma | Cubo Prisma | Um fragmento que não quis ser levado
+ chefe_grimorio_faminto | Grimório Faminto | Cyfren parou na página 40. O livro, não
+ chefe_medusa_do_trovao | Medusa do Trovão | Veio olhar as luzes da torre e virou uma
+ chefe_relogio_quebrado | Relógio Quebrado | Está certo duas vezes por dia. Depende do dia
+ chefe_golem_arcano | Golem Arcano | Cyfren montou e não lembra como desliga
+ chefe_tecela_de_portais | Tecelã de Portais | Costura uma porta na outra, e nenhuma dá na rua
+ chefe_pupila_partida | Pupila Partida | Fica na ponta da luneta. Do outro lado
+ chefe_caranguejo_lapidado | Caranguejo Lapidado | Mora em uma ideia que alguém largou no meio
+ chefe_coro_rachado | Coro Rachado | Repete tudo o que já foi dito naquela sala
+ chefe_serpente_runica | Serpente Rúnica | Era uma conta comprida demais para a parede
+ chefe_sombra_da_fenda | Sombra da Fenda | É a sombra de alguém que passou correndo
+ chefe_dragao_do_paradoxo | Dragão do Paradoxo | Vai nascer ontem, e já está bravo
+ chefe_rei_da_fenda | Rei da Fenda | Toda Fenda sem dono arruma um rei
+ fugitivo_baixo_0 | [[fugitivo]] | Espera no alto e usa um golpe de cada um dos dois últimos chefes
` },
astral: { t: 'Jardim Astral', s: 'O jardim que espera florir',
ficha: [['Tipo', '[[fendas|Fenda]]'], ['Heroína', '[[maga]]'], ['Elementos', 'Fogo e Água'], ['Lugar', 'Casa de chá e estufa'], ['Cor', 'Rosa']],
x: `
O **Jardim Astral** é a [[fendas|Fenda]] nascida da lembrança de [[maga|Lumira]]. É um jardim de cerejeiras sob um céu estrelado, com uma casa de chá e uma estufa. As flores só abrem quando há luz por perto.

> Olha para cima. Só um segundo. Agora corre. | [[fugitivo|Fugitivo]], no Jardim Astral

== Descrição ==
A casa de chá tem telhado em forma de chapéu de maga, e a estufa guarda flores de luz. Em volta há canteiros, lanternas, um poço cheio de estrelas e uma mesa de piquenique posta. A saída é um arco coberto de flores.

Muita coisa ali caiu do céu, inclusive alguns dos chefes. Segundo o Fugitivo, as estrelas do Jardim estão diminuindo.

== Camadas == camadas
Quanto mais alto o degrau, mais antiga e gasta é a lembrança.

@ camada_astral_0 | Degraus 1 a 5: o jardim inteiro, com grama rosada e caminhos de terra
@ camada_astral_1 | Degraus 6 a 10: casa de chá e estufa quebradas, com caminhos de pedra
@ camada_astral_2 | Degraus 11 a 15: pedra arroxeada no lugar da grama, com o jardim quase sumindo

== Pistas ==
* **A chama da lanterna.** A chama que o Fugitivo carrega é magia de Lumira. Ela não se lembra de ter dado, nem de ter aprendido a fazer.
* **Uma xícara a mais.** Um piquenique coberto de pó de estrela, com uma xícara para cada herói. Sempre sobra uma.

== Chefes == chefes
+ chefe_lua_quebrada | Lua Quebrada | Caiu quando o Coração parou
+ chefe_raposa_da_aurora | Raposa da Aurora | Rouba xícaras do piquenique. Falta sempre uma
+ chefe_cogumelo_sonhador | Cogumelo Sonhador | Dorme em pé, e você está no sonho dele
+ chefe_cometa_errante | Cometa Errante | Procura o caminho de volta para o céu
+ chefe_medusa_celeste | Medusa Celeste | Flutua onde ficava uma estrela
+ chefe_flor_da_meia_noite | Flor da Meia-Noite | Lumira plantou luz, e nasceu isto
+ chefe_pavao_solar | Pavão Solar | Abre a cauda e fica de dia. Dura pouco
+ chefe_eclipse | Eclipse | Chega sempre um pouco antes do escuro
+ chefe_cristal_cantor | Cristal Cantor | Canta a mesma nota desde a Noite da Quebra
+ chefe_estrela_cadente | Estrela Cadente | Alguém fez um pedido errado
+ chefe_convidado_esquecido | Convidado Esquecido | Chegou para o chá, e ninguém lembra quem chamou
+ chefe_observador_astral | Observador Astral | Conta as estrelas toda noite, e o número só cai
+ chefe_livro_das_estrelas | Livro das Estrelas | Cada estrela que some vira uma página em branco
+ chefe_soberana_astral | Soberana Astral | Protege as últimas estrelas de todo mundo
+ fugitivo_baixo_0 | [[fugitivo]] | Espera no alto e usa um golpe de cada um dos dois últimos chefes
` },
moradores: { t: 'Monstros e chefes', s: 'Quem ficou vivendo nas Fendas',
ficha: [['Vivem em', '[[fendas|Fendas]]'], ['O que são', 'Lembranças que ganharam corpo'], ['Chefes conhecidos', '56, quatorze por Fenda, mais o [[fugitivo|Fugitivo]]']],
x: `
Os **monstros e chefes** são os moradores das [[fendas|Fendas]]. Todos nasceram de lembranças que ganharam corpo depois da [[historia#quebra|Noite da Quebra]].

== Monstros ==
São pedaços de lembrança sem dono. Atacam porque querem uma lasca do [[coracao|Coração]], que os impediria de sumir. Agem por medo, e não por maldade.

São doze famílias conhecidas. Algumas têm variações próprias de cada Fenda, como os cubos de cristal da [[clareira]] ou os morcegos lunares do [[astral]].

~ cubo_0 | Cubo | Vive na [[clareira]], na [[arcana]] e no [[astral]]
~ pedra_viva_0 | Pedra Viva | Vive na [[clareira]], na [[arcana]] e no [[astral]]
~ morcego_0 | Morcego | Vive na [[floresta]], na [[arcana]] e no [[astral]]
~ golem_0 | Golem | Vive na [[floresta]], na [[arcana]] e no [[astral]]
~ bicho_lobinho | Lobinho | Só na [[clareira]]. Dá botes rápidos, quase sem aviso
~ bicho_siri | Siri | Só na [[clareira]]. Fechado na casca, quase não se machuca
~ bicho_cogumelinho | Cogumelinho | Só na [[clareira]]. Deixa uma nuvem perigosa ao ser vencido
~ bicho_aranhinha | Aranhinha | Só na [[floresta]]. Cospe teias que prendem os pés
~ bicho_cobrinha | Cobrinha | Só na [[floresta]]. Cospe poças de veneno
~ bicho_fantasminha | Fantasminha | Vive na [[floresta]], na [[arcana]] e no [[astral]]. Ataca com sustos
~ bicho_olhinho | Olhinho | Vive na [[arcana]] e no [[astral]]. Para, mira e dispara um raio
~ bicho_agua_viva | Água-viva | Vive na [[arcana]] e no [[astral]]. Dá choque em quem chega perto

== Chefes ==
São moradores que conseguiram ficar com um pedaço do Coração. Para eles, soltar esse pedaço é desaparecer. Cada um guarda um degrau, e o último é do [[fugitivo|Fugitivo]]. A lista completa está na página de cada Fenda: [[clareira]], [[floresta]], [[arcana]] e [[astral]].

=== Por que eles voltam ===
Do degrau 16 em diante, no [[dificil|modo difícil]], os chefes voltam com um número no nome, como Cubo Rei II. São os mesmos moradores, em voltas mais antigas da Fenda, com a força das lascas que se quebraram ali. Já os que surgem no meio de outras lutas perderam o pedaço deles e vieram buscar.
` },
sobre: { t: 'Sobre esta wiki', s: 'De onde vêm as informações e como elas são escritas',
ficha: [['Idiomas', 'Português, inglês e chinês simplificado'], ['Assunto', 'Endless Chase']],
x: `
Esta é a wiki de **Endless Chase**. Ela cobre a história, com o mundo de [[vigilia|Vigília]], os personagens e as quatro primeiras [[fendas|Fendas]], e também as [[armas]], os [[equipamentos]], as [[habilidades|habilidades]] e um [[builds|criador de builds]].

== De onde vêm as informações ==
Tudo aqui sai dos textos do próprio jogo e da história escrita para ele. Falas entre aspas ou em destaque são as do jogo. Quando algo não foi explicado, a página diz isso.

As páginas das Fendas, das armas, das reações e das habilidades seguem a versão 1.15 com a atualização 13. As [[versoes|novidades do jogo]] mostram o que mudou em cada uma. Os números são lidos dos arquivos do jogo e podem mudar quando o equilíbrio mudar. As imagens das camadas são montagens feitas com a arte do jogo, e não capturas de tela.

== Spoilers ==
Trechos que contam acontecimentos de depois da virada ficam fechados até você tocar neles. Para abrir todos de uma vez, ligue “Mostrar spoilers” no menu. Páginas inteiras sobre esses acontecimentos têm um aviso no topo.

== Nomes em outros idiomas ==
O fim de cada página mostra o nome do assunto nos três idiomas. Os nomes dos heróis são os mesmos em português e inglês. No jogo, por enquanto, eles aparecem pela classe: Guerreiro, Arqueira, Maga e Portalista. Os nomes em inglês e chinês são os usados nesta wiki e podem mudar quando o jogo for traduzido.
` }
}
};
