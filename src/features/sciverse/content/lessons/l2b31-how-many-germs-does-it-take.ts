import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 31, biology. The synthesis lesson.
 *
 * B31 said germs in water make people sick. It never said HOW MANY, and neither did
 * anything else in the curriculum -- L3C29 ends by admitting exactly this gap in its own
 * still-standing line: 'it is still silent on which germs matter: 1,400 norovirus
 * particles is an infectious dose and 1,400 of many others is nothing at all.' So this
 * lesson answers a confession made in a different Big Idea, which is where it earns its
 * place rather than inventing a question.
 *
 *   germs swallowed = germs per litre x litres drunk
 *
 * Whether that is dangerous depends entirely on which germ, because the infectious doses
 * span seven orders of magnitude: cholera 100 million, salmonella a million, norovirus
 * 1,400 (L3C29's own figure, kept deliberately), campylobacter 500, cryptosporidium 30,
 * shigella 10.
 *
 * The mechanism behind cholera's enormous number is an organ: the STOMACH, at about
 * pH 1.5. Almost nothing survives the journey, so the infectious dose is a survival rate
 * in disguise. Volunteers given bicarbonate needed about 10,000 times fewer organisms --
 * so the same water is dangerous to some people and not others, and the difference is in
 * the drinker rather than in the water.
 *
 * The decision: a supply is only as safe as its most infectious organism, so a standard
 * written around cholera would be useless against shigella. That is why the drinking
 * water limit is ZERO rather than a number (Big Idea 36 owns the testing that enforces
 * it, and is cited rather than retaught).
 *
 * Frame of reference stated: germs per litre is measured in the water as drunk at the
 * tap rather than as it left the works, litres drunk is per person per day, and the
 * infectious dose is the number that makes about half of the people who swallow it ill.
 *
 * Still standing: the infectious dose is measured in volunteer studies, varies between
 * strains and between people, and is treated here as a sharp line when it is really a
 * rising risk. And it assumes the germs are floating in the water at a steady
 * concentration -- the assumption L3B31 removes.
 */
export function getL2B31Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P31 moved the water into the town and L2C31 followed it out again. Both were about **volumes**. This one is about the thing B31 cared about and never put a number on.\n\nB31 said **germs in water make people sick**. True, and incomplete in a way that turns out to decide everything:\n\n**How many germs?**\n\nThat is not a pedantic question. L3C29 spent a whole lesson on washing hands and ended by admitting it could not answer it: *it is still silent on which germs matter -- 1,400 norovirus particles is an infectious dose and 1,400 of many others is nothing at all.* Nothing in the curriculum has answered it yet.\n\nThe counting is easy:\n\n**germs swallowed = germs per litre x litres drunk**\n\nA person drinks about **2 litres a day**, so water holding 1 germ per litre delivers 2 a day, and water holding a million per litre delivers two million.\n\nThe hard part is what counts as too many. **It is different for every organism, and the range is enormous.** The number that makes about half the people who swallow it ill is called the **infectious dose**:\n\n| **organism** | **infectious dose** |\n| --- | --- |\n| **cholera** | about **100,000,000** |\n| **salmonella** | about **1,000,000** |\n| **norovirus** | about **1,400** |\n| **campylobacter** | about **500** |\n| **cryptosporidium** | about **30** |\n| **shigella** | about **10** |\n\nYour dials are **Germs per Litre** and **Litres Drunk a Day**.\n\nRead the first and last rows together. **One of these needs a hundred million and one needs ten.** Why would two germs differ by ten million times?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'survive', label: "Because most of them must be dying before they arrive — so the big number is not how many are needed, it is how many are lost on the way.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'strength', label: "Because cholera must be a much weaker germ, so it takes far more of them to do the same damage.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Cholera is one of the most dangerous waterborne diseases there has ever been.** It is not weak. Untreated it can kill a healthy adult within a day. So the hundred million is not a measure of feebleness.\n\nIt is a measure of **what happens on the way in** -- and the thing in the way is an organ.\n\n**The stomach is an acid bath.** It runs at about **pH 1.5**, far more acidic than lemon juice, and digestion is only half of what it is for. It is the body's front door for everything swallowed, and very little that is alive gets through it.\n\nSo the infectious dose of a swallowed germ is mostly a **survival rate in disguise**:\n\n| | |\n| --- | --- |\n| Swallowed | **100,000,000** |\n| Destroyed in the stomach | almost all of them |\n| Reaching the intestine alive | **a few hundred** |\n| Needed to start an infection there | **a few hundred** |\n\n**The hundred million is the price of the journey, not the price of the illness.**\n\nAnd there is a clean test of that idea. Volunteers were given **bicarbonate** to neutralise their stomach acid before swallowing cholera, and the dose needed fell by about **ten thousand times** -- from 100,000,000 to around **10,000**.\n\n**Same germ, same water, same person.** Take away the acid and the number collapses.\n\nSo the organisms at the bottom of the table are not more vicious. **They are better at surviving the trip.** Shigella tolerates acid directly. **Cryptosporidium** does something cleverer: it travels inside a tough shell called an **oocyst**, which stomach acid cannot touch at all -- so almost every one that is swallowed arrives alive, and thirty of them is enough.",
            options: [
                { id: 'cont', label: "So which germ sets the safety limit?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Exactly -- and the thing in the way is an organ.** The **stomach** runs at about **pH 1.5**, far more acidic than lemon juice, and it is the body's front door for everything swallowed. Very little that is alive gets through it, so a swallowed germ's infectious dose is mostly a **survival rate in disguise**: of a hundred million cholera swallowed, a few hundred reach the intestine alive, and a few hundred is all it takes once they are there.\n\n**The clean test of that is the bicarbonate.** Volunteers given bicarbonate to neutralise their stomach acid before swallowing cholera needed about **ten thousand times fewer** organisms -- 100,000,000 became around **10,000**. Same germ, same water, same person.\n\nSo the organisms at the bottom of that table are not more vicious, they are **better at the trip**. Shigella tolerates acid directly, and **cryptosporidium** travels inside a tough shell called an **oocyst** which acid cannot touch at all -- so nearly every one swallowed arrives alive, and thirty is enough.\n\n**Which germ sets the safety limit, then? The one with the smallest number, always -- and that single fact decides how water standards are written.**\n\nThe frame of reference first. **Germs per litre** means in the water **as it is drunk**, at the tap, not as it left the treatment works. **Litres drunk** is per person per day. And the **infectious dose** is the number that makes about half of the people swallowing it ill -- so it is a number about a crowd, not a promise about one person.\n\nNow put a real concentration into the counting and watch what happens:\n\n| **germs per litre** | **swallowed in 2 litres** | **what that crosses** |\n| --- | --- | --- |\n| **0.01** | 0.02 | nothing |\n| **1** | **2** | nothing |\n| **100** | **200** | **cryptosporidium, shigella** |\n| **1,000** | **2,000** | those two, plus **campylobacter and norovirus** |\n| **1,000,000** | 2,000,000 | all but cholera |\n\nLook at the **1 germ per litre** row. Against cholera that water is safe by a factor of fifty million. Against shigella it is safe by a factor of five. **The same water. The same glass.**\n\nSo a safety standard written around the famous disease would be nearly useless. **A supply is only as safe as its most infectious organism**, and that organism is one almost nobody has heard of.\n\nWhich is why the drinking-water limit is not a small number. **It is zero.** B36 states it exactly -- zero *E. coli* in a 100 millilitre sample -- and it is only now that the reason is visible. You cannot set a safe concentration when the organisms you are guarding against differ by ten million times and you do not know which one is in the pipe. **The only number that is safe against all of them is none.**",
            options: [
                { id: 'work', label: "How does a city ever reach zero?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**By never letting the two pipe networks meet**, which is the real answer to this Big Idea and the one B31 was pointing at.\n\nL2P31 described a town with water coming in under pressure. L2C31 described the same town sending water out again. Those are **two separate networks**, and the entire public health of a city rests on the fact that they do not touch.\n\nNow look at why the arithmetic leaves so little room. Raw sewage contains something like **10,000,000 germs per litre**. The drinking supply must contain **none**. So the two pipes, often buried in the same trench a metre apart, carry concentrations that differ by **ten million times or more**.\n\n| | **drinking main** | **sewer** |\n| --- | --- | --- |\n| Germs per litre | **0** | about **10,000,000** |\n| Pressure | **high** -- 30 to 40 m of water | **none**, it runs part-full |\n\nAnd read that second row, because it is doing more work than it looks. **The drinking main is pressurised and the sewer is not.** That is not an accident of design, it is the safety mechanism: if a drinking main cracks, water sprays **out**. Nothing can get in while the pressure is up.\n\nWhich turns L2P31's pressure into something much more important than a shower.\n\n**It is the barrier.** And it means a pressure failure is not an inconvenience -- it is a contamination event. When pressure drops to zero, a cracked main stops pushing water out and starts drawing whatever is in the wet soil around it **in**. Water companies call this *ingress*, and it is why a burst main is followed by a boil notice even after the water looks fine again.\n\n**So the three lessons turn out to be one system.** The physics supplies the pressure, the pressure is the barrier, and the barrier is what keeps the biology at zero.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A village well is contaminated at **50 germs per litre** of **cryptosporidium**, whose infectious dose is about **30**.\n\nAn adult drinks **2 litres** a day. A small child drinks about **1 litre** a day but is otherwise the same.\n\nWho is at risk, and does drinking less protect the child?",
            options: [
                { id: 'both', label: "Both are — the adult swallows 100 and the child 50, and both are over the dose of 30. Drinking half as much halves the count but does not get below it.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'adult', label: "Only the adult, because the child drinks half as much and so gets half the risk.", nextNodeId: 'math_wrong' },
                { id: 'neither', label: "Neither — 50 germs per litre is well below the hundreds or thousands most organisms need.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Both of them, and the child's smaller glass buys almost nothing.**\n\n| | **litres** | **germs swallowed** | **against a dose of 30** |\n| --- | --- | --- | --- |\n| Adult | 2 | **100** | **3.3 times over** |\n| Child | 1 | **50** | **1.7 times over** |\n\nHalving the water halved the count and left it on the wrong side of the line. **To get the child under 30 they would have to drink less than 600 millilitres a day**, which is not a plan, it is a different illness.\n\nThe *neither* answer is the one this whole lesson exists to prevent, and it is an entirely reasonable mistake: 50 per litre **does** sound tiny, and against cholera it is nothing whatever -- two million times below the dose. The error is using the famous germ as the yardstick. **Cryptosporidium needs thirty**, and the whole point of that table is that it is not unusual to need thirty.\n\nAnd there is a second reason this particular organism is the one to worry about, which brings the chemistry back. **Cryptosporidium's oocyst shell resists chlorine almost completely.** Big Idea 36's disinfection, which handles bacteria and viruses comfortably, barely touches it. That is not a failure of dose -- it is the same distinction L3C27 drew about enzymes: **not enough is fixed by more of it; not able is fixed by nothing.** A city facing cryptosporidium has to **filter it out**, or treat the water with **ultraviolet** light -- light from just past the violet end of what an eye can see, which damages the organism directly. No amount of chlorine will do.\n\nIn 1993 Milwaukee's supply let cryptosporidium through a filter plant that was working within its permit, and about **400,000 people** became ill. The water met its standards and looked perfectly clear.",
            options: [
                { id: 'retry', label: "The smallest dose sets the risk, not the famous germ.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "One thing before the picture, because it is the reason cryptosporidium keeps appearing. **Its oocyst shell resists chlorine almost completely** -- Big Idea 36's disinfection handles bacteria and viruses comfortably and barely touches it. That is not a shortage of dose but a difference in kind, the same distinction L3C27 drew about enzymes: **not enough is fixed by more of it; not able is fixed by nothing.** A city facing it has to **filter it out**, or use **ultraviolet** light -- light from just past the violet end of what an eye can see, which damages the organism directly.\n\nThe picture is a **ladder of six organisms**, each rung at its own infectious dose, with a line that rises as you swallow more. You read the lesson by seeing **which rungs the line has passed.**\n\nThings worth doing:\n\n- Start at **1 germ per litre** and **2 litres**. The line sits at **2**, below every rung on the ladder. That is water nobody would call clean, and it makes nobody ill\n- Raise **Germs per Litre** slowly. The first rung the line reaches is **shigella at 10**, then **cryptosporidium at 30**. Both are crossed before the count reaches a hundred\n- Keep going. **Campylobacter at 500**, then **norovirus at 1,400** -- and the line is still nowhere near the top of the ladder\n- To reach **cholera** you have to take the dial all the way to **100 million per litre**, which is raw sewage. **The line travels almost the whole ladder to reach the famous one**\n- Now go back to the bottom and use the other dial. At 100 germs per litre, sweep **Litres Drunk a Day** from 5 down to 0.5. The line drops by a factor of ten and **still clears the bottom two rungs**\n- Which is the thing the ladder makes obvious. **Drinking less is a feeble defence**, because the dial only moves the count tenfold while the rungs are spread over ten million\n- Watch the gaps between the rungs rather than the rungs. **They are not evenly spaced**, and nothing a city can do changes where they sit",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "Two towns draw from the same slightly contaminated river, and both have exactly the same number of germs per litre at the tap.\n\nIn one town, far more people fall ill.\n\nThe water is identical and the counting says they swallow the same number. **What could make the difference?**",
            options: [
                { id: 'people', label: "The people — the infectious dose depends on the drinker as well as the germ, so a town with more people on antacid medicines, or more very young and very old, loses its stomach-acid barrier.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'amount', label: "They must be drinking more water in the town that fell ill, since the count is concentration times volume.", nextNodeId: 'checkpoint_wrong' },
                { id: 'impossible', label: "Nothing can — identical water and identical counts must give identical illness.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**The water is only half of the sum, and this lesson has already shown the other half.**\n\nGo back to the bicarbonate result. Neutralise the stomach and cholera's dose falls from 100,000,000 to about **10,000** -- a ten-thousand-fold change with nothing whatever done to the water.\n\nSo the infectious dose is **not a property of the germ**. It is a property of the germ **and the drinker**, and the drinker's half moves for very ordinary reasons:\n\n| **who** | **what has changed** | **effect on the dose needed** |\n| --- | --- | --- |\n| Someone on **antacid** medicine | stomach acid neutralised | **far less** needed |\n| A **baby** | stomach acid not yet strong | **less** needed |\n| An **older** person | acid production falls with age | **less** needed |\n| Someone whose **immune system** is weakened | fewer survivors are needed | **less** needed |\n| Someone who drank it **with a large meal** | the food buffers the acid | **less** needed |\n\n**Every row points the same way.** There is no common condition that makes a person harder to infect; the barrier can only be weakened.\n\nThe *drinking more* answer is sound reasoning but it cannot be the explanation here, because the question fixes the counting -- same concentration, same swallowed number. And it would be a small effect anyway: the ladder showed the volume dial moves the count tenfold at most, while these rows move the threshold by thousands.\n\n**So a water supply is not safe or unsafe. It is safe for some people.** This is why hospitals in a cryptosporidium outbreak issue boil notices to their patients days before the rest of the city is told, and why advice for babies and for people on medication is written separately. The water company cannot change the drinker, so **it has to protect the most vulnerable one**, which takes the target all the way back to zero.",
            options: [
                { id: 'retry', label: "The dose depends on the drinker too.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- and the bicarbonate result proved it before the question was asked.** Neutralise the stomach and cholera's dose falls ten-thousand-fold with nothing done to the water at all.\n\nSo the infectious dose is a property of the germ **and the drinker**, and the drinker's half moves for very ordinary reasons:\n\n| **who** | **what has changed** | **effect on the dose needed** |\n| --- | --- | --- |\n| Someone on **antacid** medicine | stomach acid neutralised | **far less** |\n| A **baby** | acid not yet strong | **less** |\n| An **older** person | acid production falls with age | **less** |\n| A weakened **immune system** | fewer survivors needed | **less** |\n| Drunk with a large **meal** | the food buffers the acid | **less** |\n\n**Every row points the same way**, which is the uncomfortable part. There is no ordinary condition that makes somebody harder to infect -- the barrier can only be lowered.\n\n**So a supply is not safe or unsafe. It is safe for some people.** That is why a hospital issues a boil notice to its patients before the rest of a city hears anything, and why advice for babies is written separately from advice for everyone else.\n\nAnd it closes the argument that began with the table. A water company cannot choose its customers' stomachs any more than it can choose which organism is in the pipe. **Two unknowns, each spanning thousands, multiplied together** -- and the only target that survives both is **zero**.\n\nWhich is the real answer to why clean water saved more lives than any medicine. It was never about killing a particular germ. **It was about removing the vehicle**, because water is the one thing in a city that reaches every single person, every day, in quantity.",
            options: [
                { id: 'disc', label: "Safe for some people — so the target is zero!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out how many germs it takes, and that the answer is a question about the drinker as much as the water.**\n\n- B31 said germs in water make people sick without saying **how many**, and L3C29 ended by admitting the same gap: *1,400 norovirus particles is an infectious dose and 1,400 of many others is nothing at all*\n- The counting is easy: **germs swallowed = germs per litre x litres drunk**, about **2 litres a day**\n- The **infectious dose** -- the number that makes about half of those who swallow it ill -- spans **ten million times**: cholera **100,000,000**, salmonella **1,000,000**, norovirus **1,400**, campylobacter **500**, cryptosporidium **30**, shigella **10**\n- **Cholera's huge number is not weakness, it is a survival rate in disguise.** The **stomach** runs at about **pH 1.5** and destroys almost everything swallowed, so the hundred million is the price of the journey and only a few hundred arrive\n- **The proof is the bicarbonate.** Neutralise the stomach and the dose falls about **ten-thousand-fold**, to around 10,000. Same germ, same water, same person\n- So the organisms at the bottom are not more vicious, they are **better at the trip**: shigella tolerates acid, and **cryptosporidium** rides inside an **oocyst** shell that acid cannot touch, so nearly every one arrives alive\n- **A supply is only as safe as its most infectious organism**, which nobody has heard of. One germ per litre is safe against cholera by fifty million and against shigella by **five**\n- **Which is why the drinking-water limit is zero** rather than a small number, as B36 states it. You cannot set a safe concentration when the organisms differ by ten million times and you do not know which is in the pipe\n- **The two networks must never meet**, and the gap they must hold is **ten million germs per litre against none**, in pipes often a metre apart. **L2P31's pressure is the barrier** -- a pressurised main sprays out and nothing gets in, so a loss of pressure is not an inconvenience but a contamination event, which is why a burst main brings a boil notice\n- **Not enough is fixed by more of it; not able is fixed by nothing** (L3C27). Cryptosporidium's shell resists chlorine almost completely, so it must be **filtered out, or treated with light from just past the violet end of what an eye can see** -- **ultraviolet** light, which damages it directly -- and in 1993 Milwaukee's water, clear and inside every standard it was held to, made about **400,000** people ill\n- **And the dose depends on the drinker.** Antacids, babies, older people, a weakened immune system, a large meal -- **every one of them lowers the threshold and none raises it.** A supply is not safe or unsafe; it is safe for some people\n- **Still standing:** the infectious dose is **measured** in volunteer studies, varies between strains and between people, and is treated here as a sharp line when it is really a rising risk -- swallowing 29 cryptosporidium is not safe, just less likely to be an illness. And the whole lesson assumes the germs are **floating in the water at a steady concentration**, which is the assumption L3B31 takes away.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 31, Level 2", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- How Do Cities Move Water and Waste?**\n\nLevel 1 answered three ways: gravity brings it, chemistry cleans it, germs are why it matters. Level 2 puts a number on each, and the three numbers turn out to be one system.\n\n**Summary Table:**\n| | Level 1 said | Level 2 measures | And finds |\n| --- | --- | --- | --- |\n| **Physics** | a tower stores water and gives **pressure** | **surface height - tap height** | two jobs from one tower, spent together -- the highest tap fails with **3,000 m³** still overhead |\n| **Chemistry** | chemicals make water **clean** | **demand / oxygen held** | the danger is **food**, not dirt: one litre of sewage asks for **33 litres** of river |\n| **Biology** | germs make people **sick** | **per litre x litres drunk** | the dose spans **ten million times**, so the limit has to be **zero** |\n\n**What ties all three together:** each lesson found a quantity that looks like one number and behaves like two. The tower's height and volume are bought separately and spent together. The oxygen division has a top the city sets and a bottom the weather sets. And the infectious dose belongs half to the germ and half to the drinker.\n\nAnd they are not three systems but one. **The pressure that gives the eighth floor its shower is the same pressure that keeps the sewer out of the drinking main.** A city that loses it loses both at once -- which is why a burst pipe is a health event and not a plumbing event.\n\n**The one line to remember:** a city moves water by subtracting heights and moves waste by spending a river's oxygen, and the thing that keeps the two apart is nothing more than the pressure in the clean pipe -- so the same forty metres of water that decides whether the top floor gets a shower is also what decides whether ten million germs a litre stay on their own side of a trench.\n\n**Big Idea 31 is complete at Level 2.**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
