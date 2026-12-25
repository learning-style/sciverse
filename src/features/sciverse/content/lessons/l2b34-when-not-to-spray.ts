import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) companion to B34 "The Farm Team". Biology closes the Big Idea.
 *
 * B34 said broad sprays backfire, because pests breed faster than predators and recover
 * first. True, and useless on the morning a farmer finds aphids in the crop, because it
 * does not say what to do. This lesson gives the number that does:
 *
 *   spray threshold = cost of spraying / (yield lost per pest x price of the crop)
 *
 * Worked on cereal aphids: GBP 25/ha to spray, 30 kg/ha of grain lost per aphid per ear,
 * grain at GBP 200/t. Each aphid per ear costs GBP 6, so the break-even is 25 / 6 = 4.2
 * aphids per ear -- and the published threshold farmers actually use is about 5. The
 * arithmetic lands on the measured figure without being shown it, which is what makes
 * the derivation worth doing.
 *
 * Below the threshold, spraying loses money AND removes the ladybirds, and B34's claim
 * is then quantified: an aphid generation takes about a week and a ladybird takes about
 * a month, so after a spray the pest rebuilds roughly four times faster than its
 * predator. That is why the next outbreak is worse.
 *
 * Big Idea 15 owns predator-prey cycles, so they appear here only as the reason a spray
 * backfires, not as a topic. The damage mechanism is cited to L2B24: an aphid pushes a
 * stylet into the phloem and drinks the sap on its way to the grain.
 *
 * Closes the Big Idea: all three lessons have a number that says where to stop, each of
 * them a division, and in all three the instinct -- more water, less waste, fewer pests
 * -- is wrong on the far side of it.
 *
 * Still standing: the threshold assumes the pest is not still multiplying while the
 * farmer decides, so in practice an action threshold is set below it; and the damage per
 * aphid is an average over a season, when the same aphid at flowering costs far more
 * than it does later.
 */
export function getL2B34Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "B34 told you that broad sprays backfire: they kill the **ladybirds** along with the **aphids**, and the pests breed faster, so they come back first and worse.\n\nThat is true and it is not advice. A farmer walking a wheat field in June, finding aphids on the **ears**, has to decide **today** whether to spray. *Sprays backfire* does not answer that, and neither does *never spray*, because sometimes the crop really is being eaten.\n\nYour dials are **Aphids on Each Ear** and **What the Grain Sells For**.\n\nHere is the situation. There are about **2 aphids on an average ear**. Spraying costs **GBP 25 per hectare** -- chemical plus the tractor. The wheat will sell for **GBP 200 a tonne**.\n\n**Spray, or not?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Not yet. Work out what two aphids an ear actually cost first — if it is less than the GBP 25, spraying makes the loss bigger rather than smaller.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Spray now, while there are only two. Pests multiply, so killing them early is always cheaper than killing them later.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Kill them while they are few is the most expensive advice in farming, and the reason is that it never asks what they are costing.**\n\nTwo questions have to be answered before a sprayer is filled, and most of the cost of getting this wrong comes from skipping the first:\n\n1. What is the **damage** worth, in money, right now?\n2. What does the **spray** cost, in money?\n\nIf the first is smaller than the second you have just paid GBP 25 to prevent GBP 12 of damage. **You are now GBP 13 worse off than if you had gone home**, and the field looks exactly the same as the field you would have had anyway.\n\nAnd that is only the bill you can see. The second one arrives later: you have also killed the **ladybirds** that were eating those aphids for nothing. We will put a number on that too.\n\nSo the honest position is that spraying is neither good nor bad. **It is a purchase**, and like any purchase it is worth making when what you get back is worth more than what you paid. The whole of this lesson is working out where that line is.",
            options: [
                { id: 'cont', label: "So how do I work out what an aphid costs?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Three numbers, and the first one needs a little biology.**\n\nAn aphid is not chewing the leaf. It pushes a needle-thin mouthpart called a **stylet** into the plant and finds the **phloem** -- the tube L2B24 followed, carrying sugar from the leaves to wherever the plant is building something. In June, that is the **grain**.\n\nSo an aphid is not damaging the wheat. **It is drinking the harvest**, directly out of the pipe. That is why the damage is so close to proportional: twice as many aphids drink about twice as much.\n\nMeasured across many trials, one aphid sitting on an ear through the weeks when the grain is filling costs about:\n\n**30 kg of grain per hectare**\n\nNow turn the three numbers into money, all of them per hectare:\n\n| | | |\n| --- | --- | --- |\n| what one aphid per ear costs | 30 kg = **0.030 t** | |\n| what a tonne sells for | **GBP 200** | |\n| **so one aphid per ear costs** | 0.030 x 200 = **GBP 6** | |\n| what spraying costs | **GBP 25** | |\n\nAnd the decision falls out. Spraying is worth it when the damage it prevents is worth more than the spray:\n\n**damage = aphids per ear x GBP 6**\n\nSet that equal to the GBP 25 and solve for the aphids. That break-even point is called the **spray threshold**:\n\n**threshold = cost of spraying / what one pest costs**\n**= 25 / 6 = 4.2 aphids per ear**\n\nAt **2 aphids** the damage is 2 x 6 = **GBP 12** against a GBP 25 spray. Do not spray. At **10 aphids** it is **GBP 60** against GBP 25. Spray.\n\nAnd here is why this is worth deriving rather than looking up: **the threshold cereal farmers actually use is about 5 aphids per ear.** That figure came from years of field trials. The arithmetic above never saw it, and landed on it.",
            options: [
                { id: 'work', label: "Show me the whole range.", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**The same three numbers, run across every infestation a farmer might find.**\n\n| **aphids per ear** | **damage** | **spray** | **worth spraying?** | **gain or loss** |\n| --- | --- | --- | --- | --- |\n| 1 | GBP 6 | GBP 25 | **no** | -GBP 19 |\n| 2 | GBP 12 | GBP 25 | **no** | -GBP 13 |\n| 4 | GBP 24 | GBP 25 | **no**, only just | -GBP 1 |\n| **4.2** | **GBP 25** | GBP 25 | **the threshold** | **0** |\n| 5 | GBP 30 | GBP 25 | **yes** | +GBP 5 |\n| 10 | GBP 60 | GBP 25 | **yes** | +GBP 35 |\n| 20 | GBP 120 | GBP 25 | **yes** | +GBP 95 |\n\nTwo things in that table are worth more than the numbers.\n\n**The threshold is not where the damage starts.** At one aphid per ear there is real damage -- GBP 6 of it, and the farmer is genuinely losing grain. Spraying still makes things worse. **A cost you can see is not automatically a cost worth preventing.**\n\n**Above the threshold the gain climbs steeply.** At 20 aphids the spray returns almost four times what it costs. So the right answer is not *spray less*; it is *spray at the right time*, and the right time is a number rather than a feeling.\n\nNow change one of the three and watch the threshold move. Suppose the wheat price falls to **GBP 100 a tonne**:\n\nOne aphid now costs 0.030 x 100 = **GBP 3**, so the threshold is 25 / 3 = **8.3 aphids per ear**.\n\n**Cheap grain means you tolerate more pests**, because the crop you are protecting is worth less while the spray costs the same. Nothing about the aphids changed at all.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Your turn.** A bad harvest somewhere else pushes the wheat price up to **GBP 400 a tonne**. The spray still costs **GBP 25** and an aphid still costs **30 kg per hectare**.\n\n**What is the new threshold?**",
            options: [
                { id: 'right', label: "About 2.1 aphids per ear. Each aphid now costs 0.030 × 400 = GBP 12, so 25 ÷ 12 = 2.1 — the threshold halves when the price doubles.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'up', label: "About 8.3 aphids per ear. The crop is worth more, so it can afford to carry more pests before spraying is justified.", nextNodeId: 'math_wrong' },
                { id: 'same', label: "Still 4.2. The price of grain is not in the threshold calculation — only the aphids and the spray are.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**2.1, and the direction is the part worth getting right.**\n\nAt GBP 400 a tonne, one aphid per ear costs 0.030 x 400 = **GBP 12**. The threshold is 25 / 12 = **2.1 aphids per ear**.\n\n**Answering 8.3** has the direction backwards, and it is a natural mistake because *the crop is worth more* sounds like *there is more to spare*. There is not. The grain an aphid drinks is now worth twice as much, so **the damage doubled while the spray bill stayed at GBP 25** -- which means spraying pays off at half the infestation it used to.\n\nIt is worth having the rule in words rather than as an answer: **the threshold moves the opposite way to the crop's value.** Expensive grain, spray sooner. Cheap grain, leave it alone for longer.\n\n**Answering 4.2** treats the price as decoration. Look at where it sits in the sum: the threshold is the spray cost divided by what **one pest costs**, and what a pest costs is kilograms **times price**. The price is in there, in the denominator, which is why doubling it halves the answer.\n\nSame aphids, same field, same chemical, and the right decision reverses -- because a threshold is an **economic** quantity wearing a biological one's clothes.",
            options: [
                { id: 'retry', label: "Price up, threshold down.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture draws a wheat **ear** with its aphids on it and a **ladybird** on the stem, and two money bars underneath: what the aphids are costing and what the spray would cost. Whichever bar is taller is the right decision.\n\nThings worth doing:\n\n- Start at **2 aphids** and **GBP 200** a tonne. The damage bar is clearly shorter than the spray bar. **Spraying here makes the loss bigger**, which is not what the field looks like it is telling you\n- Walk **Aphids on Each Ear** up slowly and watch for the crossing. It happens between **4 and 5**, and the lab names the exact point: **4.2**\n- Now run **What the Grain Sells For** instead and leave the aphids at 4. The bars cross again -- at a high enough price, four aphids are worth spraying and at a low enough price they are not. **The same field gives two different right answers**\n- Hunt for the price at which the threshold is **5**, the figure in the farming handbooks. The dial gets to **GBP 175**, where it reads **4.8** -- close enough to show that the published number was fitted at a particular grain price and quietly carries it\n- Push the aphids to **20**. The damage bar runs away from the spray bar, and the lesson is that this decision is only ever close **near the threshold** -- which is exactly where most real fields are, and why it is worth counting rather than guessing\n- And watch the ladybird. It stays while you do not spray and goes when you do, which is the cost that never appears in either bar",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Checkpoint.** A farmer sprays at **2 aphids per ear** -- below the threshold -- because it feels safer to deal with the problem early.\n\nThe spray kills nearly every aphid. It also kills nearly every **ladybird**.\n\nAn aphid can be producing young about **a week** after it is born. A ladybird takes about **a month** to get from egg to adult.\n\n**What happens over the rest of the summer?**",
            options: [
                { id: 'right', label: "The aphids come back about four times faster than the ladybirds, so the field is left with pests and no predators — and the next outbreak grows unchecked past the threshold.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'wrong', label: "Both come back together at the same rate, so the field returns to the balance it had before, just with fewer of each.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**They come back at their own speeds, and those are not the same speed.**\n\nThis is B34's claim, and the two life cycles are all it needs:\n\n| | **time to the next generation** | **in a month** |\n| --- | --- | --- |\n| aphid | about **1 week** | about **4** generations |\n| ladybird | about **1 month** | **1** generation |\n\nA few survivors of each are left after the spray. A month later the aphids have been through four rounds of multiplying and the ladybirds have been through one.\n\nAnd the ladybird was doing real work. A single ladybird **larva** eats roughly **400 aphids** before it pupates -- it is a specialist, and it is free. Remove it in June and nothing is eating aphids in July.\n\nSo the farmer has bought three things for GBP 25:\n\n1. **Minus GBP 13** on the day, because the damage was only worth GBP 12\n2. **A field with no predators in it**\n3. **A second outbreak later in the summer**, this time with no brake -- and that one really will pass the threshold, so it really will need spraying\n\nThat is what B34 meant by sprays backfiring, and now it is arithmetic rather than a warning. **The spray that was not needed is what creates the spray that is.**\n\nThe practice built around this is called **integrated pest management**: count the pest, compare it with the threshold, protect the predators, and spray only when the number says so. It is not a gentler way of farming. It is a more arithmetical one.",
            options: [
                { id: 'retry', label: "Four generations against one.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and B34's warning is now a sum.**\n\n| | **time to the next generation** | **in a month** |\n| --- | --- | --- |\n| aphid | about **1 week** | about **4** generations |\n| ladybird | about **1 month** | **1** generation |\n\nA single ladybird **larva** eats roughly **400 aphids** before it pupates. Remove it in June and nothing is eating aphids in July, while the aphids go round four times for the predator's one.\n\nSo GBP 25 bought a GBP 13 loss, a field with no predators, and a second outbreak that will genuinely need spraying. **The spray that was not needed is what creates the spray that is.** Counting the pest and checking it against a threshold -- **integrated pest management** -- is not a gentler kind of farming, it is a more arithmetical one.\n\n**And that closes Big Idea 34, because all three lessons turned out to be the same shape.**\n\nEach one has a number that tells a farmer where to stop, and every one of them is a **division**:\n\n| | **the number** | **what it is** |\n| --- | --- | --- |\n| **L2P34** | need / efficiency | how much to **pump** |\n| **L2C34** | salt in / salt the drainage carries | how much to **waste on purpose** |\n| **L2B34** | spray cost / what one pest costs | when to **spray** |\n\nAnd in all three the instinct is wrong past that number. *Apply more water* stops helping once the roots have what they need. *Waste less* stops helping at a leaching fraction of 0.20, because the waste was carrying the salt out. *Kill the pest* stops helping below 4.2 aphids an ear, because the spray costs more than the damage and takes the ladybirds with it.\n\n**Feeding a growing world is not a matter of doing more of the obvious thing.** Every input a farm has -- water, chemicals, sprays -- helps up to a point that can be calculated and hurts after it, and almost all the room left for growing more food is in finding those points rather than in pushing harder past them.",
            options: [
                { id: 'disc', label: "Every input has a point where it stops helping!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You turned B34's warning about sprays into a number a farmer can use on the day.**\n\n- An aphid pushes a **stylet** into the **phloem** -- L2B24's sugar pipe -- and drinks the sugar on its way to the **grain**. It is not damaging the crop, it is **drinking the harvest**, which is why the damage is close to proportional\n- One aphid per ear through grain fill costs about **30 kg of grain per hectare**\n- At **GBP 200** a tonne that is 0.030 x 200 = **GBP 6** per aphid per ear, against a spray costing **GBP 25**\n- **threshold = cost of spraying / what one pest costs** = 25 / 6 = **4.2 aphids per ear**\n- The figure cereal farmers actually use is about **5**, from years of field trials. **The arithmetic landed on the measured number without being shown it**\n- **The threshold is not where the damage starts.** At 1 aphid there is GBP 6 of real damage and spraying still makes the loss bigger. **A cost you can see is not automatically a cost worth preventing**\n- **The threshold moves the opposite way to the crop's value.** Grain at GBP 400 halves it to **2.1**; grain at GBP 100 raises it to **8.3**. Same aphids, opposite decisions\n- A threshold is an **economic** quantity wearing a biological one's clothes\n- **An aphid generation is about a week and a ladybird's is about a month**, so after a spray the pest rebuilds about **four times faster** than its predator -- and one ladybird **larva** eats about **400 aphids**\n- So spraying below the threshold buys a loss on the day, a field with **no predators**, and a later outbreak with no brake. **The spray that was not needed is what creates the spray that is**\n- **Integrated pest management** -- count, compare, protect the predators, spray on the number -- is not gentler farming, it is more arithmetical farming\n- **All three lessons are a division that says where to stop:** `need / efficiency`, `salt in / salt out`, `cost / damage`. And in all three the instinct -- more water, less waste, fewer pests -- is wrong on the far side of it\n- **Still standing:** this threshold assumes the aphids sit still while the farmer decides. They do not, so a real **action threshold** is set a little below the break-even to allow for the days it takes to act. And the 30 kg is an average over the season, when the same aphid at flowering costs far more than one arriving late.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 34, Level 2", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- How Do Farms Feed a Growing World?**\n\nLevel 1 gave three pieces of good advice: water carefully, fertilise carefully, and do not kill your helpers. Level 2 puts a number on *carefully* in each case, and the three numbers turn out to be the same kind of thing.\n\n**Summary Table:**\n| | The number | The sum | And the instinct it corrects |\n| --- | --- | --- | --- |\n| **Physics** | how much to pump | need / efficiency = 200 / 0.55 = **364 mm** | *more water* -- when the crop's share was fixed all along |\n| **Chemistry** | how much to waste | 500 / 2,500 = **0.20** | *waste less* -- when the waste was flushing the salt out |\n| **Biology** | when to spray | 25 / 6 = **4.2 aphids** | *kill the pest* -- when the spray costs more than the damage |\n\n**What ties all three together:** every input a farm has helps up to a point and hurts after it, and in each case that point is a **division** anyone can do. Nobody needed a new technology to find it. They needed to know what they were dividing.\n\nAnd there is a second thread, which is the uncomfortable one. In two of the three lessons **the thing being removed was doing a job nobody was counting** -- the irrigation water that ran past the roots was carrying the salt away, and the ladybird that ate for free was the only brake on the next outbreak. **An efficiency measured against one thing is not an efficiency.**\n\n**The one line to remember:** feeding a growing world is not doing more of the obvious thing -- it is finding the point where the obvious thing turns round, and that point is always a number.\n\n**Big Idea 34 is complete at Level 2.**"
        }
    };
}
