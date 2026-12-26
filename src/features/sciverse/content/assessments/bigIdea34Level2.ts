import { AssessmentData } from '../../types';

/**
 * Big Idea 34 Assessment -- LEVEL 2 (grades 6-8).
 * Covers L2P34 (water as a depth, and efficiency dividing), L2C34 (the salt the
 * irrigation water leaves behind, and the leaching fraction), L2B34 (the spray
 * threshold, and what spraying below it costs).
 *
 * The theme across all three is that every input helps up to a point that can be
 * calculated and hurts after it, and that each of those points is a division --
 * need/efficiency, salt in/salt out, spray cost/damage per pest.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, answers spread
 * 3/3/3/3 and each verified in place.
 */
export const bigIdea34Level2Assessment: AssessmentData = {
    bigIdea: 34,
    level: 2,
    title: 'How Do Farms Feed a Growing World?',
    subtitle: 'Level 2 -- Three Numbers That Say Where to Stop',
    icon: '🌾',
    questions: [
        // -- EASY --
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'Farmers measure irrigation in millimetres, the same unit as rainfall. Why not in litres?',
            options: ['Because litres are too large a unit for a field', 'Because what a crop loses happens at the surface — so much per square metre whatever the field behind it — so a depth already means litres per square metre and two farms can compare figures', 'Because water is sold by depth rather than by volume', 'Because millimetres are easier to measure than litres'],
            correctIndex: 1,
            hint: 'Two fields of different sizes, same crop, same weather. What figure is the same for both?',
            explanation: 'A 2-hectare field and a 20-hectare field growing the same crop need 9 million and 90 million litres, which look nothing alike and describe identical farming. As depths they are both 450 mm. Evaporation happens at a surface, so much per square metre, which is why a depth is the natural unit -- and rain arrives as a depth too, so the two can be added.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'A field is irrigated all summer with water carrying dissolved salt. The crop and the sun use up every drop. What happens to the salt?',
            options: ['It stays in the field — water leaves as vapour and a dissolved salt cannot evaporate with it', 'It leaves with the water, because it is dissolved in it', 'It is taken up by the crop and removed in the harvest', 'It breaks down in the soil over a season'],
            correctIndex: 0,
            hint: 'Boil a pan of salty water dry. What is in the pan?',
            explanation: 'Evaporating means a single water molecule breaking away from the liquid, and a dissolved salt has no way to do that. Of the four routes out of a field -- evaporation, transpiration, the harvest and drainage -- only drainage carries salt, and drainage is exactly what efficient irrigation removes. A well-run irrigated field is a salt trap.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'There are 2 aphids on an average wheat ear. Each aphid per ear costs about £6 of grain per hectare -- the £ sign means pounds, the British unit of money -- and spraying costs £25 per hectare. What should the farmer do?',
            options: ['Spray — the aphids will multiply, so dealing with them early is always cheaper', 'Spray — any damage at all is worth preventing', 'Spray half the field as a compromise', 'Not spray — the damage is £12 and the spray is £25, so spraying makes the loss bigger'],
            correctIndex: 3,
            hint: 'Compare the two amounts of money before deciding anything about insects.',
            explanation: 'Two aphids an ear is 2 x £6 = £12 of damage, against a £25 spray. Spraying leaves the farmer £13 worse off than doing nothing, and the field looks the same either way. Spraying is a purchase, and it is worth making only when what it returns is worth more than what it costs.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'A hectare is 100 m by 100 m. How much water is 1 millimetre spread over one hectare?',
            options: ['1,000 litres', '100 litres', '10,000 litres, because 10,000 m² x 0.001 m = 10 m³', '1,000,000 litres'],
            correctIndex: 2,
            hint: 'Area in square metres, times depth in metres, gives cubic metres.',
            explanation: 'A hectare is 10,000 m², and 1 mm is 0.001 m, so the volume is 10,000 x 0.001 = 10 m³, which is 10,000 litres. That conversion turns every depth in the lesson into a real quantity of water: the 200 mm of irrigation a wheat crop needs is 2 million litres on every hectare.'
        },

        // -- MEDIUM --
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'A maize crop needs 600 mm in its season and the rain brings 150 mm. The sprinkler is 60% efficient. How many millimetres must be pumped?',
            options: ['270 mm, because 60% of the 450 mm shortfall is 270', '1,000 mm, because the whole 600 mm has to be pumped through a 60% system', '750 mm, because the shortfall is 600 − 150 = 450 and 450 ÷ 0.60 = 750', '450 mm, because that is what the crop is short by'],
            correctIndex: 2,
            hint: 'Subtract the rain first. Then: should the pumped figure be bigger or smaller than what arrives?',
            explanation: 'The rain delivers 150 mm at no cost and no pump, so only the 450 mm shortfall goes through the division. Efficiency is the share that arrives, so working backwards from the roots you divide: 450 / 0.60 = 750 mm. Multiplying gives 270, which is smaller than what has to arrive and so cannot be right whatever the arithmetic says.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'A well supplies water at 800 mg/L of dissolved salt. The crop can stand 2,000 mg/L around its roots. What leaching fraction does the field need?',
            options: ['2.5, because 2,000 ÷ 800 = 2.5', '0.40, because 800 ÷ 2,000 = 0.4 — so 40% of the applied water must drain past the roots and at most 60% can reach the crop', '1,200 mg/L, the room the crop has left', '0.80, because the crop can take most of what arrives'],
            correctIndex: 1,
            hint: 'A fraction of the applied water cannot be bigger than 1.',
            explanation: 'At steady state the salt leaving each year equals the salt arriving, so the share that must drain is the water salt divided by the salt the drainage may carry: 800 / 2,000 = 0.40. Answering 2.5 has the ratio upside down, and a share above 100% is impossible. The 1,200 mg/L answer subtracted where a ratio was needed, and the units give it away -- the question asked for a fraction.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'The spray threshold is 4.2 aphids per ear at a grain price of £200 a tonne. The price doubles to £400. What happens to the threshold?',
            options: ['It halves, to about 2.1 — each aphid now costs £12 instead of £6, so a smaller infestation justifies the same £25 spray', 'It doubles, to about 8.4 — the crop is worth more, so it can afford to carry more pests', 'It does not change, because the price of grain is not part of the calculation', 'It falls to zero, because any damage is now unacceptable'],
            correctIndex: 0,
            hint: 'The price sits in the denominator. What does doubling a denominator do?',
            explanation: 'The threshold is the spray cost divided by what one pest costs, and what a pest costs is kilograms times price. Double the price and each aphid costs £12, so 25 / 12 = 2.1. The threshold moves the opposite way to the crop value: expensive grain, spray sooner; cheap grain, leave it alone for longer. Same aphids, same field, opposite decision.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'Two farms have the same 500,000 m³ allocation and the same crop. Farm A buys a pump twice as powerful and keeps its 55% sprinklers; Farm B converts to 90% drip. Which grows more food?',
            options: ['Farm A, because applying water faster leaves less time for it to evaporate', 'They are equal, because both spend the same money', 'Farm A, because a bigger pump reaches more of the farm', 'Farm B — the allocation is an amount and the pump is a rate, so Farm A finishes its 138 hectares sooner while Farm B stretches the same water to 225'],
            correctIndex: 3,
            hint: 'Does doubling a rate create any more of the thing being measured?',
            explanation: 'The allocation has no time in it: 500,000 m³ is an amount. Doubling the pump empties it in half the time and waters no extra land. At 3,640 m³ a hectare Farm A covers 138 hectares; at 2,220 Farm B covers 225 -- 64% more land from the same water. Faster can even lower the efficiency, because water arriving faster than the soil takes it in runs off.'
        },

        // -- HARD --
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'Ten points of efficiency are worth more on a bad system than a good one. Going from 55% to 65% buys more extra hectares than going from 85% to 95%. Why?',
            options: ['Because bad systems are cheaper to improve', 'Because water evaporates faster from sprinklers than from drip lines', 'Because the efficiency is a divisor, and dividing by 0.55 instead of 0.65 changes the answer far more than dividing by 0.85 instead of 0.95', 'Because the crop uses less water on an efficient farm'],
            correctIndex: 2,
            hint: 'Work out 200 ÷ 0.55 and 200 ÷ 0.65, then 200 ÷ 0.85 and 200 ÷ 0.95, and compare the two gaps.',
            explanation: '200 / 0.55 = 364 and 200 / 0.65 = 308, a saving of 56 mm. 200 / 0.85 = 235 and 200 / 0.95 = 211, a saving of only 24 mm. Equal steps in a divisor are not equal steps in the answer, which is why the world water problem is not solved on the farms that are already careful -- the room is where the efficiency is worst.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'A farm switches from 55% sprinklers to 90% drip, perfectly installed. The water carries 500 mg/L of salt. What happens to the field over ten years?',
            options: ['The salt builds up faster, because almost nothing now drains past the roots to carry salt away — the inefficiency had been flushing the root zone, and that job has to be put back on purpose', 'The field improves, because far less water and therefore far less salt now arrives', 'Nothing changes, because the crop takes the same water either way', 'The salt is carried into the plants instead, so the field stays clean'],
            correctIndex: 0,
            hint: 'Count what arrives and what leaves, not just what arrives.',
            explanation: 'Drip brings 1,110 kg of salt a hectare instead of 1,820 -- and exports almost none, where the sprinkler flushed a good share of its 1,820 straight through. A field that imports 1,110 kg and exports nothing is in worse trouble. The sprinkler waste was doing two jobs and only one was being measured, so the answer is to keep the drip and flush deliberately. An efficiency measured against one thing is not an efficiency.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'A farmer sprays at 2 aphids per ear, below the threshold. The spray kills nearly all the aphids and nearly all the ladybirds. An aphid generation takes about a week; a ladybird takes about a month. What follows?',
            options: ['Both recover together, so the field returns to the balance it had', 'The aphids go through about four generations for the ladybird one, so the field is left with pests and no predators — and the next outbreak grows unchecked past the threshold', 'The ladybirds recover first, because they are larger and tougher', 'Neither recovers, so the field has no insects for the rest of the season'],
            correctIndex: 1,
            hint: 'A month is about four aphid generations and about one ladybird generation.',
            explanation: 'The survivors rebuild at their own speeds and those are not the same speed. A single ladybird larva eats roughly 400 aphids before it pupates, so removing it in June means nothing is eating aphids in July. The farmer bought a £13 loss on the day, a field with no predators, and a second outbreak that really will need spraying -- the spray that was not needed is what creates the spray that is.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'Each of the three lessons ends with a number that tells a farmer where to stop. What do the three have in common?',
            options: ['They are all measured in the laboratory rather than calculated', 'They all get larger as farming improves', 'They all describe how much of an input to buy', 'They are all divisions — need ÷ efficiency, salt in ÷ salt the drainage carries, spray cost ÷ what one pest costs — and in all three the instinct is wrong past that number'],
            correctIndex: 3,
            hint: 'Write the three sums next to each other and look at the operation in each.',
            explanation: '200 / 0.55 says how much to pump, 500 / 2,500 says how much to waste on purpose, and 25 / 6 says when to spray. More water stops helping once the roots have what they need; wasting less stops helping at a leaching fraction of 0.20, because the waste was carrying the salt out; killing the pest stops helping below 4.2 aphids an ear. Feeding a growing world is finding where the obvious thing turns round, and that point is always a number.'
        }
    ]
};
