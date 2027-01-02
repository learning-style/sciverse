import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 38, biology. The synthesis lesson.
 *
 * L2B38 ended by admitting it had treated the moth as an object being measured: 'it is
 * flying, and some moths hear the call coming and drop. Nothing here says what the loop
 * does about a target that answers back.' This is the answer, and it needs two pieces of
 * anatomy rather than any new arithmetic.
 *
 * PIECE ONE is why a bat is not deafened by itself. Its call leaves the mouth at about
 * 120 dB and the echo from a moth may be 20 -- a hundred decibels down, which is a factor
 * of ten thousand million in power. A bat that heard its own call at full strength would
 * be deaf to the echo for as long as its ears took to recover. So the STAPEDIUS, the
 * muscle attached to the stapes, contracts just before every call, pulling stiff the chain
 * of three middle-ear bones so that far less of the shout reaches the cochlea -- and
 * relaxes within a few thousandths of a second, in time for the echo.
 *
 * PIECE TWO is the consequence: that contraction has to happen ONCE PER CALL. At 200
 * calls a second the stapedius contracts and relaxes 200 times a second, which makes it
 * one of the fastest muscles in any mammal -- and a second ceiling on the loop. L2B38's
 * echo ceiling is 343/(2d); the muscle's is a flat 200. They cross at 0.86 m, so inside
 * that distance the bat is limited by a MUSCLE rather than by the speed of sound.
 *
 * THE CLOSE is the reversal and it answers the confession directly. A bat cannot look
 * without shouting, so it cannot look without being heard. Moths carry tympanal organs
 * tuned to bat calls and dive when they hear one; tiger moths answer with clicks of
 * their own. Echolocation is the only sense that announces itself -- and that is the
 * third price in a Big Idea made of prices: L3P38 paid gain for delay, L3C38 paid speed
 * for precision, and an active sensor pays secrecy for sight.
 *
 * Frame of reference: every loudness is measured at the bat's own ear, which is what
 * decides whether it is deafened; every rate is calls completed per second.
 *
 * Still standing: the stapedius is treated here as a simple on-off shutter, and it is
 * really a graded contraction that varies with how loud the bat expects its own echo to
 * be. And the moth's side is only sketched -- what a moth's ear can and cannot resolve
 * is a whole subject this lesson points at and does not open.
 */
export function getL3B38Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2B38 found the bat's speed limit: it cannot call again until the echo is back, so **at most 1 / the echo's delay** -- 57 calls a second at three metres, **343** at half a metre. And real bats use it, finishing a hunt with a buzz of 160 to 200 calls a second.\n\nIt also admitted what it had left out. It treated the moth as an object being measured, and a moth is not that.\n\nBefore the moth, though, there is a problem with the bat. A bat's call leaves its mouth at about **120 decibels** -- as loud as a smoke alarm held against your ear. The echo coming back from a moth may be **20**.\n\nThat is a hundred decibels of difference, which is a factor of **ten thousand million** in power.\n\nYour dials are **How Far Away the Moth Is** and **How Fast the Muscle Can Work**, and the picture is the bat's middle ear with the call and the echo arriving at it.\n\n**How is the bat not deafened by itself?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Something must shut the ear during the shout and open it again in time for the echo — and it has to do that for every single call.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Its ears face backwards and its mouth faces forwards, so the call simply does not reach them at any great strength.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Pointing helps a little and nothing like enough. A hundred decibels is not a problem you solve by facing the other way.**\n\nSound spreads round a head the size of a thumb as though the head were barely there, and a bat's own skull conducts the call straight through to its ears as a **bone** would. Turning the mouth away buys perhaps twenty decibels of the hundred.\n\nSo the bat needs something that **changes with time** rather than something fixed -- loud out, quiet back, over and over, thousands of times a night.\n\nAnd there is a piece of **anatomy** for exactly that, sitting in the middle ear of every **mammal** including you. Sound crosses the middle ear along a chain of three tiny **bones**, and the last of them, the **stapes**, presses on the inner ear. Attached to that stapes is the smallest skeletal **muscle** in the body: the **stapedius**.\n\nWhen it contracts it pulls the chain stiff, and a stiff chain passes far less sound through. You have one and it fires when you shout, which is why your own voice does not hurt you.\n\n**A bat's fires before every single call.**",
            options: [
                { id: 'cont', label: "How fast can it do that?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Contract, shout, relax, listen -- and then do it again four milliseconds later.**\n\nThe sequence is tight and every part of it is a **muscle** moving:\n\n| | **what happens** | **when** |\n| --- | --- | --- |\n| 1 | the **stapedius** contracts, pulling the **bones** stiff | a few ms **before** the call |\n| 2 | the call goes out at about 120 dB | -- |\n| 3 | the muscle **relaxes** | within a few ms |\n| 4 | the echo arrives at a quiet ear | after the delay L2B38 measured |\n\nNow count how often that has to happen. In the terminal buzz the bat is calling **200 times a second**, so the stapedius is contracting and relaxing **200 times a second** -- a full cycle of shortening and lengthening in five thousandths of a second.\n\nAlmost no **muscle** in any **mammal** can do that. The ones that come close are all special cases: the muscle that buzzes the rattle on a snake's tail, and the one a bird drums a tree with. **Ordinary muscle cannot be switched on and off at 200 hertz**, because the machinery that releases and recaptures calcium inside the fibre takes longer than that.\n\nSo the bat's loop has a second ceiling, and it is not made of air.",
            options: [
                { id: 'cont', label: "Which ceiling is the one that bites?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**It swaps over, at about 86 centimetres.**\n\nL2B38's ceiling comes from the air: the bat must wait for the echo, so it may call at most **343 / (2 x the distance)** times a second. That number **rises** as the bat closes in.\n\nThe stapedius's ceiling comes from the **muscle**: about **200** times a second, and it does not move at all.\n\n| **the moth is** | **the air allows** | **the muscle allows** | **in charge** |\n| --- | --- | --- | --- |\n| 3 m | 57 | 200 | **the air** |\n| 2 m | 86 | 200 | **the air** |\n| 1 m | 172 | 200 | **the air** |\n| **0.86 m** | **200** | **200** | **they cross** |\n| 0.5 m | 343 | 200 | **the muscle** |\n| 0.3 m | 572 | 200 | **the muscle** |\n\nSo for the whole approach the bat is limited by the speed of sound, and then in the last **86 centimetres** -- the final fifth of a second of the hunt, the part that decides whether it eats -- **the limit becomes a muscle in its middle ear.**\n\nThat is a strange and rather brilliant place for a hunt to be decided. The air would permit 572 looks a second at thirty centimetres. The bat can manage 200, and the shortfall is not about hearing or thinking or flying. **It is about how fast a strip of muscle can let go of calcium.**",
            options: [
                { id: 'cont', label: "And the moth?", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Here is what L2B38 left out. The moth can hear the bat coming.**\n\nMany moths carry **tympanal organs** -- ears, on the **thorax** or **abdomen**, often with only one or two nerve cells behind each -- and they are tuned to exactly the frequencies bats use.\n\nA moth's ear is far simpler than a bat's. It cannot tell you what is out there or how far away it is. It can do one thing: notice that a bat is calling.\n\n**Why is that enough to save it?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "It is not really enough. Without knowing the direction or the distance the moth has no idea which way to go, so it is mostly luck.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "Because the bat has to shout to see. The call reaches the moth at full strength while the echo has to make the journey twice, so the moth hears the bat long before the bat hears the moth.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The moth does not need the direction. It has a head start measured in tens of metres.**\n\nCompare the two journeys. The bat's call travels **out** to the moth and the **echo** travels all the way back, and it is feeble when it gets there -- an insect is a poor reflector. The same call reaches the moth having travelled **one way**, at something near full strength.\n\n| | **the moth hears the bat at** | **the bat hears the moth at** |\n| --- | --- | --- |\n| journeys | **one** | **two** |\n| what arrives | the call itself | a weak echo off a small body |\n| useful range | tens of metres | a few metres |\n\nSo a moth with one **nerve** cell in each ear gets a warning long before it is being tracked, and the only decision it has to make is *now*. Which is why moth evasion looks the way it does: a sudden **wing** fold and a dive, no aim, no direction.\n\nAnd some moths go further. **Tiger moths answer with clicks of their own** -- a rapid train from a buckling plate of **cuticle** -- which can warn that the moth is toxic or flood the bat's ear at the instant its echo should arrive.\n\nWhich exposes the thing that makes this sense different from every other one in the curriculum. **A bat cannot look without shouting**, so it cannot look without being heard.\n\nAn eye is silent. A nose is silent. **Echolocation is the only sense that announces itself**, and that is the price of being able to see in the dark at all.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Right -- the moth has a head start measured in tens of metres.**\n\n| | **the moth hears the bat at** | **the bat hears the moth at** |\n| --- | --- | --- |\n| journeys | **one** | **two** |\n| what arrives | the call itself | a weak echo off a small body |\n| useful range | tens of metres | a few metres |\n\nSo a moth with one **nerve** cell in each ear is warned long before it is tracked, and the only decision left is *now* -- which is why moth evasion is a sudden **wing** fold and a dive with no aim at all. Some go further: **tiger moths answer with clicks**, a train of them from a buckling plate of **cuticle**, which can warn that the moth is toxic or arrive exactly when the echo should.\n\nAnd that exposes what makes this sense unlike any other in the curriculum. **A bat cannot look without shouting, so it cannot look without being heard.** An eye is silent. A nose is silent. **Echolocation is the only sense that announces itself**, and that is the price of seeing in the dark.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **the bat's middle ear**, with the three **bones** drawn as a chain and the **stapedius** gripping the last of them. Two bars beside it give the two ceilings on the loop -- what the air allows and what the muscle allows -- and the shorter bar is the one in charge.\n\nThings worth doing:\n\n- Start with the moth at **3 m** and the muscle at **200** a second. The air bar is short at **57** and the muscle bar is tall: **the air is in charge**, and the bat is waiting for echoes\n- Walk the moth in and watch the air bar grow. At **1 m** it is **172**, still under the muscle -- and somewhere between **0.9 m** and **0.8 m** the two bars pass each other\n- Go closer and the bars swap over. At **0.5 m** the air would allow **343** and the muscle gives **200** -- and the bat is now limited by a strip of tissue a few millimetres long\n- Hold the moth at **0.3 m** and drag the muscle dial instead. Every extra contraction a second is an extra look, right up to the air's **572** -- **this is the only place in the lesson where evolution could buy anything**\n- Now take the muscle down to **50** a second, which is an ordinary fast muscle. The bat is limited by it from **3.4 m** inwards, which is most of the hunt. **The terminal buzz would not exist**\n- Notice what never changes on either bar: the moth hearing the call. **No setting of either dial makes the bat quieter**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Some bats hunt moths by going quiet.**\n\nBarbastelle bats call at about **94 decibels** instead of 120 -- twenty-six decibels down, which is about **a four-hundredth** of the sound energy. Their echoes are just as feeble, so they detect moths at a much shorter range than a loud bat does.\n\nThey catch more moths than the loud bats do.\n\n**Why does a worse sensor win?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "The quiet call must be a better shape — a lower, longer sound that reflects off a moth's body more efficiently than a loud short one.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "Because the moth's warning shrinks faster than the bat's range does. A quiet bat is heard at a few metres instead of tens, so it arrives inside the moth's reaction distance.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**The call is worse in every way a physicist would measure. It wins because of who else is listening.**\n\nTurning the call down costs the bat and the moth differently, and that is the whole trick:\n\n| | **the bat's detection range** | **the moth's warning range** |\n| --- | --- | --- |\n| what the sound must do | out **and back** | **out** only |\n| so a quieter call | shrinks it | **shrinks it much faster** |\n| result | a shorter hunt | **no warning at all** |\n\nThe echo is a two-way journey off a small target, so it was always short-ranged. The warning was a one-way trip at full strength, so it was always long-ranged -- and when the bat turns the volume down, the long range collapses much further than the short one does.\n\nThe quiet bat gets close enough to strike before the moth knows anything is there. **It has traded sensing for stealth, and the trade is worth it because it was never sensing that limited the hunt -- it was being heard.**\n\nAnd that is where this Big Idea ends up, because all three of its Level 3 lessons are prices:\n\n| | **you want** | **you pay with** |\n| --- | --- | --- |\n| **L3P38** | a strong correction | **delay** -- one step halves the gain you may use |\n| **L3C38** | a steady reading | **time** -- ten times steadier costs a hundred times longer |\n| **L3B38** | to see in the dark | **being heard** -- the sense announces itself |\n\nThe first two are arithmetic. The third is not, and it is the one no amount of engineering removes: **an active sensor is a transmitter, and everything you can detect can detect you.**",
            options: [
                { id: 'cont', label: "See what the three lessons add up to", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the asymmetry is the whole trick.**\n\n| | **the bat's detection range** | **the moth's warning range** |\n| --- | --- | --- |\n| what the sound must do | out **and back** | **out** only |\n| so a quieter call | shrinks it | **shrinks it much faster** |\n| result | a shorter hunt | **no warning at all** |\n\nThe echo was always short-ranged, because it is a two-way journey off a small target. The warning was always long-ranged, because it is one way at full strength -- so turning the volume down collapses the long range much further than the short one.\n\n**The quiet bat has traded sensing for stealth, and it is worth it because sensing was never what limited the hunt. Being heard was.**\n\nWhich is where the Big Idea ends up, because all three Level 3 lessons are prices:\n\n| | **you want** | **you pay with** |\n| --- | --- | --- |\n| **L3P38** | a strong correction | **delay** -- one step halves the gain |\n| **L3C38** | a steady reading | **time** -- ten times steadier costs a hundred times longer |\n| **L3B38** | to see in the dark | **being heard** |\n\nThe first two are arithmetic. The third is not: **an active sensor is a transmitter, and everything you can detect can detect you.**",
            options: [
                { id: 'cont', label: "See what the three lessons add up to", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**The hunt is decided by a muscle a few millimetres long, and then given away by the shout that made it possible.**\n\n**What you found**\n\n- A bat's call leaves at about **120 dB** and the echo may be **20** -- a hundred decibels, a factor of **ten thousand million** in power -- so it must shut its own ears and open them again for every call\n- The **stapedius**, attached to the **stapes**, pulls stiff the chain of three **bones** in the middle ear a few milliseconds before each call and relaxes in time for the echo. You have one; it fires when you shout\n- At 200 calls a second it contracts and relaxes **200 times a second**, which almost no **mammal** **muscle** can do, because releasing and taking back calcium inside a fibre takes longer\n- So the loop has **two ceilings**: the air's **343 / (2 x distance)**, which rises as the bat closes, and the muscle's flat **200**. They cross at **0.86 m**, and inside that the hunt is limited by a strip of **tissue** rather than by the speed of sound\n- The moth hears the call after **one** journey while the bat hears the echo after **two**, off a small body -- so a moth with a single **nerve** cell per ear is warned long before it is tracked, and dives with no aim at all\n- **Barbastelle bats call at 94 dB instead of 120 and catch more moths**, because turning the volume down collapses the one-way warning far faster than the two-way echo. They traded sensing for stealth\n- **Still standing:** the stapedius is drawn here as an on-off shutter and is really a graded contraction matched to how loud the bat expects its own echo to be. And the moth's side is a sketch -- what its ear can actually resolve is a subject this lesson points at and does not open",
            options: [
                { id: 'done', label: "Complete Level 3 Biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- The Muscle That Deafens a Bat**\n\n**The takeaway.** A bat's call leaves at about **120 dB** and its echo may be **20** -- ten thousand million times less power -- so before every single call the **stapedius** contracts and pulls stiff the chain of **bones** in the middle ear so the shout cannot reach the inner ear, and relaxes in time for the echo. At 200 calls a second that **muscle** completes a full cycle 200 times a second, which almost nothing else in a **mammal** can do. So the loop has two ceilings: the air's **343 / (2 x distance)**, which rises as the bat closes in, and the muscle's flat **200** -- and they cross at **0.86 m**, so the last part of the hunt is limited by a strip of tissue rather than by the speed of sound. Then the moth, which L2B38 left out: it hears the call after **one** journey while the bat hears the echo after **two**, so it is warned long before it is tracked. **Barbastelle bats answer by calling at 94 dB and catching more moths** -- because making the call quieter collapses the warning far faster than the echo.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| the call | a pulse with a length | **120 dB against a 20 dB echo** | it would deafen the bat |\n| so the bat | -- | the **stapedius** shuts its ear | once per call |\n| how fast | -- | **200 times a second** | near the limit of muscle |\n| the rate ceiling | the echo's delay | **two ceilings** | they cross at 0.86 m |\n| inside 0.86 m | -- | **the muscle is in charge** | not the speed of sound |\n| the moth | an object | **hears the call one way** | warned before it is tracked |\n| so a quiet bat | -- | **catches more** | stealth beats range |\n\n**How the three lessons answer the Big Idea.** Each found a price. **L3P38**: a correction that arrives one step late halves the gain you may use, and two steps take it to 0.59 -- so a better sensor that is slower can be worse than a rough one that is quick. **L3C38**: a reading is a count, counts wobble by their own square root, and averaging them down costs the square of the improvement in time -- which is delay, which is gain. **L3B38**: a bat cannot look without shouting.\n\n**The one line to remember:** every way of making a sensing loop better takes payment somewhere else -- in delay, in time, or in being noticed -- and the last of those is the only one that no engineering has ever removed, because **an active sensor is a transmitter, and anything you can detect can detect you.**"
        }
    };
}
