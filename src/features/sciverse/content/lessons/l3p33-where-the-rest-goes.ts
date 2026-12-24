import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 33, physics. Mechanism + Limit.
 *
 * L2P33 gave E = base x efficiency^n and said the efficiency is "2% to 20%", with
 * endotherms low and ectotherms high. Two things were wrong with that, and they are the
 * same mistake: the 2-20% figures it quoted are PRODUCTION efficiencies -- one of three
 * fractions -- and it never said where the other 90% goes.
 *
 * The removal is to open the single number. A link in a food chain is three fractions
 * multiplied, in the order a mouthful meets them:
 *
 *   ecological efficiency = eaten x absorbed x built
 *
 * and each has a different destination for what it loses. What is never eaten dies where
 * it stands; what is eaten and not absorbed leaves as droppings; both go to the
 * decomposers. Only the third loss -- respiration -- leaves the ecosystem, as heat, which
 * is L3P3's one-way trip. So of a meadow's 20,000 kJ, 16,800 goes to the soil and 1,280
 * up the chain: the decomposers get THIRTEEN times what the next level up gets, and the
 * food chain is the side branch. That hands L3C33 its subject.
 *
 * The limit half: at 6.4% a square metre delivers 0.335 kJ/yr to level 4, so one top
 * predator needing 150,000 kJ/yr needs 45 hectares and a breeding population of 50 needs
 * 22 km2. A fifth level needs 350 km2. The chain does not end because the energy reaches
 * zero -- it never does -- but because the area a POPULATION needs outruns the habitat.
 *
 * Frame of reference: every fraction is a share of what the level below GREW in one year,
 * and "lost" always means lost to that level, not destroyed.
 *
 * Still standing: the three fractions are measured for each pair of species, not derived.
 * Nothing here says why a grasshopper absorbs 40% rather than 60% -- that is chemistry,
 * and L3C33 takes it up. And it treats a food chain as a chain, when most real animals
 * feed at more than one level at once.
 */
export function getL3P33Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P33 handed you one number and one formula. **Energy at level n = base x efficiency to the power of n**, with the efficiency somewhere between 2% and 20%.\n\nIt never said where the other 90% goes. That sounds like a detail. It is the whole of what an ecosystem does for a living.\n\nYour dials are **Share Eaten** and **Share Built Into Body**, both in per cent, and the picture follows **one square metre of meadow** through a single year -- the same square metre L2P33 used, growing the same **20,000 kilojoules** of grass.\n\nStart with the first question, and answer it about the meadow rather than about the arithmetic.\n\nOf all the grass that grows on a square metre of meadow in a year, **how much of it is eaten by anything at all?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Well under half of it. Most of the grass is never eaten by anything — it simply dies where it stands.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Nearly all of it. The 90% loss happens inside the animals, burned up as heat, so the grass itself must mostly get eaten.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**The biggest loss of all happens before anything has taken a bite.**\n\nGo and look at a meadow in October. Nothing ate most of it. The stems are standing there brown, and they are going to fall over and rot.\n\nMeasured across real places, the share of a year's plant growth that gets eaten by animals runs roughly like this:\n\n| | **share eaten** |\n| --- | --- |\n| grassland | about **40%** |\n| forest | about **5%** |\n| open ocean | up to **50%** |\n\nA forest is the extreme case and the reason is obvious once you say it: most of a forest is **wood**, and almost nothing eats wood while it is alive. A tree puts decades of growth into a trunk that no herbivore touches.\n\nSo the first fraction is not a rounding error. In a forest it throws away nineteen parts in twenty before a single mouthful is swallowed.\n\nAnd **thrown away is the wrong phrase**, which is the next thing to fix.",
            options: [
                { id: 'cont', label: "If it is not eaten, where does it actually go?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Right -- and the energy that is not eaten has somewhere to go.**\n\nThe frame of reference first, because every number below is a share of the same thing. Each fraction is a share of **what the level below grew in one year**, and **lost** always means lost to that level, never destroyed. L2C33's rule still holds: nothing is destroyed, it only moves.\n\nL2P33's single efficiency is three fractions multiplied, and the way to keep them straight is to follow one mouthful in order:\n\n**1. Eaten.** Of the grass that grew, what gets into a mouth. The rest dies standing.\n\n**2. Absorbed.** Of what is swallowed, what crosses the gut wall. Grass is mostly **cellulose**, and the rest leaves as droppings.\n\n**3. Built.** Of what is absorbed, what becomes new body. The rest is **respired** -- spent on staying alive -- and leaves as heat.\n\n**ecological efficiency = eaten x absorbed x built**\n\nThat holds for **one link**, between one level and the next. Every link has its own three, and they are measured rather than derived.\n\nNow the part that matters more than the formula. **The three losses do not go to the same place.**\n\n| **what is lost** | **where it goes** |\n| --- | --- |\n| never eaten | falls to the ground -- to the **decomposers** |\n| not absorbed | leaves as droppings -- to the **decomposers** |\n| respired | leaves as **heat** |\n\nTwo of the three are still in the ecosystem, in a different queue. Only the third is gone, and it is gone for good: **L3P3 showed that heat at the temperature of a living thing cannot be turned back into work.** Energy makes a one-way trip through an ecosystem, and respiration is where each level gets off.",
            options: [
                { id: 'work', label: "Put the three fractions on the meadow.", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**One square metre, one year, 20,000 kJ of grass, and a grasshopper eating it.**\n\nGrasshoppers are **ectotherms** -- they take their warmth from their surroundings -- and the typical figures for an insect on grassland are **40%, 40% and 40%**. Follow the energy:\n\n| | | **to the next level** | **lost, and to where** |\n| --- | --- | --- | --- |\n| grass grown | 20,000 kJ | | |\n| **eaten** 40% | | 8,000 kJ | 12,000 kJ **to the soil** |\n| **absorbed** 40% | | 3,200 kJ | 4,800 kJ **to the soil** |\n| **built** 40% | | **1,280 kJ** | 1,920 kJ **as heat** |\n\n0.40 x 0.40 x 0.40 = **0.064**, so 6.4% reaches the grasshoppers -- which is roughly L2P33's 10% rule, now with its working shown.\n\nAnd then look at the right-hand column, because it is the surprise:\n\n**to the decomposers: 12,000 + 4,800 = 16,800 kJ**\n**up the food chain: 1,280 kJ**\n**lost as heat: 1,920 kJ**\n\n**The decomposers get thirteen times what the next level up gets.** The food chain in the textbook diagram -- grass, grasshopper, bird, hawk -- is the thin branch. The thick one goes into the ground.\n\nNow run the same grass through a **warm-blooded** animal instead. A shrew absorbs more, because meat and insects digest better than grass, but it spends nearly everything it absorbs on holding its body at 37 °C:\n\n| | **grasshopper** | **shrew** |\n| --- | --- | --- |\n| eaten | 40% | 40% |\n| absorbed | 40% | **50%** |\n| built | 40% | **2%** |\n| **efficiency** | **6.4%** | **0.4%** |\n\nSame meadow, same 20,000 kJ, and **sixteen times** the difference in what reaches the level above.\n\nThis is also where L2P33 needs correcting. It said ecological efficiency runs from **2% to 20%** and blamed warm blood. Those two numbers are real, but they are the **built** fraction on its own -- the third of the three. Multiply the other two in and a warm-blooded link lands nearer **half a per cent** than two.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Your turn, in a forest instead of a meadow.**\n\nCaterpillars eat oak leaves. Caterpillars are insects, so take **absorbed 40%** and **built 40%**, exactly as for the grasshopper.\n\nBut only **5%** of what an oak grows in a year is eaten by anything, because most of the growth is wood.\n\n**What is the ecological efficiency of that link?**",
            options: [
                { id: 'right', label: "0.8%. Multiply all three: 0.05 × 0.40 × 0.40 = 0.008.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'avg', label: "About 28%, the average of 5%, 40% and 40%.", nextNodeId: 'math_wrong' },
                { id: 'one', label: "5%, because the share eaten is the smallest of the three and that is what limits it.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**0.05 x 0.40 x 0.40 = 0.008, which is 0.8%.**\n\nThe two wrong answers are both worth naming, because they are opposite mistakes about the same thing.\n\n**Averaging them** treats the three as alternatives -- as though the energy picked one route. It does not. It must pass all three in turn, so they multiply. Averaging always flatters the answer, and here it flatters it by a factor of 35.\n\n**Taking the smallest** treats the other two as free. They are not. The 5% is the worst of the three and it still only accounts for part of the loss -- the other two take a further four fifths of what survives it. **A chain of fractions is always smaller than its smallest member**, and that is worth keeping, because it is the general rule rather than a fact about oak trees.\n\nSo an oak-and-caterpillar link is **eight times worse** than a grass-and-grasshopper link, and the whole difference is in the first fraction.\n\nWhich does **not** mean a forest is a poor place. It means a forest sends almost everything it grows down the other route. A forest's real food chain is the one in the leaf litter, and that is where most of its animals are.",
            options: [
                { id: 'retry', label: "They multiply, and the first fraction is where a forest differs.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture follows one square metre of meadow through its year. The **20,000 kJ** of grass arrives at the left as a band, and the band forks three times -- once at each fraction. What leaves downwards goes to the **soil**; what leaves upwards is **heat**; what carries on to the right is the animal.\n\nThe middle fraction, **absorbed**, is held at **40%** and drawn on the picture, because it varies least of the three.\n\nThings worth doing:\n\n- Start at **eaten 40%** and **built 40%** -- the grasshopper. Read the three destinations off the picture: **16,800 kJ to the soil, 1,920 as heat, 1,280 up the chain.** The two arrows going into the ground are the biggest things on the screen, and they are supposed to be\n- Now drop **Share Built Into Body** to **2%**, the warm-blooded setting, and leave everything else alone. The ribbon leaving to the right almost vanishes and the **heat** arrow takes nearly all of what the gut absorbed. That one dial is the whole endotherm story\n- Put **built** back to 40% and drop **Share Eaten** to **5%**, the forest. Watch which arrow grows: the heat arrow **shrinks** as well, because there is less going through the animal to respire. **A forest loses less to heat than a meadow does**, and keeps more of its energy in the ground\n- Find the setting that sends least to the soil. It is **eaten 60%**, and the built dial does not come into it at all -- and even there the soil still takes **more than three quarters**. There is no dial position at which the food chain is the main route\n- Watch the efficiency figure as you move either dial. It is a **product**, so a dial that halves goes straight through it: halving either one halves the answer, so either dial does the same thing to the answer, even though the losses go to completely different places",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Why does a food chain stop at four or five levels?**\n\nRun the meadow up at 6.4% a step and watch what a square metre delivers in a year:\n\n| level | | **kJ per square metre per year** |\n| --- | --- | --- |\n| 1 | grasshoppers | 1,280 |\n| 2 | small birds | 81.9 |\n| 3 | hawks | 5.24 |\n| 4 | a predator of hawks | **0.335** |\n\nL2P33's hawk needs **150,000 kJ** a year. At level 3 that is 150,000 / 5.24 = **28,600 square metres**, about three hectares. At level 4 it is 150,000 / 0.335 = **45 hectares** for one animal.\n\nThe energy never actually reaches zero. Divide by 0.064 as many times as you like and there is always something left.\n\nSo **what stops the chain?**",
            options: [
                { id: 'pop', label: "A single animal is not enough — a species needs a breeding population, and the area for fifty of them at level 4 is bigger than most habitats are.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'zero', label: "The energy runs out. After four steps there is effectively nothing left to eat.", nextNodeId: 'checkpoint_wrong' },
                { id: 'size', label: "The animals get too big. Each level has to be larger than the one below it, and there is a limit to how large an animal can be.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Neither, and the real answer is about area rather than about energy at all.**\n\n*The energy runs out* is the natural answer and the table says otherwise. 0.335 kJ per square metre per year is not nothing -- spread it over enough square metres and it feeds anything you like. Dividing by 0.064 never reaches zero.\n\n*The animals get too big* is a rule people half-remember and it is not even generally true. A shrew eats beetles; a fox eats shrews and also eats blackberries. Plenty of predators are smaller than their prey.\n\n**What runs out is the land.**\n\nOne level-4 predator needs 45 hectares. But a single animal is not a species -- it cannot breed, and a population small enough to be wiped out by one bad winter will be. Take **50 animals** as a rough floor for a population that persists:\n\n| | **area for one** | **area for fifty** |\n| --- | --- | --- |\n| level 3, a hawk | 2.9 hectares | 1.4 km2 |\n| level 4 | 45 hectares | **22 km2** |\n| level 5 | 700 hectares | **350 km2** |\n\n350 square kilometres is a square **19 km** on a side, all of it unbroken habitat of the same kind. There are places that big and there are not many, and a fifth level has to find one.\n\nSo the chain does not end where the energy ends. **It ends where the map ends**, which is why the top predators are the first thing a habitat loses when it is cut into pieces -- the pieces are each too small to hold a population, even though the total area has not changed. L3B10 found the same thing counting species; this is the energetic reason behind it.",
            options: [
                { id: 'retry', label: "The land runs out before the energy does.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and it is a sharper answer than the one about energy running out.**\n\nThe energy never runs out. 0.335 kJ per square metre per year is a real number and dividing by 0.064 never reaches zero. What runs out is **area**:\n\n| | **area for one** | **area for a population of fifty** |\n| --- | --- | --- |\n| level 3, a hawk | 2.9 hectares | 1.4 km2 |\n| level 4 | 45 hectares | **22 km2** |\n| level 5 | 700 hectares | **350 km2** |\n\n350 square kilometres is a square **19 km** on a side of unbroken habitat. A fifth level is not impossible -- it is just rare, and it needs somewhere very large.\n\nThat explains three things at once that otherwise look unrelated.\n\n**Top predators go first when a habitat is broken up.** Cut 350 km2 into ten pieces of 35 and the total area is unchanged, but no piece holds a population. Energy per square metre did not change; the map did.\n\n**The sea runs longer chains than the land.** Its first fraction is the one that differs -- up to half the growth is eaten, because there is no wood in the ocean and the producers are single cells with nothing to defend.\n\n**And an efficient chain is a long chain.** At 0.4% a step, the warm-blooded setting, level 3 alone would need 150,000 / 0.00032 per square metre -- the chain is over before it starts. The ectotherm links are what make a fourth level possible at all.",
            options: [
                { id: 'disc', label: "The chain ends where the map ends!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that L2P33's single efficiency is three fractions multiplied, and that the 90% it never accounted for mostly goes sideways rather than upwards.**\n\n- A link in a food chain is **eaten x absorbed x built**, in the order a mouthful meets them\n- **Eaten** is the share of a year's growth that gets into a mouth: about **40%** on grassland, about **5%** in a forest, because most of a forest is **wood** and nothing eats it alive\n- **Absorbed** is the share of a mouthful that crosses the gut wall. Grass is mostly **cellulose**, so the rest leaves as droppings\n- **Built** is the share of that which becomes new body. The rest is **respired**, and leaves as heat\n- **The three losses go to three different places**, and only one of them leaves: what is never eaten and what is not absorbed both go to the **decomposers**, while respiration goes to **heat** -- and L3P3 showed heat at body temperature cannot be turned back into work\n- On a square metre of meadow at 40/40/40: **16,800 kJ to the soil, 1,920 as heat, 1,280 up the chain.** The decomposers get **thirteen times** what the next level up gets, and there is **no dial setting** at which that reverses\n- **A chain of fractions is always smaller than its smallest member** -- so averaging them, or taking the worst one, both give the wrong answer\n- L2P33's **2% to 20%** was the **built** fraction alone, not the whole efficiency. Multiply the other two in and a warm-blooded link is nearer **0.4%** than 2%\n- Same grass: a grasshopper link is **6.4%** and a shrew link is **0.4%** -- **sixteen times** apart, from one of the three fractions\n- **The chain ends where the map ends.** The energy never reaches zero, but a level-5 predator needs 700 hectares each and **350 km2** for a population of fifty -- a square 19 km on a side\n- Which is why **fragmenting a habitat removes the top predators without removing any area**, and why the open ocean -- where half the growth is eaten -- runs the longest chains on Earth\n- **Still standing:** the three fractions are **measured** for each pair of species, not worked out. Nothing here says why a grasshopper absorbs 40% rather than 60%, because that is a question about chemistry -- and L3C33 takes up exactly that for the 84% that went into the ground. This lesson also treats a food chain as a **chain**, when most real animals feed at more than one level at once.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 33, Level 3 physics", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 -- Where the Rest Goes**\n\nL2P33 could multiply by the efficiency. This lesson opens it.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| the efficiency | one number, 2% to 20% | **eaten x absorbed x built** | the 2-20% was the **built** fraction alone |\n| the other 90% | not mentioned | two losses to the **soil**, one to **heat** | the decomposers get **13 times** the next level |\n| warm blood | lowers the efficiency | lowers **one** of the three | 6.4% becomes **0.4%**, not 2% |\n| forest versus meadow | not distinguished | the **eaten** fraction, 5% against 40% | a forest feeds its floor, not its canopy |\n| the number of levels | not asked | area for a **population** | **350 km2** for a fifth level |\n\n**What it changes about an ecosystem.** The food chain is not the main route and never was. On this meadow it carries 6.4% of the year's growth while the ground takes 84%, and no setting of either dial turns that round. A diagram with grass at the bottom and a hawk at the top is drawing the exception.\n\n**The one line to remember:** three fractions in a row, and only the third one's loss actually leaves -- so most of what a meadow grows is not lost at all, it has gone into the ground, which is where L3C33 picks it up."
        }
    };
}
