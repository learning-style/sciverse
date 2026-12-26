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
            content: "B35 told you that a compost heap gets **hot**, that the heat kills weed seeds, and that without **air** the heap goes slow, cold and smelly.\n\nAll true. None of it says **how hot**, and that is the number a gardener needs, because the useful heat has a threshold: weed seeds and plant diseases die at about **55 °C** and survive below it.\n\nYour dials are **How Big the Heap Is** and **Air in the Heap**.\n\nTwo people fill a bin with exactly the same kitchen scraps and grass, mixed the same way, in the same yard on the same day.\n\n**Ravi** builds a heap **1 metre** across.\n**Sara** builds one **30 centimetres** across.\n\n**Does Sara's heap get hot too, just more slowly?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "No — it never gets hot at all. The heat escapes from the surface as fast as the small inside can make it, so it settles somewhere much cooler and stays there.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Yes. There is less material, so it takes longer to warm up, but the same decomposers eating the same food must end up at the same temperature.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**It settles cooler and stays cooler, and it is not about time at all.**\n\nA heap is doing two things at once, and they depend on different measurements of it.\n\n**Heat is made everywhere inside.** Every gram of material has decomposers working in it, so the heat produced goes with the heap's **volume**.\n\n**Heat is lost only at the outside.** It leaves through the skin of the heap into the cold air, so the heat lost goes with the heap's **surface**.\n\nThose two do not grow together. Double the width of a cube and the volume goes up **eight** times while the surface goes up only **four** -- so the inside is making twice as much heat for each square metre it has to lose it through. **L2B2 met this as surface-area-to-volume**, where it decided how big a cell can be. Here it decides how hot a heap gets.\n\nThe heap warms up until the two balance: it stops rising when it is losing exactly as fast as it is making. That settling point is a **temperature**, not a waiting time, and a small heap settles low.\n\nSo Sara's heap is not Ravi's heap in slow motion. **It is a cooler heap**, and it will still be cooler next month. Whatever its temperature cannot do -- killing weed seeds, for one -- it will never do.",
            options: [
                { id: 'cont', label: "So how hot does a heap of a given size get?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Measure one heap, and the rest follow from it.**\n\nThe frame of reference first. Every temperature below is the **middle of the heap**, which is the hottest part, and the **rise** is measured **above the surrounding air** rather than above zero -- because a heap in a cold yard and the same heap in a warm one both sit the same amount above whatever is around them.\n\nHere is the measurement, and it is the only number this lesson is given. A well-made heap **1 metre** across, with plenty of air in it, sits about **45 °C above the yard around it**. On a 15 °C day that is **60 °C** in the middle, which is hot enough to be uncomfortable to hold a hand in.\n\nNow the rule. The heat made goes with the volume and the heat lost goes with the surface, so the rise goes with volume divided by surface -- and for a heap of any given shape, **volume divided by surface is just its size**. Double the heap and you double the rise:\n\n**rise above the yard = 45 °C x (the heap's size in metres)**\n\n| **heap** | **rise** | **middle, in a 15 °C yard** | **weed seeds?** |\n| --- | --- | --- | --- |\n| 0.3 m | 13 °C | **28 °C** | survive |\n| 0.6 m | 27 °C | **42 °C** | survive |\n| 0.9 m | 40 °C | **55 °C** | **killed** |\n| 1.0 m | 45 °C | **60 °C** | **killed** |\n| 1.5 m | 67 °C | **82 °C** | killed -- and see below |\n\nSo there is a size below which a heap simply cannot do the job, and it is around **0.9 metres**. That is why every composting guide tells you to build a heap at least a metre each way and nobody ever explains it: smaller is not slower, **smaller is a different heap**.\n\nAnd notice what is **not** in that rule. Not the weather, not the month, not how long you wait. Only the size.",
            options: [
                { id: 'work', label: "Where does the air come in?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Air decides how much heat there is to share out in the first place.**\n\nThe decomposers are living things burning food, and they have two ways to do it.\n\n**With oxygen**, they take a gram of sugar apart completely, all the way to carbon dioxide and water, and get about **16 kJ** out of it.\n\n**Without oxygen**, they cannot finish the job. They break the sugar part of the way and stop, leaving acids and alcohols behind, and get about **1 kJ** from the same gram.\n\n**16 against 1.** Same food, same gram, a sixteenth of the energy -- and that single ratio explains everything B35 said about an airless heap without saying why:\n\n| | **with air** | **without air** |\n| --- | --- | --- |\n| energy from a gram | **16 kJ** | **1 kJ** |\n| so the heat is | full | **a sixteenth** |\n| a 1 m heap reaches | **60 °C** | **18 °C** |\n| to grow the same, they must eat | 1 gram | **16 grams** -- so it is slow |\n| what is left over | carbon dioxide and water | acids, alcohols and **sulfur** compounds -- so it smells |\n\n**Cold, slow and smelly are not three faults. They are one fact, counted three ways.** An airless heap is cold because a sixteenth of the energy is a sixteenth of the heat; slow because the same growth needs sixteen times the food; and smelly because the leftovers of an unfinished job are smelly things, where the leftovers of a finished one are a gas and water.\n\nAnd now **turning** makes sense, which B35 described as a chore. Turning a heap does not mix it for the sake of mixing. **It puts air back into the middle**, where the decomposers have used it all up, and the heap goes from the right-hand column back to the left one.\n\n(What the decomposers are eating also matters, and L3C33 does that properly: how much nitrogen comes with the carbon in what you put in, and why sawdust starves a heap. This lesson holds the food fixed and changes only the air.)",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Your turn.** A gardener has a **0.6 m** heap sitting at **42 °C** in a 15 °C yard, and wants it over **55 °C** to kill the weed seeds in it.\n\nThey have exactly enough material to build a heap **1.2 m** across instead.\n\n**Will that do it?**",
            options: [
                { id: 'right', label: "Yes, comfortably. 1.2 m gives a rise of 45 × 1.2 = 54 °C, so the middle reaches 69 °C — well past 55.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'double', label: "It reaches exactly 55 °C, because doubling the heap doubles the 42 °C it already has to about 84, and the yard is at 15.", nextNodeId: 'math_wrong' },
                { id: 'no', label: "No. Doubling the width only doubles the rise it already had, 27 °C, and 15 + 27 is 42 again.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**69 °C, and the slip in both wrong answers is doubling the wrong number.**\n\nThe rule is about the **rise above the yard**, not the temperature itself. At 0.6 m the rise is 45 x 0.6 = **27 °C**, which is the 42 - 15 the gardener measured. Double the heap to 1.2 m and the rise doubles to **54 °C**, so the middle sits at 15 + 54 = **69 °C**.\n\n**Doubling the 42** treats the yard's 15 °C as though the heap had made it. It did not -- that heat was there before anybody built anything, and a rule about how much a heap **adds** must not be applied to a total that already includes the day's weather. This is the frame-of-reference habit again: **say what a number is measured from before you multiply it.**\n\n**Answering 42 again** doubled the rise correctly and then forgot to add the yard back on. 27 doubled is 54, and 54 is the **rise** -- the middle of the heap is 15 + 54.\n\nAnd 69 °C is worth noticing for a second reason, which the next part takes up: it is close to the point where the rule stops being true.",
            options: [
                { id: 'retry', label: "Double the rise, not the temperature.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture draws a heap in a yard with a thermometer in the middle of it, and bands marking what the temperature can and cannot do: too cold to matter, warm, hot enough to kill weed seeds at **55 °C**, and too hot above **70**.\n\nThings worth doing:\n\n- Start at **1.0 m** with full air. The thermometer reads **60 °C** and the heap is in the killing band. Now run **How Big the Heap Is** down and watch it leave that band at about **0.9 m** -- which is the smallest heap that does the job\n- Take the size to **0.3 m**, Sara's heap. **28 °C**, and nothing moves it: the heap is warm and useless, and no amount of waiting changes a settling temperature\n- Put the size back to 1.0 and run **Air in the Heap** from full down to zero. The thermometer falls to **18 °C** -- **three degrees above the yard**. That is the whole of what an airless heap can do\n- Hunt for the pairs that just reach 55 °C. At full air it takes **0.9 m**; at half air it takes about **1.7 m**. **Air and size trade**, and air is far the cheaper of the two\n- Push the size past **1.3 m** at full air and the reading goes past **70 °C**, where the lab turns the verdict round. The rule says 82 °C at 1.5 m and a real heap does not get there, because the decomposers making the heat start dying at about 70 -- which is the honest edge of this lesson and the reason big heaps are turned or split rather than built bigger\n- And check the one setting a gardener actually has: a bin about **0.8 m** across, full air. **51 °C** -- warm, pleasant, composting nicely, and the weed seeds are all still alive",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Checkpoint.** A gardener's heap has gone cold and started to smell. It is **1.2 m** across, so size is not the problem.\n\nThey are offered two pieces of advice.\n\n**Advice A** -- add more material, to make it bigger still.\n\n**Advice B** -- turn it over with a fork, which takes half an hour and makes the heap no bigger at all.\n\n**Which one fixes it, and what does that tell you about what went wrong?**",
            options: [
                { id: 'right', label: "B. A smell means the middle has run out of air and is making a sixteenth of the heat — turning puts the air back. Making it bigger just builds a larger airless middle.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'wrong', label: "A. The rule says bigger is hotter, so if 1.2 m is not hot enough then more material is exactly what it needs.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**The smell is the diagnosis, and it rules out the size before you do any arithmetic.**\n\nA 1.2 m heap with air in it should sit at 15 + 45 x 1.2 = **69 °C**. This one is cold. So either the rule is wrong or **one of its conditions has failed**, and the heap is telling you which: the acids and sulfur compounds you can smell are the leftovers of decomposers working **without oxygen**.\n\nOnce the middle has no air, the heap is on the 1 kJ route instead of the 16 kJ one, and 1.2 m of airless heap reaches 15 + 45 x 1.2 / 16 = **18 °C**. That is what the gardener has.\n\nNow look at what Advice A would do. More material on top makes the heap bigger, which means a bigger **airless** middle, further from any surface that air could reach. **It makes the thing that is wrong worse**, and it does it while appearing to follow the rule.\n\nAdvice B costs half an hour and nothing else. Forking the heap over breaks up the packed, wet middle and lets air back into it, and the heap moves from the 1 kJ column to the 16 kJ one -- a **sixteenfold** change in the heat, from a tool and no new material at all.\n\nThe habit worth taking from this: **a rule has conditions, and when a system disobeys a rule, check the conditions before you apply more of the rule.** The size rule assumes air. A cold heap that smells is not a small heap -- it is a heap where the assumption has gone.",
            options: [
                { id: 'retry', label: "The smell says the air failed, not the size.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the smell did the diagnosis before any arithmetic.**\n\nA 1.2 m heap with air should sit at 15 + 45 x 1.2 = **69 °C**. This one is cold, so a **condition** has failed rather than the rule, and the acids and sulfur compounds you can smell say which: the middle is working without oxygen, on the 1 kJ route. 15 + 45 x 1.2 / 16 = **18 °C**, which is what the gardener has.\n\nAdvice A makes the heap bigger, which makes the **airless middle** bigger and further from any surface air could reach. **It makes the thing that is wrong worse, while appearing to follow the rule.** Advice B costs half an hour and moves the heap from the 1 kJ column to the 16 kJ one -- a sixteenfold change in the heat, from a fork.\n\n**A rule has conditions, and when a system disobeys a rule, check the conditions before applying more of the rule.**\n\n**And that closes Big Idea 35**, because all three lessons asked the same question: *what do you have to supply?* -- and in none of them is the answer the material.\n\n| | **you supply** | **and if you do not** |\n| --- | --- | --- |\n| **L2P35** | **recovery** -- a share of the target, thrown away to clean the rest | the bale is not dirtier, it is **rejected** |\n| **L2C35** | **heat**, and not the reaction, which was paid for once | the metal is not costlier, it is **made from ore again** |\n| **L2B35** | **air**, by turning | the heap is not slower, it is **a different heap** |\n\nRead the right-hand column downwards. **Leaving the small input out does not slow the process down -- it changes what the process is.** A rejected bale is not a slow bale. An airless heap is not a slow heap. That is why recycling fails in the ways it does: not gradually, but by falling off a threshold.\n\nAnd the Big Idea's answer is the left-hand column. *How can we turn waste into resources?* **The waste is already the resource** -- the aluminium is aluminium, the scraps are food, nobody has to make any of it. What has to be supplied is small, specific, and completely unlike the thing being recovered: a share of the target, some heat, half an hour with a fork.",
            options: [
                { id: 'disc', label: "The waste is already the resource!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out why a compost heap has a minimum size, and why air changes it by a factor of sixteen.**\n\n- Useful compost heat has a **threshold**: weed seeds and plant diseases die at about **55 °C** and survive below it\n- **Heat is made in the volume and lost at the surface**, which do not grow together -- **L2B2's surface-area-to-volume**, deciding a heap's temperature instead of a cell's size\n- So a heap warms until the two balance, and that settling point is a **temperature, not a waiting time**. A small heap is not a slow heap, it is a **cooler** one, and it will still be cooler next month\n- Measured: a well-aired **1 m** heap sits **45 °C above the yard** around it. Everything else scales from that one measurement\n- **rise above the yard = 45 °C x the heap's size in metres**, so 0.3 m gives 28 °C and 1.0 m gives 60 °C in a 15 °C yard\n- **The smallest heap that kills weed seeds is about 0.9 m**, which is why every guide says build it a metre each way -- and smaller is not slower, it is **different**\n- Decomposers **with** oxygen get about **16 kJ** from a gram of sugar, finishing it to carbon dioxide and water. **Without** oxygen they stop part way and get about **1 kJ**\n- So **cold, slow and smelly are one fact counted three ways**: a sixteenth of the heat, sixteen times the food for the same growth, and leftovers that are acids and **sulfur** compounds instead of a gas and water\n- An airless **1 m** heap reaches **18 °C** -- three degrees above the yard\n- **Turning is not mixing for its own sake.** It puts air back into a middle that has used it up, and moves the heap from the 1 kJ column to the 16 kJ one\n- **Double the rise, not the temperature.** The yard's 15 °C was there before the heap was built, so say what a number is measured from before multiplying it\n- **When a system disobeys a rule, check the rule's conditions before applying more of the rule.** A cold heap that smells is not a small heap; adding material builds a bigger airless middle and makes it worse\n- **And all three lessons of this Big Idea ask what you must supply**, and in none is it the material: **recovery**, **heat**, **air**. Leave the small input out and the process does not slow down -- **it becomes a different process**. A rejected bale is not a slow bale\n- **The waste is already the resource.** Nobody makes the aluminium or the food; what must be supplied is small, specific, and completely unlike the thing being recovered\n- **Still standing:** the size rule is a **straight line** and a real heap is not. Past about **70 °C** the decomposers making the heat begin to die, so the middle goes quiet and the heap stops heating -- which is why large heaps are **turned or split** rather than built ever bigger, and why the 82 °C the rule predicts for a 1.5 m heap is never measured.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 35, Level 2", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- How Can We Turn Waste Into Resources?**\n\nLevel 1 described three processes. Level 2 asks what each one costs, and the three answers turn out to be the same kind of thing.\n\n**Summary Table:**\n| | What you supply | The sum | And if you leave it out |\n| --- | --- | --- | --- |\n| **Physics** | **recovery** | 0.02 x 0.02 = **0.0004** -- a second pass | The bale is **rejected**, not dirtier |\n| **Chemistry** | **heat**, not the reaction | 0.7 / 14 = **5%** | The metal is **made from ore again** |\n| **Biology** | **air** | 16 kJ against 1 kJ -- a **sixteenth** | The heap is **a different heap** |\n\n**What ties all three together:** in each case the waste already **is** the resource. Nobody makes the aluminium, and nobody makes the food. What has to be supplied is small, specific, and nothing like the material -- a share of the target thrown away, some heat, half an hour with a fork.\n\nAnd the right-hand column is the warning. **Leaving the small input out does not slow the process down; it changes what the process is.** A rejected bale is not a slow bale, an airless heap is not a slow heap, and a mixed plastic bale is not a slower melt -- it is a worse material. **Recycling does not fail gradually. It falls off a threshold**, which is why a single wrong item in a bin can matter more than the whole rest of the load.\n\n**The one line to remember:** the bin already contains everything valuable in it, and all three of these lessons are about the small, unglamorous thing you must add to get it back out.\n\n**Big Idea 35 is complete at Level 2.**"
        }
    };
}
