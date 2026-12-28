import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 36, physics.
 *
 * P36 listed a water plant's four filters, each finer than the last, and then asked a
 * question it never answered: "Why not just use the finest filter for everything?" This
 * lesson answers it with one division.
 *
 *   filter area = litres wanted each hour / litres one square metre passes each hour
 *
 * A finer filter does not merely cost more. It passes LESS WATER through every square
 * metre, so a town needs more of it -- and the figures are not close. A town of 50,000
 * drinking 150 litres a day each needs 312,500 litres an hour, which is 62.5 m2 of sand
 * filter, 3,125 m2 of micro-filter, or 15,625 m2 of reverse osmosis: 250 TIMES the sand
 * filter's area for the finest stage.
 *
 * The checkpoint is the real finding, and it reframes the whole plant. If the
 * micro-filter catches everything the sand filter catches, why have the sand filter?
 * Because grit would blind the micro-filter in hours. Each stage is sized by what it
 * hands the next one, which is the Big Idea's spine: nothing in a water plant is trying
 * to make the water safe on its own.
 *
 * One town is carried from the first node to the last.
 *
 * Still standing: the litres per square metre are quoted, not worked out -- what decides
 * them is the pressure pushing the water and the resistance of the holes, which is
 * L3P11's subject. And the figures are for CLEAN filters: every one of them slows down
 * as it loads up, which is why a plant backwashes, and this lesson never counts that.
 */
export function getL2P36Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "P36 lined up a water plant's filters, each finer than the last -- **screens**, a **sand filter**, a **micro-filter**, and **reverse osmosis** at 0.0001 micrometres, fine enough to stop dissolved salt.\n\nThen it asked the obvious question and moved on. **Why not just use the finest filter for everything?**\n\nThis lesson answers it, and the answer is a number.\n\nYour dials are **People Served** and **Which Filter**, and we will follow one town the whole way: **50,000 people**, each using about **150 litres a day**.\n\n**What do you think a finer filter costs you?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Water. Smaller holes let less through each second, so you need far more filter to supply the same town.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Money, mostly. A fine filter is expensive to buy, but once it is installed it does the same job as a cheap one, only better.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**It costs water, and that is a harder problem than money.**\n\nSqueeze a jug of water through a kitchen sieve and it is gone in a second. Pour the same jug into a coffee filter and you wait a minute. Same jug, same push, much smaller holes.\n\nNow notice what a water plant cannot do about that. **It cannot run for longer.** A town drinks all day, every day, and the plant has to keep up **every hour** -- there is no overnight catching-up, because the taps are already open.\n\nSo if each square metre passes less water, the only thing left to change is **how many square metres there are**.\n\n| | **what it fixes** |\n| --- | --- |\n| run the filter longer | nothing -- the plant already runs all day |\n| push harder | a little, and it costs pumping |\n| **build more filter** | **this is the one that works** |\n\nThat is why the answer to *why not use the finest filter for everything* is measured in square metres rather than in pounds.",
            options: [
                { id: 'cont', label: "So how many square metres?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**A filter is rated by how much water one square metre of it passes in an hour.**\n\nThat is the number a plant buys, and it falls steeply as the holes get smaller:\n\n| **stage** | **hole size** | **litres through 1 m² in an hour** |\n| --- | --- | --- |\n| screens | 1 mm | **20,000** |\n| sand filter | 20 micrometres | **5,000** |\n| micro-filter | 0.1 micrometres | **100** |\n| reverse osmosis | 0.0001 micrometres | **20** |\n\nFrom the sand filter to the micro-filter the holes get **200 times** smaller and the water passing drops **50 times**.\n\nA plant cannot run for longer to make up for it -- the town drinks all day -- so **the only thing left to change is how many square metres there are**. Which makes the sum a division, with both sides in litres an hour:\n\n**filter area = litres wanted each hour / litres one square metre passes each hour**\n\nThe condition on it is worth saying now, because it is the thing plants spend their lives fighting: **those figures are for a clean filter.** Every one of them slows down as it loads up with what it has caught.",
            options: [
                { id: 'work', label: "Put the town through it.", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**50,000 people, 150 litres each a day.**\n\nFirst, what the plant must deliver:\n\n50,000 x 150 = **7,500,000 litres a day**\n\n7,500,000 / 24 = **312,500 litres an hour**\n\nNow divide that by what each stage passes through a square metre:\n\n| **stage** | **working** | **area needed** |\n| --- | --- | --- |\n| sand filter | 312,500 / 5,000 | **62.5 m²** |\n| micro-filter | 312,500 / 100 | **3,125 m²** |\n| reverse osmosis | 312,500 / 20 | **15,625 m²** |\n\nThe sand filter is a square about **8 metres** on a side -- it would fit in a classroom. Reverse osmosis is a square **125 metres** on a side, which is **sixty tennis courts**.\n\n**250 times the area, for the same town, on the same day.**\n\nThat is the answer P36 owed you. A finer filter is not a better version of the same thing. It is a different size of building, a different pump and a different bill -- and all of it before anyone has asked whether the town needs salt removed at all.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A village of 5,000 people, the same 150 litres each a day, and a micro-filter.**\n\n**How many square metres of micro-filter does it need?**",
            options: [
                { id: 'right', label: "312.5 m². The village needs 31,250 litres an hour, and 31,250 / 100 = 312.5.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'tenth', label: "3,125 m², the same as the town — the filter has to be fine enough whatever the village's size.", nextNodeId: 'math_wrong' },
                { id: 'big', label: "About 7,500 m², because a smaller plant is less efficient and needs proportionally more filter.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**312.5 m², and the first wrong answer is the one worth pulling apart.**\n\n5,000 x 150 = 750,000 litres a day, and 750,000 / 24 = **31,250 litres an hour**. Divide by the micro-filter's 100: **312.5 m²**.\n\n*The same as the town* confuses two different things the filter has to be. **Fine enough** is about the holes, and the village needs exactly the same hole size as the town -- a bacterium is no smaller in a village. **Big enough** is about the area, and that scales straight with the number of people.\n\n| | **set by** | **village against town** |\n| --- | --- | --- |\n| hole size | the germ | **identical** |\n| area | the people | **a tenth** |\n\nThe second answer imagines a penalty for being small. There is none in this sum: ten times fewer people, ten times less water, ten times less filter. A small plant is harder to **afford** and harder to **staff**, which is a real problem and a different one.\n\n**Hole size is a property of what you are trying to stop. Area is a property of how many people are drinking.**",
            options: [
                { id: 'retry', label: "Fine enough and big enough are two different questions.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is one filter bed **seen from above**, drawn to scale on the ground, with a **tennis court** in the corner so the size means something. The square grows and shrinks as you move either dial.\n\nThings worth doing:\n\n- Start at **50,000 people** and the **sand filter**: a square about **8 metres** on a side, smaller than the tennis court beside it\n- Hold the town where it is and step the filter dial to the **micro-filter**. The square jumps to **56 metres** a side -- the holes went 200 times smaller and the bed went **50 times** bigger\n- Step once more, to **reverse osmosis**: **125 metres** a side, about **sixty tennis courts**, for exactly the same town\n- Now go back to the sand filter and run the town up to **200,000 people**. The bed reaches 250 m², which is still about **one tennis court**. **A coarse filter barely notices a city**\n- Then put the dials at opposite corners: **5,000 people on reverse osmosis** needs **1,562.5 m²**, more than **six times** the bed a city of 200,000 needs on sand. Which filter you choose matters more than how many people you serve",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Here is the question that turns this lesson into a plant.**\n\nThe micro-filter's holes are 0.1 micrometres. The sand filter's are 20. So **everything the sand filter stops, the micro-filter would stop too** -- grit, cloudiness, the lot.\n\nThe micro-filter is already built and already paid for. It sits downstream of the sand filter doing the fine work.\n\n**So why keep the sand filter at all?**",
            options: [
                { id: 'protect', label: "Because the grit would clog the micro-filter. The sand filter's job is not to make the water clean — it is to keep the expensive stage working.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'cheap', label: "Because sand is cheaper, so it is worth doing some of the work in the cheap stage even though the fine stage could do all of it.", nextNodeId: 'checkpoint_wrong' },
                { id: 'legal', label: "Because the rules require a certain number of treatment steps, whatever each one actually removes.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Send river water straight at a micro-filter and it stops within hours.**\n\nNot because it fails -- because it **works**. Every speck of grit it catches sits on the surface and covers up holes, and a filter with covered holes passes less water. The figure that the whole of this lesson rests on, 100 litres through a square metre in an hour, is for a **clean** membrane. Load it with the grit from a river and it falls towards nothing.\n\nSo the sand filter is not there to clean the water. **It is there to keep the micro-filter clean**, by taking the heavy work first.\n\n| **stage** | **what people think it is for** | **what it is really for** |\n| --- | --- | --- |\n| screens | catching sticks | keeping sticks out of the sand filter |\n| sand filter | clearing cloudiness | keeping grit off the micro-filter |\n| micro-filter | catching bacteria | handing clean water to the chlorine |\n\n*Sand is cheaper* is true and is not the reason. If cheapness were the point, you would run the sand filter until the water was clean enough and stop. The sand filter runs **even when the micro-filter could do its job**, because the micro-filter cannot do that job for long.\n\n**Each stage is sized by what it hands the next one.** That is the sentence the rest of this Big Idea is built on.",
            options: [
                { id: 'retry', label: "The sand filter protects the micro-filter.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and it changes what a treatment plant is.**\n\nThe 100 litres a square metre an hour is a **clean-membrane** figure. Load the membrane with river grit and it falls away, so a micro-filter fed straight from a river stops within hours -- not because it has failed, but because it has worked.\n\nSo every stage in the line has two jobs, and the second one is the one nobody names:\n\n| **stage** | **what it removes** | **what it protects** |\n| --- | --- | --- |\n| screens | sticks and leaves | the sand filter |\n| sand filter | grit and cloudiness | the micro-filter |\n| micro-filter | bacteria | the chlorine, which C36 adds next |\n\nRead the right-hand column on its own and the plant stops looking like a list of cleaning steps. **Nothing in it is trying to make the water safe by itself.** Each stage is sized by what it hands the next one -- which is why *why not use the finest filter for everything* was the wrong question all along.\n\nThe finest filter on its own would need **sixty tennis courts** of membrane and would still block in an afternoon.",
            options: [
                { id: 'disc', label: "Each stage protects the next!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You answered the question P36 asked and left hanging.**\n\n- A filter is rated by **how many litres one square metre passes in an hour**, and that falls steeply as the holes shrink: **5,000** for sand, **100** for the micro-filter, **20** for reverse osmosis\n- A plant cannot run longer to make up for it -- the town drinks all day -- so the only thing left to change is **how many square metres there are**\n- **filter area = litres wanted each hour / litres one square metre passes each hour**\n- 50,000 people x 150 litres is **312,500 litres an hour**: **62.5 m²** of sand, **3,125** of micro-filter, **15,625** of reverse osmosis. **250 times the area** for the finest stage -- a classroom against sixty tennis courts\n- **Hole size and area answer different questions.** Hole size is set by the germ, so a village needs exactly the town's; area is set by the people, so the village needs a tenth\n- And the sand filter is kept even though the micro-filter could do its job, because **the 100 litres is a clean-membrane figure** and river grit would blind it in hours\n- So every stage has a second job nobody names: **each one is sized by what it hands the next**\n- **Still standing:** the litres per square metre are **quoted here, not worked out** -- what sets them is the pressure pushing the water against the resistance of the holes, which is L3P11's subject. And every figure is for a **clean** filter; they all fall as the filter loads, which is what a plant spends its day fighting, and none of it is counted here.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 36, Level 2 physics", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- How Much Filter a Town Needs**\n\n**The takeaway.** A filter is bought by **how many litres one square metre passes in an hour**, and that collapses as the holes shrink -- 5,000 for sand, 100 for a micro-filter, 20 for reverse osmosis. Since a town drinks all day and the plant cannot run for longer, the only thing left to change is the **area**: `litres wanted each hour / litres one square metre passes`, so 50,000 people need **62.5 m²** of sand filter or **15,625 m²** of reverse osmosis -- **250 times** as much for the same water. And the sand filter is kept even though the finer one could do its job, because that 100 litres is a **clean-membrane** figure and river grit would blind it in hours. **Each stage is sized by what it hands the next one**, which is why *use the finest filter for everything* was never an option.\n\n**Summary Table:**\n| Idea | The Maths | What It Means |\n| --- | --- | --- |\n| what a filter is sold by | litres per m² per hour | 5,000 sand, 100 micro, 20 osmosis |\n| the plant's demand | 50,000 x 150 / 24 | **312,500 litres an hour** |\n| so the area is | demand / what 1 m² passes | 62.5, 3,125, **15,625 m²** |\n| the finest stage costs | 15,625 / 62.5 | **250 times** the area |\n| hole size against area | one is the germ, one is the people | a village needs the same holes, a tenth of the area |\n| why keep the sand filter | the 100 litres is for a clean filter | grit would blind the micro-filter in hours |\n\n**The one line to remember:** a finer filter is not a better version of the same thing -- it passes less water through every square metre, so the real question a plant asks is never *how fine* but **how much of it do we have to build**.\n\n**Next in Level 2:** C36, and the chlorine the water eats before it kills anything."
        }
    };
}
