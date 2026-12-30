import { AssessmentData } from '../../types';

/**
 * Big Idea 37 Assessment -- LEVEL 3 (grades 9-12).
 * Covers L3P37 (a store is a round trip, so every efficiency is squared and the pipe is
 * charged on both journeys), L3C37 (a 4 Ah cell holds 1.04 g of shuttling lithium in
 * 60 g, and the biggest part of the rest is the LiC6 cage), L3B37 (fat is faultless and
 * in the wrong organ, so it tops out at 430 W and the wall is a tap rather than a tank).
 *
 * The theme is one sentence: in all three stores the stuff doing the storing is already
 * as good as it can be -- gravity loses nothing, lithium is the lightest metal there is,
 * fat is the densest fuel a body makes -- so what limits a store is always the part of
 * it that is not the store.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, four per discipline, answers spread
 * 3/3/3/3 and each verified in place.
 */
export const bigIdea37Level3Assessment: AssessmentData = {
    bigIdea: 37,
    level: 3,
    title: 'How Do We Store Energy for Later?',
    subtitle: 'Level 3 -- The Part That Is Not the Store',
    icon: '🔋',
    questions: [
        // -- EASY --
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'A pumped-storage station has a perfectly frictionless pipe. Its motor and its generator are each 95% efficient. What fraction of the electricity comes back?',
            options: ['95%, because the two machines are the same one used twice', 'About 90% — the electricity is converted on the way in and again on the way out, so 0.95 is squared', '99%, since the losses are small and partly cancel', '100%, because gravity returns exactly what it is given'],
            correctIndex: 1,
            hint: 'Count the conversions, not the machines.',
            explanation: 'A store is a round trip, so every stage in it happens twice and an efficiency that appears twice is squared: 0.95 x 0.95 = 90.25%. Gravity really does return exactly what it is given — the losses are all in the equipment on either side of it, and that ceiling stands before a single drop of friction.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'A 4 amp-hour phone cell weighs 60 grams. Roughly how much of that is the lithium that actually shuttles from one side to the other?',
            options: ['About 1 gram — under two per cent of the cell', 'About 20 grams, a third of it', 'About 6 grams, a tenth of it', 'About 40 grams, since the cell is named after it'],
            correctIndex: 0,
            hint: 'One mole of electrons is 26.8 amp-hours, and each lithium atom carries exactly one.',
            explanation: '4 / 26.8 = 0.149 moles of electrons, and at 6.94 g/mol that is 1.04 g of lithium — 1.7% of the cell. Ninety-eight per cent of a phone battery is not storing anything: it is the graphite cage, the cathode, the electrolyte, the separator and the can.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'L2B37 called fat the slow store without saying why. What is the reason?',
            options: ['Fat molecules hold their energy in bonds that take longer to break than those in carbohydrate', 'It is in a different organ — fat tissue, not the muscle — so it has a five-step journey to make, and every step is a protein with a maximum rate', 'Fat can only be used once oxygen levels have risen, which takes several minutes', 'Fat must first be converted into glycogen before a muscle can use it'],
            correctIndex: 1,
            hint: 'Where is the glycogen, and what does it have to cross?',
            explanation: 'Glycogen is a granule inside the muscle cell that will burn it and crosses nothing. A fatty acid must be cut from a droplet by a lipase, leave the adipocyte, travel bound to albumin because it will not dissolve, enter the muscle, and be handed across the inner mitochondrial membrane by the carnitine shuttle. Five steps, four membranes, two organs — the rate difference is an address, not a chemistry.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'A pipe loses 25 metres of head to friction. In a 500 metre station, how much of the head does that friction actually cost over a full round trip?',
            options: ['25 metres, since it is one pipe and the loss is a property of the pipe', 'About 12 metres, because half the loss is recovered as the water falls', '50 metres — you pay 525 m going up and collect only 475 m coming down', 'None, because the friction turns into heat that stays in the water'],
            correctIndex: 2,
            hint: 'The water makes two journeys through the same pipe.',
            explanation: 'Going up the pump must lift the water the full head and push it against the pipe, so it pays 525 m; coming down the pipe takes its cut before the turbine sees any of it, so the turbine collects 475. One pipe, charged on both journeys, and 475/525 x 0.9025 gives the 81.7% these stations really achieve.'
        },
        // -- MEDIUM --
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'Charged graphite is LiC6 — six carbon atoms per lithium. Lithium metal would store ten times more charge per gram. Why does no mass-market cell use the metal?',
            options: ['Lithium metal is too expensive to produce at the purity a battery needs', 'Lithium metal reacts with the electrolyte and would be consumed within a few charges', 'Lithium metal cannot be made to conduct well enough at the currents a phone needs', 'Plated lithium grows needle-like dendrites that pierce the separator and short the cell, so the graphite is a cage rather than clumsy engineering'],
            correctIndex: 3,
            hint: 'Ask what the ten-to-one dead weight is buying.',
            explanation: 'Graphite manages 372 mAh/g against lithium metal\'s 3,862, so dropping it would be an enormous gain — which is why every battery company is working on it and none has shipped it at scale. Plated lithium does not arrive as a smooth layer, and after enough cycles a dendrite reaches through the separator and the cell has all its energy available at once. The dead weight is a safety device.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'A runner at marathon pace hits the wall at 157 minutes, carrying 12 kg of fat. What has actually run out?',
            options: ['Usable energy — the fat is there but becomes inaccessible once the glycogen is gone', 'Oxygen, because fat requires more of it per kilojoule than carbohydrate does', 'Water and salts, which is why the symptoms come on so suddenly', 'Not energy at all — delivery. The fat is arriving at exactly the rate it was an hour earlier, but that rate is only 430 W, so her ceiling drops with all 444,000 kJ untouched'],
            correctIndex: 3,
            hint: 'What changed about the fat at minute 157?',
            explanation: 'Nothing about the fat changed — the lipase is still cutting, the albumin still carrying, the carnitine shuttle still working. What stopped was the top-up. She is standing on 444,000 kilojoules and can draw 430 watts of it: the wall is not an empty tank, it is a tap. Which is why her 2 kg of glycogen and water, under 2% of her energy, was buying power rather than range.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'Running a pumped store at half power instead of full takes its round-trip efficiency from 81.7% to 88.0%. Why does halving the output buy so much?',
            options: ['Because friction head grows with the square of the flow while power grows only with the flow, so half the flow is a quarter of the friction', 'Because the machines are more efficient at lower loads, which is where they are designed to run', 'Because the water has longer to settle, so less of it is lost to turbulence', 'Because a slower flow means the upper lake drains more evenly'],
            correctIndex: 0,
            hint: 'Compare the exponents on the two quantities.',
            explanation: 'Half the flow gives a quarter of the friction — 25 m becomes 6.25 — while the power only halves. So L2P37\'s two numbers, 9.1 GWh of energy and 1,728 MW of power, were never independent: every megawatt you take out costs efficiency, and the cost rises faster than the megawatts do. A station paid to be fast is run inefficiently on purpose.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'A company claims a purer, more reactive grade of lithium that doubles a cell\'s energy for the same weight. Can that work?',
            options: ['Possibly — purity affects how completely the reaction goes, so there is room for improvement', 'Yes, if the lithium is combined with a matching new cathode', 'No. One atom gives one electron, its mass is fixed at 6.94, and the voltage comes from the pair of materials — so the lithium\'s contribution is already at its maximum', 'No, but only because such a grade would be too reactive to handle safely'],
            correctIndex: 2,
            hint: 'Write down what a gram of lithium contributes and ask which term could change.',
            explanation: 'Atoms per gram is set by the relative atomic mass, electrons per atom is set by the group it is in, and volts per electron is set by the pair of materials rather than by the lithium. Lithium is element 3, only hydrogen and helium are lighter and neither is a metal, and the periodic table is finished — so the best active material was chosen in the 1970s and every real gain since has come from the other 98%.'
        },
        // -- HARD --
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'Two runners want to go further at the same pace. A will lose 4 kg of fat; B will train to raise her fat delivery from 0.7 to 1.0 g/min. Which moves the wall?',
            options: ['Only B. The wall is glycogen energy divided by the gap between the pace and what fat delivers, and the amount of fat appears nowhere in it', 'Both about equally — A carries less so each step costs less, and B gets fuel faster', 'Only A, because carrying less weight is the most direct way to extend any endurance effort', 'Neither, because the glycogen store is fixed and so is the time it lasts'],
            correctIndex: 0,
            hint: 'Write out what sets the wall and look for the amount of fat in it.',
            explanation: 'B goes from 157 minutes to 198; A stays at 157 and still has a quarter of a million kilojoules of fat left at the moment she stops, having shed a third of a store that was never the limit. Carrying less does lower the demand a little, but B has worked on the supply, which is where the limit is — and that is what endurance training really builds: mitochondria and the proteins that feed them.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'Two stations have identical pipes losing 25 m to friction at full flow, and identical machines. A has a 500 m drop, B has 100 m. How do their round trips compare?',
            options: ['Almost identical, because the same friction is lost in both and the drop does not enter the efficiency', 'A returns 81.7% and B about 72%, a modest penalty for the shorter drop', 'A returns 81.7% and B only 54.2% — the same 25 m is a twentieth of A\'s drop and a quarter of B\'s', 'B does better, because a shorter pipe has less wall to rub against'],
            correctIndex: 2,
            hint: 'Friction is a share of the head, not an amount of energy.',
            explanation: 'B pays 125 m and collects 75, which is 60% water-to-water against A\'s 90.5%. L2P37 said to site a station for its drop because a short hill needs far more water for the same energy; this is the second punishment, on waste rather than on volume. A 100 m station storing 9.1 GWh would need five times the water and hand back two thirds as much, which is why nobody builds them.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'An electric car pack holds 75 kWh at 3.7 V in 450 kg. How much lithium is shuttling, and what does that mean for recycling?',
            options: ['About 90 kg, a fifth of the pack, so lithium recovery is the main business of a recycler', 'About 5.3 kg — 1.2% of the pack — so a recycler sorts a tonne of packs for roughly 12 kg of lithium, and the cobalt and nickel in the cathodes pay for the plant', 'About 25 kg, which makes lithium and cobalt roughly equal in value', 'None of it shuttles once the pack is dead, so recycling recovers only the casing metals'],
            correctIndex: 1,
            hint: 'Convert to amp-hours first, then to moles of electrons.',
            explanation: '75,000 / 3.7 = 20,270 Ah; divided by 26.8 that is 756 moles; at 6.94 g/mol that is 5.25 kg — the same 1-to-2 per cent as a phone, because the chemistry does not care how big the box is. A store named after its active material is mostly not made of it, which is also why "lithium shortage" is a sentence about mining capacity rather than about any one battery.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'Gravity loses nothing, lithium is the lightest metal that exists, and fat is the densest fuel a body makes. What do the three Level 3 lessons therefore have in common?',
            options: ['All three stores are close to a theoretical limit that better engineering will eventually reach', 'All three are limited by how quickly energy can be put into them rather than taken out', 'All three would be improved most by making the active material lighter', 'In all three the material doing the storing is already as good as it can be, so the limit is the part that stores nothing — the pipe and the machines, the cage and the can, the five steps between the fat and the muscle'],
            correctIndex: 3,
            hint: 'In each lesson, where did the losses or the limits actually live?',
            explanation: 'Every joule missing from a pumped store is lost in the pipe and the two machines; 98% of a cell is cage, cathode, electrolyte and can; and a fatty acid\'s ceiling is set by a chain of transporters, not by the fat. Level 2 ranked stores by energy per kilogram and found the ranking was decided by who carries them. Level 3 finds that the kilogram being weighed is mostly not the store at all.'
        }
    ]
};
