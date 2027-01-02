import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 38, physics.
 *
 * P38 gave the robot a dial called 'correction strength' and a bar called 'tracking
 * quality' and never put a number on either. This puts numbers on both, and the
 * arithmetic is a single subtraction repeated:
 *
 *   correction = gain x error,  so  error left = (1 - gain) x error
 *
 * Which gives a complete answer a learner can check by hand. A gain of 0.5 halves the
 * error every step and never overshoots. A gain of 1.0 lands exactly, in one step. A
 * gain of 1.5 overshoots to -50% and converges anyway. A gain of 2.0 flips between
 * +100% and -100% for ever, and anything above 2 grows without limit. So the loop is
 * stable for 0 < gain < 2 and perfect at 1 -- a best value AND a hard limit, from one
 * line of arithmetic.
 *
 * The carrier is a shower tap, because everybody has oscillated one. The robot is the
 * worked example, since it is what P38 built.
 *
 * It must stay clear of Big Idea 5, which owns homeostasis, negative feedback and set
 * points, and of L2B15, which owns predator-prey overshoot. This lesson is about the
 * ENGINEERED loop and the one number an engineer actually sets.
 *
 * Frame of reference: the error is always measured from the target to where you are
 * now, so a positive error means short of the target and a negative one means past it.
 *
 * Still standing: every correction here takes effect instantly. Real water takes seconds
 * to come down the pipe and a real robot takes time to turn its wheels, and nothing in
 * this lesson says what a delay does to the answer.
 */
export function getL2P38Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "P38 showed you the loop: **sense, compare, correct, repeat**. Close your eyes and you drift; open them and you do not, because you are correcting dozens of times a second.\n\nIt also gave the robot a dial called **correction strength** and never said what to set it to.\n\nYou already know this problem from a shower. The water is too cold, so you turn the tap. Now it is too hot. So you turn it back, and now it is too cold again, and you stand there going round the loop getting nowhere.\n\nYour dials are **How Hard You Correct** and **How Far Off You Start**, and the picture is a robot on a line.\n\n**Why does the shower wobble?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Because each correction is too big. You go past what you wanted, so the next correction has to come back, and it goes past too.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Because the tap is badly made, or because you are not paying close enough attention to what you are doing.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**A perfect tap and perfect attention will still wobble, if you correct too hard.**\n\nThat is worth sitting with, because it means the wobble is not a mistake anybody made. It is a property of the **loop**, and it has a number.\n\nThink about what one correction does. You are 10 degrees too cold. You turn the tap by enough to change the water by 15 degrees. Now you are **5 degrees too hot** -- and you have to come back.\n\n| **you are** | **you correct by** | **you end up** |\n| --- | --- | --- |\n| 10 too cold | 5 | **5 too cold** |\n| 10 too cold | 10 | **exactly right** |\n| 10 too cold | 15 | **5 too hot** |\n| 10 too cold | 25 | **15 too hot -- worse than you started** |\n\nThe last row is the one that matters. **Correcting by more than twice your error leaves you further away than you were**, and the next correction is bigger again.\n\nSo there is a right amount to correct by, and this lesson is going to find it exactly.",
            options: [
                { id: 'cont', label: "Show me the arithmetic", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Write the correction as a share of the error and the whole thing falls out.**\n\nThe **error** is how far you are from where you want to be. The **gain** is the share of that error you correct in one go -- a gain of 0.5 means *fix half of it*, a gain of 1.5 means *fix one and a half times it*.\n\n**correction = gain x error**\n\nSo what is left afterwards is everything you did not fix:\n\n**error left = (1 - gain) x error**\n\nThat is the whole lesson, and it is one multiplication repeated. Start 100 units off the line and follow each gain down:\n\n| **gain** | **step 1** | **step 2** | **step 3** | **step 4** |\n| --- | --- | --- | --- | --- |\n| **0.5** | 50 | 25 | 12.5 | 6.3 |\n| **1.0** | **0** | 0 | 0 | 0 |\n| **1.5** | **-50** | 25 | -12.5 | 6.3 |\n| **2.0** | **-100** | 100 | -100 | 100 |\n| **2.2** | **-120** | 144 | -173 | 207 |\n\nA negative number means you have gone **past** the line and are off on the other side. The condition on the formula is worth stating here: this assumes the correction takes effect **before you look again**. Hold that thought.\n\nRead the table down and three things are true at once.",
            options: [
                { id: 'cont', label: "What three things?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**A best gain, a working range, and a cliff.**\n\n| | |\n| --- | --- |\n| **the best gain is 1** | fix the whole error in one go and you are done in **one step** |\n| **the loop works for any gain between 0 and 2** | below 1 it creeps in, above 1 it zigzags in, but it gets there |\n| **at a gain of 2 it never settles** | +100, -100, +100 for ever -- it is not getting worse, but it is not getting better |\n| **above 2 it runs away** | each swing is bigger than the last, and the robot leaves the room |\n\nNow the robot P38 built. It is **10 centimetres** off its line.\n\nAt a gain of **0.5** it goes 10 cm, 5, 2.5, 1.25, 0.63 -- eight steps to get inside a millimetre, and it never once crosses the line.\n\nAt a gain of **1.8** it goes 10 cm, **-8**, 6.4, **-5.1**, 4.1 -- crossing the line every single step, and still taking eleven steps to get inside a millimetre.\n\nSame robot, same starting error, and the second one spends its whole journey weaving. **A gain of 1.8 is not nearly as good as a gain of 1.0, and it is not obviously worse than 0.5 either** -- which is why *turn it up until it works* is such bad advice.",
            options: [
                { id: 'cont', label: "So why not always use 1?", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Because a gain of exactly 1 assumes you measured the error exactly right.**\n\nSuppose the robot's sensor reads **20% high**: it is really 10 cm off the line, but it thinks it is 12.\n\nIts gain is set to **1.0**, so it corrects by what it believes the error to be -- **12 cm**.\n\n**Where does it end up, and what happens next?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "On the line. The sensor error is small, so a 20% mistake makes almost no difference to where it stops.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "2 cm past it, on the other side — and since the sensor is still reading 20% high, it will overshoot again, by 0.4 cm, then 0.08, shrinking each time.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**It sails 2 cm past the line, and then does it again.**\n\nA sensor reading 20% high turns a gain of 1.0 into a **real** gain of 1.2, because the robot corrects for an error bigger than the one it has:\n\n| **step** | **really off by** | **sensor says** | **corrects by** | **ends up** |\n| --- | --- | --- | --- | --- |\n| 1 | 10 cm | 12 | 12 | **-2 cm** |\n| 2 | -2 cm | -2.4 | -2.4 | **0.4 cm** |\n| 3 | 0.4 cm | 0.48 | 0.48 | **-0.08 cm** |\n\nIt still gets there, because a real gain of 1.2 is comfortably inside the working range. But it crosses the line three times doing it.\n\nNow run the same sensor fault on a robot whose gain was set to **1.8**. The real gain becomes 1.8 x 1.2 = **2.16**, which is past the cliff, and the robot that worked yesterday drives into a wall today.\n\n**That is why nobody sets the gain to its best value.** A gain of 1.0 is perfect for a perfect measurement, and every real measurement is a bit wrong. So you pick something lower -- **0.5 is a common choice** -- and accept eight steps instead of one, in exchange for the loop surviving a sensor that drifts.\n\n**The margin between the best setting and the cliff is the thing you are really buying.**",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Right -- and the general version of that is why nobody uses the best gain.**\n\nA sensor reading 20% high turns a gain of 1.0 into a **real** gain of 1.2. That is comfortably inside the working range, so the robot still gets there, crossing the line three times on the way.\n\nNow run the same sensor fault on a robot whose gain was set to **1.8**. The real gain becomes 1.8 x 1.2 = **2.16**, which is past the cliff, and the robot that worked yesterday drives into a wall today.\n\nSo a gain is never set to its best value. **1.0 is perfect for a perfect measurement, and every real measurement is a bit wrong** -- so you pick something lower, often **0.5**, and accept eight steps instead of one in exchange for the loop surviving a sensor that drifts.\n\n**The margin between the best setting and the cliff is the thing you are really buying.**",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **a robot on a line, seen from above**, with the path it takes drawn behind it: one mark for each correction, so you can count the steps and see which side of the line each one lands on.\n\nThings worth doing:\n\n- Start at a gain of **0.5** with a **10 cm** drift. The marks march in from one side and never cross -- 10, 5, 2.5, 1.25\n- Push the gain to **1.0**. The second mark is **on the line** and every mark after it sits there. One step, done\n- Now **1.5**. The marks start alternating sides, and they still shrink. Zigzagging in is not the same as failing\n- Take it to **2.0** exactly and watch what stops happening. The marks are **the same size for ever**, flipping side to side -- the robot is working as hard as it ever did and getting nowhere\n- Past **2.0** the marks grow. At **2.4** the robot is further off after four corrections than it was at the start, and it is accelerating\n- Change the starting drift and watch the gain dial stay in charge. **A big drift at gain 0.5 still gets there; a small drift at gain 2.4 still runs away.** How far off you start changes how long it takes, and never whether it works",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**A line-following robot weaves badly. It crosses the line, overshoots, comes back, overshoots again.**\n\nIts gain is set to **1.7**.\n\nSomebody suggests the robot is not correcting hard enough to stay on the line, and turns the gain up to **2.3**.\n\n**What happens?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "The weaving gets tighter. A stronger correction pulls it back to the line faster, so the wobbles are smaller.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "It leaves the line completely. Past a gain of 2 each overshoot is bigger than the last, so the weaving grows instead of shrinking.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**It drives off. Turning the gain up was exactly the wrong move, and the weaving was the clue.**\n\nAt 1.7 the robot was **already** overcorrecting -- that is what the weaving was telling you. It was getting there, slowly, by zigzag:\n\n| **gain 1.7** | 10 cm | -7 | 4.9 | -3.4 | 2.4 | **shrinking** |\n| --- | --- | --- | --- | --- | --- | --- |\n| **gain 2.3** | 10 cm | -13 | 16.9 | -22 | 28.6 | **growing** |\n\nAnd the reason the instinct is wrong is worth naming, because it is the whole shape of this Big Idea. **Weaving does not mean the correction is too weak. It means the correction is too strong**, and the only fix is to turn it *down*.\n\nWhich is the opposite of what almost everybody does at a shower tap.\n\n| **what you see** | **what it means** | **what to do** |\n| --- | --- | --- |\n| creeping in slowly, one side | gain under 1 | turn it **up** |\n| gets there in one go | gain is 1 | leave it |\n| zigzagging in | gain between 1 and 2 | turn it **down** |\n| zigzagging and growing | gain over 2 | turn it **down fast** |",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- and the weaving was the clue that it was already overcorrecting.**\n\n| **gain 1.7** | 10 cm | -7 | 4.9 | -3.4 | 2.4 | **shrinking** |\n| --- | --- | --- | --- | --- | --- | --- |\n| **gain 2.3** | 10 cm | -13 | 16.9 | -22 | 28.6 | **growing** |\n\n**Weaving does not mean the correction is too weak. It means it is too strong**, and the only fix is to turn it down -- which is the opposite of what almost everybody does at a shower tap.\n\n| **what you see** | **what it means** | **what to do** |\n| --- | --- | --- |\n| creeping in slowly, one side | gain under 1 | turn it **up** |\n| gets there in one go | gain is 1 | leave it |\n| zigzagging in | gain between 1 and 2 | turn it **down** |\n| zigzagging and growing | gain over 2 | turn it **down fast** |",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**P38's nameless dial has a number, a best value, and a cliff.**\n\n**What you found**\n\n- **correction = gain x error**, so **error left = (1 - gain) x error** -- and repeating that one multiplication answers the whole question\n- The loop works for any gain **between 0 and 2**, is **perfect at 1**, flips between +100% and -100% for ever at exactly **2**, and runs away above it\n- **Zigzagging means the gain is over 1**, not under it. The instinct to turn it up when it weaves is the exact opposite of the fix\n- A sensor reading **20% high** turns a set gain of 1.0 into a real gain of **1.2** and a set gain of 1.8 into **2.16** -- so the robot that worked yesterday drives into a wall today\n- Which is why nobody uses the best gain. **You buy the margin between your setting and the cliff**, and a gain of 0.5 costs eight steps instead of one to get it\n- **Still standing:** every correction here takes effect **before you look again**. Real water takes seconds to come down the pipe and a real robot takes time to turn its wheels, and nothing here says what a delay does to any of these numbers",
            options: [
                { id: 'done', label: "Complete Level 2 Physics", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- How Hard to Correct**\n\n**The takeaway.** Write the correction as a share of the error -- **correction = gain x error** -- and what is left is **(1 - gain) x error**, which answers everything by being repeated. The loop works for any gain between **0 and 2**, is perfect at **1**, and at exactly **2** flips between +100% and -100% for ever while working as hard as it ever did. The practical finding is the one that feels backwards: **weaving means the gain is too high, not too low**, so the fix for a wobbling shower is to turn the tap *less*. And nobody uses the best gain anyway, because a sensor reading 20% high turns 1.0 into 1.2 and 1.8 into 2.16 -- **what you are buying with a low gain is the margin before the cliff.**\n\n**Summary Table:**\n| Idea | The Maths | What It Means |\n| --- | --- | --- |\n| one correction | gain x error | the share you fix |\n| what is left | (1 - gain) x error | repeat it |\n| gain 0.5 | 50, 25, 12.5 | creeps in, never crosses |\n| gain 1.0 | 0 | **perfect, in one step** |\n| gain 1.5 | -50, 25, -12.5 | zigzags in |\n| gain 2.0 | -100, 100, -100 | **never settles** |\n| gain over 2 | grows | runs away |\n\n**The one line to remember:** a loop that corrects too gently is slow, a loop that corrects too hard destroys itself, and the difference between them is a single number you can read off the wobble."
        }
    };
}
