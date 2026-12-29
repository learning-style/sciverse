import { AssessmentData } from '../../types';

/**
 * Big Idea 36 Assessment -- LEVEL 3 (grades 9-12).
 * Covers L3P36 (a bed holds a capacity of dirt, so the run is capacity divided by the
 * rate it arrives -- and multiplying by the flow makes the flow cancel), L3C36 (killing
 * is a rate, so a tank buys Ct, and the ladder ends at an organism no drinkable dose
 * reaches), L3B36 (a dot is one clump, and the clump that hides cells from the count is
 * what shelters them from the chlorine).
 *
 * The theme is that all three lessons turn out to be about the same object. The particle
 * is what the bed is sized by, what the chlorine cannot reach into, and what the germs
 * are attached to -- which is why the instrument a works watches hardest is a turbidity
 * meter that has never detected a single germ.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, four per discipline, answers spread
 * 3/3/3/3 and each verified in place.
 */
export const bigIdea36Level3Assessment: AssessmentData = {
    bigIdea: 36,
    level: 3,
    title: 'How Do We Make Water Safe to Drink?',
    subtitle: 'Level 3 -- Everything Turns on the Particle',
    icon: '💧',
    questions: [
        // -- EASY --
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'A sand filter that was passing 5,000 litres a square metre an hour slows down over two days until the water will barely go through. What has run out?',
            options: ['The sand, which is worn down by two days of water and has to be replaced', 'The pressure, because the pump upstream loses power as it runs', 'Room — the dirt is sitting in the gaps between the grains and there is only so much space', 'The filter\'s charge, which holds particles electrically until it is used up'],
            correctIndex: 2,
            hint: 'The same sand goes straight back into service after a wash. Nothing about it changed.',
            explanation: 'A bed does not have a lifetime, it has a capacity: about 1,500 g of solids in a square metre before the head loss has eaten the 2.5 m of water pushing from above. A backwash lifts the grains, carries the dirt out and restores it completely, which is why working filters run on sand that is decades old.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'A contact tank is a long channel folded back and forth past baffles rather than a simple open pond. What is that shape for?',
            options: ['To stop the water crossing quickly, because what kills a germ is the chlorine multiplied by the time it is exposed to it', 'To mix the chlorine in, since a straight tank would leave it in layers', 'To slow the water down so heavy particles can settle out on the way', 'To give the chlorine more wall area to react against'],
            correctIndex: 0,
            hint: 'What would a germ that crossed the tank in ten seconds have met?',
            explanation: 'Killing is a rate rather than a threshold: a germ is destroyed by being hit, and the chance of a hit per minute depends on how much chlorine is about. So the quantity bought is the product Ct, and 4 mg/L for 30 minutes is the same purchase as 1 mg/L for 120. The tank is not storing water — it is buying the second factor.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'Forty-nine bacteria are stuck together on one speck of clay. The speck is caught on a filter and left on jelly overnight. How many dots appear?',
            options: ['Forty-nine, because each cell grows into a mound of its own', 'One — they all grew from the same spot, so they make a single mound', 'Seven, since only the cells on the outside of the clump can reach the jelly', 'None, because a clump cannot spread out enough to grow'],
            correctIndex: 1,
            hint: 'Nobody counting a dish measures how wide each dot is.',
            explanation: 'The unit a plate counts is a colony-forming unit: whatever landed on that spot and grew. One cell is a unit and forty-nine cells stuck together are also a unit. So the honest reading of a plate count is lumps per litre, not germs per litre — and in a muddy river most bacteria are attached to something rather than drifting alone.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'Water arrives at a filter at 5 m³ per square metre an hour carrying 5 mg of dirt in every litre. How fast is the bed filling?',
            options: ['1 g per square metre an hour, since the dirt is one part in five', '10 g per square metre an hour, which is the two numbers added', '5 g per square metre an hour — the dirt figure, because the speed only moves it along', '25 g per square metre an hour, which is the water crossing multiplied by the dirt in it'],
            correctIndex: 3,
            hint: '1 mg/L is exactly 1 g/m³, so the units need no conversion at all.',
            explanation: 'Dirt arriving = water through each square metre x dirt in each cubic metre, so 5 x 5 = 25 g/m²/h. Against a capacity of 1,500 g/m² that gives a run of 1,500 / 25 = 60 hours — and on L2P36\'s own plant those 62.5 m² then make 18,750 m³, which is exactly the 2.5 days of supply that town drinks.'
        },
        // -- MEDIUM --
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'One works holds 4 mg/L of chlorine for 30 minutes. Another holds 1 mg/L for 120 minutes. Which gives the stronger disinfection?',
            options: ['The first, because a high concentration does damage a low one never can however long it lasts', 'Neither — both deliver a Ct of 120 mg·min/L, which is the same purchase paid in different coins', 'The second, because a long exposure reaches germs that a brief one misses entirely', 'The first, since chlorine decays, so the later minutes of the second tank are worth very little'],
            correctIndex: 1,
            hint: 'Write out the product in both cases.',
            explanation: '4 x 30 = 120 and 1 x 120 = 120. Because survivors fall by a constant factor for each fixed amount of chance given, the two factors trade freely, and a works chooses between them on what a bigger tank costs against what more chlorine costs. The condition is that the residual holds steady across the tank, which is why a works measures at the far end and uses that lower figure.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'In a muddy river most bacteria are found attached to particles rather than swimming freely. Why?',
            options: ['The turbulence presses them onto surfaces and they cannot get free again', 'Particles shield them from sunlight, which would otherwise destroy them', 'They are filtered out of the water by the particles as the particles sink', 'Food gathers on surfaces, so a particle carries a far richer film than the water around it'],
            correctIndex: 3,
            hint: 'How much is there to eat in a litre of open river water?',
            explanation: 'Open water is a nutrient desert — a few milligrams of organic matter spread through a whole litre — while those same molecules stick to clay and leaf fragments, so a particle is a larder. The adhesin proteins, secreted matrix and biofilm machinery L3B31 found on a sewer wall are doing exactly the same job on a drifting speck.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'A works halves the speed of its filters, hoping to cut the water it loses to backwashing. The runs duly stretch from 60 hours to 120. What happens to the share lost?',
            options: ['Nothing at all — the run doubled but the plant also makes half as much an hour, so the water between washes is identical', 'It halves, because there are half as many backwashes in a week', 'It roughly doubles, because a slow filter packs the dirt more tightly and needs a longer wash', 'It falls by about a quarter, since some of the gain is eaten by the extra time the bed spends loaded'],
            correctIndex: 0,
            hint: 'Multiply the run by the flow and see which symbols survive.',
            explanation: 'Water per run = flow x (capacity / (flow x dirt)), and the flow cancels, leaving capacity / dirt — 300 m³/m² at any speed at all. So the share lost, backwash x dirt / capacity, has no flow rate in it either. A filter run is a property of the water rather than of the filter, and the only purchase that improves it is upstream.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'A works raises its pH from 7 to 8 to stop its pipes corroding. Its tank still delivers 2 mg/L for 60 minutes and every meter reads exactly as before. What has happened to its Giardia kill?',
            options: ['Nothing — the chlorine is all still present and the meter proves it', 'It improves slightly, because alkaline water is itself hostile to Giardia', 'It is lost: the requirement rises from 100 to 150, so the tank\'s 120 goes from clearing it to missing it', 'It is unaffected until pH 9, where the chlorine begins to decompose'],
            correctIndex: 2,
            hint: 'A meter reporting free chlorine is reporting two different chemicals added together.',
            explanation: 'Cl₂ + H₂O → HOCl + H⁺ + Cl⁻, and then HOCl ⇌ H⁺ + OCl⁻ with the two sides equal at pH 7.5. Only the neutral HOCl crosses a cell membrane; OCl⁻ is negative and a membrane surface is negative too, so it is repelled and is about an eightieth as effective. The HOCl share falls from 76% to 24%, and a decision taken about plumbing moved the plant from 1.2 to 0.8.'
        },
        // -- HARD --
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'L2B36 showed that a clean 100 mL test proves only "fewer than 10 per litre". If the cells are riding about 49 to a speck, what is a drinker of 2 litres a day actually swallowing at that limit?',
            options: ['Still about 20, because the clumps break apart in the stomach and the count was right all along', 'About 100, since only the outermost cells of each clump survive the journey', 'About 20 to 40 — clumping affects how they are counted but not how many there are', 'About 980, because the floor is 490 cells per litre once each dot is multiplied by its clump'],
            correctIndex: 3,
            hint: 'The floor of 10 per litre is a floor on dots, not on cells.',
            explanation: 'Cells in the water = dots on the dish x cells in each clump, so 10 x 49 = 490 per litre and 980 a day. Read against L2B31\'s infectious doses — shigella 10, Cryptosporidium 30, campylobacter 500 — that is past three of the four. And every effect here makes the count read low, so a plate count leans towards good news, which is the worst possible direction for a safety test.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'Works B takes water at 15 mg/L and loses 5% of what it makes to backwashing. It can afford either a settling tank that would bring the 15 down to 5, or a third filter bed that lets each filter run slower. Which cuts the loss?',
            options: ['The third bed, because more area means longer runs and fewer washes', 'Either one — both increase the water made between backwashes by about the same factor', 'The settling tank: it takes the share from 5% to 1.7%, while the third bed changes it by nothing', 'Neither, because the backwash volume is fixed by the bed\'s size and not by what passes through it'],
            correctIndex: 2,
            hint: 'Write the share out in symbols and look for a flow rate in it.',
            explanation: 'Share lost = backwash x dirt / capacity, with no flow rate anywhere in it. The third bed slows each filter to 3.33 m³/m²/h and stretches the run from 20 hours to 30, and leaves the share at exactly 5%; the settling tank triples the water made per run. A filter\'s efficiency is settled before the water reaches it — the same shape as L3C34\'s valley, where every farm\'s ceiling was set upstream.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'Cryptosporidium needs a Ct of about 15,000 mg·min/L. Drinking water carries about 2 mg/L and a contact tank gives an hour. Can chlorination be made to deal with it?',
            options: ['No — at a drinkable 2 mg/L it needs 7,500 minutes, which is 125 hours, so it has to be removed rather than killed', 'Yes, by dosing at 250 mg/L and letting the residual decay away before the water leaves', 'Yes, by lowering the pH to 6, where the HOCl share rises enough to close the gap', 'No, but only because the by-products would be unacceptable; the kill itself is reachable'],
            correctIndex: 0,
            hint: 'Divide the requirement by the strongest dose a person can be given.',
            explanation: 'A five-day contact tank for a town drinking 7,500 m³ a day would hold 39,000 m³, and the chlorine would be long gone before the water came out. The reason is structural: an oocyst is a dormant stage in a wall built to survive months between hosts. So it is not killed but removed — at 5 micrometres it is a large object to a filter, caught as a piece of dirt. The filter and the chlorine are a division of labour, not two attempts at one job.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'In Milwaukee in 1993 every coliform test on the city\'s water passed, while the turbidity leaving the filters climbed and stayed up. About 403,000 people became ill. Which instrument was telling the truth, and why?',
            options: ['Neither — the outbreak came from private wells rather than from the treated supply', 'The turbidity meter, because it watches the particles the germs are attached to, which the dish cannot see and chlorine cannot reach into', 'The coliform test, which was correct that no bacteria got through; the illness was viral', 'Both were right about their own organism, so the failure was in combining them'],
            correctIndex: 1,
            hint: 'What was the organism, and what does it ride on?',
            explanation: 'Cryptosporidium cannot be chlorinated at any drinkable dose and does not grow on the jelly a coliform test uses, so every germ-hunting instrument reported good news. Turbidity — scattered light, counting no germs at all, read every few seconds — was measuring the particles the oocysts came in on. You cannot measure whether water is safe, so a works measures the particle instead: it is what the bed is sized by, what the chlorine cannot reach into, and what the germs are attached to.'
        }
    ]
};
