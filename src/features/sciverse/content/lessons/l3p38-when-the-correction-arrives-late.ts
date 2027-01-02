import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 38, physics.
 *
 * L2P38 ended by admitting that every correction there took effect before the next look:
 * 'real water takes seconds to come down the pipe and a real robot takes time to turn
 * its wheels, and nothing here says what a delay does to the answer'. This is what it
 * does, and the answer is a single number that halves.
 *
 * With no delay the error obeys e(n+1) = (1 - g) e(n), stable for 0 < g < 2. With ONE
 * step of delay the correction is computed from the error you had LAST time:
 *
 *   e(n+1) = e(n) - g x e(n-1)
 *
 * and a sweep of the whole gain range shows the ceiling fall from 1.99 to 0.97. Two
 * steps take it to 0.59 and three to 0.42. So DELAY HALVES THE GAIN YOU MAY USE, and
 * then keeps taking.
 *
 * The mechanism is stated in one sentence rather than derived from characteristic
 * equations, which this level does not own: a delayed loop is correcting for where the
 * error WAS, so part of every correction is spent undoing a correction already on its
 * way. The shower carries it, because everyone has oscillated one and everyone has been
 * told the fix -- wait between adjustments -- without being told why it works.
 *
 * The practical half is that the fix is not to remove the delay, which is usually
 * impossible, but to lower the gain to match it, and that the product of the two is what
 * matters rather than either alone.
 *
 * Frame of reference: a 'step' is one trip round the loop -- look, decide, act -- and the
 * delay is counted in those steps, not in seconds, because only their ratio matters.
 *
 * Still standing: the delay here is a whole number of steps, and a real pipe does not
 * work in steps -- it smears a correction out over a range of times. And the loop is
 * assumed to know its own gain exactly, when L2P38 already showed a 20% sensor error
 * moves it.
 */
export function getL3P38Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P38 found a clean answer: **correction = gain x error**, the loop works for any gain between **0 and 2**, and it is perfect at **1**.\n\nIt also said what it had assumed. Every correction took effect **before you looked again**.\n\nGo back to the shower. You turn the tap, and the water at your shoulders does not change -- because the water you are standing under left the mixer two seconds ago. Whatever you just did is still in the pipe.\n\nSo you turn it further. And further. And then three corrections arrive at once.\n\nYour dials are **How Hard You Correct** and **How Late the Correction Arrives**, and the picture is the same robot, now with its corrections stacked up behind it.\n\n**Does a delay change the gain you are allowed to use?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "It must. You are correcting for an error you have already partly fixed, so some of every correction is wasted undoing the last one.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "No — it just makes everything slower. The same gain still works, it simply takes longer to settle down.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**A delay does not slow a loop down. It makes a working gain into a broken one.**\n\nFollow what the loop is actually doing. At step 5 it looks, sees an error, and decides on a correction. That correction lands at step 6 -- but the error it was meant to fix was the one at step **4**.\n\n| | **no delay** | **one step late** |\n| --- | --- | --- |\n| corrects for | the error now | the error **last time** |\n| which has since been | -- | **partly fixed already** |\n| so part of the correction | -- | **undoes work already done** |\n\nThat is the whole mechanism, and it needs no more machinery than that sentence. A delayed loop is always answering a question that has moved on, and the faster it answers, the further behind it gets.\n\nSo the question is not *does it still settle* but *at what gain does it stop settling*, and that number is measurable. Run the loop with one step of delay and raise the gain until the swings stop shrinking.\n\n**It happens at a gain of 1.**",
            options: [
                { id: 'cont', label: "Show me that", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**The rule changes by one subscript and the answer halves.**\n\nWithout delay, each correction uses the error you can see:\n\n**error next = error now - gain x error now**\n\nWith one step of delay, the correction landing now was worked out from the error you could see **last time**:\n\n**error next = error now - gain x error last time**\n\nThat is the only change. Now run both from 100 units off, at a gain of **1.0**:\n\n| **step** | **no delay** | **one step late** |\n| --- | --- | --- |\n| 0 | 100 | 100 |\n| 1 | **0** | 100 |\n| 2 | 0 | **0** |\n| 3 | 0 | **-100** |\n| 4 | 0 | **-100** |\n| 5 | 0 | **0** |\n| 6 | 0 | **100** |\n\nThe left column is finished at step 1. The right column swings between +100 and -100 **for ever** -- the same never-settling behaviour that a gain of **2.0** produced with no delay.\n\nSweep the whole dial and the ceiling is sharp:\n\n| **delay** | **works up to a gain of** |\n| --- | --- |\n| none | **1.99** |\n| one step | **0.97** |\n| two steps | **0.59** |\n| three steps | **0.42** |\n\n**One step of delay halves what you may use**, and every step after that takes more.",
            options: [
                { id: 'cont', label: "So what do you do about it?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**You cannot remove the delay, so you pay for it with gain.**\n\nThe delay in a shower is the length of the pipe divided by the speed of the water, and no setting of the tap changes it. The delay in a robot is how long its motors take to turn the wheels. These are properties of the object, not choices.\n\nWhat *is* a choice is the gain, and the table above is really a price list:\n\n| **if your loop is** | **the most you may use** | **but it settles fastest at** | **taking** |\n| --- | --- | --- | --- |\n| instant | 1.99 | **gain 1.00** | **2 steps** |\n| one step late | 0.97 | **gain 0.29** | **8 steps** |\n| two steps late | 0.59 | **gain 0.17** | **14 steps** |\n| three steps late | 0.42 | **gain 0.12** | **19 steps** |\n\nRead the last two columns and a second cost appears. **The fastest gain is nowhere near the ceiling** -- with one step of delay the ceiling is 0.97 and the best setting is 0.29, a third of it. So a delay does not only forbid the high gains, it makes the ones just under the ceiling bad as well.\n\nAnd now the shower advice everybody is given makes sense for the first time. *Turn it a little and wait* is two instructions and they are the same instruction twice: **turn it a little** is lowering the gain, and **wait** is making sure the delay is over before you look again, which turns a one-step delay back into no delay at all.\n\nWaiting is free. It costs you the thing you were going to waste anyway.",
            options: [
                { id: 'cont', label: "Let me test it", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A robot following a line works perfectly at a gain of 0.8.**\n\nIts owner fits a better camera. The new camera gives a much sharper reading of where the line is -- but it has to process each frame, so the measurement now arrives **one step later** than it used to.\n\nNothing else changes. The gain stays at **0.8**.\n\n**What happens to the robot?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "It tracks better. The reading is sharper, so the corrections are more accurate and the weaving gets smaller.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "It gets worse, and may go unstable. A gain of 0.8 is comfortable with no delay and close to the 0.97 ceiling with one step of it.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The better camera made the robot worse, and nothing about the camera is faulty.**\n\n| | **old camera** | **new camera** |\n| --- | --- | --- |\n| reading quality | rough | **sharper** |\n| arrives | same step | **one step late** |\n| gain | 0.8 | 0.8 |\n| ceiling | 1.99 | **0.97** |\n| margin | comfortable | **almost none** |\n\nAt 0.8 against a ceiling of 0.97 the robot still settles -- in **44 steps** where it used to take **4**, weaving the whole way. Add the 20% sensor error from L2P38 and the real gain becomes 0.96 -- **right on the edge**.\n\nThis is a trap worth naming because it is the opposite of an engineer's instinct. **A better measurement that arrives later can be worse than a rough one that arrives now.** The quality of the reading and the timing of the reading are different goods, and a loop will often trade the first for the second.\n\nAnd it sets up a real decision that the next lesson has to answer. If you can improve a reading by taking more time over it -- which is exactly what a noisy sensor lets you do -- **how much time is a better reading worth?**",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Right -- and nothing about the camera is faulty.**\n\n| | **old camera** | **new camera** |\n| --- | --- | --- |\n| reading quality | rough | **sharper** |\n| arrives | same step | **one step late** |\n| ceiling on the gain | 1.99 | **0.97** |\n| margin at a gain of 0.8 | comfortable | **almost none** |\n\nIt still settles -- in **44 steps** where it used to take **4** -- weaving the whole way -- and adding L2P38's 20% sensor error makes the real gain 0.96, right on the edge.\n\n**A better measurement that arrives later can be worse than a rough one that arrives now.** Quality and timing are different goods, and a loop will often trade the first for the second.\n\nWhich sets up the question the next lesson has to answer: if you can improve a reading by taking longer over it, **how much time is a better reading worth?**",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **the robot's path from above**, one mark per correction, with the corrections still in flight drawn as **hollow** dots beside it -- so you can count how many decisions are in the pipe at any moment.\n\nThings worth doing:\n\n- Start at a gain of **0.8** with **no delay**. The marks walk in from one side and stop. Four steps\n- Now add **one step** of delay and leave the gain alone. The same robot starts crossing the line and takes **44**. **You changed nothing about the robot**\n- Push the gain to **1.0** with one step of delay and watch the marks stop shrinking. They flip **+100, 0, -100, -100, 0, +100** and repeat for ever\n- Take the gain back to **0.5** and add a **second** step of delay. Still settles -- 0.5 is under the 0.59 ceiling, but only just\n- Now the useful experiment. Put the delay at **three steps** and hunt for the gain that settles *fastest*. It is not the highest one that works -- **0.42** is the ceiling and the quickest the dial can reach is **0.1**, which needs about **19** corrections to do what one would have done\n- Set the gain to **1.5**, which L2P38 showed was perfectly workable, and add a single step of delay. **It runs away**, and the lesson is that a gain is never good or bad on its own -- only against the delay it is paired with",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**A shower has a delay of two seconds between the tap and your shoulders.**\n\nTwo people use it.\n\n**Ali** turns the tap a small amount, counts to three, feels the water, and turns again.\n\n**Bea** turns the tap until the water feels right, which means she is turning continuously while the water is changing.\n\nBoth are correcting the same error with the same hands on the same tap.\n\n**Why does Ali get a warm shower and Bea does not?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "Ali is simply more patient. Bea would get there too if she kept going — she is just impatient and keeps changing her mind.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "Ali waits out the delay, so his loop has none and he may use a high gain. Bea corrects continuously against a two-second delay, which drives her gain far past its ceiling.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Bea will not get there by keeping going. Keeping going is the problem.**\n\nThe two of them are running loops with different numbers in them:\n\n| | **Ali** | **Bea** |\n| --- | --- | --- |\n| corrections per delay | **1** | **many** |\n| effective delay in steps | **0** | **large** |\n| ceiling on her gain | 1.99 | **small** |\n| what she is doing | under it | **far over it** |\n\nBy waiting three seconds Ali has made the delay **invisible to his loop**. The water has finished changing before he looks, so as far as his loop is concerned the correction was instant, and he may use the full gain of 1 and be done in one or two goes.\n\nBea never lets a correction finish. Every adjustment she makes is aimed at water that three earlier adjustments are already on their way to change, and the more determined she is, the larger her effective gain and the worse the oscillation.\n\n**Patience is not a personality trait here. It is a loop parameter**, and Ali's counting to three is doing precisely what lowering the gain does, at no cost in time -- because the time was going to be spent anyway, waiting for the pipe.\n\nSo the general rule, which holds for showers, robots and anything else that senses and acts: **match how often you act to how long your actions take.** Acting faster than that is not keenness. It is instability.",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- and Bea keeping going is the problem rather than the cure.**\n\n| | **Ali** | **Bea** |\n| --- | --- | --- |\n| corrections per delay | **1** | **many** |\n| effective delay in steps | **0** | **large** |\n| where she is | under the ceiling | **far over it** |\n\nBy waiting three seconds Ali has made the delay **invisible to his loop**: the water has finished changing before he looks, so as far as the loop is concerned the correction was instant and he may use the full gain.\n\nBea never lets a correction finish. Every adjustment is aimed at water that three earlier adjustments are already on their way to change.\n\n**Patience is not a personality trait here, it is a loop parameter** -- and counting to three does exactly what lowering the gain does, at no cost, because the time was going to be spent waiting for the pipe anyway.\n\nSo the rule for showers, robots and anything else that senses and acts: **match how often you act to how long your actions take.**",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**L2P38's two dials were never two dials. The gain and the delay are one setting.**\n\n**What you found**\n\n- A delayed loop corrects for the error it saw **last time**, so part of every correction is spent undoing a correction already on its way. That one sentence is the whole mechanism\n- The rule changes by one word -- **error next = error now - gain x error last time** -- and the ceiling on the gain falls from **1.99** to **0.97**. **One step of delay halves what you may use**\n- Two steps take it to **0.59** and three to **0.42**, so every further step costs more while buying nothing\n- And the ceiling is not where you want to sit. With one step of delay the highest workable gain is 0.97 and the **fastest** is about **0.29** -- so a delay forbids the high gains and spoils the ones just under the ceiling too\n- The delay is a property of the object -- pipe length, motor speed, frame processing -- and is usually not yours to change. **The gain is, so the gain is what pays**\n- **A better measurement that arrives later can be worse than a rough one that arrives now.** A sharper camera that costs one step of delay took a comfortable gain of 0.8 to the edge of its ceiling\n- *Turn it a little and wait* is two instructions that are the same instruction: turning a little lowers the gain, and waiting removes the delay -- **and waiting is free, because the time was being spent in the pipe anyway**\n- **Still standing:** the delay here is a whole number of steps, and a real pipe smears a correction across a range of times instead. And the loop is assumed to know its own gain exactly, which L2P38 already showed it does not",
            options: [
                { id: 'done', label: "Complete Level 3 Physics", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- When the Correction Arrives Late**\n\n**The takeaway.** L2P38 assumed each correction landed before the next look. Remove that and the rule changes by one word -- **error next = error now - gain x error last time** -- because a delayed loop is correcting for an error it has already partly fixed, so part of every correction undoes work that is still on its way. The ceiling on the gain falls from **1.99 to 0.97**: **one step of delay halves what you may use**, two steps take it to **0.59** and three to **0.42**. The delay belongs to the object and is rarely yours to change, so the gain is what pays -- which is why a **sharper camera that arrives one step later** can turn a comfortable robot into a weaving one. And it explains the shower advice nobody explains: *turn it a little and wait* is lowering the gain and removing the delay, and the waiting costs nothing because the time was being spent in the pipe regardless.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| the rule | gain x error now | **gain x error last time** | one word changes |\n| why it matters | -- | you undo work in flight | the loop fights itself |\n| the ceiling | 1.99 | **0.97 with one step** | delay halves it |\n| two steps, three | -- | **0.59, 0.42** | it keeps taking |\n| a better sensor | always helps | **can destabilise** | timing beats quality |\n| the shower advice | -- | a little, and wait | gain down, delay gone |\n\n**The one line to remember:** a gain is never right or wrong by itself -- it is only right or wrong against the delay it is paired with, and since the delay belongs to the machine, the gain is the only one of the two you get to argue with."
        }
    };
}
