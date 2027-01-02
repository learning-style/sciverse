import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 38, chemistry.
 *
 * C38 asked how a material could turn light into electricity and answered it in words.
 * This answers it with the number that decides what a sensor can and cannot see, and
 * the whole lesson can be tested at home in ten seconds: point a TV remote at a phone
 * camera and press a button. The camera shows a bright flash. Your eye shows nothing.
 *
 * The mechanism is a threshold rather than a quantity. Light arrives in packets, each
 * packet's energy goes as 1/wavelength, and freeing an electron takes one packet that
 * is energetic enough. So a million weak packets cannot do what one strong packet does,
 * and every sensor has a CUT-OFF WAVELENGTH with nothing at all beyond it:
 *
 *   it responds if  the sensor's cut-off / the light's wavelength  is 1 or more
 *
 * Nanometres over nanometres, so the units cancel and no constant is needed -- the same
 * move L2C22 used to keep electronvolts and the 1240 out of Level 2, where they do not
 * belong.
 *
 * Silicon cuts off at about 1,100 nm. A TV remote emits at 940, which is inside it
 * (1,100/940 = 1.17) and outside the eye's 700 (700/940 = 0.74). Body heat at about
 * 9,700 nm is 1,100/9,700 = 0.11, so no silicon camera can see it however warm you are,
 * which is why a thermal camera is a separate and expensive object.
 *
 * Frame of reference: every wavelength is of the light ARRIVING at the sensor, and every
 * cut-off is a property of the material the sensor is made of.
 *
 * Still standing: this treats the cut-off as a clean edge, and it is not -- silicon's
 * response fades over a couple of hundred nanometres rather than stopping at a line. And
 * it says nothing about how big the signal is once the light does get through, only
 * whether there is one at all.
 */
export function getL2C38Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "C38 asked how a material turns light into electricity. Before the answer, try the experiment -- it takes ten seconds and you almost certainly have what you need.\n\n**Point a TV remote at your phone's camera and press a button while you watch the screen.**\n\nThe camera shows a bright flash, white or pale purple, at the front of the remote. Look at the remote directly and there is nothing there at all.\n\nYour dials are **The Light's Wavelength** and **The Sensor's Cut-Off**, and the picture is a light source, a sensor, and the scale of wavelengths they sit on.\n\nThe remote is working -- the television obeys it. **So why can the camera see it and you cannot?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'good', label: "The light is there but its wavelength is too long for an eye. The camera's sensor must reach further than eyes do.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'bad', label: "The remote's flash is too dim and too quick for an eye to catch, and the camera is simply more sensitive than we are.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Brightness is not the problem. Put the remote an inch from your eye and hold the button down, and you still see nothing.**\n\nThat result rules out a whole class of explanation, and what it leaves is the interesting one. The light is not too faint. It is **the wrong kind**, and no amount of it will do.\n\nHere is why that is even possible. Light does not arrive as a smooth stream -- it arrives in **packets**, and two separate things decide what a beam does:\n\n| | **what it is** | **set by** |\n| --- | --- | --- |\n| **how many** packets arrive | the brightness | the lamp |\n| **how much energy each one carries** | the colour | the **wavelength** |\n\nAnd the energy one packet carries goes as **1 / wavelength**, which L2C22 used to compare spectral lines: shorter wavelength, more energy per packet.\n\nNow the part that makes it a threshold. Freeing an electron inside a sensor takes **one packet that is energetic enough**. Two half-strength packets will not do it between them, any more than two people who can each jump a metre can together jump two.\n\nSo a sensor does not get gradually worse as the light reddens. **It stops.**",
            options: [
                { id: 'cont', label: "Where exactly does it stop?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**At a wavelength that belongs to the material, called its cut-off.**\n\nThe reason there is an edge at all rather than a fade is worth a sentence first. Light arrives in **packets**: brightness is how *many* turn up, and the wavelength decides how much energy each one carries, which goes as **1 / wavelength**. Freeing an electron takes **one packet strong enough** -- two weak ones will not manage it between them, any more than two people who can each jump a metre can together jump two. So a sensor does not get gradually worse as the light reddens. **It stops.**\n\nEvery material that senses light has one. Light **shorter** than the cut-off carries enough energy per packet and gets through; light **longer** than it does nothing whatever, however bright.\n\nBecause energy goes as 1 / wavelength, the test is a division with no constant in it at all:\n\n**it responds if the sensor's cut-off / the light's wavelength is 1 or more**\n\nNanometres divided by nanometres, so the units cancel and the answer is a plain number. Put the two sensors side by side:\n\n| | **cut-off** | **a TV remote at 940 nm** |\n| --- | --- | --- |\n| your eye | **700 nm** | 700/940 = **0.74 -- nothing** |\n| a phone camera, silicon | **1,100 nm** | 1,100/940 = **1.17 -- a flash** |\n\nThat is the whole answer to the experiment. The remote is shouting at 940 nanometres; silicon reaches to 1,100 and hears it, and an eye stops at 700 and does not.\n\nAnd remote controls are built at 940 **because** of that gap. The signal has to be invisible to the people in the room and obvious to a cheap silicon detector, and 940 nm is in the window where both are true.",
            options: [
                { id: 'cont', label: "What else is in or out?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**Run the division down a list and the camera's blind spot appears.**\n\n| **what is glowing** | **wavelength** | **1,100 / it** | **silicon** |\n| --- | --- | --- | --- |\n| blue sky | 470 nm | **2.34** | easily |\n| the reddest red you can see | 700 nm | **1.57** | easily |\n| a TV remote | 940 nm | **1.17** | **yes** |\n| a kettle of boiling water | 7,800 nm | **0.14** | **no** |\n| your own body | 9,400 nm | **0.12** | **no** |\n\nEverything warm is glowing. You are glowing right now, at about 9,400 nanometres, which is why a rescue team can find someone in the dark.\n\nBut they cannot do it with a phone. **Silicon is blind to body heat by a factor of about eight**, and no brightness, exposure or software fixes that, because the packets simply are not strong enough to free a single electron.\n\nThat is why a thermal camera is a separate object costing hundreds of pounds: it cannot be made of silicon at all, and has to use a different material with a cut-off out past 10,000 nm.\n\n**The cut-off is not a quality. It is a boundary**, and it is chosen when the material is chosen.",
            options: [
                { id: 'cont', label: "Let me test that", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "**A security camera is meant to work in the dark.**\n\nThe designer has a silicon sensor with a **1,100 nm** cut-off, and two ways to light the scene without anyone seeing the lamp:\n\n| | **wavelength** |\n| --- | --- |\n| **lamp A** | 850 nm |\n| **lamp B** | 1,400 nm |\n\nBoth are invisible to people in the room. Lamp B is further into the infrared, so it is harder to notice -- you cannot even see a faint red glow from it.\n\n**Which lamp should the camera use?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'check' } },
            options: [
                { id: 'wrong', label: "Lamp B, since it is completely invisible and the camera is designed for infrared anyway.", nextNodeId: 'math_wrong' },
                { id: 'right', label: "Lamp A. 1,100/850 = 1.29 so the sensor sees it, while 1,100/1,400 = 0.79 means lamp B lights a scene the camera is blind to.", nextNodeId: 'math_right', sentiment: 'positive' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**Lamp B would light the room perfectly and the camera would record total darkness.**\n\n| | **wavelength** | **1,100 / it** | |\n| --- | --- | --- | --- |\n| lamp A | 850 nm | **1.29** | the sensor responds |\n| lamp B | 1,400 nm | **0.79** | **nothing at all** |\n\nAnd this is not a small difference that a longer exposure would recover. Past the cut-off the signal is not faint, it is **absent** -- zero electrons freed, whatever the brightness and whatever the exposure.\n\nWhich explains a detail you may have noticed and not thought about. Look at a security camera at night and you can often see a ring of **very faint red dots** around the lens. Those are the 850 nm lamps, and that faint red is the short end of their output spilling just inside the eye's 700 nm edge.\n\n**They are slightly visible on purpose.** Pushing them further into the infrared to hide them completely would push them past the silicon the camera is made of -- so the visible glow is the price of the sensor being cheap.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        math_right: {
            id: 'math_right',
            speaker: 'AI',
            content: "**Right -- lamp B would light the room perfectly and the camera would record total darkness.**\n\n| | **wavelength** | **1,100 / it** | |\n| --- | --- | --- | --- |\n| lamp A | 850 nm | **1.29** | the sensor responds |\n| lamp B | 1,400 nm | **0.79** | **nothing at all** |\n\nPast the cut-off the signal is not faint, it is **absent**, so no exposure recovers it.\n\nWhich explains something you may have seen without thinking about it: look at a security camera at night and there is often a ring of **very faint red dots** around the lens. Those are the 850 nm lamps, and the faint red is the short end of their output spilling just inside the eye's 700 nm edge. **They are slightly visible on purpose** -- hiding them completely would push them past the silicon the camera is made of.",
            options: [
                { id: 'cont', label: "Let me try the dials", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is **a light source facing a sensor**, with a scale of wavelengths running underneath them. Two marks sit on that scale: where the light is, and where the sensor's cut-off is. The sensor lights up when the light's mark is to the **left** of the cut-off, which is the short side.\n\nThings worth doing:\n\n- Start at **940 nm** against a **1,100 nm** cut-off: a TV remote against silicon. The division reads **1.17** and the sensor responds\n- Drag the light dial slowly to the right. Nothing changes, nothing fades -- and then one step past **1,100** the sensor goes dark, in a single click of the dial. **There is no dimming, there is an edge**\n- Put the light back to 940 and drag the **cut-off** left instead. At **700** you have built an eye, and the remote vanishes\n- Now set the light to **9,400 nm**, which is you, glowing. No cut-off on the dial reaches it -- even at **6,000** the division is **0.64**. A thermal camera needs a material this dial does not contain\n- Find the shortest light the dial offers, **400 nm**, against the longest cut-off, **6,000**. The division is **15** -- and the lesson is that all fifteen of those are spent. **Being far inside the cut-off buys nothing; the threshold is pass or fail**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'explore' } },
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "**A solar panel is the same chemistry, used backwards.**\n\nLight frees electrons and the electrons become a current -- which is a sensor when you read it and a power source when you take the current away.\n\nSilicon's cut-off is **1,100 nm**. Sunlight arriving at the ground spreads from about **300 nm** to about **2,500 nm**, and roughly **a quarter of its energy** is at wavelengths longer than 1,100.\n\n**What does that quarter do to the panel?**",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'checkpoint' } },
            options: [
                { id: 'wrong', label: "It makes a quarter as much electricity as the shorter light does, spread thinly across the panel.", nextNodeId: 'checkpoint_wrong' },
                { id: 'right', label: "Nothing at all. It passes through or warms the panel, and a quarter of the sunlight is simply unavailable to a silicon cell before anything else goes wrong.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**It makes nothing. The same threshold, on the same material, with the stakes raised.**\n\nEvery packet longer than 1,100 nm is too weak to free an electron, so it passes through the cell or turns into heat. **A quarter of the sunlight falling on a silicon panel is lost before the panel has done anything wrong**, and the loss is written into the periodic table rather than into the engineering.\n\n| | |\n| --- | --- |\n| sunlight longer than 1,100 nm | about **25%** of the energy |\n| what silicon does with it | **nothing** |\n| can a better panel recover it? | not if it is silicon |\n\nAnd it runs the other way too, which is the neater half. A blue packet at 470 nm carries **2.34 times** the energy silicon needs -- and the extra 1.34 is not collected either. One packet frees one electron, and whatever energy it had over the threshold becomes heat.\n\nSo silicon is squeezed from both ends: **too little energy and nothing happens; too much and the surplus is wasted.** That pair of losses is most of the gap between a solar panel's real efficiency and 100%, and it is why research panels stack two materials with different cut-offs on top of each other.\n\nC38 asked how a material turns light into electricity. **The honest answer is: one packet at a time, above a threshold, and never for more than one electron each.**",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Right -- and the other end of the scale is wasted too, which is the neater half.**\n\nEvery packet longer than 1,100 nm passes through or turns into heat, so **a quarter of the sunlight is lost before the panel has done anything wrong**. But a blue packet at 470 nm carries **2.34 times** the energy silicon needs, and the extra 1.34 is not collected either: one packet frees one electron, and the surplus becomes heat.\n\n| | **what silicon does** |\n| --- | --- |\n| longer than 1,100 nm | **nothing at all** |\n| just inside 1,100 nm | frees one electron |\n| far inside, at 470 nm | frees **one** electron, wastes the rest |\n\nSo silicon is squeezed from both ends, and that pair of losses is most of the gap between a panel's real efficiency and 100% -- which is why research panels stack two materials with different cut-offs.\n\nC38 asked how a material turns light into electricity. **One packet at a time, above a threshold, and never for more than one electron each.**",
            options: [
                { id: 'cont', label: "See what the lesson adds up to", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**A sensor's most important number is not how well it sees. It is what it cannot see at all.**\n\n**What you found**\n\n- Light arrives in **packets**. Brightness is **how many**; wavelength decides **how much energy each one carries**, and that energy goes as **1 / wavelength**\n- Freeing an electron takes **one packet strong enough**, so two weak packets cannot do it together -- which makes a sensor a **threshold**, not a dimmer\n- **it responds if the sensor's cut-off / the light's wavelength is 1 or more**, nanometres over nanometres with no constant anywhere\n- Your eye stops at **700 nm** and silicon reaches **1,100**, so a TV remote at **940** is 0.74 to an eye and **1.17** to a phone camera. Remotes are built at 940 to land in exactly that gap\n- You are glowing at about **9,400 nm**, which is **0.12** -- so no silicon camera will ever see body heat, at any brightness, and a thermal camera has to be made of something else\n- Run backwards it is a solar panel: **a quarter of sunlight is past silicon's cut-off and does nothing**, while a blue packet carries 2.34 times what is needed and the surplus becomes heat. **Squeezed from both ends**\n- **Still standing:** the cut-off is drawn here as a clean edge and it is really a fade over a couple of hundred nanometres. And nothing here says how **big** the signal is once light does get through -- only whether there is one",
            options: [
                { id: 'done', label: "Complete Level 2 Chemistry", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Complete -- Why a Camera Sees a Remote**\n\n**The takeaway.** Light arrives in **packets**, and brightness is only how *many* -- the energy each one carries goes as **1 / wavelength**. Freeing an electron takes one packet that is strong enough, and two weak ones will not do it between them, so every sensing material has a **cut-off wavelength** with nothing beyond it. The test is a division with no constant in it: **cut-off / the light's wavelength, which must be 1 or more**. An eye stops at **700 nm** and silicon reaches **1,100**, so a TV remote at **940** scores 0.74 against your eye and **1.17** against your phone -- which is why the experiment works and why remotes are built at that wavelength. Your own body glows at **9,400 nm**, a score of **0.12**, so no silicon camera will ever see you in the dark however good it gets. And the same threshold run backwards is a solar panel, **losing a quarter of sunlight past the cut-off and the surplus of every blue packet above it.**\n\n**Summary Table:**\n| Idea | The Maths | What It Means |\n| --- | --- | --- |\n| what brightness is | how many packets | not how strong |\n| what wavelength is | energy per packet, as 1/λ | shorter is stronger |\n| the test | cut-off / wavelength ≥ 1 | nm over nm, no constant |\n| your eye | 700 / 940 = **0.74** | the remote is invisible |\n| a phone camera | 1,100 / 940 = **1.17** | a bright flash |\n| your body heat | 1,100 / 9,400 = **0.12** | silicon can never see it |\n| a solar panel | a quarter past the cut-off | lost before it starts |\n\n**The one line to remember:** a sensor is not a dimmer that fades out, it is a door with a height limit -- and the one number worth knowing about any sensor is the wavelength at which the door shuts."
        }
    };
}
