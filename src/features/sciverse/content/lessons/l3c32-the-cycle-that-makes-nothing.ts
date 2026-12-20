import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 32, chemistry.
 *
 * L2C32 ended by admitting it could not say WHY adding exhaust lowers ozone in one place
 * and raises it in another. The titration reaction explained the kerbside and no more.
 * Getting the rest needs the cycle the sunlight is actually driving -- and the cycle
 * turns out to make no ozone whatsoever.
 *
 *   nitrogen dioxide + sunlight -> nitric oxide + an oxygen atom
 *   oxygen atom + oxygen -> ozone
 *   ozone + nitric oxide -> nitrogen dioxide + oxygen
 *
 * Add those up and everything cancels. One ozone made, one destroyed, every reactant
 * handed back. The cycle shuttles and accumulates nothing, however long the sun shines.
 *
 * So ozone can only build up if something converts nitric oxide back to nitrogen dioxide
 * WITHOUT spending an ozone to do it -- and that is what a peroxy radical, made from a
 * volatile organic compound, does. VOCs are therefore not a source of the oxygen in
 * ozone. THEY ARE THE RETURN PATH, and each radical that converts one NO lets exactly
 * one ozone survive.
 *
 * That single realisation resolves L2C32's confession, because it produces two regimes
 * with opposite policies. Where radicals are scarce and nitrogen oxides plentiful -- a
 * city centre -- cutting NOx RAISES ozone, which is the weekend effect. Where nitrogen
 * oxides are scarce -- the countryside downwind -- cutting NOx lowers it. Same plume,
 * two regimes, and a city sits in one while its victims sit in the other.
 *
 * L2C25 owns what ozone is and L3C25 owns radical chain chemistry in the stratosphere,
 * so both are cited rather than retaught.
 *
 * Frame of reference stated: concentrations are those in the parcel of air as it
 * travels, 'ozone made' is net accumulation over the journey rather than the rate of any
 * one reaction, and the regime names say which ingredient is in short supply.
 *
 * Still standing: the cycle is exact and the RATES are measured, so where the boundary
 * between the regimes falls is experimental. The two regimes are a summary of a
 * continuous surface rather than two states. And a real plume crosses from one regime to
 * the other as it travels, so a city has no single correct answer -- only a correct
 * answer per distance, which is a genuinely unsolved policy problem rather than a gap in
 * the chemistry.
 */
export function getL3C32Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2C32 left a question it could not answer: **why does adding exhaust lower the ozone in one place and raise it in another?** The titration reaction explained the kerbside -- fresh nitric oxide destroys ozone on contact -- and stopped there.\n\nTo get the rest, write out what the sunlight is actually doing. **NOx** is the **oxides of nitrogen** and **VOCs** are **volatile organic compounds**, as before. Here are the three reactions, in order:\n\n| | **in words** | **balanced** |\n| --- | --- | --- |\n| **1** | nitrogen dioxide + sunlight → nitric oxide + an oxygen atom | **NO₂ + sunlight → NO + O** |\n| **2** | oxygen atom + oxygen → ozone | **O + O₂ → O₃** |\n| **3** | ozone + nitric oxide → nitrogen dioxide + oxygen | **O₃ + NO → NO₂ + O₂** |\n\nStep 1 is the only one sunlight drives, and it is the only source of the free oxygen atom. Step 2 is that atom joining an ordinary oxygen molecule to make **ozone** -- the three-atom molecule L2C25 met in the stratosphere. Step 3 is L2C32's titration reaction.\n\nNow add the three together and cancel what appears on both sides:\n\n**NO₂ + O + O₃ + NO + O₂ → NO + O + O₃ + NO₂ + O₂**\n\nStrike out everything that appears on both sides -- NO₂, NO, O, O₃ and O₂ -- and there is nothing left on either. Written as a table:\n\n| | **started with** | **ended with** |\n| --- | --- | --- |\n| Nitrogen dioxide, NO₂ | one | **one** |\n| Nitric oxide, NO | -- | -- |\n| Ozone, O₃ | -- | **none** |\n| Oxygen, O₂ | one | **one** |\n\n**Everything cancels.** One ozone is made in step 2 and destroyed in step 3, the nitrogen dioxide is handed back, and the parcel of air finishes exactly where it began.\n\nYour dials are **Oxides of Nitrogen** and **Volatile Organic Compounds**.\n\nSo here is the problem. **That cycle can run all day in bright sunlight and produce no ozone at all.** Yet cities measurably produce ozone. What is missing?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'other', label: "Something else must be turning the nitric oxide back into nitrogen dioxide — if step 3 can be done by something other than ozone, the ozone survives.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'more', label: "More sunlight — run step 1 faster than step 3 and the ozone will build up between them.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Running the cycle faster runs all three steps faster, and the sum is still zero.** That is the awkward thing about a closed cycle: the speed changes, the balance does not.\n\nIt is worth being exact, because the intuition is strong. Brighter sunlight does make step 1 faster, which makes more oxygen atoms, which makes more ozone. But every one of those extra ozone molecules meets the extra nitric oxide that step 1 produced alongside it, and step 3 is fast. **The cycle reaches a steady state almost at once and sits there.** The amount of ozone present depends on the balance between the nitrogen dioxide and the nitric oxide -- but it does not **grow**.\n\nSo the only way out is the one you will have been circling. **Step 3 has to be done by something other than ozone.**\n\nIf some other molecule can take the nitric oxide and turn it back into nitrogen dioxide, then step 1 can run again **without an ozone having been spent**. And that ozone stays.\n\nThat other molecule is a **peroxy radical**. A radical is a molecule with an unpaired electron, which makes it extremely reactive -- L3C25 met a different family of them wrecking ozone in the stratosphere. Here they are made out of **volatile organic compounds**: sunlight and oxygen break a petrol vapour or a solvent molecule into fragments, and the fragments grab oxygen to become peroxy radicals.\n\n**And a peroxy radical converts nitric oxide to nitrogen dioxide without touching an ozone.** Writing the organic part as **R**, so a peroxy radical is **RO₂**:\n\n**RO₂ + NO → RO + NO₂**\n\nCompare that with step 3, **O₃ + NO → NO₂ + O₂**. Both do the same job to the nitric oxide. **Only one of them spends an ozone to do it.**\n\n| **who converts the nitric oxide** | **what happens to the ozone** |\n| --- | --- |\n| An **ozone** molecule (step 3) | **destroyed** -- the cycle closes, net zero |\n| A **peroxy radical** | **nothing** -- it survives, and the cycle has leaked |\n\nSo the right way to think about a volatile organic compound is not as an ingredient of ozone. **None of the oxygen in ozone comes from it.** It is the thing that lets the cycle run forwards without paying.",
            options: [
                { id: 'cont', label: "So how much ozone does one of them make?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Exactly -- and once you see that, the counting is simple and the policy consequences are strange.**\n\nThe something else is a **peroxy radical**: a molecule with an unpaired electron, which makes it very reactive. L3C25 met a different family of them destroying ozone in the stratosphere; these are made out of **volatile organic compounds**, when sunlight and oxygen break a petrol vapour or a solvent molecule into fragments that then grab oxygen.\n\n**A peroxy radical converts nitric oxide to nitrogen dioxide without touching an ozone.** Writing the organic part as **R**, a peroxy radical is **RO₂**:\n\n**RO₂ + NO → RO + NO₂**\n\nSet that beside step 3, **O₃ + NO → NO₂ + O₂**: both convert the nitric oxide, and **only one spends an ozone to do it.**\n\n| **who converts the nitric oxide** | **what happens to the ozone** |\n| --- | --- |\n| An **ozone** molecule, step 3 | **destroyed** -- the cycle closes, net zero |\n| A **peroxy radical** | **nothing** -- the ozone survives |\n\nSo the frame of reference for the counting: concentrations are those in the **parcel of air as it travels**, and **ozone made** means net accumulation over the journey, not the rate of any single reaction.\n\nAnd the count is one for one. **Every nitric oxide molecule converted by a radical instead of by an ozone leaves one more ozone in the air.** So:\n\n**ozone accumulated = the number of nitric oxide conversions done by radicals rather than by ozone**\n\nAnd now add up the cycle again, but with the radical doing step 3 instead of the ozone:\n\n| **step** | |\n| --- | --- |\n| 1 | NO₂ + sunlight → NO + O |\n| 2 | O + O₂ → O₃ |\n| 3 | **RO₂ + NO → RO + NO₂** |\n\nCancel NO₂, NO and O as before, and this time something is left:\n\n**RO₂ + O₂ → RO + O₃**\n\n**That is the whole of smog in one line.** A peroxy radical and an ordinary oxygen molecule go in; the radical comes out one oxygen lighter and **an ozone is left behind**. Compare it with the closed cycle, which summed to nothing at all. **The only difference between the two is who did step 3**, and the nitrogen oxides have vanished from the net equation entirely -- they carried the cycle round and were handed back.\n\nWhich tells you what each ingredient is actually for, and it is not what the recipe implies:\n\n| **ingredient** | **what the recipe suggests** | **what it really does** |\n| --- | --- | --- |\n| **Oxides of nitrogen**, NO and NO₂ | an ingredient of ozone | **carry** the cycle -- without them step 1 makes no oxygen atom at all |\n| **Volatile organic compounds**, giving RO₂ | an ingredient of ozone | **open** the cycle, so it stops cancelling |\n| **Sunlight** | the energy | the energy, and only for step 1 |\n\nAnd there is a fourth reaction worth knowing, because it is how the whole thing eventually stops. A hydroxyl radical can take a nitrogen dioxide out of circulation altogether:\n\n**OH + NO₂ → HNO₃**\n\n**Nitric acid, HNO₃**, is the end of the line -- it is soluble, it washes out in rain, and the nitrogen is gone from the cycle. That is both how a city's nitrogen oxides are finally removed and, incidentally, a large part of where acid rain comes from.\n\n**None of the oxygen in ozone comes from a volatile organic compound.** It all comes from ordinary oxygen in the air, let loose by sunlight splitting nitrogen dioxide. The organic molecules never become part of the ozone at all -- **they are the reason it is not immediately unmade.**",
            options: [
                { id: 'work', label: "So which should a city cut?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**That depends entirely on where it is standing, and the two answers are opposites.**\n\nThe reason is that the two ingredients do different jobs, so being short of one is nothing like being short of the other.\n\n**If radicals are scarce and nitrogen oxides are plentiful** -- a city centre at rush hour -- then almost every nitric oxide molecule is converted by an ozone rather than by a radical, and the cycle mostly cancels. The limit is the **number of radicals**, so the thing to cut is the **organic compounds**. Worse, cutting the nitrogen oxides here takes away the titration that was suppressing the ozone, and the measured amount goes **up**.\n\n**If nitrogen oxides are scarce** -- open country, where the trees supply organic compounds freely -- then there are radicals waiting with nothing to convert. The limit is the **nitrogen oxides**, and cutting them works.\n\nThe boundary between the two sits at a ratio of roughly **8 parts of organic compound to 1 of nitrogen oxides**. Below it a place is radical-starved; above it, nitrogen-starved.\n\n| **place** | **organic** | **nitrogen oxides** | **ratio** | **regime** |\n| --- | --- | --- | --- | --- |\n| City centre | 400 | **80** | **5** | radical-starved |\n| Countryside downwind | 100 | **5** | **20** | nitrogen-starved |\n\nNow make the same 30% cut in nitrogen oxides in both places and watch what happens:\n\n| | **ozone before** | **ozone after** | |\n| --- | --- | --- | --- |\n| City centre | 90 | **99** | **up 10%** |\n| Countryside | 17.2 | **13.0** | **down 25%** |\n\n**One policy, one pollutant, opposite results forty kilometres apart.** And the 10% rise in the city is the **weekend effect** L2C32 measured -- about 12% in the real data, from exactly this cause. Heavy diesel traffic falls furthest at weekends, and it is the biggest source of nitrogen oxides, so the titration goes away faster than the raw material does.\n\nCut the **organic compounds** instead and the picture reverses again:\n\n| | **ozone change** |\n| --- | --- |\n| City centre | **down 43%** |\n| Countryside | down 13% |\n\n**So the correct policy in a city is the near-useless one in the countryside, and the policy that helps the countryside makes the city worse.** This is not a failure of regulation. It is the shape of a cycle with two different ways of being short.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A city has spent twenty years cutting its oxides of nitrogen hard -- cleaner engines, filters, zones that keep the dirtiest vehicles out -- and has barely touched its solvents and fuel vapour.\n\nIts kerbside nitrogen dioxide readings have fallen beautifully. Its summer ozone has not improved, and in the centre it has risen.\n\n**What has happened, and what should they expect next?**",
            options: [
                { id: 'right', label: "They have been walking the city across the ridge — cutting NOx in a radical-starved place first raises ozone, but once they cross into the nitrogen-starved regime further cuts will start lowering it.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'failed', label: "The cuts have failed and the nitrogen oxide measurements must be wrong, since less of an ingredient cannot give more of a product.", nextNodeId: 'math_wrong' },
                { id: 'worse', label: "Ozone will keep rising as long as they keep cutting, so they should stop cutting nitrogen oxides altogether.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Both measurements are right, and the city is partway across the ridge.**\n\nThis is the most important practical consequence of the cycle, so it is worth tracing properly. Start a city deep in the radical-starved regime and cut its nitrogen oxides steadily:\n\n| **nitrogen oxides** | **ozone** | **what is happening** |\n| --- | --- | --- |\n| 80 | 90 | radical-starved |\n| 56 | **99** | **rising** -- less titration |\n| 50 | **100** | **the top of the ridge** |\n| 25 | 80 | **falling** -- now nitrogen-starved |\n| 12 | 45 | falling fast |\n\n**Ozone gets worse before it gets better**, and the turning point is a real place on the graph rather than a quirk. A city that has been cutting for twenty years and seen ozone rise has been climbing the near side of that ridge.\n\nSo *stop cutting* is the worst possible conclusion, and it is the one the data appears to support if you look at a single year. **The way out is forwards.** Stopping at the top of the ridge locks in the worst ozone the city can have; continuing takes it down the far side, and the further it goes the faster ozone falls.\n\nThe *measurements must be wrong* answer is the natural response to a product rising when an ingredient falls. **But nitric oxide is not only an ingredient; it is also a destroyer** -- that is the whole content of step 3. Something that both supplies and destroys the same product does not have to behave monotonically, and ozone is the standard example.\n\n**And the honest, uncomfortable advice to that city is: keep going, and cut the solvents at the same time.** Cutting the organic compounds lowers the ridge itself, so the city gets a smaller penalty on its way across. Doing only one of the two is what produced twenty years of good nitrogen numbers and no benefit.",
            options: [
                { id: 'retry', label: "It gets worse before it gets better — keep going.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture draws the ozone as a hill: how much of it there is for each setting of the nitrogen oxides, at whatever organic vapour the second dial holds. The top of the **ridge** is marked, and an **arrow** shows which way cutting the nitrogen oxides moves you along it.\n\nThings worth doing:\n\n- Start at **400** organic and **80** nitrogen oxides, a city centre. The marker sits on the **radical-starved** side, and the readout says so\n- Now cut the nitrogen oxides, slowly. **The ozone rises.** Keep going past **50** and it tops out, then begins to fall. **You have walked over the ridge**\n- Which is the finding this lesson exists for. **There is no setting where cutting nitrogen oxides is simply good.** It depends which side you are standing on, and a city does not get to choose\n- Now go to the other corner: **100** organic and **5** nitrogen oxides, open country. Cut the nitrogen oxides from here and the ozone falls immediately. **Same action, opposite result**\n- Go back to the city and cut the **organic compounds** instead. The ozone falls steeply and the ridge itself moves down and left. **This is the lever a city actually has**\n- Try to find a setting where the ozone is zero. **There is not one with any nitrogen oxides in it at all**, because step 1 is the only source of the oxygen atom -- so the nitrogen oxides are not optional, they are what carries the whole cycle\n- And trace the path a real plume takes: start at the city corner and move **down and left** as the air travels and the exhaust is diluted. **The plume crosses the ridge on its own**, which is why the same air is radical-starved over the city and nitrogen-starved over the countryside three hours later",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "L2C32 found that a village with no traffic recorded worse ozone than the city upwind, and that the village's trees were supplying the organic compounds.\n\nYou now have the cycle. **Why does the countryside turn out to be the place where the ozone finally accumulates, rather than the city?**",
            options: [
                { id: 'ridge', label: "Because the plume crosses the ridge as it travels — the city is radical-starved and titrating its own ozone away, and by the time the exhaust has diluted the air is nitrogen-starved with trees supplying radicals freely.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'time', label: "Only because the chemistry needs hours, so the countryside is simply where the air happens to be when the reactions finish.", nextNodeId: 'checkpoint_wrong' },
                { id: 'trees', label: "Because the trees are the real source, and the city's contribution is minor by the time the air arrives.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**The time delay is real and it is not the main thing.** L2C32 had the delay and still could not explain why the city's own reading stays low all day -- a delay alone would mean the city made ozone and then exported it, leaving a moderate reading behind. The city's reading is not moderate. It is **low**, continuously.\n\nThe cycle explains why, and it is a change of **regime** rather than a change of place:\n\n| | **over the city** | **three hours downwind** |\n| --- | --- | --- |\n| Nitrogen oxides | **high**, fresh from exhaust | diluted and used up |\n| Organic compounds | present | present, **plus the trees** |\n| Ratio | about **5** | about **20** |\n| Regime | **radical-starved** | **nitrogen-starved** |\n| What the cycle does | **cancels** -- ozone titrated away | **leaks** -- ozone accumulates |\n\n**The plume crosses the ridge on its own, without anyone doing anything.** Exhaust dilutes as it travels, so the nitrogen oxides fall faster than the organic compounds -- and somewhere out in the suburbs the ratio passes 8 and the air changes from a place that destroys ozone to a place that makes it.\n\nSo the *trees are the real source* answer is the city's own argument from L2C32, and the cycle shows exactly how much of it to accept. **The trees supply radicals, which are the return path** -- genuinely necessary, and useless on their own, because without nitrogen oxides there is no oxygen atom and therefore no ozone to return to. **The city supplies the only source of the oxygen; the trees supply the reason it survives.**\n\nAnd this is why the problem has no local solution. **The city cannot measure its own harm**, because its own air is on the side of the ridge where the harm does not show. Every monitor it owns reports an improvement that its neighbours do not experience.",
            options: [
                { id: 'retry', label: "The plume crosses the ridge as it dilutes.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- and the plume does it by itself, without anybody changing anything.**\n\n| | **over the city** | **three hours downwind** |\n| --- | --- | --- |\n| Nitrogen oxides | **high**, fresh from exhaust | diluted and used up |\n| Organic compounds | present | present, **plus the trees** |\n| Ratio | about **5** | about **20** |\n| Regime | **radical-starved** | **nitrogen-starved** |\n| What the cycle does | **cancels** -- ozone titrated away | **leaks** -- ozone accumulates |\n\nExhaust dilutes as it travels, so the nitrogen oxides fall faster than the organic compounds do -- and somewhere out in the suburbs the ratio passes **8** and the air stops being a place that destroys ozone and becomes a place that makes it.\n\nWhich settles L2C32's argument about the trees with a precise division of blame. **The city supplies the only source of the oxygen atom**, because step 1 is the only reaction that produces one. **The trees supply the reason it is not immediately unmade.** Neither is sufficient, and only one of them could have been different.\n\nAnd it explains why this problem has no local solution. **A city cannot measure its own harm**, because its own air sits on the side of the ridge where the harm does not appear. Every monitor it owns reports an improvement its neighbours are not getting.\n\nSo the Big Idea's chemistry ends somewhere uncomfortable. L2C32 found that **responsibility and location had come apart**. The cycle shows they came apart *because of the chemistry itself* -- not because the wind happened to blow, but because **the same air is a different chemical system at each end of its journey**, and the end that causes it is the end that is spared.",
            options: [
                { id: 'disc', label: "The same air, two different systems!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that the sunlight cycle makes no ozone at all, and that a volatile organic compound is not an ingredient but a leak.**\n\n- The three reactions are **NO₂ + sunlight → NO + O**, then **O + O₂ → O₃**, then **O₃ + NO → NO₂ + O₂**\n- **Add them and everything cancels**: **NO₂ + O + O₃ + NO + O₂ → NO + O + O₃ + NO₂ + O₂**, with every species on both sides. One ozone made, one destroyed, and the cycle can run all day in bright sunlight and accumulate **nothing**\n- **Running it faster does not help**, because brighter sunlight speeds all three steps. The amount of ozone present changes; the amount **grows** only if the cycle is broken open\n- **So something else has to convert nitric oxide back to nitrogen dioxide without spending an ozone.** That is a **peroxy radical**, made when sunlight and oxygen break a volatile organic compound into fragments -- the same kind of species L3C25 met destroying ozone in the stratosphere, doing the opposite job here\n- **The count is one for one:** every nitric oxide converted by a radical rather than by an ozone leaves one more ozone behind. Sum the cycle with **RO₂ + NO → RO + NO₂** as step 3 and the net is **RO₂ + O₂ → RO + O₃** -- **one ozone made, and the nitrogen oxides have cancelled out of the answer entirely**\n- **None of the oxygen in ozone comes from an organic compound.** It all comes from ordinary air, released by sunlight splitting nitrogen dioxide. **The nitrogen oxides carry the cycle; the organic compounds open it**\n- Which gives **two regimes with opposite policies**, divided at a ratio of about **8** parts organic to 1 of nitrogen oxides. Below it, **radical-starved**: cut the organic compounds. Above it, **nitrogen-starved**: cut the nitrogen oxides\n- **The same 30% cut in nitrogen oxides raises city ozone by about 10% and lowers country ozone by about 25%** -- and that 10% is L2C32's **weekend effect**, measured at about 12%, because heavy diesel traffic falls furthest at weekends and is the biggest source of nitrogen oxides\n- Cutting the **organic compounds** instead takes city ozone down **43%** and country ozone down 13%. **The right policy in a city is the near-useless one in the countryside and the reverse**\n- **Ozone gets worse before it gets better.** A city cutting nitrogen oxides from 80 climbs to a peak at **50** and only then falls -- so twenty years of good nitrogen numbers and rising ozone means climbing the near side of the ridge. **The way out is forwards**, and cutting solvents at the same time lowers the ridge so the penalty is smaller\n- **Nitric oxide is both an ingredient and a destroyer**, which is why a product can rise when an ingredient falls. Nothing that both supplies and destroys the same thing has to behave monotonically\n- **And a plume crosses the ridge on its own.** Exhaust dilutes as it travels, nitrogen oxides fall faster than organic compounds, and the ratio passes 8 somewhere in the suburbs -- so **the same air is a different chemical system at each end of its journey**, and the end that causes the problem is the end that is spared\n- **Still standing:** the cycle is exact and the **rates are measured**, so exactly where the boundary between regimes falls is an experimental result rather than a derived one -- the 8 is not a theorem. The two regimes are a readable summary of a **continuous surface** rather than two states, and real air is somewhere on a slope. And because a plume crosses the ridge as it travels, **a city has no single correct policy, only a correct policy per distance** -- which is an unsolved problem in regulation rather than a gap in the chemistry.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Chemistry Complete -- How Does Air Quality Affect Breathing?**\n\nL2C32 could not say why adding exhaust lowers ozone in one place and raises it in another. Writing out the cycle answers it, and the answer is that the cycle makes nothing.\n\n**Summary Table:**\n| | L2C32 said | L3C32 says |\n| --- | --- | --- |\n| The chemistry | a recipe with hours in it | **NO₂ + hv → NO + O; O + O₂ → O₃; O₃ + NO → NO₂ + O₂** |\n| Those three, summed | -- | **nothing** -- every species cancels |\n| With a radical doing step 3 | -- | **RO₂ + O₂ → RO + O₃** |\n| Net ozone from the cycle | -- | **zero**, however long the sun shines |\n| Brighter sunlight | more smog | all three steps faster, **same balance** |\n| What a VOC does | an **ingredient** | **opens the cycle** -- the return path |\n| Where the oxygen comes from | -- | **nitrogen dioxide**, split by sunlight |\n| The count | -- | one radical conversion = **one ozone kept** |\n| The dividing line | -- | about **8** parts organic to 1 nitrogen oxide |\n| Cutting NOx 30%, city | -- | ozone **up 10%** -- the weekend effect |\n| Cutting NOx 30%, country | -- | ozone **down 25%** |\n| Cutting organics 30%, city | -- | ozone **down 43%** |\n| Why the country suffers | the wind | **the plume crosses the ridge as it dilutes** |\n\n**What ties this to the physics:** L3P32 found that a filter is weakest in the middle because two mechanisms fail in opposite directions. This lesson finds that ozone is **highest** in the middle because two shortages bite in opposite directions. **Both are a ridge produced by two opposing dependences**, and in both cases the interesting place is not an extreme -- which is why the useful number in each lesson, 0.3 micrometres and a ratio of 8, is a turning point rather than a limit.\n\n**What comes next:** L2B32 found that particles landing past the end of the mucus escalator stay for a 400 day half-life, and admitted it never said what the **macrophages** actually do with them, or why B32's **inflammation** happens at all. L3B32 closes the Big Idea by answering that, and the answer is that the response is not a side effect of the damage.\n\n**The one line to remember:** the sunlight cycle that is supposed to make smog makes exactly none, because every ozone it creates is destroyed converting the nitric oxide back -- so smog exists only because organic vapours supply a second way to do that conversion, which means the organic compounds contribute no oxygen at all and the nitrogen oxides both build the ozone and destroy it, leaving a city on the side of a ridge where cutting its exhaust makes its own air worse.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
