import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 35, biology. Mechanism + Limit. Closes the Big Idea.
 *
 * L2B35's rule was a straight line: a well-aired heap sits 45 C above the yard for every
 * metre of its size, so Ravi's 1 m heap reaches 60 C in a 15 C yard and Sara's 0.3 m heap
 * reaches 29. Its still-standing line named the weak point precisely: "the rule is a
 * straight line and a real heap is not. Past about 70 C the decomposers themselves die,
 * so the middle goes quiet and the heap stops heating -- which is why big heaps are split
 * rather than built bigger, and why the 82 C the rule predicts for 1.5 m is never
 * measured."
 *
 * The removal is structural rather than arithmetical, which is what a B slot is for. The
 * heat is not produced by the heap; it is produced by the ORGANISMS in the heap, and an
 * organism is a thing that can be killed. Enzymes are folded proteins held in shape by
 * weak bonds; heat shakes the fold apart (denature) and an unfolded enzyme has no pocket
 * -- L3B27's pocket -- so it catches nothing. Heat production therefore falls to zero
 * above about 70 C, and the heap is self-limiting:
 *
 *   rise above the yard = 45 C x size in metres x the share still working
 *
 * Below 1.2 m (in a 15 C yard) the share is 1 and every L2B35 figure is exactly right.
 * Above it the share falls so that the core stays near 70: a 2 m heap runs at 61% and a
 * 3 m heap at 41%. A bigger heap is not a hotter heap, it is a bigger heap with more of
 * itself switched off -- which is why big heaps are split rather than built up.
 *
 * The succession is the biology that makes it a B lesson: mesophiles to about 45 C,
 * thermophiles to about 70, nothing above. Each group cooks itself out and hands over.
 * Spores -- thick-walled resting cells holding almost no water, and dry protein is far
 * more heat-stable than wet -- are the structure that makes the handover reversible, so
 * the heap re-seeds itself from the inside as it cools.
 *
 * The reversal, which is the fourth instance of the pattern and the close of the Big
 * Idea: the 55 C that kills weed seeds and the 70 C that kills the thermophiles are the
 * SAME mechanism, protein unfolding in both. The heap cannot sterilise itself of weed
 * seeds without beginning to sterilise itself of its own workers. Its usefulness and its
 * self-destruction are one event.
 *
 * Frame of reference: every temperature is the heap's MIDDLE, and every rise is measured
 * against the yard outside, never against zero.
 *
 * Still standing: the cap is drawn as a clean ceiling at one temperature when a real heap
 * has a core at 70 and a skin at yard temperature with every value in between, so the
 * share still working is really an average over a gradient this lesson never draws. And
 * it says nothing about water: a heap that dries out below about 40% water stops just as
 * completely as one that cooks, and for a different reason entirely.
 */
export function getL3B35Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2B35 gave you a straight line. A well-aired heap sits **45 °C above the yard for every metre of its size**, so in a 15 °C yard Ravi's **1 metre** heap reaches **60 °C** and Sara's **30 cm** heap reaches 29.\n\nIt also told you where the line fails: past about **70 °C** the decomposers themselves die.\n\nSo the rule says a **1.5 m** heap reaches **82 °C**, and nobody has ever measured that in a garden.\n\nYour dials are **How Big the Heap Is** and **Yard Temperature**, and the picture is a heap cut in half so you can see its middle.\n\nStart with the question underneath all of it, because the arithmetic hid it. A heap gets hot. **What is making the heat?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Living things. Bacteria and fungi are feeding in there, and the warmth is their waste heat — so anything that kills them stops it.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "The rotting itself. Breaking down plant material releases energy, the way a fire does, and it would happen in a sterile heap too.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**A sterile heap does nothing at all.**\n\nSterilise a bucket of grass clippings, seal it, and come back in a month. It is still grass clippings, and it is at room temperature. The energy in that grass is real and it is going nowhere, because there is nothing there to take it.\n\nThe heat in a heap comes from **respiration** -- the same reaction that warms you -- carried out by **bacteria** and **fungi** living in the material and feeding on it. The warmth is their waste.\n\nThat changes what kind of thing the heap is:\n\n| | **a fire** | **a heap** |\n| --- | --- | --- |\n| what makes the heat | a chemical reaction | **organisms** |\n| hotter means | faster | faster, **then dead** |\n| can it be stopped? | by removing fuel or air | by removing fuel, air **or the organisms** |\n\nA fire does not care how hot it gets. **A microbe does**, and that single difference is the whole of this lesson -- because the one thing the heap is guaranteed to do to its own middle is heat it up.",
            options: [
                { id: 'cont', label: "So what actually happens to them when it gets too hot?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**They are cooked, and the structure that cooks is worth naming exactly.**\n\nThe frame of reference first: every temperature below is the heap's **middle**, and every rise is measured against the **yard** outside, never against zero.\n\nA cell does its feeding with **enzymes**. An enzyme is a **protein** -- a long chain of amino acids folded into one particular shape, and the shape has a **pocket** in it that the food molecule fits into. L3B27 called that pocket the whole of what an enzyme is: not an effort but a shape.\n\nThe fold is held by **weak bonds** -- thousands of them, each feeble, between parts of the chain that have been brought near each other. Heat is movement. Warm the protein and the chain shakes harder, and at some point it shakes faster than the weak bonds can hold.\n\nThen the fold comes apart. The chain is still complete -- **not a single amino acid is lost** -- but the pocket is gone, and an enzyme with no pocket catches nothing. The word is **denature**, and in a cell it does not reverse.\n\nSo a decomposer does not slow down as it warms. It speeds up, and speeds up, and then **stops**:\n\n| **the heap's middle** | **what lives there** |\n| --- | --- |\n| 20 to 45 °C | **mesophiles**, the ordinary bacteria and fungi of every handful of garden soil, which do best at middling warmth |\n| 45 to 70 °C | **thermophiles** -- heat-loving, with tougher-folded proteins |\n| above 70 °C | **nothing** |\n\nAnd that top row is a ceiling the heap cannot climb past, because **the heap's heat is made by the things the heat kills.**",
            options: [
                { id: 'thermo', label: "Why can a thermophile take 65 °C when a mesophile cannot?", nextNodeId: 'thermophiles' },
                { id: 'work', label: "Put the ceiling on L2B35's rule.", nextNodeId: 'worked' }
            ]
        },

        thermophiles: {
            id: 'thermophiles',
            speaker: 'AI',
            content: "**Because it is the same chain, folded tighter.**\n\nA thermophile's enzymes do the same jobs on the same food as a mesophile's, and read along the chain they are recognisably the same proteins. The difference is in how hard the fold is to shake apart, and it comes from three ordinary things:\n\n| | |\n| --- | --- |\n| **more salt bridges** | charged parts of the chain pulled together by opposite charge -- stronger than the ordinary weak bonds |\n| **a tighter core** | the water-hating parts packed with fewer gaps, so there is less room to wobble into |\n| **fewer loose ends** | long floppy loops shortened or pinned down, because a loop is where unfolding starts |\n\nNone of that is a different kind of chemistry. It is the same fold, built with more fasteners.\n\nAnd it comes at a price, which is why the mesophiles are not simply replaced for good. A tightly fastened protein is a **stiff** protein, and an enzyme has to flex a little to let its pocket open and close. So a thermophile's enzymes work **slowly** at 20 °C -- stiff and sluggish -- while the mesophile's are flexible and quick.\n\n**Each group wins at its own temperature and loses at the other's**, which is why a heap runs one community and then the other rather than settling on whichever is better.",
            options: [
                { id: 'back', label: "Back to the ceiling.", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**L2B35's rule is right about how much heat is made, and silent about whether anything is alive to make it.**\n\nSo put the missing term in. Take the share of the heap's decomposers still working -- 1 when everything is alive, less when the middle has cooked itself -- and the rule becomes:\n\n**rise above the yard = 45 °C x size in metres x the share still working**\n\nIn a **15 °C** yard, the middle reaches 70 °C when the rise reaches 55, and 55 / 45 is **1.2 metres**. So:\n\n| **heap** | **what L2B35 predicts** | **what the middle really does** | **share still working** |\n| --- | --- | --- | --- |\n| 0.3 m | 29 °C | **29 °C** | all of it |\n| 1.0 m | 60 °C | **60 °C** | all of it |\n| 1.2 m | 69 °C | **69 °C** | all of it |\n| 1.5 m | 82 °C | **about 70 °C** | 81% |\n| 2.0 m | 105 °C | **about 70 °C** | 61% |\n| 3.0 m | 150 °C | **about 70 °C** | 41% |\n\nRead the left-hand column of that table carefully, because it is the best news in the lesson. **Below 1.2 metres every figure L2B35 gave you is exactly right.** Level 3 has not corrected Level 2 here; it has told you where Level 2 stops, which is past the size of any heap in a garden.\n\nAbove it, something more interesting than a correction happens. The heap **settles**. Build it bigger and the middle does not get hotter -- it switches more of itself off until the heat being made is exactly the heat the surface can shed. A 3 metre heap is not a hot heap. It is a heap with **three fifths of its workers dead** -- the middle is cooking itself out while the shell around it does the work.\n\nThat is why a composting site with a lot of material builds **many heaps rather than one big one**. The big one is not dangerous or wasteful. It is simply not doing anything with its middle.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Sara's 0.3 m heap never gets near 55 °C, so her weed seeds survive. She decides to fix it by building one enormous heap instead -- 3 metres across.**\n\nHer neighbour says she will cook the compost and ruin it.\n\n**Who is right?**",
            options: [
                { id: 'right', label: "Neither. The middle settles at about 70 °C whatever she builds, so it is not ruined — but most of the heap is now switched off, and she would do better with three 1 m heaps.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'burn', label: "The neighbour. 45 × 3 is 135 °C, which is far past anything that could survive, so the heap sterilises itself completely.", nextNodeId: 'math_wrong' },
                { id: 'sara', label: "Sara. A bigger heap is hotter, so a 3 m heap kills weed seeds everywhere a 1 m heap only kills them in the middle.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The 135 °C never happens, and neither does the better kill.**\n\nThe neighbour is using L2B35's line past the point where it means anything. 45 x 3 = 135 is what the heap **would** reach if the decomposers could survive it, and they cannot -- so the heat stops being made long before. The middle settles near **70 °C** and the share still working falls to **41%**. Nothing is ruined; most of it is just idle.\n\nSara's version is the subtler mistake, and it is the one worth having. She is assuming that *hotter in the middle* means *hot further out*, and it does not -- because the thing that stops the middle climbing is the **ceiling**, not the heap's size. A 3 metre heap and a 1.5 metre heap have middles at the same temperature. The 3 metre one just has more sterile material in the middle of it.\n\nSo the honest comparison is between one 3 m heap and three 1 m heaps, with the same material in both:\n\n| | **one 3 m heap** | **three 1 m heaps** |\n| --- | --- | --- |\n| middle reaches | about 70 °C | 60 °C |\n| share still working | **41%** | **100%** |\n| kills weed seeds | yes, in the middle | yes, in each middle |\n| how fast it finishes | slowly | **faster** |\n\n**Splitting a heap does not lose you anything, because the only thing a bigger heap buys is a bigger dead zone.**",
            options: [
                { id: 'retry', label: "It settles rather than climbing.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is a heap cut in half, growing and shrinking with the first dial. Its colour is the community living in the middle -- blue for **mesophiles**, yellow once the **thermophiles** have taken over, red at the ceiling -- and steam rises from it once the middle passes the weed-seed line. The pale rim is the **skin**, which stays at yard temperature however hot the middle gets, and the grey disc inside is the part that has **cooked itself out**: its area is the share that is no longer working.\n\nThings worth doing:\n\n- Start at **1.0 m** in a **15 °C** yard: **60 °C**, every decomposer working, weed seeds dying in the middle. This is Ravi's heap from L2B35 and nothing about it has changed\n- Walk the size dial up from 1.0 m and watch the two readings separate. Up to **1.2 m** the temperature climbs and the share stays at **100%**. From **1.3 m** on, the temperature **stops** and the share starts falling instead. One dial, two completely different behaviours either side of a line\n- Take the size to **3.0 m**. The middle is still about **70 °C** and the share is **41%** -- so the dial that was adding heat is now only adding dead material\n- Now leave the heap at **1.0 m** and move the **yard** instead. At **25 °C**, a summer yard, the middle is **70 °C** and already at the ceiling. At **0 °C**, midwinter, the same heap manages **45 °C** -- below the 55 °C weed-seed line. **The same heap kills weed seeds in July and not in January**\n- Find the smallest heap that reaches 55 °C in each season: about **0.7 m** at a 25 °C yard and **1.3 m** at 0 °C. That is the figure a gardener actually needs, and L2B35 could not give it because it had only one of the two dials",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Here is the thing that ought to be a problem and is not.**\n\nThe heap kills its own decomposers. Three days at 70 °C and the middle is sterile -- no mesophiles, no thermophiles, nothing with an intact enzyme in it.\n\nThen the heat production stops, so the middle **cools**. And within a week of cooling, that same middle is full of life again and rotting fast.\n\nIt was not re-seeded from outside -- the middle of a heap is the hardest place in the garden to reach.\n\n**Where did the new decomposers come from?**",
            options: [
                { id: 'spore', label: "From spores that were in the heap all along — resting cells tough enough to sit through the heat and start growing again when it passes.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'survive', label: "Some cells always survive. A heap is never perfectly uniform, so a few pockets stay cool enough for ordinary bacteria to live through it.", nextNodeId: 'checkpoint_wrong' },
                { id: 'adapt', label: "The survivors adapt. Heat is a strong pressure, so the population evolves tougher proteins within a few generations.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Neither, and the real answer is a structure rather than a process.**\n\n*Some pockets stay cool* is true of a real heap and it is not where the recovery comes from -- the middle refills faster and more completely than seeping in from the edges could manage.\n\n*They adapt* has the timescale wrong by a long way, and it misreads what denaturing does. A cooked cell is dead, not stressed. It does not go on to have tougher children.\n\nWhat is actually in the heap is **spores**.\n\nA spore is a **resting cell**: one copy of the genome, a little of the machinery, a thick wall around it -- and almost **no water**. That last part is the whole trick. A protein unfolds because the surrounding water lets the chain move; take the water out and the fold is held in place by its neighbours, so dry protein survives temperatures that would destroy the same protein wet. It is why flour keeps and dough does not.\n\n| | **a living cell** | **a spore** |\n| --- | --- | --- |\n| water inside | plenty | almost none |\n| feeding | yes | **none at all** |\n| survives 70 °C | no | **easily** |\n| survives 100 °C | no | many do |\n\nSo the spores were there before the heat, sat through it doing nothing, and **germinated** when the middle cooled back into their range. Nothing travelled and nothing evolved.\n\n**The heap is not sterilised. It is paused** -- and a thing that can pause can be run again.",
            options: [
                { id: 'retry', label: "They were there the whole time, doing nothing.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and a spore is worth looking at closely, because it is the structure that makes the whole cycle repeatable.**\n\nA **spore** is a resting cell: one copy of the genome, a thick wall, and almost **no water**. The water is the point. A protein unfolds because the water around the chain lets it move, so a dry protein holds its fold at temperatures that destroy the same protein wet -- which is why flour keeps and dough does not. A spore that feeds on nothing and does nothing will sit through 70 °C without noticing, and many survive boiling.\n\nSo the heap runs a **succession**, and it runs it in both directions:\n\n| | **the heap's middle** | **what is happening** |\n| --- | --- | --- |\n| days 1-2 | 20 to 45 °C | **mesophiles** feed, multiply, and heat the heap past their own limit |\n| days 3-10 | 45 to 70 °C | **thermophiles** take over, including **actinomycetes** -- bacteria that grow as branching threads and give compost its smell |\n| at 70 °C | the ceiling | the thermophiles cook too; the middle goes quiet |\n| cooling | back down | **spores germinate**, mesophiles return, and the heap finishes |\n\n**Each community makes the heap uninhabitable for itself**, hands over to the next, and waits as spores for its turn to come round again.\n\nAnd now the part that closes the Big Idea, because it means the heap's great virtue and its self-destruction are **one event**.\n\nWhat kills a weed seed at 55 °C? Its **proteins unfold**. What kills a thermophile at 70 °C? Its **proteins unfold**. Same bonds, same shaking, same failure -- the seed simply has less margin.\n\nSo a heap cannot clean itself of weed seeds without beginning to clean itself of its own workers. They are not two effects of heat that happen to coincide: **they are the same effect, measured on two different organisms.** The gardener's 55 °C and the heap's 70 °C ceiling are fifteen degrees apart on one scale, and that gap is the entire working range of hot composting.\n\nWhich finally explains the one instruction every composting guide gives and none of them justifies: **turn the heap.** The middle reaches 70 °C and the outer 10 cm never leaves yard temperature, so a weed seed in the skin is never heated at all. Turning is not about air at this stage -- L2B35 already did air. **It is about moving the skin into the middle**, because the killing only ever happens in one place.",
            options: [
                { id: 'disc', label: "The killing and the dying are the same event!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out why L2B35's straight line has to bend, and that the bend is a living thing being killed.**\n\n- The heat in a heap is made by **bacteria** and **fungi** respiring, not by the material. A sterile heap stays cold for ever, so anything that kills the organisms stops the heat\n- An **enzyme** is a **protein** folded into a shape with a **pocket**, and the fold is held by thousands of **weak bonds**. Heat shakes them apart -- the chain stays whole, the pocket is gone. That is **denaturing**, and in a cell it does not reverse\n- So decomposers speed up, speed up, and **stop**: **mesophiles** to about 45 °C, **thermophiles** to about 70, nothing above\n- Which makes the heap **self-limiting**, because the heat is made by the things the heat kills: **rise = 45 °C x size x the share still working**\n- **Below 1.2 m every figure L2B35 gave is exactly right**, and that is larger than any heap in a garden. Level 3 has not corrected Level 2 here, it has found where Level 2 stops\n- Above it the heap **settles** instead of climbing: 1.5 m, 2 m and 3 m all sit near **70 °C**, with **81%**, **61%** and **41%** still working. **A bigger heap is not a hotter heap, it is a bigger dead middle** -- which is why sites build many heaps instead of one\n- The second dial is the **season**: the same 1 m heap reaches 70 °C in a 25 °C yard and only **45 °C** in a 0 °C one, so the smallest heap that kills weed seeds is **0.7 m** in summer and **1.3 m** in midwinter\n- The heap recovers from cooking its own middle sterile because of **spores** -- resting cells with a thick wall and almost **no water**, and a dry protein holds its fold where a wet one cannot, which is why flour keeps and dough does not. So each community heats the middle past its own limit, hands over, and waits as spores for its turn again: **the heap is paused, not sterilised**\n- **And the close: the 55 °C that kills a weed seed and the 70 °C that kills a thermophile are the same mechanism.** Proteins unfolding, in both, for the same reason -- the seed just has less margin. A heap cannot clean itself of seeds without starting to clean itself of its workers, and the fifteen degrees between the two is the whole working range of hot composting\n- Which is why every guide says **turn the heap**: the middle is at 70 °C and the outer 10 cm never leaves yard temperature, so turning moves the **skin into the middle**, where the only killing happens\n- **Still standing:** the ceiling is drawn as a clean line at one temperature, when a real heap runs a **gradient** from a 70 °C core to a yard-temperature skin -- so the share still working is an average this lesson never draws. And nothing here is about **water**: a heap that dries below about 40% water stops just as completely as one that cooks, for an entirely different reason.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 35, Level 3", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- The Heap That Cooks Its Own Workers**\n\n**The takeaway.** A heap's heat is made by **bacteria** and **fungi**, and their **enzymes** are folded **proteins** that come apart when shaken hard enough -- so heat production does not level off, it **stops**, at about 70 °C. That makes the heap self-limiting: below **1.2 m** every number L2B35 gave is exactly right, and above it the middle settles near 70 °C with more and more of the heap switched off, **41%** still working at 3 m. The heap recovers because of **spores**, resting cells holding almost no water, which is why a succession of **mesophiles** and **thermophiles** can run and rerun in the same material. And the close is that the **55 °C** which kills a weed seed and the **70 °C** which kills a thermophile are the same event measured on two organisms -- so what the heap is good for and what it does to itself cannot be separated.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| the heat | 45 °C per metre of heap | made by **organisms** | a thing that can be killed |\n| why it stops | the decomposers die | **enzymes** are folded proteins | no pocket, no feeding |\n| a bigger heap | hotter, 82 °C at 1.5 m | **settles near 70 °C** | 41% still working at 3 m |\n| L2B35's figures | the whole rule | exact **below 1.2 m** | found its edge, not an error |\n| recovery | not asked | **spores**, dry and dormant | paused, not sterilised |\n| the 55 °C kill | a target to reach | the **same** unfolding as the 70 | one event, two organisms |\n\n**How the three lessons answer the Big Idea.** Each one found a thing that cannot be got rid of, and in each the reason was the process's own mechanism rather than a shortage of effort. **L3P35**: a sorter measures a property, so anything matching the target on that property is invisible to it -- copper rides into every bale and a second pass repeats the mistake perfectly. **L3C35**: melting is a change of state, so it changes the state and nothing else -- iron wants oxygen less than aluminium does, so no furnace can burn it out. **L3B35**: the heap's heat comes from the organisms the heat kills, so it cannot be hotter than they can survive.\n\n**The one line to remember:** Level 2 asked what you have to supply -- recovery, heat, air -- and Level 3 answers that **each of the three processes is stopped by exactly the property that makes it work**, which is why you cannot buy your way past any of them, and why the useful decisions all turn out to be made before the material arrives."
        }
    };
}
