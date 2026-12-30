import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 37, biology. The synthesis lesson.
 *
 * B37 said the body uses TWO storage systems and asked why, which is exactly the right
 * question and it never answered it. This answers it with one division:
 *
 *   how long a store lasts = energy in it / how fast you spend it
 *
 * The glycogen figure is inherited rather than invented: L2B21 already states about 500 g
 * of glycogen, so this lesson keeps it. 500 g x 17 kJ/g = 8,500 kJ against 12 kg of fat
 * at 37 kJ/g = 444,000 kJ -- a factor of 52.
 *
 * Then the fact that makes the comparison far worse than it looks, and which nothing else
 * in the curriculum says: glycogen is stored WITH ABOUT THREE GRAMS OF WATER PER GRAM. So
 * as actually carried it is 17/4 = 4.25 kJ/g, and fat is not twice as dense but EIGHT AND
 * A HALF TIMES. Holding the whole 444,000 kJ as glycogen would need 26 kg of glycogen and
 * 78 kg of water -- 104 kg where 12 kg of fat does the job, so the person would weigh
 * 92 kg more.
 *
 * The close ties the Big Idea. L2P37's mountain is dreadful per kilogram and nobody
 * carries it; L2C37's cell is 900 times better and must be carried; the body must carry
 * its store everywhere AND is the only one of the three that keeps two. That it pays a
 * real price to keep 500 g of the worse store means the worse store is buying something
 * density cannot -- which is what Level 3 goes after.
 *
 * Frame of reference: every store is measured as the body actually carries it, water
 * included, not as a dry chemical in a jar.
 *
 * Still standing: this says fat is the slow store and never says how slow, or why. There
 * is a hard ceiling on how fast fat can be delivered and nothing here gives it a number,
 * which is the whole reason the 500 g of glycogen is worth 2 kg of extra body weight.
 */
export function getL2B37Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "B37 told you the body keeps **two** energy stores and asked why. It is the right question and the lesson moved on without answering it.\n\nHere they are, with numbers. **Fat** gives about **37 kilojoules per gram**. **Glycogen** -- the body's stored carbohydrate, which L2B21 counted at about **500 grams** -- gives about **17**.\n\nSo fat is more than twice as good per gram, and the body carries **twelve kilograms** of it against half a kilogram of the other.\n\nYour dials are **How Much Fat You Carry** and **How Hard You Are Working**, and the picture is the two stores side by side.\n\n**Why keep any glycogen at all?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "There must be something glycogen does that fat cannot — speed of release, or working without oxygen. It is not being kept for its size.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "As a reserve. If the fat ever ran low the body would have something left to fall back on, which is what a second store is for.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**The fat does not run low. That is the one thing it never does.**\n\nDo the division. Twelve kilograms of fat at 37 kJ per gram is\n\n12,000 x 37 = **444,000 kilojoules**\n\nWorking hard -- cycling, say -- a body spends about **60 kJ a minute**. So:\n\n| | **energy** | **lasts** |\n| --- | --- | --- |\n| glycogen, 500 g | 8,500 kJ | **2.4 hours** |\n| fat, 12 kg | 444,000 kJ | **123 hours** |\n\nFive days of hard cycling. At rest it is weeks. **The store that runs out in an afternoon is the small one**, which is the opposite way round from a reserve.\n\nSo the glycogen is not a backup for the fat. If anything the fat is the backup -- except that the fat is also the main store, the long-term store and almost all of the total. The 500 g of glycogen is **2 percent** of the body's energy, and the body goes to considerable trouble to keep it.\n\nIt is worth asking what that 2 percent is buying, because it is not endurance.",
            options: [
                { id: 'cont', label: "What does it cost to keep?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**It costs more than the 17 against 37 suggests, because glycogen is not stored dry.**\n\nThis is the fact that changes the whole comparison. Glycogen is a chain of sugars, and sugars attract water. Every gram the body stores comes with about **three grams of water** bound to it.\n\nFat does not. A fat droplet is stored almost dry.\n\nSo compare what the body is actually **carrying**, which is the only fair comparison:\n\n| | **energy per gram of chemical** | **grams carried per gram** | **energy per gram carried** |\n| --- | --- | --- | --- |\n| glycogen | 17 kJ | **4** (1 glycogen + 3 water) | **4.25 kJ** |\n| fat | 37 kJ | **1** | **37 kJ** |\n\n**Fat is not twice as good. It is eight and a half times as good**, once you weigh what you are really hauling about.\n\nAnd the division that runs the rest of this lesson is the ordinary one:\n\n**how long a store lasts = energy in it / how fast you spend it**\n\nThat is the same shape as L2P37's lake, which lasts 5 hours at full output, and the same shape as a phone battery's hours of screen time. **Every store has a size and a drain, and only their ratio is a time.**",
            options: [
                { id: 'cont', label: "So what would the all-glycogen body weigh?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Ninety-two kilograms more. The person could not stand up.**\n\nTake the same 444,000 kJ and try to hold it as glycogen instead of fat. At 17 kJ per gram of glycogen you need\n\n444,000 / 17 = **26,100 grams** of glycogen\n\nand that comes with three times its own weight in water:\n\n26.1 kg of glycogen + **78.3 kg of water** = **104 kilograms**\n\nagainst the **12 kilograms** of fat that holds the identical energy.\n\n| | **as fat** | **as glycogen** |\n| --- | --- | --- |\n| energy held | 444,000 kJ | 444,000 kJ |\n| stuff carried | **12 kg** | **104 kg** |\n| the difference | | **+92 kg on the person** |\n\nThat is why the long-term store is fat and why it could not be anything else. A body that stored its winter in carbohydrate would have to carry a second body around to do it.\n\n**And yet the 500 g of glycogen is still there.** Costing, with its water, two whole kilograms of body weight -- for 2 percent of the energy. Nobody designs that by accident.",
            options: [
                { id: 'cont', label: "Let me see what the dials do", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Two people set out to walk a long way.**\n\nOne carries **8 kilograms** of fat, the other **20**. Both walk at a pace costing **25 kilojoules a minute**. Both start with the usual **500 grams** of glycogen.\n\n**Which of the two stores decides how far each of them can walk?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "The glycogen, for both — it runs out in a few hours, and after that there is nothing left to walk on.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "The fat, for both — 8 kg is 296,000 kJ and lasts 197 hours against the glycogen's 5.7, so the glycogen is a rounding error over a long walk.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The glycogen runs out in under six hours and the walk carries on for a week.**\n\n| | **8 kg of fat** | **20 kg of fat** | **500 g of glycogen** |\n| --- | --- | --- | --- |\n| energy | 296,000 kJ | 740,000 kJ | 8,500 kJ |\n| at 25 kJ/min | **197 hours** | **493 hours** | **5.7 hours** |\n\nAt a walking pace the glycogen is **2.8 percent** of what the smaller person is carrying and **1.1 percent** of the larger. Over a long walk it is a rounding error, and the thing that decides the distance is the fat -- which is exactly what a long-term store should do.\n\nSo why does running out of it feel like anything at all?\n\nBecause *running out of glycogen* is not the same as *running out of energy*. Walkers do not fall over after six hours. But ask them to **run** and you will find they cannot, and the 440,000 kJ of fat they are still carrying does nothing about it.\n\n**The two stores are not two sizes of the same thing.** One of them is answering a question the other cannot, and this lesson has not yet asked what it is.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Right -- at a walking pace the glycogen is a rounding error.**\n\n| | **8 kg of fat** | **20 kg of fat** | **500 g of glycogen** |\n| --- | --- | --- | --- |\n| energy | 296,000 kJ | 740,000 kJ | 8,500 kJ |\n| at 25 kJ/min | **197 hours** | **493 hours** | **5.7 hours** |\n\nIt is **2.8 percent** of the smaller walker's total. The fat decides the distance, which is exactly what a long-term store should do.\n\nSo why does running out of glycogen feel like anything at all? Because *running out of glycogen* is not *running out of energy*. Walkers do not fall over after six hours -- but ask them to **run** and they cannot, and the 440,000 kJ of fat still strapped to them does nothing about it.\n\n**The two stores are not two sizes of the same thing.** One is answering a question the other cannot, and this lesson has not yet asked what it is.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **the two stores drawn side by side on one scale of weight**: a small block for the glycogen with the water bound to it shaded pale above the glycogen itself, and a much larger block for the fat. The row underneath gives the hours each lasts at the pace you have dialled.\n\nThings worth doing:\n\n- Start at **12 kg** of fat and **60 kJ/min**: glycogen **2.4 hours**, fat **123 hours**. The glycogen block is a sliver against the fat\n- Watch the glycogen block while you move the **fat** dial. **It does not move at all** -- the body's glycogen is set by the size of its liver and muscles, not by how much fat it is carrying\n- Drop the pace to **10 kJ/min**, which is about sitting still. The fat reaches **740 hours** -- thirty-one days -- while the glycogen reaches 14. The gap is always **52 to 1**, because both are being divided by the same pace\n- Take the fat down to **5 kg** and the pace to its hardest, **100 kJ/min**. Even then the fat lasts **31 hours** against the glycogen's **1.4** -- a hard day's work cannot empty the fat of the leanest body on the dial\n- Look at the shaded part of the glycogen block at any setting. **Three quarters of what that store weighs is water**, and none of the water holds any energy",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**A cyclist eats a large plate of pasta the night before a race and gains 1.6 kilograms by morning.**\n\nShe has not gained fat -- nobody gains 1.6 kg of fat overnight, which would take 59,000 kJ of surplus food. She has topped up her **glycogen**, from about 100 g to the full 500.\n\n**Where did the 1.6 kilograms come from, and how much extra energy did she actually store?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "It is 1.6 kg of glycogen, so she stored 1,600 x 17 = 27,200 kJ — about seven hours of racing.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "400 g of glycogen and 1.2 kg of water that came with it. The extra energy is 400 x 17 = 6,800 kJ, under two hours — and three quarters of the weight gain holds none of it.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Only a quarter of it is glycogen. The rest is the water that came with it.**\n\nShe went from 100 g to 500 g, which is **400 g of glycogen** -- and at three grams of water each, that drags in **1,200 g of water**. 400 + 1,200 = **1.6 kg** on the scales.\n\n| | |\n| --- | --- |\n| glycogen added | **400 g** |\n| water added with it | **1,200 g** |\n| weight gained | **1.6 kg** |\n| energy added | 400 x 17 = **6,800 kJ** |\n| at 60 kJ/min that is | **1.9 hours** |\n\nSo she is carrying 1.6 kg more and has bought under two hours. Measured per kilogram gained that is **4,250 kJ/kg**, against the **37,000 kJ/kg** her fat already manages -- she has added the worst store in her body on purpose, the night before a race she wants to be light for.\n\n**And it is still the right thing to do**, which is the whole point. Every cyclist does it and every coach recommends it. A store that is nearly nine times heavier per unit of energy, deliberately topped up by an athlete counting grams, is not being kept for its size.\n\nIt is being kept for something the fat cannot do -- and this lesson has measured everything about these two stores **except that**.",
            options: [
                { id: 'cont', label: "See what the three lessons add up to", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- and the last clause is the one that matters.**\n\n| | |\n| --- | --- |\n| glycogen added | **400 g** |\n| water added with it | **1,200 g** |\n| weight gained | **1.6 kg** |\n| energy added | 400 x 17 = **6,800 kJ** |\n| at 60 kJ/min that is | **1.9 hours** |\n\nMeasured per kilogram gained that is **4,250 kJ/kg**, against the **37,000 kJ/kg** her fat already manages. She has deliberately added the worst store in her body, the night before a race she wants to be light for.\n\n**And it is the right thing to do.** Every cyclist does it; every coach recommends it. A store nearly nine times heavier per unit of energy, topped up on purpose by an athlete counting grams, is not being kept for its size.\n\nIt is being kept for something the fat cannot do -- and this lesson has measured everything about these two stores **except that**.",
            options: [
                { id: 'cont', label: "See what the three lessons add up to", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**Three stores, and the same question answered three different ways.**\n\n| | **energy per kg** | **who carries it** | **so it is** |\n| --- | --- | --- | --- |\n| L2P37's lake, 500 m up | **1.4 Wh** | nobody -- it is a mountain | the cheapest store there is |\n| L2C37's phone cell | **250 Wh** | your pocket | 180 times better, and it has to be |\n| fat | **10,300 Wh** | every step you take | the densest of the three |\n\nThe mountain is forty times worse than a battery was in the Stone Age, and it does not matter, because nothing has to pick it up. The battery is 900 times better than lifted water and it still has to be, because a phone is in a pocket. **Fat beats both of them, by a factor of forty over the battery**, because a body has to carry its entire winter up every staircase it climbs.\n\nSo the Big Idea's answer at this level is a single sentence: **a store is chosen by what has to carry it**, and the ranking changes completely depending on the answer.\n\n**What you found**\n\n- **how long a store lasts = energy in it / how fast you spend it** -- the same division as L2P37's lake at full output and a phone's screen time\n- Fat at **37 kJ/g** against glycogen at **17**, and the body carries **12 kg** of one and **500 g** of the other: **444,000 kJ** against **8,500**, a factor of **52**\n- Glycogen is stored with about **three grams of water per gram**, so as carried it is **4.25 kJ/g** and **fat is eight and a half times denser**, not twice\n- Holding the whole 444,000 kJ as glycogen would take 26 kg of glycogen and **78 kg of water** -- **104 kg** where 12 kg of fat does it, so the person would weigh **92 kg more**\n- The fat never runs out: **123 hours** of hard work against the glycogen's **2.4**, and at a walking pace the glycogen is **1 to 3 percent** of the total\n- A cyclist loading carbohydrate gains **1.6 kg** for **6,800 kJ** -- three quarters of it water, **4,250 kJ per kilogram gained** against fat's 37,000 -- and does it on purpose\n- So the 500 g of glycogen is not a reserve and not a backup. **It is being kept for something density cannot buy**, and every number in this lesson is about density\n- **Still standing:** this says fat is the slow store and never says **how slow**, or why. There is a hard ceiling on how fast fat can be delivered, and the whole case for carrying two kilograms of glycogen and water rests on a number this lesson does not have",
            options: [
                { id: 'done', label: "Complete Level 2 Biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- The Body's Two Fuel Stores**\n\n**The takeaway.** A store's life is **energy divided by how fast you spend it**, and by that measure the body's two stores are not close: **12 kg of fat is 444,000 kJ** and lasts 123 hours of hard work, while **500 g of glycogen is 8,500 kJ** and lasts 2.4. Worse, glycogen is stored with **three grams of water per gram**, so as actually carried it holds **4.25 kJ/g** against fat's 37 -- **eight and a half times** worse -- and storing the whole 444,000 kJ that way would add **92 kilograms** to the person. Yet the glycogen is still there, and a cyclist will deliberately add **1.6 kg** of it and its water the night before a race to buy under two hours. A store that bad, kept on purpose by someone counting grams, **is not being kept for its size** -- which is the question Level 3 has to answer.\n\n**Summary Table:**\n| Idea | The Maths | What It Means |\n| --- | --- | --- |\n| the division | energy / rate of spending | a size and a drain make a time |\n| fat | 12,000 g x 37 kJ/g | **444,000 kJ**, 123 hours |\n| glycogen | 500 g x 17 kJ/g | **8,500 kJ**, 2.4 hours |\n| the hidden water | 3 g per g of glycogen | **4.25 kJ/g** as carried |\n| all of it as glycogen | 26 kg + 78 kg of water | **+92 kg** on the person |\n| carbohydrate loading | 1.6 kg for 6,800 kJ | the worst store, added on purpose |\n\n**How the three lessons answer the Big Idea.** **L2P37**: lifting water stores weight x height, and it is so weak that one home's evening is 36.7 tonnes up a 100 m hill -- but a mountain is the one container nobody has to carry, so it is also the cheapest store there is. **L2C37**: a battery label gives charge, and only charge x voltage is energy -- 14.8 Wh in a phone cell against **54 kg** of lifted water, because a chemical bond beats a position on a hill. **L2B37**: the body carries its store up every staircase, so it uses the densest thing it has -- and then keeps half a kilogram of something nine times worse anyway.\n\n**The one line to remember:** every store is judged per kilogram, and the ranking is decided entirely by **who has to carry it** -- a mountain carries itself, a phone goes in a pocket, and a body hauls its whole winter upstairs."
        }
    };
}
