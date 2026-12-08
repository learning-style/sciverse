import { AssessmentData } from '../../types';

/**
 * Big Idea 29 Assessment -- LEVEL 2 (grades 6-8).
 * Covers L2P29 (a contact is a dose of shared air, read off a carbon dioxide
 * monitor), L2C29 (counting soap molecules against the job, and finding reach
 * rather than strength is the lever), L2B29 (R0 x the pre-symptomatic share,
 * and the 1/R0 threshold that decides whether isolation can work at all).
 *
 * The theme across all three is that the lever people reach for -- distance,
 * more soap, isolating harder -- is not the one that moves the number.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, and the
 * correct answers spread across all four positions.
 */
export const bigIdea29Level2Assessment: AssessmentData = {
    bigIdea: 29,
    level: 2,
    title: 'How Do Diseases Spread and Stop?',
    subtitle: 'Level 2 -- A Dose, a Count and a Clock',
    icon: '🦠',
    questions: [
        // ── EASY ──
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'A classroom monitor reads 2,000 ppm of carbon dioxide while outdoor air reads 420 ppm. Where did the extra 1,580 ppm come from?',
            options: ['Out of the lungs of the people in the room', 'From the heating, which burns gas', 'From the walls and furniture warming up', 'From the sunlight coming through the window'],
            correctIndex: 0,
            hint: 'In an ordinary classroom, ask what the only source of carbon dioxide is.',
            explanation: 'People are the only source of carbon dioxide in an ordinary classroom, so every molecule above the outdoor 420 ppm came out of somebody and has not yet been replaced by fresh air. That is what makes carbon dioxide such a useful tracer: it is harmless at these amounts, easy to measure, and it travels with the breath you actually care about.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'What makes a soap molecule able to do a job that neither water nor oil can do alone?',
            options: ['It is much smaller than a water molecule, so it fits into tighter spaces', 'It has a water-liking head at one end and a fat-liking tail at the other', 'It is acidic, so it dissolves the germ', 'It carries an electric charge that kills germs on contact'],
            correctIndex: 1,
            hint: 'Think about the two ends and what each one wants.',
            explanation: 'A soap molecule has two ends that want opposite things: a water-liking head and a long fat-liking tail. The tails push into a virus fat layer and prise it apart, then the molecules gather round the fragments with tails in and heads out -- a micelle -- whose water-liking outside lets water carry the whole thing away.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'What does pre-symptomatic spread mean?',
            options: ['Spreading by people who never develop symptoms at all', 'Spreading that happens in the first week of an outbreak', 'The share of all the passing-on that happens before the person feels ill', 'Spreading from surfaces rather than from people'],
            correctIndex: 2,
            hint: 'It is a share of something, and the something is not days.',
            explanation: 'It is the share of all the transmissions that happen before the spreader feels ill, measured by contact tracing. It matters because feeling ill is not the virus arriving -- it is your body reacting -- so the two clocks can go off in either order, and everything you do once you know is already too late for the spreading that came first.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'Why does the rebreathed-air formula subtract the outdoor 420 ppm before dividing by 40,000?',
            options: ['To make the arithmetic easier, since 40,000 divides neatly', 'To allow for the carbon dioxide that leaks out of the windows', 'Because monitors are only accurate above 420 ppm', 'Because the outdoor 420 ppm came from the sky, not from a person'],
            correctIndex: 3,
            hint: 'Ask which molecules were in the room before anybody walked in.',
            explanation: 'Only the excess over outdoor air is breath. The first 420 ppm was already there and came from the sky. Dividing 1,500 by 40,000 instead of 1,080 by 40,000 counts the sky as somebody exhaling -- which is also why the outdoor figure should be measured rather than assumed: a traffic-filled street sits nearer 500 ppm than 420.'
        },

        // ── MEDIUM ──
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'A school hall reads 1,500 ppm during a 40 minute assembly. Sitting still, a person breathes 8 litres a minute. How much of other people\'s air does each person take in?',
            options: ['About 12 litres, from 1,500 / 40,000', 'About 8.6 litres: (1,500 − 420) / 40,000 = 2.7%, then 0.027 × 8 × 40', 'About 2.7 litres, one for each per cent', 'About 320 litres — everything breathed in that time'],
            correctIndex: 1,
            hint: 'Subtract first, divide second, then multiply by the breathing rate and the minutes.',
            explanation: '(1,500 − 420) / 40,000 = 1,080 / 40,000 = 0.027, so 2.7% of each breath has been inside somebody else. Then 0.027 x 8 L/min x 40 min = 8.6 litres. Watch the units do the explaining: ppm over ppm cancels to a plain share, and litres per minute times minutes leaves litres.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'A flu virus is a ball 100 nm across, so its surface is 4 x pi x 50 x 50 = 31,416 nm². A soap head covers about 0.5 nm². How many soap molecules does it take to wrap one virus?',
            options: ['About 157, from 31,416 divided by 200', 'About 15,700, taking half the surface', 'About 63,000, from 31,416 / 0.5', 'About 628,000, multiplying by 20'],
            correctIndex: 2,
            hint: 'Divide the surface to be covered by the area one molecule covers.',
            explanation: '31,416 nm² / 0.5 nm² = about 63,000 molecules. Square nanometres divided by square nanometres cancel, leaving a plain count -- which is right, because the answer is a number of molecules rather than an area. One drop of soap holds about 1 x 10^19 molecules, so a single drop could wrap 1.6 x 10^14 viruses.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'A new germ has R₀ = 2.0, and contact tracing finds 35% of its spreading happens before symptoms. Can isolating people when symptoms start hold it down on its own?',
            options: ['No — 35% of the spreading gets through, and anything getting through means it grows', 'No — 35% is above a third, and a third is always the threshold', 'Yes, but only if isolation happens within a day of symptoms starting', 'Yes, just: 2.0 × 0.35 = 0.70, and the threshold is 1 / 2.0 = 50%'],
            correctIndex: 3,
            hint: 'Multiply, then compare with 1. The threshold is 1 / R₀, which moves with the germ.',
            explanation: '2.0 x 0.35 = 0.70, which is below 1, so each round of spreading is smaller than the last and it fades out. Invisible spreading is not the same as unstoppable spreading -- there just has to be little enough of it. And the threshold is not a fixed third but 1/R₀: 77% at R₀ = 1.3, 50% at 2.0, 33% at 3.0, and 6.7% for measles.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'Which is the bigger dose of other people\'s air: 20 minutes in a stuffy room at 2,000 ppm, or a full 60 minute lesson in a ventilated one at 800 ppm?',
            options: ['The 20 minutes: 6.3 litres against 4.6 litres', 'The 60 minutes, because three times the time must mean a bigger dose', 'They are identical, since the two effects cancel exactly', 'Neither — below 1,000 ppm the dose is zero'],
            correctIndex: 0,
            hint: 'Work out each share, then multiply by 8 litres a minute and the minutes.',
            explanation: 'At 2,000 ppm the share is 3.95%, so 0.0395 x 8 x 20 = 6.3 litres. At 800 ppm it is 0.95%, so 0.0095 x 8 x 60 = 4.6 litres. A short lesson in bad air beats a long one in good air, which is genuinely useful: if a room cannot be ventilated, shorten the time spent in it.'
        },

        // ── HARD ──
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'Two sealed classrooms both read 2,000 ppm with thirty people in them for an hour. In one the chairs are 30 cm apart; in the other somebody has spread them to 2 metres. Has spreading the chairs cut the rebreathed share?',
            options: ['Yes — 2 metres is the safe distance, so the dose must be far smaller', 'Partly: the share halves, because the air has further to travel', 'No. The monitor reads the same, so the air is the same', 'It cannot be answered without knowing the size of the rooms'],
            correctIndex: 2,
            hint: 'Read the instrument. What is it measuring, and can the chairs argue with it?',
            explanation: '2,000 ppm means 4% of every breath has been through a person, in both rooms. Distance protects against the unmixed jet of breath close up, and within a metre or two it works well -- but the jet does not stop there. It slows, spreads and joins the room air, and then it is simply what everybody breathes. In a sealed room distance buys minutes; an hour is long past that. Distance and ventilation are different precautions, and the monitor only ever measured the second.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'Norovirus has no fat layer — its coat is packed protein. Alcohol gel works by wrecking fat layers, yet hospitals insist on soap and water for norovirus. Why does soap still work?',
            options: ['Because soap is stronger than gel, so it gets through the protein coat', 'Because you use soap for longer, and enough time breaks any coat', 'Because soap changes the pH, which the protein coat cannot survive', 'Because lifting the germ off and rinsing it away is a separate job that needs no fat layer'],
            correctIndex: 3,
            hint: 'Soap was doing two different jobs. Which of them needs a fat layer?',
            explanation: 'Soap does two jobs. Breaking needs the fat layer: the tails slide in and the wall falls apart. Lifting needs only the two ends -- tails to the dirt, heads to the water -- and works on anything. Against norovirus soap cannot break, and rinses it away regardless, because a germ down the drain is as harmless as a germ in pieces. Alcohol gel dries rather than rinses, so it can break but never lift: not enough is mended by more, but not able is mended by nothing.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'SARS in 2003 and the virus behind COVID in 2020 both had R₀ of about 3. Isolation eradicated the first after 8,000 cases and could not contain the second. What explains it?',
            options: ['Only 5% of SARS spreading came before symptoms against 44% for COVID, because SARS multiplied deep in the lungs and its relative multiplies in the nose and throat', 'The 2020 virus was simply stronger, so it spread faster at every stage', 'People had partial immunity to SARS already, so they noticed it sooner', 'The 2003 response was better organised and faster to trace contacts'],
            correctIndex: 0,
            hint: 'Both were new to humans, so nobody had immunity. Ask where in the airway each one grew best.',
            explanation: '3.0 x 0.05 = 0.15 against 3.0 x 0.44 = 1.32 -- same R₀, opposite side of 1. SARS multiplied deep in the lungs: a long way from the exit, and air-sac damage makes a person properly ill fast, so it announced itself first and spread second. Its relative multiplies in the nose and throat, right at the exit, in tissue that feels like the start of a cold. The nose is a worse alarm and a better launchpad, and the tissue sets the clock.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'What do all three Level 2 lessons of this Big Idea have in common?',
            options: ['Each one shows that a germ is harder to stop than Level 1 suggested', 'Each one measures something invisible and finds the visible lever is the wrong one', 'Each one ends in a repeated multiplication that runs away above 1', 'Each one depends on how crowded a place is'],
            correctIndex: 1,
            hint: 'Compare what people reach for in each case with what the arithmetic says moves the number.',
            explanation: 'Ventilation is a quantity no sense reports, so people judge a room by how far apart the chairs are -- and distance cannot fix stale air. Coverage decides a hand wash, so people add soap, which is already in surplus 160 million to one. And when a person becomes infectious is unknowable from outside, so every defence that waits for symptoms is multiplied by a share nobody can see. In each case the measurable thing and the visible thing were different.'
        }
    ]
};
