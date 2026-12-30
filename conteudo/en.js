// American English text. How to write: see LEIA-ME.md.
// The Fugitive is always "they" here: nobody knows who is under the hood, and
// "he" or "she" would rule out some of the theories.
WIKI.textos.en = {
ui: {
  nome: 'English', wiki: 'Endless Chase Wiki', menu: 'Menu', fechar: 'Close', idioma: 'Language',
  busca: 'Search the wiki', nada: 'No pages match those words.', indice: 'On this page', ficha: 'Overview',
  mostrar: 'Show spoilers', degrau: 'Step %', toque: 'Contains spoilers. Tap to read.',
  aviso: 'This page covers events from after the story’s turning point.',
  nomes: 'In other languages', veja: 'Read next',
  naoexiste: 'This page doesn’t exist yet.', voltar: 'Back to the main page', pular: 'Skip to content',
  cats: { mundo: 'World', historia: 'Story', herois: 'Characters', fendas: 'Rifts', wiki: 'About' },
  virgula: ', '
},
inicio: {
  abre: 'Welcome to the wiki for Endless Chase, an action roguelike about a band of heroes who hunt one runaway from Rift to Rift, and can’t shake the feeling that their target already knows their next move.',
  comeca: 'Where to start',
  portas: [
    ['vigilia', 'A world that broke into islands and lasts only as long as someone remembers it.'],
    ['fugitivo', 'Green hood, mustard scarf, and a lantern holding the largest shard of the Heart.'],
    ['enredo', 'What happens in the game, from the opening on. The later parts stay hidden.']
  ],
  herois: 'Heroes', heroisT: 'Each of them woke up alone inside a Rift and followed the same light to the campfire.',
  fendas: 'Rifts', fendasT: 'Islands made of memory, adrift in the dark. The first four share the look and the color of the people who woke up in them.',
  sabia: 'Did you know…',
  fatos: [
    '…that a [[vigilia|vigil]] is also the watch someone keeps over a fire at night?',
    '…that the [[floresta|Elder Bat]] heard the Heart break before anyone else did?',
    '…that there is always one empty log around the [[acampamento|campfire]]?',
    '…that [[arcano|Cyfren]] built the Arcane Golem and can’t remember how to turn it off?'
  ],
  arsenal: 'Weapons and builds', arsenalT: 'Numbers taken straight from the game, version %.',
  arsenalP: [
    ['armas', '10 types, 6 elements, and a different skill for each of the 72 weapons.'],
    ['habilidades', 'Every hero’s tree, with the values at every level.'],
    ['builds', 'Put a hero together, compare two versions, and find out what raises damage the most.']
  ]
},
paginas: {
vigilia: { t: 'Vigil', s: 'The world of Endless Chase',
ficha: [['Type', 'World'], ['Status', 'Broken into islands'], ['Origin', 'The beating of the [[coracao|Heart]]'], ['Safe haven', '[[acampamento|The campfire]]'], ['Known regions', '[[clareira]], [[floresta]], [[arcana]], and [[astral]]']],
x: `
**Vigil** is the world in which Endless Chase takes place. It was brought into being by the [[coracao|Heart]], a living crystal that held the memory of everything, and it broke apart on the [[historia#quebra|Night of the Breaking]]. The islands that survived are known as [[fendas|Rifts]].

== Name ==
To keep vigil is to stay awake, and the word is also used for the night watch over a fire. Both meanings suit a world that exists only for as long as someone remembers it.

== Before the Breaking ==
Vigil was once whole: a world of swords, magic, and ancient machines, divided among many kingdoms. With every beat the Heart remembered something more, and whatever it remembered became real, from land and sea to animals, cities, and people.

None of those kingdoms is known by name today. What little is known about them comes from fragments, such as the training ground in the [[clareira]] or the machines of the [[arcana]].

{{spoiler What led to the Breaking
Over time the world outgrew what a single heart could hold, and the beats began to slow. Trails no one used were the first to vanish. Entire villages followed. No one missed them, because no one remembered them. The cause was the [[fim|End]], which gained a step between one beat and the next.
}}

== After the Breaking ==
Without the beat, the world could not hold together. Anything no one was holding on to fell into the dark. Anything with a strong memory nearby clung to the shards of the Heart and stayed afloat.

Portals now connect one island to another. The only place that never changes is the [[acampamento|Camp]], which is where the heroes set out from in pursuit of the [[fugitivo|Fugitive]].

== Trivia ==
* Vigil had many kingdoms and many eras, so a hero can come from anywhere in it. All it takes is for someone to remember them.
* Other islands can be seen in the sky beyond the Rifts. How many there are is unknown.
` },
coracao: { t: 'The Heart', s: 'The living crystal that held the world’s memory',
ficha: [['Type', 'Living crystal'], ['Status', 'Broken'], ['Purpose', 'Remembering all that exists'], ['Largest shard', 'Carried by the [[fugitivo|Fugitive]]'], ['Other pieces', 'Held by [[moradores|bosses]] and scattered across the [[fendas|Rifts]]']],
x: `
**The Heart** is the living crystal that once stood at the center of [[vigilia|Vigil]]. It held the memory of the world, and each of its beats kept everything in existence. It shattered on the [[historia#quebra|Night of the Breaking]], and its pieces are what the heroes are after.

> At the center of Vigil beat the Heart. Whatever it remembered, existed. | Opening

== History ==
Before the Heart there was nothing to remember, and so nothing to forget. Then the crystal beat once, remembered itself, and became the first thing to exist. This moment is known as the First Beat.

It broke in a single night, with a sound heard all over the world. Who broke it, and why, is still a [[misterios|mystery]].

== Pieces ==
! Piece | Location | Role
| **Largest shard** | In the Fugitive’s lantern | Lights the way and opens the passages between Rifts
| **Shards** | Held by the Fugitive and the bosses | Each one stores a beat. Breaking it sends the Rift back to the start
| **Fragments** | Scattered across the Rifts | Three of a kind make a weapon

Fragments never run out because a broken shard doesn’t disappear. It crumbles, and the crumbs fall through the Rift to be picked up again.

== Connection to the elements ==
The Heart kept more than facts. It also kept the feeling that came with each memory, and each of the [[elementos|six elements]] is one kind of memory.

{{spoiler The Heart and the End
The First Beat also gave rise to the crystal’s shadow, the [[fim|End]]. If something can be remembered, it can be forgotten, and neither exists without the other. This is why putting the Heart back together would not solve anything. Whole again, it would sit in one place, and the End already knows the way there.
}}

== Trivia ==
* A single memory is weak on its own, which is the in-world reason a weapon takes three fragments.
` },
fendas: { t: 'Rifts', s: 'Islands of memory left over from the world',
ficha: [['Type', 'Location'], ['Origin', 'Shards of the [[coracao|Heart]]'], ['Known Rifts', '4'], ['Inhabitants', '[[moradores|Monsters and bosses]]']],
x: `
**Rifts** are islands made of memory that have drifted in the dark ever since [[vigilia|Vigil]] broke apart. Each one takes after someone who is remembered there. The chase after the [[fugitivo|Fugitive]] takes place inside them.

== Known Rifts ==
! Rift | Hero | Color | Elements
| [[clareira]] | [[guerreiro]] | Red | Fire and Earth
| [[floresta]] | [[arqueira]] | Green | Wind and Ice
| [[arcana]] | [[arcano]] | Orange | Water and Lightning
| [[astral]] | [[maga]] | Pink | Fire and Water

Each Rift takes the color of the hero it was born from. The portal that leads to it from [[acampamento|the Camp]] is the same color.

== Origin ==
A Rift forms when a shard of the Heart meets a strong memory. The shard provides the beat, and the memory provides the shape.

The first four appeared on the [[historia#quebra|Night of the Breaking]], when shards landed near the four heroes. The rest are born when a memory slips out of the Fugitive’s lantern along the way.

== Loops ==
When a shard is broken inside a Rift, everything goes back to the beginning except whatever the people passing through are holding. This is how weapons, gear, and memories survive.

A loop doesn’t erase the one before it. They pile up, and climbing the steps of a Rift means crossing those layers. There are fifteen steps. From 1 to 5, the memory is of the present, and the place is intact. From 6 to 10, it lies in ruins. From 11 to 15, the memory is so old that the houses are almost gone, and the ground changes color.

> The Rift went back to the start. You didn’t. | Upon falling in a Rift

== Rooms == salas
Each step has three rooms and a boss, and the paths change on every visit. Not every room is an ordinary fight.

! Room | What happens
| **Fight** | Enemies come in waves, and beating them all opens the door
| **Explore the place** | Several areas joined by paths, each with a fight of its own
| **Break the shards** | Three living shards keep calling for help until they are broken
| **Hold out!** | The heroes have to last until time runs out
| **The Hunt** | Something big shows up after the first enemies
| **A quiet place** | No enemies. You can drink from the fountain or open the chest, but not both
| **Chase** | Once in a while, the [[fugitivo|Fugitive]] appears and runs from anyone trying to catch up

At the end of each step you can go back or keep going. [[subida|The climb]] explains what is at risk, and [[dificil|hard mode]] awaits anyone who reaches the top.

== Trivia ==
* Portals are tears left open by the Fugitive’s lantern. They only hold steady once the memories around them calm down, which is why the door opens after the fight.
* Embers are a gift from the Rift itself to those passing through. They belong to the place, so they stay behind when you leave.
` },
acampamento: { t: 'The Camp', s: 'The campfire, the one place that never changes',
ficha: [['Type', 'Safe haven'], ['Also known as', 'The campfire'], ['Residents', 'The heroes'], ['Lit by', 'Unknown']],
x: `
**The Camp** is where the heroes of Endless Chase gather, around a campfire that was already burning when the first of them arrived. It is the only place in [[vigilia|Vigil]] that never loops and never changes.

== History ==
After the [[historia#quebra|Night of the Breaking]], each hero woke up alone in a [[fendas|Rift]] with no memory of the night before. They all saw the same light in the distance and walked toward it. It was the campfire.

> The fire was already lit when we got here. Who lit it? | [[maga|Lumira]]

== The empty log ==
The heroes sit on logs around the fire, and there is always one too many. Whenever someone new arrives and takes the free seat, another empty log turns up.

> One extra log by the fire. There’s always one. | The Camp

{{spoiler Why the campfire is safe
The [[fim|End]] follows the largest shard of the [[coracao|Heart]]. As long as someone is running far away with it, everyone by the fire can rest. The [[fugitivo|Fugitive]] knows where the campfire is, and after the [[enredo#trato|pact]] they begin to sit there between runs.

> Just five minutes. Then I’m back to running. | The Fugitive, on the empty log
}}
` },
elementos: { t: 'Elements', s: 'The six kinds of memory kept by the Heart',
ficha: [['Number', '6'], ['Origin', 'Memories of the [[coracao|Heart]]']],
x: `
The **elements** are the six kinds of memory once kept by the [[coracao|Heart]]. It remembered with feeling, and each feeling took on a form of its own. On a weapon, the element shows what its owner felt during the fight preserved inside it.

== List ==
! Element | Holds | Found in
| **Fire** | Courage | [[clareira]] and [[astral]]
| **Earth** | Home | [[clareira]]
| **Wind** | Freedom | [[floresta]]
| **Ice** | Fear | [[floresta]]
| **Water** | Longing | [[arcana]] and [[astral]]
| **Lightning** | Ideas | [[arcana]]

== Reactions ==
Memories react when they meet. Fire melts Ice because courage undoes fear. Paired with Wind it explodes, since courage and freedom together are more than any one place can contain.

In a fight, every pair of different elements makes a reaction, 15 in all. See [[reacoes|Reactions]].

== In combat == luta
A [[armas|weapon]]’s element changes one detail about it, along with the effect of its skill.
$ elementos

== Trivia ==
* A Rift’s elements reflect the memory that created it. [[arqueira|Zefira]]’s, for example, combines freedom and fear.
` },
leis: { t: 'The Seven Laws', s: 'The rules that hold all across Vigil', spoiler: 1,
ficha: [['Apply to', 'All of [[vigilia|Vigil]]'], ['Number', '7']],
x: `
**The Seven Laws** are the rules that describe how [[vigilia|Vigil]] works after the Breaking. Nearly everything that happens in a Rift, from a hero’s fall to a boss’s return, follows one of them.

== List ==
# **What is remembered exists.** Rifts, monsters, and weapons are memories given form.
# **What stops, disappears.** The [[coracao|Heart]] moved the world with its beat. Without it, everyone has to keep moving on their own.
# **The [[fim|End]] follows the largest shard.** It is the Heart’s shadow, and a shadow stays with the biggest piece.
# **A broken shard turns the Rift back.** Every shard stores a beat. Breaking it releases that beat again.
# **What you hold on to stays.** Holding something is the simplest way not to forget it.
# **Every loop shuffles before and after.** A loose beat doesn’t know what time it is, which is why memories have no date.
# **A shard with a strong memory becomes a Rift.** This is where new [[fendas|Rifts]], and the heroes who wake up in them, come from.

== Source ==
The characters mention some of these laws themselves. The fourth and sixth come from a conversation between [[arcano|Cyfren]] and the [[fugitivo|Fugitive]] in the memory “The Price”:

> “Break a shard and the Rift goes back, but it shuffles before and after.” “How do you know?” “You told me.” | Memory, “The Price”

The fifth is spoken by the Fugitive after being caught:

> You got me. Now hold on tight: what’s in your hand stays. | The Fugitive
` },
historia: { t: 'Timeline', s: 'From the First Beat to the present', spoiler: 1,
ficha: [['Begins with', 'The First Beat'], ['Turning point', 'Night of the Breaking'], ['Exact dates', 'None']],
x: `
This is the **timeline** of [[vigilia|Vigil]], from the birth of the [[coracao|Heart]] to the point the game has reached. It has no dates. Nobody counted the years before the Breaking, and time stopped running in a straight line after it.

== The First Beat ==
A crystal beats a single time and remembers itself. It is the first thing to exist. Its shadow, the [[fim|End]], is born in the same instant.

== The whole world ==
With each beat the Heart remembers more, and what it remembers becomes real. Kingdoms, roads, and people appear. The End carries off what has run its course: old grief, empty houses, fallen leaves. For a long time the two are in balance.

== The weariness ==
The world grows too large, and nothing is ever left behind. The beats slow down. Forgotten trails vanish first, then entire villages.

== The Night of the Breaking == quebra
The Heart breaks in a single night. This much is known:
* The sound was heard all over the world. The [[floresta|Elder Bat]] heard it first.
* Someone in a hood was seen running off with the largest shard.
* The first four heroes were near the Heart, and none of them remembers it.

The world splits into islands, the [[fendas|Rifts]]. Who broke the Heart is [[misterios|unknown]].

== The awakening ==
[[guerreiro|Murdan]], [[arqueira|Zefira]], [[maga|Lumira]], and [[arcano|Cyfren]] each wake up in a Rift and follow the light of the [[acampamento|campfire]].

== The chase ==
The heroes go after the [[fugitivo|Fugitive]]. Each time they catch up, the Fugitive breaks a shard, the Rift goes back to the start, and a memory is left behind. The game begins here. The rest is covered in [[enredo|Story]].

== Out of order ==
The memories left by the Fugitive are undated and could come from before or after any of these events. The most debated is “The Plan,” in which Cyfren says that someone has to take the Heart and run. It can’t be placed anywhere on this timeline.
` },
enredo: { t: 'Story', s: 'What happens in the game, from the opening on',
ficha: [['Protagonists', '[[guerreiro]], [[arqueira]], [[maga]], and [[arcano]]'], ['Pursued', '[[fugitivo|The Fugitive]]'], ['Starts at', '[[acampamento]]']],
x: `
This page summarizes the **story** of Endless Chase. The first two sections cover only what players see early on. Later events stay hidden until you tap them.

== Opening ==
One night the [[coracao|Heart]] of [[vigilia|Vigil]] broke, and someone was seen fleeing with it. The heroes meet around a [[acampamento|campfire]] knowing only that much, and set out after the [[fugitivo|Fugitive]] to bring the pieces back.

> Now the heroes are on the trail. Whoever catches the Fugitive brings it all back. | Opening

== The chase ==
The Fugitive crosses the [[fendas|Rifts]] one room ahead at all times, taunting, joking, leaving portals open, and now and then helping without saying why. At the top of each Rift, with no doors left to open, they stop and fight.

When they lose, they break a shard. The Rift goes back to the start, the Fugitive slips away, and the winner is left holding a memory. In every one of them the Fugitive is beside one of the heroes, like someone who has known that person for a very long time.

== The turning point == virada
{{spoiler The turning point
With memories from four Rifts side by side at the campfire, the heroes notice that the Fugitive is in all of them. The Fugitive knows what each hero is afraid of, and what each will say before they say it.

> “So they were our friend.” “Or they’re one of us. Someone who hasn’t gotten there yet.” | The heroes, at the Camp

Only then does the Fugitive explain:

> I’m not running from you. I’m running from what’s behind me. If I stop, it catches everyone. | The Fugitive

What’s behind them is the [[fim|End]]. As for their own name, the Fugitive doesn’t give one. From here on the taunts stop, and they call for the heroes to run alongside them.
}}

== The pact == trato
{{spoiler The pact
After several more captures, the Fugitive doesn’t break the shard. They sit down with the largest piece of the Heart in hand and admit to having tried everything. “Everything but asking for help,” someone answers.

The pact is simple. One of them carries the shard and runs while the others rest, and then they trade off. Their fights turn into friendly contests over who gets to carry it that day.

Asked who they are, the Fugitive looks at the empty log:

> Ask me again when everybody’s here. | The Fugitive

The scene closes on the line that sums up the story: as long as someone keeps running, there is no End.
}}

== New arrivals ==
Every so often a memory slips out of the Fugitive’s lantern. A Rift forms where it lands, and inside it someone wakes up and follows the light of the campfire. This is how new heroes join the story.

> I just remembered someone else. Go say hi. | The Fugitive
` },
fim: { t: 'The End', s: 'The shadow of the Heart', spoiler: 1,
ficha: [['Type', 'Force of nature'], ['Nature', 'Forgetting itself'], ['Origin', 'The First Beat'], ['Pursues', 'The largest shard of the [[coracao|Heart]]'], ['Can be defeated', 'No']],
x: `
**The End** is forgetting itself, born with the First Beat as the shadow of the [[coracao|Heart]] of [[vigilia|Vigil]]. It has no face, does not speak, and hates no one. It is what the [[fugitivo|Fugitive]] is running from.

== Nature ==
The End erases whatever stands still. For most of history this did no harm. It took away what was already over and made room for new things, while the beat of the Heart kept it outside.

Since the [[historia#quebra|Night of the Breaking]], nothing holds it back. Like any shadow it follows what casts it, and it goes after the largest piece left.

== Why it can’t be defeated ==
Destroying the End would mean destroying the Heart as well, since neither exists without the other. It can be outrun, which is what the Fugitive chose to do. It is also why the heroes agreed to the [[enredo#trato|pact]] and now run in shifts.

== Appearances ==
At certain moments the chase turns around, and the End comes after the player as a wall of darkness. The Fugitive has time for only one warning:

> DON’T LOOK! RUN! | The Fugitive

Those it reaches do not vanish. The Fugitive pulls them out at the last second.

It also features in three memories: “The Gate,” with [[guerreiro|Murdan]]; “The Last Tree,” which concerns [[arqueira|Zefira]]; and “The Stars,” with [[maga|Lumira]].

> It eats whatever stands still. | Lumira, in the memory “The Stars”
` },
misterios: { t: 'Unsolved mysteries', s: 'What the story has yet to answer', spoiler: 1,
ficha: [['Questions', '3'], ['Confirmed answers', 'None']],
x: `
These are the **unsolved mysteries** of Endless Chase: questions the story raises and has not yet answered. The explanations below are possible readings of the clues, and none has been confirmed.

== Who is the Fugitive? ==
There are two theories around the campfire, and the heroes are split between them.

! Clue | If they’re an old friend | If they’re one of the heroes, from the future
| Three notches in a forest [[arqueira|Zefira]] doesn’t remember | They learned the sign from her, and that memory was lost | It’s her, marking her own way
| Two wooden swords with the same crooked cut | They kept a copy as a keepsake | It’s the same sword from two different times
| “How do you know?” “You told me.” | [[arcano|Cyfren]] told them before one of the loops | Cyfren has yet to find out
| “I’ve seen it in bloom.” | They saw the garden before the Breaking | They saw the garden afterward
| Always one log and one cup too many | It’s their place | It’s for someone who hasn’t arrived yet

=== The campfire vote ===
| **An old friend** | [[guerreiro]] and [[maga]]
| **One of them, from the future** | [[arqueira]] and [[arcano]]

The Fugitive isn’t much help:

> Friend or future? Good question. Run. | The Fugitive

== Who broke the Heart? ==
There are two suspects.
* **The Fugitive.** A whole Heart can’t be carried, but in pieces someone could run with it. One line heard in the [[arcana]] counts against them: “Don’t touch anything. I did, and look how that turned out.”
* **All four heroes, together.** They were there that night, and it may have been the only way to move the Heart in time. None of them remembers.

== Who lit the campfire? ==
It was already burning when the first hero arrived. The Fugitive knows where it is. They may have lit it so their friends could find the way, or because they remember following that light themselves.
` },
fugitivo: { t: 'The Fugitive', s: 'The one running with the largest shard of the Heart',
ficha: [['Name', 'Unknown'], ['Role', 'Quarry, boss at the top of each Rift'], ['Carries', 'The largest shard of the [[coracao|Heart]]'], ['Outfit', 'Dark teal cape and mustard scarf'], ['First appearance', 'Opening']],
x: `
**The Fugitive** is the hooded figure seen running off with the [[coracao|Heart]] on the [[historia#quebra|Night of the Breaking]]. The heroes pursue them through every [[fendas|Rift]] in Endless Chase, and at the top of each one the Fugitive is the opponent to beat.

== Appearance ==
The Fugitive wears a short dark teal cape with the hood always up and a mustard scarf that covers half the face. They carry a lantern lit by the largest shard of the Heart, and its light takes on the color of whichever hero they are facing.

Nobody has seen their face. Since it isn’t known who is under the hood, this wiki refers to the Fugitive as “they.”

== Personality ==
The Fugitive is quick, playful, and tired. They taunt the heroes constantly, though most of the taunts have advice tucked inside:

> If I were you, I wouldn’t hang around in this room. | The Fugitive, after a room is cleared

> Come on! Standing still won’t do. | The Fugitive, after a room is cleared

They also seem to know their pursuers a little too well. They call [[guerreiro|Murdan]] “big guy,” know which side [[arqueira|Zefira]] will come from, and ask [[maga|Lumira]] whether her hat still gives her trouble in the wind.

== History ==
Since the Breaking, the Fugitive has been running from Rift to Rift without a pause. When caught, they break a shard to send the Rift back to the start and escape again. A memory comes loose in the process and stays with whoever is closest.

> Sorry. One more time. | The Fugitive, breaking a shard

{{spoiler Why they run
The Fugitive isn’t running from the heroes. They are running from the [[fim|End]], which follows the largest shard, and they carry it far from everyone to keep the End away from the [[acampamento|campfire]]. They don’t explain sooner because stopping to talk would let it catch up. As for the taunts, an annoyed hero runs, and a hero who runs doesn’t vanish.

When a hero falls in a Rift, it is the Fugitive who spends a shard to bring them back.

After the [[enredo#trato|pact]], they share the running with the others and rest on the empty log.
}}

{{spoiler Identity
The heroes have two guesses: an old friend nobody remembers, or one of themselves from the future. The clues are collected in [[misterios|Unsolved mysteries]].

> Who am I? Ask me when everybody’s here. | The Fugitive, at the Camp
}}

== Trivia ==
* Before the first race, the Fugitive warns that they have three bursts of speed in them. These are three sparks from the lantern.
* The flame in the lantern is Lumira’s own magic. She doesn’t remember giving it away.
` },
guerreiro: { t: 'Murdan', s: 'The Warrior who leaves nobody behind',
ficha: [['Class', 'Warrior'], ['Role', 'Playable hero'], ['Rift', '[[clareira]]'], ['Bond with the Fugitive', 'A promise'], ['Habit', 'Closes his eyes before he strikes'], ['Favored weapons', 'Sword, spear, axe, and hammer'], ['Rift elements', 'Fire and Earth']],
x: `
**Murdan**, the Warrior, is one of the first four heroes in Endless Chase. He can take more punishment than anyone else in the group, and he hits the hardest. He woke up in the [[clareira]], in what was left of a training ground.

> It’s one thief. How long can it take? | Murdan, early in the chase

== Appearance ==
Murdan has dark skin, yellow eyes, and spiky dark hair held back by a red headband. He wears a wine-colored scarf over pale armor, with metal boots.

== Personality ==
Murdan is straightforward and protective. He closes his eyes every time he strikes, a habit the [[fugitivo|Fugitive]] knows about and never lets slide.

> Still closing your eyes when you swing? | The Fugitive

== History ==
Murdan was always too big for his age. As a child he broke doors, tools, and toys without meaning to, and he grew up afraid of hurting someone. That is where his habit of closing his eyes before a strike comes from.

Until the [[historia#quebra|Night of the Breaking]], he spent years on the training ground that is now the Glade, trying to get his own strength under control. The only relative he mentions is his mother, who used to call him “big guy.” The Fugitive uses the same nickname, which is what first made him suspect that the two of them had met.

> They called me “big guy.” Only my mom ever called me that. | Murdan, after the first capture

{{spoiler Memories with the Fugitive
* **The Training.** Murdan closes his eyes as he swings, and the Fugitive laughs. “Open them. It took me years to learn that.”
* **The Promise.** “If I fall, will you come back?” “I will. You never leave anyone behind. I should know.”
* **The Gate.** The [[fim|End]] pushes against a gate, and two pairs of hands hold it shut. It’s impossible to see where one ends and the other begins.
}}

{{spoiler What he thinks of the Fugitive
Murdan believes they are an old friend.

> I say friend. Nobody fights that carefully for no reason. | Murdan, after the turning point

After the [[enredo#trato|pact]], he takes his turn with the shard so the Fugitive can get some sleep.
}}

== Stats == atributos
$ heroi guerreiro

For everything the abilities do, see [[habilidades#guerreiro|Hero abilities]].

== Trivia ==
* The Glade holds two training swords with the same crooked cut on the grip. Only Murdan cuts them that way, and he swears he only made one.
` },
arqueira: { t: 'Zefira', s: 'The Archer who can follow any trail',
ficha: [['Class', 'Archer'], ['Role', 'Playable hero'], ['Rift', '[[floresta]]'], ['Bond with the Fugitive', 'A trail'], ['Habit', 'Leaves three notches wherever she goes'], ['Favored weapons', 'Bow, dagger, and crossbow'], ['Rift elements', 'Wind and Ice']],
x: `
**Zefira**, the Archer, is one of the first four heroes in Endless Chase. She is the fastest of the group and the best at finding weak spots. She woke up in the [[floresta]], woods she doesn’t recognize even though they are full of her own marks.

> The tracks just stop, like someone waiting. | Zefira, early in the chase

== Appearance ==
Zefira has brown skin, green eyes, and curly brown hair tied up in two buns, one with a leaf stuck in it. She wears a green tunic and cape with leather boots.

== Personality ==
Zefira is observant and patient. While the others ask where the [[fugitivo|Fugitive]] went, she studies the way they walk. She marks her path with three notches, meaning “this way.”

> They could have disappeared. They chose to leave a trail. | Zefira, after the first capture

== History ==
Before the [[historia#quebra|Night of the Breaking]], Zefira carried letters between villages no road could reach. She marked the safe paths with three notches to help whoever came after her.

It isn’t known who taught her to track. The three notches also appear as old cuts in the Gloomwood, a place she has no memory of visiting.

{{spoiler The last letters
In time, Zefira began to find letters in her bag addressed to villages nobody remembered, herself included. The [[fim|End]] had already taken them.
}}

{{spoiler Memories with the Fugitive
* **The First Trail.** Zefira follows a set of tracks for hours. At the end of them the Fugitive is waiting with two loaves of bread. “I knew you’d come from the left.”
* **The Sign.** “Who taught you the three notches?” “You did.” “I’ve never seen you before.” “I know.”
* **The Last Tree.** With the [[fim|End]] close behind, the Fugitive still stops at every tree to leave three notches. They know who will come looking.
}}

{{spoiler What she thinks of the Fugitive
Zefira believes they are one of the heroes, from the future.

> They walk like me. Exactly like me. No friend is that close. | Zefira, after the turning point

After the [[enredo#trato|pact]], it is her turn to run ahead and leave the sign for the others.
}}

== Stats == atributos
$ heroi arqueira

For everything the abilities do, see [[habilidades#arqueira|Hero abilities]].

== Trivia ==
* One of her arrows was found clean, resting against a root. The feather comes from a bird she doesn’t know.
* According to the Fugitive, she always goes left.
` },
maga: { t: 'Lumira', s: 'The Mage who never lets the light go out',
ficha: [['Class', 'Mage'], ['Role', 'Playable hero'], ['Rift', '[[astral]]'], ['Bond with the Fugitive', 'A light'], ['Habit', 'Lights a flame before going to sleep'], ['Favored weapons', 'Staff and scythe'], ['Rift elements', 'Fire and Water']],
x: `
**Lumira**, the Mage, is one of the first four heroes in Endless Chase. She is fragile, but she uses her skills more often than anyone else in the group. She woke up in the [[astral]], where the flowers only open near a light.

> The fire was already lit when we got here. Who lit it? | Lumira, early in the chase

== Appearance ==
Lumira has fair skin, pink eyes, and long silver hair. She wears a pink dress with gold trim and a pointed hat that is far too big for windy days, as the [[fugitivo|Fugitive]] likes to remind her.

== Personality ==
Lumira is kind and curious, and often the one to ask the question everyone else missed. She lights a small flame every night before going to sleep.

== History ==
Lumira used to be a lamplighter. Every night she walked her city street by street so that no one would get lost on the way home. She still remembers every one of those streets, but not the name of the city. Her habit of lighting a flame before bed dates from those days.

Her magic is made of light, and it was the first thing to tie her to the Fugitive: the flame burning in that lantern is hers. She doesn’t remember giving it away. She doesn’t remember learning how to make one like it, either.

> The light in that lantern is mine. How? | Lumira, after the first capture

{{spoiler Memories with the Fugitive
* **The Garden.** Lumira plants light, and nothing grows. The Fugitive waters it anyway. “Trust me. I’ve seen it in bloom.”
* **The Flame.** “This light only goes out if you stop,” says Lumira. “I know. That’s what you told me last time.”
* **The Stars.** The stars go out one by one. “It eats whatever stands still,” says Lumira, and the Fugitive finishes the sentence along with her.
}}

{{spoiler What she thinks of the Fugitive
Lumira believes they are an old friend.

> It’s a friend. You only give a light like that to someone you love. | Lumira, after the turning point

After the [[enredo#trato|pact]], she reports that the garden has started to bloom, just as they said it would.
}}

== Stats == atributos
$ heroi maga

For everything the abilities do, see [[habilidades#maga|Hero abilities]].

== Trivia ==
* In the Astral Garden there is a picnic covered in stardust, with a cup for each hero and one to spare.
` },
arcano: { t: 'Cyfren', s: 'The Portalist who does the math on the impossible',
ficha: [['Class', 'Portalist'], ['Role', 'Playable hero'], ['Rift', '[[arcana]]'], ['Bond with the Fugitive', 'An equation'], ['Habit', 'Does math on any wall he can find'], ['Favored weapons', 'Staff, sword, and gauntlet'], ['Rift elements', 'Water and Lightning']],
x: `
**Cyfren**, the Portalist, is one of the first four heroes in Endless Chase. He studies portals, dodges almost nonstop in a fight, and works out on paper, or on the nearest wall, what the others solve by force. He woke up in the [[arcana]], surrounded by notes that looked like his own.

> My math doesn’t add up. It always comes out one too many. | Cyfren, early in the chase

== Appearance ==
Cyfren has tan skin, orange eyes, and brown hair with copper tips sticking out in every direction. He wears light navy armor, a compass as a monocle, and a copper-colored cape with equations written on it in chalk.

== Personality ==
Cyfren is equal parts methodical and absentminded. He writes equations on any surface he can find and forgets where he left them. The [[arcana#chefes|Arcane Golem]] is his work, and he can’t remember how to turn it off.

== History ==
Cyfren used to calculate roads and passages between the kingdoms of [[vigilia|Vigil]]. He remembers the numbers from that job better than the places.

At the [[acampamento|Camp]], Cyfren was the one who noticed that the [[fugitivo|Fugitive]]’s memories have no date.

> The memory isn’t dated. It could be from before. Or after. | Cyfren, after the first capture

Much of what is known about shards and loops comes from conversations between the two of them, in which each claims to have learned it from the other.

{{spoiler The road measurements
One day, before the [[historia#quebra|Breaking]], Cyfren redid an old measurement and got a shorter distance. He redid the others, and all of them had shrunk. The [[fim|End]] was already eating away at the edges of the world. His colleagues blamed his math, and ever since he has written his work on walls, where it is harder for anyone to erase.
}}

{{spoiler Memories with the Fugitive
* **The First Door.** Cyfren opens a portal the size of a coin. “We can fit,” says the Fugitive without looking. “We can’t.” “Not yet.”
* **The Price.** “Break a shard and the Rift goes back, but it shuffles before and after.” “How do you know?” “You told me.”
* **The Plan.** “The [[fim|End]] follows the Heart. Somebody has to take it and run.” The Fugitive already has a backpack on. “You always take forever with this part.”

It isn’t known whether the conversation in “The Plan” has already happened or is still to come.
}}

{{spoiler What he thinks of the Fugitive
Cyfren believes they are one of the heroes, from the future.

> They know the equation I haven’t finished. Only one of us could. | Cyfren, after the turning point

After the [[enredo#trato|pact]], he asked the Fugitive when they were from. The Fugitive laughed and asked for firewood.
}}

== Stats == atributos
$ heroi arcano

For everything the abilities do, see [[habilidades#arcano|Hero abilities]].

== Trivia ==
* On a wall covered in his equations, someone with different handwriting has fixed a mistake. It’s almost his own.
* There is a note with his signature that reads “Do not open this door today.” He doesn’t remember writing it.
` },
clareira: { t: 'Fractured Glade', s: 'Murdan’s walled village',
ficha: [['Type', '[[fendas|Rift]]'], ['Hero', '[[guerreiro]]'], ['Elements', 'Fire and Earth'], ['Setting', 'Walled village with a training ground'], ['Color', 'Red']],
x: `
The **Fractured Glade** is the [[fendas|Rift]] born from the memory of [[guerreiro|Murdan]]. It is a walled village with a training ground, surrounded by red trees, its floor split by cracks.

> The ground cracks a little more with every loop. | [[fugitivo|The Fugitive]], in the Fractured Glade

== Description ==
The houses have red roofs, and a stone tower watches over the field. Between them stand training dummies, racks of wooden swords, barrels, and bales of hay. The way out is a gate with two towers, its bars raised and the village’s red banner hanging above.

== Layers == camadas
The higher the step, the older and more worn the memory.

@ camada_clareira_0 | Steps 1 to 5: the village intact, with golden grass and dirt paths
@ camada_clareira_1 | Steps 6 to 10: collapsed roofs and walls, and grass that has turned more orange
@ camada_clareira_2 | Steps 11 to 15: red earth and stone, with the houses almost gone

== Clues ==
* **The wooden sword.** Two training swords with the same crooked cut on the grip. Only Murdan cuts them that way, and he swears he only made one.
* **The inside.** A gate that someone held shut from the inside, alone. The handprints are the size of Murdan’s.

== Bosses == chefes
+ chefe_cubo_rei | King Cube | Swallowed a fragment and crowned itself
+ chefe_loba_das_colinas | She-Wolf of the Hills | Howled at the Heart, and only the echo answered
+ chefe_colosso_de_pedra | Stone Colossus | Used to be the training ground’s wall
+ chefe_boneco_de_treino | Training Dummy | Took years of beatings without complaint. Not anymore
+ chefe_senhor_da_clareira | Lord of the Glade | Looks after the place and dislikes visitors
+ chefe_flor_faminta | Hungry Flower | Was the village garden until no one watered it
+ chefe_serpente_de_areia | Sand Serpent | The village road vanished, and this took its place
+ chefe_cavaleiro_sem_rei | Kingless Knight | Guards a throne nobody remembers how to find
+ chefe_senhor_dos_cogumelos | Lord of the Mushrooms | Grew on the fallen roofs and liked the view
+ chefe_tecela_de_barro | Clay Weaver | Mends the cracks in the ground, with you standing on them
+ chefe_vulcao_vivo | Living Volcano | The ground opened up beneath it
+ chefe_mascara_da_guerra | War Mask | Somebody took the mask off and went home
+ chefe_fenix_de_brasa | Ember Phoenix | Has burned out many times and always forgets
+ chefe_tirano_rubro | Crimson Tyrant | Wants the entire Heart for itself
+ fugitivo_baixo_0 | [[fugitivo]] | Waits at the top, using one attack from each of the last two bosses
` },
floresta: { t: 'Gloomwood', s: 'The forest marked with three notches',
ficha: [['Type', '[[fendas|Rift]]'], ['Hero', '[[arqueira]]'], ['Elements', 'Wind and Ice'], ['Setting', 'Wooden village in the forest'], ['Color', 'Green']],
x: `
The **Gloomwood** is the [[fendas|Rift]] born from the memory of [[arqueira|Zefira]]. It is a wooden village hidden in a dense pine forest where hardly any light gets in.

> Keep your voice down. The bats can hear you too. | [[fugitivo|The Fugitive]], in the Gloomwood

== Description ==
There are cabins on stilts, homes inside hollow trunks, and lanterns that burn green. Carved owls serve as signposts, and the straw targets still have arrows stuck in them. At the way out, two trees lean toward each other.

The three notches, Zefira’s sign for “this way,” appear on the houses, the signposts, and the trees.

== Layers == camadas
The higher the step, the older and more worn the memory.

@ camada_floresta_0 | Steps 1 to 5: the village intact, with dark green grass and dirt paths
@ camada_floresta_1 | Steps 6 to 10: collapsed cabins and a colder green
@ camada_floresta_2 | Steps 11 to 15: greenish stone along the paths, with the houses almost gone

== Clues ==
* **Three notches.** The sign is cut into a tree, and the cut is old. Zefira doesn’t remember these woods.
* **The returned arrow.** One of her arrows, clean, resting against a root. The feather comes from a bird she doesn’t know.

== Bosses == chefes
+ chefe_morcego_anciao | Elder Bat | Heard the Heart break before anyone else
+ chefe_golem_raiz | Root Golem | The forest defending itself as best it can
+ chefe_lobo_da_nevasca | Blizzard Wolf | Zefira followed its tracks once. Only once
+ chefe_rei_dos_esporos | Spore King | Anything that falls in the woods joins its kingdom
+ chefe_senhor_das_sombras | Maw of the Woods | The three notches were a warning. There were three for a reason
+ chefe_boca_da_mata | Lord of Shadows | Saw what is coming and liked it
+ chefe_aguia_do_vendaval | Gale Eagle | Lent a feather for an arrow and wants it back
+ chefe_golem_glacial | Glacial Golem | Froze on the night everything broke
+ chefe_rainha_noturna | Night Queen | Put out the moon to hunt better
+ chefe_vigia_perdido | Lost Watchman | Made the rounds until the village vanished, and still does
+ chefe_serpente_da_nevoa | Mist Serpent | Goes into the mist whole, and only a piece comes out
+ chefe_cacador_vazio | Hollow Hunter | Has been after its prey so long it forgot what it was
+ chefe_olho_sem_sono | Sleepless Eye | Someone had to watch the woods, and the job fell to it
+ chefe_dragao_de_geada | Frost Dragon | Was asleep deep in the woods until the noise woke it
+ fugitivo_baixo_0 | [[fugitivo]] | Waits at the top, using one attack from each of the last two bosses
` },
arcana: { t: 'Arcane Rift', s: 'The walls covered in equations',
ficha: [['Type', '[[fendas|Rift]]'], ['Hero', '[[arcano]]'], ['Elements', 'Water and Lightning'], ['Setting', 'Library and observatory'], ['Color', 'Orange']],
x: `
The **Arcane Rift** is the [[fendas|Rift]] born from the memory of [[arcano|Cyfren]]. It is an open-air library with an observatory beside it. Its trees grow copper-colored crystals where leaves should be, and its walls are covered in handwritten equations.

> That door wasn’t here yesterday. | [[fugitivo|The Fugitive]], in the Arcane Rift

== Description ==
A telescope sticks out of the observatory’s copper dome, and bookshelves frame a board full of equations. The ground is littered with stacks of books, globes, loose papers, and crystal lamps. The way out is a giant doorframe with glowing runes and no wall around it.

Of the four known Rifts, this is the one most concerned with doors and passages. Some of them lead to places that no longer exist.

== Layers == camadas
The higher the step, the older and more worn the memory.

@ camada_arcana_0 | Steps 1 to 5: the library intact, on blue-gray grass
@ camada_arcana_1 | Steps 6 to 10: a collapsed dome and shelves, with stone paths
@ camada_arcana_2 | Steps 11 to 15: blue-gray stone in place of grass, with the buildings almost gone

== Clues ==
* **The other handwriting.** A wall full of Cyfren’s equations, with one mistake corrected by someone else. The handwriting is almost his.
* **The note.** “Do not open this door today,” signed by Cyfren. He doesn’t remember writing it.

== Bosses == chefes
+ chefe_porteiro_das_lascas | Gatekeeper of Shards | Guards a door that is no longer there
+ chefe_cubo_prisma | Prism Cube | A fragment that refused to be taken
+ chefe_grimorio_faminto | Hungry Grimoire | Cyfren stopped at page 40. The book didn’t
+ chefe_medusa_do_trovao | Thunder Jellyfish | Came to see the lights in the tower and became one
+ chefe_relogio_quebrado | Broken Clock | Is right twice a day. Depends on the day
+ chefe_golem_arcano | Arcane Golem | Built by Cyfren, who forgot how to turn it off
+ chefe_tecela_de_portais | Portal Weaver | Stitches one door to the next, and none of them lead outside
+ chefe_pupila_partida | Split Pupil | Sits at the end of the telescope. The far end
+ chefe_caranguejo_lapidado | Cut-Gem Crab | Lives in an idea someone left half finished
+ chefe_coro_rachado | Cracked Choir | Repeats everything ever said in that room
+ chefe_serpente_runica | Runic Serpent | Was an equation too long for the wall
+ chefe_sombra_da_fenda | Rift Shade | The shadow of someone who ran past
+ chefe_dragao_do_paradoxo | Paradox Dragon | Will be born yesterday, and is already angry
+ chefe_rei_da_fenda | Rift King | Any Rift without an owner ends up with a king
+ fugitivo_baixo_0 | [[fugitivo]] | Waits at the top, using one attack from each of the last two bosses
` },
astral: { t: 'Astral Garden', s: 'The garden waiting to bloom',
ficha: [['Type', '[[fendas|Rift]]'], ['Hero', '[[maga]]'], ['Elements', 'Fire and Water'], ['Setting', 'Teahouse and greenhouse'], ['Color', 'Pink']],
x: `
The **Astral Garden** is the [[fendas|Rift]] born from the memory of [[maga|Lumira]]. It is a garden of cherry trees under a starry sky, with a teahouse and a greenhouse. Its flowers open only when there is a light nearby.

> Look up. Just for a second. Now run. | [[fugitivo|The Fugitive]], in the Astral Garden

== Description ==
The teahouse has a roof shaped like a mage’s hat, and flowers of light grow in the greenhouse. Around them are flower beds, lanterns, a well full of stars, and a table set for a picnic. The way out is an arch covered in flowers.

Much of what is here fell from the sky, including some of the bosses. According to the Fugitive, there are fewer stars over the Garden than there used to be.

== Layers == camadas
The higher the step, the older and more worn the memory.

@ camada_astral_0 | Steps 1 to 5: the garden intact, with pinkish grass and dirt paths
@ camada_astral_1 | Steps 6 to 10: a broken teahouse and greenhouse, with stone paths
@ camada_astral_2 | Steps 11 to 15: purplish stone in place of grass, with the garden almost gone

== Clues ==
* **The lantern’s flame.** The flame the Fugitive carries is Lumira’s magic. She doesn’t remember giving it away, or learning how to make it.
* **One cup too many.** A picnic covered in stardust, with a cup for each hero. There is always one left over.

== Bosses == chefes
+ chefe_lua_quebrada | Broken Moon | Fell when the Heart stopped
+ chefe_raposa_da_aurora | Aurora Fox | Steals cups from the picnic. One is always missing
+ chefe_cogumelo_sonhador | Dreaming Mushroom | Sleeps standing up, and you are in its dream
+ chefe_cometa_errante | Wandering Comet | Is looking for the way back to the sky
+ chefe_medusa_celeste | Celestial Jellyfish | Floats where a star used to be
+ chefe_flor_da_meia_noite | Midnight Flower | Lumira planted light, and this came up
+ chefe_pavao_solar | Solar Peacock | Opens its tail and makes it day. Not for long
+ chefe_eclipse | Eclipse | Always arrives a little ahead of the dark
+ chefe_cristal_cantor | Singing Crystal | Has sung the same note since the Night of the Breaking
+ chefe_estrela_cadente | Falling Star | Somebody made the wrong wish
+ chefe_convidado_esquecido | Forgotten Guest | Came for tea, and nobody remembers who sent the invitation
+ chefe_observador_astral | Astral Observer | Counts the stars every night, and the number only drops
+ chefe_livro_das_estrelas | Book of Stars | Every star that vanishes becomes a blank page
+ chefe_soberana_astral | Astral Sovereign | Protects the last stars from everyone
+ fugitivo_baixo_0 | [[fugitivo]] | Waits at the top, using one attack from each of the last two bosses
` },
moradores: { t: 'Monsters and bosses', s: 'Who lives in the Rifts now',
ficha: [['Found in', '[[fendas|Rifts]]'], ['Nature', 'Memories given form'], ['Known bosses', '56, fourteen per Rift, plus the [[fugitivo|Fugitive]]']],
x: `
**Monsters and bosses** are the inhabitants of the [[fendas|Rifts]]. All of them come from memories that took form after the [[historia#quebra|Night of the Breaking]].

== Monsters ==
Monsters are scraps of memory that belong to no one. They attack because they want a shard of the [[coracao|Heart]], which would keep them from vanishing. They act out of fear, not malice.

There are twelve known families. Some have variants found only in certain Rifts, such as the crystal cubes of the [[clareira]] or the lunar bats of the [[astral]].

~ cubo_0 | Cube | Found in the [[clareira]], the [[arcana]], and the [[astral]]
~ pedra_viva_0 | Living Stone | Found in the [[clareira]], the [[arcana]], and the [[astral]]
~ morcego_0 | Bat | Found in the [[floresta]], the [[arcana]], and the [[astral]]
~ golem_0 | Golem | Found in the [[floresta]], the [[arcana]], and the [[astral]]
~ bicho_lobinho | Wolf Pup | Only in the [[clareira]]. Lunges fast, with almost no warning
~ bicho_siri | Crab | Only in the [[clareira]]. Hard to hurt while closed up in its shell
~ bicho_cogumelinho | Little Mushroom | Only in the [[clareira]]. Leaves a harmful cloud when beaten
~ bicho_aranhinha | Little Spider | Only in the [[floresta]]. Spits webs that catch your feet
~ bicho_cobrinha | Little Snake | Only in the [[floresta]]. Spits pools of venom
~ bicho_fantasminha | Little Ghost | Found in the [[floresta]], the [[arcana]], and the [[astral]]. Attacks with scares
~ bicho_olhinho | Little Eye | Found in the [[arcana]] and the [[astral]]. Stops, takes aim, and fires a beam
~ bicho_agua_viva | Jellyfish | Found in the [[arcana]] and the [[astral]]. Shocks anyone who gets close

== Bosses ==
Bosses are inhabitants who managed to keep a piece of the Heart. For them, letting go of it means disappearing. Each one guards a step, and the last belongs to the [[fugitivo|Fugitive]]. Full lists are on each Rift’s page: [[clareira]], [[floresta]], [[arcana]], and [[astral]].

=== Why they come back ===
From step 16 on, in [[dificil|hard mode]], bosses return with a number in their names, such as King Cube II. They are the same inhabitants in older loops of the Rift, holding the strength of every shard broken there. Those that turn up in the middle of other fights have lost their piece and want it back.
` },
sobre: { t: 'About this wiki', s: 'Where the information comes from and how it’s written',
ficha: [['Languages', 'Portuguese, English, and Simplified Chinese'], ['Subject', 'Endless Chase']],
x: `
This is the wiki for **Endless Chase**. It covers the story, with the world of [[vigilia|Vigil]], its characters, and the first four [[fendas|Rifts]], as well as [[armas|weapons]], [[equipamentos|gear]], [[habilidades|abilities]], and a [[builds|build planner]].

== Sources ==
Everything here is drawn from the game’s own text and the story written for it. The game is in Brazilian Portuguese, so the quotes in this version are translations. When something has not been explained, the page says so.

The Rift, weapon, reaction, and skill pages follow version 1.15 with update 13. The [[versoes|version history]] shows what changed in each one. Numbers are read from the game’s files and may change whenever the balance does. The images of the layers are composites made with the game’s art, not screenshots.

== Spoilers ==
Passages about events after the turning point stay closed until you tap them. To open them all at once, turn on “Show spoilers” in the menu. Pages devoted entirely to those events carry a notice at the top.

== Names in other languages ==
Every page ends with its subject’s name in all three languages. The heroes keep the same names in Portuguese and English. For now, the game itself lists them by class: Warrior, Archer, Mage, and Portalist. The English and Chinese names are the ones used on this wiki and may change once the game is translated.
` }
}
};
