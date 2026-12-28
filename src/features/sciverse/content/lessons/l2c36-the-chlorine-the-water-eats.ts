import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 36, chemistry.
 *
 * C36 said chlorine destroys the germs filters miss, and named the trade-off without
 * counting it: "too little and germs survive; too much and the water tastes like a
 * swimming pool." This counts it, and the count turns on a word C36 never used.
 *
 * Chlorine does not go looking for germs. It reacts with whatever it meets first, and
 * most of what it meets is dead leaf, soil and sewage -- the ORGANIC MATTER L2C31
 * measured as oxygen demand. So the dose that works is not the dose you add:
 *
 *   chlorine to add = what the water eats + what you want left over
 *
 * The eaten part is the chlorine demand, and it is a property of the WATER rather than
 * of the germs. Filtered water has a demand around 1.0 mg/L; raw river water around
 * 4.0. Wanting 0.5 mg/L of residual at the far end of the network therefore costs
 * 1.5 mg/L on filtered water and 4.5 on raw -- three times as much chlorine for exactly
 * the same protection.
 *
 * And the sting is that the extra chlorine does not merely cost money. Chlorine plus
 * organic matter makes trihalomethanes, so the dirtiest water takes the most chlorine
 * AND has the most for it to react with: the by-product grows with the product of the
 * two. That is why L2P36's filters are not only about germs -- they are there to make
 * the chemistry affordable.
 *
 * One works is carried the whole way: a town needing 7,500 m3 a day, which is L2P36's
 * own town.
 *
 * Still standing: the demand is treated as a single number that the water either has or
 * has not, when it is really a reaction that takes time -- most of it is spent in the
 * first half hour and a little goes on for days, which is why a works measures the
 * residual at the far end of the network and not at the tank. And nothing here says how
 * long the chlorine needs to kill anything, only how much survives being eaten.
 */
export function getL2C36Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "C36 said chlorine finishes what the filters start, and then named a trade-off without counting it: **too little and germs survive; too much and the water tastes like a swimming pool.**\n\nSo how much is right? The honest answer starts somewhere unexpected.\n\nYour dials are **How Much the Water Eats** and **Residual Wanted**, and we are treating **L2P36's town** -- 50,000 people, **7,500 cubic metres a day**.\n\nHere is the question the dose really turns on. You tip chlorine into a tank of filtered river water. There are a few hundred bacteria in there, and an enormous amount of dissolved dead leaf, soil and washed-in muck.\n\n**What does the chlorine react with?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Whatever it meets first — and almost all of that is the dead leaf and soil, not the bacteria.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "The bacteria. That is what it is for, and a disinfectant is designed to seek out living things rather than waste itself on dirt.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Chlorine cannot tell a bacterium from a leaf.**\n\nIt is a small, violently reactive molecule, and it reacts with whatever it bumps into. A bacterium's outer wall is made of exactly the sort of carbon-and-nitrogen chemistry that dead leaf is made of, so to chlorine they look the same -- and there is vastly more leaf.\n\nPut it on a scale a tank can measure:\n\n| **in one litre of filtered river water** | |\n| --- | --- |\n| bacteria | a few hundred cells, weighing almost nothing |\n| dissolved organic matter | a few **milligrams** |\n\nThe germs are the point and they are a rounding error by weight. So the chlorine is spent almost entirely on the water itself, and only what is **left over** can go after anything living.\n\nThat has a name, and it is the number this lesson is about. The chlorine the water eats is its **demand** -- it is a property of **the water**, not of the germs in it.\n\nWhich means a plant cannot work out its dose by asking how dirty the germs are. **It has to ask how dirty the water is.**",
            options: [
                { id: 'cont', label: "So what is the sum?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Two words, and the dose is their sum.**\n\n**Demand** is the chlorine the water eats -- spent on dead leaf, soil and anything else that will react. It buys no protection at all.\n\n**Residual** is what is still floating about afterwards, unreacted, able to kill something. This is the part that matters, and a works wants it **at the far end of the network**, hours later and miles away, because that is where L3B31 showed the pipe walls live. Note what that reading is and is not: **a check, not a control.** It tells the works whether the dose was right; the only thing that puts chlorine in the water is the dose at the tank.\n\nSo:\n\n**chlorine to add = what the water eats + what you want left over**\n\nBoth parts are measured the same way, in **milligrams per litre**, which is also grams per cubic metre -- a convenience worth holding on to, because a works buys chlorine by the kilogram.\n\nAnd here are the demands, which are the figures a plant actually measures each morning:\n\n| **the water** | **demand, mg/L** |\n| --- | --- |\n| filtered, as L2P36 leaves it | **1.0** |\n| settled but not filtered | **2.5** |\n| straight from the river | **4.0** |\n\nThe condition to state now: **demand is a property of that water on that day.** Rain washes leaf litter off a catchment, so a river's demand can double after a storm -- and the works has to measure it again rather than look it up.",
            options: [
                { id: 'work', label: "Put the town through it.", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**The town wants 0.5 mg/L of residual at the far end of the network.**\n\nThat is the usual target, and it does not change with the water. What changes is what the water eats on the way.\n\n| **the water** | **working** | **dose** |\n| --- | --- | --- |\n| filtered | 1.0 + 0.5 | **1.5 mg/L** |\n| settled only | 2.5 + 0.5 | **3.0 mg/L** |\n| straight from the river | 4.0 + 0.5 | **4.5 mg/L** |\n\n**Three times the chlorine for exactly the same protection**, and the difference is nothing to do with germs. It is what the water was carrying.\n\nNow turn milligrams per litre into the sack the works orders. A milligram per litre is a **gram per cubic metre**, and the town takes **7,500 cubic metres a day**:\n\n| | **chlorine a day** |\n| --- | --- |\n| filtered, 1.5 g/m³ | 1.5 x 7,500 = 11,250 g = **11 kg** |\n| raw river, 4.5 g/m³ | 4.5 x 7,500 = 33,750 g = **34 kg** |\n\n**23 kilograms a day, every day, bought and handled and paid for** -- entirely because the water was not filtered first.\n\nSo L2P36's filters were never only about germs. **They are what makes the chemistry cheap.**",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A storm washes leaf litter into the river and the demand of the filtered water doubles, from 1.0 to 2.0 mg/L.**\n\nThe works still wants **0.5 mg/L** of residual at the far end.\n\n**What happens to the dose?**",
            options: [
                { id: 'right', label: "It goes from 1.5 to 2.5 mg/L — the demand rose by 1.0 and the whole of that rise lands on the dose, because the residual wanted did not change.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'double', label: "It doubles too, from 1.5 to 3.0, because the dose is proportional to how dirty the water is.", nextNodeId: 'math_wrong' },
                { id: 'same', label: "It stays at 1.5. The works measures the residual at the far end, so it already accounts for whatever the water does on the way.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**2.5 mg/L, and the first wrong answer is the interesting one.**\n\nThe sum is an **addition**, not a multiplication. 2.0 + 0.5 = 2.5. The demand doubled; the dose went up by **two thirds**, because half a milligram of the old dose was never demand in the first place.\n\n| | **demand** | **residual** | **dose** |\n| --- | --- | --- | --- |\n| before the storm | 1.0 | 0.5 | **1.5** |\n| after | **2.0** | 0.5 | **2.5** |\n| change | doubled | none | **+67%** |\n\nSo *the dose doubles* would have the works adding 3.0 and ending up with **1.0 mg/L** of residual -- twice what anyone wanted, and the taste complaints start.\n\n*It stays at 1.5* mistakes a measurement for a mechanism. Measuring the residual at the far end tells you **whether you got it right**; it cannot put chlorine into the water. If the demand rose and the dose did not, the residual simply arrives at **nothing**, and the far end of the network has no protection at all.\n\n**A reading is a check, not a control.** The thing the works turns up is the dose at the tank, and the reading miles away is how it finds out.",
            options: [
                { id: 'retry', label: "The demand adds on, it does not scale the dose.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is the **contact tank** at the works, with water flowing through it left to right. The chlorine added is drawn as a column at the inlet, split into the part the water **eats** and the part **left over** -- and only the left-over part is still there at the outlet, where the pipe to the town begins.\n\nThings worth doing:\n\n- Start at **filtered** water wanting **0.5 mg/L**: a dose of **1.5**, two thirds of it eaten, and **11 kg** of chlorine a day for the town\n- Step the eating dial up to **4.0 mg/L**, straight from the river. The eaten part swells while the left-over part does not move at all, and the daily sack goes to **34 kg**. **Same protection, three times the chlorine**\n- Go back to filtered and raise the **residual** dial instead. Now the top of the column grows while the eaten part stays still -- the two dials move two different parts of the same bar\n- Find the setting where more than **nine tenths** of the chlorine is eaten before it protects anything. It is **raw river water** with a residual of only **0.2 mg/L**: 4.0 eaten against 0.2 kept\n- And look for the cheapest honest way to get a big residual. It is not the residual dial -- it is the **eating** dial, because every milligram the filters remove is a milligram you never have to buy",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**A works on a dirty river has a choice, and it looks like a free one.**\n\nIt could spend millions on filters to drop the demand from 4.0 to 1.0. Or it could simply **add more chlorine** -- 4.5 mg/L instead of 1.5, about 23 extra kilograms a day, which is a small cost next to a filter plant.\n\nThe water would come out with the same 0.5 mg/L residual either way. The germs would be just as dead.\n\n**So what is wrong with just adding more chlorine?**",
            options: [
                { id: 'byproduct', label: "The chlorine and the organic matter react to make new chemicals, so the dirtiest water takes the most chlorine and has the most for it to react with — the by-products grow with both at once.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'taste', label: "The taste. Four and a half milligrams per litre is enough to taste, and people stop drinking tap water.", nextNodeId: 'checkpoint_wrong' },
                { id: 'runs', label: "The chlorine would run out before it reached the far end of the network, because there is so much more for it to react with on the way.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**What is wrong with it is what the chlorine turns the leaf litter into.**\n\nWhen chlorine reacts with dissolved organic matter it does not simply disappear. It makes new molecules -- a family called **trihalomethanes**, and others like them -- and they are the reason drinking water is regulated for chemistry as well as for germs. The limit in Britain is **100 micrograms per litre**.\n\nNow look at what makes them, because this is the part that bites:\n\n| **you need** | **and the dirty river has** |\n| --- | --- |\n| chlorine | **three times** as much, because of the demand |\n| organic matter to react with | **four times** as much |\n\n**Both of them at once.** The by-product does not go up three times or four times -- it goes up with the two multiplied together, which is why the water that most needs chlorinating is the water you can least afford to chlorinate hard.\n\n*The taste* is real and is a complaint rather than a hazard. *It would run out before the far end* has the arithmetic backwards: the 4.5 was **calculated** to leave 0.5 after the demand was paid, so it arrives exactly as planned.\n\nSo the filters are not an expensive alternative to chlorine. **They are what makes the chlorine safe to use** -- and that is the same shape L2P36 found, one stage existing to make the next one possible.",
            options: [
                { id: 'retry', label: "The by-product grows with both at once.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and it is the reason modern water treatment looks the way it does.**\n\nChlorine reacting with dissolved organic matter makes new molecules -- **trihalomethanes** chief among them -- and they are regulated in their own right, at **100 micrograms per litre** in Britain. So the works has two numbers to keep down and only one tap to turn.\n\n| **the dirty river needs** | **against the filtered water** |\n| --- | --- |\n| chlorine | **three times** as much |\n| organic matter for it to meet | **four times** as much |\n\n**Both at once**, so the by-product climbs with the two multiplied rather than with either alone. The water that most needs disinfecting is the water that can least afford a heavy dose.\n\nThat is why a plant's answer to a dirty river is almost never *more chlorine*. It is **take the organic matter out first** -- which is **coagulation**, adding a chemical that makes the tiny specks clump together until they are heavy enough to sink, then settling, then L2P36's filters. Every one of them removes the thing that both eats the chlorine and turns it into something unwanted.\n\nSo the chemistry closes the same way the physics did. **The filters are not a separate job from the disinfection; they are what makes the disinfection small enough to be safe.** Each stage is sized by what it hands the next one, and what L2P36's filters hand C36 is a demand of 1.0 instead of 4.0.",
            options: [
                { id: 'disc', label: "The filters are what make the chlorine safe!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You counted the trade-off C36 could only name.**\n\n- Chlorine **cannot tell a bacterium from a leaf**, and by weight almost everything it meets is dissolved dead leaf and soil. What the water eats is its **demand**; what survives to kill anything is the **residual**\n- **chlorine to add = what the water eats + what you want left over**, in milligrams per litre, which is also **grams per cubic metre**\n- Demands measured each morning: **1.0** filtered, **2.5** settled, **4.0** straight from the river. Wanting 0.5 at the far end therefore costs **1.5, 3.0 or 4.5 mg/L** -- **three times the chlorine for the same protection**\n- For a 7,500 m³ town that is **34 kg a day instead of 11**, every day, because the water was not filtered first\n- The sum is an **addition**: double the demand and the dose rises by **two thirds**, not twice. Doubling the dose would leave 1.0 mg/L of residual, twice what anyone wanted\n- A residual measured at the far end is **a check, not a control** -- it says whether the dose was right and cannot put any chlorine in\n- **Just dosing harder does not work.** Chlorine plus organic matter makes **trihalomethanes**, limited to **100 micrograms per litre**, and the dirty river needs three times the chlorine while offering four times the matter -- so the by-product climbs with the two **multiplied**\n- Which is why the answer to a dirty river is never a bigger dose but **taking the organic matter out first**: the filters are not a separate job from the disinfection, they are **what makes the disinfection small enough to be safe**\n- **Still standing:** demand is treated here as one number the water either has or has not, when it is really a reaction that takes **time** -- most of it spent in the first half hour and a little going on for days, which is why the works measures at the far end rather than at the tank. And nothing here says how **long** the chlorine needs to kill anything, only how much survives being eaten.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 36, Level 2 chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- The Chlorine the Water Eats**\n\n**The takeaway.** Chlorine cannot tell a bacterium from a leaf, so almost all of it is spent on the dissolved dead leaf and soil in the water -- that part is the **demand**, and only the **residual** left over protects anything, which makes the dose an addition: `what the water eats + what you want left over`. Filtered water has a demand of **1.0 mg/L** and raw river water **4.0**, so the same 0.5 mg/L of protection costs **1.5 or 4.5 mg/L** -- for a 7,500 m³ town, **11 kg a day against 34**. And simply adding more is not an option, because chlorine plus organic matter makes **trihalomethanes**: the dirty river needs three times the chlorine and offers four times the organic matter, so the by-product climbs with the two **multiplied**. Which is why L2P36's filters are not a separate job from the disinfection -- **they are what makes the disinfection small enough to be safe**.\n\n**Summary Table:**\n| Idea | The Maths | What It Means |\n| --- | --- | --- |\n| what chlorine reacts with | whatever it meets first | by weight, almost all of it is not germs |\n| the dose | demand + residual | an **addition**, not a scaling |\n| filtered against raw | 1.0 + 0.5 against 4.0 + 0.5 | **1.5 against 4.5 mg/L** |\n| in a sack | mg/L = g/m³, x 7,500 m³ | **11 kg a day against 34** |\n| doubling the demand | 2.0 + 0.5 | dose up **two thirds**, not twice |\n| why not just dose harder | **trihalomethanes**, limit 100 µg/L | three times the chlorine meets four times the matter |\n\n**The one line to remember:** the chlorine that protects you is only what is left after the water has eaten its fill -- so the cheapest way to get more of it is never to buy more chlorine, but to hand the tank cleaner water.\n\n**Next in Level 2:** B36, and what a clean test actually proves."
        }
    };
}
