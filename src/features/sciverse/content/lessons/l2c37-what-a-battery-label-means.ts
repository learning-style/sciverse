import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 37, chemistry.
 *
 * C37 asked the question outright and never answered it: 'P37 needed an entire mountain
 * lake to store energy -- how does a battery do it in your pocket?' This answers it, and
 * the answer needs a number that is printed on every battery and almost never read
 * correctly.
 *
 *   energy stored = charge x voltage        (Wh = Ah x V)
 *
 * mAh is a count of CHARGE, not of energy, and on its own it means nothing: a 2,500 mAh
 * AA at 1.5 V holds 3.75 Wh while a 2,500 mAh lithium cell at 3.7 V holds 9.25. Two
 * identical-looking labels, two and a half times the energy.
 *
 * Then L2P37's comparison, which is the Big Idea's own question. A 60 g phone cell holds
 * 14.8 Wh = 53,280 J, and storing that by lifting water up a 100 m hill takes 54 kg. The
 * battery is about NINE HUNDRED times lighter than the water it replaces.
 *
 * The chemistry is where the amp-hours come from, and it is a counting argument rather
 * than an electrical one -- Big Idea 7 owns the VOLTAGE (L2C7 derives it from electrode
 * potentials, L3C7 from the Nernst equation); this lesson owns the CHARGE. Each atom of
 * the active metal hands over a fixed number of electrons, so the charge a gram can carry
 * depends on how many atoms are in that gram, which is set by how heavy each atom is.
 * Lithium is the lightest metal in the periodic table, and that is not a coincidence --
 * it is the reason.
 *
 * Frame of reference: every figure is for the CELL as sold, casing included, not for the
 * chemicals inside it.
 *
 * Still standing: the label is what a NEW cell gives when emptied gently. Draw it fast,
 * let it get cold, or charge it five hundred times and you get less -- and nothing here
 * says how much of a cell is doing the storing in the first place.
 */
export function getL2C37Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "C37 asked a question and then changed the subject. **P37 needed an entire mountain lake to store energy -- how does a battery do it in your pocket?**\n\nL2P37 has since made that question much sharper. One home's evening is **36.7 tonnes** of water up a 100 metre hill. A phone runs all day on something smaller than a chocolate bar.\n\nSo turn the phone over. The battery says **4000 mAh**.\n\nYour dials are **Charge on the Label** and **Volts on the Label**, and the picture is a cell beside the water it replaces.\n\n**Is that 4000 mAh the energy in the battery?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "No. That is a count of charge, not of energy — you cannot say how much energy until you also know the voltage.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Yes. mAh is the battery's capacity, which is what people compare when they say one phone has a bigger battery than another.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**It is a capacity, and it is a capacity for the wrong thing.**\n\n**mAh** means milliamp-hours, and an amp-hour is a quantity of **charge** -- a count of how many electrons the battery can push round the circuit. It says nothing at all about how hard each one is pushed.\n\nThink about what that leaves out. Two batteries can shift exactly the same number of electrons and do completely different amounts of work with them, in the same way that two conveyor belts can carry the same number of boxes to the first floor or to the tenth.\n\n| | **AA alkaline** | **phone cell** |\n| --- | --- | --- |\n| charge | 2,500 mAh | 2,500 mAh |\n| voltage | **1.5 V** | **3.7 V** |\n| energy | **3.75 Wh** | **9.25 Wh** |\n\nSame label, **two and a half times** the energy. The mAh number on its own is not a lie, it is simply half a sentence -- and it is the half that sells phones, which is why it is the one printed largest.\n\nThe other half is the voltage, and multiplying them is the whole of this lesson.",
            options: [
                { id: 'cont', label: "Show me the multiplication", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Energy is charge multiplied by the voltage that charge is pushed through.**\n\n**energy stored = charge x voltage**\n\nIn the units printed on labels that is **watt-hours = amp-hours x volts**, and it needs no conversion at all, which is why those units exist.\n\nSo the phone's 4000 mAh is **4.0 amp-hours**, and a lithium cell runs at about **3.7 volts**:\n\n4.0 x 3.7 = **14.8 Wh**\n\nThe condition is worth stating where the formula is: the voltage of a cell **sags as it empties** -- a lithium cell starts near 4.2 V and finishes near 3.0 -- so the 3.7 is an average across the discharge, and that average is what manufacturers quote. Big Idea 7 is where the voltage itself comes from; here it is a number to be read off and used.\n\nA few real ones, for the sense of scale:\n\n| | **charge** | **volts** | **energy** |\n| --- | --- | --- | --- |\n| AA alkaline | 2.5 Ah | 1.5 | **3.8 Wh** |\n| phone cell | 4.0 Ah | 3.7 | **14.8 Wh** |\n| power bank | 10 Ah | 3.7 | **37 Wh** |\n| car battery | 60 Ah | 12 | **720 Wh** |\n\nA phone battery is about four AA cells. A car battery is about fifty phones.",
            options: [
                { id: 'cont', label: "So how does that beat a mountain?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Put the phone cell and L2P37's hill side by side and the answer is about nine hundred to one.**\n\nThe phone cell holds **14.8 Wh**. In joules that is 14.8 x 3,600 = **53,280 J**.\n\nL2P37 found that lifting a kilogram up a 100 metre hill stores **980 J**. So to hold the same energy as that one phone battery you would need\n\n53,280 / 980 = **54 kilograms of water** up a 100 metre hill\n\n| | **the phone cell** | **the water** |\n| --- | --- | --- |\n| energy | 14.8 Wh | 14.8 Wh |\n| mass | **60 grams** | **54,000 grams** |\n| where it has to be | your pocket | the top of a hill |\n\n**Nine hundred times lighter**, and it does not need the hill. That is the whole answer to C37's question, and it is worth saying what it is really comparing. Lifting water stores energy in the **position** of the water. A battery stores it in the **bonds between atoms** -- and a chemical bond is, gram for gram, an enormously better container than a hill.\n\nWhich raises the next question: if bonds are that good, why is a battery not better still?",
            options: [
                { id: 'cont', label: "Where do the amp-hours actually come from?", nextNodeId: 'counting' }
            ]
        },

        counting: {
            id: 'counting',
            speaker: 'AI',
            content: "**From counting atoms, which is why the periodic table decided this long before anyone built a battery.**\n\nCharging a battery drives **electrons** from one side of it to the other, and each atom of the active metal can hand over a fixed small number of them -- usually one or two. So the charge a battery can hold is just a count:\n\n**charge = how many atoms there are x electrons each atom gives**\n\nAnd *how many atoms there are* in a gram depends entirely on how heavy one atom is. This is where the periodic table stops being a wall chart and starts deciding things:\n\n| | **one atom weighs** | **electrons given** | **atoms per gram** |\n| --- | --- | --- | --- |\n| **lithium** | 7 units | 1 | **the most of any metal** |\n| sodium | 23 units | 1 | a third as many |\n| zinc | 65 units | 2 | a tenth as many |\n| lead | 207 units | 2 | a thirtieth as many |\n\nLithium is the **third element in the whole periodic table** and the lightest metal there is. Only hydrogen and helium are lighter, and neither is a metal that will do this job.\n\nSo a gram of lithium carries about **fifteen times** the charge of a gram of lead, and that single fact is why a phone cell and a car battery are made of different things. **There is no lighter option and there never will be** -- the list of elements is finished.",
            options: [
                { id: 'cont', label: "Then let me test the label", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A power bank is sold as 10,000 mAh. A phone battery is 4,000 mAh.**\n\nThe box says *charges your phone 2.5 times*, and 10,000 divided by 4,000 is indeed 2.5.\n\nBoth the power bank's cells and the phone's cells run at **3.7 V**. But the bank cannot send charge to the phone at 3.7 V -- a USB lead carries **5 V**, so the bank steps its voltage **up** to 5 and the phone steps it back **down** to 3.7. Each of those conversions wastes about a tenth of what passes through it.\n\n**How many charges does it really give?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "2.5, as the box says. The electrons all arrive, so the count is right and the conversions only cost a little heat.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "About 2. The energies are 37 Wh and 14.8 Wh, which is 2.5 before losses, and two conversions at a tenth each leave about 30 Wh.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**About two, and the gap is not the losses -- it is the counting.**\n\nDo it in energy, which is the only quantity that survives a change of voltage:\n\n| | |\n| --- | --- |\n| the bank holds | 10 Ah x 3.7 V = **37 Wh** |\n| the phone holds | 4 Ah x 3.7 V = **14.8 Wh** |\n| so, before any losses | 37 / 14.8 = **2.5 charges** |\n| after two conversions at 0.9 | 37 x 0.9 x 0.9 = **30 Wh** |\n| which is | **2.0 charges** |\n\nThe 2.5 on the box is the right division done on the right numbers -- and it is right only because both cells happen to be **3.7 V**. The moment the two voltages differ, dividing mAh by mAh gives an answer with no meaning at all.\n\nAnd this is exactly the error the whole lesson is about, now with money attached. **A 10,000 mAh bank at 3.7 V holds 37 Wh. A 10,000 mAh bank at 1.2 V holds 12.** Both labels say 10,000.\n\n**Charge is not energy. Only charge times voltage is energy**, and only energy can be compared between two different batteries.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Right -- and notice *why* the box's 2.5 was even close.**\n\n| | |\n| --- | --- |\n| the bank holds | 10 Ah x 3.7 V = **37 Wh** |\n| the phone holds | 4 Ah x 3.7 V = **14.8 Wh** |\n| before losses | 37 / 14.8 = **2.5 charges** |\n| after two conversions at 0.9 | 37 x 0.9 x 0.9 = **30 Wh** = **2.0 charges** |\n\nDividing 10,000 by 4,000 landed on 2.5 only because **both cells happen to be 3.7 V**. The moment the two voltages differ, mAh divided by mAh is an answer with no meaning.\n\n**A 10,000 mAh bank at 3.7 V holds 37 Wh. A 10,000 mAh bank at 1.2 V holds 12.** Both labels say 10,000, and only one of them is three times the other.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **a cell with its label on it**: the two numbers printed where a real label prints them, and the cell filling up as the energy rises. Standing behind it is L2P37's hill with its pond, marked with **the weight of water it would take to hold the same energy** -- a reminder of what is being beaten, rather than a second subject.\n\nThings worth doing:\n\n- Start at **4 Ah** and **3.7 V**: a phone cell, **14.8 Wh**, in **59 grams** -- and the hill beside it is labelled **54 kg** of water\n- Hold the charge at 4 Ah and run the voltage down to **1.2 V** -- a nickel cell. The energy falls to **4.8 Wh** and so does the water. **Same charge, a third of the energy**\n- Now do the opposite: hold the volts at 3.7 and raise the charge. Energy and water climb together in a straight line, because the two numbers are simply multiplied\n- Find two settings that give the **same energy** with completely different labels. **2 Ah at 3.7 V** and **6 Ah at 1.2 V** are both about **7.3 Wh** -- and a shopper comparing mAh would call the second one three times the first\n- Put both dials at the top: **100 Ah at 4.0 V** is **400 Wh**, a small car battery, and the water beside it is **1.5 tonnes**. Still a thing you could lift onto a trolley, against a thing you could not",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**An electric car holds 75 kWh and weighs 450 kg of battery.**\n\nSomeone proposes storing the same energy the way L2P37 did -- by lifting water up a **100 metre** hill, carried in the car.\n\n**How much water would the car have to carry, and what does the comparison really show?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "Around 5 tonnes — heavy, but the same order as the battery, so with a lighter tank it might almost work.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "About 275,000 tonnes, which is roughly a loaded supertanker — so the battery is not better by a margin, it is better by a factor of six hundred thousand.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Two hundred and seventy-five thousand tonnes. The car would be carrying a supertanker.**\n\n75 kWh is 75 x 3,600,000 = **270,000,000,000 joules**, and each kilogram lifted 100 m holds 980 J:\n\n270,000,000,000 / 980 = **275,000,000 kg**\n\n| | **the battery** | **the water** |\n| --- | --- | --- |\n| energy | 75 kWh | 75 kWh |\n| mass | **450 kg** | **275,000,000 kg** |\n| ratio | | **611,000 to 1** |\n\nAnd the point of that absurd number is not that lifting water is silly -- **L2P37's mountain is a perfectly good store** and it holds enough for nearly a million homes. The point is that the two are being asked different questions.\n\nThe mountain never moves, so its mass costs nothing. The car's store has to be **accelerated, braked and carried up every hill the car climbs**, so every kilogram is paid for again and again. **What a store weighs only matters if something has to carry it** -- and when something does, nothing else about the store matters as much.\n\nSo the right comparison was never *which store is better*. It was *what is this store for*.",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- 275 million kilograms, and the ratio is 611,000 to 1.**\n\n75 kWh is 270,000,000,000 J, and each kilogram lifted 100 m holds 980 J, so 270,000,000,000 / 980 = **275,000 tonnes**.\n\n| | **the battery** | **the water** |\n| --- | --- | --- |\n| energy | 75 kWh | 75 kWh |\n| mass | **450 kg** | **275,000,000 kg** |\n\nAnd the point of that absurd number is **not** that lifting water is silly. **L2P37's mountain is a perfectly good store** -- it carries nearly a million homes through an evening and it will still be there in 2080. The two are being asked different questions.\n\nThe mountain never moves, so its mass costs nothing at all. The car's store is **accelerated, braked and carried up every hill**, so every kilogram is paid for again and again. **What a store weighs only matters if something has to carry it**, and when something does, nothing else about the store matters as much.",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**A battery label has two numbers on it and only their product means anything.**\n\nThat is the practical half. The other half is that the product has a ceiling, and the ceiling was fixed by the periodic table rather than by engineering.\n\n**What you found**\n\n- **mAh is a count of charge, not of energy**, and on its own it is half a sentence: a 2,500 mAh AA at 1.5 V holds **3.75 Wh** while a 2,500 mAh lithium cell at 3.7 V holds **9.25**\n- **energy stored = charge x voltage**, and in label units that is **watt-hours = amp-hours x volts** with no conversion at all. A phone cell is 4.0 x 3.7 = **14.8 Wh**, about four AA cells\n- The voltage quoted is an **average across the discharge** -- a lithium cell starts near 4.2 V and ends near 3.0 -- which is the condition on the formula\n- That 14.8 Wh is **53,280 J**, and storing it by lifting water up a 100 m hill takes **54 kg**. The cell is **900 times lighter** than the water it replaces, because a chemical bond is a far better container than a position on a hill\n- The amp-hours are a **count of atoms**: each atom hands over one or two electrons, so the charge per gram depends on how heavy one atom is. **Lithium is the third element in the periodic table and the lightest metal there is**, which is why every rechargeable cell is made of it and why there is no lighter option to find\n- A 10,000 mAh power bank gives a 4,000 mAh phone about **two** charges, not 2.5 -- and the box's 2.5 was only ever close because **both cells happen to be 3.7 V**\n- An electric car's 75 kWh is **450 kg** of battery against **275,000 tonnes** of lifted water. **What a store weighs only matters if something has to carry it**, and the mountain is the one container nobody carries\n- **Still standing:** the label is what a **new** cell gives when it is emptied gently. Draw it fast, let it get cold, or charge it five hundred times and you get less. And nothing here says how much of a cell is actually doing the storing -- the lithium is only part of what you are holding",
            options: [
                { id: 'done', label: "Complete Level 2 Chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- What a Battery Label Means**\n\n**The takeaway.** The big number on a battery is **charge, not energy**, and charge alone cannot be compared between two cells: **energy = charge x voltage**, so watt-hours = amp-hours x volts, and a phone's 4.0 Ah at 3.7 V is **14.8 Wh**. That answers the question C37 asked and dropped -- the same energy stored by lifting water up a 100 m hill would be **54 kg**, so the cell is about **900 times lighter** than the water it replaces, because a chemical bond beats a position on a hill. The amp-hours themselves are a **count of atoms**, each handing over one or two electrons, which is why **lithium** -- the third element in the periodic table and the lightest metal that exists -- is in everything rechargeable, and why no lighter one is coming. And an electric car's 450 kg of battery against 275,000 tonnes of lifted water settles the Big Idea's real question: **what a store weighs only matters if something has to carry it.**\n\n**Summary Table:**\n| Idea | The Maths | What It Means |\n| --- | --- | --- |\n| what mAh is | a count of charge | half a sentence on its own |\n| the formula | Wh = Ah x V | the only comparable number |\n| a phone cell | 4.0 x 3.7 | **14.8 Wh**, about four AAs |\n| against lifted water | 53,280 J / 980 J per kg | **54 kg** -- 900x lighter |\n| where the Ah come from | atoms x electrons each | lighter atom, more charge |\n| so why lithium | element **3**, lightest metal | no lighter option exists |\n| the power bank | 37 Wh x 0.9 x 0.9 | **2 charges**, not 2.5 |\n\n**The one line to remember:** a label that gives charge without voltage has told you how many boxes the lift can carry and not which floor it goes to -- and only the two multiplied together is energy you can compare."
        }
    };
}
