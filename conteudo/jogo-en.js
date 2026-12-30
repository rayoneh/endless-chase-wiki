// Reações, a subida, o modo difícil, os objetivos e o resto do jogo, em inglês.
(function () {
Object.assign(WIKI.textos.en.paginas, {
reacoes: { t: 'Reactions', s: 'What happens when two elements meet', ficha: [['Number', '15'], ['Needs', '2 different elements'], ['The hit that reacts', '30% stronger'], ['The mark lasts', '5 s'], ['Enemy rest', '4 s']], x: `
A **reaction** happens when an enemy marked by one element takes a hit from another. There are 15, one for each pair of [[elementos|elements]], and the order doesn’t matter. Since you bring two [[armas|weapons]], that pair decides your reaction for the whole run.

== How to cause one == marca
Hit with one weapon until the ring above the enemy fills up. The enemy stays **marked** with that element for 5 seconds. Swap weapons and hit: the blow lands 30% harder and the effect goes off.
$ marca

* The [[skills|skill]] of any weapon fills the ring at once.
* A half-filled ring fades after 4 seconds without hits from that element.
* An enemy that reacted rests for 4 seconds and can’t be marked during that time.
* A hit that reacts on several enemies sets off a single effect, and there is at least 1 second between one effect and the next.

== All 15 reactions == lista
The effect’s damage is based on the skill of the weapon that completed the pair. The number is the total for each enemy that stays in the area until the end.
$ reacoes

The effect’s damage has no element, so one reaction never triggers another. It can’t crit either.

== On bosses == chefes
* Paralyzing, freezing, and holding last a quarter of the time.
* Stopping the same enemy again soon is worth less: half the second time, a quarter the third time, and nothing after that. It resets after 8 seconds, or 10 on bosses.
* Tremor delays a boss’s next attack by 0.9 seconds, once every 8 seconds.

== With the hero’s set == conjunto
Wearing all 4 pieces of the [[conjuntos#dono|Rift set]] on its own hero makes one reaction 50% stronger and gives it an extra effect. Each hero has their own: Magma for [[guerreiro|Murdan]], Chill for [[arqueira|Zefira]], Boil for [[maga|Lumira]], and Short circuit for [[arcano|Cyfren]].

== Every hero’s first pair == comeco
The first time you play a hero, they enter the Rift with two weapons that already react.
$ duplas

== Tips ==
* Save the weapon with the strongest skill for completing the pair. The effect uses its power.
* The reaction guide is in the pause menu, inside a Rift, and marks the ones you have discovered.
* The tutorial also teaches you to react. To see it again, pause inside a Rift and tap **Rever tutorial** (replay tutorial).
` },
subida: { t: 'The climb', s: 'From the first step back to the campfire', ficha: [['Steps', '15'], ['In each one', '3 rooms and a boss'], ['What you find', 'Is at risk until you go back']], x: `
A **climb** is one run: it starts at the entrance of a [[fendas|Rift]] and ends when the hero goes back or falls. What changes each time is the rooms, the [[centelhas|embers]], and how far you decide to go.

== The bag == bolsa
Everything that turns up on a climb goes into the **bag**: materials, weapons, and gear. None of it can be used before you reach the [[acampamento|camp]].
* **After each boss**, you choose: go back with everything, or keep going with the bag at risk. At step 15, it goes straight to your inventory.
* **If you fall**, you lose all the materials and half of the climb’s experience, and pick 1 in every 5 items to save. You can always save at least 1.
* **Quitting in the middle** of a step counts as falling.
* What was already yours is always safe, and nobody loses a level.

In [[dificil|hard mode]], falling costs more.

== Where to start == degrau
You can start at step 1 or at any step you have already cleared in that Rift. If you start higher, you first pick the [[centelhas|embers]] from the steps you skipped. Repeating a step you have already cleared with that hero gives half the experience.

== After step 15 == quinze
The normal climb ends at step 15. The bag goes to your inventory right away, and only then does the game ask what to do:
* **Iniciar o modo difícil (start hard mode):** opens the entrance to that Rift’s [[dificil|hard mode]], where you pick your weapons.
* **Voltar ao acampamento (back to camp):** ends the climb.

What you earned is already safe either way.

== Distance to the Fugitive == distancia
The screen shows how many meters are left to reach the [[fugitivo|Fugitive]]. It is 360 at the start of step 1, minus 18 for each step you skipped.
! What happens | Distance
| Clearing a room | 2 m less
| Clearing it by hand, taking at most 2 hits | another 3 m less
| Defeating a boss | 4 m less
| Defeating it with more than half your health | another 4 m less
| Catching the Fugitive in a race | 40 m less
| Letting them get away | 10 m more

If you reach step 15 within 100 meters, you find the Fugitive tired: they start at 85% health and spend 3 seconds without attacking. Taking your time, pausing, or closing the game doesn’t change the distance.

== The climb challenge == desafio
Three cards appear at the entrance of the Rift, and you may pick one. Completing it gives 3 fragments. Failing costs nothing. The cards change on every climb, among these:
$ desafios

== Auto == auto
Auto fights by itself on the steps you have already cleared by hand in that Rift. It turns off for the boss and for races, and when you touch the movement controls. If you swap weapons, it respects your choice for a few seconds.

It fights your way, using what the game has already [[jogar#aprende|learned]] about that hero: distance, dodging, weapon swaps, and favorite reaction. Below 35% health, safety comes first.

== Stopping and continuing == continuar
If the game closes in the middle of a climb, the climb is saved. A **Continuar a subida** (continue the climb) button shows up at camp and takes you back to where you stopped.
` },
dificil: { t: 'Hard mode', s: 'Endless, matched to your strength, and the only place with relics', ficha: [['Opens', 'When you clear the Rift’s step 15'], ['Starts', 'Always at step 1'], ['Ends', 'Never'], ['Only here', '[[conjuntos#reliquias|Relics]], Echoes, and orders']], x: `
**Hard mode** is another version of each [[fendas|Rift]], with its own button at the entrance. It opens in a Rift once you clear that Rift’s step 15, and you can [[subida#quinze|go straight in]].

== What changes == muda
* The climb always starts at step 1, with no free embers, and never ends.
* Enemies match your strength. The start is medium for all four heroes, and enemies gain 1 level with each step.
* Strength counts the hero’s level plus the level and rarity of the 2 weapons and 4 pieces of gear. Sets, abilities, embers, and reactions are left out, so they are still your advantage. An item above the [[equipamentos#limite|level limit]] counts as the level of the limit.
* Drops have the rarity of 3 steps higher, and the game rolls twice and keeps the better one.
* Your record is separate, and [[subida#auto|auto]] only works on steps you have already cleared here.

== Enemies that read you == leem
Enemies here use what the game has [[jogar#aprende|learned]] about how you fight with that hero. The higher the step, the more they know.
* **Novice, from step 1:** the distance you fight at.
* **Alert, from step 4:** and where you dodge to.
* **Clever, from step 8:** and when you dodge.
* **Rival, from step 13:** and your favorite reaction. They also attack together.

* When they predict your dodge, **PREVIU!** (saw it coming) appears and the ground is marked where you usually land.
* They only read some of their attacks: one in four for Novice, six in ten for Rival.
* Being clever gives them no extra health or damage, and every attack still shows a warning on the ground.

== If you fall == cair
You lose the whole bag, without saving a single item, and 70% of the climb’s experience. After each boss you can go back with everything. What was already yours is safe.

== Relics == reliquias
[[conjuntos#reliquias|Relics]] only drop here, from bosses in the owner’s Rift.
* The first boss of the climb has a 10% chance. Each boss in a row adds 5%, up to 30%.
* They are always epic or legendary, and the ones you are missing come first.
* Going back to camp resets the chance to 10%.

== Orders == encomenda
An **order** (**Encomenda** in the game) lets you choose which piece you want: helmet, armor, boots, or amulet. The button is at the entrance of hard mode, next to Echoes.
* **Pay:** it costs 240 points. A stone or a crystal is worth 1, and an essence is worth 3.
* **Pass the trial:** it takes place in a boss fight from step 5 on and asks for the opposite of your habit. Beat the boss with the trial completed, without using auto in that fight.
* **Collect:** the piece is guaranteed, in the slot you chose. It has a 95% chance of being from the Rift’s set and a 5% chance of being from the [[conjuntos#reliquias|relic]]. Its level and rarity are those of a reward from that step.

If you fail the trial, you can try again at the next boss. If you fall or go back before passing it, the order stays paid for your next climb. A delivered piece goes into the bag and is at risk like everything else. Each Rift holds one order at a time, and only one is delivered per climb.

=== The trials ===
The game picks one at random from the habits it has already [[jogar#aprende|learned]] about that hero. Another hero gets another trial.
! Your habit | The trial
| A favorite reaction | Cause 3 reactions, none of them your favorite
| Fighting from afar | Land at least half of your hits with a melee weapon
| Fighting up close | Land at least half of your hits with a ranged weapon
| Always dodging the same way | Dodge 5 times in other directions, and at most 2 in the usual one
| Dodging at the last moment | Dodge 3 attacks as soon as the warning appears
| Dodging sooner than that | Dodge 3 attacks at the last moment
| Rarely swapping weapons | Swap 8 times, hitting with each weapon
| Swapping often, or to react | Swap at most 3 times
| The game doesn’t know yet | Cause 4 reactions

The order screen shows the trial before you pay and warns you when the weapons you picked can’t complete it. During the fight, the count appears under the boss’s health.

== Echoes == ecos
**Echoes** are extra rules you turn on at the entrance of hard mode, for the whole climb. Each point gives 5% more materials. They don’t change rarity or the chance of a relic.
$ ecos
` },
objetivos: { t: 'Goals', s: 'All 24 achievements and what each one gives', ficha: [['Number', '24'], ['Time limit', 'None'], ['Where to see them', 'The trophy at camp and the pause menu'], ['Reward', 'Fragments and gear']], x: `
**Goals** count on their own while you play, with any hero and no time limit. The ones your progress already proved show up as completed. The reward waits in the trophy at the [[acampamento|camp]] until you collect it.

Two of them give away a bit of the story. The game only shows their text once you get there, and this page won’t tell either.

== List == lista
$ objetivos
` },
jogar: { t: 'Saves, controls, and habits', s: 'What is kept, what you can adjust, and what the game learns', ficha: [['Automatic copy', 'One per day'], ['On another device', 'Google Drive or a code'], ['Controls', 'Touch, controller, and keyboard']], x: `
This page covers what happens outside the fights: how to keep your progress safe, how to set the buttons your way, and what the game learns about you.

== Saving your progress == guardar
It is all under **Backup e save** (backup and save), on the title screen and in the pause menu.
* **Daily copy:** the game keeps one on its own. You can also make a backup whenever you want and go back to it.
* **Google Drive:** keeps a copy in a folder only the game can see. Use it to take your progress to another device.
* **Code:** turns your progress into a text that starts with EC1. Paste it on another device to continue there.
* Backups stay on the device. Uninstalling the game erases them all, except the one on Google Drive.

When Drive and the device hold different progress, the game asks which one to keep. The other becomes a backup.

== Buttons and screen == controles
* **Pause > Controles** (controls): move and enlarge the on-screen buttons, and remap the controller and the keys.
* **Pause > Tela** (screen): turn off the shaking and change the color of the warnings on the ground.
* Aim is automatic: the hero keeps facing whoever is being hit.

== What the game learns == aprende
The game watches how you fight with each hero and remembers six habits: your distance with melee weapons, your distance with ranged weapons, the side you dodge to, when you dodge, when you swap weapons, and your favorite reaction.
* Only fights you play by hand count. Auto, races, and the tutorial are left out.
* Recent fights weigh more. If you change your style, it learns again.
* [[subida#auto|Auto]] uses these habits to fight like you. In [[dificil#leem|hard mode]], enemies use them too.
* You can see it all in the pause menu, under **O que o jogo aprendeu** (what the game has learned). There you can pick the hero, make the game forget what it knows about them, or set auto back to its standard way.
` }
});
})();
