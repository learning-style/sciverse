import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) companion to B35 "The Compost Crew". Biology closes the Big Idea.
 *
 * B35 said a hot pile needs greens, browns, air and water, that the heat kills weed
 * seeds, and that without air the pile goes slow, cold and smelly. It never said how hot,
 * and the answer turns on two things it never mentioned.
 *
 * SIZE. Heat is made all through the heap and lost only at its surface, so the rise above
 * the surrounding air is proportional to volume over surface -- a length. Anchored on a
 * MEASUREMENT rather than on constants, in the L2P32 way: a well-aired 1 m heap is
 * measured at 45 C above the yard. Everything else scales from that, so a 0.3 m heap
 * reaches 28 C and never crosses the 55 C that kills weed seeds. A small heap is not a
 * slow compost heap; it is a different one.
 *
 * AIR. Decomposers with oxygen get about 16 kJ from a gram of sugar and without it about
 * 1 kJ, so an airless heap makes a sixteenth of the heat -- a 1 m heap at 18 C, barely
 * above the yard -- and must process sixteen times the material for the same growth,
 * which is why it is slow as well as cold.
 *
 * Big Idea 2 owns surface-area-to-volume and is cited; L3C33 owns the carbon-to-nitrogen
 * ratio of the feedstock and is cited rather than repeated; Big Idea 3 owns what the
 * energy does inside the cell.
 *
 * Closes the Big Idea: all three lessons ask what you must supply, and in none of them is
 * it the material. Leaving the small input out does not slow the process down -- it
 * changes what the process is.
 *
 * Frame of reference: every temperature is the middle of the heap, and the rise is
 * measured above the surrounding air rather than above zero.
 *
 * Still standing: the rule is a straight line and a real heap is not. Past about 70 C the
 * decomposers themselves die, so the middle goes quiet and the heap stops heating -- which
 * is why big heaps are turned or split rather than built ever bigger.
 */
export function getL2B35Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "B35 told you a compost heap gets **hot**, that the heat kills weed seeds, and that without **air** it goes slow, cold and smelly.\n\nAll true, and none of it says **how hot**. That is the number a gardener needs, because the heat has a threshold: weed seeds die at about **55 °C** and survive below it.\n\nYour dials are **How Big the Heap Is** and **Air in the Heap**.\n\nTwo people fill a bin with the same scraps, in the same yard, on the same day. **Ravi's** heap is **1 metre** across. **Sara's** is **30 centimetres**.\n\n**Does Sara's heap get hot too, just more slowly?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "No — it never gets hot at all. The heat escapes from the surface as fast as the small inside can make it, so it settles somewhere much cooler and stays there.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Yes. There is less material, so it takes longer to warm up, but the same decomposers eating the same food must end up at the same temperature.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**No. It settles cooler and stays cooler, and waiting does not help.**\n\nA heap makes heat **everywhere inside it** and loses heat **only at its surface**. Those two do not grow together: double a heap's width and its volume goes up **eight** times while its surface goes up only **four**. L2B2 met that as surface-area-to-volume, deciding how big a cell can be; here it decides how hot a heap gets.\n\nThe heap warms until the two balance -- until it is losing heat exactly as fast as it makes it. **That balance point is a temperature, not a waiting time.**\n\nSo Sara's heap is not Ravi's in slow motion. It is a cooler heap, and it will still be cooler next month.",
            options: [
                { id: 'cont', label: "So how hot does a heap of a given size get?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**One heap was measured, and the rest follow from it.**\n\nThe frame of reference first: every temperature is the **middle of the heap**, and the **rise** is measured **above the surrounding yard** rather than above zero.\n\nThe measurement: a well-aired **1 metre** heap -- Ravi's -- sits about **45 °C above the yard**. On a 15 °C day that is **60 °C** in the middle, too hot to hold a hand in.\n\nHeat made goes with the volume and heat lost goes with the surface, so the rise goes with the heap's **size**. Double the heap, double the rise:\n\n**rise above the yard = 45 °C x the heap's size in metres**\n\n| **heap** | **middle, in a 15 °C yard** | **weed seeds?** |\n| --- | --- | --- |\n| Sara's, 0.3 m | **29 °C** | survive |\n| 0.6 m | **42 °C** | survive |\n| **0.9 m** | **56 °C** | **killed** |\n| Ravi's, 1.0 m | **60 °C** | **killed** |\n\nSo there is a size below which a heap cannot do the job, and it is about **0.9 metres**. Every composting guide says build it a metre each way, and this is why. **Smaller is not slower. Smaller is a different heap.**",
            options: [
                { id: 'work', label: "Where does the air come in?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Air decides how much heat there is to share out at all.**\n\nThe decomposers are living things burning food. **With oxygen** they take a gram of sugar all the way apart, to carbon dioxide and water, and get about **16 kJ**. **Without oxygen** they cannot finish, and get about **1 kJ** from the same gram.\n\nSixteen against one -- and that one ratio explains everything B35 said about an airless heap:\n\n| | **with air** | **without air** |\n| --- | --- | --- |\n| from a gram of sugar | **16 kJ** | **1 kJ** |\n| Ravi's heap reaches | **60 °C** | **18 °C** |\n| to grow the same, they eat | 1 gram | **16 grams** |\n| what is left over | carbon dioxide and water | acids and **sulfur** |\n\n**Cold, slow and smelly are not three faults. They are one fact counted three ways** -- a sixteenth of the heat, sixteen times the food, and the leftovers of a job that was never finished.\n\nWhich is what **turning** a heap is for. It is not mixing for its own sake: it puts air back into a middle that has used it up, and moves the heap from the right-hand column to the left.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Your turn.** Sara rebuilds her **0.3 m** heap three times as big, at **0.9 metres**, with plenty of air in it. The yard is still 15 °C.\n\n**Does it now kill weed seeds?**",
            options: [
                { id: 'right', label: "Yes, comfortably. 1.2 m gives a rise of 45 × 1.2 = 54 °C, so the middle reaches 69 °C — well past 55.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'double', label: "It reaches exactly 55 °C, because doubling the heap doubles the 42 °C it already has to about 84, and the yard is at 15.", nextNodeId: 'math_wrong' },
                { id: 'no', label: "No. Doubling the width only doubles the rise it already had, 27 °C, and 15 + 27 is 42 again.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Yes, just: 15 + 45 x 0.9 = 55.5 °C, which the heap shows as 56.**\n\nThe rule is about the **rise above the yard**, not the temperature itself. Three times the size is three times the **rise** -- from 14 °C up to 41 -- and the yard's 15 is then added back on.\n\nThe common slip is to treble the **29 °C** she had, which gives 87. That treats the yard's warmth as something the heap made, when it was there before anybody built anything. **Say what a number is measured from before you multiply it.**",
            options: [
                { id: 'retry', label: "Double the rise, not the temperature.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture draws a heap in a yard with a thermometer in its middle, and bands marking what the temperature can do.\n\nThings worth doing:\n\n- Start at **1.0 m** with full air -- Ravi's heap, **60 °C**, in the killing band. Run the size down and watch it leave that band at about **0.9 m**\n- Go on down to **0.3 m**, Sara's heap: **29 °C**, and nothing moves it. A settling temperature does not care how long you wait\n- Put the size back to 1.0 and take **Air in the Heap** to zero. The thermometer falls to **18 °C** -- three degrees above the yard, which is all an airless heap can do\n- Try half air. Now it takes about **1.7 m** to reach 55 °C. **Air and size trade, and air is much the cheaper**\n- Push the size past **1.3 m** at full air and the reading goes past **70 °C**, where the lab turns the verdict round -- the honest edge of the rule, and the reason big heaps get split rather than built bigger",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Checkpoint.** A heap has gone cold and started to smell. It is **1.2 m** across, so size is not the problem.\n\n**Advice A** -- add more material and make it bigger still.\n**Advice B** -- turn it over with a fork, which takes half an hour and makes it no bigger.\n\n**Which one fixes it?**",
            options: [
                { id: 'right', label: "B. A smell means the middle has run out of air and is making a sixteenth of the heat — turning puts the air back. Making it bigger just builds a larger airless middle.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'wrong', label: "A. The rule says bigger is hotter, so if 1.2 m is not hot enough then more material is exactly what it needs.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**B, and the smell made the diagnosis before any arithmetic.**\n\nA 1.2 m heap with air in it should sit at 15 + 45 x 1.2 = **69 °C**. This one is cold, so a **condition** of the rule has failed rather than the rule -- and the acids you can smell say which. The middle has no oxygen, so it is on the 1 kJ route: 69 becomes **18 °C**.\n\nNow look at what Advice A does. More material means a bigger **airless middle**, further from any surface air could reach. **It makes the thing that is wrong worse, while appearing to follow the rule.**\n\nAdvice B costs half an hour and moves the heap from the 1 kJ column to the 16 kJ one.\n\n**When something disobeys a rule, check the rule's conditions before applying more of the rule.**",
            options: [
                { id: 'retry', label: "The smell says the air failed, not the size.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the smell made the diagnosis before any arithmetic.**\n\nA 1.2 m heap with air should sit at 15 + 45 x 1.2 = **69 °C**. It is cold, so a **condition** failed rather than the rule, and the acids say which: no oxygen in the middle, so it is on the 1 kJ route and reaches **18 °C**.\n\nAdvice A would make the airless middle **bigger** -- it makes the thing that is wrong worse while appearing to follow the rule. Advice B costs half an hour and moves the heap back to the 16 kJ column.\n\n**When something disobeys a rule, check the rule's conditions before applying more of the rule.**\n\nAnd that closes Big Idea 35. All three lessons asked **what do you have to supply?** -- and the answer was never the material itself. L2P35 supplies **recovery**, L2C35 supplies **heat**, and this one supplies **air**.",
            options: [
                { id: 'disc', label: "The waste is already the resource!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out why a heap has a minimum size, and why air is worth sixteen.**\n\n- Compost heat has a **threshold**: weed seeds die at about **55 °C** and survive below it\n- Heat is made in the **volume** and lost at the **surface**, which do not grow together -- L2B2's surface-area-to-volume, deciding a heap's temperature instead of a cell's size\n- So a heap settles at a **temperature, not after a waiting time**. A small heap is a cooler heap, and it will still be cooler next month\n- Measured: Ravi's well-aired **1 m** heap sits **45 °C above the yard**, and everything scales from that one figure -- **rise = 45 °C x the size in metres**\n- **The smallest heap that kills weed seeds is about 0.9 m.** Smaller is not slower, it is different\n- Decomposers get about **16 kJ** from a gram of sugar **with** oxygen and about **1 kJ** without\n- So **cold, slow and smelly are one fact counted three ways**: a sixteenth of the heat, sixteen times the food, and leftovers that are acids rather than a gas. Ravi's heap drops from 60 to **18 °C**\n- **Turning puts air back** into a middle that has used it up\n- **Say what a number is measured from before you multiply it** -- treble the rise, not the temperature\n- **When something disobeys a rule, check the rule's conditions** before applying more of it. Adding material to a cold smelly heap builds a bigger airless middle\n- **Still standing:** the rule is a straight line and a real heap is not. Past about **70 °C** the decomposers themselves die, so the middle goes quiet and the heap stops heating -- which is why big heaps are split rather than built bigger, and why the 82 °C the rule predicts for 1.5 m is never measured.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 35, Level 2", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- How Can We Turn Waste Into Resources?**\n\n**The takeaway.** A compost heap makes heat everywhere inside it and loses heat only at its **surface**, so a big heap settles hot and a small one never does. Ravi's 1 m heap sits **45 °C above the yard** and kills weed seeds; Sara's 30 cm heap reaches **29 °C** and never will, however long she waits. **Air** decides how much heat there is to begin with -- decomposers with oxygen get **16 kJ** from a gram of sugar and without it about **1**. That is why an airless heap is cold, slow and smelly all at once: it is one fact counted three ways.\n\nLevel 1 described three processes. Level 2 asks what each one costs, and the three answers are the same kind of thing.\n\n**Summary Table:**\n| | You supply | And if you leave it out |\n| --- | --- | --- |\n| **Physics** | **recovery** -- target thrown away to clean the rest | the bale is **rejected**, not dirtier |\n| **Chemistry** | **heat**, not the reaction | the metal is **made from ore again** |\n| **Biology** | **air**, by turning | the heap is **a different heap** |\n\n**What ties all three together:** the waste already **is** the resource. Nobody makes the aluminium and nobody makes the food. What has to be supplied is small and nothing like the material -- a share of the target, some heat, half an hour with a fork.\n\nAnd the right-hand column is the warning. **Leaving the small input out does not slow the process down; it changes what the process is.** A rejected bale is not a slow bale. **Recycling does not fail gradually -- it falls off a threshold.**\n\n**Big Idea 35 is complete at Level 2.**"
        }
    };
}
