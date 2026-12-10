import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 30, physics.
 *
 * P30 had the whole dose diffusing from the intake site to the target, with walls adding
 * to the WAIT. That is the simplification: a wall does not only delay a drug, it takes a
 * CUT, and two of them in a row multiply.
 *
 *   arrives in the blood = dose x share surviving the gut x share surviving the liver
 *
 * Everything absorbed from the gut goes to the liver FIRST, through its own vein, before
 * it reaches the rest of the body -- the first pass. Morphine: 0.90 x 0.28 = 25%, so
 * 30 mg swallowed arrives as 7.6 mg, which is less than a 10 mg injection delivers. The
 * same drug, the same unit, and the bigger number is the weaker dose.
 *
 * The limit is the structure of a product. Pushing the gut share from 90% to 100% takes
 * morphine from 7.6 mg to 8.4 mg; putting the tablet UNDER THE TONGUE, where the veins
 * drain straight into the general circulation and skip the liver altogether, takes it to
 * 27 mg. Removing a multiplier beats improving one, 3.2 times over.
 *
 * Frame of reference stated: 'arrives' means reaching the blood that supplies the whole
 * body, the shares are of what entered the previous stage, and the liver's share is what
 * it does NOT destroy.
 *
 * Still standing: the two shares are measured for each drug rather than worked out, and
 * they differ between people -- which is why some drugs need a blood test. Nothing here
 * says how long the journey takes, only how much survives it. And it stops at the blood:
 * what fraction then reaches the aching head is a different question, and P30's diffusion
 * is the start of its answer.
 */
export function getL2P30Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "P30 had a pill's medicine spreading out from the stomach until it reached your head, and said that every wall on the way **adds to the wait**. That is true, and it is half the story.\n\n**A wall does not only slow a drug down. It takes a cut.** Some of what arrives at a barrier never gets through at all -- and what is lost is gone, not merely late.\n\nSo follow a swallowed tablet properly, because there is a stage P30 did not mention and it is the important one.\n\n1. The tablet **dissolves** in the gut, and the dissolved drug crosses the **gut wall**. Not all of it does: some passes straight through you\n2. Then comes the part nobody expects. Blood leaving the gut does **not** join the general circulation. It goes first, through a vein of its own, to the **liver**\n3. The liver's job is to destroy things that do not belong in blood, and it is extremely good at it. It cannot tell a medicine from a poison\n4. **Only what the liver lets through** reaches the blood that supplies your head, your heart and everywhere else\n\nThat third step has a name: the **first pass**. Everything swallowed gets one, before it has done anything at all.\n\nSo the quantity we actually care about is not the dose. It is what arrives:\n\n**arrives in the blood = dose x share surviving the gut x share surviving the liver**\n\nYour dials are **Dose Swallowed**, in milligrams, and **Share the Liver Lets Through**, as a percentage.\n\nHere is the question to open on. **Morphine** is a strong painkiller. Its gut share is about 90% and its liver share is about 28%. Is 30 mg swallowed stronger or weaker than 10 mg injected?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'weaker', label: "Weaker — only about a quarter of the swallowed dose arrives, so 30 mg becomes about 7.6 mg.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'stronger', label: "Stronger, because 30 mg is three times 10 mg and it is the same drug either way.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "It is the same drug. **It is not the same amount of drug arriving**, and that is the only thing a drug can act on.\n\nAn injection goes straight into the blood that supplies the whole body. Nothing is lost, so 10 mg injected is 10 mg arriving.\n\nA swallowed tablet runs the gauntlet:\n\n**30 mg x 0.90 x 0.28 = 7.6 mg**\n\n**Seven and a half milligrams against ten.** Three times the number on the packet, and less medicine where it matters.\n\nThis is not a curiosity -- it is why every drug has a **different dose for every route**, printed separately, and why swapping them is one of the most dangerous mistakes in medicine. A patient who cannot swallow and is switched from tablets to an injection at the same number of milligrams gets roughly **four times** the intended dose.\n\nAnd notice the shape of the sum. The two shares **multiply**, because the barriers are one after the other: whatever gets through the gut wall then has to get past the liver. Nothing reaching the liver can be more than what left the gut.",
            options: [
                { id: 'cont', label: "So which barrier should you attack?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "Both shares matter, but they are not equally worth fixing, and the arithmetic of a product says which.\n\nThe frame of reference first, because it is easy to muddle. Each share is a share of **what entered that stage**, not of the original dose. And the liver's share is what it **does not** destroy.\n\n| **drug** | **gut** | **liver** | **arrives** |\n| --- | --- | --- | --- |\n| paracetamol | 95% | 93% | **88%** |\n| morphine | 90% | 28% | **25%** |\n| propranolol | 95% | 27% | **26%** |\n| glyceryl trinitrate | 95% | 1% | **0.9%** |\n\nRead the middle column. **Paracetamol's liver barely touches it; glyceryl trinitrate keeps only one part in a hundred of itself.** Same organ, same journey, utterly different outcomes -- because the liver has different machinery for different shapes, and some shapes it recognises instantly.\n\nNow take morphine and try to improve it.\n\n**Fix the gut.** Make it dissolve perfectly, so the gut share goes from 90% to a flawless 100%:\n30 mg x 1.00 x 0.28 = **8.4 mg**, up from 7.6. A gain of eleven per cent for a perfect result.\n\n**Skip the liver.** Put the tablet **under the tongue** instead of swallowing it. The veins under your tongue drain into the blood that supplies the whole body **without passing through the liver at all** -- so there is no first pass:\n30 mg x 0.90 x 1.00 = **27 mg**\n\n**Twenty-seven against eight and a half.** Removing a barrier is worth **3.2 times** what perfecting the other one is worth, and it needed no chemistry -- just a different place to put the tablet.",
            options: [
                { id: 'work', label: "Why does under the tongue skip the liver?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Because of where the veins go, and nothing else.** This is plumbing, not chemistry.\n\nThe gut is drained by a vein that goes to the liver. The mouth, the skin, the lungs and the muscles are drained by veins that go to the heart and straight out to the body. So the route decides whether there is a first pass at all:\n\n| **route** | **goes through the liver first?** |\n| --- | --- |\n| Swallowed | **yes** |\n| Under the tongue | **no** |\n| Injected | **no** |\n| Breathed in | **no** |\n| Through the skin, as a patch | **no** |\n\n**Every way of giving a drug except swallowing it avoids the first pass.** That one fact explains an enormous amount of medicine that otherwise looks arbitrary.\n\n**Glyceryl trinitrate** is the clearest case. It opens the blood vessels of a heart in trouble, and it is useless swallowed -- 0.9% arrives, and far too slowly. It is given as a **spray or a tablet under the tongue**, where about 38% arrives in a couple of minutes. A drug that is worthless by one route and life-saving by another, with no change to the molecule.\n\n**And this is why a tablet dose is not a mistake when it looks enormous.** Paracetamol comes as 500 mg because 88% of it arrives and you need a few hundred milligrams in the blood. If the liver destroyed three-quarters of it, the tablet would have to be 2 g. **The number on the packet is the dose plus the toll.**",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Propranolol** slows a racing heart. Its gut share is **95%** and its liver share is **27%**.\n\nA patient takes **80 mg** as a tablet. How much reaches the blood that supplies the body -- and what injected dose would match it?",
            options: [
                { id: 'right', label: "About 20.5 mg arrives: 80 × 0.95 × 0.27. So an injection of about 20 mg would match an 80 mg tablet.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'added', label: "About 97 mg — the two shares add up to 122%, so a bit more than the dose arrives.", nextNodeId: 'math_wrong' },
                { id: 'onlygut', label: "76 mg, from 80 × 0.95 — the liver share is about how fast it works, not how much.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**80 x 0.95 x 0.27 = 20.5 mg**, so an 80 mg tablet and a 20 mg injection are about the same dose of medicine. That really is how propranolol is prescribed.\n\nThe two mistakes in the other answers are both worth naming, because they are the two ways a product goes wrong.\n\n**Adding the shares.** 95% + 27% is 122%, which should look impossible straight away -- more than the whole dose arriving. Shares of surviving a journey can only ever **multiply**, because each stage acts on what the stage before it handed over. Nothing can survive a barrier it never reached.\n\n**Forgetting one.** 80 x 0.95 = 76 mg counts the gut wall and ignores the liver entirely -- and the liver is the barrier doing almost all the work here. It removes 73% while the gut wall removes 5%. **When two factors multiply, the small one decides the answer**, so the one worth knowing is always the smallest.\n\nCheck it on the table from before. Paracetamol and propranolol have nearly identical gut shares, 95% apiece. Their arriving amounts are **88%** and **26%**. The gut told you nothing at all.",
            options: [
                { id: 'retry', label: "They multiply, and the smaller share decides it.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is the journey, drawn as a stream whose **width** is the amount of drug. It narrows at the **gut wall** and narrows again at the **liver** -- two **tolls** on one journey -- and what is left flows on to the body. The bar underneath is the share that arrives.\n\nThings worth doing:\n\n- Start at **30 mg** with the liver letting **28%** through -- morphine. Read the stream: a wide start, barely thinner after the gut wall, and then most of it gone at the liver. **7.6 mg** at the end\n- Now take **Share the Liver Lets Through** up to 93%, which is paracetamol's. The last narrowing almost disappears and 25 mg arrives. **One dial, three and a half times the medicine**\n- Put it down to 1%, glyceryl trinitrate swallowed, and watch the stream reduce to a thread. 0.3 mg out of 30\n- Then hold the liver at 28% and sweep **Dose Swallowed** instead. The stream gets wider everywhere and the **shape** never changes: the share that arrives is the same at every dose\n- Which is the useful thing to see. **The barriers set a share, so doubling the dose doubles what arrives** -- and no dose at all makes a 1% liver share into a good route\n- Find the setting where a swallowed 30 mg and an injected 10 mg match. It is a liver share of about **37%**, and below that the swallowed tablet loses to an injection a third of its size",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Grapefruit juice** blocks one of the liver's main drug-destroying enzymes for about a day.\n\nA patient takes a tablet whose liver share is normally **25%**. With grapefruit juice, the liver only destroys half as much, so the share becomes about **50%**.\n\nThey take their usual dose. What have they taken?",
            options: [
                { id: 'double', label: "About double their intended dose — the arriving amount is proportional to the liver share, so doubling the share doubles what arrives.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'same', label: "The same dose — the tablet is unchanged, so the dose is unchanged.", nextNodeId: 'checkpoint_wrong' },
                { id: 'quarter', label: "A quarter more, since the share went from 25% to 50% and that is 25 percentage points.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "The tablet is unchanged, and **the tablet was never the dose**. What arrives is.\n\n**arrives = dose x gut share x liver share**, and only one thing in that product moved:\n\n| | **normally** | **with grapefruit juice** |\n| --- | --- | --- |\n| Liver share | **25%** | **50%** |\n| Arriving, from a 100 mg tablet | **24 mg** | **48 mg** |\n\nDouble. And the patient did nothing wrong -- they took the prescribed tablet at the prescribed time.\n\nThe 25-percentage-points answer is the trap worth understanding. Going from 25% to 50% is 25 percentage points, and it is also **twice as much**. When a number is a **multiplier**, what matters is the ratio and not the difference. Going from 1% to 26% is also 25 percentage points, and it is **twenty-six times** as much medicine.\n\n**So the first-pass share is the most dangerous number in the sum**, because it is the one that can change without anybody touching the dose. It moves with grapefruit, with other medicines, with liver disease, with age, and from one person to the next for no visible reason.\n\nWhich is why some drugs are prescribed by blood test rather than by dose. **If you cannot trust the multiplier, measure the answer instead.**",
            options: [
                { id: 'retry', label: "The share is a multiplier, so doubling it doubles what arrives.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Exactly -- and it reveals which number in the sum is the dangerous one.**\n\nThe dose is written on the packet and does not change. The gut share is a property of the tablet and barely changes. **The liver share changes constantly**, and nothing about the patient or the tablet shows it:\n\n| **what moves the liver share** | |\n| --- | --- |\n| Grapefruit juice | blocks the enzyme for about a day |\n| Another medicine | may block it, or speed it up |\n| Liver disease | destroys less, so more arrives |\n| Age | the very young and the old destroy less |\n| Person to person | differs several times over for no visible reason |\n\nSo the honest answer to *how do medicines reach the right place* starts with something uncomfortable: **for a swallowed drug, how much arrives is not fully under anyone's control.**\n\nAnd the way round it is the one this lesson found. **Change the route and the whole multiplier disappears** -- under the tongue, through the skin, breathed in, injected. None of them pass the liver first, so none of them has a share that grapefruit can move.\n\n**A barrier you remove cannot vary.** That is worth more than a barrier you have improved.",
            options: [
                { id: 'disc', label: "Remove the multiplier, not improve it!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that P30's walls take a cut as well as a delay, and that the cuts multiply.**\n\n- A swallowed drug crosses the **gut wall**, and then everything absorbed goes **to the liver first**, by a vein of its own, before reaching the blood that supplies the body. That is the **first pass**\n- The liver destroys things that do not belong in blood and **cannot tell a medicine from a poison**\n- So **arrives in the blood = dose x gut share x liver share**, and each share is of what entered **that** stage\n- **Morphine: 30 mg x 0.90 x 0.28 = 7.6 mg**, which is less than a **10 mg** injection delivers. Three times the number on the packet and less medicine arriving -- which is why every drug has a separate dose for every route\n- The shares **multiply** rather than add, because nothing can survive a barrier it never reached. 95% + 27% would be 122%, more than the whole dose\n- **So the smallest share decides the answer.** Paracetamol and propranolol both have 95% gut shares and arrive at **88%** and **26%**: the gut told you nothing\n- Perfecting the gut takes morphine from 7.6 mg to **8.4 mg**. Putting it **under the tongue**, where the veins skip the liver, takes it to **27 mg**. **Removing a multiplier is worth 3.2 times improving one**\n- And that is plumbing, not chemistry. **Every route except swallowing avoids the first pass** -- under the tongue, injected, breathed in, through the skin. Which is why **glyceryl trinitrate** is useless swallowed at 0.9% and life-saving under the tongue at 38%\n- **The liver share is the dangerous number**, because it moves without anybody touching the dose: grapefruit juice doubles it for a day, and so can another medicine, liver disease, age, or simply being a different person. 25% to 50% is 25 percentage points **and twice the medicine** -- for a multiplier, the ratio is what counts\n- **A barrier you remove cannot vary**, which is worth more than a barrier you have improved\n- **Still standing:** both shares are **measured** for each drug, not worked out, and they differ between people -- which is why some drugs are prescribed by blood test instead of by dose. Nothing here says how **long** the journey takes, only how much survives it. And it stops at the blood: what share then reaches an aching head is a different question, and P30's diffusion is the beginning of its answer.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Physics Complete -- How Do Medicines Reach the Right Place?**\n\nP30 asked how a pill gets from your stomach to your head. This one asks how much of it ever starts the journey.\n\n**Summary Table:**\n| | P30 said | L2P30 says |\n| --- | --- | --- |\n| What a wall does | adds to the **wait** | takes a **cut**, and the cut is permanent |\n| The journey | gut, then the body | gut, then **the liver**, then the body |\n| That middle step | -- | the **first pass**, which only swallowing has |\n| The sum | -- | **dose x gut share x liver share** |\n| Why multiply | -- | nothing survives a barrier it never reached |\n| Morphine, 30 mg swallowed | -- | **7.6 mg** -- less than a 10 mg injection |\n| Which share matters | -- | the **smallest**: 95% gut shares gave 88% and 26% |\n| Perfect the gut | -- | 7.6 mg becomes **8.4 mg** |\n| Skip the liver | -- | 7.6 mg becomes **27 mg** |\n| The dangerous number | -- | the **liver share**: grapefruit doubles it |\n\n**What comes next:** C30 gave a coating whose thickness decides **how long** before the medicine is let out. L2C30 asks whether a timer can possibly work in a body whose clock is unreliable -- and finds that a coating has to know **where** it is instead.\n\n**The one line to remember:** a swallowed drug pays a toll at the gut wall and a much larger one at the liver, and because the two shares multiply rather than add, the only reliable way to get more medicine to a patient is not a better tablet but a different route -- which is why a tablet under the tongue can be worth three times the same tablet swallowed.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
