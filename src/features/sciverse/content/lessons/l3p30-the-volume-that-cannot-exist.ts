import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 30, physics.
 *
 * L2P30 ended by admitting it stopped at the blood: 'what fraction then reaches the
 * aching head is a different question, and P30's diffusion is the start of its answer.'
 * This lesson is that question, and the answer is a division.
 *
 *   apparent volume = amount put in / concentration measured in the blood
 *
 * Inject 1,000 ug of digoxin, wait for it to settle, measure 2.0 ug/L in the plasma:
 * 1,000 / 2.0 = 500 L. A 70 kg person is about 70 L. The answer is SEVEN PEOPLE, which
 * cannot be a volume -- so the assumption behind the division is wrong, and it is the
 * assumption that the drug stayed in the blood. Read the other way: 3 L of plasma at
 * 2.0 ug/L holds 6 ug of the 1,000, so 99.4% of the dose is somewhere else.
 *
 * Mechanism, and it is P30's own rule: diffusion runs until the crowding equalises. If
 * something on the far side GRIPS the drug, the crowding never equalises, so it keeps
 * going. Digoxin binds a pump protein in muscle, and there is 30 kg of muscle against
 * 3 L of plasma.
 *
 * Two decisions change. The loading dose is target concentration x apparent volume:
 * 1.5 ug/L x 500 L = 750 ug, against a 125 ug daily dose -- six days' worth on day one,
 * and that is arithmetic rather than a mistake. And dialysis cannot help, because
 * cleaning the plasma perfectly removes 6 ug of 1,000. Read small, the same division
 * says the opposite: warfarin's 10 L means albumin is holding it IN the blood.
 *
 * Frame of reference stated: the amount is what reached the blood (so the dose is
 * injected, which L2P30 showed is the only route with no toll), the concentration is
 * measured in blood plasma after distribution has finished, and the apparent volume is
 * the volume the dose WOULD have needed had it all stayed in the blood.
 *
 * Still standing: the division says how much of the dose is outside the blood, never
 * which tissue -- digoxin's muscle and amiodarone's fat were found by other means. It
 * assumes the moving about has finished. And it says nothing about what makes a molecule
 * leave the blood in the first place, which is L3C30.
 */
export function getL3P30Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P30 worked out how much of a swallowed drug survives the journey to the blood, and then stopped, with an admission: **it stops at the blood. What fraction then reaches the aching head is a different question.**\n\nThis is that question, and it has an odd answer, so start with the measurement rather than the theory.\n\n**Inject a known amount of drug straight into the blood.** No gut wall, no liver, no first pass -- L2P30 showed an injection is the one route with no toll, so every microgram is in there. Wait until the concentration stops changing quickly. Then take a blood sample and measure.\n\n**Digoxin** steadies a heart whose beat has lost its rhythm. Inject **1,000 micrograms**. Wait. The plasma comes back at **2.0 micrograms per litre**.\n\nNow do the only division available. If the drug spread evenly through some volume of liquid, that volume is the amount divided by the concentration:\n\n**apparent volume = amount put in / concentration measured in the blood**\n\n**1,000 ug / 2.0 ug per litre = 500 litres**\n\nYour dials are **Dose Injected**, in micrograms, and **Blood Concentration Measured**, in micrograms per litre.\n\nAn adult weighs about 70 kg, and is mostly water, so the whole person is about **70 litres** -- blood, bones, brain, everything. The division says **500**.\n\n**That is a volume which cannot exist.** No patient can hold it.\n\nWhat has gone wrong?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'notin', label: "Nothing is wrong with the division — the assumption is. The drug did not stay in the blood, so the blood sample is not measuring the whole dose.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'instrument', label: "The measurement must be wrong — 500 litres is impossible, so either the dose or the concentration was mismeasured.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Both measurements are easy and both are right.** A syringe holds a known amount, and measuring a concentration in plasma is routine -- hospitals do it on digoxin every day, precisely because of what you are about to find.\n\nSo the impossible answer is real, and an impossible answer is not a failure. **It is a disproof.** The division assumed something, the answer came out absurd, and therefore the assumption is false. The only assumption in sight is the one hiding in the phrase *spread evenly through some volume of liquid*.\n\nRead the same numbers the other way round and the assumption collapses in one line. **Blood plasma is about 3 litres.** So the amount of digoxin actually in the plasma is:\n\n**3 L x 2.0 ug per litre = 6 ug**\n\nSix micrograms. **Out of a thousand.**\n\n| | |\n| --- | --- |\n| Injected | **1,000 ug** |\n| In the plasma when measured | **6 ug** |\n| Share of the dose in the plasma | **0.6%** |\n| Share somewhere else | **99.4%** |\n\nThe blood is not where the drug is. **The blood is the corridor it travelled down**, and by the time you sample it, almost all of the drug has walked off into the rooms.\n\nSo the 500 litres is not a volume of anything. It is the volume the dose **would** have needed if it had all stayed in the blood -- which is why it is always called the **apparent** volume. Its size is a measure of how wrong that idea is.",
            options: [
                { id: 'cont', label: "So where did it go, and why?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**The division is fine. The assumption is not** -- and an impossible answer is a **disproof** rather than a failure. It assumed the drug spread evenly through some volume and stayed there, so that is the assumption which is false.\n\nRead the same numbers the other way and it falls apart in one line. **Blood plasma is about 3 litres**, so the digoxin actually in the plasma is **3 L x 2.0 ug per litre = 6 ug** -- out of a thousand. **0.6% of the dose is in the blood you sampled, and 99.4% is somewhere else.**\n\nSo the 500 litres is not a volume of anything. It is the volume the dose **would** have needed had it all stayed in the blood, which is why it is always called the **apparent** volume. Its size measures how wrong that idea is.\n\n**The frame of reference next, because every word in this division needs one.** The amount is what reached the blood. The concentration is measured in **blood plasma** -- the clear liquid part, with the cells spun out -- after the drug has finished moving about. And the **apparent volume** is the volume the dose would have needed had it all stayed in the blood.\n\nNow the mechanism, and it is already yours. **P30 said diffusion carries a substance from crowded places towards emptier ones, and dies away once the crowding equalises.** Inject a drug and the blood is suddenly the crowded place, so the drug diffuses out into every tissue the blood touches.\n\nThat should stop when the crowding is equal. **It does not stop, and that is the whole lesson.**\n\n**Because diffusion equalises what is free, not what is held.** Digoxin binds tightly to a pump protein in **muscle**. A bound molecule is not crowding anything -- it is out of the counting. So the free concentration in the muscle stays low, the crowding never equalises, and the drug keeps on leaving the blood until the muscle's grip is satisfied.\n\nAnd there is a great deal of muscle. **About 30 kg of it, against 3 litres of plasma.**\n\nSo the apparent volume is doing something useful after all. **It measures the grip of everything that is not blood.** Read it as a number of bodies:\n\n| **drug** | **apparent volume** | **as whole bodies** | **where it is** |\n| --- | --- | --- | --- |\n| warfarin | **10 L** | 0.14 | held **in** the blood |\n| ethanol | **42 L** | 0.6 | all the body's water, evenly |\n| digoxin | **500 L** | **7** | gripped by **muscle** |\n| amiodarone | **4,700 L** | **67** | dissolved in **body fat** |\n\n**Warfarin is the same arithmetic read backwards.** Ten litres is less than the body's water, which is just as impossible the other way -- a drug cannot fail to reach the tissues it is flowing past. It means something in the blood is holding on: about 99% of warfarin is stuck to **albumin**, the most common protein in plasma, and albumin is too big to leave a blood vessel. **A small apparent volume is a grip on the inside.**",
            options: [
                { id: 'work', label: "Does this change what you actually do?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**It decides the first dose, and it decides whether an overdose can be treated.** Both come straight out of the division.\n\n**One: the first dose is not the daily dose.**\n\nTurn the formula round. To reach a chosen concentration in the blood, you have to supply enough to fill the apparent volume at that concentration:\n\n**amount needed = target concentration x apparent volume**\n\nDigoxin's useful range is about 1.0 to 2.0 ug per litre. Aim at **1.5**:\n\n**1.5 ug per litre x 500 L = 750 ug**\n\nThe **daily** dose of digoxin is **125 ug**. So the first dose has to be about **six days' worth**, given at once -- and that is not a prescribing error, it is arithmetic. It has a name: a **loading dose**. The drug is filling 500 litres of grip before any of it shows up as a useful blood level.\n\nCompare a drug whose apparent volume is only **20 litres**. The same target costs **1.5 x 20 = 30 ug**. **Twenty-five times less, for an identical blood level.** Nothing about the target changed; the volume is the entire difference.\n\n**Two: an overdose of digoxin cannot be dialysed out.**\n\nDialysis cleans blood. Clean the plasma **perfectly** -- every molecule, not a share of them -- and you have removed:\n\n**3 L x 2.0 ug per litre = 6 ug of 1,000**\n\nSix thousandths of the dose, and the muscle immediately releases more to replace it. This is why digoxin poisoning is treated with an **antibody** that binds the drug instead, and why aspirin poisoning, where the apparent volume is about **11 litres**, is dialysed routinely.\n\n**The apparent volume tells you where the drug is without looking.** And where it is decides whether a machine that cleans blood is any use at all.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Amiodarone** also steadies a heart. Its apparent volume is about **4,700 litres** -- sixty-seven whole bodies -- because it dissolves into body fat.\n\nA patient is started on it. What should you expect, and what would dialysis achieve?",
            options: [
                { id: 'right', label: "A very large loading dose spread over days, because 4,700 litres has to be filled before the blood level is useful — and dialysis would achieve essentially nothing, since almost none of the drug is in the blood.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'small', label: "A small dose, because a drug that spreads into 4,700 litres is clearly very powerful and a little goes a long way.", nextNodeId: 'math_wrong' },
                { id: 'dialysis', label: "A normal loading dose, and dialysis would work well, because a drug spread through that much of the body is easy to reach from the blood.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Amiodarone really is loaded over about a week**, roughly 200 mg three times a day, before dropping to 200 mg once daily. That is about **4 grams** to begin and **0.2 grams** to continue -- a twentyfold difference, and the apparent volume is why.\n\nThe two wrong answers are the two ways to misread a big apparent volume, and both are worth naming.\n\n**It is not a sign of strength.** A large apparent volume means the drug is **hard to keep in the blood**, which is a reason to give *more*, not less. It says nothing whatever about how powerful the molecule is -- that is the receptor's business, and L3B30 takes it up.\n\n**And spread out is not the same as reachable.** This is the one that matters clinically. A drug sitting in 4,700 litres of apparent volume is spread **thinly and almost entirely outside the blood**:\n\n| | **aspirin** | **amiodarone** |\n| --- | --- | --- |\n| Apparent volume | **11 L** | **4,700 L** |\n| Roughly how much is in the plasma | about **a quarter** | far less than **a thousandth** |\n| Dialysis | **works** | **pointless** |\n\nDialysis is a filter on a pipe. **It can only remove what comes down the pipe**, and for amiodarone almost nothing does.\n\n**So the apparent volume is the first number to ask for in a poisoning**, before anything about the molecule itself. A small one means the drug is still in the blood and the blood can be cleaned. A large one means it has already gone, and you need something that will follow it.",
            options: [
                { id: 'retry', label: "A big volume means more drug to load and nothing to dialyse.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture divides the stage into **slots**, each one **70 litres** -- the whole patient. The **shaded** length running across them is the apparent volume at that same scale, so the first slot is outlined heavily as the patient and the shading either stops short of it or runs far past it. The words underneath say whether this is a volume a patient could **hold**.\n\nThings worth doing:\n\n- Start at **1,000 ug** injected and **2 ug per litre** measured -- digoxin. The apparent volume is **500 litres**, drawn as **seven whole bodies**, and the verdict reads that most of the dose has left the blood\n- Now raise **Blood Concentration Measured** without touching the dose. Same drug in the body, a higher level in the blood, and the apparent volume **falls**. Keep going to **20 ug per litre** and it reaches **50 litres**, under one body\n- Which is the thing to notice. **You never measured a volume. You measured a concentration and divided**, so a high blood level and a small apparent volume are the same observation said twice\n- Drop the concentration to **2** and the dose to **250 ug**. The volume is **125 litres**, still nearly two bodies: **the ratio is what matters, not either number**\n- Find the settings that give about **70 litres** -- one body exactly. That is the boundary where the arithmetic stops being absurd, and it is also the point where you learn the least, because a drug spread evenly through the body's own water looks exactly like one that happens to balance\n- Then go the other way, to a **small** volume. Under about **20 litres** the drug is mostly still in the blood, held there -- warfarin on albumin -- and the verdict changes to say so\n- Watch the body outline the whole time. **It never changes.** Everything that moves on screen is the drug's grip on the tissues, not the patient",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A patient on digoxin loses a lot of **muscle** over several months through a long illness. Their kidneys and liver are unchanged, and they stay on the same daily dose.\n\nThe muscle was where the drug was being held. What happens to their blood level, and why is this dangerous?",
            options: [
                { id: 'rises', label: "The blood level rises, because less muscle means less grip, so the apparent volume shrinks and the same amount of drug is divided among fewer litres.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'falls', label: "The blood level falls, because a smaller body holds less drug in total.", nextNodeId: 'checkpoint_wrong' },
                { id: 'same', label: "It stays the same, because the dose is unchanged and the kidneys and liver are unchanged.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Turn the division round once more.** The dose and the removal are unchanged, so the amount of drug in the body is unchanged. What changed is the number you divide it by.\n\n**concentration in the blood = amount in the body / apparent volume**\n\nThe muscle **was** the apparent volume -- 30 kg of grip, and essentially all of the 500 litres. Take away a third of it and the apparent volume falls towards 350 litres, so the same amount of drug now shows up as a **higher** concentration in the blood:\n\n| | **before** | **after losing muscle** |\n| --- | --- | --- |\n| Amount in the body | **750 ug** | **750 ug** |\n| Apparent volume | **500 L** | about **350 L** |\n| Blood concentration | **1.5 ug/L** | about **2.1 ug/L** |\n\nAnd 2.1 is **above** digoxin's useful range, which stops at about 2.0. **Nobody changed the dose and the patient is now overdosed.**\n\nThe *smaller body holds less drug* answer has the physics backwards, and it is an easy mistake because it is true of a bucket. A body is not a bucket being filled to a line -- **the dose is set by the prescription, not by the body's size.** Losing the storage does not lose the drug; it concentrates it.\n\n**This is why digoxin is one of the drugs prescribed by blood test** rather than by dose, which is exactly what L2P30 predicted when it said that a multiplier you cannot trust has to be replaced by measuring the answer. L2P30 was talking about the liver's share. **The apparent volume is a second untrustworthy number in the same sum**, and it moves with muscle, with age, with fat, and with how ill somebody is.",
            options: [
                { id: 'retry', label: "Less grip, smaller volume, higher level — same dose.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Exactly, and it is one of the real hazards of the drug.** The amount in the body is unchanged, the number you divide by shrank, so the blood level rose:\n\n| | **before** | **after losing muscle** |\n| --- | --- | --- |\n| Amount in the body | **750 ug** | **750 ug** |\n| Apparent volume | **500 L** | about **350 L** |\n| Blood concentration | **1.5 ug/L** | about **2.1 ug/L** |\n\nAbove the useful range, with nobody having changed anything. **The dose was never the problem; the storage was.**\n\nAnd notice what this does to the idea of a dose. **The apparent volume is a property of the patient, not of the drug** -- muscle, fat and albumin are all things that differ from one person to the next and change in the same person over months.\n\nSo the honest statement of the whole Big Idea so far is uncomfortable, and it is the same statement twice. L2P30 found that **how much arrives** depends on a liver share nobody can see. This lesson finds that **how much shows up in the blood** depends on a grip nobody can see either.\n\n**Two invisible numbers, and the same answer to both: stop predicting and measure.** Digoxin, warfarin, lithium and amiodarone are all prescribed by blood test, and now you know there are two separate reasons why.",
            options: [
                { id: 'disc', label: "An impossible volume is a measurement!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that a volume larger than the patient is not an error -- it is the proof that the drug has left the blood, and the number you dose by.**\n\n- L2P30 stopped at the blood and said so. The next question is where the drug goes **after** the blood, and it is answered by one division: **apparent volume = amount put in / concentration measured in the blood**\n- Inject **1,000 ug** of digoxin, measure **2.0 ug per litre**, and the division gives **500 litres**. A 70 kg adult is about **70 litres**. The answer is **seven whole people**\n- **An impossible answer is a disproof, not a failure.** The division assumed the drug stayed in the blood, so that assumption is what is false\n- Read the same numbers the other way and it is obvious: **3 L of plasma x 2.0 ug per litre = 6 ug** of the 1,000. **0.6% in the blood, 99.4% elsewhere.** The blood is the corridor, not the destination\n- **The mechanism is P30's own rule, with one word added.** Diffusion runs until the crowding equalises -- but it equalises what is **free**, not what is **held**. **Digoxin binds tightly to a pump protein in muscle**, and a bound molecule is not crowding anything -- it is out of the counting, so the crowding never equalises and the drug keeps leaving. There is **30 kg** of muscle against **3 litres** of plasma\n- So the apparent volume **measures the grip of everything that is not blood**: warfarin **10 L**, ethanol **42 L**, digoxin **500 L**, amiodarone **4,700 L**\n- And a **small** apparent volume is the same arithmetic backwards -- 10 litres is impossibly small, and it means **albumin** in the plasma is holding 99% of the warfarin and is too big to leave a vessel. **A grip on the inside**\n- **It decides the first dose.** Turn it round: **amount needed = target concentration x apparent volume**, so **1.5 ug per litre x 500 L = 750 ug** against a **125 ug** daily dose. The **loading dose** is six days' worth at once, and that is arithmetic rather than a mistake. The same target in a 20 litre drug costs **30 ug** -- twenty-five times less for an identical blood level\n- **It decides whether an overdose can be treated.** Dialysis is a filter on a pipe and can only remove what comes down the pipe. Cleaning the plasma **perfectly** takes **6 ug of 1,000**, so digoxin is not dialysable and aspirin, at **11 litres**, is\n- **And the apparent volume is a property of the patient.** Lose a third of your muscle and it falls towards 350 litres, so the same 750 ug in the body reads **2.1** instead of **1.5 ug per litre** -- above the useful range, with nobody having touched the dose\n- Which makes **two** invisible numbers in one sum: L2P30's liver share, and this grip. **Both have the same answer -- stop predicting and measure** -- and that is why digoxin, warfarin, lithium and amiodarone are prescribed by blood test\n- **Still standing:** the division says how much of the dose is outside the blood and never **which** tissue -- that digoxin is in muscle and amiodarone in fat was found by other means. It assumes the moving about has finished, which takes hours for some drugs and weeks for amiodarone. And it says nothing about **what makes a molecule leave the blood at all**, which is a question about the molecule rather than the arithmetic, and is where L3C30 begins.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Physics Complete -- How Do Medicines Reach the Right Place?**\n\nL2P30 counted what survives the journey to the blood. This one asks where it went next, and finds out by getting an impossible answer on purpose.\n\n**Summary Table:**\n| | L2P30 said | L3P30 says |\n| --- | --- | --- |\n| Where the sum ends | **in the blood** | the blood is the **corridor** |\n| The new division | -- | **amount in / concentration in the blood** |\n| Digoxin, 1,000 ug at 2.0 ug/L | -- | **500 litres**, or **seven bodies** |\n| What that proves | -- | the drug **did not stay in the blood** |\n| Read the other way | -- | **6 ug of 1,000** in the plasma: **0.6%** |\n| Why diffusion did not stop | -- | it equalises what is **free**, not what is **held** |\n| What holds it | -- | **30 kg of muscle**, against 3 L of plasma |\n| A **small** volume | -- | **albumin** holding it **in** the blood |\n| The first dose | -- | **target x volume**: 1.5 x 500 = **750 ug** |\n| Dialysis | -- | removes **6 ug of 1,000**, so it cannot help |\n\n**What comes next:** this lesson could say how much drug left the blood but nothing about **why that drug and not another**. L2P30 admitted the same thing about its gut and liver shares -- that both were **measured rather than worked out**. L3C30 works them out, and it turns out the two shares were never independent: **one property of the molecule sets both, and pulls them in opposite directions.**\n\n**The one line to remember:** divide the dose by the concentration you measure in the blood and you get a volume of 500 litres for a 70 litre person, which is not a mistake but a proof -- almost none of the drug is in the blood you sampled, the grip of 30 kg of muscle is what took it, and that single impossible number is what sets the first dose and decides that dialysis would be a waste of time.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
