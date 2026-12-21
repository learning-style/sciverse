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
            content: "C30 gave a pill a **coating** and a dial for how **thick** it is: thicker means water takes longer to soak through, so the medicine is let out later. That is a **timer**, and this lesson is about why a timer cannot do the job.\n\nThe coating has one job: **get past the stomach, then open.** Some drugs irritate the stomach lining if released there -- that is what makes **aspirin** cause bleeding -- and some are destroyed by stomach acid before they can be absorbed at all.\n\nSo how long does a tablet spend in the stomach?\n\n| | **time to leave the stomach** |\n| --- | --- |\n| Empty, with water | about **30 minutes** |\n| After a light snack | about **90 minutes** |\n| After a big meal | up to **240 minutes** |\n\n**Eight times, between a glass of water and a dinner.** Set the coating for an hour and it opens safely in the intestine on a light day and inside a full stomach on a heavy one -- which is exactly backwards, because a full stomach is when you least want it open.\n\nAnd no better number exists. There is no delay that is safely past a slow stomach and not wastefully late for a fast one.\n\nYour dials are **Release pH of the Coating** and **Stomach pH**.\n\n**A timer cannot tell the stomach from the intestine. What could?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'ph', label: "Something that reacts to how acidic it is — the stomach is strongly acidic and the intestine is not.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'thicker', label: "A much thicker coating, so that it is certainly past the stomach before it opens.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "A thicker coating buys time, and time is exactly the thing that cannot be trusted. It also runs into a hard stop: a tablet is only in the small intestine for a few hours, and after that it has passed the place where drugs are taken in. **Too long a delay and the tablet comes out having done nothing at all.**\n\nSo stop asking how long the two places take, and ask what is **different** about them:\n\n| | **pH** |\n| --- | --- |\n| Stomach, empty | **1.5**, strongly acidic |\n| Small intestine | **6.0**, close to neutral |\n\n**That is not a spread, it is a different world.** The small intestine is not acidic because the pancreas pours in **bicarbonate, HCO₃⁻**, which neutralises the acid arriving from the stomach:\n\n**HCO₃⁻ + H⁺ → H₂O + CO₂**\n\nAnd unlike the clock, that difference is **reliable**. A stomach is acidic whether you have eaten or not. **A coating that reacts to acid knows where it is, rather than how long it has been.**",
            options: [
                { id: 'cont', label: "How does a coating react to acid?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "With a molecule that changes its mind about water depending on the acid around it.\n\nAn enteric coating is a **polymer** -- a long chain molecule -- carrying **acid groups** along it, and an acid group has two states:\n\n- **in acid**, it keeps its hydrogen, stays uncharged, and will not mix with water. The coating is **insoluble**\n- **in neutral fluid**, it lets the hydrogen go and becomes **charged** -- and charged things dissolve. The coating is **soluble**\n\nSo the coating is not a barrier that wears through. **It is a switch**, and what flips it is the pH outside.\n\nEach polymer flips at its own pH, measured in a laboratory, and that value is its **release pH**.\n\n**the coating opens where the pH it meets reaches its release pH**\n\nThat treats it as opening the instant the pH is reached; really it takes a few minutes to dissolve.\n\nNow the two numbers it has to sit between. A stomach after a big meal climbs to about **pH 4.5**, so a release pH below that opens in the stomach. The small intestine only reaches about **pH 7.4** at its highest, so a release pH above that never opens anywhere.\n\n**The usable band is about 5 to 7.4**, and the polymers actually used release at **5.5, 6.0 and 7.0** -- the lower ones opening as soon as the stomach is left behind, the higher ones further down.",
            options: [
                { id: 'work', label: "What happens to the eightfold spread in emptying time?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**It stops mattering completely, which is the whole point of the design.**\n\nTake the common choice, a release pH of **6.0**, and run it against both kinds of day:\n\n| **the stomach** | **its pH** | **what the coating does** |\n| --- | --- | --- |\n| Empty | **1.5** | holds -- 1.5 is below 6.0 |\n| After a big meal | **4.5** | holds -- 4.5 is still below 6.0 |\n| The intestine | **6.0** | **opens** |\n\nThe meal that wrecks a timer does **nothing at all** to a switch. The coating is not counting, so it does not care whether the wait was thirty minutes or four hours. **It opens when the acid stops, and the acid stops at the stomach exit on every day of the week.**\n\nThat is the swap worth noticing. The timer tried to measure the thing that varies. **The switch measures the thing that does not.**",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A patient takes an enteric aspirin with a release pH of **5.5**, and swallows it with a spoonful of **antacid** for their indigestion.\n\nThe antacid takes their stomach to about **pH 6.0**.\n\nWhat happens to the tablet?",
            options: [
                { id: 'right', label: "It opens in the stomach: 6.0 is above its release pH of 5.5, so the switch flips in the one place the coating exists to get past.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'fine', label: "Nothing changes — the coating is designed for the stomach, so it holds whatever the stomach's pH is.", nextNodeId: 'math_wrong' },
                { id: 'later', label: "It opens later than usual, because the antacid has to be neutralised first.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Compare the two numbers, which is all the coating ever does.** Stomach pH 6.0, release pH 5.5. 6.0 is above 5.5, so it dissolves -- right there, in the stomach, releasing aspirin onto a lining already sore enough for somebody to be reaching for an antacid.\n\n**The coating is not designed for the stomach. It is designed for stomach acid**, and the antacid has taken the acid away. It has no other way of knowing where it is.\n\nThat is the price of a switch, and it is still the right design -- because a timer is fooled by **a meal**, which happens every day with no warning, while a switch is fooled by **an antacid**, which somebody chooses to take.\n\n**A failure you can be warned about beats one nobody can predict.** Which is exactly why the leaflet inside an enteric tablet says not to take it with antacids or indigestion remedies, and not to crush or chew it. Each instruction names one specific way of defeating a switch that is otherwise reliable.",
            options: [
                { id: 'retry', label: "The antacid removes the acid, so the switch flips early.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is a tablet travelling through the gut, drawn as three **stretches** with the pH of each written under it. The coating opens at the first stretch whose pH reaches its release pH, and the bar underneath is the **margin** between the stomach's pH and the one the coating needs -- a wide margin means plenty of room before the tablet would open early.\n\nThings worth doing:\n\n- Start with the release pH at **6.0** and the stomach at **1.5**, an empty stomach. The tablet passes sealed and opens at the intestine. **This is the design working**\n- Take **Stomach pH** up to **4.5**, a stomach after a big meal. Nothing changes. **The meal that wrecks a timer does nothing to a switch**\n- Keep going to **6.0**, an antacid, and the tablet opens in the stomach\n- Now put the release pH to **7.5** and sweep the stomach from end to end. The tablet travels the whole way sealed and **nothing is released anywhere** -- and nothing about it looks broken",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A coating is made with a release pH of **7.5**.\n\nThe small intestine reaches **7.4** at its very highest.\n\nWhat happens to this tablet, and why is it more dangerous than a coating that opens too early?",
            options: [
                { id: 'right', label: "It never opens at all — and that failure is silent, so nobody can tell it from a drug that does not work.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'opens', label: "It opens in the last part of the intestine, a little later than a 7.0 coating would.", nextNodeId: 'checkpoint_wrong' },
                { id: 'none', label: "No problem — 7.5 and 7.4 are near enough that it will open anyway.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**7.4 never reaches 7.5, so the switch never flips.** The tablet travels the entire gut sealed and comes out whole. No medicine is released anywhere at all.\n\nNow compare the two ways of getting the release pH wrong:\n\n| | **too low** | **too high** |\n| --- | --- | --- |\n| What happens | opens in the stomach | **never opens** |\n| How it shows up | pain, bleeding -- **obvious** | the illness simply does not improve -- **silent** |\n\n**A failure that announces itself gets fixed.** A tablet that quietly does nothing looks like a drug that does not work, or a patient who is not taking it, and it can go on for months.\n\nSo the right question about a threshold is never *does it work* but **how far is it from each edge**. A design sitting a tenth of a unit from doing nothing will pass every test somebody thinks to run.",
            options: [
                { id: 'retry', label: "It never opens, and nothing looks wrong.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- and the silence is the dangerous part.**\n\nA coating that opens too early causes pain and bleeding, and somebody notices immediately. A coating that never opens produces **nothing**: no symptom, no warning, just a medicine that appears not to work.\n\nWhich is why the real polymers stop at **7.0** rather than crowding up against the intestine's 7.4. **The gap is deliberate.**\n\nAnd notice the shape of this, because L2P30 found the same one. A threshold has **two** ways to fail, one on each side, and the design is a point chosen between them. **The question is never whether a setting works -- it is how much room it has on either side.**",
            options: [
                { id: 'disc', label: "How far from each edge is the real question!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out why C30's thickness dial cannot do what a coating has to do.**\n\n- Thickness is a **timer**, and the body keeps bad time: a stomach empties in **30 minutes** on water and up to **240** after a big meal. **No single delay survives both**\n- The reliable difference is **pH**: stomach **1.5**, intestine **6.0**, because the pancreas pours in **bicarbonate**. A stomach is acidic whether you have eaten or not\n- So the coating is a **polymer** with **acid groups** -- insoluble in acid, charged and soluble once the acid stops. **Not a barrier that wears through, but a switch**\n- **It opens where the pH it meets reaches its release pH**, which must sit above a fed stomach's **4.5** and below the intestine's **7.4**. Real polymers use **5.5, 6.0 and 7.0**\n- The price is a new way of being fooled: an **antacid** opens the tablet in the stomach. **A failure you can be warned about beats one nobody can predict**\n- And a release pH set too high **never opens at all** -- a **silent** failure, which is why the polymers leave a gap below 7.4\n\n**Still standing:** the coating is treated as opening the instant the pH is reached, when it really takes minutes. The release pH is **measured** for each polymer rather than worked out here.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Chemistry Complete -- How Do Medicines Reach the Right Place?**\n\n**Summary Table:**\n| | C30 said | L2C30 says |\n| --- | --- | --- |\n| What sets the release | **thickness** | the **pH** around it |\n| So the coating is | a **timer** | a **switch** |\n| Why a timer fails | -- | a stomach empties over **30 to 240 minutes** |\n| The rule | -- | it opens where the pH reaches its **release pH** |\n| It must sit between | -- | a fed stomach's **4.5** and the intestine's **7.4** |\n\n**What ties this to the physics:** L2P30 removed a barrier rather than improving it. Here the coating **changes what it measures** rather than measuring better. Neither answer was a better number; both were a different quantity.\n\n**The one line to remember:** a coating cannot be a clock, because a stomach empties eight times faster on an empty day than a full one -- so it is built from a polymer that dissolves the moment the acid stops, which makes it a switch that knows where it is.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
