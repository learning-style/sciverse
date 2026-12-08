import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 29, physics. Mechanism + Limit.
 *
 * L2P29 said in its own closing line that it assumed the air was EVENLY MIXED, so it
 * could not see the jet, and that somebody breathing straight at you is worse than the
 * number says. This removes exactly that.
 *
 * The mechanism needs no new machinery. A breath is a turbulent jet, and a turbulent jet
 * drags in surrounding air as it travels, so it widens in a straight-sided cone -- about
 * 0.2 m of width per metre travelled, which is measured rather than derived. The same
 * exhaled air per second is then spread across a cross-section growing as the square of
 * the distance, so its share dilutes as 1/d^2.
 *
 * That is L2P12's exponent arriving by a different route, and the difference is worth
 * drawing: L2P12 had a field spreading over a SPHERE's surface, 4 pi r^2. Here nothing
 * spreads over a sphere -- a cone's CROSS-SECTION grows as d^2 instead, and the diluting
 * agent is entrained room air rather than geometry alone.
 *
 * The limit is the crossover. The jet's share falls as 1/d^2 while the room's background
 * share does not fall at all, so there is a distance beyond which one person matters less
 * than the other twenty-nine:
 *
 *   crossover distance = (mouth width / sqrt(room share) - mouth width) / 0.2
 *
 * At 2,000 ppm that is 40 cm. At 800 ppm it is 93 cm. Outdoors, where the room share is
 * zero, there is no crossover at all and distance is the only thing that works. So the
 * finding reverses the intuition: ventilating a room makes distance matter MORE, because
 * it lowers the background the jet has to beat.
 *
 * Frame of reference stated: distances are measured from the mouth along the jet's axis,
 * and both shares are shares of the air you breathe in that came out of a human lung.
 *
 * Still standing: the 0.2 widening is empirical and holds for a steady exhaled jet, not
 * a cough or a sneeze, which start far faster and travel further. It assumes still air,
 * when a draught of 0.2 m/s bends a breath jet away entirely. And it is a jet on its
 * axis -- step a foot sideways and the figure does not apply at all.
 */
export function getL3P29Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P29 ended by admitting what it could not do. **It assumed the air in the room was evenly mixed**, so every reading applied to everybody equally -- and it said plainly that somebody breathing straight at you is worse than the number says.\n\nThat is the assumption to remove, and the thing it hides is a **jet**.\n\nAir leaving your mouth is not released gently into a room. It comes out of a gap about **2 cm** across at a couple of metres a second, in a narrow stream. And a fast stream of air in still air is **turbulent**: it churns, and churning drags the surrounding air inwards and carries it along. That is called **entrainment**, and it is the reason a jet widens.\n\nSo picture the shape. Not a cloud spreading in all directions -- a **cone**, starting at the mouth and opening steadily. Measurements of exhaled jets put the opening at roughly **0.2 metres of width for every metre travelled**: a figure taken from experiment rather than worked out here.\n\n| distance from the mouth | width of the jet |\n| --- | --- |\n| 0 (the mouth) | **2 cm** |\n| 0.5 m | **12 cm** |\n| 1 m | **22 cm** |\n| 2 m | **42 cm** |\n\nHere is what matters about that. **The jet is still carrying exactly the same exhaled air per second at 2 m as it was at the mouth.** Entrainment does not remove any of it; it only mixes it with more and more room air.\n\nYour dials are **Distance From the Mouth**, in centimetres, and **Room Carbon Dioxide**, in ppm -- L2P29's reading for the air everybody shares.\n\nSo: the same breath per second, spread across a widening circle. What happens to its share of what you inhale?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'square', label: "It falls as the square of the distance, because a circle's area grows as the square of its width.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'linear', label: "It falls in step with the distance — twice as far, half as strong.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "The width grows in step with the distance. **The area does not.**\n\nA circle's area is pi r squared, so doubling the width gives **four times** the area, not twice. Spread the same breath across four times the area and its share is a **quarter**.\n\nWork it as a ratio of areas, which keeps every quantity in the same units:\n\n**dilution = (width at the distance / width at the mouth)²**\n\nAt 1 m the jet is 22 cm across against the mouth's 2 cm, so (22/2)² = **121**. The breath is one part in 121 of what is arriving at your face.\n\n**And you have met this exponent before.** L2P12 had gravity, light and sound all thinning as 1/distance², because anything spreading from a point spreads over a **sphere**, whose surface is 4 pi r².\n\nThis is the same exponent by a different route, and the difference is worth seeing:\n\n| | **L2P12** | **a breath jet** |\n| --- | --- | --- |\n| The shape | a **sphere's surface**, in every direction | a **cone's cross-section**, one direction |\n| Why it grows as d² | surface area of a sphere | area of a circle whose width grows with d |\n| What does the diluting | nothing -- the field just spreads | **entrained room air**, dragged in and mixed |\n\nSo a jet is not a field spreading out. It is a fixed amount of stuff being mixed into an ever larger volume of borrowed air -- **and it arrives at the same exponent anyway.**",
            options: [
                { id: 'cont', label: "So what is the share at each distance?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "Write the width at a distance d, then square the ratio.\n\n**width = 2 cm + 0.2 x d**, with d in centimetres contributing 0.2 cm of width per centimetre travelled\n\n**the jet's share of your next breath = (2 cm / width)²**\n\nThe condition: this is the share **on the jet's axis**, measured straight out from the mouth, and it holds for a steady exhaled breath in still air. A cough starts far faster and goes further; a draught bends the whole thing away.\n\nThe units work because both widths are in centimetres, so the ratio is a plain number and its square is a plain share:\n\n| **distance** | **jet width** | **dilution** | **share that is their breath** |\n| --- | --- | --- | --- |\n| 10 cm | 4 cm | **4** | **25%** |\n| 25 cm | 7 cm | **12** | **8.2%** |\n| 50 cm | 12 cm | **36** | **2.8%** |\n| 1 m | 22 cm | **121** | **0.83%** |\n| 2 m | 42 cm | **441** | **0.23%** |\n| 3 m | 62 cm | **961** | **0.10%** |\n\n**This is why two metres was ever chosen.** It is not a magic number: it is roughly where a 1/d² fall has taken a face-to-face jet down by a factor of 400. At 10 cm you are breathing a quarter of their exhaled air. Standing back is not a gesture -- it is the strongest lever in the whole Big Idea, and it works on the first metre.\n\nBut look at what the table does **not** do. It keeps falling, and it never meets anything. L2P29's room reading does not fall at all.",
            options: [
                { id: 'work', label: "So where do the two meet?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "Two shares arrive at your face, and they behave completely differently.\n\n- **The jet**, from the one person facing you, falling as **1/d²**\n- **The room**, from everybody including them, already mixed, and **not falling with distance at all** -- L2P29 measured it as (room CO2 - 420) / 40,000\n\nSo there is a distance where they are equal, and past it the room is the bigger share. Set them equal and rearrange:\n\n**crossover distance = (2 cm / sqrt(room share) - 2 cm) / 0.2**\n\n| **room reading** | **room share** | **crossover** |\n| --- | --- | --- |\n| 420 ppm (outdoors) | **0%** | **no crossover at all** |\n| 600 ppm | 0.45% | **139 cm** |\n| 800 ppm | 0.95% | **93 cm** |\n| 1,500 ppm | 2.70% | **51 cm** |\n| 2,000 ppm | 3.95% | **40 cm** |\n| 3,000 ppm | 6.45% | **29 cm** |\n\n**Read the last column downwards, because it reverses what everybody assumes.**\n\nIn a stuffy room at 2,000 ppm the crossover is **40 cm**. Past a forearm's length, the person opposite you has stopped being your problem -- the room is. Spreading the chairs from 40 cm to 2 m cuts their jet from 4% to 0.23%, and leaves you breathing the room's 3.95% either way. That is exactly the checkpoint L2P29 set, now with a number on it.\n\n**And in a well-ventilated room the crossover moves out to 93 cm.** Outdoors it never happens at all: there is no background to hide behind, so the jet is the only thing there is, and distance is everything.\n\n**So ventilation makes distance matter more, not less.** Ventilating does not replace standing back -- it is what makes standing back worth doing, because it clears away the background that was swamping the benefit.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "You are **50 cm** from somebody who is talking to you, in a room reading **1,000 ppm**.\n\nWork out both shares, and say which one you should do something about.",
            options: [
                { id: 'right', label: "Their jet is 2.8% and the room is 1.45%, so at 50 cm the person is still the bigger share — step back.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'room', label: "The room's 1.45% wins, because a room is bigger than a person.", nextNodeId: 'math_wrong' },
                { id: 'linear', label: "Their jet is 10%, from 2 cm over 20 cm of width.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "Do the jet first. At 50 cm the width is 2 + 0.2 x 50 = **12 cm**, so the dilution is (12/2)² = **36**, and the share is 1/36 = **2.8%**.\n\nThen the room: (1,000 - 420)/40,000 = **1.45%**.\n\n**2.8% against 1.45%**, so at 50 cm the single person facing you is contributing about **twice** what the entire rest of the room is. The crossover for 1,000 ppm is **73 cm** -- you are inside it.\n\nTwo traps in that, and both are worth naming.\n\n**Taking 2/20 instead of (2/12)².** Two separate mistakes: the width at 50 cm is 12 cm, not 20 -- the mouth's own 2 cm is part of it -- and the share goes as the ratio **squared**, because areas do.\n\n**Assuming the room must win because it is bigger.** It holds thirty people and the jet holds one, and the jet still wins at close range, because the room's breath has been diluted into tens of cubic metres while the jet's has only been diluted into a 12 cm circle. **Being mixed is what makes a large source weak.**\n\nWhich sets up the useful habit. **Ask which of the two is bigger before choosing what to do**, because the two problems have completely different answers: inside the crossover, move; outside it, open a window. Doing the wrong one is not half as good -- it is close to useless.",
            options: [
                { id: 'retry', label: "Square the width ratio, then compare with the room.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is a jet of breath leaving a mouth and widening as it travels. The **cone** is drawn to the measured 0.2 of width per metre, and a marker sits at your distance. Two bars underneath compare the jet's share with the room's.\n\nThings worth doing:\n\n- Start at **10 cm** and watch the jet bar: **25%** of your next breath is theirs. One in four. Then walk it out and watch the 1/d² fall do its work -- by 50 cm it is 2.8%\n- Set **Room Carbon Dioxide** to 420 ppm, which is outdoors. The room bar vanishes and the jet bar is the only thing on screen at every distance. **This is why outdoors is different in kind, not just in degree**\n- Now put the room at 2,000 ppm and find where the two bars are equal: about **40 cm**. Past it, moving further back changes the jet bar and barely moves the total\n- Then ventilate to 800 ppm and find it again: **93 cm**. The crossover moved **outwards** when the room got safer\n- Push to 3,000 ppm, a full minibus with the windows shut, and the crossover falls to **29 cm** -- closer than people stand to talk. In that bus there is no distance worth moving to\n- And try 2 m in a sealed room. The jet is **0.23%** and the room is **3.95%**: the thing you can see has become a seventeenth of the thing you cannot",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A hospital puts a **1 metre** distance rule in a waiting room, and separately installs ventilation that holds the room at **800 ppm**.\n\nAn administrator argues that the ventilation makes the distance rule redundant and it can be dropped.\n\nUsing the crossover, is that right?",
            options: [
                { id: 'wrong', label: "No — and it is backwards. Ventilating moved the crossover out to 93 cm, so the distance rule is doing more work than before, not less.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'right', label: "Yes. Once the room is at 800 ppm the air is safe, so distance adds nothing.", nextNodeId: 'checkpoint_wrong' },
                { id: 'partly', label: "Partly: the two cut the same share, so either one alone gives half the benefit.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Ventilation never touches the jet.** It lowers the background, and the jet is not the background.\n\nFollow what the two measures actually do to a person standing 1 m away in that waiting room:\n\n| | **sealed, 2,000 ppm** | **ventilated, 800 ppm** |\n| --- | --- | --- |\n| Their jet at 1 m | **0.83%** | **0.83%** |\n| The room | **3.95%** | **0.95%** |\n| Which is bigger | the **room**, by 5 to 1 | about **equal** |\n| Crossover | **40 cm** | **93 cm** |\n\nThe jet column does not change, because the fan has no way to reach into a 22 cm stream of air travelling at a couple of metres a second. What changed is everything it is being compared against.\n\n**So ventilating converts the distance rule from near-useless into the thing that matters.** At 2,000 ppm, moving from 1 m to 2 m takes you from 4.78% total to 4.18% -- a 13% improvement, barely worth the trouble. At 800 ppm the same step takes you from 1.78% to 1.18%, which is 34%, and at 420 ppm outdoors it is from 0.83% to 0.23%, a **73%** cut.\n\n**The same two metres is worth two and a half times as much at 800 ppm, and five times as much outdoors.** That is the reverse of the administrator's reasoning, and it comes out of the arithmetic rather than out of caution.",
            options: [
                { id: 'retry', label: "Ventilating lowers the background, which makes distance worth more.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Exactly, and it is the kind of result worth trusting a model for, because nobody's intuition produces it.**\n\nThe two measures look like alternatives -- two ways of reducing the same risk, so pick whichever is cheaper. The arithmetic says they are **not** alternatives. They act on two different shares, and one of them sets the value of the other.\n\n**A measure's worth depends on what is left when it has finished.** Cutting a jet from 0.83% to 0.23% saves 0.6 percentage points. Whether that is a triumph or a rounding error depends entirely on the background it sits on:\n\n| | **saving from 1 m to 2 m** | **as a share of the total** |\n| --- | --- | --- |\n| 2,000 ppm | 0.6 points | **13%** |\n| 800 ppm | 0.6 points | **34%** |\n| outdoors | 0.6 points | **73%** |\n\nThe same physical saving, three times over, worth five times as much at one end as the other. **Nothing about the jet changed.**\n\nAnd this is the general shape of it. **Where two things add and you can only fix one, fix the bigger one -- and fixing it raises the value of fixing the other.** Which is why the honest advice is never *distance or ventilation*: it is ventilate, and then distance starts working.",
            options: [
                { id: 'disc', label: "They are not alternatives!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You removed L2P29's assumption that the air is evenly mixed, and found the distance at which it becomes true.**\n\n- A breath is a **turbulent jet** from a gap about **2 cm** across. Turbulence drags surrounding air in and carries it along -- **entrainment** -- so the jet widens in a straight-sided **cone**, measured at about **0.2 m of width per metre travelled**\n- **The jet carries the same exhaled air per second the whole way.** Nothing is removed; it is only mixed into more and more borrowed room air\n- So the same breath is spread across a circle whose area grows as **d²**, and its share falls as **1/d²**: **share = (2 cm / width)²**\n- **That is L2P12's exponent by a different route.** There, a field spread over a **sphere's surface**. Here a **cone's cross-section** grows as d², and the diluting is done by **entrained air** rather than by geometry alone -- same exponent, different mechanism\n- Which is where two metres came from: **25%** of your breath is theirs at 10 cm, **2.8%** at 50 cm, **0.83%** at 1 m, **0.23%** at 2 m. A factor of 400 across one conversation's worth of distance\n- **But the room's share does not fall with distance at all**, so the two meet: **crossover = (2 cm / sqrt(room share) - 2 cm) / 0.2**\n- **40 cm at 2,000 ppm. 93 cm at 800 ppm. And outdoors there is no crossover at all**, because there is no background to hide behind\n- **So ventilating makes distance matter MORE.** It does not replace standing back -- it is what makes standing back worth doing. The same step from 1 m to 2 m cuts your total by **13%** in a sealed room, **34%** at 800 ppm and **73%** outdoors, with the jet behaving identically in all three\n- **A measure's worth depends on what is left when it has finished**, so where two shares add and you can fix only one, fix the bigger -- and fixing it raises the value of fixing the other\n- **Still standing:** the 0.2 widening is empirical and describes a steady exhaled jet, not a **cough** or a **sneeze**, which leave far faster and reach much further. It assumes still air, when a draught of 0.2 m/s bends a breath jet away completely. And it is the share **on the axis** -- a foot to one side and the figure does not apply. Most of all, nothing here says whether any of that air carries a germ at all: this is still an exposure, not a risk.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Physics Complete -- How Do Diseases Spread and Stop?**\n\nL2P29 measured the air everybody shares and said it could not see the jet. This one sees the jet, and finds the distance past which L2P29 was right all along.\n\n**Summary Table:**\n| | L2P29 said | L3P29 says |\n| --- | --- | --- |\n| The air is | **evenly mixed** | mixed **past the crossover**, a jet inside it |\n| What a breath is | a contribution to the room | a **turbulent cone**, widening 0.2 m per metre |\n| Why it dilutes | -- | **entrainment**: borrowed air, same breath |\n| The law | -- | **share = (2 cm / width)²**, so **1/d²** |\n| Where that came from | -- | a **cone's cross-section**, not L2P12's sphere |\n| At 10 cm / 1 m / 2 m | -- | **25% / 0.83% / 0.23%** |\n| The crossover | -- | **(2 / sqrt(room share) - 2) / 0.2** |\n| Sealed room | -- | **40 cm**: past a forearm, the room wins |\n| Ventilated | -- | **93 cm**, and outdoors, **never** |\n| So the two measures | both help | **ventilation sets what distance is worth** |\n\n**What comes next:** L2C29 admitted it never modelled how long the breaking takes, which is the entire content of the twenty seconds. L3C29 takes that on, and finds the time does not depend on how dirty your hands were.\n\n**The one line to remember:** a breath is a cone that keeps all of its own air and borrows more as it goes, so its share falls as the square of the distance and has dropped four hundredfold by two metres -- which means the person opposite you stops being the problem somewhere between 29 cm and never, depending entirely on a number written on a monitor behind you.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
