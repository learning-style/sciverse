import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 33, chemistry. Mechanism + Limit.
 *
 * L2C33 gave a Decomposition dial and let the learner set it, and explained its bog by
 * cold and waterlogged. That treats the rot rate as a property of the PLACE. It is a
 * property of the place AND the food, and the food's controlling property is not how
 * much carbon it carries but how much nitrogen comes with it.
 *
 * The mechanism is stoichiometry and it needs one division. A decomposer's own body is
 * about C:N = 10, because a body is largely protein and protein carries nitrogen. Of the
 * carbon it absorbs, about 40% becomes body and 60% is respired -- which is L3P33's
 * third fraction, inherited rather than invented, now doing chemistry instead of
 * energetics. So per 1 g of nitrogen it needs 10 g of body carbon and must process
 * 10/0.4 = 25 g of substrate carbon:
 *
 *   break-even C:N = (decomposer's own C:N) / (share of carbon built into body) = 25
 *
 * Below 25 the surplus nitrogen is released to the soil; above it the shortfall is taken
 * OUT of the soil, which is why a sack of sawdust dug into a bed turns the vegetables
 * yellow. 1 kg of sawdust takes 18.8 g of nitrogen, about 3.6 years of what a square
 * metre of topsoil releases in a year.
 *
 * The checkpoint is the ratio-averaging trap, and the wrong method changes the DECISION:
 * averaging straw 80 and grass 15 gives 47.5 and says the heap will steal nitrogen, while
 * adding the carbons and the nitrogens separately gives 26.3 and says it is about right.
 *
 * Limit: nothing about the ratio fixes lignin. Cellulose is a regular chain and many
 * organisms cut it; lignin is irregular, and the fungi that cut it need oxygen, because
 * their enzymes work through oxygen radicals. Waterlogged peat therefore ignores the C:N
 * argument entirely -- which closes L2C33's bog checkpoint with chemistry rather than
 * with "cold and wet". L3C27's rule again: not enough is fixed by more of it, not able
 * is fixed by nothing.
 *
 * Frame of reference: C:N is grams of carbon per gram of nitrogen inside one material --
 * a composition, not a rate. "Released" and "taken" are always with respect to the soil.
 *
 * Still standing: the 25 rests on one body ratio and one efficiency, and both vary --
 * bacteria are nearer C:N 5 and fungi nearer 15, so the real threshold is a band from
 * about 20 to 30 rather than a line. And it tracks nitrogen only, when phosphorus runs
 * out first in some soils.
 */
export function getL3C33Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2C33 gave you a **Decomposition** dial and let you set it to whatever you liked. Then its checkpoint explained a bog by saying the place was cold and waterlogged.\n\nBoth of those are about **where** the dead material is lying. Neither is about **what it is**, and that turns out to decide more than the weather does.\n\nYour dials are the **Carbon to Nitrogen Ratio** of the material and **How Much You Dig In**, in kilograms per square metre.\n\nHere is the question, and it is a real gardening disaster rather than a thought experiment.\n\nA gardener gets a free sack of **sawdust** from a timber yard and digs it into a vegetable bed as a mulch. Sawdust is about **half carbon** by mass -- as pure a supply of food for decomposers as you could ask for.\n\n**What happens to the vegetables?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "They go yellow and grow badly. Feeding the decomposers takes something out of the soil that the vegetables needed.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "They grow better. The decomposers break the sawdust down and release its nutrients into the soil, which is what a mulch is for.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**They go yellow, and gardeners have known it for two centuries without always knowing why.**\n\nThe mistake is in the word *food*. Sawdust is food in the sense that a sack of sugar is food -- plenty of energy, and nothing to build with.\n\nA decomposer is not a furnace. It is an organism **growing**, and most of what it builds is **protein**: the enzymes it cuts its food up with, and the structure of its own cells. Every protein molecule contains **nitrogen**, in the formula **NH₂** groups along its backbone.\n\nSawdust has almost none. A kilogram of it carries 500 g of carbon and about **1.25 g** of nitrogen.\n\nSo the decomposers do exactly what you would do if you were handed a lorryload of flour and a teaspoon of yeast. **They go and get the missing ingredient from somewhere else** -- and the only somewhere else is the soil the vegetables were using.\n\nThe mulch does not feed the bed. For the first few years it is **competing with it**.",
            options: [
                { id: 'cont', label: "How much do they take, and how would I know in advance?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**You can work it out, and it needs one division.**\n\nThe frame of reference first. The **carbon to nitrogen ratio**, written **C:N**, is the grams of carbon per gram of nitrogen **inside one material**. It is a composition, not a rate -- it says nothing on its own about speed. And **released** and **taken** below always mean with respect to **the soil**.\n\nThree facts, and the third is borrowed.\n\n**One. A decomposer's own body is about C:N = 10.** Fungi and bacteria are built of protein, and protein is nitrogen-rich. That ratio is a property of the decomposer, not of its dinner.\n\n**Two. Most of the carbon it absorbs does not become body.** It is burnt for the energy to do the building, and leaves as carbon dioxide. Cellulose, the main carbon in any plant material, goes:\n\n**C₆H₁₀O₅ + 6O₂ → 6CO₂ + 5H₂O**\n\n**Three. The share that does become body is about 40%** -- which is exactly L3P33's **built** fraction, the third of its three. Same number, same organism, now doing chemistry instead of energetics.\n\nPut them together. Suppose a decomposer needs **1 g of nitrogen**:\n\n- At C:N 10, that 1 g of nitrogen goes with **10 g of carbon** in its own body\n- To build 10 g of body carbon at 40%, it must process **10 / 0.4 = 25 g** of carbon from its food\n\nSo its food must supply **25 g of carbon per 1 g of nitrogen** for the two to run out together:\n\n**break-even C:N = (the decomposer's own C:N) / (the share built into body) = 10 / 0.4 = 25**\n\nAnd that single number splits every dead thing on Earth into two kinds.\n\n| **the material's C:N** | **what the decomposers do** | **the soil** |\n| --- | --- | --- |\n| **below 25** | run out of carbon first, with nitrogen spare | **gains** nitrogen |\n| **above 25** | run out of nitrogen first | **loses** nitrogen |\n\nThe spare nitrogen leaves as **ammonia** and immediately picks up a proton in damp soil:\n\n**2C₂H₅NO₂ + 3O₂ → 4CO₂ + 2H₂O + 2NH₃**, then **NH₃ + H⁺ → NH₄⁺**\n\n(That first equation is **glycine**, the simplest amino acid, being broken down.) The **ammonium** ion **NH₄⁺** is what a root takes up, and L3C19 explained why ammonium stays in the soil while **nitrate**, **NO₃⁻**, washes out.\n\nReleasing nitrogen like this has a name -- **mineralisation** -- and taking it the other way is **immobilisation**. The plain words are the useful ones: **released** and **locked up**.",
            options: [
                { id: 'work', label: "Put a number on the sawdust.", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**One kilogram of sawdust, dug into one square metre.**\n\nSawdust is 50% carbon and its C:N is about **400**.\n\n| | |\n| --- | --- |\n| carbon in 1 kg | 1,000 x 0.50 = **500 g** |\n| nitrogen it brings | 500 / 400 = **1.25 g** |\n| carbon built into decomposers | 500 x 0.40 = **200 g** |\n| nitrogen that needs | 200 / 10 = **20 g** |\n| **shortfall** | 20 - 1.25 = **18.8 g, out of the soil** |\n\nIs 18.8 g a lot? It depends entirely on what the soil was offering, so work that out too.\n\nA square metre of topsoil 20 cm deep weighs about **260 kg**. Good topsoil is roughly **0.1% nitrogen** by mass, so it holds about **260 g** -- but almost all of that is locked in organic matter, and only about **2%** of it is released in any one year. That is **5.2 g** a square metre a year, and it is what the whole bed has to live on.\n\n**18.8 / 5.2 = 3.6 years.**\n\nOne sack of a free mulch has taken nearly **four years** of that square metre's entire nitrogen supply, and it has not taken it somewhere useless -- it is in the bodies of fungi, and it comes back slowly as they die. But it comes back over years, and the vegetables need it this summer.\n\nHere is the same calculation run over the materials a gardener actually has:\n\n| **material** | **C:N** | **what it does** |\n| --- | --- | --- |\n| grass clippings | **15** | releases nitrogen fast |\n| vegetable peelings | **15** | releases nitrogen fast |\n| finished compost | **12** | releases, slowly and steadily |\n| fresh green leaves | **25** | **the break-even** |\n| autumn leaf litter | **50** | locks up a little |\n| straw | **80** | locks up a lot |\n| cardboard | **170** | locks up a lot |\n| sawdust | **400** | locks up for years |\n\n**The split is not between green things and brown things, although that is the gardener's shorthand for it.** It is between material that still has its protein in it and material that does not. An autumn leaf is brown precisely because the tree pulled the nitrogen back out before dropping it.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Your turn.** You mow the lawn and dig **2 kg** of grass clippings into the same square metre.\n\nGrass clippings are **40% carbon** and their C:N is **15**.\n\nDoes the soil gain nitrogen or lose it, and roughly how much?",
            options: [
                { id: 'right', label: "It gains about 21 g. The clippings bring 53 g of nitrogen, the decomposers keep 32 g of it, and the rest is released.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'all', label: "It gains about 53 g — all the nitrogen in the clippings, because it is all released as they rot.", nextNodeId: 'math_wrong' },
                { id: 'loses', label: "It loses about 21 g. Any material dug in has to be rotted first, so the decomposers always take nitrogen before they give any back.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**The soil gains, and the working is the same four lines as the sawdust.**\n\n| | |\n| --- | --- |\n| carbon in 2 kg | 2,000 x 0.40 = **800 g** |\n| nitrogen it brings | 800 / 15 = **53.3 g** |\n| carbon built into decomposers | 800 x 0.40 = **320 g** |\n| nitrogen that needs | 320 / 10 = **32 g** |\n| **surplus** | 53.3 - 32 = **21.3 g, into the soil** |\n\nAgainst a soil releasing 5.2 g a year, that is **four years' supply arriving at once** -- which is why a thick layer of fresh clippings scorches seedlings, and why grass goes on a compost heap rather than straight on a bed.\n\n**Answering 53 g** forgets that the decomposers are alive and growing. They keep 32 of the 53 for their own bodies and only the surplus is let go. A material at exactly C:N 25 releases **nothing**, even though it is full of nitrogen -- it needs every gram it has.\n\n**Answering *it always takes first*** is the more natural mistake and it describes the sawdust correctly. But *always* is the problem. Which way the nitrogen moves is decided by one comparison, every time:\n\n**the material's C:N against 25.**\n\nBelow it, nitrogen comes out. Above it, nitrogen goes in. There is no third behaviour, and nothing about the weather, the depth or the digging changes which side of 25 a material sits on.",
            options: [
                { id: 'retry', label: "Compare the material's ratio with 25, and the sign follows.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is one square metre of garden: the material you dug in heaped on the soil, a vegetable plant beside it, and an arrow over the top of both showing which way the nitrogen is moving. The plant's leaves tell you the answer before any number does. The lab holds the carbon at **half the dry mass**, which is right for sawdust -- real grass clippings are nearer 40%, which is why the hand calculation above used that figure instead.\n\nThings worth doing:\n\n- Start at **C:N 400** with **1 kg** -- the sawdust. The arrow points **into the heap** and the leaves go yellow. Read the shortfall: **18.8 g**, which is **3.6 years** of what this square metre releases in a year\n- Walk the ratio dial down. The arrow vanishes at exactly **25** and points the other way below it -- at that one setting and nowhere else, whatever the mass says. **The threshold belongs to the material and not to the amount**\n- Sit exactly on **25** and look at the figures: the material is carrying plenty of nitrogen -- 20 g of it at 1 kg -- and releasing **none**. Break-even is not the same as nitrogen-free\n- Now take the ratio to **15**, the grass clippings, and run the mass dial from 0.2 to 2 kg. The release grows in a straight line, because **the mass scales both sides of the subtraction equally.** Mass sets the size, the ratio sets the sign\n- Go back above 25 and do the same. The damage also grows in a straight line, which is the useful warning: a thin scatter of sawdust is survivable and a sack is not, and the difference is only the mass\n- Find the setting that takes a whole decade of nitrogen. **C:N 400 at 2.8 kg** does it -- a single barrowload on one square metre",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**You are building a compost heap and you want it to land near C:N 25.**\n\nYou have **straw** at C:N **80** and **grass clippings** at C:N **15**. You put in **1 kg of each**.\n\nA friend works out the mix like this: *80 and 15, so halfway is (80 + 15) / 2 = **47.5**. That is well above 25, so this heap will be stealing nitrogen -- add far more grass.*\n\n**Is 47.5 right?**",
            options: [
                { id: 'right', label: "No. You cannot average two ratios. Add the carbons together and the nitrogens together, and the mix comes out at about 26 — already almost exactly where you wanted it.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'yes', label: "Yes. Equal masses of two materials give the average of their two ratios, which is what averaging means.", nextNodeId: 'checkpoint_wrong' },
                { id: 'cannot', label: "No, and it cannot be worked out at all — a mixture of two materials rots as two separate materials, each at its own ratio.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**A ratio is a division, and you cannot average divisions -- you have to add the tops and add the bottoms.**\n\nStraw is about 45% carbon and grass clippings about 40%, so per kilogram:\n\n| | **carbon** | **nitrogen** |\n| --- | --- | --- |\n| 1 kg straw | 450 g | 450 / 80 = **5.6 g** |\n| 1 kg grass | 400 g | 400 / 15 = **26.7 g** |\n| **the heap** | **850 g** | **32.3 g** |\n\n850 / 32.3 = **26.3**, not 47.5.\n\nAnd look at what the wrong method would have done to the **decision**. It said *well above 25, add far more grass*; the right answer is *you are already there, add a little more grass if you like*. Following the average would have built a heap at C:N 18, which turns to slime and loses its nitrogen to the air as ammonia.\n\nThe reason the average is so far out is worth seeing. The grass is a **tenth** of the heap's carbon but **four fifths** of its nitrogen, so the mix sits far nearer the grass's ratio than to the middle. **Averaging the ratios quietly weights the two materials by mass, when what matters is how much nitrogen each one brought.**\n\nThe *they rot separately* answer is closer to the truth than it sounds -- a straw in the middle of a bale really does rot at straw's rate. But a heap is turned and mixed and wet, and the decomposers move freely through it, so the nitrogen from the grass reaches the carbon in the straw. **Mixing is the whole point of a compost heap**, and when it is not mixed the answer really is two separate materials.",
            options: [
                { id: 'retry', label: "Add the carbons, add the nitrogens, then divide.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- add the tops and add the bottoms, and the heap lands at 26.3.**\n\n| | **carbon** | **nitrogen** |\n| --- | --- | --- |\n| 1 kg straw | 450 g | 450 / 80 = **5.6 g** |\n| 1 kg grass | 400 g | 400 / 15 = **26.7 g** |\n| **the heap** | **850 g** | **32.3 g** |\n\n850 / 32.3 = **26.3**. The grass is a tenth of the carbon and four fifths of the nitrogen, which is why the mix sits so near the grass's end rather than in the middle.\n\nNow the limit, because everything above has treated a material as a pair of numbers and it is not.\n\n**Fix the ratio of sawdust and it still will not rot like grass.** Add nitrogen until a pile of sawdust sits at C:N 25 and it speeds up -- and it takes years rather than weeks. The reason is the shape of the carbon.\n\n| | **what it is** | **who can cut it** |\n| --- | --- | --- |\n| **cellulose** | one sugar joined to the next, the same link all the way | a great many bacteria and fungi |\n| **lignin** | an irregular tangle, no repeating link | essentially only **white-rot fungi** |\n\nThat is **L3C27's rule in a new place**: an enzyme is a shape fitting a shape, so a regular chain has a tool and an irregular one has almost none. **Not enough is fixed by more of it; not able is fixed by nothing.**\n\nAnd the white-rot fungi have a condition of their own: their enzymes work by making **oxygen radicals**, so they need **O₂** and stop without it.\n\nWhich finally closes L2C33's bog properly. That lesson said the bog stores carbon because it is cold and waterlogged, and left *waterlogged* as a fact about temperature's cousin. It is not. **Waterlogged means no oxygen, no oxygen means none of the fungi that cut lignin, and then the C:N of the peat does not matter at all** -- you could pour nitrogen on a bog and it would still not rot. The thing that is missing is not a nutrient.\n\nThat is also the whole of why draining a peat bog is so damaging. Draining does not warm it and does not fertilise it. **It lets the air in**, and centuries of carbon that was chemically fine all along starts going back to the sky.",
            options: [
                { id: 'disc', label: "The ratio sets the rate, and oxygen sets whether there is a rate at all!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that how fast something rots is decided by the element it has least of, not the one it has most of.**\n\n- **C:N** is the grams of carbon per gram of nitrogen **inside a material** -- a composition, not a rate\n- A decomposer is building a body, and a body is largely **protein**, which carries **nitrogen** in its **NH₂** groups. Its own C:N is about **10**\n- Most of the carbon it absorbs is burnt rather than built: **C₆H₁₀O₅ + 6O₂ → 6CO₂ + 5H₂O**, and only about **40%** becomes body -- which is **L3P33's built fraction**, the same number for the same reason\n- **break-even C:N = 10 / 0.4 = 25**, and it splits every dead thing into two kinds\n- **Below 25** the nitrogen is spare and the soil **gains** it, as **ammonium NH₄⁺** -- *mineralisation*\n- **Above 25** the nitrogen runs out first and the soil **loses** it -- *immobilisation*\n- **1 kg of sawdust takes 18.8 g of nitrogen from a square metre**, which at 5.2 g released a year is **3.6 years' supply**. The free mulch competes with the bed\n- **2 kg of grass clippings give 21.3 g back** -- four years' supply at once, which is why fresh clippings scorch seedlings\n- A material at exactly **25 releases nothing** although it is full of nitrogen. **Break-even is not nitrogen-free**\n- **The mass sets the size and the ratio sets the sign.** Nothing about depth, weather or digging moves a material across 25\n- **You cannot average two ratios.** Straw 80 with grass 15, half and half, is **26.3** and not 47.5 -- add the carbons, add the nitrogens, then divide. The wrong method changes the decision, not just the figure\n- **And no ratio fixes lignin.** Cellulose is a regular chain with many enzymes to cut it; lignin is an irregular tangle that essentially only **white-rot fungi** touch, and their enzymes need **O₂**\n- So **waterlogged means no oxygen, and then C:N stops mattering**. A peat bog would not rot however much nitrogen you poured on it, and **draining one does damage by letting the air in** rather than by warming or feeding it\n- **Still standing:** the 25 rests on one body ratio and one efficiency, and both vary -- bacteria are nearer C:N **5** and fungi nearer **15**, so the honest threshold is a band from about **20 to 30** rather than a line. And this tracks **nitrogen only**. In some soils **phosphorus** runs out first, and then the whole argument has to be run again with a different element.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 33, Level 3 chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 -- The Element That Runs Out First**\n\nL2C33 set the decomposition rate with a dial. This lesson says what sets it.\n\n**Summary Table:**\n| | Level 2 said | Level 3 finds | And so |\n| --- | --- | --- | --- |\n| what controls rotting | the place: cold, waterlogged | the place **and the food** | a ratio inside the material |\n| the food's property | carbon, the thing there is most of | **nitrogen**, the thing there is least of | **break-even C:N = 10 / 0.4 = 25** |\n| adding carbon | feeds the decomposers | **starves the plants** | 1 kg of sawdust takes **3.6 years** of a square metre's nitrogen |\n| mixing materials | not asked | add carbons and nitrogens **separately** | straw + grass is **26.3**, not 47.5 |\n| the bog | cold and waterlogged | waterlogged means **no oxygen** | no **lignin** cutting, so the ratio stops mattering |\n\n**What it changes about a decision.** Every piece of advice about mulch, compost and crop residues follows from one comparison: the material's C:N against 25. Above it you are borrowing nitrogen from the soil and the plants pay the interest; below it you are lending. And for a peat bog none of it applies, because the limit there is oxygen rather than any nutrient.\n\n**The one line to remember:** the decomposers get **84%** of what a meadow grows -- L3P33 counted it -- and what they can do with it is set by the gram of nitrogen that came with every twenty-five grams of carbon, which is why the most important number in a dead leaf is the one there is least of."
        }
    };
}
