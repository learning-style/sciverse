import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) companion to P35 "The Sorting Machine".
 *
 * P35 listed the machines -- magnets, eddy currents, air jets, float tanks -- and said
 * contamination can ruin a batch. It never said how a sorter is judged, and there are
 * two numbers rather than one:
 *
 *   recovery = the share of the target the sorter catches
 *   purity   = the share of what it caught that really is the target
 *
 * They trade against each other, because a sorter acts on a PROPERTY and never on an
 * identity, so anything sharing the property comes with it. The surprise is what that
 * does when the target is a small share of the stream: 90% recovery with only 2%
 * carry-over gives 90 kg of aluminium and 18 kg of everything else, which is a bale at
 * 83% purity -- a fail. A second pass at the same settings reaches 99.6% purity at 81%
 * recovery, so purity is BOUGHT WITH RECOVERY.
 *
 * Big Idea 6 owns float-sink separation -- L2C6 is literally a recycling plant's salt
 * tank splitting PET from PVC -- so this lesson is about how a sorting line is JUDGED
 * rather than how any one machine works, and says so.
 *
 * Frame of reference: both shares are measured against the stream entering that sorter,
 * and 'junk' means everything that is not the target, whatever it is.
 *
 * Still standing: it treats carry-over as one number for the whole of the rest of the
 * stream, when a sorter that confuses aluminium with steel does not confuse it with
 * paper. And it never asks what the rejected material costs to deal with.
 */
export function getL2P35Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "P35 showed you the machines on a sorting line -- the **magnet** that lifts steel, the **air jet** that blows the light things over, the tank that floats one plastic and sinks another. And it ended on a warning: **contamination can ruin an entire batch.**\n\nIt never said how you would know. Your dials are **How Much the Sorter Catches** and **How Much Junk Comes With It**.\n\nStart with what a sorting line is actually making. It is not making clean aluminium -- it is making a **bale**: a crushed, strapped block of sorted material that a factory will buy. And a factory will only buy it if it is clean enough, because anything else in the bale goes into their furnace too.\n\nA line handles **1,000 kg** of mixed waste. **100 kg** of that is aluminium. The sorter catches **90%** of the aluminium, and for every 100 kg of the other material it also carries over **2 kg** by mistake.\n\n**Is that bale good enough to sell?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "Probably not — work out how much junk 2% of the other 900 kg actually is before trusting the 90%.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "Yes. It catches 90% of the aluminium and only makes a 2% mistake, so the bale must be about 98% pure.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**It is 83% pure, and the reason is that the two percentages are shares of very different piles.**\n\nThis is the mistake that costs recycling plants real money, so it is worth doing slowly.\n\nThe 90% is a share of the **aluminium**, which is 100 kg. The 2% is a share of **everything else**, which is 900 kg. Those are not comparable numbers, and the second one is a share of a pile nine times bigger.\n\n| | | |\n| --- | --- | --- |\n| aluminium caught | 90% of 100 kg | **90 kg** |\n| junk carried over | 2% of 900 kg | **18 kg** |\n| **in the bale** | | **108 kg** |\n\nSo 18 kg of the 108 kg bale is not aluminium at all. That is:\n\n**90 / 108 = 0.833, which is 83% pure**\n\nA buyer wants about **95%**. This bale is rejected, or sold for a fraction of the price -- and the sorter did nothing wrong. It caught nine tenths of the target and made a two per cent mistake.\n\n**When the thing you are looking for is a small part of what you are looking through, a small mistake is a big contamination.** That is the whole of why sorting is hard.",
            options: [
                { id: 'cont', label: "So what are the two numbers I should be watching?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Two, and they are not the same question.**\n\nThe frame of reference first: both shares below are measured against the material **entering that sorter**, and **junk** means everything that is not the target, whatever it happens to be.\n\n**That includes the other metals**, which is the part people find surprising. A steel can in an **aluminium** bale is junk. The furnace that melts aluminium works at **660 °C** and steel does not melt until about **1,500 °C**, so the steel would sit in the bottom of it unmelted -- and a little steel dissolved into the aluminium ruins the alloy for the thing it was going to be made into. **Every metal gets its own bale**, and a sorting line that mixes two of them has not half-succeeded, it has failed.\n\n**Recovery** is how much of the target you caught.\n\n**recovery = target in the bale / target that went in**\n\n**Purity** is how much of what you caught really is the target.\n\n**purity = target in the bale / everything in the bale**\n\nRecovery asks *did I get it?* Purity asks *is it clean?* A sorter can be brilliant at one and hopeless at the other, which is why quoting one number alone tells a buyer nothing.\n\nAnd here is the physical reason they fight each other, which is the sentence P35 was really making. **A sorter does not recognise objects. It acts on a property** -- being magnetic, being light, being less dense than the liquid. So it catches everything that shares the property, and the only way to catch more of the target is to be less fussy about the property, which lets more of everything else through as well.\n\n| **turn the air jet up** | **turn it down** |\n| --- | --- |\n| catches more aluminium | catches less aluminium |\n| **recovery rises** | **recovery falls** |\n| blows more plastic over too | blows less plastic over |\n| **purity falls** | **purity rises** |\n\nSo the two dials under the picture are really one decision. **You do not choose how good the sorter is. You choose where on that trade you want to sit.**\n\n(Big Idea 6 took one of these machines apart -- L2C6 works out the salt solution a float tank needs to split two plastics. This lesson is about how the whole line is **judged**, whichever machines are on it.)",
            options: [
                { id: 'work', label: "So how do you ever get a clean bale?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**You run it through again.**\n\nTake the 108 kg bale -- 90 kg of aluminium, 18 kg of junk -- and put it back through the same sorter at the same settings. Nothing about the machine changes.\n\n| | **going in** | **share kept** | **coming out** |\n| --- | --- | --- | --- |\n| aluminium | 90 kg | 90% | **81 kg** |\n| junk | 18 kg | 2% | **0.36 kg** |\n\n**purity = 81 / 81.36 = 99.6%**\n**recovery = 81 / 100 = 81%**\n\nThe bale went from 83% pure to **99.6%** pure, and it is comfortably sellable. What it cost was **nine kilograms of aluminium**, which went out with the rejects.\n\nLook at why the second pass works so well. The aluminium was multiplied by 0.9 and the junk by 0.02 -- so after two passes the aluminium is down by 0.9 x 0.9 = 0.81 while the junk is down by 0.02 x 0.02 = **0.0004**. **The junk falls five hundred times faster than the target**, because it is being multiplied by the much smaller number twice.\n\nThat is the same shape L2B33 used on species and L2P33 on food chains: **repeat a multiplication and the small multiplier runs away from the big one.** Here it is good news, like L2B33's and unlike L2P33's.\n\nSo a real sorting line is not one clever machine. It is **the same crude machine two or three times**, and every extra pass buys purity at the price of recovery.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**Your turn.** A different line handles **1,000 kg** of waste containing **200 kg of steel**. The magnet catches **95%** of the steel, and carries over **4%** of everything else.\n\n**What purity is the bale?**",
            options: [
                { id: 'right', label: "About 86%. The magnet lifts 190 kg of steel and 32 kg of junk, and 190 ÷ 222 = 0.856.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'naive', label: "96%, because the magnet only makes a 4% mistake.", nextNodeId: 'math_wrong' },
                { id: 'rec', label: "95%, because that is the share of the steel it caught.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**86%, and both wrong answers mix up which pile a percentage belongs to.**\n\n| | | |\n| --- | --- | --- |\n| steel lifted | 95% of 200 kg | **190 kg** |\n| junk lifted | 4% of 800 kg | **32 kg** |\n| **bale** | | **222 kg**, of which 190 is steel |\n\n190 / 222 = **86%**.\n\n**Answering 96%** reads the 4% as a share of the bale. It is a share of the **800 kg of other material**, and 4% of 800 is 32 -- a much bigger number than 4% of anything in the bale would be.\n\n**Answering 95%** quotes the **recovery** when the question asked for the **purity**. They are different questions with different denominators, and this is exactly why both get quoted: a seller who says *95% efficient* has told you nothing about whether the bale is clean.\n\nNotice this line did better than the aluminium one even though its magnet is worse, carrying over 4% instead of 2%. The reason is that **steel is a fifth of this stream and aluminium was a tenth of the other one.** The more of the target there is to start with, the more junk you can tolerate -- which is why a line sorting a stream it has already roughly split does far better than one facing raw mixed waste.",
            options: [
                { id: 'retry', label: "Check which pile each percentage is a share of.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture draws one sorting line: the mixed waste going in at the left, the sorter above the belt, and the two piles coming out -- the **bale** it kept and the rejects it let go. The bale is drawn as what it really is, a block of mixed pieces, and the share of it that is not the target is drawn in.\n\nThings worth doing:\n\n- Start at **90%** caught and **2%** junk. The bale reads **83% pure**, under the 95% a buyer wants, and the picture shows why: the junk block is nearly a fifth of the bale\n- Turn **How Much Junk Comes With It** down to **1%** and leave the catch alone. The bale jumps to **91%** -- so **halving the junk did more than any change to the catch could**\n- Now prove that. Put the junk back to 2% and run the catch from 50% all the way to 100%. The purity only moves from **73% to 85%**, and it never reaches 95%. **The catch dial cannot fix a purity problem**\n- Find a pair of settings that passes 95%. You need the junk down at about **0.5%**, and the catch at **90%** or more as well -- at a low catch there is less metal in the bale to dilute the junk with. **But the junk dial is doing almost all of the work**\n- And read the rejects pile as you go. At a high catch it is small and at a low catch it is large, and the aluminium in it is gone for good -- that is what recovery is measuring\n- Then remember the second pass. Nothing on this lab does it for you, but the arithmetic is in the lesson: run the bale through again and the junk is multiplied by the small number **twice**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**Checkpoint.** A plant manager is told their aluminium bales keep being rejected for being under 95% pure. They have two things they could spend money on.\n\n**Option A** -- a better sensor, so the sorter catches **98%** of the aluminium instead of 90%. The junk carried over stays at 2%.\n\n**Option B** -- slowing the belt down, which does not change the catch at all but halves the junk carried over, from 2% to **1%**.\n\n**Which one gets the bale above 95%?**",
            options: [
                { id: 'right', label: "Neither on its own — but B is far closer. A gives 84% and B gives 91%, because purity is governed by the junk and barely touched by the catch.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'wrong', label: "Option A. Catching 98% instead of 90% is a big improvement, and a purer catch means a purer bale.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**Do both sums and the two options are not close.**\n\n| | **aluminium** | **junk** | **purity** |\n| --- | --- | --- | --- |\n| now | 90 kg | 18 kg | 90 / 108 = **83%** |\n| **A**, catch 98% | 98 kg | 18 kg | 98 / 116 = **84%** |\n| **B**, junk 1% | 90 kg | 9 kg | 90 / 99 = **91%** |\n\nThe better sensor moved the purity by **one point**. The slower belt moved it by **eight**.\n\nThe reason is in the sum. Purity is target divided by target-plus-junk, and the junk is the part that is out of control: 18 kg of it against 90 kg of aluminium. Making the aluminium number bigger barely shifts a fraction whose problem is in the other term. **You cannot fix a contamination problem by catching more of the thing you wanted.**\n\nAnd there is a trap in Option A worth naming, because it is how this money usually gets spent. Catching 98% **sounds** like a purity improvement -- it has the word *better* all over it and the number is close to 100. It is a **recovery** improvement, and recovery was never the complaint.\n\nSo the answer is Option B, and even then the manager is at 91% and still short. To clear 95% they need the junk down near **0.5%**, or a **second pass**, which the arithmetic says will take them to 99.6% at the price of 9 kg of aluminium.\n\n**Read which number the customer is complaining about before deciding what to buy.**",
            options: [
                { id: 'retry', label: "The complaint was purity, so spend on the junk.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- and the gap between the two options is the lesson.**\n\n| | **aluminium** | **junk** | **purity** |\n| --- | --- | --- | --- |\n| now | 90 kg | 18 kg | **83%** |\n| **A**, catch 98% | 98 kg | 18 kg | **84%** |\n| **B**, junk 1% | 90 kg | 9 kg | **91%** |\n\nOne point against eight. Purity is a fraction whose problem is in the **junk** term, and making the target term bigger barely moves it. **You cannot fix a contamination problem by catching more of the thing you wanted.**\n\nThe trap in Option A is worth naming, because it is how the money usually gets spent: 98% **sounds** like purity. It has the word *better* on it and the number is near 100. It is **recovery**, and recovery was not the complaint.\n\nEven Option B leaves them at 91%. Clearing 95% needs the junk near **0.5%**, or the **second pass** -- 99.6% purity for 9 kg of aluminium.\n\nAnd that is the answer to the Big Idea's question, which is sharper than it first looks. *How can we turn waste into resources?* A bin of mixed waste **already contains** the aluminium. Nobody has to make any. **The entire value of a recycling plant is in separating it**, and the arithmetic above says what separating actually costs: not money for cleverer machines, but **recovery** -- a share of the target, deliberately thrown away, to get the rest clean enough that somebody will buy it.\n\nWhich is why the cheapest sorting of all happens in a kitchen. Putting the can in the right bin is a separation done at **zero** carry-over, by somebody who can see what the object is -- and a sorter never can.",
            options: [
                { id: 'disc', label: "Purity is bought with recovery!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found the two numbers that judge a sorting line, and that they pull against each other.**\n\n- A line makes a **bale** -- a block of sorted material a factory will buy, but only if it is clean enough, usually about **95%**\n- **recovery = target in the bale / target that went in.** Did I get it?\n- **purity = target in the bale / everything in the bale.** Is it clean?\n- The two percentages are shares of **different piles**, which is the trap: 90% of 100 kg of aluminium is 90 kg, while 2% of the other 900 kg is **18 kg**\n- So a sorter that catches nine tenths and makes a two per cent mistake produces a bale that is **83% pure** -- and is rejected\n- **When the target is a small part of what you are looking through, a small mistake is a big contamination**\n- They fight because **a sorter acts on a property, never on an identity** -- magnetic, light, less dense -- so catching more of the target means being less fussy, which lets more junk through\n- **Purity is bought with recovery.** A second pass at the same settings takes the bale to **99.6%** at **81%** recovery, costing 9 kg of aluminium\n- It works because the junk is multiplied by the small number twice: 0.9 x 0.9 = 0.81 against 0.02 x 0.02 = **0.0004**, so **the junk falls five hundred times faster**. Same shape as L2B33's species, with the good sign\n- **You cannot fix a contamination problem by catching more of the thing you wanted.** Catching 98% instead of 90% moves the purity one point; halving the junk moves it eight\n- **98% sounds like purity and is recovery.** Read which number the customer is complaining about before buying anything\n- A richer stream tolerates more junk: steel at a fifth of the stream beats aluminium at a tenth, **even with a worse magnet**\n- And the Big Idea's answer: **the bin already contains the aluminium.** Nobody makes any. The whole value of the plant is the **separation** -- which is why putting the can in the right bin is the cheapest sorting there is, done at zero carry-over by somebody who can see what the object is\n- **Still standing:** this treats carry-over as one number for the whole of the rest of the stream, when a sorter that confuses aluminium with steel will not confuse it with paper. And it never asks what the rejected pile costs to deal with -- it is still waste, and somebody still has to pay for it.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "Complete Level 2 physics", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- Pure Enough to Sell!**\n\nP35 named the machines. This lesson says how the line is judged.\n\n**Summary Table:**\n| Idea | The Maths | What It Means |\n| --- | --- | --- |\n| Two numbers, not one | recovery and purity | *Did I get it?* and *Is it clean?* |\n| Different denominators | 90% of 100 against 2% of 900 | 90 kg of metal, **18 kg of junk** |\n| So the bale is | 90 / 108 = **83%** | Rejected, with nothing wrong with the sorter |\n| They trade | a property, not an identity | More catch means more junk |\n| A second pass | 0.02 x 0.02 = **0.0004** | **99.6%** pure, at 81% recovery |\n| Spend on the junk | 1 point against 8 | Catching more cannot clean a bale |\n\n**The one line to remember:** the bin already contains the aluminium, so the whole job is **separating** it -- and separation is paid for in **recovery**, a share of the target thrown away on purpose to make the rest worth selling.\n\n**Next in Level 2:** C35, and the separation that was already paid for a long time ago."
        }
    };
}
