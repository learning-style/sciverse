import { AssessmentData } from '../../types';

/**
 * Big Idea 30 Assessment -- LEVEL 2 (grades 6-8).
 * Covers L2P30 (dose x gut share x liver share, and the first pass), L2C30 (an enteric
 * coating as a pH switch rather than a timer, and the window it must sit in), L2B30
 * (selectivity, side effects as the wrong receptor answering, and the route that
 * multiplies the molecule's aim).
 *
 * The theme across all three is that each answer was a DIFFERENT QUANTITY rather than a
 * better number: remove the barrier instead of improving it, measure pH instead of time,
 * and notice the factors multiply instead of ranking them.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, answers spread.
 */
export const bigIdea30Level2Assessment: AssessmentData = {
    bigIdea: 30,
    level: 2,
    title: 'How Do Medicines Reach the Right Place?',
    subtitle: 'Level 2 -- A Toll, a Switch and a Ratio',
    icon: '💊',
    questions: [
        // ── EASY ──
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'What is the first pass?',
            options: ['The first time a drug reaches its target receptor', 'The liver destroying part of a swallowed drug before it ever reaches the rest of the body', 'The first dose of a course of treatment', 'The drug crossing the gut wall'],
            correctIndex: 1,
            hint: 'Where does blood leaving the gut go before it joins the general circulation?',
            explanation: 'Blood leaving the gut does not join the general circulation. It goes first, by a vein of its own, to the liver -- whose job is to destroy things that do not belong in blood, and which cannot tell a medicine from a poison. Only what the liver lets through reaches the rest of the body, and every swallowed drug gets one of these passes before it has done anything at all.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'Why can a tablet coating not simply be timed to open after the stomach?',
            options: ['Because coatings dissolve at different rates in different people', 'Because the tablet tumbles, so its coating wears unevenly', 'Because a stomach empties in about 30 minutes when empty and up to 240 after a big meal', 'Because stomach acid eats through any coating given long enough'],
            correctIndex: 2,
            hint: 'What does a timer depend on, and how reliable is it?',
            explanation: 'An eightfold spread in the one quantity a timer depends on. A coating set for 60 minutes opens in the intestine on an empty stomach and in the stomach after dinner -- which is exactly backwards, since a full stomach is when you least want it open. And no duration fixes it: there is none that is safely past the stomach on a heavy day and not wastefully late on a light one.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'Salbutamol is meant to open the airways, and its best-known side effect is a racing heart. What is happening?',
            options: ['The drug is turning on a related receptor in the heart, which obeys it correctly', 'The drug is poisonous to heart muscle at normal doses', 'The lungs opening makes the heart work harder to keep up', 'The drug is breaking down into a different compound that affects the heart'],
            correctIndex: 0,
            hint: 'Beta-1 in the heart and beta-2 in the lungs are near-identical shapes.',
            explanation: 'Nothing has been poisoned. Beta-1 receptors in the heart and beta-2 in the lungs are built from almost the same chain of amino acids and differ only in part of the pocket, so a key cut for one goes into the other -- less well, but it goes. The heart is doing exactly what a beta-1 receptor tells it to. A side effect is usually the right drug doing the right thing at a receptor nobody was aiming at.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'A drug crosses the gut wall with a 95% share and survives the liver with a 27% share. Why must those multiply rather than add?',
            options: ['Because percentages always multiply when there is more than one of them', 'Because the liver acts faster than the gut wall does', 'Because the shares are measured in different units', 'Because nothing can survive a barrier it never reached — the liver only ever sees what the gut wall let through'],
            correctIndex: 3,
            hint: 'What would adding them give, and is that possible?',
            explanation: '95% + 27% is 122%, which should look impossible immediately: more than the whole dose arriving. The barriers are one after the other, so each acts on what the one before handed over. 0.95 x 0.27 = 26%. And because they multiply, the smallest share decides the answer -- paracetamol and propranolol both have 95% gut shares and arrive at 88% and 26%, so the gut told you nothing at all.'
        },

        // ── MEDIUM ──
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'Propranolol has a gut share of 95% and a liver share of 27%. A patient takes an 80 mg tablet. What injected dose would match it?',
            options: ['About 76 mg, from 80 × 0.95', 'About 20 mg: 80 × 0.95 × 0.27 = 20.5 mg arrives', 'About 97 mg, since the shares add to 122%', 'The same 80 mg — it is the same drug either way'],
            correctIndex: 1,
            hint: 'Work out what arrives, then ask what injection delivers that much.',
            explanation: '80 x 0.95 x 0.27 = 20.5 mg reaches the blood that supplies the body, so an 80 mg tablet and a 20 mg injection are about the same dose of medicine -- and that is genuinely how propranolol is prescribed. Taking only 80 x 0.95 = 76 mg ignores the liver, which is the barrier doing nearly all the work here: it removes 73% while the gut wall removes 5%.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'An enteric aspirin has a release pH of 5.5. The patient swallows it with an antacid, which takes their stomach to about pH 6.0. What happens?',
            options: ['It opens later than usual, once the antacid has been neutralised', 'Nothing changes — the coating is designed for the stomach', 'It opens in the stomach: 6.0 is above 5.5, so the switch flips there', 'The coating dissolves more slowly, because antacids are alkaline'],
            correctIndex: 2,
            hint: 'The coating compares two numbers. Which two?',
            explanation: 'Stomach pH 6.0 against a release pH of 5.5: 6.0 is higher, so the coating dissolves right there -- releasing aspirin onto a lining already sore enough for somebody to be reaching for an antacid. The coating is not designed for the stomach, it is designed for stomach acid, and the antacid has removed the acid. It has no other way of knowing where it is, which is why the leaflet says not to take the two together.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'Salbutamol is about 20 times more selective for the lung receptor than the heart one. A tablet is 4,000 µg and one puff of an inhaler is 100 µg. What does the heart feel in each case?',
            options: ['4,000 µg and 100 µg — selectivity changes the effect, not the amount', '80 µg and 2 µg, dividing by the 50 that a tablet is worth', '200 µg from the tablet and 5 µg from the puff', 'The same in both, because the drug ends up in the same blood'],
            correctIndex: 3,
            hint: 'Divide each dose by the selectivity.',
            explanation: '4,000 / 20 = 200 ug and 100 / 20 = 5 ug. The tablet is forty times the dose, so the heart feels forty times as much -- and the selectivity of 20 is working just as hard in both cases, because it divides whatever you give it. Which means selectivity alone cannot save a large dose: a 20-fold preference does not improve when you need more drug.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'Morphine swallowed: 9 in 10 cross the gut wall and 3 in 10 of those survive the liver, so 30 mg arrives as about 8 mg. Which does more — making it dissolve perfectly, or placing it under the tongue?',
            options: ['Under the tongue, by far: 27 mg against 9 mg, because that route skips the liver entirely', 'Making it dissolve perfectly, since that is the first barrier and fixing it helps everything after', 'They are about the same, since both act on one factor in the product', 'Neither — the dose is what it is, and only a bigger tablet changes it'],
            correctIndex: 0,
            hint: 'Work out each. One improves a multiplier; the other removes it.',
            explanation: 'A perfect gut wall gives 30 mg with 3 in 10 surviving the liver, which is 9 mg -- one extra milligram for a flawless result. Under the tongue the veins drain into the general circulation without passing the liver, so there is no first pass at all: 30 x 0.90 x 1.00 = 27 mg. Removing a barrier is worth 3.2 times perfecting the other one, and it needed no chemistry -- just a different place to put the tablet.'
        },

        // ── HARD ──
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'Grapefruit juice blocks a liver enzyme for about a day, taking a drug\'s liver share from 25% to 50%. The patient takes their usual tablet. What have they taken?',
            options: ['A quarter more, since 25% to 50% is 25 percentage points', 'The same dose — the tablet has not changed', 'Slightly more, because the drug now works for longer', 'About double their intended dose, because the share is a multiplier'],
            correctIndex: 3,
            hint: 'Which term in dose × gut × liver moved, and by what factor?',
            explanation: 'Only the liver share moved, and it doubled, so what arrives doubles: a 100 mg tablet goes from about 24 mg arriving to about 48 mg. The patient did nothing wrong. The 25-percentage-points answer is the trap: for a multiplier, the ratio is what counts, not the difference -- 1% to 26% is also 25 percentage points, and twenty-six times the medicine. The liver share is the dangerous number because it moves without anybody touching the dose.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'A coating is made with a release pH of 7.5. The small intestine reaches 7.4 at its highest. What happens, and why is this failure worse than opening too early?',
            options: ['It opens in the lower intestine, where absorption is poor but not zero', 'It never opens at all — and nothing about the tablet looks wrong, so the failure is silent', 'It opens on time but releases more slowly than intended', 'It opens in the stomach, because very high release pH coatings are unstable in acid'],
            correctIndex: 1,
            hint: 'Compare 7.5 with the highest pH anywhere on the journey.',
            explanation: '7.4 is below 7.5, so the switch never flips and the tablet travels the whole way sealed. A threshold has two ways of failing: opening early, which is dramatic and obvious, and never opening, which is silent -- the patient swallows a tablet, nothing happens, and nothing looks broken. Which is why the right question about a threshold is never whether it works but how far it sits from each edge.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'One puff is 100 µg at selectivity 20, so the heart feels 5 µg. Project A doubles selectivity to 40. Project B redesigns the inhaler so the same lung effect needs 50 µg. Which does more for the heart?',
            options: ['Project B, because the route was worth 40 and the molecule only 20', 'Project A, because selectivity is the real measure of a drug', 'They are worth exactly the same: 100/40 and 50/20 both give 2.5 µg', 'Neither does anything measurable for the heart'],
            correctIndex: 2,
            hint: 'Work both out. The two factors multiply.',
            explanation: '100 / 40 = 2.5 ug and 50 / 20 = 2.5 ug. Identical. When factors multiply, their current sizes are not a ranking of their importance -- 20 and 40 only say where each stands today, and doubling either doubles the product. So the real question is never which factor matters more but which one you can move further for the money, and a plastic tube is usually easier to redesign than a molecule. Which is why inhaler design is a serious field.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'What do all three Level 2 lessons of this Big Idea have in common?',
            options: ['Each one answered by changing the quantity rather than improving the number', 'Each one found a better number for a quantity Level 1 had estimated', 'Each one shows that a medicine can be aimed precisely at its target', 'Each one depends on how fast the drug dissolves'],
            correctIndex: 0,
            hint: 'Compare the three answers: remove the barrier, measure pH, notice they multiply.',
            explanation: 'Do not improve the liver\'s cut -- remove it, by changing the route. Do not time the coating better -- have it measure pH instead. Do not rank the route against the molecule -- notice they multiply, so the cheap fix is as good as the clever one. And none of the three is aiming: a drug still goes everywhere, exactly as B30 said. The three multipliers only make the target answer about 800 times louder than everywhere else.'
        }
    ]
};
