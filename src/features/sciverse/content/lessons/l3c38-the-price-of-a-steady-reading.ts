import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 38, chemistry.
 *
 * L2C38 ended by admitting it had only asked whether a sensor responds at all: 'nothing
 * here says how BIG the signal is once light does get through, only whether there is
 * one.' This is the size of it, and the answer is that the size wobbles.
 *
 * The mechanism is counting. Light arrives as packets and a sensor counts them, so a
 * reading is a COUNT -- and a count of randomly arriving things has a spread of about
 * the square root of itself. 100 packets wobble by 10, which is 10%; 10,000 wobble by
 * 100, which is 1%. That is why a dim reading is noisy and a bright one is not, and it
 * is a fact about counting rather than about the sensor's quality.
 *
 *   wobble as a share = 1 / root(the count)
 *
 * Averaging n readings divides the wobble by root n -- L2B16's rule that spreads add
 * through their squares, which L3B26 used to add warmth up over a season. But n readings take n times
 * as long, so TEN TIMES LESS NOISE COSTS A HUNDRED TIMES THE TIME.
 *
 * And that is the lesson's real point, because L3P38 has just shown what time costs: a
 * loop's gain ceiling falls from 1.99 to 0.97 on one step of delay. So averaging to get
 * a better reading is buying precision with stability, and the two are in direct
 * conflict. A sensing loop cannot be precise and fast at once.
 *
 * Frame of reference: every wobble is of the READING, measured as a share of the reading
 * itself, and every time cost is counted in trips round the loop.
 *
 * Still standing: the only noise counted here is the randomness of arrival, which is the
 * floor nobody can get under. A real sensor adds its own on top -- the electronics have
 * a hiss of their own that does not shrink when the light gets brighter -- and nothing
 * here separates the two.
 */
export function getL3C38Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2C38 settled whether a sensor responds at all: **cut-off / wavelength, which must reach 1.** It also said what it had skipped -- it never asked how **big** the signal is once the light does get through.\n\nHere is the thing that makes that question interesting. Point a phone camera at a brightly lit wall and the image is smooth. Point it at a dim room and the image is **speckled** -- a grain that crawls and shifts, in a room that is perfectly still.\n\nNothing in the room is moving. Nothing about the camera changed.\n\nYour dials are **How Much Light Arrives** and **How Many Readings You Average**, and the picture is a sensor's readings, one dot each, against the true value.\n\n**Where does the speckle come from?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "From the counting. Light arrives as separate packets, and how many turn up in one moment is partly luck — so a small count is a rough one.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "From the electronics. A dim signal has to be amplified more, and amplifying it adds hiss that was not there before.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Electronics do add hiss, and it is not the main thing. There is a noise underneath it that no electronics can remove, because it is in the light itself.**\n\nL2C38 established that light arrives as **packets**. Now take that seriously for a moment. If a million packets a second are falling on a patch of sensor, they do not arrive in a tidy procession -- they arrive at random moments, like raindrops on a paving stone.\n\nSo count them for a hundredth of a second and you get ten thousand, give or take. **Give or take how many?**\n\nThat has an exact answer, and it is the one fact this lesson turns on. For things arriving independently at random, **the spread of the count is about the square root of the count.**\n\n| **packets counted** | **typical wobble** | **as a share** |\n| --- | --- | --- |\n| 100 | **10** | **10%** |\n| 10,000 | **100** | **1%** |\n| 1,000,000 | **1,000** | **0.1%** |\n\nRead the right-hand column. **A bright reading is not a better-made reading. It is a bigger count**, and a bigger count is proportionally steadier for free.\n\nWhich means the speckle in a dark room is not a fault anyone could fix. It is what counting looks like when there is not much to count.",
            options: [
                { id: 'cont', label: "So what can you do about it?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Count for longer, or count several times and average. They are the same move and they cost the same thing.**\n\nFirst, where the wobble comes from. A reading is a **count of packets**, and packets do not arrive in a tidy procession -- they arrive at random moments, like raindrops on a paving stone. For things arriving independently at random, the spread of the count is about **the square root of the count**:\n\n**wobble as a share = 1 / root(the count)**\n\nSo 100 packets wobble by 10, which is 10%, and 10,000 wobble by 100, which is 1%. **A bright reading is not a better-made reading. It is a bigger count**, and a bigger count is proportionally steadier for nothing.\n\nThe rule for how much it helps is one L2B16 already set out: **spreads add through their squares**, so averaging **n** readings does not divide the wobble by n -- it divides it by the square root of n.\n\n**wobble after averaging = wobble of one reading / root n**\n\nThat is the same rule L3B26 used to add warmth up over seventy days and still know the total. Here it sets a price:\n\n| **readings averaged** | **wobble falls to** | **and it takes** |\n| --- | --- | --- |\n| 1 | **100%** | 1 x as long |\n| 4 | **50%** | **4 x** |\n| 25 | **20%** | **25 x** |\n| 100 | **10%** | **100 x** |\n\nRead the two right-hand columns together and the exchange rate is brutal. **To make a reading ten times steadier you must spend a hundred times as long making it.**\n\nThe condition is worth stating where the formula is: this works only if the wobbles are **independent** -- each reading's error unrelated to the last. A sensor that is drifting steadily in one direction is not noisy, it is wrong, and no amount of averaging touches it.",
            options: [
                { id: 'cont', label: "A hundred times as long sounds survivable", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**It would be, if the reading were not inside a loop. L3P38 has just priced time.**\n\nPut the two lessons together. L3P38 measured what a delay does to a loop that senses and corrects:\n\n| **delay** | **highest gain you may use** |\n| --- | --- |\n| none | **1.99** |\n| one step | **0.97** |\n| two steps | **0.59** |\n| three steps | **0.42** |\n\nNow notice what averaging *is*. Averaging four readings means the answer arrives **four readings late**. You have not merely taken longer -- you have put a delay inside the loop, and the loop pays for it at the rate above.\n\nSo a designer with a noisy sensor has two buttons and they are wired to each other:\n\n| | **average more** | **average less** |\n| --- | --- | --- |\n| the reading is | **steadier** | rough |\n| it arrives | **later** | now |\n| the gain you may use | **lower** | high |\n| the loop is | **sluggish but smooth** | twitchy but quick |\n\n**You cannot have a precise measurement and a fast loop.** That is not an engineering shortfall to be designed around; it is two rules multiplied together -- noise falls as root n, and delay costs gain -- and both of them hold whatever the sensor is made of.",
            options: [
                { id: 'cont', label: "Let me work one out", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A robot's light sensor counts about 400 packets per reading.**\n\nIts readings wobble by **5%**, and the engineer wants them down to **1%**.\n\nShe can average several readings together. The loop currently runs with no delay and a gain of **1.0**.\n\n**What will it cost her?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "Five readings, since she needs the wobble five times smaller — so five times the time, which is a reasonable price.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "Twenty-five readings, because the wobble falls as the square root — and those put 24 steps of delay into a loop whose gain ceiling then collapses.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Twenty-five readings, not five -- and the delay is the part that hurts.**\n\nFive times steadier needs **5² = 25** readings, because the wobble falls as the square root of the count:\n\n| | |\n| --- | --- |\n| wobble now | 5% |\n| wobble wanted | 1% |\n| so the factor is | **5** |\n| readings needed | **25** |\n| time taken | **25 x** |\n\nNow read that last row as L3P38 reads it. Twenty-five readings means the answer arrives **24 steps late**, and a loop 24 steps behind is far past the three-step case where the gain ceiling had already fallen to **0.42**.\n\nHer gain of 1.0 is not merely too high now. It is **more than twice** the ceiling she had at three steps, and the delay is eight times worse than that.\n\n**So the 1% reading cannot be used by this loop at all.** She can have it as a measurement -- a careful, patient, accurate number -- and the robot cannot steer on it.\n\nWhich leaves a choice nobody can avoid, and it is the honest form of the whole Big Idea. **Either the robot acts on rough information quickly, or it acts on good information too late.** What it cannot do is both, and the exchange rate between them is fixed by the square root.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Right, and the delay is the part that hurts.**\n\nFive times steadier needs **5² = 25** readings. That means the answer arrives **24 steps late**, and a loop 24 steps behind is far past the three-step case where L3P38's ceiling had already fallen to **0.42**. Her gain of 1.0 is more than twice that ceiling, and the delay is eight times worse than the case that produced it.\n\n**So the 1% reading cannot be used by this loop at all.** She can have it as a measurement -- careful, patient, accurate -- and the robot cannot steer on it.\n\nWhich is the honest form of the whole Big Idea: **either the robot acts on rough information quickly, or it acts on good information too late.** The exchange rate between them is fixed by the square root, and nobody sets it.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **the sensor's readings as a row of dots**, one dot per reading, scattered above and below the true value drawn as a line across them. The pale band is where the readings fall, and the row of marks along the foot counts how many the average is made of.\n\nThings worth doing:\n\n- Start with **400 packets** and **1 reading**: the dots are spread across a band of about **5%**, which is 1 / root 400\n- Turn the light up to **10,000 packets**. The band narrows to **1%** and you have changed nothing about the sensor -- **a bright reading is steadier for free**\n- Put the light back to 400 and raise the averaging instead. At **4** readings the band halves; at **25** it is a fifth; at **100** it is a tenth\n- Watch the time counter while you do that. **It climbs faster than the band narrows**, and that gap is the square root doing its work\n- Find the cheapest way to 1% from 400 packets. Averaging **25** readings gets there, and so does turning the light up **25 times**. The light is free and the averaging costs 24 steps of delay\n- Now the one worth remembering. Put the light at its dimmest and the averaging at its highest. The band is narrow and steady -- **and the reading is 99 steps old**. Ask yourself what a robot moving at 2 metres a second has done in that time",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Two ways to make a dim reading steady, and only one of them is free.**\n\nA sensor counts **400** packets and wobbles by 5%. The engineer wants 1%, and has two options:\n\n| | |\n| --- | --- |\n| **A** | average **25** readings |\n| **B** | make the light **25 times brighter** |\n\nBoth arrive at a 1% wobble.\n\n**Why is B enormously better, and what does that tell you about where to spend money on a sensing system?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "B is better because brighter light gives a stronger signal, which is always preferable to processing a weak one.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "Because B costs no time. It gets the count to 10,000 in one reading, so the 1% arrives with zero delay and the loop keeps its full gain.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Both give the same signal. The difference is entirely in the clock.**\n\n| | **A: average 25** | **B: 25x the light** |\n| --- | --- | --- |\n| packets counted | 400, twenty-five times | **10,000, once** |\n| wobble | **1%** | **1%** |\n| delay added | **24 steps** | **none** |\n| gain the loop may use | collapsed | **unchanged** |\n\nThey are identical in every way a physicist would measure and completely different in the only way the **loop** cares about. Ten thousand packets is ten thousand packets; what matters is whether you gathered them one after another or all at once.\n\nAnd that is a genuinely useful conclusion about where money goes. The instinct on a noisy sensing system is to buy a better sensor or write cleverer filtering. **The cheaper fix is almost always to put more light on the thing**, because photons cost nothing and time costs stability.\n\nIt is why a shop's barcode scanner has a laser in it rather than patient software, why a microscope has a lamp under the stage, and why the security camera in L2C38 carries its own ring of infrared lamps instead of a more sensitive chip.\n\n**Every one of those is the same decision: buy the count, not the cleverness.**",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- they are identical to a physicist and completely different to the loop.**\n\n| | **A: average 25** | **B: 25x the light** |\n| --- | --- | --- |\n| packets counted | 400, twenty-five times | **10,000, once** |\n| wobble | **1%** | **1%** |\n| delay added | **24 steps** | **none** |\n| gain the loop may use | collapsed | **unchanged** |\n\nTen thousand packets is ten thousand packets. What matters is whether you gathered them one after another or all at once.\n\nAnd that settles where money goes on a noisy system. The instinct is to buy a better sensor or write cleverer filtering; **the cheaper fix is almost always to put more light on the thing**, because photons cost nothing and time costs stability. It is why a barcode scanner has a laser in it rather than patient software, why a microscope has a lamp under the stage, and why L2C38's security camera carries its own ring of infrared lamps instead of a more sensitive chip.\n\n**Buy the count, not the cleverness.**",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**L2C38 asked whether the door opens. This asked how steady the light is once it is through, and the answer is a counting fact.**\n\n**What you found**\n\n- A reading is a **count of packets**, and a count of randomly arriving things has a spread of about **its own square root** -- so **wobble as a share = 1 / root(the count)**\n- 100 packets wobble by **10%**, 10,000 by **1%**, a million by **0.1%**. **A bright reading is not better made, it is bigger**, and bigger counts are proportionally steadier for nothing\n- Averaging **n** readings divides the wobble by **root n** -- L2B16's rule that spreads add through their squares -- so **ten times steadier costs a hundred times the time**\n- And L3P38 has already priced time: averaging 25 readings puts **24 steps of delay** into the loop, which is eight times worse than the three-step case where the gain ceiling had fallen to 0.42\n- So **you cannot have a precise measurement and a fast loop.** It is two rules multiplied -- noise as root n, delay costing gain -- and neither can be argued with\n- Averaging 25 readings and making the light 25 times brighter give **identical** 1% wobbles, and one costs 24 steps while the other costs none. **Buy the count, not the cleverness**\n- **Still standing:** the only noise here is the randomness of arrival, which is the floor nobody gets under. Real electronics hiss on top of it, and that hiss does **not** shrink when the light gets brighter -- so the two have different cures and this lesson has only costed one",
            options: [
                { id: 'done', label: "Complete Level 3 Chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- The Price of a Steady Reading**\n\n**The takeaway.** A sensor's reading is a **count of packets**, and a count of randomly arriving things has a spread of about its own square root -- so **wobble as a share = 1 / root(the count)**, which is why a dim photo is speckled and a bright one is smooth with nothing about the camera having changed. Averaging **n** readings divides that wobble by **root n**, so **ten times steadier costs a hundred times the time** -- and L3P38 has already shown what time costs, because averaging 25 readings means the answer arrives 24 steps late into a loop whose gain ceiling was already down to 0.42 at three. **You cannot have a precise measurement and a fast loop.** The escape, where there is one, is that averaging 25 readings and making the light brighter the light 25 times give identical 1% wobbles while only one of them costs a single step: **buy the count, not the cleverness.**\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| the signal | present or absent | **a count** | counts wobble |\n| how much | not asked | **1 / root(count)** | 400 gives 5% |\n| a bright reading | not asked | **steadier for free** | not better made |\n| averaging n | not asked | **wobble / root n** | 10x costs 100x |\n| what time costs | not asked | **L3P38's gain ceiling** | 24 steps is fatal |\n| so the trade is | -- | **precision against speed** | fixed by a square root |\n| the cheap fix | -- | **more light** | no delay at all |\n\n**The one line to remember:** every steady reading is bought with time, every bit of time is taken out of the loop's stability, and the only way out of the trade is to gather the same count faster rather than to gather it more patiently."
        }
    };
}
