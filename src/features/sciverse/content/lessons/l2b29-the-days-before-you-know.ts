import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 29, biology. The synthesis lesson.
 *
 * B29 gave antibodies, immune memory and herd immunity -- and Big Idea 11 owns all
 * three at Level 2 and Level 3, so this lesson deliberately goes elsewhere: to the
 * CLOCK of an infection, which nothing in the corpus touches.
 *
 *   R with perfect isolation = R0 x share of the spread that happens before symptoms
 *
 * So isolation on symptoms works only while that share is below 1/R0. SARS in 2003 had
 * R0 about 3 and a pre-symptomatic share near 5%: 3.0 x 0.05 = 0.15, and isolation
 * stopped it dead. COVID in 2020 had the same R0 of about 3 and a share near 44%:
 * 3.0 x 0.44 = 1.32, above 1, and no amount of isolating the sick could stop it. Same
 * reproduction number, opposite outcome, and the only difference is WHEN.
 *
 * The biology that explains the difference is anatomical: where in the airway the virus
 * multiplies best. SARS built up deep in the lungs, so a person felt ill before they
 * were very infectious. Its successor multiplies freely in the nose and throat, so
 * shedding peaks while a person still feels fine. The clock is set by the tissue.
 *
 * And 1/R0 is the number Level 1 already counted. B29's herd-immunity threshold was
 * 1 - 1/R0: how many must be immune. This is the same 1/R0 read the other way: how
 * much of the spreading may be invisible.
 *
 * Frame of reference stated: the share is of TRANSMISSIONS, not of days, and it is
 * measured by contact tracing; 'perfect isolation' means the moment symptoms begin.
 *
 * Still standing: it assumes isolation is instant and complete, which no real system
 * achieves; it uses one share for a whole population when children and adults differ;
 * and the share is measured rather than worked out -- where it comes from is a question
 * about how infectiousness rises and falls across the days, which this does not model.
 */
export function getL2B29Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P29 measured how much of somebody else's air you breathe. L2C29 counted the soap. Both assumed you know **who** to be careful around -- and that is the assumption this lesson removes.\n\nB29's defences all arrive after you know. You stay home when you feel ill; a contact is traced once a case is found. So here is the question nobody asked: **when does a person start passing it on, compared with when they find out?**\n\nThree different clocks run in one infection, and they do not start together:\n\n| | |\n| --- | --- |\n| **Incubation period** | from catching it to **feeling ill** |\n| **Infectious period** | the stretch when you can **pass it on** |\n| **Isolation** | from **feeling ill** to staying away from people |\n\nThe germ does not know about the second clock. A virus multiplies on its own schedule, and **feeling ill is not the virus arriving -- it is your body reacting**, which takes time and sometimes never happens at all.\n\nSo the two can overlap in any order. If the infectious period starts **after** symptoms, isolating the sick catches everything. If it starts **before**, some of the spreading is already done by the time anyone could act.\n\nThe quantity we need is that share. **Pre-symptomatic spread** is the share of all the passing-on that happens before the person feels ill. It is measured by **contact tracing**: find out who infected whom, then ask what each spreader felt like on the day they did it.\n\nYour dials are **Spread Before Symptoms**, as a percentage, and **R Nought: Cases From One Case** -- P29's number, written **R0** and said *R-nought*, for how many people one ill person passes it to when nobody is doing anything about it. The picture draws it: one ill figure, an arrow, and the people that one case infects. **Above 1 it grows, below 1 it dies out**, and that is the whole significance of it.\n\nSo: if **44%** of the spreading happens before symptoms, and perfect isolation removes everything after, what is the most isolation can do?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'left', label: "It removes 56% at best, so 44% of the spreading gets through however fast people isolate.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'all', label: "It stops the outbreak — isolating every sick person breaks every chain.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "It breaks every chain that runs **through a person who feels ill**. The trouble is the chains that have already left.\n\nFollow one person. They catch it on Monday. By Wednesday there is enough virus in their nose and throat to pass on, and they feel completely well -- they go to school, sit on a bus, share a room. On Friday they get a sore throat and a temperature, and go home.\n\n**Wednesday and Thursday already happened.** Isolation on Friday is not late because anybody was slow. It is late because **Friday is when the information arrived**, and the virus was not waiting for it.\n\nThis is why *stay home if you feel ill* is good advice that can still be nowhere near enough. It is not about obedience, or speed. It is about a **gap between two clocks** that no amount of effort closes:\n\n- the clock the **virus** keeps -- how fast it multiplies, and where\n- the clock **your body** keeps -- how long until the reaction is big enough to notice\n\nAnd whether a disease can be stopped by isolating the sick is settled almost entirely by which of those two clocks goes off first.",
            options: [
                { id: 'cont', label: "So how do I work out whether isolation is enough?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "Isolation on symptoms removes the spreading that would have happened **after** symptoms, and nothing else. So what survives is exactly the pre-symptomatic share:\n\n**R with perfect isolation = R0 x share of the spread that happens before symptoms**\n\nTwo things to pin down before trusting it. **R0** -- say it *R-nought* -- is P29's number: how many people one case passes it to when nobody is doing anything about it. And the share is a share of **transmissions, not of days**: a person can be infectious for six days and do three-quarters of their spreading on one of them.\n\nThe **condition** is that isolation is instant and complete -- the moment symptoms start, the person meets nobody. Nothing real is that good, so this gives isolation **its best possible score**. If the answer is still above 1, no improvement to the isolating can rescue it.\n\nAnd 1 is the line, exactly as it was in P29. So rearrange:\n\n**isolation can hold the line only while the share is below 1 / R0**\n\nFor R0 = 3, that is **1/3, or 33%**. Below that, isolating the sick is enough on its own. Above it, nothing you do to the isolating will do. And exactly **on** it the outbreak neither grows nor fades -- it **holds steady**, passing itself to one new person for every case, for as long as there are people left to reach.\n\n**You have met 1/R0 before.** B29 counted the herd-immunity threshold as 1 - 1/R0 -- how many must be immune to leave the germ nowhere to go, which is 67% for R0 = 3. This is **the same 1/R0, read the other way**: there, how much of the population may stay catchable; here, how much of the spreading may stay invisible. One fraction, two questions.",
            options: [
                { id: 'work', label: "What did that mean for real outbreaks?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "Two outbreaks, seventeen years apart, with **almost the same R0** -- and opposite endings.\n\n**SARS, 2003.** R0 about **3**. Contact tracing found that only about **5%** of spreading happened before symptoms.\n\n**3.0 x 0.05 = 0.15**\n\nFar below 1. Isolating people who felt ill, and tracing their contacts, stopped it: about 8,000 cases worldwide and then nothing. **SARS was eradicated by timing.**\n\n**COVID, 2020.** R0 about **3** again. Tracing found about **44%** of spreading happened before symptoms.\n\n**3.0 x 0.44 = 1.32**\n\nAbove 1. Every case still makes more than one, with isolation working perfectly. The outbreak grows, and **the thing to do about it is not to isolate harder** -- 1.32 cannot be improved by improving the isolating, because 1.32 *is* the improved figure. It is what remains when isolation already did everything it can do.\n\n| | **R0** | **share before symptoms** | **R with isolation** | |\n| --- | --- | --- | --- | --- |\n| **SARS 2003** | 3.0 | 5% | **0.15** | dies out |\n| **Influenza** | 1.3 | 25% | **0.33** | dies out |\n| **COVID 2020** | 3.0 | 44% | **1.32** | keeps growing |\n| **Measles** | 15 | 50% | **7.5** | hopeless |\n\n**Same R0, opposite outcome.** That is the finding, and it says something uncomfortable: R0 on its own does not tell you whether an outbreak can be contained. Influenza has the **lowest** R0 in the table and is harder to contain than SARS, because a quarter of its spreading is invisible against SARS's twentieth.\n\nSo the countermeasures split in two. **Things that need you to know** -- isolating the sick, tracing contacts, testing symptoms -- are all multiplied by that share. **Things that do not** -- L2P29's open window, L2C29's lather -- work on the invisible spreading too.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A new germ has **R0 = 2.0**, and tracing finds **35%** of its spreading happens before symptoms.\n\nA public health team is deciding what to spend on. Can isolating people on symptoms hold this outbreak down on its own?",
            options: [
                { id: 'yes', label: "Yes, just: 2.0 × 0.35 = 0.70, and the threshold is 1/2.0 = 50%, so 35% is under it.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'no', label: "No — 35% of the spreading gets through, and anything getting through means it grows.", nextNodeId: 'math_wrong' },
                { id: 'half', label: "No: 35% is above a third, and a third is always the threshold.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "Do the multiplication, then compare with 1.\n\n**2.0 x 0.35 = 0.70**, and 0.70 is below 1. Each case passes it to 0.7 people on average, so each round of spreading is smaller than the last and it fades out. **Invisible spreading is not the same as unstoppable spreading** -- there just has to be little enough of it.\n\nAnd the threshold is not a fixed third. It is **1/R0**, so it moves with the germ:\n\n| **R0** | **threshold 1/R0** |\n| --- | --- |\n| 1.3 | **77%** |\n| 2.0 | **50%** |\n| 3.0 | **33%** |\n| 15 | **6.7%** |\n\nA germ that spreads feebly can afford a great deal of hidden spreading: at R0 = 1.3 you could miss three-quarters of it and still win. A germ as infectious as measles can afford almost none.\n\n**Which is why the two numbers have to be read together.** R0 = 2.0 with 35% hidden is containable. R0 = 2.0 with 60% hidden is not. R0 = 15 with 5% hidden is not either, and that is a germ where almost everything is visible. Neither dial decides on its own.",
            options: [
                { id: 'retry', label: "Multiply, then compare with 1 — and the threshold moves with R0.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is one case's spreading, drawn as a block and split by the upright line that marks the day symptoms begin. The pale part to the left happens before anybody knows. The dark part to the right is drawn **struck** through, because that is the part isolation removes: once symptoms start, the person is **isolated** and meets nobody. Underneath, whatever survives is laid against a second line marking **1 case**.\n\nThings worth doing:\n\n- Put **Spread Before Symptoms** at 5% and **R Nought** at 3.0 -- the SARS setting. Almost all the height sits to the right of the line, where isolation reaches it, and the bar reads **0.15**\n- Now move the share to 44%, leaving R0 alone. Nothing about the germ's infectiousness changed, and the bar crosses **1**. That is 2003 becoming 2020 with one dial\n- Find the crossing point for each R0. At 3.0 it is **33%**; at 2.0 it is **50%**; at 1.3 it is **77%**. Every one of them is **1/R0**\n- Set R0 to 15 -- measles -- and try to get under 1 using the share alone. You need under **6.7%**, and no real germ with measles' infectiousness is that polite\n- And look at what the dial cannot reach: with the share at **0%**, the bar is 0 whatever R0 says. **A germ that only spreads once you feel ill can always be stopped by isolation**, however infectious it is",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "SARS and the virus that caused COVID are **close relatives** -- same family, similar size, similar shape, and they use the same doorway protein to get into a cell.\n\nYet one did 5% of its spreading before symptoms and the other 44%.\n\nWhat kind of difference between two such similar viruses could move that share so far?",
            options: [
                { id: 'where', label: "Where in the airway each one multiplies best — the nose and throat are shed from early, the deep lung makes you ill first.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'strength', label: "One is simply a stronger virus, so it spreads earlier and faster at every stage.", nextNodeId: 'checkpoint_wrong' },
                { id: 'immune', label: "People had some immunity to SARS already, so they noticed it sooner.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "Nobody had immunity to either -- both were brand new to humans. And *stronger* is not a property a virus has; it is a bundle of separate abilities, and the one that matters here is **where in the body it grows.**\n\n**SARS multiplied best deep in the lungs**, in the small airways and air sacs. Two things follow from that one fact:\n\n- To get out, virus has to come all the way up the airway -- so there is little of it in the nose or throat early on\n- Damage to the air sacs makes a person **properly ill**, fast, with a high temperature and trouble breathing\n\nSo the illness arrived **before** the shedding was at its worst. You could spot a case, and when you did, most of its spreading was still ahead of it. That is the 5%.\n\n**Its relative multiplies freely in the nose and throat.** The virus is in the **upper airway** from the start, exactly where talking, breathing and coughing can send it out -- and the nose and throat are far less sensitive than the air sacs, so a nose full of virus can feel like nothing at all, or like the beginning of a cold.\n\nSo shedding peaks **around** the day symptoms begin instead of days after it. That is the 44%.\n\n**The tissue sets the clock.** Not the virus's strength, not people's attention -- which part of the airway the virus is good at. Two viruses can be near-identical in the laboratory and belong to different centuries of public health because of it.",
            options: [
                { id: 'retry', label: "Where it multiplies decides when it is shed.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Exactly, and it is the most useful fact in the lesson, because it is a property of a tissue rather than of people's behaviour.**\n\n| | **SARS, 2003** | **its 2020 relative** |\n| --- | --- | --- |\n| Multiplies best in | the **deep lung** -- small airways and air sacs | the **nose and throat** |\n| Getting out | a long way up the airway | straight out, where you breathe and talk |\n| How it feels early | air-sac damage: **properly ill, fast** | like nothing, or the start of a cold |\n| So shedding peaks | **days after** symptoms | **around** the day symptoms start |\n| Share before symptoms | **5%** | **44%** |\n| Isolation on symptoms | **worked**, and eradicated it | **could not**, however well done |\n\n**The nose is a worse alarm than the lung, and a better launchpad.** A virus that is good at the upper airway gets both of those for free, and both of them work against us.\n\nSo the honest summary of 2003 is not that the response was better. It was that **SARS announced itself first and spread second**, and we were lucky enough to meet a virus with its clocks in that order. Seventeen years later we met one with the order reversed, and every measure that depends on knowing arrived too late by construction.",
            options: [
                { id: 'disc', label: "The tissue sets the clock!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that R0 does not tell you whether an outbreak can be contained, and that the missing number is a clock.**\n\n- Three clocks run in one infection and they do not start together: the **incubation period** to feeling ill, the **infectious period** when you can pass it on, and the isolation that only begins once you know\n- **Feeling ill is not the virus arriving -- it is your body reacting**, so the two can happen in either order\n- **Pre-symptomatic spread** is the share of all the passing-on that happens before symptoms, measured by **contact tracing** -- and it is a share of **transmissions, not of days**\n- Isolation removes what happens after symptoms and nothing else, so **R with perfect isolation = R0 x the pre-symptomatic share**. The condition is that isolation is instant and complete, which gives it **its best possible score**\n- So isolation holds only while the share is under **1 / R0**: **33%** at R0 = 3, **50%** at 2.0, **77%** at 1.3, **6.7%** for measles. **The threshold moves with the germ**\n- And **1/R0 is B29's own number**. The herd-immunity threshold was 1 - 1/R0, how many must be immune; this is the same fraction read the other way, how much of the spreading may be invisible\n- **SARS 2003: 3.0 x 5% = 0.15**, and isolation eradicated it after about 8,000 cases. **COVID 2020: 3.0 x 44% = 1.32**, and it could not be done. **Same R0, opposite outcome**\n- Which means 1.32 is not a failure of effort. **It is what is left when isolation has already worked perfectly**, so isolating harder cannot move it\n- Influenza has the **lowest** R0 in the table and is harder to contain than SARS: 25% hidden against 5%. **Neither number decides alone**\n- The two relatives differ by **where in the airway they multiply**. SARS grew in the **deep lung** -- far from the exit, close to the air sacs that make you properly ill, so it announced itself first and spread second. Its relative grows in the **nose and throat**: right at the exit, in tissue that feels like a mild cold. **The nose is a worse alarm and a better launchpad**\n- So the countermeasures split in two. **Everything that needs you to know** -- isolating, tracing, testing symptoms -- is multiplied by that share. **Everything that does not** -- an open window, a lather -- works on the invisible spreading too\n- **Still standing:** isolation is assumed instant and complete. One share stands for a whole population when children and adults differ. And the share is **measured, not worked out** -- where it comes from is a question about how infectiousness rises and falls across the days of an infection, and that is not modelled here at all.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 29, Level 2", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- How Do Diseases Spread and Stop?**\n\nP29 counted contacts, C29 reached for disinfectant, B29 called on the immune system. Level 2 gave each of the three an instrument, and each instrument found the same kind of surprise: **the lever people reach for is not the one that moves.**\n\n**Summary Table:**\n| | Level 1 said | Level 2 measures | And finds |\n| --- | --- | --- | --- |\n| **Physics** | a **contact** is a line | **(room CO2 - 420) / 40,000** | a contact is a **dose**; 2,000 ppm is **4%** rebreathed, 800 ppm is **1%** -- and **distance cannot fix stale air** |\n| **Chemistry** | strength and time **destroy** the germ | **31,416 nm2 / 0.5 nm2 = 63,000** per virus | a drop holds **160 million times** more soap than the job needs, so the lever is **reach**, not strength |\n| **Biology** | immunity leaves it nowhere to go | **R0 x share before symptoms** | **SARS 0.15, COVID 1.32** at the same R0 -- so **R0 alone cannot say whether it can be contained** |\n\n**What ties all three together:** each lesson measured something invisible and found the visible precaution was the wrong one. **Ventilation** is the quantity no sense reports, so people judge a room by how far apart the chairs are. **Coverage** is what decides a hand wash, so people add soap. And **when** a person becomes infectious is unknowable from the outside, so every defence that waits for symptoms is already multiplied by a number nobody can see.\n\nAnd the three sit in a row rather than side by side. The air sets how much germ arrives; the lather decides whether what lands on a hand survives; and the clock decides whether anybody knew to try. **The last one can make the first two the only things that work** -- which is exactly what happened in 2020, and why the advice that year was a window and a sink rather than a quarantine.\n\n**The one line to remember:** a disease is stopped by whichever defence does not need to know who is ill -- because the share of spreading that happens before anybody feels a thing is set by which part of the airway the virus happens to be good at, and at R0 = 3 that share only has to pass one third for every measure that waits for symptoms to be beaten before it starts.\n\n**Big Idea 29 is complete at Level 2.**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
