import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 35, physics. Mechanism + Limit.
 *
 * L2P35 gave two dials -- catch (recovery) and carry-over -- and treated them as two
 * independent properties of the machine. Its own still-standing line confessed the
 * problem: "this treats carry-over as one number for the whole of the rest of the
 * stream, when a sorter that confuses aluminium with steel will not confuse it with
 * paper."
 *
 * The removal is that the two dials are ONE dial. A sorter measures a property -- here
 * how far an eddy-current separator throws a piece -- and then puts a DIVIDER somewhere
 * along it. Everything past the divider is the bale. So:
 *
 *   recovery  = the share of the aluminium that lands past the divider
 *   carry-over = the share of the junk that lands past the divider
 *
 * Both are read off the same line at the same place. Move the divider and they move
 * together, in opposite directions. There is one control, not two.
 *
 * Aluminium lands 70-120 cm (shape and size, not composition). Junk lands J to J+50,
 * with J set by what the junk IS. The derived rule: the divider has to clear the junk
 * entirely, because the junk outnumbers the aluminium nine to one, so
 *
 *   recovery at a clean bale = (50 - overlap) / 50
 *
 * and each centimetre of overlap costs exactly 2 points of recovery, because the
 * aluminium's own spread is 50 cm wide.
 *
 * The limit is copper. Copper conducts better than aluminium and is denser, so it is
 * thrown the same distance: overlap 50 cm, the divider does nothing, and the purity is
 * 10% at EVERY setting -- which is the stream's own composition. The machine has
 * achieved exactly nothing.
 *
 * That also corrects L2P35's second pass. 0.02 x 0.02 assumes the mistake is a coin
 * flip. A piece that lands past the divider lands there every time, so a second pass of
 * the same machine carries it over with probability 1. A second pass fixes a random
 * error; only a second PROPERTY fixes a systematic one.
 *
 * Frame of reference: every share is of the stream as it arrives at this one machine,
 * and "past the divider" always means further from the belt than the divider.
 *
 * Still standing: both landing ranges are drawn as flat spreads with sharp edges, which
 * is what makes the arithmetic hand-doable; a real one is a bell curve with tails, so a
 * real divider never clears the junk completely and the 95% line arrives earlier than
 * this lesson says. And nothing here prices the second property -- a density step costs
 * money and water, which this lesson asserts is worth it without ever checking.
 */
export function getL3P35Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P35 gave you two dials. **Catch**, the share of the aluminium the sorter picks up, and **carry-over**, the share of the junk it picks up by mistake. Two numbers, two properties of the machine, and you turned them one at a time.\n\nIt also admitted what was wrong with that: a sorter that confuses aluminium with **steel** will not confuse it with **paper**, so carry-over cannot be one number for the whole of the rest of the stream.\n\nThis lesson removes the two dials and leaves **one**.\n\nYour dials are **How Far the Junk Flies** and **Where the Divider Goes**, both in centimetres, and the picture is the end of a sorting belt with the same stream L2P35 used: **1,000 kg, of which 100 kg is aluminium**.\n\nStart here. An **eddy-current separator** spins a magnet **drum** under the end of a belt. A piece that conducts electricity gets pushed forward off the end and flies; a piece that does not just drops.\n\n**What does that machine actually measure?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "How far a piece is thrown — which is not the same thing as whether it is aluminium.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Whether a piece is aluminium. That is what it is for, and the catch and carry-over figures say how well it manages it.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**No machine in a recycling plant senses aluminium.**\n\nThere is no detector for *aluminium*. There are detectors for **how far a piece flies**, **how dense it is**, **what colour it is**, **what wavelengths it reflects** -- and each of those is a number on a line.\n\nThat sounds like a quibble about words. It is the whole lesson, and Big Idea 22 said it first: **every instrument is blind to sameness.** An earthquake sensor sees differences in wave speed, not rock; an ultrasound probe sees differences between one tissue and the next, not tissue. A sorter sees a throw distance, not a metal.\n\nSo the machine does this, and only this:\n\n- measure one property of every piece\n- put a **divider** somewhere along that property's scale\n- send everything past the divider to the bale\n\n**Catch** and **carry-over** are then not two settings. They are two readings taken off the same line at the same place. Which is why they could never be turned independently -- and why one of them going up means the other does too.",
            options: [
                { id: 'cont', label: "So where does the aluminium land?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Right. One property, one divider.**\n\nThe frame of reference first. Every share below is a share of the stream **as it arrives at this one machine**, and **past the divider** always means landing further from the belt than the divider does. Nothing here is a share of the bale.\n\nA **divider** is just a wall, or the edge of a chute: pieces that fly past it fall into the bale, pieces that do not fall into the rejects.\n\nAluminium does not land in one place. Measured off a real belt, aluminium pieces land anywhere from **70 cm to 120 cm** out.\n\nAnd the junk lands somewhere too -- a band **50 cm wide**, exactly like the aluminium's, but starting wherever the junk's own ability to carry a current, and its weight, put it:\n\n| **what the junk is** | **where it lands** |\n| --- | --- |\n| paper, card, plastic film | **0 to 50 cm** -- it barely moves |\n| foil-lined cartons, odd wire | **40 to 90 cm** |\n| **copper** | **70 to 120 cm** -- the same place as the aluminium |\n\nNow read the two words off the picture instead of off a specification sheet.\n\n**recovery** is the share of the **aluminium band** lying past the divider\n**carry-over** is the share of the **junk band** lying past the divider\n\nOne divider, two readings. Push it further out and less of each band gets past it. Pull it in and more of each does. **They are one control, and they move together.**\n\nAnd the thing that decides what is possible at all is not the divider. It is the **overlap**: how much of the junk's band lies inside the aluminium's.",
            options: [
                { id: 'spread', label: "Why does aluminium spread over 50 cm at all? It is all the same metal.", nextNodeId: 'spread' },
                { id: 'work', label: "Put a divider on it and work the shares out.", nextNodeId: 'worked' }
            ]
        },

        spread: {
            id: 'spread',
            speaker: 'AI',
            content: "**Because the throw is not set by what the piece is made of.**\n\nThe magnet drum induces a current in the piece, the current makes the piece its own magnet, and the two magnets push apart. How far the piece then flies depends on three things, and only one of them is composition:\n\n| | |\n| --- | --- |\n| **how well it conducts** | the same for every piece of aluminium |\n| **how heavy it is for its size** | the same for every piece of aluminium |\n| **its size and its shape** | different for every single piece |\n\nA flat sheet has a lot of area for the current to flow round in and little mass, so it goes furthest. A thick crumpled lump has the same conductivity and almost no loop to drive a current round, so it barely moves.\n\nSo the 70 to 120 cm is a spread of **shapes**, not of metals -- which is why crushing a can changes where it lands, and why a plant that bales its cans before sorting them has made its own job harder.\n\nThat is also the reason the junk's band is 50 cm wide as well. Junk comes in shapes too.",
            options: [
                { id: 'back', label: "Back to the divider.", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Foil-lined cartons: the junk lands 40 to 90 cm, the aluminium lands 70 to 120.**\n\nThe bands share the stretch from **70 to 90 cm**, so the overlap is **20 cm**.\n\nPut the divider at **90 cm**, right at the top of the junk's band.\n\n| | **working** | |\n| --- | --- | --- |\n| aluminium past 90 | (120 - 90) / 50 | **60%** |\n| junk past 90 | (90 - 90) / 50 | **0%** |\n| so the bale holds | 60 kg aluminium, 0 kg junk | **100% pure** |\n\nA clean bale -- 60 kg **kept** and clean enough to **sell** -- and **40 kg of aluminium thrown away** to get it. That is L2P35's trade -- purity bought with recovery -- with the reason underneath it.\n\nNow pull the divider in by **10 cm**, to 80, and watch what a single step does:\n\n| | **working** | |\n| --- | --- | --- |\n| aluminium past 80 | (120 - 80) / 50 | **80%**, so 80 kg |\n| junk past 80 | (90 - 80) / 50 | **20%**, so **180 kg** |\n| the bale | 80 / (80 + 180) | **31%** |\n\nTen more kilograms of aluminium, and the bale falls from 100% to 31%, which is **rejected**. **The junk outnumbers the aluminium nine to one**, so one fifth of the junk is twice the whole of the aluminium.\n\nThat gives the rule, and it needs no algebra past subtraction:\n\n**the divider has to clear the junk's band entirely**\n\nAnd whatever the divider clears, it also clears of aluminium. So what you can keep is the part of the aluminium's band the junk never reached:\n\n**recovery at a clean bale = (50 - overlap) / 50**\n\nThe aluminium's band is 50 cm wide, so **every centimetre of overlap costs exactly 2 points of recovery.** 20 cm of overlap, 40 points gone, 60% left -- which is the number the table just worked out the long way.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A plant cleans up its collections and the junk now lands 20 to 70 cm.**\n\nThe aluminium still lands 70 to 120.\n\n**What is the best clean bale that machine can make, and what does it cost?**",
            options: [
                { id: 'right', label: "100% of the aluminium, at 100% purity. The overlap is zero, so a divider at 70 cm clears all the junk and loses none of the metal.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'half', label: "About half of it. The junk's band reaches 70 cm, so the divider has to sit at the middle of the aluminium's band.", nextNodeId: 'math_wrong' },
                { id: 'none', label: "It cannot make a clean bale — the two bands touch at 70 cm, so there is no gap to put a divider in.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The overlap is zero, so there is nothing to trade.**\n\n(50 - 0) / 50 = **1**. A divider anywhere from 70 cm outwards takes every piece of aluminium and no junk at all. **100% recovery at 100% purity**, which L2P35 said was impossible -- and it is impossible on L2P35's two dials, because those two dials cannot both be perfect.\n\nThe second wrong answer is the more interesting one. *The bands touch at 70, so there is no gap* treats a shared edge as an overlap. It is not. The junk's band ends where the aluminium's begins, and a divider sitting exactly on that point has all the junk on one side and all the metal on the other.\n\nWhat that case really shows is where the trade comes from. **Sorting is not difficult because sorting is difficult.** It is difficult when, and only when, the two bands lie on top of each other -- and the width of that overlap, in centimetres, is the entire problem.\n\nSo the machine was never the thing to improve. **The stream was.** Taking the foil-lined cartons out upstream moved the junk's band from 40-90 to 20-70, and that single change turned a 60% best into a 100% best without touching the separator at all.",
            options: [
                { id: 'retry', label: "Zero overlap means nothing has to be traded.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is the end of the belt seen from the side. The **aluminium band** and the **junk band** are drawn along the floor at the distances they land, the **divider** is the upright wall you move, and everything past it is the bale.\n\nThings worth doing:\n\n- Start with the junk at **40 cm** and the divider at **90 cm**. The bands overlap by 20 cm and the divider sits on the junk's far edge: **60 kg of aluminium, no junk, a clean bale.** Note what the gauge says about the 40 kg left behind\n- Now walk the divider in from 90 to **70 cm**, one step at a time, and watch the purity: **100, 44, 31, 25, 22**. It does not slide down -- it falls off a cliff on the **first 5 cm step**, because that first slice of junk is bigger than all the aluminium you gained\n- Put the divider back at 90 and pull the junk band down to **20 cm**. The overlap closes, and now a divider at **70** takes everything: **100% recovery at 100% purity.** Nothing about the machine changed -- which is the finding: **the stream was the thing to improve, not the machine**\n- Push the junk band the other way, to **70 cm**, which is copper. The two bands now lie exactly on top of one another, and the divider does **nothing at all** -- move it anywhere you like and the bale stays at **10%**, which is the share of aluminium the stream had before it ever reached the machine\n- Watch the two readings while you move the divider. They are never independent: every centimetre that raises the purity lowers the recovery, at every junk setting. **There is one control on this machine, not two**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**L2P35's cure was a second pass.**\n\nRun the bale through the same machine again, it said. The aluminium gets caught twice, 0.90 x 0.90 = 81%, while the junk has to get through twice, 0.02 x 0.02 = 0.04% -- so the junk falls five hundred times faster than the metal and the bale comes out at **99.6%**.\n\nThat arithmetic is correct. Now put it against the copper setting, where the two bands lie on top of each other.\n\n**What does a second pass do to the copper?**",
            options: [
                { id: 'same', label: "Nothing at all. A piece of copper lands past the divider because of what it is, so it lands past the divider on the second pass too — and on the hundredth.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'mult', label: "The same as it does to anything else: the copper gets through twice, so its share falls by the square, exactly as the 2% did.", nextNodeId: 'checkpoint_wrong' },
                { id: 'slow', label: "It helps, but more slowly, because copper is harder to separate than paper is.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Squaring a share assumes the mistake is a coin flip.**\n\nThat is the hidden condition in 0.02 x 0.02, and L2P35 never stated it. Multiplying two passes together only works if each pass is an **independent** try -- if whether a given piece gets through this time tells you nothing about whether it will get through next time. It is the same condition as `1 - (1-p)^n`, and the same one that has to be declared every time it is used.\n\nFor a piece of card that flew a bit further than usual because it caught the air, that is roughly fair. It is a fluke, and a fluke is unlikely twice.\n\nFor **copper** it is completely false. A piece of copper lands at 95 cm because copper conducts well and is dense, and it will land at 95 cm every single time you put it through. The chance it gets past a divider at 90 cm is not 2%. It is **100%**, on every pass, for ever.\n\n| | **a fluke** | **copper** |\n| --- | --- | --- |\n| why it got through | it happened to fly far | it always flies that far |\n| chance next pass | 2% again | **100%** |\n| two passes | 0.04% | **100%** |\n| ten passes | nothing left | **100%** |\n\nSo the bale after ten passes through this machine still holds every gram of copper it started with -- and rather less aluminium each time, because 0.90 to the tenth is 35%.\n\n**A second pass cures a random error. It cannot touch a systematic one**, because the second pass makes exactly the same mistake as the first, for exactly the same reason.",
            options: [
                { id: 'retry', label: "The same machine makes the same mistake twice.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Exactly -- and that is the condition L2P35 never stated.**\n\n0.02 x 0.02 is `1 - (1-p)^n` wearing a different hat, and it holds **only while each pass is an independent try**. A scrap of card that flew too far did so by luck, and luck does not repeat. A piece of copper flies that far because of what copper is, so it is not a 2% chance at all -- it is a **certainty, on every pass**.\n\n| | **a fluke** | **copper** |\n| --- | --- | --- |\n| two passes | 0.04% gets through | **100%** gets through |\n| ten passes | nothing | **100%** |\n| and the aluminium | 81% left | 35% left |\n\nSo ten passes leave the copper untouched and two thirds of the aluminium in the rejects. **The same machine makes the same mistake twice**, and running it again is not a cure, it is a cost.\n\nThe short way to say it is that there are two kinds of mistake and only one of them repeats. A **random** error -- a scrap that happened to fly far -- is unlikely to happen twice. A **systematic** one happens every time, because it follows from what the thing is. **A second pass cures a random error and cannot touch a systematic one.**\n\nWhat cures it is a **second property**. Copper matches aluminium on the one thing this machine measures, and misses it badly on another:\n\n| | **thrown** | **density** |\n| --- | --- | --- |\n| aluminium | 70-120 cm | **2.7 g/cm3** |\n| copper | 70-120 cm | **8.96 g/cm3** |\n\nThree and a third times as dense, with no overlap whatever. A **sink-and-float** step -- drop everything into a liquid of exactly the right density, and the lighter metal floats while the heavier one sinks, which is L2C6's float tank built for precisely this -- separates them completely, and it does so in one pass because the overlap on *that* property is zero.\n\nWhich is the general rule, and it is a rule about machines rather than about metals. **One property can only separate what differs in that property.** Where two things overlap on it, no amount of adjusting, repeating or improving will help. You have to go and measure something else.",
            options: [
                { id: 'disc', label: "The second pass was the wrong cure!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that L2P35's two dials were one dial, and that its cure only worked on half the problem.**\n\n- No machine in a plant senses **aluminium**. It senses a **property** -- here how far an eddy-current separator throws a piece -- and puts a **divider** somewhere along it\n- So **recovery** and **carry-over** are two readings taken off the same line at the same place. Move the divider and both move, in opposite directions. **One control, not two**\n- What decides what is possible is the **overlap** between the two bands, because the divider has to clear the junk entirely -- the junk outnumbers the aluminium nine to one\n- **recovery at a clean bale = (50 - overlap) / 50**, so each centimetre of overlap costs exactly **2 points** of recovery, the aluminium's band being 50 cm wide\n- **Purity does not slide, it falls off a cliff.** One 5 cm step inside the overlap takes a bale from 100% to **44%**, and 10 cm takes it to **31%**, because the first slice of junk let in outweighs all the aluminium gained\n- **Zero overlap costs nothing at all** -- 100% recovery at 100% purity -- so **the stream was the thing to improve, not the machine**\n- **Copper is the limit.** It is thrown the same distance as aluminium, so the divider does nothing and the bale stays at **10%**, the share the stream had before the machine existed\n- L2P35's second pass assumed the mistake was a **coin flip**. `0.02 x 0.02` is `1 - (1-p)^n` again and holds only while each pass is an **independent** try -- copper gets through with probability **1**, every pass, so ten passes leave all the copper and **35%** of the aluminium\n- **A second pass cures a random error and cannot touch a systematic one.** What cures copper is a **second property**: 2.7 against **8.96 g/cm3**, no overlap at all, and L2C6's float tank separates them in one pass\n- **Still standing:** both bands are drawn with sharp edges, which is what keeps the arithmetic to subtraction. A real one is a bell curve with tails, so a real divider never clears the junk completely and the 95% line arrives **earlier** than this lesson says. And nothing here prices the second property -- a density step costs money, water and a building, and this lesson assumed it was worth it without once checking.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 35, Level 3 physics", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 -- What the Sorter Cannot See**\n\n**The takeaway.** A sorting machine does not detect aluminium; it measures one property and puts a **divider** along it, so L2P35's catch and carry-over are two readings of the same divider and can never be set independently. What can be achieved is fixed not by the machine but by the **overlap** between the two bands -- each centimetre of overlap costs exactly 2 points of recovery, and a zero overlap costs nothing at all. **Copper** is the limit: it is thrown exactly as far as aluminium, so the divider does nothing and the bale stays at the 10% the stream already was. And L2P35's second pass only ever worked on flukes -- a systematic error repeats perfectly, so the cure is not another pass but another **property**.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| the controls | catch and carry-over, two dials | **one divider**, read twice | they move together, always |\n| what is measured | aluminium | **how far a piece is thrown** | shape decides it, not metal |\n| what sets the limit | the sensor's quality | the **overlap** of the two bands | clean the stream, not the machine |\n| the price of purity | a trade | **(50 - overlap) / 50** | 2 points of recovery per centimetre |\n| a second pass | 0.02 x 0.02 = 0.04% | only if each pass is **independent** | copper gets through every time |\n| the cure for copper | more passes | a **second property**, density | 2.7 against 8.96 g/cm3 |\n\n**What it changes about a recycling plant.** The question to ask of a sorter is not *how good is it* but *what does it measure, and what else shares that property*. Everything sharing the property arrives in the bale whatever you do, and the only honest answers are to take it out before the belt or to measure something else afterwards.\n\n**The one line to remember:** a sorter is blind to everything except the one property it measures -- so an impurity that matches the target on that property is not a mistake the machine makes, it is a thing the machine cannot see.\n\n**Next in Level 3:** C35, and the impurity that is already past every sorter in the plant."
        }
    };
}
