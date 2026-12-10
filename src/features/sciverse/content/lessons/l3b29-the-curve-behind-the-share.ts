import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 29, biology. The synthesis lesson.
 * Mechanism + Limit.
 *
 * L2B29 ended by admitting the pre-symptomatic share was MEASURED, not worked out, and
 * named the question: where it comes from is about how infectiousness rises and falls
 * across the days of an infection. This answers that with the viral load curve, which a
 * swab measures and which is on the syllabus as a population growing inside a host.
 *
 * Big Idea 11 owns immunity, so the immune response appears here only as the thing that
 * ENDS the curve and causes the symptoms -- not as a topic. L3B11 is cited for the rest.
 *
 * The mechanism is that two different biological clocks are read off one curve:
 *   - viral load rises because virus replicates in the epithelium it is good at, which
 *     for an upper-airway virus is the nose and throat -- close to the exit
 *   - symptoms appear when the immune response is big enough to feel, which needs enough
 *     infected cells to raise cytokines and a fever
 * Transmission needs the load above a threshold, around 10^5 copies per mL, below which
 * swabs almost never grow live virus. So the pre-symptomatic share is an AREA: the part
 * of the above-threshold curve lying to the left of the symptom line.
 *
 * The limit is sharp. At R0 = 3 isolation needs the share under 1/3, and the model
 * crosses 33% when the peak sits about a quarter of a day AFTER symptoms begin. A peak
 * 0.7 days before onset gives 45%, matching the measured 44% for COVID. So roughly a
 * quarter of a day in the relative timing of two unrelated processes decides whether a
 * disease can be contained by isolating the sick.
 *
 * And the reversal: symptoms are not the disease warning you, they are the immune
 * response arriving -- the same arrival that ends the shedding. So a virus that provokes
 * less early inflammation buys infectious days before anyone knows, and being mild early
 * is exactly what makes it impossible to contain. The pleasant disease is the dangerous one.
 *
 * Frame of reference stated: load is copies per mL on a nose and throat swab, days are
 * counted from infection, and the symptom line is the day a person first feels ill.
 *
 * Still standing: one tent-shaped curve stands for every patient when real loads vary a
 * hundredfold between people; the threshold is a soft band treated as a line; and
 * infectiousness is taken as proportional to how far above it the load sits, which is a
 * convenience rather than a measurement.
 */
export function getL3B29Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2B29 multiplied R0 by the share of spreading that happens before symptoms, and said in its last line that **the share was measured, not worked out**. It came from contact tracing, and the lesson had no way to say where it came from.\n\nSo here is the thing that produces it, and it is something a nurse can measure with a swab.\n\n**Viral load** is how much virus is in a sample -- counted as **copies per millilitre** of the fluid taken off a swab of the nose and throat. Swab somebody every day from the moment they catch something, and the number traces out a curve with a very particular shape.\n\n**Why it rises.** A virus is not a thing that grows; it is a thing that **copies**. It enters a cell of the **epithelium** -- the sheet of cells lining your airway -- uses that cell's machinery to make hundreds more of itself, and those go on to neighbouring cells. So the number of infected cells multiplies, and so does the load. Early on it climbs by roughly a **tenfold every day**.\n\n**Why it stops.** Because the immune response arrives. Infected cells release signalling molecules called **cytokines**; those recruit the cells that kill infected cells, and in time the **antibodies** L3B11 described. The load peaks and comes down.\n\n**And why you feel ill.** Not because of the virus directly. **Cytokines are what cause fever, aches and tiredness** -- the immune response is the thing you are feeling. Which means something important: the day you feel ill is set by **when the immune response gets big enough to notice**, and that is a different clock from the one setting the load.\n\nYour dials are **Peak Day, Against Symptoms** -- where the load's peak sits relative to the day you first feel ill -- and **R Nought: Cases From One Case**, which is how many people one ill person passes it to when nobody is doing anything about it. **Above 1 an outbreak grows and below 1 it dies out**, so 1 is the only number that matters about it.\n\nBefore you move them: if feeling ill is the immune response arriving, what else is that same arrival doing?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'ending', label: "Bringing the viral load down — so the thing that tells you you are ill is the same thing that stops you being infectious.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'rising', label: "Nothing else — the symptoms are a side effect, and the load carries on rising on its own schedule.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "The load cannot carry on rising on its own schedule, because **the thing that brings it down is the thing you are feeling.**\n\nFollow the chain. Infected epithelial cells release **cytokines**. Cytokines do two things at once, and they are not separable:\n\n- they recruit killer cells to the infected tissue, and set off the response that will eventually make **antibodies** -- so the virus starts losing cells faster than it gains them, and the load turns over\n- they act on the **hypothalamus** in your brain to raise your temperature, and on your muscles and nerves to produce the aches -- so you feel ill\n\n**One signal, two consequences.** The fever and the falling load are two faces of the same arrival.\n\nThat is why the curve is a **tent** rather than a staircase: it rises while the virus is winning the race against an immune response that has not started yet, and falls once the response is under way.\n\n**And it is why symptoms are such a poor alarm.** An alarm should go off when the danger starts. This one goes off when the **defence** starts, which is a different moment entirely -- and in some diseases a much later one. The virus had to build up enough infected tissue to be noticed before you were told anything at all.\n\nSo the honest description of a symptom is not *the disease announcing itself*. It is **your body announcing that it has finally noticed**, and the gap between those two moments is the whole of this lesson.",
            options: [
                { id: 'cont', label: "So how does the curve give the share?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "One more piece of biology, and then the share falls out of the picture.\n\n**Not every swab that finds virus finds infectious virus.** A laboratory can detect a handful of copies, but to pass something on you need enough live virus in a droplet to start an infection in somebody else. When laboratories try to **culture** live virus from swabs -- grow it in cells -- they almost never succeed below about **10^5 copies per millilitre**.\n\nSo there is a **transmission threshold**. Below it, a person tests positive and passes it to almost nobody. Above it, they can. And the further above, the more likely each contact is to catch it.\n\nThat turns the curve into a shape you can read:\n\n- the **tent** of viral load, rising about a tenfold a day and falling more slowly\n- a horizontal **threshold line** at 10^5 copies per mL\n- a vertical **symptom line** on the day the person first feels ill\n\n**The infectious part of the infection is the piece of tent above the threshold line.** And the pre-symptomatic share is simply how much of that piece lies to the **left** of the symptom line.\n\nIt is an **area**, which is why no single number in L2B29 could produce it. An area needs a shape, and the shape needs two clocks: one for the load and one for the symptoms.\n\n**The condition**: this treats infectiousness as proportional to how far above the threshold the load sits, which is a convenience rather than a measurement, and it treats a soft band as a line.\n\nNow the measured shape for the virus behind COVID. The load crosses the threshold about **2 days** before symptoms, peaks about **0.7 days before** them, and takes about **5 days** after the peak to fall back below. Read the two areas off that and the share before the symptom line is about **45%**.\n\n**Contact tracing measured 44%.** The curve produced L2B29's borrowed number from the biology of one infected airway.",
            options: [
                { id: 'work', label: "What happens if the peak moves?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Everything.** Slide the peak across the symptom line and the share swings from almost all to almost none.\n\n| **peak sits** | **pre-symptomatic share** |\n| --- | --- |\n| 2 days **before** symptoms | **72%** |\n| 1 day before | **52%** |\n| **0.7 days before** | **45%** -- the measured COVID figure |\n| the same day | **26%** |\n| 1 day **after** | **5%** |\n| 2 days after | **under 1%** |\n\nNow put L2B29's threshold on top of it. Isolation holds only while the share is under **1/R0**, which at R0 of 3 is **33%**. Under that and the outbreak **dies out**; exactly on it, each case makes one new case and it **holds steady**; above it, the **cases** keep multiplying.\n\nRead up the table for where 33% sits. It is between *the same day* at 26% and *0.7 days before* at 45% -- and solving for it exactly gives a peak about **a quarter of a day before** symptoms begin.\n\n**So at an R0 of 3, a disease is containable by isolation only if its load peaks later than about six hours before people start feeling ill -- and cannot be contained if it peaks any earlier than that.** Six hours, in the relative timing of two processes that have nothing to do with each other: how fast a virus copies itself in the lining of a nose, and how long an immune response takes to become noticeable.\n\n**And now the two outbreaks L2B29 compared make sense as biology rather than as luck.**\n\n**And the anatomy of the two tissues explains the difference, which is the part worth keeping.** A virus gets into a cell by **binding** to a **receptor** on its outer **membrane**, and the density of those receptors on the **surface of** a lining is not the same everywhere in an airway. Where receptors are dense, a virus starts copying immediately; where they are sparse, it has to work its way deeper first. Then the **structure** of the **tissue** decides how loudly the body complains.\n\n**SARS, 2003** multiplied best deep in the lungs. Reaching the small airways and the **alveoli** -- the air sacs -- takes days, so the load built slowly. And an alveolus is about the most delicate **structure** in the body: a wall **one cell thick** pressed against a **capillary**, so that oxygen can cross in a fraction of a second. Damage there is both dangerous and immediately detected, because that thin wall is patrolled by immune cells and sits against the bloodstream. **So the response was large and early.** Symptoms came first, with the peak load around day 10 of illness -- about **ten days past** the symptom line: share under 5%, and 3.0 x 0.05 gives **0.15**.\n\n**Its 2020 relative** multiplies freely in the **nasal epithelium** and throat, where the **receptors** are dense. It starts where it lands, so the load climbs immediately -- and the nose is built to put up with things. Its lining is several cells thick, covered in **mucus**, and it meets dust, pollen and cold air all day, so it is not an **organ** that raises an alarm easily. **The upper airway tolerates a great deal of virus before the response is big enough to feel.** The peak arrived about **0.7 days before** symptoms: share 45%, and 3.0 x 0.45 gives **1.35**.\n\nSame family, same doorway protein, same R0. **The tissue it prefers moved the peak across the symptom line, and that one crossing decided whether the world could isolate its way out.**",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A new virus has **R0 of 1.5**, and its load peaks about **one day before** symptoms, giving a pre-symptomatic share of **52%**.\n\nCan isolating people when symptoms start hold it down?",
            options: [
                { id: 'yes', label: "Yes: 1.5 × 0.52 = 0.78, and the threshold is 1/1.5 = 67%, so 52% is comfortably under it.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'no', label: "No — over half the spreading is invisible, so isolation cannot catch enough of it.", nextNodeId: 'math_wrong' },
                { id: 'thirty', label: "No: 52% is well above 33%, which is the threshold.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**1.5 x 0.52 gives 0.78**, which is under 1, so each case makes fewer than one and it fades out. And the threshold is **1/R0**, which for 1.5 is **67%**, not 33% -- 33% was the figure for an R0 of 3.\n\nThat is worth dwelling on, because it means the curve alone never answers the question.\n\n| **R0** | **threshold 1/R0** | **what peak timing it allows** |\n| --- | --- | --- |\n| 1.3 | **77%** | a peak up to about **2 days before** symptoms |\n| 1.5 | **67%** | up to about **1.7 days before** |\n| 3.0 | **33%** | only about **0.25 days before** |\n| 15 | **6.7%** | about **0.9 days after** -- and measles never obliges |\n\n**A feebly transmitting virus can afford to peak well before symptoms.** A highly transmitting one cannot afford to peak before them at all. So the same curve shape is fine on one virus and fatal on another, and **the biology and the arithmetic have to be read together** -- which is exactly what L2B29 said when it found influenza harder to contain than SARS despite a much lower R0.\n\nThere is a second thing hiding in that table. Look at how little the allowed window moves between an R0 of 3 and an R0 of 15: from a quarter of a day before symptoms to about a day after them. **Past an R0 of about 3 the answer is essentially fixed** -- the peak must come after symptoms, full stop. Making a virus five times more transmissible barely changes what timing could save you, because 1/R0 has already collapsed towards zero.",
            options: [
                { id: 'retry', label: "The threshold is 1/R₀, and it moves a great deal.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is the **viral load** curve across the days of one infection, with the **threshold** drawn as a horizontal line and the day symptoms begin as a vertical one. The part of the tent above the threshold is shaded, and the shading changes colour at the symptom line: the pale part is what isolating **misses**, because nobody can act on it.\n\nThings worth doing:\n\n- Start with **Peak Day, Against Symptoms** at 0.7 days before -- the measured setting for the virus behind COVID. The pale area is just under half the shaded total, the bar reads **45%**, and the **cases** surviving perfect isolation come to 1.34\n- Slide the peak to **1 day after** symptoms. Almost all the shading goes dark: the share falls to **5%**, which is SARS. **Nothing about the virus's infectiousness changed** -- only when the immune response showed up\n- Watch what the dial is actually moving. The tent keeps its shape and slides sideways across the symptom line, because the two clocks are independent\n- Now set **R Nought** to 3.0 and hunt for the setting where the outbreak is exactly on the line. It is a **quarter of a day before** symptoms -- 0.3 on the dial -- and nothing in the picture looks special there\n- Take **R Nought** up to 6.0 and try to find a peak position that saves you. The window shrinks to about 0.4 days after symptoms, and few real viruses oblige\n- And drop R0 to 1.3, where the threshold is **77%**. Now almost any curve shape works, including a peak two days before symptoms. **The same biology, and a completely different verdict**",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A virus mutates so that it provokes **less early swelling and soreness** -- less **inflammation**, which is what the immune response does to a tissue it is defending -- in the nasal **epithelium**. Infected people now feel well for an extra day and a half before the aches and fever start.\n\nNothing else changes: it copies itself at the same rate, reaches the same peak load, and each contact is as likely to catch it as before.\n\nHas this made the virus milder or more dangerous?",
            options: [
                { id: 'worse', label: "More dangerous. The symptom line moved later while the peak stayed put, so more of the infectious area is now pre-symptomatic — and that is the factor isolation cannot touch.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'milder', label: "Milder — less inflammation means less illness, and a virus that makes people less ill does less harm.", nextNodeId: 'checkpoint_wrong' },
                { id: 'same', label: "Neither: it spreads at the same rate per contact, so R₀ is unchanged and nothing has moved.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "R0 **is** unchanged -- that is exactly what makes this case interesting. The virus is no better at spreading per contact. What moved is **which of its contacts anybody can prevent.**\n\nThe symptom line sits where the immune response becomes noticeable. Weaken the early **cytokine** signalling and that line slides **later**, while the load's peak stays where it always was:\n\n| | **before the mutation** | **after** |\n| --- | --- | --- |\n| Peak, against symptoms | 0.7 days **before** | **2.2 days before** |\n| Pre-symptomatic share | **45%** | about **76%** |\n| R0 | 3.0 | 3.0 |\n| R with perfect isolation | **1.35** | **2.28** |\n| How ill each person feels | ill | **less ill, for longer** |\n\n**Every individual has a better time and the population has a much worse one.** The virus became pleasanter and harder to stop in a single step, and it did it without becoming any better at infecting anybody.\n\nAnd this is the reversal the whole Big Idea has been building towards. **Symptoms are not the disease attacking you -- they are the defence arriving**, and the same arrival ends the shedding. So:\n\n- a virus that provokes a **big early response** makes you feel awful, and hands you an early warning while most of its spreading is still ahead of it\n- a virus that provokes a **small early response** lets you walk about feeling fine through the most infectious days of your life\n\n**Feeling ill early is a gift**, from the point of view of everybody who has not caught it yet. The unpleasant infection is the containable one, and **the mild one is the one that gets everywhere** -- which is why the common cold is still with us and SARS is not.",
            options: [
                { id: 'retry', label: "The symptom line moved and the peak did not.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and it is the third time this pattern has turned up in the curriculum, which makes it a pattern rather than a curiosity.**\n\nSymptoms are the **immune response**, not the virus. So the thing that warns you is the same thing that saves you, and a virus that delays the warning has delayed nothing about itself -- only about what you can do.\n\nThe apparent weakness turned out to be the mechanism:\n\n| | the apparent weakness | what it actually is |\n| --- | --- | --- |\n| **L3B21** | a tiny ATP store, minutes of reserve | what makes the **sensor sharp** |\n| **L3B22** | echoes of 0.0037%, almost nothing back | what lets the pulse **reach the bottom** |\n| **L3B27** | 74 contractions in 75 going nowhere | the **mixing**, the actual job |\n| **L3B29** | feeling dreadful early | the **early warning**, and the end of shedding |\n\nSo the honest answer to *how do diseases spread and stop* has a shape nobody expects. **A disease stops when its victims are inconvenienced early enough**, and spreads when they are not.\n\nAnd it explains the whole shelf of ordinary illnesses. A cold is mild, peaks before you notice, and every one of us gets several. **Mild and widespread is not a coincidence -- it is cause and effect**, and the direction runs from mild to widespread.\n\nWhich is also a statement about how viruses **evolve**. A virus is not trying to be pleasant; it is simply that any change which quietens the early response in the **tissue** it grows in leaves it more copies in more people. So among the viruses that circulate in our **species** year after year, the ones still here are disproportionately the ones that let us feel well for a day first. **The nasty ones are conspicuous, and that is how they were caught.**",
            options: [
                { id: 'disc', label: "The pleasant disease is the dangerous one!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out where L2B29's borrowed share comes from: it is an area under a curve a swab can measure.**\n\n- **Viral load** is copies per millilitre on a nose and throat swab. It rises because a virus **copies** itself -- into a cell of the airway **epithelium**, out again in hundreds, on to the neighbours -- roughly tenfold a day\n- It falls because the immune response arrives: infected cells release **cytokines**, which recruit the killing cells and, in time, the **antibodies** L3B11 described. So the curve is a **tent**, not a staircase\n- **And cytokines are also what make you feel ill** -- acting on the **hypothalamus** for fever, on muscle and nerve for the aches. **One signal, two consequences**: the fever and the falling load are two faces of one arrival\n- Which makes a symptom a poor alarm by construction. **It goes off when the defence starts, not when the danger does**\n- Not every positive swab is infectious. Laboratories almost never **culture** live virus below about **10^5 copies per mL**, so there is a **transmission threshold**: below it a person tests positive and infects almost nobody\n- So the infectious part of an infection is the **piece of tent above the threshold**, and the pre-symptomatic share is the part of it **left of the symptom line**. It is an **area** -- which is why no single number in L2B29 could produce it\n- For the virus behind COVID the load crosses the threshold about **2 days** before symptoms and peaks **0.7 days** before them: the areas give **45%**, against the **44%** contact tracing measured\n- **Slide the peak and the share swings from 72% to under 1%.** At an R0 of 3, L2B29's threshold of 33% is crossed when the peak sits about **a quarter of a day before** symptoms begin. **Six hours in the relative timing of two unrelated processes decides whether a disease can be isolated out of existence**\n- Which turns L2B29's coincidence into biology. **SARS** grew in the **deep lung**: days to build up, and **alveoli** are delicate and full of immune cells, so the response was early and large. Peak about ten days past the symptom line -- share under 5%, R of **0.15**. **Its relative** grows in the **nasal epithelium**, starting where it lands, in tissue that tolerates a lot of virus quietly. Peak 0.7 days before -- share 45%, R of **1.35**\n- **And the threshold moves far more than the curve does.** 77% at an R0 of 1.3, 33% at 3.0, 6.7% for measles -- so the same curve is harmless on one virus and fatal on another, and past about R0 = 3 the verdict is fixed: the peak must come after symptoms, full stop\n- **The reversal:** weaken a virus's early inflammation and the symptom line slides later while the peak does not move. 45% becomes 76%, isolation's best score goes from 1.35 to 2.28, **R0 does not change, and every patient has a better time**. The pleasant disease is the dangerous one, which is why colds are everywhere and SARS is gone\n- **Still standing:** one tent stands for every patient, when real loads differ a hundredfold between people and a few **superspreaders** do much of the work. The threshold is a soft band drawn as a line. Infectiousness is taken as proportional to how far above it the load sits, which is convenient rather than measured. And the curve says nothing about **why** one tissue tolerates virus quietly and another does not -- that is immunology, and it is the next thing to remove.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 29, Level 3", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- How Do Diseases Spread and Stop?**\n\nEach Level 2 lesson named one thing it could not do. Level 3 did those three things, and all three turned out to be about **what a measure cannot reach**.\n\n**Summary Table:**\n| | Level 2 confessed | Level 3 removes it | And finds |\n| --- | --- | --- | --- |\n| **Physics** | the air is **evenly mixed** | a breath is a widening **cone**, so its share falls as **1/d²** | the **crossover**: 40 cm in a sealed room, 93 cm ventilated, **never** outdoors -- so ventilating makes distance matter **more** |\n| **Chemistry** | how long the breaking takes is **not modelled** | **first order** in germs, **zero order** in soap, so **D of 7 s** | twenty seconds is **3 x 7**, works the same on filthy and clean hands, and **can never finish** |\n| **Biology** | the share is **measured, not worked out** | the **viral load** tent, a **threshold** at 10^5 copies/mL, and the share as an **area** | **45%** against the measured 44% -- and at an R0 of 3, **a quarter of a day** decides whether it can be contained |\n\n**What ties all three together:** every one found a factor the obvious improvement does not multiply. A fan cannot enter a jet. A duration cannot reach a germ under grease. And no speed of isolating can touch the spreading that happened before anybody knew. **Three measures, three untouched factors**, and in each case the answer is not to push harder on the thing you were already pushing.\n\nAnd the biology closes it by turning the Big Idea's title inside out. Level 1 asked how diseases spread and stop, and the answer looked like a list of defences. **It is a list of clocks.** The load's clock is set by which tissue a virus is good at; the symptom clock is set by how fast that tissue's immune response becomes noticeable; and the whole public health question is which of the two goes off first.\n\n**The one line to remember:** symptoms are not the disease attacking you but the defence arriving, and the same arrival that tells you you are ill is what ends your shedding -- so a virus that provokes less early inflammation delays the warning without delaying itself, buys the most infectious days of its life in a person who feels perfectly well, and becomes both pleasanter and unstoppable in one step.\n\n**Big Idea 29 is complete at Level 3.**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
