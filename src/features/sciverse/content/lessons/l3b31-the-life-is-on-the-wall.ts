import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 31, biology. The closing lesson.
 *
 * Two confessions converge here. L2B31: 'it assumes the germs are floating in the water
 * at a steady concentration.' L3C31: 'nothing here says where in the pipe the bacteria
 * actually are -- the whole lesson has treated them as spread evenly through the water.'
 * Both are the same mistake, and correcting it explains the oxygen, the sulfide and the
 * drinking water at once.
 *
 * THE PIPE IS NOT A CONTAINER, IT IS A HABITAT. Bacteria in any wetted pipe do not drift
 * -- they attach to the surface of the wall, secrete long sugar strands, and build a
 * BIOFILM: a layer of cells anchored in a matrix of their own making. In a sewer it is
 * one to two millimetres thick; in a drinking main it is thinner and still everywhere.
 *
 * The mechanism is a diffusion argument the curriculum already owns (P30's diffusion,
 * L3B2's diffusion limit). OXYGEN PENETRATES ONLY ABOUT 0.1 mm INTO A BIOFILM before the
 * cells near the surface have used it all. So a 1 mm film is 90% ANAEROBIC even when the
 * water flowing over it is fully oxygenated -- which is where L3C31's sulfide is made.
 * Not in the sewage. Inside the wall, under a tenth of a millimetre of aerobic skin.
 *
 * And the geometry is brutal. A pipe's wall area per unit of water is 4/D (Big Idea 2
 * owns surface against volume and is cited, not retaught): for a 200 mm main that is
 * 20 m2 per m3, so every litre of drinking water is in contact with about 200 cm2 of
 * living wall. A 3,000 km network has 1.9 million m2 of it.
 *
 * The reversal for L2B31: the germs somebody swallows did not float from the reservoir.
 * They came off a wall -- which is why contamination arrives in slugs rather than
 * steadily, and why a sample taken an hour later reads zero and proves nothing.
 *
 * The pattern, and the lesson names it: this is the third time naming the place a thing
 * does NOT happen has been the clearest way to say what a structure is for. L3B5's sweat
 * gland does no cooling; L3B16's bird does no measuring of north; and here, the water
 * does no living.
 *
 * Frame of reference stated: film thickness is measured outward from the pipe wall,
 * 'anaerobic' means no oxygen remains at that depth in the film, and a germ count is
 * what a sample of the flowing water would show rather than what is on the wall.
 *
 * Still standing: the thickness and the oxygen penetration are measured, and both vary
 * with how fast the water runs over them. The film is treated here as even when it is
 * patchy and lumpy. And nothing here says what makes a patch let go at one moment
 * rather than another, which is the question a water company would most like answered.
 */
export function getL3B31Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "Two lessons in this Big Idea ended by admitting the same thing, without noticing they had.\n\n**L2B31:** *it assumes the germs are floating in the water at a steady concentration.*\n\n**L3C31:** *nothing here says where in the pipe the bacteria actually are -- the whole lesson has treated them as spread evenly through the water.*\n\nThat is one assumption, made twice, and it is wrong in a way that explains both lessons better than either explained itself.\n\n**Bacteria in a wetted pipe do not drift along in it.** Given a **surface of** any kind, they stop drifting and **attach** to it. Then they change what they are doing: they begin to secrete long **strands** of sugar, which tangle into a sticky **matrix**, and they settle down inside it.\n\nThe result is a **biofilm** -- a living layer, **anchored** to the wall and **embedded** in a jelly of its own making. It is not a smear of loose cells. It is a **structure**, with cells at different depths doing different jobs, and it is the normal way bacteria live almost everywhere on Earth. Free-swimming is the exception.\n\n| **where** | **how thick the film is** |\n| --- | --- |\n| A sewer | **1 to 2 millimetres** |\n| A drinking water main | much thinner, and **everywhere** |\n\nYour dials are **Film Thickness**, in millimetres, and **Oxygen in the Water Flowing Past**, in milligrams per litre.\n\nSo here is the question that reopens both earlier lessons. L3C31 found that a sewer makes **hydrogen sulfide**, which requires there to be **no oxygen**. But a sewer runs part-full, with air directly above the water, and the water often has oxygen in it.\n\n**Where is the oxygen-free place?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'inside', label: "Inside the film — the cells near its outer face would use the oxygen up before it could reach the ones deeper in.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'water', label: "In the water itself, further along the pipe, once all the dissolved oxygen has been used up.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**That does happen, and it cannot be the whole answer -- because sewers make hydrogen sulfide even where the water still has oxygen in it.** Engineers measure both at once, in the same pipe, and both readings are real.\n\nSo there has to be an oxygen-free place that is not the water. There is, and it is a tenth of a millimetre away.\n\n**Oxygen has to arrive by diffusion**, which P30 described: it spreads from where it is crowded towards where it is not, with nothing pushing it. The water is the crowded place, the inside of the film is the empty one, so oxygen moves inwards.\n\nBut it is **consumed on the way in**. Every cell it passes is using it. So there is a race between oxygen arriving and oxygen being eaten, and the eating wins very quickly:\n\n| **depth into the film** | **oxygen left** |\n| --- | --- |\n| At the **surface of** the film | all of it |\n| **0.05 mm** in | about half |\n| **0.1 mm** in | **none** |\n\n**Oxygen reaches about a tenth of a millimetre and stops.** That is not a property of sewers; it is the same limit L3B2 found for a cell, which is why large organisms cannot simply be bigger blobs. **A living layer thicker than a fraction of a millimetre cannot be supplied with oxygen all the way through.**\n\nSo now look at a sewer film 1 millimetre thick:\n\n**0.1 mm has oxygen. 0.9 mm does not.**\n\n**Ninety per cent of the living layer is anaerobic while the water flowing over it is fully oxygenated.** The aerobic part is a skin. Underneath it, in the dark, is where L3C31's bacteria reach for sulfate and make hydrogen sulfide -- and they do it regardless of what the water above them is doing.",
            options: [
                { id: 'cont', label: "So the film is where everything happens?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Yes -- and the depth it reaches is the whole result.**\n\nOxygen arrives by **diffusion**, which P30 described: it spreads from where it is crowded towards where it is not. But it is **consumed on the way in**, because every cell it passes is using it, so there is a race between arriving and being eaten and the eating wins quickly:\n\n| **depth into the film** | **oxygen left** |\n| --- | --- |\n| At the **surface of** the film | all of it |\n| **0.05 mm** in | about half |\n| **0.1 mm** in | **none** |\n\n**Oxygen reaches about a tenth of a millimetre and stops.** That is not a fact about sewers -- it is the same limit L3B2 found for a cell, which is why large organisms cannot simply be bigger blobs.\n\nSo in a sewer film **1 millimetre** thick, **0.1 mm has oxygen and 0.9 mm does not**: **ninety per cent of the living layer is anaerobic while the water flowing over it is fully oxygenated.** The aerobic part is a skin, and L3C31's sulfide is made underneath it.\n\n**And the geometry of a pipe makes that far more significant than it sounds.**\n\nThe frame of reference first. **Film thickness** is measured outward from the pipe wall. **Anaerobic** means no oxygen remains at that depth in the film. And a **germ count** is what a sample of the flowing water would show -- which is about to become the problem.\n\nA pipe is a very good shape for a wall and a poor one for a volume. Big Idea 2 owns that comparison properly, as surface against volume; here is the same geometry doing a different job:\n\n| **pipe** | **wall area per cubic metre of water** |\n| --- | --- |\n| 100 mm | **40 m²** |\n| 200 mm | **20 m²** |\n| 600 mm | 6.7 m² |\n\nFor an ordinary 200 mm drinking main, every **litre** of water is in contact with about **200 square centimetres** of wall -- roughly a page of this lesson, pressed against every litre, continuously, for as long as it takes to reach a tap.\n\nAnd a city's network is not short. **Three thousand kilometres** of 200 mm main has:\n\n- about **94,000 cubic metres** of water in it\n- and about **1,900,000 square metres** of inner wall\n\n**Nearly two square kilometres of living surface, in the pipes between the works and the taps.**\n\nWhich finally explains something C36 stated and never justified. A chlorine **residual** is left in drinking water all the way to the tap -- and the usual explanation, that it guards against germs getting in, has always been slightly unsatisfying, because the water left the treatment works clean.\n\n**The residual is not there for the water. It is there for the wall.** Two square kilometres of wet surface at room temperature is an excellent place to grow, and without something actively discouraging it, that is exactly what it becomes.",
            options: [
                { id: 'work', label: "Does the chlorine actually reach them?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Badly -- and for exactly the reason the oxygen did not.**\n\nChlorine has to get into the film the same way oxygen does, by diffusion, and it is consumed on the way in the same way too: it reacts with the matrix, with dead cells, with whatever the **strands** are made of. So it arrives at the outer face at full strength and reaches the cells underneath at a fraction of it.\n\nAnd the cells underneath are harder to kill for a second, separate reason. **A cell deep in the film is short of food as well as oxygen**, so it grows slowly, and a slow-growing cell is far less vulnerable to a disinfectant than a dividing one -- there is less going on in it to disrupt.\n\nTwo effects, both pointing the same way:\n\n| | |\n| --- | --- |\n| The matrix | **consumes** the chlorine before it gets deep |\n| The cells inside | grow slowly, so they are **harder to kill** anyway |\n\nTogether these make a bacterium in a biofilm something like **a thousand times** harder to kill than the same **species** swimming freely -- and that figure is measured, not derived here.\n\nWhich reframes what the residual is doing. **It is not sterilising the wall.** It could not; the dose required would make the water undrinkable. **It is keeping the film thin** -- killing the outermost cells fast enough that the layer never thickens into the kind of habitat that would supply a tap with a dose of anything.\n\nAnd that is a genuinely different job from the one C36 described. Not a bodyguard destroying intruders in the water, but **continuous pressure on a surface**, holding a population down that can never be removed.\n\nSo the honest statement is uncomfortable and worth making plainly. **The inside of every drinking water pipe in every city is alive.** It always has been. The engineering aim was never to make it lifeless; it was to keep what lives there thin, slow and harmless.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A water company takes a sample from a suspect main and finds **zero** germs. An hour later a resident falls ill, and a sample taken the next day is also **zero**.\n\nThe company says the main is clean and the two zero results prove it.\n\n**What has this lesson given you to say against that?**",
            options: [
                { id: 'slough', label: "That germs in a main come off the wall in patches rather than floating steadily, so the water carries them in slugs — and a sample between two slugs reads zero and proves nothing.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'small', label: "That the sample was too small, so the germs were there but the 100 millilitres happened to miss them.", nextNodeId: 'math_wrong' },
                { id: 'nothing', label: "Nothing — two zero results from the same main are strong evidence, and the illness must have come from somewhere else.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**A biofilm does not leak. It sheds.**\n\nA patch of film grows until something dislodges it -- a surge of pressure, a change of flow direction when a valve is operated, a hydrant opened for a fire. Then that patch **lets go in one piece** and travels down the pipe as a lump containing everything that was living in it, including whatever had been sheltering in the anaerobic layer underneath.\n\nSo the germ count in a main is nothing like a steady concentration:\n\n| | **what L2B31 assumed** | **what actually happens** |\n| --- | --- | --- |\n| Shape over time | **steady** | **spikes**, minutes long |\n| Between spikes | the same | **genuinely zero** |\n| What a single sample measures | the supply | **the moment it was taken** |\n\n**Both of the company's zeros can be perfectly accurate and the main can still be the cause.** The resident drank during a spike; the samples were taken between them. Nothing was measured wrongly.\n\nThe *too small a sample* answer is a real effect and the wrong one here, and the difference matters. A 100 millilitre sample can certainly miss something present at low concentration -- but that is a counting problem, and it would be fixed by sampling more. **This cannot be fixed by sampling more**, because between the spikes there is genuinely nothing there to find. You would have to sample at the right **moment**, and nothing tells you when that is.\n\nWhich is why water companies stopped relying on counting germs alone and watch **pressure** instead. L2B31 found that pressure is the barrier keeping the sewer out. This adds a second reason to watch it: **a pressure event is what shakes the wall**, so the thing that lets contamination in is also the thing that releases what was already there.",
            options: [
                { id: 'retry', label: "It sheds in slugs — a zero is a moment, not a main.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "One more thing the film does before the picture, because it changes what a test result means. **A biofilm does not leak -- it sheds.** A patch grows until a pressure surge or a valve turning dislodges it, and then it **lets go in one piece** and travels down the pipe as a lump carrying everything that lived in it. So the germ count arrives in **spikes minutes long** with genuine zeros between them, which means **two zero samples can both be accurate while the main is still the cause.** And since **a pressure event is what shakes the wall**, L2P31's pressure gets a third job: it serves the top floor, it keeps the sewer out, and losing it releases what was already inside.\n\nThe picture is a **slice through the pipe wall**, magnified: the wall at the bottom, the film growing out of it, and the water flowing above. The film is shaded by how much oxygen reaches each depth, so the **anaerobic** part is something you see rather than calculate.\n\nThings worth doing:\n\n- Start with a **thin** film, 0.1 mm, and plenty of oxygen in the water. The whole layer is shaded as oxygen-rich. **No sulfide is being made anywhere**\n- Now grow the film to **1.0 mm** without touching the water. A dark band appears at the bottom and spreads upward until it is most of the layer. **Nothing about the water changed**\n- Which is the point the picture exists to make. **The oxygen-free zone was created by the film getting thicker, not by the water getting worse**\n- Push **Oxygen in the Water Flowing Past** to its maximum with the film still at 1.0 mm. Watch the dark band shrink -- **and refuse to disappear.** More oxygen outside buys a slightly deeper skin and nothing more\n- Find the thickness where the dark band first appears. It is around **0.1 to 0.2 mm**, and it barely moves however the other dial is set. **That number belongs to diffusion, not to the sewer**\n- Then take the film to **2 mm**, a neglected sewer. The aerobic skin is a sliver on top of a slab. **This is the pipe that smells**\n- And read the two dials against each other at the end. One of them is the water, which a treatment works controls completely. The other is the wall, which it does not control at all",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A town replaces an old main with a new one. For the first few months the water is excellent, and then taste complaints begin and the chlorine **residual** starts disappearing before the water reaches the far end.\n\nNothing at the treatment works has changed.\n\n**What is happening, and why did it take months?**",
            options: [
                { id: 'film', label: "A biofilm is growing on the new wall from nothing — it takes months to get thick enough to matter, and once it does it consumes the residual and releases tastes.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'corrode', label: "The new pipe is corroding, and the corrosion products are using up the chlorine and causing the taste.", nextNodeId: 'checkpoint_wrong' },
                { id: 'source', label: "The source water must have changed seasonally, since nothing at the works was altered.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**A new pipe is a bare surface, and a bare surface in a city main does not stay bare.**\n\nThe sequence is the same on any wetted wall, and the timing is the giveaway:\n\n| **stage** | **what is happening** | **how long** |\n| --- | --- | --- |\n| Bare pipe | nothing is **anchored** yet | days |\n| First cells **attach** | a scattering, easily killed | weeks |\n| **Strands** secreted, matrix forms | the layer becomes a **structure** | weeks |\n| The film thickens | it starts to **consume the residual** | **months** |\n\n**Months is the signature of something growing from nothing.** A chemical fault would appear the day it started. A seasonal change would come and go with the season and would show at the works as well. **Only a population has to build up first**, which is why the delay is evidence rather than a complication.\n\nBoth symptoms follow directly. **The residual disappears** because the film consumes it -- the same reaction meant to kill the cells also uses the chlorine up, so the far end of the main receives less and less. **The taste** appears because a thickening film develops an **anaerobic** layer underneath, and the chemistry down there produces compounds nobody wants in a glass of water.\n\nThe *corrosion* answer is a real phenomenon on the wrong timescale -- and in fact corrosion and biofilm are usually found together, because the anaerobic layer in a film is often what attacks the pipe beneath it. **That is L3C31's sulfide again, on the drinking side, under a film instead of on a sewer crown.**\n\nSo the repair is not at the works. **Scour the main** -- send water through fast enough to tear the film off -- and then hold enough residual at the far end to keep it thin. **A water network is not maintained so much as gardened.**",
            options: [
                { id: 'retry', label: "Something had to grow first.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the months are the evidence rather than a complication.**\n\n| **stage** | **what is happening** | **how long** |\n| --- | --- | --- |\n| Bare pipe | nothing is **anchored** yet | days |\n| First cells **attach** | a scattering, easily killed | weeks |\n| **Strands** secreted, matrix forms | the layer becomes a **structure** | weeks |\n| The film thickens | it starts to **consume the residual** | **months** |\n\nA chemical fault would show the day it began, and a seasonal change would appear at the works too. **Only a population has to build up first.**\n\nBoth symptoms follow. The **residual** vanishes because the film consumes it, so the far end receives less and less. The **taste** arrives because the thickening layer develops an **anaerobic** region underneath -- which is L3C31's chemistry, now on the drinking side, under a film instead of on a sewer crown.\n\nThe repair is not at the works. **Scour the main** with fast water to tear the film off, then hold enough residual at the far end to keep it thin. **A water network is not maintained so much as gardened.**\n\nAnd that closes the Big Idea on a habit worth naming, because this is the third time it has paid. **The clearest way to say what a structure is for has been to name the place where the thing does not happen.** L3B5's sweat **gland** does no cooling -- the cooling happens in the air, when a molecule leaves the film. L3B16's bird does no measuring of north. And here:\n\n**The water does no living.**\n\nIt is a courier. Everything this Big Idea measured in it -- the oxygen L2C31 counted, the sulfide L3C31 traced, the germs L2B31 counted in a glass -- is produced somewhere else, by something **anchored**, and merely handed to the water on its way past.",
            options: [
                { id: 'disc', label: "The water does no living!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that two lessons made the same wrong assumption, and that correcting it explains the oxygen, the sulfide and the drinking water at once.**\n\n- L2B31 assumed the germs were **floating in the water at a steady concentration**; L3C31 assumed the bacteria were **spread evenly through the sewage**. One mistake, made twice\n- **Bacteria given a surface stop drifting.** They **attach**, secrete long **strands** of sugar into a sticky matrix, and settle in -- a **biofilm**, a living layer **anchored** to the wall and **embedded** in a jelly of its own making. It is a **structure** with cells at different depths doing different jobs, and it is how bacteria normally live. Free-swimming is the exception\n- **The pipe is not a container. It is a habitat** -- 1 to 2 mm thick in a sewer, thinner and everywhere in a drinking main\n- **Oxygen arrives by diffusion and is eaten on the way in**, so it reaches about **0.1 mm** and stops. That is L3B2's limit, not a fact about sewers\n- So a **1 mm** film is **90% anaerobic while the water flowing over it is fully oxygenated.** The aerobic part is a skin. **L3C31's sulfide is made under it**, regardless of what the water is doing -- which is why engineers measure oxygen and sulfide in the same pipe and both readings are right\n- **A pipe is a good shape for a wall and a poor one for a volume.** A 200 mm main gives **20 m² of wall per cubic metre**, so every litre touches about **200 cm²** of it. A 3,000 km network holds **94,000 m³** of water against **1,900,000 m²** of living surface\n- **Which is what the chlorine residual is actually for.** Not the water, which left the works clean -- **the wall.** Two square kilometres of wet surface at room temperature is an excellent place to grow\n- **And it barely reaches them.** The matrix consumes chlorine on the way in, and the cells inside grow slowly because they are short of food, so they are harder to kill anyway. A bacterium in a film is about **a thousand times** harder to kill than the same **species** swimming free\n- So the residual is **not sterilising anything. It is keeping the film thin** -- continuous pressure on a surface, holding down a population that can never be removed. **The inside of every drinking water pipe in every city is alive**, and always has been\n- **A biofilm does not leak, it sheds.** A patch lets go in one piece when the pressure surges or a valve turns, so the count arrives in **spikes minutes long** with genuine zeros between them. **Two zero samples can both be accurate while the main is the cause**, and sampling more often does not fix it -- between the spikes there is nothing to find\n- Which gives **L2P31's pressure a third job.** It serves the top floor, it keeps the sewer out, and **a pressure event is what shakes the wall** -- so the thing that lets contamination in also releases what was already there\n- A **new** pipe is excellent for months and then is not, and **the delay is the diagnosis**: only a population has to build up first. The cure is to **scour** the main and hold the residual. **A water network is gardened rather than maintained**\n- **And naming the place a thing does not happen has now paid three times.** L3B5's sweat gland does no cooling; L3B16's bird does no measuring of north; **the water does no living.** It is a courier for chemistry done somewhere else, by something anchored\n- **Still standing:** the film's thickness and the **0.1 mm** oxygen penetration are **measured**, and both shift with how fast the water runs over them. The film is treated here as even when it is really patchy and lumpy, which is why a pipe has good stretches and bad ones. And nothing here says **what makes a patch let go at one moment rather than another** -- which is precisely the question a water company would most like answered, and the reason it watches pressure instead of germs.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 31, Level 3", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- How Do Cities Move Water and Waste?**\n\nLevel 2 measured three things in the water. Level 3 found that two of the three were being measured in the wrong place, and the third was being spent faster than anyone had counted.\n\n**Summary Table:**\n| | Level 2 admitted | Level 3 derives | And finds |\n| --- | --- | --- | --- |\n| **Physics** | it did only the **clean half** | **fall = length x slope** | a sewer is an **open channel** and **cannot climb**, so depth runs out and **every city pumps** |\n| **Chemistry** | it assumed the **oxygen was there** | the **ladder** of acceptors | oxygen lasts **20 minutes**, rung two is **empty**, so the sewer makes **sulfide** and eats its own crown |\n| **Biology** | the germs were **floating in the water** | diffusion into a **film** | the bacteria are **anchored to the wall**, and **90%** of the layer is anaerobic under a 0.1 mm skin |\n\n**What ties all three together:** each lesson found that the thing being measured was somewhere other than where it was being looked for. The physics looked for a problem of flow and found one of **depth**. The chemistry looked in the river and found the bill paid in the **sewer**. The biology looked in the water and found the life on the **wall**.\n\nAnd the three lock together by one number. L3P31's design rules put the shortest permitted gravity run at **42 minutes**; L3C31's oxygen lasts **20**; and L3B31 explains why even that is generous, because the oxygen-free place was never the water at all -- it was a tenth of a millimetre inside a layer that is there whatever the water is doing. **No one of the three lessons could have found that alone.**\n\n**The one line to remember:** a city's pipes are not plumbing with water in them, they are a habitat with water running through -- which is why a sewer that cannot climb spends its depth until it must be pumped, why the bacteria anchored to its wall fall past an empty rung of the ladder and make the acid that eats its ceiling, and why the chlorine in a drinking main is not guarding the water but gardening the wall.\n\n**Big Idea 31 is complete at Level 3.**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
