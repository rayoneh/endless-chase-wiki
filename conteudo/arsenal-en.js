// Weapons, gear, skills, and builds in American English. Numbers come from dados.js through the "$ block" lines (arsenal.js).
(function () {
var t = WIKI.textos.en;
t.ui.cats.jogo = 'The game'; t.ui.cats.arsenal = 'Arsenal'; t.ui.cats.combate = 'Skills and builds';
t.ui.itens = 'Weapons, gear, and skills';
t.ui.j = {
  tipo: 'Type', dano: 'Damage', ritmo: 'Hits per second', ritmo_c: 'Hits/s', alcance_c: 'Reach', alcance: 'Reach', critico: 'Crit', andar: 'Movement', normal: 'normal', luta: 'Range', longe: 'Ranged', perto: 'Melee',
  favorita_de: 'Favored by', inicial: 'Starting weapon', conjuntos: 'Sets', ate: 'to', encontro: 'Pair', reacao: 'Reaction', peca: 'Piece', da: 'Gives', n1: 'Level 1 common', n50: 'Level 50 legendary', atualizacao: ' (update %)', degrau: 'Step', enche: 'Hits to mark', heroi: 'Hero', nivel_item: 'Item level',
  r_efeito: 'Damage to each enemy: % of the skill of the weapon that completed the pair.', r_conj: 'Set: %', r_golpes: 'Hits', r_armas: 'Weapons', inteiro: 'With all 4 pieces, on %:', inteiroT: 'the reaction gets % stronger.',
  eco: 'Echo', eco_faz: 'What changes', eco_pontos: 'Points', objetivo: 'Goal', premio: 'Fragments', segredo: '(secret)', e_peca: '+ 1 epic piece',
  peca_da: { Capacete: 'Health', Armadura: 'Less damage taken', Botas: 'Move speed', Amuleto: 'Critical chance' },
  vida: 'Health', no_nivel: 'at level %', da_arma: 'weapon only', rec_skill: 'Skill cooldown', rec_esquiva: 'Dodge cooldown', favoritas: 'Favored weapons',
  camada: 'Tier %', aberta: 'open from the start', abre: 'opens after % points spent', ativa: 'Active', passiva: 'Passive', recarga: '% s cooldown', gratis: 'level 1 is free', skill_de: 'Skill: %',
  dano_de: '% of weapon damage', por_acerto: ' per hit', salto: ', 8% less with each jump', dobra: ', or @ below 40% health', dura: ', over % s',
  el: {
    Fogo: ['10% more damage. The skill burns: 30% of your damage per second for 3 s.', 'In hand: hits harder.'], Terra: ['15% more damage. The skill fractures: the target takes 25% more from everything for 3 s.', 'In hand: a little slower and heavier.'],
    Vento: ['The skill knocks enemies far back.', 'In hand: 9% faster hits and a 2% lighter step.'], Gelo: ['The skill freezes for 1.5 s, or a quarter of that on bosses.', 'In hand: 10% more reach.'],
    Agua: ['The skill soaks for 5 s, and the next Lightning hit deals 50% more.', 'In hand: the skill comes back 15% sooner.'], Raio: ['The skill slows enemies by 50% for 3 s.', 'In hand: 5% more crit chance.']
  }
};
var tipo = function (nome, sub, abre, joga, dicas) { return { t: nome, s: sub, ficha: [], x: abre + '\n\n== Playstyle ==\n' + joga + '\n\n' + dicas.map(function (d) { return '* ' + d; }).join('\n') + '\n\n== List ==\nThe first damage number is for a level 1 common weapon, the second for a level 50 legendary. Tap a set name to see its other pieces.\n$ arma ' }; };
var P = {
armas: { t: 'Weapons', s: 'The 10 types, the 6 elements, and how damage works', ficha: [['Types', '10'], ['Elements', '6'], ['Common', '60'], ['Set weapons', '12'], ['Per run', '2'], ['Max level', '50, up to 10 above the hero']], x: `
**Weapons** in Endless Chase are memories of old fights given form. Each one pairs a type, which decides how it hits, with an [[elementos|element]], which changes one detail and the skill. There are 60 common combinations plus 12 [[conjuntos|set]] weapons, and no two of them share a skill.

== Types ==
Reach and speed shape a fight as much as damage does. Tap a type to see its weapons.
$ tipos

Numbers are for a level 1 common weapon, before the hero and the element are counted.

== Elements == elementos
Basic hits only deal damage. The [[skills|weapon skill]] is what applies the element’s effect, every time it lands.
$ elementos

== Reactions == reacoes
Every pair of different elements makes a **reaction**, 15 in all. Hits from one weapon mark the enemy, and a hit from the other completes the pair: it lands 30% harder and sets off that reaction’s effect. That is why you pick your two weapons together. The [[reacoes|Reactions]] page explains each one.

== How damage is calculated == dano
Everything below multiplies the type’s damage:
* **Element:** Fire adds 10%, and Earth adds 15%.
* **Weapon level:** 2% per level after the first. At 50 it nearly doubles. It only counts up to the [[equipamentos#limite|hero’s limit]].
* **Rarity:** 8% per tier. A legendary hits 24% harder than a common.
* **Hero level:** another 2% per level.
* **Hero:** [[guerreiro|Murdan]] hits 10% harder with everything, and each hero gets 15% more from their favored weapons.
* **Set weapons:** those from Rift sets hit 10% less in exchange for attributes. Relics lose nothing.
* **A set in its owner’s hands:** 15% more, for both the Rift set’s weapon and the relic.

Each hit lands somewhere between 92% and 108% of that value. A critical hit deals one and a half times as much. To run the math with your own gear, use the [[builds|build planner]].

== How to get them == conseguir
* **From the start:** in a new game, your bag already holds 10 weapons, one of each type. The first time you play a hero, they enter the Rift with [[reacoes#comeco|two that already react]].
* **Starting weapons never change:** those 10 carry a padlock and always stay at level 1. They can’t be leveled up, fused, or dismantled, so no hero is ever left without a weapon. For a stronger one, level up a matching weapon you find. If you started before update 13, yours don’t follow this rule.
* **Bosses:** every Rift boss drops at least one, and two from step 10 on. Its level follows your hero’s level and the step.
* **Fragments:** 3 of the same element and level become a weapon of that level. The type is random, and the weapon goes to your bag.
* **Fusion:** two weapons with the same type, element, and set become one. It keeps the higher level plus one, and the better rarity. No fusion goes past the [[equipamentos#limite|level limit]].
* **Materials:** fragments of the same element also raise a weapon’s level, with no need for a duplicate. See [[equipamentos#materiais|Leveling with materials]].
* **Relics:** 4 weapons only drop from bosses in [[dificil|hard mode]]. See [[conjuntos#reliquias|Sets]].
* **Dismantling:** a spare weapon turns into fragments of its element and level: 1, or 2 if it is epic or legendary. You always keep at least two different weapons.

Each hero keeps their own weapons. See how that works in [[equipamentos#uso|Gear]].

== Picking your weapons == escolher
Each hero enters a Rift with 2 weapons, no more and no fewer. Pick two different elements, so every fight has a [[reacoes|reaction]] ready.
* **Swap and hit:** one tap on the other weapon swaps to it and attacks. Its button shows the reaction it would cause on the nearest enemy.
* **Gold star:** the weapon is one of the hero’s favored types and hits 15% harder with them. The star shows in the bag and on the Rift screen.
* **Green arrow:** the weapon deals more damage per second than the one in hand. The arrow only counts basic hits, not the skill.
* **Sorting and filtering:** the bag sorts by level, element, type, or match with the hero. The filter narrows it down to certain types or elements, matching weapons, or unused ones.
* **Padlock with “herói” (hero) and a number:** the weapon is above the [[equipamentos#limite|limit]]. The number is the level your hero needs to use it.

== Tips ==
* All your weapons share one skill cooldown. Swapping doesn’t reset it.
* A swing from any melee weapon erases ordinary enemy shots within its reach.
* Stay far from every enemy for too long and the nearest one will take a quick shot at you.
` },
espada: tipo('Sword', 'Balanced at everything', `
The **sword** is the middle ground among the weapons of Endless Chase. It doesn’t have the most damage, the longest reach, or the fastest swing, but it doesn’t charge you anything for that either.`,
'It hits every enemy around you with each swing and leaves your movement alone. No weapon is easier to fit into a build.',
['It is favored by both [[guerreiro|Murdan]] and [[arcano|Cyfren]], and each of their sets includes one.', 'The Ice sword keeps three blades spinning around you, which pays off against a boss that won’t move.', 'Void Cut pulls a whole group into one spot. Pair it with a weapon that hits an area.']),
lanca: tipo('Spear', 'The longest of the melee weapons', `
The **spear** outreaches every other melee weapon: 3 meters, against the sword’s 1.8.`,
'That extra room lets you hit and step away before the enemy swings. The price is moving 3% slower.',
['The Ice spear reaches 3.3 meters, the longest reach of any melee weapon.', 'The Lightning spear cuts straight across the room. Wait for enemies to line up.', 'Bastion Spear shields you for a moment before it explodes, and it lowers the damage you take.']),
adaga: tipo('Dagger', 'Fast and full of crits', `
The **dagger** strikes 4 times per second with a 15% critical chance, the highest of any weapon.`,
'It is short, so you have to be brave enough to stay close. In return you move 4% faster, and its crits climb quickly in the right build.',
['In [[arqueira|Zefira]]’s hands, a Lightning dagger starts at a 32% critical chance.', 'It takes 4 hits to mark an enemy for a [[reacoes|reaction]], but it lands 4 per second. Anything that works per hit, such as [[centelhas#toque|Elemental Touch]], is worth more on a fast weapon.', 'Frost Thorn is made to end fights: its skill doubles against enemies who are low on health.']),
machado: tipo('Axe', 'Heavy, but still nimble', `
The **axe** hits nearly twice as hard as the sword, and its speed falls between the sword and the hammer.`,
'Every swing counts with this one. You move 8% slower, and a miss is expensive.',
['The Lightning axe’s skill isn’t a hit at all: it is 4 seconds of attacking 60% faster.', 'The Wind axe spins four times while you walk, great for crossing a crowd.', 'The Ice axe is the best choice for landing the last blow on a boss.']),
martelo: tipo('Hammer', 'The hardest hit, and the slowest', `
The **hammer** deals 56 damage per hit, the most of any type, but it only swings once every 1.2 seconds.`,
'Each blow halves the target’s speed for a moment. You pay for it too: you move 14% slower, the worst penalty of any weapon.',
['Because it hits so hard at once, it is excellent with [[centelhas#primeiro|First Strike]]. And a single blow marks the enemy for a [[reacoes|reaction]].', 'The Lightning hammer plants a rod that keeps attacking while you back away.', 'Attack speed, like the bonus on [[conjuntos#arcano|Rift Core]], shortens the wait between blows, which is its weak spot.']),
foice: tipo('Scythe', 'Sweeps wide and gives health back', `
The **scythe** sweeps all around you with a reach of 2.3 meters. Every 5 swings that connect heal 1% of your health.`,
'It swings as fast as the spear and doesn’t slow you down. The healing is small but steady, and it adds up in long fights.',
['It is favored by [[maga|Lumira]], who uses her skill more often than anyone else.', 'The Fire scythe keeps two blades circling for 5 seconds.', 'The Earth scythe heals more the more enemies it hits, up to four.']),
manopla: tipo('Gauntlet', 'The fastest, right up close', `
The **gauntlet** lands more than 5 punches per second. It has the lowest damage per hit and the shortest reach of any weapon.`,
'This one is for players who like to stay on top of their target. In return for the risk you move 6% faster, the best movement bonus there is.',
['Its skill multiplies damage more than any other weapon’s, because the basic hit is so light. The Fire gauntlet throws 8 punches at one target.', 'It is favored by [[arcano|Cyfren]], who can dodge almost nonstop.', 'Like the dagger, it makes the most of anything that works per hit.']),
cajado: tipo('Staff', 'Fires its own element', `
The **staff** launches a projectile of its element: a fireball, a jet of water, an ice spike, a rock, a gust, or a bolt of lightning.`,
'It reaches 4.5 meters and hits almost as hard as the sword, but each shot only hits one enemy. For crowds, rely on the skill.',
['It has more set weapons than any other type: three.', 'Tornado, from the Wind staff, follows enemies and is one of the best skills against a single target.', 'With [[maga|Lumira]], a Water staff brings its skill back in 3.2 seconds, the shortest wait in the game without any bonuses.']),
arco: tipo('Bow', 'Safe and far away', `
The **bow** shoots from 5.2 meters away with a 10% critical chance. Each arrow hits the first enemy in its path.`,
'There is a short draw before each shot, so aim slightly ahead of anything that is running. Distance gives you time to read attacks, but nothing you do will erase enemy shots.',
['Don’t camp in a corner: get too far from everyone and you become the target of a quick shot.', 'The Water bow releases 5 arrows that chase enemies, handy when you can’t aim.', 'Whispering Bow has a bonus on the first hit. Spread your arrows around before focusing on one enemy.']),
besta: tipo('Crossbow', 'The longest and heaviest shot', `
The **crossbow** reaches 6 meters, farther than any other weapon, and each bolt goes through up to 3 enemies.`,
'It reloads slowly, one shot every 1.25 seconds, and makes you 6% slower. The trick is lining up your targets.',
['The Earth crossbow sets up a second one that fires on its own for 6 seconds. Each shot is weak, but it fractures the target, who then takes 25% more from everything.', 'The Wind crossbow fires 6 bolts without reloading.', 'Like the bow, it can’t erase shots. Bring a melee weapon along.']),
equipamentos: { t: 'Gear', s: 'Helmet, armor, boots, and amulet', ficha: [['Slots', '4'], ['Rarities', '4'], ['Max level', '50'], ['A hero can use', 'Up to 10 levels above their own'], ['Defense cap', '75%']], x: `
**Gear** is the four pieces a hero wears. Each slot does exactly one job, and its value grows with level and rarity. You keep your gear between runs, even when the hero falls, and each hero has their own.

== Pieces ==
$ pecas

Pieces from common and Rift [[conjuntos|sets]] have values 5% to 10% lower than these and carry attributes instead. Relic pieces carry attributes without losing anything.

Damage reduction stacks with abilities and [[centelhas|embers]] but stops at 75%. A quarter of every hit always gets through.

== Rarity == raridade
The step decides the odds of each rarity, for gear and weapons alike.
$ raridades

For common pieces found in Rifts, the name tells you the rarity: leather or stone for commons, iron, swift, or crystal for rares, and names like Arcane Crown and Guardian’s Armor for epics and legendaries.

== How to get it == conseguir
* **Bosses:** they drop one piece, two from step 6 on, and three from step 12 on. In [[dificil|hard mode]] they may also drop a [[conjuntos#reliquias|relic]].
* **Elite portal:** when a room ends with two portals, the elite one adds a piece to the reward.
* **Forge:** at camp, 3 stones or 3 crystals become a piece between levels 1 and 3. One essence plus 2 stones or crystals becomes one between levels 5 and 7. The slot is random, and two buttons forge everything your materials allow at once.
* **Fusion:** two pieces with the same slot, set, and rarity become one, at the higher level plus one. See [[equipamentos#fusao|Fusion]].
* **The [[fugitivo|Fugitive]]:** catching them in a chase may earn you a piece.

Spare pieces can be dismantled in your bag. A common gives 1 stone, a rare 1 crystal, an epic 2 crystals, and a legendary 1 essence. The automatic pick of spares never includes [[conjuntos#reliquias|relics]]. It also keeps the weaker item when a hero you already play can’t use the stronger one yet.

== Level limit == limite
Each hero can use weapons and gear up to **10 levels above their own**. At level 1, that means up to 11. At 25, up to 35. From level 40 on, they can use anything.
! Mark on the item | What it means
| Red padlock, “herói 35” | You can’t use it yet. The hero needs to reach level 35.
| Gold band, “vale 40” | It was already equipped before the limit existed. It stays in place but counts as level 40.

* An item with the gold band counts in full again once the hero reaches the level it asks for. If you take it off before that, you can only put it back once they get there, and the Rift screen asks for a second tap to confirm.
* Drops come at the hero’s level, plus 1 for every 2 steps. In the 15 steps of a Rift, everything can be used right away. From step 23 of [[dificil|hard mode]] on, something above the limit may drop: keep it until your hero gets there.
* A new hero is never left without weapons. If yours are above their limit, the game hands over [[reacoes#comeco|the starting pair]] at level 1.

== Fusion == fusao
The **Fundir** (fuse) tab in the bag lists the possible pairs. One disappears, and the other goes up 1 level.
* **How far it goes:** no fusion goes past the hero’s limit. If a lower-level hero also uses the item, their limit is the one that counts.
* **Fundir tudo (fuse all):** only combines what is stored. It leaves alone anything a hero is using.
* **One at a time:** to raise something you are using, tap it and use the **Fundir** button.
* **Fusão parada (fusion on hold):** this note appears when there is a pair but the result would go past the limit. It says which hero’s limit it is.
* An item that has reached the limit, or level 50, no longer blocks the fusion of its lower-level twins.
* The [[armas#conseguir|starting weapons]] of a new game can’t be fused. For your first fusion, find two matching weapons.

== Leveling with materials == materiais
You can raise the level of any weapon or piece of gear by spending materials, with no need for a duplicate. Tap the item in your bag: its card shows the cost of the next level and the highest level your materials can pay for.
* The [[equipamentos#limite|limit]] is the same as for fusion: up to 10 levels above the hero, and never past 50.
* Only the level changes. Rarity stays the same.
* It works on items in use, and on [[conjuntos#reliquias|relics]] too.
* The game spends the materials worth the least first.

=== Weapons ===
They use fragments of their own element. Each fragment is worth its level: 2 at level 10 pay the same as 1 at level 20. The table shows how many fragments of the weapon’s level the next level costs.
$ custo arma

=== Gear ===
It uses points: a stone or a crystal is worth 1, and an essence is worth 3. You can mix them. The table shows how many points the next level costs.
$ custo peca

Dismantling gives back far less than leveling costs, so keep anything another hero might still use.

== In use and locked == uso
Each hero has their own weapons, 2 at a time, and 4 pieces of gear, and they are the same at camp and in the Rift.
* **First time:** a hero you have never played starts with no gear, and gets a pair of weapons when entering a Rift. Equip the gear in the bag before you head out.
* **Switching heroes:** tap the hero’s name at the top of the bag and pick another one from the list.
* **Sharing:** the same item can serve more than one hero, since only one plays at a time. Each hero only uses items up to their own [[equipamentos#limite|limit]], so a strong piece waits for the lower-level heroes.
* **In use:** the face in the corner of an item shows who has it equipped. While someone is using it, it can’t be dismantled or used up in a fusion.
* **Locking:** the lock button on an item’s card puts a padlock on it. The effect is the same, until you unlock it. The padlock on [[armas#conseguir|starting weapons]] can’t be removed.
* **Comparar (compare):** on the card of a stored item, this button puts its numbers next to the one in use, with the better one in green. For weapons, you choose which of the two to compare with. You can swap right there.
* **Tap and hold:** shows the item’s name, level, and rarity, in the bag and when picking weapons for a Rift.
` },
conjuntos: { t: 'Sets', s: 'Gear and weapons with attributes of their own, from commons to relics', ficha: [['Number', '14'], ['Pieces in each', '4'], ['Effect with all 4', 'Only the hero’s own set'], ['Rarest', 'The 4 relics']], x: `
**Sets** are pieces of gear that carry attributes on top of their main value. Any hero can wear any piece, and you can mix them. Only one case rewards wearing all four: a Rift set, on its own hero, makes that hero’s [[reacoes|reaction]] stronger and gives it an extra effect.

== Groups == grupos
! Group | Where it drops | Main value
| Early commons | Any Rift, steps 1 to 6 | 5% lower
| Mid commons | Any Rift, steps 5 to 11 | 5% lower
| Rift sets | Only in that hero’s Rift, at any step | 10% lower
| Relics | Hard mode bosses only, in the owner’s Rift | The same

== How they work == regras
* The main value of a piece from a common or Rift set, such as a helmet’s health or a weapon’s damage, is slightly lower than on a matching piece without a set. The table shows by how much.
* In return it carries one or two attributes, which grow 1.2% per level and 15% per rarity tier.
* A weapon’s attributes only count while it is in your hand. Those on gear always count.
* The chance that an item belongs to the Rift’s own set is 32% at step 1 and rises to 60% at step 15. Of the remaining gear, half comes from a common set, up to step 11.
* Missing a piece of the Rift set? In hard mode you can place an [[dificil#encomenda|order]] and choose its slot.

== In the owner’s hands == dono
* Rift sets and relics have an owner. With that hero, attributes are worth 35% more and the weapon hits 15% harder.
* On any other hero, a Rift set is worth 30% less. Relics just go without the bonus.
* With all 4 pieces of the Rift set, on its owner, one reaction gets 50% stronger and gains an effect. Weapons don’t count toward the 4, but they are what causes the reaction: bring both elements.

== Relics == reliquias
* Each hero has one, with 4 pieces and 1 weapon with its own skill. They have the highest attributes in the game.
* They have no effect for wearing all four. You can use one piece, two, or all of them.
* They only drop in [[dificil|hard mode]], in the owner’s Rift: a 10% chance from the first boss of the climb, plus 5% for each boss in a row, up to 30%.
* They are always epic or legendary. The game hands out the missing ones first, so duplicates only show up once the set is complete.
* An [[dificil#encomenda|order]] has a 5% chance of coming as a relic, in the slot you chose.

In the lists below, the two numbers on each attribute are for a level 1 common piece and a level 50 legendary. For sets with an owner, they already count that hero’s bonus.

== Road Dust == andarilho
Common set, from steps 1 to 6 of any Rift. Walk farther and get there in one piece.
$ conjunto andarilho

== Wrought Iron == ferro
Common set, from steps 1 to 6 of any Rift. Simple, heavy, and reliable.
$ conjunto ferro

== First Spark == faisca
Common set, from steps 1 to 6 of any Rift. Hit first and hit more.
$ conjunto faisca

== Gentle Thunder == trovoada
Common set, from steps 5 to 11 of any Rift. Quick hits, full of element.
$ conjunto trovoada

== Coral Garden == coral
Common set, from steps 5 to 11 of any Rift. Skills that come sooner and hit harder.
$ conjunto coral

== Ash and Steel == cinza
Common set, from steps 5 to 11 of any Rift. For those who came for the boss.
$ conjunto cinza

== Crimson Bulwark == guerreiro
[[guerreiro|Murdan]]’s set, from the [[clareira]]. Take the hit, then give it back.
$ conjunto guerreiro

== Eye of the Woods == arqueira
[[arqueira|Zefira]]’s set, from the [[floresta]]. High crits and a deadly first shot.
$ conjunto arqueira

== Astral Veil == maga
[[maga|Lumira]]’s set, from the [[astral]]. Strong abilities, over and over.
$ conjunto maga

== Living Rift == arcano
[[arcano|Cyfren]]’s set, from the [[arcana]]. Dodge, cut, and never stop.
$ conjunto arcano

== The Last Wall == muralha
[[guerreiro|Murdan]]’s relic. It only drops from bosses in the [[clareira]], in hard mode. Nobody gets past here, not even the boss.
$ conjunto muralha

== Moonlight Hunt == luar
[[arqueira|Zefira]]’s relic. It only drops from bosses in the [[floresta]], in hard mode. One sure shot, then vanish into the dark.
$ conjunto luar

== Broken Constellation == constelacao
[[maga|Lumira]]’s relic. It only drops from bosses in the [[astral]], in hard mode. One skill leads to the next.
$ conjunto constelacao

== Between Two Worlds == travessia
[[arcano|Cyfren]]’s relic. It only drops from bosses in the [[arcana]], in hard mode. Every enemy down makes the next hit worse.
$ conjunto travessia
` },
habilidades: { t: 'Hero abilities', s: 'Each hero’s tree, with 4 actives and 4 passives', ficha: [['Per hero', '4 actives and 4 passives'], ['Max level', '5'], ['Points', '1 per hero level'], ['Actives per run', '2']], x: `
Each hero has a tree of eight **abilities**. Actives are moves with their own button, on top of the [[skills|weapon skill]]. Passives work all the time.

== How it works == regras
* Each hero level gives 1 point. The first level of the first active is free.
* Tiers open after 3, 8, and 14 points spent.
* You can bring 2 actives into a Rift. Every passive you have learned counts.
* Points are spent in the abilities tab of the bag or on the Rift screen.
* You can reset the tree whenever you like, at no cost.
* At level 39 the tree is complete.

Active damage is based on the weapon in your hand and can’t crit. When numbers are separated by slashes, each one is a level of the ability.

== Murdan == guerreiro
[[guerreiro|Murdan]] gets more dangerous the more punishment he takes.
$ arvore guerreiro

== Zefira == arqueira
[[arqueira|Zefira]] lives on crits and distance.
$ arvore arqueira

== Lumira == maga
[[maga|Lumira]] has the strongest actives and knows how to protect herself.
$ arvore maga

== Cyfren == arcano
[[arcano|Cyfren]] bends space, time, and his own dodge.
$ arvore arcano
` },
skills: { t: 'Weapon skills', s: 'One for every weapon, 72 in all', ficha: [['Number', '72'], ['Cooldown', '3.8 to 6 s'], ['Applies the element', 'Always']], x: `
A **skill** is the special move of the weapon in your hand. Every weapon has its own, and it always applies its [[armas#elementos|element]]’s effect when it lands.

== How they work == regras
* The cooldown depends on the hero: 6 seconds for [[guerreiro|Murdan]] and [[arqueira|Zefira]], 5 for [[arcano|Cyfren]], and 3.8 for [[maga|Lumira]].
* Water weapons come back 15% sooner.
* Skills that turn into a shield, from Bastion Spear, the Water Hammer, and the Ice Gauntlet, take at least 6 seconds to come back.
* All your weapons share a single cooldown.
* Using a skill with nobody nearby still spends it.

Damage is shown as a share of weapon damage. “6 × 86%” means six hits, each worth 86% of a basic hit. How many of them land depends on where the enemy is.

` + ['Espada', 'Lanca', 'Adaga', 'Machado', 'Martelo', 'Foice', 'Manopla', 'Cajado', 'Arco', 'Besta'].map(function (k) { return '== ' + WIKI.itens.en.tipos[k] + ' == ' + k.toLowerCase() + '\n$ skills ' + k; }).join('\n\n') },
centelhas: { t: 'Embers', s: 'The 32 powers a Rift lends you during a run, and the 10 born from them', ficha: [['Common', '32'], ['Special', '10'], ['Families', '4'], ['Per run', 'Up to 6'], ['Max level', '5'], ['Per step', '2']], x: `
**Embers** are a gift from the [[fendas|Rift]] to those passing through. They only last for that run: when the hero falls or goes back, they stay behind.

== How they work == regras
* They appear after the first and third rooms of each step. You pick one of three, or none.
* You can hold 6 different ones. After that, only upgrades to the ones you have will appear.
* Picking the same ember again raises its level, up to 5.
* If you start from a higher step, you choose the embers you would have earned so far before going in.
* Live Coals only appears if you bring a Fire weapon. Chain Reaction and Sharp Swap only appear if you bring two weapons that [[reacoes|react]].

== Joining two == unir
Every ember belongs to a family: Strike, Magic, Body, or Rhythm. If you catch the [[fugitivo|Fugitive]] in a race, you can join two of them, and a **special** ember is born.
* The families of the two decide which special ember you get. Both disappear, which frees up a slot.
* The special ember is born 1 level above the better of the two. From step 9 on, 2 levels above.
* If you already have that special ember, it goes up 2 levels.
* Instead of joining, you can raise one ember by 1 level, or save the union and use it later from the pause menu.
* A special ember can level up in later picks, but it never shows up as a new one and can’t be joined again.

In the lists, the numbers separated by slashes are levels 1 to 5.

== Special == especiais
$ especiais

== Strike family == golpe
$ centelhas golpe

== Magic family == magia
$ centelhas magia

== Body family == corpo
$ centelhas corpo

== Rhythm family == ritmo
$ centelhas ritmo
` },
versoes: { t: 'Version history', s: 'What came with each version, newest first', ficha: [['Current version', '1.15'], ['Online update', '13'], ['This wiki follows', '1.15 with update 13']], x: `
These are the changes to **Endless Chase** that affect what this wiki explains. The game shows the full list under the **Histórico** (history) button, near the version on the title screen.

== How the game updates itself == atualizar
* When it opens, the game looks for an update and downloads only what changed. The title screen shows the progress.
* The update takes effect once you close the game and open it again.
* Without internet, the game opens as usual. If an update makes it crash, the update is undone automatically.
* The corner of the title screen shows the version and the number of the installed update.

== 1.15, updates 12 and 13 == quinzetreze
* The normal climb now ends at step 15. The bag goes straight to your inventory, and the game asks whether you want to [[subida#quinze|start hard mode]] or go back.
* Endless in normal mode is gone. Your old record is kept, and if you had stopped in the middle of one, you get the whole bag.
* One of the secret [[objetivos|goals]] belonged to Endless and moved to hard mode. If you had already completed it, it stays completed.
* In new games, the [[armas#conseguir|starting weapons]] always stay at level 1 and never leave your bag.

== 1.15, updates 10 and 11 == quinzeonze
* Weapons and gear can be leveled up [[equipamentos#materiais|with materials]], with no need for duplicates.
* [[dificil#encomenda|Orders]] in hard mode: choose a piece, pay with materials, and pass a trial that goes against your habits.
* The invisible barrier around holes is half as wide. When you walk straight into an edge or a rock, the hero slides to the side instead of getting stuck.

== 1.15, updates 8 and 9 == quinzenove
* Each hero can use weapons and gear up to 10 levels above their own. See [[equipamentos#limite|Level limit]].
* **Fundir tudo** (fuse all) no longer touches what is in use, and no [[equipamentos#fusao|fusion]] goes past the hero’s limit.
* A level 50 weapon or piece no longer blocks the fusion of its lower-level twins.
* The bag has a **Comparar** (compare) button. Tapping and holding an item [[equipamentos#uso|shows its name]].

== 1.15, updates 6 and 7 == quinzesete
* [[subida#auto|Auto]] fights your way, using what the game has [[jogar#aprende|learned]] about each hero.
* In [[dificil#leem|hard mode]], enemies read the way you play and get smarter at steps 4, 8, and 13.
* The start of hard mode is now medium and the same for all four heroes.
* The bag has a list for switching heroes and a tab for abilities. In a Rift, the hero’s own weapons show up first.

== 1.15, update 5 == quinzecinco
* Everything you find on a climb goes into the [[subida#bolsa|bag]] and is at risk. After each boss, you can go back with all of it or keep going.
* If you fall, you lose the materials and half of the climb’s experience, and save 1 in every 5 items.
* An endless [[dificil|hard mode]] in each Rift, for anyone who has cleared its step 15. Echoes became options inside it.
* Stronger [[conjuntos#reliquias|relics]], which now only drop in hard mode.
* The game started [[jogar#aprende|learning how you fight]].

== 1.15, updates 1 to 4 == quinzequatro
* The mark for [[reacoes#marca|reactions]] now fills up with hits: 4 from fast weapons, 2 from medium ones, 1 from heavy ones. The skill fills it at once.
* Staffs reach much farther, and bows and crossbows a little farther.
* The Histórico button shows everything that has changed since the first version.

== Version 1.15 == quinze
* Your progress can be saved to Google Drive. See [[jogar#guardar|Saving your progress]].
* The phone vibrates at the big moments of a fight.

== 1.14, updates 11 to 14 == quatorzequatro
* 24 [[objetivos|goals]] with rewards, and the [[subida#desafio|climb challenge]].
* You can [[centelhas#unir|join embers]] after catching the Fugitive, and see [[subida#distancia|how many meters]] are left to reach them.
* An interrupted climb picks up where it stopped. The game makes a copy of your progress every day.

== 1.14, update 10 == quatorzedez
* You bring 2 weapons per run, and every pair of different elements makes a [[reacoes|reaction]]: there were 4, now there are 15.
* [[conjuntos#dono|Rift sets]] got stronger with their owner and gained an effect with all 4 pieces.
* Staffs hit harder with basic hits. The tutorial and the reaction guide were added.

== 1.14, updates 4 to 9 == quatorzenove
* Automatic aim, and heroes with full animations.
* You can move and resize the [[jogar#controles|on-screen buttons]] and remap the controller and keyboard.
* The forge got two buttons to forge everything at once, and auto stopped getting stuck on rocks.

== 1.14, update 3 == atualizacaotres
* Rifts started accepting 2 or 3 [[armas#escolher|weapons]]. It used to be 3 every time, and today it is always 2.
* The [[besta#terra|Earth Crossbow]]’s tower lasts 6 seconds, 1 less than before, and each shot has half the power. The basic hit and the fracture didn’t change.

== 1.14, update 2 == atualizacaodois
[[conjuntos#reliquias|Relic]] weapons hit 15% harder in their owner’s hands, and all four were adjusted:
* **[[martelo#fogomuralha|Sledge of the Wall]]:** gives more health instead of a bonus against bosses. Its quakes reach farther.
* **[[besta#geloluar|Moonlight Crossbow]]:** hits bosses harder instead of having a bonus on the first hit. Its skill has half the power.
* **[[foice#raioconstelacao|Constellation Scythe]]:** has a higher chance of a double skill, and gained reach in place of its ability bonus. 5 stars fall instead of 7, and they are much bigger.
* **[[manopla#ventotravessia|Fist of Two Worlds]]:** attacks faster, and its skill hits about twice as hard over a larger area.

== 1.14, update 1 == atualizacaoum
* A message lets you know when an update finishes downloading while you play.

== Version 1.14 == quatorze
* The game now updates itself online.
* The bag gained a weapon filter and sorting by “Combina” (match).
* A gold star marks the hero’s favored weapons. The green arrow now compares damage per second, and the weapon card shows that number.

== Version 1.13 == treze
* Each hero has their own weapons and gear, and anyone you have never played starts with nothing. See [[equipamentos#uso|In use and locked]].
* Items that are in use or locked can’t be dismantled or used up in a fusion.
* A weapon made from fragments goes to the bag.

== Version 1.12 == doze
* Ten new [[conjuntos|sets]]: four relics, one per hero, and six commons.
* The attributes of the four Rift sets were adjusted.

== Version 1.11 == onze
* You can [[equipamentos#conseguir|dismantle]] weapons and gear, and fuse matching pieces.
* Auto play swaps weapons on its own, based on reactions, enemy type, and distance.
* The game fills the whole screen on any phone and rotates both ways.

== Version 1.10 == dez
* The Arcanist became the Portalist, and blessings became [[centelhas|embers]].
* New colors for the heroes, the portals, and the Rifts. Five bosses got new names.
` },
builds: { t: 'Build planner', s: 'Put a hero together and check the numbers before you enter a Rift', ficha: [], x: `
Pick a hero, weapons, gear, abilities, and embers. The numbers update right away and use the same math as the game.
$ builds

== What the numbers include == conta
* An item above the hero’s [[equipamentos#limite|level limit]] counts as the level of the limit, just like in the game. The planner tells you when that happens.
* **Damage per second** assumes one enemy standing still while you attack nonstop and use the skill every time it is ready. In a real fight the number will be lower, but it works for comparing builds.
* Against groups, melee weapons hit everyone around you and the crossbow hits up to three in a line. Damage per second doesn’t show that.
* For skills that fire several shots, the math counts the ones that would hit someone about 3 meters away.
* The [[reacoes|reaction]] between your two weapons has its own section, with the damage per second already added up. The math completes the pair with the weapon in hand, on the enemy standing still, every time that enemy can take another mark.
* Damage from hero abilities and burning is left out, because it depends on how you play. Abilities are listed separately.
* The whole-set effect counts where it turns into damage. The defense and speed it gives for a few seconds don’t.
* Embers that only act at certain moments, such as Payback, Blade Dance, and Heart of Stone, don’t change the numbers.
* Fracture from Earth weapons isn’t part of the total either. The results show on a separate line how much they deal while the enemy is fractured.
* **Skill damage** is the total from one use of the weapon’s skill on an enemy standing still, with every hit and average crits. The Lightning axe and gauntlet skills speed up your attacks, and that gain shows up in damage per second.
* **Damage you can take** is how much damage enemies need to deal to bring you down, with damage reduction already counted.
` }
};
Object.assign(t.paginas, P);
['Espada', 'Lanca', 'Adaga', 'Machado', 'Martelo', 'Foice', 'Manopla', 'Cajado', 'Arco', 'Besta'].forEach(function (k) { t.paginas[k.toLowerCase()].x += k + '\n'; });
})();
