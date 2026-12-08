import { AssessmentData } from '../../types';

/**
 * Big Idea 29 Assessment -- LEVEL 3 (grades 9-12).
 * Covers L3P29 (a breath is a widening cone, so its share falls as 1/d^2, and the
 * crossover where the room overtakes one person), L3C29 (first order in germs and
 * zero order in soap, giving D = 7 s and the twenty seconds), L3B29 (the viral load
 * curve, the transmission threshold, and the pre-symptomatic share as an area).
 *
 * The theme across all three: every measure has a factor it cannot reach. A fan
 * cannot enter a jet, a duration cannot reach a germ under grease, and no speed of
 * isolating touches the spreading that happened before anybody knew.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, answers spread
 * across all four positions.
 */
export const bigIdea29Level3Assessment: AssessmentData = {
    bigIdea: 29,
    level: 3,
    title: 'How Do Diseases Spread and Stop?',
    subtitle: 'Level 3 -- A Cone, a Decade and a Curve',
    icon: '🦠',
    questions: [
        // ── EASY ──
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'Why does a jet of exhaled breath widen as it travels?',
            options: ['Because turbulence drags surrounding air inwards and carries it along — entrainment', 'Because the air molecules repel one another', 'Because warm breath rises and spreads as it cools', 'Because the breath loses speed and so takes up more room'],
            correctIndex: 0,
            hint: 'A fast stream of air in still air is turbulent. What does the churning do to the air around it?',
            explanation: 'Turbulence at the edge of a fast stream mixes in the surrounding air and the jet carries it along, so the cone opens at roughly 0.2 m of width per metre travelled. Crucially, entrainment removes none of the exhaled air -- the jet carries exactly as much at 2 m as at the mouth, just mixed into far more borrowed air.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'A handwash is first order in germs. What does that mean each second removes?',
            options: ['A fixed number of germs, so dirtier hands take longer', 'A fixed share of whatever is left', 'All the germs the lather has reached so far', 'An amount set by how much soap you used'],
            correctIndex: 1,
            hint: 'First order means the rate is proportional to how much is left.',
            explanation: 'First order means the rate is proportional to the amount remaining, so a fixed share goes each second rather than a fixed number. Soap tails are in vast excess and searching; what runs out is intact germs to find. The consequence is that the time for a tenfold fall does not depend on where you started.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'What is the transmission threshold on a viral load curve?',
            options: ['The load at which symptoms begin', 'The load at which a test first turns positive', 'The highest load the immune system will allow', 'The load — about 10⁵ copies per mL — below which a person passes it to almost nobody'],
            correctIndex: 3,
            hint: 'A laboratory can detect far less virus than it takes to infect somebody else.',
            explanation: 'Tests detect a handful of copies, but laboratories almost never culture live virus from swabs below about 10^5 copies per mL. Below that a person can be positive and still infect almost nobody. So the infectious part of an infection is the piece of the load curve above that line, which is what makes the pre-symptomatic share an area rather than a number.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'Why are symptoms a poor alarm for an infection?',
            options: ['Because people ignore mild symptoms and carry on as normal', 'Because tests are more sensitive than symptoms are', 'Because symptoms are the immune response arriving, so the alarm goes off when the defence starts rather than when the danger does', 'Because the incubation period is different in every person'],
            correctIndex: 2,
            hint: 'What actually causes the fever and the aches?',
            explanation: 'Cytokines released by infected cells recruit the killing response and also act on the hypothalamus to raise temperature. One signal, two consequences -- so the fever and the falling viral load are two faces of the same arrival. A symptom is not the disease announcing itself; it is your body announcing that it has finally noticed, and the gap between those moments is where pre-symptomatic spread lives.'
        },

        // ── MEDIUM ──
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'A breath jet leaves a 2 cm mouth and widens by 0.2 cm for every cm travelled. What share of your next breath is theirs at 50 cm?',
            options: ['10%, from 2 cm over 20 cm of width', 'About 2.8%: the width is 12 cm, so the dilution is (12/2)² = 36', '4%, since the width has grown six times', 'About 0.23%, the two-metre figure'],
            correctIndex: 1,
            hint: 'Work out the width first, then square the ratio — areas go as the square.',
            explanation: 'Width = 2 + 0.2 x 50 = 12 cm. The share goes as the ratio of areas, so dilution = (12/2)² = 36 and the share is 1/36 = 2.8%. Two traps: the mouth\'s own 2 cm is part of the width, and the fall goes as the square of the ratio because the jet spreads over a circle whose area grows as d².'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'The decimal reduction time for soap and water is about D = 7 s. Starting from a million germs, what does 20 seconds of scrubbing leave?',
            options: ['About 350,000 — roughly two thirds removed', 'About 100,000, one tenfold fall', 'About 1,400: 20/7 = 2.86 tenfold falls, so a 720-fold drop', 'None — 20 seconds is the standard, so it finishes the job'],
            correctIndex: 2,
            hint: 'How many tenfold falls fit into 20 seconds?',
            explanation: '20 / 7 = 2.86 tenfold falls, so the drop is 10^2.86 = 720-fold and 1,000,000 / 720 = about 1,400 germs left. Which is also where the famous twenty seconds comes from: the public health target is a 3-log reduction, and 3 x 7 s = 21 s, rounded to 20.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'A virus has R₀ = 1.5 and its load peaks one day before symptoms, giving a pre-symptomatic share of 52%. Can isolating on symptoms hold it down?',
            options: ['Yes: 1.5 × 0.52 = 0.78, and the threshold is 1/1.5 = 67%, so 52% is comfortably under it', 'No — over half the spreading is invisible, so isolation cannot catch enough', 'No: 52% is well above the 33% threshold', 'It cannot be answered without knowing how long people stay infectious'],
            correctIndex: 0,
            hint: 'Multiply, compare with 1 — and remember the threshold is 1/R₀, not a fixed third.',
            explanation: '1.5 x 0.52 = 0.78, under 1, so it fades out. The threshold is 1/R₀ = 67% here, not the 33% that applies at R₀ = 3. A feebly transmitting virus can afford to peak well before symptoms; a highly transmitting one cannot afford to peak before them at all. The same curve shape is harmless on one virus and fatal on another.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'In a sealed room at 2,000 ppm the crossover — where the whole room overtakes the one person facing you — sits at 40 cm. Ventilate to 800 ppm and where does it go?',
            options: ['Inwards, to about 20 cm, because the air is now safer', 'It disappears, because ventilation removes the jet', 'Nowhere: the crossover depends only on the jet', 'Outwards, to about 93 cm, because the background the jet has to beat is now lower'],
            correctIndex: 3,
            hint: 'The crossover is where the two shares are equal. Which of the two did ventilating change?',
            explanation: 'Ventilating lowers the room share from 3.95% to 0.95% and does nothing at all to the jet, which a fan cannot reach into. So the jet stays the bigger share further out, and the crossover moves from 40 cm to 93 cm. Outdoors there is no crossover at all. So ventilation makes distance matter MORE -- it is what makes standing back worth doing.'
        },

        // ── HARD ──
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'Moving from 1 m to 2 m away cuts a jet from 0.83% to 0.23% — a saving of 0.6 percentage points — in every room. Why is that step worth 13% in a sealed room and 73% outdoors?',
            options: ['Because a measure\'s worth depends on what is left when it has finished, and the backgrounds are 3.95% and 0%', 'Because jets travel further in clean air, so the saving is larger outdoors', 'Because outdoor air is colder, which makes droplets fall faster', 'Because the 0.6 points is only an average and outdoors it is really larger'],
            correctIndex: 0,
            hint: 'The physical saving is identical. What differs is the total it is a share of.',
            explanation: 'Nothing about the jet changes. At 2,000 ppm the totals are 4.78% and 4.18%, a 13% cut; outdoors they are 0.83% and 0.23%, a 73% cut. The same physical saving is worth nearly six times as much at one end as the other. That is the general shape: where two things add and you can fix only one, fix the bigger -- and fixing it raises the value of fixing the other.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'Alcohol gel has a much shorter decimal reduction time than soap against enveloped viruses — say 2 s against 7 s. Why do hospitals still send staff to a sink when hands are visibly dirty?',
            options: ['Because gel\'s 2 s only holds in a laboratory and is slower on real skin', 'Because gel dries the skin too much over a long shift', 'Because a decimal reduction time is only defined over the germs the agent acts on, and a germ under grease has none at all', 'Because soap reaches a higher total log reduction given enough time'],
            correctIndex: 2,
            hint: 'What is D for a germ the agent never touches?',
            explanation: 'D says nothing about germs it never meets. A germ shielded by grease is not being acted on slowly -- it is not being acted on, so its D is undefined and no duration reaches it. Soap also lifts the dirt and rinses it away, removing the hiding place as well as the germ. A faster D on a smaller share is a worse wash: ten decades applied to 85% of a hand still leaves 150,000 of a million germs.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'A virus mutates so it provokes less early inflammation: people now feel well for an extra day and a half. It copies at the same rate, reaches the same peak load, and R₀ is unchanged. What has happened?',
            options: ['Nothing of consequence: R₀ is unchanged, so the outbreak behaves identically', 'It is more dangerous — the symptom line moved later while the peak stayed put, so the share isolation cannot touch rises from 45% to about 76%', 'It has become milder, since less inflammation means less illness and less harm', 'It is more dangerous because a longer well period means a longer infectious period overall'],
            correctIndex: 1,
            hint: 'The symptom line sits where the immune response becomes noticeable. Which of the two clocks did the mutation move?',
            explanation: 'The peak is set by replication, the symptom line by when the response becomes noticeable. Delaying the second while the first stays put slides more of the above-threshold area to the left of the line: 45% becomes about 76%, and isolation\'s best possible score goes from 1.35 to 2.28. Every individual has a better time and the population a much worse one. The pleasant disease is the dangerous one -- which is why colds are everywhere and SARS is not.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'What do all three Level 3 lessons of this Big Idea have in common?',
            options: ['Each one replaces a measured constant with a derived one', 'Each one ends in an inverse-square law', 'Each one shows that Level 2 had the arithmetic wrong', 'Each one found a factor that the obvious improvement does not multiply'],
            correctIndex: 3,
            hint: 'Ask what each lesson says you cannot fix by pushing harder on what you were already doing.',
            explanation: 'A fan cannot enter a jet, so ventilation and distance act on different shares. A duration cannot reach a germ under grease, so D and coverage act on different shares. And no speed of isolating touches spreading that happened before anybody knew. Three measures, three untouched factors -- and in each case the answer is not to push harder on the thing you were already pushing.'
        }
    ]
};
