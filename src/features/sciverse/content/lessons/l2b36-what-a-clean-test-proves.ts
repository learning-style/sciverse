import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 36, biology. The synthesis lesson.
 *
 * B36 described the test -- 100 mL of water, a filter, jelly, 24 hours, count the dots --
 * and never asked what a result of ZERO actually proves. This asks it, and the answer is
 * a reciprocal that needs no statistics:
 *
 *   the fewest germs a test can see = 1 colony / the litres tested
 *
 * One colony is the smallest reading that is not nothing, so a 100 mL sample cannot
 * report anything below 1 per 100 mL, which is 10 per litre. The standard is written as
 * "0 per 100 mL" and is therefore a statement about 10 per litre, not about zero. A
 * person drinks about 2 litres a day, so a passing sample is consistent with swallowing
 * 20 E. coli a day.
 *
 * The biology is why the indicator is E. coli at all, and it is not because E. coli is
 * the danger. It is chosen for being FINDABLE: about 10^9 per gram of faeces, harmless
 * in its common forms, and it grows into a visible colony overnight on simple jelly. The
 * things that actually hurt people -- viruses, and protozoa like Cryptosporidium -- are
 * rarer, hardier and far harder to culture. So the test looks for the flag rather than
 * the enemy, and the flag is chosen for how easily it is seen.
 *
 * That closes the Big Idea. L2P36's filters are sized by what they hand the next stage,
 * L2C36's chlorine is sized by what the filters hand it, and here the whole plant is
 * sized by a test that cannot see below 10 per litre -- so every barrier exists to push
 * the count far under a floor nobody can measure past.
 *
 * Still standing: counting is treated as exact, when a sample that happens to contain
 * no germ is not the same as water that has none -- the same 5-per-litre water tested
 * ten times gives a scatter of results, and how much confidence a single zero really
 * buys is Level 3's question.
 */
export function getL2B36Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "B36 showed you how a water detective works. Take **100 millilitres**, pass it through a fine filter so every bacterium is caught on the surface, lay the filter on jelly, and wait a day.\n\nOvernight every caught germ divides again and again until it is a mound of millions sitting on the spot where it landed. That visible mound is a **colony**, and it is the dot you count. One germ you could never have seen has become one dot you cannot miss -- each colony grew from a single germ, so **counting the colonies counts the germs the sample held.**\n\nL2P36 built the filters. L2C36 worked out the chlorine. This lesson asks the question that decides whether any of it worked.\n\nYour dials are **How Much Water You Test** and **Germs in the Water**, and the picture is the dish on the bench the next morning.\n\nThe result comes back: **no colonies at all.** The report says the water passed.\n\n**What has that proved?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "That there were none in the 100 millilitres tested — which is not the same as none in the water.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "That the water is clean. A test that finds nothing has found nothing, and that is exactly what a clean result means.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**The test only ever saw a hundred millilitres of it.**\n\nThink about what the works actually sent to the lab. A town drinks **7,500 cubic metres a day** -- seven and a half million litres. The sample was **a tenth of a litre**.\n\n| | |\n| --- | --- |\n| the town drinks | 7,500,000 litres |\n| the lab looked at | **0.1 litres** |\n\nThat is one part in seventy-five million. Nothing the dish can show you says a word about the rest.\n\nAnd there is a tighter limit underneath that one, which is what this lesson is really about. **The smallest reading a dish can give that is not nothing is one dot** -- there is no such thing as half a colony. So a dish with no dots on it is not saying *this water has no germs*. It is saying *this water had none in the tenth of a litre we looked at*, which is a completely different sentence.",
            options: [
                { id: 'cont', label: "Then how low can a test actually see?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**As low as one dot in whatever you poured through, and no lower.**\n\nThat gives the rule the whole lesson turns on, and it is a division:\n\n**the fewest germs a test can see = 1 colony / the litres tested**\n\nPour more water through the filter and the floor drops, because the one dot is spread over more litres:\n\n| **you test** | **one dot means** | **so the floor is** |\n| --- | --- | --- |\n| 10 mL | 1 in 0.01 litres | **100 per litre** |\n| **100 mL** | 1 in 0.1 litres | **10 per litre** |\n| 1 litre | 1 in 1 litre | **1 per litre** |\n| 10 litres | 1 in 10 litres | **0.1 per litre** |\n\nNow put the standard beside it. Drinking water is required to have **0 *E. coli* per 100 mL**, and that is the volume laboratories actually test.\n\nSo the rule and the standard meet at the same place: **a pass means fewer than about 10 per litre.** The word *zero* in the standard is attached to a volume, and the volume is what decides what zero means.\n\nThe condition worth stating: this assumes the filter catches every germ in the sample and every caught germ grows into a dot. Both are close to true for *E. coli* on good jelly, and neither is exactly true.",
            options: [
                { id: 'work', label: "What does that mean for someone drinking it?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**A person drinks about 2 litres of water a day.**\n\nTake water sitting just under the line -- say **5 *E. coli* per litre**, which no 100 mL test is going to catch. Work out what the dish sees and what the person swallows:\n\n| | **working** | |\n| --- | --- | --- |\n| the dish gets | 5 per litre x 0.1 litres | **0.5 germs** -- usually none at all |\n| the drinker gets | 5 per litre x 2 litres | **10 germs a day** |\n\nThe dish and the drinker are looking at the same water and getting answers twenty times apart, and the reason is simply that **the drinker takes a twenty times bigger sample**.\n\nPush it to the edge of what the test can see, **10 per litre**:\n\n| | |\n| --- | --- |\n| the dish gets | 1 germ -- a single dot, and the water fails |\n| the drinker gets | **20 a day**, 7,300 in a year |\n\nSo the honest reading of a pass is not *this water is clean*. It is **this water is below the only line we can draw**, and the line was drawn where it is because 100 millilitres is a convenient amount to pour through a filter.\n\n**If you want the line lower, there is exactly one thing to change, and it is not the jelly or the counting. It is the volume.**",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A small laboratory is short of filters and tests only 10 millilitres instead of 100.**\n\nIt finds no colonies and reports a pass.\n\n**What has it actually shown?**",
            options: [
                { id: 'right', label: "Only that the water holds fewer than 100 per litre. One dot in 10 mL is 100 per litre, so testing a tenth of the water raises the floor ten times.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'same', label: "The same thing a 100 mL test shows. A pass is a pass, and the volume only changes how long the filtering takes.", nextNodeId: 'math_wrong' },
                { id: 'lower', label: "Rather more, actually — finding nothing in a small sample is a stricter result than finding nothing in a large one.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**It raised its own floor by ten times, and it did so silently.**\n\n1 colony / 0.01 litres = **100 per litre**. The report looks identical to the proper one -- *no colonies detected* -- and it means something ten times weaker.\n\n| | **tested** | **a pass means** |\n| --- | --- | --- |\n| the proper test | 100 mL | fewer than **10** per litre |\n| the short lab | 10 mL | fewer than **100** per litre |\n\n*A pass is a pass* is exactly the mistake the paperwork invites, because **nothing on the page is different**. The number of colonies is zero in both. What changed is the sentence that zero is short for, and that sentence lives in the volume rather than in the result.\n\n*Finding nothing in a small sample is stricter* has it backwards, and it is worth seeing why. A small sample is **easier to pass**: there is less water, so there are fewer germs in it, so a dot is less likely. Shrinking the sample makes the water look better, which is why the volume is written into the standard rather than left to the laboratory.\n\n**A result of zero carries no meaning on its own. It only means something attached to the volume it came from.**",
            options: [
                { id: 'retry', label: "Zero means nothing without its volume.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is the **dish on the bench the next morning**: the round filter lying on its jelly, with one colony grown from every germ the sample happened to hold. Beside it is the **sample bottle**, drawn to the volume you are testing.\n\nThings worth doing:\n\n- Start at **100 mL** with **10 germs a litre**: exactly **one dot** on the filter, and the water fails. That single dot is the whole difference between a pass and a failure\n- Drop the germs dial to **5 a litre** and the dot disappears. The water is half as dirty and now reads as perfect, because half a dot cannot exist\n- Hold the germs at 5 and open the **volume** dial to **1 litre** instead. Five dots appear. **Same water, same morning, and now it fails** -- nothing changed but how much you looked at\n- Now put the germs at **20 a litre** and the volume back to **100 mL**: two dots. Halve the volume to **50 mL** and one of them vanishes -- **the water did not change, the evidence did**\n- Find the point where the dish shows nothing however dirty the water is. There is none -- but go to **10 mL** and watch how far the germs dial has to climb before the first dot appears. **100 a litre**, which is ten times the legal limit",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**One thing about this test has not been questioned yet, and it is the choice of germ.**\n\nThe dish is looking for ***E. coli***. But most *E. coli* are harmless -- they live in everyone's gut by the billion. The organisms that actually make people seriously ill from water are **viruses**, and tough protozoa like ***Cryptosporidium*** that chlorine barely touches.\n\nSo the test is hunting a bacterium that will probably not hurt you, and ignoring the things that will.\n\n**Why?**",
            options: [
                { id: 'findable', label: "Because it is findable. E. coli is enormously abundant in sewage and grows into a visible colony overnight, so it is a reliable flag that sewage got in — and where sewage got in, the dangerous things came with it.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'common', label: "Because E. coli is the commonest cause of illness from drinking water, so testing for it covers most of the risk directly.", nextNodeId: 'checkpoint_wrong' },
                { id: 'cheap', label: "Because testing for viruses is simply too expensive, and E. coli is a cheap substitute that is accepted for cost reasons.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**It is chosen for being easy to see, and that is a better reason than it sounds.**\n\nLook at what the laboratory needs from an **indicator species**. It has to be in sewage in huge numbers, it has to be absent from clean water, and it has to turn into a countable dot overnight on cheap jelly. *E. coli* does all three: there are around **a thousand million of them in a gram of faeces**, and one of them becomes a visible colony in 24 hours.\n\nNow try the same list on the things that actually hurt people:\n\n| | **numbers in sewage** | **grows on jelly?** |\n| --- | --- | --- |\n| *E. coli* | enormous | **overnight** |\n| viruses | far fewer | **no** -- they need living cells |\n| *Cryptosporidium* | far fewer | **no** -- it has to be stained and hunted under a microscope |\n\n*E. coli is the commonest cause* is not right: most strains are harmless, which is rather the point. You are not testing for the danger. **You are testing for the doorway** -- and *E. coli* means faeces got into the water, which is the one event that lets all of the others in.\n\n*Too expensive* is the weakest reading. A virus test would not merely cost more; on a 100 mL sample it would usually find **nothing even when the water is dangerous**, because the dangerous things are rarer. The indicator is not a cheap substitute for a better test. **It is a more sensitive one**, because it is looking for the abundant thing instead of the rare one.",
            options: [
                { id: 'retry', label: "It is a flag for sewage, not the danger itself.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- and calling it an *indicator species* is the whole idea in two words.**\n\nAn indicator has to be abundant in sewage, absent from clean water, and countable overnight. *E. coli* manages all three: about **a thousand million in a gram of faeces**, and one cell becomes a visible dot in 24 hours on cheap jelly.\n\nThe dangerous organisms manage none of them:\n\n| | **numbers in sewage** | **grows on jelly?** |\n| --- | --- | --- |\n| *E. coli* | enormous | **overnight** |\n| viruses | far fewer | no -- they need living cells |\n| *Cryptosporidium* | far fewer | no -- stained and hunted under a microscope |\n\nSo the test is not looking for the enemy. **It is looking for the doorway**, because faeces reaching the water is the single event that lets every one of them in. And it works because the flag is **commoner than the danger** -- a test for viruses on 100 mL would usually find nothing even when the water was unsafe.\n\nNow put the three lessons together, because they turn out to be one sentence.\n\n| | **sized by** |\n| --- | --- |\n| L2P36's sand filter | keeping the micro-filter from blinding |\n| L2C36's chlorine | the demand the filters handed it |\n| this test | **a floor of 10 per litre that nobody can measure past** |\n\n**Nothing in a water plant is trying to make the water safe on its own.** Each stage is sized by what it hands the next -- and the last thing in the line is a dish that cannot tell good water from perfect water. That is exactly why the barriers are stacked: **the plant has to push the count so far below the floor that the floor stops mattering.**",
            options: [
                { id: 'disc', label: "Everything is sized by what it hands the next!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out what the word *zero* is short for on a water report.**\n\n- The smallest reading a dish can give that is not nothing is **one dot**, because there is no such thing as half a colony\n- **the fewest germs a test can see = 1 colony / the litres tested** -- a floor of **100 per litre** at 10 mL, **10** at 100 mL, **1** at a litre, **0.1** at ten litres\n- The standard says **0 *E. coli* per 100 mL**, and that is the volume laboratories test, so a pass means **fewer than about 10 per litre** rather than none\n- A person drinks **2 litres a day** against the dish's tenth of one, so water at 10 per litre gives the dish **one dot** and the drinker **20 a day** -- the drinker takes a **twenty times bigger sample**\n- **A result of zero carries no meaning without its volume.** A laboratory testing 10 mL reports the same words with a floor **ten times higher**, and a smaller sample is **easier** to pass -- which is why the volume is written into the standard\n- The indicator is ***E. coli*** because it is **findable**: about **a thousand million per gram of faeces**, harmless in its common forms, a visible colony overnight on cheap jelly\n- Viruses and ***Cryptosporidium*** are what actually hurt people and neither is abundant or grows on jelly, so **the test looks for the doorway rather than the enemy** -- and is more sensitive for doing so, because the flag is commoner than the danger\n- So all three lessons are one sentence: the sand filter is sized by keeping the micro-filter clear, the chlorine by the demand the filters hand it, and the plant by **a floor nobody can measure past**. **Nothing in a water plant is trying to make the water safe on its own**\n- **Still standing:** counting is treated here as exact, and it is not. Water truly at 5 per litre will sometimes put a dot on a 100 mL filter and usually will not -- the same water tested ten times gives a scatter of answers, and **how much confidence a single zero really buys** is a question this level cannot reach.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 36, Level 2", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- What a Clean Test Proves**\n\n**The takeaway.** A dot on the filter is a **colony** -- millions of germs grown overnight from one caught germ -- so counting the dots counts the germs, and there is no such thing as half a colony, so **the fewest germs a test can see = 1 colony / the litres tested** -- which makes the standard's *0 per 100 mL* a statement about **10 per litre**, not about zero. A drinker takes **2 litres a day** against the dish's tenth of one, so water that passes every routine test can still deliver **20 germs a day**. And the germ being counted is ***E. coli*** because it is **findable** -- a thousand million per gram of faeces and a visible colony overnight -- while the viruses and ***Cryptosporidium*** that actually hurt people are rarer and will not grow on jelly, so the test hunts the **doorway** rather than the enemy. Which closes the Big Idea: **nothing in a water plant is trying to make the water safe on its own**, and the barriers are stacked because the last thing in the line cannot tell good water from perfect water.\n\n**Summary Table:**\n| Idea | The Maths | What It Means |\n| --- | --- | --- |\n| the smallest reading | one dot, never half | the floor is a division |\n| the floor | 1 colony / litres tested | **10 per litre** at 100 mL |\n| so a pass means | fewer than 10 per litre | **not** none |\n| dish against drinker | 0.1 litres against 2 | the drinker samples **twenty times** more |\n| testing 10 mL instead | 1 / 0.01 | floor **100 per litre**, same words on the page |\n| why *E. coli* | 10⁹ per gram, a dot overnight | a flag for sewage, not the danger |\n\n**The one line to remember:** a water test cannot see below one germ in the bottle it was given, so *zero* on the report is always short for *fewer than one in this much water* -- and the only way to lower that line is to test more water.\n\n**Big Idea 36 is complete at Level 2.**"
        }
    };
}
