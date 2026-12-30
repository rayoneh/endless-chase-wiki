// Reações, a subida, o modo difícil, os objetivos e o resto do jogo, em português. Os quadros ("$ nome") vêm de arsenal.js.
(function () {
Object.assign(WIKI.textos.pt.paginas, {
reacoes: { t: 'Reações', s: 'O que acontece quando dois elementos se encontram', ficha: [['Quantidade', '15'], ['Precisa de', '2 elementos diferentes'], ['Golpe que reage', '30% mais forte'], ['A marca dura', '5 s'], ['Descanso do inimigo', '4 s']], x: `
Uma **reação** acontece quando um inimigo marcado por um elemento leva um golpe de outro. São 15, uma para cada dupla de [[elementos|elementos]], e a ordem não importa. Como você leva duas [[armas|armas]], a dupla delas decide a reação da partida inteira.

== Como causar == marca
Bata com uma arma até o anel em cima do inimigo encher. Ele fica **marcado** com aquele elemento por 5 segundos. Troque de arma e bata: o golpe sai 30% mais forte, e o efeito acontece.
$ marca

* A [[skills|skill]] de qualquer arma enche o anel na hora.
* Um anel cheio pela metade some depois de 4 segundos sem golpes daquele elemento.
* Quem reagiu descansa por 4 segundos: não aceita outra marca nesse tempo.
* Um golpe que reage em vários inimigos solta um efeito só, e há pelo menos 1 segundo entre um efeito e outro.

== As 15 reações == lista
O dano do efeito parte da skill da arma que fechou a dupla. O número é o total em cada inimigo, com ele dentro da área até o fim.
$ reacoes

O dano do efeito não tem elemento, então uma reação não puxa outra. Ele também não tem crítico.

== Em chefes == chefes
* Paralisar, congelar e prender duram um quarto do tempo.
* Parar o mesmo inimigo de novo em pouco tempo rende menos: metade na segunda vez, um quarto na terceira e nada depois disso. A conta zera depois de 8 segundos, ou 10 em chefes.
* O Abalo atrasa o próximo golpe do chefe em 0,9 segundo, uma vez a cada 8 segundos.

== Com o conjunto do herói == conjunto
Vestir as 4 peças do [[conjuntos#dono|conjunto da Fenda]] no próprio herói deixa uma reação 50% mais forte e com um efeito a mais. Cada herói tem a sua: Magma com [[guerreiro|Murdan]], Friagem com [[arqueira|Zefira]], Fervura com [[maga|Lumira]] e Curto-circuito com [[arcano|Cyfren]].

== A dupla de cada começo == comeco
Na primeira vez de cada herói, ele entra na Fenda com duas armas que já reagem.
$ duplas

== Dicas ==
* Deixe a arma de skill mais forte para fechar a dupla. O efeito usa a força dela.
* O guia de reações fica na pausa, dentro da Fenda, e marca as que você já descobriu.
* O tutorial também ensina a reagir. Para ver de novo, abra a pausa dentro da Fenda e toque em **Rever tutorial**.
` },
subida: { t: 'A subida', s: 'Do primeiro degrau até voltar para a fogueira', ficha: [['Degraus', '15'], ['Em cada um', '3 salas e um chefe'], ['O que você acha', 'Fica em risco até voltar']], x: `
Uma **subida** é uma partida: começa na entrada da [[fendas|Fenda]] e acaba quando o herói volta ou cai. O que muda de uma para outra são as salas, as [[centelhas|centelhas]] e até onde você resolve ir.

== A bolsa == bolsa
Tudo o que aparece na subida vai para a **bolsa**: materiais, armas e peças. Nada dela pode ser usado antes de chegar ao [[acampamento|acampamento]].
* **Depois de cada chefe**, você escolhe: voltar com tudo ou continuar com a bolsa em risco. No degrau 15, ela vai direto para a mochila.
* **Se cair**, perde todos os materiais e metade da experiência da subida, e escolhe 1 em cada 5 itens para salvar. Sempre dá para salvar pelo menos 1.
* **Encerrar no meio** de um degrau conta como cair.
* O que já era seu está sempre seguro, e ninguém perde nível.

No [[dificil|modo difícil]] a queda custa mais.

== Por onde começar == degrau
Dá para começar no degrau 1 ou em qualquer um que você já venceu naquela Fenda. Quem começa mais alto escolhe antes as [[centelhas|centelhas]] dos degraus que pulou. Repetir um degrau já vencido com aquele herói dá metade da experiência.

== Depois do degrau 15 == quinze
A subida normal acaba no degrau 15. A bolsa vai para a mochila na hora, e só então o jogo pergunta o que fazer:
* **Iniciar o modo difícil:** abre a entrada do [[dificil|modo difícil]] daquela Fenda, para escolher as armas.
* **Voltar ao acampamento:** encerra a subida.

O que você ganhou já está seguro nas duas escolhas.

== A distância do Fugitivo == distancia
A tela mostra quantos metros faltam para o [[fugitivo|Fugitivo]]. São 360 no começo do degrau 1, e 18 a menos para cada degrau que você pulou.
! O que acontece | Distância
| Vencer uma sala | 2 m a menos
| Vencer na mão, levando no máximo 2 golpes | mais 3 m a menos
| Vencer um chefe | 4 m a menos
| Vencer com mais da metade da vida | mais 4 m a menos
| Alcançar o Fugitivo em uma corrida | 40 m a menos
| Deixar ele escapar | 10 m a mais

Quem chega ao degrau 15 a até 100 metros encontra o Fugitivo cansado: ele começa com 85% da vida e passa 3 segundos sem atacar. Demorar, pausar ou fechar o jogo não muda a distância.

== O desafio da subida == desafio
Na entrada da Fenda aparecem três cartas, e você pode escolher uma. Cumprir dá 3 fragmentos. Falhar não custa nada. As cartas mudam a cada subida, entre estas:
$ desafios

== O automático == auto
O automático luta sozinho nos degraus que você já venceu na mão naquela Fenda. Ele desliga no chefe e na corrida, e quando você mexe no direcional. Se você trocar de arma, ele respeita a escolha por alguns segundos.

Ele luta do seu jeito, com o que o jogo já [[jogar#aprende|aprendeu]] daquele herói: a distância, a esquiva, a troca de arma e a reação favorita. Com menos de 35% da vida, a segurança vem primeiro.

== Parar e continuar == continuar
Se o jogo fechar no meio de uma subida, ela fica guardada. No acampamento aparece o botão **Continuar a subida**, que leva de volta ao ponto em que você parou.
` },
dificil: { t: 'Modo difícil', s: 'Sem fim, na medida da sua força, e o único lugar das relíquias', ficha: [['Abre', 'Ao vencer o degrau 15 da Fenda'], ['Começa', 'Sempre no degrau 1'], ['Termina', 'Não tem fim'], ['Só aqui', '[[conjuntos#reliquias|Relíquias]], Ecos e encomendas']], x: `
O **modo difícil** é outra versão de cada [[fendas|Fenda]], com um botão próprio na entrada. Abre em uma Fenda quando você vence o degrau 15 dela, e dá para [[subida#quinze|entrar logo em seguida]].

== O que muda == muda
* A subida começa sempre no degrau 1, sem centelhas de presente, e não tem fim.
* Os inimigos acompanham a sua força. O começo é médio para os quatro heróis, e eles ganham 1 nível a cada degrau.
* A força conta o nível do herói e o nível e a raridade das 2 armas e das 4 peças. Conjuntos, habilidades, centelhas e reações ficam de fora, então continuam sendo vantagem sua. Um item acima do [[equipamentos#limite|limite de nível]] conta como o nível do limite.
* A raridade do que cai é a de 3 degraus acima, e o jogo sorteia duas vezes e fica com a melhor.
* O recorde é separado, e o [[subida#auto|automático]] só vale nos degraus que você já venceu aqui.

== Inimigos que leem você == leem
Os inimigos daqui usam o que o jogo [[jogar#aprende|aprendeu]] sobre como você luta com aquele herói. Quanto mais alto o degrau, mais coisas eles sabem.
* **Novato, desde o degrau 1:** a distância em que você luta.
* **Atento, desde o degrau 4:** e para onde você esquiva.
* **Esperto, desde o degrau 8:** e a hora em que você esquiva.
* **Rival, desde o degrau 13:** e sua reação favorita. Também atacam juntos.

* Quando preveem a sua esquiva, aparece **PREVIU!** e o chão fica marcado onde você costuma cair.
* Eles leem só uma parte dos golpes: um em cada quatro no Novato, seis em cada dez no Rival.
* Essa esperteza não dá vida nem dano a mais, e todo golpe continua avisando no chão.

== Se cair == cair
Quem cai perde a bolsa inteira, sem salvar nenhum item, e 70% da experiência da subida. Depois de cada chefe dá para voltar com tudo. O que já era seu está seguro.

== Relíquias == reliquias
As [[conjuntos#reliquias|relíquias]] só caem aqui, dos chefes da Fenda do dono.
* O primeiro chefe da subida tem 10% de chance. Cada chefe seguido soma 5%, até 30%.
* Vêm sempre épicas ou lendárias, e primeiro as que ainda faltam.
* Voltar para o acampamento faz a chance recomeçar em 10%.

== Encomenda == encomenda
Na **Encomenda** você escolhe qual peça quer: capacete, armadura, botas ou amuleto. O botão fica na entrada do modo difícil, ao lado dos Ecos.
* **Pague:** custa 240 pontos. Pedra e cristal valem 1, e essência vale 3.
* **Cumpra a prova:** ela acontece em um chefe do degrau 5 em diante e pede o contrário do seu costume. Vença o chefe com a prova cumprida, sem usar o automático na luta.
* **Receba:** a peça vem com certeza no lugar escolhido. Tem 95% de chance de ser do conjunto da Fenda e 5% de ser da [[conjuntos#reliquias|relíquia]]. O nível e a raridade são os de um prêmio daquele degrau.

Se a prova falhar, dá para tentar de novo no próximo chefe. Se você cair ou voltar antes de cumprir, a encomenda continua paga para a próxima subida. A peça entregue vai para a bolsa e corre risco como o resto. Cada Fenda guarda uma encomenda, e só uma é entregue por subida.

=== As provas ===
O jogo sorteia uma entre os costumes que já [[jogar#aprende|aprendeu]] daquele herói. Outro herói tem outra prova.
! O seu costume | A prova
| Uma reação favorita | Causar 3 reações, sem nenhuma da favorita
| Lutar de longe | Dar pelo menos metade dos golpes com arma de perto
| Lutar de perto | Dar pelo menos metade dos golpes com arma de longe
| Esquivar sempre para um lado | Esquivar 5 vezes para outros lados, e no máximo 2 para o de sempre
| Esquivar no último instante | Esquivar de 3 golpes assim que o aviso aparecer
| Esquivar antes disso | Esquivar de 3 golpes no último instante
| Trocar pouco de arma | Trocar 8 vezes, batendo com cada uma
| Trocar muito, ou para reagir | Trocar no máximo 3 vezes
| O jogo ainda não sabe | Causar 4 reações

A tela da encomenda mostra a prova antes de você pagar e avisa quando as armas escolhidas não servem para ela. Na luta, a contagem fica embaixo da vida do chefe.

== Ecos == ecos
Os **Ecos** são regras extras que você liga na entrada do modo difícil, para a subida inteira. Cada ponto dá 5% mais materiais. Eles não mudam a raridade nem a chance de relíquia.
$ ecos
` },
objetivos: { t: 'Objetivos', s: 'As 24 conquistas e o prêmio de cada uma', ficha: [['Quantidade', '24'], ['Prazo', 'Não há'], ['Onde ver', 'Na taça do acampamento e na pausa'], ['Prêmio', 'Fragmentos e peças']], x: `
Os **objetivos** contam sozinhos enquanto você joga, com qualquer herói e sem prazo. Os que o seu progresso já provava aparecem cumpridos. O prêmio espera na taça do [[acampamento|acampamento]] até você buscar.

Dois deles contam um pedaço da história. O jogo só mostra o texto deles quando você chega lá, e esta página também não conta.

== Lista == lista
$ objetivos
` },
jogar: { t: 'Save, controles e hábitos', s: 'O que fica guardado, o que dá para ajustar e o que o jogo aprende', ficha: [['Cópia automática', 'Uma por dia'], ['Em outro aparelho', 'Google Drive ou código'], ['Comandos', 'Toque, controle e teclado']], x: `
Esta página reúne o que fica fora da luta: como não perder o progresso, como deixar os botões do seu jeito e o que o jogo aprende sobre você.

== Guardar o progresso == guardar
Tudo fica em **Backup e save**, na tela inicial e na pausa.
* **Cópia por dia:** o jogo guarda uma sozinho. Você também pode fazer um backup quando quiser e voltar para ele.
* **Google Drive:** guarda uma cópia em uma pasta que só o jogo vê. Serve para levar o progresso a outro aparelho.
* **Código:** transforma o progresso em um texto que começa com EC1. Cole em outro aparelho para continuar de lá.
* Os backups ficam no aparelho. Desinstalar o jogo apaga todos, menos o do Google Drive.

Quando o Drive e o aparelho têm progressos diferentes, o jogo pergunta qual vale. O outro vira um backup.

== Botões e tela == controles
* **Pausa > Controles:** dá para mover e aumentar os botões da tela, e trocar os do controle e as teclas.
* **Pausa > Tela:** desliga o tremor e muda a cor dos avisos no chão.
* A mira é automática: o herói fica virado para quem está apanhando.

== O que o jogo aprende == aprende
O jogo observa como você luta com cada herói e guarda seis costumes: a distância com arma de perto, a distância com arma de longe, o lado para onde esquiva, a hora em que esquiva, quando troca de arma e a reação favorita.
* Só conta a luta na mão. O automático, as corridas e o tutorial ficam de fora.
* O recente pesa mais. Se você mudar de jeito, ele reaprende.
* O [[subida#auto|automático]] usa esses costumes para lutar como você. No [[dificil#leem|modo difícil]], os inimigos também usam.
* Dá para ver tudo na pausa, em **O que o jogo aprendeu**. Ali você escolhe o herói, manda esquecer o que o jogo sabe dele ou volta o automático para o padrão.
` }
});
})();
