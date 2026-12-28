import { AssessmentData } from '../../types';

/**
 * Big Idea 36 Assessment -- LEVEL 2 (grades 6-8).
 * Covers L2P36 (a filter is bought by the litres one square metre passes in an hour, so
 * the finest stage needs 250 times the area), L2C36 (chlorine is eaten by the water
 * before it kills anything, so the dose is demand + residual), L2B36 (one dot is the
 * smallest reading, so the floor is 1 colony divided by the litres tested).
 *
 * The theme is that no stage in a water plant is trying to make the water safe on its
 * own. Each one is sized by what it hands the next: the sand filter by keeping the
 * micro-filter from blinding, the chlorine by the demand the filters hand it, and the
 * whole plant by a test that cannot see below 10 per litre.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, answers spread
 * 3/3/3/3 and each verified in place.
 */
export const bigIdea36Level2Assessment: AssessmentData = {
    bigIdea: 36,
    level: 2,
    title: 'How Do We Make Water Safe to Drink?',
    subtitle: 'Level 2 -- Each Stage Is Sized by the Next',
    icon: '💧',
    questions: [
        // -- EASY --
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'A water plant could use its finest filter for every stage. What would that cost it, apart from money?',
            options: ['Time, because fine filters take longer to install', 'Nothing — a finer filter does the same job better', 'Water: smaller holes let less through each square metre, so the same town needs far more filter', 'Accuracy, because fine filters remove minerals the water needs'],
            correctIndex: 2,
            hint: 'Pour a jug through a kitchen sieve, then through a coffee filter. What is different?',
            explanation: 'A sand filter passes 5,000 litres through a square metre in an hour; a micro-filter passes 100 and reverse osmosis 20. And the plant cannot run for longer to make up for it, because the town drinks all day — so the only thing left to change is how many square metres there are.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'Chlorine is tipped into a tank holding a few hundred bacteria and several milligrams of dissolved dead leaf and soil. What does it react with?',
            options: ['Whatever it meets first, and by weight almost all of that is the dead leaf and soil rather than the bacteria', 'The bacteria, because a disinfectant is designed to seek out living things', 'Neither — it stays dissolved until it reaches the far end of the network', 'The soil only, since bacteria are protected by their outer wall'],
            correctIndex: 0,
            hint: 'Compare the weight of a few hundred cells with the weight of a few milligrams of dissolved matter.',
            explanation: 'Chlorine is a small, violently reactive molecule and it cannot tell a bacterium from a leaf — a cell wall is made of much the same carbon-and-nitrogen chemistry. The germs are the point and a rounding error by weight, so the chlorine is spent almost entirely on the water itself.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'A laboratory filters 100 mL of tap water, cultures it overnight, and finds no colonies at all. What has that proved?',
            options: ['That the water has no E. coli in it anywhere', 'That there were none in the 100 millilitres tested, which is not the same as none in the water', 'That the chlorine dose was correct', 'That the water contains fewer than one E. coli per litre'],
            correctIndex: 1,
            hint: 'A town drinks seven and a half million litres a day. How much did the laboratory look at?',
            explanation: 'The sample was a tenth of a litre out of seven and a half million. And the smallest reading a dish can give that is not nothing is one dot — there is no such thing as half a colony — so a clean dish says only that the tenth of a litre it saw held none.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'What do the screens, the sand filter, the micro-filter and the chlorine all have in common?',
            options: ['Each removes a different kind of germ', 'Each is required by law to be present', 'Each works better than the one before it', 'Each is sized by what it hands the next one, rather than by making the water safe on its own'],
            correctIndex: 3,
            hint: 'Ask what each stage would do to the stage after it if it were removed.',
            explanation: 'The screens keep sticks out of the sand filter, the sand filter keeps grit off the micro-filter, the micro-filter hands the chlorine water with a low demand, and the chlorine pushes the count below what a test can see. Nothing in the line is working alone.'
        },
        // -- MEDIUM --
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'A town of 50,000 people uses 150 litres each a day. A micro-filter passes 100 litres through a square metre in an hour. How much micro-filter does the town need?',
            options: ['750 m², because 7,500,000 litres a day divided by 10,000', '3,125 m²: the town needs 312,500 litres an hour, and 312,500 / 100 = 3,125', '7,500 m², one square metre for every cubic metre a day', '31,250 m², because the filter has to cope with the whole day at once'],
            correctIndex: 1,
            hint: 'Work out the litres per hour first, then divide by what one square metre passes in an hour.',
            explanation: '50,000 x 150 = 7,500,000 litres a day, and 7,500,000 / 24 = 312,500 an hour. The same town needs only 62.5 m² of sand filter and 15,625 m² of reverse osmosis — 250 times the sand filter, which is a classroom against sixty tennis courts.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'Filtered water has a chlorine demand of 1.0 mg/L and raw river water 4.0 mg/L. A works wants 0.5 mg/L of residual left at the far end of the network. What are the two doses?',
            options: ['0.5 mg/L either way, since that is what is wanted at the far end', '2.0 and 8.0 mg/L, doubling for safety', '1.0 and 4.0 mg/L, which is just the demand', '1.5 and 4.5 mg/L — the dose is the demand plus the residual, so the dirty water needs three times the chlorine for the same protection'],
            correctIndex: 3,
            hint: 'The water eats its demand first. What has to be added on top for anything to be left over?',
            explanation: 'chlorine to add = what the water eats + what you want left over. For a town taking 7,500 cubic metres a day that is 11 kg of chlorine against 34 — 23 extra kilograms every day, entirely because the water was not filtered first.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'A small laboratory is short of filters and tests 10 mL instead of 100. It finds no colonies and reports a pass. What has it shown?',
            options: ['Only that the water holds fewer than 100 per litre — one dot in 10 mL is 100 per litre, so testing a tenth of the water raises the floor ten times', 'The same thing a 100 mL test shows, since a pass is a pass', 'A stricter result, because finding nothing in a small sample is harder', 'Nothing at all, because 10 mL cannot be cultured'],
            correctIndex: 0,
            hint: 'One colony is the smallest reading. In 10 mL, what concentration does one colony represent?',
            explanation: 'The report reads identically — no colonies detected — and means something ten times weaker. A smaller sample is easier to pass, because there is less water and so fewer germs in it, which is why the volume is written into the standard rather than left to the laboratory.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'The micro-filter has holes of 0.1 micrometres and the sand filter 20, so the micro-filter would stop everything the sand filter stops. Why keep the sand filter?',
            options: ['Because sand is cheaper, so some of the work is worth doing in the cheap stage', 'Because the rules require a certain number of treatment steps', 'Because the grit would clog the micro-filter — the 100 litres a square metre is a clean-membrane figure, and river grit would blind it in hours', 'Because sand removes dissolved chemicals that the micro-filter cannot'],
            correctIndex: 2,
            hint: 'What happens to a filter as it catches things?',
            explanation: 'A micro-filter fed straight from a river stops within hours — not because it fails, but because it works. Every speck it catches covers up holes. So the sand filter is not there to clean the water; it is there to keep the micro-filter clean.'
        },
        // -- HARD --
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'A village of 5,000 needs the same protection as a town of 50,000. What does it need from its micro-filter?',
            options: ['The same area but coarser holes, since fewer people means less load', 'A tenth of the area and a tenth of the hole size', 'The same of both, because germs are the same everywhere', 'The same hole size and a tenth of the area — hole size is set by the germ, area by the number of people'],
            correctIndex: 3,
            hint: 'Which of the two is a property of what you are trying to stop, and which is a property of who is drinking?',
            explanation: 'A bacterium is no smaller in a village, so the holes are identical: 0.1 micrometres. The area scales straight with the water: 31,250 litres an hour divided by 100 is 312.5 m², a tenth of the town\'s 3,125. Fine enough and big enough are two different questions.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'A works on a dirty river could spend millions on filters, or simply add 4.5 mg/L of chlorine instead of 1.5 — about 23 extra kilograms a day. Why is the cheap option not taken?',
            options: ['Because the taste at 4.5 mg/L would stop people drinking tap water', 'Because the chlorine would be used up before it reached the far end of the network', 'Because chlorine and organic matter react to make trihalomethanes, and the dirty river needs three times the chlorine while offering four times the matter — so the by-product climbs with the two multiplied', 'Because handling that much chlorine safely is impossible at a small works'],
            correctIndex: 2,
            hint: 'What do the chlorine and the dissolved dead leaf turn into when they meet?',
            explanation: 'Trihalomethanes are limited to 100 micrograms per litre in Britain, so the works has two numbers to keep down and one tap to turn. The water that most needs disinfecting is the water that can least afford a heavy dose — which is why the answer to a dirty river is to take the organic matter out first.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'Most E. coli are harmless, while the organisms that really make people ill from water are viruses and Cryptosporidium. So why does the test look for E. coli?',
            options: ['Because it is findable — about a thousand million per gram of faeces, and one cell becomes a visible colony overnight — so it is a reliable flag that sewage got in, and where sewage got in the dangerous things came too', 'Because E. coli is the commonest cause of illness from drinking water', 'Because testing for viruses is too expensive and E. coli is an accepted substitute', 'Because E. coli survives chlorine better than the others, so it is the last to die'],
            correctIndex: 0,
            hint: 'List what a laboratory needs from an indicator, then try that list on a virus.',
            explanation: 'Viruses and Cryptosporidium are far rarer in sewage and neither will grow on jelly. A virus test on 100 mL would usually find nothing even when the water was dangerous, so the indicator is not a cheap substitute for a better test — it is a more sensitive one, because the flag is commoner than the danger.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'A routine test cannot see below about 10 E. coli per litre. Why does a water plant stack four or five barriers rather than relying on the best one?',
            options: ['Because each barrier removes a different organism, so all are needed', 'Because the test cannot tell good water from perfect water, so the plant has to push the count so far below the floor that the floor stops mattering', 'Because the law requires a minimum number of barriers', 'Because a single barrier would be too expensive to build at the size required'],
            correctIndex: 1,
            hint: 'If the measuring instrument has a floor, what does a passing result on a single barrier actually tell you?',
            explanation: 'The whole plant is sized by an instrument that reports zero for anything under 10 per litre. A drinker takes 2 litres a day against the dish\'s tenth of one, so water that passes can still deliver 20 germs a day. Stacking barriers is how a plant buys certainty it cannot measure — which is the same sentence as the filters and the chlorine: nothing in the line is working alone.'
        }
    ]
};
