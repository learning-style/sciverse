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
            content: "L2P30 found how much of a drug arrives and L2C30 found how to open it in the right place. Neither can stop it going everywhere afterwards -- B30 said so plainly: **the medicine reaches your head, your elbow, your toes, everywhere.**\n\nB30's answer was the **receptor**: a shape on a cell that only one medicine fits, the way one key fits one lock. Here is what that leaves out.\n\nA receptor is a **protein**, folded so that part of its surface makes a **pocket**. A drug settles into it if the shape and the charges match. **But bodies do not build one receptor per job** -- they build families, and the members of a family are small changes rung on one shape:\n\n| | **where** | **what it does when turned on** |\n| --- | --- | --- |\n| **beta-1** | the **heart** | beats faster and harder |\n| **beta-2** | the **lungs** | airways relax and open |\n\nThese two are built from almost the same chain, differing only in part of the pocket. **So a key cut for one will go into the other.** Not as well -- but it goes.\n\nA drug that turns a receptor on is called an **agonist**: a key that fits and also turns.\n\nYour dials are **Dose Given**, in micrograms, and **How Selective the Molecule Is**.\n\n**So if the wrong lock takes the key too, what is a side effect?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'wrong', label: "The wrong receptor answering — the same drug turning on a related receptor somewhere you did not want it.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'toxic', label: "The drug being poisonous in itself, separately from what it was meant to do.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "A few side effects are that. **Most are not** -- and the difference decides what you can do about them.\n\nTake the blue asthma inhaler, **salbutamol**. Its job is the lungs: turn on **beta-2** receptors and the airways relax. Its best-known side effect is a **racing heart and shaky hands**.\n\nNothing has been poisoned. The drug has gone into **beta-1** receptors in the heart -- a near-relative of the pocket it was cut for -- and turned them on. **The heart is doing exactly what a beta-1 receptor tells it to do.** The drug is working perfectly, in the wrong place.\n\nSo the honest description of a side effect is usually: **the right drug, doing the right thing, at a receptor you were not aiming at.**\n\nWhich is good news, because a preference has a **size**. If the drug fitted both pockets equally well there would be nothing to do. If it clearly prefers one, there is a dose where the target answers and the other barely does.",
            options: [
                { id: 'cont', label: "So how big is the preference?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Selectivity**: how many times more tightly a drug binds the receptor you want than the one you do not.\n\nSalbutamol's selectivity for the lung receptor over the heart one is about **20**. It is measured in a laboratory by testing the same drug on each receptor.\n\nAnd 20 means something very concrete. **The heart feels a 20-fold weaker dose than the lungs do, out of the same blood:**\n\n**dose the wrong receptor feels = dose given / selectivity**\n\nThat is an *equivalent* dose -- the amount that would give the same strength of answer at the receptor you were aiming for. It puts two different pockets on one scale.\n\nNow compare an inhaler with a tablet. One puff of salbutamol is **100 micrograms**; a tablet is **4,000**.\n\n| | **dose given** | **the heart feels** |\n| --- | --- | --- |\n| One puff | **100 ug** | **5 ug** |\n| A tablet | **4,000 ug** | **200 ug** |\n\n**Five micrograms against two hundred.** The selectivity of 20 is working just as hard in both rows -- **it divides whatever you give it.** So the shape of the molecule alone cannot rescue a large dose.",
            options: [
                { id: 'work', label: "So why is a puff enough?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Because of where the puff goes, which is L2P30's finding arriving in the biology.**\n\nA tablet has to put salbutamol into the blood and let the blood carry it to the lungs along with everywhere else. A puff lands **straight on the airway lining**, the one place it is wanted. So a puff needs far less drug for the same effect: **100 micrograms against 4,000.**\n\n**The route is worth 40 times on its own**, before the molecule's shape does anything at all. And the two multiply:\n\n**the molecule's 20 x the route's 40 = 800 times the aim**\n\nEight hundred -- and only the factor of 20 came from chemistry.\n\n**So there are three ways of aiming a medicine, and this Big Idea found one in each discipline:**\n\n| | **it aims with** | **worth here** |\n| --- | --- | --- |\n| **L2P30**, physics | the **route** | **40x** |\n| **L2C30**, chemistry | the **trigger** | all or nothing |\n| **L2B30**, biology | the **shape** | **20x** |\n\n**They multiply, so the weakest one is not the problem -- the missing one is.** A brilliantly selective drug given by the wrong route throws away 40 of its 800.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A patient with a mild heart condition is told they may use their inhaler, **two puffs** at a time.\n\nDuring a bad attack they take **ten puffs**, which is 1,000 micrograms.\n\nWhat does their heart feel, compared with the two puffs they were cleared for?",
            options: [
                { id: 'right', label: "50 µg against 10 µg — five times as much, because selectivity divides the dose and never caps it.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'safe', label: "The same as two puffs — the inhaler is a lung route, so the heart is protected whatever the number of puffs.", nextNodeId: 'math_wrong' },
                { id: 'twenty', label: "The same as two puffs, because 20 is a ceiling and ten puffs has not reached it.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**1,000 / 20 = 50 ug**, against **200 / 20 = 10 ug** for two puffs. **Five times as much** -- which is exactly the ratio of the puffs, and that is the point.\n\n**Selectivity is a divider, not a ceiling.** It divides whatever you give it by 20 and has no opinion about how big the answer is. Ten puffs is five times two puffs at the lungs **and** five times at the heart. The ratio between them never changes.\n\nSo neither the route nor the shape puts any limit on the amount. **The only thing that caps the dose is somebody counting puffs** -- which is why the number is written on the box.\n\nAnd it explains something that otherwise looks strange. **Someone who badly over-uses a reliever inhaler turns up with a racing heart and a tremor** -- the beta-1 side of their own asthma drug, with nothing wrong with the medicine at all.",
            options: [
                { id: 'retry', label: "Selectivity divides; it does not cap.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is two kinds of cell, a hundred of each: lung cells carrying **beta-2** and heart cells carrying **beta-1**. The same drug reaches both, and because there are a hundred on each side the number lit **is** the percentage.\n\nThings worth doing:\n\n- Start at **100 ug** with selectivity **20** -- one puff. The lung cells are busy and the heart hardly answers at all, so the bar underneath reads quiet. **This is an inhaler working**\n- Take **Dose Given** up to **4,000**, a tablet. Both sides light up: the lungs more, but the heart plainly answering too. **Nothing about the molecule changed**\n- Set **How Selective the Molecule Is** to **1** and the two grids become identical at every dose -- which is what a drug with no selectivity looks like\n- Then take selectivity as high as it goes. **The heart side quietens and never goes dark**, because a ratio divides and never reaches zero. Only a smaller dose does that",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A drug company has two projects for the same asthma drug, and money for only one.\n\n**Project A**: redesign the molecule, doubling selectivity from 20 to **40**.\n**Project B**: redesign the inhaler so more of each puff lands on the airway, so the same lung effect needs **half the dose**.\n\nBoth cost the same. Which does more for the heart?",
            options: [
                { id: 'equal', label: "They are worth exactly the same — each halves what the heart feels, because the two factors multiply and it does not matter which one you double.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'a', label: "Project A, because selectivity is the real measure of a drug and the inhaler is only a delivery detail.", nextNodeId: 'checkpoint_wrong' },
                { id: 'b', label: "Project B, because the route was worth 40 and the molecule only 20.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "Work both out, because the answer is the useful kind of surprise. Start where we are: one puff, **100 ug**, selectivity **20**, heart feels **5 ug**.\n\n**Project A:** 100 / 40 = **2.5 ug**.\n**Project B:** 50 / 20 = **2.5 ug**.\n\n**Identical.** It makes no difference at all which factor you double.\n\nThat is what *they multiply* means, and it is worth trusting because the two projects feel so different -- one is clever chemistry, the other is a plastic tube. **The arithmetic does not care.**\n\nSo the real question is never which factor matters more. **It is which one you can move further for the money** -- and a plastic tube is easier to redesign than a molecule, which is why inhaler design is a serious field rather than an afterthought.",
            options: [
                { id: 'retry', label: "They multiply, so doubling either one does the same.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Exactly, and it is the cleanest thing to take from the whole Big Idea.**\n\n100 / 40 and 50 / 20 are both **2.5 ug**. When factors multiply, **their current sizes are not a ranking of their importance** -- 20 and 40 only say where each one stands today, and doubling either doubles the product. A plastic tube is worth as much as a redesigned molecule, and it is far easier to change.\n\nWhich reframes what *reaching the right place* has turned out to mean. **Nobody ever aims a medicine.** Every drug goes everywhere, exactly as B30 said. All three disciplines can do is make the target **answer louder than everywhere else** -- the route, the trigger and the shape, multiplying to about **800**.\n\n**And a ratio does not cap anything**, which is why the dose is still written on the box.",
            options: [
                { id: 'disc', label: "Three multipliers, not three guarantees!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that B30's lock takes the wrong key too.**\n\n- Bodies evolve **families** of receptors: **beta-1** in the heart and **beta-2** in the lungs are nearly the same shape, so **a key cut for one goes into the other**\n- So a side effect is usually **the right drug doing the right thing at a receptor you were not aiming at**. Salbutamol's racing heart is beta-1 receptors obeying it correctly\n- **Selectivity** is how many times more tightly it binds the wanted receptor -- about **20** -- so **the dose the wrong receptor feels = dose given / selectivity**\n- The **route** is worth **40** on its own, and the two multiply: **20 x 40 = 800 times the aim**, only a factor of 20 of it from chemistry\n- **A divider is not a ceiling.** Ten puffs is five times two puffs at the heart as well as the lungs, so **the only thing that caps the dose is somebody counting puffs**\n- **And when factors multiply their sizes are not a ranking:** doubling selectivity and halving the dose both land on **2.5 ug**\n\n**Still standing:** selectivity is a **measured** ratio, treated here as one fixed number. And nothing here says **how many** receptors must be occupied before anything happens.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 30, Level 2", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- How Do Medicines Reach the Right Place?**\n\n**Summary Table:**\n| | Level 1 said | Level 2 finds |\n| --- | --- | --- |\n| **Physics** | walls add to the **wait** | a wall takes a **cut** -- so **skip** the liver rather than improve it |\n| **Chemistry** | **thickness** decides when | a stomach keeps bad time, so the coating is a **pH switch** |\n| **Biology** | one key, one lock | the wrong lock fits, so a side effect is the drug **working** in the wrong place |\n\n**What ties all three together:** each discipline found a way to aim, and **none of them is aiming.** A drug still goes everywhere. The route makes the rest of the body get a fortieth, the trigger makes the stomach get nothing, the shape makes the wrong receptor feel a twentieth -- **multiply them and the target answers about 800 times louder.**\n\nAnd all three gave the same kind of answer: **not a better number, but a different quantity.**\n\n**The one line to remember:** nothing ever aims a medicine at a headache, because the dose reaches your elbow and your toes as well -- so a tablet is a ratio rather than a target, and the amount is still set by somebody counting puffs.\n\n**Big Idea 30 is complete at Level 2.**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
