import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 31, chemistry.
 *
 * L2C31 counted the oxygen a city's waste would demand and admitted two things: that it
 * assumed the oxygen was simply there to be used, and that it had treated the whole bill
 * as falling due in the river. L3P31 then worked out that the journey underground takes
 * about 2.8 hours. This lesson puts those together and finds the bill falls due in the
 * dark, long before the river.
 *
 * Fresh sewage carries about 2 mg/L of dissolved oxygen and the bacteria in the pipe use
 * roughly 6 mg/L per hour, so the oxygen lasts TWENTY MINUTES. The bacteria do not stop.
 * They change what they breathe with.
 *
 * The ladder, in strict order of energy released per electron: oxygen, then nitrate,
 * then sulfate, then carbon dioxide. Bacteria take the best available first because it
 * pays most -- which is L3C3's rule, energy as bonds broken minus bonds made, applied to
 * who accepts the electrons.
 *
 * And the finding that makes this lesson worth writing: IN SEWAGE THE SECOND RUNG IS
 * EMPTY. Raw sewage nitrogen is ammonium, not nitrate, because nothing has nitrified it
 * yet. So the sewer falls off rung one after twenty minutes and lands on rung three --
 * sulfate -- whose product is hydrogen sulfide. That gasses off into the air space above
 * the part-full pipe (L3P31's open channel), and bacteria on the wet crown oxidise it to
 * sulfuric acid, which dissolves concrete at 2.5 to 10 mm a year. Crown corrosion.
 *
 * The lock with L3P31 is exact: the SHORTEST standard gravity run, 1.5 km at 0.6 m/s, is
 * 42 minutes -- already twice the oxygen supply. Every gravity sewer is past the first
 * rung by design.
 *
 * The decision: you cannot stop bacteria eating, but you can choose what they eat WITH.
 * Dosing nitrate restocks rung two and holds them off sulfate, and water companies
 * really do it. 15 mg/L of nitrate nitrogen buys 7.5 hours.
 *
 * Frame of reference stated: the oxygen figure is what is dissolved in the sewage
 * entering the pipe, the rate is how fast the bacteria consume it, and 'the rung' means
 * which acceptor they are using at that moment.
 *
 * Still standing: the ladder's ORDER is set by energy, but the switch is not instant and
 * the rungs overlap. The consumption rate is measured and climbs with temperature and
 * with how strong the sewage is. And nothing here says WHERE in the pipe the bacteria
 * are -- which turns out to decide the whole thing, and is L3B31.
 */
export function getL3C31Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2C31 ended by admitting two things: that it had **assumed the oxygen was simply there to be used**, and that it had treated the whole bill as falling due **in the river**.\n\nL3P31 has just made that impossible. Every pipe in a sewer tree runs at about 0.6 metres per second, so six kilometres of city is:\n\n**6,000 m / 0.6 m per second = 2.8 hours**\n\n**Nearly three hours underground, in the dark, with the city's entire biological load.** The bacteria do not wait politely until they reach the river. They start eating immediately, and L2C31 measured exactly how hungry they are.\n\nSo begin with what they have to eat with.\n\n| | |\n| --- | --- |\n| Oxygen dissolved in sewage entering the pipe | about **2 mg per litre** |\n| Rate the bacteria consume it | about **6 mg per litre per hour** |\n\nThat division is not encouraging:\n\n**2 mg per litre / 6 mg per litre per hour = 0.33 hours = 20 minutes**\n\n**The oxygen is gone in twenty minutes**, and the journey is nearly three hours. So for about nine-tenths of the trip there is no oxygen in a sewer at all.\n\nYour dials are **Journey Time**, in hours, and **Nitrate Dosed In**, in milligrams per litre.\n\nBig Idea 19 already established that when water fills the pores in soil, air is shut out and rotting goes **anaerobic** -- without oxygen. It did not ask the next question, and that question is this lesson:\n\n**When the oxygen runs out, what do the bacteria do?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'switch', label: "They keep going on something else — there must be another substance in the water that can take the electrons oxygen was taking, just less profitably.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'stop', label: "They stop, and the waste simply sits there unchanged until the sewage reaches the river and gets some oxygen.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**If they stopped, a sewer would be an odourless pipe and no city would need to think about it again.** Sewers are famously not that, and the reason is that the bacteria carry on.\n\nTo see what they switch to, look at what eating is actually doing. **A bacterium gets energy by moving electrons from its food to something that will accept them.** The food is the organic matter L2C31 counted. The acceptor is usually oxygen -- that is what breathing is.\n\nBut oxygen is not the only substance that will take electrons. It is simply **the one that pays best.** And L3C3 gave the rule for how much a reaction pays: the energy is the difference between **the bonds broken and the bonds made**. Different acceptors make different bonds, so they pay different amounts.\n\nRank them by what they pay and you get a ladder. **Bacteria work down it in strict order** -- not because anything coordinates them, but because a bacterium using the top available rung grows fastest and out-competes one on a lower rung, so **the order is enforced by competition** rather than by agreement:\n\n| **rung** | **acceptor** | **becomes** | **energy** |\n| --- | --- | --- | --- |\n| **1** | **oxygen**, O₂ | water, H₂O | **most** |\n| **2** | **nitrate**, NO₃⁻ | nitrogen gas, N₂ | less |\n| **3** | **sulfate**, SO₄²⁻ | **hydrogen sulfide**, H₂S | less still |\n| **4** | **carbon dioxide**, CO₂ | methane, CH₄ | **least** |\n\nAnd here they are as balanced equations. The food is written **CH₂O**, which is the standard shorthand for organic matter -- one carbon, two hydrogens and one oxygen, which is the ratio found in sugars:\n\n| **rung** | **balanced equation** |\n| --- | --- |\n| **1** | **CH₂O + O₂ → CO₂ + H₂O** |\n| **2** | **5CH₂O + 4NO₃⁻ + 4H⁺ → 5CO₂ + 2N₂ + 7H₂O** |\n| **3** | **SO₄²⁻ + 2CH₂O → H₂S + 2HCO₃⁻** |\n| **4** | **2CH₂O → CO₂ + CH₄** |\n\nCheck rung 4 and notice what is strange about it: **there is no acceptor on the left at all.** With nothing better available the bacteria split the organic matter itself, oxidising half of it to carbon dioxide using the other half as the acceptor. It is the last resort, and it pays least.\n\n**And bacteria work down it in order.** Not because anything coordinates them, but because a bacterium using the top available rung grows fastest and out-competes one using a lower rung. **The ladder is enforced by whoever is winning**, which is why the order is so reliable.\n\nSo nothing stops. The waste gets eaten whatever happens -- **the only question is what it gets eaten with**, and the answer to that decides whether a sewer is a pipe or a problem.",
            options: [
                { id: 'cont', label: "So which rung does a sewer end up on?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Rung three, within half an hour -- because rung two is empty.**\n\nThat is the fact this lesson exists for, and it is not obvious. Here is the frame of reference first: the oxygen figure is what is **dissolved in the sewage as it enters the pipe**, the rate is how fast the bacteria consume it, and **the rung** means which acceptor they are using at that moment.\n\nNow stock the ladder with what is actually in sewage:\n\n| **rung** | **acceptor** | **how much is in raw sewage** | **how long it lasts** |\n| --- | --- | --- | --- |\n| 1 | oxygen, **O₂** | **2 mg/L** | **20 minutes** |\n| 2 | nitrate, **NO₃⁻** | **almost none** | **no time at all** |\n| 3 | sulfate, **SO₄²⁻** | **50 to 2,700 mg/L** | **hours to days** |\n| 4 | carbon dioxide, **CO₂** | unlimited | indefinitely |\n\n**And the rungs are taken in strict order**, because a bacterium using the top available one grows fastest and out-competes anything on a lower rung -- so **the order is enforced by competition** rather than by agreement, which is why it is so reliable.\n\nRead the second row twice, because it is the surprise. **Sewage is full of nitrogen and almost none of it is nitrate.** The nitrogen in waste from bodies arrives as **ammonium**, **NH₄⁺**, and ammonium is at the wrong end. Compare the two:\n\n| | **formula** | **what the nitrogen is doing** |\n| --- | --- | --- |\n| **Ammonium** | **NH₄⁺** | already holding its electrons -- it can **give**, not take |\n| **Nitrate** | **NO₃⁻** | nitrogen bonded to three oxygens -- it can **accept** |\n\nTurning one into the other means stripping the hydrogens off and bonding oxygen on, which is a job for a separate group of bacteria and takes oxygen and days:\n\n**NH₄⁺ + 2O₂ → NO₃⁻ + 2H⁺ + H₂O**\n\nThat reaction is called **nitrification**, and read the left-hand side to see why a sewer cannot do it. **It needs oxygen** -- and the oxygen ran out twenty minutes in. So a sewer cannot stock its own second rung, and the nitrogen it is carrying in abundance is useless to it.\n\n**So the ladder's second rung is missing, and the sewer falls past it.** Twenty minutes of oxygen, then straight onto sulfate.\n\nAnd sulfate is the rung with a product that matters. When sulfate accepts the electrons it becomes **hydrogen sulfide**, written **H₂S** -- the rotten-egg gas. There is sulfate in all water: about **50 mg/L** inland, and seawater carries **2,700**, so any coastal city with salt water leaking into its sewers has an effectively bottomless supply.\n\nNow put that against L3P31's arithmetic, which is where the two lessons lock together. **The shortest standard gravity run** -- a 200 mm pipe reaching its 6 metre depth limit at 1.2 km -- takes:\n\n**1,200 m / 0.6 m per second = 33 minutes**\n\n**Half as long again as the oxygen lasts.** The shortest run a sewer design code permits is already, by its own geometry, well past the first rung. **Every gravity sewer in the world is making hydrogen sulfide**, and it is not a fault in any of them.",
            options: [
                { id: 'work', label: "What does the gas actually do?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**It eats the pipe, and it does so by a route that needs L3P31's open channel to work.**\n\nHydrogen sulfide is a gas with very little patience for staying dissolved, and a sewer runs **part-full** -- there is always an air space above the water. So the gas comes out of the sewage and fills the top of the pipe.\n\nThat air space is damp, and its walls are wet. And on those wet walls lives a different set of bacteria, which make their living by doing the opposite job: they take the hydrogen sulfide and, using oxygen from the air in the pipe, **oxidise it to sulfuric acid**.\n\nSo the sequence runs:\n\n| **step** | **where** | **what happens** | **equation** |\n| --- | --- | --- | --- |\n| 1 | in the sewage | oxygen gone in **20 minutes** | CH₂O + O₂ → CO₂ + H₂O |\n| 2 | in the sewage | sulfate accepts the electrons | **SO₄²⁻ + 2CH₂O → H₂S + 2HCO₃⁻** |\n| 3 | in the air space | the gas leaves the water | H₂S (dissolved) → H₂S (gas) |\n| 4 | on the wet **crown** | bacteria oxidise it | **H₂S + 2O₂ → H₂SO₄** |\n| 5 | in the concrete | the acid dissolves it | **H₂SO₄ + CaCO₃ → CaSO₄ + H₂O + CO₂** |\n\nStep 4 is worth a second look, because it needs **oxygen** -- and there is plenty of it, in the air space above the water. **The pipe is destroyed using the very oxygen the sewage could not reach.** Step 5 is an ordinary acid-and-carbonate reaction: concrete is held together by calcium compounds, the acid converts them to calcium sulfate, which is soft and washes away, and the carbon dioxide fizzes off.\n\nConcrete is made with calcium compounds that are **alkaline**, so acid attacks them directly. The measured rate of loss is **2.5 to 10 millimetres a year**, and the attack is worst at the **crown** -- the very top of the pipe, where the gas collects and the wall stays permanently wet.\n\nA sewer pipe might have **50 millimetres** of concrete covering its steel reinforcement:\n\n**50 mm / 5 mm per year = 10 years**\n\n**A decade, and then the reinforcement is exposed and the pipe starts to fail from the top down.** Not the bottom, where the sewage is -- the top, where there is nothing but air.\n\nAnd this is the part that makes it genuinely hard to catch. **The sewage is not corrosive. The pipe is being destroyed by its own air space**, several centimetres above anything you would think to sample.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "Two cities have identical sewers, identical sewage and identical journey times. One is inland; one is on the coast, where salt water seeps into the network.\n\nInland sulfate is about **50 mg/L**. Seawater carries about **2,700**.\n\nWhich city's sewers corrode faster, and roughly how much does the extra sulfate change how long the oxygen lasts?",
            options: [
                { id: 'right', label: "The coastal one — but the extra sulfate changes the oxygen not at all, because sulfate is rung three and the oxygen on rung one runs out in twenty minutes either way.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'oxygen', label: "The coastal one, because the extra sulfate uses up the oxygen much faster and so brings the anaerobic stretch forward.", nextNodeId: 'math_wrong' },
                { id: 'same', label: "Neither — sulfate is not consumed in the reaction, so the amount present does not affect the rate.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The coastal city corrodes far faster, and its oxygen lasts exactly as long as anyone else's.** Those two facts sit on different rungs and it is worth keeping them apart.\n\n**Sulfate does not touch the oxygen.** The oxygen runs out in twenty minutes because of how much oxygen there is and how fast it is used -- 2 mg/L divided by 6 mg/L per hour. Nothing on rung three appears in that division. **Rungs are used in order, so what is stocked on rung three cannot affect how long rung one lasts.**\n\nWhat the extra sulfate changes is **how long rung three can go on for**, and that is what corrodes the pipe:\n\n| **sulfate** | **worth, as oxygen would be** | **hours of rung three** |\n| --- | --- | --- |\n| 50 mg/L, inland | 33 mg/L | **5.6 hours** |\n| 250 mg/L, hard water | 167 mg/L | **28 hours** |\n| **2,700 mg/L, seawater** | **1,800 mg/L** | **300 hours** |\n\nAn inland sewer can, in principle, exhaust its sulfate on a long enough journey and drop to rung four, making methane instead. **A coastal one never will.** It has twelve days of sulfate and a three-hour journey, so it produces hydrogen sulfide steadily for the whole trip, every trip, forever.\n\nThis is why **salt water in a sewer network is treated as an emergency** rather than a nuisance, and why coastal cities replace sewers on a much shorter cycle than inland ones. The leak does not have to be large; it only has to be constant.\n\nAnd *sulfate is not consumed* is simply wrong, which is worth being clear about. **It is consumed -- that is the entire point.** The sulfate takes the electrons and in doing so becomes hydrogen sulfide. It is not a catalyst sitting there helping; it is the thing being spent, and what it turns into is what destroys the pipe.",
            options: [
                { id: 'retry', label: "Rungs run in order — sulfate cannot shorten the oxygen.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture lays the journey out along a **time bar**, **shaded** by which rung the bacteria are on at each moment, with a marker where the journey ends.\n\nThings worth doing:\n\n- Start with **no nitrate dosed** and a journey of **0.5 hours**. The marker is already on rung three. Rung one lasted **20 minutes** and rung two was never there\n- Push **Journey Time** out to **3 hours** and watch how little changes. **The marker has been on sulfate the whole way** -- almost the entire journey happens on one rung\n- Which is the thing the ladder shows and a formula would not. **The interesting part of a sewer's chemistry is over in the first half hour**, and everything after it is the same reaction, running\n- Now add nitrate. Bring **Nitrate Dosed In** up to **5 mg/L** and rung two appears, stocked, holding the marker for **2.7 hours** instead of twenty minutes\n- Take it to **15 mg/L** and rung two carries **7.5 hours** -- longer than any journey the other dial can set. **The marker never reaches sulfate at all**, and no hydrogen sulfide is made\n- Find the **lowest dose whose rung two outlasts the journey**. For a 3 hour trip it is **6 mg/L**, which ends rung two at 3.19 hours -- and that is exactly what a water company is trying to buy\n- Then set the nitrate back to zero and read the two rungs' stocks against each other. **Oxygen: twenty minutes. Sulfate: hours.** The ladder is not evenly spaced, and that is why the sewer has only one real state",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A water company is losing a long coastal trunk sewer to crown corrosion. Three repairs are proposed:\n\n**A.** Blow air into the sewer to put the oxygen back.\n**B.** Dose **nitrate** into the sewage at the head of the run.\n**C.** Line the pipe with a plastic sleeve that acid cannot attack.\n\nAll three are used in practice. **Which one treats the cause, and what is the catch with each?**",
            options: [
                { id: 'b', label: "B treats the cause by restocking rung two so the bacteria never reach sulfate; A fights the 6 mg/L per hour demand and is hard to sustain; C protects the pipe but leaves the gas being made.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'a', label: "A treats the cause, because the whole problem began when the oxygen ran out, so putting the oxygen back undoes it directly.", nextNodeId: 'checkpoint_wrong' },
                { id: 'c', label: "C treats the cause, because the damage is acid attacking concrete and a sleeve removes the concrete from the reaction.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**All three work and only one of them is cheap, which is the real lesson of the ladder.**\n\n| | **what it does** | **the catch** |\n| --- | --- | --- |\n| **A. Blow air in** | restocks **rung one** | you are fighting **6 mg/L per hour**, over kilometres of pipe, forever |\n| **B. Dose nitrate** | restocks **rung two** | a running chemical cost, and the nitrate has to be paid for |\n| **C. Line the pipe** | removes the **concrete** | the gas is still made -- it is **toxic**, and it still attacks everything downstream |\n\n**A is the instinct and it is the expensive one.** Oxygen dissolves in water very poorly, so there is nowhere to store it: 2 mg/L is already near the limit, and the demand is 6 mg/L every hour. You would have to keep re-dissolving it along the entire length. Nitrate, by contrast, is **soluble in any quantity you like**, so one dose at the start lasts the whole journey -- which is exactly what rung two being restockable means.\n\n**C protects the pipe and not the people.** Hydrogen sulfide is genuinely dangerous: it is the reason sewer workers carry gas monitors and never enter a chamber alone. A lined pipe still fills with it, and still delivers it to the next unlined structure down the line.\n\nSo **B treats the cause**, and the reason it is available at all comes straight out of the ladder's structure. **You cannot stop bacteria eating.** Nothing will. But the ladder says they will always take the best acceptor on offer, so **you can choose what they eat with** -- and supplying a better acceptor than sulfate is a far easier thing to do than supplying none.\n\n**That is a genuinely unusual kind of repair.** It does not block a reaction, slow it, or protect anything from it. It offers the bacteria a better deal and lets their own competition do the rest.",
            options: [
                { id: 'retry', label: "Choose what they eat with.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the reason B wins is a property of the ladder rather than of nitrate.**\n\n| | **what it does** | **the catch** |\n| --- | --- | --- |\n| **A. Blow air in** | restocks **rung one** | fighting **6 mg/L per hour** over kilometres, forever |\n| **B. Dose nitrate** | restocks **rung two** | a running chemical cost |\n| **C. Line the pipe** | removes the **concrete** | the gas is still made, still **toxic**, still attacks what is downstream |\n\n**Oxygen cannot be stockpiled and nitrate can.** That is the whole difference. Oxygen dissolves in water so poorly that 2 mg/L is near the ceiling, against a demand of 6 mg/L every hour -- so topping up rung one means re-dissolving it continuously along the entire pipe. Nitrate dissolves in any quantity, so **one dose at the head of the run supplies the whole journey.**\n\nAnd C is worth naming properly because it is the commonest repair and it is not a cure. Hydrogen sulfide is toxic -- it is why sewer workers carry gas monitors and never enter a chamber alone -- so a lined pipe is a pipe that survives while still producing a hazard and passing it downstream.\n\n**So the repair that works is the strangest one.** It does not block the reaction, slow it, or shield anything from it. **It offers the bacteria a better deal.** You cannot stop them eating; the ladder guarantees they will always take the best acceptor available, so supplying a better one than sulfate is far easier than supplying none.\n\nAnd that reframes what L2C31 called the oxygen demand. **It was never a demand for oxygen.** It is a demand for **somewhere to put electrons**, and oxygen is only the most profitable answer. A city that understands that has a choice; a city that thinks the waste needs air has only an expensive one.",
            options: [
                { id: 'disc', label: "Choose the acceptor, not the reaction!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that L2C31's bill falls due in the dark, and that what the bacteria reach for next is what destroys the pipe.**\n\n- L3P31 fixed the journey at **2.8 hours** for six kilometres. L2C31 had assumed the oxygen was there and the bill was paid in the river. **Neither survives that number**\n- Sewage carries about **2 mg/L** of dissolved oxygen and the bacteria use about **6 mg/L per hour**, so **the oxygen is gone in 20 minutes** and nine-tenths of the journey has none\n- **They do not stop.** A bacterium gets energy by moving electrons from its food to an **acceptor**, and oxygen is simply the acceptor that pays best -- L3C3's rule, bonds broken minus bonds made\n- So there is a **ladder**: **oxygen (O₂), nitrate (NO₃⁻), sulfate (SO₄²⁻), carbon dioxide (CO₂)**, in order of what they pay. Writing the food as **CH₂O**, the four are **CH₂O + O₂ → CO₂ + H₂O**, then **5CH₂O + 4NO₃⁻ + 4H⁺ → 5CO₂ + 2N₂ + 7H₂O**, then **SO₄²⁻ + 2CH₂O → H₂S + 2HCO₃⁻**, then **2CH₂O → CO₂ + CH₄**. Bacteria work down it in order, not by agreement but because whoever uses the top available rung grows fastest. **The order is enforced by competition**\n- **And in sewage the second rung is empty.** Waste nitrogen arrives as **ammonium, NH₄⁺**, which can give electrons but not take them, while **nitrate, NO₃⁻**, has nitrogen bonded to three oxygens and can. Converting one to the other is **nitrification**, **NH₄⁺ + 2O₂ → NO₃⁻ + 2H⁺ + H₂O** -- and the left-hand side needs **oxygen**, which ran out twenty minutes in. **A sewer cannot stock its own second rung**\n- **So the sewer falls past rung two onto sulfate**, whose product is **hydrogen sulfide**. There is 50 mg/L of sulfate inland and **2,700** in seawater, so a coastal city has a bottomless supply\n- **The lock with the physics is exact.** The shortest gravity run a code permits -- 1.2 km at 0.6 m/s -- is **33 minutes**, against 20 minutes of oxygen. **Every gravity sewer is past the first rung by its own geometry**, and none of them is faulty\n- **The gas needs the open channel to do its damage.** It leaves the water into the air space above, and bacteria on the wet **crown** oxidise it -- **H₂S + 2O₂ → H₂SO₄** -- using the oxygen the sewage could not reach. The acid then takes concrete apart as any acid takes a carbonate apart, **H₂SO₄ + CaCO₃ → CaSO₄ + H₂O + CO₂**, at **2.5 to 10 mm a year** -- so **50 mm** of cover is gone in about a decade\n- Which means the pipe is destroyed **at the top, by its own air space**, several centimetres above anything anyone would think to sample. **The sewage itself is not corrosive**\n- **Rungs run in order, so stock on a lower rung cannot change how long a higher one lasts.** Seawater sulfate does not shorten the twenty minutes at all -- it extends rung three from **5.6 hours** to **300**, which is why coastal sewers are replaced so much sooner\n- **And the repair that treats the cause is the odd one.** Blowing air in fights 6 mg/L per hour forever, because oxygen cannot be stockpiled; lining the pipe saves the concrete and still makes a toxic gas. **Dosing nitrate restocks rung two**, and 15 mg/L buys **7.5 hours** -- longer than any journey\n- So **the oxygen demand was never a demand for oxygen.** It is a demand for **somewhere to put electrons**. You cannot stop bacteria eating, but the ladder means you can **choose what they eat with**, and their own competition does the rest\n- **Still standing:** the ladder's **order** is set by energy, but the switch is not a clean step and the rungs overlap at the edges. The consumption rate is **measured**, and it climbs with temperature and with how strong the sewage is. And nothing here says **where in the pipe** the bacteria actually are -- the whole lesson has treated them as spread evenly through the water, which turns out to be wrong in a way that decides everything. That is L3B31.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Chemistry Complete -- How Do Cities Move Water and Waste?**\n\nL2C31 counted a bill and sent it to the river. This one shows it is paid in the dark, three hours earlier, in a currency that eats the pipe.\n\n**Summary Table:**\n| | L2C31 said | L3C31 says |\n| --- | --- | --- |\n| Where the demand is paid | **in the river** | in the **sewer**, within 20 minutes |\n| The oxygen available | assumed present | **2 mg/L**, used at **6 mg/L per hour** |\n| What happens next | -- | the bacteria **change acceptor** |\n| What an acceptor is | -- | where the electrons go; oxygen pays best |\n| The ladder | -- | **O₂, NO₃⁻, SO₄²⁻, CO₂** |\n| Rung 3's equation | -- | **SO₄²⁻ + 2CH₂O → H₂S + 2HCO₃⁻** |\n| Why rung 2 is empty | -- | nitrification **needs O₂**, which has gone |\n| Why that order holds | -- | the top rung grows fastest and **out-competes** |\n| Rung two in sewage | -- | **empty** -- the nitrogen is **NH₄⁺** |\n| So the sewer sits on | -- | **sulfate**, making **hydrogen sulfide** |\n| What that destroys | -- | the **crown**: **H₂S + 2O₂ → H₂SO₄**, 2.5 to 10 mm a year |\n| Seawater sulfate | -- | rung three from **5.6 hours to 300** |\n| The cure | -- | **dose nitrate**: choose what they eat with |\n\n**What ties this to the physics:** L3P31's design rules produce a journey of at least 33 minutes before the first pumping station, and the oxygen lasts 20. **The two lessons were written by the same geometry** -- the minimum slope sets a speed, the speed and the depth limit set a distance, and that distance is well past what the chemistry can survive with oxygen. Neither lesson could have found that alone.\n\n**What comes next:** both Level 3 lessons so far have treated the bacteria as if they were drifting along in the sewage, evenly mixed. They are not. **They are stuck to the wall**, in a layer with a structure of its own -- and L3B31 closes the Big Idea by showing that where they live explains the oxygen, the sulfide and the germs in L2B31's drinking water, all three.\n\n**The one line to remember:** a sewer's oxygen lasts twenty minutes against a journey of three hours, and because sewage nitrogen arrives as ammonium the ladder's second rung is empty, so the bacteria fall straight to sulfate and spend the rest of the trip making a gas that turns into acid on the pipe's own ceiling -- which is why the cure is not more air but a better offer.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
