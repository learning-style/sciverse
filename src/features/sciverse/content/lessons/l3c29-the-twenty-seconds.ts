import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 29, chemistry. Mechanism + Limit.
 *
 * L2C29 ended by admitting it counted whether soap REACHES a germ and never how long
 * the breaking takes -- "which is the entire content of the twenty seconds, and is not
 * modelled at all". This models it, with first-order kinetics, which is on the syllabus.
 *
 * The mechanism is the order of the reaction, and L2C29 already did the hard part. Soap
 * is in 160-million-fold surplus, so its concentration does not change measurably while
 * the washing happens: the rate cannot depend on it. What the rate does depend on is how
 * many intact germs are left to find, so the process is FIRST ORDER in germs and ZERO
 * ORDER in soap -- which is why a fixed SHARE goes every second rather than a fixed
 * number.
 *
 * The consequence is the decimal reduction time D, the seconds for a tenfold fall, about
 * 7 s for soap and water. Twenty seconds is 20/7 = 2.86 D-values, a 720-fold fall:
 * 1,000,000 germs becomes about 1,400. And the structural payoff is that D does not
 * depend on where you started, so 10^6 to 10^5 takes the same 7 s as 10 to 1.
 *
 * The limit is sharp and syllabus-level: a first-order process removes a share, never a
 * number, so it has no end. Sterile is unreachable by washing at any duration -- 60 s
 * leaves 0.003 of a germ, which means a 1-in-370 chance one survived. The target was
 * never zero; it was few enough.
 *
 * Frame of reference stated: the count is intact germs still on the skin, D is measured
 * for soap and water on skin at hand temperature, and 'twenty seconds' is scrubbing time
 * rather than total time at the sink.
 *
 * Still standing: D is measured, not derived -- getting it from the molecules would need
 * how fast a tail finds an envelope, which this does not touch. It assumes one D for the
 * whole wash when the easy germs go first. And it is still silent on which germs matter:
 * 1,400 norovirus particles is an infectious dose and 1,400 of many others is nothing.
 */
export function getL3C29Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2C29 counted whether soap **reaches** a germ and said so in its closing line: it never modelled **how long the breaking takes**, which is the whole content of the twenty seconds.\n\nSo start with the question that sounds obvious and is not: **does a wash remove a fixed number of germs per second, or a fixed share?**\n\nIt matters enormously. Suppose a wash removes 50,000 germs a second. Start with a million and you are clean in twenty seconds. Start with ten thousand and you are clean in a fifth of a second. The dirtier your hands, the longer you need -- which is what everybody assumes, and it is wrong.\n\nAnd L2C29 already gave us what we need to settle it. **There is 160 million times more soap than the job needs.** So think about what that does to the reaction.\n\nA chemical reaction's **rate** is how fast it consumes what it starts with, and it depends on the concentrations of the things reacting. Here there are two: **soap molecules** and **intact germs**. The **order of reaction** with respect to one of them is how strongly the rate depends on its concentration -- and both of those are answerable here without measuring anything.\n\nAsk what happens to each concentration as the twenty seconds pass:\n\n- **Soap**: a million germs consume about 63,000 molecules each, so 6 x 10^10 molecules in all -- out of the 10^19 in a drop. That is **six billionths** of the soap. Its concentration does not measurably change\n- **Germs**: they are being destroyed, so their number falls the whole time\n\nYour dials are **Seconds of Scrubbing** and **Germs at the Start**.\n\nSo: if the soap concentration never changes and the germ count falls, what can the rate depend on?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'germs', label: "Only on how many germs are left — so as they run out the rate falls, and a fixed share goes each second rather than a fixed number.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'steady', label: "On the soap, which is constant — so the rate is constant and a fixed number goes each second.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "A constant soap concentration gives a rate that does not depend on soap. **It does not give a constant rate.**\n\nThe rate also needs something to act on, and that is the part that is disappearing. Picture it as a search. Soap tails are everywhere and in vast excess; what they have to do is **find** an intact germ. In the first second there are a million to find and collisions happen constantly. After most have gone, the same tails are searching the same skin for the few that are left, and they find them far less often.\n\n**So the rate is proportional to how many are left.** That is what **first order** means: halve the amount remaining and you halve the rate at which it disappears.\n\nAnd the two possibilities make completely different predictions, which is what makes this worth settling:\n\n| | **a fixed number each second** | **a fixed share each second** |\n| --- | --- | --- |\n| Also called | zero order in germs | **first order** in germs |\n| 1,000,000 germs, 7 s | 1,000,000 - 350,000 | 1,000,000 x 0.1 = **100,000** |\n| Then the next 7 s | another 350,000 gone | **10,000** |\n| And the next | another 350,000: **finished** | **1,000** |\n| Time to be done | depends on where you started | **the same, always** |\n| Can it reach zero? | yes, at a definite moment | **never** |\n\nThe measurements are unambiguous: **washing is first order.** Which means the sum everybody does in their head -- dirtier hands need longer -- is the wrong sum.",
            options: [
                { id: 'cont', label: "So how long does a tenfold drop take?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "A first-order process is described by one number, and for disinfection it is given a name.\n\n**The decimal reduction time D is the time for a tenfold fall** -- the seconds it takes to remove nine germs in every ten, whatever you had. For soap and water on skin at hand temperature it is about **D = 7 seconds**, measured rather than worked out here.\n\nThen the whole of the arithmetic is:\n\n**germs left = germs at the start / 10^(seconds / D)**\n\nThe **condition**: one value of D for the whole wash, which assumes every germ is equally easy to shift. The scrubbing seconds are the ones with lather on the skin, not the total time standing at the sink.\n\n**Twenty seconds, starting from a million:**\n\n20 s / 7 s = **2.86** tenfold falls, so the drop is 10^2.86 = **720-fold**\n\n1,000,000 / 720 = **about 1,400 germs left**\n\n| **seconds** | **tenfold falls** | **drop** | **germs left** |\n| --- | --- | --- | --- |\n| 5 | 0.71 | 5 | **193,000** |\n| 7 | 1.00 | 10 | **100,000** |\n| 14 | 2.00 | 100 | **10,000** |\n| 20 | 2.86 | 720 | **1,400** |\n| 30 | 4.29 | 19,000 | **52** |\n| 40 | 5.71 | 518,000 | **1.9** |\n\n**Now the thing worth the whole lesson.** Look at what D does not contain. It has no term for the starting number in it at all. So:\n\n| | **takes** |\n| --- | --- |\n| 1,000,000 down to 100,000 | **7 s** |\n| 1,000 down to 100 | **7 s** |\n| 10 down to 1 | **7 s** |\n\n**Filthy hands and nearly clean hands need the same twenty seconds.** Not because dirt does not matter, but because a process that removes a share treats every decade the same -- and there are only about six decades between the dirtiest hands and bare skin.",
            options: [
                { id: 'work', label: "So where does twenty seconds come from?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**From choosing how many decades you want, and multiplying by D.**\n\nThe public health target for handwashing is a **3-log reduction** -- three tenfold falls, a thousandfold drop. That is how disinfection is specified everywhere, because stating a *number* of survivors would be meaningless when nobody knows the starting count.\n\n**3 x 7 s = 21 seconds.** Rounded to **20**, and that is the entire derivation of the famous figure. It is not about singing a song twice; the song is a timer for an arithmetic result.\n\nAnd it explains why the advice is so insistent about the exact number, which otherwise looks fussy:\n\n| **scrubbing** | **decades** | **what it achieves** |\n| --- | --- | --- |\n| 5 s | 0.7 | about **80%** gone -- sounds good, is one fifth of a decade short of useful |\n| 10 s | 1.4 | **96%** |\n| 20 s | 2.9 | **99.86%** -- the target |\n| 40 s | 5.7 | 99.9998% |\n\n**Halving the time does not halve the benefit.** Twenty seconds to ten is not a drop from 99.86% to 50% and not to 70% either -- it is 99.86% to 96%, which sounds almost the same and is **twenty-seven times more germs left**. 1,400 against 37,000.\n\n**That is the trap in every percentage like this.** 96% and 99.86% differ by four points and by a factor of twenty-seven, and the factor is the thing that infects you. Which is why disinfection is specified in decades and never in percentages -- a decade is a ratio, and ratios are what a first-order process does.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A surgeon scrubs for **two minutes** -- 120 seconds -- with D still 7 s, starting from a million germs.\n\nA colleague says that since 40 seconds already gets you down to about 2 germs, the extra 80 seconds is theatre.\n\nIs it?",
            options: [
                { id: 'right', label: "No. 120 s is 17 decades, so the expected count is 7 × 10⁻¹² — the point is not to remove 2 germs but to make it overwhelmingly likely that none are left.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'theatre', label: "Yes — you cannot remove fewer than zero germs, so anything past 40 seconds does nothing.", nextNodeId: 'math_wrong' },
                { id: 'linear', label: "No, because three times the time removes three times as many germs.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "120 / 7 = **17.1 decades**, so the expected count is 1,000,000 / 10^17.1 = about **7 x 10^-12**.\n\nAnd this is where a first-order process gets genuinely strange, so it is worth being careful about what a count below one means.\n\n**It is not a fraction of a germ.** Germs are whole things. An expected count of 7 x 10^-12 means that if a hundred and forty billion surgeons each scrubbed for two minutes, about one of them would still have a single germ left. **The number has stopped being a count and become a probability.**\n\nSo read the last column as odds:\n\n| **scrubbing** | **expected count** | **what it means** |\n| --- | --- | --- |\n| 20 s | 1,400 | about 1,400 germs, give or take |\n| 40 s | 1.9 | a germ or two |\n| 50 s | 0.072 | **a 1 in 14 chance one survived** |\n| 60 s | 0.003 | **1 in 370** |\n| 120 s | 7 x 10^-12 | essentially certain none did |\n\n**And it never gets to zero.** Each second removes a share of what is left, and a share of something is never all of it. There is no duration at which a first-order process finishes -- which is why *sterile* is not a thing washing can achieve, and why operating theatres use autoclaves at 121 degrees as well as scrubbing.\n\nThe other answer -- three times the time, three times the germs -- is the zero-order sum again. Three times the time gives three times the **decades**, and decades multiply.",
            options: [
                { id: 'retry', label: "Below one, the count is a probability — and it never reaches zero.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is the germ count falling as you scrub, drawn on a scale where each step down is a **tenfold** fall -- so a first-order process is a **straight line** on it, and its steepness is 1/D. The marks on the left are the decades.\n\nThings worth doing:\n\n- Sweep **Seconds of Scrubbing** and watch the line come down at a constant slope. **That straight line is the whole claim**: equal times, equal decades\n- Now change **Germs at the Start** and watch the line move **up and down without tilting**. Starting dirtier does not make it shallower -- it starts the same slide higher up\n- Which means the time to cross any given level changes, but the time to fall **ten times** never does. Check it: set the start at a million and then at a thousand, and measure the 7 s in both\n- Stop at **21 s** and read off the three decades. That is the public health target, and the twenty seconds you were taught\n- Then compare **10 s** with **20 s**. The percentages are 96% and 99.86%, four points apart. The counts are **37,000** and **1,400**, twenty-seven times apart\n- And push past **50 s**, where the count drops below one. The line carries on quite happily into territory where it has stopped counting germs and started quoting odds",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "Alcohol hand gel has a much shorter decimal reduction time than soap against viruses with a fat layer -- call it **D = 2 seconds** rather than 7.\n\nSo in 20 seconds of gel you would get 20/2 = **10 decades**, against soap's 2.9.\n\nGiven that, why do hospitals still send staff to a sink rather than a dispenser whenever hands are visibly dirty?",
            options: [
                { id: 'dose', label: "Because D only describes germs the gel can act on — dirt shields them, and gel has no rinse, so what it cannot break stays on the hands.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'slower', label: "Because gel's D is only that good in a laboratory, and on real hands it is slower than soap.", nextNodeId: 'checkpoint_wrong' },
                { id: 'drying', label: "Because gel dries out the skin, so soap is gentler over a long shift.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "Gel really is faster on what it can reach. **The trouble is the word *reach*, and this is L2C29's finding arriving in a new place.**\n\nA decimal reduction time is only defined for the germs the agent is acting on. It says nothing about germs it never meets. So D and coverage are two completely separate factors, and **ten decades applied to 85% of your hands is still 15% of a million germs untouched** -- 150,000, against the 1,400 that twenty seconds of soap leaves on hands it covered properly.\n\nDirt makes that worse in a way D cannot express. Grease, blood or soil is a physical layer between the gel and the germ, and **the germs underneath are not being acted on slowly, they are not being acted on at all.** Their D is infinite.\n\nAnd then there is the rinse:\n\n| | **D against a fat layer** | **reaches germs under dirt?** | **removes what it broke?** |\n| --- | --- | --- | --- |\n| **Alcohol gel** | about **2 s** | **no** -- the dirt shields them | **no** -- it dries, it does not rinse |\n| **Soap and water** | about **7 s** | **yes** -- it lifts the dirt too | **yes** |\n\n**So a faster D on a smaller share is a worse wash.** Gel wins between patients on clean hands, where coverage is the only issue and speed is what keeps staff doing it at all. A sink wins whenever there is anything on the hands for a germ to hide under, because **soap removes the hiding place as well as the germ**.\n\nWhich is the same lesson L2C29 reached from the other side. **An agent's strength and an agent's reach are different quantities, and you cannot trade one for the other.**",
            options: [
                { id: 'retry', label: "D says nothing about germs it never meets.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Exactly -- and notice that this Big Idea has now produced the same shape three times.**\n\nA decimal reduction time is defined only over the germs the agent acts on. Outside that set its value is not small, it is **undefined**: a germ under a layer of grease has no D at all, and no duration reaches it.\n\n| | **the quantity being improved** | **the one it cannot touch** |\n| --- | --- | --- |\n| **L2C29** | how much soap | whether the lather **reaches** |\n| **L3C29** | how fast it works, D | **which germs it is defined over** |\n| **L3P29** | the fresh air coming in, lowering the background | the **jet**, which a fan cannot enter |\n| **L2B29** | how hard you isolate | the spreading that happened **before** |\n\nFour measures, four cases where improving the number does not touch the part that is left. **Every one of them is a product with a factor the improvement does not multiply.**\n\nAnd that is the honest reason the advice is so stubbornly specific. *Twenty seconds* is three decades at D = 7. *Between the fingers and the thumbs* is the coverage factor. *Soap and water when hands are soiled* is the shielding factor. Three separate instructions, because they are three separate factors, and **not one of them stands in for another.**",
            options: [
                { id: 'disc', label: "D is only defined where it can reach!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out where twenty seconds comes from, and that it has nothing to do with how dirty your hands are.**\n\n- L2C29's surplus settles the **order of reaction** without an experiment. A million germs consume **six billionths** of a drop's soap, so the soap concentration does not measurably change: the rate **cannot** depend on it. **Zero order in soap, first order in germs**\n- First order means the rate is proportional to what is left, so **a fixed share goes every second, not a fixed number**. Soap tails are in vast excess and searching; what runs out is things to find\n- That gives the **decimal reduction time D**, the seconds for a tenfold fall -- about **7 s** for soap and water on skin. Then **germs left = germs at the start / 10^(seconds / D)**\n- Twenty seconds is **2.86** tenfold falls, a **720-fold** drop: a million becomes about **1,400**\n- **And D contains no term for the starting number.** 10^6 to 10^5 takes the same 7 s as 10 to 1, so **filthy hands and nearly clean hands need the same twenty seconds** -- a process that removes a share treats every decade alike\n- Which is where the figure comes from: the target is a **3-log reduction**, and **3 x 7 s = 21 s**, rounded to 20. The song is a timer for an arithmetic result\n- Disinfection is specified in **decades, never percentages**, because 96% and 99.86% are four points apart and **twenty-seven times** apart -- 37,000 germs against 1,400 -- and the factor is the thing that infects you\n- **A first-order process has no end.** A share of something is never all of it, so there is no duration at which washing finishes. Past 40 s the expected count drops below one and **stops being a count**: 0.072 is a 1-in-14 chance one survived, 0.003 is 1 in 370. *Sterile* is not reachable by washing, which is why theatres autoclave as well as scrub\n- **And D is only defined over the germs the agent acts on.** A germ under grease does not have a large D, it has **none** -- so gel's 2 s against soap's 7 s still loses whenever there is dirt to hide under, because soap removes the hiding place as well as the germ\n- **Still standing:** D is measured, not derived. Getting it from the molecules would mean working out how fast a tail finds an envelope, which is beyond this. It assumes **one D for the whole wash** when the easy germs plainly go first, which would bend that straight line. And it is still silent on **which** germs: 1,400 norovirus particles is an infectious dose, and 1,400 of many other things is nothing at all.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Chemistry Complete -- How Do Diseases Spread and Stop?**\n\nL2C29 said it had never modelled how long the breaking takes. This did, using the surplus L2C29 had already measured.\n\n**Summary Table:**\n| | L2C29 said | L3C29 says |\n| --- | --- | --- |\n| Soap's role in the rate | plentiful | **zero order**: six billionths used, so the rate cannot depend on it |\n| What sets the rate | -- | how many germs are **left**: **first order** |\n| So each second removes | -- | **a share**, not a number |\n| The constant | -- | **D = 7 s**, the decimal reduction time |\n| The sum | -- | **start / 10^(seconds / D)** |\n| 20 seconds | -- | **2.86 decades**, 720-fold: a million to **1,400** |\n| Does the start matter? | -- | **no** -- 10^6 to 10^5 and 10 to 1 both take 7 s |\n| Where 20 s came from | -- | a **3-log** target: **3 x 7 = 21 s** |\n| Can it finish? | -- | **never**: below one it is a probability, not a count |\n| Where D fails | -- | it is **undefined** for a germ under dirt |\n\n**What ties this to the physics:** L3P29 found a fan cannot reach into a jet, so fresh air and distance act on different shares. Here a duration cannot reach a germ under grease, so D and coverage act on different shares. **Twice now, improving a number has left the other factor exactly where it was.**\n\n**The one line to remember:** because there is 160 million times more soap than the job needs, the rate can only depend on the germs that are left, which means each second takes a share rather than a number -- so twenty seconds is simply three tenfold falls at seven seconds each, it works identically on filthy and almost-clean hands, and it can never quite finish.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
