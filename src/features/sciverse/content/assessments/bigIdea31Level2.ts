import { AssessmentData } from '../../types';

/**
 * Big Idea 31 Assessment -- LEVEL 2 (grades 6-8).
 * Covers L2P31 (a tower's height and volume as two jobs, pressure as surface height
 * minus tap height), L2C31 (oxygen demand, and the river a discharge strips), L2B31
 * (the infectious dose, the stomach as the barrier, and why the limit is zero).
 *
 * The theme across all three is a quantity that looks like one number and behaves like
 * two: the tower's height and volume are bought separately and spent together, the
 * oxygen division has a top the city sets and a bottom the weather sets, and the
 * infectious dose belongs half to the germ and half to the drinker.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, answers spread
 * 3/3/3/3 across the four positions and each verified in place.
 */
export const bigIdea31Level2Assessment: AssessmentData = {
    bigIdea: 31,
    level: 2,
    title: 'How Do Cities Move Water and Waste?',
    subtitle: 'Level 2 -- A Height, a Division and a Dose',
    icon: '🚰',
    questions: [
        // ── EASY ──
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'A water tower stands on 30 m legs with a 10 m tank on top. What is the pressure at a tap 25 metres above the ground when the tank is full?',
            options: ['25 metres of water, the height of the tap', '40 metres of water, the height of the water surface', '15 metres of water, the surface height less the tap height', '10 metres of water, the depth of the tank'],
            correctIndex: 2,
            hint: 'The pressure comes from the column of water standing above the tap, not from the whole tower.',
            explanation: 'Pressure from a column of water is simply the height of that column, so it can be measured in metres of water and compared with a height directly. The surface is at 30 + 10 = 40 m and the tap is at 25, so the column standing above the tap is 15 metres -- about 147 kilopascals. The tap height is subtracted rather than added, because the water has already used up that much of its fall getting there.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'What is actually dangerous about the used water a city returns to a river?',
            options: ['It is full of food, so bacteria eat it and use up the river oxygen', 'It is full of dirt, which settles and smothers the riverbed', 'It is acidic, so it burns the gills of fish', 'It is warm, which is the only thing that harms a river'],
            correctIndex: 0,
            hint: 'What happens when a bacterium eats?',
            explanation: 'Everything that goes down a drain is organic matter, which is carbon-based and therefore food for bacteria. Sewage does not poison a river -- it feeds it, and the feeding is the damage, because eating costs oxygen. A litre of cool river water holds about 9 milligrams of oxygen and eating a litre of raw sewage takes about 300. Warmth does matter, but as a second effect: warm water holds less oxygen, so it lowers the bottom of that division.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'Cholera needs about 100,000,000 organisms to make someone ill, while shigella needs about 10. What does the large number measure?',
            options: ['How weak cholera is compared with shigella', 'How many are destroyed on the way in, mostly by stomach acid', 'How long cholera takes to multiply once swallowed', 'How many organisms fit in a litre of water'],
            correctIndex: 1,
            hint: 'What does a swallowed germ have to get through before it reaches the intestine?',
            explanation: 'Cholera is one of the most dangerous waterborne diseases there has ever been, so the hundred million is not feebleness. The stomach runs at about pH 1.5 and destroys almost everything swallowed, so the infectious dose is largely a survival rate in disguise -- only a few hundred of that hundred million reach the intestine alive. Volunteers given bicarbonate to neutralise their stomach acid needed about ten thousand times fewer organisms, which is the proof.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'A city has two separate pipe networks buried close together. What keeps the sewer out of the drinking main?',
            options: ['The thickness of the pipe walls, which are made to different standards', 'The depth: drinking mains are always laid above sewers', 'Chlorine in the drinking water, which destroys anything that gets in', 'The pressure in the drinking main, which makes water spray out rather than let anything in'],
            correctIndex: 3,
            hint: 'Which of the two pipes is pressurised, and which runs part-full?',
            explanation: 'The drinking main is pressurised at 30 to 40 metres of water while the sewer runs part-full at no pressure at all, and that difference is the safety mechanism rather than an accident of design. If a pressurised main cracks, water sprays out and nothing can get in. This turns L2P31 pressure into something far more important than a shower -- and it means a loss of pressure is a contamination event, which is why a burst main is followed by a boil notice.'
        },

        // ── MEDIUM ──
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'A town has pressure complaints from its highest streets every evening. The council proposes building a second tower of the same height beside the first, doubling the storage. Will that fix it?',
            options: ['Yes, because twice the storage means the tank never runs low', 'No — volume buys time, and only height buys pressure, so a second tower of the same height cannot raise the surface', 'Yes, but only if the two towers are connected at the base', 'No, because the problem must be the pipes rather than the tower'],
            correctIndex: 1,
            hint: 'The two towers share one water surface. What sets the pressure?',
            explanation: 'Two connected towers share a surface, and the town draws the same volume either way, so the second tower only halves the rate the surface falls. Over an evening peak that is worth about 0.7 metres to the complaining taps, which are a whole metre short -- raising the existing tower by 3 metres fixes it outright for a fraction of the money. The pipes answer is the right instinct on the wrong lesson: moving water does lose pressure to the pipe, but L2P31 has no number for that yet.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'Raw sewage has an oxygen demand of about 300 mg/L and a river holds about 9 mg/L. Treating it to 20 mg/L changes what a town needs from its river by how much?',
            options: ['By about 15 litres, since 300 minus 20 is 280 and 280 divided by 9 is 31', 'Not at all, because the river still holds the same 9 mg/L either way', 'By about 280 times, which is the difference between the two demands', 'From 33 litres of river per litre down to 2.2 — about fifteen times less'],
            correctIndex: 3,
            hint: 'Divide each demand by the 9 mg/L the river supplies, then compare the two answers.',
            explanation: '300 / 9 = 33 litres of river stripped per litre of sewage, and 20 / 9 = 2.2, so treatment cuts the river needed by about fifteen times. For a town of 20,000 producing 3,000 cubic metres a day that is the difference between 1.16 cubic metres per second -- a river you could not wade across -- and 0.08, a stream you could step over. The units cancel in that division, which is what makes the answer a plain count of litres.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'A well is contaminated with 50 cryptosporidium per litre, whose infectious dose is about 30. An adult drinks 2 litres a day and a child drinks 1. Who is at risk?',
            options: ['Both — the adult swallows 100 and the child 50, and drinking half as much does not get below 30', 'Only the adult, since the child drinks half as much and so has half the risk', 'Neither, because 50 per litre is far below the hundreds most organisms need', 'Only the child, because a smaller body needs fewer organisms'],
            correctIndex: 0,
            hint: 'Multiply each person volume by the concentration, then compare both answers with 30.',
            explanation: 'The adult swallows 100 and the child 50, both well over a dose of 30 -- halving the water halved the count and left it on the wrong side of the line. To get the child under 30 they would have to drink less than 600 millilitres a day, which is a different illness rather than a plan. The neither answer is the mistake the lesson exists to prevent: 50 per litre is nothing against cholera and dangerous against cryptosporidium, which needs thirty.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'Why is the drinking water limit zero organisms rather than some small safe number?',
            options: ['Because any number above zero would be impossible to measure reliably', 'Because chlorine destroys every organism completely, so zero is easy to achieve', 'Because the infectious doses span ten million times and nobody knows which organism is in the pipe', 'Because the law was written before infectious doses were measured'],
            correctIndex: 2,
            hint: 'Compare how safe one organism per litre is against cholera with how safe it is against shigella.',
            explanation: 'One germ per litre is safe against cholera by a factor of fifty million and safe against shigella by a factor of five -- the same water, the same glass. A standard written around the famous disease would be nearly useless, because a supply is only as safe as its most infectious organism. And the dose also depends on the drinker, since antacids, age and a weakened immune system all lower it. Two unknowns, each spanning thousands, and the only target that survives both is none.'
        },

        // ── HARD ──
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'A hospital has a tap 36 m up that needs at least 10 metres of water. The tower has 40 m legs and a 12 m tank, so the surface runs between 52 m and 40 m. Is the hospital safe?',
            options: ['Yes, always — 52 minus 36 leaves 16 metres of water behind that tap', 'No, never — a 36 m tap needs 46 m of surface and the tank is only 12 m deep', 'Yes, provided the tower is kept topped up overnight, which it always is', 'Only while the tank is above about half: it gets 16 m full and 4 m empty, and falls under 10 m once the surface drops below 46 m'],
            correctIndex: 3,
            hint: 'The surface is not one number. Work out the pressure at both ends of its range.',
            explanation: 'Full, the tap has 52 - 36 = 16 metres; empty it has 40 - 36 = 4, and it crosses the 10 metre requirement when the surface passes 46 m, which is about half a tank. So the hospital has a supply that depends on what the rest of the town is doing. The always answer uses the full surface and forgets that full is the reading a tower spends least time at. The never answer does the right sum with the wrong number -- the legs supply 40 of the 46 m needed and the tank only makes up the last 6.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'A dairy spills 2,000 litres of milk into a stream. Milk has an oxygen demand of about 100,000 mg/L and the stream holds 9 mg/L. Why is this worse than it sounds?',
            options: ['Because milk is mildly acidic and shifts the stream pH', 'Because the fat in milk forms a film that stops oxygen entering from the air', 'Because it needs about 22 million litres of stream — more than two days of a small one — since milk is nothing but food', 'Because milk contains bacteria of its own, which is what uses the oxygen'],
            correctIndex: 2,
            hint: 'Divide the demand by the oxygen to get litres of stream per litre of milk, then multiply by the spill.',
            explanation: '100,000 / 9 = about 11,000 litres of stream per litre of milk, and 11,000 x 2,000 = 22,000,000 litres. A stream flowing at 100 litres a second carries 8.6 million litres a day, so the spill is more than two days of the whole stream. The point the lesson exists for is that milk is not a poison and that is precisely the problem: a poison kills what it touches and stops, while food is multiplied by every bacterium that eats it. The most damaging thing you can put in a river is something harmless that bacteria enjoy.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'Two towns draw from the same river and have identical germ counts at the tap, yet far more people fall ill in one of them. What could explain it?',
            options: ['The ill town must be drinking more water, since the count is concentration times volume', 'The drinkers — antacid medicines, very young or old people, or a weakened immune system all lower the dose needed', 'Nothing can, because identical water and identical counts must give identical illness', 'The ill town must have a longer pipe network, so the germs have longer to multiply'],
            correctIndex: 1,
            hint: 'The bicarbonate result changed the dose ten-thousand-fold without touching the water.',
            explanation: 'Neutralising the stomach drops cholera dose from 100,000,000 to about 10,000 with nothing done to the water, so the infectious dose belongs to the germ and the drinker together. Antacids, infancy, age, a weakened immune system and even a large meal buffering the acid all point the same way -- there is no ordinary condition that makes somebody harder to infect. So a supply is not safe or unsafe, it is safe for some people, which is why hospitals issue boil notices to patients before a city is told.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'During a storm, a works discharges untreated at 300 mg/L instead of 20, at three times the normal volume. The town says the bigger river cancels it out. Is it right?',
            options: ['No — the bill rose about 45 times while the river typically grows 3 to 5 times, so the storm loses by about tenfold', 'Yes, because rain increases the river in proportion to the extra discharge it causes', 'Yes, because each litre of a bigger river still holds its 9 mg of oxygen', 'No, because rain has no effect on a river oxygen at all'],
            correctIndex: 0,
            hint: 'Work out the factor on the discharge and the factor on the river, then compare them.',
            explanation: 'The demand went up fifteen times and the volume three, so the bill rose about forty-five fold, against a river that typically grows three to five. The storm does not cancel out; it loses by roughly ten. And the first rain washes the streets, so the opening flush is often dirtier than ordinary sewage. The cause is architectural -- one set of pipes was laid to carry both rain and sewage because one set is cheaper -- so the modern fix is to keep rain out of the sewer with ponds and porous paving, since it is cheaper not to collect water than to treat it.'
        }
    ]
};
