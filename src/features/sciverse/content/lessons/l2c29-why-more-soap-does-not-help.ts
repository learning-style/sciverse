import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 29, chemistry.
 *
 * C29 said strength and contact time together destroy a pathogen on a surface. The
 * simplification in that is STRENGTH: it leaves a learner thinking more soap, or
 * stronger soap, is a lever. This counts it and finds it is not.
 *
 *   soap molecules to wrap one virus = virus surface area / area one head covers
 *
 * A 100 nm virus has 4 x pi x 50^2 = 31,416 nm2 of surface, and a soap head covers
 * about 0.5 nm2, so about 63,000 molecules wrap one virus. One drop of hand soap holds
 * about 1 x 10^19 soap molecules, so a single drop can wrap 1.6 x 10^14 viruses --
 * against the roughly 1 x 10^6 on a pair of hands. A surplus of about 160 million to
 * one. So the quantity of soap is never the binding constraint; where the soap IS
 * decides everything, which is why the advice is twenty seconds and between the
 * fingers rather than more squirts.
 *
 * The chemistry is the two-ended molecule and the fat layer it attacks, and the limit
 * is structural rather than quantitative: a germ with no fat layer -- norovirus -- is
 * not broken open by alcohol gel at any strength, because there is nothing there to
 * break. Soap and water still work on it, by lifting it off rather than wrecking it.
 *
 * Frame of reference stated: the count is molecules needed to COVER one virus once,
 * the 10^6 is what a pair of hands carries after ordinary use, and 'covered' means the
 * share of the skin's area the lather actually reaches.
 *
 * Still standing: the 0.5 nm2 per head and the 10^19 per drop are measured averages,
 * not derived here; viruses are not all 100 nm; and the lesson counts whether soap
 * REACHES a germ, never how long the breaking takes -- which is the whole of the
 * twenty seconds, and is not modelled.
 */
export function getL2C29Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "C29 said that **strength** and **contact time** together destroy a germ. One of those two is doing almost no work, and this lesson finds out which.\n\nStart with what soap actually is, because it explains everything that follows. **A soap molecule has two ends that want opposite things.**\n\n- One end is the **head**, and it is **water-liking** -- it is comfortable surrounded by water\n- The other end is a long **tail**, and it is **fat-liking** -- it will not mix with water at all, and would far rather be in grease\n\nNothing else in your kitchen is built like that. It is why soap can do a job neither water nor oil can do alone.\n\nNow the target. Many of the viruses that make you ill -- flu, and the one that closed the schools -- are wrapped in a **fat layer**: a thin skin of fatty molecules, two molecules thick, holding the whole thing together. It is the virus's outer wall.\n\n**And a soap tail fits straight into it.** The tails push in among the fatty molecules, prise them apart, and the wall comes to pieces. Then the soap molecules gather round each fatty fragment with their **tails pointing inwards and their water-liking heads pointing out**, making a tiny ball called a **micelle** -- and because the outside of that ball is water-liking, water can carry it away down the drain.\n\n**So soap does not poison a germ. It takes its wall apart and then lifts the wreckage off your skin.**\n\nYour dials are **Drops of Soap** and **Share of the Hand Covered**.\n\nBefore you touch them: if you use five drops instead of one, do you break five times as many viruses?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'enough', label: "Probably not — one drop may already hold far more soap molecules than there are viruses to wrap.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'more', label: "Yes — five times the soap means five times the molecules, so five times the work gets done.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "Five times the soap really is five times the molecules. The question is whether the extra ones have anything to do.\n\nThink about what happens at the end of a wash. If every virus on your hands already has soap molecules around it, then the next molecule to arrive finds nothing left to wrap. It goes down the drain unused. **Extra soap beyond that point is not extra cleaning, it is extra soap** -- it cannot help, because there is nothing left for it to do.\n\nSo the honest question is not *how much soap is there* but *how much is needed*. And that is countable, because we know how big a virus is and how big a soap molecule is.\n\nThis is a useful habit with any amount: before asking whether you have more, work out **how much the job takes**. Sometimes the answer is that you had far too much all along -- and then the thing that matters is somewhere else entirely.",
            options: [
                { id: 'cont', label: "So how much does the job take?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "To wrap something, you have to cover its surface. So count the surface, and count what one molecule covers.\n\nA flu virus is a ball about **100 nanometres** across. A **nanometre** is a millionth of a millimetre -- so a hundred of them is still ten thousand times thinner than a hair.\n\nThe surface of a ball is 4 x pi x radius squared, and the radius is half of 100, so:\n\n**surface of one virus = 4 x pi x 50 nm x 50 nm = 31,416 nm2**\n\nA soap molecule's head takes up about **0.5 nm2** where it sits. So:\n\n**soap molecules to wrap one virus = 31,416 nm2 / 0.5 nm2 = about 63,000**\n\nCheck the units: square nanometres divided by square nanometres **cancel**, and what is left is a plain count, which is right -- the answer is a number of molecules, not an area.\n\nSixty-three thousand sounds enormous. Now count what you have. **One drop of hand soap holds about 1 x 10^19 soap molecules** -- that is a 1 with nineteen noughts after it, and it is a measured figure rather than one worked out here.\n\n**viruses one drop can wrap = 1 x 10^19 / 63,000 = about 1.6 x 10^14**\n\nA hundred and sixty million million viruses, from one drop.\n\n**And how many are on your hands?** After an ordinary morning, something like **1 x 10^6** -- a million. So:\n\n**1.6 x 10^14 / 1 x 10^6 = about 160 million**\n\n**You are carrying one hundred and sixty million times more soap than the job needs.** The condition on all of this: it assumes the soap can actually reach the virus. Which is the whole of the rest of the lesson.",
            options: [
                { id: 'work', label: "So what is actually in short supply?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Nothing about the soap. What runs short is where you put it.**\n\nSoap only wrecks a virus it touches. A virus in a crease the lather never reached is as intact at the end of the wash as it was at the start -- and 160 million times more soap in the room makes no difference to it at all.\n\nSo the number that matters is the **share of the hand covered**: how much of the skin's area the lather actually reaches. Both hands together are about 400 square centimetres of skin, and it is not flat -- there are fingertips, nail edges, thumbs, and the webs between the fingers.\n\n**germs left behind = germs you started with x share of the hand NOT covered**\n\nStart with a million germs spread evenly, and:\n\n| **covered** | **not covered** | **germs left** |\n| --- | --- | --- |\n| 50% | 50% | **500,000** |\n| 70% | 30% | **300,000** |\n| 85% | 15% | **150,000** |\n| 95% | 5% | **50,000** |\n| 100% | 0% | **0** |\n\nThe frame of reference matters here: *covered* means the share of the **area**, not the share of the time or the amount of soap.\n\n**Fifteen per cent is the realistic figure for a quick wash.** Watch anyone at a sink: palms get rubbed together thoroughly, and thumbs, fingertips and the webs between fingers get missed. Those are the parts that touch things.\n\nSo the published advice reads exactly as this arithmetic predicts. **Nobody is told to use more soap.** They are told to cover the backs of the hands, between the fingers, the thumbs and the fingertips -- and to keep going for twenty seconds. **Every word of it is about reach, not quantity.**",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "Two people wash their hands. Both start with a million germs.\n\n**Ali** uses **one drop** of soap and covers **95%** of his hands.\n**Beth** uses **eight drops** and covers **60%**.\n\nWho has fewer germs left, and roughly how many?",
            options: [
                { id: 'ali', label: "Ali, with about 50,000 left against Beth's 400,000 — the extra soap had nothing to do.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'beth', label: "Beth, because eight times the soap wraps eight times as many germs.", nextNodeId: 'math_wrong' },
                { id: 'same', label: "About the same — Beth's extra soap makes up for the places she missed.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "Count what each person's soap had to do.\n\n**Ali's one drop** can wrap 1.6 x 10^14 viruses and meets about 950,000 of them. It wraps every single one and has essentially all of itself left over.\n\n**Beth's eight drops** can wrap 1.3 x 10^15 and meet about 600,000. Same story: every germ it touches is wrapped, with a ludicrous surplus.\n\nSo both of them wrapped **everything the lather reached**, and the only difference between them is what the lather reached:\n\n**Ali: 1,000,000 x 5% = 50,000 left**\n**Beth: 1,000,000 x 40% = 400,000 left**\n\n**Beth is eight times better supplied and eight times worse off.**\n\nAnd there is no amount of soap that rescues her, which is the point worth keeping. If the thing you are adding is already in surplus, **adding more of it changes nothing at all** -- not a little, nothing. Her missed 40% needs a different action, not a bigger dose.",
            options: [
                { id: 'retry', label: "Coverage decides it; the soap was never short.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is a pair of hands divided into **one hundred patches** of skin, fifty on each, with a germ on every patch. The lather spreads across them as you turn the dial, and a patch the lather never reaches keeps its germ and stays red. So the count of red patches **is** the percentage missed.\n\nThings worth doing:\n\n- Put **Share of the Hand Covered** at 100% and then sweep **Drops of Soap** from 1 to 10. **Nothing happens.** No germs left at any setting, and the drawing does not change. That is the lesson, and the dial is there so you can see it do nothing\n- Now hold the soap at one drop and move the coverage instead. Every step changes the count, and the uncovered patches stay lit up on the hands\n- Look at **where** the uncovered patches are. They are the thumbs, the fingertips and the webs -- which is the published advice, arrived at by arithmetic rather than by being told\n- Set coverage to 85%, which is a normal quick wash, and read the bar: **150,000 germs left out of a million**. A thorough wash at 98% leaves 20,000\n- Try one drop at 95% against ten drops at 60%, and watch the better-supplied hand lose",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Norovirus** is the germ behind winter vomiting outbreaks on ships and in schools. It has **no fat layer** -- its outer coat is made of protein, packed tight, with nothing fatty in it at all.\n\nAlcohol hand gel works by wrecking fat layers. Hospitals still insist on **soap and water** for norovirus, and say the gel is not enough.\n\nWhy does soap and water still work when the gel does not?",
            options: [
                { id: 'lift', label: "Because soap and water lift the germ off and rinse it away — it does not need to break anything open.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'stronger', label: "Because soap is stronger than alcohol gel, so it gets through the protein coat.", nextNodeId: 'checkpoint_wrong' },
                { id: 'longer', label: "Because you use soap for longer, and enough time breaks any coat.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "Soap is not stronger, and no length of time will do it either. **Soap cannot break a protein coat at all** -- that is not what a fat-liking tail does.\n\nLook again at the two things soap was doing in the first paragraph of this lesson, because they are separate jobs:\n\n| | what it does | needs a fat layer? |\n| --- | --- | --- |\n| **Breaking** | tails prise the fat layer apart | **yes** |\n| **Lifting** | heads face the water, so the whole thing rinses off | **no** |\n\nAgainst flu, soap does both. Against norovirus it does **only the second**, and the second is enough -- because a germ going down the drain is as harmless as a germ in pieces. **It does not have to be destroyed. It has to be somewhere else.**\n\nAnd that is exactly what alcohol gel cannot do. Gel is rubbed in and left to dry: **there is no rinse**. It breaks fat layers very well, and then whatever it broke stays on your hands, along with everything it did not break. For norovirus, nothing was broken and nothing was removed.\n\n**This is the difference between a chemical that destroys and a liquid that carries away**, and it is why a sink beats a dispenser whenever hands are actually dirty.",
            options: [
                { id: 'retry', label: "Lifting it off is a separate job, and it needs no fat layer.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and it reveals that soap was doing two jobs all along.**\n\n**Breaking** needs the fat layer: the tails slide in and the wall falls apart. **Lifting** needs nothing but the two ends -- tails to the dirt, heads to the water -- and it works on anything, fat layer or not.\n\nAlcohol gel can only do the first, and then has no way to remove what is left, because it dries rather than rinses. So:\n\n| | **flu** (fat layer) | **norovirus** (no fat layer) |\n| --- | --- | --- |\n| **Soap and water** | broken **and** rinsed off | rinsed off |\n| **Alcohol gel** | broken, stays on the hands | neither |\n\n**Not enough is fixed by more of it; not able is fixed by nothing.** Gel against norovirus is not under-dosed -- it has no mechanism, and strength is beside the point. That is a different kind of failure from the one you can calculate your way out of.\n\nAnd notice how the whole lesson has gone. Two separate questions were asked about soap -- **is there enough** and **can it reach** -- and the answer was a surplus of 160 million to one, then a straightforward no.",
            options: [
                { id: 'disc', label: "The amount was never the question!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that C29's two levers are not two levers.**\n\n- A **soap molecule** has a **water-liking head** and a **fat-liking tail**, and nothing else in a kitchen is built that way\n- Many viruses, flu among them, are wrapped in a **fat layer** two molecules thick. Soap tails push in, prise it apart, then gather round the fragments as a **micelle** -- tails in, heads out -- so water carries them off\n- **So soap does not poison a germ.** It breaks the wall and lifts the wreckage\n- Counting the job: a 100 nm virus has **4 x pi x 50^2 = 31,416 nm2** of surface, a soap head covers about **0.5 nm2**, so **about 63,000 molecules wrap one virus**. Square nanometres over square nanometres cancel, leaving a count\n- One drop holds about **1 x 10^19** molecules, so it can wrap **1.6 x 10^14** viruses, against the **1 x 10^6** on a pair of hands: **a surplus of about 160 million to one**\n- **So strength and quantity are not levers at all.** What is left is **reach**: germs left behind = germs you started with x the share of the hand **not** covered. 85% covered leaves **150,000** of a million\n- Which is why the advice never mentions more soap, and names the **thumbs, fingertips and webs between the fingers** -- the places a quick wash misses, and the places that touch things\n- One drop at 95% beats eight drops at 60%: **50,000 left against 400,000**. **Eight times better supplied, eight times worse off**\n- And soap turns out to be doing **two** jobs. **Breaking** needs the fat layer; **lifting** needs only the two ends. **Norovirus** has a protein coat and no fat, so soap cannot break it -- and rinses it away anyway, because a germ down the drain is as harmless as a germ in pieces\n- **Alcohol gel breaks but cannot lift**, since it dries instead of rinsing. Against norovirus it does neither, and no strength fixes that: **not enough is mended by more; not able is mended by nothing**\n- **Still standing:** the 0.5 nm2 per head and the 10^19 per drop are measured averages, taken on trust here. Viruses are not all 100 nm. And this counts whether soap **reaches** a germ and never **how long the breaking takes** -- which is the entire content of the twenty seconds, and is not modelled at all.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Chemistry Complete -- How Do Diseases Spread and Stop?**\n\nC29 gave strength and contact time. Counting the molecules shows that one of the two was never in play.\n\n**Summary Table:**\n| | C29 said | L2C29 says |\n| --- | --- | --- |\n| What soap is | something that kills germs | a molecule with a **water-liking head** and a **fat-liking tail** |\n| What it does | destroys the pathogen | **breaks** the fat layer, then **lifts** the pieces off |\n| The wrapper | -- | a **micelle**: tails in, heads out, so water takes it |\n| Molecules per virus | -- | **31,416 nm2 / 0.5 nm2 = 63,000** |\n| In one drop | -- | **1 x 10^19**, enough for **1.6 x 10^14** viruses |\n| On a pair of hands | -- | about **1 x 10^6**: a surplus of **160 million to one** |\n| So the lever is | **strength** | **reach** -- the share of the hand covered |\n| 85% covered | -- | **150,000** germs left of a million |\n| No fat layer | -- | **norovirus**: soap lifts it, gel does nothing |\n\n**What ties this to the physics:** L2P29 found that the air decides how much germ arrives, and that the precaution people can see -- distance -- is not the one that works. Here the thing people reach for -- more soap -- is not the one that works either. **Twice now the visible lever has been the wrong one.**\n\n**The one line to remember:** a drop of soap carries a hundred and sixty million times more molecules than your hands have germs, so the only question soap leaves open is whether the lather ever reaches the thumb -- and against a germ with no fat layer soap stops destroying anything and simply washes it down the drain, which turns out to be just as good.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
