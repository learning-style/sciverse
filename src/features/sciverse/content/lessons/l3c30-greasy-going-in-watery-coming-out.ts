import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 30, chemistry.
 *
 * L2P30 handed over a product -- dose x gut share x liver share -- and admitted that
 * both shares were MEASURED rather than worked out. It could not have worked them out:
 * they are not physics. They are one property of the molecule, and this lesson is that
 * property. So for the first time in the curriculum a Level 3 lesson answers a
 * confession made by a different DISCIPLINE's lesson, which is the honest division of
 * labour rather than a liberty.
 *
 * The contradiction: to cross the gut wall a drug must dissolve in a lipid membrane, so
 * it must be greasy. To leave in urine it must stay dissolved in water, because the
 * kidney tubule wall is another membrane and anything greasy crosses back. GREASY GETS
 * IN, WATERY GETS OUT, AND NO MOLECULE IS BOTH.
 *
 *   P = concentration in oil / concentration in water, reported as log P
 *
 * Propranolol log P 3.0 -> P = 1,000. Atenolol log P 0.2 -> P = 1.6. One number, four
 * consequences, all of them the same question (can it cross a membrane?): the gut wall,
 * the kidney tubule, the blood-brain barrier, and L3P30's fat.
 *
 * The liver is therefore not a destroyer but a CONVERTER -- phase 1 bolts on an oxygen as
 * a handle, phase 2 conjugates a glucuronic acid onto the handle, whose carboxylic acid
 * group ionises at body pH so the molecule carries a charge and can no longer enter a
 * membrane. Which is EXACTLY L2C30's coating chemistry, used in the opposite direction:
 * the coating ionises in order to fall off, the drug is given a group that ionises in
 * order to be thrown out.
 *
 * The reversal: L2P30 said the liver cannot tell a medicine from a poison. True, and it
 * does not need to. Its rule is not 'is this dangerous?' but 'is this greasy?', and
 * anything greasy enough to have got in is by that very fact unable to get out.
 *
 * The decision: propranolol 0.95 x 0.27 = 26% arrives; atenolol 0.50 x 0.95 = 48%. The
 * greasier drug crosses the gut nearly twice as well and delivers 1.8 times LESS, and
 * enters the brain as well. So L2P30's advice to perfect the gut share was impossible --
 * THE TWO SHARES WERE NEVER INDEPENDENT, which is Big Idea 28's finding in a new subject.
 * What atenolol pays is that the kidney must now do the clearing.
 *
 * Frame of reference stated: P compares the same molecule's concentration in oil against
 * in water at equilibrium, 'in' means crossing from gut into blood, 'out' means leaving
 * the body in urine, and both shares are of what entered that stage (L2P30's frame).
 *
 * Still standing: log P gives the direction and the ranking, not the number -- morphine's
 * log P of 0.9 does not predict its 25%, because its losses are conjugation rather than
 * absorption. Charge matters as much as grease and log P does not see it. And L2C30's own
 * confession is untouched: nothing here says how long a coating takes to dissolve, which
 * is a question about surface area and rate.
 */
export function getL3C30Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P30 gave you a product and then admitted it could not explain either half of it:\n\n**arrives in the blood = dose x gut share x liver share**\n\n**Still standing: the two shares are measured for each drug rather than worked out.**\n\nThat admission was honest, and it was also inevitable -- **those shares are not physics.** No amount of thinking about barriers and flows will tell you that paracetamol keeps 88% and glyceryl trinitrate keeps 0.9%. The difference is in the molecules, so it is a question for chemistry.\n\nAnd the answer is stranger than two separate numbers. **It is one property, and it pulls the two shares in opposite directions.**\n\nStart with the two walls the drug has to deal with, and notice that they want opposite things.\n\n**Getting in.** The gut wall is made of cells, and a cell is wrapped in a **membrane**: a double sheet of molecules whose heads sit happily in water, facing out, with greasy tails packed together inside. To cross it, a drug has to **dissolve into that greasy middle**. A molecule that will not leave water cannot get in.\n\n**Getting out.** Urine is water. The kidney filters the blood, and then the filtered liquid runs down a long tube called a **tubule** whose wall is -- another membrane. **Anything that can dissolve into a membrane crosses straight back out of the urine and returns to the blood.** It is not excreted; it is recycled.\n\nYour dials are **How Greasy the Drug Is**, as log P, and **Water-Soluble Groups the Liver Bolts On**.\n\nSo: greasy gets in, watery gets out. **What does that mean for a drug that is good at both?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'none', label: "There is no such drug — the two requirements are opposites, so a molecule that gets in easily cannot leave, and one that leaves easily never got in.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'middle', label: "A drug in the middle would do both reasonably well, so the best medicines should just be moderately greasy.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**A compromise helps, and it is genuinely how many drugs are designed** -- but it does not escape the problem, it only shares the damage out. A middling molecule crosses the gut moderately and leaves the body moderately, which means a patient absorbs half the tablet and then carries the rest around for a long time.\n\nAnd for a strong painkiller or a heart drug, **moderately** is not good enough at either end.\n\nSo put a number on greasiness, because then the trade can be read rather than argued about. Shake a drug up with oil and water, let the two layers settle, and measure its concentration in each:\n\n**P = concentration in oil / concentration in water**\n\nThat is the **partition coefficient**, and the frame of reference is in its own definition: it compares the **same molecule** in two liquids at **equilibrium**, with no membrane and no biology involved -- a bottle on a bench. The values run over such a huge range that they are always reported as **log P**, the power of ten:\n\n| **drug** | **log P** | **P** | **meaning** |\n| --- | --- | --- | --- |\n| atenolol | **0.2** | **1.6** | barely prefers oil at all |\n| paracetamol | **0.5** | **3.2** | slightly prefers oil |\n| morphine | **0.9** | **7.9** | prefers oil about 8 to 1 |\n| glyceryl trinitrate | **2.0** | **100** | strongly prefers oil |\n| propranolol | **3.0** | **1,000** | **a thousand to one** |\n\nRead the last row again. **Put propranolol where oil and water meet and a thousand times more of it sits in the oil.** It is not slightly greasy. It would far rather be in a membrane than in your blood.\n\n**And that single number answers four separate questions**, because every one of them is really the question *can it cross a membrane?*\n\n| **question** | **what log P 3.0 says** |\n| --- | --- |\n| Does it cross the **gut wall**? | easily -- the membrane is where it wants to be |\n| Can the **kidney** excrete it? | no -- it crosses back out of the urine |\n| Does it reach the **brain**? | yes -- the barrier round the brain is a membrane too |\n| Where does it go in the body? | into **fat**, which is what L3P30 was measuring |",
            options: [
                { id: 'cont', label: "So how does any greasy drug ever leave?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Quite right, and the first job is to put a number on greasiness**, because then the trade can be read rather than argued about. Shake a drug up with oil and water, let the two layers settle, and measure its concentration in each:\n\n**P = concentration in oil / concentration in water**\n\nThat is the **partition coefficient**, and the frame of reference is in its own definition: it compares the **same molecule** in two liquids at **equilibrium**, with no membrane and no biology involved -- a bottle on a bench. The values span such a range that they are always reported as **log P**, the power of ten. Propranolol's is **3.0**, so **P = 1,000**: put it where oil and water meet and a thousand times more of it sits in the oil.\n\n**And that single number answers four separate questions**, because every one of them is really the question *can it cross a membrane?*\n\n| **question** | **what log P 3.0 says** |\n| --- | --- |\n| Does it cross the **gut wall**? | easily -- the membrane is where it wants to be |\n| Can the **kidney** excrete it? | no -- it crosses back out of the urine |\n| Does it reach the **brain**? | yes -- the barrier round the brain is a membrane too |\n| Where does it go in the body? | into **fat**, which is what L3P30 was measuring |\n\nSo how does a greasy drug ever leave? **By being changed into a different molecule, and that is the liver's actual job.**\n\nL2P30 said the liver **cannot tell a medicine from a poison**. That is true, and this is why it does not need to. **Its rule is not** *is this dangerous?* **It is** *is this greasy?* -- and anything greasy enough to have got in is, by that very fact, unable to get out. **The liver is not a toll booth on the way in. It is the exit.**\n\nIt works in two steps, and the order matters.\n\n**Step one: make a handle.** A family of enzymes called **cytochrome P450** bolts an **oxygen** onto the molecule, usually as an **-OH** group. This barely changes how greasy it is. What it does is give the next step somewhere to attach. It is also the step that **grapefruit juice** blocks, which is where L2P30's doubling came from.\n\nAnd it carries a warning worth knowing: the product is often **more reactive** than the drug was. Paracetamol is safe because step two keeps up with step one -- in an overdose step two runs out of materials, step one keeps going, and it is the **liver-damaging product of step one** that does the harm. **The poison in a paracetamol overdose is made by the patient.**\n\n**Step two: bolt on something that cannot be ignored.** This is **conjugation**: a large water-soluble group is attached to the handle. The commonest is **glucuronic acid** -- a sugar carrying a **carboxylic acid** group, -COOH.\n\nAnd that group is the whole trick, because **at body pH a carboxylic acid gives up its hydrogen and the molecule is left carrying a negative charge.** A charged molecule will not enter a greasy membrane at all. So it cannot cross back out of the kidney tubule. **It goes.**\n\n| | **morphine** | **after conjugation** |\n| --- | --- | --- |\n| log P | **0.9** | below **-1** |\n| P | about **8** | under **0.1** |\n| Crosses a membrane? | yes | **no** |\n\n**A swing of a hundredfold in which liquid it prefers, from one group bolted on.**\n\n**And you have met this chemistry already, doing the opposite job.** L2C30's tablet coating is a polymer carrying acid groups: in acid they hold their hydrogen, stay uncharged, and will not mix with water, and above a threshold they let it go, become charged, and dissolve. **The same switch.** The coating ionises in order to **fall off**. The drug is handed a group that ionises in order to be **thrown out**. One rule -- charge it and water will take it -- running in two directions in the same journey.",
            options: [
                { id: 'work', label: "Does the trade-off decide anything real?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**It decides which of two drugs you are given for the same condition.** Both of these slow a racing heart by blocking the same receptor, and they differ chiefly in one number.\n\n| | **propranolol** | **atenolol** |\n| --- | --- | --- |\n| log P | **3.0** | **0.2** |\n| P | **1,000** | **1.6** |\n| Crosses the **gut wall** | **95%** | **50%** |\n| Survives the **liver** | **27%** | **95%** |\n| **Arrives in the blood** | **0.95 x 0.27 = 26%** | **0.50 x 0.95 = 48%** |\n| Enters the **brain** | **yes** | **no** |\n\nRead the two middle rows against each other, because they are the point.\n\n**Propranolol crosses the gut nearly twice as well -- and delivers 1.8 times less medicine.** Being greasy won it the first wall and lost it the second, and the second wall is the bigger one.\n\nAnd the brain row is not a footnote. Propranolol is fat-soluble, so it crosses the barrier round the brain as easily as it crossed the gut, and **vivid dreams, nightmares and tiredness** are well known effects of it. Atenolol largely stays out, and in head-to-head trials provokes markedly fewer of them. **Same target, same job, and one of them has a side effect that is purely a consequence of its log P.**\n\n**So L2P30 gave advice that cannot be followed.** It said: making the gut share perfect takes morphine from about 8 mg to 9, so attack the liver share instead. Fair enough. But it also treated the two shares as **independent numbers you happen to multiply** -- and they are not:\n\n**The property that improves the gut share is the property that wrecks the liver share.**\n\nThat is the finding Big Idea 28 kept running into, arriving here in a different subject: **when two factors multiply, check whether they are independent before you try to improve one.** L3P28 found the heart rate secretly setting the stroke volume. This is the same discovery about a molecule.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "Atenolol looks like the better design: **48% arrives against 26%**, and it stays out of the brain.\n\nBut nothing in a body is free. **Atenolol is a drug the liver mostly ignores** -- 95% of it survives the first pass untouched.\n\nSo what has it given up, and who pays?",
            options: [
                { id: 'kidney', label: "The kidney now has to do all the clearing, since a drug the liver does not convert has to leave as it is — so in kidney failure atenolol builds up while propranolol does not.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'nothing', label: "Nothing — a drug that avoids the liver has escaped the problem, which is exactly what the lesson was arguing for.", nextNodeId: 'math_wrong' },
                { id: 'weaker', label: "It must be a weaker drug, because a molecule that is not very greasy cannot bind to a receptor properly.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Atenolol has not escaped anything. It has moved the work to a different organ.**\n\nEvery drug has to leave. There are only two real exits, and the choice is forced by the same number:\n\n| | **propranolol, log P 3.0** | **atenolol, log P 0.2** |\n| --- | --- | --- |\n| Can the kidney excrete it unchanged? | **no** -- it crosses back out of the urine | **yes** |\n| So who clears it? | the **liver**, by conjugation | the **kidney**, unchanged |\n| Fails in | **liver** disease | **kidney** disease |\n| Fails with | **grapefruit**, and other drugs sharing the enzyme | nothing much |\n\n**So atenolol is dose-reduced in kidney failure and propranolol is not.** That is a real prescribing rule and it follows from one measurement in a bottle of oil and water.\n\nThe *weaker drug* answer is worth correcting because it mixes up two separate things. **How greasy a molecule is and how tightly it binds are different properties.** Atenolol binds the heart receptor perfectly well; being watery affects how it **travels**, not how it **grips**. Travelling and gripping are two different chapters, and the gripping one is L3B30.\n\n**And this is the shape the whole Big Idea keeps making.** Every discipline here has found an improvement that is really a trade, and each has had to name what pays:\n\n| **lesson** | **the gain** | **what pays** |\n| --- | --- | --- |\n| L2P30 | skip the liver's cut | you must change the **route** |\n| L2C30 | reliable release | an **antacid** can defeat it |\n| L3P30 | a blood level you can aim at | the **patient's muscle** sets the volume |\n| L3C30 | a drug the liver ignores | the **kidney** has to clear it |",
            options: [
                { id: 'retry', label: "The exit moved from the liver to the kidney.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "Before the picture, the thing atenolol paid. **A drug the liver ignores still has to leave**, and it leaves by the **kidney**, unchanged -- so atenolol is dose-reduced in kidney failure while propranolol, which the liver clears, is not. **The exit moved organs; it did not disappear.**\n\nThe picture draws the two walls side by side -- the **gut wall** a drug has to get **through**, and the **kidney tubule** it has to **stay out of** -- with the molecule shown at each, and words saying whether it managed.\n\nThings worth doing:\n\n- Start at **log P 3.0** with **no groups bolted on** -- propranolol as swallowed. It sails through the gut wall and then slips straight back out of the urine. The verdict reads that it got in and cannot leave\n- Now add **one group**. Greasiness falls by about two log units to **1.0** -- much less greasy, but still not watery enough for the kidney to keep it, so **the verdict has not changed yet**\n- Add the **second** group and log P reaches **-1.0**. It is now charged and watery: the kidney keeps it, and it goes. **This is the liver's whole job, done in two moves**\n- Then try the other end. Set log P to **-1.0** with **no groups** -- a drug that was already watery. **It leaves beautifully and it never got in**, so it has to be injected\n- Which is the thing the picture is for. **Three of the four possible verdicts appear and the fourth never does.** There is no setting that fails both walls, because failing to get in is the same as being able to leave\n- And there is **no setting at all** where a drug crosses the gut and leaves the kidney **with no groups bolted on**. Sweep the greasiness dial the whole way with the second dial at zero and that verdict never appears. **The liver is not optional**\n- Watch the molecule itself as the second dial moves, and the groups appear on it. **Nothing about the drug's own greasiness changed** -- the dial never moved. It is a different molecule now",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A chemist is designing a new tablet. The first version is absorbed poorly -- too watery to cross the gut wall -- so they redesign it to be considerably greasier, and absorption goes from 40% to 90%.\n\nThey are pleased. **What should they check immediately, and why might the tablet now be worse?**",
            options: [
                { id: 'liver', label: "Whether the liver now destroys most of it on the first pass — because greasiness improves the gut share and damages the liver share, so the product can easily fall even though absorption rose.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'dose', label: "Whether the dose needs halving, since 90% absorption instead of 40% means roughly twice as much drug now arrives.", nextNodeId: 'checkpoint_wrong' },
                { id: 'taste', label: "Whether it still dissolves — a greasier molecule may not dissolve in the gut at all, which is the only risk of making it greasier.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Absorption went up and the product can still go down**, which is exactly the trap L2P30 could not see.\n\nPut numbers on it. Suppose the first version crossed the gut at 40% and the liver left 90% alone, because a watery molecule is of little interest to the liver. The redesign takes the gut to 90% and, being far greasier, the liver now keeps only 20%:\n\n| | **gut** | **liver** | **arrives** |\n| --- | --- | --- | --- |\n| First version | **40%** | **90%** | **36%** |\n| Greasier version | **90%** | **20%** | **18%** |\n\n**Absorption more than doubled and the medicine arriving halved.** The chemist measured the number they were trying to improve and it improved. They did not measure the product.\n\nThat is why *halve the dose* is the dangerous answer. It reads one factor and assumes the other held still, which is the one thing it cannot do -- **the same property moved both.**\n\n**And dissolving is a real worry, just not the main one.** A very greasy molecule can be so unwilling to leave its own crystal that it never dissolves in the gut at all, so it cannot be absorbed however well it would cross. That gives the trade a **top end** as well as a bottom one, and it is why real drugs cluster around log P 1 to 3 rather than running off to 6.\n\n**So greasiness is a dial with a wall at each end.** Too watery and it never gets in. Too greasy and it will not dissolve, the liver eats it, the kidney cannot excrete it, and it ends up in the brain and the fat. **The useful range is narrow, and that is the real answer to why so few molecules become medicines.**",
            options: [
                { id: 'retry', label: "One property moved both factors — read the product.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and it is the commonest way a promising molecule dies.** Here is the arithmetic:\n\n| | **gut** | **liver** | **arrives** |\n| --- | --- | --- | --- |\n| First version | **40%** | **90%** | **36%** |\n| Greasier version | **90%** | **20%** | **18%** |\n\n**Absorption more than doubled and the medicine arriving halved.** The chemist measured the number they were trying to improve, and it improved.\n\nAnd there is a wall at the **other** end of the dial too. A very greasy molecule can be so unwilling to leave its own crystal that it never dissolves in the gut at all -- so it cannot be absorbed however readily it would cross a membrane once dissolved.\n\n| **log P** | **what goes wrong** |\n| --- | --- |\n| below about **0** | will not cross the gut wall |\n| about **1 to 3** | the **usable band**, where most medicines sit |\n| above about **4** | will not dissolve; the liver clears it; the kidney cannot; it reaches the brain and the fat |\n\n**Which is the real answer to why so few molecules ever become medicines.** It is not that activity is rare. It is that a molecule has to be greasy enough to get in, watery enough to come out, and able to dissolve in the first place -- **and those are three different demands on one number.**\n\nSo the honest statement of L2P30's product is now a good deal less comfortable than it looked. **It has two factors and one dial behind both of them**, and the dial moves them opposite ways.",
            options: [
                { id: 'disc', label: "One number, two shares, opposite directions!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that L2P30's two shares were one property all along, and that the liver is an exit rather than a toll booth.**\n\n- L2P30 admitted both its shares were **measured rather than worked out**, and it could not have worked them out -- **they are not physics.** They belong to the molecule, which makes them chemistry's question\n- **Getting in needs grease.** A cell is wrapped in a **membrane**, a double sheet with greasy tails packed inside, and a drug must dissolve into that middle to cross\n- **Getting out needs water.** The kidney's **tubule** wall is another membrane, so anything that dissolves in a membrane **crosses back out of the urine** and is recycled rather than excreted\n- **So the two demands are opposites, and no molecule is both.** That is the contradiction the rest of the lesson resolves\n- The number is the **partition coefficient**: **P = concentration in oil / concentration in water**, measured in a bottle at equilibrium, reported as **log P**. Propranolol **3.0**, so **P = 1,000** -- a thousand times more of it sits in oil than in the water beside it\n- **One number answers four questions**, because each is really *can it cross a membrane?*: the gut wall, the kidney tubule, the barrier round the **brain**, and the **fat** L3P30 was measuring\n- **So the liver's rule is not** *is this dangerous?* **but** *is this greasy?* -- and anything greasy enough to have got in cannot get out. L2P30 was right that it cannot tell a medicine from a poison. **It does not need to**\n- **Step one** bolts on an **oxygen** as a handle, using the **cytochrome P450** enzymes -- the step **grapefruit** blocks. Its product is often **more reactive** than the drug, which is why the poison in a paracetamol overdose is **made by the patient** when step two runs out of materials\n- **Step two is conjugation**: a **glucuronic acid** group, a sugar carrying **-COOH**, is attached. At body pH that gives up its hydrogen, the molecule carries a **charge**, and a charged molecule will not enter a membrane at all. Morphine's log P goes from **0.9** to below **-1** -- a hundredfold swing from one group\n- **And that is L2C30's coating chemistry in reverse.** The coating's acid groups ionise so that it **falls off**; the drug is handed a group that ionises so that it is **thrown out**. One rule, two directions, same journey\n- **The decision:** propranolol **0.95 x 0.27 = 26%** against atenolol **0.50 x 0.95 = 48%**. **The greasier drug crosses the gut nearly twice as well and delivers 1.8 times less** -- and it reaches the brain, where **nightmares and tiredness** come from\n- **So L2P30's advice was impossible.** It treated the gut share and the liver share as independent numbers to multiply. **The property that improves one wrecks the other**, which is Big Idea 28's warning arriving in chemistry: before improving a factor, check that it is independent\n- **And atenolol paid for it.** A drug the liver ignores has to leave by the **kidney**, so it is dose-reduced in kidney failure while propranolol is not. **The exit moved organs; it did not disappear**\n- **Greasiness has a wall at each end.** Below about log P 0 it will not cross; above about 4 it will not **dissolve**, the liver clears it, the kidney cannot, and it ends up in the brain and the fat. The usable band is about **1 to 3**, and that narrowness is the real reason so few molecules become medicines\n- **Still standing:** log P gives the **direction and the ranking, not the number.** Morphine's 0.9 does not predict its 25%, because morphine's losses are step-two conjugation rather than poor absorption -- so a single property cannot carry the whole prediction. **Charge matters as much as grease** and log P cannot see it, which is why a partly charged molecule crosses worse than its log P suggests. And **L2C30's own confession is untouched**: nothing here says how **long** a coating takes to dissolve, which is a question about surface area and rate rather than about which liquid a molecule prefers.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Chemistry Complete -- How Do Medicines Reach the Right Place?**\n\nThis is the first lesson in the curriculum to answer a confession made by a **different discipline**, and that was not a liberty. L2P30 said its two shares were measured rather than worked out. It could not have worked them out.\n\n**Summary Table:**\n| | L2P30 said | L3C30 says |\n| --- | --- | --- |\n| The two shares | **measured**, not worked out | one property sets **both** |\n| The property | -- | **log P**, from P = oil / water |\n| Getting in | a **cut** at the gut wall | needs **grease**: a membrane is greasy inside |\n| Getting out | not mentioned | needs **water**: the kidney tubule is a membrane too |\n| So the two demands are | -- | **opposites** |\n| The liver | cannot tell medicine from poison | does not need to -- it asks **is this greasy?** |\n| What it does | **destroys** the drug | **converts** it: a handle, then a **charge** |\n| Morphine's log P | -- | **0.9** to below **-1** after conjugation |\n| Propranolol vs atenolol | 26% arrives for one | **26% against 48%** -- the greasier one loses |\n| The warning | improve the gut share | **the shares were never independent** |\n| What atenolol pays | -- | the **kidney** must clear it instead |\n\n**What ties this to the physics:** L3P30 measured an apparent volume of **500 litres** and said it could not tell you **why** a drug leaves the blood. This is why. A molecule with log P 3.0 is a thousand times happier in fat than in water, so the fat is where it goes -- and the same sentence explains the gut wall, the brain and the kidney.\n\n**What comes next:** all of this is about **travelling**. Not one word of it says what happens when the drug finally reaches a receptor and settles into the pocket. L2B30 admitted it never said **how many** receptors have to be occupied before anything happens, and L3B30 closes the Big Idea by answering it.\n\n**The one line to remember:** a drug must dissolve in grease to get through the gut wall and must dissolve in water to leave in the urine, and no molecule is both -- so the liver is not destroying your medicine but bolting a charged group onto it to make the exit possible, and the single number that decides all of it also decides whether the drug reaches your brain, which is why the greasier of two heart drugs crosses the gut better and still delivers less than half as much.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
