import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 30, biology. The closing lesson.
 *
 * L2B30 ended: 'nothing here says HOW MANY receptors have to be occupied before anything
 * happens, which is the question underneath all three dials.' This answers it, and the
 * answer reverses L2B30's own conclusion while keeping every figure -- the L3B21 pattern.
 *
 * STRUCTURE FIRST, because this is a B slot. A beta receptor is a protein threaded
 * through the membrane with a pocket on the outer face. A drug settling in the pocket
 * changes the protein's shape on the INNER face; that face switches on a G protein lying
 * against the membrane; the G protein switches on an enzyme that makes many copies of a
 * small messenger; the messenger switches on kinase proteins that relax the smooth muscle
 * wrapped round the bronchiole. One pocket's worth of binding is answered by thousands of
 * molecules -- so the cell carries far more receptors than it needs, a RECEPTOR RESERVE.
 * Hence the answer to L2B30's question: about half, and half is already most of the work.
 *
 * The mechanism is a count of TIME, not a formula. A drug does not stick; it settles in
 * and falls out thousands of times a second. Binding happens oftener when there is more
 * drug about; falling out does not care. So occupied time : empty time = concentration :
 * the drug's grip number -- which is B30's 'tight grip' turned into a number, the
 * concentration that fills the pocket half the time. 1:1 is half, 5:1 is five sixths,
 * 10:1 is ten elevenths, and the pocket can never be full all the time. That is where
 * saturation comes from, with no algebra at all.
 *
 * THE REVERSAL. Airway grip 1 unit, heart grip 20 (L2B30's measured selectivity of 20).
 * Out of 20 drawn pockets: 2 puffs fills 10 airway and 1 heart; 10 puffs fills 17 and 4;
 * 20 puffs fills 18 and 7. So five times the dose is 1.67x the airway response and 4.2x
 * the heart's. L2B30 said ten puffs is five times at both and called a divider not a
 * ceiling: it was right about the DOSE and wrong about the EFFECT. The aim falls from
 * 10.5 to 2.7 on the same 20-fold grip, so SELECTIVITY IS A PROPERTY OF THE MOLECULE AND
 * THE DOSE TOGETHER -- and the route's 40x is not merely more drug at the target, it is a
 * smaller dose everywhere, which is what keeps the heart on the steep part of the curve.
 *
 * Shape: two saturating curves whose gap closes. Saturation itself is L3B15's lynx out of
 * hours and L3B28's 200 mL ceiling -- a thing that runs out of room.
 *
 * Apparent waste as mechanism, for the fourth time after L3B21, L3B22 and L3B27: spare
 * receptors look like a cell carrying far more locks than it needs, and they are what
 * lets two puffs of a 100 ug dose work at all.
 *
 * Frame of reference stated: occupancy is the share of TIME a pocket holds a drug
 * molecule, measured at one receptor type in one tissue; the grip number is a
 * concentration in the fluid around that tissue; and 'aim' is the airway's share of
 * filled pockets divided by the heart's.
 *
 * Still standing: the grip numbers are measured. The reserve differs between tissues and
 * shrinks with continuous use, because a cell pulls receptors off its own surface. And
 * nothing here covers a drug that fills the pocket without turning the lock, which is
 * what a blocker is -- including the atenolol L3C30 just chose.
 */
export function getL3B30Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L3P30 found where a drug goes, and L3C30 found which molecules go there. Neither says what happens when one finally arrives. L2B30 ended by naming the gap exactly:\n\n**Still standing: nothing here says how many receptors have to be occupied before anything happens, which is the question underneath all three dials.**\n\nSo look at the thing itself, because its structure is the answer.\n\nA **beta receptor** is a single **protein**, threaded back and forth through the cell **membrane** seven times. On the face sticking out into the fluid, the folded chain forms a **pocket** -- the same kind of pocket L3B27 found in a digestive **enzyme** and L3B11 found on an immune cell. A drug molecule shaped to match settles into it.\n\nAnd then something happens that the lock-and-key picture cannot show, because it happens on the **other side of the membrane**:\n\n1. A molecule in the pocket makes the protein **change shape**, and the change runs through the membrane to the **inner** face\n2. That inner face switches on a **G protein** lying against the membrane inside the cell\n3. The G protein switches on an **enzyme**, which makes **many copies** of a small messenger molecule -- **cyclic AMP**, short for cyclic adenosine monophosphate\n4. The messenger switches on **kinase** proteins, and those relax the **smooth muscle** wrapped round the **bronchiole**, the small airway. The airway opens\n\nYour dials are **Dose, in Puffs** and **How Selective the Molecule Is**.\n\nStep 3 is the one to look at. **One molecule sitting in one pocket is answered by thousands of messenger molecules.**\n\nSo: if a dose fills one receptor in a hundred, does the airway open by one per cent?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'more', label: "Far more than one per cent — each occupied receptor sets off a chain that makes thousands of molecules, so a few receptors can carry most of the response.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'onepc', label: "Yes, about one per cent — one receptor answering means one receptor's worth of response, so the effect should track the number occupied.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**That would be true if a receptor were a switch wired straight to the muscle. It is not. It is the start of a chain, and the chain multiplies.**\n\nCount the structure again, and count what each step hands on:\n\n| **step** | **how many** |\n| --- | --- |\n| Drug molecule in the **pocket** | **one** |\n| **G protein** switched on inside the membrane | a few |\n| Messenger molecules the **enzyme** then makes | **thousands** |\n| **Kinase** proteins switched on | thousands |\n| **Smooth muscle** fibres relaxing | the whole ring |\n\nBig Idea 25 is the place where that multiplying is taken apart properly, so take its result rather than its working: **a chain of multipliers makes the size of the outcome depend on the number of steps and not on the size of the cause.**\n\nThe consequence for this lesson is immediate and it is measured in real tissue. **Filling a small share of the receptors gives most of the response.** The cell is carrying far more receptors than the job needs, and the spare ones have a name: a **receptor reserve**.\n\nWhich looks, at first, like a badly designed cell. **Why build locks you will never use?**\n\nHold that thought, because it is the third time in this curriculum the apparent waste has turned out to be the mechanism -- L3B21's cell keeps a tiny energy store and that thinness is its sensor, and L3B22's **tissue** boundaries reflect almost nothing and that faintness is what lets a scan see the bottom.\n\n**So the answer to L2B30's question is: fewer than you would guess.** But *fewer than you would guess* is not a number, and a number is what decides a dose. For that we need to know what sets how many are occupied at all.",
            options: [
                { id: 'cont', label: "So what does set it?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Quite right, and the spare capacity has a name.** Because one molecule in one **pocket** is answered by thousands of messenger molecules, a cell carries far more **receptors** than the job needs, and the spare ones are its **receptor reserve**. Filling a small share of them gives most of the response -- which is the shape of the answer to L2B30's question, though not yet a number.\n\n**Nothing sticks.** That is the fact the lock-and-key picture hides, and everything else follows from it.\n\nA drug molecule does not click into the **pocket** and stay. It settles in and falls out again, thousands of times a second, and so does the next one. At any instant some **receptors** in the **tissue** are occupied and the rest are empty, and a moment later it is a different set. **So the quantity that matters is not how many are occupied but what share of the time a pocket is occupied** -- and across millions of receptors those are the same number.\n\nThat is the frame of reference, and it is worth stating plainly: **occupancy is the share of time a pocket holds a drug molecule**, for one kind of receptor in one tissue, with the drug concentration measured in the fluid around that tissue.\n\nNow the mechanism, and it needs no algebra -- only the two rates.\n\n- **Settling in happens more often when there is more drug about.** Double the concentration and a molecule arrives at an empty pocket twice as often\n- **Falling out does not care how much drug is about.** A **bound** molecule is held by the fit of the pocket, and nothing outside affects when it lets go\n\nSo the occupied time and the empty time are in a ratio, and the ratio is just those two rates compared:\n\n**occupied time : empty time = concentration : the drug's grip number**\n\nAnd the **grip number** is not new either -- it is B30's *how tight the grip is*, turned into something you can measure. **It is the concentration at which the pocket is occupied exactly half the time.** A tight grip means a small grip number: less drug needed to fill the same pockets.\n\nNow count, out of **20** receptors drawn on a cell, and notice what happens as the ratio climbs:\n\n| **concentration, in grip numbers** | **occupied : empty** | **occupied** | **of 20** |\n| --- | --- | --- | --- |\n| a quarter | 1 : 4 | **20%** | 4 |\n| half | 1 : 2 | **33%** | 7 |\n| **one** | **1 : 1** | **50%** | **10** |\n| two | 2 : 1 | **67%** | 13 |\n| five | 5 : 1 | **83%** | 17 |\n| ten | 10 : 1 | **91%** | 18 |\n| a hundred | 100 : 1 | **99%** | 20 |\n\n**The pocket can never be full all of the time**, because there is always some share of the moment when the last molecule has fallen out and the next has not arrived. So the column climbs steeply and then flattens, and **that flattening is where the whole rest of the lesson lives.**\n\nIt is a shape you have met twice. L3B15's lynx saturated because the hours in its year ran out; L3B28's blood saturated because a litre cannot carry more than 200 mL of oxygen. **A receptor saturates because a pocket cannot be more than always full.**",
            options: [
                { id: 'work', label: "What does the flattening do to a side effect?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**It takes L2B30's clean division apart, and the result is the opposite of what it concluded.**\n\nTake L2B30's own figures. Salbutamol, the blue reliever inhaler, grips the **lung** receptor about **20 times** more tightly than the one in the **heart**. So if the airway's grip number is **1 unit**, the heart's is **20**.\n\nOne dose, one concentration, two tissues, two different ratios -- and twenty pockets drawn on each:\n\n| **puffs** | **airway, of 20** | **heart, of 20** | **airway** | **heart** |\n| --- | --- | --- | --- | --- |\n| 1 | **7** | **0** | 33% | 2% |\n| **2** | **10** | **1** | **50%** | **5%** |\n| 4 | **13** | **2** | 67% | 9% |\n| 10 | **17** | **4** | 83% | 20% |\n| **20** | **18** | **7** | **91%** | **33%** |\n\nRead the two bold rows against each other. Going from **2 puffs to 20** is **ten times the dose**, and:\n\n- the **airway** goes from 50% to 91% -- **1.8 times** the response\n- the **heart** goes from 5% to 33% -- **7 times** the response\n\n**Ten times the dose, and almost all of the extra went to the heart.** Not because the molecule became less selective. **It did not change at all.** The grip numbers are the same 1 and 20 at every row in that table.\n\nWhat changed is how much **room was left**. The airway was already more than half full at two puffs, so there was little left to gain; the heart was nearly empty, so there was everything to gain. That is Big Idea 28's question arriving in a new place: **the useful thing about a factor is never how big it is but how much room it has left.**\n\nAnd so the headline, which is a direct reversal of the level below:\n\n**Selectivity is not a property of the molecule. It is a property of the molecule and the dose together.**\n\n| | **at 2 puffs** | **at 20 puffs** |\n| --- | --- | --- |\n| Airway occupied | **50%** | **91%** |\n| Heart occupied | **5%** | **33%** |\n| **Aim** -- airway over heart | **10.5** | **2.7** |\n\n**The same 20-fold grip delivers an aim of 10.5 at two puffs and 2.7 at twenty.** The aim was never in the molecule; it was in the molecule used at a low enough dose.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "L2B30 put it like this: **a divider is not a ceiling. Ten puffs is five times two puffs at the lungs and five times at the heart.**\n\nUsing the table you just read, is that right?",
            options: [
                { id: 'dose', label: "Right about the dose and wrong about the effect: the concentration really is five times at both, but the airway's response rises 1.7 times and the heart's 4.2 times.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'allright', label: "Right about both — five times the dose is five times the concentration at each receptor, so both responses are five times bigger.", nextNodeId: 'math_wrong' },
                { id: 'allwrong', label: "Wrong about both — saturation means neither response can rise much, so ten puffs is barely different from two anywhere.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**L2B30 was exactly half right, and the half it got wrong is the half that sends people to hospital.**\n\nIt was right that the **dose** divides evenly. Five times the puffs really is five times the concentration at the airway **and** five times at the heart -- nothing about selectivity changes that, which is why it called a divider not a ceiling.\n\nBut the dose is not the effect, because the **pockets** fill up:\n\n| | **2 puffs** | **10 puffs** | **the rise** |\n| --- | --- | --- | --- |\n| Airway, of 20 | **10** | **17** | **x1.7** |\n| Heart, of 20 | **1** | **4** | **x4.2** |\n\n**Five times the dose, 1.7 times the help and 4.2 times the harm.** And *neither response can rise much* is wrong in the one direction that matters -- the **heart** had all its room left, so it had every bit of room to rise into.\n\n**This is the mechanism of heavy use of a reliever inhaler**, and it explains a symptom pattern that otherwise looks like bad luck. A patient whose airways will not open takes more puffs, which is the natural thing to do. The airways were already most of the way open, so they gain almost nothing. The **heart muscle** and the **pacemaker** gain almost everything, which arrives as a **racing pulse** and a **tremor** in the hands.\n\n**Nothing was wrong with the medicine, and nothing was wrong with the patient's reasoning.** The dose simply left the part of the curve where the molecule's grip was doing any aiming.\n\n**So an overdose of a selective drug is not a failure of selectivity.** It is selectivity being asked to work in the one place it cannot: where the target has already run out of room.",
            options: [
                { id: 'retry', label: "Right about the dose, wrong about the effect.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture draws **two rows of 20 receptors** -- one on the **smooth muscle** of an airway, one on **heart muscle** -- and fills the pockets that are occupied. You read the lesson by **counting filled pockets**, not by reading a percentage.\n\nThings worth doing:\n\n- Start at **2 puffs** with selectivity **20**. Count: **10 of 20** on the airway, **1 of 20** on the heart. That is the ordinary dose, and the aim is plain to the eye\n- Now take the dose to **20 puffs** -- ten times. The airway goes to **18 of 20**, a gain of eight pockets. The heart goes to **7 of 20**, a gain of six. **Ten times the dose bought the airway eight pockets and the heart six**\n- Which is the thing the counting makes obvious and a percentage hides. **The two rows are converging**, and no dial was touched except the dose\n- Go back to **2 puffs** and sweep **How Selective the Molecule Is** instead. At **1** the two rows are identical, **10 of 20** apiece -- that is adrenaline, which works on both equally. At **100** the heart is **0 of 20**\n- Then do the experiment that matters. Set selectivity to **100** and climb the dose. The heart goes from **0 of 20** at two puffs to **2 of 20** at twenty -- against the twentyfold molecule's **7**, so a tighter grip genuinely helps. **What it cannot do is stop the gap closing**, because the airway still has nowhere left to go\n- Now set selectivity to **10** and the dose to **20 puffs**. The heart reaches **10 of 20** -- half -- while the airway sits at **18**. **The heart has caught up to exactly where the airway was at two puffs**, which is what a side effect turning into a symptom looks like\n- Watch the two rows themselves. **The number of receptors never changes** -- 20 on each, always. Nothing is being built or removed; only the share of time they are occupied moves",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A patient uses a reliever inhaler several times a day, every day, for months. Over that time it works **less and less well**, and they need more puffs for the same relief.\n\nThe drug has not changed and neither has the dose in each puff. The lesson has given you one quantity that could move, and one structure that could change.\n\n**What has the cell done?**",
            options: [
                { id: 'down', label: "Pulled receptors off its own surface — with fewer receptors there is less reserve, so the same occupancy produces less response and the dose has to rise.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'grip', label: "Loosened the pocket's grip, so the grip number rose and more drug is needed to occupy the same share.", nextNodeId: 'checkpoint_wrong' },
                { id: 'used', label: "Used up the drug's receptors — each one can only be occupied a certain number of times before it is spent.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**The cell removes the receptors.** A **protein** in a **membrane** is not permanent furniture -- the cell can draw a patch of membrane inwards and take the receptors out of service, and it does this when a receptor has been switched on continuously for a long time. The name for it is **down-regulation**.\n\nAnd notice what that does to the **reserve**, which is the whole reason a small dose worked in the first place:\n\n| | **at the start** | **after months of heavy use** |\n| --- | --- | --- |\n| **Receptors** on the **smooth muscle** | the full set | **fewer** |\n| Spare ones -- the **reserve** | plenty | **thinned** |\n| Occupancy needed for the same opening | a small share | a **larger** share |\n| So the dose | 2 puffs | **more** |\n\n**The grip number has not changed and neither has the molecule.** The pocket still fits exactly as well as it did. What has gone is the slack -- the cell was carrying far more locks than the job needed, and the job was easy because of it.\n\nThe *used up* answer is worth correcting because it gets the mechanism backwards. **Nothing is consumed when a drug binds.** A molecule settles into a **pocket**, falls out again, and both the drug and the receptor are unchanged -- that is why occupancy is a share of **time** rather than a count of events. A receptor is not a match; it is a seat.\n\n**And this is why heavy use works against itself in two separate ways at once.** More puffs push you up the flat part of the curve, where the extra goes to the **heart**. And sustained use thins the **reserve**, so the flat part arrives sooner. **The patient is climbing a curve that is getting worse underneath them.**",
            options: [
                { id: 'retry', label: "Fewer receptors, less reserve, more dose.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and it is called down-regulation.** A **protein** in a **membrane** is not permanent furniture: the cell draws a patch of membrane inwards and takes the **receptors** out of service when they have been switched on for too long.\n\n| | **at the start** | **after months of heavy use** |\n| --- | --- | --- |\n| **Receptors** on the **smooth muscle** | the full set | **fewer** |\n| Spare ones -- the **reserve** | plenty | **thinned** |\n| Occupancy needed for the same opening | a small share | a **larger** share |\n| So the dose | 2 puffs | **more** |\n\n**The molecule is unchanged and the pocket still fits.** What has gone is the slack.\n\nAnd that closes the circle on the question this lesson opened with. **Why would a cell build locks it will never use?** Because the reserve is not waste -- it is what lets a **100 microgram** puff do the work of a **4,000 microgram** tablet, and it is the margin that gets used up when the **tissue** is under continuous demand.\n\nSo that is the fourth time in this curriculum that an apparent waste has turned out to be the mechanism:\n\n| **lesson** | **looks like waste** | **is actually** |\n| --- | --- | --- |\n| L3B21 | a cell with a tiny energy store | the store's thinness **is** its sensor |\n| L3B22 | boundaries that reflect almost nothing | faint echoes are what reach the **bottom** |\n| L3B27 | contractions that carry food nowhere | the presses that mix it against the **gut** wall |\n| **L3B30** | **a cell carrying spare receptors** | **the reserve that lets a small dose work** |\n\n**When a living system looks badly designed, find out what the apparent waste is paying for.** It has been the right question every time.\n\nAnd it is why heavy use works against itself twice over. More puffs climb the flat part of the curve, where the extra goes to the **heart**; and sustained switching-on thins the **reserve**, so the flat part arrives sooner. **The patient is climbing a curve that is getting worse underneath them.**",
            options: [
                { id: 'disc', label: "The spare locks are the margin!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out how many receptors have to be occupied, and that the answer makes L2B30's aim depend on the dose.**\n\n- A **beta receptor** is one **protein** threaded through the **membrane** seven times, with a **pocket** on the outer face -- L3B27's enzyme pocket and L3B11's immune receptor again\n- **The lock-and-key picture stops at the membrane.** A molecule in the pocket changes the protein's **shape** on the **inner** face, which switches on a **G protein**, which switches on an **enzyme**, which makes thousands of copies of a messenger -- **cyclic AMP**, cyclic adenosine monophosphate -- which switch on **kinase** proteins, which relax the **smooth muscle** round the **bronchiole**\n- **So one pocket's worth of binding is answered by thousands of molecules**, and a cell therefore carries far more receptors than the job needs: a **receptor reserve**. Filling a small share gives most of the response\n- **Nothing sticks.** A drug settles into a pocket and falls out thousands of times a second, so occupancy is **the share of time a pocket is occupied**, not a count of receptors captured\n- Which gives the mechanism from two rates and no algebra. Settling in happens oftener when there is more drug; falling out does not care. So **occupied time : empty time = concentration : the drug's grip number**\n- And the **grip number** is B30's *tight grip* made measurable: **the concentration at which a pocket is occupied half the time.** Tight grip, small number\n- Count it: 1:1 is **half**, 5:1 is **83%**, 10:1 is **91%**, 100:1 is **99%**. **A pocket can never be full all of the time**, so the curve flattens -- the same running out of room as L3B15's lynx out of hours and L3B28's 200 mL of oxygen in a litre\n- **Then the reversal.** Airway grip **1 unit**, heart grip **20** -- L2B30's measured selectivity. Of 20 pockets each: **2 puffs fills 10 and 1; 20 puffs fills 18 and 7.** Ten times the dose is **1.8 times** the airway response and **7 times** the heart's\n- **The molecule did not change.** The grip numbers are 1 and 20 in every row. What changed is **how much room was left**, which is Big Idea 28's question in a new place\n- **So selectivity is a property of the molecule and the dose together.** The same 20-fold grip gives an **aim of 10.5** at two puffs and **2.7** at twenty\n- L2B30 said a divider is not a ceiling and ten puffs is five times at both. **It was right about the dose and wrong about the effect**: five times the puffs is **1.7 times** the airway and **4.2 times** the heart. That is the **tremor** and the **racing pulse** of an over-used reliever, with nothing wrong with the medicine and nothing wrong with the patient's reasoning\n- **The shape is two saturating curves whose gap closes**, and it belongs with the shapes the other closing lessons turn on: L3B18's ratio that collapses, L3B19's product that peaks, L3B20's reciprocal, L3B21's amplification by scarcity, L3B24's flat-bottomed best radius\n- **And the reserve is the fourth apparent waste to turn out to be the mechanism**, after L3B21's tiny energy store, L3B22's faint echoes and L3B27's contractions that go nowhere. Spare locks are what let a **100 microgram** puff do the work of a **4,000 microgram** tablet\n- Which is why heavy use defeats itself twice. More puffs climb the flat part, where the extra goes to the **heart**; and sustained switching-on makes the cell pull receptors off its own **surface** -- **down-regulation** -- so the flat part arrives sooner. **The patient is climbing a curve that is getting worse underneath them**\n- **Still standing:** the grip numbers are **measured**, in tissue, and treated here as fixed. The **reserve** differs from one tissue to another and the lesson gives it no number, only a direction. And nothing here covers a drug that fills the pocket and **does not turn the lock** -- which is what a **blocker** is, and the atenolol L3C30 chose two lessons ago is one.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 30, Level 3", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- How Do Medicines Reach the Right Place?**\n\nLevel 2 measured three things and multiplied them to **800 times the aim**, and called that the entire art. Level 3 took each of its three admissions in turn, and all three turned out to be the same admission: **a number that was measured because the level below could not derive it.**\n\n**Summary Table:**\n| | Level 2 admitted | Level 3 derives | And finds |\n| --- | --- | --- | --- |\n| **Physics** | it **stops at the blood** | **dose / blood concentration** | **500 litres** for a 70 litre person, so **99.4%** of the dose has left the blood -- which sets the **loading dose** and makes dialysis pointless |\n| **Chemistry** | both shares are **measured** | **log P**, from oil over water | greasy gets **in**, watery gets **out**, so the two shares were **never independent** -- and the liver is the **exit**, not a toll booth |\n| **Biology** | never said **how many** receptors | **occupancy, from two rates** | the **reserve** means a small share suffices, and the **aim falls from 10.5 to 2.7** as the dose rises on an unchanged molecule |\n\n**What ties all three together:** every one of them found that a number Level 2 had treated as a **property of the drug** is really a property of something else. The apparent volume belongs to the **patient's muscle**. The two shares belong to **one** molecular property, pulling opposite ways. And the selectivity belongs to the molecule **and the dose**.\n\nSo Level 2's 800-fold aim survives, with a condition attached that changes what it is for. **The route, the coating and the shape do not merely deliver more drug to the target. They make the dose smaller everywhere** -- and a small dose is the only place on the curve where the molecule's grip is doing any aiming at all. L2B30 said that nobody aims a medicine. The truer version is sharper:\n\n**Aiming is not something a medicine does. It is something a small enough dose allows.**\n\n**The one line to remember:** divide the dose by the blood level and you get a volume seven times bigger than the patient, which proves the drug is in their muscle; one number says why it got in through the gut and cannot leave through the kidney, so the liver has to bolt a charge onto it; and when it finally reaches a pocket, nothing sticks -- occupancy is a share of time, it saturates, and because it saturates the twentyfold grip that aims the drug at an airway stops aiming the moment the airway runs out of room.\n\n**Big Idea 30 is complete at Level 3.**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
