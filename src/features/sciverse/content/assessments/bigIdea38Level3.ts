import { AssessmentData } from '../../types';

/**
 * Big Idea 38 Assessment -- LEVEL 3 (grades 9-12).
 * Covers L3P38 (a delayed loop corrects for the error it saw last time, so one step of
 * delay takes the gain ceiling from 1.99 to 0.97), L3C38 (a reading is a count, counts
 * wobble by their own square root, and averaging them down costs the square of the
 * improvement in time), L3B38 (the stapedius shuts a bat's ear 200 times a second, and a
 * bat cannot look without being heard).
 *
 * The theme is that every improvement to a sensing loop takes payment somewhere else --
 * in delay, in time, or in being noticed -- and only the last of those has never been
 * engineered away, because an active sensor is a transmitter.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, four per discipline, answers spread
 * 3/3/3/3 and each verified in place.
 */
export const bigIdea38Level3Assessment: AssessmentData = {
    bigIdea: 38,
    level: 3,
    title: 'How Do Robots Sense and Act?',
    subtitle: 'Level 3 -- Everything Is Paid For Somewhere',
    icon: '🔁',
    questions: [
        // -- EASY --
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'L2P38 found a loop works for any gain between 0 and 2. One step of delay is added and nothing else changes. What happens to that ceiling?',
            options: ['It is unaffected — a delay makes the loop slower to settle but does not change which gains work', 'It rises, because the loop has longer to act on each correction', 'It roughly halves, from 1.99 to about 0.97', 'It falls slightly, to about 1.8'],
            correctIndex: 2,
            hint: 'Run the loop at a gain of 1.0 with one step of delay and see whether the swings shrink.',
            explanation: 'At a gain of 1.0 with one step of delay the error flips 100, 100, 0, -100, -100, 0 and repeats for ever — the never-settling behaviour a gain of 2.0 produced with no delay at all. Two steps take the ceiling to 0.59 and three to 0.42, so every further step costs more while buying nothing.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'A photo of a brightly lit wall is smooth; a photo of a dim room is speckled, and the speckle crawls even though nothing is moving. Where does it come from?',
            options: ['The counting: light arrives as separate packets at random moments, so a small count is a rough one', 'The electronics, which must amplify a weak signal and add hiss doing it', 'The lens, which focuses less well in low light', 'Compression in the image file, which has less detail to work with'],
            correctIndex: 0,
            hint: 'How many raindrops land on a paving stone in one second, exactly?',
            explanation: 'For things arriving independently at random, the spread of the count is about its square root. 100 packets wobble by 10, which is 10%; 10,000 wobble by 100, which is 1%. A bright reading is not better made, it is bigger — and bigger counts are proportionally steadier for nothing. Electronics add hiss on top, but this floor is in the light itself.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'A bat\'s call leaves its mouth at about 120 dB and the echo from a moth may be 20 — ten thousand million times less power. How is the bat not deafened by itself?',
            options: ['Its ears face backwards while its mouth faces forwards, so the call never reaches them', 'It simply tolerates the noise, as its hearing recovers between calls', 'Its calls are above the frequency its own ears respond to', 'The stapedius muscle contracts before every call, stiffening the middle-ear bones, and relaxes in time for the echo'],
            correctIndex: 3,
            hint: 'A hundred decibels is not a problem you solve by facing the other way.',
            explanation: 'Sound bends round a head the size of a thumb and conducts through the skull, so pointing buys perhaps twenty decibels of the hundred. The bat needs something that changes with time, and it has one: the stapedius, attached to the stapes. You have one too — it fires when you shout, which is why your own voice does not hurt you.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'Why does a delayed loop undo its own work?',
            options: ['Because the sensor drifts during the delay, so the reading is wrong as well as late', 'Because the correction landing now was worked out from the error as it was last time, which has since been partly fixed', 'Because corrections decay while they are in transit and arrive weaker than intended', 'Because the loop forgets what it was correcting for and starts again'],
            correctIndex: 1,
            hint: 'Ask which error the correction arriving now was aimed at.',
            explanation: 'error next = error now - gain x error LAST time. The loop is always answering a question that has moved on, so part of every correction is spent undoing a correction already on its way. That one sentence is the whole mechanism, and it is why the gain ceiling falls.'
        },
        // -- MEDIUM --
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'A sensor\'s readings wobble by 5% and an engineer wants 1%. How many readings must she average?',
            options: ['25 — the wobble falls as the square root, so five times steadier costs five squared', '10, allowing some margin for the averaging to work', '5, since she needs the wobble five times smaller', '50, because averaging is inefficient below about fifty samples'],
            correctIndex: 0,
            hint: 'Spreads add through their squares, which is L2B16\'s rule.',
            explanation: 'Averaging n readings divides the wobble by root n, so a factor of 5 needs 25 readings — and 25 readings take 25 times as long. Ten times steadier costs a hundred times the time, and that time is delay, which L3P38 has already shown costs gain.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'A bat has two ceilings on how often it can look: the air allows 343/(2 x distance) calls a second, and its stapedius allows about 200. Which is in charge at 0.5 m?',
            options: ['The muscle — the air would allow 343 a second at that distance, and the muscle gives 200', 'The air, since sound is slower than muscle and always the bottleneck', 'They are equal at every distance, which is why bats evolved a 200 per second muscle', 'Neither; at close range the bat stops calling and relies on memory'],
            correctIndex: 0,
            hint: 'The air\'s ceiling rises as the bat closes in. The muscle\'s does not move.',
            explanation: 'The two cross at 0.86 m. Outside that the bat waits for echoes; inside it — the last fifth of a second of the hunt, the part that decides whether it eats — the limit becomes a strip of muscle a few millimetres long, because releasing and recapturing calcium inside a fibre takes time.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'A robot tracks its line well at a gain of 0.8. A sharper camera is fitted; it gives a much better reading but needs a frame to process it, so the measurement now arrives one step later. What happens?',
            options: ['It tracks better, since the corrections are now based on more accurate information', 'It is unchanged, because the gain has not been altered', 'It tracks better in straight lines and worse on corners', 'It gets worse and may go unstable: 0.8 is comfortable against a ceiling of 1.99 and nearly at the limit against 0.97'],
            correctIndex: 3,
            hint: 'Compare 0.8 against each of the two ceilings.',
            explanation: 'It still settles, in about 44 steps where it used to take 4, weaving the whole way — and adding L2P38\'s 20% sensor error makes the real gain 0.96, right on the edge. A better measurement that arrives later can be worse than a rough one that arrives now: quality and timing are different goods.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'Two ways to take a 400-packet reading from 5% wobble to 1%: average 25 readings, or make the light 25 times brighter. Why is the second enormously better?',
            options: ['Brighter light gives a stronger signal, which is always better than processing a weak one', 'Averaging introduces errors of its own that brightening does not', 'Because it costs no time. It reaches 10,000 packets in one reading, so the 1% arrives with no delay and the loop keeps its gain', 'Because averaging only works when the readings are identical'],
            correctIndex: 2,
            hint: 'Ten thousand packets is ten thousand packets. What differs is when you gathered them.',
            explanation: 'They are identical to a physicist and completely different to the loop: averaging adds 24 steps of delay and brightening adds none. This is why a barcode scanner has a laser in it rather than patient software, and why a microscope has a lamp under the stage. Buy the count, not the cleverness.'
        },
        // -- HARD --
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'Barbastelle bats call at about 94 dB instead of 120 — around a four-hundredth of the sound energy — so they detect moths at much shorter range. They catch more moths than loud bats do. Why?',
            options: ['Their quieter call is a better shape and reflects more efficiently off an insect body', 'Because the moth\'s warning shrinks much faster than the bat\'s range does: the echo is a two-way journey and the warning is one-way', 'Because quiet calls are at a frequency moths cannot hear at all', 'Because they hunt in places where loud bats do not compete'],
            correctIndex: 1,
            hint: 'Count the journeys each sound has to make before it matters.',
            explanation: 'The echo was always short-ranged — two journeys, off a small target. The warning was always long-ranged — one journey at full strength. Turning the volume down collapses the long range far more than the short one, so the quiet bat arrives inside the moth\'s reaction distance. It has traded sensing for stealth, and it wins because being heard was what limited the hunt.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'With one step of delay the highest gain that still settles is about 0.97. Is that the gain to use?',
            options: ['Yes — the highest stable gain always settles fastest, since it corrects the most per step', 'No. The fastest setting is about 0.29, a third of the ceiling, so a delay spoils the gains just under the ceiling as well as forbidding the ones above it', 'Yes, provided the sensor is accurate to better than 20%', 'No, because any gain above 0.5 is unstable in practice regardless of delay'],
            correctIndex: 1,
            hint: 'Try several gains under the ceiling and count how many steps each takes.',
            explanation: 'A delay costs twice. It lowers the ceiling from 1.99 to 0.97, and it moves the best setting far below that ceiling — about 0.29, settling in 8 steps where 0.8 takes 44. So the highest workable gain is not the one to use, which is a trap whenever a limit gets mistaken for a target.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'Why can a sensing loop not have both a precise measurement and a fast response?',
            options: ['Because sensors that are precise are always physically larger and therefore slower to read', 'Because precision requires cooling, and cooling takes time to stabilise', 'Because two rules multiply: noise falls only as the square root of the time spent, and time spent is delay, which costs gain', 'Because processors cannot filter and control at the same moment'],
            correctIndex: 2,
            hint: 'Neither rule is about the sensor\'s quality.',
            explanation: 'Ten times steadier costs a hundred times the time; a hundred times the time is 99 steps of delay; and one step of delay already halves the gain you may use. Neither rule is negotiable and neither depends on what the sensor is made of. The only escape is to gather the same count faster rather than more patiently.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'Each of the three Level 3 lessons found a price. What makes the one in the biology lesson different from the other two?',
            options: ['It is larger, so it dominates the other two in any real system', 'It only applies to living things, since engineered sensors do not make sound', 'It is the oldest, having been solved by evolution long before engineers met it', 'The other two are arithmetic that better design can improve; a bat cannot look without shouting, so an active sensor is a transmitter and anything it can detect can detect it'],
            correctIndex: 3,
            hint: 'Ask which of the three prices has ever been engineered away.',
            explanation: 'Delay and averaging are numbers to be balanced — faster chips and brighter lamps genuinely move them. But an eye is silent and a nose is silent, while echolocation announces itself, and no amount of engineering removes that. Radar, sonar and lidar all share it: the price of seeing in the dark is being seen.'
        }
    ]
};
