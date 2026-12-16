import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 32, biology. The synthesis lesson.
 *
 * B32 said PM2.5 reaches deep into the alveoli and causes inflammation. It never said
 * what decides how deep a particle gets, and -- the part nobody states -- it never said
 * whether anything comes back out.
 *
 * The answer is a structure. The airways are lined with cilia, tiny beating hairs that
 * sweep a blanket of mucus upwards at about 1 cm a minute: the MUCUS ESCALATOR. Anything
 * landing on it is carried to the throat and swallowed within a day. And then the
 * escalator stops, because THE ALVEOLI HAVE NO CILIA -- so a particle one branch further
 * in has a clearance half-life of about 400 days.
 *
 * One branch, and the residence time goes up about four-hundredfold. Size decides which
 * side of that branch a particle lands on, and the share reaching the alveoli PEAKS at
 * about 2.5 micrometres -- which is why that is the number on the standard.
 *
 *   landing beyond the cilia = air breathed x concentration x deep share
 *
 * At 50 ug/m3 and 8 L/min (L2P29's figure) for 8 hours: 3.84 m3 breathed, 192 ug inhaled,
 * 58 ug landing where there is no escalator, and 31 ug of it still there a year later.
 *
 * Big Idea 2 owns the alveoli as folded surface area and is cited rather than retaught;
 * Big Idea 11 owns immunity, so inflammation is named and handed to L3B32.
 *
 * Frame of reference stated: the share is of what was INHALED rather than of what is in
 * the air, 'deep' means beyond the last ciliated airway, and the clearance half-life is
 * for a particle that does not dissolve.
 *
 * Still standing: the deposition shares are measured, not worked out, and they shift
 * with how hard somebody is breathing and whether they breathe through the nose. It
 * treats clearance as two boxes when it is really a gradient. And it says nothing about
 * what the macrophages actually DO with what they collect, or why the response itself
 * causes damage -- which is L3B32.
 */
export function getL2B32Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P32 worked out how long a particle stays in the air. L2C32 worked out where a pollutant gets assembled. Both stop at the nose.\n\nB32 said that **PM2.5 reaches deep into the alveoli** and that the immune system responds with **inflammation**. Both true, and there are two questions underneath that it never asked:\n\n1. **What decides how deep a particle gets?**\n2. **Does it ever come back out?**\n\nThe second one turns out to matter more, and almost nobody asks it.\n\nStart with the structure, because the answer is built into it. Your airways branch: the windpipe splits in two, each branch splits again, and so on for about **23 generations** of branching, each one narrower than the last, ending in the **alveoli** -- the tiny air sacs where oxygen actually crosses into the blood. L2B2 counted those: folded up, they give a surface the size of a tennis court.\n\nNow the part B32 left out. **Nearly all of those airways are lined with cilia** -- microscopic hairs, millions of them, all beating in the same direction. They sit under a thin blanket of **mucus**, and they sweep that blanket steadily **upwards**, towards the throat, at roughly **one centimetre a minute**.\n\n**It is an escalator.** Anything that lands on it is carried up, swallowed, and dealt with by the stomach. A particle landing in the windpipe, 25 centimetres from the throat, is gone in about **25 minutes**. Deeper airways take longer -- several hours, up to about a day -- but they all end the same way.\n\nYour dials are **Particle Size**, in micrometres, and **Hours Outside**.\n\nAnd then there is the one place the escalator does not reach. **The alveoli have no cilia at all.**\n\nSo what happens to something that lands there?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'stays', label: "It stays — with no escalator under it there is nothing to carry it out, so it has to be dealt with on the spot or not at all.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'coughed', label: "It gets coughed out, since coughing is the body's way of clearing anything that gets into the lungs.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Coughing shifts mucus in the large airways and cannot reach an alveolus at all.** A cough is a fast blast of air through the wide tubes near the top; by the twentieth branch the air is barely moving, and an alveolus is a dead end the size of a full stop. There is nothing for a cough to get hold of.\n\nSo a particle in an alveolus is not swept out and not coughed out. **It stays.** The only thing that can deal with it is a cell that comes to it -- a **macrophage**, a white blood cell whose job is to engulf things -- and that is slow work.\n\nHow slow is the number this lesson turns on. For a particle that does not dissolve, the measured **clearance half-life** in the deep lung is about **400 days**.\n\nPut that beside the escalator:\n\n| **where it lands** | **how it leaves** | **how long** |\n| --- | --- | --- |\n| Nose and throat | wiped or swallowed | **minutes** |\n| Windpipe, 25 cm down | the **escalator**, at 1 cm/min | about **25 minutes** |\n| Small airways | the escalator, more slowly | hours to a **day** |\n| **Alveoli** | **macrophages only** | **400 day half-life** |\n\n**One branch of the airway tree separates a day from more than a year.** Nothing about the particle changes across that boundary -- the same speck is cleared by teatime on one side of it and is still there at the next birthday on the other.\n\nThat is the real reason PM2.5 is treated differently from PM10, and it is not the one usually given. It is not that small particles are more poisonous. **It is that small particles land past the end of the escalator**, and the body has no fast way to get them back.",
            options: [
                { id: 'cont', label: "So which sizes land where?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**It stays -- and that is the whole difference between the two halves of this subject.**\n\nA cough cannot help, because a cough is a blast through the wide tubes at the top and an alveolus is a dead end at the twenty-third branch where the air barely moves. The only thing that can deal with a particle there is a cell that comes to it: a **macrophage**, a white blood cell that engulfs things. That is slow work, and the measured **clearance half-life** for a particle that does not dissolve is about **400 days**.\n\n| **where it lands** | **how it leaves** | **how long** |\n| --- | --- | --- |\n| Nose and throat | wiped or swallowed | **minutes** |\n| Windpipe, 25 cm down | the **escalator**, at 1 cm/min | about **25 minutes** |\n| Small airways | the escalator, more slowly | hours to a **day** |\n| **Alveoli** | **macrophages only** | **400 day half-life** |\n\n**One branch separates a day from more than a year**, and nothing about the particle changes across it.\n\nSo everything depends on where a particle lands, and that is decided by its size. These shares are measured, and the frame of reference matters: each one is **the share of what was inhaled** that ends up **beyond the last ciliated airway**.\n\n| **particle size** | **share reaching the alveoli** |\n| --- | --- |\n| 20 micrometres | **1%** -- stopped in the nose |\n| 10 micrometres | **5%** |\n| 5 micrometres | **12%** |\n| **2.5 micrometres** | **30%** |\n| 1 micrometre | 22% |\n| 0.5 micrometres | 15% |\n\nRead down that column and then back up. **It peaks.** The share landing in the alveoli is highest at around **2.5 micrometres** -- bigger particles are caught on the way in, and smaller ones are so light they tend to follow the air back out again without touching anything.\n\n**Which is why 2.5 micrometres is the number on the standard.** PM2.5 is not simply *small particles*. It is, near enough, **the size most likely to end up in the one part of you that cannot clear it.**",
            options: [
                { id: 'work', label: "How much is that in a day?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Count it, because the number is more alarming than the words are.**\n\nTake a bad air day: **50 micrograms of PM2.5 in every cubic metre** of air. A person at rest moves about **8 litres of air a minute**, which is the figure L2P29 used for a classroom. They spend **8 hours** outside.\n\n**air breathed = 8 L/min x 60 x 8 h = 3,840 litres = 3.84 cubic metres**\n\n**inhaled = 3.84 m³ x 50 micrograms per m³ = 192 micrograms**\n\n**landing beyond the cilia = 192 x 30% = 58 micrograms**\n\nFifty-eight micrograms is an invisible amount. You could not see it on a fingertip. But it is in the part of the lung with no escalator, and the half-life there is 400 days:\n\n| **time since that day** | **still in the alveoli** |\n| --- | --- |\n| At once | **58 micrograms** |\n| After a year | **31 micrograms** |\n| After two years | 16 micrograms |\n| After three years | **9 micrograms** |\n\n**More than half of one day's breathing is still there a year later.**\n\nAnd now the thing that makes this a lifetime problem rather than a bad-day problem. **The days add up.** There is no pause between them -- tomorrow's 58 micrograms lands on top of what is left of today's, and the day after that on top of both. A city with thirty bad days a year is not delivering thirty separate insults; it is **building a pile**, because the clearing is far slower than the arriving.\n\nThat is why the health effects of air pollution are measured in **years of exposure** rather than in incidents. **The lung is keeping a running total**, and the only reason it is not worse is that the half-life is 400 days and not never.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "Two people spend the same **8 hours** in the same **50 microgram** air.\n\nOne sits still, breathing **8 litres a minute**. The other is working hard outdoors, breathing **40 litres a minute** -- five times as much.\n\nAssume the same 30% deep share. **How much more lands beyond the cilia for the one who is working, and why is this the warning that matters most?**",
            options: [
                { id: 'right', label: "Five times as much — about 290 micrograms instead of 58 — because the share is of what is inhaled and they inhaled five times the air.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'same', label: "The same amount, because the air has the same concentration and the deep share is the same 30%.", nextNodeId: 'math_wrong' },
                { id: 'less', label: "Less, because breathing fast moves air through too quickly for particles to settle out in the lung.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Five times the air is five times the dose**, because every term in the sum except the air breathed is unchanged:\n\n**40 L/min x 60 x 8 h = 19,200 litres = 19.2 cubic metres**\n\n**19.2 x 50 = 960 micrograms inhaled, and 30% of that is 288 micrograms**\n\n**288 against 58** -- from identical air, on the same day, in the same place.\n\nThe *same concentration so the same dose* answer confuses two different things, and the frame of reference is what separates them. **The concentration is a property of the air. The dose is a property of the person** -- it is what they actually took in, and that depends entirely on how much air they moved. Standing beside somebody does not give you the same dose as them.\n\nAnd *breathing fast flushes it through* is the right instinct about the wrong place. It is true that very small particles tend to follow the air back out, which is why the table peaked at 2.5 micrometres. But breathing **harder** does not help: it makes particles arrive faster and more forcefully, and in practice the deep share goes **up** a little rather than down, because fast air drives particles into the walls at every bend.\n\nThere is a second effect that makes it worse still, and it is pure anatomy. **Breathing hard means breathing through the mouth.** The nose is a genuinely good filter for the larger sizes -- it is why the 20 micrometre row of the table reads 1% -- and the mouth is not a filter at all. **Switching to the mouth takes the nose out of the circuit at exactly the moment the air is moving fastest.**\n\nWhich produces the single most useful piece of advice in this Big Idea, and it is the opposite of what people usually do on a bad air day: **do not exercise outdoors in it.** A run is not a healthier way to spend a polluted afternoon than sitting still. It is a five- to tenfold larger dose.",
            options: [
                { id: 'retry', label: "The dose belongs to the person, not the air.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is the airway drawn as a **branching tree**, with the ciliated part shaded as an escalator and the alveoli at the end marked as having none. A particle falls in and lands where its size sends it.\n\nThings worth doing:\n\n- Start at **20 micrometres**. The particle is stopped almost at the top, in the nose, and the readout shows **1%** getting deep. Watch where it lands: on the escalator, so it is gone in minutes\n- Come down to **10**, then **5**. The landing point moves steadily further in and the share climbs -- **5%**, then **12%** -- and the escalator still reaches it\n- Now go to **2.5 micrometres** and watch the landing point cross into the unshaded part. **30%**, the highest the dial reaches, in the one region with no cilia under it\n- Then keep going, to **1** and **0.5**. The share **falls again** -- 22%, then 15%. **That is the peak**, and the whole reason the standard is written at 2.5 rather than at the smallest size anyone can measure\n- Hold the size at 2.5 and sweep **Hours Outside** instead. The amount rises in a straight line -- **double the hours, double the dose** -- which is an ordinary multiplication and worth contrasting with L2P32's squaring\n- Find the hours that put **100 micrograms** beyond the cilia. It is about **14 hours** at this concentration, which is a day spent outdoors in bad air\n- And watch the *still there a year later* figure the whole time. **It is always a little over half of whatever landed.** No dial on this lab changes that, because it is set by the 400 day half-life and nothing a person does moves it",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A factory fits new extraction and cuts the **total mass** of dust in its air by **90%**. At the same time it switches to a finer cutting process, which shifts the typical particle from **10 micrometres** to **2.5**.\n\nThe safety report leads with the 90%.\n\n**Is the air safer, and by how much?**",
            options: [
                { id: 'forty', label: "Safer, but by about 40% rather than 90% — a tenth of the mass at six times the deep share is 0.10 × 6 = 0.6 of the original deep dose.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'ninety', label: "Yes, by 90% — there is a tenth as much dust in the air, so a tenth as much of it gets breathed in.", nextNodeId: 'checkpoint_wrong' },
                { id: 'worse', label: "No, it is worse — 2.5 micrometres is the most dangerous size, so shifting to it must outweigh any reduction in mass.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Both numbers have to be multiplied, and the report only published one of them.**\n\n| | **before** | **after** |\n| --- | --- | --- |\n| Mass in the air | 100 units | **10 units** |\n| Share reaching the alveoli | **5%** at 10 micrometres | **30%** at 2.5 |\n| Landing beyond the cilia | **5** | **3** |\n\n**A 40% improvement, reported as 90%.** The extraction is real and it works; the headline is just measuring the wrong thing, because **mass in the air is not dose in the lung.**\n\nAnd there is a figure the report should have calculated and did not. **How much mass would they have had to remove to break even?**\n\n**mass x 30% = 100 x 5%**, so **mass = 16.7 units** -- an **83%** cut.\n\n**Anything short of an 83% reduction and the finer process would have made the air worse**, while every number in the safety report went in the right direction. They got 90% and were fine. At 80% they would have been congratulating themselves on a deterioration.\n\nThe *it must be worse* answer is right about the direction of the size effect and wrong about the size of it. **Six times the share against ten times less mass** -- the mass wins, here. It is worth doing the multiplication rather than deciding which effect feels bigger, because both of these are only factors of about ten and the answer genuinely could have gone either way.\n\n**So the honest summary of this Big Idea's measurements is that the number everybody quotes is a mass and the number that matters is a dose**, and between the two sits a size distribution that nobody puts in the headline.",
            options: [
                { id: 'retry', label: "Multiply both — mass in the air is not dose in the lung.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the honest figure is less than half of the one in the report.**\n\n| | **before** | **after** |\n| --- | --- | --- |\n| Mass in the air | 100 units | **10 units** |\n| Share reaching the alveoli | **5%** at 10 micrometres | **30%** at 2.5 |\n| Landing beyond the cilia | **5** | **3** |\n\nThe extraction works. The headline is measuring the wrong thing, because **mass in the air is not dose in the lung.**\n\nAnd here is the calculation they should have done and did not. **How much mass removal would break even?**\n\n**mass x 30% = 100 x 5%**, so **mass = 16.7 units**, an **83%** cut.\n\n**Anything short of 83% and the finer process would have made the air worse**, with every number in the report still improving. They achieved 90% and are genuinely better off. At 80% they would have been celebrating a deterioration.\n\nSo Big Idea 32 ends Level 2 with the three lessons locking into one sentence, and each one supplies a different term:\n\n| | **what it decides** |\n| --- | --- |\n| **L2P32** | how long it stays in the air, by the **square of its size** |\n| **L2C32** | what it is and where it was assembled, **hours downwind** |\n| **L2B32** | how deep it lands and **whether it ever leaves** |\n\n**None of those is the amount released.** A factory can cut its emissions and worsen its air; a city can cut its traffic and raise its ozone; a room can be swept and get dirtier for the afternoon. **In every case the quantity that moved was not the amount but the destination** -- and the body only ever experiences the destination.",
            options: [
                { id: 'disc', label: "Not the amount — the destination!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that B32's *reaches deep into the lungs* is only half the sentence, and the missing half is that it does not come back out.**\n\n- The airways branch for about **23 generations**, ending in the **alveoli** -- the surface L2B2 counted as the size of a tennis court\n- **Nearly all of those airways are lined with cilia**, microscopic hairs beating under a blanket of **mucus** and sweeping it upwards at about **one centimetre a minute**. It is an **escalator**, and a particle in the windpipe 25 cm down is gone in about **25 minutes**\n- **The alveoli have no cilia.** A cough cannot reach them either -- a cough is a blast through the wide tubes at the top, and an alveolus is a dead end where the air barely moves\n- So the only thing that can deal with a particle there is a **macrophage** that comes to it, and the measured **clearance half-life** for something that does not dissolve is about **400 days**\n- **One branch of the tree separates a day from more than a year**, and nothing about the particle changes across it. That, rather than any extra poison, is why PM2.5 is treated differently from PM10\n- **The share reaching the alveoli peaks at about 2.5 micrometres** -- **1%** at 20, **5%** at 10, **30%** at 2.5, then **falling** to 22% and 15%. Bigger ones are caught coming in; smaller ones follow the air back out\n- **Which is why 2.5 micrometres is the number on the standard.** PM2.5 is not simply *small*; it is near enough **the size most likely to end up in the one part of you that cannot clear it**\n- Counting a bad day: **8 L/min for 8 hours is 3.84 m³**, at 50 µg/m³ that is **192 µg inhaled** and **58 µg** landing beyond the cilia -- of which **31 µg is still there a year later**\n- **And the days add up**, because the clearing is far slower than the arriving. Thirty bad days is not thirty insults but **a pile**, which is why exposure is measured in years\n- **The dose belongs to the person, not the air.** Working hard at 40 L/min takes in five times the air and so **288 µg instead of 58**, from identical air on the same day -- and breathing hard means breathing through the **mouth**, which takes the nose out of the circuit just as the air speeds up. **Do not exercise outdoors in bad air**\n- **Mass in the air is not dose in the lung.** Cutting dust mass by 90% while shifting from 10 to 2.5 micrometres is a **40%** improvement, not 90% -- and below an **83%** mass cut the finer process would have made things worse while every reported number improved\n- So the three Level 2 lessons each supply a term and **none of them is the amount released**: L2P32 decides how long it stays airborne by the **square of its size**, L2C32 decides what it is and where it was assembled, and this one decides how deep it lands and **whether it ever leaves**. **The quantity that moves is the destination, and the body only experiences the destination**\n- **Still standing:** the deposition shares are **measured**, not worked out, and they shift with how hard somebody breathes and whether they use their nose. Clearance is treated here as two boxes -- escalator or no escalator -- when it is really a **gradient** down the airway tree. And nothing here says what the macrophages actually **do** with what they collect, or why B32's **inflammation** happens at all. It turns out the response is not a side effect of the damage. **It is the damage**, and that is L3B32.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 32, Level 2", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- How Does Air Quality Affect Breathing?**\n\nLevel 1 answered three ways: tiny particles float, sunlight makes smog, pollution irritates lungs. Level 2 puts a number on each, and all three numbers turn out to be about **where things end up** rather than how much there is.\n\n**Summary Table:**\n| | Level 1 said | Level 2 measures | And finds |\n| --- | --- | --- | --- |\n| **Physics** | gravity or air resistance **wins** | **height / settling speed** | the forces are **always equal**, and the balance speed goes as the **square of the size**: 8 s against 23 h across one room |\n| **Chemistry** | NOx + VOCs + sunlight = ozone | **wind speed x hours to build** | the peak lands **45 km downwind**, the kerb reads **low**, and cutting traffic raises city ozone **12%** |\n| **Biology** | PM2.5 reaches the **alveoli** | **air breathed x share x retention** | the escalator **stops** at the alveoli, so a day's 58 µg is **half still there a year later** |\n\n**What ties all three together:** in each case the dangerous quantity is not the amount released but the **destination** -- and in each case the destination is somewhere other than where you would look. The dust you can see removes itself; the ozone a city makes is breathed in the countryside; and the particles that matter are the ones that land past the end of the only way out there is.\n\nAnd the three chain in order. **L2P32's size decides how long it stays airborne and therefore whether you meet it at all. L2C32's chemistry decides what it is made of by the time you do. L2B32's structure decides whether you keep it.** Three different subjects, one particle, and the question is the same each time: not how much, but **where**.\n\n**The one line to remember:** your airways are lined with an escalator of beating hairs that carries anything landing on them up to the throat within a day, and it stops exactly where the alveoli begin -- so the particles that matter are the ones small enough to land past its end, which peaks at two and a half micrometres, and which is why half of what you breathe in on a bad Tuesday is still inside you the following Tuesday a year later.\n\n**Big Idea 32 is complete at Level 2.**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
