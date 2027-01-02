import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 38, biology. The synthesis lesson.
 *
 * B38 said the bat and the robot have something in common and left it there. This puts
 * the number on it, and the number is a TIME rather than a distance -- which is how it
 * stays clear of L2B22, where the same speed x time / 2 is used to place a boundary
 * inside a body. An ultrasound scanner has all day. A bat is flying at it.
 *
 *   how far away = speed of sound x the echo's delay / 2
 *
 * and then the consequence nothing else in the curriculum has: a bat cannot call again
 * until the echo is back, or it will not know which call an echo belongs to. So the
 * delay is also a SPEED LIMIT on the loop:
 *
 *   calls a second, at most = 1 / the echo's delay
 *
 * At 5 m that is 34 a second; at 3 m, 57; at 1 m, 172; at 0.5 m, 343. The ceiling rises
 * as the bat closes in, and real bats use all of it -- the terminal buzz is measured at
 * 160 to 200 calls a second, which is the 1 m ceiling. The buzz is not excitement. It is
 * the physics letting go.
 *
 * The second dial is the call's LENGTH, which creates a blind zone: an echo arriving
 * while the bat is still shouting cannot be heard. A 3 ms call is deaf inside 0.51 m, so
 * a bat closing on a moth must shorten its call to about 0.3 ms, and real bats do.
 *
 * It closes the Big Idea by naming the three links the trio measured: what you can see
 * (L2C38's cut-off), how often you can look (this lesson), and how hard you correct
 * (L2P38's gain). A bat runs all three at once.
 *
 * Frame of reference: every delay is measured from the start of the call to the arrival
 * of its echo, and every distance is from the bat to the moth, one way.
 *
 * Still standing: the moth is treated here as a fixed object being measured. It is not
 * -- it is flying, and some moths hear the call coming and drop. Nothing here says what
 * the loop does about a target that answers back.
 */
export function getL2B38Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "B38 asked what a bat and a robot have in common and answered it in one word: **the loop**. Both sense, compare, correct and repeat.\n\nL2P38 measured the correcting -- **correction = gain x error**. L2C38 measured the sensing -- a cut-off wavelength with nothing beyond it. This lesson measures the third thing, and it is the one nobody thinks to ask about.\n\nA bat shouts and listens for the echo. Sound travels at **343 metres a second**, so an echo from a moth **3 metres** away comes back in **17.5 milliseconds**.\n\nYour dials are **How Far Away the Moth Is** and **How Long Each Call Is**, and the picture is a bat, a moth, and the sound going out and coming back.\n\n**How often can the bat shout?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Not faster than the echoes come back, or it could not tell which call each echo belonged to. So the distance sets the rate.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "As fast as its throat can manage. Shouting is muscle work, so the limit is how quickly the bat can make the sound.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Its throat is not the limit. The air is.**\n\nSuppose the bat shouts twice in quick succession, and then an echo arrives. **Which call did it come from?**\n\nIf it came from the first call, the moth is far away. If it came from the second, the moth is close. The echo itself carries no label, so the bat has no way to tell -- and a wrong guess here is not a small error. It is the difference between 3 metres and 1 metre, and the bat is flying at 5 metres a second.\n\n| | |\n| --- | --- |\n| what the echo tells you | only **how long it took** |\n| what you need to know | **which call** it answers |\n| how to be sure | wait for the echo before calling again |\n\nSo the rule that keeps the loop honest is simply: **one call out, one echo back, then call again.** And that makes the distance to the moth into a speed limit on the whole loop.\n\nWhich is a strange and rather wonderful thing. **How often a bat can look depends on how far away the thing is** -- and the bat does not choose it.",
            options: [
                { id: 'cont', label: "Put numbers on it", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**The sound makes the journey twice, so halve it.**\n\n**how far away = speed of sound x the echo's delay / 2**\n\nBig Idea 22 used that same halving to place a boundary inside a body with ultrasound. The difference here is that a scanner has all the time in the world and **a bat is flying at its target**, so the interesting quantity is not the distance -- it is the **delay**, read as a speed limit.\n\nTurn the formula round to get the delay, then invert it to get the rate:\n\n**calls a second, at most = 1 / the echo's delay**\n\n| **the moth is** | **the echo takes** | **so at most** |\n| --- | --- | --- |\n| 5 m away | 29 ms | **34 calls a second** |\n| 3 m | 17.5 ms | **57** |\n| 1 m | 5.8 ms | **172** |\n| 0.5 m | 2.9 ms | **343** |\n\nRead that column downwards and something appears that the bat did not design and cannot avoid. **The closer it gets, the faster it is allowed to look.**\n\nAnd bats use every bit of it. A hunting bat calls about **10 times a second** while searching, speeds up through the chase, and finishes with a burst of **160 to 200 calls a second** that researchers call the **terminal buzz**. That is the one-metre ceiling, used in full.",
            options: [
                { id: 'cont', label: "So what stops it going faster still?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Its own voice. A bat cannot hear an echo while it is still shouting.**\n\nA call is not instant -- it lasts a few thousandths of a second. If the echo gets back before the call has finished, it arrives into the bat's own noise and is lost.\n\nSo each call length creates a **blind zone**, and it is the same halving again:\n\n**blind inside = speed of sound x the call's length / 2**\n\n| **call length** | **blind inside** |\n| --- | --- |\n| 10 ms | **1.72 m** |\n| 3 ms | **0.51 m** |\n| 1 ms | **0.17 m** |\n| 0.3 ms | **0.05 m** |\n\nNow put the two tables together, because they pull against each other. A long call carries further and is easier to hear -- and it blinds the bat to everything close. A short call is nearly useless at distance -- and lets the bat see something 5 centimetres away.\n\n**A bat solves it by changing the call as it closes.** Searching, it uses long calls of about 3 milliseconds and hunts the open air. In the last half of a second it cuts them to about **0.3 milliseconds**, which moves its blind zone from half a metre to five centimetres -- just as the moth arrives inside half a metre.\n\nThe call gets shorter *because* the moth gets closer. That is the loop adjusting its own sense organ.",
            options: [
                { id: 'cont', label: "Let me check that", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A bat is closing on a moth and is now 40 centimetres away.**\n\nIt is still using its searching call, **3 milliseconds** long.\n\n**Can it hear the echo?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "Yes, and better than before — the moth is close, so the echo comes back loud and quickly.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "No. The echo returns in 2.3 ms and the call is still going at 3 ms, so it arrives into the bat's own shout and is lost.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The echo comes back loud, quick, and straight into the bat's own voice.**\n\n| | |\n| --- | --- |\n| the moth is | 0.40 m away |\n| the echo returns after | 2 x 0.40 / 343 = **2.3 ms** |\n| the call is still going for | **3 ms** |\n| so the echo arrives | **0.7 ms before the bat stops shouting** |\n\nIt is deaf to exactly the thing it is chasing, and getting closer makes it worse rather than better. **A loop can be blinded by approaching its target**, which is not something the robot in L2P38 ever has to worry about.\n\nShorten the call to **0.3 ms** and the blind zone drops to 5 centimetres, so the same moth at 40 cm is heard easily -- and the rate ceiling moves too: a 3 ms call could never be repeated more than **333 times a second** whatever the distance, and shortening it hands the limit back to the echo's 2.3 ms, which allows **429**.\n\nSo the shortening is not a small adjustment. **It is the bat rebuilding its sensor mid-hunt**, and the reason you can hear the terminal buzz speed up is that both limits are moving at once.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Right -- and note what that means: getting closer made it worse.**\n\n| | |\n| --- | --- |\n| the moth is | 0.40 m away |\n| the echo returns after | 2 x 0.40 / 343 = **2.3 ms** |\n| the call is still going for | **3 ms** |\n| so the echo arrives | **0.7 ms before the bat stops shouting** |\n\n**A loop can be blinded by approaching its target**, which is not a problem the robot in L2P38 ever has.\n\nShorten the call to **0.3 ms** and the blind zone drops to 5 centimetres, so the same moth is heard easily -- and the rate ceiling moves with it: a 3 ms call could never be repeated more than **333 times a second** whatever the distance, and shortening it hands the limit back to the echo's 2.3 ms, which allows **429**. The shortening is not a tweak. **It is the bat rebuilding its sensor mid-hunt.**",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **a bat and a moth with the air between them**, with the call drawn as arcs going out from the bat and the echo as dashed arcs coming back. The shaded strip in front of the bat is its **blind zone** -- the distance inside which an echo would arrive before the call has finished.\n\nThings worth doing:\n\n- Start with the moth at **3 m** and a **3 ms** call: the echo takes **17.5 ms**, the ceiling is **57 calls a second**, and the blind zone is **0.51 m**, comfortably short of the moth\n- Now walk the moth in. At **1 m** the ceiling has risen to **172 calls a second** -- and by **0.5 m** the moth is at the edge of the shaded strip, which reaches 0.51\n- Keep going to **0.3 m** and the moth is **inside the blind zone**. The bat is shouting at something it can no longer hear\n- Fix it the way a bat does: pull the call length down to **0.3 ms**. The strip shrinks to **5 cm**, the moth reappears, and the ceiling jumps to **572 calls a second**\n- Try the opposite. Put the call to its longest, **10 ms**, and the blind zone reaches **1.72 m** -- a bat using that call cannot hear anything in the whole last half of a second of its approach\n- Watch the two numbers move in opposite directions as the moth comes in. **The rate ceiling rises and the useful range shrinks**, and between them they are the reason the buzz exists",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**A robot is given a bat's trick: an ultrasonic sensor that pings and times the echo.**\n\nIt is meant to stop before it hits a wall. It pings, waits for the echo, works out the distance, and corrects -- the same four steps as every loop in this Big Idea.\n\nThe robot drives at **2 metres a second**. The wall is **0.5 metres** ahead.\n\n**Using what you have measured, what is the fastest this robot can learn anything about that wall?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "As fast as its processor runs — modern chips do millions of operations a second, so the limit is nowhere near the sensing.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "About 343 times a second, because the echo takes 2.9 ms to return — and in that time the robot has already travelled 6 mm closer.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**The processor is idle. It is waiting for air.**\n\n| | |\n| --- | --- |\n| the wall is | 0.5 m ahead |\n| the echo takes | **2.9 ms** |\n| so the robot learns something | **343 times a second** at most |\n| and in each of those 2.9 ms it travels | 2 x 0.0029 = **6 mm** |\n\nA chip doing a million operations a second will perform about **three thousand** of them while one echo is in the air, and every one of those three thousand is working from a measurement that is already out of date.\n\nThat is the shape of the whole Big Idea, and it is worth saying plainly. **The slow part of a sensing loop is almost never the thinking.** It is the sensing, and the sensing is limited by something the designer does not control -- the speed of sound here, the wavelength of light in L2C38, the physics of the thing being measured.\n\n**So all three lessons have measured one chain with three links:**\n\n| | **the link** | **set by** |\n| --- | --- | --- |\n| **L2C38** | what you can sense at all | the sensor's **cut-off** |\n| **L2B38** | how often you can look | the **echo's delay** |\n| **L2P38** | how hard you correct | the **gain** |\n\nAnd a bat runs all three at once, in the dark, at full speed -- which is the answer B38 was reaching for.",
            options: [
                { id: 'cont', label: "See what the three lessons add up to", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the processor is idle the whole time. It is waiting for air.**\n\nA chip doing a million operations a second performs about **three thousand** of them while one echo is in flight, and every one works from a measurement that is already 6 mm out of date.\n\n**The slow part of a sensing loop is almost never the thinking.** It is the sensing, and the sensing is limited by something nobody chose: the speed of sound here, the wavelength of light in L2C38.\n\n**So the three lessons have measured one chain with three links:**\n\n| | **the link** | **set by** |\n| --- | --- | --- |\n| **L2C38** | what you can sense at all | the sensor's **cut-off** |\n| **L2B38** | how often you can look | the **echo's delay** |\n| **L2P38** | how hard you correct | the **gain** |\n\nAnd a bat runs all three at once, in the dark, at full speed -- which is the answer B38 was reaching for.",
            options: [
                { id: 'cont', label: "See what the three lessons add up to", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**A bat's hunting call is not excitement. It is a ceiling being used.**\n\n**What you found**\n\n- **how far away = speed of sound x the echo's delay / 2** -- the same halving Big Idea 22 used inside a body, read here as a time rather than a distance\n- A bat cannot call again until the echo is back, or it will not know which call the echo answers. So **calls a second, at most = 1 / the echo's delay**: **34** at five metres, **57** at three, **172** at one, **343** at half a metre\n- **The closer it gets, the faster it is allowed to look** -- and real bats use all of it, going from about 10 calls a second while searching to the **160 to 200** of the terminal buzz\n- Its own voice is the other limit: **blind inside = speed of sound x the call's length / 2**, so a 3 ms call is deaf inside **0.51 m** and a 0.3 ms call inside **5 cm**\n- So a bat closing on a moth must **shorten its call**, and does -- from about 3 ms to 0.3 -- which is a loop rebuilding its own sense organ mid-hunt\n- A robot pinging a wall half a metre away learns something **343 times a second** and travels **6 mm** between readings. **The slow part of a loop is the sensing, not the thinking**\n- **Still standing:** the moth is treated here as an object being measured, and it is not. It is flying, and some moths hear the call coming and drop out of the air. Nothing here says what a loop does about a target that answers back",
            options: [
                { id: 'done', label: "Complete Level 2 Biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- A Bat's Call and Its Echo**\n\n**The takeaway.** Sound makes the journey twice, so **how far away = speed of sound x the echo's delay / 2**. But a bat cannot call again until the echo is back, which turns that delay into a speed limit on the whole loop: **at most 1 / the delay**, which is 34 calls a second at five metres and **343 at half a metre**. So **the closer a bat gets, the faster it is allowed to look**, and the terminal buzz of 160 to 200 calls a second is that ceiling being used in full rather than excitement. Its own voice is the other limit -- a 3 ms call is **deaf inside 0.51 m** -- so a bat closing on a moth cuts its call to 0.3 ms and shrinks its blind zone to 5 cm, rebuilding its sense organ mid-hunt. And a robot pinging a wall learns something 343 times a second while travelling 6 mm between readings: **the slow part of a loop is the sensing, never the thinking.**\n\n**Summary Table:**\n| Idea | The Maths | What It Means |\n| --- | --- | --- |\n| the distance | speed x delay / 2 | the sound goes twice |\n| the rate ceiling | 1 / the delay | set by the target |\n| at 3 m | 17.5 ms | **57 calls a second** |\n| at 0.5 m | 2.9 ms | **343** |\n| the blind zone | speed x call length / 2 | your own voice |\n| a 3 ms call | blind inside **0.51 m** | deaf to what it chases |\n| so the bat | cuts it to 0.3 ms | blind inside **5 cm** |\n\n**How the three lessons answer the Big Idea.** **L2P38**: correction = gain x error, so the loop works between 0 and 2 and is perfect at 1 -- and weaving means the gain is too **high**. **L2C38**: a sensor is a door with a height limit, so cut-off over wavelength must reach 1, which is why your phone sees a TV remote and you do not. **L2B38**: you cannot look again until the last look comes back.\n\n**The one line to remember:** a sense-and-act loop is a chain of three links -- what you can sense, how often you can look, and how hard you correct -- and the first two are handed to you by physics, so the only one an engineer actually chooses is the last."
        }
    };
}
