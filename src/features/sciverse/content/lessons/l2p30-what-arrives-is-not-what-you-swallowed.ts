import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 30, physics.
 *
 * P30 had the whole dose diffusing from the intake site to the target, with walls adding
 * to the WAIT. That is the simplification: a wall does not only delay a drug, it takes a
 * CUT, and two of them in a row multiply.
 *
 *   arrives = dose x gut share x liver share
 *
 * Everything absorbed from the gut goes to the liver FIRST, by a vein of its own, before
 * it reaches the rest of the body -- the first pass. Morphine: 9 in 10 cross the gut wall
 * and 3 in 10 of those survive the liver, so 30 mg swallowed arrives as about 8 mg, which
 * is less than a 10 mg injection delivers. The bigger number on the packet is the weaker
 * dose. The shares are rounded to tenths on purpose: they are measured per drug and vary
 * from person to person, so a second decimal place would be false precision and would
 * cost the learner the mental arithmetic.
 *
 * The limit is the structure of a product. A perfect gut wall takes morphine from 8 mg to
 * 9; putting the tablet UNDER THE TONGUE, where the veins skip the liver altogether,
 * takes it to 27. Removing a multiplier beats improving one.
 *
 * Frame of reference stated: 'arrives' means reaching the blood that supplies the whole
 * body, each share is of what reached THAT stop, and the liver's share is what it does
 * NOT destroy.
 *
 * Still standing: the shares are measured for each drug rather than worked out, and they
 * differ between people -- which is why a few drugs are prescribed by blood test. Nothing
 * here says how long the journey takes, only how much survives it.
 */
export function getL2P30Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "P30 said a pill's medicine spreads out from your stomach until it reaches your head, and that every wall on the way **adds to the wait**.\n\n**A wall does more than that. It takes a cut** -- some of what arrives never gets through, and what is lost is gone, not late.\n\nSo a swallowed tablet makes three stops, and the middle one surprises everybody:\n\n1. It dissolves, and the drug crosses the **gut wall**\n2. The blood leaving your gut does **not** join the rest. It goes first to the **liver**\n3. Only what the liver lets through reaches your head, your heart and everywhere else\n\nStep 2 is called the **first pass**, and only swallowing has one. The liver's job is to destroy things that do not belong in blood, and **it cannot tell a medicine from a poison.**\n\nEach stop lets a **share** through, so:\n\n**arrives = dose x gut share x liver share**\n\nYour dials are **Dose Swallowed**, in milligrams, and **Share the Liver Lets Through**.\n\n**Morphine** is a strong painkiller. About **9 in 10** of it crosses the gut wall, and about **3 in 10** of that survives the liver. Is **30 mg** swallowed stronger or weaker than **10 mg** injected?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'weaker', label: "Weaker — most of it is lost on the way, so 30 mg becomes about 8 mg.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'stronger', label: "Stronger, because 30 mg is three times 10 mg and it is the same drug either way.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "It is the same drug. **It is not the same amount of drug arriving**, and arriving is all a drug can act on.\n\nAn injection goes straight into the blood. Nothing is lost, so 10 mg injected is 10 mg arriving.\n\nA swallowed tablet pays two cuts, one after the other:\n\n| | | |\n| --- | --- | --- |\n| Swallowed | **30 mg** | |\n| Past the gut wall, 9 in 10 | **27 mg** | |\n| Past the liver, 3 in 10 | **about 8 mg** | **this is the dose** |\n\n**Eight milligrams against ten.** Three times the number on the packet, and less medicine where it matters.\n\nThat is why every drug has a **different dose for every route**, printed separately -- and why swapping them is one of the most dangerous mistakes in medicine.",
            options: [
                { id: 'cont', label: "So which barrier should you attack?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Right -- and here is the sum, written out.**\n\n30 mg swallowed. **9 in 10** cross the gut wall, so **27 mg** reaches the liver. **3 in 10** of that survives, so **about 8 mg** arrives. Against a 10 mg injection, which loses nothing.\n\nNow, why the two shares **multiply** rather than add.\n\nEach share is a share of **what reached that stop**, not of the original dose. Nothing can survive a barrier it never got to. If you added them you would get 9 in 10 plus 3 in 10, which is more than everything -- a tablet handing back more than you swallowed.\n\nNow, morphine's 8 mg is disappointing. There are two ways to improve it, and they are worth wildly different amounts.\n\n**Fix the gut.** Make it dissolve perfectly, so all 10 in 10 cross the wall:\n\n30 mg, all past the gut, 3 in 10 past the liver = **9 mg**, up from 8.\n\n**Skip the liver.** Put the tablet **under the tongue** instead of swallowing it:\n\n30 mg, 9 in 10 past the gut, nothing lost at the liver = **27 mg**.\n\n**Twenty-seven against nine.** A perfect gut wall was worth one extra milligram. Removing the liver was worth **three times the whole thing** -- and it needed no chemistry at all, just a different place to put the tablet.",
            options: [
                { id: 'work', label: "Why does under the tongue skip the liver?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Because of where the veins go. This is plumbing, not chemistry.**\n\nYour gut is drained by a vein that runs to the liver. Your mouth, skin, lungs and muscles are drained by veins that run to the heart and straight out to the body.\n\nSo **every route except swallowing skips the first pass** -- under the tongue, injected, breathed in, or through the skin as a patch. One fact, and a great deal of medicine stops looking arbitrary.\n\n**Glyceryl trinitrate** is the clearest case. It opens the blood vessels of a heart in trouble, and swallowed it is useless -- the liver destroys almost all of it. Under the tongue it is life-saving. Same molecule, different doorway.\n\n**And it explains why some tablets look enormous.** A **paracetamol** tablet is 500 mg because the liver barely touches it and you need a few hundred milligrams in the blood. If the liver destroyed most of it, the tablet would have to be four times the size. **The number on the packet is the dose plus the toll.**",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A different drug. **8 in 10** of it crosses the gut wall, and **5 in 10** of that gets past the liver.\n\nA patient swallows a **100 mg** tablet. How much arrives in the blood that supplies the body?",
            options: [
                { id: 'right', label: "40 mg — 100 goes to 80 past the gut wall, and 80 goes to 40 past the liver.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'added', label: "130 mg — 8 in 10 and 5 in 10 add up to more than the whole tablet.", nextNodeId: 'math_wrong' },
                { id: 'onlygut', label: "80 mg — the gut wall is the barrier that counts, and the liver only slows it down.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**100 mg, then 8 in 10, then 5 in 10.**\n\n100 x 8/10 = **80 mg** reaches the liver. 80 x 5/10 = **40 mg** gets out of it.\n\nThe two wrong answers are the two ways a product goes wrong, and both are worth naming.\n\n**Adding the shares.** 8 in 10 plus 5 in 10 is more than everything, which should look impossible at once -- more medicine arriving than was swallowed.\n\n**Forgetting one.** Stopping at 80 mg counts the gut wall and ignores the liver, which is doing more of the damage here.\n\n**When two shares multiply, the smaller one decides the answer.** So the share worth knowing about a drug is always its smallest.",
            options: [
                { id: 'retry', label: "They multiply, and the smaller share decides it.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is the journey, drawn as a stream whose **width** is the amount of drug. It narrows at the **gut wall**, narrows again at **the liver** -- two tolls on one journey -- and what is left flows on to the body.\n\nThings worth doing:\n\n- Start at **30 mg** with the liver letting **30%** through, which is morphine. A wide start, barely thinner after the gut wall, then most of it gone at the liver. **About 8 mg** at the end\n- Take the liver dial up to **90%**, which is roughly paracetamol. The last narrowing almost disappears. **One dial, three times the medicine**\n- Now hold the liver still and sweep **Dose Swallowed**. The stream gets wider everywhere and the **shape never changes**: the share arriving is the same at every dose\n- Which is the thing to see. **The barriers set a share**, so doubling the dose doubles what arrives -- and no dose at all rescues a bad route",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Grapefruit juice** blocks one of the liver's main drug-destroying enzymes for about a day.\n\nA patient takes a tablet whose liver share is normally **3 in 10**. With grapefruit juice the liver destroys only half as much, so the share becomes **6 in 10**.\n\nThey take their usual tablet, at the usual time. What have they actually taken?",
            options: [
                { id: 'double', label: "About double their intended dose — the arriving amount is proportional to the liver share, so doubling the share doubles what arrives.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'same', label: "The same dose — the tablet is unchanged, so the dose is unchanged.", nextNodeId: 'checkpoint_wrong' },
                { id: 'quarter', label: "A little more — the share moved by 3 in 10, so about three tenths more arrives.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "The tablet is unchanged -- and **the tablet was never the dose.** What arrives is.\n\nOnly one thing in the sum moved, and it is a multiplier:\n\n| | **normally** | **with grapefruit juice** |\n| --- | --- | --- |\n| Liver share | **3 in 10** | **6 in 10** |\n| Arriving, from 30 mg | **8 mg** | **16 mg** |\n\n**Double.** And the patient did nothing wrong: they took the prescribed tablet at the prescribed time.\n\n**A share is a multiplier, so what counts is how many times bigger it got, not how many points.** Going from 3 in 10 to 6 in 10 is twice as much medicine, however you choose to describe the gap.",
            options: [
                { id: 'retry', label: "The share is a multiplier, so doubling it doubles what arrives.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Exactly -- and it shows which number in the sum is the dangerous one.**\n\nThe dose is printed on the packet and does not change. The gut share belongs to the tablet and barely changes. **The liver share changes constantly, and nothing about the patient or the tablet shows it.** Grapefruit moves it. So does another medicine, liver disease, age, or simply being a different person.\n\nSo the honest answer to *how do medicines reach the right place* begins with something uncomfortable: **for a swallowed drug, how much arrives is not fully under anyone's control.**\n\nAnd the way round it is the one this lesson already found. **Change the route and the whole multiplier disappears.** Under the tongue, through the skin, breathed in, injected -- none of them meet the liver first, so none of them has a share that grapefruit can move.\n\n**A barrier you remove cannot vary. That is worth more than a barrier you have improved.**",
            options: [
                { id: 'disc', label: "Remove the multiplier, not improve it!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that P30's walls take a cut as well as a delay.**\n\n- Everything absorbed from the gut goes **to the liver first**. That is the **first pass**, and the liver **cannot tell a medicine from a poison**\n- **arrives = dose x gut share x liver share.** They multiply, because nothing survives a barrier it never reached\n- **Morphine: 30 mg in, about 8 mg arrives** -- less than a 10 mg injection, which is why every drug has a separate dose for every route\n- A perfect gut wall is worth 1 mg. **Under the tongue, where the veins skip the liver, is worth 27.** Removing a barrier beats improving one\n- **And the liver share is the dangerous number**, because grapefruit juice can double it without anybody touching the dose\n\n**Still standing:** the shares are **measured** for each drug, not worked out, and they differ from person to person -- which is why a few drugs are prescribed by blood test. And nothing here says how **long** any of it takes.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Physics Complete -- How Do Medicines Reach the Right Place?**\n\n**Summary Table:**\n| | P30 said | L2P30 says |\n| --- | --- | --- |\n| What a wall does | adds to the **wait** | takes a **cut** |\n| The journey | gut, then the body | gut, then **the liver**, then the body |\n| The sum | -- | **dose x gut share x liver share** |\n| Morphine, 30 mg | -- | **about 8 mg** arrives |\n| The best repair | -- | **skip the liver**: 8 mg becomes 27 |\n\n**What comes next:** C30 gave the coating a thickness, so it opens after a set time. L2C30 asks whether a timer can work in a body whose clock cannot be trusted.\n\n**The one line to remember:** a swallowed drug pays a small toll at the gut wall and a large one at the liver, so the way to get more medicine to a patient is not a better tablet but a different doorway.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
