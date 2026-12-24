import { DialogNode } from '../../types';

/**
 * Level 3 (grades 9-12) for Big Idea 33, biology. The closing lesson. Mechanism + Limit.
 *
 * L2B33 asked a yes/no question -- does the job get done at all -- and answered it with
 * 1 - (1-p)^n. That is the wrong question for a service. An orchard does not need
 * pollination to HAPPEN; it needs enough visits, and a grower cares how much the harvest
 * swings from year to year. So Level 3 replaces the coin flip with a quantity.
 *
 * The mechanism is L2B16's rule, which the learner already owns and which L3B26 used for
 * degree-days: spreads add through their squares. So n species sharing a job have a
 * total whose swing falls as the SQUARE ROOT of n, not as n. Four species halve it,
 * sixteen quarter it, and doubling always cuts 29% whatever n already is.
 *
 * Then the limit, and it is the best result in the trio. Split each species' swing into
 * a shared part and a private part. The private parts average away; the shared part is
 * the same in every species and never averages at all. If the shared share of the
 * variance is r, the shared swing is (one species' swing) x root r, and that is a FLOOR.
 * Equivalently the species count has a ceiling of 1/r: at half-shared bad years, twelve
 * species are worth 1.85 and sixteen are worth 1.88, so you can never buy more than two
 * species' worth of steadiness however many you plant.
 *
 * Structure carries it. Why are two bees' bad years different? A bumblebee has a furred
 * thorax and shivers its flight muscles, so it forages at 10 C and in drizzle, and its
 * queen overwinters alone underground; a honeybee colony overwinters as a cluster and
 * waits for 16 C and dry air; a mining bee overwinters as a larva in a soil burrow and
 * emerges on a date the soil sets. Tongue length decides which flowers each can reach at
 * all. The differences ARE the mechanism, which is why twelve hives of one species is
 * n = 1 -- L2B33's twenty clone varieties, now a continuum rather than a warning.
 *
 * Frame of reference: swing is the year-to-year variation of the TOTAL service, as a
 * share of its own average. A bad year is bad for that species, not for the orchard.
 *
 * Still standing: r is measured and not predicted -- nothing here says how alike two
 * species' bad years will be before you have watched them for years. And it assumes any
 * species can do the whole job if the others fail, when a short tongue cannot reach what
 * a long one can, so some pairs are not substitutes at all.
 */
export function getL3B33Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2B33 asked whether the job gets done **at all**, and five species gave you 83%.\n\nThat is a reassuring answer to a question nobody actually asks. An orchard does not need pollination to *happen*. It needs enough bees on enough **flowers** in the ten days the blossom is open, and the grower's real worry is not a year with no fruit -- it is not knowing, each spring, whether this is a good year or a bad one.\n\nSo the quantity that matters is not a chance. It is a **swing**: how far the harvest moves from its own average, from one year to the next.\n\nYour dials are **How Many Species** and **How Alike Their Bad Years Are**.\n\nAn orchard is **pollinated** by **honeybees** alone -- they carry **pollen** from flower to flower, which is what lets the fruit form, and its fruit set swings about **40%** from year to year. The grower makes room for four more pollinator species, so five share the work.\n\n**What happens to the swing?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "It falls, but nothing like to a fifth. Good years and bad years only partly cancel, so the gain goes as the square root — down to about 18%.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "It falls to a fifth, about 8%. Five species share the job, so each one's ups and downs count for a fifth as much.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Sharing a job and cancelling a wobble are two different things, and only the first one divides by five.**\n\nThe average does divide. Each species now carries a fifth of the visits, so a fifth of the total rests on each.\n\nBut the swings do not line up for you. In any given spring, some of the five are having a good year and some a bad one, and the two kinds partly cancel -- partly, because now and then they all happen to be down together.\n\nThe curriculum already owns the rule for this. **L2B16 found that spreads add through their squares**, and **L3B26** used it again to show that a seventy-day total of daily temperatures is uncertain by far less than seventy days of uncertainty each would suggest. Same rule, a third subject:\n\n**the swing of the total falls as the square root of how many are sharing the job.**\n\nSo five species cut a 40% swing to 40 divided by the square root of 5, which is about **18%** -- a real improvement, and not the 8% that dividing by five would promise.\n\n**Expecting the wobble to divide by n is the commonest overestimate in ecology**, and it is the same arithmetic slip as expecting four repeats of a measurement to be four times as precise.",
            options: [
                { id: 'cont', label: "So what does the square root actually buy?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Quite a lot at first, and then steadily less -- but never nothing.**\n\nThe frame of reference, because *swing* has to be swinging about something. It is the year-to-year variation of the **total** service, as a share of that total's own average. And a **bad year** always means bad **for that species**, not bad for the orchard.\n\nHere are the two questions side by side -- L2B33's, with each species given its 30% chance of coming through, and this lesson's, starting from one species that swings 40%:\n\n| **species** | **chance the job happens at all** | **how far the harvest swings** |\n| --- | --- | --- |\n| 1 | 30% | 40% |\n| 3 | 66% | 23% |\n| 6 | 88% | 16% |\n| 12 | **99%** | **12%** |\n\nTwelve species have all but removed the risk of **no** harvest, and the harvest still moves by a **ninth** either way. Those are not the same achievement, and a grower feels the second one every year while the first one almost never happens.\n\nThere is a neat way to hold the square root. **Doubling the number of species always cuts the swing by 29%** -- from one to two, from six to twelve, from fifty to a hundred. The cut is the same every time, which is exactly what L2B33's formula does **not** do: its twelfth species is worth almost nothing and its second is worth 21 points.\n\nSo the two questions disagree about when to stop. For *does it happen at all*, you are done at about six species. For *how steady is it*, **you are never done** -- and to halve a swing you must **quadruple** the species.",
            options: [
                { id: 'work', label: "Why would two bees have different bad years at all?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Because they are built differently, and a spring is only bad for a body that cannot work in it.**\n\nThis is the part the arithmetic cannot supply, and it is the whole mechanism.\n\nA **honeybee** lives in a **colony** of tens of thousands that overwinters as a cluster, shivering together to stay warm. It is slender and lightly haired, it needs the air at about **16 °C** before it will **forage**, and it stays in the **hive** in rain.\n\nA **bumblebee** is a different machine. Its **thorax** is thickly **furred**, and it can shiver its **flight muscles** to warm them before taking off, so it works at **10 °C** and in drizzle. Its **queen** overwinters **alone**, underground, and starts a new **nest** from nothing each spring.\n\nA **mining bee** is solitary too, but it passes the winter as a **larva** in a **burrow** in the soil, and the date it emerges is set by the soil warming rather than the air.\n\nNow put a weather year against that:\n\n| | **honeybee** | **bumblebee** | **mining bee** |\n| --- | --- | --- | --- |\n| cold wet spring | **bad** -- stays in | fine -- shivers and flies | fine -- still underground |\n| early warm spell then frost | fine -- slow to start | **bad** -- queens out and caught | **bad** -- emerged early |\n| dry baking summer | fine | fine | **bad** -- burrows bake |\n\nNot one of those columns matches another, and nothing about that is luck. **A furred thorax and a bare one respond to a cold morning differently because they are different objects.** Ecologists call it **response diversity**, and it is what makes the good years and the bad years cancel.\n\nThere is a second kind of difference, and it decides whether a species can do the job at all. A **tongue** long enough to reach the **nectar** at the bottom of a deep tubular flower is a long-tongued bumblebee's; a short-tongued bee or a **hoverfly** can only work shallow open flowers like apple, where the **anthers** are exposed. So the species are not interchangeable even in a good year -- which is a caution this lesson will come back to.\n\nAnd the reverse is the warning. **Twelve honeybee hives are not twelve species.** They are one body plan, one temperature threshold, one answer to a cold wet April. The cold wet April arrives and all twelve stay at home.\n\nThat is **L2B33's twenty clone varieties again**, and the difference is that this time it is not a yes-or-no caution. It is a dial.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Your turn.** An orchard already has **four** pollinator species with genuinely different bad years, and its harvest swings by **20%**.\n\nThe grower wants to get that down to **10%**.\n\n**How many species does that need?**",
            options: [
                { id: 'right', label: "Sixteen. Halving a swing needs four times the species, because the gain goes as the square root.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'eight', label: "Eight. Twice the species, because the swing falls in proportion to how many are sharing the job.", nextNodeId: 'math_wrong' },
                { id: 'six', label: "Six. Each extra species cuts the swing by the same number of points, so two more take 20% down to about 10%.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Sixteen, and the reason is worth having in two forms.**\n\nThe swing goes as 40% divided by the square root of the number of species. At four species that is 40 over 2, which is the 20% the orchard has. To reach 10% you need 40 over 4, so the square root must be 4 -- and **sixteen** species.\n\nThe other form is the one to carry around: **the swing halves when the species quadruple, and it falls by 29% every time they double.** Four to eight gets 20% down to 14%, not 10%.\n\n**Answering eight** divides by the number instead of by its square root, which is the same overestimate as before.\n\n**Answering six** treats each extra species as worth a fixed number of points. Nothing in nature works like that, and it is easy to see why by pushing it: at a fixed 5 points a species, nine species would give a swing of **zero** and ten would give a negative one. **A quantity that cannot go below zero never falls in equal steps**, which is a useful alarm bell of the same kind as L2B33's probability over 100%.\n\nSo the honest position for the grower is that going from four species to sixteen is a very large job for a factor of two. Which raises the question the next part answers: **is it even possible?**",
            options: [
                { id: 'retry', label: "Quadruple the species to halve the swing.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture draws the pollinators across the top and eight years of harvest underneath, as a row of bars. The bars are the thing to watch: when they are ragged the orchard is unpredictable, and when they are even it is not.\n\n**How Alike Their Bad Years Are** runs from 0, meaning each species has its own weather entirely, to 1, meaning they all have the same good and bad years. Watch the bees themselves as you move it: **the more alike their bad years, the more alike they are drawn**, because that is what being alike means here.\n\nThings worth doing:\n\n- Start with **1 species**. The bars are wildly uneven -- a 40% swing is a harvest that can be half as big again as the one before\n- Take the species to **4**, with the alike dial at **0**. The bars settle to a 20% swing. Then **16**, and they are at 10%. **Quadruple for half**, every time\n- Now the dial that matters. Put the species at **12** and walk **How Alike Their Bad Years Are** up from 0. At 0 the orchard is steady; by **0.5** it is swinging almost as much as **two** species would, and the bees on the screen have become near copies of one another\n- Hold the alike dial at **0.5** and run the species dial from **4 to 16**. The swing moves from 31.6% to 29.2%: **four times the species for two points.** That is the ceiling, and finding it with the dial shows it better than being told\n- Then do the same at **0.1** and see where it flattens instead. The two settings flatten at different places, and where they flatten is the whole of the next question\n- And the honest one: set **16 species** at alike **1.0**. Sixteen names, one defence, 40% swing -- the same reading as a single species, which is L2B33's twenty clone varieties drawn out",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**The ceiling.** Suppose every pair of pollinator species in this orchard shares **half** its bad weather -- a late frost or a cold April hurts all of them, and the other half of each species' ups and downs is its own.\n\nThe grower can plant anything, pay for anything, wait any number of years.\n\n**What is the steadiest this orchard can ever be?**",
            options: [
                { id: 'right', label: "About what two species would give — roughly a 28% swing. The shared half is the same in every species, so it never averages away however many there are.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'none', label: "There is no ceiling. The square root keeps paying forever, so enough species will always get the swing as low as you like.", nextNodeId: 'checkpoint_wrong' },
                { id: 'half', label: "Half as good as it would otherwise be, at every number of species — so sixteen species gives 20% instead of 10%.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**There is a ceiling, and you can reason your way to exactly where it is with the rule you already have.**\n\nSplit each species' swing into two parts: the part it shares with every other species, and the part that is its own.\n\n- **The private parts average away.** They are different in every species, so good cancels bad, and with enough species they vanish\n- **The shared part does not average at all.** It is the *same* in every species. Averaging a number with itself leaves the number\n\nSo no matter how many species there are, the shared part is still there, at full size. **That is the floor.**\n\nNow put a figure on it, using **L2B16's rule** -- spreads add through their squares. The two parts add that way, so if the shared part is **half** of the squared swing, the shared swing itself is the whole swing times the square root of a half: 40% x 0.707, which is **28%**.\n\nAnd 28% is what you would get from **two** independent species. So sharing half of the bad years caps the orchard at **two species' worth of steadiness**, whether it has five pollinators or five hundred.\n\nThat generalises, and the rule is as short as it could be. **The most species-worth you can ever get is one divided by how alike they are:**\n\n| **how alike their bad years are** | **ceiling, in species-worth** | **the swing it floors at** |\n| --- | --- | --- |\n| 0, nothing in common | no ceiling | 0 |\n| 0.1 | **10** | 13% |\n| 0.2 | **5** | 18% |\n| 0.5 | **2** | 28% |\n| 1.0, identical | **1** | 40% |\n\n*No ceiling* is the natural answer and it is what the square root on its own predicts. The square root is right about **independent** species; the moment any part of the risk is common to all of them, that part is outside the averaging altogether.\n\nAnd *half as good at every n* is the wrong shape rather than the wrong size. It would mean more species always helps, just less. The truth is worse: past about 1 over the alike figure, more species helps **not at all**.",
            options: [
                { id: 'retry', label: "The shared part never averages, so it is a floor.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right, and the argument is three lines with a rule you already own.**\n\nSplit each species' swing into a part shared with all the others and a part of its own. **The private parts average away** -- they differ, so good cancels bad. **The shared part does not average at all**, because averaging a number with itself leaves the number. What is left when the species run to infinity is the shared part, at full size.\n\n**L2B16's rule** sizes it: spreads add through their squares, so if the shared half is half of the squared swing, the shared swing is 40% times the square root of a half -- **28%**. That is what two independent species would give, so the orchard is capped at **two species' worth**:\n\n| **how alike their bad years are** | **ceiling, in species-worth** | **the swing it floors at** |\n| --- | --- | --- |\n| 0, nothing in common | no ceiling | 0 |\n| 0.1 | **10** | 13% |\n| 0.2 | **5** | 18% |\n| 0.5 | **2** | 28% |\n| 1.0, identical | **1** | 40% |\n\n**The ceiling is one divided by how alike they are**, and nothing on the other dial can reach it.\n\nWhich changes what a grower should actually buy. **More hives of the same bee is the one purchase that moves neither dial** -- it is more of a species already present, and the alike figure for a honeybee against itself is 1. What lowers the alike figure is **difference**: a hedgerow with flowers open in March and in August, bare sunny soil for the **mining bees** to **burrow** in, rough grass left standing where a bumblebee **queen** can overwinter. None of those is a bee. They are the conditions under which a **different** bee can live.\n\n**And that closes Big Idea 33**, because all three lessons turned out to be the same shape.\n\nL3P33 counted **20,000 kJ** of grass and found the answer lay in three fractions, the smallest of which -- the share actually **eaten** -- is the one nobody measures. L3C33 counted **500 g** of carbon in a sack of sawdust and found the answer lay in the **1.25 g** of nitrogen that came with it. And this lesson counted twelve species and found the answer lay in whether any two of them have a different bad year.\n\n**In all three, the thing being counted was the abundant one, and the thing deciding was the scarce one.** Which is the real answer to how an ecosystem supports human life: not by producing a great deal, though it does, but by having enough of whatever it has least of -- and the least of is almost never the thing on the label.",
            options: [
                { id: 'disc', label: "The ceiling is one over how alike they are!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that L2B33 was answering the wrong question, and that the right one has a ceiling.**\n\n- An orchard does not need pollination to **happen**; it needs enough visits, so the quantity is a **swing** -- how far the harvest moves from its own average -- not a chance\n- **The swing falls as the square root of the number of species**, because good years and bad years cancel only partly. That is **L2B16's** rule, spreads adding through their squares, which **L3B26** used again on a seventy-day total of daily temperatures\n- So **doubling the species always cuts the swing by 29%**, and **halving a swing needs four times the species**. Dividing by the number instead of its square root is the commonest overestimate in ecology\n- The two questions disagree about when to stop. At twelve species the chance of **no** harvest is 1%, and the harvest still moves by a **ninth** either way\n- **The cancelling has to be earned by structure.** A **honeybee** is lightly haired, lives in a **colony**, and waits for **16 °C** and dry air. A **bumblebee** has a **furred thorax** and shivers its **flight muscles**, so it **forages** at **10 °C** and in drizzle, and its **queen** overwinters alone underground. A **mining bee** overwinters as a **larva** in a soil **burrow** and emerges when the soil warms\n- So a cold wet spring, a late frost and a dry summer each pick a **different** victim. **Response diversity** is the name for it, and it is a fact about bodies rather than about counting\n- **Tongue** length decides something else again -- whether a species can reach the **nectar** at all. A long-tongued bumblebee works deep tubular flowers; a short-tongued bee or a **hoverfly** only shallow open ones\n- **Twelve hives are not twelve species.** One body plan, one temperature threshold, one answer to a cold April -- which is **L2B33's twenty clone varieties**, now a dial rather than a warning\n- **And the dial has a ceiling.** Split each swing into a shared part and a private part: the private parts average away, and the shared part is the same in every species, so it **never averages at all**\n- By L2B16's rule the floor is one species' swing times the square root of the shared share -- **28%** when half is shared, which is what **two** species would give\n- **The most species-worth you can ever get is one divided by how alike they are.** A fifth shared caps you at five species' worth; half shared caps you at two, whether you have five pollinators or five hundred\n- Which is why **more hives of the same bee moves neither dial**, and why the things that help are a hedgerow flowering in March and August, bare sunny soil to **burrow** in, and rough grass left standing -- none of them a bee\n- **Still standing:** how alike two species' bad years are is **measured**, not predicted. Nothing here says what that figure will be before you have watched the orchard for years, and the lesson states the in-between of that dial rather than deriving it -- only its two ends are reasoned to. It also assumes any species could do the whole job if the others failed, when a **short tongue cannot reach what a long one can**, so some pairs are not substitutes at all and the real count is lower than the list.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Big Idea 33, Level 3", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 3 Complete -- How Do Ecosystems Support Human Life?**\n\nLevel 2 could count three things: energy, carbon and species. Level 3 finds in each case that the count was of the wrong thing.\n\n**Summary Table:**\n| | Level 2 counted | Level 3 finds the answer is in | And so |\n| --- | --- | --- | --- |\n| **Physics** | 20,000 kJ of grass, at one efficiency | **three fractions**: eaten, absorbed, built | the **soil** takes 84% and the chain 6%, and the chain ends where the map does |\n| **Chemistry** | 500 g of carbon in the sawdust | the **1.25 g of nitrogen** with it | above **C:N 25** a mulch starves the bed instead of feeding it |\n| **Biology** | twelve species on the list | whether any two have a **different bad year** | the ceiling is **1 over how alike they are**, and more of the same buys nothing |\n\n**What ties all three together:** in every one, the quantity being counted was the abundant one and the quantity deciding was the scarce one. Grass is abundant and the share eaten is not; carbon is abundant and nitrogen is not; species names are abundant and genuine differences are not. **None of the three scarce things is visible in the figure Level 2 wrote down**, which is why all three Level 2 answers were reassuring and all three Level 3 answers are not.\n\nAnd there is a second thread. Each lesson's deciding quantity is a **ratio between two unlike things** rather than an amount of anything: built against eaten, carbon against nitrogen, and one species' bad year against another's. An amount can be grown. **A ratio has to be arranged.**\n\n**The one line to remember:** an ecosystem supports human life by having enough of whatever it has least of -- and the thing it has least of is almost never the thing on the label.\n\n**Big Idea 33 is complete at Level 3.**"
        }
    };
}
