import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 31, physics.
 *
 * L2P31 ended by admitting it had only done the clean half: 'the water has to leave
 * again, and gravity is far less obliging on the way out.' This is that half, and it
 * ends by contradicting P31's proudest claim -- that waste needs no pumps.
 *
 * The mechanism is one structural difference. A water main is FULL and PRESSURISED, so
 * it can run over a hill: pressure carries it up the far side. A sewer is an OPEN
 * CHANNEL, with a free surface open to the air (L3P18 owns the river version of this),
 * so the only thing moving it is the slope of that surface. A sewer therefore cannot
 * climb, anywhere, ever -- and depth once spent is never recovered.
 *
 *   fall = length x slope
 *
 * The slope cannot be zero, because the flow must stay fast enough (about 0.6 m/s) to
 * carry solids rather than let them settle: the SELF-CLEANSING velocity. The minimum
 * slope that achieves it is an empirical design table, and the lesson says so -- but its
 * trend is derivable, because a bigger pipe has more cross-section per unit of wetted
 * wall and so drags less for the same speed. 200 mm needs 1 in 250; 900 mm needs 1 in
 * 2,174.
 *
 * Against a practical trench depth of 6 m, a 200 mm sewer reaches the limit in 1.5 km
 * and a 900 mm one in 13 km. So the decision is to go up a pipe size, which buys back
 * depth -- and trunk sewers grow downstream for TWO reasons, volume and slope relief,
 * where only the first is usually mentioned.
 *
 * The limit: the fall accumulates without bound, so no pipe size saves a flat enough
 * city. Every one of them pumps. P31 said no pumps were needed for waste.
 *
 * Frame of reference stated: depth is measured from the ground surface down to the pipe
 * invert, slope is fall divided by horizontal length, and 'the fall' is cumulative from
 * the head of the run rather than between manholes.
 *
 * Still standing: the minimum-slope table is measured design practice, not derived here,
 * and it assumes a pipe running part-full at its design flow with ordinary sewage. And
 * nothing here says what the sewage is DOING during the journey the slope sets, which is
 * exactly what L3C31 picks up -- the time this lesson computes is the time that lesson
 * spends.
 */
export function getL3P31Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P31 stopped halfway and said so: **the water has to leave again, and gravity is far less obliging on the way out.**\n\nThat sounds like a throwaway line. It is the whole of this lesson, and it comes from one structural difference between the two pipes.\n\n**The drinking main is full and under pressure.** Water fills it corner to corner, and the pressure L2P31 measured is pushing everywhere at once. So that pipe can go **over a hill**: the water climbs the near side because the pressure behind it is greater than the weight of the column in front. A pressurised pipe does not care about the shape of the ground.\n\n**A sewer is not full and not pressurised.** It runs part-full, with air above the water and a **free surface** open to the atmosphere -- an **open channel**, which is what L3P18's river is. And an open channel has only one thing moving it: **the slope of its own surface.**\n\nSo:\n\n**A sewer cannot climb. Not over a hill, not over a bump, not for one metre.**\n\nEvery metre of a sewer must be lower than the metre before it. And since the pipe is buried, that has a consequence you can calculate:\n\n**fall = length x slope**\n\nwith slope the drop divided by the horizontal distance. Depth is measured from the **ground surface** down to the bottom of the pipe, and **the fall is cumulative** -- it adds up from the start of the run, and nothing ever gives it back.\n\nYour dials are **Pipe Diameter**, in millimetres, and **Distance Across the City**, in kilometres.\n\nSo here is the question. Flat ground, a city 6 kilometres across. **Why not simply lay the sewer flat and save all that digging?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'slow', label: "Because a flat pipe has nothing to drive the flow, so the water would barely move — and anything solid in it would settle out and block the pipe.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'fine', label: "You could — water finds its own level, so it would still work its way along, just more slowly.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**It would work its way along, and that is exactly the failure.** The water is not the problem. What the water is carrying is.\n\nSewage is not a liquid. It is a liquid with **solids suspended in it**, and those solids are only suspended because the flow is turbulent enough to keep lifting them. Slow the flow down and they do what anything denser than water does: **they settle.** Once a layer has settled it narrows the pipe, which slows the flow further, which settles more. The pipe silts up and then it blocks.\n\nSo a sewer has a speed it must not go below, and it has a name: the **self-cleansing velocity**. Design practice puts it at about **0.6 metres per second** -- roughly walking pace for a toddler. Below that, the pipe is storing its contents instead of carrying them.\n\nAnd that minimum speed is what forbids a flat pipe, because **the only thing producing speed is the slope.** Lay it flat and the velocity is zero.\n\n**Which is the whole trap of this subject.** A sewer looks like a pipe problem and it is a **slope** problem, and the slope is not free:\n\n| | |\n| --- | --- |\n| Too flat | the flow is slow, solids settle, **the pipe blocks** |\n| Too steep | the pipe runs out of **depth** before it runs out of city |\n\nThe second one is the squeeze nobody expects, because digging looks like something you can simply do more of. **You cannot.** A trench much past 6 metres needs shoring, specialist plant and road closures, and the cost per metre climbs steeply. Six metres is the practical wall.\n\nSo the sewer is caught between a minimum it must not go below and a depth it cannot go past -- **and the distance across the city decides whether those two demands can both be met.**",
            options: [
                { id: 'cont', label: "How steep does it actually have to be?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Less than you would think, and -- here is the useful part -- it depends on the size of the pipe.**\n\nThese are the minimum slopes design codes require, so that a pipe running at its design flow reaches about 0.6 m/s. **They are measured practice rather than anything derived here**, and they are written as a fall of one metre in so many metres of length:\n\n| **pipe diameter** | **minimum slope** | **as a percentage** |\n| --- | --- | --- |\n| 200 mm | **1 in 250** | 0.40% |\n| 300 mm | 1 in 455 | 0.22% |\n| 450 mm | 1 in 833 | 0.12% |\n| 600 mm | 1 in 1,250 | 0.08% |\n| 900 mm | **1 in 2,174** | 0.046% |\n\nRead the first and last rows. **The big pipe is allowed to be nearly nine times flatter than the small one**, for the same speed of flow.\n\nThat trend is not arbitrary, and you can reason it out without the table. Water moving in a pipe is **held back by the wall it touches** and **carried forward by the weight of the water above the slope**. Scale the pipe up and those two do not scale together: the water in it grows with the **area** across it, while the wall it drags against grows only with the **distance round the edge**.\n\n| **pipe** | **water carried** | **wall it drags on** |\n| --- | --- | --- |\n| Doubled in diameter | **x4** | **x2** |\n\n**So a bigger pipe carries twice as much water per unit of wall**, which means twice as much weight pushing each unit of drag. It needs less slope to reach the same speed. (Big Idea 2 owns this comparison properly, as surface against volume; here it is the same geometry doing a different job.)\n\nNow put it with the fall.\n\n**fall = length x slope**\n\nA 200 mm sewer running **2 kilometres** falls **2,000 x 0.0040 = 8.0 metres**. A 900 mm sewer over the same 2 kilometres falls **2,000 x 0.00046 = 0.92 metres**.\n\n**Eight metres against one, for the same journey.** And the 8 metres is already past the point where the trench becomes a serious civil engineering project, while the 0.92 is barely a slope at all.",
            options: [
                { id: 'work', label: "So how far can a sewer actually run?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Divide the depth you are allowed by the slope you are required to have**, and the answer is a distance:\n\n**distance = (depth limit - starting depth) / slope**\n\nA sewer starts about **1.2 metres** down, to clear the frost and the other buried services, and the practical trench limit is **6 metres** -- so there are **4.8 metres** of fall to spend:\n\n| **pipe** | **minimum slope** | **distance until it is 6 m deep** |\n| --- | --- | --- |\n| 200 mm | 0.40% | **1.2 km** |\n| 300 mm | 0.22% | **2.2 km** |\n| 450 mm | 0.12% | **4.0 km** |\n| 600 mm | 0.08% | **6.0 km** |\n| 900 mm | 0.046% | **10.4 km** |\n\n**A small sewer runs out of depth in about a kilometre.** That is not a long street -- it is a few neighbourhoods.\n\nAnd then there is nothing left to do. The pipe cannot climb, the trench cannot deepen, and the sewage is 6 metres below a city that goes on for another 4 kilometres. **So you lift it.** A **pumping station** raises the sewage back to just below the surface, and a fresh gravity run starts from there and spends the same 6 metres all over again.\n\nWhich means P31's best line is wrong:\n\n> *Sewer pipes slope downhill -- no pumps needed for waste.*\n\n**Every city of any size pumps its sewage, most of them many times over.** London, Chicago and New Orleans all do. It is not a design failure and it is not avoidable: **the fall accumulates and the depth does not**, so a long enough run always reaches the limit, whatever pipe you choose.\n\n**The pipe size does not remove the pumping station. It decides how far apart they are** -- and that is worth a great deal, because a pumping station is the one part of the whole network that has motors, electricity, and something that can break at three in the morning.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A flat town is **4 kilometres** across and the sewer must start **1.2 metres** below the surface to clear the frost and the other services.\n\nThe engineer proposes a **300 mm** pipe at its minimum slope of **0.22%**, and the trench limit is **6 metres**.\n\nDoes it reach the far side, and if not, what is the cheapest change?",
            options: [
                { id: 'right', label: "No — it falls 8.8 m, finishing at 10 m deep. Going to a 450 mm pipe at 0.12% falls only 4.8 m and finishes at 6.0 m, which just makes it, and needs no pumping station.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'yes', label: "Yes — 0.22% of 4 km is 8.8 m, and since the limit is 6 m of depth there is still room because the pipe started above ground level.", nextNodeId: 'math_wrong' },
                { id: 'steeper', label: "No — so make it steeper, since a steeper pipe moves the sewage out of the town faster and spends less time underground.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The 300 mm pipe finishes ten metres down**, and the sum is short:\n\n**4,000 m x 0.0022 = 8.8 m of fall**, starting 1.2 m down, so it arrives at **10.0 m**. The limit is 6.\n\nThe repair is the one that looks like it should make things worse:\n\n| | **300 mm** | **450 mm** |\n| --- | --- | --- |\n| Minimum slope | 0.22% | **0.12%** |\n| Fall over 4 km | 8.8 m | **4.8 m** |\n| Depth at the far side | **10.0 m** | **6.0 m** |\n| Pumping station needed | **yes** | **no** |\n\n**A bigger pipe gets the sewage further on less digging**, which is the opposite of the instinct that a bigger pipe is a bigger job. The extra concrete costs far less than four extra metres of trench across a town, and it saves a pumping station outright.\n\nAnd *make it steeper* has the physics backwards, which is worth being precise about. Steeper does make the sewage travel faster -- but **speed is not what runs out. Depth is.** Going steeper spends the depth sooner, so it reaches the 6 metre limit in a shorter distance and needs a pumping station **earlier**. The thing you are trying to conserve is the fall, and steepness is the rate at which you spend it.\n\n**That is the shape of this whole lesson.** The slope is not a setting, it is a **rate of spending**, and what is being spent is depth -- a quantity the city has a fixed amount of and can never earn back. Big Idea 23 found three lessons of the same shape: a life of bends, a thickness of zinc, a distance between edges. **This is the fourth, and the thing spent is the ground itself.**",
            options: [
                { id: 'retry', label: "Depth is what runs out, not speed.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "Before the picture, the shape of the whole thing. **The slope is not a setting, it is a rate of spending**, and what is being spent is **depth** -- a quantity the city has a fixed amount of and can never earn back. Big Idea 23 found three lessons of that shape: a life of bends, a thickness of zinc, a distance between edges. **This is the fourth, and the thing spent is the ground itself.**\n\nThe picture is a **side view**: the ground along the top, the sewer running away beneath it, and the trench deepening as it goes. The 6 metre limit is drawn as a line the pipe must not cross.\n\nThings worth doing:\n\n- Start with a **200 mm** pipe and **2 km** of city. The pipe dives steeply and hits the limit line before the far edge. The verdict reads that it needs a **pumping station**\n- Now open the pipe to **450 mm** without touching the distance. The dive flattens visibly and the pipe arrives with depth to spare. **Nothing about the city changed**\n- Which is the thing to watch, because it is counter-intuitive enough to be worth seeing twice. **The bigger pipe is the shallower trench.** More concrete, less digging\n- Set the pipe to **900 mm** and push **Distance Across the City** out. Even the biggest pipe here reaches the line, at about **10.4 km** -- **the fall always wins eventually**\n- Then do the comparison that matters. Fix the distance at **6 km** and sweep the diameter from one end to the other. Below about 600 mm the pipe needs pumping; above it, it does not. **A single step in pipe size is the whole difference between a gravity sewer and a mechanical one**\n- Watch the slope of the drawn pipe rather than its depth. **It barely looks like a slope at all** at 900 mm -- 0.046% is 46 centimetres in a kilometre, and a sewer that looks dead level to the eye is working exactly as intended\n- And notice what the picture never shows: **the pipe going back up.** There is no setting that draws it, because there is no such thing",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "Sewer networks are **trees**: small pipes from streets join larger ones, which join larger ones still, until a single trunk sewer leaves the city.\n\nThe obvious reason is volume -- a pipe taking twenty streets must carry twenty streets' worth.\n\n**This lesson has supplied a second reason. What is it, and why does it matter more than it looks?**",
            options: [
                { id: 'slope', label: "A bigger pipe is allowed a flatter slope, so joining flows into one large pipe buys back depth — the tree is not only carrying more, it is spending the ground more slowly.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'cost', label: "One large pipe is cheaper than many small ones, so the tree saves money on materials.", nextNodeId: 'checkpoint_wrong' },
                { id: 'speed', label: "A bigger pipe flows faster, so the sewage leaves the city sooner and has less chance to settle.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**The second reason is the slope**, and it is the one that decides where the pipes can physically go.\n\nFollow a drop of water out of a city and watch what the tree does for it:\n\n| **where** | **pipe** | **slope** | **fall per kilometre** |\n| --- | --- | --- | --- |\n| A street | 200 mm | 0.40% | **4.0 m** |\n| A district collector | 450 mm | 0.12% | **1.2 m** |\n| The trunk sewer | 900 mm | 0.046% | **0.46 m** |\n\n**The further it goes, the more slowly it spends the ground.** A city that used 200 mm pipes the whole way would need 4 metres of depth for every kilometre and would be pumping constantly. By joining everything into a trunk, the long distances are travelled on the flattest slopes -- which is the only reason a flat city can drain at all.\n\nSo the tree is doing **two jobs with one shape**, and only one of them is usually mentioned. It carries the volume, and **it rations the depth.**\n\nThe *cheaper* answer is not really true, and it is worth saying why. One 900 mm pipe costs considerably more per metre than one 200 mm pipe; the tree is not a saving on materials. The saving is in the **trench**, which is where nearly all the money in a sewer actually is.\n\nAnd *flows faster* has it backwards in the same way *make it steeper* did. A bigger pipe at its minimum slope flows at **the same 0.6 m/s** as a small one at its minimum slope -- that is what the slopes were chosen to achieve. **The big pipe is not faster. It is flatter at the same speed**, which is a completely different advantage and the useful one.",
            options: [
                { id: 'retry', label: "The tree rations the depth.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and it is the reason a flat city can drain at all.** Follow one drop out of town:\n\n| **where** | **pipe** | **slope** | **fall per kilometre** |\n| --- | --- | --- | --- |\n| A street | 200 mm | 0.40% | **4.0 m** |\n| A district collector | 450 mm | 0.12% | **1.2 m** |\n| The trunk sewer | 900 mm | 0.046% | **0.46 m** |\n\n**The long distances are travelled on the flattest slopes**, which is exactly the right way round. A city piped in 200 mm the whole way would spend 4 metres a kilometre and pump constantly.\n\nSo the tree does **two jobs with one shape**: it carries the volume, and it **rations the depth**. Only the first usually gets mentioned.\n\nAnd note what it is not. All those pipes run at **the same 0.6 m/s** -- that is what each minimum slope was chosen to deliver. **The trunk sewer is not faster, it is flatter at the same speed.**\n\nWhich leaves one honest consequence, and it is the hinge into the chemistry. If every pipe in the tree runs at the same speed, then **how long the sewage spends underground is simply how far it has to go.** Six kilometres at 0.6 m/s is:\n\n**6,000 m / 0.6 m per second = 10,000 seconds = 2.8 hours**\n\nNearly three hours in a dark, closed, part-full pipe, with the city's whole biological load in it. L2C31 counted the oxygen that load would demand and assumed the bill fell due in the river.\n\n**It does not. It falls due here, in the dark, during these three hours** -- and what happens when it does is the next lesson.",
            options: [
                { id: 'disc', label: "Depth is the thing being spent!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that a sewer cannot climb, that depth is what it spends, and that P31's best line was wrong.**\n\n- **A drinking main is full and pressurised, so it can cross a hill** -- the pressure lifts the water up the far side. L2P31's forty metres of water does that work\n- **A sewer is an open channel**, part-full with a free surface open to the air, like L3P18's river. The only thing moving it is **the slope of its own surface**, so **it cannot climb, anywhere, ever**\n- **fall = length x slope**, measured from the ground down to the pipe, and the fall is **cumulative** -- nothing gives it back\n- **The slope cannot be zero**, because solids settle out of slow water and silt the pipe shut. Design practice needs about **0.6 m/s**, the **self-cleansing velocity**\n- **So the sewer is squeezed from both sides**: too flat and it blocks, too steep and it runs out of depth before it runs out of city, with about **6 metres** the practical trench limit\n- **And a bigger pipe is allowed to be flatter.** Double the diameter and the water carried goes up **four** times while the wall it drags on goes up only **two** -- twice the weight per unit of drag, so less slope gives the same speed. 200 mm needs **1 in 250**; 900 mm needs **1 in 2,174**, nearly nine times flatter\n- Which sets how far a sewer can run before the trench limit, with 4.8 m of fall to spend: **1.2 km** at 200 mm, **4.0 km** at 450, **10.4 km** at 900\n- **A bigger pipe is the shallower trench**, which is the opposite of the instinct. A 4 km town needs a pumping station on 300 mm and none on 450 mm -- the extra concrete is far cheaper than four more metres of trench\n- **And steeper is worse, not better.** Speed is not what runs out, **depth** is, and steepness is the rate at which you spend it. A steeper sewer needs its pumping station **sooner**\n- **So P31 was wrong that waste needs no pumps.** The fall accumulates and the depth does not, so a long enough run always reaches the limit whatever the pipe. London, Chicago and New Orleans all pump. **Pipe size does not remove the pumping station, it decides how far apart they are** -- and a pumping station is the only part of the network with motors in it\n- **The sewer tree does two jobs with one shape.** It carries the volume, and because the long distances run in the biggest pipes, it **rations the depth** -- 4.0 m per kilometre in a street, **0.46** in the trunk\n- This is the fourth lesson of Big Idea 23's shape, **something spent at a rate**: a life of bends, a thickness of zinc, a distance between edges, and now **the ground itself**\n- **Still standing:** the minimum-slope table is **measured design practice**, not derived here, and it assumes a pipe running part-full at its design flow with ordinary sewage. And this lesson has worked out how **long** the journey takes -- 6 km at 0.6 m/s is **2.8 hours** -- without saying a word about what the sewage is **doing** during it. L2C31 assumed that bill fell due in the river. It falls due here, in the dark, and **L3C31 is what happens when it does.**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Physics Complete -- How Do Cities Move Water and Waste?**\n\nL2P31 did the clean half and admitted it. This one does the waste half, and it ends by contradicting the single proudest claim Level 1 made.\n\n**Summary Table:**\n| | P31 and L2P31 said | L3P31 says |\n| --- | --- | --- |\n| The drinking main | pressure reaches every building | full and pressurised, so it can **cross a hill** |\n| The sewer | slopes downhill, no pumps needed | an **open channel**: it **cannot climb** |\n| The rule | -- | **fall = length x slope**, and it is cumulative |\n| Why not flat | -- | solids settle below about **0.6 m/s** |\n| The squeeze | -- | blocks if flat, runs out of **depth** if steep |\n| Bigger pipe | -- | carries **x4** and drags **x2**, so it may be flatter |\n| 200 mm against 900 mm | -- | **1 in 250** against **1 in 2,174** |\n| How far before 6 m deep | -- | **1.2 km** against **10.4 km** |\n| Steeper | gets it away faster | spends the depth sooner: **worse** |\n| Pumps for waste | **not needed** | **every city pumps**, many times over |\n\n**What ties this to the chemistry:** the same arithmetic that sets the depth sets a **time**. Every pipe in the tree runs at 0.6 m/s by design, so six kilometres is **2.8 hours** underground. L2C31 counted the oxygen the city's waste would demand and assumed the river would pay it. **L3C31 shows the bill falls due during these three hours instead**, and that what the bacteria reach for when the oxygen runs out is what destroys the pipe.\n\n**The one line to remember:** a sewer has no pressure, only a free surface, so it can never climb and every metre of fall it spends is gone for good -- which makes depth the thing a flat city runs out of, makes a bigger pipe a shallower trench rather than a deeper one, and makes pumping stations inevitable rather than a failure of design.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
