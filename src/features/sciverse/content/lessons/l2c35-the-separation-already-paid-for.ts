import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) companion to C35 "Melt and Remake".
 *
 * C35 said recycled aluminium uses about 5% of the energy of new aluminium and left the
 * figure unexplained. This lesson derives it from what the two routes actually have to
 * do, and the distinction is the whole chemistry:
 *
 *   making aluminium is a REACTION -- the metal is locked to oxygen in Al2O3 and only
 *   electricity can break that bond
 *   recycling aluminium is a PHASE CHANGE -- the metal is already metal, so you only
 *   have to melt it
 *
 * 14 kWh/kg against 0.7, which is 5% and a factor of 20. One 13 g can saves 0.173 kWh,
 * enough to run a 10 W bulb for 17 hours.
 *
 * Then the contrast that answers why plastic is not the same. Melting a polymer is a
 * phase change too, so the energy is small -- but the chains BREAK on reheating, so what
 * comes out is a different material. L2C13 counted the units in a chain; this lesson only
 * needs the fact that shorter chains are weaker. Metals re-stack and chains do not
 * re-grow, which is the difference between closed-loop and downcycling.
 *
 * Big Idea 1 owns Q = m c dT and latent heat, and Big Idea 13 owns chain length, so both
 * are cited rather than re-derived. L2P49 owns the energy cost of MINING ore, which is a
 * different question from the energy cost of the reaction.
 *
 * Frame of reference: every energy is per kilogram of finished metal, measured from ore
 * or from scrap, and electricity at the smelter rather than at the power station.
 *
 * Still standing: the 14 kWh is the electrolysis alone, and real primary aluminium costs
 * more again once the mining and the refining of the ore are counted -- which is L2P49's
 * subject. And the 0.7 assumes the scrap arrives clean, which L2P35 showed is the hard
 * part.
 */
export function getL2C35Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "C35 told you that recycling aluminium takes about **5%** of the energy of making it new. True, and handed over without a reason.\n\nYour dials are **What the Can Is Made Of** and **How Many Cans**.\n\nHere is the question, and it is about what the two routes have to **do**.\n\nAluminium does not occur as metal. It occurs as **aluminium oxide**, written **Al₂O₃** -- aluminium atoms locked to oxygen atoms, in one of the strongest bonds in common industry.\n\nA drinks can thrown in a bin is already metal.\n\n**So what does recycling it actually have to do?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Only melt it. The hard part — separating the aluminium from its oxygen — was already done once, and nothing about throwing it away undid that.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "The same job again. It has to be melted down and purified back into metal from scratch, which is most of the original work.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Nothing about the bin turned the metal back into oxide.**\n\nThat is worth sitting with, because it is the single idea this lesson rests on. A can is **aluminium**. It was aluminium in the shop, it was aluminium in your hand, and it is aluminium in the bin. The chemical job -- tearing each aluminium atom away from the oxygen it was born attached to -- was done once, in a smelter, and it **stays done**.\n\nSo the two routes are not the same job at all:\n\n| | **from the ground** | **from a can** |\n| --- | --- | --- |\n| start with | **Al₂O₃**, aluminium locked to oxygen | aluminium metal |\n| must do | break a chemical bond | **melt a solid** |\n| the change is | a **reaction** | a **change of state** |\n| needs | electricity, and a great deal of it | heat |\n\nThat is the difference between a **reaction**, where atoms swap partners, and a **change of state**, where the same particles just move further apart -- which is P2's distinction, and the reason the two cost such different amounts.\n\nBreaking the bond between an aluminium atom and an oxygen atom cannot be done by heating. It takes **electrolysis**: passing a large electric current through the molten oxide so that the electricity itself pulls the atoms apart. A modern smelter is a building-sized version of that, running day and night, and its electricity bill is the price of aluminium.\n\nMelting a metal that is already a metal does not need any of it.",
            options: [
                { id: 'cont', label: "How much less does melting cost?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**About a twentieth, and the two numbers are worth meeting properly.**\n\nThe frame of reference first. Every figure below is **per kilogram of finished metal**, and it is the electricity used at the plant rather than the fuel burned at a power station to make that electricity. Energy is in **kilowatt hours (kWh)** -- the unit on a household electricity bill, and roughly what a kettle uses in an hour.\n\n| | **energy for 1 kg of aluminium** |\n| --- | --- |\n| **from ore**, by electrolysis | **14 kWh** |\n| **from scrap**, by melting | **0.7 kWh** |\n\n**0.7 / 14 = 0.05, which is 5%** -- so recycling takes a twentieth of the energy, and C35's figure is now a division rather than a claim.\n\nIt is worth seeing roughly where the 0.7 goes, because it explains why melting is cheap. Aluminium melts at **660 °C**, so from a cold yard you have to warm it by about 640 degrees and then supply the extra energy that turns a solid into a liquid. Those are the two sums L2C1 and L3C1 do -- warming and melting -- and together they come to about **1,000 kJ per kilogram**, which is 0.27 kWh. A real furnace loses most of the rest up the chimney, which is how 0.27 becomes 0.7.\n\n**Nowhere in that is a chemical reaction.** No bond is broken; the aluminium atoms simply stop holding their places in the solid and start sliding past one another. When it cools they stack back up exactly as they were, which is why recycled aluminium is **not worse** than new aluminium -- it is the same metal. C35 called that **closed-loop**.\n\nSo the saving is not really about furnaces being efficient. **It is that the separation was already paid for**, once, by somebody else, and no amount of throwing away undoes it.",
            options: [
                { id: 'work', label: "Put a number on one can.", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**A drinks can weighs about 13 grams, which is 0.013 kg.**\n\n| | | |\n| --- | --- | --- |\n| made from ore | 0.013 x 14 | **0.182 kWh** |\n| made from scrap | 0.013 x 0.7 | **0.009 kWh** |\n| **saved by recycling one can** | | **0.173 kWh** |\n\nThat is a small-looking number, so turn it into something you can picture. A bright **LED** bulb -- a light emitting diode -- uses about **10 watts**, which is 0.010 kWh in an hour.\n\n**0.173 / 0.010 = 17 hours**\n\n**One can. Seventeen hours of light.** And a can in the wrong bin is not a small waste of effort -- it is seventeen hours of a bulb thrown away, and then paid again by the next smelter.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Your turn.** A household puts out **60 aluminium cans** a year, each **13 g**.\n\nMaking that aluminium from ore takes **14 kWh per kg**; from scrap it takes **0.7**.\n\n**How much electricity does recycling all 60 save in a year?**",
            options: [
                { id: 'right', label: "About 10.4 kWh. The cans weigh 0.78 kg, and 0.78 × (14 − 0.7) = 10.4.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'all', label: "About 10.9 kWh, because the 0.78 kg would have needed 0.78 × 14 and recycling means none of it is needed.", nextNodeId: 'math_wrong' },
                { id: 'perkg', label: "13.3 kWh, because that is the saving on each kilogram and there is roughly a kilogram of cans.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**10.4 kWh, and the two near misses are worth separating.**\n\n60 x 0.013 = **0.78 kg** of aluminium. The saving per kilogram is 14 - 0.7 = **13.3 kWh**, so 0.78 x 13.3 = **10.4 kWh**.\n\n**Answering 10.9** forgot that recycling is not free. It costs 0.7 kWh per kilogram, and that has to come off the saving -- otherwise you are claiming the metal appears without a furnace. The giveaway is the word *saving*: a saving is always a **difference between two routes**, never the whole of one of them.\n\n**Answering 13.3** used the per-kilogram figure as though there were exactly one kilogram. There is 0.78 of one, so the answer must be smaller. **Check what the quantity is per, then multiply by how many you have** -- the same habit L2P34 needed for millimetres and hectares.\n\nAnd 10.4 kWh is worth picturing too. It is about **two days of a fridge**, from the cans of one home, for the cost of walking them to the right bin.",
            options: [
                { id: 'retry', label: "A saving is the difference between the two routes.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture draws the two routes side by side: the long one that starts at the rock and the short one that starts at the bin. The bars are the energy, drawn to one scale, so the difference is something you see rather than something you are told.\n\nThings worth doing:\n\n- Start on **aluminium** with **1 can**. The ore bar towers over the scrap bar: **0.182 kWh** against **0.009**. Read the hours of light underneath\n- Run **How Many Cans** up to **60**, a year for one home. The saving reads **10.4 kWh**, about two days of a fridge\n- The first dial has two other materials on it, **steel** and **plastic**. Try them once you have finished the aluminium story -- the lesson comes back to plastic at the end, and it is a different answer\n- Watch the **scrap** bar as you switch. It barely moves, because melting is melting. What changes between the three is only how expensive the route you are avoiding was",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Checkpoint.** A town throws away **5 tonnes** of aluminium cans a year.\n\nFrom ore the metal costs **14 kWh** per kilogram; from scrap it costs **0.7**.\n\n**How much electricity would recycling all of them save in a year?**",
            options: [
                { id: 'right', label: "About 66,500 kWh. Five tonnes is 5,000 kg, and the saving is 14 − 0.7 = 13.3 kWh on each one.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'small', label: "About 66.5 kWh, because 5 × 13.3 = 66.5.", nextNodeId: 'checkpoint_wrong' },
                { id: 'full', label: "70,000 kWh, because 5,000 kg would otherwise have needed 14 kWh each.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**66,500 kWh, and the two slips are both about scale.**\n\n5 tonnes is **5,000 kg**, and the saving is 14 - 0.7 = **13.3 kWh** on each one:\n\n**5,000 x 13.3 = 66,500 kWh**\n\n**Answering 66.5** used 5 instead of 5,000. A tonne is a thousand kilograms, and the energy figures are **per kilogram** -- so the units have to be made to match before anything is multiplied.\n\n**Answering 70,000** multiplied by the full 14 and forgot that recycling is not free. The furnace still costs 0.7 a kilogram. **A saving is a difference between two routes, never the whole of one of them.**\n\nAnd 66,500 kWh is worth picturing. A house uses roughly **2,700 kWh** of electricity in a year, so one town's cans are about **25 houses** -- from a pile of metal somebody was going to throw away.",
            options: [
                { id: 'retry', label: "Five tonnes is 5,000 kg, and a saving is a difference.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right: 5,000 kg x 13.3 = 66,500 kWh.**\n\nA house uses roughly **2,700 kWh** of electricity in a year, so one town's cans come to about **25 houses** -- from a pile of metal somebody was going to throw away.\n\nAnd that is C35's half of the Big Idea. **Waste is not raw material -- it is finished material**, and everything valuable about it is work somebody has already done. Aluminium's value is the separation from oxygen: done once, and permanent.\n\nWhich leaves a question. **Everything above was about a metal.** A plastic bottle melts too, and melting is cheap, so is plastic the same story?",
            options: [
                { id: 'plastic', label: "Yes — what about plastic bottles?", nextNodeId: 'plastic' },
                { id: 'disc', label: "The saving is the job you are not doing again!", nextNodeId: 'discovery' }
            ]
        },

        plastic: {
            id: 'plastic',
            speaker: 'AI',
            content: "**No, and the reason is the one thing a metal does not have: chains.**\n\nMelting plastic is a **change of state** as well, and it is cheap -- about **2 kWh** per kilogram to make from oil against **0.5** to melt again. So far so similar.\n\nBut a plastic is made of long molecules, and L2C13 counted the units in one: a polythene chain is about **3,600** ethylene units long. Heat it enough to melt it and some of those chains **snap in the middle**. What comes out is made of shorter chains, and shorter chains mean a weaker plastic.\n\n| | **aluminium** | **plastic** |\n| --- | --- | --- |\n| when it cools | re-stacks exactly | re-sets **shorter** |\n| so the new material is | **the same** | **weaker** |\n| C35's word for it | **closed-loop** | **downcycling** |\n\n**Metals re-stack. Chains do not re-grow.** A bottle becomes a fleece, the fleece becomes a bench, and the bench becomes nothing.\n\nIt also changes which bin matters. The saving per kilogram is 14 - 0.7 = **13.3 kWh** for aluminium and 2 - 0.5 = **1.5** for plastic, nearly nine times less -- so **5 tonnes of cans beats 25 tonnes of bottles**, 66,500 kWh against 37,500. **The bin that matters most is the one with the least in it.**\n\nThough that sum counted **energy** and nothing else. Plastic in the sea is a different problem from plastic in a furnace, and **a sum answers the question you asked it.**",
            options: [
                { id: 'disc', label: "Metals re-stack and chains do not re-grow!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You turned C35's 5% into a reason.**\n\n- Aluminium does not occur as metal. It occurs as **aluminium oxide, Al₂O₃**, with every aluminium atom locked to oxygen\n- Getting metal out of that is a **reaction**, and heating cannot do it -- it takes **electrolysis**, a large electric current through the molten oxide\n- **A can in a bin is already metal.** Nothing about throwing it away turned it back into oxide, so the chemical job stays done\n- So recycling is a **change of state** and not a reaction: **14 kWh per kg** from ore against **0.7** from scrap, and **0.7 / 14 = 5%**\n- Where the 0.7 goes: warm the metal 640 degrees to its **660 °C** melting point and then melt it, about **1,000 kJ**, with a real furnace losing the rest\n- **No bond is broken.** The atoms stop holding their places and then stack back exactly as they were, which is why recycled aluminium is the same metal -- **closed-loop**\n- One **13 g** can saves **0.173 kWh**, which runs a 10 W **LED** -- light emitting diode -- for **17 hours**\n- A town's **5 tonnes** of cans saves **66,500 kWh**, about **25 houses** for a year\n- **A saving is a difference between two routes**, never the whole of one: 14 - 0.7, not 14. And a tonne is a thousand kilograms\n- **Waste is finished material**, and its value is work somebody has already done\n- And if you followed the plastic question: **metals re-stack and chains do not re-grow**, so melting a plastic makes a weaker one -- **downcycling** -- and its saving per kilogram is nearly nine times smaller\n- **Still standing:** the 14 kWh is the **electrolysis alone**. Mining and refining the ore cost more again, which is L2P49's subject, so the real gap is wider than 20 times. And the 0.7 assumes the scrap arrives **clean** -- which L2P35 showed is the hard part.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Level 2 chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- The Separation Already Paid For!**\n\n**The takeaway.** Aluminium ore is aluminium locked to oxygen, and breaking that bond takes **electrolysis** -- 14 kWh for every kilogram. A can in a bin is already metal, so recycling it only has to **melt** it: 0.7 kWh, a twentieth as much. That saving is not about efficient furnaces; it is the size of the job you are **not doing again**. One can saves enough electricity to run a 10 W bulb for **17 hours**.\n\n**Summary Table:**\n| Idea | The Maths | What It Means |\n| --- | --- | --- |\n| Ore is not metal | **Al₂O₃** | The metal is locked to oxygen |\n| Breaking that is a reaction | **electrolysis**, 14 kWh/kg | Heat alone cannot do it |\n| A can is already metal | melting, **0.7 kWh/kg** | A change of state, not a reaction |\n| So the ratio | 0.7 / 14 = **5%** | C35's figure, derived |\n| One can | 0.173 kWh = **17 hours** of a 10 W bulb | A town's 5 tonnes is **25 houses** |\n\n**Next in Level 2:** B35, where nobody separates anything and something still has to be supplied."
        }
    };
}
