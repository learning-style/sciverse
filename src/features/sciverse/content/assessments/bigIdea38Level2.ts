import { AssessmentData } from '../../types';

/**
 * Big Idea 38 Assessment -- LEVEL 2 (grades 6-8).
 * Covers L2P38 (correction = gain x error, so the loop works between 0 and 2 and weaving
 * means the gain is too HIGH), L2C38 (a sensor is a threshold: cut-off / wavelength must
 * reach 1), L2B38 (a bat cannot call again until the echo is back, so the target sets
 * the rate).
 *
 * The theme is that a sense-and-act loop is a chain of three links -- what you can sense,
 * how often you can look, and how hard you correct -- and the first two are handed to you
 * by physics, so the only one an engineer chooses is the last.
 *
 * 12 questions: 4 easy -> 4 medium -> 4 hard, four per discipline, answers spread
 * 3/3/3/3 and each verified in place.
 */
export const bigIdea38Level2Assessment: AssessmentData = {
    bigIdea: 38,
    level: 2,
    title: 'How Do Robots Sense and Act?',
    subtitle: 'Level 2 -- Three Links in One Chain',
    icon: '🔁',
    questions: [
        // -- EASY --
        {
            id: 1,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'A shower runs too cold, you turn the tap, it runs too hot, you turn it back, and you never settle. What is wrong?',
            options: ['The tap is badly made, and a better mixer would settle in one go', 'Each correction is too big, so you pass the temperature you wanted and have to come back', 'You are not paying close enough attention to the water', 'The water supply itself is fluctuating, which no amount of adjusting can fix'],
            correctIndex: 1,
            hint: 'What would happen if you corrected by exactly half of what was wrong each time?',
            explanation: 'Correcting by half your error never overshoots: 10 too cold becomes 5, then 2.5. Correcting by more than twice your error leaves you further away than you started, and the next correction is bigger again. The wobble is a property of the loop, not a fault in the tap, and it has a number.'
        },
        {
            id: 2,
            difficulty: 'easy',
            discipline: 'chemistry',
            question: 'Point a TV remote at a phone camera and press a button: the screen shows a bright flash. Look at the remote directly and there is nothing. Why?',
            options: ['The flash is too quick for an eye to catch but slow enough for a camera', 'The camera amplifies the light far more than an eye can', 'The remote emits at 940 nm, which is past your eye\'s 700 nm limit but inside silicon\'s 1,100', 'The camera is picking up radio waves from the remote rather than light'],
            correctIndex: 2,
            hint: 'Hold the button down with the remote an inch from your eye. Still nothing.',
            explanation: 'Light arrives in packets and each packet\'s energy goes as 1 / wavelength, so freeing an electron needs one packet strong enough. Every material has a cut-off: 700 nm for an eye, about 1,100 for silicon. 700/940 = 0.74 and 1,100/940 = 1.17, which is exactly why remotes are built at 940 — invisible to people, obvious to a cheap detector.'
        },
        {
            id: 3,
            difficulty: 'easy',
            discipline: 'biology',
            question: 'A bat will not call again until the last echo is back. With a moth 3 metres away and sound at 343 m/s, how often can it call?',
            options: ['About 114 times a second, since the sound covers 3 metres in 8.7 ms', 'About 17 times a second, which is the rate a hunting bat actually uses', 'As often as its throat allows, which is far more than the echo needs', 'About 57 times a second — the echo travels 6 metres and takes 17.5 ms'],
            correctIndex: 3,
            hint: 'The sound makes the journey twice.',
            explanation: 'Out and back is 6 metres, which takes 17.5 ms, so at most 1/0.0175 = 57 calls a second. Calling faster would leave the bat unable to say which call an echo answered — the difference between 3 metres and 1 metre, while flying at 5 m/s. So the distance to the target sets the rate of the whole loop, and the bat does not choose it.'
        },
        {
            id: 4,
            difficulty: 'easy',
            discipline: 'physics',
            question: 'A robot is 100 units off its line and its gain is 0.5. Where is it after two corrections?',
            options: ['50 units off, because it halves the error once and then holds', '25 units off — it halves the error each time, so 100 becomes 50 becomes 25', 'On the line, since two half-corrections add up to one whole one', '0 units off the first time and then it stays there'],
            correctIndex: 1,
            hint: 'What is left after a correction is (1 - gain) times what you had.',
            explanation: 'error left = (1 - gain) x error, so a gain of 0.5 halves it every step: 100, 50, 25, 12.5. It creeps in from one side and never crosses the line. A gain of 1.0 would land exactly, in one step — but nobody uses that, because it is perfect only for a perfect measurement.'
        },
        // -- MEDIUM --
        {
            id: 5,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'A sensor has a 1,100 nm cut-off and you shine 1,400 nm light on it. You then make that light a thousand times brighter. What does the sensor read?',
            options: ['A thousand times more than before, since brightness and signal are proportional', 'A faint signal that a longer exposure would recover', 'It would read correctly but with far more noise than usual', 'Nothing, either way — past the cut-off no single packet is strong enough, and a thousand weak ones cannot combine'],
            correctIndex: 3,
            hint: 'Can two people who can each jump one metre together jump two?',
            explanation: 'Brightness is how MANY packets arrive; wavelength is how much each one carries. Freeing an electron takes one packet above the threshold, and two below it do not add up. So past the cut-off the signal is not faint, it is absent — which is why a security camera uses 850 nm lamps rather than hiding them further into the infrared.'
        },
        {
            id: 6,
            difficulty: 'medium',
            discipline: 'biology',
            question: 'A hunting bat shortens its call from about 3 ms to about 0.3 ms as it closes on a moth. Why?',
            options: ['A shorter call uses less energy, which matters in a long chase', 'A shorter call is higher pitched, which reflects better off a small insect', 'Shorter calls carry further, so it can track the moth after a miss', 'Because a 3 ms call blinds it inside 0.51 m, and the moth is about to be closer than that'],
            correctIndex: 3,
            hint: 'What happens if the echo arrives while the bat is still shouting?',
            explanation: 'blind inside = speed of sound x call length / 2, so a 3 ms call is deaf inside 0.51 m and a 0.3 ms call inside 5 cm. A bat closing on a moth would otherwise go deaf to exactly the thing it is chasing — getting nearer makes it worse. Shortening the call is the loop rebuilding its own sense organ mid-hunt.'
        },
        {
            id: 7,
            difficulty: 'medium',
            discipline: 'physics',
            question: 'A line-following robot weaves: it crosses the line, overshoots, comes back, overshoots again. Its gain is 1.7. What should you do?',
            options: ['Turn the gain down. Weaving means it is already overcorrecting, and past 2.0 each overshoot grows', 'Turn the gain up, since it is clearly not correcting hard enough to hold the line', 'Leave it — weaving around the line is how a correcting loop is supposed to look', 'Slow the robot down, which is the only thing that affects weaving'],
            correctIndex: 0,
            hint: 'At what gain does the robot start crossing the line at all?',
            explanation: 'Any gain over 1 overshoots, and the weaving is the evidence. At 1.7 it still converges (10, -7, 4.9, -3.4); at 2.3 it grows (10, -13, 16.9, -22) and the robot leaves the line. The instinct to turn it up when it weaves is exactly backwards, which is also why people oscillate shower taps.'
        },
        {
            id: 8,
            difficulty: 'medium',
            discipline: 'chemistry',
            question: 'A night-time security camera with a silicon sensor (1,100 nm cut-off) needs an invisible lamp. Lamp A is 850 nm, lamp B is 1,400 nm and is even harder to notice. Which should it use?',
            options: ['Lamp B, because it is completely invisible and the camera is built for infrared', 'Either — both are beyond what people can see, so the choice is about cost', 'Lamp A: 1,100/850 = 1.29 so the sensor responds, while lamp B would light a scene the camera is blind to', 'Lamp B with a longer exposure, which recovers the weaker response'],
            correctIndex: 2,
            hint: 'Work out the division for each lamp before choosing.',
            explanation: '1,100/1,400 = 0.79, so lamp B lights the room perfectly and the camera records darkness. This is why security cameras show a ring of faint red dots at night: 850 nm lamps spill slightly inside the eye\'s 700 nm edge, and that visible glow is the price of the sensor being cheap silicon.'
        },
        // -- HARD --
        {
            id: 9,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'A robot with an ultrasonic sensor drives at 2 m/s toward a wall 0.5 m away. Its processor does a million operations a second. How often can it learn anything new about the wall?',
            options: ['About a million times a second — the processor is the fast part and the sensor keeps up', 'About 343 times a second, because the echo takes 2.9 ms, during which it travels 6 mm closer', 'About 2 times a second, since it must stop to take each reading', 'Continuously, since ultrasound is a constant beam rather than a series of pings'],
            correctIndex: 1,
            hint: 'The processor is not the thing being waited for.',
            explanation: 'The echo takes 2.9 ms, so the chip performs about three thousand operations while it is in the air, every one working from a measurement already 6 mm out of date. The slow part of a sensing loop is almost never the thinking — it is the sensing, and the sensing is limited by something nobody chose.'
        },
        {
            id: 10,
            difficulty: 'hard',
            discipline: 'physics',
            question: 'A robot with its gain set to 1.8 works fine. Its sensor then starts reading 20% high. What happens, and why does it matter more than it sounds?',
            options: ['The real gain becomes 1.8 x 1.2 = 2.16, which is past the cliff at 2, so the robot that worked yesterday runs away today', 'It gets 20% less accurate, which is a proportional and manageable loss', 'Nothing much: 20% is a small error and the loop corrects for it automatically', 'The robot stops, since the sensor error makes it believe it is already on the line'],
            correctIndex: 0,
            hint: 'Correcting for an error bigger than the one you have is the same as raising the gain.',
            explanation: 'A sensor reading 20% high multiplies the effective gain by 1.2. At a set gain of 1.0 that gives 1.2, comfortably inside the working range. At 1.8 it gives 2.16, past the cliff. This is why nobody uses the best gain of 1.0: what a low gain buys is the margin between your setting and the cliff.'
        },
        {
            id: 11,
            difficulty: 'hard',
            discipline: 'chemistry',
            question: 'Silicon cuts off at 1,100 nm, and about a quarter of the sunlight reaching the ground is at longer wavelengths. What does a solar panel do with that quarter?',
            options: ['Nothing — it passes through or becomes heat, and the loss is written into the periodic table rather than the engineering', 'It converts it at a lower efficiency, which better anti-reflective coatings improve', 'It converts it to heat which the panel then uses, so none of it is wasted', 'It is absorbed by the glass cover before reaching the silicon at all'],
            correctIndex: 0,
            hint: 'A solar panel is a light sensor used backwards. The same threshold applies.',
            explanation: 'Every packet longer than 1,100 nm is too weak to free an electron. And the other end is wasted too: a blue packet at 470 nm carries 2.34 times what silicon needs, one packet frees one electron, and the surplus becomes heat. Silicon is squeezed from both ends, which is most of the gap between a panel\'s real efficiency and 100%.'
        },
        {
            id: 12,
            difficulty: 'hard',
            discipline: 'biology',
            question: 'The three lessons measured a gain, a cut-off and an echo delay. What do they add up to?',
            options: ['Three separate problems, each solved by better engineering in its own area', 'That sensing is harder than acting, so most of a robot\'s cost is in its sensors', 'That a loop is a chain of three links — what you can sense, how often you can look, and how hard you correct — and the first two are handed to you, so the only choice is the last', 'That biological loops are always faster than engineered ones'],
            correctIndex: 2,
            hint: 'Which of the three numbers does a designer actually get to set?',
            explanation: 'The cut-off belongs to the material, the echo delay belongs to the speed of sound and the distance to the target, and the gain is the one thing chosen. A bat runs all three at once in the dark at full speed, which is the answer B38 was reaching for — and it adjusts the one link it can, shortening its call as the moth closes.'
        }
    ]
};
