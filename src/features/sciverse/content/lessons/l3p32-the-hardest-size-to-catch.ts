import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 32, physics.
 *
 * L2P32 ended by admitting that its size-squared rule 'begins to fail below about a
 * micrometre, where the air stops behaving like a smooth fluid'. This is that failure,
 * and the consequence reverses the whole Big Idea's intuition.
 *
 * Two things break the rule at small sizes, and they break it in opposite directions.
 * SLIP: a particle approaching the spacing between air molecules stops meeting a smooth
 * fluid and starts slipping between molecules, so it falls FASTER than size-squared
 * predicts. BROWNIAN MOTION: the molecular hits are uneven, so the particle jitters, and
 * the jitter's reach GROWS as the particle shrinks.
 *
 * So anything that removes particles from air has two mechanisms with opposite size
 * dependence -- impaction and settling for the big, diffusion for the small -- and BOTH
 * ARE WEAKEST IN THE MIDDLE, at about 0.3 micrometres. That is the most penetrating
 * particle size, and it is why a HEPA filter's rating is quoted at 0.3 um rather than at
 * the smallest size it can manage: 0.3 um is the hardest, so a guarantee there is a
 * guarantee everywhere.
 *
 * The reversals are worth the lesson on their own. Level 1 said smaller means harder to
 * remove; below 0.3 um, SMALLER IS EASIER. And p36 taught water filtration as a size
 * contest in which 'the smallest germs win' -- true of a sieve, and exactly wrong for
 * air, where the filter is not a sieve at all and catches by collision rather than by
 * blocking.
 *
 * It also explains L2B32's table. The share of particles reaching the alveoli peaked at
 * 2.5 um and FELL below it, for exactly this reason: a lung is a filter too, and it has
 * the same minimum.
 *
 * Frame of reference stated: the size is the particle's diameter, the air speed is
 * measured through the filter face, and 'penetrating' means getting through the filter
 * rather than remaining airborne.
 *
 * Still standing: the capture curve is measured, and the lesson says so -- the two
 * mechanisms are derived here but their relative strength is not. It treats the filter
 * as clean fibres, when a loaded filter catches better and flows worse. And it says
 * nothing about electrically charged fibres, which shift the whole curve and are what
 * most real filters actually use.
 */
export function getL3P32Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P32 gave a rule and named the place it fails: **the settling speed goes as the square of the size -- and that begins to break down below about a micrometre, where the air stops behaving like a smooth fluid.**\n\nIt is worth being precise about why. The size-squared rule treats air as a continuous substance that a particle has to push out of the way, like syrup. Air is not continuous. It is separate molecules with gaps between them, and at room temperature a molecule travels about **0.07 micrometres** between collisions.\n\nSo compare that with the particle:\n\n| **particle** | **compared with the gaps between molecules** |\n| --- | --- |\n| 10 micrometres | **140 times bigger** -- the air is effectively smooth |\n| 1 micrometre | 14 times bigger -- beginning to notice |\n| **0.1 micrometres** | **about the same size as the gaps** |\n\nAt the bottom of that table the particle is no longer pushing a fluid aside. **It is threading between molecules**, meeting far less resistance than the rule assumes, so it falls **faster** than size-squared predicts. That correction has a name -- **slip** -- and it means the smallest particles are not quite as slow as L2P32 said.\n\nBut there is a second effect, and it is the one that matters. Those molecular hits do not arrive evenly. A big particle is struck from all sides at once and the unevenness averages away; a small particle is struck few enough times that the imbalance shows, and **it gets knocked about**. The smaller it is, the harder it is knocked, and this random wandering is called **Brownian motion**.\n\nYour dials are **Particle Size**, in micrometres, and **Air Speed Through the Filter**, in centimetres per second.\n\nNow the question. An air filter is a mat of fibres with gaps far larger than the particles it catches -- the gaps are tens of micrometres across. **So which size is hardest for it to catch?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'middle', label: "A middling size — the big ones crash into fibres and the small ones wander into them, so there must be a size in between that does neither.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'smallest', label: "The smallest — the gaps are far bigger than the particles, so the tiniest ones slip through the holes most easily.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**That is the sieve picture, and an air filter is not a sieve.** The gaps between its fibres are **tens of micrometres** wide -- vastly bigger than anything it is trying to catch. If it worked by blocking, a HEPA filter would catch nothing at all.\n\nIt is worth saying plainly, because the curriculum has taught the sieve model and taught it correctly. **P36 described water filtration as a size contest in which the smallest germs win**, and for a water filter that is exactly right: the holes do the work, and anything smaller than a hole goes through. **For air it is the wrong model entirely.** An air filter does not block particles. It **collides** with them.\n\nAnd there are two completely different ways to collide, which is where the answer comes from.\n\n**A large particle cannot turn.** Air flowing past a fibre curves around it; a heavy particle carries straight on and hits the fibre. This is **impaction**, and it gets stronger the bigger and faster the particle is.\n\n**A small particle cannot go straight.** Brownian motion knocks it off course thousands of times as it passes, so it wanders sideways, and the wandering is very likely to put it against a fibre. This is **diffusion**, and it gets stronger the **smaller** the particle is.\n\n| **mechanism** | **catches** | **gets stronger when** |\n| --- | --- | --- |\n| **Impaction** | the big ones | bigger, faster |\n| **Diffusion** | the small ones | smaller, slower |\n\n**Read the two rows and the answer is unavoidable.** One mechanism fails as you go down in size and the other fails as you go up. **Somewhere between them is a size that neither catches well** -- too light to crash into anything, too heavy to be knocked about much.\n\nThere is nothing special about that size except that it is in the gap between two mechanisms. **And that is where a filter is weakest.**",
            options: [
                { id: 'cont', label: "Where is it?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**At about 0.3 micrometres -- and it has a name, because filter engineers care about nothing else.**\n\nThe reasoning is the one you gave, and it is worth setting out as two mechanisms rather than one. **An air filter is not a sieve.** Its gaps are tens of micrometres wide, far larger than anything it catches, so if it worked by blocking it would catch nothing. It works by **collision**, and there are two unrelated ways to collide:\n\n**A large particle cannot turn.** Air curves around a fibre; a heavy particle carries straight on and hits it. That is **impaction**, stronger the bigger and faster the particle.\n\n**A small particle cannot go straight.** Brownian motion knocks it sideways thousands of times as it passes, and the wandering lands it on a fibre. That is **diffusion**, stronger the **smaller** and **slower** the particle.\n\n| **mechanism** | **catches** | **stronger when** |\n| --- | --- | --- |\n| **Impaction** | the big ones | bigger, faster |\n| **Diffusion** | the small ones | smaller, slower |\n\n**One fails going down in size and the other fails going up**, so there is a size between them that neither handles well. The frame of reference, before the number: **size** is the particle's diameter, **air speed** is measured through the face of the filter, and **penetrating** means getting through the filter rather than merely staying airborne.\n\n| **size** | **impaction** | **diffusion** | **caught overall** |\n| --- | --- | --- | --- |\n| 5 micrometres | **strong** | negligible | **easily** |\n| 1 micrometre | weak | weak | poorly |\n| **0.3 micrometres** | **very weak** | **weak** | **worst of all** |\n| 0.1 micrometres | negligible | **strong** | well |\n| 0.01 micrometres | negligible | **very strong** | **easily** |\n\nThat worst case is the **most penetrating particle size**, and it explains something that looks like a marketing oddity. **A HEPA filter is rated at 0.3 micrometres** -- 99.97% caught at that size. People read it as a limit, as though the filter cannot manage anything smaller.\n\n**It is the opposite.** 0.3 micrometres is the **hardest** size, so a guarantee there is a guarantee everywhere. **The filter catches 0.01 micrometre particles better than the size it is advertised for.**",
            options: [
                { id: 'work', label: "What does the air speed do?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**It pulls the two mechanisms in opposite directions, so it moves the weak point as well as deepening it.**\n\nGo back to the two rows. **Impaction** needs the particle to be unable to turn, which is easier at **high** speed. **Diffusion** needs time -- the particle has to wander far enough sideways to meet a fibre while it is passing one, and at high speed it is past before it can. So:\n\n| **air speed** | **impaction** | **diffusion** |\n| --- | --- | --- |\n| Slow | weaker | **much stronger** |\n| Fast | **stronger** | weaker |\n\nAnd because diffusion is the mechanism that fails first as particles grow, weakening it shifts the weak point **towards smaller sizes**:\n\n| **air through the filter** | **hardest size to catch** |\n| --- | --- |\n| **6 cm/s**, a fan on low | about **0.30 micrometres** |\n| **20 cm/s**, a fan on high | about **0.13 micrometres** |\n\nThat is a small shift and it comes with a much larger effect. **Overall capture at the weak point is markedly better at the low speed**, because diffusion gains more from the extra time than impaction gains from the extra speed.\n\nWhich produces a genuinely useful piece of advice, and it is the opposite of the instinct. **A purifier on its lowest setting cleans the air it handles better than the same purifier on its highest.**\n\nNot the room, though, and the distinction matters. The machine on high moves far more air per minute, so it may still clear a room faster overall -- it just captures a smaller fraction of each pass. **Catching a larger share of less air, or a smaller share of more air**, and which wins depends on the room.\n\n**The honest answer is that quiet is usually better than it sounds.** A machine run on low all night cleans more air than the same machine on high for an hour, and it catches a higher share of what passes through it while doing so.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "L2B32 tabulated the share of inhaled particles reaching the alveoli: **1%** at 20 micrometres, **5%** at 10, **30%** at 2.5 -- and then **22%** at 1 micrometre and **15%** at 0.5.\n\nIt called that a peak and did not explain it.\n\n**Why does the share fall below 2.5 micrometres?**",
            options: [
                { id: 'right', label: "Because a lung is a filter with the same two mechanisms — below the peak the particles are light enough to follow the air back out, and further down still, diffusion starts catching them on the airway walls.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'exhaled', label: "Because very small particles are simply breathed back out again, and nothing catches them anywhere in the body.", nextNodeId: 'math_wrong' },
                { id: 'nose', label: "Because the nose becomes more effective at smaller sizes, so fewer of them get past it.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**A lung is an air filter made of wet tubes, and it has exactly the same minimum for exactly the same reason.**\n\nThat is the unification worth taking from this lesson. The alveolar share in L2B32's table was not a biological curiosity -- it is the same curve, measured in a different filter:\n\n| | **an air filter** | **a lung** |\n| --- | --- | --- |\n| Catches the big ones by | **impaction** on fibres | **impaction** at airway branches |\n| Catches the small ones by | **diffusion** onto fibres | **diffusion** onto airway walls |\n| Weakest at | about **0.3 micrometres** | about **0.3 to 0.5 micrometres** |\n\nSo a particle near 0.3 micrometres is **the one most likely to be breathed in and straight back out again**, which is the half the *simply breathed out* answer gets right. But it does not stop there. **Below about 0.1 micrometres diffusion takes over in the lung too**, and the particles start being deposited again -- high in the airways this time, where the escalator can reach them.\n\nWhich leaves a real and slightly unsettling consequence. **There is a size that is maximally good at getting into you and staying -- about 2.5 micrometres -- and a different size that is maximally good at not being caught by anything at all, about 0.3.** They are not the same size, and most discussion of air pollution talks as though there were one scale from safe to dangerous.\n\nAnd the *nose gets better at small sizes* answer has it backwards throughout. The nose works by impaction, catching things that cannot turn the sharp corner behind the nostril -- so it is excellent at 20 micrometres (hence the 1% row) and progressively worse as particles shrink. **Every filter in this subject is worst in the middle, and the nose is no exception.**",
            options: [
                { id: 'retry', label: "A lung is a filter with the same minimum.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture draws the two mechanisms as **two curves on one axis** -- impaction falling away to the left, diffusion falling away to the right -- with the total capture drawn beneath them and the weak point marked where the total is lowest.\n\nThings worth doing:\n\n- Start at **6 cm/s**, a fan on low. Find the lowest point of the total: it sits at about **0.30 micrometres**, with both mechanisms feeble there\n- Now sweep **Particle Size** up to **5 micrometres**. Impaction climbs steeply and the total with it. **The big ones are easy**, which is the opposite of the sieve intuition\n- Sweep the other way instead, down to **0.01 micrometres**. Diffusion climbs steeply and the total climbs too. **The smallest ones are also easy** -- easier than the size the filter is advertised for\n- Which is the reversal worth sitting with. **Below 0.3 micrometres, smaller is easier to catch.** P36 said the smallest germs win the size contest, and for a water filter they do. **In air they lose**\n- Now take **Air Speed Through the Filter** up to **20 cm/s**. Watch the two curves move apart: impaction rises, diffusion drops, and the weak point slides left to about **0.13 micrometres** and gets **deeper**\n- Which is the practical finding. **The fan on low catches a larger share of what passes through it** -- it does not move as much air, but it misses less of it\n- And find the size where the two curves **cross**. That is not the weak point; the weak point is where their **sum** is lowest, and the two are close but not the same. Worth noticing, because it is the sum the filter is judged on",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A manufacturer advertises a filter as **removing particles down to 0.1 micrometres**, and says this is better than a HEPA filter, which is **only rated at 0.3**.\n\nThe numbers are both true.\n\n**What is wrong with the comparison?**",
            options: [
                { id: 'mpps', label: "It treats 0.3 as a floor when it is the hardest size — so a rating quoted at 0.1 is a claim about an easier size, and says nothing about how the filter performs at 0.3.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'fine', label: "Nothing — 0.1 is a smaller number than 0.3, so a filter rated there really is catching finer particles.", nextNodeId: 'checkpoint_wrong' },
                { id: 'neither', label: "Both are meaningless, because no filter can have a size limit when its gaps are tens of micrometres wide.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**It is a rating quoted at an easier size, sold as a rating at a harder one.**\n\nThe whole sales pitch rests on reading 0.3 micrometres as a **floor** -- the smallest thing the filter can manage. It is not a floor. It is the **worst point on the curve**, and a filter is tested there precisely because nothing else is harder:\n\n| **quoted at** | **what the claim actually covers** |\n| --- | --- |\n| **0.3 micrometres** | the **hardest** size, so everything else is better |\n| **0.1 micrometres** | an easier size, where **diffusion is already helping** |\n| 1 micrometre | easier again |\n| 5 micrometres | nearly trivial |\n\n**A filter could be excellent at 0.1 and poor at 0.3**, and a 0.1 rating would not reveal it. The standard chose 0.3 so that one number bounds the whole curve -- which is exactly what a specification is for.\n\nAnd the *both meaningless* answer overcorrects in an interesting way. It is quite right that an air filter has no size limit in the sieve sense, and wrong to conclude the numbers say nothing. **They are not limits; they are test conditions** -- the size at which the quoted percentage was measured. Read that way they are perfectly meaningful, and comparing two of them means first checking they were measured at the same size.\n\nSo the question to ask a manufacturer is not how small a number they quote. **It is what percentage they achieve at 0.3 micrometres** -- and a company quoting a different size may be choosing the question it can answer best.\n\nThis is the same shape as L2P32's checkpoint, where an air cleaner was rated down to 10 micrometres and guaranteed the half of the problem that settles itself. **Both ratings are true statements chosen to flatter.** The difference is that this one takes a real finding -- the 0.3 micrometre minimum -- and inverts its meaning.",
            options: [
                { id: 'retry', label: "0.3 is the hardest size, not the smallest.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Exactly -- the claim is measured at an easier size and sold as a harder one.**\n\n| **quoted at** | **what the claim actually covers** |\n| --- | --- |\n| **0.3 micrometres** | the **hardest** size, so everything else is better |\n| **0.1 micrometres** | an easier size, where **diffusion is already helping** |\n| 1 micrometre | easier again |\n| 5 micrometres | nearly trivial |\n\n**A filter could be excellent at 0.1 and poor at 0.3**, and a rating quoted at 0.1 would never show it. The standard picked 0.3 so that a single number bounds the entire curve.\n\nSo these figures are **test conditions, not limits**, and comparing two of them means first checking they were measured at the same size. The question worth asking is **what percentage is achieved at 0.3 micrometres** -- and a company quoting some other size may be choosing the question it can answer best.\n\nIt is the same shape as L2P32's air cleaner rated down to 10 micrometres, which guaranteed the half of the problem that settles itself. **Both ratings are true statements chosen to flatter**, and this one works by taking a real result and inverting what it means.\n\nAnd that is the quiet lesson of the whole Big Idea's physics. **Every number in this subject has a size attached to it**, and the size is doing most of the work. PM10 and PM2.5, a filter's 0.3, a settling speed, a deposition share -- none of them means anything on its own. **Strip the size off and what is left is not a simplification; it is a different claim.**",
            options: [
                { id: 'disc', label: "Every number here has a size attached!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out where L2P32's rule fails, and that the failure makes the smallest particles the easiest to catch.**\n\n- The size-squared rule treats air as a smooth fluid. **It is separate molecules**, travelling about **0.07 micrometres** between collisions -- so a 10 micrometre particle sees something smooth, and a **0.1 micrometre** one is the size of the gaps\n- Down there a particle threads between molecules instead of pushing fluid aside, meeting less resistance and falling **faster** than the rule predicts. That correction is **slip**\n- And the molecular hits arrive **unevenly** on something that small, so it is knocked about -- **Brownian motion** -- and the knocking gets harder as the particle shrinks\n- **An air filter is not a sieve.** Its gaps are tens of micrometres wide, so if it worked by blocking it would catch nothing. **P36's water filter genuinely is a sieve** and *the smallest germs win*; for air that model is exactly wrong\n- It catches by **collision**, two unrelated ways. **Impaction**: a large particle cannot turn, so it carries straight on into a fibre while the air curves around. **Diffusion**: a small particle cannot go straight, so Brownian motion wanders it into a fibre\n- **One mechanism fails going down in size and the other going up**, so there is a size that neither handles -- too light to crash, too heavy to be knocked about. That is the **most penetrating particle size**, about **0.3 micrometres**\n- **Which is why a HEPA filter is rated at 0.3.** It is not a floor, it is the **hardest** size, so a guarantee there is a guarantee everywhere -- and the filter catches 0.01 micrometre particles **better** than the size it advertises\n- **So below 0.3 micrometres, smaller is easier**, which reverses Level 1's *smaller means harder to remove* completely\n- **Air speed moves the weak point as well as deepening it.** Impaction wants speed; diffusion wants **time**. At 6 cm/s the worst size is about **0.30 micrometres**, at 20 cm/s about **0.13** -- and capture at the weak point is markedly better slow\n- **So a purifier on low catches a larger share of what passes through it than the same machine on high**, though on high it handles more air. Catching more of less, or less of more -- **and quiet is usually better than it sounds**\n- **And it explains L2B32's peak.** A lung is an air filter made of wet tubes, with impaction at the branches and diffusion onto the walls, so it has the **same minimum** at about 0.3 to 0.5 micrometres. The alveolar share fell below 2.5 micrometres for this reason and not a biological one\n- Which leaves an uncomfortable pair of facts: **the size best at getting in and staying is about 2.5 micrometres, and the size best at not being caught by anything is about 0.3.** They are not the same size, and most talk about air pollution assumes a single scale from safe to dangerous\n- **Every number in this subject has a size attached**, and the size does most of the work -- so a rating quoted at 0.1 micrometres instead of 0.3 is a true statement about an easier question\n- **Still standing:** the two mechanisms are reasoned out here but **their relative strength is measured**, so where exactly the minimum falls is an experimental result rather than a derived one. The filter is treated as **clean fibres**, when a loaded filter catches better and flows worse -- which means a filter's performance changes as it is used, in the helpful direction. And nothing here covers **electrically charged fibres**, which attract particles regardless of size and shift the whole curve; most real filters use them, and they lose their charge over months, which is why a filter can quietly get worse while looking identical.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Physics Complete -- How Does Air Quality Affect Breathing?**\n\nL2P32 said its rule failed below a micrometre and left it there. This one goes below, and finds the intuition of the whole subject reversed.\n\n**Summary Table:**\n| | L2P32 and P36 said | L3P32 says |\n| --- | --- | --- |\n| Air is | a smooth fluid | **molecules**, with 0.07 micrometre gaps |\n| Below a micrometre | the rule fails | the particle **slips between** molecules |\n| What the hits do | -- | knock it about: **Brownian motion** |\n| A filter is | a **sieve** (P36, for water) | **not a sieve** -- gaps are tens of micrometres |\n| How it catches big ones | -- | **impaction**: they cannot turn |\n| How it catches small ones | -- | **diffusion**: they cannot go straight |\n| So the hardest size is | the smallest | **about 0.3 micrometres**, in the middle |\n| Why HEPA says 0.3 | implied: a limit | the **hardest** size, so it bounds the curve |\n| Smaller than that | harder | **easier** |\n| Faster air | -- | weak point **deeper** and **smaller** |\n| L2B32's peak | unexplained | **a lung is a filter with the same minimum** |\n\n**What comes next:** L2C32 found that ground-level ozone is assembled hours downwind, and admitted it could not say **why adding exhaust lowers ozone in one place and raises it in another**. L3C32 opens the cycle the sunlight is actually driving, and finds something that should be impossible: **the cycle makes no ozone at all.**\n\n**The one line to remember:** an air filter is not a sieve but a thing to crash into, and because big particles crash by being unable to turn while small ones crash by being unable to go straight, both mechanisms are weakest at about three tenths of a micrometre -- which is why a HEPA rating quotes that size rather than a smaller one, why the smallest particles of all are the easy ones, and why your lungs have a gap at the same place for the same reason.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
