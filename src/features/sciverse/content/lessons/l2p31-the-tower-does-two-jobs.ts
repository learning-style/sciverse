import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 31, physics.
 *
 * P31 said a water tower stores water high up, that gravity pulls it down, and that a
 * higher tower means more pressure. All true, and it hides the useful distinction: the
 * tower is TWO numbers doing TWO jobs, and they are not the same number.
 *
 *   pressure at a tap = height of the water SURFACE - height of the tap
 *
 * Measured in metres of water, the way L3P27 measured a swallow in centimetres of water,
 * so no conversion is needed to compare a pressure with a height. 1 m of water = 9.8 kPa
 * when a number in the usual units is wanted.
 *
 * The HEIGHT buys pressure and the VOLUME buys time, and widening the tank adds hours
 * and not one metre of pressure. But the two are not independent, which is the sting:
 * the surface falls as the tank drains, so the last of the storage is spent at the
 * lowest pressure -- and the highest tap in town loses its shower first.
 *
 * Worked: 30 m legs and a 10 m tank, so 40 m of water full and 30 m empty. A tap on the
 * 25 m floor gets 15 m full and 5 m when the tank is low, and 5 m is a dribble. A tap at
 * 45 m gets nothing at any time, which is why tall buildings have their own roof tanks.
 *
 * Frame of reference stated: every height is measured from the ground at the foot of the
 * tower, the pressure is what a tap feels with nothing flowing, and 'the surface' means
 * the top of the water in the tank rather than the top of the tank.
 *
 * Still standing: this is the pressure with the water STILL. Open a tap and the moving
 * water loses pressure to the pipe, so a running tap always reads less than this says,
 * and the lesson cannot yet say how much. And it is only the clean half of the question:
 * the water has to leave again, and gravity is far less obliging on the way out, which
 * is where L3P31 begins.
 */
export function getL2P31Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "P31 told you a **water tower** does two things: it **stores** water, and being high up it gives **pressure**. Both are true. The useful question is whether they are the same thing, because a town has to pay for each of them separately.\n\nHere is the tower. It stands on **legs 30 metres** high, and the tank on top is **10 metres** deep and **20 metres** across.\n\nAnd here is the move that makes the whole system readable. **Pressure from a column of water is just the height of that column**, so a pressure can be measured in **metres of water** and compared directly with a height -- no conversion and no formula. L3P27 does the same with a swallow, in centimetres of water. If a number in the usual units is wanted, **1 metre of water = 9.8 kilopascals**.\n\nSo:\n\n**pressure at a tap = height of the water surface - height of the tap**\n\nEvery height is measured from the ground at the foot of the tower. **The surface** means the top of the water, not the top of the tank -- and that distinction is about to matter, because the water level drops as the town drinks.\n\n| | **water surface** | **pressure at ground level** |\n| --- | --- | --- |\n| Tank full | **40 m** | **40 m of water**, or 392 kPa |\n| Tank empty | **30 m** | **30 m of water**, or 294 kPa |\n\nYour dials are **Height of the Tap**, in metres above the ground, and **Water Left in the Tank**, in metres of depth.\n\nNow the question the town has to answer. They want more water in storage. **Should they build the tank wider, or build the legs taller?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'wider', label: "Wider, if storage is what they want — width adds volume and nothing else, while taller legs add pressure and not one extra litre.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'taller', label: "Taller, because a taller tower holds more water and gives more pressure, so it improves both at once.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Taller legs add no water at all.** The legs are empty steel -- the water is in the tank on top. Raising the whole thing by 10 metres gives 10 more metres of pressure and **not one extra litre**.\n\nSo the two jobs come from two different measurements, and it is worth seeing how separate they are:\n\n| **what you change** | **storage** | **pressure** |\n| --- | --- | --- |\n| Legs 30 m to 40 m | **no change** | **+10 m of water** |\n| Tank 20 m across to 28 m | **double** | **no change** |\n| Tank 10 m deep to 20 m | double | +10 m, but only while it is full |\n\n**Height buys pressure. Volume buys time.** They are bought with different steel and they answer different questions -- *how hard does the shower run*, and *how long can the town last with the pumps off*.\n\nHow long, here? The tank is 20 m across and 10 m deep, so it holds about **3,100 cubic metres**. A town of 20,000 people using 150 litres each per day gets through **3,000 cubic metres a day**.\n\n**One day.** Which tells you what a water tower is really for. It is not a reservoir, it is a **buffer** -- it covers a power cut, a burst main, and the hour every evening when the whole town cooks at once and demand runs at three times what the pumps can send.\n\nAnd now the part that makes this more than two separate sums. **The two jobs are not independent**, because the surface falls as the storage is spent.",
            options: [
                { id: 'cont', label: "Why does that matter?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Right -- the legs are empty steel, so raising them adds pressure and not one extra litre**, while widening the tank doubles the storage and adds no pressure at all. **Height buys pressure. Volume buys time**, and they are bought with different steel.\n\nHow much time, here? The tank is 20 m across and 10 m deep, so it holds about **3,100 cubic metres**, and a town of 20,000 using 150 litres each gets through **3,000 cubic metres a day**. **One day.** So a tower is not a reservoir but a **buffer** -- for a power cut, a burst main and the evening hour when the whole town cooks at once.\n\n**And now the part that makes this more than two separate sums: the pressure you get depends on how much of the storage has already been used.** The two numbers are bought separately and then spent together.\n\nThe frame of reference first. Every height is measured from the **ground at the foot of the tower**. The pressure is what a tap feels **with nothing flowing**. And **the surface** is the top of the water, which drops by a metre for every metre of depth the town drinks.\n\nSo a tap does not have one pressure. It has a range, and the size of that range is the depth of the tank:\n\n| **where the tap is** | **tank full, surface 40 m** | **tank empty, surface 30 m** |\n| --- | --- | --- |\n| Ground level | **40 m** | **30 m** |\n| 12 m up, a 4-storey block | **28 m** | **18 m** |\n| 25 m up, an 8-storey block | **15 m** | **5 m** |\n| 38 m up | **2 m** | **nothing** |\n| 45 m up | **nothing** | **nothing** |\n\nRead the 25 m row twice. **Full, that tap has 15 metres of water behind it, which is a proper shower. Low, it has 5, which is a dribble.** A shower wants about **10 metres** to work at all.\n\nSo the person on the eighth floor does not lose their shower because the town ran out of water. **They lose it because the surface dropped ten metres while there were still three thousand cubic metres in the tank.** Everybody below them is perfectly fine, and nothing about the plumbing on the eighth floor is any different from the plumbing on the second.\n\n**The highest tap fails first and recovers last**, and that follows from subtracting one height from another.",
            options: [
                { id: 'work', label: "What about a building taller than the tower?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**It gets nothing, and the subtraction says so before anybody builds it.**\n\nA tap 45 metres up, with the surface at 40 metres:\n\n**40 m - 45 m = -5 m of water**\n\nA negative answer is not a weak flow. It means the water would have to travel **uphill** to arrive, and nothing in this system pushes. The water rises 40 metres up the pipe inside the building, stops, and sits there.\n\nWhich is why **every tall building has a pump of its own and a tank on its roof.** The city main delivers to the bottom of the building and the building lifts its own water the rest of the way. The city's job ends at the front door.\n\nAnd it explains a rule that otherwise looks arbitrary: **a water tower has to be taller than anything it serves, plus about ten metres for the shower.** Turn that round and it sets the height of the town:\n\n| **tower surface** | **tallest tap it can serve properly** |\n| --- | --- |\n| 30 m | **20 m**, about 6 storeys |\n| 40 m | **30 m**, about 9 storeys |\n| 60 m | **50 m**, about 16 storeys |\n\n**A town whose buildings outgrow its water tower has to start pumping**, and it will not be the tower that told them -- it will be the complaints from the top floors.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A town's tower has **40 m legs** and a **12 m** tank, so the surface runs between **52 m** full and **40 m** empty.\n\nA hospital has a tap on its top floor, **36 metres** above the ground, and the equipment there needs at least **10 metres of water** to work.\n\nIs the hospital safe?",
            options: [
                { id: 'right', label: "Only while the tank is above about two-thirds full: it gets 16 m full and 4 m empty, and it drops below 10 m once the surface falls under 46 m.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'always', label: "Yes, always — the tower is 52 m and the tap is 36 m, so there is 16 m of water behind it.", nextNodeId: 'math_wrong' },
                { id: 'never', label: "No, never — a 36 m tap needs a 36 m tower plus 10 m, which is 46 m, and the tank is only 12 m deep.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The answer is *sometimes*, and *sometimes* is the whole point of the question.**\n\nThe surface is not one number. It is anywhere between 52 m and 40 m, depending on how much the town has drunk since the pumps last filled the tank:\n\n| **surface** | **pressure at the 36 m tap** | |\n| --- | --- | --- |\n| 52 m, full | **16 m** | fine |\n| 46 m, half | **10 m** | exactly on the limit |\n| 40 m, empty | **4 m** | **not enough** |\n\nSo the hospital is fine while the tank is above about half, and not fine below it. **It has a supply that depends on what the rest of the town is doing.**\n\nThe *always* answer used the full surface and forgot that the full surface is temporary -- it is the one reading the tower spends the least time at, since the pumps top it up overnight and the town draws it down all day.\n\nThe *never* answer did the right sum with the wrong number. 36 + 10 = 46 m is exactly right as the surface you need. The mistake is reading the tank depth as if it had to supply that 46 m by itself, when the legs supply 40 of it and the tank only has to make up the last 6.\n\n**And this is why a hospital does not rely on the town's tower.** It keeps its own tank and its own pump, for the same reason the tall building does -- not because the town's water is bad, but because **the town's pressure is a number that moves and nobody tells you where it is.**",
            options: [
                { id: 'retry', label: "Sometimes — and the surface is what decides.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is the tower beside a building, drawn to one scale, with the **water surface** marked as a line across both. The pressure at the tap is the gap between that line and the tap, read straight off in metres.\n\nThings worth doing:\n\n- Start with the tap at **25 m** and the tank **full at 10 m** deep. The surface is at 40 m, the gap is **15 m**, and the verdict says the shower works\n- Now take **Water Left in the Tank** down to zero without touching the tap. The surface falls to 30 m and the gap closes to **5 m**. **Nothing moved except the line**, and the shower stopped\n- Which is the thing to see. The tap did not move, the pipe did not change, and the tower is still standing there full of steel. **The only thing that failed is a subtraction**\n- Put the tank back to full and raise the tap instead. Somewhere around **30 m** the verdict changes, and at **40 m** the gap reaches zero -- the water reaches exactly that high and stops\n- Go past it, to **45 m**, and the number goes **negative**. Watch what the picture does: the water in the riser sits below the tap and the verdict reads that no water arrives\n- Then find the pair of settings that put the gap at exactly **10 m**, the least a shower will take. There are many, and that is the useful part: **a low tap with an empty tank and a high tap with a full one are the same shower**\n- Leave the dials alone and watch the surface line. **It is the only thing in the drawing that the town can change by the minute**",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A town has pressure complaints from its highest streets every evening between six and eight o'clock. By morning everything is fine again, and the pipes have been checked and are sound.\n\nThe council proposes **building a second tower the same size next to the first**, to double the storage.\n\nWill that fix the evening complaints?",
            options: [
                { id: 'no', label: "No — doubling the storage slows how fast the surface falls, but the pressure still comes from the surface height, and a second tower of the same height cannot raise it.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'yes', label: "Yes — twice the water means the tank does not run low, so the pressure stays high all evening.", nextNodeId: 'checkpoint_wrong' },
                { id: 'pipes', label: "No — the problem must be the pipes, since the storage and the pressure are both unchanged in the evening.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**A second tower of the same height buys time, and time was never the problem.**\n\nIt is worth being careful here, because the *yes* answer is half right and the half it gets right is the half that does not matter.\n\nTwice the storage really does mean the surface falls **half as fast**. But look at where the two towers end up by eight o'clock. They are connected, so they share a surface, and the town has drawn the same number of cubic metres either way:\n\n| | **one tower** | **two towers** |\n| --- | --- | --- |\n| Water drawn, six to eight | 400 m³ | 400 m³ |\n| Depth lost | **1.3 m** | **0.6 m** |\n| Surface at eight o'clock | **38.7 m** | **39.4 m** |\n| Pressure at a 30 m tap | **8.7 m** | **9.4 m** |\n\n**Seven-tenths of a metre**, for a second tower. The complaints are coming from taps around 30 m up, which need 10 m and are getting 9, and 9.4 is still not 10.\n\n**Raising the existing tower by 3 metres would fix it completely and cost a fraction as much**, because pressure is bought with height and the town kept trying to buy it with volume.\n\nAnd the *pipes* answer is worth taking seriously, because it is the right instinct applied to the wrong lesson. Something **is** different in the evening -- everyone is using water at once. That drags the surface down, and it also costs pressure in the pipes themselves, which this lesson has not counted at all. **Both effects point the same way, and so far only one of them has a number.**",
            options: [
                { id: 'retry', label: "Volume buys time; only height buys pressure.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the arithmetic makes it brutal.** Two towers share one surface, and the town draws the same water either way:\n\n| | **one tower** | **two towers** |\n| --- | --- | --- |\n| Water drawn, six to eight | 400 m³ | 400 m³ |\n| Depth lost | **1.3 m** | **0.6 m** |\n| Surface at eight o'clock | **38.7 m** | **39.4 m** |\n| Pressure at a 30 m tap | **8.7 m** | **9.4 m** |\n\n**Seven-tenths of a metre for a whole second tower**, and the taps that are complaining need ten metres and would still be getting nine.\n\n**Raising the existing tower by 3 metres fixes it outright**, and it is far cheaper. The council kept trying to buy pressure with volume because P31 described the tower as one thing.\n\nSo the honest statement of what a tower is:\n\n| **the legs** | sell **pressure**, and they never run out of it |\n| --- | --- |\n| **the tank** | sells **time**, and every hour of it is spent by lowering the pressure |\n\nAnd there is a real tension in that second row, which is why towers are the shape they are. **A deep tank stores more and swings the pressure more**; a shallow wide tank stores the same and holds its pressure steadier, but costs far more steel per cubic metre. Real towers are a compromise, and the depth of the tank is exactly the size of the pressure swing the town has agreed to live with.",
            options: [
                { id: 'disc', label: "The surface is the whole story!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that P31's water tower is two numbers doing two jobs, and that spending one of them costs you the other.**\n\n- **Pressure from a column of water is the height of that column**, so a pressure can be measured in **metres of water** and compared with a height directly -- no conversion. **1 m of water = 9.8 kPa** when a number is wanted, and L3P27 measures a swallow the same way\n- **pressure at a tap = height of the water surface - height of the tap**, with every height measured from the ground at the foot of the tower, and nothing flowing\n- **The surface is the top of the water, not the top of the tank**, and that is the distinction the whole lesson turns on\n- **The legs buy pressure and the tank buys time.** Taller legs add 10 m of pressure and **not one litre**; a wider tank doubles the storage and adds **no** pressure\n- The tank here holds **3,100 m³** and the town drinks **3,000 m³ a day**, so a tower is **one day** of water -- a **buffer** for a power cut, a burst main and the evening peak, not a reservoir\n- **But the two are not independent**, because the surface falls as the storage is spent. A tap 25 m up gets **15 m** with the tank full and **5 m** with it empty, and a shower needs about **10**\n- So **the highest tap fails first and recovers last**, while everybody below it is fine and nothing about its plumbing is different\n- **A negative answer means no water at all.** A tap at 45 m with the surface at 40 gets **-5 m**: the water rises 40 m up the riser and stops. Which is why **every tall building pumps its own water and keeps a tank on the roof**\n- Turned round, it sets the town's skyline: a **40 m** surface serves a tap at **30 m**, about nine storeys, and no higher\n- **And volume cannot be substituted for height.** A second identical tower halves the rate the surface falls and buys the complaining taps **0.7 m**, when they are a whole metre short. **Raising the existing tower by 3 m fixes it, for a fraction of the money**\n- **Still standing:** this is the pressure with the water **still**. Open a tap and the moving water loses pressure to the pipe it is moving through, so a running tap always reads less than this lesson says -- and nothing here can yet say how much less, which is why the evening complaints have two causes and only one of them has a number. And this is only the clean half of the question. **The water has to leave again**, and gravity turns out to be far less obliging on the way out, which is where L3P31 begins.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Physics Complete -- How Do Cities Move Water and Waste?**\n\nP31 said a tower stores water and gives pressure. This one separates the two and finds they are bought with different steel and spent together.\n\n**Summary Table:**\n| | P31 said | L2P31 says |\n| --- | --- | --- |\n| What a tower is | a store **and** a pressure source | **two numbers, two jobs** |\n| The unit | -- | **metres of water**: 1 m = 9.8 kPa |\n| The rule | higher means more pressure | **surface height - tap height** |\n| Taller legs | more pressure | +10 m of pressure, **no extra water** |\n| A wider tank | more storage | double the storage, **no extra pressure** |\n| How long it lasts | a gravity battery | **3,100 m³ against 3,000 a day: one day** |\n| The catch | -- | the surface **falls** as the storage is spent |\n| A tap 25 m up | -- | **15 m** full, **5 m** empty, and 10 is the minimum |\n| A tap 45 m up | -- | **-5 m**: no water, ever |\n| A second tower | -- | buys **0.7 m**; 3 m of extra height fixes it |\n\n**What comes next:** this lesson counted the water coming in. C31 said chemistry cleans the water that goes back out -- and L2C31 asks the question underneath that: what is actually wrong with the water a city returns, given that it looks like nothing more than dirty water?\n\n**The one line to remember:** the pressure at any tap in a town is just the height of the water surface above it, so a tower's legs sell pressure and its tank sells time -- and because the surface sinks as the town drinks, the two are spent together, which is why the highest tap in town loses its shower while there are still three thousand cubic metres overhead.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
