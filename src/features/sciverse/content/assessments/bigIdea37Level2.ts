import { AssessmentData } from '../../types';

/**
 * Big Idea 37 Assessment -- LEVEL 2 (grades 6-8).
 * Covers L2P37 (energy = weight x height, so one home's evening is 36.7 tonnes up a
 * 100 m hill), L2C37 (a label gives charge, and only charge x voltage is energy),
 * L2B37 (how long a store lasts = energy / rate, and glycogen's hidden water makes fat
 * eight and a half times denser rather than twice).
 *
 * The theme is that every store is ranked per kilogram and the ranking is decided
 * entirely by who has to carry it: a mountain carries itself, a phone goes in a pocket,
 * and a body hauls its whole winter upstairs.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, four per discipline, answers spread
 * 3/3/3/3 and each verified in place.
 */
export const bigIdea37Level2Assessment: AssessmentData = {
    bigIdea: 37,
    level: 2,
    title: 'How Do We Store Energy for Later?',
    subtitle: 'Level 2 -- Who Has to Carry It',
    icon: '🔋',
    questions: [
        // -- EASY --
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'One home uses about 10 kilowatt-hours in an evening. Stored by pumping water up a 100 metre hill, roughly how much water is that?',
            options: ['About 10 kilograms, since a kilowatt-hour is not a large amount of energy', 'About 370 kilograms — heavy, but a tankful', 'About 37 tonnes, which is 459 bathfuls', 'About 3.7 tonnes, which is a small lorry load'],
            correctIndex: 2,
            hint: 'A kilogram lifted 100 m stores 980 joules. How many joules is a kilowatt-hour?',
            explanation: 'A kilowatt-hour is 3,600,000 joules against the 980 a kilogram gains on that hill, so one kWh needs 3.7 tonnes and ten of them need 36.7. Gravity is a very weak way to store energy, which is why real pumped storage is a mountain with a lake on it rather than a tank in a shed.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'A phone battery is labelled 4000 mAh. Does that number tell you how much energy it holds?',
            options: ['No — mAh counts charge, and you cannot get energy from it without also knowing the voltage', 'Yes, that is exactly what the label is for', 'Yes, but only for lithium cells; other chemistries need a conversion', 'No, because mAh is a measure of how fast the battery can be drained'],
            correctIndex: 0,
            hint: 'Two batteries can move the same electrons and do very different amounts of work with them.',
            explanation: 'An amp-hour is a count of charge. Energy = charge x voltage, so a 2,500 mAh AA at 1.5 V holds 3.75 Wh while a 2,500 mAh lithium cell at 3.7 V holds 9.25 — the same label and two and a half times the energy. Only watt-hours can be compared between two different batteries.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'Fat gives about 37 kJ per gram and glycogen about 17. A body carries 12 kg of fat and 500 g of glycogen. Which store runs out first under hard work?',
            options: ['The fat, because it is harder to break down and is used up faster than it looks', 'The glycogen, by a long way — 8,500 kJ against 444,000, which is 2.4 hours against 123', 'They run out together, because the body draws on both at the same rate', 'Neither — both last for days, so the question does not arise'],
            correctIndex: 1,
            hint: 'Multiply each mass by its energy per gram, then divide by about 60 kJ a minute.',
            explanation: 'How long a store lasts = energy in it / how fast you spend it. The glycogen holds 2% of the body\'s energy and lasts an afternoon; the fat lasts five days of hard work and weeks at rest. So the glycogen is not a reserve for the fat — the fat is the thing that never fails.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'A pumped-storage station must hold a fixed amount of energy. The engineer finds a second site with half the drop. What changes?',
            options: ['Nothing — the energy depends on the water, and the same lake holds the same water', 'It needs about 40% more water, since the loss is partly made up by easier pumping', 'It needs half as much water, because a shorter drop means a gentler, more efficient fall', 'It needs exactly twice as much water, because the energy is the weight multiplied by the height'],
            correctIndex: 3,
            hint: 'The two factors are multiplied. What must happen to one if the other halves?',
            explanation: 'Energy = weight x height, so halving the height doubles the water. And the two are not equally easy to buy: you can always dig a bigger lake, but you cannot make a hill taller. That is why these stations are sited for their drop and then sized by their lake, and why Norway has many and the Netherlands none.'
        },
        // -- MEDIUM --
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'Why is lithium in essentially every rechargeable battery, rather than some cheaper metal?',
            options: ['Because it reacts fastest, so the battery can be charged more quickly than with other metals', 'Because it is the third element in the periodic table — the lightest metal there is — so a gram of it holds more atoms, and so more charge, than a gram of anything else that will do the job', 'Because it is the only metal that can be charged and discharged without wearing out', 'Because it conducts electricity better than the alternatives'],
            correctIndex: 1,
            hint: 'The charge a battery holds is a count of atoms times the electrons each one gives.',
            explanation: 'Each atom hands over a fixed small number of electrons, so charge per gram depends on how heavy one atom is. Lithium weighs 7 units against lead\'s 207, so a gram of lithium carries about fifteen times the charge of a gram of lead. Only hydrogen and helium are lighter and neither is a metal — the list of elements is finished, so there is no lighter option to find.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'Glycogen is stored with about three grams of water bound to every gram. How does that change the comparison with fat?',
            options: ['It barely changes it — water is light, so the effect is a few per cent', 'It helps glycogen, because the water is itself usable by the body', 'It makes no difference to energy per gram, only to how quickly the store can be used', 'It makes the comparison worse for glycogen than the energy figures suggest: as carried it holds 4.25 kJ/g, so fat is eight and a half times denser rather than twice'],
            correctIndex: 3,
            hint: 'Weigh what the body is actually hauling about, not the dry chemical.',
            explanation: 'A gram of glycogen arrives with three grams of water, so four grams are carried for 17 kJ — 4.25 kJ per gram carried, against fat\'s 37. Holding the body\'s whole 444,000 kJ that way would need 26 kg of glycogen and 78 kg of water, 104 kg where 12 kg of fat does it, and the person would weigh 92 kg more.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'Dinorwig holds 6.7 million tonnes of water 500 metres above its lower lake. About how much energy is that, and how many homes would it carry through an evening?',
            options: ['About 9.1 GWh, which at 10 kWh each is roughly 912,000 homes', 'About 9.1 MWh, which is roughly 900 homes', 'About 33 GWh, which is roughly 3.3 million homes', 'About 0.9 GWh, which is roughly 91,000 homes'],
            correctIndex: 0,
            hint: 'Multiply kilograms by 9.8 by 500, then divide by 3,600,000.',
            explanation: '6,700,000,000 kg x 9.8 x 500 = 3.28 x 10^13 joules, and dividing by 3,600,000 gives 9.1 million kWh. It took a mountain and a lake visible from the air to do what a bus-sized tank of fuel would do — and that is fine, because the mountain is the one container nobody has to carry.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'A 10,000 mAh power bank is sold as giving a 4,000 mAh phone 2.5 charges. Both run at 3.7 V, and the USB lead carries 5 V, so the charge is converted twice at about 90% each time. What does it really give?',
            options: ['2.5, because all the electrons still arrive and the conversions only make a little heat', 'About 1.5, since each conversion loses a third', 'About 2 — the bank holds 37 Wh against the phone\'s 14.8, and two conversions at 0.9 leave about 30 Wh', 'About 2.5 still, because the losses happen in the lead rather than in the battery'],
            correctIndex: 2,
            hint: 'Work in energy. It is the only quantity that survives a change of voltage.',
            explanation: '37 Wh x 0.9 x 0.9 = 30 Wh, and 30 / 14.8 = 2.0 charges. The box\'s 2.5 was only ever close because both cells happen to be 3.7 V: divide mAh by mAh for two cells at different voltages and the answer has no meaning at all.'
        },
        // -- HARD --
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'A cyclist loads carbohydrate the night before a race and gains 1.6 kg. She is counting every gram she must carry uphill. Why is this sensible?',
            options: ['Because the 1.6 kg is nearly all glycogen, so she has added about 27,000 kJ', 'Because the extra water helps her stay hydrated during the race, which matters more than the weight', 'Because glycogen is the denser store and she is swapping a little fat for a lot of carbohydrate', 'Because the 400 g of glycogen and 1.2 kg of water buy only 6,800 kJ, so she is not buying energy at all — she must be buying something else'],
            correctIndex: 3,
            hint: 'Work out the energy per kilogram she has gained and compare it with her fat.',
            explanation: 'She has added 4,250 kJ per kilogram gained against the 37,000 kJ/kg her fat already manages — deliberately adding the worst store in her body. A store that bad, topped up on purpose by an athlete counting grams, is not being kept for its size, and what it is really buying is the question Level 3 answers.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'A town of 20,000 homes wants to store a day\'s electricity — 200,000 kWh — behind a 60 metre hill. What is the verdict?',
            options: ['Feasible: about 12,000 tonnes, which is a large pond on an existing hill', 'Not feasible: it needs about 1.2 million tonnes, a lake 350 m square and 10 m deep on a hill only 60 m high', 'Feasible but expensive: about 120,000 tonnes, roughly a small reservoir', 'Not feasible, because pumped storage cannot be built below 100 metres at any size'],
            correctIndex: 1,
            hint: 'Each kilogram lifted 60 m holds 9.8 x 60 joules.',
            explanation: '200,000 kWh is 7.2 x 10^11 joules and each kilogram holds 588 J, so 1.2 million tonnes — the lake would be bigger than the hill. Eight times the height would have meant an eighth of the water, which is why the verdict is about the site rather than the budget: a short hill cannot be fixed with more water.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'An electric car holds 75 kWh in 450 kg of battery. Storing the same energy as water lifted 100 m would take 275,000 tonnes. What does that comparison actually establish?',
            options: ['Not that one store is better — that they answer different questions. A mountain never moves, so its mass is free; a car\'s store is accelerated and carried up every hill, so every kilogram is paid for again and again', 'That pumped storage is obsolete and should be replaced by batteries wherever possible', 'That the car battery is 611,000 times more efficient at storing energy', 'That lifting water is only useful for very small amounts of energy'],
            correctIndex: 0,
            hint: 'L2P37\'s mountain carries nearly a million homes through an evening. Is it a bad store?',
            explanation: 'The mountain is unbeatable per pound and lasts fifty years, and it is dreadful per kilogram — which costs nothing, because nobody picks it up. The car\'s store is lifted up every hill the car climbs. What a store weighs only matters if something has to carry it, and when something does, nothing else about the store matters as much.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'Ranked by energy per kilogram, the three stores in this Big Idea are: a lake 500 m up at 1.4 Wh/kg, a phone cell at 250, and fat at about 10,300. What explains the ranking?',
            options: ['The age of the technology — the oldest store is the worst and the newest the best', 'How concentrated the material is, with denser materials holding more energy', 'What each store has to be carried by: a mountain carries itself, a phone goes in a pocket, and a body hauls its whole winter up every staircase', 'How quickly each store can be refilled, with the fastest-charging store being the densest'],
            correctIndex: 2,
            hint: 'Ask what each store is penalised for being heavy.',
            explanation: 'The lake is forty times worse than a Stone Age battery would have been and it does not matter, because nothing picks it up. The cell is 900 times better than lifted water and has to be, because a phone is in a pocket. Fat beats the cell by forty times again, because a body carries its entire reserve everywhere it goes — so the ranking is set by who carries it, not by the chemistry.'
        }
    ]
};
