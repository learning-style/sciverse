import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 34, chemistry. Mechanism + Limit.
 *
 * L2C34 found the leaching fraction -- 500 / 2,500 = 0.20, so the best possible
 * irrigation efficiency is 80% -- and confessed the gap in its own last line: "this
 * lesson never says where the drainage GOES. It leaves five times saltier than it
 * arrived... Nothing here destroyed any salt -- the field was saved by exporting its
 * problem."
 *
 * The removal is to take the boundary off the field and put it round the valley. Salt is
 * CONSERVATIVE: NaCl dissolves to Na+ and Cl-, water leaves as vapour and carries none of
 * it, so over any boundary at steady state salt in = salt out. That one sentence gives
 * everything:
 *
 *   concentration out / concentration in = water in / water out
 *
 * and therefore, for a whole valley whose crops cannot drink past C_max,
 *
 *   the share of the river that can ever be consumed = 1 - C_in / C_max
 *
 * At L2C34's own figures that is 1 - 500/2,500 = 80% -- L2C34's number again, now
 * belonging to the VALLEY rather than to a field, and unbeatable by any arrangement of
 * farms. Verified across 12 combinations of river salt and diversion share: no chain of
 * farms ever exceeds it, and the diversion dial changes only how the fixed total is
 * divided up.
 *
 * The cascade is the mechanism that produces it. Each farm drains at C_max, so the next
 * farm starts saltier and is forced into a bigger leaching fraction. With each farm
 * taking half of what reaches it the consumed shares are 40%, 20%, 10%, 5%, 2.5% -- an
 * exact halving, because the still-consumable water u = Q - C_in/C_max obeys u -> (1-d)u.
 * The sum of the halving series IS the ceiling.
 *
 * So L2P34's advice to raise efficiency reverses: upstream efficiency is downstream
 * scarcity, because the valley's total is fixed and efficiency only moves water between
 * farms.
 *
 * Frame of reference: every share is a share of the river ARRIVING at the top of the
 * valley, and "consumed" means evaporated or transpired -- gone as vapour, leaving its
 * salt behind.
 *
 * Still standing: it treats all salt as one thing. Gypsum really does precipitate once
 * the water passes about 2.4 g/L, so the mixture left behind drifts towards sodium
 * chloride, and sodium is the ion that destroys soil structure rather than merely
 * crowding the roots -- a valley can therefore pass this lesson's arithmetic and still
 * fail. And it assumes the drainage all reaches the next farm, when some sinks to
 * groundwater that may surface years later and miles away.
 */
export function getL3C34Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2C34 ended by saying what it had not done. It had worked out that irrigation water at **500 mg/L** must leave as drainage at no more than the **2,500 mg/L** the crop can stand, so a fifth of the water has to drain away -- the **leaching fraction** -- and the best possible irrigation efficiency is **80%**.\n\nThen it said what it had not done: *this lesson never says where the drainage goes. Nothing here destroyed any salt -- the field was saved by exporting its problem.*\n\nSo follow it. Your dials are **Salt in the River** and **How Much Each Farm Takes**, and the picture is a valley with a river running down it and farms along the bank.\n\nStart with the question L2C34 left open.\n\n**A field's drainage leaves at 2,500 mg/L. What happens to it?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "It goes back to the river, and the next farm down pumps it out again — so one farm's drainage is the next farm's supply.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "It is diluted away. A river is enormous compared with one field's drainage, so by the time it has mixed in, the salt is back to a normal level.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Dilution needs water to dilute with, and the farm above just took it.**\n\nThat is the whole trick of the thing, and it is worth seeing as arithmetic rather than as a warning.\n\nA river arrives carrying some water and some salt. A farm takes water out and sends **most of it into the sky**, because that is what a crop does -- and vapour carries **no salt whatever**. So the farm returns less water than it took and **exactly as much salt**.\n\n| | **water** | **salt** |\n| --- | --- | --- |\n| the farm takes | 100 units | 100 units |\n| the crop evaporates | **80** | **0** |\n| the farm returns | 20 | **100** |\n\nThe river below that farm is not diluted. It is **concentrated**, and by a factor you can read straight off the table: the same salt in a fifth of the water is **five times** the concentration.\n\nThat is L2C34's 2,500 against 500, and it is the same number because it is the same calculation. **L2C34 did a valley's arithmetic and called it a field's.**\n\nAnd this is unlike almost everything else that goes into a river. Sewage is eaten (L2C31), nitrate is taken up by plants or turned into nitrogen gas, acid is neutralised by rock. **Salt is not eaten, used, broken down or settled out.** It is the one thing a river cannot clean.",
            options: [
                { id: 'cont', label: "Why can nothing remove it?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Because of what dissolving is.**\n\nThe frame of reference first: every share below is a share of the river **arriving at the top of the valley**, and **consumed** means gone as vapour, leaving its salt behind.\n\nTable salt in the ground is **NaCl**, and when water reaches it the crystal comes apart into ions that drift away separately:\n\n**NaCl(s) → Na⁺(aq) + Cl⁻(aq)**\n\nTwo charged particles, each surrounded by water molecules, each far too stable to be pulled back out by anything a river does. There is no bacterium that eats chloride for energy, no plant that takes up sodium in quantity, nothing that settles because the ions are smaller than the water around them.\n\nAnd evaporation is a **solvent loss**: the water leaves as single molecules and the ions, being charged, cannot follow. So a solute like this is called **conservative** -- not conserved by anyone's effort, just impossible to get rid of.\n\nWhich gives the only equation this lesson needs, and it is a statement of counting rather than of chemistry:\n\n**salt in = salt out**\n\nDraw that boundary round anything you like -- a pot, a field, a valley, a continent -- and if the salt in equals the salt out while the water in does not, then\n\n**concentration out / concentration in = water in / water out**\n\nSo **the concentration rises by exactly the reciprocal of the water that is left.** Keep a fifth of the water, get five times the salt. It is the same arithmetic at every scale, which is why L2C34's field calculation and this lesson's valley calculation are the same sum.\n\n(This is the mirror image of **L3C18**, which found that a river in flood is *not* diluted because the rock keeps supplying more. Here nothing supplies and nothing removes, so the dilution law holds exactly -- the rare case where the simple answer is the right one.)",
            options: [
                { id: 'gyp', label: "Does no salt at all ever come out?", nextNodeId: 'gypsum' },
                { id: 'work', label: "Put it on a valley of farms.", nextNodeId: 'worked' }
            ]
        },

        gypsum: {
            id: 'gypsum',
            speaker: 'AI',
            content: "**One does, and it is the one that leaves the problem worse.**\n\nNot every salt is as soluble as table salt. **Gypsum** -- calcium sulfate, **CaSO₄·2H₂O** -- stops dissolving at about **2.4 grams per litre**:\n\n**CaSO₄·2H₂O(s) ⇌ Ca²⁺(aq) + SO₄²⁻(aq) + 2H₂O(l)**\n\nPush past that and the change runs backwards: the crystals come **out** of the water, as a white crust in the soil. Sodium chloride does not, because it keeps dissolving to about **360 grams per litre** -- **150 times** further.\n\nSo as a valley's water is concentrated, the two part company:\n\n| | **stops at** | **so it** |\n| --- | --- | --- |\n| gypsum, CaSO₄ | **2.4 g/L** | drops out as a solid |\n| table salt, NaCl | 360 g/L | stays dissolved, always |\n\n**The water that survives the valley is therefore more sodium than it started.** And that matters more than the total, because the two ions do different damage. A high total concentration makes it hard for roots to pull water in -- a crowding problem, and the one L2C34 measured. **Sodium does something worse**: it works its way between the clay particles and pushes them apart, so the crumbs that held the soil open collapse and the soil seals. Water then stops soaking in at all.\n\nWhich is why the cure for sodic soil is to spread **gypsum on it** -- the calcium displaces the sodium from the clay, and the sodium can then be washed out. **You fix a sodium problem by adding a salt**, which sounds wrong until you remember that it is the particular ion, not the total, that is wrecking the structure.",
            options: [
                { id: 'back', label: "Back to the valley.", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Five farms down one river, each taking half of whatever reaches it.**\n\nThe river arrives at **500 mg/L**, every crop fails past **2,500**, and each farm does the best it possibly can -- drains at exactly 2,500 and not a milligram more, which is L2C34's optimum.\n\n| **farm** | **water arrives at** | **so it must leach** | **water it consumes, of the whole river** |\n| --- | --- | --- | --- |\n| 1 | 500 mg/L | 1/5 of what it takes | **40%** |\n| 2 | 833 | 1/3 | **20%** |\n| 3 | 1,250 | 1/2 | **10%** |\n| 4 | 1,667 | 2/3 | **5%** |\n| 5 | 2,000 | 4/5 | **2.5%** |\n\n**Every farm consumes exactly half the water the farm above it did.** Not roughly -- exactly, and it keeps halving for ever: 1.25%, 0.625%, and so on down the valley.\n\nNothing is wrong with farm 5. It has the same soil, the same sun, the same skill and the same equipment as farm 1, and it grows **a sixteenth** as much, because its water arrived four times saltier and four fifths of it has to be thrown straight past the roots.\n\nNow add the column up. **40 + 20 + 10 + 5 + 2.5 + 1.25 + ...** is a halving series, and a halving series that starts at 40 adds to **80**. The river narrows at every farm, and what is left of its flow at the bottom of the valley is all that is still usable.\n\n**80%.** Which is L2C34's answer, and L2C34 was talking about one field.\n\nIt is no coincidence, because the whole valley is one of L2C34's fields seen from further away. Salt in equals salt out, the water that leaves must carry it at no more than 2,500, so the water that **must** leave is 500/2,500 of what came in:\n\n**the share of the river that can ever be consumed = 1 - 500 / 2,500 = 80%**\n\nTwo numbers, and neither of them is about farming. **The ceiling belongs to the valley, and no arrangement of farms can beat it.**",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A different valley. Its river already carries 800 mg/L, because it drains an older landscape with more salt in the rock.**\n\nThe crops are the same, so 2,500 mg/L is still the limit.\n\n**What share of that river can the valley ever consume?**",
            options: [
                { id: 'right', label: "68%. 1 − 800/2,500 = 0.68, and no number of farms or level of efficiency changes it.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'same', label: "Still 80%, because 80% is the best irrigation efficiency and that is a property of good equipment.", nextNodeId: 'math_wrong' },
                { id: 'prop', label: "About 51%, because the river is 1.6 times saltier so the valley can use 1.6 times less of it.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**68%, and the two wrong answers are worth separating.**\n\n1 - 800/2,500 = 1 - 0.32 = **0.68**. The salt arriving needs 32% of the water to carry it out, so 68% is all that is left to grow anything with.\n\n*Still 80%* treats the figure as a property of the irrigation system. It is not -- **80% was never an equipment number**, even in L2C34. It came out of two concentrations, and this valley has a different one of them. A farm here with perfect drip at 90% is **already over its valley's limit** and is concentrating the river faster than its crops can stand.\n\n*1.6 times less* takes the ratio of the wrong thing. The salt went up by 1.6, but what the valley loses is the **leaching share**, which went from 0.20 to 0.32 -- and 80 to 68 is a loss of 12 points, not a division. **What scales with the salt is the water you must throw away, not the water you may keep.**\n\n| **river arrives at** | **must leach** | **valley can consume** |\n| --- | --- | --- |\n| 200 mg/L | 8% | **92%** |\n| 500 | 20% | **80%** |\n| 800 | 32% | **68%** |\n| 1,200 | 48% | **52%** |\n| 2,500 | 100% | **nothing at all** |\n\nThat last row is the one to hold on to. **A river already at the crop's own limit cannot irrigate anything**, however much of it there is, because every drop that evaporates pushes what is left past what a root can take.",
            options: [
                { id: 'retry', label: "It is the leaching share that scales, not the keeping share.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is a valley seen from above. The **river** runs left to right and gets **narrower at each farm**, because what a farm consumes never comes back. The four blocks along the top are the **farms**, each drawn as wide as the share of the whole river it consumes, with an arrow rising from it -- that is the water leaving as **vapour**, which is the one step in the picture that takes water and no salt. The two **dashed lines** are the width the river can never drop below -- the label on them is the share of the **water** that must flow on, because the salt arriving has to leave dissolved in something. The readings at either end are what the water carries in and out.\n\nThings worth doing:\n\n- Start at **500 mg/L** with each farm taking **50%**. Read the line of water taken: **40, 20, 10, 5%** -- each farm half the width of the one above it -- and the river stepping down four times to just above the dashed lines\n- Now move only the second dial, and watch the **dashed lines**, which do not move at all. At **70%** the first farm's block swells and the other three shrink to slivers; at **20%** the four even out. **How much each farm takes decides who gets the water and never how much there is**\n- Compare the line underneath: four greedy farms take **80%** of the river against the 80% allowed and leave nothing for anyone below, while four modest ones take **47%** and the rest is still flowing past them\n- Put the river to **1,200 mg/L**. The dashed lines jump inwards, the ceiling falls to **52%**, and every farm block shrinks even though nothing about the farms has changed\n- Find the setting where nobody can farm at all. It is the river at **2,500 mg/L**, the crop's own limit: the dashed lines meet the river's own banks, the ceiling reads **0%**, and the blocks vanish -- with the river still full of water",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**The farm at the bottom of the valley is in trouble, and it has read L2P34.**\n\nIts water arrives at 2,000 mg/L, four fifths of everything it pumps has to go straight past the roots, and it grows a fortieth of what the farm at the top grows.\n\nL2P34's advice was clear: **raise the efficiency.** So it borrows against the farm and fits drip irrigation at 90%, the best money can buy.\n\n**What happens?**",
            options: [
                { id: 'worse', label: "It fails. At 2,000 mg/L the crop needs to leach 80% of the water, so an efficiency of 90% leaves nowhere near enough drainage and the salt builds up in the root zone until nothing grows.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'better', label: "It works. 90% efficiency means 90% of the pumped water reaches the roots, so the farm grows far more from the same salty supply.", nextNodeId: 'checkpoint_wrong' },
                { id: 'neutral', label: "Nothing much. Efficiency and salt are separate problems, so the drip helps with the water bill and leaves the salinity exactly where it was.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**It fails, and it fails because the two things are the same thing.**\n\n**Irrigation efficiency and leaching fraction are the same number read in opposite directions.** The water that does not get used by the crop is the water that drains -- and the draining is what carries the salt out. So:\n\n**efficiency = 1 - leaching fraction**\n\nAt 2,000 mg/L the crop must leach 2,000/2,500 = **80%**, which means its efficiency **must not exceed 20%**. Fitting 90% drip is not an improvement for this farm, it is an instruction to stop flushing -- and the salt then stays in the root zone and climbs until the crop dies.\n\n| **water arrives at** | **must leach** | **highest efficiency allowed** |\n| --- | --- | --- |\n| 500 mg/L | 20% | 80% |\n| 1,250 | 50% | **50%** |\n| 2,000 | 80% | **20%** |\n\nSo L2C34's remark that drip's 90% is *already past the ceiling* was not a quibble about one farm. **Every farm has its own ceiling, and it is set by the water arriving** -- which is set by what the farms upstream did.\n\nAnd now the sting, because the valley's total is fixed at 80% of the river. If the farm at the top raises its efficiency and consumes more, the total cannot rise -- so **the extra water it consumes comes out of the farms below it.** Upstream efficiency is downstream scarcity. **Efficiency does not make water; in a closed valley it only moves it uphill.**",
            options: [
                { id: 'retry', label: "Efficiency and leaching are one number.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the reason is that the two numbers were never independent.**\n\n**efficiency = 1 - leaching fraction**\n\nThe water the crop does not use is the water that drains, and the draining is what carries the salt away. So a farm whose supply is at 2,000 mg/L must leach 80% and therefore **must not exceed 20% efficiency**. Drip at 90% is an instruction to stop flushing, and the salt climbs in the root zone until the crop dies.\n\nThat turns L2P34's advice inside out in two separate ways.\n\n**For one farm**, efficiency has a ceiling it did not choose, set by the water arriving -- which is set by what everyone upstream did. **For the valley**, the total is fixed at 1 - C_in/C_max of the river, so a farm that raises its efficiency and consumes more water is **not** taking that water from the river. It is taking it from the farms below. **Efficiency does not make water; in a closed valley it moves it uphill.**\n\nSo where can the salt actually go? There is exactly one honest answer, and it is about where the valley sits rather than about chemistry.\n\n| | **what happens to the salt** |\n| --- | --- |\n| a valley draining to the **sea** | it leaves for good -- the ocean is where salt has been going for a billion years |\n| a **closed** basin with no outlet | it stays, for ever, and the water body at the bottom gets saltier every year |\n\nThat is the difference between a valley that can irrigate indefinitely and one that is running a clock. The Aral Sea and the Salton Sea are the second kind, and so is every inland basin that has been irrigated hard. **Nothing was mismanaged chemically. The salt did what salt does, in a place with no door.**",
            options: [
                { id: 'disc', label: "The only exit is the sea!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that L2C34's 80% was never about a field, and that moving the boundary outwards does not change the sum.**\n\n- Salt is **conservative**. **NaCl → Na⁺ + Cl⁻** gives two ions too stable for anything in a river to use, settle or break, and evaporation is a **solvent loss** -- the water goes as single molecules and the charged ions cannot follow\n- So **salt in = salt out** across any boundary, and therefore **concentration out / concentration in = water in / water out**. Keep a fifth of the water and get five times the salt, at any scale\n- That is the mirror of **L3C18**, where a flooded river is not diluted because the rock keeps supplying. Here nothing supplies and nothing removes, so the simple dilution law is exactly right\n- A valley of farms each draining at the crop's limit consumes **40%, 20%, 10%, 5%, 2.5%** of the river -- **exactly halving**, because each farm's water arrives saltier and forces a bigger leaching fraction\n- Farm 5 has the same soil, sun and skill as farm 1 and grows **a sixteenth** as much. **Nothing is wrong with farm 5**\n- And the halving series adds to **80**, which is L2C34's number for a single field: **the share of the river a valley can ever consume = 1 - C_in / C_max**, two concentrations and no farming in it at all\n- The ceiling is **unbeatable by any arrangement**. Greedy farms and modest farms divide the same total differently; at 200 mg/L both reach **92%**, at 1,200 mg/L both reach **52%**, and a river already at **2,500** can irrigate **nothing**, however much of it there is\n- **Efficiency and leaching fraction are one number: efficiency = 1 - leaching fraction.** A farm supplied at 2,000 mg/L must leach 80% and so **must not exceed 20% efficiency** -- drip at 90% is an instruction to stop flushing, and the salt climbs until the crop dies\n- Which reverses L2P34 twice. Each farm's efficiency **ceiling is set upstream**, and because the valley's total is fixed, **a farm that consumes more water takes it from below rather than from the river**. Efficiency does not make water; in a closed valley it moves it uphill\n- The only real exit is the **sea**. A basin with no outlet keeps every gram, which is what happened to the Aral and the Salton Sea -- **nothing was mismanaged chemically; the salt did what salt does, in a place with no door**\n- **Still standing:** all salt is treated here as one substance. **Gypsum, CaSO₄·2H₂O**, stops dissolving at **2.4 g/L** while **NaCl** goes to 360, so what survives drifts towards sodium -- and sodium wrecks soil **structure** rather than merely crowding roots, so a valley can pass this arithmetic and still fail. And the drainage is assumed to reach the next farm, when some of it sinks into groundwater that may surface years later and miles away.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 34, Level 3 chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 -- A Valley of Farms on One River**\n\n**The takeaway.** Salt is **conservative** -- **NaCl → Na⁺ + Cl⁻** makes ions nothing in a river can use, settle or break, and evaporation takes only the water -- so **salt in = salt out** across any boundary you care to draw, and the concentration rises by exactly the reciprocal of the water left. Put that boundary round a whole valley and the share of the river that can ever be consumed is **1 − C_in / C_max**, which at L2C34's own figures is **80%**: the same number, now belonging to the valley and unbeatable by any arrangement of farms. The farms simply divide it, each taking **half** of what the one above took, so the fifth farm down grows a sixteenth of the first with nothing wrong with it. And since **efficiency = 1 − leaching fraction**, a farm's efficiency ceiling is set by the water arriving, so raising yours takes water from below rather than from the river.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| where the drainage goes | not asked | into the **next farm's supply** | a field's exit is a valley's inlet |\n| why nothing removes it | not asked | **conservative** ions, solvent loss | salt in = salt out, at any scale |\n| the 80% | one field's best efficiency | **1 − C_in / C_max**, the valley's | two concentrations, no farming |\n| the farms | all alike | **40, 20, 10, 5, 2.5%** | farm 5 grows a sixteenth |\n| efficiency | always worth raising | **= 1 − leaching fraction** | 2,000 mg/L caps it at 20% |\n| the real disposal | not asked | the **sea**, or nowhere | a closed basin runs a clock |\n\n**What it changes about a farm.** The limit a farm runs into was set before its water arrived, by the farms above it and by the rock the river crosses. So the useful questions are not about the field — they are about where in the valley it sits, and whether the valley has a door.\n\n**The one line to remember:** nothing destroys salt, so irrigating is not using water up but concentrating what is left — and a valley can therefore consume only the share that still leaves enough water to carry its salt away.\n\n**Next in Level 3:** B34, and what the spray kills besides the aphids."
        }
    };
}
