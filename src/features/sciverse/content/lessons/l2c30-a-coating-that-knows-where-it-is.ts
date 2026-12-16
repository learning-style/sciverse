import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 30, chemistry.
 *
 * C30's coating was a TIMER: thickness decides how long water takes to get in, so
 * thickness decides when the medicine is let out. That is the simplification, and the
 * reason it fails is not chemistry at all -- it is that the body's clock is unreliable.
 * A stomach empties in about 30 minutes when empty and takes up to 240 after a big meal,
 * an eightfold spread, so a timer set for an hour releases in the intestine on one day
 * and in the stomach on another.
 *
 * A real enteric coating is a pH SWITCH rather than a timer. Its polymer carries acid
 * groups that stay un-ionised and insoluble in acid, and ionise and dissolve above a
 * threshold. So the coating responds to WHERE it is, not to how long it has been there.
 *
 * The lesson is the window between two thresholds. It must not open in a stomach, which
 * reaches pH 4.5 after a meal; it must open somewhere in a small intestine, which runs
 * pH 6.0 at the start and 7.4 later. So the release pH has to sit above about 5 and below
 * about 7.4, and 5.5 to 6.5 is what is actually used.
 *
 * And the decision the window produces: an antacid takes a stomach to about pH 6.0, which
 * is at or above the release pH of every enteric coating in ordinary use. So an antacid
 * opens the coating in the stomach -- the one place it exists to avoid.
 *
 * Frame of reference stated: pH is measured in the fluid immediately around the tablet,
 * the release pH is the value at or above which the coating dissolves, and 'opens' means
 * the core is exposed wherever the tablet happens to be.
 *
 * Still standing: a coating is treated as opening the instant the pH is reached, when
 * really it takes minutes to dissolve; the release pH is a measured property of each
 * polymer rather than something worked out here; and the lesson says nothing about what
 * the drug does once released, which is where L2B30 picks it up.
 */
export function getL2C30Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "C30 gave a pill a **coating** and a dial for how **thick** it is: thicker means water takes longer to soak through, so the medicine is let out later. That is a **timer**, and this lesson is about why a timer cannot do the job.\n\nStart with what the coating is there to avoid. Some drugs must not be released in the stomach:\n\n- **aspirin** and similar painkillers irritate the stomach lining directly, and release there is what causes the bleeding they are known for\n- some drugs are **destroyed by acid** before they can be absorbed at all\n- and some, released all at once, give a sharp spike instead of a steady level\n\nSo the coating has one job: **get past the stomach, then open.** And here is the problem with timing it.\n\n| | **how long the stomach takes to empty** |\n| --- | --- |\n| Empty, with water | about **30 minutes** |\n| After a light snack | about **90 minutes** |\n| After a big meal | up to **240 minutes** |\n\n**An eightfold spread in the one quantity a timer depends on.** Set the coating for 60 minutes and it opens in the intestine on an empty stomach and in the stomach after dinner -- which is precisely backwards, because a full stomach is when you least want it open.\n\nAnd nobody can fix this by choosing a better number. There is no duration that is safely past the stomach on a heavy day and not wastefully late on a light one.\n\nYour dials are **Release pH of the Coating** and **Stomach pH**.\n\nSo: a timer cannot tell the stomach from the intestine. **What could?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'ph', label: "Something that reacts to how acidic it is — the stomach is strongly acidic and the intestine is not.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'thicker', label: "A much thicker coating, so that it is certainly past the stomach before it opens.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "A thicker coating buys time, and time is the thing that cannot be trusted. It also runs into a hard stop.\n\nFood does not stay in the small intestine indefinitely. From L2P27, it is there for about **4.2 hours**, and then it has gone past the place where almost all of a drug is taken in. So a timer has to open **after** the stomach and **before** that window shuts:\n\n- too short, and it opens in a full stomach\n- too long, and it opens in the large intestine, where very little is absorbed -- **the tablet passes through having done nothing at all**\n\nSo thickness is squeezed from both sides, and the squeeze is set by a quantity that varies eightfold with what somebody had for lunch. **A thicker coating does not remove the uncertainty; it just moves which day goes wrong.**\n\nNow look at the two places again, and ask what is **different** about them rather than how long they take:\n\n| | **pH** |\n| --- | --- |\n| Stomach, empty | **1.5** |\n| Small intestine, at the start | **6.0** |\n\n**That is not an eightfold spread, it is a different world.** The stomach is strongly acidic and the small intestine is close to neutral, because the pancreas pours in **bicarbonate, HCO₃⁻**, which neutralises the stomach acid as food leaves: **HCO₃⁻ + H⁺ → H₂O + CO₂**, the acid's hydrogen ion taken up and carried away as water and carbon dioxide.\n\nAnd unlike time, that difference is **reliable**. A stomach is acidic whether you have eaten or not. **A coating that reacts to acid knows where it is, not how long it has been.**",
            options: [
                { id: 'cont', label: "How does a coating react to acid?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "With a molecule that changes its mind about water depending on the acid around it.\n\nAn enteric coating is a **polymer** -- a long chain molecule -- carrying **acid groups** along it. An acid group can be in one of two states:\n\n- **surrounded by acid**: it holds on to its hydrogen, stays uncharged, and the whole chain will not mix with water. The coating is **insoluble**\n- **surrounded by neutral fluid**: it lets the hydrogen go and becomes **charged**, and charged things dissolve readily. The coating is **soluble**\n\nSo the coating is not a barrier that wears through. **It is a switch**, and the thing that flips it is the pH outside.\n\nEach polymer flips at its own pH, measured in a laboratory, and that value is its **release pH**: the pH at or above which it dissolves.\n\n**the coating opens where the pH it meets reaches its release pH**\n\nThe condition: this treats the coating as opening the instant that pH is reached. Really it takes a few minutes to dissolve, which matters at the margins.\n\nNow the numbers it has to live between:\n\n| **where** | **pH** |\n| --- | --- |\n| Stomach, empty | **1.5** |\n| Stomach, after a big meal | **4.5** |\n| Stomach, with an antacid | **6.0** |\n| Small intestine, at the start | **6.0** |\n| Small intestine, later on | **7.4** |\n\n**Two thresholds, and the release pH has to sit between them.** Above 4.5, or it opens in a stomach that has had dinner. Below 7.4, or it never meets a pH high enough and opens nowhere at all.\n\nSo the usable band is about **5 to 7.4**, and the polymers actually used release at **5.5, 6.0 and 7.0**.",
            options: [
                { id: 'work', label: "What does each of those three do?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "Three different jobs, chosen by where in the gut you want the tablet to open.\n\n| **release pH** | **opens** | **used for** |\n| --- | --- | --- |\n| **5.5** | as soon as the stomach is left behind | drugs that irritate the stomach |\n| **6.0** | just after, in the first part of the intestine | the common choice |\n| **7.0** | only in the last part of the small intestine | drugs aimed further down |\n\nWork the edges, because that is where the design is:\n\n**A release pH of 4.0.** The stomach after a big meal reaches 4.5, which is above 4.0, so the coating **dissolves in the stomach** -- the one thing it exists to prevent. And it fails only after meals, so it would pass a test on an empty stomach perfectly.\n\n**A release pH of 7.5.** The small intestine reaches 7.4 at its highest. 7.4 is below 7.5, so the switch never flips. **The tablet travels the whole way and comes out intact.** No medicine at all, and nothing visibly wrong with it.\n\n**A release pH of 6.0**, the common choice. The fed stomach's 4.5 is below it, so it survives. The intestine's 6.0 reaches it, so it opens. **It works on a full stomach and an empty one, and that is the whole point of using pH instead of time.**\n\nNotice what has happened to the eightfold spread in stomach emptying time. **It has stopped mattering.** The coating does not care whether it waits thirty minutes or four hours, because it is not counting. It opens when the acid stops, and the acid stops at the stomach exit on every day of the week.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A patient takes an enteric aspirin with a release pH of **5.5**, and swallows it with a spoonful of **antacid** for their indigestion. The antacid takes their stomach to about **pH 6.0**.\n\nWhat happens to the tablet?",
            options: [
                { id: 'right', label: "It opens in the stomach: 6.0 is above its release pH of 5.5, so the switch flips in the one place the coating exists to get past.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'fine', label: "Nothing changes — the coating is designed for the stomach, so it holds whatever the stomach's pH is.", nextNodeId: 'math_wrong' },
                { id: 'later', label: "It opens later than usual, because the antacid has to be neutralised first.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Compare the two numbers, which is all the coating does.** Stomach pH 6.0, release pH 5.5. 6.0 is above 5.5, so it dissolves -- right there, in the stomach, releasing aspirin onto a lining that is already sore enough for somebody to be reaching for an antacid.\n\n**The coating is not designed for the stomach. It is designed for stomach acid**, and the antacid has removed the acid. It has no other way of knowing where it is.\n\nThat is the price of the switch, and it is worth stating plainly, because the switch is still the right design:\n\n| | **a timer** | **a pH switch** |\n| --- | --- | --- |\n| Fooled by | a meal, which changes the time **eightfold** | an **antacid**, which changes the pH |\n| How often | **every day**, with no warning | only when somebody takes one |\n| Can you avoid it? | **no** -- you have to eat | **yes** -- do not take them together |\n\n**A failure you can be warned about beats a failure nobody can predict.** Which is exactly why the leaflet in an enteric tablet tells you not to take it with antacids, indigestion remedies or milk, and not to crush or chew it -- crushing destroys the coating outright, and no pH is involved at all.\n\nAnd it is why those instructions are not fussiness. **Each one names a specific way of defeating a switch** that is otherwise reliable on every kind of day.",
            options: [
                { id: 'retry', label: "The antacid removes the acid, so the switch flips early.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is a tablet travelling through the gut, drawn as three **stretches** with the pH of each written under it: strongly acidic in the stomach, close to neutral in the intestine, and higher again further down. The coating opens at the first stretch whose pH reaches its release pH, and the bar underneath is how **wide** the margin is between the stomach's pH and the one the coating needs.\n\nThings worth doing:\n\n- Start with **Release pH of the Coating** at 6.0 and **Stomach pH** at 1.5, an empty stomach. The tablet passes the stomach sealed and opens at the intestine. **This is the design working**\n- Now take **Stomach pH** up to 4.5, which is a stomach after a big meal. Nothing changes -- 4.5 is still below 6.0. **The meal that wrecks a timer does nothing at all to a switch**\n- Keep going to 6.0, which is an antacid. The tablet opens in the stomach, and the drawing says so\n- Put the release pH down to **4.0** and sweep the stomach instead. It survives an empty stomach and fails a fed one: **a design that passes every test you would think to run**\n- Then put the release pH to **7.5** and watch the tablet travel the whole way sealed. Nothing is released anywhere, and nothing looks broken\n- And find the band that works at every stomach setting from 1.5 to 4.5. It is about **5 to 7.4** -- which is the band the real polymers sit in",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "Some people take medicines called **proton pump inhibitors** for reflux. They work by shutting down the stomach's acid production, and they hold the stomach at about **pH 5** all day, for months at a time.\n\nSuch a patient is also prescribed an enteric tablet with a release pH of **5.5**.\n\nWhat is the problem, and what makes it harder than the antacid case?",
            options: [
                { id: 'right', label: "At pH 5 the coating still holds, but the margin is down from 3.5 to 0.5 — and it is like that every day, so there is no 'do not take them together' that helps.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'opens', label: "It opens in the stomach, because pH 5 is above the release pH of 5.5.", nextNodeId: 'checkpoint_wrong' },
                { id: 'none', label: "No problem at all — 5 is below 5.5, so the coating holds and nothing else matters.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "Compare them carefully. **pH 5 is below 5.5**, so the switch does not flip and the coating does hold. The tablet works.\n\nBut look at what has happened to the room for error:\n\n| | **margin below the release pH** |\n| --- | --- |\n| Normal empty stomach, pH 1.5 | **4.0** |\n| After a big meal, pH 4.5 | **1.0** |\n| On a proton pump inhibitor, pH 5 | **0.5** |\n\nA margin of 0.5 of a pH unit is **not much**, and stomach pH is not a steady number -- it drifts with the time of day, with what has been eaten, with the dose of the reflux medicine and with how well it is working that week. Half a unit is inside the ordinary wobble.\n\n**And the antacid case was easier precisely because it happens now and then.** You can tell somebody not to take two things together. You cannot tell them not to have the stomach they have:\n\n| | **antacid** | **proton pump inhibitor** |\n| --- | --- | --- |\n| How long it lasts | an hour or two | **all day, for months** |\n| The advice | take them apart | **there is no apart** |\n| What is left to do | nothing needed | **choose a different coating** |\n\nSo the fix is not advice, it is design: **a coating with a release pH of 6.5 or 7.0** restores the margin, and the tablet opens slightly further down the intestine instead. A real trade, made for a real reason.",
            options: [
                { id: 'retry', label: "It holds, but with only half a unit of margin, every day.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the useful part is the distinction between a failure and a thin margin.**\n\nThe tablet works at pH 5. It is not broken. But it was designed against a stomach at 1.5, with 4 units of room, and it is now running with **0.5**:\n\n| **stomach** | **release pH 5.5** | **release pH 7.0** |\n| --- | --- | --- |\n| Empty, 1.5 | margin **4.0** | margin **5.5** |\n| Fed, 4.5 | margin **1.0** | margin **2.5** |\n| On a reflux medicine, 5 | margin **0.5** | margin **2.0** |\n\n**Moving to a 7.0 coating buys back 1.5 units of margin at every setting**, and costs only that the tablet opens further down the intestine -- which matters for some drugs and not for others.\n\nAnd notice the shape of this, because it is the same shape L2P30 found. **A switch with a threshold has two ways of going wrong**, and the design is a point between them:\n\n- too low a release pH and it opens in the stomach -- which is a **failure**, and dramatic\n- too high and it never opens -- also a failure, and **silent**\n- in between, the only question is how much room is left on each side\n\nSo the right question about a threshold is never *does it work* but **how far is it from each edge**. A design sitting half a unit from disaster passes every test and is not safe.",
            options: [
                { id: 'disc', label: "The margin is the design!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out why C30's thickness dial cannot do what a coating has to do.**\n\n- A coating has one job: **get past the stomach, then open**. Release in the stomach is what makes aspirin bleed, and some drugs are destroyed by acid outright\n- C30's thickness is a **timer**, and the body's clock cannot be trusted: a stomach empties in **30 minutes** empty and up to **240** after a big meal, an **eightfold** spread. A 60 minute timer opens in the intestine on one day and the stomach on another\n- Nor can a thicker coating fix it, because the small intestine is only available for about **4.2 hours** (L2P27). Too short and it opens in a full stomach; too long and the tablet **passes through having done nothing**\n- The reliable difference is not time but **pH**: stomach **1.5**, small intestine **6.0**, because the pancreas pours in **bicarbonate** as food leaves the stomach. A stomach is acidic whether you have eaten or not\n- So a real coating is a **polymer** carrying **acid groups**. In acid they hold their hydrogen, stay uncharged, and will not mix with water. In neutral fluid they let it go, become **charged**, and dissolve. **Not a barrier that wears through -- a switch**\n- Each polymer flips at its own **release pH**, and **the coating opens where the pH it meets reaches that value**\n- It has to sit between two thresholds: above the fed stomach's **4.5** or it opens there, and below the intestine's highest **7.4** or it never opens at all. The band is about **5 to 7.4**, and the real polymers are **5.5, 6.0 and 7.0**\n- **A release pH of 4.0 fails only after meals**, so it passes every test on an empty stomach. **A release pH of 7.5 never opens anywhere**, and nothing looks wrong with the tablet\n- **And the eightfold spread in emptying time has stopped mattering**, because the coating is not counting. It opens when the acid stops, and the acid stops at the stomach exit every day\n- The price is a different way of being fooled. **An antacid takes a stomach to pH 6.0**, at or above every coating in ordinary use, so it opens the tablet in the stomach -- which is why the leaflet says not to take them together, and not to crush or chew\n- **A failure you can be warned about beats one nobody can predict.** Each instruction on that leaflet names a specific way of defeating a switch that is otherwise reliable\n- But a **reflux medicine** holding a stomach at pH 5 all day leaves a 5.5 coating only **0.5** of a unit of margin, with no 'take them apart' available. **The fix is a 7.0 coating**, which buys back 1.5 units at every setting\n- So a threshold has two ways of failing -- opening early, which is dramatic, and never opening, which is **silent** -- and **the right question is never whether it works but how far it sits from each edge**\n- **Still standing:** the coating is treated as opening the instant the pH is reached, when it really takes minutes to dissolve, and that matters at the margins. The release pH is **measured** for each polymer, not worked out here. And nothing yet says what the drug does once it is out, which is where the biology takes over.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Chemistry Complete -- How Do Medicines Reach the Right Place?**\n\nC30 made the coating a clock. This one makes it a sensor, and the reason is that the body keeps bad time.\n\n**Summary Table:**\n| | C30 said | L2C30 says |\n| --- | --- | --- |\n| What sets the release | the coating's **thickness** | the **pH** around it |\n| So the coating is | a **timer** | a **switch** |\n| Why time fails | -- | stomach emptying runs **30 to 240 minutes** |\n| The chemistry | -- | **acid groups**: uncharged in acid, charged and soluble above |\n| The rule | -- | it opens where the pH reaches its **release pH** |\n| Must sit above | -- | **4.5**, a fed stomach |\n| Must sit below | -- | **7.4**, the intestine's highest |\n| Real polymers | -- | **5.5, 6.0, 7.0** |\n| How to defeat it | -- | an **antacid** at pH 6.0, or crushing it |\n| The silent failure | -- | too high, and it never opens at all |\n\n**What ties this to the physics:** L2P30 found that the way to get more of a drug through was to **remove a barrier rather than improve one** -- change the route and the liver's cut disappears. Here the way to make release reliable was to **change what the coating measures**, not to measure it better. Neither answer was a better number; both were a different quantity.\n\n**The one line to remember:** a coating cannot be a clock, because a stomach empties eightfold faster on an empty day than a full one -- so it is built instead from a polymer that is insoluble in acid and dissolves the moment the acid stops, which makes it a switch that knows where it is, and which an antacid can therefore talk out of its job.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
