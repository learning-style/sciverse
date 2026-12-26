import { AssessmentData } from '../../types';

/**
 * Big Idea 35 Assessment -- LEVEL 2 (grades 6-8).
 * Covers L2P35 (recovery against purity on a sorting line), L2C35 (recycling as a phase
 * change where making the metal was a reaction), L2B35 (why a heap's size and its air
 * decide its temperature).
 *
 * The theme across all three is that the waste already IS the resource, so what has to
 * be supplied is small and unlike the material -- a share of the target thrown away,
 * some heat, half an hour with a fork -- and leaving it out does not slow the process
 * down, it changes what the process is.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, answers spread
 * 3/3/3/3 and each verified in place.
 */
export const bigIdea35Level2Assessment: AssessmentData = {
    bigIdea: 35,
    level: 2,
    title: 'How Can We Turn Waste Into Resources?',
    subtitle: 'Level 2 -- What You Have to Supply',
    icon: '♻️',
    questions: [
        // -- EASY --
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'A sorter catches 90% of the aluminium in 1,000 kg of waste that holds 100 kg of it, and carries over 2% of everything else. Why is the bale not about 98% pure?',
            options: ['Because the sorter damages some of the aluminium', 'Because 90% and 2% cannot be combined at all', 'Because the two percentages are shares of different piles: 90% of 100 kg is 90 kg of metal, while 2% of the other 900 kg is 18 kg of junk, so the bale is 90 of 108 — about 83%', 'Because some aluminium is lost in the baling press'],
            correctIndex: 2,
            hint: 'Work out how many kilograms each percentage actually is before combining them.',
            explanation: 'The 90% is a share of the aluminium and the 2% is a share of everything else, which is nine times bigger. 90 kg of metal arrives with 18 kg of junk, so the bale is 90 / 108 = 83% pure and a buyer wanting 95% rejects it -- with nothing wrong with the sorter. When the target is a small part of what you are looking through, a small mistake is a big contamination.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'Making aluminium from ore takes about 14 kWh per kilogram, and recycling it takes about 0.7. What is the recycling route not having to do?',
            options: ['Break the chemical bond between aluminium and oxygen — a can is already metal, so that reaction was done once and stays done, leaving only a melt', 'Transport the metal, which is most of the cost of the ore route', 'Purify the metal, because scrap is already purer than ore', 'Heat the metal, because scrap melts at a much lower temperature'],
            correctIndex: 0,
            hint: 'What is aluminium ore actually made of, and what is a drinks can made of?',
            explanation: 'Aluminium occurs as aluminium oxide, Al2O3, with every aluminium atom locked to oxygen. Getting metal out of it is a reaction, and one that heat alone cannot do -- it takes electrolysis. A can in a bin is already metal, and nothing about throwing it away turned it back into oxide. So recycling is a change of state rather than a reaction, which is why it costs a twentieth as much.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'Ravi builds a compost heap 1 metre across and Sara builds one 30 cm across, from the same scraps on the same day. Sara is told hers will get hot too, just more slowly. Is that right?',
            options: ['Yes — less material takes longer to warm up, but it reaches the same temperature in the end', 'No — heat is made throughout the heap and lost only at its surface, so a small heap settles at a lower temperature and stays there', 'No — the small heap will get hotter, because the heat is concentrated into less material', 'Yes, provided she waits about three times as long'],
            correctIndex: 1,
            hint: 'Volume and surface do not grow together. Which one makes the heat and which one loses it?',
            explanation: 'The heat produced goes with the volume and the heat lost goes with the surface, and doubling a heap multiplies its volume by eight while its surface grows only four times. The heap warms until the two balance, and that settling point is a temperature rather than a waiting time. Sara is not running Ravi’s heap in slow motion -- hers is a cooler heap, and it will still be cooler next month.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'A sorting line quotes two numbers for the same machine, recovery and purity. What is the difference?',
            options: ['Recovery is measured by weight and purity by volume', 'They are the same number, quoted by sellers and buyers respectively', 'Recovery counts the bale and purity counts the rejects', 'Recovery is the share of the target you caught — did I get it? — and purity is the share of what you caught that really is the target — is it clean?'],
            correctIndex: 3,
            hint: 'The two fractions have the same top and different bottoms.',
            explanation: 'Both have the target in the bale on top. Recovery divides by the target that went in, and purity divides by everything in the bale. A sorter can be brilliant at one and hopeless at the other, which is why quoting a single figure tells a buyer nothing -- and why a seller saying "95% efficient" has said nothing about whether the bale is clean.'
        },

        // -- MEDIUM --
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'A line handles 1,000 kg of waste holding 200 kg of steel. The magnet catches 95% of the steel and carries over 4% of everything else. What purity is the bale?',
            options: ['96%, because the magnet only makes a 4% mistake', '95%, the share of the steel it caught', 'About 86% — it lifts 190 kg of steel and 32 kg of junk, and 190 / 222 = 0.856', 'About 76%'],
            correctIndex: 2,
            hint: '4% of what? Not of the bale.',
            explanation: '95% of 200 kg is 190 kg of steel; 4% of the other 800 kg is 32 kg of junk; the bale is 222 kg. Answering 96% reads the 4% as a share of the bale, and answering 95% quotes the recovery when the question asked for the purity. Notice this line beats the aluminium one despite a worse magnet, because steel is a fifth of its stream and aluminium was only a tenth -- a richer stream tolerates more junk.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'A household throws out 60 aluminium cans a year, each 13 g. From ore the metal costs 14 kWh per kg and from scrap 0.7. How much electricity does recycling them all save?',
            options: ['About 10.9 kWh, because the 0.78 kg would otherwise have needed 0.78 × 14', 'About 10.4 kWh — the cans weigh 0.78 kg and the saving is 0.78 × (14 − 0.7)', '13.3 kWh, the saving on each kilogram', 'About 0.55 kWh'],
            correctIndex: 1,
            hint: 'A saving is a difference between two routes, not the whole of one.',
            explanation: '60 x 0.013 = 0.78 kg, and the saving per kilogram is 14 - 0.7 = 13.3 kWh, so 0.78 x 13.3 = 10.4 kWh. Answering 10.9 forgets that recycling is not free -- the furnace still costs 0.7 per kilogram. Answering 13.3 uses the per-kilogram figure as though there were a whole kilogram. That 10.4 kWh is about two days of a fridge, from one household’s cans.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'A 0.6 m heap sits at 42 °C in a 15 °C yard. The gardener rebuilds it 1.2 m across. A well-aired heap rises 45 °C per metre of size. What does the middle reach?',
            options: ['69 °C — the rise doubles from 27 to 54, and 15 + 54 = 69', '84 °C, because doubling the heap doubles its 42 °C', '42 °C, because doubling the rise of 27 gives 54 and the heap was already there', '55 °C exactly, which is the threshold'],
            correctIndex: 0,
            hint: 'The rule is about the rise above the yard. What was the rise at 0.6 m?',
            explanation: 'At 0.6 m the rise is 45 x 0.6 = 27 C, which is the 42 - 15 measured. Double the heap and the rise doubles to 54, so the middle sits at 15 + 54 = 69 C. Doubling the 42 treats the yard’s 15 C as something the heap made, when it was there before anybody built anything -- so say what a number is measured from before you multiply it.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'The 108 kg bale -- 90 kg of aluminium, 18 kg of junk -- goes back through the same sorter at the same settings. What comes out?',
            options: ['The same bale, because the machine has not changed', 'A slightly better bale, about 87% pure', 'A worse bale, because each pass loses metal', '81 kg of aluminium with 0.36 kg of junk — 99.6% pure, at 81% recovery'],
            correctIndex: 3,
            hint: 'Multiply each pile by its own share again.',
            explanation: 'The aluminium is multiplied by 0.9 twice and the junk by 0.02 twice, so the aluminium falls to 0.81 of the original while the junk falls to 0.0004 -- the junk drops five hundred times faster. The bale goes from 83% to 99.6% pure and the cost is nine kilograms of aluminium leaving with the rejects. That is the trade: purity is bought with recovery, and a real line is the same crude machine two or three times.'
        },

        // -- HARD --
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'Bales keep being rejected for being under 95% pure. One option is a sensor that catches 98% instead of 90%; the other is a slower belt that halves the junk from 2% to 1%. Which helps more?',
            options: ['The slower belt, and by a long way — the sensor moves the purity from 83% to 84%, while halving the junk moves it to 91%', 'The sensor, because 98% is much closer to perfect than 90%', 'They help equally, since both are improvements of a similar size', 'Neither, because purity cannot be changed once the stream is set'],
            correctIndex: 0,
            hint: 'Purity is a fraction. Which of its two terms is the problem?',
            explanation: 'With 98% caught the bale is 98 of 116, which is 84%. With the junk halved it is 90 of 99, which is 91%. One point against eight. Purity is a fraction whose problem is in the junk term, so making the target term bigger barely moves it -- you cannot fix a contamination problem by catching more of the thing you wanted. The trap is that 98% sounds like purity and is recovery, which was never the complaint.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'A council can collect one stream separately: 5 tonnes a year of aluminium cans, or 25 tonnes of plastic bottles. Plastic costs about 2 kWh/kg from oil and 0.5 to remelt. Which saves more energy?',
            options: ['Plastic, because there is five times as much of it', 'They are about equal once the tonnages are taken into account', 'Aluminium, and not closely — 5 t × 13.3 = 66,500 kWh against 25 t × 1.5 = 37,500, because its saving per kilogram is nine times bigger', 'Plastic, because melting it is cheaper than melting aluminium'],
            correctIndex: 2,
            hint: 'Work out the saving per kilogram for each before looking at the tonnages.',
            explanation: 'Aluminium saves 14 - 0.7 = 13.3 kWh a kilogram and plastic saves 2 - 0.5 = 1.5, so the smaller pile wins by nearly two to one. The saving is the size of the job you are not doing again, and aluminium’s job is an electrolysis cell tearing atoms off oxygen while plastic’s is much smaller to begin with. So the bin that matters most is the one with the least in it -- though this sum counted energy only, and plastic in the sea is a different problem from plastic in a furnace.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'A 1.2 m compost heap has gone cold and smells. Size is clearly not the problem. Should the gardener add more material or turn it with a fork?',
            options: ['Add material — the size rule says bigger is hotter, and 1.2 m is evidently not enough', 'Turn it — the smell says the middle has run out of air and is on the 1 kJ route instead of the 16 kJ one, and adding material would just build a bigger airless middle', 'Neither; a heap that has gone cold cannot be restarted', 'Add water, because a cold heap is always a dry heap'],
            correctIndex: 1,
            hint: 'The smell is a diagnosis. What are acids and sulfur compounds the leftovers of?',
            explanation: 'A 1.2 m heap with air should sit at 15 + 45 x 1.2 = 69 C. This one is cold, so a condition of the rule has failed rather than the rule itself, and the smell says which: decomposers working without oxygen get about 1 kJ from a gram of sugar instead of 16, so the heap reaches about 18 C. Adding material makes the airless middle bigger and further from any air -- it makes the thing that is wrong worse while appearing to follow the rule.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'Each of the three lessons ends with something you must supply: recovery, heat, air. What happens in each case if you leave it out?',
            options: ['The process costs more but produces the same result', 'The process stops completely and nothing at all happens', 'The material is lost and has to be replaced from new', 'The process does not slow down — it becomes a different process: the bale is rejected rather than dirtier, and the heap is cold and smelly rather than slow'],
            correctIndex: 3,
            hint: 'Is a rejected bale a slow bale? Is an airless heap a slow heap?',
            explanation: 'Skip the second pass and the bale is not dirtier, it is rejected. Skip the sorting and the melt is not costlier, it is ruined. Skip the air and the heap is not slower, it is a cold smelly heap making a sixteenth of the heat. Recycling does not fail gradually; it falls off a threshold, which is why one wrong item in a bin can matter more than the whole of the rest of the load. And in every case the waste already was the resource -- what had to be supplied was small, specific and nothing like the material.'
        }
    ]
};
