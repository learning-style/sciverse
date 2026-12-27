import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 34, physics. Mechanism + Limit.
 *
 * L2P34 was built on one number it never explained: the crop needs 450 mm across a
 * season. Its still-standing line confessed the shape of the gap -- "it assumes every
 * millimetre reaching the roots is used by the crop, and that pushing the efficiency up
 * is always right."
 *
 * The removal is that 450 mm is not a property of the crop at all. A wet leaf in the sun
 * is a wet surface in the sun, and the water leaves because the energy has to go
 * somewhere. The derivation needs nothing new:
 *
 *   1 mm over 1 m2 is 1 kg of water
 *   evaporating 1 kg takes 2,400 kJ -- L2B5's own figure for sweat -- so 2.4 MJ per mm
 *   a growing season averages about 9 MJ/m2/day of net radiation
 *   9 / 2.4 = 3.75 mm a day, and 120 days of that is 450 mm
 *
 * So L2P34's borrowed constant is derived rather than invented, which is the L3B6 move
 * (41 cm3) and the L3C33 move (0.40) again. The crop does not drink; it is drained.
 *
 * The limit half is an amplification, and it is L3B21's algebra in a new place. Rain is
 * subtracted BEFORE the division, so water at the roots = need - rain, a difference of
 * two large numbers. The fractional changes differ by exactly need/(need - rain) =
 * 450/200 = 2.25, so a 1 MJ rise in the daily radiation -- 11% on the crop's need -- is
 * 25% more water to pump and takes a 500,000 m3 allocation from 225 hectares to 180.
 *
 * Frame of reference: every millimetre is a depth over one square metre of FIELD, and
 * "arrives" means arrives at the crop surface, not at the top of the atmosphere.
 *
 * Still standing: it treats the radiation as the only driver, when a dry wind can carry
 * water away faster than the energy budget alone allows -- which is why an oasis loses
 * more than its own sunlight can account for, taking the difference from the warm air
 * crossing it. And it assumes the crop is never short of water: a crop that runs dry
 * closes down and stops tracking the radiation at all, which is the one case where the
 * farmer's choices do change the demand.
 */
export function getL3P34Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P34 did all its arithmetic on one number and never said where it came from. **The crop needs 450 mm across a season.** Everything followed: subtract the rain, divide by the efficiency, and the hectares fall out.\n\nIt also admitted the weak point -- it assumed every millimetre reaching the roots is used by the crop, and that pushing the efficiency up is always right.\n\nThis lesson asks the simpler question underneath both. **Where does 450 come from?**\n\nYour dials are **Energy Arriving** and **Days in the Season**, and the picture is one square metre of a field under the sun.\n\nStart with what a leaf actually is. It is a thin wet surface, held out flat, in full sunlight, all day.\n\n**What decides how much water leaves it?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "The energy arriving. Evaporating water takes a fixed amount of energy, so the sunlight landing on the leaf sets how much can leave.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "The plant. It opens and closes its pores to take up what it needs, so the 450 mm is a property of that crop — a different crop would need a different amount.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**A crop does not drink. It is drained.**\n\nHere is the test that settles it. Grow wheat, barley and grass side by side in the same field, keep all three well watered, and measure what each one uses across a season.\n\nThey come out **within about 10% of each other**, and the differences that remain are mostly about how many days each one is green. Change the *weather* instead -- the same wheat in a hot bright summer against a cool cloudy one -- and the figure moves by **half as much again**.\n\n| | **changes the water used by** |\n| --- | --- |\n| swapping one well-watered crop for another | about **10%** |\n| a bright season instead of a dull one | **50%** and more |\n\nThat is the wrong way round if the plant is in charge, and exactly right if the sky is.\n\nThe reason is that a leaf is a **wet surface in the sun** and nothing about being alive exempts it. Energy lands on it. It has to go somewhere -- warming the leaf, warming the air, or tearing water molecules out of the liquid. **The third is by far the easiest**, so that is where most of it goes, and the water leaving is the receipt.",
            options: [
                { id: 'cont', label: "Then work out how much the energy can take.", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**A crop does not drink, it is drained -- and three numbers say by how much.**\n\nThe frame of reference first: every millimetre below is a **depth over one square metre of field**, and **arriving** means arriving at the crop's own surface, not at the top of the atmosphere.\n\n**One. A millimetre is a kilogram.** L2P34 already made this point -- 1 mm over 1 m2 is 1 litre, and a litre of water is 1 kg. The unit is a depth and a mass at the same time.\n\n**Two. Evaporating that kilogram costs 2,400 kJ.** This is not a new number either. **L2B5** used it for sweat: about **2,400 joules to evaporate a gram** of water at the temperature of a living surface, which is **2,400 kJ** -- **2.4 megajoules** -- for a kilogram. So:\n\n**2.4 MJ of energy for every millimetre of water**\n\n**Three. The energy that arrives.** Not all the sunlight falling on a field stays: some is reflected straight back off the leaves, and the warm surface radiates some away again. What is left is called the **net radiation**, and across a growing season in a temperate place it averages about **9 MJ per square metre per day**.\n\nNow divide:\n\n**9 MJ per day / 2.4 MJ per mm = 3.75 mm a day**\n\nand a 120-day season of that is\n\n**3.75 x 120 = 450 mm**\n\n**That is L2P34's number, and nothing about the crop went into it.** The 450 came out of the sky, the latent heat of water and a calendar. A hotter field gets a bigger number for the same wheat; a shaded one gets a smaller one.\n\nAnd the crop cannot opt out of it, which is the part that makes this a demand rather than a choice. The water leaves through the **stomata**, the pores in the leaf's surface that Big Idea 13 is about -- and **carbon dioxide uses the same pores**. Shutting them to save water shuts off the carbon the crop is built from, so a crop can stop using water only by ceasing to be a crop.",
            options: [
                { id: 'close', label: "Why not just close the pores and save the water?", nextNodeId: 'closing' },
                { id: 'work', label: "What does that do to L2P34's hectares?", nextNodeId: 'worked' }
            ]
        },

        closing: {
            id: 'closing',
            speaker: 'AI',
            content: "**Because the pores are the door for two things, and only one of them is water.**\n\nA leaf's surface is sealed with wax, and the gaps in it are the **stomata** -- the pores Big Idea 13 is about. Water leaves through them. **Carbon dioxide comes in through the same ones**, and carbon dioxide is what the crop is built from.\n\nSo closing them is not a saving, it is a stop:\n\n| | **water out** | **carbon in** |\n| --- | --- | --- |\n| open | high | high |\n| closed | low | **none** |\n\nAnd the energy does not go away when the door shuts. It still lands on the leaf, and with evaporation shut off it has only the two harder routes left -- heating the leaf and heating the air. A closed crop on a bright day runs **several degrees hotter** than an open one, which is how a thermal camera finds a thirsty field from the air before anything looks wrong from the ground.\n\n**So the crop can stop using water, and the price is that it stops being a crop.** That is why the figure is measured on a **well-watered** field: it is the demand, not the use, and a farmer who meets it is paying the sky's bill rather than the plant's.",
            options: [
                { id: 'back', label: "Back to the hectares.", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Here is where a small change in the sky turns into a large change on the farm.**\n\nL2P34's chain, with its own figures: the crop needs **450 mm**, the rain brings **250 mm**, so the roots need **200 mm** from the farmer, and at drip's **90%** that is **222 mm** to pump. A **500,000 m3** allocation then waters **225 hectares**.\n\nNow raise the net radiation by **one megajoule**, from 9 to 10. That is a brighter season, or a warmer one, or the same field thirty years later.\n\n| | **at 9 MJ** | **at 10 MJ** | |\n| --- | --- | --- | --- |\n| the crop needs | 450 mm | 500 mm | **+11%** |\n| the rain brings | 250 mm | 250 mm | no change |\n| the roots need | **200 mm** | **250 mm** | **+25%** |\n| so the farmer pumps | 222 mm | 278 mm | +25% |\n| and the allocation waters | **225 ha** | **180 ha** | **-20%** |\n\n**An 11% change in the sky is a 25% change in the pumping.** That is not a coincidence and it is not rounding. The rain is **subtracted first**, so what the farmer supplies is a **difference between two large numbers** -- and a difference moves faster than either of the numbers in it.\n\nThe factor is exactly the ratio of the two:\n\n**450 / 200 = 2.25**\n\nso every 1% on the crop's need is **2.25%** on the water that has to be found. L3B21 found the identical algebra in a cell: spend from a large pool into a small one and the fractional changes differ by exactly the ratio of the pools. **Here the large pool is what the crop wants and the small one is what the farmer is being asked for.**",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A hot, bright season: the net radiation runs at 12 MJ per square metre per day instead of 9.**\n\nThe season is still 120 days, the rain still brings 250 mm, the system is still drip at 90%, and the allocation is still 500,000 m3.\n\n**What happens to the 225 hectares?**",
            options: [
                { id: 'right', label: "It falls to about 129 hectares. The need goes to 600 mm, so the roots need 350 instead of 200 — a third more sun, but three quarters more water to find.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'third', label: "It falls by a third, to about 150 hectares, because the radiation went up by a third.", nextNodeId: 'math_wrong' },
                { id: 'same', label: "It does not change. The allocation is fixed in cubic metres, so it waters the same area however bright the season is.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**129 hectares, and the two wrong answers fail in opposite directions.**\n\n12 / 2.4 = 5 mm a day, so 120 days is **600 mm**. Take the rain off: 600 - 250 = **350 mm** at the roots, against 200 before. Divide by 0.90: **389 mm** to pump, which is 3,889 m3 a hectare, so 500,000 / 3,889 = **129 hectares**.\n\n*It falls by a third* applies the sky's change straight to the farm and forgets the subtraction. The radiation rose **33%** and the water to find rose **75%** -- and 75 / 33 is **2.25**, the same factor as before, because the ratio does not depend on how big the change is.\n\n*It does not change* is the more interesting mistake, because the allocation really is fixed. A water right is written in cubic metres, and nobody writes one in megajoules. **The licence does not move and the field's demand does**, so the same piece of paper waters less land in a hot year than a cool one, with nothing on the farm altered and no rule rewritten.\n\n| | **cool, 8 MJ** | **normal, 9 MJ** | **hot, 12 MJ** |\n| --- | --- | --- | --- |\n| the crop needs | 400 mm | 450 mm | 600 mm |\n| hectares the allocation waters | **299** | **225** | **129** |\n\nFrom 299 to 129 across a range of seasons that is entirely ordinary. **The allocation is in the wrong units for the thing it is rationing.**",
            options: [
                { id: 'retry', label: "The subtraction is what amplifies it.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is one square metre of field under the sun. The **sun** is at the top left and the arrow beneath it is the **net radiation** the first dial sets, growing longer as more energy arrives; the crop it lands on is drawn at the foot of it. The **column** on the right is the season's water as a depth in millimetres -- because 2.4 MJ buys exactly one millimetre -- and it is in two blocks: the pale one at the bottom is what the **rain** brings, and the solid one above it is what the **farmer** has to find.\n\nThings worth doing:\n\n- Start at **9 MJ** and **120 days**: **3.75 mm a day**, and a headline reading **crop needs 450 mm of water** -- L2P34's number arrived at rather than quoted. The rain's block covers more than half of it\n- Move the energy dial up by one step, to **10 MJ**. Watch the two blocks: the pale one does not move at all, so the whole of the increase lands on the solid block above it. **That is the 2.25 in picture form**\n- Keep going to **12 MJ**. The solid block is now larger than the pale one, and the reading under the picture has fallen from 225 hectares to **129**\n- Now put the energy back to 9 and shorten the **season** instead, from 120 days to **90**. The heading drops to **338 mm**, the column shortens with it, and the farmer's block falls to 88, and the allocation stretches past **500 hectares**. A shorter-season variety is a water decision before it is a yield decision\n- Find the settings where the farmer has to find **nothing at all** and the solid block disappears. It happens wherever the column falls to the rain's 250 mm -- **5 MJ at 120 days**, or **9 MJ at 65 days**. The dial reaches it two different ways, and below that line the field does not need irrigating",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**L2P34's advice was to raise the efficiency, and it was right -- but notice what efficiency can and cannot touch.**\n\nThe chain is **need, minus rain, divided by efficiency**. Drip at 90% instead of sprinkler at 55% took the same farm from 138 hectares to 225, which is a real and large gain.\n\nA farmer who has already fitted drip asks the obvious next question: **what else can be done to the 450?**\n\n**Which of these actually reduces the crop's demand?**",
            options: [
                { id: 'shade', label: "Only the ones that change the energy or the days — a shorter-season variety, shade, or a cooler site. Efficiency works on delivery, and the demand is set before the water ever reaches the farm.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'better', label: "Better drip again. Going from 90% to 95% reduces the demand by a further 5%.", nextNodeId: 'checkpoint_wrong' },
                { id: 'night', label: "Watering at night. The water goes on when the sun is down, so less of it evaporates and the crop needs less.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Neither touches the 450, and the second one is the mistake worth having.**\n\n*Better drip* changes the **divisor**, not the **dividend**. Going from 90% to 95% takes the pumping from 222 mm to 211 -- worth having, and a fifth the size of what one megajoule did in the other direction. Efficiency is about getting water **to** the roots. The 450 is about what leaves **from** the leaves, and the two are different halves of the sentence.\n\n*Watering at night* is the better mistake, because it is half true. Water sprayed into hot afternoon air really does evaporate before it lands, and that loss is part of what the efficiency figure counts -- so night watering raises the **efficiency**. What it cannot do is reduce the demand, because **the crop loses its water tomorrow whatever time the tank was filled**. The sun will arrive, the leaves will be wet, and 2.4 MJ will still buy one millimetre.\n\n| | **changes efficiency** | **changes the 450** |\n| --- | --- | --- |\n| drip instead of sprinkler | **yes**, 55% to 90% | no |\n| watering at night | **yes**, a little | no |\n| a shorter-season variety | no | **yes** -- fewer days of sun |\n| shade netting | no | **yes** -- less energy arrives |\n| a cooler site or season | no | **yes** |\n\n**Only the bottom three touch the demand, and not one of them is about water.** They are about energy and about the calendar, which is what the demand was made of all along.",
            options: [
                { id: 'retry', label: "Efficiency is delivery; the demand is set by the sky.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and it splits the problem cleanly in two.**\n\n| | **what it acts on** | **the lever** |\n| --- | --- | --- |\n| **delivery** | need - rain, divided by efficiency | drip, lining the canals, night watering |\n| **demand** | the 450 itself | days of season, shade, climate |\n\n**Efficiency and demand are different halves of the sentence.** L2P34 owned the top row and could not see the bottom one, because the 450 arrived as a given. **Efficiency is a farm decision and demand is not** -- which is why shade netting over a vegetable crop is irrigation equipment even though no water goes through it, cutting the net radiation by a quarter and the demand with it.\n\nAnd it explains the thing L2P34 could not. Its still-standing line worried that pushing efficiency up might not always be right. **It is right about the water and it does nothing about the risk**, because a farm running at 90% has no slack left: the next hot season adds 25% to its pumping and there is no inefficiency left to squeeze. **Efficiency spends the margin that used to absorb a bad year.**\n\nThe last piece is the one that makes this a lesson about feeding a growing world rather than about one field. A hotter decade raises the net radiation on every field at once. The crop's need rises 11% per megajoule, the water to find rises 25%, and **the allocation on the licence does not move**, because it is written in cubic metres and the thing that changed was measured in megajoules. **Nobody has to make a decision for the irrigated area to shrink.**",
            options: [
                { id: 'disc', label: "The demand was never the farm's to set!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that L2P34's 450 mm was an energy budget wearing a crop's clothes.**\n\n- A leaf is a **wet surface in the sun**, and energy landing on it has to go somewhere. Evaporation is the easiest route, so that is where most of it goes -- **a crop does not drink, it is drained**\n- The test: well-watered crops differ by about **10%** in what they use, while a bright season against a dull one differs by **50%**. That is the wrong way round if the plant is in charge\n- **1 mm over 1 m2 is 1 kg**, and evaporating a kilogram takes **2.4 MJ** -- L2B5's 2,400 J per gram of sweat, in a field instead of on skin\n- A growing season averages about **9 MJ per square metre per day** of **net radiation**, which is the sunlight that is neither reflected nor radiated back\n- So **9 / 2.4 = 3.75 mm a day**, and 120 days of it is **450 mm**. L2P34's constant, derived -- out of the sky, the latent heat of water and a calendar, with nothing about the crop in it\n- Closing the **stomata** does not save the water, it stops the crop: **carbon dioxide uses the same pores**, and the energy that is no longer evaporating heats the leaf instead, which is how a thermal camera spots a thirsty field\n- **The rain is subtracted before the division**, so what the farmer must find is a difference of two large numbers -- and the fractional changes differ by exactly **450 / 200 = 2.25**\n- So **one megajoule is 11% on the crop's need and 25% on the pumping**, taking a 500,000 m3 allocation from **225 hectares to 180**; a hot year at 12 MJ takes it to **129**\n- **Efficiency and demand are different halves of the sentence.** Drip, lined canals and night watering all change the **divisor**; only days, shade and climate change the **450**\n- Which is why **shade netting is irrigation equipment** though no water passes through it, and why L2P34's advice had a hidden cost: **efficiency spends the margin that used to absorb a bad year**\n- **Still standing:** this treats the radiation as the only driver. A **dry wind** can carry water off faster than the energy budget alone allows, taking the difference from the warm air crossing the field -- which is why an oasis loses more than its own sunlight can account for. And it assumes the crop is never short: a crop that runs dry shuts down and stops tracking the radiation at all, which is the single case where the farmer's choices really do change the demand.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 34, Level 3 physics", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 -- A Field's Water From the Sun**\n\n**The takeaway.** L2P34's 450 mm is not a property of the crop: a leaf is a wet surface in the sun, and since evaporating a millimetre takes **2.4 MJ** while a season averages **9 MJ** a day, **9 / 2.4 x 120 days = 450 mm** falls out of the sky and the calendar with nothing about the plant in it. The crop cannot opt out either, because the **stomata** that let water go are the ones that let carbon dioxide in. And because the rain is subtracted before the division, the water a farmer must find is a **difference of two large numbers**, so every 1% on the demand is **2.25%** on the pumping -- one megajoule takes a fixed allocation from **225 hectares to 180**. Efficiency acts on delivery and never on demand, so the only levers that touch the 450 are the season's length, shade and the climate.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| the 450 mm | the crop needs it | **9 MJ / 2.4 MJ x 120 days** | the sky set it, not the crop |\n| what a crop is | a user of water | a **wet surface** in the sun | swapping crops moves it 10% |\n| saving water | not asked | **stomata** pass CO2 as well | a closed crop is not a crop |\n| the subtraction | need - rain | a **difference** of large numbers | 1% becomes **2.25%** |\n| a hot year | not asked | +1 MJ = +25% pumping | **225 ha becomes 180** |\n| efficiency | always worth raising | acts only on **delivery** | it spends the bad-year margin |\n\n**What it changes about a farm.** Two of the three numbers in L2P34's chain belong to somebody else. The farmer owns the efficiency; the sky owns the demand and the rain, and both of those move. A water licence written in cubic metres is rationing a quantity whose real units are megajoules, so the irrigated area can shrink without a single rule being changed or a single decision being made.\n\n**The one line to remember:** the crop never chose 450 mm -- it is what 2.4 megajoules a millimetre buys out of a season's sunshine, which is why the only ways to need less water are to catch less sun or to be green for fewer days.\n\n**Next in Level 3:** C34, and where the salt actually goes."
        }
    };
}
