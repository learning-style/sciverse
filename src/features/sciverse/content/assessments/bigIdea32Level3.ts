import { AssessmentData } from '../../types';

/**
 * Big Idea 32 Assessment -- LEVEL 3 (grades 9-12).
 * Covers L3P32 (air as molecules, slip and Brownian motion, and the most penetrating
 * particle size), L3C32 (the photochemical cycle that makes no ozone, and the two
 * regimes it produces), L3B32 (the futile cycle, and the repair becoming the disease).
 *
 * The theme across all three is that the interesting quantity is not at an extreme: the
 * filter is weakest in the MIDDLE of the size range, the ozone is highest on a RIDGE
 * between two shortages, and the lung's response is harmful in the middle of its own
 * usefulness, since the cells that injure it are the only ones that clear it.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, answers spread
 * 3/3/3/3 and each verified in place.
 */
export const bigIdea32Level3Assessment: AssessmentData = {
    bigIdea: 32,
    level: 3,
    title: 'How Does Air Quality Affect Breathing?',
    subtitle: 'Level 3 -- A Minimum, a Ridge and a Futile Cycle',
    icon: '🌫️',
    questions: [
        // ── EASY ──
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'L2P32 said its size-squared rule fails below about a micrometre. Why?',
            options: ['Because the particles become too light for gravity to act on', 'Because air is separate molecules with gaps of about 0.07 micrometres, so a very small particle threads between them instead of pushing a smooth fluid aside', 'Because the particles start to dissolve in the air', 'Because drag stops depending on speed at small sizes'],
            correctIndex: 1,
            hint: 'What is air actually made of, and how far does a molecule travel between collisions?',
            explanation: 'The rule treats air as a continuous substance a particle has to shove out of the way, like syrup. Air is molecules, travelling about 0.07 micrometres between collisions -- so a 10 micrometre particle sees something effectively smooth, while a 0.1 micrometre one is about the size of the gaps. Down there it threads between molecules, meets less resistance and falls faster than the rule predicts. That correction is called slip.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'Add the three reactions of the photochemical cycle together. What is the net result?',
            options: ['Nothing at all — every species cancels, so the cycle makes no ozone however long the sun shines', 'One ozone molecule per turn', 'Two ozone molecules per turn', 'One nitrogen dioxide destroyed per turn'],
            correctIndex: 0,
            hint: 'Write out all three and strike out what appears on both sides.',
            explanation: 'NO2 + sunlight gives NO + O; O + O2 gives O3; O3 + NO gives NO2 + O2. Summed, that is NO2 + O + O3 + NO + O2 on the left and NO + O + O3 + NO2 + O2 on the right -- every species appears on both sides and cancels. One ozone is made in step 2 and destroyed in step 3, the nitrogen dioxide is handed back, and the parcel of air finishes exactly where it began.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'A macrophage engulfs a grain of silica. What happens next?',
            options: ['It dissolves the grain with acid within a few hours', 'It passes the grain into the bloodstream to be filtered out', 'Nothing useful — there is no enzyme for rock, so it cannot digest the grain and cannot put it down', 'It splits the grain into smaller fragments that can be exhaled'],
            correctIndex: 2,
            hint: 'What does a macrophage carry enzymes for, and is silica one of those things?',
            explanation: 'A macrophage works by wrapping the object in a pouch of its own membrane and fusing that with a lysosome full of digestive enzymes and acid. Against a bacterium this works, because a bacterium is protein, membrane and sugars and there is an enzyme shaped to cut each. Silica is silicon and oxygen in a lattice and soot is sheets of carbon -- no animal has ever needed a tool for either, so nothing in the lysosome touches it and the acid does nothing.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'Each Level 3 lesson found its key quantity in the same sort of place. Where?',
            options: ['At the largest setting of its dial', 'At the smallest setting of its dial', 'At zero', 'In the middle — a turning point between two opposing effects rather than at an extreme'],
            correctIndex: 3,
            hint: 'Think about where the filter is weakest and where the ozone is highest.',
            explanation: 'The filter is weakest at about 0.3 micrometres, in the middle, because impaction fails going down and diffusion fails going up. The ozone is highest on a ridge, between being short of radicals and short of nitrogen oxides. And the lung response is harmful in the middle of its own usefulness, since the cells that injure it are the only ones that clear it. Three turning points, and not one of them is found by pushing a dial as far as it goes.'
        },

        // ── MEDIUM ──
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'A HEPA filter is rated at 0.3 micrometres. What does that number mean?',
            options: ['The smallest particle the filter can catch', 'The hardest size to catch, so a guarantee there bounds the whole curve — it catches 0.01 micrometre particles better', 'The size of the gaps between its fibres', 'The average size of particle in household air'],
            correctIndex: 1,
            hint: 'Is it a floor, or a worst case?',
            explanation: 'An air filter is not a sieve -- its gaps are tens of micrometres wide, so if it worked by blocking it would catch nothing. It catches by collision, two ways: impaction, which gets stronger the bigger and faster the particle, and diffusion, which gets stronger the smaller and slower. One fails going down in size and the other going up, so the weak point is in between, at about 0.3 micrometres. A guarantee at the hardest size is a guarantee everywhere.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'If the cycle makes no net ozone, what does a volatile organic compound actually contribute?',
            options: ['The oxygen atoms that become ozone', 'The energy that drives the reaction', 'A return path: a peroxy radical converts nitric oxide back to nitrogen dioxide without spending an ozone to do it', 'A catalyst that speeds all three steps up'],
            correctIndex: 2,
            hint: 'Step 3 destroys an ozone. What if something else could do step 3 instead?',
            explanation: 'Ozone can only accumulate if something converts nitric oxide back to nitrogen dioxide WITHOUT spending an ozone, and a peroxy radical made from an organic compound does exactly that: RO2 + NO gives RO + NO2. Sum the cycle with that as step 3 and the net is RO2 + O2 gives RO + O3 -- one ozone made, with the nitrogen oxides cancelling out entirely. None of the oxygen in ozone comes from the organic molecule; it supplies the reason the ozone is not immediately unmade.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'B32 said the immune system causes inflammation in response to particles. What does the futile cycle change about that?',
            options: ['The inflammation is not a response to the damage — it IS the damage, because the particle is inert and every injury is done by the body trying to deal with it', 'The inflammation protects the lung and should not be interfered with', 'The inflammation only happens with chemically reactive particles', 'The inflammation stops once the particle is broken down'],
            correctIndex: 0,
            hint: 'What does the particle itself actually do to the tissue?',
            explanation: 'The particle does no direct harm at all -- it is chemically inert, which is precisely why nothing can digest it. It does not poison, dissolve, react or burn. What happens is that the macrophage dies with it inside, its lysosome contents spill into the surrounding tissue and damage it, more white cells arrive, and one of them engulfs the same particle. The particle is handed back every cycle, so every bit of the injury is the body own work, repeated for decades.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'L2B32 found the share reaching the alveoli peaks at 2.5 micrometres and falls below it. Why does it fall?',
            options: ['Because the nose becomes more effective at catching smaller particles', 'Because smaller particles dissolve before they land', 'Because the airways narrow too much for small particles to pass', 'Because a lung is a filter with the same two mechanisms — below the peak the particles are light enough to follow the air out, and further down diffusion catches them on the walls'],
            correctIndex: 3,
            hint: 'What do the airway branches do to big particles, and the airway walls to tiny ones?',
            explanation: 'A lung is an air filter made of wet tubes, catching big particles by impaction at the branches and small ones by diffusion onto the walls -- so it has the same minimum as a fibre filter, at about 0.3 to 0.5 micrometres. The alveolar share was not a biological curiosity but the same curve measured in a different filter. And the nose works by impaction too, so it is excellent at 20 micrometres and progressively worse as particles shrink.'
        },

        // ── HARD ──
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'A manufacturer advertises a filter "removing particles down to 0.1 micrometres" and says this beats a HEPA rated "only at 0.3". Both numbers are true. What is wrong?',
            options: ['Nothing — 0.1 is a smaller number, so it really does catch finer particles', 'Both are meaningless, since no filter has a size limit when its gaps are tens of micrometres wide', 'It treats 0.3 as a floor when it is the hardest size, so a rating quoted at 0.1 is a claim about an easier size and says nothing about 0.3', 'The HEPA standard is out of date'],
            correctIndex: 2,
            hint: 'Where on the capture curve does each quoted size sit?',
            explanation: 'The pitch rests on reading 0.3 micrometres as the smallest the filter can manage. It is the worst point on the curve, and a filter is tested there precisely because nothing is harder -- so one number bounds the whole thing. A filter could be excellent at 0.1 and poor at 0.3 and a 0.1 rating would never show it. These figures are test conditions rather than limits, so comparing two means first checking they were measured at the same size.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'A city cuts its oxides of nitrogen hard for twenty years. Kerbside nitrogen dioxide falls beautifully; summer ozone has not improved and in the centre has risen. What is happening?',
            options: ['The nitrogen dioxide measurements must be wrong, since less of an ingredient cannot give more of a product', 'They are walking the city across the ridge — cutting NOx in a radical-starved place first raises ozone, and further cuts will start lowering it', 'Ozone will keep rising as long as they keep cutting, so they should stop', 'The ozone is arriving from elsewhere and their own emissions are irrelevant'],
            correctIndex: 1,
            hint: 'Trace what happens to the ozone as NOx falls from 80 towards 25.',
            explanation: 'Starting deep in the radical-starved regime and cutting steadily, the ozone climbs -- 80 ppb of NOx gives 90 ozone, 56 gives 99, the ridge tops out near 50 at 100, and then 25 gives 80 and 12 gives 45. Ozone gets worse before it gets better, so the way out is forwards, cutting the solvents at the same time to lower the ridge. Nitric oxide is both an ingredient and a destroyer, which is why a product can rise when an ingredient falls.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'Why is asbestos in a category of its own, when a compact grain of the same chemistry is far less harmful?',
            options: ['Because asbestos dissolves slowly and releases a toxin', 'Because asbestos fibres are chemically more reactive than dust', 'Because fibres reach deeper into the lung than compact grains of the same mass', 'Because a fibre 20 micrometres long cannot be enclosed by a 15 micrometre macrophage, so the cell never closes and leaks its enzymes continuously rather than once at its death'],
            correctIndex: 3,
            hint: 'How big is a macrophage, and how long is a fibre?',
            explanation: 'A macrophage is about 15 micrometres across and an asbestos fibre can be 20 or more long, so the cell flows around one end, tries to close and cannot. It ends up holding a particle it has never enclosed, with its digestive enzymes leaking from a pouch that never sealed -- pouring acid onto the lung continuously while still alive, rather than once when it dies. Same chemistry, same lung, needles instead of blocks, and a completely different disease.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'A drug is proposed that damps down the lung response to dust. On this account the response IS the damage, so it should work. What is the catch?',
            options: ['The macrophage is also the only clearance there is, so damping it leaves the dust in place longer, running more cycles and pushing towards overload', 'There is no catch — removing the inflammation removes the disease', 'The collagen already laid down cannot be removed, so no drug could help anyone', 'Dust particles would simply be absorbed into the blood instead'],
            correctIndex: 0,
            hint: 'Past the last cilia, what is the only thing that can remove a particle at all?',
            explanation: 'Past the last ciliated airway there is no escalator, so a particle in an alveolus can only leave if a cell carries it -- and that cell is the macrophage whose death does the injuring. Damping the response slows the clearance, so the dust stays longer and runs more cycles, pushing towards the overload condition where removal nearly stops. There is no version without the cost, which is why the treatment is not inhaling the dust and the advances have been in extraction and masks.'
        }
    ]
};
