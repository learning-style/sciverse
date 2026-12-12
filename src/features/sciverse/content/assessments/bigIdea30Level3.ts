import { AssessmentData } from '../../types';

/**
 * Big Idea 30 Assessment -- LEVEL 3 (grades 9-12).
 * Covers L3P30 (the apparent volume, from dose over blood concentration, and the loading
 * dose and dialysis decisions it settles), L3C30 (log P, greasy in against watery out,
 * and the liver as an exit rather than a toll booth), L3B30 (occupancy as a share of
 * time, the receptor reserve, and selectivity falling away as the target saturates).
 *
 * The theme across all three is that a number Level 2 treated as a property of the DRUG
 * turns out to belong to something else: the apparent volume to the patient's muscle,
 * the two shares to one molecular property pulling opposite ways, and the selectivity to
 * the molecule AND the dose.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, answers spread
 * 3/3/3/3 across the four positions and each one verified in place.
 */
export const bigIdea30Level3Assessment: AssessmentData = {
    bigIdea: 30,
    level: 3,
    title: 'How Do Medicines Reach the Right Place?',
    subtitle: 'Level 3 -- A Volume, a Partition and a Share of Time',
    icon: '💊',
    questions: [
        // ── EASY ──
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'Injecting 1,000 ug of digoxin and measuring 2.0 ug per litre in the plasma gives an apparent volume of 500 litres, when the whole patient is about 70. What does that prove?',
            options: ['That the concentration was mismeasured, since no volume can exceed the patient', 'That digoxin expands the volume of the blood it is injected into', 'That almost none of the drug is still in the blood that was sampled', 'That 500 litres of fluid passed through the patient while the drug was present'],
            correctIndex: 2,
            hint: 'The division assumed something. Which assumption would make an impossible answer come out?',
            explanation: 'Nothing is wrong with either measurement -- a syringe holds a known amount and plasma concentrations are measured routinely. The division assumed the drug spread evenly through some volume of liquid and stayed there, so that assumption is what is false. Read the same numbers the other way: 3 litres of plasma at 2.0 ug per litre holds 6 ug of the 1,000, which is 0.6%. The blood is the corridor the drug travelled down, not where it ended up, and the apparent volume is simply the volume the dose would have needed had it all stayed put.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'A drug must dissolve in grease to cross the gut wall, and in water to leave the body in urine. Why are those demands in conflict?',
            options: ['Because a membrane is greasy inside while urine is water, so the property that gets a drug in is the property that stops it leaving', 'Because the gut is acidic and urine is not', 'Because a drug can only dissolve in one liquid at a time', 'Because the kidney filters only molecules that are small, and greasy molecules are large'],
            correctIndex: 0,
            hint: 'What is a cell membrane made of, and what is the kidney tubule wall made of?',
            explanation: 'A cell is wrapped in a membrane: a double sheet of molecules with water-loving heads facing out and greasy tails packed together inside. To cross it a drug has to dissolve into that greasy middle. But the kidney tubule wall is another membrane, so anything that can dissolve in a membrane crosses straight back out of the urine and returns to the blood -- recycled rather than excreted. Greasy gets in, watery gets out, and no molecule is both.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'L2B30 never said how many receptors must be occupied before anything happens. Why does filling only a small share of them produce most of the response?',
            options: ['Because the receptors nearest the blood vessels are the only ones that matter', 'Because a drug molecule in the pocket sets off a chain that makes thousands of messenger molecules', 'Because unoccupied receptors send a signal of their own', 'Because the muscle can only relax by a fixed amount however hard it is pushed'],
            correctIndex: 1,
            hint: 'What happens on the inside face of the membrane after a molecule settles into the pocket?',
            explanation: 'The lock-and-key picture stops at the membrane. A molecule in the pocket changes the receptor protein shape on its inner face, which switches on a G protein, which switches on an enzyme, which makes many copies of a small messenger -- cyclic AMP -- which switch on kinase proteins that relax the smooth muscle round the airway. One pocket worth of binding is answered by thousands of molecules, so the cell carries far more receptors than the job needs. Those spare ones are the receptor reserve.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'Each Level 3 lesson in this Big Idea answered something Level 2 had admitted it could not do. What did all three admissions have in common?',
            options: ['All three were about how long a drug takes to act', 'All three were mistakes in the Level 2 arithmetic', 'All three concerned the route a drug is given by', 'All three were numbers Level 2 had to measure because it could not work them out'],
            correctIndex: 3,
            hint: 'Look at what each Level 2 lesson said was still standing.',
            explanation: 'L2P30 admitted its gut and liver shares were measured rather than worked out, and that it stopped at the blood. L2C30 admitted its release pH was a measured property of each polymer. L2B30 admitted its selectivity was a measured ratio and that it never said how many receptors must be occupied. Every one of those is a number handed over rather than derived -- which is exactly what a Level 3 lesson is for, and it is why a Level 2 lesson that names its own weak point precisely has written the next lesson first paragraph.'
        },

        // ── MEDIUM ──
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'Digoxin has an apparent volume of about 500 litres and a useful blood level of about 1.5 ug per litre. Its daily dose is 125 ug. Roughly what must the first dose be, and why?',
            options: ['125 ug, the same as every other dose, because the apparent volume does not affect dosing', 'About 750 ug, because the amount needed is the target concentration multiplied by the apparent volume', 'About 60 ug, because a drug spread over 500 litres needs less to reach a given level', 'About 3,000 ug, because the blood must be filled to the target before the tissues take any'],
            correctIndex: 1,
            hint: 'Turn the division round: what amount gives that concentration in that volume?',
            explanation: 'Amount needed is the target concentration times the apparent volume, so 1.5 ug per litre x 500 L = 750 ug -- about six days worth of the 125 ug daily dose, given at once. That is a loading dose, and it is arithmetic rather than a prescribing error: the drug is filling 500 litres of grip before any of it shows up as a useful blood level. The same target in a 20 litre drug would cost 1.5 x 20 = 30 ug, twenty-five times less for an identical blood level.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'The liver attaches a glucuronic acid group to a drug. Why does one bolted-on group stop the molecule crossing a membrane at all?',
            options: ['The group is too heavy for the molecule to diffuse', 'The group reacts with the membrane and destroys it', 'The group blocks the part of the molecule that fitted the membrane', 'The group carries a carboxylic acid that gives up its hydrogen at body pH, so the molecule is charged and a charged molecule will not enter grease'],
            correctIndex: 3,
            hint: 'What does a -COOH group do at body pH, and what does that do to the molecule?',
            explanation: 'Glucuronic acid is a sugar carrying a carboxylic acid group. At body pH that group gives up its hydrogen and the molecule is left carrying a negative charge, and a charged molecule will not dissolve into a greasy membrane at all -- so it cannot cross back out of the kidney tubule and it goes. Morphine log P falls from 0.9 to below -1, a hundredfold swing in which liquid it prefers, from one group. It is the same switch L2C30 coating used: charge it and water will take it, run there to make a coating fall off and here to have a drug thrown out.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'If the airway receptor grip number is 1 unit and two puffs put the airway at that concentration, about what share of its pockets are occupied?',
            options: ['Half, because the grip number is by definition the concentration that fills a pocket half the time', 'All of them, because the concentration has reached the grip number', 'None, because occupancy only begins above the grip number', 'A fifth, because the ratio of occupied to empty is one to four'],
            correctIndex: 0,
            hint: 'What is the grip number defined as?',
            explanation: 'The grip number is B30 tight grip made measurable: the concentration at which a pocket is occupied exactly half the time. Nothing sticks -- a drug molecule settles into the pocket and falls out thousands of times a second -- so occupancy is a share of time rather than a count of captures, and at a concentration of one grip number the occupied and empty times are equal. Above it the ratio climbs: five grip numbers is 83%, ten is 91%, a hundred is 99%. A pocket can never be full all of the time, and that is where saturation comes from.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'L3C30 found that making a molecule greasier raises its gut share and lowers its liver share. What does that do to L2P30 advice to perfect the gut share?',
            options: ['Nothing, because the two shares are measured separately', 'It confirms it, since a higher gut share always means more drug arriving', 'It makes it impossible to follow, because one property moves both factors and in opposite directions', 'It reverses it, so the right move is always to make a drug as watery as possible'],
            correctIndex: 2,
            hint: 'What happens to a product when improving one factor damages the other?',
            explanation: 'L2P30 treated the gut share and the liver share as independent numbers you happen to multiply, and they are not. A redesign taking the gut from 40% to 90% while the liver falls from 90% to 20% moves the product from 36% to 18% -- absorption more than doubled and the medicine arriving halved. That is Big Idea 28 warning arriving in chemistry: before trying to improve a factor, check that it is independent. And making the drug as watery as possible is wrong too, since below about log P 0 it will not cross the gut wall at all.'
        },

        // ── HARD ──
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'A patient stable on digoxin loses a third of their muscle over several months. Their liver and kidneys are unchanged and the dose is unchanged. What happens?',
            options: ['Nothing, because neither the dose nor the organs that remove the drug have changed', 'The blood level falls, because a smaller body holds less drug in total', 'The blood level rises then falls back, because the muscle releases its drug and the kidney removes it', 'The blood level rises, because the muscle was the apparent volume and the same amount of drug is now divided among fewer litres'],
            correctIndex: 3,
            hint: 'The amount in the body has not changed. What has changed is the number you divide it by.',
            explanation: 'Concentration in the blood is the amount in the body divided by the apparent volume, and the muscle was essentially all of that 500 litres. Lose a third of it and the apparent volume falls towards 350 litres, so the same 750 ug in the body reads about 2.1 ug per litre instead of 1.5 -- above the useful range, with nobody having touched the dose. The smaller body answer has the physics of a bucket: a body is not filled to a line, because the dose is set by the prescription rather than by the body size. Losing the storage does not lose the drug, it concentrates it.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'Propranolol (log P 3.0) crosses the gut wall at 95% and survives the liver at 27%. Atenolol (log P 0.2) crosses at 50% and survives at 95%. Which delivers more, and what does the winner pay for it?',
            options: ['Propranolol, 26% against 24%, and it pays by reaching the brain', 'Atenolol, 48% against 26%, and it pays by needing the kidney to clear it instead', 'Propranolol, because a 95% gut share must beat a 50% one whatever the liver does', 'Atenolol, 48% against 26%, and it pays nothing, having avoided the liver entirely'],
            correctIndex: 1,
            hint: 'Multiply each pair, then ask how a drug the liver ignores ever leaves the body.',
            explanation: 'Propranolol arrives at 0.95 x 0.27 = 26% and atenolol at 0.50 x 0.95 = 48%, so the greasier drug crosses the gut nearly twice as well and delivers 1.8 times less -- and being fat-soluble it also crosses the barrier round the brain, where nightmares and tiredness come from. But atenolol has not escaped anything, only moved the work: a drug the liver does not convert has to leave as it is, by the kidney, so it is dose-reduced in kidney failure while propranolol is not. Every lesson in this Big Idea found an improvement that was really a trade, and had to name what pays.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'The airway grip number is 1 unit and the heart grip number is 20. Going from two puffs to twenty -- ten times the dose -- fills eight more airway pockets and six more heart pockets, out of twenty on each. What does that say about selectivity?',
            options: ['The molecule becomes less selective at high dose, because the receptors change shape under load', 'Selectivity works only on the heart, since the airway was always going to fill', 'The molecule is unchanged, but the aim falls from about 10 to under 3 because the airway has run out of room to fill', 'Selectivity is unaffected by dose, since the ratio of the two grip numbers is always 20'],
            correctIndex: 2,
            hint: 'The grip numbers are 1 and 20 in every row of that table. So what is it that changed?',
            explanation: 'Nothing about the molecule changed -- the grip numbers are 1 and 20 at every dose. What changed is how much room was left: the airway was already more than half full at two puffs so it had little to gain, while the heart was nearly empty and had everything to gain. Ten times the dose is 1.8 times the airway response and 7 times the heart. So selectivity is a property of the molecule and the dose together, and L2B30 was right that the dose divides evenly while being wrong that the effect does. That is the tremor and racing pulse of an over-used reliever inhaler, with nothing wrong with the medicine.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'Level 2 multiplied route, trigger and molecular shape to about 800 times the aim. What condition does Level 3 attach to that figure?',
            options: ['That it holds only at a low dose, because aiming stops working once the target saturates', 'That the three factors only multiply if the drug is given by inhaler', 'That the 800 is really nearer 80 once the apparent volume is counted', 'That it holds only for drugs the liver does not touch'],
            correctIndex: 0,
            hint: 'Where on the occupancy curve is a grip number still doing any aiming?',
            explanation: 'The 800-fold aim survives with a condition that changes what it is for. Because occupancy saturates, a grip number only separates two tissues while the target still has room to fill -- so the route, the coating and the molecule shape do not merely deliver more drug to the target, they make the dose smaller everywhere, and a small dose is the only place on the curve where the grip is doing any aiming at all. L2B30 said nobody aims a medicine. The truer version is that aiming is not something a medicine does, it is something a small enough dose allows.'
        }
    ]
};
