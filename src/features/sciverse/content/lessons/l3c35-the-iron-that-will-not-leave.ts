import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 35, chemistry. Mechanism + Limit.
 *
 * L2C35's finding was that making aluminium from ore is a REACTION -- 2Al2O3 -> 4Al + 3O2
 * by electrolysis, 14 kWh/kg -- while recycling it is a CHANGE OF STATE, 0.7 kWh/kg. Its
 * own still-standing line confessed the gap: "the 0.7 assumes the scrap arrives CLEAN --
 * which L2P35 showed is the hard part."
 *
 * The removal is to take L2C35's own sentence seriously. A change of state changes the
 * state and NOTHING ELSE. Every atom that went into the furnace is still in the melt.
 * So the question is which impurities a furnace can remove, and the answer comes straight
 * off the reactivity series:
 *
 *   an impurity leaves an aluminium melt by oxidising only if it wants oxygen MORE than
 *   aluminium does
 *
 * Aluminium is fifth in the series. Only K, Na, Ca and Mg are above it, so only those
 * burn off. Zn, Fe, Sn, Pb and Cu are all below, and the proof is thermite:
 * Fe2O3 + 2Al -> Al2O3 + 2Fe. Aluminium strips oxygen off iron oxide, so iron oxide
 * cannot exist in molten aluminium -- which means iron cannot be oxidised out of it.
 *
 * And it is the SAME fact that forced electrolysis in L2C35: aluminium sits above carbon,
 * so a blast furnace cannot win it from its ore. One fact, two consequences. L2C35 used
 * the first and never noticed it owned the second. Hard to win, impossible to clean.
 *
 * Quantity: the only control left is dilution. Can sheet allows 0.50% Fe. Mixed scrap
 * runs 0.95%, primary metal 0.05%, so 0.95x + 0.05(1-x) <= 0.50 gives x <= 50% exactly.
 * The melt is then 0.5 x 0.7 + 0.5 x 14 = 7.35 kWh/kg, so L2C35's 13.3 kWh saving becomes
 * 6.65 -- half of it -- and every kilogram of mixed scrap drags in a kilogram of primary.
 * The loop is open, and it is open for ever.
 *
 * The way out is not chemistry but logistics: can scrap kept apart is 0.45% Fe, under the
 * 0.50% limit on its own, so a can-only stream runs at 100% scrap and keeps the whole
 * saving. The separation L2C35 said was already paid for has to be paid for AGAIN, at
 * collection, and that is the only place it can be paid.
 *
 * Frame of reference: every percentage is a share by mass of the finished melt, and
 * "leaves" means leaves the metal, into the dross or the flue, not out of existence.
 *
 * Still standing: it treats iron as the only impurity that matters, when silicon, copper,
 * zinc and manganese all accumulate the same way and a real specification caps each of
 * them -- the arithmetic is the same each time but the limits interact. And it says
 * nothing about what happens to the rejected metal: scrap too dirty for can sheet is not
 * thrown away, it is cast into engine blocks, where 1% iron does no harm at all.
 */
export function getL3C35Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2C35's finding was a distinction, and it was the right one. Getting aluminium out of its ore is a **reaction** -- the metal is locked to oxygen as **Al₂O₃** and only electricity breaks the bond, **2Al₂O₃ → 4Al + 3O₂**, at **14 kWh** a kilogram. Melting scrap is a **change of state**, at **0.7**.\n\nIt also said what it was assuming: the 0.7 assumes the scrap arrives **clean**.\n\nThis lesson takes L2C35's own sentence more seriously than L2C35 did. A change of state changes **the state**. It does not change anything else.\n\nYour dials are **Iron in the Scrap** and **Share of Scrap in the Melt**, and the picture is a furnace full of molten aluminium at **660 °C**.\n\nStart with the question that follows from the distinction. A load of scrap goes in carrying a little iron, a little silicon, a little copper -- all of them mixed through the metal.\n\n**What does the melting do to them?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Nothing. Melting makes the metal liquid; every atom that went in is still there afterwards.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "The impurities separate out. Heavier things sink, lighter things float as scum, and the clean metal is drawn off the middle.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**That works for things floating in a liquid. Not for things dissolved in it.**\n\nShake sand into water and it sinks, because the sand is still sand. Stir sugar in and it does not, because the sugar is now part of the liquid.\n\nIron in molten aluminium is the second case. It is **dissolved** -- iron atoms sitting among aluminium atoms, mixed at the scale of single atoms -- and nothing about standing still sorts them out. Molten aluminium holds a few per cent of iron quite happily.\n\nThere are three ordinary ways to get something out of a liquid, and look what each needs:\n\n| | **what it needs** | **aluminium** |\n| --- | --- | --- |\n| **boil it off** | a big gap in boiling point | aluminium boils at **2,470 °C** -- you would boil the metal first |\n| **filter it out** | the impurity to be solid | it is dissolved, atom by atom |\n| **burn it off** | the impurity to grab oxygen harder than aluminium does | that is the real question |\n\nThe first two are dead ends. The third is the whole of this lesson, and the answer to it is already on a page in your textbook.",
            options: [
                { id: 'cont', label: "Which impurities grab oxygen harder than aluminium does?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Almost none of them, and the reason is the one L2C35 already used.**\n\nThe frame of reference first: every percentage below is a share **by mass of the finished melt**, and **leaves** means leaves the metal -- into the oxide skin or up the flue -- not out of existence.\n\nThere is a furnace trick for cleaning metals, and it is old. Blow air through the melt, and whichever metal wants oxygen most turns to oxide, floats off as a skin and is raked away. It works because the elements can be put in order of how badly they want oxygen -- the **reactivity series**:\n\n**K, Na, Ca, Mg, Al, (C), Zn, Fe, Sn, Pb, (H), Cu, Ag, Au**\n\nNow find aluminium in it. **Fifth.** Only four common metals beat it, and the ones below it are everything you are trying to remove.\n\n| **impurity** | **in the series** | **does blowing air remove it?** |\n| --- | --- | --- |\n| magnesium | **above** Al | **yes** -- 2Mg + O₂ → 2MgO |\n| iron | below Al | no |\n| silicon | below Al | no |\n| copper, zinc | below Al | no |\n\nAnd there is a demonstration that makes it unarguable. Mix iron oxide with aluminium powder and light it:\n\n**Fe₂O₃ + 2Al → Al₂O₃ + 2Fe**\n\nThat is **thermite**, and it runs hot enough to weld railway tracks. The aluminium takes the oxygen **off** the iron. Which means iron oxide cannot survive in molten aluminium at all: the instant any formed, the surrounding aluminium would pull its oxygen away and hand the iron back.\n\n**So iron cannot be oxidised out of aluminium, and the reason is that aluminium is better at being oxidised.**\n\nThat is the same sentence L2C35 needed. Aluminium sits **above carbon**, so a blast furnace cannot pull it out of its ore the way it pulls out iron -- so electrolysis is needed, and so the 14 kWh. One fact about where aluminium sits in the series, and **two** consequences: **hard to win, and impossible to clean.** L2C35 used the first half and never noticed it owned the second.",
            options: [
                { id: 'burn', label: "Does anything leave the furnace at all?", nextNodeId: 'burnoff' },
                { id: 'work', label: "Then what can a plant actually do about the iron?", nextNodeId: 'worked' }
            ]
        },

        burnoff: {
            id: 'burnoff',
            speaker: 'AI',
            content: "**Yes -- and it is exactly the wrong things.**\n\nTwo things leave a holding furnace, and a plant pays for both.\n\n**The magnesium you paid for.** A can lid is alloy 5182, about **4% magnesium**, and magnesium is above aluminium in the series. So in an open furnace it oxidises first:\n\n**2Mg + O₂ → 2MgO**\n\nThe magnesium is an **alloying element** -- it is in there on purpose, to make the lid stiff enough to hold a ring pull. Burning it off does not clean the metal, it degrades it, and the magnesium has to be bought back in and added at the end.\n\n**And some of the aluminium itself.** The melt's surface is always oxidising:\n\n**4Al + 3O₂ → 2Al₂O₃**\n\nThat skin is called **dross**, and raking it off takes metal with it -- between **2% and 10%** of everything charged into the furnace, depending on how finely divided the scrap is. Shredded foil is the worst: it is nearly all surface.\n\nSo put the two together with the iron and the furnace's score reads:\n\n| | |\n| --- | --- |\n| **removes** | the magnesium you wanted, and 2-10% of the metal |\n| **keeps** | all of the iron, silicon, copper and zinc |\n\n**A furnace removes what you wanted and keeps what you did not**, and both halves of that are the reactivity series read in the two directions.",
            options: [
                { id: 'back', label: "So what can be done about the iron?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**One thing only. You cannot take the iron out, so you put clean metal in beside it.**\n\nThat is **dilution**, and it is arithmetic rather than chemistry. Three numbers set it up:\n\n| | **iron, by mass** |\n| --- | --- |\n| mixed scrap -- frames, castings, cable, cans together | **0.95%** |\n| primary metal, straight from electrolysis | **0.05%** |\n| what can sheet is allowed to contain | **0.50%** |\n\nWhy 0.50%? Because iron is almost insoluble in **solid** aluminium -- about 0.05% -- so as the melt freezes, the excess is thrown out as crystals of **Al₃Fe**, and those crystals grow as **needles** along the boundaries between grains. A needle in a sheet is a crack that has already started, which is L3P23's subject: the sheet tears when it is drawn into a can.\n\nNow blend. Call **x** the share of the melt that is scrap:\n\n**0.95x + 0.05(1 - x) ≤ 0.50**\n\n0.90x ≤ 0.45, so **x ≤ 0.50**.\n\n**Half.** At best half the furnace can be mixed scrap, and the other half has to be metal that has just cost 14 kWh a kilogram to make.\n\nSo L2C35's saving has to be worked out again:\n\n| | **kWh per kg** |\n| --- | --- |\n| all primary | 14 |\n| L2C35's figure, all scrap | 0.7 |\n| **half and half** | 0.5 x 0.7 + 0.5 x 14 = **7.35** |\n\nSo the melt **saves 6.65 kWh** a kilogram where L2C35 had **13.3 saved** -- **exactly half**, because the forced share is exactly half.\n\nAnd read the same number the other way round, because this is the form that matters:\n\n**every kilogram of mixed scrap drags in a kilogram of primary metal with it**\n\nWhich is not a closed loop. It is a loop with a pipe into it that can never be turned off.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A plant collects cans and nothing else, and keeps that stream apart from everything else in the yard.**\n\nCan-only scrap runs at **0.45% iron**. The limit for can sheet is still **0.50%**, and primary metal is still 0.05%.\n\n**What share of the melt can be scrap?**",
            options: [
                { id: 'right', label: "All of it. 0.45% is already under the 0.50% limit, so no dilution is needed at all and the melt can be 100% scrap.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'half', label: "About half again. 0.45 is only a little under 0.50, so most of the melt still has to be primary metal.", nextNodeId: 'math_wrong' },
                { id: 'ninety', label: "Around 90%, because the scrap is nine tenths of the way to the limit.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**All of it. 0.45% is under 0.50%, and that is the entire test.**\n\nThe primary metal in the blend is not there to be generous. It is there to pull an over-specification scrap **down** to the limit, and scrap already under the limit needs nothing pulling it anywhere. Put the numbers in and the inequality is satisfied at x = 1:\n\n0.45 x 1 + 0.05 x 0 = **0.45%**, and 0.45 ≤ 0.50.\n\nBoth wrong answers treat the limit as something you approach gradually -- *nine tenths of the way there, so nine tenths allowed*. A specification is not a dimmer switch. It is a **pass or fail at one number**, and 0.45 passes exactly as well as 0.05 does.\n\nSo compare the two streams, which are chemically **identical metal**:\n\n| | **iron** | **scrap allowed** | **kWh per kg** | **saving** |\n| --- | --- | --- | --- | --- |\n| mixed yard scrap | 0.95% | **50%** | 7.35 | 6.65 |\n| cans kept apart | 0.45% | **100%** | **0.70** | **13.30** |\n\n**Twice the saving, from a decision made at the kerb.** Nothing in the furnace differs. Nothing in the chemistry differs. The only difference is that in one case somebody kept two piles apart and in the other somebody did not.",
            options: [
                { id: 'retry', label: "Under the limit is under the limit.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is a crucible of **molten aluminium** at 660 C. The bar above it is the charge going in, dark for scrap and pale for new metal, in whatever proportion the second dial sets. The **iron** is drawn through the melt as dots, one dot for every **0.05%** -- so the **0.50%** limit for can sheet is exactly **ten dots**, and dots past the tenth are drawn red. The dots are the thing that cannot be removed, so none of them ever leaves the picture, however you set the dials. The gauge underneath is what the melt saves in energy, measured against making the same metal from ore.\n\nThings worth doing:\n\n- Set **Iron in the Scrap** to **0.95%**, mixed yard scrap, and push **Share of Scrap** up from zero. The iron bar climbs steadily and crosses the 0.50% limit at exactly **50%** scrap. Stop there and read the energy: **7.35 kWh/kg**\n- Keep going past 50% and watch what the readout says. The energy keeps falling -- that is the attraction -- but the melt is now **off specification**, and off-specification can sheet is not cheap can sheet, it is **not can sheet**\n- Now drop **Iron in the Scrap** to **0.45%**, the setting for cans kept apart, and run the scrap share all the way to **100%**. The iron bar never reaches the limit, and the energy lands on L2C35's **0.70 kWh/kg**. Same furnace, same metal, double the saving\n- Find the scrap figure at which the dilution stops helping at all. It is **0.05%**, the same as primary metal -- and at that point the two columns in the furnace are the same thing\n- Try the worst setting on the dial, **1.20% iron**, and work out the allowed share before you look: 1.20x + 0.05(1 - x) ≤ 0.50 gives **39%**, so **35%** passes and **40%** sits exactly on the limit. The dirtier the scrap, the more new metal each kilogram of it drags in -- which is the opposite of how recycling is usually described",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Aluminium is often called infinitely recyclable, and people mean something real by it: the metal itself never wears out.**\n\nThat is true. There is no number of melts after which aluminium atoms stop being aluminium. L2C35's whole point stands -- the metal in a can is already metal and nothing about throwing it away undid that.\n\nBut put the iron beside it. Iron goes in with every load and never comes out, and the loads keep coming.\n\n**What happens to a melt that is recycled over and over out of mixed scrap?**",
            options: [
                { id: 'climb', label: "The iron climbs with every cycle, so the metal eventually fails its specification and has to be used for something less demanding — the aluminium is fine and the alloy is not.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'settle', label: "It settles down. Each melt adds a little iron and loses a little in the dross, so after a few cycles the two balance.", nextNodeId: 'checkpoint_wrong' },
                { id: 'fine', label: "Nothing — that is what infinitely recyclable means. The iron is a tiny fraction and tiny fractions do not matter.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**It climbs, and the first answer is the interesting mistake.**\n\n*Each melt loses a little iron in the dross* sounds like a balance and is not one. The dross is mostly **Al₂O₃** -- it is the **aluminium** oxidising, as the furnace branch of this lesson showed. Raking it off removes aluminium and leaves the iron behind, so skimming makes the iron share go **up**, not down. The one process that removes mass preferentially removes the wrong mass.\n\nAnd *tiny fractions do not matter* is exactly what a specification denies. 0.50% is tiny. It is also the number at which **Al₃Fe** needles start tearing a can wall, so it is the number the sheet actually cares about.\n\nSo the honest picture of the loop looks like this:\n\n| | |\n| --- | --- |\n| the **aluminium** | never degrades -- genuinely infinite |\n| the **alloy** | degrades every cycle, because the impurities only add |\n| what can be done | dilute with primary, or keep the streams apart |\n\n**Infinitely recyclable is a claim about the element and not about the product**, and the two are not the same thing. A can is not aluminium. A can is alloy 3004 with a 5182 lid, and an alloy is a **recipe** -- it can be spoiled by adding to it even though nothing in it has worn out.",
            options: [
                { id: 'retry', label: "The element is fine; the recipe is not.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the distinction is the one worth carrying away: the element is infinitely recyclable and the alloy is not.**\n\nA can is not aluminium. It is **alloy 3004** with a **5182** lid, and an alloy is a recipe. A recipe can be spoiled by adding to it even though nothing in it has worn out -- and every impurity only ever adds, because the furnace cannot subtract.\n\nIt is worse than a slow drift, too. The **dross** is mostly Al₂O₃, so skimming removes **aluminium** and leaves the iron, which pushes the iron share **up**. The only process in the plant that removes mass removes the wrong mass.\n\nSo what actually happens to a stream of mixed scrap is **downgrading**, and the industry's word for it is honest:\n\n| **cycle** | **what it becomes** | **iron allowed** |\n| --- | --- | --- |\n| can sheet | thin, drawn, must not tear | **0.50%** |\n| extruded frames | pushed through a die, not drawn | about 0.7% |\n| **cast engine parts** | poured into a mould, never stretched | **1.0% and more** |\n\nThat last row is not a failure -- a casting genuinely does not mind the needles, because nothing is ever drawn thin. So the scrap is not wasted. It is **used once at each grade on the way down**, and the way down has an end: there is no grade below casting, and the casting scrap that comes back has nowhere left to go.\n\nWhich is why the way to keep aluminium at the top is not chemistry at all. **A can-only stream is 0.45% iron and needs no primary metal at any point**, so it stays can sheet for ever and keeps the whole 13.3 kWh saving.\n\nL2C35 said the separation was already paid for -- and it was, in the ore. **It has to be paid for a second time, at the bin**, and nothing in the furnace can pay it instead.",
            options: [
                { id: 'disc', label: "The second separation is the one that decides it!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that L2C35's own sentence was sharper than L2C35 realised: a change of state changes the state and nothing else.**\n\n- Every atom charged into the furnace is still in the melt. Iron in molten aluminium is **dissolved**, atom among atoms, so nothing settles, floats or filters -- and boiling it off would need **2,470 °C**, past the metal's own boiling point\n- That leaves **oxidation**, and an impurity only oxidises out of aluminium if it wants oxygen **more than aluminium does**. Aluminium is **fifth** in the reactivity series, so only K, Na, Ca and Mg are above it\n- The proof is **thermite**, **Fe₂O₃ + 2Al → Al₂O₃ + 2Fe**: aluminium strips oxygen off iron oxide, so iron oxide cannot exist in an aluminium melt -- and therefore **iron cannot be oxidised out**\n- **The same fact gave L2C35 its 14 kWh.** Aluminium sits above carbon too, so no furnace wins it from Al₂O₃ and electrolysis is required. One position in one series: **hard to win, and impossible to clean**\n- So the only control is **dilution**. Mixed scrap at 0.95%, primary at 0.05%, a 0.50% limit on can sheet: 0.95x + 0.05(1 - x) ≤ 0.50 gives **x ≤ 50%**\n- The limit is 0.50% because iron is nearly insoluble in **solid** aluminium, so the excess freezes out as **Al₃Fe** needles along the grain boundaries -- and a needle is a crack that has already started, which is why the sheet tears when it is drawn\n- Half scrap makes the melt **7.35 kWh/kg**, so L2C35's **13.3** saving becomes **6.65** -- and read the other way, **every kilogram of mixed scrap drags in a kilogram of primary metal**\n- **The loop is open and chemistry cannot close it.** Skimming makes it worse, because the dross is Al₂O₃: the only process that removes mass removes the **aluminium**\n- **Infinitely recyclable is true of the element and false of the alloy.** A can is a recipe, and a recipe is spoiled by adding to it even though nothing has worn out -- so mixed scrap is **downgraded**, can sheet to frames to castings, and there is no grade below castings\n- But cans kept apart are **0.45%** iron, already under the limit, so that stream runs at **100% scrap** and keeps the whole saving. **The separation has to be paid for a second time, at the bin**\n- **Still standing:** iron is treated here as the only impurity that matters. Silicon, copper, zinc and manganese all accumulate the same way and a real specification caps each of them -- the arithmetic is identical each time, but the limits **interact**, and nothing here handles two at once. And the rejected metal is not followed: scrap too dirty for can sheet becomes an engine block, where 1% iron does no harm at all.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 35, Level 3 chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 -- The Iron That Will Not Leave**\n\n**The takeaway.** L2C35 was right that melting scrap is a change of state, and that is precisely the problem: a change of state changes the state and nothing else, so every impurity charged into the furnace is still in the metal afterwards. An impurity can only be burned out if it wants oxygen more than aluminium does, and **thermite** proves iron does not -- so the single control left is **dilution** with new metal, which caps mixed scrap at **50%** of the melt and halves L2C35's saving to **6.65 kWh/kg**. Read the other way, every kilogram of mixed scrap drags in a kilogram of primary metal, so the loop is open and chemistry cannot close it. What closes it is a decision at the bin: **cans kept apart are already under the limit**, need no primary metal at all, and keep the whole 13.3.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| melting | a **change of state** | and therefore **removes nothing** | its own finding is the limit |\n| what can burn off | not asked | only what beats Al for oxygen | **K, Na, Ca, Mg** -- and that is all |\n| the proof | -- | **Fe₂O₃ + 2Al → Al₂O₃ + 2Fe** | iron oxide cannot exist in the melt |\n| the 14 kWh | electrolysis is needed | Al is above **carbon** too | one fact, **two** consequences |\n| the 0.7 kWh | assumes clean scrap | mixed scrap caps at **50%** | **7.35**, so half the saving |\n| infinitely recyclable | the metal never wears out | true of the **element** | the **alloy** degrades every cycle |\n\n**What it changes about recycling.** The energy saving printed on a recycling leaflet is not a property of aluminium. It is a property of how carefully the scrap was kept apart, and it ranges from the full 13.3 kWh/kg down to 6.65 on exactly that. Nobody in the furnace can change which of those you get.\n\n**The one line to remember:** aluminium is near the top of the reactivity series, which is why it is expensive to win from its ore **and** why nothing can ever be taken back out of it -- so the only separation that counts is the one done before the metal is melted.\n\n**Next in Level 3:** B35, and a heap that cannot be made any hotter however big you build it."
        }
    };
}
