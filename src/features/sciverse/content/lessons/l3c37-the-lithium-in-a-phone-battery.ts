import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 37, chemistry.
 *
 * L2C37 ended by admitting it had never said 'how much of a cell is actually doing the
 * storing -- the lithium is only part of what you are holding'. This weighs it, and the
 * answer is a single division a learner can do from the label.
 *
 * One mole of electrons is Avogadro's number times the charge on one, 6.022e23 x
 * 1.602e-19 = 96,485 C, which is 96,485/3600 = 26.8 AMP-HOURS. So a 4 Ah phone cell
 * moves 4/26.8 = 0.149 mol of electrons, and since each lithium carries exactly one,
 * that is 0.149 x 6.94 = 1.04 GRAMS of lithium.
 *
 * The cell weighs 60 g. The lithium that does the storing is 1.7% OF IT, and every gram
 * of lithium is carried about with 57 g of everything else.
 *
 * MECHANISM: where the other 98% goes, and the biggest single piece has a name. Lithium
 * is not stored as lithium -- it sits inside graphite as LiC6, which is SIX carbons per
 * lithium: 72 g of host for 6.9 g of guest, so the anode is 91% dead weight by itself.
 * That is why graphite manages 372 mAh/g where lithium metal would manage 3,862, a
 * factor of 10.4.
 *
 * LIMIT, and it has two halves that point in opposite directions. The lithium cannot be
 * improved: it is element 3, the lightest metal there is, and the periodic table is
 * finished. But the host CAN be -- except that the graphite is not a design failure, it
 * is a safety device. Plate lithium as metal and it grows DENDRITES, needles that pierce
 * the separator and short the cell. So the 91% dead weight is buying the thing that stops
 * a phone catching fire, which is why the obvious improvement has taken forty years.
 *
 * Frame of reference: every mass is of the CELL as sold, casing included; every 'gram of
 * lithium' is the lithium that actually shuttles, not the lithium locked in the cathode
 * lattice.
 *
 * Still standing: the cathode is counted here only as mass, when it is the electrode that
 * really limits a modern cell -- a lithium cobalt oxide cathode manages about 140 mAh/g
 * against the graphite's 372, so the cell is limited by its cathode and this lesson has treated
 * the anode as the interesting side throughout.
 */
export function getL3C37Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2C37 read the label and got the energy: **4 amp-hours x 3.7 volts = 14.8 watt-hours**, in a cell weighing about **60 grams**. It also admitted what it had skipped -- it never said how much of those 60 grams is actually doing the storing.\n\nThe storing is done by **lithium**, shuttling from one side of the cell to the other and back. L2C37 showed why it has to be lithium: element number **3**, the lightest metal in existence, so a gram of it carries more charge than a gram of anything else that will do the job.\n\nYour dials are **Charge on the Label** and **What the Cell Weighs**, and the picture is the cell with its parts drawn to scale.\n\n**Of those 60 grams, how much is the lithium that moves?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "A gram or two at most — it is a light element doing a job measured in moles of electrons, and the rest of the cell is structure.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Most of it. The cell is named after its lithium and the lithium is the active ingredient, so it should be the bulk of the mass.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**One gram. Of sixty.**\n\nIt is worth doing the count rather than being told it, because every number in it is either on the label or in the periodic table.\n\nCharge is carried by electrons, and a **mole** of electrons is Avogadro's number of them, each carrying the elementary charge:\n\n6.022 x 10²³ x 1.602 x 10⁻¹⁹ = **96,485 coulombs**\n\nA coulomb is an amp-second, and there are 3,600 seconds in an hour, so\n\n96,485 / 3,600 = **26.8 amp-hours per mole of electrons**\n\nThat is the only new constant in this lesson and it is made of two the syllabus already owns. Now the label. A **4 amp-hour** cell moves\n\n4 / 26.8 = **0.149 moles** of electrons\n\nand each lithium atom carries exactly **one** electron, so that is 0.149 moles of lithium. Lithium's relative atomic mass is **6.94**:\n\n0.149 x 6.94 = **1.04 grams**\n\n| | |\n| --- | --- |\n| the cell | **60 g** |\n| the lithium that moves | **1.04 g** |\n| share | **1.7%** |\n\n**Ninety-eight percent of your phone battery is not storing anything.**",
            options: [
                { id: 'cont', label: "Then what is all the rest?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**First weigh it, because every number in the count is either on the label or in the periodic table.**\n\nCharge is carried by electrons, and a **mole** of them is Avogadro's number times the elementary charge: 6.022 x 10²³ x 1.602 x 10⁻¹⁹ = **96,485 coulombs**. A coulomb is an amp-second and an hour is 3,600 of those, so\n\n96,485 / 3,600 = **26.8 amp-hours per mole of electrons**\n\nThat is the only new constant in this lesson and it is made of two the syllabus already owns. A **4 amp-hour** cell therefore moves 4 / 26.8 = **0.149 moles** of electrons, each carried by one lithium atom at a relative atomic mass of **6.94**:\n\n0.149 x 6.94 = **1.04 grams of lithium**, in a **60 gram** cell -- **1.7%**\n\n**Ninety-eight per cent of your phone battery is not storing anything.** And mostly what it is instead is the thing that holds the lithium still, which has a formula.\n\nA charged cell does not keep its lithium as lithium metal. The lithium sits **inside graphite**, slotted between the sheets of carbon, and the compound has a definite composition:\n\n**LiC₆**\n\nSix carbon atoms per lithium. Carbon's relative atomic mass is 12, so\n\n6 x 12 = **72 grams of carbon** carrying **6.94 grams of lithium**\n\nThe host outweighs the guest **ten to one**, and that is before the cathode, the electrolyte, the separator and the can. So of the 60 g cell:\n\n| | **mass** | **share** |\n| --- | --- | --- |\n| lithium that shuttles | **1.0 g** | **1.7%** |\n| graphite holding it | **10.8 g** | 18% |\n| the cathode it travels to | ~29 g | 48% |\n| electrolyte, separator, can | ~19 g | 32% |\n\nAnd that is the general shape of the whole Big Idea arriving for the second time. L3P37 found that nothing is lost by the water or by gravity -- every joule goes missing in **the pipe and the machines**. Here nothing is stored by the graphite or the can.\n\n**What limits a store is the part of it that is not the store.**",
            options: [
                { id: 'cont', label: "So why not just use lithium metal?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Because of what lithium metal does when you plate it, and the number says how much is at stake.**\n\nCompare the two hosts by how much charge a gram of each can carry. Per mole of electrons you need 26.8 Ah, so a gram of material carrying **n** moles of electrons gives 26.8 x n amp-hours:\n\n| | **grams per mole of electrons** | **capacity** |\n| --- | --- | --- |\n| graphite, as LiC₆ | **72 g** of carbon | 26,800 / 72 = **372 mAh/g** |\n| lithium metal | **6.94 g** | 26,800 / 6.94 = **3,862 mAh/g** |\n\n**Ten times.** Dropping the graphite would take a 60 g cell's anode from 10.8 g to 1.0 and leave room for far more of everything else -- which is why every battery company on Earth is working on it and why none of them has shipped it at scale.\n\nWhen lithium is plated back as metal it does not arrive as a smooth layer. It grows in **needles** -- **dendrites** -- that reach out from the surface, and after enough charges one of them pushes through the **separator** that keeps the two electrodes apart. The cell then has a direct internal short, with all of its energy available at once.\n\nSo the graphite is not clumsy engineering. **It is a cage**, and the ten-to-one dead weight is the price of the lithium never being metal. A battery that is 1.7% active is paying 98% of itself for structure, for travel and for **not catching fire**.",
            options: [
                { id: 'cont', label: "Then how much better could it ever get?", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A company announces a cell that doubles the energy for the same weight.**\n\nTheir press release says the breakthrough is in the lithium itself -- a purer, more reactive grade that releases more energy per atom.\n\nYou know three things. Lithium is element **3**. Each atom gives up exactly **one** electron. The voltage comes from the pair of materials, which they have not changed.\n\n**Can a better grade of lithium double a cell's energy?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "Possibly. Purity and reactivity affect how much energy a reaction gives, so a better lithium could plausibly get more out of each atom.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "No. One atom, one electron, fixed mass, fixed voltage — the lithium's contribution is already at its maximum, so any real gain must come from the other 98%.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**There is nothing left to improve in the lithium. It is already perfect at its job.**\n\nWrite out what a gram of lithium contributes and every term is fixed:\n\n| | | **can it be improved?** |\n| --- | --- | --- |\n| atoms in a gram | set by the mass **6.94** | no -- that is the isotope |\n| electrons per atom | **1** | no -- that is the group it is in |\n| volts per electron | set by the **pair** of materials | not by changing the lithium |\n\nA purer lithium has the same atomic mass and the same single outer electron. There is no grade of it that weighs less or gives more.\n\nAnd the periodic table closes the other escape route. Lithium is **element 3**; only hydrogen and helium are lighter, and neither is a metal that will plate and strip through thousands of cycles. **The list of elements is finished**, so the best possible active material has already been chosen and has been since the 1970s.\n\nWhich means every genuine improvement for fifty years has come from the **98%**: thinner separators, lighter cans, denser cathodes, less electrolyte, a host that is silicon rather than carbon. **The store is as good as it is going to get; what is still improving is everything that is not the store.**\n\nSo the honest reading of that press release is that either the breakthrough is in the other 98% and they are describing it badly, or there is no breakthrough.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Right, and it is worth seeing how completely closed that door is.**\n\n| | | **can it be improved?** |\n| --- | --- | --- |\n| atoms in a gram | set by the mass **6.94** | no -- that is the isotope |\n| electrons per atom | **1** | no -- that is the group it is in |\n| volts per electron | set by the **pair** of materials | not by changing the lithium |\n\nLithium is **element 3**. Only hydrogen and helium are lighter and neither is a metal that will plate and strip for thousands of cycles. **The list of elements is finished**, so the best possible active material was chosen in the 1970s and cannot be bettered.\n\nWhich means every genuine gain in fifty years has come from the **98%** -- thinner separators, lighter cans, denser cathodes, less electrolyte, a silicon host instead of carbon. **The store is as good as it will get; what is still improving is everything that is not the store.**",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **the whole cell drawn as one bar**, divided into three: a sliver of the lithium that shuttles at the left end, then the graphite that holds it still, then everything else -- cathode, electrolyte, separator and can together. The sliver has a line drawn out to its label, because it is far too narrow to write on.\n\nThings worth doing:\n\n- Start at **4 Ah** and **60 g** -- a phone cell. The lithium sliver is **1.0 g**, **1.7%** of the bar, and you have to look for it\n- Hold the weight at 60 g and raise the charge to **20 Ah**. The sliver grows to **5.2 g** and the share to **8.6%** -- but no real 60 g cell holds 20 Ah, which is the point. **The share is a measure of how hard the cell is being pushed**\n- Now hold the charge at 4 Ah and raise the weight to **500 g**. The sliver stays exactly **1.0 g** and its share collapses to **0.2%**. A heavy cell holding little charge is nearly all packaging\n- Find a setting where the lithium passes **5%**: it takes **12 Ah in 60 g**, which is three times what the best cells manage. **No battery you can buy is more than a few per cent active**\n- Put the charge at its lowest, **0.5 Ah**, and the weight at its highest. The sliver is **0.13 g** in **500 g** -- **one part in four thousand** is doing the work",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**An electric car holds 75 kWh in 450 kg of battery, at an average 3.7 volts.**\n\nL2C37 compared that with lifted water and found the battery 611,000 times lighter.\n\n**How much lithium is actually shuttling in that car -- and what does the figure say about recycling it?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "Something like 100 kg — a car battery is a big object and lithium is its main ingredient, so a fifth or so seems right.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "About 5.3 kg — 1.2% of the pack — so a recycler chasing the lithium is sorting 450 kg to recover five, and the valuable metals are elsewhere.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Five kilograms. The same 1-to-2 percent as the phone, because the chemistry does not care how big the box is.**\n\nWork from the energy, since the label gives kWh rather than Ah:\n\n75,000 Wh / 3.7 V = **20,270 Ah**\n\n20,270 / 26.8 = **756 moles** of electrons\n\n756 x 6.94 = **5,250 grams** = **5.3 kg of lithium**, which is **1.2%** of the 450 kg pack.\n\n| | **phone cell** | **car pack** |\n| --- | --- | --- |\n| mass | 60 g | **450,000 g** |\n| lithium | 1.0 g | **5,250 g** |\n| share | **1.7%** | **1.2%** |\n\nAnd that changes what battery recycling is for. A recycler handling a tonne of packs is sorting through it for **12 kilograms** of lithium -- while the **cobalt and nickel in the cathodes**, which L2C35's reactivity-series argument would have you chase anyway, are several times heavier and several times more valuable per kilogram.\n\nSo the metal the technology is named after is a minor product of recycling it, and the cathode metals pay for the plant. **A store named after its active material is mostly not made of it** -- which is also why the phrase *lithium shortage* is about mining capacity rather than about the amount in any one battery.",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the same 1-to-2 percent as the phone, because the chemistry does not care how big the box is.**\n\n75,000 Wh / 3.7 V = **20,270 Ah**; 20,270 / 26.8 = **756 moles**; 756 x 6.94 = **5.3 kg**, which is **1.2%** of the pack.\n\n| | **phone cell** | **car pack** |\n| --- | --- | --- |\n| mass | 60 g | **450,000 g** |\n| lithium | 1.0 g | **5,250 g** |\n| share | **1.7%** | **1.2%** |\n\nSo a recycler handling a tonne of packs is sorting it for **12 kilograms** of lithium, while the **cobalt and nickel** in the cathodes are several times heavier and worth more per kilogram. The metal the technology is named after is a minor product of recycling it, and the cathode metals pay for the plant.\n\n**A store named after its active material is mostly not made of it** -- which is also why *lithium shortage* is a sentence about mining capacity rather than about any one battery.",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**Weigh the store and the store is almost not there.**\n\n**What you found**\n\n- A mole of electrons is **96,485 coulombs** -- Avogadro's number times the elementary charge -- which is **26.8 amp-hours**, and that is the only new constant here\n- So a **4 Ah** cell moves **0.149 moles** of electrons, each carried by one lithium atom at **6.94** g/mol: **1.04 grams of lithium** in a **60 gram** cell, which is **1.7%**\n- The biggest single piece of the rest is the **cage**. Charged graphite is **LiC₆** -- **72 g of carbon per 6.94 g of lithium** -- so the host outweighs the guest **ten to one** before the cathode, electrolyte, separator and can are counted\n- Lithium metal would give **3,862 mAh/g** against graphite's **372**, a factor of **10.4**, and nobody ships it because plated lithium grows **dendrites** that pierce the **separator** and short the cell. **The dead weight is a safety device**\n- The lithium itself cannot be improved: **one atom, one electron, fixed mass, and a voltage set by the pair of materials.** Lithium is element **3** and the periodic table is finished, so the active material was chosen in the 1970s and cannot be bettered\n- Every real gain in fifty years has therefore come from the **98%** -- thinner separators, lighter cans, denser cathodes, a silicon host. **The store is as good as it gets; what improves is everything that is not the store**\n- A car's 75 kWh pack holds **5.3 kg** of shuttling lithium in **450 kg**, **1.2%** -- so a recycler sorts a tonne of packs for 12 kg of it, and the **cobalt and nickel** pay for the plant\n- **Still standing:** the cathode is counted here only as mass, and it is really the side that limits a modern cell -- a lithium cobalt oxide cathode manages about **140 mAh/g** against the graphite's 372, so the cell is limited by its cathode and this lesson has spent itself on the anode",
            options: [
                { id: 'done', label: "Complete Level 3 Chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- The Lithium in a Phone Battery**\n\n**The takeaway.** A mole of electrons is **26.8 amp-hours**, so a 4 Ah cell moves 0.149 moles of them, and since each lithium atom carries exactly one that is **1.04 grams of lithium in a 60 gram cell -- 1.7%**. The largest piece of the other 98% is the **cage**: charged graphite is **LiC₆**, seventy-two grams of carbon per seven of lithium, which is why graphite manages 372 mAh/g where lithium metal would manage **3,862**. Nobody uses the metal, because plated lithium grows **dendrites** that pierce the separator and short the cell -- so the ten-to-one dead weight is buying safety rather than wasting space. And the lithium itself is already finished: one atom, one electron, fixed mass, element **3**, with the periodic table complete. **Every improvement for fifty years has come from the 98% that stores nothing.**\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| the label | Wh = Ah x V | **Ah counts moles** | 26.8 Ah per mole |\n| the active mass | not asked | **1.04 g of 60** | 1.7% of the cell |\n| what holds it | not asked | **LiC₆**, 72 g per 6.94 | ten to one |\n| lithium metal | not asked | **3,862 vs 372 mAh/g** | 10x, and unshipped |\n| why not use it | not asked | **dendrites** pierce the separator | the cage is a safety device |\n| better lithium | not asked | **no such thing** | element 3, one electron |\n| a car pack | 450 kg | **5.3 kg of lithium** | recycling chases cobalt |\n\n**The one line to remember:** a lithium cell is about two per cent lithium, and since the lithium is already the lightest metal that exists and gives the only electron it has, **the whole future of batteries is in the ninety-eight per cent that stores nothing at all.**"
        }
    };
}
