import { AssessmentData } from '../../types';

/**
 * Big Idea 32 Assessment -- LEVEL 2 (grades 6-8).
 * Covers L2P32 (terminal velocity, and settling speed as the square of the size),
 * L2C32 (ozone assembled hours downwind, and the titration that keeps the kerb low),
 * L2B32 (the mucus escalator, and the alveoli it does not reach).
 *
 * The theme across all three is that the dangerous quantity is the DESTINATION rather
 * than the amount released: the dust you can see removes itself, the ozone a city makes
 * is breathed in the countryside, and the particles that matter are the ones landing
 * past the end of the only way out.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, answers spread
 * 3/3/3/3 and each verified in place.
 */
export const bigIdea32Level2Assessment: AssessmentData = {
    bigIdea: 32,
    level: 2,
    title: 'How Does Air Quality Affect Breathing?',
    subtitle: 'Level 2 -- A Square, a Distance and an Escalator',
    icon: '🌫️',
    questions: [
        // ── EASY ──
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'P32 said gravity wins for large particles and air resistance wins for small ones. What is wrong with that?',
            options: ['Air resistance never acts on particles this small', 'Gravity is the only force acting once a particle is falling', 'Neither ever wins — a falling particle speeds up until drag exactly equals its weight, and then they stay equal', 'The two forces alternate, first one and then the other'],
            correctIndex: 2,
            hint: 'What happens to the drag as the particle speeds up?',
            explanation: 'A released particle accelerates, and as it speeds up the drag grows, until the drag has grown to exactly equal the weight. At that point the two cancel and the particle stops accelerating -- which is the terminal velocity. From then on they are exactly equal, for a grain of grit and a speck of smoke alike. A big particle falls fast because it takes a high speed to make the drag match its weight, not because gravity is beating anything.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'Why is the ozone reading at the kerb of a busy road usually low?',
            options: ['Fresh nitric oxide destroys ozone on contact, and the sunlight chemistry that makes it takes hours', 'Ozone is heavier than air, so it sinks away from the road', 'Vehicles filter the ozone out of the air as they pass', 'Ozone only forms over open countryside, never over a city'],
            correctIndex: 0,
            hint: 'Two separate effects, and both push the same way.',
            explanation: 'Nitric oxide and ozone react on contact -- NO + O3 gives NO2 + O2, the titration reaction -- and it is fast and needs no sunlight, so air full of fresh exhaust is actively stripped of whatever ozone drifts into it. Meanwhile the chemistry that makes ozone needs two to five hours of daylight, and the air is moving the whole time. Both effects point the same way, which is why the busiest place in a city can be one of the lowest-ozone places in it.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'What is the mucus escalator?',
            options: ['A layer of fat that lines the airways and traps particles', 'Cilia beating under a blanket of mucus, sweeping it up to the throat at about a centimetre a minute', 'The rush of air during a cough', 'A set of valves that stop particles entering the lungs'],
            correctIndex: 1,
            hint: 'What lines nearly all of the airways, and which way does it move?',
            explanation: 'Nearly all the airways are lined with cilia -- microscopic hairs, millions of them, all beating in the same direction under a thin blanket of mucus, which they sweep steadily upwards towards the throat at roughly one centimetre a minute. A particle landing in the windpipe 25 cm down is gone in about 25 minutes, swallowed and dealt with by the stomach. A cough is a different thing entirely and cannot reach anywhere near the bottom.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'In all three lessons the dangerous quantity turned out to be the same kind of thing. What was it?',
            options: ['How much was released', 'How poisonous the substance was', 'How many people were nearby', 'Where it ends up — how long it stays airborne, where it gets assembled, and how deep it lands'],
            correctIndex: 3,
            hint: 'A factory can cut its emissions and worsen its air. What changed?',
            explanation: 'The dust you can see removes itself in minutes while the fine part is still there tomorrow; the ozone a city manufactures is delivered forty kilometres downwind; and the particles that matter are the ones small enough to land past the end of the escalator. In every case the quantity that moved was the destination rather than the amount -- which is why a factory can cut its emissions and worsen its air, and a city can cut its traffic and raise its ozone.'
        },

        // ── MEDIUM ──
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'A 10 micrometre particle settles at 3.0 mm/s. Roughly how fast does a 2.5 micrometre one settle, and why?',
            options: ['About 0.75 mm/s — four times smaller is four times slower', 'About 0.19 mm/s — the speed goes as the square of the size, so four times smaller is sixteen times slower', 'About 3.0 mm/s — the material is the same, so the speed is the same', 'About 1.5 mm/s — the speed halves for each halving of size'],
            correctIndex: 1,
            hint: 'Halving the width cuts the weight to an eighth and the drag only to a half.',
            explanation: 'Halve a particle width and its weight falls to an eighth, because weight follows volume and volume follows width cubed, while the drag at a given speed falls only to a half, because drag follows how wide it is. Weight collapses faster than drag, so the balance is struck at a far lower speed -- and working it through gives speed proportional to the square of the size. So 3.0 divided by 4 x 4 is 0.19 mm/s. Note what the question had to give you first: the 10 micrometre speed. The squaring tells you how two sizes compare and never how fast either one goes, so one speed always has to be measured.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'A 15 km/h wind, and the sunlight chemistry takes 3 hours to reach its peak. Where is the worst ozone?',
            options: ['Over the city centre, where the exhaust was released', 'Nowhere — a moving wind disperses it before it can form', 'Everywhere equally, since the air mixes as it travels', 'About 45 km downwind: 15 km/h multiplied by 3 hours'],
            correctIndex: 3,
            hint: 'The air does not stand still while the chemistry works.',
            explanation: 'Distance to the peak is wind speed times the hours it takes to build, so 15 x 3 = 45 kilometres -- out in open country, not in the city. A slow wind puts the peak closer and makes it taller, because the same ozone is spread through less air; a fast wind puts it further and flattens it. That is why a still, hot day is the dangerous one, and why air quality warnings are issued for a region rather than a street.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'Why is 2.5 micrometres the size written into the air quality standard?',
            options: ['Because the share of inhaled particles reaching the alveoli peaks at about that size, and the alveoli have no escalator', 'Because particles smaller than that are harmless', 'Because it is the smallest size instruments can measure reliably', 'Because particles of that size are the most chemically reactive'],
            correctIndex: 0,
            hint: 'Read the deposition column downwards and then back up again.',
            explanation: 'The share reaching the alveoli is 1% at 20 micrometres, 5% at 10, 30% at 2.5 -- and then falls again, to 22% at 1 micrometre and 15% at 0.5. Bigger particles are caught on the way in and smaller ones tend to follow the air back out. So PM2.5 is not simply small particles; it is near enough the size most likely to end up in the one part of the lung that cannot clear it, where the half-life is about 400 days.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'Sweeping a dusty floor makes the air worse for hours, and a damp cloth does not. Why?',
            options: ['A brush charges the dust electrically so it repels the floor', 'Sweeping heats the particles, which makes them rise', 'Water sticks particles into clumps, and a clump is a bigger particle, which the squaring rule settles out far faster', 'A damp cloth dissolves the particles completely'],
            correctIndex: 2,
            hint: 'What is the only quick way to get a particle out of the air?',
            explanation: 'Sweeping throws everything back into the air at once, and the fine part does not come back down within the afternoon -- 2.5 micrometres takes 3.7 hours to fall 2.5 metres and 1 micrometre takes 23. Water keeps the particles stuck together, and because settling speed goes as the square of the size, a clump ten times bigger lands a hundred times faster. Making particles bigger is the only fast way to remove them, which is also what rain does to a smoggy city.'
        },

        // ── HARD ──
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'A school is sold an air cleaner removing "99% of particles down to 10 micrometres". Is it useful?',
            options: ['Yes — 10 micrometres is the PM10 limit, which is exactly what the law cares about', 'Yes, provided the room is small enough for it to cycle the air', 'No — it should be rated for larger particles, which are heaviest and do the most damage', 'Barely — 10 micrometres settles out by itself in about 14 minutes, and the rating says nothing about the sizes that never land'],
            correctIndex: 3,
            hint: 'Compare the rating against how long each size takes to land unaided.',
            explanation: 'A 10 micrometre particle falls 2.5 metres in about 14 minutes with no help at all, so a guarantee that stops there is guaranteeing to do faster a job the floor was always going to do. It is not a false claim -- it is a true claim about the part of the problem that was never the problem. The honest question of any air cleaner is how far DOWN its rating goes. And heavier is less dangerous here, not more, because a heavy particle removes itself in seconds.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'At weekends there is far less traffic, yet city ozone averages about 12% HIGHER. How?',
            options: ['Weekend air is warmer, so more ozone forms', 'Monitoring stations are calibrated differently at weekends', 'Weekday exhaust was destroying ozone as fast as it arrived, and with less nitric oxide there is less to destroy it', 'Ozone accumulates through the week and is released on Saturdays'],
            correctIndex: 2,
            hint: 'Remember what nitric oxide does to ozone on contact.',
            explanation: 'This is the weekend effect, and the titration reaction is the reason: NO + O3 gives NO2 + O2, so weekday traffic is destroying ozone as fast as it forms. Take the traffic away and there is less nitric oxide to destroy it, so the measured ozone rises -- across a large study of urban stations, by about 12%. A city that cuts its traffic can watch one of its pollution numbers go up, which is politically awful and chemically correct, while the peak downwind falls.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'Two people spend 8 hours in the same 50 microgram air. One sits still at 8 litres a minute, the other works hard at 40. What is the difference?',
            options: ['None — the air has the same concentration, and the deep share is the same 30%', 'Five times the dose: 288 micrograms landing deep instead of 58, because the share is of what is inhaled', 'Less for the worker, because fast breathing flushes particles straight back out', 'Twice the dose, because exercise doubles the deposition fraction'],
            correctIndex: 1,
            hint: 'Which part of the sum belongs to the air, and which to the person?',
            explanation: '40 L/min for 8 hours is 19.2 cubic metres against 3.84, so 960 micrograms inhaled against 192, and 30% of each is 288 against 58. The concentration is a property of the air; the dose is a property of the person, and depends entirely on how much air they moved. Worse, breathing hard means breathing through the mouth, which takes the nose -- a good filter for the larger sizes -- out of the circuit exactly when the air is moving fastest.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'A factory cuts total dust mass by 90% but shifts the typical particle from 10 micrometres to 2.5. How much safer is the air?',
            options: ['By about 40%, not 90% — a tenth of the mass at six times the deep share leaves 0.6 of the original deep dose', 'By 90%, since there is a tenth as much dust to breathe', 'Not at all, because 2.5 micrometres is the most dangerous size', 'By 95%, because both changes help'],
            correctIndex: 0,
            hint: 'Two numbers moved. Multiply them rather than choosing between them.',
            explanation: '100 units at a 5% deep share gives 5; 10 units at a 30% share gives 3 -- a 40% improvement reported as 90%, because mass in the air is not dose in the lung. And the figure they should have calculated: breaking even needs mass x 30% = 100 x 5%, so mass = 16.7 units, an 83% cut. Anything short of 83% and the finer process would have made the air worse while every number in the safety report improved.'
        }
    ]
};
