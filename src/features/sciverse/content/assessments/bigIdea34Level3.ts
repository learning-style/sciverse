import { AssessmentData } from '../../types';

/**
 * Big Idea 34 Assessment -- LEVEL 3 (grades 9-12).
 * Covers L3P34 (the crop's 450 mm derived from 9 MJ/m2/day and the 2.4 MJ a millimetre
 * costs, and the amplification that follows from subtracting the rain first), L3C34
 * (salt is conservative, so a valley can consume only 1 - C_in/C_max of its river and
 * efficiency merely moves water between farms), L3B34 (an aphid's reproductive anatomy
 * against a ladybird's metamorphosis, and the eight-day window a spray opens).
 *
 * The theme is the counterpart to Level 2's. Level 2 drew a boundary round the field
 * and balanced what crossed it, giving three divisions that say where to stop. In all
 * three, Level 3 finds the deciding term on the OTHER side of that boundary -- and in
 * all three Level 2 had measured a level while a rate was still running underneath it.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, answers spread
 * 3/3/3/3 and each verified in place.
 */
export const bigIdea34Level3Assessment: AssessmentData = {
    bigIdea: 34,
    level: 3,
    title: 'How Do Farms Feed a Growing World?',
    subtitle: 'Level 3 -- The Deciding Term Is Somewhere Else',
    icon: '🌾',
    questions: [
        // -- EASY --
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'A well-watered leaf is a thin wet surface held out flat in full sunlight. What decides how much water leaves it?',
            options: ['The plant, which opens and closes its pores to take up exactly what it needs', 'The humidity of the soil below it', 'The energy arriving, because evaporating water costs a fixed amount of energy and the sunlight landing on the leaf sets how much can go', 'The size of the leaf alone, since a bigger leaf holds more water'],
            correctIndex: 2,
            hint: 'Energy lands on the leaf and has to go somewhere. Which of the places it could go is easiest?',
            explanation: 'A crop does not drink; it is drained. Swap one well-watered crop for another and the water used moves by about 10%; swap a dull season for a bright one and it moves by 50% and more. That is the wrong way round if the plant is in charge and exactly right if the sky is.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'A farm takes water from a river, the crop evaporates most of it, and the rest drains back. What has the farm done to the river below it?',
            options: ['Concentrated it — vapour carries no salt, so the farm returns less water than it took and exactly as much salt', 'Diluted it, because the drainage is cleaner than the water that went in', 'Left it unchanged, since the same river is still flowing past', 'Cleaned it, because the crop takes up the salt as a nutrient'],
            correctIndex: 0,
            hint: 'Count the water and the salt separately. Which of the two came back in full?',
            explanation: 'Evaporation is a solvent loss: the water leaves as single molecules and the charged ions cannot follow. So salt in equals salt out while water in does not, and the concentration rises by exactly the reciprocal of the water left. Keep a fifth of the water and get five times the salt.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'A cereal aphid colony can double every three days, yet one female produces only about sixty young in her life — fewer than a housefly lays in a day. How?',
            options: ['The young are much larger at birth, so they reach breeding size sooner', 'It wins on how soon rather than how many: no mating, no egg stage, and daughters that were already developing before their mother was born', 'The colony shares food, so every individual grows at the maximum possible rate', 'Most of the young are males, which speeds up the next generation'],
            correctIndex: 1,
            hint: 'List the steps a normal insect goes through between one generation and the next. How many does an aphid skip?',
            explanation: 'A summer aphid reproduces by parthenogenesis, so every individual is a reproducing female; it is viviparous, so there is no egg to lay or hatch; and it has telescoping generations — a newborn already contains developing daughters carrying granddaughters. A population is driven by how fast the cycle turns, not by how many young each female has.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'Level 2 gave a farmer three divisions that say where to stop: need / efficiency, salt in / salt out, cost / damage. What does Level 3 find they have in common?',
            options: ['All three are harder to calculate than Level 2 made them look', 'All three give answers that are too large in practice', 'All three apply only to irrigated farms', 'In all three the deciding term is outside the field — the sky, the farms upstream, and the animals living in the hedge'],
            correctIndex: 3,
            hint: 'Where does each of the three numbers actually come from?',
            explanation: 'Level 2 drew a boundary round the field and balanced what crossed it. Level 3 finds that the term that decides each answer is on the other side of that boundary, which is why a farm\'s hardest decisions are about things that are not on the farm.'
        },
        // -- MEDIUM --
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'Evaporating 1 mm of water from a square metre takes 2.4 MJ. A growing season averages about 9 MJ per square metre per day of net radiation. Over 120 days, how much water does that account for?',
            options: ['About 110 mm, because only a small share of the energy goes into evaporation', 'Exactly L2P34\'s 450 mm: 9 / 2.4 = 3.75 mm a day, and 3.75 × 120 = 450', 'About 1,080 mm, which is 9 × 120', 'It cannot be worked out without knowing which crop is growing'],
            correctIndex: 1,
            hint: 'Divide the energy arriving each day by the energy one millimetre costs, then multiply by the days.',
            explanation: 'L2P34\'s constant, derived — out of the sky, the latent heat of water and a calendar, with nothing about the crop in it. The 2.4 MJ is L2B5\'s 2,400 joules per gram of sweat, in a field instead of on skin.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'A valley\'s river already carries 800 mg/L of salt, and the crops fail past 2,500 mg/L. What share of that river can the valley ever consume?',
            options: ['68%, because 800 / 2,500 = 32% of the water must leave carrying the salt, and no number of farms or level of efficiency changes it', 'Still 80%, since 80% is the best irrigation efficiency available', 'About 51%, because the river is 1.6 times saltier so the valley can use 1.6 times less', 'It depends entirely on how the farms are arranged along the river'],
            correctIndex: 0,
            hint: 'All the salt arriving has to leave dissolved at no more than 2,500 mg/L. How much water does that need?',
            explanation: 'The share a valley can consume is 1 − C_in / C_max: two concentrations, with no farming in it. At L2C34\'s own 500 mg/L it gives 80% — L2C34\'s figure, now belonging to the valley and unbeatable by any arrangement of farms. A river already at 2,500 can irrigate nothing, however much of it there is.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'A spray kills 95% of the aphids and 95% of their predators. The aphids double every three days; the ladybirds and wasps must fly back in from the hedgerows. Which recovers first, and by how much?',
            options: ['The predators, because larger animals survive a spray better', 'They recover together, since both were cut by the same 95%', 'Neither — both are gone for the rest of the season', 'The aphids: 4.3 doublings is 13 days from survivors already on the plants, against about 21 days for predators that have to arrive, mate and lay'],
            correctIndex: 3,
            hint: 'One population is multiplying where it stands. What does the other have to do first?',
            explanation: 'That leaves an eight-day window with nothing eating the aphids — 2.67 doublings, a factor of 6.4 — so the field goes from 5 aphids per ear back to 5 and then on to 32, against L2B34\'s threshold of 4.2. The spray bought thirteen days and handed back eight times the population it was aimed at.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'The crop needs 450 mm, the rain brings 250, so the farmer finds 200. A brighter season raises the need by 11%, to 500 mm. By how much does the pumping rise?',
            options: ['By 11% as well, since the two are proportional', 'By about 5%, because the rain absorbs most of the change', 'By 25%: the rain is subtracted first, so the farmer\'s share is a difference of two large numbers, and the ratio 450 / 200 = 2.25 multiplies every change', 'It falls, because a brighter season also brings more rain'],
            correctIndex: 2,
            hint: 'The rain does not change. Where does the whole of the extra 50 mm have to come from?',
            explanation: 'A difference moves faster than either of the numbers in it, by exactly the ratio of the two. L3B21 found the identical algebra in a cell — spend from a large pool into a small one and the fractional changes differ by the ratio of the pools. One megajoule takes a fixed 500,000 m3 allocation from 225 hectares to 180.'
        },
        // -- HARD --
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'A farmer has already fitted drip irrigation at 90% efficiency. Which of these would actually reduce the crop\'s 450 mm demand?',
            options: ['Going from 90% to 95% efficiency', 'Watering at night so less is lost to evaporation', 'Lining the supply canals so none leaks away', 'A shorter-season variety or shade netting — efficiency works on delivery, and the demand was set by the energy and the days before the water reached the farm'],
            correctIndex: 3,
            hint: 'Which half of "need − rain, divided by efficiency" does each option act on?',
            explanation: 'Night watering and better drip both raise the efficiency, and neither touches the 450: the sun will still arrive tomorrow and 2.4 MJ will still buy one millimetre. Only days, shade and climate change the demand — which is why shade netting is irrigation equipment though no water passes through it, and why raising efficiency spends the margin that used to absorb a bad year.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'A farm at the bottom of a valley receives water at 2,000 mg/L. Following L2P34\'s advice, it borrows to fit drip irrigation at 90%. What happens?',
            options: ['It grows far more from the same salty supply, because 90% of the pumped water now reaches the roots', 'Nothing much — efficiency and salinity are separate problems', 'It fails: at 2,000 mg/L the crop must leach 80% of the water, so its efficiency must not exceed 20%, and 90% drip is an instruction to stop flushing', 'It works for a season and then the equipment corrodes'],
            correctIndex: 2,
            hint: 'What is the water that does not get used by the crop actually doing?',
            explanation: 'Efficiency and leaching fraction are the same number read in opposite directions: efficiency = 1 − leaching fraction. The water the crop does not use is the water that drains, and the draining is what carries the salt out. Every farm has its own efficiency ceiling, and it is set by the water arriving — which is set by what the farms upstream did.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'A farmer walks a field every week all season and the aphid count never goes above 2 per ear — well under the 4.2 threshold. An aphid colony doubles every three days. Why is the count sitting still?',
            options: ['It is not sitting still: the aphids are multiplying at full speed and the predators are removing them just as fast, so a flat line is two fast rates cancelling', 'Small populations grow slowly until they build up enough numbers', 'The wheat can only support about 2 aphids per ear', 'The weather has been too cool for the aphids to reproduce at all'],
            correctIndex: 0,
            hint: 'Two per ear, doubling every three days and left alone, would be over a hundred per ear in three weeks. Something is stopping that.',
            explanation: 'A colony of two doubles exactly as fast as a colony of two hundred, and a wheat ear supports 50 or more before it is crowded. So a field under the threshold is not a quiet field — it is a field where ladybirds, hoverfly larvae and parasitoid wasps are doing the work for nothing. L2B34 was reading a level, and the level is the output of two rates.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'What is the single sentence that covers all three of Level 3\'s findings about this Big Idea?',
            options: ['Farming is more complicated than any single calculation can capture', 'Every number Level 2 measured was a level, and underneath each one a rate was still running — the sun arriving, the salt concentrating, the aphids doubling', 'Modern farming uses too much water and too many sprays', 'The three disciplines disagree about where a farm\'s limits come from'],
            correctIndex: 1,
            hint: 'What kind of quantity is 450 mm, or 2,500 mg/L, or 4.2 aphids per ear — and what is producing it?',
            explanation: 'The 450 mm is a flux of energy arriving; the field\'s salt is an inflow whose outflow is somebody else\'s inflow; 4.2 aphids per ear is a birth rate minus a predation rate. A level tells you where you are and only a rate tells you where you are going, which is why spraying changes a rate while reading a count changes nothing — and why a farm\'s hardest decisions are all about things that are not on the farm.'
        }
    ]
};
