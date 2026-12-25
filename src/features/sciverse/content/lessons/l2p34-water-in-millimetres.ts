import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) companion to P34 "Water on the Move".
 *
 * P34 said drip delivers about 90% of the water to the roots and a sprinkler about
 * 55%, and left it there. This lesson makes it arithmetic, and the arithmetic needs
 * one idea first: irrigation is measured as a DEPTH, in millimetres, because what a
 * crop loses is water leaving a surface, and that happens per square metre whatever
 * the field's size.
 *
 *   1 mm over 1 hectare = 10 m3 = 10,000 litres
 *
 * Then the two sums. The amount: irrigation = what the crop needs - what the rain
 * brings, 450 - 250 = 200 mm. And the efficiency, which DIVIDES when you work
 * backwards from the roots: 200 / 0.55 = 364 mm pumped by sprinkler against
 * 200 / 0.90 = 222 mm by drip.
 *
 * The decision is the Big Idea's own question. A farm with a fixed allocation of
 * 500,000 m3 irrigates 138 hectares by sprinkler and 225 by drip -- 64% more land
 * from the same water. Efficiency does not save water on a farm; it grows more food
 * with the water there already is.
 *
 * Big Idea 19 owns the storm arithmetic -- L2P19's runoff = rainfall rate minus
 * infiltration rate, in mm/h -- so this lesson is about the season rather than the
 * storm, and says so.
 *
 * Frame of reference: every depth is measured over the field, and 'reaches the roots'
 * means water in the root zone rather than water that has left the pipe.
 *
 * Still standing: it assumes every millimetre that reaches the roots is used by the
 * crop, and that pushing the efficiency up is always the right move. L2C34 removes
 * exactly that, and the ceiling it finds is below drip's 90%.
 */
export function getL2P34Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "P34 told you that **drip irrigation** gets about **90%** of its water to the roots while a sprinkler manages about **55%**. Useful -- and you cannot yet do anything with it, because nobody has said how much water the crop wanted in the first place.\n\nYour dials are **Irrigation Efficiency** and **Rain This Season**.\n\nStart with the unit, because it is strange and it is the reason the rest is easy.\n\nA farmer does not ask for *litres* of irrigation. They ask for **millimetres** -- the same unit as rainfall. A wheat crop needs about **450 mm** across a season, and a rain gauge measures in millimetres too.\n\n**Why would anyone measure water for a whole field in millimetres?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Because what the crop loses happens at the surface, so it is the same depth whether the field is big or small — a depth already means litres per square metre.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Because millimetres are just a small, convenient unit — it would work the same in litres, there would only be more zeros.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Litres would work, and they would stop being comparable the moment you changed fields.**\n\nTwo farmers, two fields, the same crop and the same weather.\n\n| | **field size** | **water it needs** |\n| --- | --- | --- |\n| Amara | 2 hectares | 9,000,000 litres |\n| Ben | 20 hectares | 90,000,000 litres |\n\nThose two numbers look completely different and the farming is identical. Neither farmer can use the other's figure, and neither can use a weather forecast, because **rain does not arrive in litres either** -- it arrives as a depth.\n\nNow write both as depths and the two rows become one:\n\n**450 mm, both of them.**\n\nThat is the whole reason for the unit. A crop loses water by **evaporating** from soil and leaves, and evaporation happens at the **surface** -- so much per square metre per day, whatever the field behind it. A depth is the natural way to count something that happens on a surface.\n\nAnd a depth is not vague. It converts exactly, which is the next thing to pin down.",
            options: [
                { id: 'cont', label: "So how many litres is a millimetre?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**A depth is a volume per area, and the conversion is worth doing once by hand.**\n\nThe frame of reference first: every depth below is measured **over the field**, and *reaching the roots* means water that ends up in the soil where the roots are, not water that has left the pipe.\n\nA **hectare** is the farmer's unit of area: a square **100 m** by **100 m**, so **10,000 square metres**. About two football pitches.\n\nSpread **1 mm** of water over it. That is 0.001 m deep across 10,000 m²:\n\n**volume = 10,000 m² x 0.001 m = 10 m³ = 10,000 litres**\n\n| **1 mm over 1 hectare** | **10 m³** | **10,000 litres** |\n| --- | --- | --- |\n\nSo a millimetre is ten thousand litres a hectare, and every depth in this lesson can be turned into litres whenever you want them.\n\nNow the first sum, and it is a **subtraction**. The crop needs 450 mm; the sky provides some of it:\n\n**irrigation needed = what the crop needs - what the rain brings**\n\nThat holds **across a season**. It is not the rule for a single storm -- L2P19 did that one, where what matters is the **rate** in millimetres per **hour** and whether the soil can take it in fast enough. Here the question is the total over months, so the rates cancel out and only the depths matter.\n\nWith 250 mm of rain in the season:\n\n**450 - 250 = 200 mm of irrigation**\n\nwhich is 200 x 10,000 = **2,000,000 litres per hectare**. That is the water the roots must actually receive.",
            options: [
                { id: 'work', label: "And how much do I have to pump to get 200 mm to the roots?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**More than 200, and the efficiency tells you how much more -- by dividing.**\n\nThis is the step people get backwards, so it is worth being slow. **Efficiency is the share that arrives**, so going forwards you multiply by it:\n\nwater pumped x efficiency = water at the roots\n\nBut a farmer never starts from the pump. They start from the crop, which needs 200 mm, and they want to know what to pump. So turn it round:\n\n**water to pump = water the roots need / efficiency**\n\nDividing by a number smaller than 1 makes the answer **bigger**, which is right: you must always pump more than arrives.\n\n| | **efficiency** | **pumped** | **per hectare** |\n| --- | --- | --- | --- |\n| sprinkler | 55% | 200 / 0.55 = **364 mm** | 3,640,000 litres |\n| drip | 90% | 200 / 0.90 = **222 mm** | 2,220,000 litres |\n\nThe difference is **142 mm**, which is **1,420,000 litres per hectare per season** -- for the same crop, the same weather, and exactly the same 200 mm arriving at the roots.\n\nAnd that is where the Big Idea's question comes in. A farm does not usually have unlimited water; it has an **allocation**, a fixed amount it may take from the river or the well each year. Suppose that allocation is **500,000 m³**.\n\n| | **water per hectare** | **hectares it will irrigate** |\n| --- | --- | --- |\n| sprinkler | 3,640 m³ | 500,000 / 3,640 = **138 ha** |\n| drip | 2,220 m³ | 500,000 / 2,220 = **225 ha** |\n\n**The same water grows 64% more land.** Nobody found any new water, and nobody made the crop thirstier. The gain is entirely in the share that arrives.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Your turn.** A maize crop needs **600 mm** in its season. The rain brings **150 mm**. The farmer's sprinkler runs at **60%** efficiency.\n\n**How many millimetres must be pumped?**",
            options: [
                { id: 'right', label: "750 mm. The crop is short by 600 − 150 = 450 mm, and 450 ÷ 0.60 = 750.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'times', label: "270 mm. The shortfall is 450 mm and 60% of that is 270.", nextNodeId: 'math_wrong' },
                { id: 'all', label: "1,000 mm. The whole 600 mm has to be pumped, and 600 ÷ 0.60 = 1,000.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**750 mm, and the two wrong answers go wrong at different steps.**\n\n600 - 150 = **450 mm** short, then 450 / 0.60 = **750 mm** to pump.\n\n**Answering 270** multiplied where it should have divided. Ask which way the answer must go before you touch the calculator: you are pumping water that is going to be partly lost, so **the number you pump must be bigger than the number that arrives**. 270 is smaller than 450, so it cannot be right whatever the arithmetic says. That is the same habit L2C33 used on carbon dioxide -- decide the direction first, and an upside-down ratio cannot survive it.\n\n**Answering 1,000** forgot the rain. The sky delivered 150 mm at 100% efficiency and no pump was involved, so only the **shortfall** goes through the division. Dividing the whole 600 would have the farmer buying water the clouds already gave them.\n\nIn litres, 750 mm is **7,500,000 litres a hectare**. At 90% drip it would be 450 / 0.90 = 500 mm, which is 5,000,000 -- a saving of two and a half million litres on every hectare.",
            options: [
                { id: 'retry', label: "Subtract the rain first, then divide by the efficiency.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture draws one **hectare** of field from the side, with the season's water stacked on it as a depth. The dark part is what reaches the roots and the pale part is what is lost on the way, so the two together are what has to be pumped.\n\nThings worth doing:\n\n- **Read the four steps straight off the picture**, in order. The dashed line across the top is the crop's **450 mm**. The blue band at the foot of the left column is the **rain**. What is left to reach the line is marked **short 200**, and the row under the drawing does that subtraction. Then the right column starts with **the same 200** and stacks the loss on top of it, which is the division in the line below\n- Start at **55%** and **250 mm** of rain -- the sprinkler. The stack reads **364 mm**, of which **200** is dark. Then take the efficiency to **90%** and watch the pale part shrink while the dark part does not move at all. **The crop's share is fixed by the crop**\n- Read the hectares line underneath as you do it. The same allocation goes from **138** to **225** hectares, which is the whole lesson in one number\n- Now put the efficiency back to 55% and run **Rain This Season** up from 0 to 400 mm. The whole stack shrinks, dark part and all, because the rain is doing the crop's work for nothing\n- Find the rainfall at which the farmer needs no irrigation at all. It is **450 mm**, the crop's whole need -- and the dial stops at 400, which is the honest situation for a farm that has to irrigate: if the rain were enough they would not own a pump\n- Compare two settings that pump almost the same depth: **55% with 300 mm of rain** reads **273 mm**, and **90% with 200 mm** reads **278 mm**. Nearly the same pumping, and the second grows the crop with 100 mm less rain\n- And watch the litres line. Every millimetre is **10,000 litres a hectare**, so the numbers that look small on the stack are whole tankers of water",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Checkpoint.** Two farms sit side by side on the same river, with the same **500,000 m³** allocation and the same crop needing **200 mm** of irrigation.\n\n**Farm A** spends its money on a bigger pump, and now applies water twice as fast. Its sprinklers are still **55%** efficient.\n\n**Farm B** spends the same money converting to **drip**, at **90%**.\n\n**Which farm can grow more food, and why?**",
            options: [
                { id: 'right', label: "Farm B. A bigger pump moves the same allocation faster but not further — the water runs out at 138 hectares either way, while drip stretches it to 225.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'wrong', label: "Farm A. Applying water faster means less time for it to evaporate, so a bigger pump is really an efficiency improvement too.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**A bigger pump changes how fast, and the allocation is a how much.**\n\nThis is the distinction L2C33 drew between a **flux** and a **reservoir**, in a new place. The allocation is an **amount** -- 500,000 cubic metres, with no time in it. The pump is a **rate**. Doubling a rate empties the same amount in half the time; it does not create any more of it.\n\n| | **water per hectare** | **hectares** |\n| --- | --- | --- |\n| Farm A, faster sprinkler | 3,640 m³ | **138** |\n| Farm B, drip | 2,220 m³ | **225** |\n\nFarm A finishes watering its 138 hectares sooner and then stops, because there is nothing left in the allocation.\n\nThe *less time to evaporate* part is not silly, and on a sprinkler it is even slightly true -- but it is tiny next to the losses that are built into spraying water through air at all, and **faster also means more runoff**, which L2P19 measured: push water on faster than the soil takes it in and the surplus slides off the field. A bigger pump can easily make the efficiency **worse**.\n\nSo the honest summary is that Farm A bought speed and Farm B bought **area**. Only one of those feeds more people.",
            options: [
                { id: 'retry', label: "A rate is not an amount.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right. Farm A bought speed and Farm B bought area, and only one of those feeds anybody.**\n\n| | **water per hectare** | **hectares from the same allocation** |\n| --- | --- | --- |\n| Farm A, faster sprinkler | 3,640 m³ | **138** |\n| Farm B, drip | 2,220 m³ | **225** |\n\nThe allocation is an **amount** and the pump is a **rate** -- L2C33's distinction, in a field instead of a carbon budget. Doubling a rate empties the same amount in half the time.\n\nThat is the shape of the answer to this Big Idea, and it is worth saying plainly. **Farming already uses about 70% of all the fresh water people take**, as P34 said. There is no second planet's worth of rivers to open. So *growing more food* almost never means *finding more water* -- it means **moving the share that reaches a root**, and every point of efficiency is new farmland that needed no new water.\n\nOne more thing the arithmetic makes obvious. The gain from efficiency is biggest where the efficiency is **worst**. Going from 55% to 65% buys more extra hectares than going from 85% to 95%, even though both are ten points -- because what matters is the **division**, and dividing by 0.55 instead of 0.65 changes the answer far more than dividing by 0.85 instead of 0.95.\n\nWhich means the world's water problem is not solved on the farms that are already careful.",
            options: [
                { id: 'disc', label: "Efficiency buys land, not water!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You turned P34's 90% and 55% into hectares.**\n\n- Irrigation is measured as a **depth**, in **millimetres**, because a crop loses water at a **surface** -- so much per square metre, whatever the field behind it\n- A **hectare** is 100 m x 100 m = **10,000 m²**, and **1 mm over 1 hectare is 10 m³, or 10,000 litres**\n- **irrigation needed = what the crop needs - what the rain brings.** Across a season: 450 - 250 = **200 mm**\n- That is a **season** rule. L2P19's storm rule is a different one, in millimetres per **hour**, and it asks whether the soil can take the water in fast enough\n- **water to pump = water the roots need / efficiency.** Dividing by a number under 1 makes it bigger, which is right -- you always pump more than arrives\n- Sprinkler 200 / 0.55 = **364 mm**; drip 200 / 0.90 = **222 mm**. A difference of **1,420,000 litres a hectare a season**\n- **Decide which way the answer should go before calculating.** Pumped must exceed delivered, so multiplying by the efficiency cannot be right\n- **Subtract the rain first.** The sky delivers at 100% efficiency and no pump is involved\n- A fixed **allocation** of 500,000 m³ waters **138 hectares** by sprinkler and **225** by drip -- **64% more land from the same water**\n- An allocation is an **amount** and a pump is a **rate**. A bigger pump empties the same allocation faster, and faster can mean **more runoff**, so it may lower the efficiency rather than raise it\n- **Efficiency buys land, not water** -- which matters because farming already takes about **70%** of all the fresh water people use, and there is no new river to open\n- The gain is biggest where the efficiency is **worst**, because it is a division: 55% to 65% buys more hectares than 85% to 95%\n- **Still standing:** this assumes every millimetre reaching the roots is used by the crop, and that pushing the efficiency up is always right. Neither is quite true, and **L2C34 shows that the water carries something with it** -- which puts a ceiling on efficiency that drip's 90% has already gone past.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Level 2 physics", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- Water in Millimetres!**\n\nP34 named two efficiencies. This lesson turns them into land.\n\n**Summary Table:**\n| Idea | The Maths | What It Means |\n| --- | --- | --- |\n| Water is a depth | 1 mm over 1 ha = **10,000 litres** | Comparable between any two fields |\n| The rain counts first | need - rain = 450 - 250 = **200 mm** | Only the shortfall is pumped |\n| Efficiency divides | 200 / 0.55 = **364 mm** | Always pump more than arrives |\n| Drip against sprinkler | 222 mm against 364 | **1.42 million litres** a hectare |\n| A fixed allocation | 500,000 m³ -> 138 ha or **225 ha** | **64% more land, same water** |\n| Rate is not amount | a bigger pump finishes sooner | And can raise the runoff |\n\n**The one line to remember:** on a farm with a fixed allocation, efficiency does not save water -- it **grows more food with the water there already is**, which is the only way the sums for a growing world come out at all.\n\n**Next in Level 2:** C34, and the thing the irrigation water was carrying all along."
        }
    };
}
