// Textos das builds recomendadas e da votação nos três idiomas. Cada build: [nome, por que funciona, como jogar].
// Porcentagens citadas nas frases são escritas à mão: rever quando o equilíbrio mudar.
(function () {
function c(l, x) { Object.assign(WIKI.textos[l].ui.c, x); }
c('pt', { enviaT: 'Gostou do resultado? Coloque esta build na lista da comunidade.', envia: 'Enviar para Builds mais usadas', veio: 'Você abriu uma build de outra página.', desfaz: 'Voltar à minha', grupos: { comum: 'Conjuntos comuns', fenda: 'Conjuntos da Fenda', reliquia: 'Relíquias' }, dono: '+35% com %, já somado', sem_dono: 'Renderia 35% mais com %', de_outro: 'É de %: aqui rende 30% menos' });
c('en', { enviaT: 'Happy with it? Add this build to the community list.', envia: 'Send to Most used builds', veio: 'You opened a build from another page.', desfaz: 'Back to mine', grupos: { comum: 'Common sets', fenda: 'Rift sets', reliquia: 'Relics' }, dono: '+35% with %, already included', sem_dono: 'Worth 35% more with %', de_outro: 'Made for %: worth 30% less here' });
c('zh', { enviaT: '满意这套配装吗？把它加入社区榜单吧。', envia: '提交到热门配装', veio: '你打开了来自其他页面的配装。', desfaz: '回到我的配装', grupos: { comum: '普通套装', fenda: '裂隙套装', reliquia: '圣物' }, dono: '%使用时 +35%，已计入', sem_dono: '由%使用时提高 35%', de_outro: '%的专属套装：在此减少 30%' });

WIKI.textos.pt.ui.v = {
  principal: 'Recomendada', comeco: 'Para começar', outra: 'Outro jeito de jogar', reliquia: 'Com a relíquia',
  nivel: 'Nível %', nv: 'nv. %', itens: '% em tudo', misto: 'Itens variados', ate: 'aceita itens até o %', vale: 'vale %', pecas: 'Equipamentos', ativas: 'Habilidades na partida', usa: '#: % mais dano com @ na mão.', reacao: 'Reação', completo: 'Conjunto inteiro', com_reacao: 'com %', pontos: 'Pontos', cent: 'Centelhas', procure: 'Centelhas para procurar',
  dps: 'Dano por segundo', aguenta: 'Dano suportado', jogar: 'Como jogar', abrir: 'Abrir no criador', resto: 'Equipamentos e habilidades',
  lista: 'As mais votadas', filtro: 'Filtrar por herói', todos: 'Todos', votar: 'Votar', votou: 'Tirar voto', um_voto: '1 voto', votos: '% votos', mais: 'Mostrar mais',
  vazio: 'Ainda não há nenhuma build aqui. A primeira pode ser a sua.', vazioH: 'Ninguém enviou uma build deste herói ainda.',
  envie: 'Envie a sua', envieT: 'Monte uma build no criador e volte aqui para enviar.', ir: 'Ir para o criador', sua: 'Sua build do criador', suaT: 'Enviar já conta como o seu voto. A lista não mostra o seu nome.', existe: 'Esta build já está na lista. Seu voto soma com os outros.', ja: 'Seu voto nesta build já está valendo.', enviar: 'Enviar build', enviada: 'Build enviada, já com o seu voto.',
  espera: 'Buscando os votos…', demora: 'Os votos estão demorando para chegar. A lista aparece assim que der.', sem: 'A votação não abre aqui. Se você não entrou na sua conta Claude, entre e abra a página de novo.', erro: 'A votação saiu do ar. Abra a página de novo para tentar outra vez.', olhar: 'Você pode ver a lista, mas o seu acesso a esta página não permite votar.', falhou: 'O voto não foi salvo. Tente de novo.', limite: 'Você chegou ao limite de % votos. Tire um para poder votar em outra.', cheia: 'A lista está cheia e não aceita votos novos.',
  b: {
    guerreiro: {
      principal: ['Baluarte de magma', 'As duas armas e as quatro peças do Baluarte Rubro foram feitas para andar juntas. O Magma fica 50% mais forte, outra poça nasce embaixo de Murdan e, por 4 segundos, os espinhos da couraça batem em dobro. Nas lutas simuladas, nenhuma mistura de peças foi mais longe com estas armas.', 'segure o grupo com a Lança do Bastião e solte a skill quando vários forem atacar juntos. Troque para a Lâmina Rubra para acender a poça: a skill dela também cura Murdan. Guarde a habilidade Muralha para os golpes grandes dos chefes.'],
      comeco: ['Martelo e paredão', 'Um jogo novo já traz estas duas armas, para usar até caírem outras iguais. Terra e Gelo fazem o Paredão, um escudo que protege por 4 segundos enquanto você aprende os golpes dos inimigos. Nas simulações, esta dupla foi mais longe que a que Murdan recebe na primeira vez.', 'marque o inimigo de longe com a lança e feche a reação com o martelo, que bate bem mais forte. O golpe dele demora, então espere uma abertura. A habilidade Muralha segura os golpes grandes.'],
      outra: ['Muro de gelo', 'O mesmo conjunto, com a Espada de Gelo no lugar da Lâmina Rubra. A skill faz três espadas girarem em volta de Murdan e congela quem chega perto. O Paredão ainda dá um escudo. O efeito do conjunto inteiro fica sem uso, porque só vale para o Magma, mas as peças continuam rendendo mais com Murdan.', 'solte a skill e ande para dentro do grupo com as espadas girando. Troque para a Lança do Bastião quando quiser o escudo.'],
      reliquia: ['Última Muralha', 'A Marreta da Muralha foi a arma que mais levou Murdan longe nas simulações. A skill solta quatro abalos em volta dele. A Espada de Gelo reage com o Fogo dela, e o alvo sofre 30% a mais por 4 segundos. As Grevas do Baluarte entram no lugar das botas da relíquia porque diminuem o dano sofrido.', 'congele o grupo com a skill da espada, troque para a marreta e solte os abalos enquanto o Choque térmico durar. Até a relíquia cair, use a recomendada.']
    },
    arqueira: {
      principal: ['Vento gelado', 'O Olho da Mata inteiro deixa a Friagem 50% mais forte, e Zefira ganha três críticos certos a cada vez. Os inimigos andam e atacam na metade da velocidade. A Espada de Gelo foi a melhor parceira do Arco Sussurrante, bem à frente da adaga do próprio conjunto.', 'espere chegarem perto e solte a skill da espada: três lâminas giram em volta de Zefira e marcam todos. Troque para o arco e solte as oito flechas, porque os três primeiros golpes saem críticos.'],
      comeco: ['De longe', 'É a dupla com que Zefira começa, e nenhuma outra das armas de um jogo novo foi melhor com ela. A besta alcança mais longe que qualquer arma, e a Friagem deixa os inimigos lentos.', 'atire andando para trás. Um golpe da besta já marca o inimigo. Acerte com o arco para fechar a reação e volte para a besta enquanto ele estiver lento.'],
      outra: ['Sem chegar perto', 'O mesmo conjunto e a mesma reação, com a Besta de Gelo no lugar da espada. Nas simulações foi um pouco menos longe que a recomendada, mas Zefira não precisa encostar em ninguém.', 'marque com a besta, que enche o anel com um golpe só, e feche a reação com o arco. Recue enquanto os inimigos estiverem lentos.'],
      reliquia: ['Caça ao Luar', 'Só a Besta do Luar entra aqui. Com Zefira, as outras peças da relíquia renderam menos que o Olho da Mata inteiro, que fortalece a Friagem. O ganho sobre a besta comum é pequeno, então esta relíquia não é urgente.', 'atire de longe e solte a skill sempre que ela voltar: são seis virotes que perseguem os inimigos. Troque para o arco para fechar a reação. Se você luta bem de perto, a recomendada ainda vai um pouco mais longe.']
    },
    maga: {
      principal: ['Véu fervente', 'O Véu Astral inteiro deixa a Fervura 50% mais forte. A cada vez, a skill volta 2 segundos antes, as habilidades 3 segundos antes, e uma barreira segura 14% da vida. Para a heroína com menos vida, isso pesa muito: foi quase 4 degraus além da melhor mistura de peças com estas armas.', 'solte o cardume com o Cajado da Maré e troque para o Cajado do Cometa: os cometas caem em área e fecham a reação. Volte para o da Maré e repita. Use a habilidade Barreira sempre que ela voltar: foi o que mais ajudou Lumira nas simulações.'],
      comeco: ['Gelo e água', 'Um jogo novo já traz estas duas armas, para usar até caírem outras iguais. Um golpe da besta já marca, e a Geleira congela o inimigo e depois estilhaça.', 'atire de longe com a besta. Quando chegarem perto, troque para o cajado: a skill solta três ondas em volta de Lumira, que fecham a reação. Abra a Barreira o quanto antes na árvore.'],
      outra: ['Caldeirão', 'Uma Lumira que luta de perto, com o mesmo conjunto e a mesma reação. A skill da Adaga de Água cura, e a do Martelo de Fogo derrama ferro quente no chão. Nas simulações, empatou com a recomendada. Pede mais cuidado, porque ela tem a menor vida dos quatro.', 'fique perto com a adaga e use a skill para se curar. Troque para o martelo para fechar a reação e recue quando a barreira acabar.'],
      reliquia: ['Constelação Partida', 'As quatro peças da relíquia fazem as skills voltarem mais cedo e às vezes saírem duas vezes. A skill da Foice de Terra fere em volta e cura, e a da Foice da Constelação derruba cinco estrelas. Juntas elas fazem o Abalo, que cancela o golpe dos inimigos. Nas simulações, foi mais de 1 degrau além da recomendada.', 'fique com a Foice de Terra na mão e solte a skill no meio do grupo. Troque para a da Constelação, derrube as estrelas e volte. Até as peças caírem, use a recomendada.']
    },
    arcano: {
      principal: ['Curto na Fenda', 'A Fenda Viva inteira deixa o Curto-circuito 50% mais forte e devolve a esquiva na hora. Cyfren ainda passa 1 segundo sem levar dano e ataca 15% mais rápido por 4 segundos. Foi uns 2 degraus além da melhor mistura de peças com estas armas.', 'junte os inimigos com a skill do Corte do Vazio e troque para o Cajado do Relâmpago: o raio salta entre eles e fecha a reação. Esquive logo depois, porque o próximo corte da esquiva sai 6 vezes mais forte.'],
      comeco: ['Terreno firme', 'Um jogo novo já traz estas duas armas, para usar até caírem outras iguais. Um golpe do martelo já marca, e o Paredão protege Cyfren por 4 segundos. Nas simulações, esta dupla foi mais longe que a que ele recebe na primeira vez.', 'alterne as duas para manter o escudo de pé. A lança acerta de mais longe, e o martelo é para quando houver uma abertura.'],
      outra: ['Colheita de gelo', 'Foi quase 2 degraus além da recomendada nas simulações. A Espada de Gelo congela quem chega perto, a skill da Foice de Terra cura, e o Paredão dá um escudo. São três peças da Fenda Viva com as Grevas do Baluarte, que diminuem o dano sofrido. Em troca, Cyfren luta colado o tempo todo e perde o efeito do conjunto inteiro.', 'entre no grupo com as espadas girando e troque para a foice quando precisar de vida ou do escudo.'],
      reliquia: ['Entre Dois Mundos', 'Só o Punho dos Dois Mundos entra aqui, com três peças da Fenda Viva e as Grevas do Baluarte. Com Cyfren, as outras peças da relíquia não renderam mais que essas. Nas simulações foi uns 2 degraus além da recomendada, quase o mesmo que a Colheita de gelo, que não precisa de relíquia.', 'gire as espadas de gelo no meio do grupo e troque para o Punho: a skill leva Cyfren para trás do inimigo e acerta também quem estiver em volta. Até o Punho cair, use uma das outras.']
    }
  }
};
WIKI.textos.en.ui.v = {
  principal: 'Recommended', comeco: 'Getting started', outra: 'Another way to play', reliquia: 'With the relic',
  nivel: 'Level %', nv: 'lv. %', itens: 'All %', misto: 'Mixed items', ate: 'can use items up to %', vale: 'counts as %', pecas: 'Gear', ativas: 'Abilities to bring', usa: '#: % more damage with the @ in hand.', reacao: 'Reaction', completo: 'Whole set', com_reacao: 'with %', pontos: 'Points', cent: 'Embers', procure: 'Embers to look for',
  dps: 'Damage per second', aguenta: 'Damage you can take', jogar: 'How to play', abrir: 'Open in the planner', resto: 'Gear and abilities',
  lista: 'Most voted', filtro: 'Filter by hero', todos: 'All', votar: 'Vote', votou: 'Remove vote', um_voto: '1 vote', votos: '% votes', mais: 'Show more',
  vazio: 'There are no builds here yet. The first one could be yours.', vazioH: 'Nobody has sent a build for this hero yet.',
  envie: 'Send yours', envieT: 'Put a build together in the planner and come back here to send it.', ir: 'Go to the planner', sua: 'Your build from the planner', suaT: 'Sending it counts as your vote. The list doesn’t show your name.', existe: 'This build is already on the list. Your vote adds to the others.', ja: 'Your vote for this build is already counted.', enviar: 'Send build', enviada: 'Build sent, with your vote on it.',
  espera: 'Loading votes…', demora: 'The votes are taking a while. The list will show up as soon as it can.', sem: 'Voting can’t open here. If you’re not signed in to your Claude account, sign in and open the page again.', erro: 'Voting stopped working. Open the page again to retry.', olhar: 'You can see the list, but your access to this page doesn’t let you vote.', falhou: 'Your vote wasn’t saved. Try again.', limite: 'You’ve reached the limit of % votes. Remove one to vote for another build.', cheia: 'The list is full and can’t take new votes.',
  b: {
    guerreiro: {
      principal: ['Magma bulwark', 'The two weapons and four pieces of the Crimson Bulwark were made to go together. Magma gets 50% stronger, a second pool opens under Murdan, and for 4 seconds the thorns on his armor hit twice as hard. In simulated fights, no mix of gear went further with these weapons.', 'hold the group with the Bastion Spear and use its skill when several enemies are about to attack. Swap to the Crimson Blade to light the pool: its skill also heals Murdan. Save the Rampart ability for a boss’s big hits.'],
      comeco: ['Hammer and rock', 'A new game already gives you these two weapons, to use until matching ones drop. Earth and Ice make Rock wall, a shield that protects you for 4 seconds while you learn enemy attacks. In simulations, this pair went further than the one Murdan gets the first time.', 'mark the enemy from a distance with the spear and complete the reaction with the hammer, which hits much harder. Its swing is slow, so wait for an opening. The Rampart ability holds off big hits.'],
      outra: ['Wall of ice', 'The same set, with the Ice Sword in place of the Crimson Blade. Its skill sends three swords circling around Murdan and freezes anyone who gets close. Rock wall adds a shield on top. The whole-set effect goes unused, because it only works with Magma, but the pieces are still worth more on Murdan.', 'use the skill and walk into the group with the swords spinning. Swap to the Bastion Spear when you want the shield.'],
      reliquia: ['The Last Wall', 'The Sledge of the Wall is the weapon that took Murdan the furthest in simulations. Its skill releases four quakes around him. The Ice Sword reacts with its Fire, and the target takes 30% more damage for 4 seconds. The Bulwark boots replace the relic’s because they reduce the damage you take.', 'freeze the group with the sword’s skill, swap to the sledge, and release the quakes while Thermal shock lasts. Until the relic drops, use the recommended build.']
    },
    arqueira: {
      principal: ['Freezing wind', 'The whole Eye of the Woods makes Chill 50% stronger, and Zefira gets three guaranteed critical hits each time. Enemies walk and attack at half speed. The Ice Sword was the best partner for the Whispering Bow, well ahead of the set’s own dagger.', 'let them come close and use the sword’s skill: three blades circle around Zefira and mark everyone. Swap to the bow and release its eight arrows, because the first three hits are critical.'],
      comeco: ['From afar', 'This is the pair Zefira starts with, and no other new-game weapons did better with her. The crossbow has the longest reach of any weapon, and Chill slows enemies down.', 'shoot while backing away. A single crossbow hit marks the enemy. Land a hit with the bow to complete the reaction, then go back to the crossbow while they are slow.'],
      outra: ['Never up close', 'The same set and the same reaction, with the Ice Crossbow in place of the sword. In simulations it went a little less far than the recommended build, but Zefira never has to touch anyone.', 'mark with the crossbow, which fills the ring in a single hit, and complete the reaction with the bow. Back away while enemies are slow.'],
      reliquia: ['Moonlight Hunt', 'Only the Moonlight Crossbow is used here. On Zefira, the other relic pieces did worse than the whole Eye of the Woods, which strengthens Chill. The gain over the ordinary crossbow is small, so there is no rush to get this relic.', 'shoot from afar and use the skill whenever it is ready: six bolts chase enemies down. Swap to the bow to complete the reaction. If you are good up close, the recommended build still goes a little further.']
    },
    maga: {
      principal: ['Boiling veil', 'The whole Astral Veil makes Boil 50% stronger. Each time, the skill comes back 2 seconds sooner, abilities 3 seconds sooner, and a barrier absorbs 14% of her health. That matters a lot for the hero with the least health: it went almost 4 steps beyond the best mix of gear with these weapons.', 'release the shoal with the Tide Staff and swap to the Comet Staff: its comets hit an area and complete the reaction. Go back to the Tide Staff and repeat. Use the Barrier ability whenever it is ready: nothing helped Lumira more in simulations.'],
      comeco: ['Ice and water', 'A new game already gives you these two weapons, to use until matching ones drop. A single crossbow hit marks the enemy, and Glacier freezes them and then shatters.', 'shoot from afar with the crossbow. When enemies get close, swap to the staff: its skill sends out three waves around Lumira that complete the reaction. Unlock Barrier in the tree as early as you can.'],
      outra: ['Cauldron', 'A Lumira who fights up close, with the same set and the same reaction. The Water Dagger’s skill heals her, and the Fire Hammer’s pours hot iron on the ground. In simulations, it tied with the recommended build. It asks for more care, because she has the least health of the four.', 'stay close with the dagger and use its skill to heal. Swap to the hammer to complete the reaction, and back away when the barrier runs out.'],
      reliquia: ['Broken Constellation', 'The relic’s four pieces make skills come back sooner and sometimes go off twice. The Earth Scythe’s skill hurts everyone nearby and heals, and the Constellation Scythe’s drops five stars. Together they make Tremor, which cancels enemy attacks. In simulations, it went more than 1 step beyond the recommended build.', 'keep the Earth Scythe in hand and use its skill in the middle of the group. Swap to the Constellation Scythe, drop the stars, and go back. Until the pieces drop, use the recommended build.']
    },
    arcano: {
      principal: ['Short in the Rift', 'The whole Living Rift makes Short circuit 50% stronger and brings your dodge back at once. Cyfren also takes no damage for 1 second and attacks 15% faster for 4 seconds. It went about 2 steps beyond the best mix of gear with these weapons.', 'pull enemies together with the Void Cut’s skill and swap to the Lightning Staff: the bolt jumps between them and completes the reaction. Dodge right after, because the next dodge cut is 6 times stronger.'],
      comeco: ['Solid ground', 'A new game already gives you these two weapons, to use until matching ones drop. A single hammer hit marks the enemy, and Rock wall protects Cyfren for 4 seconds. In simulations, this pair went further than the one he gets the first time.', 'alternate between the two to keep the shield up. The spear hits from farther away, and the hammer is for when there is an opening.'],
      outra: ['Ice harvest', 'It went almost 2 steps beyond the recommended build in simulations. The Ice Sword freezes anyone who gets close, the Earth Scythe’s skill heals, and Rock wall gives a shield. It uses three pieces of the Living Rift with the Bulwark boots, which reduce the damage you take. In return, Cyfren fights up close the whole time and loses the whole-set effect.', 'walk into the group with the swords spinning, and swap to the scythe when you need health or the shield.'],
      reliquia: ['Between Two Worlds', 'Only the Fist of Two Worlds is used here, with three pieces of the Living Rift and the Bulwark boots. On Cyfren, the other relic pieces did no better than these. In simulations it went about 2 steps beyond the recommended build, almost the same as Ice harvest, which needs no relic.', 'spin the ice swords in the middle of the group and swap to the Fist: its skill takes Cyfren behind the enemy and also hits anyone nearby. Until the Fist drops, use one of the others.']
    }
  }
};
WIKI.textos.zh.ui.v = {
  principal: '推荐', comeco: '新手起步', outra: '另一种玩法', reliquia: '圣物配装',
  nivel: '% 级', nv: '% 级', itens: '全部%', misto: '物品混搭', ate: '最高可用 % 级物品', vale: '按 % 级计算', pecas: '装备', ativas: '携带的英雄技能', usa: '#：手持@时伤害提高 %。', reacao: '反应', completo: '整套装备', com_reacao: '含%', pontos: '技能点', cent: '星火', procure: '值得留意的星火',
  dps: '每秒伤害', aguenta: '可承受伤害', jogar: '玩法', abrir: '在模拟器中打开', resto: '装备与技能',
  lista: '得票最多', filtro: '按英雄筛选', todos: '全部', votar: '投票', votou: '取消投票', um_voto: '1 票', votos: '% 票', mais: '显示更多',
  vazio: '这里还没有配装，第一套可以由你来提交。', vazioH: '还没有人提交这位英雄的配装。',
  envie: '提交你的配装', envieT: '先在模拟器中搭配，再回到这里提交。', ir: '前往模拟器', sua: '你在模拟器中的配装', suaT: '提交即视为投出你的一票。榜单不会显示你的名字。', existe: '这套配装已在榜单上，你的一票会累加上去。', ja: '你已经给这套配装投过票。', enviar: '提交配装', enviada: '配装已提交，并计入你的一票。',
  espera: '正在读取投票…', demora: '投票数据加载较慢，读取完成后榜单会自动显示。', sem: '这里无法打开投票。如果你还没有登录 Claude 账号，请登录后重新打开页面。', erro: '投票功能已中断，请重新打开页面再试。', olhar: '你可以查看榜单，但你对此页面的权限不允许投票。', falhou: '投票没有保存，请再试一次。', limite: '你已达到 % 票的上限，取消一票后才能投给其他配装。', cheia: '榜单已满，无法接受新的投票。',
  b: {
    guerreiro: {
      principal: ['岩浆壁垒', '赤红壁垒的两把武器和四件装备本就是一体。岩浆的威力提高 50%，穆尔丹脚下还会出现另一滩岩浆，并在 4 秒内让护甲的荆棘伤害翻倍。在模拟战斗中，搭配这两把武器时，没有任何混搭装备走得更远。', '用壁垒长枪顶住敌群，等多名敌人同时出手时使用技能。切换到赤红之刃点燃岩浆，它的技能还能治疗穆尔丹。把英雄技能“壁垒”留给首领的重击。'],
      comeco: ['重锤与岩壁', '新游戏一开始就有这两把武器，可以先用着，等掉落同款再替换。土与冰会形成岩壁，这面护盾保护你 4 秒，让你有时间熟悉敌人的招式。在模拟中，这对武器比穆尔丹最初获得的组合走得更远。', '用长枪在远处标记敌人，再用伤害高得多的土锤完成反应。土锤出手较慢，请等待空当。英雄技能“壁垒”可以抵挡重击。'],
      outra: ['冰之城墙', '同一套装，把赤红之刃换成冰剑。它的技能让三把剑环绕穆尔丹旋转，冻结靠近的敌人，岩壁还会提供护盾。整套效果只对岩浆生效，所以在这里用不上，但这些部件由穆尔丹使用时数值依然更高。', '使用技能，带着旋转的剑走进敌群。需要护盾时切换到壁垒长枪。'],
      reliquia: ['最后的城墙', '在模拟中，城墙重锤是让穆尔丹走得最远的武器。它的技能会以他为中心放出四道震波。冰剑能与它的火元素反应，使目标在 4 秒内多受 30% 的伤害。鞋子使用赤红壁垒的部件，而不是圣物的，因为它能减少受到的伤害。', '用冰剑的技能冻结敌群，切换到重锤，在热冲击持续期间放出震波。圣物掉落之前，先使用推荐配装。']
    },
    arqueira: {
      principal: ['凛冽之风', '整套林间之眼让寒潮的威力提高 50%，每次还会让泽菲拉获得三次必定暴击。敌人的移动和攻击速度减半。冰剑是低语之弓最好的搭档，明显胜过套装自带的匕首。', '等敌人靠近后使用冰剑的技能，三把剑会环绕泽菲拉并标记所有敌人。切换到弓射出八支箭，因为前三次命中必定暴击。'],
      comeco: ['保持距离', '这是泽菲拉的初始组合，在新游戏的武器中，没有其他组合比它更适合她。弩是攻击距离最远的武器，寒潮会让敌人变慢。', '边后退边射击。弩只需命中一次就能标记敌人。用弓命中以完成反应，再趁敌人变慢时换回弩。'],
      outra: ['从不靠近', '同样的套装和反应，把冰剑换成冰弩。在模拟中，它比推荐配装走得稍近一些，但泽菲拉不需要贴近任何敌人。', '用弩标记，一次命中就能填满圆环，再用弓完成反应。趁敌人变慢时后退。'],
      reliquia: ['月下狩猎', '这里只使用月光之弩。对泽菲拉来说，圣物的其他部件不如能强化寒潮的整套林间之眼。与普通冰弩相比提升不大，所以不必急着获得这件圣物。', '在远处射击，技能一冷却好就用，六支弩箭会追踪敌人。切换到弓完成反应。如果你擅长近战，推荐配装仍能走得稍远一些。']
    },
    maga: {
      principal: ['沸腾之纱', '整套星界之纱让沸腾的威力提高 50%。每次触发时，武器技能提前 2 秒恢复，英雄技能提前 3 秒恢复，还会获得可吸收 14% 生命值的屏障。对生命值最低的英雄来说，这非常重要：搭配这两把武器时，它比最好的混搭装备多走了将近 4 阶。', '用潮汐法杖放出鱼群，再切换到彗星法杖：彗星会命中一片区域并完成反应。然后换回潮汐法杖，如此反复。英雄技能“屏障”一冷却好就用：在模拟中，它对露米拉的帮助最大。'],
      comeco: ['冰与水', '新游戏一开始就有这两把武器，可以先用着，等掉落同款再替换。弩只需命中一次就能标记敌人，冰川会冻结敌人，随后碎裂。', '用弩在远处射击。敌人靠近时切换到法杖，它的技能会在露米拉周围放出三道浪并完成反应。请尽早在技能树中解锁屏障。'],
      outra: ['大釜', '更偏近战的露米拉，套装和反应都相同。水匕首的技能可以治疗，火锤的技能会把滚烫的铁水倒在地上。在模拟中，它与推荐配装不相上下。 它需要更加小心，因为她是四人中生命值最低的。', '手持匕首贴近敌人，用技能恢复生命。切换到火锤完成反应，屏障消失后就后退。'],
      reliquia: ['破碎星座', '圣物的四件装备让技能更快恢复，有时还会连续施放两次。土镰刀的技能会伤害周围敌人并治疗自己，星座之镰的技能会落下五颗星辰。两者一起触发震荡，打断敌人的攻击。在模拟中，它比推荐配装多走了 1 阶以上。', '手持土镰刀，在敌群中间使用技能。切换到星座之镰落下星辰，再换回来。部件掉落之前，先使用推荐配装。']
    },
    arcano: {
      principal: ['裂隙短路', '整套活体裂隙让短路的威力提高 50%，并立即恢复闪避。塞弗伦还会在 1 秒内不受伤害，并在 4 秒内攻击速度提高 15%。搭配这两把武器时，它比最好的混搭装备多走了约 2 阶。', '用虚空斩的技能把敌人聚到一起，再切换到闪电法杖：闪电会在敌人之间跳跃并完成反应。随后立即闪避，因为下一次闪避斩击的威力是 6 倍。'],
      comeco: ['坚实地面', '新游戏一开始就有这两把武器，可以先用着，等掉落同款再替换。土锤只需命中一次就能标记敌人，岩壁会保护塞弗伦 4 秒。在模拟中，这对武器比他最初获得的组合走得更远。', '交替使用两把武器，让护盾保持下去。长枪的攻击距离更远，土锤留到有空当时再用。'],
      outra: ['冰之收获', '在模拟中，它比推荐配装多走了将近 2 阶。冰剑会冻结靠近的敌人，土镰刀的技能可以治疗，岩壁提供护盾。它使用三件活体裂隙部件，加上能减少受到伤害的赤红壁垒鞋子。代价是塞弗伦必须一直贴身战斗，并失去整套效果。', '带着旋转的剑走进敌群，需要生命或护盾时切换到镰刀。'],
      reliquia: ['两界之间', '这里只使用两界之拳，搭配三件活体裂隙部件和赤红壁垒的鞋子。对塞弗伦来说，圣物的其他部件并不比它们更好。在模拟中，它比推荐配装多走了约 2 阶，与不需要圣物的“冰之收获”几乎相同。', '在敌群中间让冰剑旋转，再切换到两界之拳：它的技能会让塞弗伦出现在敌人身后，并命中周围的敌人。两界之拳掉落之前，先使用其他配装。']
    }
  }
};

// ---- páginas
var P = WIKI.textos;
function heroi(l, h, abre) { return '\n\n== ' + P[l].paginas[h].t + ' == ' + h + '\n' + abre + '\n$ recomenda ' + h; }
P.pt.paginas.recomendadas = { t: 'Builds recomendadas', s: 'Quatro para cada herói, com o motivo de cada escolha', ficha: [['Por herói', '4'], ['Níveis', '10 e 30'], ['Contas', '[[builds|Criador de builds]]']], x: `
Estas são as builds que a wiki sugere para cada herói. Para escolher, testamos as duplas de armas e as peças em lutas simuladas com os números do jogo, contando as [[reacoes|reações]], as habilidades e o [[conjuntos#dono|efeito do conjunto inteiro]]. As recomendadas usam o conjunto do próprio herói sempre que ele é a melhor escolha ou fica perto dela, e o texto diz quando não é.

As peças de **Para começar** caem em qualquer Fenda até o degrau 6. Um jogo novo já traz as armas dessas builds, mas as [[armas#conseguir|iniciais]] ficam sempre no nível 1: troque cada uma pela primeira igual que cair, e suba essa. Só as builds de **Com a relíquia** dependem do [[dificil#reliquias|modo difícil]].

Vista a build no herói pela mochila. O mesmo item pode servir a mais de um herói, se cada um já [[equipamentos#limite|alcança o nível dele]], e [[equipamentos#uso|bloquear]] as peças da build evita desmontá-las sem querer.

Em cada build, **dano por segundo** soma golpes e skill em um inimigo parado. O número ao lado já inclui a reação das duas armas. **Dano suportado** é quanto dano os inimigos precisam causar para derrubar você, já contando a redução de dano.

Do nível 39 em diante a árvore do herói fica completa, e as builds de nível 30 seguem valendo até o 50.` +
heroi('pt', 'guerreiro', '[[guerreiro|Murdan]] tem a maior vida dos quatro e bate 10% mais forte com qualquer arma.') + heroi('pt', 'arqueira', '[[arqueira|Zefira]] é a mais rápida e já começa com 12% de chance de crítico. Em troca, aguenta pouco.') +
heroi('pt', 'maga', '[[maga|Lumira]] tem a menor vida e a menor espera entre as skills das armas.') + heroi('pt', 'arcano', '[[arcano|Cyfren]] tem a esquiva que volta mais cedo, e a árvore dele aumenta a velocidade de ataque e a chance de skill dupla.') + `

== Até que nível levar os itens == itens
Nas builds desta página, os itens estão no nível do herói. O [[equipamentos#limite|limite de nível]] deixa ir até 10 acima: um herói de nível 30 usa itens até o 40.
* Levar tudo ao limite dá de 13% a 23% mais dano e de 12% a 23% mais resistência, conforme a build. Para ver a sua, abra no criador e toque em **Pôr todos no limite**.
* Se for subir uma coisa por vez, comece pela arma que fecha a reação. O golpe e o efeito partem do nível dela.
* **Fundir tudo** não mexe no que está em uso. Suba cada item da build pela ficha dele: com o botão **Fundir**, se houver outro igual, ou [[equipamentos#materiais|com materiais]].
* Refizemos as contas com os itens no limite, e as escolhas continuam valendo.

== Onde gastar os materiais == gastar
Armas gastam fragmentos, e peças gastam pedra, cristal e essência. Um gasto não atrapalha o outro, então dá para subir os dois lados ao mesmo tempo. As contas abaixo são destas 16 builds, com 10 níveis a mais em um item de cada vez.
! Item | O que 10 níveis dão
| Arma | De 13% a 17% mais dano com ela na mão
| Capacete | De 6% a 11% mais resistência
| Armadura | De 4% a 12% mais resistência
| Amuleto | De 1% a 3% mais dano
| Botas | No máximo 2% mais resistência, além da velocidade

* **Nas peças:** suba primeiro o capacete e a armadura, e deixe as botas para o fim.
* **Nas armas:** suba primeiro a que fecha a reação. Fragmentos de um elemento não servem para outro, então a segunda arma não disputa com ela.
* **Quanto custa no nível 10:** do 10 ao 20, uma arma rara pede uns 120 fragmentos de nível 10, e uma peça rara, 160 pontos.
* **Quanto custa no nível 30:** do 30 ao 40, uma arma épica pede uns 180 fragmentos de nível 30, e uma peça épica, 292 pontos.
* **Falta uma peça do conjunto?** Guarde 240 pontos para uma [[dificil#encomenda|encomenda]]. O efeito do conjunto inteiro só vale com as 4.

== O que os números não mostram == limites
* As lutas simuladas usaram itens no nível do herói e são de antes do limite de nível.
* As contas usam um inimigo sozinho e parado. O dano das skills de vários acertos é uma estimativa.
* A queimadura, a fratura e as habilidades do herói ficam fora do dano por segundo, mas entraram nas lutas simuladas.
* As lutas simuladas são um modelo desta wiki, com um jogador que erra e demora a reagir. Ninguém terminou uma Fenda com cada build para comparar, então são um bom ponto de partida, não a palavra final.
* Os números são da versão ${WIKI.jogo.versao} do jogo e podem mudar com o equilíbrio.
` };
P.en.paginas.recomendadas = { t: 'Recommended builds', s: 'Four for each hero, with the reason behind every choice', ficha: [['Per hero', '4'], ['Levels', '10 and 30'], ['Math', '[[builds|Build planner]]']], x: `
These are the builds the wiki suggests for each hero. To choose them, we tried weapon pairs and gear in simulated fights that use the game’s numbers, counting [[reacoes|reactions]], abilities, and the [[conjuntos#dono|whole-set effect]]. The recommended ones use the hero’s own set whenever it is the best choice or close to it, and the text says so when it isn’t.

The gear in **Getting started** drops in any Rift up to step 6. A new game already includes the weapons for these builds, but [[armas#conseguir|starting weapons]] always stay at level 1: replace each one with the first match that drops, and level that one up. Only the **With the relic** builds depend on [[dificil#reliquias|hard mode]].

Put the build on your hero from the bag. The same item can serve more than one hero, as long as each one [[equipamentos#limite|can use its level]], and [[equipamentos#uso|locking]] the pieces of a build keeps you from dismantling them by accident.

On each build, **damage per second** adds up basic hits and skill on an enemy standing still. The number next to it already includes the reaction between the two weapons. **Damage you can take** is how much damage enemies need to deal to bring you down, with damage reduction already counted.

From level 39 on, a hero’s tree is complete, and the level 30 builds keep working all the way to 50.` +
heroi('en', 'guerreiro', '[[guerreiro|Murdan]] has the most health of the four and hits 10% harder with any weapon.') + heroi('en', 'arqueira', '[[arqueira|Zefira]] is the fastest and starts with a 12% critical chance. In return, she can’t take much.') +
heroi('en', 'maga', '[[maga|Lumira]] has the least health and the shortest wait between weapon skills.') + heroi('en', 'arcano', '[[arcano|Cyfren]] has the dodge that comes back soonest, and his tree raises attack speed and the chance of a double skill.') + `

== How far to level your items == itens
In the builds on this page, items are at the hero’s level. The [[equipamentos#limite|level limit]] lets you go up to 10 above that: a level 30 hero can use items up to level 40.
* Taking everything to the limit gives 13% to 23% more damage and 12% to 23% more toughness, depending on the build. To see yours, open it in the planner and tap **Set all to the limit**.
* If you raise one thing at a time, start with the weapon that completes the reaction. The hit and the effect both use its level.
* **Fundir tudo** (fuse all) leaves alone what is in use. Raise each item of the build from its card: with the **Fundir** button if you have a match, or [[equipamentos#materiais|with materials]].
* We ran the math again with items at the limit, and the picks still hold.

== Where to spend materials == gastar
Weapons use fragments, while gear uses stones, crystals, and essences. One never takes from the other, so you can level both sides at the same time. The numbers below come from these 16 builds, with 10 more levels on one item at a time.
! Item | What 10 levels give
| Weapon | 13% to 17% more damage while it is in hand
| Helmet | 6% to 11% more toughness
| Armor | 4% to 12% more toughness
| Amulet | 1% to 3% more damage
| Boots | At most 2% more toughness, plus the speed

* **For gear:** raise the helmet and armor first, and leave the boots for last.
* **For weapons:** raise the one that completes the reaction first. Fragments of one element don’t work for another, so the second weapon doesn’t compete with it.
* **What it costs at level 10:** from 10 to 20, a rare weapon takes about 120 level 10 fragments, and a rare piece takes 160 points.
* **What it costs at level 30:** from 30 to 40, an epic weapon takes about 180 level 30 fragments, and an epic piece takes 292 points.
* **Missing a piece of the set?** Save 240 points for an [[dificil#encomenda|order]]. The whole-set effect only works with all 4.

== What the numbers don’t show == limites
* The simulated fights used items at the hero’s level and were run before the level limit existed.
* The math uses one enemy standing still. Damage from skills with several hits is an estimate.
* Burning, fracture, and hero abilities are not part of damage per second, but they did count in the simulated fights.
* The simulated fights are this wiki’s own model, with a player who makes mistakes and takes time to react. Nobody has finished a Rift with each build to compare them, so they’re a good starting point, not the final word.
* The numbers are from version ${WIKI.jogo.versao} of the game and may change with balance updates.
` };
P.zh.paginas.recomendadas = { t: '推荐配装', s: '每位英雄四套，并说明选择理由', ficha: [['每位英雄', '4 套'], ['等级', '10 级和 30 级'], ['计算', '[[builds|配装模拟器]]']], x: `
这里是本维基为每位英雄推荐的配装。我们用游戏的数值进行模拟战斗，比较各种武器组合和装备，并计入[[reacoes|元素反应]]、英雄技能和[[conjuntos#dono|整套效果]]。只要英雄自己的套装是最佳选择或与之接近，推荐配装就会使用它；如果不是，文中会说明。

**新手起步**的装备在任意裂隙第 6 阶以前就能获得，新游戏一开始就有这些配装的武器，但[[armas#conseguir|初始武器]]始终为 1 级：掉落同款后请逐一替换，并提升新的那把。只有**圣物配装**需要[[dificil#reliquias|困难模式]]的掉落。

请在背包里为英雄换上整套配装。只要每位英雄都[[equipamentos#limite|达到使用等级]]，同一件物品就可以给多位英雄使用，而[[equipamentos#uso|锁定]]配装中的部件可以避免误拆。

每套配装中，**每秒伤害**是普通攻击与技能对一名站着不动的敌人的伤害之和，旁边的数字已计入两把武器的反应；**可承受伤害**是敌人总共要打出多少伤害才能击倒你，已计入减伤。

英雄到 39 级时技能树全部点满，30 级的配装可以一直用到 50 级。` +
heroi('zh', 'guerreiro', '[[guerreiro|穆尔丹]]的生命值是四人中最高的，使用任何武器伤害都提高 10%。') + heroi('zh', 'arqueira', '[[arqueira|泽菲拉]]移动最快，初始就有 12% 的暴击率，但比较脆弱。') +
heroi('zh', 'maga', '[[maga|露米拉]]的生命值最低，武器技能的冷却时间最短。') + heroi('zh', 'arcano', '[[arcano|塞弗伦]]的闪避冷却最短，技能树能提高攻击速度和双重技能的概率。') + `

== 物品该升到多少级 == itens
本页配装中的物品都与英雄同级。[[equipamentos#limite|等级限制]]允许物品最多高出 10 级：30 级英雄可以使用最高 40 级的物品。
* 把所有物品升到上限，伤害会提高 13% 至 23%，生存能力提高 12% 至 23%，具体取决于配装。想看自己的数值，请在模拟器中打开配装，并点击**全部设为上限**。
* 如果一次只能提升一件，请先提升完成反应的那把武器，因为攻击和反应效果都按它的等级计算。
* **Fundir tudo**（全部融合）不会动用正在使用的物品。请在每件物品的详情中逐一提升：有同款时用 **Fundir** 按钮，否则[[equipamentos#materiais|用材料升级]]。
* 我们用达到上限的物品重新计算过，这些选择依然适用。

== 材料该用在哪里 == gastar
武器消耗晶屑，装备消耗石头、水晶和精华，两者互不影响，可以同时提升。以下数字来自本页的 16 套配装，每次只把一件物品提升 10 级。
! 物品 | 提升 10 级的效果
| 武器 | 手持时伤害提高 13% 至 17%
| 头盔 | 生存能力提高 6% 至 11%
| 护甲 | 生存能力提高 4% 至 12%
| 护符 | 伤害提高 1% 至 3%
| 靴子 | 生存能力最多提高 2%，另外提高速度

* **装备：**先提升头盔和护甲，靴子留到最后。
* **武器：**先提升完成反应的那一把。一种元素的晶屑不能用于其他元素，所以第二把武器不会与它争夺材料。
* **10 级时的花费：**从 10 级升到 20 级，稀有武器约需 120 个 10 级晶屑，稀有装备需要 160 点。
* **30 级时的花费：**从 30 级升到 40 级，史诗武器约需 180 个 30 级晶屑，史诗装备需要 292 点。
* **还缺套装部件？**请留出 240 点用于[[dificil#encomenda|订制]]。整套效果只有穿齐 4 件才会生效。

== 数值没有体现的部分 == limites
* 模拟战斗使用与英雄同级的物品，并且是在等级限制出现之前进行的。
* 计算以一名站着不动的敌人为准，多段技能的伤害为估算值。
* 燃烧、碎裂和英雄技能不计入每秒伤害，但已计入模拟战斗。
* 模拟战斗是本维基自己的模型，其中的玩家会失误，反应也需要时间。目前还没有人用每一套配装通关裂隙来作比较，所以它们是不错的起点，并非最终答案。
* 数值取自游戏 ${WIKI.jogo.versao} 版，可能随平衡调整而变化。
` };
P.pt.paginas.maisusadas = { t: 'Builds mais usadas', s: 'As que os jogadores montam, na ordem dos votos', ficha: [], x: `
Aqui ficam as builds enviadas pelos jogadores. As que recebem mais votos aparecem primeiro. Para sugestões da própria wiki, veja as [[recomendadas]].

**Dano suportado** é quanto dano os inimigos precisam causar para derrubar você, já contando a redução de dano.
$ votos

== Como funciona a votação == regras
* Cada pessoa tem um voto por build e pode tirar quando quiser.
* Enviar uma build já conta como o seu voto. Se ela já estiver na lista, seu voto soma com os que ela tem.
* Duas builds iguais viram uma só. A situação da luta não conta.
* Uma build que perde o último voto sai da lista.
* A lista não mostra nomes. O voto fica ligado à sua conta só para ninguém votar duas vezes.
` };
P.en.paginas.maisusadas = { t: 'Most used builds', s: 'What players put together, sorted by votes', ficha: [], x: `
These are the builds sent in by players. The ones with the most votes come first. For the wiki’s own suggestions, see [[recomendadas]].

**Damage you can take** is how much damage enemies need to deal to bring you down, with damage reduction already counted.
$ votos

== How voting works == regras
* Each person gets one vote per build and can remove it at any time.
* Sending a build counts as your vote. If it’s already on the list, your vote adds to the ones it has.
* Identical builds become one. The fight situation doesn’t count.
* A build that loses its last vote leaves the list.
* The list doesn’t show names. Your vote is tied to your account only so nobody votes twice.
` };
P.zh.paginas.maisusadas = { t: '热门配装', s: '玩家搭配的方案，按票数排列', ficha: [], x: `
这里是玩家提交的配装，票数最多的排在最前面。想看本维基自己的建议，请见[[recomendadas]]。

**可承受伤害**是敌人总共要打出多少伤害才能击倒你，已计入减伤。
$ votos

== 投票规则 == regras
* 每人对每套配装只有一票，可以随时取消。
* 提交配装即视为投出你的一票。如果榜单上已有这套配装，你的一票会累加上去。
* 相同的配装会合并为一套。战况设定不影响判断。
* 失去最后一票的配装会从榜单上消失。
* 榜单不显示名字。投票与账号关联，只是为了防止重复投票。
` };

// ---- entradas em outras páginas
P.pt.inicio.arsenalP.push(['recomendadas', 'Quatro para cada herói, com o motivo de cada escolha.'], ['reacoes', 'Quinze encontros de elementos, um para cada dupla de armas.'], ['maisusadas', 'As que os jogadores montam. Vote nas suas favoritas.'], ['centelhas', 'Os 32 bônus da partida e as 10 especiais que nascem deles.']);
P.en.inicio.arsenalP.push(['recomendadas', 'Four for each hero, with the reason behind every choice.'], ['reacoes', 'Fifteen element pairs, one for each weapon combination.'], ['maisusadas', 'What players put together. Vote for your favorites.'], ['centelhas', 'The 32 bonuses of a run and the 10 special ones they create.']);
P.zh.inicio.arsenalP.push(['recomendadas', '每位英雄四套，并说明选择理由。'], ['reacoes', '十五种元素相遇，由你的两把武器决定。'], ['maisusadas', '玩家搭配的方案，为你喜欢的投票吧。'], ['centelhas', '一局之中可能出现的 32 种加成，以及由它们融合而成的 10 种特殊星火。']);
var liga = { pt: 'Para ideias de armas e pontos, veja as [[recomendadas#@|builds recomendadas de %]].', en: 'For weapon and point ideas, see the [[recomendadas#@|recommended builds for %]].', zh: '武器和加点思路见[[recomendadas#@|%的推荐配装]]。' };
Object.keys(liga).forEach(function (l) {
  ['guerreiro', 'arqueira', 'maga', 'arcano'].forEach(function (h) { var p = P[l].paginas[h]; p.x = p.x.replace(/(\$ heroi [a-z]+\n\n[^\n]+)/, function (m) { return m + ' ' + liga[l].replace('@', h).replace('%', p.t); }); });
  P[l].paginas.builds.x = P[l].paginas.builds.x.replace(/\n\$ builds/, { pt: ' Se preferir partir de uma pronta, veja as [[recomendadas]] ou as [[maisusadas]].', en: ' To start from a finished one, see [[recomendadas]] or [[maisusadas]].', zh: '想从现成的方案开始，请见[[recomendadas]]或[[maisusadas]]。' }[l] + '\n$ builds');
});
})();
