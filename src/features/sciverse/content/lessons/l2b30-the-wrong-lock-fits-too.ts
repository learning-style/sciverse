import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 30, biology. The synthesis lesson.
 *
 * B30 said a receptor is a shape only one medicine fits, the way one key fits one lock,
 * so a cell either answers or carries on as if nothing arrived. That is the
 * simplification: fit is a matter of DEGREE, and a drug fits the wrong lock too, just
 * less well. Which is what a side effect IS.
 *
 *   dose the wrong receptor feels = dose given / selectivity
 *
 * Salbutamol, the blue asthma inhaler, is about 20 times more selective for the lung's
 * beta-2 receptor than for the heart's beta-1. So 4,000 ug as a tablet is felt by the
 * heart as 200 ug, while 100 ug from an inhaler is felt as 5.
 *
 * And then the close, which ties the whole Big Idea: the route MULTIPLIES the molecule's
 * selectivity. A tablet needs 4,000 ug for the lung effect that 100 ug of inhaler gives,
 * so the route is worth 40 times on its own, and 20 x 40 = 800 times the aim. Three ways
 * to aim at a target, one per discipline: L2P30's route, L2C30's trigger, and the
 * molecule's shape.
 *
 * Big Idea 11 owns immune receptors and Big Idea 27 owns the enzyme pocket, so both are
 * cited rather than retaught.
 *
 * Frame of reference stated: selectivity compares how tightly the same drug binds two
 * different receptors, 'the dose the wrong receptor feels' is the equivalent dose that
 * would produce the same effect at the target receptor, and the lung effect is counted in
 * puffs-worth.
 *
 * Still standing: selectivity is a measured ratio for each drug, not worked out here, and
 * it is treated as one fixed number when it varies between tissues; the 40-fold route
 * advantage ignores the part of a puff that is swallowed, which L2P30's liver then deals
 * with; and nothing here says how many receptors must be occupied to matter.
 */
export function getL2B30Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P30 found how much of a drug arrives, and L2C30 found how to make it arrive in the right part of the gut. Neither can stop it going everywhere afterwards -- B30 said so plainly: **the medicine reaches your head, your elbow, your toes, everywhere.**\n\nB30's answer was the **receptor**: a shape on the outside of a cell that only one medicine fits, the way one key fits one lock. If it fits, the cell answers. If not, nothing happens.\n\nThat is the simplification, and here is what it leaves out.\n\n**A receptor is a protein**, folded so that part of its surface forms a **pocket** -- the same kind of pocket L3B27 found in an enzyme, and the same kind of fit L3B11 found on an immune cell. A drug molecule settles into it if the shape and the charges match.\n\n**But bodies do not design one receptor per job.** They evolve families of them, and members of a family are variations on one shape. The **beta receptors** are the clearest example:\n\n| | **where** | **what it does when turned on** |\n| --- | --- | --- |\n| **beta-1** | the **heart** | beats faster and harder |\n| **beta-2** | the **lungs** | airways relax and open |\n\nThese two are built from almost the same chain of amino acids, differing in only part of the pocket. So a key cut for one **will** go into the other. Not as well -- but it goes in.\n\nAnd a drug that turns a receptor on is called an **agonist**: a key that not only fits but turns the lock.\n\nYour dials are **Dose Given**, in micrograms, and **How Selective the Molecule Is**.\n\nSo if the wrong lock accepts the key too, what is a side effect?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'wrong', label: "The wrong receptor answering — the same drug turning on a related receptor somewhere you did not want it.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'toxic', label: "The drug being poisonous in itself, separately from what it was meant to do.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "Some side effects are that. **Most are not**, and the difference matters because it says what you can do about them.\n\nTake the blue asthma inhaler, **salbutamol**. Its job is the lungs: turn on **beta-2** receptors, the airways relax, breathing gets easier. Its best-known side effect is a **racing heart and shaky hands**.\n\nNothing has poisoned anything. The drug has gone into **beta-1** receptors in the heart -- a near-relative of the pocket it was cut for -- and turned them on. **The heart is doing exactly what a beta-1 receptor tells it to do.** The drug is working perfectly, in the wrong place.\n\nSo the honest description of a side effect is usually this: **the right drug, doing the right thing, at a receptor you were not aiming at.**\n\nWhich is good news, because it means the problem has a measurable size. If the drug went into both pockets equally well you could do nothing. If it strongly prefers one, there is a dose where the target answers and the other barely does.\n\n**That preference has a name and a number**, and the whole lesson is about it.",
            options: [
                { id: 'cont', label: "What is the number?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Selectivity**: how many times more tightly a drug binds the receptor you want than the one you do not.\n\nSalbutamol's selectivity for beta-2 over beta-1 is about **20**. It is a measured ratio, found in a laboratory by testing the same drug on each receptor, not something worked out from the shapes.\n\nAnd 20 means something very concrete. **A heart receptor feels a 20-fold weaker dose than the lungs do**, out of the same blood:\n\n**dose the wrong receptor feels = dose given / selectivity**\n\nThe frame of reference matters here. *What the wrong receptor feels* is an **equivalent dose** -- the amount that would produce the same strength of answer at the receptor you were aiming for. It is a way of comparing two different pockets on one scale.\n\nSo work a tablet against an inhaler. A salbutamol tablet is **4,000 micrograms**; one puff of the inhaler is **100**.\n\n| | **dose given** | **the heart feels** |\n| --- | --- | --- |\n| One puff | **100 ug** | **5 ug** |\n| Two puffs | 200 ug | 10 ug |\n| A tablet | **4,000 ug** | **200 ug** |\n\n**Five micrograms against two hundred.** The tablet is forty times the dose, so the heart feels forty times as much -- and the selectivity of 20 is working just as hard in both rows. It divides whatever you give it.\n\n**Which means selectivity alone cannot save a large dose.** A 20-fold preference is a 20-fold preference; it does not get better when you need more drug. If the dose goes up, everything goes up with it.",
            options: [
                { id: 'work', label: "So why is a puff enough?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Because of where the puff goes, which is L2P30's finding arriving in the biology.**\n\nA tablet has to put salbutamol in the blood and let the blood take it to the lungs along with everywhere else. A puff puts it **straight onto the airway lining**, which is the one place it is wanted. So a puff needs far less drug for the same effect in the lungs:\n\n| | **to get one puff's worth of lung effect** |\n| --- | --- |\n| Inhaler | **100 ug** |\n| Tablet | **4,000 ug** |\n\n**The route is worth 40 times on its own**, before the molecule's shape does anything at all.\n\nAnd now put the two together, because they multiply:\n\n**the molecule's 20 x the route's 40 = 800 times the aim**\n\nEight hundred. That is the difference between a drug that can be given to a child with asthma and a drug that cannot be given to anybody with a heart condition -- and only a factor of 20 of it came from chemistry.\n\n**So there are three separate ways of aiming a medicine, and this Big Idea has found one in each discipline:**\n\n| | **what it aims with** | **worth** |\n| --- | --- | --- |\n| **L2P30**, physics | the **route** -- where you put it, and which veins drain it | **40x** here |\n| **L2C30**, chemistry | the **trigger** -- a coating that opens at the right pH | all or nothing |\n| **L2B30**, biology | the **shape** -- a pocket the target fits better | **20x** here |\n\n**They multiply, so the weakest one is not the problem -- the missing one is.** A drug with brilliant selectivity given by the wrong route throws away 40 of its 800.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A patient with a mild heart condition is told they may use their inhaler, up to **two puffs** at a time.\n\nDuring a bad attack they take **ten puffs**, which is 1,000 micrograms.\n\nWhat does their heart feel, and how does it compare with the two puffs they were cleared for?",
            options: [
                { id: 'right', label: "50 µg against 10 µg — five times as much, because selectivity divides the dose but does not cap it.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'safe', label: "The same as two puffs — the inhaler is a lung route, so the heart is protected whatever the number of puffs.", nextNodeId: 'math_wrong' },
                { id: 'twenty', label: "Still under the limit, because the selectivity of 20 means 20 puffs would be needed before the heart noticed.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**1,000 / 20 = 50 ug**, against **200 / 20 = 10 ug** for the two puffs they were cleared for. Five times as much, which is exactly the ratio of the puffs -- and that is the point.\n\n**Selectivity is a divider, not a ceiling.** It divides whatever you give it by 20 and has no opinion about how large the answer is. Ten puffs is five times two puffs at the lungs **and** five times at the heart; the ratio between the two never changes.\n\nSo the route and the shape protect you in different ways, and only one of them has a limit built in:\n\n| | **what it does** | **does it cap the dose?** |\n| --- | --- | --- |\n| The **route** | puts the drug where it is wanted | **no** -- more puffs is more drug |\n| The **shape** | divides what the wrong receptor feels by 20 | **no** -- it is a ratio |\n| The **advice** | two puffs | **yes** -- and it is the only thing that does |\n\n**Which is why the number of puffs is written on the box.** All the cleverness in the route and the molecule is spent getting the ratio to 800, and then the actual amount is set by somebody counting.\n\nAnd it explains something that otherwise looks strange. **Someone taking far too much of a reliever inhaler shows up with a racing heart and tremor** -- the beta-1 side of the drug, in a patient who was never given a drug aimed at the heart. Nothing went wrong with the medicine.",
            options: [
                { id: 'retry', label: "Selectivity divides; it does not cap.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is two kinds of cell, a hundred of each: lung cells carrying the **beta-2** receptor, and heart cells carrying the **beta-1**. The same drug reaches both. Because there are exactly a hundred on each side, the number lit **is** the percentage -- so you can read off how many lungs are answering and how many hearts. At one puff the lungs are busy and the heart **hardly** answers at all, and the bar underneath says whether the heart is **quiet** or racing.\n\nThings worth doing:\n\n- Start at **100 ug** with selectivity **20** -- one puff. The lung cells are busy and barely any heart cell is answering. **This is an inhaler working**\n- Take **Dose Given** to **4,000**, a tablet. Both sides light up: the lungs more, but the heart plainly answering too. **Nothing about the molecule changed**\n- Now hold the dose at 4,000 and take **How Selective the Molecule Is** from 1 up to 50. At 1 the two sides are identical, which is what a drug with no selectivity looks like. At 50 the heart quietens but never goes dark\n- Which is the thing to see: **no selectivity setting empties the heart side**, because a ratio divides and never reaches zero. Only a smaller dose does that\n- Set selectivity to **1** and the two grids become **identical at every dose** -- which is what a drug with no selectivity looks like, and why even the smallest dose on the dial lights twenty heart cells\n- And compare one puff at selectivity 20 against a tablet at selectivity 50. The puff still wins, because **40 beats the extra 2.5**",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A drug company has two projects for the same asthma drug, and money for one.\n\n**Project A**: redesign the molecule, doubling selectivity from 20 to **40**.\n**Project B**: redesign the inhaler so that twice as much of each puff lands on the airway instead of in the mouth, so the same lung effect needs **half the dose**.\n\nBoth cost the same. Which does more for the heart?",
            options: [
                { id: 'equal', label: "They are worth exactly the same — each halves what the heart feels, because the two factors multiply and it does not matter which one you double.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'a', label: "Project A, because selectivity is the real measure of a drug and the inhaler is only a delivery detail.", nextNodeId: 'checkpoint_wrong' },
                { id: 'b', label: "Project B, because the route was worth 40 and the molecule only 20.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "Work both out, because the answer is the useful kind of surprise.\n\nStart where we are: one puff, **100 ug**, selectivity **20**, so the heart feels **5 ug**.\n\n**Project A**, selectivity 40: the dose is unchanged at 100 ug, and 100 / 40 = **2.5 ug**.\n**Project B**, better inhaler: the same lung effect now needs 50 ug, and 50 / 20 = **2.5 ug**.\n\n**Identical.** Both halve what the heart feels, and it makes no difference at all which factor you double.\n\nThat is what *they multiply* means, and it is worth trusting, because the two projects feel so different. One is clever chemistry on a molecule; the other is a plastic tube. **The arithmetic does not care.** 20 x 40 and 40 x 20 and 20 x 80 with half the dose all land in the same place.\n\n| | **selectivity** | **dose for the lung effect** | **the heart feels** |\n| --- | --- | --- | --- |\n| Now | 20 | 100 ug | **5 ug** |\n| Project A | **40** | 100 ug | **2.5 ug** |\n| Project B | 20 | **50 ug** | **2.5 ug** |\n\nSo the real question is never which factor is more important. **It is which one you can move further for the money** -- and a plastic tube is usually easier to redesign than a molecule, which is why inhaler design is a serious field and not an afterthought.\n\n**The 40 and the 20 are not a ranking.** They are just where each factor happens to stand today.",
            options: [
                { id: 'retry', label: "They multiply, so doubling either one does the same.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Exactly, and it is the cleanest thing to take from the whole Big Idea.**\n\nWhen factors multiply, **their current sizes are not a ranking of their importance**. 20 and 40 only say where each one stands today; doubling either doubles the product. A plastic tube and a redesigned molecule are worth the same, and the tube is far easier to change.\n\nWhich reframes what *reaching the right place* has turned out to mean. Nobody ever aims a medicine. **Every drug goes everywhere**, exactly as B30 said. What the three disciplines do is make the target **answer louder than everywhere else**, by three independent multipliers:\n\n| | | |\n| --- | --- | --- |\n| **Route** | put it where it is wanted and let the rest be diluted | **40x** |\n| **Trigger** | release it where you want it, by **pH** rather than by clock | all or nothing |\n| **Shape** | a pocket the target fits better than its relatives | **20x** |\n\n**800 times, from three completely unrelated kinds of work.** And the honest statement of what medicine does about side effects is not *stop the drug reaching the wrong place* -- it cannot -- but **make the wrong place's share small enough not to matter**.\n\nWhich is why the dose is still written on the box. The three multipliers set a ratio, and **a ratio does not cap anything.**",
            options: [
                { id: 'disc', label: "Three multipliers, not three guarantees!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that B30's lock accepts the wrong key too, and that a side effect is a measurement rather than an accident.**\n\n- A **receptor** is a **protein** folded so part of its surface makes a **pocket** -- L3B27's enzyme pocket and L3B11's immune receptor are the same idea. A drug settles in if the shape and charges match\n- **But bodies evolve families of receptors**, not one per job. **Beta-1** in the heart and **beta-2** in the lungs are nearly the same chain of amino acids, differing in part of the pocket. **So a key cut for one goes into the other** -- less well, but it goes\n- A drug that turns a receptor on is an **agonist**. So a side effect is usually **the right drug doing the right thing at a receptor you were not aiming at**: salbutamol's racing heart is beta-1 receptors obeying it correctly\n- **Selectivity** is how many times more tightly a drug binds the wanted receptor. Salbutamol's is about **20**, measured in a laboratory. So **what the wrong receptor feels = dose given / selectivity**\n- A tablet is **4,000 ug** and a puff is **100**, so the heart feels **200 ug** against **5**. The selectivity of 20 is working equally hard in both: **it divides whatever you give it**\n- **So selectivity alone cannot save a large dose.** A 20-fold preference does not improve when you need more drug\n- **The route is worth 40 times on its own**, because a puff lands on the airway and a tablet has to go round the body first. And the two multiply: **20 x 40 = 800 times the aim**, only a factor of 20 of which came from chemistry\n- **A divider is not a ceiling.** Ten puffs is five times two puffs at the lungs **and** five times at the heart, which is why too much reliever inhaler shows up as tremor and a racing pulse -- with nothing wrong with the medicine\n- **And when factors multiply, their sizes are not a ranking.** Doubling selectivity from 20 to 40, or halving the dose with a better inhaler, both take the heart from 5 ug to **2.5**. Identical -- so the real question is which factor you can move further, and **a plastic tube is easier to redesign than a molecule**\n- So nobody aims a medicine. **Every drug goes everywhere**, and the three disciplines only make the target answer louder: the **route**, the **trigger** and the **shape**, multiplying to 800\n- **Still standing:** selectivity is a **measured** ratio, treated here as one fixed number when it really varies between tissues. The 40-fold route advantage ignores the part of each puff that is **swallowed** -- which L2P30's liver then deals with, and that is not a coincidence. And nothing here says **how many** receptors have to be occupied before anything happens, which is the question underneath all three dials.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 30, Level 2", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- How Do Medicines Reach the Right Place?**\n\nLevel 1 answered three ways: medicine spreads, a coating decides when, and receptors decide who answers. Level 2 puts a number on each, and the three numbers turn out to **multiply**.\n\n**Summary Table:**\n| | Level 1 said | Level 2 measures | And finds |\n| --- | --- | --- | --- |\n| **Physics** | walls add to the **wait** | **dose x gut share x liver share** | a wall takes a **cut**: 30 mg of morphine arrives as **7.6**, so **removing** a barrier beats improving one, 3.2 times over |\n| **Chemistry** | the coating's **thickness** decides when | it opens where the pH reaches its **release pH** | a stomach empties over **30 to 240 minutes**, so a clock cannot work -- and an **antacid** talks the switch out of its job |\n| **Biology** | one key, one lock | **dose / selectivity** | the wrong lock fits too, so a side effect is the drug **working**, in the wrong place -- and the route is worth **40x** against the molecule's **20x** |\n\n**What ties all three together:** each discipline found a way to aim, and **none of them is aiming.** A drug still goes everywhere. The route makes the rest of the body get a fortieth; the trigger makes the stomach get nothing; the shape makes the wrong receptor feel a twentieth. **Multiply them and the target answers 800 times louder than it otherwise would** -- and that is the entire art.\n\nAnd each lesson arrived at the same kind of answer. **Not a better number, but a different quantity.** Do not improve the liver's cut -- remove it, by changing the route. Do not time the coating better -- have it measure pH instead. Do not rank the route against the molecule -- notice they multiply, so the cheap one is as good as the clever one.\n\n**The one line to remember:** nothing ever aims a medicine at a headache, because the dose goes to your elbow and your toes as well -- so a tablet is a ratio rather than a target, built by putting the drug where it is wanted, releasing it where the acid stops, and cutting the key to fit one pocket better than its cousins, and the three tricks multiply to about eight hundred while the amount itself is still set by somebody counting puffs.\n\n**Big Idea 30 is complete at Level 2.**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
