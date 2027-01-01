import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 36, chemistry.
 *
 * L2C36 worked out the DOSE -- demand plus residual -- and confessed that it had said
 * nothing about time: 'nothing here says how long the chlorine needs to kill anything,
 * only how much survives being eaten.' This is that.
 *
 * MECHANISM. Killing is a rate process. A germ is not destroyed by a threshold being
 * crossed; it is destroyed by being hit, and the chance of a hit per minute is set by
 * how much chlorine is around. So survivors fall by a constant factor for every unit of
 * concentration x time, and the quantity bought is the PRODUCT:
 *
 *   Ct = chlorine left in the water x minutes in the tank      (mg.min/L)
 *
 * 2 mg/L for 60 min and 4 mg/L for 30 min are the same purchase. That single idea turns
 * L2C36's residual from a protection into a rate of payment.
 *
 * The chemistry underneath is speciation. Chlorine in water gives
 *   Cl2 + H2O -> HOCl + H+ + Cl-
 * and HOCl is a weak acid:
 *   HOCl <-> H+ + OCl-     pKa 7.5
 * HOCl is small and NEUTRAL and crosses the cell membrane; OCl- carries a negative
 * charge and is turned away by a membrane surface that is itself negative. So the same
 * 'free chlorine' is 91% HOCl at pH 6.5, 76% at pH 7, 24% at pH 8 and 9% at pH 8.5 --
 * and pH appears nowhere in L2C36's dose equation. A calibration constant with a
 * dependence nobody noticed, which is Big Idea 26's pattern again.
 *
 * LIMIT. The Ct a tank can give is 120 mg.min/L at 2 mg/L for an hour. Measured
 * Ct values: E. coli 0.05, viruses 6, Giardia 100 (at pH 7; 150 at pH 8, 215 at
 * pH 9), Cryptosporidium about 15,000. So the tank clears bacteria 2,400 times over,
 * viruses 20 times, Giardia by 20% -- and misses Cryptosporidium by a factor of 125.
 * At a drinkable 2 mg/L that oocyst needs 125 HOURS. No dose and no tank reaches it,
 * so it has to be removed PHYSICALLY, which is L3P36's bed. The two barriers are a
 * division of labour rather than two attempts at one job.
 *
 * The Ct figures are measured, not derived -- they come from disinfection tables -- and
 * the lesson says so.
 *
 * Frame of reference: every concentration is chlorine LEFT IN THE WATER after the
 * demand has eaten, never the dose added; every time is spent in the contact tank.
 *
 * Still standing: Ct treats the tank as though every drop spends the same time in it,
 * and no tank does -- some water short-circuits to the outlet in minutes. And the
 * figures here are all at about 10 C; cold water needs roughly twice the Ct, which is
 * why the hardest day of the year is in winter.
 */
export function getL3C36Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2C36 got the dose right -- **chlorine to add = what the water eats + what you want left over** -- and then stopped one step short of the thing you want to know. It never said what the leftover **does**.\n\nLook at the back of a bottle of hand sanitiser and you will find the missing half already printed there: **rub for 20 seconds**. Contact lens solution says **soak for six hours**. Bleach on a kitchen surface says **leave for five minutes before wiping**.\n\nNone of those is a dose. Every one of them is a **time**, printed beside the dose, as though the two were equally important -- which is the claim this lesson is going to test.\n\nSo: water leaving a treatment plant carries about **2 mg/L of chlorine**. Your dials are **Chlorine Left in the Water** and **Time in the Tank**, and the picture is the **contact tank** -- the long folded channel the water walks through on its way out.\n\n**Is 2 mg/L enough to make it safe?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "There is no answer yet — enough for how long? A germ passing through in ten seconds has met almost nothing.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Yes. 2 mg/L is well above the 0.5 the standard asks for, and the residual is the protection, so the water is covered.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**A concentration on its own cannot kill anything, because killing is not a threshold -- it is a rate.**\n\nThink about what has to physically happen. A chlorine molecule has to **meet** a germ and get through its outer surface. Nothing in the water is steering it; it arrives by chance. So the useful question is not *how much chlorine is there* but **how many chances has this germ had**, and that depends on the concentration **and** on how long the germ has been swimming about in it.\n\n| | **a threshold** | **a rate** |\n| --- | --- | --- |\n| what decides | is the level high enough? | how many chances, over how long? |\n| doubling the amount | may change nothing | **halves the time needed** |\n| waiting longer | changes nothing | **does the same job** |\n\nSurvivors therefore fall by a constant factor for each fixed amount of chance given. Ten minutes at 2 mg/L takes a hundred germs to ten; another ten minutes takes ten to one. So **the thing being bought is a product**, and it has a name and a unit.",
            options: [
                { id: 'cont', label: "What is the product, and what is it measured in?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Concentration multiplied by time, written Ct and measured in milligram-minutes per litre.**\n\n**Ct = chlorine left in the water x minutes in the tank**\n\nAnd because it is a product, it can be paid in different coins for the same price:\n\n| **chlorine** | **minutes** | **Ct** |\n| --- | --- | --- |\n| 4 mg/L | 30 | **120** |\n| 2 mg/L | 60 | **120** |\n| 1 mg/L | 120 | **120** |\n| 0.5 mg/L | 240 | **120** |\n\nEvery row is the same purchase. That is why the **contact tank** exists at all and why it is shaped the way it is: a long channel folded back on itself with baffles, so that water cannot cross it quickly. The tank is not storing water. **It is buying time**, which is half the product.\n\nThe condition on the formula is worth stating where it is introduced: Ct assumes the chlorine concentration holds steady across the tank. It does not quite -- the demand L2C36 measured is still being eaten -- which is why the residual is measured at the **far** end and uses that lower number.\n\nAnd now the half of this that is chemistry rather than arithmetic, because **not all of that 2 mg/L is doing the same job.**",
            options: [
                { id: 'cont', label: "It is all chlorine. How can some of it be different?", nextNodeId: 'species' }
            ]
        },

        species: {
            id: 'species',
            speaker: 'AI',
            content: "**Because \"free chlorine\" is two different chemicals, and one of them is about eighty times better at this.**\n\nChlorine added to water does not stay as Cl₂. It reacts at once:\n\n**Cl₂ + H₂O → HOCl + H⁺ + Cl⁻**\n\nThat **HOCl** is **hypochlorous acid**, and it is a weak acid, so it sits in a balance with its own ion:\n\n**HOCl ⇌ H⁺ + OCl⁻**\n\nLike every weak acid it has a pH at which the two sides are equal, and for this one that pH is **7.5**. Push the water more acidic and the balance moves left towards HOCl; push it more alkaline and it moves right towards **OCl⁻**, the **hypochlorite** ion.\n\nBoth count as *free chlorine* and a meter reports them together. But they do not get into a cell equally:\n\n| | **HOCl** | **OCl⁻** |\n| --- | --- | --- |\n| charge | **none** | **negative** |\n| the cell's outer surface | neutral molecules pass | **also negative, so it is repelled** |\n| germ-killing power | the strong one | roughly **1/80th** |\n\nA small uncharged molecule slips through a **membrane**; a charged ion is held off by a surface carrying the same charge. So the pH of the water decides what fraction of the chlorine can reach the inside of a germ at all:\n\n| **pH** | **HOCl** | **OCl⁻** |\n| --- | --- | --- |\n| 6.5 | **91%** | 9% |\n| 7.0 | **76%** | 24% |\n| 7.5 | **50%** | 50% |\n| 8.0 | **24%** | 76% |\n| 8.5 | **9%** | 91% |\n\n**And pH appears nowhere in L2C36's dose equation.**",
            options: [
                { id: 'cont', label: "So how much Ct does a real germ actually need?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**These are measured, not worked out -- they come from disinfection tables, read off experiments rather than derived from anything.**\n\nHere is what a contact tank can offer. Hold **2 mg/L** across a tank giving **60 minutes**:\n\n**Ct = 2 x 60 = 120 mg·min/L**\n\nAnd here is the bill, at about **10 °C** and **pH 7**:\n\n| **to remove** | **Ct needed** | **the tank gives 120** |\n| --- | --- | --- |\n| *E. coli*, 99% | **0.05** | **2,400 times over** |\n| viruses, 99.99% | **6** | **20 times over** |\n| *Giardia*, 99.9% | **100** | **1.2 times -- just** |\n| *Cryptosporidium*, 99.9% | **15,000** | **0.008 -- not at all** |\n\nFour organisms spanning a factor of **three hundred thousand**, which is why the picture draws them on a scale where each step is a multiplication rather than an addition.\n\nRead the table downwards and the tank stops being one thing that either works or does not. **It is a ladder, and a contact tank climbs part of the way up it.** Bacteria are dispatched thousands of times over before the water has left the first bend. Viruses are comfortable. *Giardia* is cleared by a fifth, which is not much of a margin for the difference between safe and not.\n\nAnd the last row is not a close thing.",
            options: [
                { id: 'cont', label: "Hold on — what happens to Giardia's 100 if the pH moves?", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**That is exactly the right question, and a real works has to answer it for a reason that has nothing to do with germs.**\n\nSoft, slightly acidic water dissolves metal pipes. So water like that has its **pH raised before it goes out**, typically to about **8**, to leave a protective film inside the mains. The decision is about plumbing. Nobody is thinking about *Giardia*.\n\nThe measured requirement moves with it, because the HOCl share has collapsed from 76% to 24%:\n\n| **pH** | ***Giardia* Ct needed** |\n| --- | --- |\n| 7 | **100** |\n| 8 | **150** |\n| 9 | **215** |\n\nThe tank still delivers **2 mg/L for 60 minutes**. The meter still reads 2 mg/L. The dose L2C36 calculated has not changed by a milligram.\n\n**What has happened to the *Giardia* kill?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "Nothing much — the chlorine is all still there and the meter proves it, so the protection is the same.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "It has been lost. 120 against a requirement of 150 is 0.8, so the tank that cleared Giardia at pH 7 now fails it, with every reading unchanged.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The chlorine is all still there. Three quarters of it can no longer get into a cell.**\n\n| | **pH 7** | **pH 8** |\n| --- | --- | --- |\n| chlorine the meter reads | 2.0 mg/L | **2.0 mg/L** |\n| of which HOCl | **1.52 mg/L** | **0.48 mg/L** |\n| Ct delivered | 120 | 120 |\n| *Giardia* needs | 100 | **150** |\n| ratio | **1.2 — clears** | **0.8 — fails** |\n\nNothing on any meter changed. The dose is the dose, the residual is the residual, the tank is the tank. A single decision taken to protect the **pipes** moved the plant from clearing *Giardia* to missing it.\n\nThis is a shape worth recognising, because the curriculum has met it before. **L3P26 found sin(latitude) hiding inside a wind rule's constant and L3C26 found condensation hiding inside a cooling rate.** Here pH was hiding inside the words *free chlorine*. **A calibration constant is a dependence nobody has noticed yet**, and you find it by asking what the constant would be somewhere else.\n\nThe fix is ordinary once it is visible: at pH 8 it needs **150 / 2 = 75 minutes**, or **2.5 mg/L** for its existing hour. Either coin pays.",
            options: [
                { id: 'cont', label: "And the last row of the table — Cryptosporidium?", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Right -- and nothing on any meter moved.**\n\n| | **pH 7** | **pH 8** |\n| --- | --- | --- |\n| chlorine the meter reads | 2.0 mg/L | **2.0 mg/L** |\n| of which HOCl | **1.52 mg/L** | **0.48 mg/L** |\n| Ct delivered | 120 | 120 |\n| *Giardia* needs | 100 | **150** |\n| ratio | **1.2 — clears** | **0.8 — fails** |\n\nA decision taken about **pipes** moved the plant from clearing *Giardia* to missing it, and every reading stayed where it was.\n\nThat shape has appeared before: **L3P26 found sin(latitude) hiding inside a wind rule's constant, and L3C26 found condensation hiding inside a cooling rate.** Here pH was hiding inside the words *free chlorine*. **A calibration constant is a dependence nobody has noticed yet**, and the way to find it is to ask what the constant would be somewhere else.\n\nThe fix is ordinary once it is visible: at pH 8 it needs **150 / 2 = 75 minutes**, or **2.5 mg/L** for the hour it has. Either coin pays the same bill.",
            options: [
                { id: 'cont', label: "And the last row — Cryptosporidium?", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is the **contact tank seen from above**: a channel folded back and forth between baffles, with the water's path drawn through it and chlorine shown as dots along the way. Underneath runs a **scale of Ct where every step is a multiplication by ten**, with **all four** organisms marked where their Ct falls and a bar filling from the left to show what the tank has delivered. The scale has to start at **0.01** to fit them: *E. coli* needs only **0.05**, so the **bacteria** sit near its left end and the bar is past them before it has properly begun.\n\nThings worth doing:\n\n- Start at **2.0 mg/L** and **60 min**: Ct **120**, and the bar has climbed past the **bacteria**, past the viruses and just past ***Giardia***: **3 of the 4**\n- Now halve the chlorine to **1.0** and double the time to **120**. **The bar does not move.** Same Ct, the same three rungs cleared, a completely different tank\n- Pull the time down to **10 minutes** and put the chlorine to its maximum **4.0**: Ct **40**, and ***Giardia*** goes dark again -- **2 of 4**. A strong dose in a hurry is worth less than a weak one with time\n- Find the cheapest way to reach *Giardia*'s 100. Every setting whose product is 100 or more does it -- **1.0 and 100 min**, **2.0 and 50**, **4.0 and 30** -- and you pick between them on what a tank costs against what chlorine costs\n- Now try to reach ***Cryptosporidium***. Put both dials to the top: **4.0 mg/L for 120 minutes** is Ct **480**, and the bar stops about two thirds of the way along while that last tick sits near the far end. **No setting of either dial clears more than 3 of the 4**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "***Cryptosporidium* needs a Ct of about 15,000.**\n\nTold this, the obvious answer is: **chlorinate harder.** Chlorine is cheap, the tank is already built, and the plant has a spare dosing pump.\n\nTo be clear about what is on offer. Drinking water carries about **2 mg/L** leaving a treatment plant; above roughly **4 mg/L** it is undrinkable and above that it is harmful. The contact tank gives **60 minutes** and a bigger one would be a civil engineering project.\n\n**Can chlorination be made to deal with *Cryptosporidium*?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "Yes, with enough dose — 15,000 over 60 minutes is 250 mg/L, which is high but it is only a question of pumping more in and letting the residual decay on the way out.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "No. At a drinkable 2 mg/L it needs 7,500 minutes — 125 hours — and no dose or tank any tank can have closes a gap of that size, so it has to be removed rather than killed.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**250 mg/L is not water anyone can drink. It is about five times household bleach diluted for cleaning a floor.**\n\nRun the division the other way instead, holding the chlorine at the strongest a person can be given:\n\n**15,000 / 2 mg/L = 7,500 minutes = 125 hours**\n\nFive days in a contact tank. For a town of 50,000 drinking 7,500 m³ a day that is a tank holding **39,000 m³** -- a reservoir, not a tank, and the chlorine would be long gone before the water came out of it.\n\n| | **the tank has** | ***Cryptosporidium* wants** |\n| --- | --- | --- |\n| Ct | 120 | **15,000** |\n| short by | | **125 times** |\n| at 2 mg/L, time | 60 min | **7,500 min** |\n\nAnd the reason is structural rather than a matter of degree. An **oocyst** is not a bacterium in a thin coat -- it is a dormant stage wrapped in a tough wall built to survive months in cold water on the way to its next host. Chlorine is not failing to be strong enough. It is working on something built not to be reached.\n\nSo the answer is not a bigger dose. **It is not to kill it at all.** An oocyst is about **5 micrometres** across -- which is a large object to a filter. L3P36's bed catches it as a piece of dirt, without any chemistry being involved and without caring in the least that it is alive.\n\n**The filter and the chlorine are not two attempts at one job. They are a division of labour, and the dividing line is this table.**",
            options: [
                { id: 'cont', label: "See what the whole ladder is telling us", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- 125 hours, and the gap cannot be closed from either direction.**\n\nA five-day contact tank for a town drinking 7,500 m³ a day would hold **39,000 m³**: a reservoir, not a tank, and the chlorine would be long gone before the water came out of the far end.\n\n| | **the tank has** | ***Cryptosporidium* wants** |\n| --- | --- | --- |\n| Ct | 120 | **15,000** |\n| short by | | **125 times** |\n| at 2 mg/L, time | 60 min | **7,500 min** |\n\nAnd the reason is structural rather than a matter of degree. An **oocyst** is not a bacterium in a thin coat -- it is a dormant stage wrapped in a tough wall built to survive months in cold water on the way to its next host. Chlorine is not failing to be strong enough. It is working on something built not to be reached.\n\nSo it is not killed. It is **removed**: an oocyst is about **5 micrometres** across, which is a large object to a filter, and L3P36's bed catches it as a piece of dirt without any chemistry being involved and without caring that it is alive at all.\n\n**The filter and the chlorine are not two attempts at the same job. They are a division of labour, and the dividing line is this table.**",
            options: [
                { id: 'cont', label: "See what the whole ladder is telling us", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**Read the ladder in order and it is a specification for the rest of the plant.**\n\n| **organism** | **Ct** | **who deals with it** |\n| --- | --- | --- |\n| *E. coli* | 0.05 | chlorine, 2,400 times over |\n| viruses | 6 | chlorine, 20 times over |\n| *Giardia* | 100 | chlorine, **if the pH allows** |\n| *Cryptosporidium* | 15,000 | **the filter, or nothing** |\n\nEverything L2C36 calculated is about the top two rows, where chlorine wins so easily that the precise dose hardly matters. The argument is all in the bottom two -- and the bottom row is not an argument at all, it is a handover.\n\nWhich finally explains the thing P36 described and never justified: why a plant has **stages** rather than one very good step. Not because any stage might fail and needs a spare. **Because each organism has a number, and the numbers do not all fall to the same tool.**\n\n**What you found**\n\n- Killing is a **rate**, not a threshold -- a germ is destroyed by being hit, and the chance of a hit depends on how much chlorine is around -- so what a tank buys is a **product**: **Ct = chlorine left in the water x minutes in the tank**, in mg·min/L\n- 4 mg/L for 30 min, 2 for 60, 1 for 120 and 0.5 for 240 are all **Ct 120** and all the same purchase, which is why a **contact tank** is a folded channel: it is buying time, not storing water\n- *Free chlorine* is two chemicals. **Cl₂ + H₂O → HOCl + H⁺ + Cl⁻**, and then **HOCl ⇌ H⁺ + OCl⁻** with the two sides equal at **pH 7.5**\n- **HOCl** is neutral and crosses a cell **membrane**; **OCl⁻** is negative and a membrane's surface is negative too, so it is repelled and is about **1/80th** as effective. 76% HOCl at pH 7, **24% at pH 8**\n- So raising the pH to protect the **pipes** takes *Giardia*'s requirement from **100 to 150** while the tank still delivers 120: **1.2 becomes 0.8**, and no reading changes. A calibration constant is a dependence nobody has noticed yet\n- The measured ladder at pH 7: *E. coli* **0.05**, viruses **6**, *Giardia* **100**, *Cryptosporidium* **15,000** -- a span of three hundred thousand, which is why it is drawn on a scale that multiplies\n- ***Cryptosporidium* cannot be killed by chlorine.** At a drinkable 2 mg/L it wants **125 hours**. Its **oocyst** is a dormant stage in a wall built to survive the journey between hosts -- so it is **removed** at 5 micrometres by L3P36's bed instead, as a piece of dirt\n- **Still standing:** Ct assumes every drop spends the same time in the tank, and none does -- some water short-circuits to the outlet in minutes, which is why a correction is applied that this lesson does not derive. And every figure here is at about **10 °C**; cold water needs roughly twice the Ct, so the hardest day of the year is in January",
            options: [
                { id: 'done', label: "Complete Level 3 Chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- A Chlorine Contact Tank**\n\n**The takeaway.** Killing is a rate rather than a threshold, so what a tank buys is the **product** of concentration and time: **Ct = chlorine left in the water x minutes**, and 4 mg/L for 30 minutes is the same purchase as 1 mg/L for 120. Underneath, *free chlorine* is two chemicals -- **HOCl ⇌ H⁺ + OCl⁻**, equal at **pH 7.5** -- and only the neutral **HOCl** crosses a cell **membrane**, so raising the pH from 7 to 8 to protect the **pipes** takes *Giardia*'s requirement from **100 to 150** and turns a tank that cleared it into one that does not, with every meter reading unchanged. And the ladder ends in a wall: ***Cryptosporidium* needs a Ct of 15,000**, which at a drinkable 2 mg/L is **125 hours**, so its **oocyst** is not killed but **removed**, at 5 micrometres, by L3P36's filter bed.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| what the residual does | protects the water | **pays at a rate** | time is half the purchase |\n| the quantity | mg/L | **Ct, mg·min/L** | 4x30 = 1x120 |\n| free chlorine | one substance | **HOCl and OCl⁻** | one crosses, one is repelled |\n| pH | never mentioned | **sets the share, pKa 7.5** | 76% at pH 7, 24% at pH 8 |\n| raising pH for pipes | harmless | *Giardia* **1.2 → 0.8** | no reading changes |\n| *Cryptosporidium* | not reached | **Ct 15,000 = 125 hours** | removed, never killed |\n| why have stages | barriers in case | **the numbers differ** | a division of labour |\n\n**The one line to remember:** a disinfectant does not have a strength, it has a **price list**, and the only organism on it that matters is the one whose price the plant cannot pay -- which is why the stage that catches *Cryptosporidium* is a filter and not a chemical."
        }
    };
}
