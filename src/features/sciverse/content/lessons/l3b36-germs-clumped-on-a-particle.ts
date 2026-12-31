import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 36, biology. The synthesis lesson.
 *
 * L2B36's still-standing line asked how much confidence a single zero buys, and the
 * obvious answer is statistical. That answer would be a probability lesson with germs
 * as a premise, which is not what a B slot is for. The biological answer is better and
 * it is structural: the dish does not count cells, because the things it counts did not
 * arrive as cells.
 *
 * In a river, bacteria are overwhelmingly ATTACHED -- to clay, to floc fragments, to
 * organic debris -- and it is feeding behaviour rather than accident. A free cell in
 * river water is in a nutrient desert; organic molecules adsorb onto surfaces, so the
 * surface IS the larder. The same adhesins and secreted matrix L3B31 described on a
 * sewer wall are at work on a drifting particle.
 *
 * Consequence one, the COUNT. A plate counts colony-forming units, and a unit is one
 * clump. Forty-nine cells stuck together make ONE dot.
 *
 *   cells in the water = dots on the dish x cells in each clump
 *
 * So L2B36's floor of 10 dots per litre is 490 CELLS per litre at clumps of 49, and a
 * drinker's 2 litres a day is 980 cells -- read against L2B31's infectious doses
 * (shigella 10, cryptosporidium 30, campylobacter 500) that is a different verdict.
 *
 * Consequence two, the KILL, and it is the same geometry. Chlorine diffusing into a
 * clump is consumed by the outer cells and by the particle's own organic matter -- which
 * is L2C36's chlorine demand at the scale of one speck -- so it reaches a fixed depth
 * and stops, exactly as oxygen stops 0.1 mm into L3B31's biofilm. A lone cell always
 * dies. A clump has a core that is never reached.
 *
 * THE REVERSAL, and it is the point: the SAME structure does both. What hides the cells
 * from the test is what shelters them from the chlorine, so the two failures are not
 * independent and the water that reads cleanest is sheltering the most.
 *
 * THE CLOSE ties the trio. The particle is what L3P36's bed catches, the clump is what
 * L3C36's Ct cannot reach, and both are measured by TURBIDITY -- a cloudiness that
 * counts no germs at all, read every few seconds, against a plate count that takes a
 * day and arrives after the water is drunk. Milwaukee 1993: turbidity rose, the
 * coliform tests passed throughout, and 403,000 people fell ill.
 *
 * Frame of reference: a 'cell' is one bacterium, a 'dot' is one colony on the dish, and
 * a 'clump' is what arrived stuck together -- the three are deliberately never swapped.
 *
 * Still standing: clumps are drawn here as neat blocks of one size, when real ones are
 * ragged and span a range in the same sample, so the multiplier is an average standing
 * for a spread. And nothing here covers the cells that arrive alone, undamaged and
 * alive, and still will not grow on the jelly offered -- which is a larger effect than
 * clumping and has its own name.
 */
export function getL3B36Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2B36 ended on an honest admission: it had treated counting as exact, and it is not.\n\nIt also told you what a dot is. Each one is a **colony** -- a mound of millions grown overnight from a single caught germ -- so counting the dots counts the germs the sample held.\n\nThat is exactly right about **one germ**. The question nobody asked is what arrived.\n\nYour dials are **Cells Across the Clump** and **How Far the Chlorine Reaches**, and the picture is a single speck of river grit magnified, with the dish beside it.\n\nIn a river, a bacterium is rarely swimming about on its own. Two **bacteria** stuck together land on the filter as one lump and grow into **one** mound.\n\n**So what is a dot actually counting?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Whatever arrived stuck together. One clump makes one mound, however many cells were in it.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Cells, still. Each one divides into its own mound, so a lump of ten gives ten mounds that merge into a bigger dot.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**A bigger dot is still one dot, and nobody counting a dish measures its width.**\n\nThat is why microbiologists do not call them colonies when they are being careful. The unit is a **colony-forming unit**: *whatever landed on this spot and grew*. One cell is a unit. Forty-nine cells stuck to one speck of clay are **also one unit**.\n\n| **what lands** | **what grows** | **what is counted** |\n| --- | --- | --- |\n| 1 cell | one mound | **1** |\n| 10 cells, apart | ten mounds | **10** |\n| 10 cells, stuck together | one mound | **1** |\n\nThe middle row and the bottom row are the same water carrying the same number of **bacteria**, and the dish reports a tenfold difference between them.\n\nSo the honest reading of a plate count is not *germs per litre*. It is **lumps per litre**, and whether that matters depends entirely on a question about river water that nobody has asked yet: **are the cells apart, or are they stuck together?**",
            options: [
                { id: 'cont', label: "Well — are they?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Stuck together, mostly, and stuck to something. In a muddy river the majority of bacteria are not free at all -- they are living on the surface of particles.**\n\nThat sounds like an accident of a turbulent river stirring things up. It is the opposite: it is where a bacterium would choose to be, and the reason is food.\n\nOpen water is a desert. The organic molecules a bacterium eats are present at a few mg in a whole litre, spread thin, and a cell drifting in it has to wait for a meal to bump into it. But those same molecules **stick to surfaces** -- they gather onto clay, onto leaf fragments, onto anything with a face -- so a particle a tenth of a millimetre across carries a film of food far richer than the water around it.\n\n**A particle in a river is a larder, and the machinery to hold onto one is standard equipment.** L3B31 described it on a sewer wall: a cell makes contact, **adhesin** proteins on its outer **membrane** grip the surface, and it begins to **secrete** the sticky **matrix** that glues a **biofilm** together. Exactly the same structures do exactly the same job on a drifting speck. The only difference is that this one is moving.\n\n| | **free in the water** | **attached to a particle** |\n| --- | --- | --- |\n| food | a few mg in a litre | **concentrated on the surface** |\n| neighbours | none | a crowd, sharing a **matrix** |\n| on a filter | one cell, one dot | **the whole crowd, one dot** |\n\nThat last row is the one this lesson is about, and it is a simple multiplication.",
            options: [
                { id: 'cont', label: "So what does the dish really tell me?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Multiply the dots by whatever is riding on each one.**\n\n**cells in the water = dots on the dish x cells in each clump**\n\nTake L2B36's floor. A 100 mL sample that shows nothing proves only that there were fewer than **10 per litre** -- of *dots*. In cells:\n\n| **cells in a clump** | **the floor, in cells per litre** | **a drinker's 2 litres a day** |\n| --- | --- | --- |\n| 1 (all free) | 10 | **20** |\n| 9 | 90 | **180** |\n| 25 | 250 | **500** |\n| **49** | **490** | **980** |\n\nNow read the last column against L2B31, which counted what it takes to make a person ill: **shigella 10**, ***Cryptosporidium* 30**, **campylobacter 500**, **norovirus 1,400**.\n\nA pass on the standard test, with cells riding fifty to a speck, lets a drinker swallow **980 a day** -- past three of those four numbers.\n\nAnd this is the direction that matters. Every effect here makes the count read **low**. There is no clumping that makes water look dirtier than it is, so **a plate count is biased towards good news**, which is the worst possible direction for a safety test to lean.",
            options: [
                { id: 'cont', label: "But the chlorine still kills them, surely?", nextNodeId: 'shelter' }
            ]
        },

        shelter: {
            id: 'shelter',
            speaker: 'AI',
            content: "**It kills the ones it reaches, and the clump decides which those are.**\n\nL2C36 measured the **chlorine demand** -- the chlorine eaten by organic matter before it can do anything useful -- as a property of the whole river. Now shrink that idea to the size of one speck.\n\nChlorine arriving at a clump has to work inwards. The outer cells and the particle's own organic film **eat it on the way**, so less of it survives each layer, and at some depth there is none left. It does not fade away gradually across the clump: **it stops.**\n\nL3B31 measured exactly this geometry in a sewer: oxygen diffusing into a **biofilm** reaches about **a tenth of a millimetre** and goes no further, because the cells in the outer layers consume it all. A clump is that same arrangement, smaller and drifting.\n\n| | **a lone cell** | **a cell in a clump's core** |\n| --- | --- | --- |\n| chlorine reaching it | all of it | **what the outer layers left** |\n| outcome | killed | **untouched** |\n\nSo a free cell in a contact tank has no defence at all and L3C36's arithmetic is exactly right about it. A cell in the middle of a crowd has a wall of its own dying neighbours between it and the water.\n\n**And now put the two halves together, because they are the same structure seen twice.**\n\nThe clump hides cells from the **count**. The clump shelters cells from the **kill**. One speck of clay does both, which means the two failures are not independent — the sample that most understates its germs is the sample whose germs are hardest to destroy.",
            options: [
                { id: 'cont', label: "Let me see that happen", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A clump 7 cells across -- 49 cells on one speck of grit -- goes through the contact tank.**\n\nThe chlorine reaches **one cell layer** in from every face before it is all eaten.\n\nSo the outer ring of the clump dies and the block inside it does not. The survivors come out of the works, and the laboratory's 100 mL sample happens to catch this speck.\n\n**How many cells survive, and what does the dish report?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "A handful survive and the dish shows a handful of dots — the survivors separate once their neighbours are gone.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "The inner 5 by 5 block survives, so 25 of the 49 are alive — and the dish reports one dot, exactly as it would have for a single cell.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The dish reports one dot. It would report one dot for a single cell too, and that is the whole problem.**\n\nStrip one layer off a block 7 across and a block **5** across is left:\n\n| | |\n| --- | --- |\n| cells on the speck | seven across, so **49** |\n| reached by chlorine | the outer layer, **24** |\n| never reached | the **five by five** block inside, **25** |\n| dots on the dish | **1** |\n\nHalf the clump walks out of the works alive, and the test that is supposed to find out puts a single mark on a plate — the same single mark it would make for one harmless cell drifting on its own.\n\nThe **matrix** does not dissolve when the outer cells die, either. Their remains are what ate the chlorine, so the shell of dead neighbours is the shield, and the clump arrives at the tap carrying its 25 passengers and the structure that protected them.\n\n**Now move the dials and watch the thing that never changes.** Whatever width you set, whatever depth the chlorine reaches, the dish says **one**.",
            options: [
                { id: 'cont', label: "Show me", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Exactly -- and the second half of that is the sentence to keep.**\n\n| | |\n| --- | --- |\n| cells on the speck | seven across, so **49** |\n| reached by chlorine | the outer layer, **24** |\n| never reached | the **five by five** block inside, **25** |\n| dots on the dish | **1** |\n\nHalf the clump walks out of the works alive, and the test puts a single mark on a plate -- the same single mark it would make for one harmless cell drifting on its own.\n\nThe **matrix** does not dissolve when the outer cells die either. Their remains are what ate the chlorine, so the shell of dead neighbours **is** the shield, and the clump reaches the tap carrying both its 25 passengers and the structure that protected them.\n\n**Now move the dials and watch the thing that never changes.** Whatever width you choose and however deep the chlorine gets, the dish says **one**.",
            options: [
                { id: 'cont', label: "Show me", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **one speck of river grit magnified**, with the **bacteria** on it drawn as a square block of cells. A **solid** cell is alive; an **empty** one was reached by the chlorine and killed. To the right stands **the petri dish**, and the single mark on it is not a cell -- it is **the one colony this whole speck grows into**.\n\nThe two lines under the picture are the two squares you can count: the block is `7 x 7 = 49 cells`, and the solid part left in the middle of it is `5 x 5 = 25 alive`.\n\nThings worth doing:\n\n- Set the clump to **1 cell across** -- a single bacterium, free in the water. Put the chlorine's reach to **1** and it dies. **A lone cell has no defence at all, at every setting of the second dial**\n- Now take the clump to **7 across**. Forty-nine cells, and with the chlorine reaching **1 layer** there are **25** solid cells left in the middle. Look at the dish while you do it: **it did not change.** One dot before, one dot after\n- Drag the clump dial the whole way from 1 to 11 and keep your eye on the dish only. **One dot, every time**, while the block beside it goes from a single cell to 121\n- Hold the clump at **9 across** and push the chlorine's reach out: **1** leaves 49 alive, **2** leaves 25, **3** leaves 9, **4** leaves 1. Each extra layer costs the survivors far more than the one before, because it is peeling a square\n- Find the smallest clump that keeps anybody alive against a reach of **3**: it is **7 across**, with a single survivor in the middle. Below that the chlorine meets in the centre and wins",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Two reservoirs, two samples, and the laboratory reports the same thing about both.**\n\n| | **reservoir A** | **reservoir B** |\n| --- | --- | --- |\n| the water | clear | cloudy |\n| dots on a 100 mL filter | **2** | **2** |\n| what the report says | pass | pass |\n\nA manager has to choose which one to take out of service for extra treatment, and has nothing but these two readings and the fact that B is cloudy.\n\n**Which reservoir is the worry, and what is the cloudiness actually telling him?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "Neither especially — the dots are what measure germs and they are identical, so the cloudiness is an appearance problem rather than a safety one.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "B. The cloudiness is particles, particles are what the cells ride on, so B's two dots stand for more cells and better-sheltered ones than A's two do.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**The cloudiness is the reading that carries information about germs. The dots are the one that does not.**\n\nFollow what cloudy means. Cloudy water is water with **particles** in it. Particles are the surfaces bacteria **attach** to. So the cloudier sample has:\n\n| | **A, clear** | **B, cloudy** |\n| --- | --- | --- |\n| particles | few | **many** |\n| cells per clump | near 1 | **many** |\n| cells behind each dot | about 2 | **two large crowds** |\n| shelter from chlorine | none | **a core the chlorine never reached** |\n| dots reported | 2 | 2 |\n\nTwo dots from clear water are close to two cells. Two dots from cloudy water could be two hundred, and those are the ones L3C36's contact tank was least able to touch.\n\n**So the useful instrument is the one that never looks for a germ.** Cloudiness is measured as **turbidity** -- how much a beam of light is scattered sideways by whatever is floating in the water -- and a meter reads it every few seconds, continuously, on every filter outlet in the works.\n\nSet that against the test L2B36 built. The dish needs a day of growing, so its answer arrives **after the water has been drunk**. It samples a tenth of a litre out of millions. It counts lumps and calls them germs. **The turbidity meter counts no germs at all and is the better guardian**, because it watches the thing the germs are riding on, and it watches it all the time.",
            options: [
                { id: 'cont', label: "Has that ever actually gone wrong?", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and it reverses which of the works' two instruments is the serious one.**\n\n| | **A, clear** | **B, cloudy** |\n| --- | --- | --- |\n| particles | few | **many** |\n| cells per clump | near 1 | **many** |\n| cells behind each dot | about 2 | **two large crowds** |\n| shelter from chlorine | none | **a core never reached** |\n| dots reported | 2 | 2 |\n\nTwo dots from clear water are close to two cells. Two dots from cloudy water could be two hundred, and they are the ones L3C36's contact tank was least able to touch.\n\nCloudiness is measured as **turbidity** -- how much a beam of light is scattered sideways by whatever is floating -- and a meter reads it continuously, every few seconds, on every filter outlet.\n\nSet that against the test L2B36 built. The dish needs a day of growing, so its answer arrives **after the water has been drunk**. It looks at a tenth of a litre out of millions. It counts lumps and calls them germs. **The turbidity meter counts no germs at all and is the better guardian**, because it watches the thing the germs are riding on, and it never stops.",
            options: [
                { id: 'cont', label: "Has that ever actually gone wrong?", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**Milwaukee, spring 1993.**\n\nThe city's water met its bacterial standard throughout. Every coliform test passed. What changed was the **turbidity** leaving the filters, which climbed over a few weeks from its usual very low reading to several times that, and stayed there.\n\n***Cryptosporidium*** got through. About **403,000 people** became ill -- the largest outbreak carried by drinking water in United States history -- and the most vulnerable among them died. The organism was the one L3C36 showed cannot be killed by chlorine at any dose a person can drink, riding on the particles that L3P36's beds had stopped holding.\n\nEvery instrument that looked for germs said the water was fine, and it was the instrument that looks for **mud** that was telling the truth.\n\nThat is the Big Idea's answer, and all three lessons arrive at it from different sides. **You cannot measure whether water is safe.** The dangerous organisms are too rare to find, too slow to grow and, in the worst case, will not grow at all. So a works measures the **particle** instead -- because the filter is sized by it, the chlorine is defeated by it, and the germs are **attached** to it.\n\n**What you found**\n\n- A plate counts **colony-forming units**, and a unit is one **clump**: forty-nine **bacteria** stuck to one speck make **one dot**, identical on the plate to one lone cell\n- **cells in the water = dots on the dish x cells in each clump**, so L2B36's floor of 10 per litre is **490 cells** per litre at clumps of 49, and a drinker's 2 litres is **980 a day** -- past shigella's 10, *Cryptosporidium*'s 30 and campylobacter's 500\n- Being **attached** is not an accident but feeding behaviour: food molecules gather on **surfaces**, so a particle is a larder, and the **adhesins**, the secreted **matrix** and the **biofilm** L3B31 found on a sewer wall are the same equipment working on a drifting speck\n- The clump is also a shield. The outer cells and the particle's own matter **eat the chlorine** -- L2C36's demand at the scale of one speck -- so it reaches a fixed depth and stops, exactly as oxygen stops **0.1 mm** into L3B31's film. A 7-wide clump keeps **25 of its 49** alive\n- **The same structure does both**, which is why the two failures are not independent: the sample that most understates its germs is the sample whose germs are hardest to kill\n- **Every one of these makes the count read low.** Nothing about clumping makes water look dirtier than it is, so a plate count leans towards good news, which is the worst direction for a safety test\n- So the works watches **turbidity** -- scattered light, counting no germs, read every few seconds -- rather than the dish, which needs a day and reports after the water is drunk. **Milwaukee 1993**: coliform tests passing throughout, turbidity rising, **403,000 ill**\n- **Still standing:** clumps are one neat size here, when a real sample holds a ragged spread of them, so the multiplier is an average standing in for a range. And nothing here covers the cells that arrive alone, undamaged and alive, and **still** will not grow on the jelly they are offered -- a larger effect than clumping, with a name and a literature of its own",
            options: [
                { id: 'done', label: "Complete Level 3 Biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- Germs Clumped on a Particle**\n\n**The takeaway.** A dish counts **colony-forming units**, and a unit is whatever arrived stuck together -- so forty-nine **bacteria** riding on one speck of clay make **one dot**, exactly like a single cell. They are stuck there because a particle is a larder: food gathers on **surfaces**, and the **adhesins**, secreted **matrix** and **biofilm** machinery L3B31 found on a sewer wall work just as well on a drifting speck. That multiplies L2B36's floor from 10 per litre to **490**, and it shelters as well as it hides -- the outer cells eat the chlorine, so it reaches a fixed depth and stops, leaving **25 of 49** alive in a clump seven across. **The same structure does both**, so the water that reads cleanest is sheltering the most. Which is why a works watches **turbidity**, a cloudiness that counts no germs at all: in Milwaukee in 1993 every coliform test passed, the turbidity rose, and **403,000 people** fell ill.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| a dot | one germ, grown | **one clump** | the unit is a lump |\n| the floor | 10 per litre | **x cells in each clump** | 490 at clumps of 49 |\n| where germs are | in the water | **attached to particles** | feeding, not accident |\n| chlorine | a dose and a time | **eaten on the way in** | a core never reached |\n| the two failures | not asked | **one structure** | hidden and sheltered together |\n| the bias | counting is exact | **always reads low** | leans to good news |\n| what to watch | the dish | **turbidity** | measures the vehicle |\n\n**How the three lessons answer the Big Idea.** **L3P36**: a filter bed has a capacity for dirt, not a lifetime, so its run is **capacity divided by how dirty the water is** -- and the flow cancels, which means the only way to improve a filter is to hand it cleaner water. **L3C36**: killing is a rate, so a tank buys **Ct**, and the ladder from *E. coli*'s 0.05 to *Cryptosporidium*'s 15,000 ends in an organism no drinkable dose can touch -- which has to be **removed** instead, at 5 micrometres, by the bed. **L3B36**: the germs are **on the particle** both filters are sized by and both chemicals are defeated by.\n\n**The one line to remember:** nobody can measure whether water is safe -- the organisms that matter are too rare to find and the worst of them will not grow on anything -- so a water works measures **the particle they ride on**, and that is why a cloudiness meter, which has never detected a single germ, is the most important instrument in the building."
        }
    };
}
