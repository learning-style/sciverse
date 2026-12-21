import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 32, physics.
 *
 * P32 said large particles fall fast because 'gravity wins easily' and PM2.5 floats
 * because 'air resistance beats gravity'. That is the simplification, and it is a
 * picture of a contest with a winner. There is no winner. A falling particle speeds up
 * only until the drag it meets equals its weight, and from then on the two are EXACTLY
 * equal for the rest of the fall -- which is what terminal velocity means. For a 1 um
 * particle the balance is struck in about three millionths of a second, so the contest
 * is over before it has begun.
 *
 * What differs between a big particle and a small one is not who wins but the SPEED at
 * which the two balance, and that speed goes as the SQUARE of the size:
 *
 *   time to settle = height to fall / settling speed
 *
 * So the same 2.5 m of room takes 8 seconds for a 100 um grain of grit, 14 minutes for a
 * 10 um speck, 3.7 hours for a 2.5 um particle and nearly a day for a 1 um one. Four
 * times the size is sixteen times the speed, exactly, and a learner can check that
 * against the table rather than take it on trust.
 *
 * The decision: sweeping a floor throws up everything at once, and waiting clears the
 * grit and never clears the PM2.5 -- which is why the small stuff has to be filtered or
 * vented out rather than waited out.
 *
 * Frame of reference stated: the settling speed is the steady downward speed in STILL
 * air, the height is from where the particle starts to the floor, and 'settled' means it
 * has landed rather than merely slowed.
 *
 * Still standing: the speeds are measured, not worked out -- the formula behind them is
 * Level 3's. It assumes perfectly still air, and a real room has draughts and people
 * walking about, which is the difference between a calculation and a bad day. And the
 * size-squared rule itself starts to fail below about a micrometre, where the air stops
 * behaving like a smooth fluid, which is where L3P32 begins.
 */
export function getL2P32Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "P32 described falling particles as a contest. **Large particles fall fast -- gravity wins easily. PM2.5 floats for days -- air resistance beats gravity.**\n\nThat picture is memorable and it is wrong in a way worth fixing, because the correction is the whole of this lesson.\n\nStart with a particle let go in still air. At the instant it is released it is not moving, so the air is not pushing back on it at all, and it accelerates. As it speeds up, the **drag** -- the push of the air it is shoving out of the way -- grows. And drag grows with speed, so there is a speed at which the drag has grown until it exactly equals the particle's **weight**.\n\nAt that speed the two forces cancel, nothing is left over, and the particle stops accelerating. It falls the rest of the way at a steady speed.\n\n**That speed is called the terminal velocity**, and here is the part that undoes P32's picture:\n\n**From that moment on, the two forces are exactly equal -- for a grain of grit and for a speck of smoke alike.**\n\nNeither one wins. A big particle is not falling fast because gravity is beating the air; it is falling fast because it takes a *high* speed to make the drag big enough to match its weight. A tiny particle balances at a *low* speed. **Same balance, different speed.**\n\nAnd the balance is struck almost instantly. For a particle a **micrometre** across -- a millionth of a metre, the unit this whole subject is measured in -- it takes about **three millionths of a second**. The contest P32 described is over before it starts.\n\nYour dials are **Particle Size**, in micrometres, and **Height It Must Fall**, in metres.\n\nSo if the forces always balance, what is actually different about a small particle?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'speed', label: "The speed at which they balance — a small particle needs far less speed to make the drag match its weight, so it settles slowly.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'weaker', label: "Gravity pulls less on a small particle, so the air has an easier time holding it up and it stays floating.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Gravity does pull less on a small particle -- and the air also pushes back less on it, and those two do not shrink at the same rate.** That mismatch is the real answer, and it is why the sizes behave so differently.\n\nThink about what happens when you shrink a particle to half its width:\n\n| | **what it does** |\n| --- | --- |\n| Its **weight** | falls to **an eighth**, because weight follows volume and volume follows width cubed |\n| The **drag** on it at a given speed | falls only to **a half**, because drag follows how wide it is |\n\n**Weight collapses faster than drag does.** So the small particle arrives at the balance point with far less weight to match, and it matches it at a much lower speed.\n\nWork that through and it gives a rule you can use, which is the one thing from this lesson worth memorising:\n\n**The settling speed goes as the SQUARE of the size.**\n\nSo doubling the width is **four** times the speed, and ten times the width is **a hundred** times the speed. And that rule tells you how any two sizes **compare**. What it cannot tell you is how fast **any one** of them actually goes -- for that, somebody has to go and measure a particle, once, with a stopwatch.\n\n**So here is the measurement, and it is the only one in this lesson.** Release a 10 micrometre particle at head height, 2.5 metres up, in a sealed box of still air, and time it to the floor. It takes **830 seconds**, which is just under fourteen minutes. A speed is a distance over a time, so:\n\n**2,500 mm / 830 s = 3.0 mm/s**\n\n**That figure is not worked out anywhere in this lesson, and it cannot be.** It came off a stopwatch. Everything else in the table is that one measurement scaled by the square of how many times bigger or smaller the particle is:\n\n| **particle size** | **from the measured speed** | **settling speed** |\n| --- | --- | --- |\n| **100 micrometres**, a grain of grit | 10 times bigger: 3.0 x 10 x 10 | **300 mm/s** |\n| 20 micrometres | 2 times bigger: 3.0 x 2 x 2 | 12 mm/s |\n| **10 micrometres**, the PM10 limit | **the measured speed** | **3.0 mm/s** |\n| 2.5 micrometres, the PM2.5 limit | 4 times smaller: 3.0 / (4 x 4) | 0.19 mm/s |\n| **1 micrometre** | **10 times smaller: 3.0 / (10 x 10)** | **0.030 mm/s** |\n\n**The last row is the whole rule in one line.** A 1 micrometre particle is **ten times smaller** than a 10 micrometre one. Ten times ten is **a hundred**. So its speed is **3.0 / 100 = 0.030 mm/s** -- divided by a hundred, not by ten.\n\n**Now the fair question: what if the stopwatch had said something else?**\n\nSuppose a better experiment came back with 600 seconds instead of 830. Then the measured speed is 2,500 / 600 = **4.2 mm/s**, and **every single row moves with it** -- 100 micrometres becomes 420 mm/s, 1 micrometre becomes 0.042 mm/s. Not one number in the table survives.\n\n**And the lesson is completely unharmed, because none of its claims were about the numbers.** 100 micrometres is still a hundred times faster than 10 micrometres. 1 micrometre is still a hundred times slower. Grit still lands in seconds and smoke still takes most of a day.\n\n**The stopwatch sets the scale; the squaring sets the shape, and only the shape is physics you can reason to.** That is the honest division of labour at this level -- and it is also why L3P32, which can work the 3.0 out from the stickiness of the air instead of timing it, is a genuinely different kind of lesson rather than a more accurate one.",
            options: [
                { id: 'cont', label: "So how long does each one take to land?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Exactly right -- and the reason the speeds differ so wildly is that weight and drag do not shrink together.**\n\nHalve a particle's width and its **weight** falls to an eighth, because weight follows volume and volume follows width cubed. But the **drag** on it at a given speed falls only to a half, because drag follows how wide it is. **Weight collapses faster than drag**, so a small particle reaches the balance point with much less weight to match and matches it at a much lower speed.\n\nThat gives the rule worth memorising: **the settling speed goes as the SQUARE of the size.** Double the width and the speed is **four** times; ten times the width and it is **a hundred** times.\n\nBut that rule only ever tells you how two sizes **compare**. To put a real number on any one of them, somebody has to measure a particle once -- and exactly one measurement is used in this lesson. Release a 10 micrometre particle 2.5 metres up in still air and it reaches the floor in **830 seconds**, so **2,500 mm / 830 s = 3.0 mm/s**.\n\n**That one figure sets the scale and the squaring does the rest.** A 1 micrometre particle is **ten times smaller**, ten times ten is **a hundred**, so **3.0 / 100 = 0.030 mm/s**. If the stopwatch had read differently every speed below would move with it -- and every *ratio* between them would stay exactly where it is.\n\nNow the frame of reference, because this only holds under one condition. The **settling speed** is the steady downward speed **in still air**. The **height** is from where the particle starts down to the floor. And **settled** means landed, not merely slowed.\n\nSo the quantity anyone actually wants is a time, and it is a division:\n\n**time to settle = height to fall / settling speed**\n\nTake an ordinary room, **2.5 metres** from head height to the floor:\n\n| **particle size** | **settling speed** | **time to fall 2.5 m** |\n| --- | --- | --- |\n| 100 micrometres | 300 mm/s | **8 seconds** |\n| 20 micrometres | 12 mm/s | 3.5 minutes |\n| **10 micrometres** | 3.0 mm/s | **14 minutes** |\n| **2.5 micrometres** | 0.19 mm/s | **3.7 hours** |\n| 1 micrometre | 0.030 mm/s | **23 hours** |\n\n**The same two and a half metres takes eight seconds or a whole day, and nothing has changed but the size.** That one table is what P32 was gesturing at when it said tiny particles float for days.",
            options: [
                { id: 'work', label: "What does that mean in a real room?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**It means that waiting works for some of what you stirred up and never works for the rest.**\n\nSweep a dusty floor and you throw everything into the air at once -- grit, dust, soot, the lot. Then stop, stand still, and wait. Here is what the clock does:\n\n| **after** | **what has landed** | **what is still airborne** |\n| --- | --- | --- |\n| 1 minute | everything above about **30 micrometres** | all the rest |\n| 15 minutes | everything above **10 micrometres** | **PM10 and smaller** |\n| 4 hours | everything above about **2.5 micrometres** | **PM2.5 and smaller** |\n| a whole day | down to about **1 micrometre** | still the finest |\n\n**So the visible part of the problem removes itself and the invisible part does not.** The dust you can see settling in a sunbeam is the coarse stuff; what you cannot see is still there tomorrow.\n\nAnd this explains a disagreement that otherwise sounds like an argument about nothing. **Sweeping and vacuuming make air quality worse for hours**, because they put settled particles back into the air -- and the fine ones do not come back down within the afternoon. A damp cloth does not, because the water keeps the particles stuck together, and a stuck-together clump is a bigger particle, which the squaring rule then settles out a hundred times faster.\n\n**Making particles bigger is the only fast way to get rid of them.** That is also what rain does to a smoggy city, and why a still, dry week is when the air gets bad.\n\nSo the honest advice falls out of a division: **for anything under a few micrometres, waiting is not a plan.** It has to be filtered out or blown out, because it is not going to land.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A woodworking shop makes sawdust. The coarse dust is about **40 micrometres** and settles at **48 mm/s**.\n\nThe fine dust from sanding is about **4 micrometres**.\n\nUsing the squaring rule, how fast does the fine dust settle, and how long does it take to fall the **3 metres** from the bench to the floor?",
            options: [
                { id: 'right', label: "About 0.48 mm/s and about 1.7 hours — the size dropped by ten, so the speed drops by a hundred, and 3,000 mm divided by 0.48 mm/s is roughly 6,250 seconds.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'ten', label: "About 4.8 mm/s and about 10 minutes — the size dropped by ten, so the speed drops by ten as well.", nextNodeId: 'math_wrong' },
                { id: 'same', label: "About 48 mm/s and about a minute — the sawdust is the same material, so it falls at the same speed whatever the size.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The size dropped by ten, so the speed drops by a hundred.** That is the whole force of the squaring, and dividing by ten instead is the commonest slip in this subject:\n\n**48 mm/s / 100 = 0.48 mm/s**\n\n**3,000 mm / 0.48 mm/s = 6,250 seconds, which is about 1.7 hours**\n\nAgainst the coarse dust's 3,000 / 48 = **63 seconds**. **A minute against nearly two hours**, from one shop, one material and one bench.\n\nThe *same material* answer is worth taking seriously, because it is true of something else and that is what makes it tempting. **Drop a large and a small stone and they land together** -- which is the famous result, and it holds because for a stone the air hardly matters at all. For a particle this small the air is the only thing that matters, so the result is reversed: **size decides everything, and the material barely registers.**\n\nAnd there is a real consequence for the shop. The coarse dust is a **housekeeping** problem -- it lands, you sweep it up. The fine dust is a **breathing** problem, because it is still in the air when the next shift arrives, and no amount of waiting changes that. The two need completely different answers:\n\n| | **coarse, 40 micrometres** | **fine, 4 micrometres** |\n| --- | --- | --- |\n| Lands in | about **a minute** | nearly **two hours** |\n| Where it ends up | on the floor | **in a lung** |\n| What helps | a brush | **extraction at the tool** |\n\n**Extraction at the tool** means catching it where it is made, before it has a chance to spread -- because once it is in the room's air, the squaring rule says you have lost.",
            options: [
                { id: 'retry', label: "Ten times smaller is a hundred times slower.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture shows one particle released at the top of a room, with the two forces drawn on it as **arrows of equal length**, and a clock running as it falls.\n\nThings worth doing:\n\n- Start at **10 micrometres** falling **2.5 metres**. The two arrows are the same length from the first moment you can see them, and the clock reads about **14 minutes**\n- Now look at the arrows rather than the clock. **They stay equal at every size.** Take the dial to 100 micrometres and both arrows get longer together; take it to 1 micrometre and both get shorter together. **Neither one ever wins**\n- Which is the point P32 got wrong. The arrows are not fighting. **The particle has already found the speed that makes them match**, and that speed is the only thing changing\n- Now use the squaring. Set **2.5 micrometres** and read the clock: about **3.7 hours**. Then set **10** -- four times bigger -- and the clock reads **14 minutes**, which is 3.7 hours divided by 16\n- Try it again with a bigger step. **1 micrometre** against **10**: ten times the size, and the clock goes from about **23 hours** to 14 minutes, which is a hundredfold\n- Then hold the size at **2.5 micrometres** and change **Height It Must Fall** instead. Halving the height halves the time, and that is all it does. **Height is an ordinary division; size is a squared one**\n- And find the setting where the clock first passes **one hour**. It is at about **5 micrometres**, which is a useful thing to carry around: **below about five micrometres, nothing lands within the hour**",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A school is sold an air cleaner advertised as removing **99% of particles down to 10 micrometres**.\n\nThe salesperson points out, correctly, that 10 micrometres is the PM10 limit.\n\n**Is that a useful machine, and what does the rating not tell you?**",
            options: [
                { id: 'useless', label: "Barely — 10 micrometres settles out by itself in about 14 minutes, so the machine is doing a job gravity already does, and the rating says nothing about the sizes that never land.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'good', label: "Yes — PM10 is the official limit, so a machine that clears PM10 is clearing exactly what the law cares about.", nextNodeId: 'checkpoint_wrong' },
                { id: 'bigger', label: "No — it should be rated for larger particles than 10 micrometres, since those are the heaviest and do the most damage.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**The rating describes the half of the problem that solves itself.**\n\nGo back to the table. A 10 micrometre particle falls 2.5 metres in **14 minutes** without any help at all. So a machine whose guarantee stops there is guaranteeing to do, faster, a job the floor was always going to do:\n\n| **size** | **lands by itself in** | **does a machine help?** |\n| --- | --- | --- |\n| 100 micrometres | **8 seconds** | pointless |\n| 10 micrometres | **14 minutes** | barely worth it |\n| 2.5 micrometres | **3.7 hours** | **yes** |\n| 1 micrometre | **23 hours** | **this is the whole job** |\n\n**A rating that stops at 10 micrometres is silent about every size that actually needs removing.** It is not a lie -- it is a true statement about the easy part.\n\nAnd the *larger particles do the most damage* answer has it backwards in a way this Big Idea is built on. **Heavier is not more dangerous here, it is less**, because a heavy particle removes itself in seconds and because -- as B32 will show -- the big ones are caught before they get far into you. **The dangerous sizes are dangerous precisely because they are the ones that stay.**\n\nSo the question to ask about any air cleaner is not what its best number is but **how far down its rating goes.** The honest ones are rated at a much smaller size, and L3P32 explains why the size they choose is **0.3 micrometres** rather than the smallest they can manage -- which turns out to be one of the more surprising results in this subject.",
            options: [
                { id: 'retry', label: "The rating covers the part that settles itself.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- it guarantees the easy half.**\n\n| **size** | **lands by itself in** | **does a machine help?** |\n| --- | --- | --- |\n| 100 micrometres | **8 seconds** | pointless |\n| 10 micrometres | **14 minutes** | barely worth it |\n| 2.5 micrometres | **3.7 hours** | **yes** |\n| 1 micrometre | **23 hours** | **this is the whole job** |\n\n**A rating that stops at 10 micrometres is silent about every size that actually needs removing.** It is not a false claim; it is a true claim about the part of the problem that was never the problem.\n\nSo the useful question about any air cleaner is **how far down its rating goes**, and the honest ones quote a much smaller size. L3P32 explains why the size they choose is **0.3 micrometres** rather than the smallest they can manage -- which is a genuinely strange choice until you see the reason.\n\nAnd notice what this lesson has quietly done to the phrase *air quality*. The thing that makes air bad is not an amount of dirt. **It is a distribution of sizes**, and the sizes behave so differently that two rooms with the same total weight of particles in them can be completely different places to breathe. **One number cannot describe it**, which is why the measurements are always quoted with a size attached -- PM10, PM2.5 -- rather than as a single figure.",
            options: [
                { id: 'disc', label: "It is a distribution of sizes, not an amount of dirt!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that P32's contest has no winner, and that what really differs between particle sizes is the speed at which the two forces balance.**\n\n- A released particle accelerates until the **drag** has grown to equal its **weight**, and then stops accelerating. That steady speed is the **terminal velocity**\n- **From then on the two forces are exactly equal**, for a grain of grit and a speck of smoke alike. A big particle falls fast because it takes a **high** speed to make the drag match its weight, not because gravity is winning\n- And the balance is struck almost at once -- about **three millionths of a second** for a particle one **micrometre** across. **The contest is over before it starts**\n- Halve a particle's width and its **weight** falls to an eighth (volume follows width cubed) while the **drag** falls only to a half (drag follows width). **Weight collapses faster than drag**, so a small particle balances at a far lower speed\n- Which gives the rule: **the settling speed goes as the SQUARE of the size.** Four times the size is **sixteen** times the speed: 3.0 mm/s at 10 micrometres becomes 3.0 / 16 = **0.19 mm/s** at 2.5\n- **time to settle = height to fall / settling speed**, with the speed measured in **still air**. Across an ordinary 2.5 m room: **8 seconds** at 100 micrometres, **14 minutes** at 10, **3.7 hours** at 2.5, and **23 hours** at 1\n- **So the visible half of the problem removes itself and the invisible half does not.** Dust settling in a sunbeam is the coarse part; the fine part is still there tomorrow\n- Which is why **sweeping makes the air worse for hours** and a damp cloth does not. Water sticks particles into clumps, and a clump is a bigger particle -- **making particles bigger is the only fast way to get rid of them**, which is also what rain does to a smoggy city\n- Ten times smaller is **a hundred** times slower, not ten: sawdust at 40 micrometres lands in **63 seconds** and at 4 micrometres takes **1.7 hours**. One bench, one material, and a housekeeping problem against a breathing problem\n- **Size decides everything and the material barely registers**, which is the reverse of dropping two stones -- for a stone the air hardly matters, and for a particle this small the air is all that matters\n- **An air cleaner rated down to 10 micrometres guarantees the easy half**, because 10 micrometres lands by itself in 14 minutes. The question to ask is **how far down the rating goes**\n- And *air quality* is therefore not an amount of dirt but **a distribution of sizes** -- two rooms holding the same weight of particles can be entirely different places to breathe, which is why the measurement always carries a size: **PM10, PM2.5**\n- **Still standing:** the **3.0 mm/s** was **timed, not worked out** -- one particle, one stopwatch, and every other speed in the lesson scaled from it. So this level can tell you that one size is a hundred times slower than another and cannot tell you why either of them is as fast as it is. **Changing that measurement would change every number here and no conclusion.** Producing it from the stickiness of the air, instead of timing it, is L3P32's job. It assumes **perfectly still air**, and a real room has draughts, radiators and people walking about, which is the gap between this calculation and a bad day. And **the squaring rule itself begins to fail below about a micrometre**, where a particle gets small enough that the air stops behaving like a smooth fluid and starts behaving like what it really is -- separate molecules with gaps between them. A real 1 micrometre particle settles at nearer **0.035 mm/s** than 0.030, so its 23 hours is really about **20** -- the bottom row of the table is already **15%** optimistic. That is where L3P32 begins, and the answer there is stranger than *smaller is slower*.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Physics Complete -- How Does Air Quality Affect Breathing?**\n\nP32 described a contest between gravity and the air. This one shows the contest is always a draw, and that the only thing which varies is the speed at which it is drawn.\n\n**Summary Table:**\n| | P32 said | L2P32 says |\n| --- | --- | --- |\n| Big particles | **gravity wins** | the forces **balance at a high speed** |\n| Small particles | **air resistance wins** | the forces **balance at a low speed** |\n| Who wins | one or the other | **neither, ever** |\n| How fast the draw happens | -- | about **3 millionths of a second** at 1 micrometre |\n| Why size matters | -- | weight follows **width cubed**, drag follows **width** |\n| Where the speeds come from | -- | **one timed fall** at 10 micrometres, scaled by the square |\n| The rule | -- | settling speed goes as the **square of the size** |\n| The sum | -- | **height / settling speed** |\n| 2.5 m of room | -- | **8 s**, **14 min**, **3.7 h**, **23 h** |\n| Sweeping | -- | makes it worse for **hours** |\n| Getting rid of it fast | -- | make the particles **bigger** |\n\n**What comes next:** every particle in this lesson was treated as something that already exists and merely has to be moved. C32 said that is not how the worst of it arrives -- some pollutants are **made in the air**, out of sunlight and exhaust, after the vehicle has gone. L2C32 takes that up and finds something nobody expects: **the worst place for the pollutant a city makes is not the city.**\n\n**The one line to remember:** a falling particle finds the speed at which drag exactly equals its weight and then holds it, so nothing ever wins -- and because weight shrinks with width cubed while drag shrinks only with width, that speed goes as the square of the size, which is why the same two and a half metres takes eight seconds for grit and a full day for smoke.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
