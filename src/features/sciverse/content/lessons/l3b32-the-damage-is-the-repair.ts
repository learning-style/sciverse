import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 32, biology. The closing lesson.
 *
 * L2B32 ended by admitting it said nothing about what the macrophages actually DO with
 * what they collect, or why B32's inflammation happens at all. The answer reverses what
 * Level 1 implied: the inflammation is not the body's response to damage. IT IS THE
 * DAMAGE, and it repeats for decades because of one structural fact.
 *
 * A macrophage engulfs a particle into a pouch of its own membrane and fuses that pouch
 * with a lysosome -- a sac of digestive enzymes and acid. On a bacterium this works,
 * because a bacterium is protein and membrane and there are enzymes shaped to take those
 * apart. A grain of silica or soot is a mineral. THERE IS NO ENZYME FOR ROCK. Nothing in
 * the toolkit touches it.
 *
 * So the cell cannot digest it and cannot carry it out (L2B32: no cilia down there).
 * Eventually the macrophage dies, spilling its enzymes and acid into the surrounding
 * tissue -- which is the injury. Another macrophage arrives, engulfs the same particle,
 * and the whole thing happens again. The particle is handed back every cycle, exactly as
 * L2C25's chlorine atom is handed back after each ozone: ONE AGENT, NOT CONSUMED,
 * CAUSING UNBOUNDED HARM. The same structural idea in a completely different subject.
 *
 * Then the repair becomes the disease. Each round of injury is patched with collagen, and
 * collagen is stiff, so a lung repaired enough times cannot expand. That is fibrosis, and
 * it is built by the body out of its own response.
 *
 * Two structural refinements carry the rest. SHAPE: an asbestos fibre 20 um long cannot
 * be enclosed by a 15 um macrophage, so the cell wraps it, fails to close, and spills
 * its enzymes straight out -- which is why fibres are far worse than dust of identical
 * chemistry. And OVERLOAD: once the indigestible material inside the macrophages passes
 * about 6% of their own volume they can barely move, so clearance nearly stops and
 * L2B32's 400 day half-life becomes effectively endless. That threshold is why disease
 * appears after decades rather than in proportion to exposure.
 *
 * Frame of reference stated: 'digest' means broken down chemically inside the cell, the
 * cycle counts one particle's passes through successive macrophages, and overload is the
 * share of a macrophage's own volume filled with material it cannot break down.
 *
 * Still standing: the overload threshold is measured, not derived. The lesson treats all
 * insoluble particles as alike apart from shape, when surface chemistry matters too. And
 * it cannot say why two people with the same exposure get different outcomes, which is
 * the question the whole field would most like answered.
 */
export function getL3B32Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2B32 followed a particle to the one place in the lung with no escalator under it, and then stopped with two things unsaid: **what do the macrophages actually do with what they collect, and why does B32's inflammation happen at all?**\n\nStart with what a **macrophage** is for, because it is very good at its job and that is the problem.\n\nIt is a large white blood cell that eats things. When it meets something that does not belong, it flows around it, pinches off a pouch of its own **membrane** with the object inside, and then fuses that pouch with a **lysosome** -- a sac of digestive **enzymes** and acid it keeps ready. The contents are taken apart and the fragments are recycled.\n\n**Against a bacterium this works beautifully.** A bacterium is built from **protein**, membrane and sugars, and a macrophage carries enzymes shaped to cut exactly those -- one enzyme for a **chain of** sugars, another for a protein backbone. Every bond in the target has a tool that fits it.\n\nNow hand the same cell a grain of silica from a stone saw, or a speck of soot from a diesel engine.\n\n**There is no enzyme for rock.**\n\nNothing in the lysosome touches it. Silica is silicon and oxygen locked in a lattice; soot is sheets of carbon. No enzyme in any animal is shaped to break either, because no animal has ever needed one. The acid does nothing. The cell has swallowed something it cannot take apart, and it has no way to put it down.\n\nYour dials are **Dust Particle Length**, in micrometres, and **Years of Exposure**. A macrophage is about **15 micrometres** across, so the length dial decides whether the cell can close around the particle at all. The picture draws the whole cycle inside one **air sac**, and its **wall** thickens as the years mount because every round of damage is patched with **collagen**, the stiff fibre the body mends everything with.\n\nSo: the macrophage cannot digest it, and L2B32 showed it cannot carry it out either -- there are no cilia down there. **What happens next?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'dies', label: "The cell eventually dies with the particle still inside it, and whatever it was holding gets released where it falls.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'stores', label: "It stores the particle safely for life, which is why a lung can hold a lot of dust without anything happening.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**A macrophage lives weeks to months, not a lifetime** -- and when it dies it does not tidy up first.\n\nThat is the whole mechanism, and it is worth following slowly because every step is ordinary and the result is not.\n\n1. The macrophage dies with the particle inside it\n2. Its membrane breaks down, and the **lysosome** contents it was carrying -- digestive enzymes and acid -- are released into the surrounding **tissue**\n3. Those enzymes do to the lung what they would have done to a bacterium: **they damage it**\n4. Damaged tissue calls in more white cells, which is what **inflammation** is\n5. And the particle, untouched, is engulfed by one of the arriving macrophages\n6. **Go to step 1**\n\n**The particle is handed back at the end of every cycle.** It is not consumed, not altered, not reduced. One particle can run that loop for as long as the person lives.\n\nIf that structure feels familiar it should, because the curriculum has met it in a completely different subject. **L2C25 followed a single chlorine atom destroying a hundred thousand ozone molecules**, handed back intact after each one. A grain of silica is to a macrophage exactly what that chlorine atom is to ozone: **one agent, never consumed, causing harm without limit.**\n\n| | **L2C25's chlorine atom** | **a silica grain** |\n| --- | --- | --- |\n| Consumed by the reaction? | **no** | **no** |\n| Handed back each cycle? | **yes** | **yes** |\n| So the damage is limited by | how long it stays | **how long it stays** |\n\nWhich means *stored safely* is almost the opposite of the truth. **The lung is not holding the dust. The dust is holding the lung**, one macrophage at a time, for decades.",
            options: [
                { id: 'cont', label: "So where does the lasting damage come from?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**It dies with the particle inside it, and that is where the harm comes from -- not from the particle.**\n\nThe frame of reference first. **Digest** means broken down chemically inside the cell. The **cycle** counts one particle's passes through one macrophage after another. Follow it round:\n\n1. The macrophage dies with the particle inside\n2. Its membrane breaks down and the **lysosome** contents -- digestive enzymes and acid -- spill into the surrounding **tissue**\n3. Those enzymes do to the lung what they would have done to a bacterium: **they damage it**\n4. Damaged tissue calls in more white cells, which is what **inflammation** is\n5. The particle, untouched, is engulfed by one of the arriving macrophages\n6. **Back to step 1**\n\n**The particle is handed back at the end of every cycle** -- not consumed, not altered, not reduced. The curriculum has met that structure before in a completely different subject: **L2C25's single chlorine atom destroyed a hundred thousand ozone molecules** and was handed back intact after every one.\n\n| | **L2C25's chlorine atom** | **a silica grain** |\n| --- | --- | --- |\n| Consumed by the reaction? | **no** | **no** |\n| Handed back each cycle? | **yes** | **yes** |\n| Damage limited only by | how long it stays | **how long it stays** |\n\nAnd now the reversal, which is what this lesson is for. B32 said *your immune system causes inflammation in response* -- as though the inflammation were a reaction to harm already done.\n\n**The particle does no direct harm at all.** It is chemically inert; that inertness is precisely why nothing can digest it. It does not poison, dissolve, react or burn. **Every bit of the injury is done by the body, repeatedly, trying to deal with it.**\n\n**The inflammation is not the response to the damage. It is the damage.**",
            options: [
                { id: 'work', label: "And the long-term disease?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**That is built by the body too, and out of the repair rather than the injury.**\n\nEvery time that cycle turns, a patch of lung is damaged and then mended. Mending is not rebuilding -- the body does not grow a fresh air sac. It lays down **collagen**, the tough **fibre** it uses for scars everywhere, and pulls the gap closed.\n\nOne scar is nothing. The trouble is that **collagen is stiff**, and a lung works by stretching:\n\n| | **healthy lung tissue** | **collagen scar** |\n| --- | --- | --- |\n| Stretches when you breathe in | **yes** | **barely** |\n| Lets gas across | yes | **poorly** |\n| Can be removed later | -- | **no** |\n\nSo the lung is progressively replaced, patch by patch, with material that cannot do its job. That is **fibrosis**, and the breathlessness it causes arrives decades after the dust did. **The disease is the repair**, assembled by the body out of its own response, long after the exposure has stopped.\n\nAnd that explains something otherwise strange about these illnesses. **Stopping the exposure does not stop the disease.** The particles are still there, the cycle is still turning, and the scarring continues. A stonemason who retires at fifty can still be getting worse at seventy, with no dust in the air for twenty years.\n\nNow the structural detail that decides how bad any of this is, and it is not the chemistry. **It is the shape.**\n\nA macrophage is about **15 micrometres** across. An asbestos **fibre** can be **20 micrometres or more** long. The cell flows around one end, tries to close, and **cannot** -- the fibre is longer than the cell. So it ends up holding a particle it has never managed to enclose, with its digestive enzymes leaking out of a pouch that never sealed.\n\n**It is pouring acid directly onto the lung, continuously, while still alive.**\n\n| | **a compact particle** | **a long fibre** |\n| --- | --- | --- |\n| Enclosed by the cell? | **yes** | **no** |\n| Enzymes released | when the cell **dies** | **continuously** |\n| Damage per particle | one dose per cycle | **constant** |\n\nSame chemistry, same lung, and a completely different disease -- which is why asbestos is in a category of its own, and why the hazard of a dust depends on whether its particles are blocks or needles.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "Two workers are exposed to the same dust for the same years. One has **twice** the exposure of the other.\n\nIf the damage were simply proportional, the heavier-exposed worker would have twice the scarring. In practice, workers past a certain exposure are **far more** than proportionally worse.\n\n**What could make the harm climb faster than the dose?**",
            options: [
                { id: 'right', label: "The clearing must break down — if enough dust is loaded into the macrophages they can barely move, so clearance nearly stops and the dust stops being removed at all.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'toxic', label: "The dust must become more toxic at higher concentrations, so each particle does more harm when there are more of them.", nextNodeId: 'math_wrong' },
                { id: 'immune', label: "The immune system must get stronger with practice, so it attacks harder the more dust it has seen.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The clearing breaks down, and it breaks down at a threshold.**\n\nA macrophage carrying indigestible material is a cell with its insides full of something it cannot get rid of. Up to a point it manages. Past about **6% of its own volume** filled with such material, it can barely crawl -- and crawling is how it leaves. **Measurements call this overload**, and it changes the whole picture:\n\n| **dust in the macrophages** | **what clearance does** |\n| --- | --- |\n| Below about 6% of cell volume | works, at L2B32's **400 day** half-life |\n| **Above it** | **nearly stops** |\n\nSo the 400 day half-life is not a constant of the lung. **It is what the lung manages when it is not overwhelmed**, and past the threshold it stretches towards never. The dust that arrives after that point is effectively permanent, and it loads the macrophages further, which slows clearance further.\n\n**That is why these diseases have a dose threshold rather than a slope.** Below it the body keeps up and a lifetime of ordinary dust produces little; above it the removal fails and the accumulation runs away. Two workers either side of that line do not differ by a factor of two -- they differ by whether the clearing worked at all.\n\nThe *more toxic at higher concentration* answer puts the change in the wrong object. **Nothing about the particle changes**, and that is the theme of the whole lesson: the particle is inert from start to finish. **What changes is the cell's ability to carry it away.**\n\nAnd *the immune system gets stronger* has it backwards in the way that matters most here. More response is not better. **Every extra round of response is another round of enzymes released and another patch of collagen**, so a more vigorous reaction produces a stiffer lung. In this disease the body fighting harder is the mechanism of the harm, not the defence against it.",
            options: [
                { id: 'retry', label: "Clearance has a threshold, and past it the dust is permanent.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture draws one **air sac** with the whole cycle inside it, laid out left to right so that all of it is on screen at once: a **macrophage** engulfs the particle, finds no enzyme for it, dies and spills, and hands the same particle to the next cell. The arrow underneath carries it back to the start. The **wall** of the sac is **collagen**, and it thickens as the years mount.\n\nThings worth doing:\n\n- Start at **4 micrometres** and **5 years**. Look at the four cells, then at the particle inside each of them: **it is the same size and shape in all four**, including inside the one that is bursting. Nothing in the picture ever takes a bite out of it\n- Count the cells rather than the particles. The reading above the sac says **60 cells, 1 particle** -- that ratio is the whole lesson, and it only ever goes one way\n- Now take **Dust Particle Length** past **15 micrometres**, longer than the cell itself. The round particle becomes a **fibre**, the cells stop closing around it, and the release becomes **continuous** instead of once per death. The patch count then climbs **four times** as fast with no change at all in the amount of dust\n- Which is the finding worth carrying. **Shape matters more than quantity.** Same chemistry, same mass, needles instead of blocks, and a different disease\n- Take **Years of Exposure** up slowly at **4 micrometres** and watch the line under the sac. It reads *the clearing is holding* until **20 years**, and then **overload** -- past which the accumulation accelerates on its own. With a fibre that happens at **6**\n- Put the years at **40** and compare the wall with where it started. **That thickness is the disease.** The dial can take the years back down and thin the wall again; a lung cannot\n- And look for what never appears anywhere in the picture: **the particle getting smaller.** There is no setting at which it is broken down, because there is no enzyme for it",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A company proposes a drug for stone workers: something that damps down the lung's response to dust.\n\nOn this lesson's account, the response **is** the damage -- so blocking it ought to be exactly right.\n\n**What is the catch?**",
            options: [
                { id: 'clearance', label: "The response is also the only clearance there is — macrophages are what remove particles at all, so damping them down leaves the dust in place for longer.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'none', label: "There is no catch — if the inflammation is the damage, removing the inflammation removes the disease.", nextNodeId: 'checkpoint_wrong' },
                { id: 'scar', label: "The collagen already laid down cannot be removed, so the drug would only help someone who had never been exposed.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**The macrophage is the problem and it is also the only answer the lung has.**\n\nThat is the trap in this disease and the reason it is still largely untreated. Go back to L2B32: past the last **cilia** there is no escalator, so a particle in an **alveolus** can only be removed by a cell that comes and carries it away. **That cell is the macrophage.** The same cycle doing the damage is the only route out:\n\n| **what the macrophage does** | **effect** |\n| --- | --- |\n| Engulfs the particle | the **only** way it can be removed |\n| Fails to digest it | no harm in itself |\n| Dies and spills enzymes | **the damage** |\n| Crawls away carrying it | **the clearance** |\n\n**Damp the response down and you slow the clearance too.** The dust stays longer, which means more cycles in the end, and L2B32's 400 day half-life stretches out -- towards the overload condition where clearance nearly stops altogether.\n\nSo the honest position is uncomfortable: **the body's only tool for this job is a tool that injures the lung every time it is used**, and there is no version of the process that removes dust without the cost. That is why the treatment for dust disease is not a drug. **It is not inhaling the dust**, which is a dull answer and the only one that works.\n\nThe *collagen cannot be removed* answer is true and is not the catch. It explains why existing damage is permanent, but a drug that stopped **further** scarring would still be worth a great deal -- a stonemason at fifty has decades of cycles still ahead of them. The reason it is hard is not that the past is fixed; it is that the mechanism you would block is the mechanism you need.",
            options: [
                { id: 'retry', label: "The damage and the clearance are the same process.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and it is the reason this disease is still largely untreated.**\n\nPast the last **cilia** there is no escalator, so a particle in an **alveolus** can only leave if a cell carries it. That cell is the macrophage -- the same cell whose death does the injuring:\n\n| **what the macrophage does** | **effect** |\n| --- | --- |\n| Engulfs the particle | the **only** way it can be removed |\n| Fails to digest it | no harm in itself |\n| Dies and spills enzymes | **the damage** |\n| Crawls away carrying it | **the clearance** |\n\n**Damp the response and you slow the clearance**, so the dust stays longer, runs more cycles, and pushes towards the overload condition where removal nearly stops.\n\nSo the body's only tool for this job injures the lung every time it is used, and there is no version that works without the cost. **The treatment for dust disease is not inhaling the dust** -- a dull answer, and the only one that works. Which is why the real advances have all been in extraction, masks and wet cutting rather than in medicine.\n\nAnd that closes Big Idea 32, because each discipline has now found the same thing: **the body is not a bystander to air pollution.** L2P32's particle arrives only because of a size that lets it stay airborne. L2C32's ozone is manufactured out of exhaust by sunlight after the vehicle has gone. L3B32's scarring is built by the lung itself, out of collagen, decades later.\n\n**At no point does the pollution do the damage directly.** It supplies a size, a chemistry and a shape; everything after that is done by the air, the sunlight and the patient.",
            options: [
                { id: 'disc', label: "The body builds the disease itself!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that B32's inflammation is not a response to the damage -- it is the damage, and it repeats for decades because the particle is never used up.**\n\n- A **macrophage** engulfs an intruder into a pouch of its own **membrane** and fuses it with a **lysosome**, a sac of digestive **enzymes** and acid. Against a bacterium this works, because a bacterium is **protein**, membrane and sugars and there is an enzyme shaped to cut each of them\n- **There is no enzyme for rock.** Silica is silicon and oxygen in a lattice, soot is sheets of carbon, and no animal has ever needed a tool for either. The acid does nothing\n- So the cell cannot digest it, and L2B32 showed it cannot carry it out -- **there are no cilia down there.** Eventually the macrophage dies, its membrane breaks down, and the **lysosome** contents spill into the surrounding **tissue**, which is the injury. More white cells arrive, which is **inflammation**, and one of them engulfs the same particle. **Back to the start**\n- **The particle is handed back every cycle** -- not consumed, not altered. Exactly as **L2C25's chlorine atom** destroyed a hundred thousand ozone molecules and was handed back after every one. **One agent, never consumed, causing harm without limit**\n- **So the particle does no direct harm at all.** It is chemically inert, which is precisely why nothing can digest it. Every bit of the injury is done by the body, repeatedly, trying\n- **And the lasting disease is built from the repair.** Each round is patched with **collagen**, the stiff **fibre** used for scars -- and a lung works by stretching. Patch by patch it is replaced with material that cannot stretch or pass gas. That is **fibrosis**, and **the disease is the repair**\n- Which is why **stopping the exposure does not stop the disease**: the particles are still there and the cycle is still turning. A stonemason who retires at fifty can be worsening at seventy with no dust in the air for twenty years\n- **Shape decides more than quantity.** A macrophage is about **15 micrometres** across and an asbestos **fibre** can be **20 or more** long, so the cell wraps it and **never closes** -- pouring enzymes onto the lung continuously while still alive, instead of once at its death. Same chemistry, needles instead of blocks, different disease\n- **And clearance has a threshold.** Past about **6% of a macrophage's own volume** filled with material it cannot break down, the cell can barely crawl -- and crawling is how it leaves. That is **overload**, and past it L2B32's 400 day half-life stretches towards never, so harm climbs faster than dose and these diseases have a threshold rather than a slope\n- **Nothing about the particle ever changes.** What changes is the cell's ability to carry it away -- and a **more** vigorous response is worse, not better, because every extra round is more enzymes released and more collagen laid down\n- **The cruelty is that the damage and the clearance are the same process.** The macrophage is the only way a particle can leave the alveoli, so damping the inflammation slows the removal. There is no version without the cost, which is why **the treatment is not inhaling the dust** and the advances have been in extraction and masks rather than medicine\n- **Still standing:** the **6% overload threshold is measured**, not derived, and it shifts with the kind of dust. The lesson treats all insoluble particles as alike apart from **shape**, when the chemistry of a particle's **surface** matters too -- freshly fractured silica is far more aggressive than aged silica of identical composition, and this cannot say why. And it cannot explain why two people with the same exposure get different outcomes, which is the question the whole field would most like answered.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 32, Level 3", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- How Does Air Quality Affect Breathing?**\n\nLevel 2 found that in each discipline the dangerous quantity was the **destination** rather than the amount. Level 3 goes one step further in each case, and finds that the harm is done by the receiving system rather than by the pollutant.\n\n**Summary Table:**\n| | Level 2 admitted | Level 3 derives | And finds |\n| --- | --- | --- | --- |\n| **Physics** | the rule **fails** below a micrometre | two capture mechanisms | air is **molecules**, so a filter is **not a sieve** -- and the hardest size is **0.3 micrometres**, in the middle |\n| **Chemistry** | it could not say **why cutting exhaust can raise ozone** | the cycle, written out | the cycle makes **zero** ozone, so a **volatile organic compound** is the **return path** -- and a city sits where cutting the oxides of nitrogen makes its own air worse |\n| **Biology** | it never said what the **macrophages do** | the futile cycle | the particle is **never consumed**, so **the inflammation is the damage** and the **repair** becomes the disease |\n\n**What ties all three together:** each lesson found that the interesting quantity is not at an extreme. The filter is weakest in the **middle** of the size range; the ozone is highest on a **ridge** between two shortages; and the lung's response is harmful in the **middle** of its own usefulness, since the same cells that injure it are the only ones that clear it. **Three turning points, and not one of them is found by pushing a dial as far as it goes.**\n\nAnd the Big Idea's real answer is darker than its title suggests. *How does air quality affect breathing?* **Mostly, it does not. Breathing affects breathing** -- the particle supplies a size, the sunlight supplies a chemistry, and the lung supplies the entire injury, built out of collagen by a cell doing its job correctly on something it was never designed to meet.\n\n**The one line to remember:** a macrophage can take a bacterium apart because it carries an enzyme for every bond in it, and it has no enzyme at all for a grain of rock -- so it swallows the particle, fails, dies, spills its acid into the lung, and hands the particle on to the next cell unchanged, which means a single particle can injure the same patch of lung for forty years and every bit of that injury is the body's own work.\n\n**Big Idea 32 is complete at Level 3.**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
