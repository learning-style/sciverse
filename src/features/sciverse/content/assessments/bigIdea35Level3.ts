import { AssessmentData } from '../../types';

/**
 * Big Idea 35 Assessment -- LEVEL 3 (grades 9-12).
 * Covers L3P35 (a sorter measures a property, so recovery and carry-over are one
 * divider read twice and the overlap sets what is possible), L3C35 (melting is a change
 * of state, so only what beats aluminium for oxygen can leave, and the rest is capped by
 * dilution), L3B35 (the heap's heat is made by the organisms the heat kills, so it
 * settles at about 70 C and grows a sterile middle instead of getting hotter).
 *
 * The theme across all three is the counterpart to Level 2's: Level 2 asked what you
 * have to supply, and Level 3 finds what no amount of supplying can fix, because in each
 * case the process is stopped by exactly the property that makes it work.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, three per discipline, answers spread
 * 3/3/3/3 and each verified in place.
 */
export const bigIdea35Level3Assessment: AssessmentData = {
    bigIdea: 35,
    level: 3,
    title: 'How Can We Turn Waste Into Resources?',
    subtitle: 'Level 3 -- What You Cannot Get Rid Of',
    icon: '♻️',
    questions: [
        // -- EASY --
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'An eddy-current separator spins a magnet wheel under the end of a belt, so pieces that conduct electricity are pushed forward and fly. What does the machine actually measure about each piece?',
            options: ['Whether the piece is aluminium, which is what it was built to find', 'How well the piece conducts electricity, directly, as a number', 'How far the piece is thrown — which is not the same thing as whether it is aluminium', 'The mass of the piece, from how long it takes to leave the belt'],
            correctIndex: 2,
            hint: 'What comes out of the machine is a landing position. What does a landing position tell you?',
            explanation: 'No machine in a recycling plant senses aluminium. This one measures a landing distance, and nothing else. Everything the machine knows about a piece is where that piece came down, so anything landing in the same place is treated the same way -- which is Big Idea 22\'s rule again: every instrument is blind to sameness.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'A load of scrap goes into a furnace carrying a little iron, a little silicon and a little copper mixed through the metal. What does the melting do to them?',
            options: ['Nothing — melting changes the state of the metal and nothing else, so every atom that went in is still there afterwards', 'The heavier ones sink to the bottom and are left behind when the metal is poured', 'They burn off in the heat, which is why remelted metal is purer than scrap', 'They combine with the aluminium into harmless compounds'],
            correctIndex: 0,
            hint: 'L2C35 called recycling a change of state. Take that sentence completely literally.',
            explanation: 'That was L2C35\'s own finding and it is sharper than L2C35 realised. A change of state changes the state. The iron is dissolved in the melt -- iron atoms sitting among aluminium atoms -- so nothing settles, nothing floats and nothing filters. Boiling it off would need 2,470 C, which is past aluminium\'s own boiling point, so the metal would go first.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'A compost heap gets hot. Where is the heat coming from?',
            options: ['From the plant material breaking down, the way a fire releases heat from wood', 'From sunlight absorbed by the dark surface of the heap', 'From the pressure of the material above compressing what is underneath', 'From bacteria and fungi respiring inside it — the warmth is their waste heat, so anything that kills them stops it'],
            correctIndex: 3,
            hint: 'Sterilise a bucket of grass clippings, seal it, and come back in a month. What temperature is it?',
            explanation: 'A sterile heap does nothing at all. The energy in the grass is real and it goes nowhere, because there is nothing there to take it. The heat is made by living organisms, and that single fact is what makes a heap different from a fire: a fire does not care how hot it gets, and a microbe does.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'cross',
            question: 'Level 2 found that each of the three processes needs something supplied — recovery, heat, air. What does Level 3 add to that?',
            options: ['That the amounts needed are larger than Level 2 estimated', 'That each process is also stopped by something no amount of supplying can fix', 'That the three processes are really the same process underneath', 'That the supplies can be recovered afterwards and used again'],
            correctIndex: 1,
            hint: 'Can you buy your way past copper in a bale, iron in a melt, or 70 C in a heap?',
            explanation: 'Level 2 asked what you have to supply, and Level 3 asks what you cannot get rid of: the junk that matches the target on the property being measured, the iron that melting cannot remove, the heat the heap cannot shed. None of the three is a shortage, so none can be bought away.'
        },
        // -- MEDIUM --
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'Aluminium lands 70 to 120 cm from the belt, and the junk lands 40 to 90 cm. The divider is put at 90 cm. What comes out?',
            options: ['60% of the aluminium and none of the junk at all — a completely clean bale, with 40 kg of aluminium thrown away to get it', 'Half the aluminium and half the junk, because the divider sits in the middle of both bands', 'Nothing at all, because 90 cm is past the whole junk band and so past the aluminium too', 'All the aluminium and a fifth of the junk'],
            correctIndex: 0,
            hint: 'The divider sits exactly on the far edge of the junk band. How much of each band lies past it?',
            explanation: 'Past 90 cm there is (120 - 90) / 50 = 60% of the aluminium band and (90 - 90) / 50 = 0% of the junk band. So the bale is 60 kg of aluminium and nothing else -- 100% pure, with 40 kg of metal left in the rejects. That is L2P35\'s trade with the mechanism underneath it: purity bought with recovery.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'Blowing air through a melt removes whichever metal wants oxygen most. Aluminium is fifth in the reactivity series, after potassium, sodium, calcium and magnesium. What does that mean for cleaning aluminium?',
            options: ['Almost nothing can be removed, because iron, silicon, copper and zinc are all below aluminium and so are less willing to take the oxygen', 'Everything below aluminium can be removed, which covers most common impurities', 'Only the metals above aluminium stay, so the melt cleans itself of the rest', 'It makes no difference, because the series applies to solutions rather than melts'],
            correctIndex: 0,
            hint: 'If aluminium is the hungriest thing in the pot, which impurity gets to the oxygen first?',
            explanation: 'Only magnesium, calcium, sodium and potassium beat aluminium for oxygen, so only those burn off. The proof for iron is thermite: Fe2O3 + 2Al -> Al2O3 + 2Fe runs hot enough to weld railway tracks, which means aluminium strips oxygen off iron oxide -- so iron oxide cannot survive in an aluminium melt, and iron therefore cannot be oxidised out of it.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'An enzyme stops working above about 70 C. What has happened to it, exactly?',
            options: ['Its amino acids have broken apart into smaller molecules', 'It has been used up, because enzymes are consumed by the reactions they speed up', 'The weak bonds holding its fold have been shaken apart, so the chain is still complete but the pocket is gone', 'It has combined with water and dissolved'],
            correctIndex: 2,
            hint: 'Count the amino acids before and after. Has a single one been lost?',
            explanation: 'An enzyme is a protein folded into one particular shape, with a pocket the food molecule fits into -- L3B27\'s pocket. The fold is held by thousands of weak bonds, and heat is movement: warm the chain enough and it shakes faster than those bonds can hold. Not one amino acid is lost, but an enzyme with no pocket catches nothing. That is denaturing, and in a cell it does not reverse.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'cross',
            question: 'Mixed scrap at 0.95% iron is blended with primary metal at 0.05%, and can sheet allows 0.50%. What share of the melt can be scrap?',
            options: ['About 95%, since only a little primary metal is needed to pull the figure down', 'Half. 0.95x + 0.05(1 - x) = 0.50 gives 0.90x = 0.45, so x = 0.50 — and the other half has just cost 14 kWh a kilogram to make', 'All of it, because 0.95% is still a very small number', 'About a fifth, because 0.50 is roughly a fifth of the way from 0.05 to 0.95'],
            correctIndex: 1,
            hint: 'Write the blend as a weighted average and set it equal to the limit.',
            explanation: 'x <= 0.50 exactly. Read the other way round, every kilogram of mixed scrap drags in a kilogram of primary metal with it, so the melt costs 0.5 x 0.7 + 0.5 x 14 = 7.35 kWh/kg and L2C35\'s 13.3 kWh saving becomes 6.65 -- half of it. The loop is not closed; it is a loop with a pipe into it that can never be turned off.'
        },
        // -- HARD --
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'L2P35 cured a dirty bale with a second pass: the junk has to get through twice, 0.02 x 0.02 = 0.04%, while the aluminium only loses 0.90 x 0.90 = 81%. Why does that fail completely against copper?',
            options: ['Because copper is denser, so it takes several passes rather than two', 'Because the second pass damages the aluminium more than the first did', 'Because copper is magnetic and the separator cannot handle magnetic metals', 'Because squaring assumes each pass is an independent try, and a piece of copper lands past the divider every single time — its chance is 1, not 0.02, so ten passes leave all the copper and 35% of the aluminium'],
            correctIndex: 3,
            hint: 'What condition does 0.02 x 0.02 quietly require, and is it true of a piece that lands where it lands because of what it is?',
            explanation: 'That is the hidden condition in 0.02 x 0.02, and L2P35 never stated it -- it is 1 - (1-p)^n wearing a different hat, and it holds only while each pass is an independent try. A scrap of card that flew too far did so by luck, and luck does not repeat. Copper conducts well and is dense, so it flies that far every time. A second pass cures a random error and cannot touch a systematic one, because the same machine makes the same mistake for the same reason.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'Aluminium is often called infinitely recyclable, and the metal itself genuinely never wears out. What is wrong with the claim?',
            options: ['Nothing is wrong with it — the losses in a furnace are small enough to ignore', 'It is true of the element and false of the alloy: a can is alloy 3004 with a 5182 lid, and a recipe can be spoiled by adding to it even though nothing in it has worn out', 'It is false because aluminium atoms are gradually converted to oxide that cannot be recovered', 'It is true only for cans, because other products use aluminium that has already been recycled once'],
            correctIndex: 1,
            hint: 'What is a can actually made of — aluminium, or something with aluminium in it?',
            explanation: 'Every impurity only ever adds, because a furnace cannot subtract -- and it is worse than a drift, because the dross skimmed off is mostly Al2O3, so the one process that removes mass removes the aluminium and pushes the iron share up. So mixed scrap is downgraded: can sheet at 0.50% iron, extruded frames at about 0.7%, cast engine parts at 1.0% and more, and there is no grade below castings.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'L2B35\'s rule says a heap sits 45 C above the yard for every metre of its size, so a 3 m heap in a 15 C yard should reach 150 C. What really happens?',
            options: ['It reaches about 100 C, because water in the heap boils and caps the temperature there', 'It reaches 150 C in the middle and that is why large heaps occasionally catch fire', 'The rule holds but only for a few days, after which the heap cools as the food runs out', 'The middle settles at about 70 C with only 41% of the heap still working — the heat is made by the things the heat kills, so building bigger adds dead material rather than degrees'],
            correctIndex: 3,
            hint: 'What is making the heat, and what happens to it at 70 C?',
            explanation: 'The heap is self-limiting: rise = 45 C x size x the share still working. In a 15 C yard the ceiling is reached at 1.2 m, so below that every figure L2B35 gave is exactly right -- Level 3 found where Level 2 stops rather than an error in it. Above it the heap settles instead of climbing: 1.5 m, 2 m and 3 m all sit near 70 C with 81%, 61% and 41% still working. Which is why composting sites build many heaps rather than one big one.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'cross',
            question: 'A heap must reach 55 C to kill weed seeds, and its own thermophiles die at about 70 C. What is the relationship between those two numbers?',
            options: ['They are unrelated: one is about seeds and the other about bacteria, and the fifteen degrees between them is a coincidence', 'The 55 C is a safety margin chosen to protect the thermophiles from the 70 C limit', 'They are the same mechanism — proteins unfolding — measured on two different organisms, so a heap cannot clean itself of weed seeds without starting to clean itself of its own workers', 'The 70 C figure only applies once the 55 C has been held for three days'],
            correctIndex: 2,
            hint: 'What kills a weed seed at 55 C, and what kills a thermophile at 70?',
            explanation: 'Same bonds, same shaking, same failure -- the seed simply has less margin. The heap\'s usefulness and its self-destruction are one event, and the fifteen degrees between them is the entire working range of hot composting. That is the pattern the whole Big Idea closes on: each of the three processes is stopped by exactly the property that makes it work. A sorter measures a property, so it is blind to anything matching on it; melting changes only the state, so it changes only the state; and the heap\'s heat comes from the organisms the heat kills.'
        }
    ]
};
