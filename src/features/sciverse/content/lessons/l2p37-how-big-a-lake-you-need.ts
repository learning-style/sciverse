import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 37, physics.
 *
 * P37 described pumped storage -- solar makes the most at noon, people want the most at
 * seven -- and never asked the question a learner reaches for straight away: HOW MUCH
 * WATER? This answers it with one multiplication, and the answer is the lesson.
 *
 *   energy stored = weight of water x height it was lifted
 *
 * A kilogram lifted 100 m gains 980 J, and a kilowatt-hour is 3.6 MILLION joules. So one
 * home's evening -- about 10 kWh -- needs 36.7 TONNES of water up a 100 m hill, which is
 * 459 bathfuls. Gravity is a very weak way to store energy.
 *
 * Which is exactly why real pumped storage is built on a mountain and measured in lakes.
 * Dinorwig holds 6.7 million tonnes behind a 500 m head: 9.1 GWh, enough for 912,000
 * homes for an evening, and 5.3 hours at its full 1,728 MW.
 *
 * The second dial is the height, and it earns its place because the two factors are NOT
 * interchangeable in practice -- you can always pump more water into a bigger lake, and
 * you cannot make a hill taller. Doubling the height halves the water; a site is chosen
 * for its height and then sized by its lake.
 *
 * It sets up C37's own question, which Level 1 asked and dropped: 'P37 needed an entire
 * mountain lake -- how does a battery do it in your pocket?'
 *
 * Frame of reference: every height is measured from the LOWER lake to the upper one, not
 * from sea level, because only the difference does any work.
 *
 * Still standing: this counts only what goes UP. The water has to come back down through
 * the same pipe and turn a turbine, and none of that is free -- so the energy you get out
 * is less than the energy counted here, and nothing in this lesson says how much less.
 */
export function getL2P37Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "P37 gave you the idea. Solar panels make the most electricity at **noon**; people want the most at **seven in the evening**. So you lift something heavy when there is spare electricity and let it fall back when there is not.\n\nBefore any lake, try it with the only lifting machine you already own.\n\nYou weigh about **50 kilograms** and one flight of stairs is about **3 metres**. Climbing it stores 50 x 9.8 x 3 = **1,470 joules** -- and a **kilowatt-hour**, the unit your electricity bill is written in, is **3,600,000 joules**.\n\nSo one kilowatt-hour is **2,449 flights of stairs**. An evening at home is about **10 kilowatt-hours**, which is **24,490 flights**, and at fifteen seconds a flight you would be climbing for **four and a quarter days** without stopping.\n\nYour dials are **How High the Lake Is** and **How Much Water Is Up There**, and the picture is a hill with a lake on top of it.\n\nNobody stores electricity on the stairs. But the arithmetic does not care what does the lifting, so put water up a **100 metre** hill instead. **How much of it does one home's evening take?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Far more than feels reasonable — tens of tonnes, because lifting something up a hill stores surprisingly little energy.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "A bathful or two. A hundred metres is a tall building, and a bath of water is heavy — that should be plenty for one evening.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**It takes four hundred and fifty-nine baths.**\n\nThat is not a joke figure. A bath holds about **80 litres**, which is 80 kilograms, and one home's evening needs **36.7 tonnes** of water up that hill.\n\nThe reason is a mismatch between two units that look like they should be similar sizes and are not:\n\n| | |\n| --- | --- |\n| lifting 1 kg up 100 m stores | **980 joules** |\n| one kilowatt-hour is | **3,600,000 joules** |\n\nA kilowatt-hour is **three and a half thousand times** bigger than lifting a bag of sugar up a ten-storey building. Your kettle gets through one in half an hour.\n\nSo the honest summary of pumped storage is this: **gravity is a very weak way to store energy.** Everything else about the lesson follows from that one sentence -- it is why these stations are built on mountains rather than hills, why they are measured in lakes rather than tanks, and why nobody has one in their garden.\n\nAnd it is worth knowing *why* it is built at all, which comes later. First, the arithmetic.",
            options: [
                { id: 'cont', label: "Show me where 980 joules comes from", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Lifting anything stores energy, and the amount is just the weight multiplied by the climb.**\n\n**energy stored = weight of water x height it was lifted**\n\nThe weight of a kilogram on Earth is about **9.8 newtons**, so a kilogram lifted a metre stores 9.8 joules, and lifted a hundred metres it stores\n\n1 x 9.8 x 100 = **980 joules**\n\nThe condition on that formula is worth stating where it is introduced: the height is measured from **where the water starts to where it ends** -- from the lower lake to the upper one. Not from sea level, not from the valley floor. Only the difference does any work, which is why a lake on a 500 m mountain with the lower one at 450 m has a head of **50 metres**, not 500.\n\nNow turn 980 joules into something a bill would recognise. Electricity is sold in **kilowatt-hours**, and one of those is **3,600,000 joules**. So\n\n980 / 3,600,000 = **0.00027 kWh** per kilogram\n\nTurned round, one kilowatt-hour needs **3,700 kilograms** up a 100 metre hill. Ten of them -- one evening in one house -- needs **36.7 tonnes**.\n\nThat is the whole difficulty of pumped storage in a single number, and it explains the shape of every station ever built.",
            options: [
                { id: 'cont', label: "So what does a real one look like?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**It looks like a mountain with a lake on top, because that is the only shape that works.**\n\nDinorwig, in north Wales, is built inside a slate mountain. Its upper lake holds **6.7 million tonnes** of usable water and sits **500 metres** above the lower one.\n\nPut those into the formula. 6.7 million tonnes is 6,700,000,000 kilograms:\n\n6,700,000,000 x 9.8 x 500 = **32,800,000,000,000 joules**\n\nDivide by 3,600,000 to get kilowatt-hours:\n\n= **9,100,000 kWh**, which is **9.1 gigawatt-hours**\n\n| | |\n| --- | --- |\n| water stored | 6.7 million tonnes |\n| height | 500 m |\n| energy | **9.1 GWh** |\n| homes for an evening | **912,000** |\n\nNearly a million homes, from one lake. And it took a **mountain** and a lake you can see from the air to do what a tank of petrol the size of a bus would do -- because gravity is weak and we built the only machine that does not care.\n\nIt does not care because the mountain was already there. **Nobody has to carry it.**",
            options: [
                { id: 'cont', label: "What does the height dial actually change?", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Two places are being considered for the same job.**\n\nBoth must store **9.1 GWh**. Site A has a **500 metre** drop. Site B has a **250 metre** drop.\n\nNothing else differs -- same rock, same turbines, same money for the pipework.\n\n**How much water does site B need compared with site A?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "A little more — perhaps a quarter more, since the drop is somewhat smaller but the water is doing most of the work.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "Exactly twice as much — 13.4 million tonnes, because the energy is the weight multiplied by the height and half the height needs double the weight.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Twice as much. 13.4 million tonnes instead of 6.7.**\n\nThe two factors are multiplied, so halving one must double the other to keep the answer:\n\n| | **site A** | **site B** |\n| --- | --- | --- |\n| height | 500 m | **250 m** |\n| water needed | 6.7 Mt | **13.4 Mt** |\n| energy | 9.1 GWh | 9.1 GWh |\n\nAnd here is why that matters far more than it looks. **The two factors are not equally easy to buy.**\n\nYou can always dig a bigger lake. It costs money and it floods a valley, but it can be done. **You cannot make a hill taller.** The height is whatever the landscape offers, and it is fixed before any decision is made.\n\nSo pumped storage is not sited where there is water. **It is sited where there is a drop**, and then the lake is sized to match. A country without mountains cannot build these at all, however much water it has -- which is why the Netherlands has none and Norway has many.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Exactly -- and the consequence is bigger than the arithmetic.**\n\n| | **site A** | **site B** |\n| --- | --- | --- |\n| height | 500 m | **250 m** |\n| water needed | 6.7 Mt | **13.4 Mt** |\n| energy | 9.1 GWh | 9.1 GWh |\n\n**The two factors are not equally easy to buy.** You can always dig a bigger lake -- it costs money and it floods a valley, but it can be done. **You cannot make a hill taller.**\n\nSo pumped storage is not sited where there is water. **It is sited where there is a drop**, and the lake is then sized to match whatever the landscape offered. A country without mountains cannot build these at all, however much water it has, which is why the Netherlands has none and Norway has many.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **a hill with a lake on top of it**, cut through so you can see both lakes at once: the lower one the water is pumped up from, the hill, and the upper lake it ends in. The hill's height and the lake's width both follow the dials, and the arrow down the side marks the drop -- **measured from one water surface to the other**.\n\nThings worth doing:\n\n- Start at **500 m** and **6.7 million tonnes**: that is Dinorwig, **9.1 GWh**, about **912,000** homes\n- Now pull the height down to **250 m** and the headline halves to **456,000**. Put the water to its maximum **10 million tonnes** and you reach **680,000** -- still short of where you began, with a lake half as big again as Dinorwig's\n- Go the other way: hold the water at **6.7** and raise the height to the top of the dial. Every metre buys the same amount, because the two are simply multiplied -- **there is no best height, only a taller one**\n- Find what **100,000 homes** takes: about **1 GWh**, which is 0.73 million tonnes at 500 m, or **3.7 million** at 100 m\n- Set the height to its lowest, **20 m**, and run the water to the top of the dial. **10 million tonnes** -- a lake half as big again as Dinorwig's -- carries only **54,000** homes. A flat country cannot buy its way out of this with water",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**A town wants to store a day's electricity for its 20,000 homes.**\n\nThat is 20,000 x 10 kWh = **200,000 kWh**, or 0.2 GWh. The best hill nearby gives a **60 metre** drop.\n\n**How much water has to go up it -- and what does that tell the town?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "About 12,000 tonnes — a large pond. Worth building, since the hill is already there and the water is free.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "About 1.2 million tonnes — a lake 350 m square and 10 m deep. The hill is too short, and no amount of water fixes a short hill cheaply.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**A hundred times that. 1.2 million tonnes.**\n\nWork backwards from the energy. 200,000 kWh is 200,000 x 3,600,000 = **720,000,000,000 joules**, and each kilogram lifted 60 m stores 9.8 x 60 = **588 joules**:\n\n720,000,000,000 / 588 = **1,224,000,000 kg**\n\nwhich is **1.2 million tonnes** -- a lake about **350 metres square and 10 metres deep**, on top of a hill only 60 metres high. The lake would be bigger than the hill.\n\n| | **the town's hill** | **Dinorwig** |\n| --- | --- | --- |\n| height | 60 m | **500 m** |\n| energy per tonne | 163 Wh | **1,360 Wh** |\n| water for 0.2 GWh | **1.2 Mt** | 0.15 Mt |\n\nThat is the real verdict and it is about the **site**, not the budget. Eight times the height would have meant an eighth of the water. **A short hill cannot be fixed with more water**, because the water is the expensive part -- you have to find somewhere to put it, and somewhere for it to go.\n\nWhich sets up the question Level 1's chemistry lesson asked and left hanging: *P37 needed an entire mountain lake -- how does a battery do it in your pocket?*",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the verdict is about the site rather than the budget.**\n\n200,000 kWh is 720,000,000,000 joules, and each kilogram lifted 60 m stores 9.8 x 60 = **588 joules**, so\n\n720,000,000,000 / 588 = **1.2 million tonnes**\n\n-- a lake about **350 metres square and 10 metres deep**, on top of a hill only 60 metres high. **The lake would be bigger than the hill.**\n\n| | **the town's hill** | **Dinorwig** |\n| --- | --- | --- |\n| height | 60 m | **500 m** |\n| energy per tonne | 163 Wh | **1,360 Wh** |\n| water for 0.2 GWh | **1.2 Mt** | 0.15 Mt |\n\nEight times the height would have meant an eighth of the water. **A short hill cannot be fixed with more water**, because the water is the expensive part -- you have to find somewhere to put it and somewhere for it to go.\n\nWhich sets up the question Level 1's chemistry lesson asked and left hanging: *P37 needed an entire mountain lake -- how does a battery do it in your pocket?*",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You have measured the weakest energy store anyone builds on purpose.**\n\nAnd that is not a criticism of it. Every store is judged on several things at once, and this one is terrible at exactly one of them:\n\n| | |\n| --- | --- |\n| energy per kilogram | **dreadful** -- 1.4 Wh per tonne-metre of climb |\n| cost per kilowatt-hour stored | **the lowest there is**, once the hole is dug |\n| how long it lasts | **fifty years and more** |\n| what wears out | almost nothing -- water and rock |\n\nSo the question *is this a good store?* has no answer until you say what the store is for. For a national grid that needs a million homes carried through an evening and will still need it in 2080, a mountain is unbeatable. **For anything that has to be carried, it is useless.**\n\n**What you found**\n\n- **energy stored = weight of water x height it was lifted**, and the height is measured from the **lower lake to the upper one** -- only the difference does any work\n- A kilogram up 100 m stores **980 joules**, while a kilowatt-hour is **3,600,000** -- so one kWh takes **3.7 tonnes** up that hill, and one home's evening takes **36.7 tonnes**, which is **459 baths**\n- **Gravity is a very weak way to store energy**, which is the whole reason these stations are mountains with lakes on them rather than tanks in a shed\n- Dinorwig: **6.7 million tonnes** behind a **500 m** head is **9.1 GWh**, enough for **912,000 homes** for an evening\n- The two factors multiply, so halving the height **doubles** the water -- and they are not equally easy to buy, because **you can dig a bigger lake and you cannot make a hill taller**\n- So a store is put where there is a **drop** and then sized by its lake, which is why Norway has many and the Netherlands has none\n- The store is dreadful per kilogram and **unbeatable per pound**, and it lasts fifty years -- so *is it any good?* cannot be answered without saying what for. **What a store weighs only matters if something has to carry it**\n- **Still standing:** this counts only what goes **up**. The water has to come back down the same pipe and spin a turbine, and none of that is free -- so what you get out is less than what is counted here, and nothing in this lesson says how much less",
            options: [
                { id: 'done', label: "Complete Level 2 Physics", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- How Big a Lake You Need**\n\n**The takeaway.** Lifting water stores **weight x height**, and a kilogram raised 100 m holds only **980 joules** against a kilowatt-hour's **3,600,000** -- so one home's evening takes **36.7 tonnes** up that hill, which is 459 bathfuls. That is why pumped storage is a mountain with a lake on it: Dinorwig's **6.7 million tonnes** behind a **500 m** drop store **9.1 GWh** and carry **912,000 homes** through an evening. Because the two factors multiply, halving the height doubles the water -- and they are not equally easy to buy, since you can always dig a bigger lake and you can never make a hill taller, which is why these stations are sited for their **drop**. The store is the worst there is per kilogram and the best there is per pound, and it lasts fifty years: **what a store weighs only matters if something has to carry it.**\n\n**Summary Table:**\n| Idea | The Maths | What It Means |\n| --- | --- | --- |\n| the formula | weight x height | one multiplication, nothing else |\n| 1 kg up 100 m | 980 J | against 3,600,000 J in a kWh |\n| one home's evening | 36.7 tonnes | **459 baths** |\n| Dinorwig | 6.7 Mt x 500 m | **9.1 GWh**, 912,000 homes |\n| half the height | double the water | the factors multiply |\n| which factor is fixed | **the height** | site for the drop, size the lake |\n| so is it a good store? | dreadful per kg, best per pound | depends what for |\n\n**The one line to remember:** gravity is a very weak way to hold energy, so a pumped store has to be enormous -- and it can be, because a mountain is the one container nobody has to carry."
        }
    };
}
