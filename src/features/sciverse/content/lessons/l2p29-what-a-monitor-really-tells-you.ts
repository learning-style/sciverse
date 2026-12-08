import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 29, physics.
 *
 * P29 gave a contact as a yes/no event: two dots joined by a line, and R0 counted the
 * lines. That is the simplification to remove. A contact is not an event, it is a
 * DOSE -- how much of somebody else's breath you take in -- and it can be measured
 * with a thirty pound instrument:
 *
 *   share of the air that came out of other lungs = (room CO2 - outdoor CO2) / 40,000
 *
 * Outdoor air is about 420 ppm, exhaled breath about 40,000 ppm, and the excess in a
 * room is other people's breath diluted into it. A stuffy classroom at 2,000 ppm is
 * 3.95% rebreathed; a well-ventilated one at 800 ppm is 0.95%. Four times less, from
 * the same thirty people. Multiply by 8 L/min of breathing and the minutes in the
 * room and the dose is a volume: 19 litres against 4.6.
 *
 * Frame of reference stated: ppm is a share by number of molecules, the excess is
 * measured against OUTDOOR air, and the 40,000 is what leaves human lungs.
 *
 * Still standing: it counts shared air and not whether anybody in the room is
 * infectious at all; it assumes the air is evenly mixed, when a person two metres away
 * shares more than the room average; and carbon dioxide itself is harmless at these
 * levels -- it is only standing in for the breath it came with.
 */
export function getL2P29Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "P29 drew a **contact** as a line between two dots: either you were near somebody or you were not. That is what Level 2 has to take apart, because two contacts can differ by a hundredfold.\n\nA minute beside one person outdoors, and an hour in a packed unventilated classroom, are both one line on P29's picture. They are not the same event at all.\n\n**So what is a contact actually made of?** When somebody breathes out, the air that leaves their lungs carries whatever is growing in them. You then breathe some of that air in. The question is **how much** -- and it turns out you can measure it, with an instrument that costs about as much as a pair of shoes.\n\nThe trick is that breath carries a marker. **Carbon dioxide** is the gas your body makes as it uses food for energy, and you breathe it out constantly. It is not the dangerous part -- at these amounts it does nothing to you at all. It is a **tracer**: something easy to measure that travels with the thing you actually care about.\n\nTwo numbers set the whole lesson up, and both are measured facts:\n\n| | **carbon dioxide in it** |\n| --- | --- |\n| outdoor air | about **420 ppm** |\n| air leaving human lungs | about **40,000 ppm** |\n\n**ppm** means **parts per million** -- out of every million molecules of air, how many are carbon dioxide. So 420 ppm is 420 molecules in a million, and breath is nearly a hundred times richer.\n\nYour dials are **Room Carbon Dioxide**, in ppm, which is what the monitor on the wall reads, and **Minutes in the Room**.\n\nHere is the question to start with. A classroom monitor reads **2,000 ppm**. Where did the extra carbon dioxide above 420 come from?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'lungs', label: "Out of the lungs of the people in the room — it is their breath, spread through the air.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'stuffy', label: "The room is just stuffy and warm, and stuffy air has more carbon dioxide in it.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "Warmth has nothing to do with it. An empty room heated to 30 degrees still reads 420 ppm, and a freezing room with thirty people in it climbs past 2,000.\n\n**There is only one source of carbon dioxide in a classroom, and it is the people.** Nothing else in the room makes any. So every molecule above the outdoor 420 came out of somebody's lungs and has not yet been replaced by fresh air.\n\nThat is what makes it such a useful tracer. The reading is not measuring stuffiness, or heat, or smell. **It is measuring how much of the air in the room has already been through a person.**\n\nAnd it rises for exactly two reasons: more people breathing into the room, or less fresh air coming in to carry it away. A monitor cannot tell you which -- but either way, a high reading means the same thing. **You are breathing air that other people have already breathed.**",
            options: [
                { id: 'cont', label: "So how much of it is theirs?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "Here is the whole calculation, and it is one subtraction and one division.\n\nThe carbon dioxide **above** the outdoor 420 ppm is other people's breath, stirred into the room's air. Breath leaves the lungs at 40,000 ppm. So if you find an excess of 40,000 ppm you are breathing pure breath, and if you find an excess of 400 ppm you are breathing one part breath in a hundred.\n\n**rebreathed share = (room CO2 - outdoor CO2) / 40,000 ppm**\n\nThe **condition**: this holds while the people in the room are the only source of carbon dioxide, and while the air is well enough stirred that your corner reads like everybody else's. A gas hob, a gas heater or a crowd pressed against you all break it.\n\nNotice the units. Parts per million divided by parts per million **cancel**, and what is left is a plain share -- no unit at all, which is what a share should be. We will write it as a percentage.\n\nTake the classroom at 2,000 ppm:\n\n**(2,000 - 420) / 40,000 = 1,580 / 40,000 = 0.0395, or about 4%**\n\n**About one breath in every twenty-five that you take has already been inside somebody else.** That is the number P29 could not give you, and it is why an hour in that room is not one contact but a continuous one.\n\nNow open a window and get it down to 800 ppm:\n\n**(800 - 420) / 40,000 = 380 / 40,000 = 0.0095, or about 1%**\n\nThe room has the same thirty people in it. Nobody moved further apart. **The dose fell four times over**, because 1,580 divided by 380 is 4.2.",
            options: [
                { id: 'work', label: "What does that come to over a lesson?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "A share is not yet a dose, because a dose depends on how long you stay. Turn it into a volume.\n\nSitting still, a person breathes about **8 litres of air a minute**. So:\n\n**other people's air breathed in = rebreathed share x 8 L/min x minutes**\n\n**The stuffy room, a 60 minute lesson at 2,000 ppm:**\n0.0395 x 8 L/min x 60 min = **19 litres**\n\nCheck the units, because they do the explaining: the share has no unit, litres per minute times minutes leaves **litres**. Nineteen litres is about two full buckets of other people's breath, in one lesson.\n\n**The ventilated room, the same 60 minutes at 800 ppm:**\n0.0095 x 8 L/min x 60 min = **4.6 litres**\n\nAnd a 20 minute lesson in the stuffy room:\n0.0395 x 8 L/min x 20 min = **6.3 litres**\n\nSo **twenty minutes in bad air beats sixty minutes in good air** -- 6.3 litres against 4.6. The two dials trade against each other, which is a genuinely useful thing to know: if you cannot ventilate a room, shorten the time in it.\n\n**What this does to P29's picture.** R0 counted lines between dots. This says a line is not a line -- it has a size, and the size is set by the air rather than by the distance. Two people a metre apart outdoors share almost nothing. Thirty people in a sealed room share everything, however far apart the chairs are.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A school hall reads **1,500 ppm** during a 40 minute assembly.\n\nWork out the rebreathed share, and then the litres of other people's air each person takes in.",
            options: [
                { id: 'right', label: "2.7% and about 8.6 litres: (1500 − 420) / 40,000 = 0.027, then 0.027 × 8 × 40.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'forgot', label: "3.75% and about 12 litres — 1,500 divided by 40,000.", nextNodeId: 'math_wrong' },
                { id: 'ratio', label: "3.6 times the outdoor level, so 3.6% and about 11.5 litres.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Subtract the 420 first.** That is the whole reason the formula has a subtraction in it.\n\nThe outdoor air was already there before anybody walked in, and it came from the sky, not from a person. Only the **excess** is breath. So the sum is (1,500 - 420) = 1,080 ppm of breath, not 1,500.\n\n**1,080 / 40,000 = 0.027, or 2.7%**\nThen 0.027 x 8 L/min x 40 min = **8.6 litres**\n\nDividing 1,500 by 40,000 gives 3.75%, which counts the sky's carbon dioxide as somebody's breath. And comparing 1,500 to 420 as a ratio gives 3.6, which is a real number -- the air is 3.6 times as rich in carbon dioxide as outdoors -- but it is **not a share of anything**. A ratio against outdoor air tells you how stuffy it is; only the excess over 40,000 tells you how much of your next breath is second-hand.\n\n**This is why the outdoor figure has to be measured, not assumed.** Take the monitor outside and read it. A busy street can sit at 500 ppm rather than 420, and using 420 would hand you 80 ppm of other people's breath that was never there.",
            options: [
                { id: 'retry', label: "Subtract the outdoor air, then divide by 40,000.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is one room with people in it. There are exactly **one hundred dots**, one for each of the next hundred **breaths** you take in there: the pale ones came from outdoors, the dark ones came out of somebody's lungs. So the count of dark dots **is** the percentage, with no scale to read off.\n\nThings worth doing:\n\n- Start at **420 ppm** -- an empty field. Every dot is pale, and the share is **zero**. This is the only setting with no second-hand air in it at all\n- Take **Room Carbon Dioxide** up to 800 ppm, the figure ventilation engineers aim for, and watch one dot in a hundred go dark\n- Then on to 2,000 ppm, a normal stuffy classroom, and count: **about one in twenty-five**\n- Now leave the reading alone and move **Minutes in the Room**. The share does not budge -- it is a property of the air, not of you -- but the litres climb steadily, because a dose is a rate multiplied by a time\n- Find the pairs that match. 60 minutes at 800 ppm and 20 minutes at about 1,750 ppm give nearly the same dose. **A short lesson in a bad room is a long lesson in a good one**\n- Push the reading to 3,000 ppm, which happens in a full minibus with the windows shut: **6.5%**, and 31 litres in an hour",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "Two classrooms, both reading **2,000 ppm**, both holding thirty people for an hour.\n\nIn the first, the chairs are 30 cm apart. In the second, somebody has spread the chairs to **2 metres** apart -- and the room is sealed, so the monitor still reads 2,000.\n\nHas spreading the chairs out cut the rebreathed share?",
            options: [
                { id: 'no', label: "No. The monitor reads the same, so the air is the same — distance does nothing to air that has nowhere to go.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'yes', label: "Yes — 2 metres is the safe distance, so the dose must be far smaller.", nextNodeId: 'checkpoint_wrong' },
                { id: 'half', label: "Partly: the share halves, because the air has further to travel.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Read the instrument.** It says 2,000 ppm in both rooms, and 2,000 ppm means 4% of every breath has been through a person. The chairs cannot argue with it.\n\nHere is why distance fails in a sealed room. Breath leaves a person as a jet, and **close up, that jet has not mixed yet** -- which is what the two metre rule is for, and within a metre or two it works well. But the jet does not stop at two metres. It slows, spreads, and joins the rest of the room's air, and then it is simply part of what everybody breathes.\n\nSo in a sealed room, distance buys you **minutes**. After that the air is shared no matter where the chairs are. An hour is long past that point.\n\n**Which is the useful half of the finding.** Distance and ventilation are not two versions of the same defence:\n\n| | what it protects against | how long it keeps working |\n| --- | --- | --- |\n| **Distance** | the unmixed jet, close up | the first minutes |\n| **Ventilation** | the whole room's shared air | as long as the air keeps moving |\n\nThe monitor only ever measured the second one. **It cannot see the jet at all**, which means a 420 ppm reading is not the same as safety if somebody is breathing straight at you.",
            options: [
                { id: 'retry', label: "The air is shared either way; only ventilation changes it.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Exactly, and it is the reason a monitor is worth having at all.**\n\nYou cannot see ventilation. A room with the windows shut looks identical to a room with the air changing six times an hour, smells about the same after a few minutes, and feels the same temperature if the heating is on. There is no sense that reports it.\n\nSo people guess, and they guess using the thing they can see -- **how far apart everybody is standing** -- which is the one defence the room's own air can overrule.\n\n**A carbon dioxide monitor turns an invisible quantity into a number on a screen.** That is the whole of it. 800 ppm and you are fine; 2,000 and you are taking in two buckets of second-hand air a lesson; and the fix is a window, which is free.\n\nAnd the number does something P29's lines could not. It gives you a **dose**, so two contacts can be compared. A minute in the corridor and a double lesson in a sealed room are both one line on the network -- and 0.1 litres against 38.",
            options: [
                { id: 'disc', label: "A contact has a size!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that a contact is a quantity, and that a cheap instrument measures it.**\n\n- P29 drew a contact as a **line**: near, or not near. Two lines could differ by a hundredfold and the picture could not show it\n- Breath carries a **tracer**. **Carbon dioxide** is harmless at these amounts and easy to measure, and in a room **the people are its only source**\n- Outdoor air is about **420 ppm** -- **parts per million**, molecules of carbon dioxide in every million molecules of air. Air leaving the lungs is about **40,000 ppm**\n- So the excess above outdoors is breath, diluted: **rebreathed share = (room CO2 - 420) / 40,000**. The units cancel and leave a plain share, which is what a share should be\n- A stuffy classroom at **2,000 ppm** is **3.95%** -- about **one breath in twenty-five** has been inside somebody else. Ventilated to **800 ppm** it is **0.95%**, four times less, **with nobody moving further apart**\n- A dose needs a time as well: **share x 8 L/min x minutes**. Sixty minutes at 2,000 ppm is **19 litres**; at 800 ppm, **4.6 litres**; twenty minutes at 2,000 ppm is **6.3 litres**, so **a short lesson in bad air beats a long one in good air**\n- **Distance and ventilation are different kinds of defence.** Distance protects against the unmixed jet, close up, for the first minutes. Ventilation deals with the whole room's shared air. In a sealed room an hour is long past the point where the chairs matter\n- Which is why the instrument is worth it: **ventilation is the one thing in a room that no sense reports**, so people judge safety by the thing they can see instead\n- **Still standing:** this counts shared air, not whether anybody present is infectious -- it is an exposure, not a risk. It assumes the air is **evenly mixed**, so it cannot see the jet, and somebody breathing straight at you is worse than the number says. And the outdoor figure must be **measured**: a busy street sits nearer 500 than 420, which would hand you 80 ppm of breath that was never there.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Physics Complete -- How Do Diseases Spread and Stop?**\n\nP29 counted contacts. This one measures a single contact, and finds that the number depends on something nobody in the room can feel.\n\n**Summary Table:**\n| | P29 said | L2P29 says |\n| --- | --- | --- |\n| A contact is | a **line**: near or not near | a **dose** of other people's air |\n| What sets it | how close people are | **how much fresh air the room gets** |\n| How to measure it | count the lines | a **carbon dioxide** monitor, in **ppm** |\n| The formula | -- | **(room CO2 - 420) / 40,000** |\n| Why the units work | -- | ppm over ppm **cancels** to a plain share |\n| A stuffy classroom | -- | **2,000 ppm = 3.95%**, 19 L in an hour |\n| Ventilated | -- | **800 ppm = 0.95%**, 4.6 L in an hour |\n| What distance buys | safety | the **first minutes**, against the unmixed jet |\n| Still standing | -- | exposure is not risk, and the air is not perfectly mixed |\n\n**What comes next:** L2C29 asks what soap is actually doing to a germ once the air has delivered it, and finds that the thing everyone reaches for is never the thing in short supply. Then L2B29 asks the question neither can answer -- **when** is somebody passing it on, and whether you can possibly know in time.\n\n**The one line to remember:** a contact is not an event but an amount of somebody else's air, and because carbon dioxide travels with breath and nothing else in a room makes any, a thirty pound monitor turns the one quantity no sense can report into a number you can read off a wall.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
