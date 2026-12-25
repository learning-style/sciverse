import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) companion to C34 "Plant Food Chemistry", and the lesson that
 * takes L2P34's efficiency apart.
 *
 * C34 is about what a farmer puts ON the field. Big Idea 9 owns the bag -- L2C9 the
 * N-P-K percentages, L3C9 the oxide numbers -- and Big Idea 19 owns how much to spread
 * and where the surplus goes. What nothing owns is what comes in with the WATER, which
 * is where C19's salinity slider gets its salt from.
 *
 * The chemistry is a mass balance on a dissolved solid, and it needs one asymmetry:
 *
 *   water leaves a field as vapour and the salt cannot follow it
 *
 * So salt in = water applied x its concentration, and salt out = nothing, unless some
 * water is deliberately sent past the roots. 3,640 m3/ha of water at 500 mg/L brings
 * 1,820 kg of salt a hectare a year, which is 36 tonnes over twenty years.
 *
 * The fix is a LEACHING FRACTION: at steady state the share of applied water that must
 * drain below the roots is (salt in the water) / (salt the drainage can carry) =
 * 500 / 2,500 = 0.20. That puts a CEILING on useful efficiency at 1 - 0.20 = 80%, and
 * L2P34's drip at 90% is already past it -- so the previous lesson's advice has a limit
 * its own arithmetic could not see.
 *
 * Frame of reference: concentrations are milligrams of dissolved salt per litre of
 * water, and 'in' and 'out' are in and out of the root zone.
 *
 * Still standing: the 2,500 mg/L the drainage may carry is a property of the crop, not
 * of the field, and this lesson does not say where the drainage goes -- which is a real
 * problem, because it has to go somewhere and it is saltier than it started.
 */
export function getL2C34Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P34 left you with a rule that sounds unarguable: get a bigger share of the water to the roots, and the same allocation grows more food.\n\nIt is true, and there is something it cannot see, because it treated the irrigation water as **water**.\n\nIt is not. It is a **solution** -- water with things dissolved in it. River water and well water both carry dissolved **salts**, picked up from every rock they have run over. C19's soil had a **Salinity** dial and told you that too much salt damages roots. It never said where the salt came from.\n\nYour dials are **Salt in the Water** and **Years of Irrigating**.\n\nA field is irrigated with water carrying **500 milligrams of dissolved salt in every litre** -- perfectly ordinary water, which you could drink. Over the season the crop uses it all up, through its leaves and off the soil surface.\n\n**What happens to the salt?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "It stays. Water leaves as vapour and the salt cannot evaporate with it, so every gram that arrives is still in the field.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "It leaves with the water. The salt is dissolved in it, so wherever the water goes the salt goes too.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**It would, if the water left as water. It does not -- it leaves as vapour.**\n\nThis is the asymmetry the whole lesson rests on, and you have seen it before in a kitchen. Boil a pan of salty water dry and you do not get an empty pan: you get **salt**. The water went into the air and the salt could not follow, because **evaporating means a single water molecule breaking away from the liquid** and a dissolved salt has no way to do that.\n\nA field does exactly that, slowly, all summer:\n\n| | **leaves the field** | **takes the salt with it?** |\n| --- | --- | --- |\n| **evaporation** from the soil | as vapour | **no** |\n| **transpiration** through the leaves | as vapour | **no** |\n| the harvest | as grain | a trace |\n| **drainage** below the roots | as liquid | **yes** |\n\nThree of the four routes out of a field are closed to salt. Only the last one is open, and that is the one L2P34 was trying to get rid of -- it called it waste.\n\nSo a well-run irrigated field is a **salt trap**, and the better the irrigation, the better the trap.",
            options: [
                { id: 'cont', label: "How much salt are we talking about?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**More than anybody expects, and the sum is one multiplication.**\n\nThe frame of reference first. A **concentration** is how much of something is dissolved in a given amount of water, here in **milligrams per litre** (mg/L). And *in* and *out* below mean into and out of the **root zone** -- the top of the soil where the roots actually are.\n\nThe only awkward step is the unit, so do it once:\n\n**500 mg/L is 500 grams in every 1,000 litres, which is 500 g in a cubic metre**\n\n(because a cubic metre **is** 1,000 litres). So a cubic metre of this water carries half a kilogram of salt.\n\nNow take L2P34's sprinkler farm, which pumped **3,640 cubic metres** on each hectare:\n\n**salt arriving = water applied x concentration**\n**3,640 m³ x 0.5 kg/m³ = 1,820 kg per hectare per year**\n\n**Nearly two tonnes of salt a hectare, every year, from water clean enough to drink.**\n\nAnd almost none of it leaves. Keep going:\n\n| **after** | **salt delivered to one hectare** |\n| --- | --- |\n| 1 year | 1,820 kg |\n| 10 years | 18,200 kg |\n| 20 years | **36,400 kg** -- over thirty tonnes |\n\nThe root zone of a hectare -- the top **60 cm** of soil -- weighs about **8,400 tonnes**. Thirty-six tonnes of salt in it comes to about **0.43%** by mass, and sensitive crops start to suffer at around half that. **This field has perhaps a decade.**\n\nThat is not a hypothetical. It is why there are bare white fields in irrigated valleys all over the world, and why some of the oldest farmland on Earth, in Mesopotamia, was abandoned four thousand years ago for exactly this reason.",
            options: [
                { id: 'work', label: "So what stops it?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Only one thing can: sending water past the roots on purpose.**\n\nDrainage is the single route out of a field that salt can use. So a farmer who wants to keep farming has to apply **more** water than the crop needs, and let the surplus sink below the root zone carrying salt with it.\n\nThat deliberate surplus has a name: the **leaching fraction** -- the share of the applied water that is sent past the roots to wash salt down and out.\n\nHow big must it be? Think about what has to be true if the field is to stay the same year after year:\n\n**the salt going out each year must equal the salt coming in**\n\nSalt comes in dissolved in all the water applied. Salt goes out dissolved in the small amount that drains. So the drainage has to be **saltier** than the irrigation water -- it has to carry the same total in a smaller volume.\n\nHow much saltier it is allowed to get is set by the crop, because that drainage water is sitting in the soil on its way down. Say the crop can stand **2,500 mg/L** around its roots. Then:\n\n**leaching fraction = salt in the water / salt the drainage may carry**\n**= 500 / 2,500 = 0.20**\n\n**One fifth of the applied water must go past the roots and never feed anything.**\n\nCheck it. Apply 1,000 litres: 200 drain away and 800 go to the crop. The salt that came in with all 1,000 litres is 500 g; it leaves in those 200 litres, so the drainage is 500 g in 200 L = **2,500 mg/L** exactly. The books balance, which is what steady state means -- L2C33's idea again, now with salt instead of carbon.\n\nAnd now look back at what L2P34 was asking for:\n\n| | | |\n| --- | --- | --- |\n| water that must drain away | **20%** | to carry the salt out |\n| so water that may reach the crop | **80%** | at the very most |\n| drip irrigation | **90%** | **above the ceiling** |\n\n**L2P34's best answer is past the limit.** Not because drip is bad -- it is the best tool there is -- but because the previous lesson was counting one thing, and the water was carrying two.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Your turn.** A farmer's well water carries **800 mg/L** of dissolved salt. The crop can stand **2,000 mg/L** around its roots.\n\n**What leaching fraction does this field need, and what does that do to the best possible efficiency?**",
            options: [
                { id: 'right', label: "0.40 — because 800 ÷ 2,000 = 0.4 — so at most 60% of the applied water may reach the crop.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'flip', label: "2.5, because 2,000 ÷ 800 = 2.5, so two and a half times the water must drain away.", nextNodeId: 'math_wrong' },
                { id: 'sub', label: "1,200 mg/L, because 2,000 − 800 = 1,200 is the room the crop has left.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**800 / 2,000 = 0.40, so 40% must drain and at most 60% can reach the crop.**\n\n**Answering 2.5** has the ratio upside down, and the check that catches it is the one L2P34 used: decide what kind of answer you want first. A **fraction of the applied water** cannot be bigger than 1 -- you cannot drain two and a half times what you put on. Whenever a share comes out above 100%, the division went the wrong way round.\n\n**Answering 1,200 mg/L** subtracted where the question needed a ratio, and the giveaway is the **unit**. The question asked for a fraction -- a share, with no units at all -- and 1,200 mg/L is a concentration. Carrying the units through is enough to disqualify it without knowing any farming, which is the habit L2C22 made its own.\n\nNow look at what the right answer costs this farmer. Saltier water means a **bigger** share has to be thrown past the roots:\n\n| **salt in the water** | **leaching fraction** | **best possible efficiency** |\n| --- | --- | --- |\n| 250 mg/L | 0.125 | 87% |\n| 500 mg/L | 0.20 | 80% |\n| 800 mg/L | **0.40** | **60%** |\n| 1,000 mg/L | 0.50 | 50% |\n\n**The quality of the water decides how much of it you are allowed to use well.** A farm with salty water is paying twice -- once for the extra water, and once in the land that water is no longer irrigating.",
            options: [
                { id: 'retry', label: "Divide the water's salt by what the drainage may carry.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture draws the root zone of one hectare with the salt that has built up in it, year by year. The water arrives at the top and leaves as vapour; the salt it brought stays behind and the pile grows. A crop stands in the field and tells you how it is doing.\n\nThings worth doing:\n\n- Start at **500 mg/L** and run **Years of Irrigating** from 1 to 30. The pile climbs in a **straight line**, because the same amount arrives every year and nothing leaves. **Nothing about this is a surprise and that is the point** -- it is arithmetic, not bad luck\n- Watch the crop. It is fine, then it is struggling, then the field is bare, and no single year did anything different from the one before it\n- Now move **Salt in the Water**. At **250 mg/L** the field lasts about twice as long; at **1,000** it is finished in a few years. **The concentration multiplies every year equally**, so it moves the date of failure and never the shape of the line\n- Find the setting where the field crosses into trouble in **under 5 years**. It takes about **950 mg/L**, which is still water many wells supply -- there are farms in exactly that position now\n- And read the leaching line underneath. At 500 mg/L it says **0.20**, and the best possible efficiency is **80%**. Push the salt up and watch that ceiling come down, which is the number L2P34 never knew it needed",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Checkpoint.** A farm switches from sprinklers at **55%** to drip at **90%**, and the drip is installed perfectly -- almost every drop that leaves the emitter is taken up by a root.\n\nThe water carries **500 mg/L**, so the field needs a leaching fraction of **0.20**.\n\n**What happens to this field over the next ten years, and what should the farmer do?**",
            options: [
                { id: 'right', label: "The salt builds up faster than before, because almost nothing is draining past the roots to carry it away. The farmer must deliberately over-water now and then — a flush — even though it looks like waste.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'wrong', label: "The field improves. Drip applies far less water, so far less salt arrives, and the salt problem gets smaller along with the water bill.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Less salt arrives, and even less of it leaves. The second effect is the bigger one.**\n\nDo both sums rather than one. The crop still needs its 200 mm, so:\n\n| | **applied** | **salt in** | **drains past the roots** | **salt out** |\n| --- | --- | --- | --- | --- |\n| sprinkler, 55% | 3,640 m³ | **1,820 kg** | some of the 45% lost | a share of it |\n| drip, 90% | 2,220 m³ | **1,110 kg** | almost none | **almost none** |\n\nThe drip field does receive 710 kg less salt a year. It also stops exporting any, and **a field that imports 1,110 kg and exports nothing is in worse trouble than one that imports 1,820 kg and washes a good deal of it through.**\n\nThat is the uncomfortable shape of this Big Idea. The water the sprinkler wasted was doing two jobs and only one of them was visible: it wasted water, **and it flushed the root zone**. Remove it and you have to put the second job back on purpose.\n\nSo the answer is not to go back to sprinklers. It is to keep the drip and **flush deliberately** -- apply extra water at intervals, or irrigate heavily once before planting, so that the leaching fraction happens by design instead of by accident. The water looks wasted on the day and it is the reason the field is still a field in twenty years.\n\n**An efficiency measured against one thing is not an efficiency.** L2P34 measured water reaching roots and scored drip at 90%. Measure it against *keeping the field alive* and 90% is a failing grade.",
            options: [
                { id: 'retry', label: "The waste was doing a second job.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- and the reason is worth stating as a rule, because it is not only about farms.**\n\n| | **applied** | **salt in** | **salt out** |\n| --- | --- | --- | --- |\n| sprinkler, 55% | 3,640 m³ | 1,820 kg | a good share of it |\n| drip, 90% | 2,220 m³ | **1,110 kg** | **almost none** |\n\nThe drip field takes in 710 kg less salt and exports almost none, and the second effect beats the first. The water the sprinkler wasted was doing **two** jobs: it was lost, and it flushed the root zone. Only the first was being measured.\n\n**An efficiency measured against one thing is not an efficiency.** L2P34 scored drip at 90% against water reaching roots. Score it against *keeping the field able to grow anything* and the 90% is the problem.\n\nThe fix is not to go back to sprinklers -- that wastes water to achieve a flush that could be done deliberately in a fraction of it. It is to keep the drip and **flush on purpose**: a heavy irrigation before planting, or extra water at intervals, so the leaching fraction arrives by design.\n\nAnd there is one more sum, which is the honest end of this lesson. The flush water leaves the field **carrying all that salt**, at 2,500 mg/L -- five times saltier than it arrived. It has to go somewhere, and where it goes is a drain, a river, or the groundwater that the next farm downstream is pumping.\n\n**Nothing in this lesson destroyed any salt.** It was moved, which is C34's own nutrient-cycle point and L2C33's conservation of mass: the field is saved by exporting its problem. Dealing with the export is a harder question than any of the arithmetic here, and it is why irrigation schemes are built with drainage systems from the start, or regretted.",
            options: [
                { id: 'disc', label: "The waste was doing a second job!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out what L2P34's irrigation water was carrying.**\n\n- Irrigation water is a **solution**, not water. River and well water carry dissolved **salts** -- this is where C19's salinity came from\n- **Water leaves a field as vapour and salt cannot follow**, because evaporating is one molecule breaking away from the liquid. Boil a salty pan dry and the salt is still there\n- Of the four ways out of a field -- **evaporation**, **transpiration**, harvest and **drainage** -- only drainage carries salt. **A well-run irrigated field is a salt trap**\n- **500 mg/L is 500 g in every cubic metre**, because a cubic metre is 1,000 litres\n- **salt arriving = water applied x concentration.** 3,640 m³ x 0.5 kg/m³ = **1,820 kg a hectare a year**, from water clean enough to drink\n- Over 20 years that is **36 tonnes** in a root zone weighing 8,400 -- about **0.43%** by mass, and sensitive crops suffer at half of it\n- The only cure is to send water past the roots **on purpose**: the **leaching fraction**\n- **leaching fraction = salt in the water / salt the drainage may carry** = 500 / 2,500 = **0.20**, and the check is that the books balance -- 500 g arriving in 1,000 L leaves in 200 L at exactly 2,500 mg/L\n- So **the best possible efficiency is 1 - the leaching fraction = 80%**, and **drip at 90% is already past it**\n- Saltier water lowers the ceiling fast: at **800 mg/L** the fraction is **0.40** and the ceiling **60%**. **The quality of the water decides how much of it you may use well**\n- **The water the sprinkler wasted was doing two jobs** and only one was measured. Switch to drip and the flushing has to be put back deliberately\n- **An efficiency measured against one thing is not an efficiency**\n- **Still standing:** the 2,500 mg/L a crop can stand belongs to the crop rather than to the field, and this lesson never says where the drainage **goes**. It leaves five times saltier than it arrived, and it goes into a river or into the groundwater the next farm is pumping. Nothing here destroyed any salt -- the field was saved by exporting its problem.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Level 2 chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- The Salt Left Behind!**\n\nC19 had a salinity dial. This lesson says where the salt comes from, how fast, and what it costs to stop.\n\n**Summary Table:**\n| Idea | The Maths | What It Means |\n| --- | --- | --- |\n| Water leaves, salt stays | vapour carries no salt | A field is a **salt trap** |\n| Salt arriving | water x concentration | **1,820 kg** a hectare a year |\n| It only adds up | 20 years x 1,820 | **36 tonnes**, about 0.43% of the soil |\n| The only way out | **drainage** | So some water must be sent past the roots |\n| Leaching fraction | 500 / 2,500 = **0.20** | One fifth, by design |\n| The efficiency ceiling | 1 - 0.20 = **80%** | **Drip's 90% is past it** |\n\n**The one line to remember:** the sprinkler's waste was doing two jobs, and the moment you take the waste away you have to put the second job back on purpose -- because **an efficiency measured against one thing is not an efficiency**.\n\n**Next in Level 2:** B34, and the same mistake made with a pest spray."
        }
    };
}
