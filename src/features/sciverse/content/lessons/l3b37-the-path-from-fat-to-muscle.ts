import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 37, biology. The synthesis lesson.
 *
 * L2B37 ended on the admission that it had said fat was the slow store and never said
 * HOW slow or WHY, and that the whole case for carrying 2 kg of glycogen and its water
 * rested on a number it did not have. This is that number, and it is structural.
 *
 * Fat tops out near 0.7 g a minute, which is 25.9 kJ/min or about 430 WATTS -- and that
 * ceiling has nothing to do with how much fat there is. It is the length of the path.
 * The fat is in a DIFFERENT ORGAN. To reach a working muscle a fatty acid must be cut
 * out of a droplet by a lipase, leave the adipocyte, cross the blood bound to albumin
 * because it will not dissolve, be carried into the muscle cell by a transporter, and
 * then be handed across the inner membrane of the mitochondrion by the carnitine shuttle, which
 * exists because the molecule cannot cross on its own. Five steps, four membranes, two
 * organs -- and each step is a protein with a maximum rate.
 *
 * Glycogen crosses NOTHING. It is a granule sitting inside the muscle cell that will burn
 * it, a few enzyme steps from pyruvate. So the rate difference is not chemistry at all:
 *
 *   THE TWO STORES HOLD THE SAME KIND OF ENERGY AND DIFFER ONLY IN THEIR ADDRESS.
 *
 * That is L3B27's rule turned round -- it put the last step of digestion where the
 * product was needed; here the body puts the FAST store where the demand is and leaves
 * the big one in another organ.
 *
 * The close, and it is a reversal: a runner who hits the wall has not run out of energy.
 * At 80 kJ/min the 8,500 kJ of glycogen is gone in 157 minutes, and at that instant 100%
 * of the 444,000 kJ of fat is untouched. What ran out is DELIVERY. So L2B37's 2 kg of
 * glycogen and water is not buying energy, it is buying POWER -- it lifts the ceiling
 * from 430 W to about 1,300 -- which is why a cyclist counting grams loads it anyway.
 *
 * Frame of reference: every rate is energy ARRIVING at the working muscle per minute, not
 * energy present in the body.
 *
 * Still standing: the 0.7 g a minute is a whole-body figure for one trained adult, and it
 * is trainable -- endurance training raises it by growing mitochondria and transporters,
 * which is most of what 'base miles' are for. And this lesson treats the ceiling as a
 * single number when it really falls as the work gets harder, because hard work diverts
 * blood away from fat tissue.
 */
export function getL3B37Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2B37 left a hole in its own argument and said so. It showed that **fat** is eight and a half times denser than **glycogen** once the water is counted, that holding the whole store as glycogen would add **92 kilograms** to a person -- and that the body keeps half a kilogram of the worse one anyway, at a cost of about two kilograms carried.\n\nIt called fat *the slow store* and never said how slow.\n\nYour dials are **How Hard You Are Working** and **How Fast Your Fat Can Be Delivered**, and the picture is the journey a fatty acid makes from the fat to the muscle.\n\nSo begin with the thing the arithmetic never mentioned. **Where in the body is the fat?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Somewhere else — in fat tissue, not in the muscle that wants it, so it has a journey to make before it can be used.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "In the muscles, with the glycogen. Both are fuel for the same work, so the body would sensibly keep them in the same place.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**They are in two different organs, and that single fact is the whole lesson.**\n\n**Glycogen** is a granule sitting **inside the muscle cell** that will burn it. It was built there and it is spent there. It crosses nothing.\n\n**Fat** is held as droplets inside **adipocytes** -- the cells of fat **tissue** -- under the skin and around the organs. A working thigh muscle does not hold its own supply of it worth speaking of.\n\nSo the two stores are not two kinds of fuel. They are the same kind of fuel at two **addresses**:\n\n| | **glycogen** | **fat** |\n| --- | --- | --- |\n| where it is | **in the muscle** | in a different **organ** |\n| what it must cross to be used | **nothing** | blood, and four **membranes** |\n| who delivers it | nobody | a chain of **transporters** |\n\nAnd a journey through a living body is never free, because every step of it is made by a **protein** -- and a protein has a maximum rate. There are only so many of them, each can work only so fast, and when they are all busy the queue does not get shorter.\n\n**The fat is not slow because of what it is. It is slow because of where it is.**",
            options: [
                { id: 'cont', label: "Walk me through the journey", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Five steps, four membranes, two organs -- and a protein standing at every one of them.**\n\nA fatty acid on its way from a fat droplet to a working muscle has to:\n\n| | **the step** | **what does it** |\n| --- | --- | --- |\n| 1 | cut the fatty acids out of the stored droplet | a **lipase** |\n| 2 | leave the adipocyte and enter the blood | a **transporter** in the **membrane** |\n| 3 | cross the blood -- and fat will not dissolve in water | carried **bound** to **albumin** |\n| 4 | enter the muscle cell | another **transporter** |\n| 5 | get into the **mitochondrion**, which it cannot do unaided | the **carnitine shuttle** |\n\nStep 5 is worth pausing on, because it exists only because of a structural refusal. The activated fatty acid **cannot cross the inner membrane of the mitochondrion at all**. So the cell attaches it to a small carrier molecule, **carnitine**, hands the pair across through a dedicated **channel**, and detaches it on the far side. A whole mechanism, built to solve the problem of one **surface** that will not let something through.\n\n**And every one of those five is a protein, which means every one has a maximum rate.** There are only so many copies of each, each can work only so fast, and when they are all busy the queue does not get shorter -- so the chain as a whole has a ceiling that has nothing to do with how much fat is waiting at the start of it.\n\nNow put the glycogen beside that. It is already inside the muscle cell. It crosses **no membrane**, waits for **no carrier**, and is a few **enzyme** steps from feeding the same mitochondria.\n\n**Zero steps against five.** That is the entire difference, and it has a number attached.",
            options: [
                { id: 'cont', label: "What is the number?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**About 0.7 grams a minute, in a trained adult. Which is 430 watts.**\n\nAt 37 kJ a gram, seven tenths of a gram a minute is **25.9 kJ a minute**, and a kilojoule a minute is about 17 watts, so the whole fat store -- all **444,000 kilojoules** of it -- can be drawn on at roughly **430 watts**.\n\nThat is a brisk walk. It is nowhere near a run.\n\n| **what you are doing** | **it costs** |\n| --- | --- |\n| sitting | about 100 W |\n| walking | about 350 W |\n| **everything fat can supply** | **430 W** |\n| jogging | about 700 W |\n| marathon pace | about 1,300 W |\n\nSo above a brisk walk the fat **cannot keep up**, and the difference has to come from somewhere else. It comes from the glycogen, which is sitting in the muscle with nothing to cross.\n\nThe arithmetic is then a subtraction and a division:\n\n**glycogen minutes = glycogen energy / (what you are spending - what fat can supply)**\n\nAt marathon pace, 80 kJ a minute against fat's 25.9, the muscle must find **54 kJ a minute** of glycogen. With 8,500 kJ of it in hand, dividing one by the other gives **157 minutes**\n\n**Two hours and thirty-seven minutes**, and then the glycogen is gone.",
            options: [
                { id: 'cont', label: "And then what happens?", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A runner at marathon pace reaches 157 minutes and the glycogen runs out.**\n\nShe is carrying **12 kilograms** of fat, holding **444,000 kilojoules** -- fifty-two times everything the glycogen ever held, and not a gram of it has been touched.\n\nRunners call this **the wall**, and describe it as having no energy left.\n\n**What has actually run out?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "Usable energy. The fat is there but the body cannot get at it once the glycogen is gone, so in practice the tank really is empty.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "Not energy at all — delivery. The fat is fully available and always was, but only at 430 W, so her ceiling drops to a walk with the whole store intact.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The fat is not inaccessible. It is arriving, at exactly the rate it was arriving an hour ago.**\n\nNothing about the fat changed at minute 157. The **lipase** is still cutting, the **albumin** is still carrying, the **carnitine shuttle** is still handing molecules across. All five steps are working at full speed, as they were all morning.\n\nWhat changed is that the top-up stopped.\n\n| | **at minute 156** | **at minute 158** |\n| --- | --- | --- |\n| from fat | 25.9 kJ/min | **25.9 kJ/min** |\n| from glycogen | 54 kJ/min | **0** |\n| total available | 80 kJ/min | **25.9 kJ/min** |\n| so her ceiling is | 1,300 W | **430 W** |\n| energy still in her body | 444,000 kJ | **444,000 kJ** |\n\nShe is standing on **four hundred and forty-four thousand kilojoules** and can draw **430 watts** of it. The wall is not an empty tank. **It is a tap.**\n\nAnd that finally explains L2B37's puzzle. The 500 g of glycogen plus its 1.5 kg of water is not storing energy worth having -- 8,500 kJ is under 2% of her total. **It is buying the difference between 430 watts and 1,300.** A cyclist loading carbohydrate the night before a race, counting every gram she will have to haul up a hill, is not buying range at all.\n\n**She is buying power**, and power is the one thing the dense store cannot sell her.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Right -- and nothing about the fat changed at minute 157.**\n\nThe **lipase** is still cutting, the **albumin** still carrying, the **carnitine shuttle** still handing molecules across the **membrane**. All five steps are working exactly as they were all morning. What stopped was the top-up.\n\n| | **at minute 156** | **at minute 158** |\n| --- | --- | --- |\n| from fat | 25.9 kJ/min | **25.9 kJ/min** |\n| from glycogen | 54 kJ/min | **0** |\n| so her ceiling is | 1,300 W | **430 W** |\n| energy still in her body | 444,000 kJ | **444,000 kJ** |\n\nShe is standing on four hundred and forty-four thousand kilojoules and can draw **430 watts** of it. **The wall is not an empty tank. It is a tap.**\n\nWhich answers L2B37's puzzle. Her 500 g of glycogen and its 1.5 kg of water hold under 2% of her energy -- so it was never bought for range. **It buys the difference between 430 watts and 1,300**, and power is the one thing the dense store cannot sell.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **the journey itself**, laid out left to right: the fat **tissue** as a cluster of droplets, the muscle as an oval at the far end, and between them the five gates a fatty acid has to pass. The glycogen is the small dark circle drawn **inside** the muscle, with nothing at all between it and the work. The bar across the foot is what the muscle is spending, split by which store it is coming from.\n\nThings worth doing:\n\n- Start at **80 kJ/min** and **0.7 g/min**: marathon pace. The fat bar fills to **25.9** and the glycogen covers the other **54**, and the readout gives **157 minutes** to the wall\n- Drop the pace to **30 kJ/min** -- a brisk walk. The fat bar nearly covers the whole demand, the glycogen contributes almost nothing, and the time to the wall runs past **thirty hours**\n- Now find the pace at which fat covers everything. At **0.7 g/min** it is anything up to **25 kJ/min**; the glycogen bar empties completely and the wall never arrives. **A walk is powered entirely by a store you cannot run on**\n- Hold the pace at 80 and raise the delivery dial to **1.2 g/min**, which is about the best a trained athlete reaches. Fat now supplies **44 kJ/min**, the glycogen deficit falls to 36, and the wall moves from 157 minutes to **239**. **An hour and a half, bought entirely by delivery**\n- Take the delivery down to **0.3 g/min** and leave the pace at 80. The wall arrives at **123 minutes** -- and the fat bar barely registers, while the body still holds every one of its 444,000 kilojoules",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Two runners want to go faster for longer, and each has a plan.**\n\nRunner A will **lose fat**, reasoning that there is far more of it than she could use and the weight is slowing her down.\n\nRunner B will spend the winter on long slow miles, which grow more **mitochondria** and more of the **transporters** that carry fatty acids into them.\n\nBoth will keep the same **500 g** of glycogen and run the same **80 kJ/min** pace.\n\n**Which plan moves the wall, and why?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "Both help about equally — A carries less so each step costs less, and B gets her fuel faster, which are two routes to the same place.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "Only B. The wall is set by the deficit between the pace and fat's delivery, and A has changed neither — she has reduced a store that was never the limit.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Runner A has made herself lighter and left the wall exactly where it was.**\n\nLook at what the wall is made of: **glycogen energy divided by the gap between the pace and what fat can deliver**. Runner A has changed the amount of fat. The amount of fat appears **nowhere** in that expression.\n\n| | **A: 12 kg of fat to 8** | **B: 0.7 g/min to 1.0** |\n| --- | --- | --- |\n| fat delivers | 25.9 kJ/min -- **unchanged** | **37 kJ/min** |\n| glycogen must find | 54 kJ/min | **43 kJ/min** |\n| wall arrives at | **157 min** | **198 min** |\n| share of her fat she used | **1.4%** | **1.7%** |\n\nShe shed a third of a store that was **never the limit** and that still has a quarter of a million kilojoules in it at the moment she stops. Her race is not longer by a second.\n\nThat is not an argument against being lighter -- carrying less does make every step cheaper, which lowers the pace's cost and helps a little. But it works on the **demand** side, and it is a small effect. **B has worked on the supply side, which is where the limit actually is.**\n\nAnd this is what endurance training is really for. *Base miles* feel like the least specific thing a runner can do. What they are doing is building **mitochondria** and the **proteins** that feed them -- building up the only part of this system that can be built up.",
            options: [
                { id: 'cont', label: "See what the three lessons add up to", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- the amount of fat appears nowhere in the expression that sets the wall.**\n\n| | **A: 12 kg of fat to 8** | **B: 0.7 g/min to 1.0** |\n| --- | --- | --- |\n| fat delivers | 25.9 kJ/min -- **unchanged** | **37 kJ/min** |\n| glycogen must find | 54 kJ/min | **43 kJ/min** |\n| wall arrives at | **157 min** | **198 min** |\n| share of her fat she used | **1.4%** | **1.7%** |\n\nRunner A shed a third of a store that was never the limit, and still has a quarter of a million kilojoules of it left at the moment she stops.\n\nThat is not an argument against being lighter -- carrying less makes every step cheaper, which lowers the **demand**, and it helps a little. But B has worked on the **supply**, which is where the limit is. And that is what endurance training really is: *base miles* look like the least specific thing a runner can do, and what they build is **mitochondria** and the **proteins** that feed them -- building up the only part of the system that can be built up.",
            options: [
                { id: 'cont', label: "See what the three lessons add up to", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**Three stores, and in all three the limit turned out to be the part that stores nothing.**\n\n| | **the store** | **what actually limits it** |\n| --- | --- | --- |\n| **L3P37** | a lake on a mountain | the **pipe and two machines** -- gravity loses nothing |\n| **L3C37** | lithium in a cell | the **cage, the can and the cathode** -- 98% of the mass |\n| **L3B37** | fat in **adipose tissue** | the **five steps** between it and the muscle |\n\nIn every one of them the stuff doing the storing is close to perfect and cannot be improved. Gravity returns exactly what it is given. Lithium is the lightest metal that exists and gives up the only electron it has. Fat is the densest fuel a body can make. **And in every one of them the thing you actually pay for is the way in and the way out.**\n\nSo the Big Idea has a sharper answer at Level 3 than it had at Level 2. Level 2 asked *how much does a store hold per kilogram* and ranked them by **who has to carry it**. Level 3 finds that **the kilogram you were weighing is mostly not the store**, and that what you can do with it is set by the parts that hold none of it.\n\n**What you found**\n\n- The two stores are the same kind of fuel at two **addresses**. **Glycogen** is a granule **inside the muscle cell** that will burn it; **fat** is in a different **organ** entirely\n- A fatty acid's journey is **five steps, four membranes, two organs**: a **lipase** cuts it out, a **transporter** releases it, **albumin** carries it through blood it will not dissolve in, another transporter takes it into the muscle, and the **carnitine shuttle** hands it across a **membrane** it cannot cross alone\n- Every one of those steps is a **protein** with a maximum rate, so the chain has a ceiling: about **0.7 g a minute**, which is **25.9 kJ/min** or **430 watts** -- a brisk walk\n- **glycogen minutes = glycogen energy / (what you spend - what fat supplies)**: at marathon pace that is 8,500 / 54 = **157 minutes**\n- **The wall is not an empty tank, it is a tap.** At minute 158 the runner still holds **444,000 kJ** of fat, every step of the delivery chain is working exactly as before, and her ceiling has fallen from 1,300 watts to **430**\n- So L2B37's two kilograms of glycogen and water, holding under 2% of her energy, were never bought for range. **They buy power** -- and power is the one thing the dense store cannot sell\n- Losing fat does not move the wall at all, because the amount of fat is **not in the expression**. Growing **mitochondria** and transporters does, which is what endurance training is for\n- **Still standing:** 0.7 g a minute is one trained adult's whole-body figure and it is **trainable**, so it is a measurement rather than a constant. And it is treated here as fixed when it really falls as the work gets harder, because hard work sends blood away from fat tissue and towards the muscle",
            options: [
                { id: 'done', label: "Complete Level 3 Biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- The Path From Fat to Muscle**\n\n**The takeaway.** L2B37 called fat the slow store and could not say why; the reason is **where it is**. **Glycogen** is a granule inside the muscle cell that will burn it and crosses nothing, while **fat** sits in a different **organ** and must be cut out by a **lipase**, released by a **transporter**, carried through blood **bound to albumin** because it will not dissolve, taken into the muscle, and finally handed across the inner **membrane** by the **carnitine shuttle** -- five steps, four membranes, and a **protein** with a maximum rate at every one. That chain tops out near **0.7 grams a minute**, which is **430 watts**: a brisk walk. Above that the glycogen pays the difference, and at marathon pace it is gone in **157 minutes**. But the runner who hits the wall is standing on **444,000 kilojoules** of untouched fat with every delivery step working perfectly -- **the wall is not an empty tank, it is a tap** -- which is why L2B37's two kilograms of glycogen and water, under 2% of her energy, were buying **power** and never range.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| why fat is slow | not asked | **it is in another organ** | an address, not a chemistry |\n| the journey | not asked | **5 steps, 4 membranes** | a protein at each one |\n| how slow | not asked | **0.7 g/min, or 430 W** | a brisk walk |\n| the glycogen's job | a second store | **the deficit above 430 W** | 157 min at race pace |\n| the wall | not asked | **444,000 kJ untouched** | a tap, not a tank |\n| so the 2 kg buys | nothing obvious | **power, not range** | which density cannot sell |\n| losing fat | would help? | **moves nothing** | it is not in the expression |\n\n**How the three lessons answer the Big Idea.** **L3P37**: a store is a round trip, so every efficiency is squared and the pipe is charged on both journeys -- 25 m of friction costs 50 m of head, and nothing is lost by the water or by gravity. **L3C37**: a 4 Ah cell holds **1.04 g** of shuttling lithium in 60 g, and the biggest piece of the other 98% is the **LiC₆** cage that stops the lithium being metal -- the active material is already perfect and every gain comes from the rest. **L3B37**: the fat is faultless and in the wrong place.\n\n**The one line to remember:** in all three stores the stuff that does the storing is already as good as it can be -- gravity loses nothing, lithium is the lightest metal there is, fat is the densest fuel a body makes -- so **what limits a store is always the part of it that is not the store.**"
        }
    };
}
