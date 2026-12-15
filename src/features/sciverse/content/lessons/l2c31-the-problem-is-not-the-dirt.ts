import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 31, chemistry.
 *
 * Big Idea 36 owns chlorination, coagulation, pH and filtration -- the DRINKING side.
 * Big Idea 31 asks how a city moves water AND WASTE, so this is the waste side, and the
 * question C31 never asked is what is actually wrong with the water a city gives back.
 *
 * The answer is not the dirt. It is the FOOD. Organic matter in water is food for
 * bacteria, bacteria eat it with oxygen, and a litre of river holds only about 9 mg of
 * oxygen while a litre of raw sewage has an oxygen demand of about 300.
 *
 *   litres of river stripped = oxygen demand of the discharge / oxygen the river holds
 *
 * 300 / 9 = 33, so one litre of raw sewage can take the oxygen out of thirty-three
 * litres of river. Treated to 20 mg/L it is 2.2. The town of 20,000 from L2P31 produces
 * 3,000 m3/day, which raw needs 1.16 m3/s of river and treated needs 0.077 -- so
 * treatment is the difference between needing a river you do not have and one you do.
 *
 * Second dial is temperature through the oxygen the river holds: 11.3 mg/L at 10 C and
 * 7.6 at 30 C. Warm water holds less, which is why fish kills happen in August.
 *
 * Big Idea 18 owns the river's own oxygen budget and the trout, so it is cited rather
 * than retaught: 18 counted what the river has, this counts what we are about to spend.
 *
 * Frame of reference stated: the oxygen demand is measured on the discharge before it
 * enters the river, the oxygen figure is what the river water holds upstream of the
 * pipe, and 'stripped' means taken to zero with nothing added back.
 *
 * Still standing: it assumes the oxygen is simply there to be used, and that the whole
 * bill is paid in the river -- the bill starts being paid in the sewer, hours earlier,
 * which is where L3C31 begins. It also ignores the air putting oxygen back, which is the
 * only reason any river downstream of a city survives at all.
 */
export function getL2C31Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P31 followed the water into the town. Now follow it out.\n\nEvery one of those 3,000 cubic metres a day leaves again, down the drains, and a city has to give it back to a river. C31 talked about making water **clean**, and it is worth asking the flat question underneath that: **what is actually wrong with it?**\n\nThe obvious answer is that it is dirty, and the obvious answer is not the dangerous part. Dirt settles. The dangerous part is invisible and it is this:\n\n**Used water is full of food.**\n\nEverything that went down a drain -- the bits of meal scrapings, the grease, the soap, the waste from bodies -- is **organic matter**, which means it is carbon-based and a bacterium can eat it. And when a bacterium eats, it uses **oxygen**, exactly the way you do.\n\nSo sewage does not poison a river. **It feeds it**, and the feeding is what does the damage, because the eating has to be paid for in oxygen that was already spoken for.\n\nHere is the whole problem in two numbers.\n\n| | |\n| --- | --- |\n| Oxygen dissolved in a litre of cool river water | about **9 milligrams** |\n| Oxygen the bacteria would need to eat a litre of raw sewage | about **300 milligrams** |\n\nThat second number has a name: the **oxygen demand** of the water -- written out in full, the **biochemical oxygen demand**, because it is the demand made by living things rather than by a chemical reaction in a bottle.\n\nYour dials are **Oxygen Demand of the Discharge**, in milligrams per litre, and **Oxygen the River Holds**, also in milligrams per litre.\n\nSo: one litre of raw sewage goes into a river. **How much river does it take to pay for it?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'divide', label: "About 33 litres — divide the 300 mg the sewage demands by the 9 mg each litre of river can supply.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'onelitre', label: "One litre, since one litre of sewage mixes into one litre of river and they cancel out.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**A litre of river cannot pay a 300 milligram bill when it only has 9 milligrams in it.** The two litres mix, but the oxygen does not multiply by mixing -- there is simply one litre's worth of oxygen and thirty-three litres' worth of demand.\n\nSo the division is the right one:\n\n**litres of river stripped = oxygen demand of the discharge / oxygen the river holds**\n\n**300 mg per litre / 9 mg per litre = 33 litres**\n\nThe units cancel, which is worth noticing -- milligrams per litre divided by milligrams per litre leaves a plain number, and that number is **how many litres of river one litre of sewage can empty of oxygen.**\n\n| **what goes in the pipe** | **oxygen demand** | **litres of river it can strip** |\n| --- | --- | --- |\n| Raw sewage | **300 mg/L** | **33** |\n| Settled, but not treated | 150 mg/L | 17 |\n| Properly treated effluent | **20 mg/L** | **2.2** |\n| A clean river itself | 2 mg/L | 0.2 |\n\n**That is the entire reason sewage treatment exists**, and it is not the reason most people would guess. A treatment works is not there to make the water look clear or to kill germs -- Big Idea 36 deals with killing germs, and that is for water going the other way, into people. **A sewage works is there to eat the food before the river has to.**\n\nIt does it by doing the same thing the river would do, in a tank, on purpose, with air blown through it. The bacteria get the oxygen they need from a blower instead of from a trout's water. Same bacteria, same meal, same oxygen -- **somewhere it can be replaced.**",
            options: [
                { id: 'cont', label: "So how much river does a town need?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Multiply it up, and the answer decides whether a town can exist where it is.**\n\nFirst, notice what the division gives you. **Milligrams per litre divided by milligrams per litre leaves a plain number**, and that number is how many litres of river one litre of discharge can empty of oxygen -- **300 / 9 = 33**. The units cancel, which is why the answer is a count of litres rather than a mass of anything.\n\nThe frame of reference first, because every number here is a *per litre* figure and they are easy to muddle. The **oxygen demand** is measured on the discharge, in the pipe, before it reaches the river. The **oxygen the river holds** is measured upstream of the pipe, before the sewage arrives. And **stripped** means taken all the way to zero, with nothing putting any back.\n\nL2P31's town of 20,000 people sends **3,000 cubic metres** down its drains every day. So:\n\n| | **raw** | **treated** |\n| --- | --- | --- |\n| Oxygen demand | **300 mg/L** | **20 mg/L** |\n| Litres of river per litre of sewage | **33** | **2.2** |\n| River needed, per day | **100,000 m³** | **6,700 m³** |\n| As a flow | **1.16 m³ per second** | **0.08 m³ per second** |\n\nA flow of **1.16 cubic metres a second** is a respectable river -- something you could not wade across. A flow of **0.08** is a stream you could step over.\n\n**So treatment is the difference between a town that needs a river and a town that needs a brook.** Fifteen times less, from one tank with air blown through it.\n\nAnd this is where Big Idea 18 comes back. **It counted what a river has; this counts what a city is about to spend.** L2B18 measured a river's oxygen as a percentage of what it could hold and watched a trout in it. The trout needs about **5 mg/L** to live. Which means the arithmetic above is generous to the city in a way that matters: taking the river from 9 down to 5 is not a 9-milligram budget. **It is a 4-milligram budget**, and the river's fish have already claimed the rest.",
            options: [
                { id: 'work', label: "What does temperature do to this?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**It makes August the dangerous month, and it does so twice over.**\n\nThe amount of oxygen water can hold is not fixed. **Warm water holds less** -- the gas is less willing to stay dissolved when the water is hot:\n\n| **water temperature** | **oxygen a litre can hold** | **litres stripped by a litre of raw sewage** |\n| --- | --- | --- |\n| 10 °C, winter | **11.3 mg** | **27** |\n| 20 °C, spring | **9.1 mg** | **33** |\n| 30 °C, a hot August | **7.6 mg** | **39** |\n\nSo the same discharge does **half as much damage again** in summer as in winter, with nothing about the sewage having changed at all.\n\nAnd the second half is worse. **Bacteria eat faster when they are warm**, so the demand that took a week to be paid in winter is paid in two or three days in August -- which means it is all spent in a much shorter stretch of river, instead of being spread out over miles.\n\n| | **winter** | **summer** |\n| --- | --- | --- |\n| Oxygen available | **more** | **less** |\n| Speed it is eaten | slow | **fast** |\n| Where the damage lands | spread over many miles | **concentrated just below the pipe** |\n\n**Less in the account and a faster spender.** Both arrows point the same way, which is why a fish kill is an August event, and why it happens just downstream of an outfall rather than everywhere.\n\nIt also explains something that looks like a coincidence. **A power station that returns its cooling water warm has discharged no food at all and still damaged the river**, because it has lowered the number on the bottom of the division.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A dairy accidentally lets **2,000 litres** of milk into a stream. Milk has an oxygen demand of about **100,000 mg per litre** -- it is nothing but food.\n\nThe stream is at 20 °C and holds **9 mg per litre**.\n\nHow much stream does that spill need?",
            options: [
                { id: 'right', label: "About 22 million litres — 100,000 divided by 9 is 11,000 litres of stream per litre of milk, times 2,000 litres spilled.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'small', label: "About 18,000 litres — 2,000 litres of milk times the 9 mg of oxygen in each litre of stream.", nextNodeId: 'math_wrong' },
                { id: 'harmless', label: "None worth worrying about — milk is a food, not a poison, so it cannot hurt a stream the way a chemical would.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Twenty-two million litres**, which is twenty-two thousand cubic metres, and it is one of the most destructive things that can happen to a small stream.\n\n**100,000 mg/L / 9 mg/L = 11,000 litres of stream per litre of milk**\n\n**11,000 x 2,000 = 22,000,000 litres**\n\nA stream flowing at 100 litres a second carries 8.6 million litres a day. **So the spill is more than two days of the entire stream**, and everything in it that breathes will die.\n\nThe *harmless* answer is the one worth dwelling on, because it is the most natural mistake in this whole Big Idea and the lesson exists to correct it. **Milk is not a poison and that is precisely the problem.** A poison kills what it touches and then stops. Food does not stop -- it is multiplied by every bacterium that eats it, and the bill it runs up is paid in oxygen by everything else in the water. **The most damaging thing you can put in a river is something harmless that bacteria enjoy.**\n\nMilk, beer, fruit juice, silage liquid, washings from a sugar works: all food, all catastrophic. A litre of milk does roughly what **330 litres of raw sewage** does.\n\nAnd the *18,000 litres* answer multiplied where it should have divided. Watch the units and they will not let you:\n\n**2,000 L x 9 mg/L = 18,000 mg** -- which is a mass of oxygen, not a volume of stream. The question asked for litres and that answer is in milligrams. **Carrying the units through is what disqualifies it**, with no appeal to the answer at all.",
            options: [
                { id: 'retry', label: "Food, not poison — and that is worse.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is one litre of discharge on the left and the river it needs on the right, drawn as a grid of **squares**, one **square** to the litre -- so the division is something you count rather than read, and the river one litre **spends** is a block whose size you can see at a glance.\n\nThings worth doing:\n\n- Start at **300 mg/L** of demand against a river holding **9**. Count the litres: **33** of them for one litre of sewage. The verdict reads that this needs a river\n- Now bring the demand down to **20 mg/L**, which is what a treatment works is required to achieve. **Thirty-three litres becomes two.** One tank with air blown through it did that\n- Which is the thing to hold on to. **The treatment works did not make the water cleaner to look at.** It ate the food first, somewhere the oxygen could be replaced\n- Put the demand back to 300 and sweep **Oxygen the River Holds** instead. At **11.5 mg/L**, a cold winter river, you need **26** litres. At **7.5**, a hot August one, you need **40**\n- **The discharge never changed.** Nothing about the pipe or the town is different in August; the river simply has less in the account\n- Try the worst the dials allow: demand **300 mg/L** against a river at **6 mg/L**, which is warm, slow and already tired. **Fifty litres of river for every litre of discharge**\n- And try the best: **5 mg/L** against **12**. The answer drops below one, and the verdict changes -- **a discharge cleaner than the river it enters adds oxygen rather than spending it**",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A town's treatment works is working perfectly and its discharge is well within its limit at **20 mg/L** of oxygen demand.\n\nThen a heavy storm arrives. The sewers fill with rainwater, and the works cannot handle the flow, so a valve opens and some of the sewage goes to the river **untreated** at **300 mg/L**. The town points out that the rain has also made the river much bigger.\n\nIs the town right that the storm cancels itself out?",
            options: [
                { id: 'partly', label: "Partly — the bigger river does help, but the discharge got fifteen times worse while the river typically grows far less than that, so the river still loses.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'yes', label: "Yes — more rain means more river and more dilution, which is exactly what the division needs.", nextNodeId: 'checkpoint_wrong' },
                { id: 'no', label: "No — rain has no effect at all, because the oxygen each litre of river holds is unchanged.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Both halves are real and they are not the same size**, which is the only way to answer a question like this.\n\nThe rain genuinely does help, and the *no effect* answer misses it. Each litre of river still holds its 9 mg, but **there are far more litres**, so the river can pay a far bigger bill. That is a real gain.\n\nBut look at what each side is multiplied by:\n\n| | **before the storm** | **during it** | **factor** |\n| --- | --- | --- | --- |\n| Oxygen demand of the discharge | 20 mg/L | **300 mg/L** | **x15** |\n| Volume of discharge | 3,000 m³/day | **9,000 m³/day** | **x3** |\n| The bill, those two together | -- | -- | **x45** |\n| Size of the river | -- | -- | typically **x3 to x5** |\n\n**The bill went up forty-five fold and the river went up fourfold.** The storm does not cancel out; it loses by a factor of ten.\n\nAnd there is a third term nobody mentions. **The first rain of a storm washes the streets**, so it arrives carrying oil, animal waste and everything else that has been lying on the roads since the last downpour. The initial flush is often *dirtier* than normal sewage, not cleaner.\n\n**This is the single hardest unsolved problem in city drainage**, and it comes straight out of L2P31's architecture: a town built one set of pipes to carry both rain and sewage, because it was cheap, and now the two cannot be separated when it matters. The modern answer is to stop the rain reaching the sewer at all -- ponds, porous paving, green roofs. **It is cheaper to not collect the water than to treat it.**",
            options: [
                { id: 'retry', label: "x45 against x4 — the storm loses.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the two factors are not remotely matched:**\n\n| | **before the storm** | **during it** | **factor** |\n| --- | --- | --- | --- |\n| Oxygen demand of the discharge | 20 mg/L | **300 mg/L** | **x15** |\n| Volume of discharge | 3,000 m³/day | **9,000 m³/day** | **x3** |\n| The bill, those two together | -- | -- | **x45** |\n| Size of the river | -- | -- | typically **x3 to x5** |\n\n**Forty-five against four.** The storm loses by a factor of about ten, and the town's argument is the right idea applied to the wrong magnitude.\n\nThere is also a third term in the town's disfavour. **The first rain of a storm washes the streets** -- oil, grit, animal waste, everything lying on the roads since the last downpour -- so the opening flush is often dirtier than ordinary sewage rather than cleaner.\n\nAnd the cause is architectural, which is why it is so hard to fix. A town laid **one** set of pipes to carry rain and sewage together, because one set is cheaper than two, and a century later the two cannot be told apart at the moment it matters most. The modern answer does not involve the treatment works at all: **keep the rain out of the sewer in the first place**, with ponds, porous paving and green roofs. It is cheaper to not collect water than to treat it.\n\nSo the shape of this lesson is a division where **both numbers move, and they do not move together.** The demand is set by what the city does; the oxygen is set by the weather. The city controls the top of the fraction and the sky controls the bottom, and the worst days are when both go the wrong way at once.",
            options: [
                { id: 'disc', label: "Food, not dirt!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that what is wrong with used water is not the dirt in it, and that the damage is a division.**\n\n- Everything that goes down a drain is **organic matter** -- carbon-based, and food for a bacterium. **Sewage does not poison a river, it feeds it**, and the feeding is the damage\n- Because eating costs **oxygen**. A litre of cool river water holds about **9 mg**; eating a litre of raw sewage takes about **300**. That second figure is the **oxygen demand**, in full the **biochemical oxygen demand**, since the demand is made by living things\n- **litres of river stripped = oxygen demand of the discharge / oxygen the river holds**, and the units cancel to a plain number. **300 / 9 = 33 litres of river per litre of sewage**\n- Treated to **20 mg/L** it is **2.2**. So L2P31's town of 20,000 needs **1.16 m³ per second** of river raw and **0.08** treated -- **the difference between needing a river and needing a brook**\n- **Which is what a sewage works is actually for.** Not to make water look clear and not to kill germs -- Big Idea 36 does germs, for water going the other way. **It eats the food first, in a tank, with air blown through it**, so the oxygen comes from a blower instead of from a trout's water\n- Big Idea 18 counted what a river **has**; this counts what a city is about to **spend**. And the trout needs 5 mg/L to live, so the real budget is not 9 milligrams but **4** -- the fish have already claimed the rest\n- **Temperature moves it twice, both the wrong way.** Warm water holds less (11.3 mg/L at 10 °C, **7.6** at 30), and warm bacteria eat faster, so the damage is both bigger and **concentrated into a shorter stretch** of river. That is why a fish kill is an August event just below an outfall\n- Which is why **a power station returning warm cooling water has discharged no food at all and still damaged the river** -- it lowered the bottom of the fraction\n- **The most damaging thing you can put in a river is something harmless that bacteria enjoy.** A litre of milk at 100,000 mg/L needs **11,000 litres** of stream, so a 2,000 litre spill needs **22 million** -- more than two days of a small stream. Milk, juice, beer and silage liquid are all food, and all catastrophic\n- **A storm does not cancel itself out.** Untreated discharge is **x15** the demand and **x3** the volume, so **x45** the bill, against a river that grows **x3 to x5** -- and the first rain washes the streets, so it arrives dirtier than sewage. The fix is not at the works: **keep the rain out of the sewer**\n- **Still standing:** this assumes the oxygen is simply **there to be used**, and that the whole bill is paid in the river. Neither is true. The bill starts being paid in the **sewer**, hours before the works, which is where L3C31 begins. And the air is putting oxygen back the whole time, which is the only reason any river below a city survives -- this lesson has no term for it at all.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Chemistry Complete -- How Do Cities Move Water and Waste?**\n\nC31 was about making water clean. This one asks what *clean* has to mean for water a city is giving back, and the answer is nothing to do with how it looks.\n\n**Summary Table:**\n| | C31 said | L2C31 says |\n| --- | --- | --- |\n| What is wrong with used water | it is **dirty** | it is **full of food** |\n| Why that is worse | -- | bacteria eat it, and eating costs **oxygen** |\n| The two numbers | -- | river **9 mg/L**, raw sewage **300 mg/L** |\n| The rule | -- | **demand / oxygen held** = litres stripped |\n| Raw sewage | -- | **33 litres of river** per litre |\n| Treated effluent | -- | **2.2 litres** |\n| What a works is for | killing germs | **eating the food before the river has to** |\n| A town of 20,000 | -- | **1.16 m³/s** raw, **0.08** treated |\n| In August | -- | less oxygen **and** faster eating |\n| A milk spill | -- | **11,000 litres of stream per litre** |\n\n**What ties this to the physics:** L2P31 found that a tower's two jobs are spent together, so the highest tap fails while the tank is still mostly full. Here the two numbers in a division are moved by different things -- the city sets the demand and the weather sets the oxygen -- so the worst day is the one where both move at once. **Both lessons are about a quantity that looks like one number and behaves like two.**\n\n**What comes next:** nothing here says anything about getting ill. The river's trout is in trouble, but a person drinking the water is a different question, and B31 said the answer is germs. L2B31 asks the question B31 left out, and the same question L3C29 admitted it could not answer: **how many germs does it actually take?**\n\n**The one line to remember:** used water is not dangerous because it is dirty, it is dangerous because it is food -- a litre of raw sewage asks for thirty-three litres of river's worth of oxygen, so a sewage works is a place where bacteria are made to eat the meal early, in a tank, breathing from a blower instead of from the water a fish is living in.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
