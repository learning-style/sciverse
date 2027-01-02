import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 37, physics.
 *
 * L2P37 counted only what goes UP and said so: 'the water has to come back down through
 * the same pipe and turn a turbine, and none of that is free -- nothing in this lesson
 * says how much less.' This is how much less, and the mechanism has two halves.
 *
 * HALF ONE, and it is the general fact about storage. A store is a round trip, so every
 * stage happens TWICE -- motor going up, generator coming down -- and an efficiency that
 * appears twice is SQUARED. Two machines at 95% give 0.95 x 0.95 = 90.25%, so a perfect
 * pipe in a perfect mountain still loses a tenth. Nothing can be done about that except
 * to build better machines, and 95% is already very good ones.
 *
 * HALF TWO is the pipe, and the trap is that friction is not a loss of 25 m -- it is a
 * loss of 50. Going up you must lift the water the full head AND push it against the
 * pipe, so you pay h + hf. Coming down the pipe takes its cut before the turbine, so you
 * collect h - hf. One pipe, charged on both journeys:
 *
 *   round trip = (h - hf) / (h + hf) x motor x generator
 *
 * At Dinorwig's 500 m with 25 m of friction at full flow that is 475/525 x 0.9025 =
 * 81.7%, which is what real stores achieve.
 *
 * THE LIMIT is a trade nobody can escape, and the exponent is why. Friction head goes as
 * the SQUARE of the flow while power goes only as the flow -- so halving the output cuts
 * the friction to a quarter, and the round trip climbs from 81.7% to 88.0%. A pumped
 * store cannot deliver its full megawatts and its best efficiency at the same time, which
 * is L2P37's two numbers discovering they were never independent.
 *
 * And the head itself is not constant: the upper lake falls about 33 m as it empties, so
 * the last water out is worth 6.6% less than the first.
 *
 * Frame of reference: every head is measured from the LOWER lake's surface to the UPPER
 * one's, and every efficiency is energy out of the grid divided by energy into it.
 *
 * Still standing: the 25 m of friction is quoted for one flow in one pipe and treated
 * here as a property of the store, when it really depends on the pipe's roughness and
 * on how turbulent the flow is -- so the square law is the shape rather than the whole
 * truth. And evaporation from an open upper lake is ignored entirely.
 */
export function getL3P37Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P37 counted the journey **up** and said so plainly. The water has to come back down, and that half has not been counted at all.\n\nYou already own a store that does the same thing. Charge a phone overnight, use it through the next day, and energy has gone in and come back out -- but **not the same amount**, which is why the charger gets warm going in and the phone gets warm coming out. A store is not a container. It is a **round trip**, and a round trip is charged in both directions.\n\nA pumped store is the same circle drawn large enough to see: water up a pipe, water back down the same pipe. Real ones return about **80%** of the electricity they are given.\n\nYour dials are **How Hard the Store Is Working** and **The Drop Between the Lakes**, and the picture is the pipe with water in it.\n\nSuppose the pipe were frictionless -- perfectly smooth, with nothing at all lost to rubbing.\n\n**Would it then return 100%?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "No. The electricity has to be turned into moving water and back again, and each of those machines has its own loss — so there are two of them to pay.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Yes. With no friction there is nothing to lose — the water goes up and comes back down, and gravity returns exactly what it was given.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Gravity does return exactly what it was given. The machines on either side of gravity do not.**\n\nFollow one kilowatt-hour -- the unit an electricity bill is written in -- through the store, and count the conversions:\n\n| | |\n| --- | --- |\n| electricity | into a **motor** |\n| motor | into **moving water** |\n| water goes up, waits, comes down | gravity, which is perfect |\n| moving water | into a **turbine** |\n| turbine | into **electricity** |\n\nTwo machines, one on the way in and one on the way out. A large electrical machine is about **95%** efficient, which is genuinely excellent engineering. But you meet it twice:\n\n0.95 x 0.95 = **0.9025**\n\n**A perfect pipe in a perfect mountain returns 90%, not 100.**\n\nAnd that is the general fact about storage, not a fact about water. **A store is a round trip, so every stage in it happens twice, and an efficiency that appears twice is squared.** A process that merely *uses* energy pays each loss once. A process that *stores* it pays each loss going in and again coming out.\n\nSo before a single drop of friction, the ceiling is 90%. The question is what takes it down to 80.",
            options: [
                { id: 'cont', label: "The pipe, presumably", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Two things, and the first one costs you a tenth before any water moves.**\n\nElectricity has to be turned into moving water on the way in and back into electricity on the way out, so there are **two machines** rather than one. A large electrical machine is about **95%** efficient, which is excellent engineering -- but you meet it twice:\n\n0.95 x 0.95 = **0.9025**\n\nThat is the general fact about storage rather than a fact about water. **A store is a round trip, so every stage in it happens twice, and an efficiency that appears twice is squared.** A process that merely *uses* energy pays each loss once; a process that *stores* it pays going in and again coming out. So **a perfect pipe in a perfect mountain returns 90%, not 100.**\n\nThe second thing is the pipe -- and the pipe costs twice what it looks like it costs.\n\nWater being pushed along a pipe loses pressure to it. Engineers measure that loss in the same units as the head itself, as a number of **metres of water**, exactly as L3P27 measured a swallow and L2P31 measured a water tower. At **Dinorwig** -- the real pumped store L2P37 sized, built inside a slate mountain in north Wales -- the pipe eats about **25 metres** at full flow.\n\nNow be careful about which way it points, because this is where the factor of two hides.\n\n**Going up**, the pump must lift the water the full 500 m **and** push it against the pipe. It pays **525 metres**.\n\n**Coming down**, the pipe takes its 25 m before the turbine sees any of it. The turbine collects **475 metres**.\n\n| | **head paid or collected** |\n| --- | --- |\n| pumping up | 500 + 25 = **525 m** |\n| generating down | 500 - 25 = **475 m** |\n\n**One pipe, charged on both journeys.** The 25 m of friction has cost 50 m of the 500, and the water-to-water efficiency alone is\n\n475 / 525 = **0.905**\n\nPut the two machines back in and the whole round trip is\n\n**round trip = (drop - friction) / (drop + friction) x motor x generator**\n\n0.905 x 0.9025 = **81.7%**, which is what real stores actually achieve.",
            options: [
                { id: 'cont', label: "So can you just run it more gently?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**You can, and it works beautifully -- which is the problem.**\n\nFriction in a pipe does not grow in step with the flow. It grows with the **square** of it: push twice as much water through and you lose four times as much to the walls. Power, meanwhile, grows only in step with the flow.\n\nThat difference in exponent is the whole trade:\n\n| **running at** | **flow** | **friction** | **round trip** |\n| --- | --- | --- | --- |\n| full power | 100% | **25.0 m** | **81.7%** |\n| half power | 50% | **6.25 m** | **88.0%** |\n| quarter power | 25% | **1.56 m** | **89.7%** |\n\nHalve the output and you recover six points of efficiency. Quarter it and you are within half a point of the 90.25% ceiling the machines impose.\n\nSo L2P37 gave the store two numbers -- **9.1 GWh** of energy and **1,728 MW** of power -- and treated them as separate things you buy separately. **They were never independent.** Every megawatt you take out costs efficiency, and the cost rises faster than the megawatts do.\n\nWhich leaves a real decision rather than a fact, and it is the one made every evening: **a store paid for being fast is run inefficiently on purpose.**",
            options: [
                { id: 'cont', label: "What about the drop itself?", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Two stores have identical pipes, identical pumps and identical turbines.**\n\nBoth lose **25 metres** of head to friction at full flow. Both use machines that are 95% efficient each way.\n\nThe only difference is the landscape. Store A has a **500 metre** drop. Store B has a **100 metre** drop.\n\n**How do their round trips compare at full power?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "They are about the same. The friction is the same 25 m in both, so both lose the same amount and the drop does not enter into the efficiency.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "A returns 81.7% and B only 54.2%, because the same 25 m is a twentieth of A's drop and a quarter of B's — friction is a share, not an amount.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The same 25 metres, and a completely different station.**\n\n| | **store A** | **store B** |\n| --- | --- | --- |\n| drop | 500 m | **100 m** |\n| paid going up | 525 m | **125 m** |\n| collected coming down | 475 m | **75 m** |\n| water-to-water | 475/525 = **90.5%** | 75/125 = **60.0%** |\n| round trip | **81.7%** | **54.2%** |\n\nStore B throws away nearly half of everything it is given. The friction never changed; what changed is **what it is a fraction of**.\n\nThat is L2P37's own finding arriving from the opposite direction. There it was about **size** -- a short hill needs far more water for the same energy. Here it is about **waste** -- a short hill also returns far less of it. **The height is punished twice**, and the second punishment is the one that decides whether the store is worth building at all.\n\nSo *site it for the drop* was not merely good advice about volume. A 100 m store holding the same 9.1 GWh would need five times the water **and** would hand back two thirds of what a 500 m one does. Nobody builds them.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Right -- friction is a share, not an amount.**\n\n| | **store A** | **store B** |\n| --- | --- | --- |\n| drop | 500 m | **100 m** |\n| paid going up | 525 m | **125 m** |\n| collected coming down | 475 m | **75 m** |\n| water-to-water | 475/525 = **90.5%** | 75/125 = **60.0%** |\n| round trip | **81.7%** | **54.2%** |\n\nThat is L2P37's finding arriving from the other direction. There the short hill was punished on **size** -- five times the water for the same energy. Here it is punished on **waste** as well, and the second punishment is the one that decides whether a store is worth building.\n\nSo *site it for the drop* was not only advice about volume. **The height is punished twice**, and nobody builds the 100 m store.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **the two lakes with the pipe running between them**, and at the right the two amounts that differ: a taller bar for the head **paid** going up and a shorter one for the head **collected** coming down. The dark slice on each is the same friction -- the taller bar carries it at the top, and the shorter bar is missing exactly that much from its top.\n\nThings worth doing:\n\n- Start at **100%** power and a **500 m** drop: the two bars read **525** and **475**, and the round trip is **81.7%**. That is Dinorwig, the Welsh store L2P37 sized\n- Pull the power dial down to **50%** and watch the dark slice shrink to a quarter of itself. The round trip climbs to **88.0%**. **Half the output buys six points**\n- Take the power to its lowest, **10%**. The slice is almost gone and the round trip is **90.2%** -- and it stops there, because the two machines are the ceiling and no amount of gentleness gets past them\n- Now hold the power at **100%** and drag the drop dial down to **100 m**. The slice is the same size on the screen, but the bars it is a share of have shrunk -- round trip **54.2%**\n- Find where a store stops being worth building. At **100%** power the round trip passes **75%** at a drop of **275 m**, and below that it falls away fast",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**The upper lake is not a fixed height. It empties as the store runs.**\n\nAt Dinorwig the upper lake's surface falls about **33 metres** between full and empty, out of a 500 metre drop.\n\nIt is tempting to argue that this hardly matters -- 33 out of 500 is under 7%, and the store is already accepting an 18% round-trip loss.\n\n**Is the drawdown a small effect, and why does the answer matter for how the store is run?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "Yes, small. A 6.6% change in head is a 6.6% change in energy, which is within the noise of an 18% loss and can be ignored.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "Small per unit but not ignorable: the last water is worth 6.6% less than the first, so the store's own output falls as it runs and the plan has to be made on the average rather than the full-lake figure.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**The size is right and the conclusion is not, because this loss is not like the others.**\n\nFriction and machine losses are **steady**: the store gives back 81.7% of everything, from the first second to the last. The drawdown is different -- it means the store's output is **falling while it runs**.\n\n| | **head** | **relative output** |\n| --- | --- | --- |\n| lake full | 500 m | **100%** |\n| lake half | 483 m | **96.7%** |\n| lake empty | 467 m | **93.4%** |\n\nSo someone planning the evening who counts on 1,728 MW and expects it for 5.3 hours gets slightly less than promised near the end, exactly when a shortfall is least recoverable -- and that is a problem of planning rather than of waste.\n\nAnd notice what it does to L2P37's arithmetic. That lesson used **500 m** for all 6.7 million tonnes, which quietly assumed the lake never falls. The honest figure uses the **average** head, about 483 m, so the real store is nearer **8.8 GWh** than 9.1.\n\n**A number that is right for the first tonne is not right for the last**, and L2P37's clean multiplication was hiding a quantity that changes while you use it. Every store has this: a battery's voltage sags as it empties too.",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the reason it cannot be ignored is that it is a different *kind* of loss.**\n\nFriction and machine losses are **steady** -- the store returns 81.7% of everything from the first second to the last. The drawdown means the output is **falling while the store runs**.\n\n| | **head** | **relative output** |\n| --- | --- | --- |\n| lake full | 500 m | **100%** |\n| lake half | 483 m | **96.7%** |\n| lake empty | 467 m | **93.4%** |\n\nSomeone planning the evening who counts on 1,728 MW for 5.3 hours gets slightly less near the end, exactly when a shortfall is least recoverable. That is a problem of planning rather than of waste.\n\nAnd it corrects L2P37 gently. That lesson used **500 m** for all 6.7 million tonnes, which assumed the lake never falls; on the **average** head of about 483 m the real store is nearer **8.8 GWh** than 9.1. **A number that is right for the first tonne is not right for the last** -- and a battery's voltage sagging as it empties is the same thing in a different store.",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**Add up where the 18% went and none of it is in the water.**\n\n| | **cost** |\n| --- | --- |\n| motor, going up | 5% |\n| turbine and generator, coming down | 5% |\n| the pipe, going up | 25 m of head |\n| the pipe, coming down | **another 25 m** |\n| the water itself | **nothing at all** |\n\nGravity is perfect. The lake is perfect. Every joule that went missing was lost in **the equipment between the electricity and the water**, and the pipe was charged twice because the water made two journeys through it.\n\nSo the honest description of a pumped store is not *a lake that holds energy*. It is **a pipe and two machines, with a lake attached**, and the lake is the only part that does not lose anything.\n\n**What you found**\n\n- **A store is a round trip, so every stage happens twice and every efficiency is squared.** Two machines at 95% give **0.95² = 90.25%**, so a frictionless pipe in a perfect mountain still returns only 90%\n- The pipe is **charged on both journeys**: you pay **drop + friction** going up and collect **drop - friction** coming down, so 25 m of friction costs 50 m of a 500 m head\n- **round trip = (drop - friction) / (drop + friction) x motor x generator** = 475/525 x 0.9025 = **81.7%**, which is what real stores achieve\n- Friction goes as the **square** of the flow while power goes only as the flow, so **half the output buys six points** -- 81.7% to **88.0%** -- and a quarter of it reaches **89.7%**\n- So L2P37's two numbers, **9.1 GWh** and **1,728 MW**, were never independent. **A store paid to be fast is run inefficiently on purpose**\n- The same 25 m of friction is a twentieth of a 500 m drop and a quarter of a 100 m one: **81.7% against 54.2%**. L2P37 said site it for the drop because of the **volume**; the drop is punished a second time on **waste**\n- The lake **falls 33 m** as it empties, so the last water is worth **6.6%** less than the first and L2P37's 9.1 GWh is really nearer **8.8** on the average head. **A number right for the first tonne is not right for the last**\n- **Still standing:** the 25 m is quoted for one flow in one pipe and treated here as a property of the store, when it depends on the pipe's roughness and on how turbulent the flow is -- so the square law is the shape and not the whole truth. And evaporation from an open lake on a mountain is ignored entirely",
            options: [
                { id: 'done', label: "Complete Level 3 Physics", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- The Pipe Between Two Lakes**\n\n**The takeaway.** A store is a **round trip**, so every stage in it happens twice and every efficiency is **squared** -- two machines at 95% give 90.25%, which is the ceiling before a drop of friction. Then the pipe is charged on **both** journeys: you pay **drop + friction** going up and collect **drop - friction** coming down, so Dinorwig's 25 m of friction costs 50 m of its 500 m head and the round trip is 475/525 x 0.9025 = **81.7%**. Because friction grows as the **square** of the flow while power grows only as the flow, **halving the output buys six points of efficiency** -- which means L2P37's 9.1 GWh and 1,728 MW were never independent numbers. And the same 25 m that is a twentieth of a 500 m drop is a quarter of a 100 m one, taking that station to **54.2%**: the height is punished twice, once on volume and once on waste.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| the journey | counted going up | **a round trip** | every loss is paid twice |\n| a perfect station | not asked | **0.95² = 90.25%** | the ceiling is the machines |\n| the pipe | not counted | **charged both ways** | 25 m costs 50 |\n| the real figure | 9.1 GWh stored | **81.7% returned** | 7.4 GWh out |\n| energy and power | two numbers | **not independent** | fast is run with more loss |\n| a short drop | needs more water | **and returns less** | punished twice |\n| the head | a constant 500 m | **falls 33 m** | nearer 8.8 GWh |\n\n**The one line to remember:** nothing in a pumped store is lost by the water or by gravity -- every missing joule is lost in the pipe and the two machines, which is to say **in the parts of the store that are not the store.**"
        }
    };
}
