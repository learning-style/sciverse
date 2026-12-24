import { AssessmentData } from '../../types';

/**
 * Big Idea 33 Assessment -- LEVEL 3 (grades 9-12).
 * Covers L3P33 (the single efficiency opened into eaten x absorbed x built, and the
 * chain ending where the map ends), L3C33 (the C:N break-even at 25, and lignin and
 * oxygen as a limit no ratio fixes), L3B33 (the swing falling as the square root, and
 * the ceiling of 1 over how alike the species are).
 *
 * The theme across all three is that Level 2 counted the abundant quantity while the
 * scarce one did the deciding: grass against the share eaten, carbon against nitrogen,
 * and species names against genuine differences.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, answers spread
 * 3/3/3/3 and each verified in place.
 */
export const bigIdea33Level3Assessment: AssessmentData = {
    bigIdea: 33,
    level: 3,
    title: 'How Do Ecosystems Support Human Life?',
    subtitle: 'Level 3 -- Three Fractions, a Ratio and a Ceiling',
    icon: '🌾',
    questions: [
        // -- EASY --
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'L2P33 used one number for the efficiency of a step in a food chain. What is that number actually made of?',
            options: ['The share of energy that becomes heat, on its own', 'The number of trophic levels divided by the energy at the base', 'Three fractions multiplied: the share eaten, the share absorbed through the gut wall, and the share built into new body', 'The ratio of the predator mass to the prey mass'],
            correctIndex: 2,
            hint: 'Follow one mouthful and count how many times something is lost on the way.',
            explanation: 'Energy has to pass three tests in order. Most of a year of plant growth is never eaten at all; of what is swallowed, only part crosses the gut wall; and of what is absorbed, only part becomes new body rather than being respired. Ecological efficiency is those three fractions multiplied, which is why 40%, 40% and 40% gives 6.4% and not 40%.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'A gardener digs a sack of sawdust into a vegetable bed. The vegetables go yellow. Why?',
            options: ['The decomposers eating the sawdust need nitrogen to build their own bodies, and sawdust has almost none, so they take it out of the soil the vegetables were using', 'Sawdust releases a chemical that poisons the roots', 'The sawdust blocks light from reaching the leaves', 'Wood is acidic, so the soil pH falls too low for the vegetables'],
            correctIndex: 0,
            hint: 'What is a decomposer building, and which element does that building need?',
            explanation: 'Sawdust is food in the sense that a sack of sugar is food -- plenty of carbon and nothing to build with. A decomposer is growing, and what it grows is mostly protein, which carries nitrogen. A kilogram of sawdust brings 500 g of carbon and 1.25 g of nitrogen, and processing that carbon needs about 20 g, so roughly 19 g comes out of the soil instead.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'An orchard with one pollinator species has a harvest that swings 40% from year to year. Four more species join in, with genuinely different bad years. What happens to the swing?',
            options: ['It falls to a fifth, about 8%, because five species share the job', 'It falls by the square root of five, to about 18%, because good years and bad years only partly cancel', 'It does not change, because the total amount of pollination is the same', 'It rises, because more species means more ways for something to go wrong'],
            correctIndex: 1,
            hint: 'L2B16 found that spreads add through their squares. What does that do to a total?',
            explanation: 'Sharing a job divides the average by five. It does not divide the wobble by five, because in any given spring some species are up and others are down and the two only partly cancel. Spreads add through their squares -- L2B16, used again for degree-days in L3B26 -- so the swing of the total falls as the square root of the number sharing it. Forty divided by the square root of five is about 18%.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'A square metre of meadow grows 20,000 kJ of grass in a year, and 40% is eaten, 40% of that absorbed and 40% of that built into body. Where does most of the 20,000 kJ end up?',
            options: ['As heat, because respiration is the biggest loss at every level', 'In the grasshoppers, because that is what the food chain is for', 'Back in the grass, because energy cycles the way matter does', 'In the soil, with the decomposers — 16,800 kJ of it, which is thirteen times what reaches the next level up'],
            correctIndex: 3,
            hint: 'Two of the three losses go to the same place, and it is not the air.',
            explanation: 'Twelve thousand kJ is never eaten and falls where it grew; another 4,800 leaves the grasshopper as droppings. Both go to the decomposers, so 16,800 kJ of the 20,000 goes into the ground against 1,280 up the chain and 1,920 as heat. The food chain in the textbook diagram is the thin branch, and no setting of either dial reverses that.'
        },

        // -- MEDIUM --
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'Caterpillars eat oak leaves. Only 5% of what an oak grows in a year is eaten by anything, and for an insect take 40% absorbed and 40% built. What is the efficiency of that link?',
            options: ['5%, because the share eaten is the smallest of the three and so it sets the limit', '0.8%, because 0.05 x 0.40 x 0.40 = 0.008', 'About 28%, the average of 5%, 40% and 40%', '8%, because the three fractions add to roughly that'],
            correctIndex: 1,
            hint: 'Does the energy choose one of the three routes, or must it pass all three?',
            explanation: 'The energy must pass all three in turn, so they multiply: 0.008, or 0.8%. Averaging treats them as alternatives and flatters the answer by a factor of 35. Taking the smallest treats the other two as free, when they remove four fifths of what survives the first. A chain of fractions is always smaller than its smallest member -- and almost all of that difference between a forest and a meadow sits in the first fraction, because most of a forest is wood that nothing eats alive.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'A decomposer has a carbon to nitrogen ratio of about 10 in its own body, and builds about 40% of the carbon it absorbs into itself. What carbon to nitrogen ratio must its food have for the two to run out together?',
            options: ['10, the same as its own body', '4, because 10 x 0.4 = 4', '250, because the ratio and the percentage multiply up', '25, because 10 g of body carbon needs 25 g of food carbon at 40%, and that 10 g of body carbon goes with 1 g of nitrogen'],
            correctIndex: 3,
            hint: 'Work it per gram of nitrogen, and remember most of the carbon is respired rather than built.',
            explanation: 'Take 1 g of nitrogen. In the decomposer it goes with 10 g of carbon, because its body is at C:N 10. To build those 10 g at 40% efficiency it must process 10 / 0.4 = 25 g of carbon from its food. So the food must bring 25 g of carbon per gram of nitrogen -- the break-even is C:N 25, and it splits every dead thing into material that feeds the soil and material that robs it.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'An orchard has four pollinator species with different bad years and a harvest swinging by 20%. The grower wants 10%. How many species does that need?',
            options: ['Sixteen, because halving a swing needs four times the species', 'Eight, because twice the species halves the swing', 'Six, because each extra species cuts the swing by about the same number of points', 'Forty, because the swing falls very slowly once it is already low'],
            correctIndex: 0,
            hint: 'The swing goes as one over the square root. What must the square root do for the swing to halve?',
            explanation: 'Four species give 40 divided by the square root of 4, which is the 20% they have. For 10% the square root must be 4, so n is 16. The portable version is that the swing halves when the species quadruple, and falls by 29% every time they double. The fixed-points-per-species answer fails a simple test: at 5 points each, nine species would give a swing of zero and ten a negative one, and a quantity that cannot go below zero never falls in equal steps.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'At 6.4% a step, a square metre of meadow delivers 0.335 kJ a year to a fourth-level predator, and one such animal needs 150,000 kJ a year. Why do food chains stop at four or five levels?',
            options: ['Because the energy reaches zero after four divisions', 'Because each level has to be physically larger than the one below it, and there is a limit to animal size', 'Because the area a breeding population needs outruns the habitat: 45 hectares for one animal, and about 22 km2 for fifty of them', 'Because predators cannot digest other predators'],
            correctIndex: 2,
            hint: 'Dividing by 0.064 never reaches zero. So what does run out?',
            explanation: 'The energy never runs out -- divide by 0.064 as often as you like and something is left. What runs out is land. One level-4 predator needs 45 hectares, and a single animal is not a species, so take fifty as a rough floor for a population that persists: 22 km2. A fifth level needs 350 km2, a square 19 km on a side. That is why fragmenting a habitat removes its top predators without removing any area at all.'
        },

        // -- HARD --
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'L2P33 said ecological efficiency runs from 2% to 20%, with warm-blooded animals at the low end. What were those two numbers really measuring?',
            options: ['The built fraction alone — one of the three — so multiplying the other two in puts a warm-blooded link nearer 0.4% than 2%', 'The whole ecological efficiency, correctly measured', 'The share of energy lost as heat at each step', 'The share of a year of plant growth that gets eaten'],
            correctIndex: 0,
            hint: 'Which of the three fractions is the one that warm blood actually changes?',
            explanation: 'Holding a body at 37 degrees spends almost everything absorbed, so warm blood lowers the BUILT fraction and leaves the other two roughly alone. Those 2% and 20% figures are real, and they are production efficiencies rather than whole-link efficiencies. Multiply the other two in and a shrew link is 0.40 x 0.50 x 0.02 = 0.4%, against 6.4% for the grasshopper eating the same grass -- a factor of sixteen, from one of three fractions.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'You mix 1 kg of straw at C:N 80 with 1 kg of grass clippings at C:N 15. Straw is 45% carbon and grass 40%. What is the mixture at, and does the averaging shortcut work?',
            options: ['47.5, the average of the two ratios, so the heap will lock up nitrogen', '80, because the straw decides — a mixture rots at the rate of its slowest part', 'About 26, found by adding the carbons and adding the nitrogens separately; averaging the ratios gives 47.5 and changes the decision', 'About 12, because the grass dominates completely'],
            correctIndex: 2,
            hint: 'A ratio is a division. What happens if you add two divisions by averaging them?',
            explanation: 'Add the tops and add the bottoms. The straw brings 450 g of carbon and 450 / 80 = 5.6 g of nitrogen; the grass brings 400 g and 400 / 15 = 26.7 g. The heap is 850 / 32.3 = 26.3, essentially where you wanted it. The average of the ratios says 47.5 and would have you add far more grass, building a heap at C:N 18 that turns to slime. The grass is a tenth of the carbon and four fifths of the nitrogen, which is why the mixture sits near its end rather than in the middle.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'Every pair of pollinator species in an orchard shares half its bad weather. The grower can plant any number of species. What is the steadiest the orchard can ever be?',
            options: ['As steady as you like — the square root keeps paying, it just pays slowly', 'Half as steady as it would be otherwise, at every number of species', 'A 20% swing, because half of 40% is 20%', 'About a 28% swing, which is what two species would give — the shared half never averages away however many species there are'],
            correctIndex: 3,
            hint: 'Split each species swing into a shared part and a private part. Which of the two can averaging remove?',
            explanation: 'The private parts differ between species, so good cancels bad and with enough species they vanish. The shared part is the same in every species, and averaging a number with itself leaves the number -- so it is a floor. By the rule from L2B16, spreads adding through their squares, a shared half of the squared swing means a shared swing of 40% times the square root of a half, which is 28%. That is two species worth of steadiness, and in general the ceiling is one divided by how alike the species are.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'Level 2 counted 20,000 kJ of grass, 500 g of carbon in a sack of sawdust, and twelve pollinator species. What do all three Level 3 lessons find?',
            options: ['That the Level 2 figures were measured wrongly and should be larger', 'That in each case the thing being counted was the abundant one, while the deciding quantity was the scarce one — the share eaten, the 1.25 g of nitrogen, and whether any two species have a different bad year', 'That each quantity needs to be multiplied by an efficiency to be useful', 'That all three systems are in steady state, so none of the figures change over time'],
            correctIndex: 1,
            hint: 'In each lesson, was the quantity that decided the outcome visible in the number Level 2 wrote down?',
            explanation: 'Grass is abundant and the share actually eaten is not; carbon is abundant and nitrogen is not; species names are abundant and genuine differences between them are not. None of the three scarce quantities appears in the figure Level 2 recorded, which is why all three Level 2 answers were reassuring. There is a second thread too: each deciding quantity is a ratio between two unlike things rather than an amount of anything, and an amount can be grown while a ratio has to be arranged.'
        }
    ]
};
