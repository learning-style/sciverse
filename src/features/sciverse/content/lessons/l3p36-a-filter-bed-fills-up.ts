import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 36, physics.
 *
 * L2P36 sized a plant from one division -- area = litres wanted / litres a square metre
 * passes -- and confessed in its own still-standing line that every figure was for a
 * CLEAN filter: 'every one of them slows down as it loads up, which is why a plant
 * backwashes, and this lesson never counts that.' This counts it.
 *
 * The mechanism is that a bed has a CAPACITY for dirt, not a lifetime. About 1,500 g of
 * solids sit in a square metre of sand before the head loss reaches the limit, and dirt
 * arrives at (water through each square metre) x (dirt in each cubic metre):
 *
 *   run hours = dirt the bed can hold / dirt arriving each hour
 *
 * And then the result that is worth the lesson. Multiply the run by the flow to get the
 * water made between backwashes and THE FLOW RATE CANCELS:
 *
 *   water per run = capacity / turbidity
 *
 * So a filter run is a property of the WATER, not of the filter. Running twice as fast
 * does not make more water per run; it reaches the same total twice as soon. The share
 * lost to backwashing, 5 m3/m2 per wash, is likewise flux-free at (backwash x turbidity
 * / capacity): 1.67% at 5 mg/L, 5% at 15, 10% at 30, and 100% at 300 mg/L, which is a
 * flood river and the reason settling exists.
 *
 * It lands exactly on L2P36's own plant: 62.5 m2 at 5 m/h and 5 mg/L runs 60 hours and
 * makes 18,750 m3, which is 2.5 days of that town's 7,500 m3 a day -- so the run length
 * and the town's demand are the same fact checked twice.
 *
 * The LIMIT is that something does depend on the flow and it is not in the gauge. Fast
 * water drives dirt deeper, so past a flux the run ends by BREAKTHROUGH -- dirt leaving
 * in the outlet -- rather than by head loss, and the pressure gauge says nothing. That
 * is why the instrument a works actually watches is a turbidity meter on the outlet,
 * which is where L3B36 picks the Big Idea up.
 *
 * Frame of reference: every quantity is PER SQUARE METRE of bed, and every volume is
 * water that has passed through, never water standing above it.
 *
 * Still standing: the capacity is treated as one number when it really depends on how
 * the dirt packs -- fine clay blinds the top millimetre and coarse floc loads the whole
 * depth, so the same 1,500 g can be reached in a tenth of the time or spread evenly.
 * And breakthrough is named here, not modelled: nothing in this lesson says at what
 * flux it starts.
 */
export function getL3P36Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P36 sized a town's filters from one division. A sand filter passes **5,000 litres through every square metre every hour**, the town of 50,000 wants **312,500 litres an hour**, so it needs **62.5 m²** of sand.\n\nEvery one of those figures was for a **clean** filter, and the lesson said so.\n\nYou already know what happens to a clean filter. Rinse muddy spinach in a sieve and the water goes through freely for a while and then sits on top. Nothing about the sieve changed.\n\nYour dials are **Water Through Each Square Metre** and **How Dirty the Water Is**, and the picture is a bed of sand cut down the middle.\n\nSo: a filter bed slows down and has to be stopped and washed. **What has run out?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Room. The dirt is still in there, filling the spaces between the grains, and there is only so much space.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "The sand. Filtering wears the grains down and closes up the gaps, so the bed has a working life and then needs replacing.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**The sand in a working filter is decades old, and it is the same sand.**\n\nA rapid gravity filter is backwashed every day or two -- water is driven **upwards** through the bed hard enough to lift the grains, the dirt washes out of the top, the grains settle back, and the filter goes straight back into service at its full rate. A plant replaces sand because it has slowly been carried away over twenty years, not because it is worn out.\n\nSo nothing is consumed and nothing wears. **What fills is the space between the grains.**\n\n| | |\n| --- | --- |\n| what the water pushes against | the gaps between grains |\n| what the dirt does | sits in those gaps |\n| what the gaps being narrower does | makes the water harder to push through |\n| what a backwash does | takes the dirt back out |\n\nThat changes the kind of quantity a filter has. It does not have a **lifetime** -- it has a **capacity**, and a capacity divided by a rate is a time. Which is the shape of the whole lesson.",
            options: [
                { id: 'cont', label: "So how much can it hold, and how fast does it fill?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**About 1,500 grams of solids in every square metre, and then it has to stop.**\n\nThe limit is not that the bed is physically full. It is that the water has to be *pushed* through the narrowing gaps, and a gravity filter only has the weight of the water above it to push with -- about **2.5 metres** of it. The pressure a bed needs is called the **head loss**, and when the head loss has eaten the 2.5 metres there is nothing left to push with. That point arrives at roughly **1,500 g/m²** of trapped solids.\n\nNow the filling rate. Two numbers decide it, and you have both on your dials:\n\n| | |\n| --- | --- |\n| how much water crosses each square metre each hour | **5 m³/m²/h** at L2P36's plant |\n| how much dirt is in each cubic metre | **5 g/m³** in settled water |\n\n**Dirt in water is measured in milligrams per litre, and 1 mg/L is exactly 1 g/m³** -- the same number, so no conversion is needed anywhere in this lesson. Water companies also watch it as **turbidity**, which is simply how cloudy the water looks to a light beam, read continuously by a meter rather than once a day in a laboratory.\n\nMultiply:\n\n**dirt arriving each hour = water through each square metre x dirt in each cubic metre**\n\n5 x 5 = **25 g/m²/h**. And then the division that is the lesson:\n\n**run hours = dirt the bed can hold / dirt arriving each hour**\n\n1,500 / 25 = **60 hours**.\n\nThat stretch has a name worth fixing now, because everything below is counted in it. A filter's **run** is the working time **between one backwash and the next** -- the hours it spends making water. It is not the washing; the wash is the short stop at the end of it, and it takes about ten minutes.\n\nSo this bed filters for two and a half days, is washed, and starts again.",
            options: [
                { id: 'cont', label: "Does that match the real plant L2P36 built?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**It matches it twice over, and the second way is a check you can do yourself.**\n\nL2P36's town has **62.5 m²** of sand running at **5 m³/m²/h**. So in one 60-hour run each square metre passes 5 x 60 = **300 m³**, and the whole bed passes\n\n62.5 x 300 = **18,750 m³**\n\nThat town drinks **7,500 m³ a day**. 18,750 / 7,500 = **2.5 days** -- which is the 60-hour run again, arrived at from the other end. The bed's run length and the town's thirst are the same fact.\n\nNow the cost of stopping. A backwash drives water up through the bed fast enough to lift the grains, and it spends about **5 m³ for every square metre**. That water was clean -- it had already been through the filter -- so it is a **loss**:\n\n| | |\n| --- | --- |\n| made in the run | 300 m³/m² |\n| spent washing | **5 m³/m²** |\n| share lost | 5 / 300 = **1.7%** |\n\nA filter gives back about fifty parts in fifty-one of what it makes. Which raises the obvious question about the other dial.",
            options: [
                { id: 'cont', label: "What happens if I run the filters faster?", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A works is losing too much water to backwashing and wants to lose less.**\n\nThe engineer proposes **slowing the filters down**. Her reasoning: run at half the speed, the bed fills at half the rate, so the run lasts twice as long -- 120 hours instead of 60. Half as many backwashes. Half the backwash water.\n\nThe dirt in the water is unchanged at **5 mg/L**. The bed still holds **1,500 g/m²**. A backwash still costs **5 m³/m²**.\n\n**Does the share of water lost to backwashing fall?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "Yes — half as many backwashes a week is half the backwash water, so the share roughly halves.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "No — the run doubles but the plant also makes half as much water per hour, so the volume between washes is identical and the share does not move.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Half as many backwashes, and half as much water. The share is exactly where it was.**\n\nFollow the slow filter through one run:\n\n| | **5 m³/m²/h** | **2.5 m³/m²/h** |\n| --- | --- | --- |\n| dirt arriving | 25 g/m²/h | **12.5 g/m²/h** |\n| run length | 60 h | **120 h** |\n| water made in the run | 5 x 60 = **300 m³/m²** | 2.5 x 120 = **300 m³/m²** |\n| backwash | 5 m³/m² | 5 m³/m² |\n| share lost | **1.7%** | **1.7%** |\n\nThe run doubled and the water made in it did not move a litre. That is not a coincidence, and it is worth seeing why in symbols, because the cancelling is the whole result:\n\n**water per run = flow x run = flow x (capacity / (flow x dirt))**\n\nThe flow appears on the top and on the bottom, so it **cancels**, and what is left has no flow in it at all:\n\n**water per run = capacity / dirt in the water**\n\n1,500 / 5 = **300 m³/m²**, whatever speed you choose.",
            options: [
                { id: 'cont', label: "So what does the speed change?", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Exactly, and the cancelling is worth writing down because it is the whole result.**\n\n**water per run = flow x run = flow x (capacity / (flow x dirt))**\n\nThe flow is on the top and on the bottom, so it goes, and what is left has no flow in it:\n\n**water per run = capacity / dirt in the water**\n\n1,500 / 5 = **300 m³/m²** at any speed at all. Slowing down stretches the run and shrinks the hourly output by the same factor, and the product -- the only thing a backwash is charged against -- never moves.\n\n| | **5 m³/m²/h** | **2.5 m³/m²/h** |\n| --- | --- | --- |\n| run length | 60 h | **120 h** |\n| water made in the run | **300 m³/m²** | **300 m³/m²** |\n| share lost to washing | **1.7%** | **1.7%** |\n\nSo **a filter run is a property of the water rather than of the filter.** The sand sets the capacity, the water sets everything else, and the operator's speed dial sets only how soon the same total arrives.",
            options: [
                { id: 'cont', label: "Then what does the speed change?", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **a bed of sand cut down the middle** at the end of a **run** -- the working stretch between one wash and the next -- so it is holding all the dirt it can. The arrows above are the water arriving, and the dark band is the dirt -- the faster the water, the **deeper** that band is driven into the sand. To the right stands **a column of the water that run made**, with the backwash's 5 m³ marked off at its foot.\n\n**Both lines of arithmetic can be read straight off it.** The two numbers being multiplied are labelled where they belong -- the water's speed on the arrows, the dirt in it on the standing water above the sand -- so `5 x 5 = 25 g/m²/h` is the two of them meeting. And the **1,500** on the dark band is what the second line divides.\n\nThings worth doing:\n\n- Start at **5 m³/m²/h** and **5 mg/L**: a **60 hour** run and a **300 m³/m²** column. Now drag the speed dial the whole way to **20** and watch. The run collapses to **15 hours** -- and **the column does not move at all.** Four times the hurry, the same water\n- Now leave the speed alone and drag the **dirt** dial from 5 to **20 mg/L**. The column falls to a quarter of its height, **75 m³/m²**, and the backwash slice at its foot goes from a sliver to a visible block\n- Put the dirt at **30 mg/L**: the column is **50 m³/m²** and the backwash is **10%** of it. One litre in ten of what this plant makes is being spent washing its own sand\n- Go back to **5 mg/L** and compare the two backwash slices side by side. **Nothing you can do with the speed dial changes that slice.** It is set entirely by the dirt dial\n- Find the shortest run the dials can reach: **20 m³/m²/h** against **30 mg/L** gives **2.5 hours**. A plant stopping every two and a half hours is a plant that is nearly always washing",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Two works, identical in every way except their river.**\n\nBoth have **1,500 g/m²** beds, both spend **5 m³/m²** on a backwash, and both run at **5 m³/m²/h**.\n\n| | **works A** | **works B** |\n| --- | --- | --- |\n| dirt reaching the filters | **5 mg/L** | **15 mg/L** |\n\nWorks B's manager wants to cut the backwash losses and has the budget for exactly one thing: **a settling tank upstream that would drop B's 15 mg/L to 5**, or **a third filter bed, raising the area by half and letting each bed run slower**.\n\n**Which buys the lower backwash share, and by how much?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "The extra bed. More area means slower filters, longer runs and fewer washes, which is the direct way to cut washing.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "The settling tank. It takes B from 5% to 1.7%; the extra bed changes the share by nothing at all, because the share has no flow rate in it.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**The extra bed buys longer runs and not one litre of backwash water.**\n\nWrite the share out. In one run a square metre makes `capacity / dirt` and spends `backwash`, so\n\n**share lost = backwash x dirt in the water / capacity**\n\nThere is no flow rate anywhere in it. Three beds instead of two slows each one to **3.33 m³/m²/h**, stretches each run from 20 hours to **30**, and leaves the share at **5%** exactly.\n\n| | **B now** | **B with a third bed** | **B with settling** |\n| --- | --- | --- | --- |\n| dirt arriving | 15 mg/L | 15 mg/L | **5 mg/L** |\n| speed | 5 m³/m²/h | 3.33 | 5 |\n| run | 20 h | **30 h** | **60 h** |\n| water per run | 100 m³/m² | **100 m³/m²** | **300 m³/m²** |\n| share lost | **5%** | **5%** | **1.7%** |\n\nThe settling tank cuts the loss to a third. And notice what the middle column is telling you: the run got half as long again and the **water made in it did not change**, which is the cancelling you have already seen, now deciding a purchase.\n\n**A filter's efficiency is settled before the water reaches it.** The only dial that moves it is on the other side of the plant -- which is the same shape as L3C34's valley, where every farm's ceiling was set upstream and no arrangement of farms could beat it.",
            options: [
                { id: 'cont', label: "So what does running fast cost, if not backwash water?", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the symbols say why in one line.**\n\n**share lost = backwash x dirt in the water / capacity**\n\nNo flow rate anywhere in it. The third bed slows each filter to **3.33 m³/m²/h** and stretches the run from 20 hours to **30** -- and leaves the share at **5%** exactly.\n\n| | **B now** | **B with a third bed** | **B with settling** |\n| --- | --- | --- | --- |\n| dirt arriving | 15 mg/L | 15 mg/L | **5 mg/L** |\n| run | 20 h | **30 h** | **60 h** |\n| water per run | 100 m³/m² | **100 m³/m²** | **300 m³/m²** |\n| share lost | **5%** | **5%** | **1.7%** |\n\n**A filter's efficiency is settled before the water reaches it**, which is the same shape as L3C34's valley -- every farm's ceiling set upstream, and no arrangement of farms able to beat it.\n\nThat also answers L2P36's question from a new direction. It said the sand filter exists to keep the micro-filter from blinding. True -- and now countable, because the sand filter is what sets the dirt figure in the micro-filter's own run equation.",
            options: [
                { id: 'cont', label: "So what does running fast cost, if not backwash water?", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**It costs something, and the cost is invisible on the gauge the operator is watching.**\n\nEverything above assumed the run ends when the **head loss** reaches 2.5 m -- the bed is full, the water will not go through, so you stop and wash. That is one way for a run to end. There is a second.\n\nPush water through faster and the dirt is driven **deeper** before it is caught. Past some speed it reaches the bottom of the bed and starts leaving in the outlet. That is **breakthrough**, and the run has to end there whatever the pressure gauge says -- because the plant is now sending out exactly what the filter is for.\n\n| | **head loss** | **breakthrough** |\n| --- | --- | --- |\n| what has happened | the bed is full | dirt is coming out of the bottom |\n| what it costs | a wash | **dirty water already delivered** |\n| what announces it | the gauge, slowly | **nothing on the gauge** |\n\nSo the speed dial does not trade water against water. **It trades a run that ends safely against a run that ends quietly**, and the only way to tell which kind you are having is to measure the water *leaving* the filter rather than the pressure across it. That is why a modern works has a **turbidity meter** on every filter outlet reading every few seconds, and why that reading -- a cloudiness, which counts no germs whatever -- is the number the plant watches hardest.\n\n**What you found**\n\n- A filter bed has a **capacity**, about **1,500 g/m²**, not a lifetime -- it is the **head loss** reaching the 2.5 m of water above it that stops the run, and a **backwash** empties the gaps and restores it completely\n- **run hours = dirt the bed can hold / dirt arriving each hour**, and dirt arrives at speed x dirt in the water: 1,500 / (5 x 5) = **60 hours** on L2P36's own plant\n- That bed makes **18,750 m³** in a run, which is **2.5 days** of its town's 7,500 m³ a day -- the run length and the town's thirst checked against each other\n- Multiply the run by the speed and **the speed cancels**: **water per run = capacity / dirt in the water**, so **300 m³/m²** at any speed at all\n- **share lost to washing = backwash x dirt / capacity**, also with no speed in it: **1.7%** at 5 mg/L, **5%** at 15, **10%** at 30, and **everything** at 300 mg/L, which is a river in flood\n- So **a filter run is a property of the water, not of the filter**, and the only purchase that improves it is upstream -- the same ceiling-set-upstream shape as L3C34's valley\n- What speed *does* change is **how a run ends**. Fast water drives dirt deep enough to leave in the outlet, which is **breakthrough**, and the head-loss gauge cannot see it\n- **Still standing:** the capacity is one number here, when how the dirt packs decides it -- fine clay blinds the top millimetre and reaches 1,500 g/m² of head loss having used almost none of the bed. And breakthrough is named rather than modelled: nothing here says at what speed it begins",
            options: [
                { id: 'done', label: "Complete Level 3 Physics", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- A Filter Bed Fills Up**\n\n**The takeaway.** A filter bed does not wear out, it **fills up**: about **1,500 g/m²** of dirt in the gaps and the **head loss** has eaten the 2.5 m of water pushing from above, so the run ends and a **backwash** restores it. The run is a capacity divided by a rate -- **1,500 / (5 x 5) = 60 hours** on L2P36's own plant -- but multiply that run by the flow and **the flow cancels**, leaving **water per run = capacity / dirt in the water**, a flat **300 m³/m²** at every speed. So the share lost to washing, **1.7%** here and **10%** at 30 mg/L, is set entirely by what arrives and not at all by how the plant is run. And the thing speed really changes is how the run **ends**: driven hard enough, dirt reaches the bottom and leaves in the outlet, which the head-loss gauge cannot see at all.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| the filter's rate | 5,000 L/m²/h | **a clean-bed figure** | it falls all run |\n| what runs out | not asked | **1,500 g/m²** of room | a capacity, not a life |\n| the run | not asked | capacity / arriving rate | **60 hours** |\n| running faster | more water | the same water, sooner | **the flow cancels** |\n| washing costs | not asked | backwash x dirt / capacity | **1.7%**, no flow in it |\n| so improve it by | a bigger filter | **cleaner water arriving** | the purchase is upstream |\n| the real risk | not asked | **breakthrough** | the gauge says nothing |\n\n**The one line to remember:** a filter run is measured in cubic metres rather than hours, and that number -- capacity divided by how dirty the water is -- has nothing in it the operator can touch, so **the only way to make a filter last longer is to hand it cleaner water.**"
        }
    };
}
