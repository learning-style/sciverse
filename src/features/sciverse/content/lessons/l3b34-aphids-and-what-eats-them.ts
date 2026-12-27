import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 34, biology. Mechanism + Limit. Closes the Big Idea.
 *
 * L2B34 derived the spray threshold -- cost / damage = 25 / 6 = 4.2 aphids per ear -- and
 * named its own weak point: "this threshold assumes the aphids sit still while the farmer
 * decides. They do not."
 *
 * The removal is structural rather than arithmetical, which is what a B slot is for. The
 * aphid's speed is reproductive ANATOMY: no males, no eggs, no mating, and a female born
 * already carrying her daughters, who already carry her granddaughters -- three
 * generations inside one animal, so a colony doubles in about three days. Its predator
 * cannot match that at any density, because a ladybird must find a mate, lay eggs, and
 * pass through four larval instars and a pupa: one or two generations a YEAR, and it has
 * to fly in from a hedgerow before any of that starts.
 *
 * So a spray that kills both resets two clocks that run at completely different speeds,
 * and the gap between them is the lesson:
 *
 *   recovery time = 4.3 x the doubling time   (a 95% kill is 4.3 doublings back)
 *
 * 13 days for the aphids against about 21 for the predators leaves an EIGHT-DAY window
 * with nothing eating them, and eight days at three-day doubling is 2^2.67 = 6.4x. The
 * field returns to 5 aphids per ear and then runs on to 32 -- against L2B34's threshold
 * of 4.2. The spray bought thirteen days and handed back a population eight times the one
 * it was aimed at.
 *
 * The reversal, which closes the Big Idea: a field sitting under the threshold is not a
 * field where nothing is happening. It is a field where the predators are winning, for
 * nothing, and L2B34 read that as an absence. Level 2 measured a LEVEL; the level was the
 * output of two rates that are still running.
 *
 * Frame of reference: every count is aphids per EAR of wheat, and "back" always means
 * back to the population the spray was aimed at, not back to zero.
 *
 * Still standing: the growth is drawn as a clean exponential, which is only honest for
 * the first fortnight -- past about 50 aphids an ear the colony crowds, winged forms are
 * produced and they leave, so the curve bends over and the damage stops tracking the
 * count. And it assumes the spray kills aphid and predator alike, which is true of a
 * broad-spectrum pyrethroid and false of a selective aphicide -- the whole practical
 * question is which one is in the tank.
 */
export function getL3B34Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2B34 worked out when to spray, and it is still the right sum: the spray costs **£25 a hectare**, one aphid per ear costs **£6** of grain, so it is worth spraying at **4.2 aphids per ear**.\n\nThen it said what it had assumed -- *this threshold assumes the aphids sit still while the farmer decides. They do not.*\n\nThey really do not, and this lesson is about how far from sitting still they are.\n\nYour dials are **How Fast the Aphids Double** and **How Long the Predators Take**, and the picture is three ears of wheat from the same field, on three days in the fortnight after a spray -- the aphids racing their predators back.\n\nStart with the animal. A cereal aphid colony can double in about **three days** -- it can be a hundred times bigger in three weeks.\n\n**How does anything reproduce that fast?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "It must be skipping steps that normally cost time — mating, or an egg stage, or growing up.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "It lays an enormous number of eggs. Small insects make up in numbers what they lack in size, so one female must lay thousands.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**A summer aphid lays no eggs at all.**\n\nThat is not a detail. It is the whole reason it can go so fast, and the numbers say so: an aphid produces only about **five young a day**, and perhaps **sixty** in her whole life. A housefly lays five hundred. A cod lays millions.\n\nSo the aphid is not winning on **how many**. It is winning on **how soon**, and the difference between those two is the whole of this lesson.\n\nCount what a normal insect has to get through between one generation and the next:\n\n| | **a normal insect** | **a summer aphid** |\n| --- | --- | --- |\n| find a mate | days | **skipped** |\n| lay eggs | days | **skipped** |\n| the egg develops | a week or more | **skipped** |\n| the young grows up | two to three weeks | about a week |\n\nThree of those four steps are simply **not there**, and the fourth is short. A population is not driven by how many young each female has -- it is driven by **how fast the cycle turns**, and the aphid has thrown away most of the cycle.\n\n**It gets a hundred times bigger in three weeks out of sixty young per female.** The housefly's five hundred eggs cannot do that, because they have to wait.",
            options: [
                { id: 'cont', label: "How can it skip all of that?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**By being built differently, and the detail is startling enough to be worth saying plainly.**\n\nThe frame of reference first: every count below is **aphids per ear** of wheat, and **back** always means back to the population the spray was aimed at, never back to zero.\n\nThree features, each of which removes a delay.\n\n**No males.** A summer aphid reproduces by **parthenogenesis** -- the young develop from unfertilised cells, so every single aphid in the colony is a female that can reproduce. In an ordinary insect half the population cannot, so half the food goes into animals that produce nobody.\n\n**No eggs.** She is **viviparous**: the young are born as miniature aphids, already walking, already feeding. There is no egg to be laid, warmed, guarded or hatched.\n\n**And the one that is genuinely hard to believe.** Inside a newborn aphid there are already developing daughters -- and inside *those* there are already granddaughters. Three generations exist inside one animal at once. They are called **telescoping generations**, and the effect is that a female starts producing young within days of her own birth, because her daughters were started before she was.\n\nNow put her predator beside her. A **ladybird** is an ordinary insect with the full set of steps:\n\n| | **aphid** | **ladybird** |\n| --- | --- | --- |\n| mating | none needed | required |\n| egg stage | none | several days |\n| growing up | four moults, about a week | four **instars**, then a **pupa** |\n| generations a year | **thirty or more** | **one or two** |\n\n**These two animals are not playing the same game.** And the mismatch is anatomical -- it is in how each one is built and how it develops, not in how hard either is trying. L3B15 found the same ceiling from the other side: a predator's year is a budget of hours, and no amount of prey makes a ladybird finish its pupa sooner.",
            options: [
                { id: 'wasp', label: "What about the parasitoid wasps?", nextNodeId: 'wasp' },
                { id: 'work', label: "So what happens after a spray?", nextNodeId: 'worked' }
            ]
        },

        wasp: {
            id: 'wasp',
            speaker: 'AI',
            content: "**They work a completely different way, and they leave evidence you can count.**\n\nA **parasitoid wasp** is about two millimetres long. It does not eat aphids. It lands on one, bends its abdomen forward and lays a **single egg inside the living animal**, then flies off to find the next.\n\nThe egg hatches inside the aphid and the larva eats it from within, carefully -- the aphid goes on feeding and walking for days while it is being consumed, because a dead aphid is a wasted larva. At the end the larva glues what is left of its host to the leaf, and the aphid's skin hardens into a tan papery shell called a **mummy**, with a neat round exit hole where the adult wasp chewed its way out.\n\nSo a farmer walking a crop can read the mummies:\n\n| **what is on the ear** | **what it means** |\n| --- | --- |\n| live aphids only | nothing is attacking them yet |\n| **mummies among them** | a wasp population is already working |\n| mummies with **holes** | the wasps have finished and left, and are hunting now |\n\nThat is as close as farming gets to a free instrument. **The pest is keeping the record of its own control**, and a count of mummies against live aphids says whether the field needs a decision at all.\n\nThe wasp has the same timing problem as the ladybird, though -- one aphid per egg, and days inside the host before the next wasp emerges. It is slower than the colony it is attacking, and it is killed by the same spray.",
            options: [
                { id: 'back', label: "So what happens after a spray?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**A spray kills both animals. Then two clocks start, and they run at different speeds.**\n\nTake the field at L2B34's threshold -- **5 aphids per ear** -- with ladybirds and wasps working in it, and spray it with something that kills **95%** of everything.\n\n**The aphids.** 5 per ear becomes 0.25 per ear. To get back to 5 is a factor of 20, which is between four and five doublings -- call it **4.3**. So:\n\n**recovery time = 4.3 x the doubling time**\n\nAt three days a doubling that is **13 days**. Not from outside: from the survivors already on the plants, with no mating and no eggs to wait for.\n\n**The predators.** They are not recovering, they are **arriving**. The survivors are too few to matter, so the field has to be settled all over again from the hedgerows and field margins -- adults must fly in, find the colonies, mate, lay, and the eggs must hatch before anything starts eating. That is about **three weeks**.\n\n| | **back to work in** |\n| --- | --- |\n| aphids | **13 days** |\n| ladybirds and wasps | **about 21 days** |\n\nSo there is a window of **eight days** in which the aphid population is back to where it started and **nothing at all is eating it**. Before the spray it had been held there. Now it is not.\n\nEight days is **2.67 doublings**, which is a factor of **6.4**. So the field goes:\n\n**5 per ear → sprayed → 13 days → 5 per ear again → 8 free days → 32 per ear**\n\nagainst a threshold of **4.2**.\n\n**The spray bought thirteen days and handed back a population eight times the one it was aimed at.** Nothing went wrong, nothing was applied badly, and the chemical did exactly what it said.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**The same field, the same spray, but a cool fortnight afterwards.**\n\nAphids are insects, so their development runs on accumulated warmth -- **L3B26's degree-days**. A cool spell stretches the doubling time from three days to **six**.\n\nThe predators still take about **21 days** to come back.\n\n**What happens to the window?**",
            options: [
                { id: 'right', label: "It closes. Recovery now takes 4.3 × 6 = 26 days, so the predators are back before the aphids are — and there is no unguarded gap at all.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'same', label: "Nothing changes. Both populations are slowed by the cold, so the gap between them stays about eight days.", nextNodeId: 'math_wrong' },
                { id: 'worse', label: "It gets wider, because the cold slows the predators down more — they are larger animals with more growing to do.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The window closes, and the reason is that only one of the two clocks is a doubling.**\n\n4.3 x 6 = **26 days** for the aphids. The predators arrive at about 21. **They get there first**, and the field never has an unguarded fortnight.\n\n*Both are slowed by the cold* sounds even-handed and misses what the two clocks are measuring. The aphids' clock is **multiplication**, so a cooler fortnight stretches every doubling and the whole recovery with it. The predators' clock is mostly a **journey** -- adults flying in from the hedgerow -- and a journey does not double. Cold delays it somewhat; it does not multiply it.\n\n*The cold slows the predators more* has the sign wrong for the same reason.\n\nSo the window is a **weather** question, and that is worth more than the arithmetic:\n\n| **doubling time** | **aphids back in** | **predators back** | **unguarded window** |\n| --- | --- | --- | --- |\n| 2 days, hot | 9 days | 21 | **12 days** |\n| 3 days | 13 | 21 | **8 days** |\n| 5 days | 22 | 21 | **none** |\n| 6 days, cool | 26 | 21 | **none** |\n\n**A spray in a hot spell is a different action from the same spray in a cool one**, done with the same can on the same field for the same reason -- and the difference is not in how well it kills.",
            options: [
                { id: 'retry', label: "One clock doubles and the other is a journey.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **three ears of wheat** from the same field, on three days: the day it was sprayed, the day the aphids are back to where they started, and the day the predators finally return. The green dots on each ear are the **aphids** -- the first ear has none to speak of, and the third carries whatever the dials have let it grow to. The **ladybird** beside the third ear is the predators arriving. The strip underneath is time, and its shaded part is the stretch in which **nothing eats the aphids**.\n\nThings worth doing:\n\n- Start at **3 days** and **21 days**. The second ear carries the **5 an ear** the spray was aimed at, reached on day 13 -- and the third is covered, at **32**, because eight more days went by before anything arrived to eat them\n- Stretch the doubling to **5 days**, a cool fortnight. The shading disappears: the predators are back on day 21 and the aphids do not reach 5 until day 22, so the third ear is nearly bare. **The field never runs free**\n- Find where the shading first appears. At 21 days for the predators it is a doubling of **4.5 days** -- and every setting warmer than that opens a gap\n- Hold the doubling at 3 days and bring the predators back sooner, at **14 days**. The shading shrinks to almost nothing and the third ear carries **6**, which is what a hedgerow beside the field buys: the shorter the journey, the less of it there is\n- Push both dials to the corner -- doubling **2 days**, predators **35 days**. The third ear fills up and the reading stops at **50**, because the arithmetic stops being honest there: past about 50 an ear the colony crowds, and crowded aphids grow **wings** and leave",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**A farmer walks a field every week all season and the count never goes above 2 aphids per ear.**\n\nL2B34's threshold is 4.2, so there is nothing to decide and no spray is justified. The field looks quiet.\n\nBut an aphid colony doubles every three days. Two per ear, left alone and doubling, would be **over a hundred** per ear in three weeks.\n\n**Why is the count sitting still?**",
            options: [
                { id: 'held', label: "Because it is not sitting still — it is being held. The aphids are multiplying at full speed and the predators are removing them at the same rate, so a steady count is two fast rates cancelling.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'few', label: "Because the field has very few aphids in it, and small populations grow slowly until they build up enough numbers.", nextNodeId: 'checkpoint_wrong' },
                { id: 'food', label: "Because the wheat can only support about 2 aphids per ear, so the population has reached the limit of its food supply.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Neither, and the real answer is the point of the whole lesson.**\n\n*Small populations grow slowly* is the opposite of true for a doubling: a colony of two doubles exactly as fast as a colony of two hundred. Multiplication does not care how big the number already is, which is Big Idea 25's finding and the reason it applies here.\n\n*It has run out of food* is wrong by a factor of twenty-five. A wheat ear supports **50 or more** aphids before it is crowded -- the lab runs out of space on the screen before the plant runs out of sap. At 2 per ear the aphids are nowhere near any limit the plant sets.\n\n**The count is sitting still because something is holding it there.** The aphids are reproducing at full speed, and ladybird larvae, hoverfly larvae and parasitoid wasps are removing them just as fast. **A flat line is not the absence of a process; it is two fast processes cancelling.**\n\n| | **what the farmer sees** | **what is happening** |\n| --- | --- | --- |\n| 2 per ear, week after week | a quiet field | a colony doubling every 3 days, fully eaten |\n| the same count after a spray | the same quiet field | nothing eating anything |\n\nThe two fields look identical on the clipboard, and they are about to behave completely differently. **L2B34 was reading a level, and the level is the output of two rates.**",
            options: [
                { id: 'retry', label: "A flat line is two rates cancelling.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and it changes what a low count means.**\n\nA field at 2 aphids per ear is not a field where nothing is happening. It is a field where a colony doubling every three days is being **eaten as fast as it is born**, free of charge, by animals nobody bought. **A flat line is two fast rates cancelling**, and L2B34 read it as an absence.\n\nSo the threshold has a term in it that L2B34 could not see. Its sum was the right shape:\n\n| | **L2B34's cost of spraying** | **what it is really** |\n| --- | --- | --- |\n| the can | £25 a hectare | £25 a hectare |\n| the predators | not counted | **the rest of the season's free control** |\n\nAnd the second half of that is not a small correction. It is the eight-day window, the 32 aphids per ear, and the second spray that then becomes necessary -- which kills the predators again, a fortnight earlier than the first one did. **Each spray makes the next one more likely.**\n\nThree things follow, and they are what the people who do this for a living actually do.\n\n**Set the action threshold below the break-even.** L2B34's 4.2 is the point where spraying *starts* to pay. By the time a sprayer is booked and the wind drops, the colony has doubled twice -- so the number to act on is deliberately lower, and the gap is the time it takes to act rather than any uncertainty about the arithmetic.\n\n**Count what else is on the ear.** Mummies and ladybird larvae are evidence that the free control is working, so the same aphid count means two different things depending on what is sitting beside it.\n\n**And if you must spray, spray something narrow.** A broad-spectrum pyrethroid kills everything with six legs. A selective aphicide leaves the ladybirds and the wasps alive, and the window never opens -- which is the only part of this whole lesson the farmer actually controls.",
            options: [
                { id: 'disc', label: "The level was never the thing to measure!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that L2B34's threshold was a level, and that two fast rates were making it.**\n\n- A summer aphid lays **no eggs** and has **no males**: **parthenogenesis** means every aphid is a reproducing female, and **viviparity** means the young are born walking and feeding\n- And inside a newborn aphid there are already daughters carrying granddaughters -- **telescoping generations**, three inside one animal, so she begins producing young within days of her own birth\n- So the aphid wins on **how soon**, not **how many**: about **sixty** young in a lifetime against a housefly's five hundred, and a hundred times bigger in three weeks anyway, because it has thrown away mating, the egg and most of growing up\n- A **ladybird** has all of it -- mating, eggs, four **instars**, a **pupa** -- and manages **one or two generations a year** against the aphid's thirty. **These two animals are not playing the same game**, and the mismatch is anatomical\n- So a spray that kills both starts two clocks at different speeds. Getting back from a 95% kill is **4.3 doublings**, which is **13 days** for the aphids from the survivors already on the plants, against about **21** for predators that must fly back in from a hedgerow\n- That leaves an **eight-day window** with nothing eating the aphids -- 2.67 doublings, a factor of **6.4** -- so the field goes from 5 per ear to **32**, against L2B34's threshold of **4.2**. **The spray bought thirteen days and handed back eight times the population it was aimed at**\n- The window is a **weather** question, because only one of the clocks is a doubling: the aphids' recovery stretches with the cold (**L3B26's degree-days**) while the predators' is mostly a **journey**, and a journey does not double. At 4.9 days a doubling the window closes entirely\n- **A field under the threshold is not a quiet field.** At 2 aphids per ear a colony doubling every three days is being eaten exactly as fast as it is born: **a flat line is two fast rates cancelling**, and L2B34 read it as an absence\n- So the cost of spraying is **£25 plus the rest of the season's free control**, and **each spray makes the next one more likely**, a fortnight sooner each time\n- Hence the three things actually done: an **action threshold set below the break-even** to pay for the days it takes to act, a count of **mummies** and larvae beside the aphids, and a **selective** aphicide rather than a broad-spectrum one -- which is the only part of this the farmer controls\n- **Still standing:** the growth is drawn as a clean doubling, which is honest for a fortnight and no longer. Past about **50 an ear** the colony crowds, winged forms are produced and they **leave** -- so the curve bends over, the damage stops tracking the count, and the aphids that go are how next year's fields are found. And all of this assumes the spray kills aphid and predator alike: true of a broad-spectrum pyrethroid, false of a selective one, and that difference is the whole practical question.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 34, Level 3", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- Aphids and What Eats Them**\n\n**The takeaway.** A summer aphid has **no males, no eggs** and **telescoping generations** -- daughters carrying granddaughters inside a newborn -- so a colony doubles in about three days, while a **ladybird** must mate, lay, and pass through four **instars** and a **pupa** for one or two generations a year. A spray kills both and starts those two clocks together: the aphids are back in **13 days** from survivors already on the plants, the predators in about **21** because they have to fly in, and the **eight-day window** between is 2.67 doublings, so the field runs on to **32 aphids per ear** against a threshold of **4.2**. The window is a weather question, because only one of the clocks is a doubling and the other is a journey. And the deepest change is to what a low count means: **a field at 2 aphids per ear is two fast rates cancelling**, so L2B34 was reading a level and the level was being held there for nothing.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| the aphids | a number on an ear | **no males, no eggs**, generations nested | doubling in three days |\n| the predators | not counted | full **metamorphosis**, 1-2 a year | they cannot match it, ever |\n| what a spray does | removes the aphids | resets **two clocks** at different speeds | 13 days against 21 |\n| the window | not asked | 8 days x 2.67 doublings | **5 per ear becomes 32** |\n| the weather | not asked | one clock doubles, one is a journey | the gap closes at 4.9 days |\n| a low count | nothing to decide | **two fast rates cancelling** | the spray stops the subtraction |\n\n**How the three lessons answer the Big Idea.** Level 2 drew a boundary round the field and balanced what crossed it -- water in, salt in, pests counted -- and got three divisions that tell a farmer where to stop. Level 3 finds that in every one of them the deciding term is **on the other side of that boundary**. **L3P34**: the crop's 450 mm came out of the sky, **9 MJ a day divided by the 2.4 MJ a millimetre costs**, with nothing of the crop in it. **L3C34**: the valley can consume **1 − C_in/C_max** of its river whatever its farms do, so the limit was set by the rock upstream and by the neighbours. **L3B34**: the pest threshold was being held down by animals living in the hedge.\n\n**The one line to remember:** every number Level 2 measured was a **level**, and underneath each one a **rate** was still running — the sun still arriving, the salt still concentrating, the aphids still doubling — which is why a farm's hardest decisions are all about things that are not on the farm.\n\n**Next:** Big Idea 34 is complete at Levels 2 and 3."
        }
    };
}
