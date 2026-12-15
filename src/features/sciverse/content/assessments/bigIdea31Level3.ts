import { AssessmentData } from '../../types';

/**
 * Big Idea 31 Assessment -- LEVEL 3 (grades 9-12).
 * Covers L3P31 (a sewer as an open channel that cannot climb, and depth as the thing it
 * spends), L3C31 (the ladder of electron acceptors, the empty second rung, and crown
 * corrosion), L3B31 (the biofilm, oxygen reaching 0.1 mm, and the life being on the wall).
 *
 * The theme across all three is that the thing being measured was somewhere other than
 * where it was being looked for: the physics looked for a problem of flow and found one
 * of depth, the chemistry looked in the river and found the bill paid in the sewer, and
 * the biology looked in the water and found the life on the wall.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, answers spread
 * 3/3/3/3 across the four positions and each verified in place.
 */
export const bigIdea31Level3Assessment: AssessmentData = {
    bigIdea: 31,
    level: 3,
    title: 'How Do Cities Move Water and Waste?',
    subtitle: 'Level 3 -- A Slope, a Ladder and a Film',
    icon: '🚰',
    questions: [
        // ── EASY ──
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'A drinking main can run over a hill but a sewer cannot climb even one metre. What is the structural difference?',
            options: ['The sewer is made of concrete, which cannot take internal pressure', 'The main is full and pressurised, while the sewer is an open channel moved only by the slope of its own surface', 'The sewer is wider, so the water in it is heavier', 'The main is laid in straight lines and the sewer has to follow the streets'],
            correctIndex: 1,
            hint: 'What is above the water in each pipe?',
            explanation: 'Water fills a drinking main corner to corner and the pressure pushes everywhere at once, so it climbs the near side of a hill because the pressure behind it exceeds the weight of the column in front -- a pressurised pipe does not care about the shape of the ground. A sewer runs part-full with air above it and a free surface open to the atmosphere, which is an open channel, and the only thing moving it is the slope of that surface. So every metre must be lower than the metre before it.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'Sewage carries about 2 mg/L of dissolved oxygen and the bacteria in the pipe use about 6 mg/L per hour. How long does the oxygen last?',
            options: ['About 20 minutes', 'About 3 hours, the length of the journey', 'About 12 hours', 'It never runs out, because air sits directly above the water'],
            correctIndex: 0,
            hint: 'Divide what there is by how fast it goes.',
            explanation: '2 divided by 6 is a third of an hour, which is 20 minutes, against a journey of nearly three hours for a six kilometre city. So about nine-tenths of a sewer journey has no oxygen in the water at all. The air above the water does not rescue it -- oxygen dissolves into water far too slowly to keep up with a demand of 6 mg/L every hour, which is also why blowing air into a sewer is such an expensive repair.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'What is a biofilm?',
            options: ['A thin layer of oil floating on the water surface', 'A filter membrane used in treatment works', 'A living layer of cells anchored to a surface and embedded in a matrix of strands they secrete', 'A cloud of free-swimming bacteria carried along by the flow'],
            correctIndex: 2,
            hint: 'What do bacteria do when they are given a surface?',
            explanation: 'Given a surface of any kind, bacteria stop drifting and attach to it, then begin secreting long strands of sugar that tangle into a sticky matrix, and settle down inside it. The result is a structure with cells at different depths doing different jobs, not a smear of loose cells -- and it is the normal way bacteria live almost everywhere, with free-swimming being the exception. In a sewer the layer is one to two millimetres thick; in a drinking main it is thinner and still everywhere.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'Each Level 3 lesson in this Big Idea found the thing it was measuring in a different place from where Level 2 looked. Which set?',
            options: ['Flow, river, reservoir', 'Pressure, treatment works, tap', 'Volume, estuary, filter bed', 'Depth, sewer, pipe wall'],
            correctIndex: 3,
            hint: 'What did each lesson actually turn out to be about?',
            explanation: 'The physics looked like a problem of flow and turned out to be one of depth -- a quantity a city has a fixed amount of and can never earn back. The chemistry had sent its oxygen bill to the river and found it falling due in the sewer, within twenty minutes. And the biology had counted germs in the water and found the life anchored to the pipe wall. In each case Level 2 was measuring the right quantity in the wrong place.'
        },

        // ── MEDIUM ──
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'Why is a 900 mm sewer allowed a slope of 1 in 2,174 when a 200 mm one needs 1 in 250, if both must flow at about 0.6 m/s?',
            options: ['Because a bigger pipe is smoother inside, so there is less friction per metre', 'Because the water in a bigger pipe is deeper and therefore heavier', 'Because doubling the diameter multiplies the water carried by four and the wall it drags on by only two, so there is more weight per unit of drag', 'Because a bigger pipe carries more water, and more water always flows faster'],
            correctIndex: 2,
            hint: 'Compare how the cross-section grows with how the distance round the edge grows.',
            explanation: 'Water in a pipe is held back by the wall it touches and carried forward by the weight of water above the slope, and those two do not scale together: the water grows with the area of the cross-section while the wall grows only with the distance round the edge. So a bigger pipe carries twice as much water per unit of wall for each doubling, meaning twice the weight pushing each unit of drag, and it needs less slope for the same speed. The pipes are not faster -- they are flatter at the same speed.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'When the oxygen runs out, bacteria move down a ladder of acceptors: oxygen, nitrate, sulfate, carbon dioxide. Why does a sewer land on sulfate within half an hour?',
            options: ['Because sulfate is the most energetic acceptor after oxygen', 'Because nitrate is destroyed by the acidity of sewage', 'Because sewage carries more sulfate than nitrate by weight, so sulfate is reached first', 'Because the nitrate rung is effectively empty — sewage nitrogen arrives as ammonium, which has already given its electrons away'],
            correctIndex: 3,
            hint: 'What chemical form does the nitrogen in waste from bodies arrive in?',
            explanation: 'Nitrate sits above sulfate on the ladder and would be used first if it were there, but raw sewage contains almost none: its nitrogen arrives as ammonium, which is at the wrong end, and turning ammonium into nitrate needs a separate group of bacteria, oxygen and days of time, none of which a sewer has. So the sewer falls past the second rung after twenty minutes of oxygen and lands on sulfate, whose product is hydrogen sulfide. The rungs are used strictly in order of the energy they pay.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'Oxygen penetrates about 0.1 mm into a biofilm. What does that mean for a film 1 mm thick with fully oxygenated water flowing over it?',
            options: ['About 90% of the living layer has no oxygen at all', 'The whole layer is supplied, because the water above it is saturated', 'The film cannot grow thicker than 0.1 mm', 'Oxygen reaches the wall but not the outer surface'],
            correctIndex: 0,
            hint: 'Compare the penetration depth with the thickness.',
            explanation: 'Oxygen arrives by diffusion and is consumed on the way in by every cell it passes, so the eating wins quickly and it reaches about a tenth of a millimetre before it is all gone -- the same limit L3B2 found for a cell. In a 1 mm film the aerobic part is a skin and the other 0.9 mm is anaerobic, even with saturated water above. That is where the sulfide is made, which is why engineers measure oxygen and sulfide in the same pipe and both readings are correct.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'L3P31 sets the shortest permitted gravity run at 1.2 km, and every pipe runs at about 0.6 m/s. Why does that matter to the chemistry?',
            options: ['Because a shorter run means a smaller pipe, which carries less sulfate', 'Because 1.2 km at 0.6 m/s is 33 minutes, and the oxygen only lasts 20 — so the shortest run a code permits is already anaerobic', 'Because the sewage arrives at the works before the bacteria can start eating', 'Because a pumping station re-oxygenates the sewage, resetting the ladder'],
            correctIndex: 1,
            hint: 'Turn the distance into a time, then compare it with how long the oxygen lasts.',
            explanation: '1,200 metres at 0.6 m/s is 2,000 seconds, which is 33 minutes, against 20 minutes of oxygen -- so every gravity sewer is past the first rung by its own geometry and none of them is faulty. The minimum slope sets a speed, the speed and the depth limit set a distance, and that distance is longer than the chemistry can survive aerobically. Neither lesson could have found that alone, which is why the two lock together.'
        },

        // ── HARD ──
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'A flat town is 4 km across, the sewer starts 1.2 m down and the trench limit is 6 m. A 300 mm pipe at 0.22% does not reach. What is the cheapest fix?',
            options: ['Make it steeper, so the sewage leaves the town faster and spends less time underground', 'Add a pumping station halfway, which is the only option on flat ground', 'Lay two 300 mm pipes side by side, so each carries half and can be flatter', 'Go up to 450 mm, whose 0.12% falls only 4.8 m and finishes at exactly 6.0 m'],
            correctIndex: 3,
            hint: 'Work out the fall for each pipe, then ask what is actually running out.',
            explanation: 'The 300 mm pipe falls 4,000 x 0.0022 = 8.8 m and finishes at 10.0 m, past the limit. A 450 mm pipe at 0.12% falls 4.8 m and arrives at exactly 6.0 m, needing no pumping station -- so a bigger pipe is the shallower trench, which is the opposite of the instinct, and the extra concrete costs far less than four more metres of trench. Steeper is worse, not better: speed is not what runs out, depth is, and steepness is the rate at which you spend it.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'A coastal sewer has seawater leaking in, raising sulfate from 50 to 2,700 mg/L. What does that change, and what does it not?',
            options: ['It shortens the twenty minutes of oxygen, because sulfate competes for the same electrons', 'It changes nothing, since sulfate is not consumed in the reaction', 'It extends rung three from about 5.6 hours to 300, so sulfide is made for the whole journey — but it leaves the twenty minutes of oxygen untouched', 'It makes the sewage more corrosive, so the pipe is attacked from the inside at the waterline'],
            correctIndex: 2,
            hint: 'Rungs are used in order. Can stock on a lower rung change how long a higher one lasts?',
            explanation: 'The oxygen runs out in twenty minutes because of how much oxygen there is and how fast it is used; nothing on rung three appears in that division, so stock on a lower rung cannot shorten a higher one. What the extra sulfate changes is how long rung three can run -- an inland sewer might exhaust its sulfate on a long journey and drop to methane, while a coastal one never will. And sulfate certainly is consumed: it takes the electrons and becomes hydrogen sulfide, which is the whole point.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'A company samples a suspect main twice and finds zero germs both times, yet a resident fell ill in between. How can both zeros be accurate?',
            options: ['The samples were too small, so the germs were present but 100 millilitres missed them', 'A biofilm sheds in patches rather than leaking steadily, so the count arrives in spikes minutes long with genuine zeros between them', 'The germs died in the sample bottle before they could be counted', 'The resident must have been infected from a different source'],
            correctIndex: 1,
            hint: 'How does a patch of film leave the wall?',
            explanation: 'A patch grows until a pressure surge or a valve operation dislodges it, and then it lets go in one piece and travels down the pipe as a lump carrying everything that lived in it. So the count is spikes with genuine zeros between, and both samples can be perfectly accurate while the main is still the cause. The too-small-a-sample answer is a real effect but a counting problem, fixable by sampling more; this cannot be, because between the spikes there is nothing there to find.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'Three repairs for a corroding sewer: blow air in, dose nitrate, or line the pipe. Which treats the cause, and why is it available at all?',
            options: ['Dosing nitrate — oxygen cannot be stockpiled while nitrate dissolves in any quantity, so one dose at the head restocks rung two for the whole journey', 'Blowing air in, because the problem began when the oxygen ran out', 'Lining the pipe, because the damage is acid attacking concrete', 'None of them — the reaction cannot be influenced, only survived'],
            correctIndex: 0,
            hint: 'Compare how much oxygen water can hold with how much nitrate it can hold.',
            explanation: 'Oxygen dissolves so poorly that 2 mg/L is near the ceiling against a demand of 6 mg/L per hour, so topping up rung one means re-dissolving it along the entire pipe forever. Nitrate dissolves in any quantity, so one dose at the start supplies the journey -- 15 mg/L buys 7.5 hours. Lining saves the concrete and still makes a toxic gas that attacks whatever is downstream. The repair that works does not block or slow the reaction: it offers the bacteria a better deal, and their own competition does the rest.'
        }
    ]
};
