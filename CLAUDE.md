# Sciverse

Interactive science lessons across physics, chemistry and biology, built as a
React + TypeScript + Vite single-page app. Live at
https://learning-style.github.io/sciverse/

This file is the project's working memory. It replaced a Copilot instructions
file; Claude Code in VS Code is the only assistant used on this project.

## The curriculum

Every topic is a **Big Idea** — a question like *Why Do Things Move?* — answered
three times, once per discipline, in a fixed order:

| | | |
|---|---|---|
| **P** | physics | the mechanism |
| **C** | chemistry | the materials |
| **B** | biology | ties the other two together |

Biology comes last deliberately: it closes the Big Idea and its summary table
covers all three lessons.

Each Big Idea is then taught at up to three depths. **A level does not add facts
on top of the one below — it removes a simplification that one depended on.**
Every Level 3 lesson says so, and names the simplification still standing in
itself.

| Level | Grades | Verb | What changes |
|---|---|---|---|
| **1** | 3–5 | Explore | Plain language, one control, a checkpoint. No formulas. |
| **2** | 6–8 | Calculate | Real units, two controls, one formula, a worked example. |
| **3** | 9–12 | Model | Derive and rearrange, question the assumptions, real data. |

Level 1 is complete: 50 Big Ideas, 150 lessons, 50 assessments. Levels 2 and 3
are being built in Big Idea order.

**Depth comes in three kinds, and only one of them is arithmetic.**

| | What it does | Example |
|---|---|---|
| **Mechanism** | why the level below's rule is *true* | L3P6 derives buoyancy from the pressure difference — no new machinery at all |
| **Limit** | where the rule *breaks* | L3P3: no engine beats 1 − Tc/Th |
| **Quantity** | puts a number on it | L3B16 |

Mechanism lessons are at once the **simplest and the deepest**, because explaining
why something is true needs no new apparatus. Prefer *"why is the Level 2 rule
true?"* over *"here is a more accurate formula"*.

**Three questions before writing a Level 2 or Level 3 lesson:**

1. Does the learner already **feel** the simplification? Is there a tension they
   would notice unprompted?
2. Can they **reason** to the removal with maths they already own — or must they
   accept a formula? Chain it to something they have: L3P8 adds thermal
   resistances *"just as L2P7's resistors added"*; L3C3 makes fuel energy *"the
   difference between the bonds broken and the bonds made"*.
3. Does the number **change a decision**?

A lesson that fails (2) is a recipe, however correct. L3B16 first handed over
`weight = 1/error²`, which cannot be derived at this level — so a learner did
arithmetic they could not justify. It now generalises L2B16's own rule (errors add
through their squares) to any split of the vote, has the learner **try splits**,
and lets them find the lowest point at 94% — which is 16 to 1, and (20/5)² = 16.
Same figures, same conclusion, reached rather than received. What is still
standing became honest too: *proving* 1/error² optimal needs statistics beyond
this level.

An asserted formula is acceptable where it is genuinely on the school syllabus —
Nernst in L3C7, Henderson-Hasselbalch in L3C11 — or where the law is empirical and
the lesson **says so**, as L3B10 does for S = cA^z. It is not acceptable when the
formula belongs to no syllabus at this age.

**A finished lesson that sits above its level goes to `docs/level4/`, not the bin.**
L2P23 was stress concentration -- `K = 1 + 2a/b` -- which is engineering-level for
grades 6-8. It is kept whole there with a `.parked` suffix, outside `include: ["src"]`
so neither tsc nor the checkers can reach it, and with a README saying why it moved
and what reinstating it would cost. The science was checked and the layout simulated;
that work should not be thrown away because the level was wrong.

**Check a Level 2 lesson against the question Level 1 actually asked.** The giveaway
here was not the difficulty but a word count: P23 opens with *"why do bridges fail
after many small loads?"* and names **fatigue** five times, and L2P23 named it
**zero** times. It had answered the *concentration* half of Level 1 and skipped the
*repeated-loads* half -- which is the half a learner has actually seen happen, every
time they have snapped a paperclip. The replacement is that paperclip.

**Replacing a lesson means hunting its cross-references.** L3P23 was built to
demolish L2P23's formula, so it now has to **introduce** `K` itself before taking it
apart. L2B23 referred to the crack six times, and the whole Level 2 spine had been
"boundaries, not bulk", which only held because the physics was a crack. With fatigue
in place the truer spine is that **all three Level 2 lessons are something spent at a
rate** -- a life of bends, a thickness of zinc, a distance between edges -- so all
three are a division, and in every case the rate is what can be changed. Boundaries
still close Level 3, where they genuinely hold.

**Where the curriculum actually stands** (audited September 2026, by reading each
lesson's header *and* body — a header alone will mislead you):

| | Mechanism | Mechanism + Limit | Limit | Quantity only |
|---|---|---|---|---|
| Level 2 (88) | 24 | — | 13 | 51 |
| Level 3 (81) | 15 | 41 | 17 | 8 |

Big Ideas 17 and 18 were built after that audit and are counted above, as are 19 to
24. **Everything after Big Idea 18 was classified by whoever wrote it**, which is not
the same as being audited -- the September count came from reading bodies with fresh
eyes, and L3P15 shows how far a header can mislead. The rows for 19-24 are worth
re-reading rather than trusted, and the figure to be most sceptical of is Level 2's
19 Mechanism lessons: a lesson whose verb is *Calculate* can look like it explains
why its rule holds when it has only stated the rule carefully. Big Idea
18's Level 3 is the pattern to copy: **L3P18 is pure Mechanism** and adds no new
machinery at all — it derives the tilt across a bend from circular motion and a
force balance, `Δh = v²w/(gR)`, and then explains *both* banks from the one fact
that a single tilt is set by the average speed while the surface runs faster than
the bed. **L3C18 is a Limit** — concentration is not a property of the rock, and
`C = aQ^b` with b ≈ −0.1 rather than −1 is stated as empirical because it is.
**L3B18 is Mechanism closing the Big Idea**, and it earns its place by making
L2B18's checkpoint unwinnable on purpose: the supply arithmetic there is right,
the trout still dies, and the missing term is the fish's own demand.

Big Idea 19 is the strongest Level 3 trio so far: **all three are Mechanism**, and
all three are about the same pore space P19 names in its first paragraph. L3P19
derives the falling soaking rate from two forces and a growing distance; L3C19
explains why one nutrient leaves and another stays from a single minus sign;
L3B19 derives L2B19's rotting share from water and air competing for the same
pores, with a peak near 60% full. A dial that reads *How Full of Water the Pores
Are* is doing three lessons' work at once.

Big Idea 20 does something the earlier trios did not: **each Level 3 lesson is
answerable only because an earlier one stated its assumption.** L3P20 derives the
`(n - 1)` that L2C20 openly borrowed, and closes by noting that it assumed one
speed of light in the glass. L3C20 relaxes exactly that assumption and the whole
Abbe-number trade falls out -- *the limit was visible in the assumption before the
consequence was measured*. That is what a **Still standing** line is for, and it
is worth writing them precisely enough to be picked up later.

Big Idea 21 is the first trio where **all three lessons are about the same
structural fact**: a cycle is what you use when you cannot store. L3P21 is
Mechanism + Limit and the cleanest **Mechanism** argument in the curriculum — the
Earth is in free fall, so an *even* pull raises no tide, and taking the difference
of a 1/r² pull costs one power of r. That single exponent derives L2P21's borrowed
spring/neap 2.70 from mass and distance alone, and dismisses planetary alignments
by a factor of ten million. L3C21 is Mechanism + Limit too, and its limit is
unusual: **the sink is consumed by its own work**, because absorbing one CO₂
spends one carbonate ion, so the Revelle factor rises as the ocean absorbs and the
two dials are not independent. L3B21 is **Mechanism**, and it is the one to study
for how a Level 3 lesson should treat a Level 2 finding it inherits.

**L2B21's alarming number became L3B21's mechanism.** Level 2 measured a reserve of
5.5 minutes and left it looking like a design flaw. Level 3 shows the thinness *is*
the sensor: spending ATP removes from the large pool and adds to the small one, so
the fractional changes differ by exactly `[ATP]/[ADP]` and a 1% fall in ATP is a
10% rise in ADP. A level does not only remove a simplification — at its best it
**reverses the sign of the level below's conclusion** while keeping every figure.

Big Idea 22 is the first trio where **all three Level 3 lessons are Mechanism +
Limit**, and the first where the three disciplines converge on a single word. L3P22
does something no other lesson does: it takes L2P22's admitted assumption, **measures
how wrong it is** (straight lines turn the 103° shadow into a 3,966 km core against
the real 3,480), and shows that the error is the discovery — because *an imprecise
measurement scatters and a wrong model leans*, a consistent 14% is a measurement of
the speed gradient. The liquid outer core is then proved by an **absence**: no S-wave
anywhere beyond 103°, because a liquid has no shear strength. L3C22 calculates what
L2C22 looked up — `E(n) = -13.6/n²` gives all four visible hydrogen lines inside
**0.04%** — and its limit is sharp: sodium's 2.105 eV fits **no** integer pair, because
eleven electrons screen one another. L3B22 explains why there is an echo at all from a
mismatch in `Z = density x speed`.

Big Idea 23 is the second trio where **all three Level 3 lessons are Mechanism +
Limit**, and the one whose handover was redesigned after it was built. L2P23 is
fatigue -- a paperclip's `life = 4 x (90/angle)³` bends -- and it closes by saying
plainly that it never told you *what* the invisible damage is. L3P23 answers that in
its first line: a **crack**, a little longer after every bend, which turns *when
does this break?* into *how long a crack is too long?* It then raises
`K = 1 + 2a/b` as the natural guess and pushes it until the formula claims that
**any scratch breaks anything** -- which it must, because K runs to infinity at a
real crack tip. The resolution changes what fracture is *about*: a crack must pay
for the new surface it makes, release goes as stress² x length while cost per
millimetre is constant, so **length replaces sharpness** and the critical crack is
12.7 mm in steel against 62 µm in glass. L3C23 does the same for
a different impossibility -- a coating that protects steel it is not covering -- and
the resolution is that the steel is **the wrong electrode**, not a covered one.
L3B23 is the cleanest **unification** in the curriculum: L2B23's "half the short
side" and "the radius" were one quantity all along, the **inradius**, and naming it
explains stitching, the surgeon's ellipse and the graft at once.

**A lesson may introduce a formula in order to demolish it, and both halves can
live at one level.** That contradiction was first built as a handover across two:
L2P23 gave K, L3P23 broke it, and the learner arrived at Level 3 already wanting the
answer rather than being told one was owed. It is a good shape and worth reaching
for -- but it only works if the setup half genuinely belongs at the lower level, and
`K = 1 + 2a/b` did not. Moving it left L3P23 owning both halves, which cost one
paragraph and lost nothing. **Where the setup cannot sit a level down on its own
merits, put setup and payoff in the same lesson rather than mis-levelling the
setup.** The replacement handover is better anyway, because L2P23 now ends on a
question it states but cannot answer.

**Cross-references outlive the lesson they point at.** Replacing L2P23 left three
behind: L3B23's closing table gave `K = 1 + 2a/b` as the **Level 2** physics rule
and credited Level 3 with removing *the sharpness*, and the Level 3 assessment
opened by calling the formula *L2P23's*. **Not one of the checkers can see this** --
the text is well-formed, every word still appears in some lesson, and nothing in the
repo records which lesson a claim was borrowed from. So after replacing a lesson,
grep the corpus for **its ID and for its formula**, and read the **other two
disciplines' closing tables**, which are where the level-by-level rows live. The
replaced lesson's own siblings were already correct; the stale rows were all in the
level above.

**The three disciplines read the same word.** A difference in wave speed, a difference
in electron energy, a difference in impedance — and each instrument is **blind to
sameness**: uniform rock, evenly spaced levels and uniform tissue are all invisible.
That is the actual answer to the Big Idea, and no single lesson states it.

**L3B22 also repeats L3B21's reversal, which makes it a pattern rather than a
curiosity.** Soft tissue against liver reflects **0.0037%**, so eight boundaries still
pass 99.97% of the pulse and it reaches the bottom intact; a 50% reflector would show
the first boundary brilliantly and nothing behind it. **Ultrasound works because its
echoes are faint**, exactly as a cell's tiny ATP store is what makes its sensor sharp.
Twice now the apparent weakness has turned out to be the mechanism — worth looking for
a third time.

Big Idea 24 is the first trio where **each Level 3 lesson removes something its
Level 2 lesson had already confessed to**, which turned out to be easier to write
than guessing at a simplification. Its Level 1 lessons are among the vaguest in the
curriculum -- dials called Pressure and Resistance and not a number anywhere -- so
Level 2 had to invent the question as well as answer it: **which part of a network
is actually deciding?** The answer needs only two rules, and they are opposites.
L2P24 has capacities **add** across pipes that sit side by side, so the narrowest
pipe is often the wrong one to replace. L2C24 has two reaction routes **divide** one
stream of carbon, because they compete for the same material -- so doubling both
routes changes the share by exactly nothing, while doubling both pipes doubled the
delivery. **Same picture, opposite arithmetic, and the difference is who owns the
material.** L2B24 closes it with a queue of three steps whose limit **moves three
times in three days** while the tree does not change.

The lesson for the next Big Idea is about where Level 3 comes from. **A Level 2
lesson that names its own weak point precisely has written the Level 3 lesson's
first paragraph.** L2P24 said *take the smaller of the two lines* and could only
prove *no more than*; L3P24 proves the rest, and **being stuck is itself a cut** --
mark everything still reachable and the edge of what you marked is the bottleneck,
with everything forwards full and everything backwards empty. L2C24 stated in
passing that the gases rush away and never come back; L3C24 removes exactly that
sentence and **the speeds vanish from the answer entirely**. L2B24 admitted its
capacities were handed over; L3B24 derives the xylem's from a cost that falls
against one that rises.

**L3B24 is the fourth closing biology lesson to turn on a shape, and the first whose
shape is forgiving.** At the best radius the friction cost is *exactly* half the
upkeep -- at every flow, whatever the constants -- which lets a learner find the
optimum by inspection instead of by differentiating, and makes the arbitrary units
cancel out of a ratio. That puts r³ proportional to Q, so conservation at a junction
gives **r₀³ = r₁³ + r₂³** with no new biology at all. And the bottom of the curve is
**flat**: 10% off the best radius costs under 5%. That one fact answers two things at
once -- why one xylem can serve every kind of weather, which L2B24 raised and could
not resolve, and why real measurements scatter around Murray's law while the rule
still holds. **Near the bottom, almost right is almost free.**

Big Idea 25 is the trio where **all three Level 3 lessons land on the same number**,
and it is the strongest close so far. Its Level 1 lessons are the jargon high-water
mark of the curriculum -- *chaotic*, *nonlinear*, *trajectory*, *deterministic*,
*propagation*, *amplification*, *cascade*, and not one number anywhere -- so Level 2
had to find the question too. It is this: **a tiny cause becomes a big effect only by
being multiplied, so the size of the effect is set by how many repeats and never by
how big the cause was.** L2P25 doubles a forecast error, L2C25 sends a carrier round
a cycle, L2B25 multiplies a switch gene's reach layer by layer, and each one's
punchline is that the obvious proportional answer is wrong: a **thousand**-fold
better thermometer buys a fixed **fifteen days**.

Then Level 3 supplies the half that was missing, and it is the same half three times.
**L3P25** finds L2P25's doubling inside the rule -- a step multiplies a difference by
the **slope** of whatever it is pushed through, and at r = 4 the measured multiplier is
**2.0000**, so the assumed 2 was a slope all along. **L3C25** takes the lid off
L2C25's formula by letting a cycle hand back **b** carriers instead of one, and
1/(1-b) **generalises** the old chain length rather than replacing it, since b = 1-p
returns 1/p exactly. **L3B25** gives real genes a **spare switch**, so g = breadth x
share and the threshold share is 1/breadth.

**Three unrelated multipliers -- a steepness, a count of atoms, a count of genes --
and one dividing line at exactly 1**, with **1/(1 - multiplier)** accelerating into it
in all three. So Level 2's answer was the first half and Level 3's is the second:
**a repeated multiplication has only ever had one question, and it is which side of 1
the multiplier is on.** Below it everything fades however long you wait; above it
nothing stops. Chaos, explosion and developmental catastrophe are three subjects on
the wrong side of the same number, and L3B25 earns the close by pointing out that
living networks are **below** it as a condition of existing -- a lineage with g above
1 has a schedule rather than a risk, so the ones above the line are not here to be
studied.

**Big Idea 26 needed a collision scan before it needed a design**, and that is the
transferable part. Most of its listed ground was already owned: **Big Idea 8 has
humidity, dew point and cloud base** -- L2C8 and L3C8, including the 9.8 C/km dry
lapse rate and cloud base at 125 m per degree -- and **L2P25 had just taken the
forecast horizon**. What was left was better than what was taken. Isobars, Coriolis,
geostrophic wind, hPa and chirp rates are all unused in the corpus, so Level 2 became
**isobar spacing, two cooling rates and a cricket**, and the Big Idea's real question
turned out to be *what can you see, and what rule connects it to what you want?*

Level 2's answer is that **predicting weather is measuring a proxy and applying a
calibrated rule**, which is genuinely how it is done. L2P26 reads the wind off the
**spacing** of the isobars and not the numbers on them -- 8 hPa over 200 km and 40
over 1000 forecast the same 104 km/h. L2C26 compares the surroundings' cooling rate
with the 10 C/km a rising bubble cools at, and **the ground temperature cancels out**,
so a 32 C town stays quiet while a 19 C town storms. L2B26 uses Dolbear's 1897 cricket
law and makes its second dial the counting **window**, because that is where a
calibrated proxy really fails.

**Then Level 3 took Level 2's calibration constants apart and found the same thing in
each: a dependence nobody had noticed.** The 26 km/h hid **sin(latitude)**, so there
is no rule at all at the equator. The 10 C/km hid **whether condensation had
started**, so there is a second threshold at 5.5 and a conditionally unstable band
covering most days. **A calibration constant is a dependence you have not
noticed yet, and the rule's range is wherever that dependence starts to matter** --
which is why a more precise wrong constant is still wrong, and why **a derivation
gives you the rule and its limits out of the same algebra** while measuring never can.

**The biology deliberately breaks that pattern, and it took two attempts to get there.**
The first L3B26 asked why Dolbear's fitted straight line works at all, given that
chirping is muscle chemistry and chemical rates double every 10 C -- so the line is a
**chord** through a doubling curve, exact at its two anchors, 25% high between them,
and worth about ten degrees. The maths is clean and the lesson was wrong anyway: a
reader read it and said there was not much biology in it. **Strip it down and it is
approximation theory with one line of biology as a premise**, which is not what a
**B** slot is for. It is parked whole in `docs/parked/`.

**The replacement changes the question instead of taking a constant apart.** L3B26 is
now **degree-days**: an organism develops on *accumulated* warmth, so the event comes
when `sum(daily mean - base)` reaches a species constant, and the base temperature is
L2B26's 13 C cricket silence **promoted from a nuisance to the mechanism**. Then the
result worth having -- spreads add through their squares (L2B16), so the accumulated
total after 70 days is uncertain by only `3 x sqrt(70) = 25` degree-days, which is
**+/- 2.5 days seventy days ahead** from a forecast that expires in a fortnight.
**A prediction that depends on the weather beats a prediction of the weather**, because
everything that makes tomorrow uncertain is exactly what averages away in a total. Its
honest limit is the independence `sqrt(n)` needs: five-day **spells** leave 14
independent pushes of 5 sigma each, so the figure is **+/- 5.6 days, not 2.5**.

**So a P/C/B slot has to earn its discipline.** The test is not whether the lesson is
correct or even good -- it is whether removing the discipline would leave the lesson
standing. Chord-through-a-curve survives with no biology at all; degree-days does not.

**Big Idea 27's Level 3 is the first trio where all three lessons turn out to be about
the same contractions**, and it got there by explaining Level 2's numbers rather than
adding to them. L2P27 had measured a squeezing wave at 3 cm/s against food advancing at
0.04, concluded the muscle must be mixing, and never said how a muscle moves food at
all -- so the conclusion was read off a ratio.

**L3P27 supplies the mechanism and the ratio becomes a measurement.** Peristalsis is a
travelling pinch, so the mouthful is *enclosed* and gravity is left with no path: all it
can do is add weight, which is why you can drink standing on your head. Pressure is
measured in **centimetres of water** on purpose, so the test is cm against cm with no
`rho g h` and no conversion -- 80 against a 25 cm lift is a margin of 3.2. Then the two
confirmations that make it a mechanism rather than a story: a sealing travelling ring
cannot be slipped past, so food moves at the wave speed, predicting an **8 second
swallow** against a real five to ten; and if the small intestine's rings did that, food
would cross 600 cm in **200 seconds** rather than 4.2 hours. So `0.04/3 = 1/75` is a
**count** -- about one contraction in seventy-five travels.

**L3C27 earns the number the whole Big Idea rested on.** Joining two glucose molecules
releases one water, so a unit *inside* a chain is 162 g/mol and not glucose's 180 -- and
**162/180 = 0.900 exactly**, so using free glucose is precisely 10% low at any mass.
**The missing tenth is the water**, which makes the bond count and the molar mass the
same fact. Its limit is a different kind from L2C27's: 3% of the joins are α-1,6, facing
sideways, and amylase cannot cut them at any dose. **Not enough is fixed by more of it;
not able is fixed by nothing** -- an enzyme is a shape, not an effort.

**L3B27 closes it by noticing the two are the same fact.** A free enzyme is paid in
**time**, a fixed one in **contact**, and L2B27's margin of 8.6 was a complete answer to
97% of the question because every term in it was about time or about the fluid. Contact
is bought by squeezes: `contacts = (length/speed) x rate` is about **2,500 presses** per
mouthful. The two dials then separate visibly -- length buys both, while the contraction
rate buys contacts and leaves the margin *exactly* where it was, so weak contractions
halve the presses while **every number a stopwatch can reach stays normal.**

**And the close is a reversal, which makes it the third instance of that pattern.**
L3P27's seventy-four non-travelling contractions in every seventy-five look like a gut
running at 1.3% efficiency. They are the presses. **Going nowhere is the mechanism** --
transport has to happen once per mouthful, contact two and a half thousand times. With
L3B21's tiny ATP store sharpening its sensor and L3B22's faint echoes reaching the
bottom, that is three times an apparent weakness has turned out to be the mechanism:
**when a biological system looks badly designed, check what the apparent waste is paid
for.**

**Big Idea 28's Level 2 is the first trio where all three lessons are the same shape --
a product of two factors -- and each one asks which factor has run out of room.** Its
collision scan mattered more than any so far, because the obvious ground was taken twice
over: **L3P11 owns flow resistance comprehensively** (pressure drop = flow x resistance,
resistance as 1/radius^4, the 85 mmHg over 5 L/min), and **Big Idea 5 owns homeostasis,
negative feedback and set points** (b5, l2b5's sweat heat budget, l3b5). So Big Idea 28
had to be about the *matching between* systems rather than the mechanics of one, which
is what its own question actually asks.

**L2P28** is the pump, not the pipes: `blood per minute = heart rate x volume per beat`.
70 x 70 = 4.9 L/min, and an adult holds about 5 litres, so the heart sends the whole
supply round in roughly a minute. Sprinting is 180 x 110 = 19.8, and the gains multiply
-- 2.6 x 1.6 = 4.0. The rate has far more room than the volume, and turned round the
formula becomes a diagnosis: 4.2 L/min on a pulse of 100 is 42 mL a beat, a racing pulse
moving *less* blood than a resting body. **L2C28** weighs what C28 only described:
`sugar = concentration x volume`, so 0.9 x 5 = **4.5 g**, less than a teaspoon, against a
5.5 g gap and a 15 g slice. **L2B28** closes it with `oxygen used = flow x taken per
litre`, 5 x 50 = 250 mL/min rising to 20 x 170 = 3,400.

**The spine is that in each one a different kind of tightness binds**, and the body
routes around it rather than breaking it: the volume per beat runs out of **filling
time** (0.86 s at 70 beats, 0.33 s at 180), so the heart beats more often; the blood has
**no room at all**, so the clearing runs *during* the meal; and oxygen per litre has a
**hard ceiling at 200 mL**, so a trained heart moves more litres instead. **Working
together means having another factor to push on** -- and the useful question of any
product is never how big a factor is but how much room it has left. The check question
makes that concrete: at 190 mL/L, 190 is a far bigger number than the flow's 20 and it
is the useless one.

**L2C28 also pays Big Idea 27 back.** Its 5.5 g gap against a 15 g slice looks
unsurvivable until you divide by L2C27's 29 minutes: 15/29 is about **0.5 g a minute**,
and a resting body clears about 0.5 g a minute. The gut's slowness is not a defect, it
is what makes a teaspoon-sized buffer work -- and a drink with 40 g absorbed in ten
minutes arrives at 4 g/min, eight times the clearance, which is a far harder problem
than more grams eaten slowly.

**Big Idea 28's Level 3 is the first trio built entirely from what Level 2 confessed
to**, and it took no guessing at all -- each of the three *still standing* lines was the
next lesson's first paragraph, which is the cheapest way to find a Level 3 there is.

L2P28 said *past about 180 the filling time runs short, so the product stops rising --
which this lesson states but does not model*. **L3P28 models it.** A cycle is `60/rate`
seconds in two parts, and the **squeeze** is a contraction of muscle about **0.20 s**
long that cannot be hurried -- so **every second taken off the cycle comes out of the
filling**, and a full 110 mL needs 0.15 s. That puts the best rate at `60/0.35 = 171` and
the output at **zero** at `60/0.20 = 300`, where the whole cycle is the squeeze. Above
the peak the rate **cancels** and the output falls in a straight line. It corrects L2P28
gently -- its 180 x 110 = 19.8 becomes **17.6** -- and the real finding is that
**L2P28's two factors were never independent**: the rate sets the volume.

L2C28 said *where the sugar goes is not counted here at all*. **L3C28 counts it**, and
the answer is a colligative property: osmotic pull **counts particles and ignores mass**.
100 g of glucose in a 1.5 L liver is 0.370 mol/L, **123% of everything else the cell
holds**, 9.4 atm -- the cells would burst. The mass cannot be reduced without throwing
the energy away, **but the count can**, and joining is the only operation that does one
without the other. As glycogen, 50,000 units to a chain, the same 100 g is **0.0025%** of
normal. **Branching solves a different problem entirely** -- one branched molecule is
still one particle -- and buys release, since an enzyme works at a chain's **end**; the
branch points are the **α-1,6** links L3C27 showed amylase cannot cut.

L2B28 said *the extraction figure is an average over a whole body when a sprinting leg
and a resting arm differ enormously*. **L3B28 stops averaging.** The flow reaching one
muscle is **output x share**, and both rise: the heart manages **x4.0** while the share
goes 20% to 83%, **x4.2**, so the muscle gets **16.6** times its resting blood. With the
shares left alone it would have had 4.0 L/min, which at L2B28's 200 mL ceiling is 800 mL
of oxygen against the 3,000+ a sprint needs. **Nothing was created; it was taken**, from
the gut and the kidneys, by **arterioles** whose ring of smooth muscle doubles their
radius -- and L3P11's `radius⁴` turns a doubling into exactly **x16**.

**So the Big Idea's answer is that systems work together by trading, and each lesson
names what pays**: the filling, the cell, the gut. **C28 is the one designed best,
because it found the move that costs nothing** -- changing a count leaves the mass alone.
And the close is a **floor rather than a share**: the brain takes 0.75 L/min at rest and
0.75 at maximum, so the real architecture is one thing that cannot be touched and
everything else negotiating above it. That is why **fainting** is the first sign a total
has collapsed, and why lying flat is the treatment.

**Level 2 asks which factor has room; Level 3 asks what using that room costs the other
factor** -- and in two cases of three the answer is that the factors were never
independent. That question is worth carrying to the next Big Idea.

**It was carried, and Big Idea 30's Level 3 answered it a third time -- but the headline
is something else: it is the first trio where a lesson answers a confession made by a
different DISCIPLINE's lesson.** L2P30 admitted that its gut share and liver share were
*measured for each drug rather than worked out*. It could not have worked them out, and
saying so is the useful part: **those shares are not physics.** They belong to the
molecule, so the lesson that derives them has to be the chemistry one. **Before assigning
a Level 3 lesson from a Level 2 confession, check whose subject the confessed constant
actually belongs to** -- the three *still standing* lines do not have to be answered by
their own discipline, and forcing them to be would have left L3C30 deriving a release pH
nobody needed while the interesting question went unasked.

**L3P30 is the cheapest Mechanism lesson in the curriculum, because its whole method is
one division and an absurd answer.** Inject 1,000 ug of digoxin, measure 2.0 ug/L in the
plasma, divide: **500 litres**, for a patient who is about **70**. Seven whole people.
Nothing is wrong with either measurement, so **an impossible answer is a disproof rather
than a failure** -- the division assumed the drug stayed in the blood, and that is the
assumption that is false. Read backwards it is obvious: 3 L of plasma at 2.0 ug/L holds
**6 ug of the 1,000**, so **0.6%** is in the blood that was sampled. The mechanism is
P30's own Level 1 rule with one word added: **diffusion equalises what is free, not what
is held**, and 30 kg of muscle gripping digoxin means the crowding never equalises. Then
two decisions fall out of the same number -- the **loading dose** is target x volume, so
1.5 ug/L x 500 L = **750 ug** against a 125 ug daily dose, and **dialysis is a filter on a
pipe** that can only remove what comes down it, which is 6 ug of 1,000.

**L3C30 is the third trio running to find that two factors were never independent**, and
this time one number sets both. A drug must dissolve in **grease** to cross the gut wall
and in **water** to leave in urine -- and the kidney tubule wall is a membrane too, so
anything that crosses one crosses the other. **Greasy gets in, watery gets out, and no
molecule is both.** `P = concentration in oil / concentration in water` makes it
countable: propranolol's log P of 3.0 is **P = 1,000**, and that single number answers
**four** questions because each is really *can it cross a membrane?* -- the gut wall, the
kidney, the blood-brain barrier, and the fat L3P30 was measuring. So **the liver's rule is
not *is this dangerous?* but *is this greasy?***, which is why L2P30 was right that it
cannot tell a medicine from a poison and also why it does not need to. **The liver is the
exit, not a toll booth.** Propranolol `0.95 x 0.27 = 26%` against atenolol
`0.50 x 0.95 = 48%`: **the greasier drug crosses the gut nearly twice as well and delivers
1.8 times less**, and reaches the brain as well. So **L2P30's advice to perfect the gut
share could not be followed** -- the property that improves one share wrecks the other.
And atenolol pays: a drug the liver ignores must leave by the **kidney**, so the exit
moved organs rather than disappearing.

**L3B30 answers L2B30's question and reverses its conclusion while keeping every figure.**
L2B30 asked how many receptors must be occupied and could not say. The answer comes from
structure: a molecule in the pocket changes the protein's shape on the **inner** face of
the membrane, which switches on a **G protein**, an **enzyme**, thousands of **cyclic
AMP** messengers and thousands of **kinase** proteins -- so one pocket's binding is
answered thousands of times and the cell carries a **receptor reserve**. The quantitative
half needs no algebra at all: **nothing sticks**, so occupancy is a *share of time*, and
since settling in happens oftener with more drug while falling out does not care,
**occupied : empty = concentration : the drug's grip number**. 1:1 is half, 5:1 is 83%,
10:1 is 91%, and **a pocket can never be full all of the time** -- which is L3B15's lynx
out of hours and L3B28's 200 mL ceiling again, a thing that runs out of room.

**Then the reversal, and it is a measurement rather than a flourish.** Airway grip 1 unit,
heart grip 20 -- L2B30's own selectivity. Of twenty pockets each, **2 puffs fills 10 and
1; 20 puffs fills 18 and 7.** Ten times the dose is **1.8x** the airway response and
**7x** the heart's, and the grip numbers were 1 and 20 in every row: **the molecule did
not change, the room left did.** So **selectivity is a property of the molecule and the
dose together** -- the same twentyfold grip gives an aim of **10.5** at two puffs and
**2.7** at twenty. L2B30 said a divider is not a ceiling and ten puffs is five times at
both: **right about the dose and wrong about the effect**, which is the tremor and racing
pulse of an over-used reliever with nothing wrong with the medicine. The Big Idea therefore
closes on a condition attached to Level 2's 800-fold aim: the route, the trigger and the
shape **make the dose smaller everywhere**, and a small dose is the only place on the curve
where a grip is doing any aiming. **Aiming is not something a medicine does; it is
something a small enough dose allows.**

Two more entries in running lists. L3B30's **pair of saturating curves whose gap closes**
is the next closing-biology shape after L3B24's flat-bottomed optimum. And the **receptor
reserve** is the **fourth** apparent waste to turn out to be the mechanism, after L3B21's
tiny energy store, L3B22's faint echoes and L3B27's contractions that go nowhere -- a cell
carrying locks it will never use is what lets a 100 ug puff do a 4,000 ug tablet's work.

**A verdict has boundaries too, and a boundary is still the setting most likely to be
broken.** L3C30's lab gates on `logP >= IN_GATE` and `logOut <= OUT_GATE`, both 0.5 at
first -- so at a log P of **exactly 0.5** a drug passed *both*, and the lesson's central
claim that nothing gets in and out unaided was false at one dial position. Separating the
gates to 0.5 and 0.0 fixed it, and then the sweep earned the lab: across every setting
**three of the four verdicts are reachable and the fourth never is**, and the *in through
the gut, out through the kidney* verdict **never appears with no groups bolted on**. So
the picture proves *the liver is not optional* instead of asserting it. The rule CLAUDE.md
already had was about a threshold in a formula; **it applies just as hard to a threshold
in a word.**

**Check every figure the prose singles out against what the dial can actually reach, not
just the extremes.** Two of L3B30's explore bullets named states the lab cannot produce:
*find the dose where the heart reaches 10 of 20* needs **40 puffs** at the default
selectivity of 20 against a dial that stops at 20, and *the airway is pinned at 19 or 20
by then* is wrong at every selectivity where it is reachable at all (it is 10 to 18). The
replacement -- selectivity **10** at **20 puffs**, heart **10 of 20** while the airway sits
at **18** -- is better anyway, because it says the heart has caught up to exactly where the
airway was at two puffs. Both were found by enumerating the reachable set, which is cheap;
neither is visible by reading.

**And the lesson said rings while the lab drew rows.** Three times, in the node that
describes the picture. Every checker passed it: the words are all in the lesson, the canvas
prints none of them, and nothing compares a lesson's *description of its own visual* to the
visual. Worth a read of the `explore` node against the lab's draw calls before committing.

**The rough main-path scan is trustworthy on lessons you have just written.** CLAUDE.md
records it as reporting 87 candidates in 55 lessons and too noisy to wire in, which is
still true corpus-wide. But narrowed -- take each bolded claim in `discovery`, keep its
words over four letters, and require that *all* of them appear off the main path and *not
all* on it -- it found **four real gaps in three new lessons**, the worst being that
**L3C30's definition of the partition coefficient sat only on the misconception branch**.
A learner who answered the opening question correctly would have met `P = 1,000` in a table
without ever being told what P was. L3P30 was hiding *an impossible answer is a disproof*
and L3B30 the synthesis about climbing a worsening curve. **Run it while the intent is
fresh and the false positives are obvious; the corpus backlog can wait for a better scan.**

**`check-visual`'s `est_len` scores an interpolation as five characters, which is a
deliberate over-estimate and will occasionally flag a string that really fits.**
`log P 3.0 - 2 = log P -1.0` estimates at 33 and renders at 10px by that measure, while
its true maximum is 27 characters and renders at 12. The right response was not to widen
the checker but to shorten the string: `log P 3.0 to -1.0` is 20, names the quantity once
for both numbers, and the size of each step was already on the stage as the groups label.
**Where the over-estimate is cheap to satisfy, satisfy it** -- the backlog count only means
something if nobody argues with it.

**Big Idea 31 needed the collision scan to ask a question it had never asked before: is
another Big Idea the SAME question?** Its listed ground is water treatment, and
**Big Idea 36 is *How Do We Make Water Safe to Drink?*** -- which owns chlorination,
coagulation, pH, filtration, the indicator species, *E. coli* and the zero limit
outright. Worse, Big Idea 31's own **Level 1** lessons teach chlorine and clumping too,
so the Level 1 corpus contains a real duplication that nobody had noticed. The way out
was in 31's own title: it asks about water **and waste**, and **the waste side was
entirely unowned**. So before assuming a topic is free because no lesson names it, check
whether a later Big Idea is already asking the same question -- a grep for the topic
finds the words, not the overlap.

**And a still-standing line in a different Big Idea can commission a lesson.** L3C29 ends
by admitting *it is still silent on which germs matter: 1,400 norovirus particles is an
infectious dose and 1,400 of many others is nothing at all.* That is precisely L2B31, so
the lesson was asked for rather than invented -- and it keeps L3C29's **1,400** instead of
the textbook range, which turns a cross-reference from a liability into an asset.
**Grepping the corpus's *still standing* lines is a better way to find what a new Big Idea
should teach than reading its Level 1 lessons.**

**L2P31 is the Big Idea 28 shape again -- one structure doing two jobs -- with a sting:
the two are spent together.** Pressure from a column of water is just the height of that
column, so it is measured in **metres of water** and compared with a height directly, the
way L3P27 measures a swallow in centimetres of water: `pressure = surface height - tap
height`. **The legs sell pressure and the tank sells time**, bought with different steel --
but the surface falls as the time is spent, so a tap 25 m up has **15 m** full and **5 m**
empty against the 10 m a shower needs. **The highest tap in town fails while 3,000 m³ is
still overhead**, and a second identical tower buys the complaining taps **0.7 m** where
3 m of extra height fixes them outright.

**L2C31's finding is that the danger in used water is not the dirt, it is the food.**
Organic matter is what a bacterium eats, and eating costs oxygen: a litre of river holds
**9 mg** and eating a litre of raw sewage takes **300**, so `300 / 9 = 33 litres of river
per litre of sewage`. That is what a sewage works is actually for -- not clarity, not
germs (Big Idea 36 does germs, for water going the other way) but **eating the meal early,
in a tank, breathing from a blower instead of from a trout's water**. The line worth
keeping: **the most damaging thing you can put in a river is something harmless that
bacteria enjoy** -- milk at 100,000 mg/L needs **11,000 litres of stream per litre**, so a
2,000 litre spill is more than two days of a small one.

**L3P31 overturns the proudest claim Level 1 makes anywhere.** P31 said sewers need no
pumps. A drinking main is full and pressurised so it can cross a hill; **a sewer is an
open channel and cannot climb, anywhere, ever**, so `fall = length x slope` accumulates
and is never given back. The slope cannot be zero because solids settle below about
0.6 m/s, and the trench cannot pass about 6 m -- so the pipe is squeezed from both sides.
**A bigger pipe is allowed to be flatter**, because doubling the diameter multiplies the
water carried by four and the wall it drags on by only two: 200 mm needs 1 in 250 and
900 mm needs 1 in 2,174. Hence the counter-intuitive repair -- **a bigger pipe is the
shallower trench** -- and the correction of the obvious one: **steeper is worse, because
speed is not what runs out, depth is, and steepness is the rate at which you spend it.**
That makes it the fourth lesson of Big Idea 23's shape, something spent at a rate, and
what is spent here is the ground itself.

**L3C31's central finding came out of checking a number, not out of designing one.** The
plan was a redox ladder -- oxygen, nitrate, sulfate, carbon dioxide, taken in order
because the top available rung grows fastest and out-competes the rest. Verifying it with
a plausible 5 mg/L of nitrate gave **174 minutes** on rung two, which flattened the story.
Asking what form sewage nitrogen is actually in produced the real answer: **it is ammonium,
not nitrate, so the second rung is EMPTY.** The sewer therefore falls from 20 minutes of
oxygen straight onto sulfate and spends the rest of the journey making hydrogen sulfide,
which gasses into the air space that an open channel always has, and becomes sulfuric acid
on the wet crown, eating **2.5 to 10 mm of concrete a year**. **The verification did not confirm the
design, it replaced it with a better one** -- and the cure follows from the ladder's shape
rather than from chemistry: oxygen cannot be stockpiled and nitrate can, so **you cannot
stop bacteria eating but you can choose what they eat with.**

**The two Level 3 lessons were written by the same geometry, and neither could have found
it alone.** L3P31's minimum slope sets 0.6 m/s; the speed and the 6 m trench limit set a
shortest permitted run of **1.2 km**; and 1.2 km at 0.6 m/s is **33 minutes** against
**20 minutes** of oxygen. **Every gravity sewer is anaerobic by its own design code**, and
none of them is faulty.

**L3B31 closes it by relocating everything the other five lessons measured.** Bacteria
given a surface stop drifting: they attach, secrete strands into a matrix and build a
**biofilm**, and **oxygen diffuses only about 0.1 mm into it** before it is all consumed --
L3B2's limit again. So a 1 mm sewer film is **90% anaerobic while the water above it is
fully oxygenated**, which is where L3C31's sulfide is really made, and a 200 mm main gives
**20 m² of wall per m³** of water, so a 3,000 km network has nearly **two square kilometres
of living surface**. That is what a chlorine residual is for -- **not the water, which left
the works clean, but the wall** -- and it barely reaches them, since the matrix consumes it
and the slow-growing cells inside resist it anyway. **The water does no living**, which is
the third time naming the place a thing does NOT happen has been the clearest way to say
what a structure is for, after L3B5's sweat gland and L3B16's bird.

**Three process findings, all of which would have shipped.**

**A lesson's table and its lab must be computed from the same expression.** L3P31's
`worked` table gave the distance to the 6 m limit as `depth / slope` while the lab added a
realistic 1.2 m starting depth, so the lesson said **1.5 km** where the lab drew **1.2**,
and 13 km against 10.4. Nothing catches that: both are internally consistent and the words
are all in the lesson. Reconciling them also moved L3C31's lock from 42 minutes to 33, and
the lock still held -- but it held by luck rather than by construction.

**Two labs named figures their dials could not reach.** L3P31's explore sent the learner
to **13 km** on a dial that stopped at 8, and L2C31's sent them to **11.3** and **7.6 mg/L**
on a dial that moves in halves from 6. Both were found by enumerating the reachable set
against the prose, which is now worth doing as a matter of course rather than only at the
extremes.

**And the lesson said *ladder* while the lab drew a timeline** -- the second instance of
the rings-against-rows defect in two Big Ideas running. Every checker passes it, because
the words are in the lesson and the canvas prints none of them. **Read the `explore` node
against the lab's draw calls before committing**, every time; it has now cost two sittings.

**The main-path scan is no longer optional, and run as routine it found fifteen claims.**
The habit that produces them is writing `misconception` as the full explanation and
`defining` as the payoff -- which reads beautifully to the author and gives the learner who
answered correctly the worse lesson. In **L2B31 the entire stomach-acid mechanism** sat on
the wrong-answer branch, and in **L3B31 the 0.1 mm penetration** did, which is the whole
result. **If the wrong-answer branch is where the mechanism lives, the lesson is
backwards.**

Both word-list checkers were widened, each measured first. `check-biology` was blind to
microbial structure exactly as it was once blind to `bone`: adding `biofilm`, `attach`,
`secrete`, `matrix`, `microb` and `bacteri` flips **one** row of 31, and it is the true
positive (L3B31, 8.6 -> 16.9). `colonis` and `coloniz` were dropped from the set because
neither matched anything, and **a dead entry quietly weakens the list it is meant to
widen**. `check-plainness` gained 27 everyday inflections off stems it already had -- it
knew `divide` and not `division`, `destroy` and not `destructive` -- for **+0 rows and
-149 words**, and with the genuine jargon reworded the corpus finished at **151 lessons and
394 words against 153 and 411 before this Big Idea existed.** Six lessons were added and
the backlog went down.

**Layer a Level 2 lesson instead of weaving it: one material on the main line, every
contrast behind a click.** A reader read L2C35 and said *can we just talk about aluminium?
adding plastic complicates the lesson. You can use plastic as a follow up question -- if
students click on it, explain that part. Let's build layers.* They were right, and the
measurement says why: **plastic appeared in 8 of the 12 nodes**, so a learner could not
finish one story before the second one interrupted it.

Plastic is now a **node of its own**, reached from an option on `checkpoint_correct` --
*Yes -- what about plastic bottles?* -- and rejoining at `discovery`. It keeps the chains
that snap, the downcycling and the 5 tonnes against 25 tonnes. The main line is **1,754
words of aluminium**, down from 2,421 of aluminium-and-plastic, and the checkpoint is a
new aluminium-only one: a town's 5 tonnes of cans is **66,500 kWh**, which is about
**25 homes** for a year.

**The dialog graph already supported this and nothing in the corpus was using it.** Every
lesson ran as a single chain with only the right/wrong branch points. An optional node is
free -- the graph walk finds it, the checkers do not care, and a learner who does not
click never sees it. **A second example, a second material, an exception, a caveat: all of
them are branches rather than paragraphs**, and the test is whether the main line still
makes sense with the branch deleted.

**And every lesson now opens its `complete` node with a four-sentence takeaway.** The same
reader asked for one -- *as the content is looking more intense, can you summarize each
lesson properly?* -- and a summary table is not a summary: it is a lookup. Four sentences
that state the finding, the number and the consequence give a learner something to leave
with, and they cost less than the recap bullets they replace.

Big Idea 35 after all three edits: **2,175, 1,970 and 1,718 words** against a Level 2
median of **1,625**, from 2,473, 2,421 and 2,885.

**A reader said L2B35 was too much, and it was the sixth longest Level 2 lesson in the
corpus.** 2,885 words against a Level 2 median of **1,616**, with 294 digits and 8 tables.
The rewrite is **1,618 words, 172 digits, 6 tables**, with both findings intact -- and the
method was the one this file already records: **carry one example the whole way.** Ravi's
1 m heap and Sara's 0.3 m heap are named in the first paragraph and are still the ones
being argued about in the checkpoint, so no node has to introduce a figure the reader has
not already met.

What actually came out, in the order it was worth the most:

| | |
|---|---|
| the **same table twice** | the tie-all-three table was in `checkpoint_correct` **and** `complete`; it now lives only in `complete` |
| a **recap of a recap** | `discovery` was 16 bullets of what `complete` then tabulated; 11 now |
| a **second-order idea at full weight** | a paragraph citing L3C33's carbon-to-nitrogen ratio, which is a true finding and not this lesson's |
| **new numbers per node** | the `math_check` used a fresh 0.6 m heap; it now triples **Sara's** |

**And the rewrite immediately reproduced the rounding bug it was written after.** The
lesson said a 0.9 m heap reaches **55 C** and the lab shows **56**, because 45 x 0.9 is
55.5 and JavaScript rounds a half upward; Sara's 0.3 m heap says 28 and shows **29** for
the same reason. A three-line sweep comparing every temperature the prose prints with
`Math.round` of the lab's own expression found both. **Write that sweep whenever a lesson
and its lab quote the same figure** -- it costs nothing and it has now caught something in
two lessons running.

**Every number a canvas prints must be computable from the other numbers it prints.** A
reader looked at L2P35 reading `aluminium 70 of 120 kg` above `purity 59%`, did the
division, got 58, and asked where 59 came from. It came from the figures **behind** the
display: at a 5.5% carry-over the junk is really 49.5 kg, so the lab divided 70 by 119.5
while showing 70 and 120. **In 31 of its 231 reachable settings the printed numbers could
not reproduce the printed answer**, and no checker can see it -- every string is well
formed and every value is correct.

The fix is one line and it is the right way round: **round first, then compute.** The lab
now derives the purity, the verdict and the meter from the kilograms it is going to
print, so the division on screen is the division it did. A reader who checks the
arithmetic is the most valuable reader a lesson has, and a lab that cannot survive being
checked is worse than one with no numbers on it.

**The same applies to a threshold.** `sells` compared the unrounded purity with 95%,
so a bale displaying **95%** could be labelled *rejected*. It now compares the percentage
that is shown. **Where a verdict and a display describe the same quantity, compute both
from the same rounded value.**

**The same scan found one more and cleared the rest.** Looking for the exact shape -- a
canvas that prints an `A of B` row **and** a percentage -- gives **3 labs of 92**, which is
a short enough list to read by hand. L3B21 is clean by construction, because CLAUDE.md
had already made its dial divide the pool into whole countable dots. L3B33's relationship
needs a square root, which nobody checks by eye. And **L3B31 had the identical defect in
177 of its 520 settings** -- it printed `oxygen in 0.03 of 0.10 mm` beside a share
computed from the unrounded 0.0333. Rounding before deriving fixes it, as it did L2P35.
**A looser scan for the same class reported 77 labs and was useless**; the narrow shape
reported 3 and found the one that mattered.

**And a trap for verifying any of this in Python: `round()` is not `Math.round()`.**
Python rounds a half to even -- `round(4.5)` is **4** -- while JavaScript rounds a half
upward, so `Math.round(4.5)` is **5**. A sweep written in Python said the 95% line fell at
a 70% catch when the lab really puts it at 90%, which would have sent a lesson bullet
wrong in the course of fixing one. **Use `math.floor(x + 0.5)` when checking a lab's
rounding**, and be suspicious of any verification whose answers all land on a half.

**A label that names a category instead of the thing is the same defect as no label.**
L2P35's bale was drawn in two bands reading `metal 90 kg` and `junk 18 kg`, and a reader
asked where the word **aluminium** was. It was nowhere on the canvas -- and *metal* is
exactly the wrong word there, because **the other metals are junk**: a steel can in an
aluminium bale is junk, since the furnace runs at 660 C and steel does not melt until
about 1,500. The bands now read `aluminium` and `junk`, the headline reads
`83% aluminium`, and the gauge reads **Aluminium in the Bale** from `mostly junk` to
`clean aluminium`.

**Moving the numbers out of the bands is what made it fit.** A band is as wide as the
bale, which is 45px at a 240px panel, so `aluminium 90 kg` could never render there. The
bands now say **what** and the footer says **how much** -- `aluminium 90 of 108 kg` --
which is clearer as well as narrower. **Where a label will not fit beside the thing, split
it: the name goes on the thing and the quantity goes on a full-width line.**

**And the same reader asked what a bale is.** The word was on the canvas five times and
defined only in the lesson. The `note` now defines it in its first sentence -- *a crushed
block a factory will buy* -- and the second headline row carries `a bale is a block to
sell`. **A word the canvas uses as a noun needs a definition the canvas can reach**, and
the note is the only slot with room for one.

**A gauge that repeats its own dial has spent a slot and said nothing.** L2B34's bar was
captioned *Aphids on Each Ear*, running from `none at all` to `20 an ear` -- which is the
first dial, drawn twice. A reader asked the obvious question: *it does not show any result
of the number of aphids -- did you mean to put a message like to spray or not to spray?*
They were right, and the lesson is a **decision**, so the bar should carry it.

It now measures the **damage against the GBP 25 spray**, from `spraying loses` to
`spraying pays`, with the break-even at the **middle** of the bar. The gain is that it
folds in **both** dials: 20 aphids at a low grain price reads the same as 5 at a normal
one, which is the lesson's own finding and something the aphid count alone can never show.
**Where a lab's subject is a decision, the gauge is where the decision goes** -- and the
giveaway that it is not is a caption that could be copied from the control panel.

**The scan for the same defect found five more and all five are fine**, which is worth
recording so nobody repeats it. Five Level 2 and Level 3 gauges are captioned word for
word with their first dial -- Temperature, Efficiency, Bits for Each Symbol -- but every
one of them carries a **verdict** at the ends: `magnetic` against `magnetism gone`,
`all work wasted` against `no work wasted`. Repeating the quantity is harmless when the
ends say what it means. **The defect is not the echo, it is an echo with no verdict** --
and `check-visual`'s existing rule misses that case, because it looks for two ends that
are both bare *numbers* and `none at all` is a phrase.

**An unexpanded acronym is still an unexplained word, and a currency code is the easiest
one to miss.** A reader asked what **GBP** meant in L2B34. It was there **80 times** --
60 in the lesson, 15 in the assessment, 5 on the canvas -- and expanded nowhere, against
the standing rule that every acronym is expanded at its first use in each lesson. It was
also the only currency code in the corpus; every other lesson says *dollars*. The fix was
both halves: the symbol **£** everywhere, which is shorter on a canvas where characters
are scarce, and one sentence of prose at first use saying it means **pounds**.

**The checker had been quietly preferring the worse of the two.** `check-visual`'s unit
rule accepts a unit, a superscript, `%`, `x`/`times`/`per`, **or any naming word of three
letters** -- so `25 GBP` passed on the three letters of the code and `£25` failed, because
the symbol was not in `UNITISH` or `UNITY`. A currency symbol is a unit of money exactly
as `mm` is a unit of length, so `£`, `$` and `€` are now units, with both directions
pinned: a pound row quiet, a dollar row quiet, a bare `damage = 12` still caught. **A rule
written for physical units will reward an abbreviation over a symbol unless it is told
otherwise, and the abbreviation is the one that then needs a paragraph of prose.**

**A corpus scan for the same defect was worth running and is not worth shipping.** Every
all-caps token of 2 to 6 letters in lesson prose, filtered against the corpus's own
lower-case word counts (so `MORE` and `NOT` drop out as emphasis) and against neighbouring
digits and subscripts (so `CO`, `NH` and `HCO` drop out as formula fragments), then tested
for a nearby run of words whose initials spell it. It reports **23 lessons**, of which
**22 are false positives** -- `WHOOSH`, `BRRR` and `OUCH` are noises, `AUG`, `UGG` and
`GCT` are codons, `LASIK`, `SMAP` and `LEGO` are names. The twenty-third was real: L3B32's
closing summary table said **VOC** and **NOx**, both borrowed from the chemistry lesson
and neither expanded in the biology one. **At 22 false positives it stays a scan and does
not become a checker**, but it found the thing it was written for, which is what a one-off
scan is for.

**Label every part of a drawing, not only the one the lesson is about.** A reader moved
L2C34's year dial, watched dots appear in the soil, and said *assume that is salt -- can
you label that?* The lab did have a label, `salt stays in the root zone` -- at the
**bottom** of the zone, while the dots fill from the **top**, so it never pointed at
anything. And it named the dots without saying what one was worth, which is the same
defect as L2P34's unlabelled band one commit earlier.

The repair names all five parts where each one is: `water in` over the arrows coming
down, `vapour out` over the curls going up, `the crop` over the plant (and over the
**stump** when the field is dead, because the label had been sitting where a healthy
plant's head would be), `the root zone` on the band, and **`one dot = 1,000 kg of salt`**,
which turns the dots from a texture into a count. The reader's own instruction is the
rule: **it is better to label every small detail in the visual**, and a label costs one
of ten strings while an unexplained mark costs the whole picture.

**Two things the labelling exposed that reading never would.** The dots were worth 2,000
kg each, so the dial's worst corner drew **82** of a 260-slot lattice and the field never
looked full; at 1,000 kg it draws 164, and the counts across the dial read 2, 18, 36, 164.
And the lattice spaced its rows by `(zoneH - 14) / 13`, so in a tall zone twenty years of
salt sat as two thin lines at the top of an empty band -- the rows are now packed to the
**dots' own size**, bounded so the deepest row can never reach the legend at the foot.
**A legend forces you to check the thing it is counting.**

**A picture can show the start and the end of a calculation and leave out the step that
explains it.** L2P34 drew two columns -- what the crop needs, and what the pump must send
-- and a reader followed the lesson's own chain back at it: *needs 450, rain is already
250, so pump only 200, which at 55% comes to 364*. Every one of those numbers was in the
lesson. **Only 450 and 364 were on the drawing.** The 200 was there as a band with the
label *to the roots* and no figure on it, so the picture jumped from the first number to
the last with the subtraction invisible.

The repair is to make the artwork carry the same four steps in the same order: a **dashed
line** across both columns at the crop's 450, the rain band labelled with its own figure,
the band above it marked **short 200**, and the matching band in the second column marked
**same 200** so the two are visibly one quantity. Then the row under the drawing is
`450 - 250 = 200 mm to pump` and the footer is `200 / 0.55 = 364 mm` -- **two lines, two
operations, in the order the reader said them.**

**The test this failed is not whether every number is present but whether the steps
between them are.** A band whose label names what it is (*to the roots*) and not how big
it is leaves the arithmetic to be taken on trust, which is the one thing a lab is for.
**Label a band with its quantity, not only with its role** -- and where a lesson states a
chain, check that the drawing can be read in the same order.

**A headline label that follows its own column will collide where two columns meet.**
The pumped total sat at the top of its bar, and the two bars top out together whenever
`rain = 450 x (1 - efficiency)` -- **25 of the 204 reachable settings**. Suppressing the
label there lost the headline figure on an eighth of the dial, so it went into a fixed
slot at the top right instead. That is the converging-label rule again, with the moving
thing being a bar rather than a drawing.

**A second control panel landed on top of six new labs, and no checker could see it
because it is not in the lab.** `LessonShell` renders a floating `LessonControlDock` --
a white card reading *Lab Controls / Reset Visual* -- for any lesson whose visual has no
controls of its own, and it decided that from `LESSONS_WITH_NATIVE_CONTROLS`, **a
hand-kept set of 334 lesson ids**. Every LabCanvas lab has to be added to it by hand, and
the only six labs missing were the six shipped in this session: Big Idea 33's Level 3 and
Big Idea 34's Level 2. The dock is positioned `absolute left-3 bottom-3`, so it sat
across the meter bar, and a reader sent a screenshot of it.

**The fix is the one CLAUDE.md already applies to the checkers' STOP lists: derive it,
do not keep a second copy.** Every entry in `extendedLabs.ts` is a LabCanvas lab with its
own panel, so the condition is now
`!LESSONS_WITH_NATIVE_CONTROLS.has(lesson.id) && !ExtendedLab`, and the set is left to
cover the 96 Level 1 labs that are paired through the ternary chain instead. **A list that
must be updated every time a lab is added will be out of date by exactly the labs you
added last**, which is the worst possible set to be wrong about -- they are the ones
nobody has looked at yet.

**One related thing is reported rather than changed.** The effect that injects the
*Adjust one control at a time* hint is called `normalizeLevel1Ui` and is gated on
`lesson.bigIdea >= 21` rather than on the **level**, so it runs on every Level 2 and
Level 3 lesson from Big Idea 21 up. It is harmless today -- `LEVEL1_MAX_VISIBLE_CONTROLS`
is 2, which is what those labs have -- but it prepends Level 1 copy to their control
panels, and the gate is a Big Idea number standing where a level belongs.

**Big Idea 35 was the most heavily encircled yet, and the scan paid for itself four
times.** Its listed ground is sorting, recycling chemistry and composting, and almost
every obvious lesson was already written. **L2C6 is literally a recycling plant's float
tank**, dissolving salt to split PET from PVC, so density separation was gone. **L2C13
and L3C13** own polymer chain length and the HDPE/LDPE crystallinity, so *chains snap
when heated* could only be cited. **L3C33**, three days old, owns the compost
carbon-to-nitrogen ratio, the greens and browns and the break-even at 25. **Big Idea 9**
owns the fertiliser label, **15** owns the Haber process, **16** owns magnets and **2**
owns surface-area-to-volume.

**What was left was better than what was taken, and the test was the Big Idea's own
question.** *How can we turn waste into resources?* -- so each lesson asks **what you have
to supply**, and in none of the three is the answer the material.

**L2P35 is the finding worth keeping.** A sorting line is judged by **two** numbers and
the trap is that they are shares of **different piles**: 90% of 100 kg of aluminium is 90
kg, while 2% of the other 900 kg is **18 kg**, so a sorter that catches nine tenths and
makes a two per cent mistake produces a bale at **83%** and is rejected. **When the target
is a small part of what you are looking through, a small mistake is a big contamination.**
The cure is a second pass, where the junk is multiplied by the small number twice --
0.0004 against 0.81, so **the junk falls five hundred times faster** -- and the price is
nine kilograms of aluminium. **Purity is bought with recovery.** Its checkpoint is the one
that matters: a better sensor moves the purity **one** point and a slower belt moves it
**eight**, because 98% *sounds* like purity and is recovery.

**L2C35 derives Level 1's 5% from a distinction rather than a measurement:** making
aluminium is a **reaction** -- the metal is locked to oxygen in Al2O3 and only
electrolysis breaks it -- and recycling is a **change of state**. A can in a bin is
already metal and nothing about throwing it away undid that. 14 kWh/kg against 0.7, so one
13 g can saves 0.173 kWh, which is **17 hours of a 10 W bulb**. And the sting: **5 tonnes
of cans beats 25 tonnes of bottles**, 66,500 kWh against 37,500, so **the bin that matters
most is the one with the least in it**.

**L2B35 anchors on a measurement, in the L2P32 way**, rather than on constants: a
well-aired 1 m heap sits **45 C above the yard**, and everything scales from that one
figure. Heat is made in the volume and lost at the surface, so the rise goes with size,
and a **0.3 m heap reaches 28 C** and can never kill a weed seed. **A small heap is not a
slow heap, it is a cooler one.** Then air: decomposers with oxygen get **16 kJ** from a
gram of sugar and without it **1 kJ**, so **cold, slow and smelly are one fact counted
three ways** -- a sixteenth of the heat, sixteen times the food for the same growth, and
leftovers that are acids rather than a gas.

**The close is the strongest part, and it came out of writing the third lesson rather
than being planned.** All three supply something small and unlike the material --
**recovery, heat, air** -- and in all three **leaving it out does not slow the process
down, it changes what the process is**. A rejected bale is not a slow bale; an airless
heap is not a slow heap. **Recycling does not fail gradually, it falls off a threshold**,
which is why one wrong item in a bin can matter more than the rest of the load.

**Three claims in the explore nodes were wrong and the reachable-set sweep caught all
three.** *The junk at 0.5% passes whatever the catch is doing* -- it does not, you need
the catch at 90% too, because at a low catch there is less metal to dilute the junk with.
*Steel's bars sit between the two* -- at the figure the lab held, steel saved **less** than
plastic, so the lab's number was wrong rather than the sentence. And the heap passes 70 C
at **1.3 m**, not the 1.6 the bullet claimed. **Writing a bullet that names a dial value
is writing a test, and it fails about once per Big Idea.**

**Big Idea 35's Level 3 is the third trio built entirely from Level 2's confessions, and
the first whose three lessons share a shape rather than a subject: each process is
stopped by exactly the property that makes it work.** Level 2 asked what you have to
supply -- recovery, heat, air. Level 3 asks what no amount of supplying can fix, and in
all three cases the limit is the mechanism seen from the other side. **L3P35**: a sorter
senses a *property*, so it is blind to anything that matches the target on it.
**L3C35**: melting changes the state and therefore changes *nothing else*. **L3B35**: the
heap's heat is made by the organisms the heat kills. **None of the three is a shortage,
so none can be bought away** -- and that is a sharper close than Level 2's threshold,
because a threshold can at least be reached.

**L3P35 removes two dials and leaves one, which is the cheapest kind of removal there
is.** L2P35 set *catch* and *carry-over* independently and admitted it could not, since a
sorter that confuses aluminium with steel will not confuse it with paper. The mechanism:
an eddy-current separator measures **how far a piece is thrown**, and a **divider** is
put somewhere along that scale -- so recovery and carry-over are **two readings of one
wall**. Aluminium lands 70-120 cm, the junk in a band of its own, and what is achievable
is set not by the machine but by the **overlap**: `recovery at a clean bale =
(50 - overlap) / 50`, so **each centimetre of overlap costs exactly 2 points**, and zero
overlap costs nothing at all. **The stream was the thing to improve, not the machine.**

**And the second pass turns out to have had a condition nobody stated.** `0.02 x 0.02` is
`1 - (1-p)^n` wearing a different hat and holds **only while each pass is an independent
try**. **Copper** is thrown exactly as far as aluminium, so it gets through with
probability **1**, every pass -- ten passes leave all the copper and 35% of the
aluminium. **A second pass cures a random error and cannot touch a systematic one**; what
cures copper is a **second property**, 2.7 against 8.96 g/cm3 with no overlap at all.
**Where a formula multiplies two tries together, ask what makes them independent**, and
say so where the formula is introduced.

**L3C35 is one position in one series with two consequences, and L2C35 had used only the
first.** Aluminium is **fifth** in the reactivity series, so a furnace cannot win it from
Al2O3 -- hence electrolysis, hence the 14 kWh L2C35 built its lesson on. The same fact
says that **nothing below aluminium can ever be oxidised out of it**, and the proof is
one equation a learner already owns: thermite, **Fe2O3 + 2Al -> Al2O3 + 2Fe**, means iron
oxide cannot exist in an aluminium melt. **Hard to win, and impossible to clean.** The
only control left is **dilution**: 0.95x + 0.05(1 - x) <= 0.50 caps mixed scrap at **50%**
of the melt, so it costs **7.35 kWh/kg** and L2C35's 13.3 saving becomes **6.65** -- and
read the other way, **every kilogram of mixed scrap drags in a kilogram of primary
metal.** Cans kept apart are 0.45% iron, already under the limit, and keep the whole
13.3. **When a Level 2 lesson states a fact to explain one thing, check what else that
fact decides** -- the second consequence is usually the Level 3 lesson.

**L3B35 finds where Level 2 stops rather than an error in it, which is a better handover
than a correction.** L2B35's straight line -- 45 C above the yard for every metre -- is
**exactly right below 1.2 m**, which is larger than any heap in a garden. Above it the
heap **settles**: the heat is made by bacteria and fungi whose **enzymes are folded
proteins**, so production does not level off, it **stops**, and 1.5 m, 2 m and 3 m all
sit near 70 C with **81%, 61% and 41%** still working. **A bigger heap is not a hotter
heap, it is a bigger dead middle**, which is why sites build many heaps instead of one.
**Spores** -- resting cells holding almost no water, and dry protein holds its fold where
wet protein cannot -- make the succession reversible, so the heap is **paused, not
sterilised**.

**The close is the fifth apparent waste to turn out to be the mechanism, and the first
where the waste is the product.** The **55 C** that kills a weed seed and the **70 C**
that kills a thermophile are **the same unfolding measured on two organisms**, so a heap
cannot clean itself of seeds without starting to clean itself of its workers -- and the
fifteen degrees between them is the whole working range of hot composting. It also adds a
**ceiling the system builds for itself** to the closing-biology shapes, after L3B18's
collapsing ratio, L3B19's peaking product, L3B20's reciprocal, L3B21's amplification by
scarcity, L3B24's flat-bottomed optimum and L3B30's pair of saturating curves.

**A drawing can contradict the lesson's own misconception node, and nothing checks it.**
L3C35 spends a whole node denying that heavier things sink out of a melt -- and its lab
drew the iron as two neat rows of dots **sitting on the bottom of the pot**, because the
spacing was floored at a comfortable minimum and the lattice grew upward from the base.
Every checker passed it: the words are in the lesson, the canvas prints none of them, and
the dot count was exactly right. The repair is a **fixed five-by-five lattice spanning
the whole melt, filled in a scattered order**, so the dots read as a *concentration* --
which is also CLAUDE.md's countable-units rule, since one dot is 0.05% and the 0.50%
limit is exactly ten. **After drawing a lab, read its misconception node against the
picture**: the one claim a lesson works hardest to deny is the one its artwork is most
likely to assert.

**Build a lab's layout from the floor upwards in explicit slots, and the whole class of
composition defect disappears.** L3P35's first render put the entire picture in the
**bottom third** of the stage with three labels on top of one another -- the fifth time
this file has recorded that shape. What fixed all three labs was the same move: derive
`avail`, choose the slots from the base up (`floorY`, then the bands, then what is left
above), and make every *optional* decoration conditional on the room actually above it
rather than on a floor. The labels then **degrade in priority order** instead of
colliding. The specific trap worth naming: **reserve room for the label of the thing the
lesson is about**, because the natural stacking order dropped the *aluminium* band's
label on a phone and kept the junk's.

**And separate geometry from rendering when sweeping a layout.** Rendering a canvas per
combination timed out at two minutes on one lab; computing only the **label boxes**
swept **49,000 settings across three labs in seconds** and found the one real defect --
`divider 120 cm` running past `safeRight` on a 320px phone, in 240 settings. Render four
or five frames to *look* at; sweep the geometry to *check*. The two jobs want different
code.

**The explore node described a visual the lab does not draw, for the fourth Big Idea
running.** L3C35's said *the bar on the left* and *the bar on the right* when the lab has
dots and one gauge; L3B35's said *a band of colour across it* when the lab draws a dome
with a grey disc inside. Both were written before the labs existed and never re-read.
**Rewrite the explore node in the same commit as the scene** -- this file has now said so
three times, and it has cost a sitting each time.

**The textbook form of a reaction is part of being right.** `3FeO + 2Al -> Al2O3 + 3Fe`
balances perfectly and is not thermite as anyone has met it; **Fe2O3** is. A balancer
says nothing about this, so **check a named reaction against the name**, not only against
the atom count.

**check-plainness gained `ability` and `earthquake`**, both measured before being trusted:
one row flips, four words go, and the corpus backlog falls 146/364 to **145/360** with no
false negative introduced. Both directions are pinned in `--selftest`, including that a
word merely *containing* `earth` does not inherit the pass. And **the Python-heredoc
newline trap caught me for the fifth time** -- a `\n\n` written inside a normal Python
string split a `content:` across three source lines. `check-syntax` and `check-strings`
both reported it on the next run, which is the system working, but the rule is still the
cheapest one in this file: **escape it as `\\n`, or rewrite by hand.**

**Big Idea 34's Level 3 is the fourth trio built entirely from Level 2's confessions,
and its spine is a boundary rather than a shape.** Level 2 drew a line round the field
and balanced what crossed it -- water in, salt in, pests counted -- which gave three
divisions that tell a farmer where to stop. **In all three, Level 3 finds the deciding
term on the other side of that line**: the sun above the field, the farms upstream of
it, the hedgerow beside it. And underneath that, one sentence covers all three:
**every number Level 2 measured was a level, and a rate was still running underneath
it.** A level says where you are; only a rate says where you are going, which is why
every useful action in this Big Idea turns out to be on a rate.

**L3P34 derives the level below's borrowed constant, which is the cheapest kind of
Level 3 there is.** L2P34 did all its arithmetic on *the crop needs 450 mm* and never
said where 450 came from. A leaf is a **wet surface in the sun**, so: 1 mm over 1 m2 is
1 kg, evaporating it costs **2.4 MJ** -- L2B5's 2,400 J/g for sweat, inherited rather
than invented -- a season averages **9 MJ/m2/day**, and `9 / 2.4 x 120 days = 450`.
Nothing of the crop went into it, which the measurements confirm: swapping one
well-watered crop for another moves the figure **10%** and swapping a dull season for a
bright one moves it **50%**. **A crop does not drink, it is drained**, and it cannot opt
out because the **stomata** that let water go are the ones that let CO2 in.

**Then the limit, and it is L3B21's algebra for the third time.** The rain is subtracted
**before** the division, so what the farmer must find is a **difference of two large
numbers** -- and the fractional changes differ by exactly `450 / 200 = 2.25`. One
megajoule is **11% on the demand and 25% on the pumping**, taking a fixed 500,000 m3
allocation from **225 hectares to 180**, and a hot year at 12 MJ takes it to 129.
**A water licence is written in cubic metres and rations a quantity whose real units are
megajoules**, so the irrigated area shrinks without a rule being changed or a decision
being made. **Where a quantity is a difference, look for the amplification before
looking for anything else** -- that is now three Big Ideas in which it was the finding.

**L3C34 moves L2C34's boundary outwards and the sum does not change, which is the
point.** Salt is **conservative** -- `NaCl -> Na+ + Cl-` gives ions nothing in a river
can eat, settle or break, and evaporation is a **solvent loss** -- so **salt in = salt
out** across any boundary at all, and the concentration rises by the reciprocal of the
water left. Draw the boundary round a valley and the share of its river that can ever be
consumed is **1 - C_in / C_max**, which at L2C34's own figures is **80%**: L2C34's number
again, now belonging to the valley and **unbeatable by any arrangement of farms**,
verified across twelve combinations of river salt and diversion share. Four farms each
taking half of what reaches them consume **40, 20, 10, 5%** -- an exact halving, because
the still-consumable water obeys `u -> (1-d)u` -- **and the sum of the halving series IS
the ceiling.**

**And the two numbers were never independent: `efficiency = 1 - leaching fraction`.** The
water the crop does not use is the water that drains, and the draining is what carries
the salt out -- so a farm supplied at 2,000 mg/L **must not exceed 20% efficiency**, and
drip at 90% is an instruction to stop flushing. That reverses L2P34 twice over: each
farm's ceiling is **set upstream**, and because the valley's total is fixed, **a farm
that consumes more takes it from below rather than from the river.** Efficiency does not
make water; in a closed valley it moves it uphill.

**L3B34 answers an arithmetical confession with anatomy, which is what a B slot is for.**
L2B34 admitted its threshold assumed the aphids sit still. They do not, and the reason is
reproductive **structure**: no males (**parthenogenesis**), no eggs (**viviparous**), and
**telescoping generations** -- a newborn already carrying daughters who carry
granddaughters -- so a colony doubles in three days on only **sixty young a female**. It
wins on **how soon, not how many**, and its predator cannot answer at any density because
a ladybird needs mating, four **instars** and a **pupa** for one or two generations a
year. **The two animals are not playing the same game, and the mismatch is anatomical.**
A spray resets both clocks: **13 days** against **21**, an eight-day window, 2.67
doublings, and the field runs from 5 aphids an ear to **32** against a threshold of 4.2.

**Its close is the Big Idea's: a field under the threshold is two fast rates cancelling,
not an absence.** At 2 aphids an ear a colony doubling every three days is being eaten
exactly as fast as it is born, free, and L2B34 read that as nothing happening. **A flat
line is the output of two rates**, so the cost of the spray is GBP 25 plus the rest of
the season's free control -- and each spray makes the next one more likely, a fortnight
sooner each time.

**The explore-node defect happened twice in one Big Idea, which makes it five Big Ideas
running.** L3B34's `explore` described a *curve* climbing past a *dashed threshold line*
when the lab draws three ears of wheat; L3C34's promised *the number under the river
between farms* when the lab prints only the two ends, and never mentioned the dashed
floor lines, which are the whole encoded argument. Both were written before their labs
existed and neither was re-read. The rule this file already states is not strong enough,
so here it is as a sequence: **write the lab, render it, and only then write the
`explore` node** -- describing what the render shows, not what the design intended.

**Three drawing defects that reading could not have found, all from one render each.**
**A scale the dials can exceed clamps silently**: L3P34's column was scaled to 900 mm
while the two dials reach 1,200, so the tallest settings were quietly cut off at the same
height -- the fix is to scale to *the maximum the controls can ask for*, which is one
multiplication. **A fixed block inside a total that varies is a lie at the small end**:
the rain block was drawn 250 mm tall even when the whole season's need was 100 mm, so the
column contradicted its own label. And **the subject must not be given the leftovers**:
L3C34's fields took every pixel above the river and squashed the river -- which the lesson
is about -- into a band at the bottom, so the farms read as bars on a chart. All three
were rebuilt from the base upwards with explicit slots, and 49,500 settings sweep clean.

**The main-path scan found a lesson's own thesis off the main path.** *A crop does not
drink, it is drained* existed only in L3P34's `misconception` node, so a learner who
answered the opening question correctly never met it -- and *carbon dioxide uses the same
pores*, which is why the crop cannot save water, sat only behind an optional click. This
is the L3B22 defect exactly, in the lesson whose headline claim it is. **Run the scan on
every lesson before committing it; it has now found something in two Big Ideas running.**

**check-biology was blind to insect development, and scored L3B34 at 1.4 per 1,000.** The
list had been written against molecules, widened once for organismal anatomy and once for
microbes, and had still never met a life cycle: `instar`, `pupa`, `parthenogen`,
`viviparous` and seventeen more were invisible. Widened and measured first, as the rule
requires: **exactly one row flips and it is the true positive**, with the corpus backlog
going 21 to 20. **Organism names were deliberately kept out** -- a lesson that says
*aphid* sixty times has explained nothing -- and `molt` was left out because it matches
*molten*. Both directions are pinned in `--selftest`, including a fixture that names two
insects throughout and must still fail.

**And a scripted-edit trap worth naming: a batch that asserts before writing loses every
edit in the batch when one assertion fails.** A single `swap()` helper applying four
rewordings to a file died on the fourth, so the three that had already matched were never
written -- and the run printed only the traceback, which reads like one failure rather
than four. The three words sat in the lesson for another twenty minutes until
`check-plainness` reported them again. **Either write after each successful edit, or read
the checker output again after any aborted batch** -- an aborted script is not a no-op you
can reason about, it is an unknown state.

**Big Idea 36's collision scan was done for it by a lesson written two Big Ideas
earlier.** L2C31's header says outright: *Big Idea 36 owns chlorination, coagulation, pH
and filtration -- the DRINKING side.* That one sentence settled in seconds what usually
takes a sitting, and `log removal`, `turbidity`, `cfu` and `detection limit` all came
back with **zero** corpus hits. **When a neighbouring Big Idea had to decide a boundary,
it wrote the answer down** -- so grep the corpus for your own Big Idea's number before
grepping for its topics.

**Its Level 2 trio is three divisions, and the spine is that none of the three stages is
trying to make the water safe.** Each is sized by what it hands the next, which is also
the answer to the question P36 asked and dropped.

**L2P36 answers *why not just use the finest filter for everything?*** A filter is bought
by **the litres one square metre passes in an hour**, and that collapses: **5,000** for
sand, **100** for a micro-filter, **20** for reverse osmosis. A plant cannot run longer to
make up for it, because the town drinks all day -- so the only thing left to change is the
area. 50,000 people at 150 litres is **312,500 litres an hour**, which is **62.5 m²** of
sand or **15,625** of osmosis: **250 times**, a classroom against sixty tennis courts. Its
checkpoint is the better finding -- the sand filter is kept even though the micro-filter
catches everything it catches, because **that 100 litres is a clean-membrane figure** and
river grit would blind it in hours. **A stage can exist entirely to keep the next one
working**, and nothing about its own output says so.

**L2C36 counts the trade-off C36 could only name.** Chlorine cannot tell a bacterium from
a leaf, and by weight almost everything it meets is dissolved dead leaf -- so the dose is
an **addition**, `what the water eats + what you want left over`. Filtered water asks
**1.5 mg/L** and raw river water **4.5** for identical protection, which for a 7,500 m³
town is **11 kg a day against 34**. And dosing harder is not available: chlorine plus
organic matter makes **trihalomethanes**, and the dirty river needs three times the
chlorine while offering four times the matter, so **the by-product climbs with the two
multiplied**. The water that most needs disinfecting is the water that can least afford a
heavy dose.

**L2B36 asks what B36's clean result proves, and the answer needs no statistics.** One dot
is the smallest reading there is, so **the fewest germs a test can see = 1 colony / the
litres tested** -- which makes the standard's *0 per 100 mL* a statement about **10 per
litre**. A drinker takes 2 litres a day against the dish's tenth of one. And the indicator
is ***E. coli*** because it is **findable** -- a thousand million per gram of faeces and a
colony overnight -- while the viruses and *Cryptosporidium* that actually hurt people are
rarer and will not grow on jelly. **The test hunts the doorway, not the enemy, and is more
sensitive for doing so**, because the flag is commoner than the danger.

**The geometry sweep had been testing labels against LABELS and never against ARTWORK.**
A render showed L2B36's sample-bottle label reaching back across the petri dish -- the
sweep had passed it, because both the label and the dish were fine individually and no two
*labels* overlapped. Widening the sweep to check every label box against every drawn
object's box found the same shape twice more within a minute: **both the dish's and the
bed's labels clamp down onto them when the drawing is tall**, because `max(artTop + 11,
thing - 18)` pushes a label *into* the artwork rather than off the top. The fix in both
cases is for the artwork to **reserve the room its own labels need** before it sizes
itself. The one pair to exclude is a label drawn ON its object deliberately -- white text
inside a coloured block is not a collision.

**Big Idea 38 is the first trio built after the pitch audit, and the carrier was chosen
before the science was.** Its question is *How Do Robots Sense and Act?*, and every
example is something a learner has in reach: a **shower tap** that oscillates, a **TV
remote pointed at a phone camera**, a **bat**. Nothing in it is a plant, a works or an
operator. That was deliberate, and it cost nothing -- the shower carries proportional
gain better than any robot does, because everybody has already run the experiment.

**Level 2 is a chain of three links, and the learner only gets to choose the last.**
L2P38: `correction = gain x error`, so `error left = (1 - gain) x error`, which answers
everything by being repeated -- the loop works for **0 < gain < 2**, is perfect at **1**,
and flips between +100% and -100% for ever at exactly 2. The finding that feels backwards
is that **weaving means the gain is too HIGH**, so the fix for a wobbling shower is to
turn the tap *less*. L2C38: a sensor is a **threshold**, not a dimmer, because freeing an
electron takes one packet strong enough and two weak ones will not do it between them --
so `cut-off / wavelength` must reach **1**. An eye stops at 700 nm and silicon reaches
1,100, which is why a remote at **940** scores 0.74 against your eye and **1.17** against
your phone. L2B38: a bat cannot call again until the echo is back, so `1 / the delay` caps
it at **57 a second at three metres and 343 at half a metre** -- the target sets the rate.

**Level 3 finds that the three links are prices, and that two of them are paid in the
same currency.** L3P38: a delayed loop corrects for the error it saw **last time**, so
part of every correction undoes work already in flight, and the gain ceiling falls from
**1.99 to 0.97** on one step. L3C38: a reading is a **count**, counts wobble by their own
square root, and averaging **n** of them divides the wobble by root n while costing n
times the time -- **which is delay, which is gain.** So **you cannot have a precise
measurement and a fast loop**, and that is two rules multiplied rather than an engineering
shortfall. L3B38: the **stapedius** shuts a bat's ear before each of up to 200 calls a
second, giving the loop a second ceiling that crosses the air's at **0.86 m**.

**The close is the third price and the only one nobody has engineered away.** A bat cannot
look without shouting, so it cannot look without being heard -- the moth hears the call
after **one** journey while the bat hears the echo after **two**. Barbastelle bats answer
by calling at **94 dB instead of 120** and catching *more* moths, because quietening the
call collapses the one-way warning far faster than the two-way echo. **An active sensor is
a transmitter, and anything you can detect can detect you.**

Five process findings, and the first two are the same two as last time.

**The main-path scan found the mechanism on the wrong-answer branch in two of six
lessons**, and in both it was the rule the lesson is named for -- L2C38's *one packet, not
two weak ones* and L3C38's *1 / root(the count)*. Both `defining` nodes opened from the
conclusion. **Writing `misconception` first is what does it**, every time, and the scan is
now worth running before `defining` is written rather than after.

**Two explore nodes described drawings that do not exist** -- a *band* of sound where the
lab draws arcs, a *column* of dots where it draws a row. Seven Big Ideas running.

**A dial whose range is set by the widest true value makes the interesting part
invisible.** L2B38's distance dial reached **10 m** because a searching bat really does,
and at the default 3 m that put the whole scene in the left quarter of the stage with the
blind zone **seven pixels** wide -- when the blind zone is the lesson. Cutting the dial to
**5 m** fixed it, and the prose's 10 m figures moved to 5 with it, because **a figure the
dial cannot reach is a figure a reader will try**.

**A label that will not fit inside the thing it names goes under it.** `blind inside
1.72 m` needs 125px and the strip it was drawn in is 45px at its widest, so it was
shrinking and spilling over the bat. Under the strip it has the full width.

**And `check-visual`'s unitless rule needed its fourth allowlist entry, for the same
reason as L2C22's**: `cut-off nm / wavelength nm` is dimensionless *on purpose*, because
the cancelling is what keeps a constant out of Level 2.

**Big Idea 37 was built at both levels in one sitting, and the collision scan decided
almost everything.** Its ground is pumped storage, batteries and body fat -- and
**Big Idea 7 owns batteries outright**: L2C7 derives cell voltage from electrode
potentials, L3C7 is the Nernst equation, L3P7 is internal resistance. **L3C28 owns
glycogen's structure** (osmotic particle count, branching, the alpha-1,6 links) and
**L2B21 owns the ATP pool**. So the chemistry could not be about how a battery makes
voltage, and the biology could not be about what glycogen is.

**What was left was the question the Big Idea actually asks, and Level 1 had already
asked it twice without answering.** C37 opens *P37 needed an entire mountain lake -- how
does a battery do it in your pocket?* and B37 opens *it uses TWO. Why do you think that
is?* **Reading the Level 1 lessons' own opening paragraphs gave three Level 2 lessons
their questions for free**, which is cheaper than any scan.

**Level 2 is three multiplications and one ranking.** L2P37: `energy = weight x height`,
and a kilogram raised 100 m holds **980 J** against a kilowatt-hour's **3,600,000** -- so
one home's evening is **36.7 tonnes**, which is **459 baths**. Dinorwig's 6.7 Mt behind a
500 m drop is **9.1 GWh** and **912,000 homes**. L2C37: the big number on a label is
**charge**, so `Wh = Ah x V`, and a phone's 14.8 Wh is **54 kg** of lifted water -- the
cell is **900 times lighter**. The amp-hours are a **count of atoms**, which is why
lithium (element **3**, the lightest metal there is) is in everything and no lighter
option is coming. L2B37: `time = energy / rate`, and **glycogen is stored with three
grams of water per gram**, so as carried it is **4.25 kJ/g** against fat's 37 -- **eight
and a half times** worse, and holding the whole 444,000 kJ that way would add **92 kg** to
the person.

**The close is a ranking that reverses depending on one question.** A lake 500 m up is
1.4 Wh/kg, a cell 250, fat **10,300** -- and the worst of the three is the one we build
biggest. **What a store weighs only matters if something has to carry it**: a mountain
carries itself, a phone goes in a pocket, and a body hauls its whole winter upstairs.

**Level 3 then finds that the kilogram being weighed is mostly not the store.** L3P37:
a store is a **round trip**, so every stage happens twice and every efficiency is
**squared** -- two machines at 95% give 90.25% before any friction -- and the pipe is
charged on **both** journeys, so 25 m of friction costs 50 m of a 500 m head. Friction
goes as the **square** of the flow while power goes only as the flow, so **half the output
buys six points** and L2P37's 9.1 GWh and 1,728 MW were never independent. L3C37: a 4 Ah
cell shuttles **1.04 g of lithium in 60 g -- 1.7%**, and the biggest piece of the rest is
**LiC6**, seventy-two grams of carbon per seven of lithium, which is why graphite manages
372 mAh/g where the metal would manage **3,862**. Nobody ships the metal because it grows
**dendrites**, so the ten-to-one dead weight is a safety device. L3B37: the fat is
faultless and **in the wrong organ** -- five steps, four membranes, a **protein** at every
one -- so it tops out at **430 W**, a brisk walk.

**The spine is one sentence and it earns the trio: what limits a store is the part of it
that is not the store.** Gravity loses nothing, lithium is the lightest metal that exists
and gives the only electron it has, fat is the densest fuel a body makes. The losses are
all in the pipe and the machines, the cage and the can, and the distance from the
adipocyte to the mitochondrion.

**L3B37's close is a reversal and the sixth instance of the pattern.** A runner who hits
the wall at 157 minutes is standing on **444,000 kJ** of untouched fat with every delivery
step working exactly as it was an hour earlier. **The wall is not an empty tank, it is a
tap** -- which finally explains why L2B37's 2 kg of glycogen and water, holding under 2%
of her energy, is worth carrying: **it buys power, not range**, and power is the one thing
the dense store cannot sell. Losing fat moves the wall by nothing at all, because **the
amount of fat is not in the expression.**

Five process findings.

**The main-path scan found the central step of three lessons out of six on the wrong-answer
branch.** L3P37's `0.95 x 0.95` and the word *squared*, L3C37's entire `4 / 26.8 x 6.94 =
1.04 g` count, and L3B37's *every step is a protein with a maximum rate* were all written
into `misconception` as the full explanation, leaving `defining` to start from the
conclusion. A learner who answered correctly got the worse lesson three times. **Writing
the wrong-answer branch first is what produces this**, and it is worth running the scan
before writing the `defining` node rather than after.

**Six explore nodes, five of them describing a lab that does not exist.** L2P37 promised
*a row of lit windows* the scene never drew, L2C37 *a column of water drawn to the same
mass scale* where the lab has a small hill as a locator, L3C37 *the cathode it travels to*
as a fourth band in a three-band bar, L3P37 a drop marking that is not there, and L3B37
*beside the muscle sits the glycogen granule, already inside it*, which contradicts
itself. This file has recorded the rule for six Big Ideas running and it failed again, so
here it is as a cost: **writing the explore node from the design rather than from the
render costs a full pass every time.**

**A cap chosen for a phone is a floor on a desktop, and this time the audit was cheap.**
Computing where each lab's artwork sits in its stage -- no pixels, just the slot
arithmetic -- showed L2C37 filling **31%** and L3C37 **15%**, both because an absolute
cap was binding on a 352px stage. That audit is three lines and should run on every lab.

**A label squeezed into a narrow gap does not fail, it hits the 8px floor and spills.**
L2P37's `500 m drop` was placed beside the dimension line in a 12px gap, where
`outlineText` shrank it to 8px and drew it back across the hill anyway. **Where the gap is
smaller than the string, put the label ON the object** -- the hill at mid height is always
wider than ten characters, and a dark label on pale rock reads perfectly.

**`check-visual` did not know what a battery is sold in.** `Wh` and `Ah` are two letters,
so the three-letter naming-word fallback could not rescue them and `energy = 14.8 Wh`
reported as a result with no unit -- the same gap that once rewarded the code `GBP` over
the pound sign. Widened with `Wh/kWh/MWh/GWh/Ah/mAh/mg/ug/Mt/mV/kV/mA/uA` and measured
first: **exactly one row changes and it is the true positive**, with both directions
pinned in `--selftest`.

**Big Idea 36's Level 3 is the fifth trio built entirely from Level 2's confessions,
and the first where the three lessons converge on a single OBJECT rather than a shape.**
Each *still standing* line was the next lesson's first paragraph: L2P36 said its filter
rates were clean-bed figures and *this lesson never counts that*; L2C36 said *nothing here
says how long the chlorine needs to kill anything*; L2B36 said counting was treated as
exact. Three confessions, three lessons, no guessing -- and the object all three turn out
to be about is **the particle**.

**L3P36 is Mechanism + Limit and its finding is a cancellation.** A bed does not have a
lifetime, it has a **capacity** -- about **1,500 g/m²** before the head loss has eaten the
2.5 m of water pushing from above -- so `run = capacity / (flow x dirt)`, which is
1,500 / 25 = **60 hours** on L2P36's own plant. Then multiply the run by the flow and
**the flow cancels**: `water per run = capacity / dirt`, a flat **300 m³/m²** at every
speed, and the share lost to backwashing, `backwash x dirt / capacity`, has no flow in it
either -- **1.7%** at 5 mg/L, **10%** at 30, **everything** at 300. So **a filter run is a
property of the water, not of the filter**, and the only purchase that improves it is
upstream, which is L3C34's valley ceiling again. Its limit is that something *does* depend
on the flow and the gauge cannot see it: driven hard enough the dirt reaches the bottom and
leaves in the outlet, which is **breakthrough**.

**It checks itself against Level 2 from the other end.** That bed makes **18,750 m³** in a
run, and the town drinks **7,500 m³ a day** -- so the 60-hour run is **2.5 days** twice
over, once from the sand and once from the thirst. **A figure that can be reached from two
unrelated directions is worth building a lesson on.**

**L3C36 answers *how long* with a product.** Killing is a rate, not a threshold, so a tank
buys **Ct** in mg·min/L and 4 mg/L for 30 minutes is the same purchase as 1 for 120 --
which is what a folded contact tank is *for*. The chemistry underneath is speciation:
**Cl₂ + H₂O → HOCl + H⁺ + Cl⁻**, then **HOCl ⇌ H⁺ + OCl⁻** with the sides equal at
**pH 7.5**, and only the neutral HOCl crosses a membrane while OCl⁻ is turned away by a
surface carrying its own charge. So raising the pH from 7 to 8 **to protect the pipes**
takes *Giardia*'s requirement from 100 to 150 while the tank still delivers 120:
**1.2 becomes 0.8 and no reading on the works changes.** That is L3P26's sin(latitude) and
L3C26's condensation a third time -- **a calibration constant is a dependence nobody has
noticed yet**, and *free chlorine* was hiding pH inside two words.

**Its limit is a wall rather than a trade.** The measured ladder is *E. coli* **0.05**,
viruses **6**, *Giardia* **100**, *Cryptosporidium* **15,000** -- a span of three hundred
thousand, which is why the lab draws it on a scale that multiplies. At a drinkable 2 mg/L
that last one wants **125 hours**. So it is not killed, it is **removed**, at 5 µm, by
L3P36's bed. **The filter and the chlorine are a division of labour, and the dividing line
is a table of numbers.**

**L3B36 refuses the obvious answer, and that is the entry worth keeping.** L2B36 asked how
much confidence a single zero buys, and the statistical answer -- Poisson -- would have
been a probability lesson with germs as a premise, which the P/C/B test rejects: remove the
biology and it still stands. The **biological** answer is structural and better. A dish
counts **colony-forming units**, and a unit is one **clump**: forty-nine bacteria on one
speck of clay make **one dot**. They are there because **a particle is a larder** -- food
molecules gather on surfaces while open water is a desert -- using the same adhesins,
secreted matrix and biofilm machinery L3B31 found on a sewer wall.

**And then the same structure does the second job.** The outer cells eat the chlorine on
its way in, so it reaches a fixed depth and **stops**, exactly as oxygen stops 0.1 mm into
L3B31's film: a clump seven across keeps **25 of its 49** alive. **What hides the cells
from the count is what shelters them from the kill**, so the two failures are not
independent and the sample that most understates its germs is the one whose germs are
hardest to destroy. Every effect runs the same way -- **a plate count always reads low**,
which is the worst direction for a safety test to lean.

**The close is an instrument that has never detected a germ.** You cannot measure whether
water is safe, so a works measures **turbidity**: the particle the bed is sized by, the
chlorine is defeated by and the germs are attached to. **Milwaukee, 1993** -- every
coliform test passing, the turbidity rising, **403,000 ill**. That is the Big Idea
answered, and no single lesson states it.

Four process findings, all from the sweeps rather than from reading.

**A checker counting printed formulas is right in substance even when its anchoring is
accidental.** `check-biology` reported **6** formulas in L3B36 against a limit of 2, and
the matches were bold-run *boundaries* catching table rows like `7 x 7 = **49**`. The
regex was being lucky -- but the rows really were arithmetic on the page, and rewriting
them structurally (*the **five by five** block inside*) is better prose as well as a pass.
**Before widening a checker that fires oddly, check whether the thing it stumbled onto is
real.**

**Three names will not share two rows on a 180px scale.** L3C36's ladder put *viruses* and
*Cryptosporidium* on one row and they met exactly, at x = 81, because the long one was
right-aligned off the scale's end. Giving each organism **its own row with a leader line
down to its own tick** makes a collision impossible by construction rather than by
arithmetic. The sweep found it; reading never would.

**A cap chosen for a phone is a floor on a desktop, and it bit twice in one sitting** --
L3P36's bed capped at 150px in a 264px stage and L3C36's tank at 120 in a 183px slot.
**And the opposite mistake was in the third lab**: L3B36 stood its speck and dish on the
stage floor, which left the whole picture in the bottom third. Centring the pair in the
stage fixed it with no resizing at all. **Derive from the room available, then ask whether
the thing is standing on the floor for a reason.**

**`est_len`'s five-characters-per-interpolation over-estimate flagged three strings whose
true maxima fit**, and all three were cheap to satisfy -- `dirt 5 x 5 = 25 g/m²/h` became
`dirt arrives: 25 g/m²/h`, and L3C36's single long product line split into its factors and
its result across the two footers. **The backlog only means something if nobody argues with
it**, so the corpus finished where it started: **337 strings in 147 labs, 15 findings, and
three new labs adding none.** `check-plainness` gained `reservoir` -- measured first, one
row flips and it is the true positive, with the word also clearing L2C21 and L2P21 -- for a
backlog of 146/361 to **145/358**.

**A word a lesson never bolds is a word `check-clarity` cannot see, and *colony* was
the whole lesson.** A reader asked the question L2B36 had been inviting since its first
line: *why use the word colony? colony means a group of germs. However, you say each dot
is one germ. is a dot a colony of germs or a single germ?* Both words were on the canvas
and in the prose, used as synonyms, and the lesson **never defined either** -- its root
node said flatly *each dot is one germ that was in the sample*, which is false. Every
checker passed it: `check-lessons` word-presence sees *colony* in the lesson, and
`check-clarity` counts a term as technical **only where the lesson bolds it**, so a word
the lesson leans on from its first sentence and never emphasises is invisible to the one
checker written to catch exactly this.

**The resolution is the mechanism, and it is better than the shortcut it replaces.** One
germ caught on the filter divides overnight into a mound of millions sitting on the spot
where it landed; that visible mound is the **colony** and the dot you count. So a dot is
millions of germs *and* it counts one -- which is why the test works at all, because one
bacterium is invisible and a day's growth is not. The canvas chain now ends on the germs
and the headline on what grew from them: `100 mL is 0.10 litres`, `70 x 0.10 = 7 germs`,
`7 colonies on the filter`, `each colony grew from one germ`. **Where two words name the
same mark for different reasons, say what turns one into the other** -- the conversion is
usually the thing the lesson is about.

**And the lesson's table and the lab must be computed from the same expression**, which
this file already records from L3P31 and which happened again: 312,500 / 5,000 is exactly
**62.5**, the lesson's table said 62.5, and the lab rounded the area to whole square
metres and drew **63**. Nothing catches it -- both are internally consistent and every
word is in the lesson. Rounding to one decimal fixed it, and the same change made the
printed side the square root of the printed area.

**Then CI went red on the thing all of that was not looking at.** `L2B36DishLab` had
`const floor` declared and never read -- TS6133, the ordinary `noUnusedLocals` mistake --
and `check-unused.py` reported the file clean. The reason is worth more than the fix:
**it tested a use with `\bname\b`, and `\bfloor\b` matches inside `Math.floor`**, so a
method call three lines below made the dead local look used. Any local sharing a name with
a method -- floor, round, min, max, abs, name, length -- was invisible to it, which is a
false **negative** and so the damaging direction.

**The obvious fix was wrong, and the corpus said so immediately.** Rejecting any dot
before the name also rejects a **spread**, so `[...types].sort()` reported as not using
`types`. The matcher now rejects a property-access dot and allows the third dot of a
spread, `(?<![$\w])(?:(?<!\.)|(?<=\.\.\.))`, and it was measured both ways before being
trusted: **0 findings across 852 files old and new**, with the exact file that broke the
build reported by the new one and not the old. **When a checker has let something reach
CI, fix the matcher and then prove it on the file that got through** -- a selftest fixture
alone would not have caught the spread.

**Big Idea 34's collision scan killed two designs out of three, and that is the entry
worth keeping.** Its listed ground is irrigation, fertiliser and pests, and almost none
of it was free. **Big Idea 19 owns the soil arithmetic**: L2P19 is `runoff = rainfall
rate - infiltration rate` in mm/h, and L2C19 is `fertiliser to apply = what the crop
takes away / the share the plants catch`, with the 120 kg/ha surplus. **Big Idea 9 owns
the bag**: L2C9 is the N-P-K percentages and L3C9 is the oxide numbers, P2O5 at 62/142
and K2O at 78/94. So the runoff lesson and the fertiliser-label lesson were both already
written, by Big Ideas whose questions are *how does soil support life* and *how do things
grow*. Big Idea 15 owns the Haber process and Big Idea 33 had just taken pollinators.

**The way out was in the title.** Big Idea 34 asks *How Do Farms Feed a Growing World?*
-- which is a question about **people**, not about soil -- so the trio became the three
numbers a farmer uses to decide **where to stop**, and all three turned out to be
divisions: `need / efficiency`, `salt in / salt the drainage carries`,
`spray cost / what one pest costs`. **Check the title's own words before assuming a Big
Idea's ground is taken; the overlap is usually with the topic and not with the question.**

**L2P34's unit is the lesson.** Irrigation is measured as a **depth** because what a crop
loses happens at a surface, so a depth already means litres per square metre -- 1 mm over
a hectare is **10 m3, or 10,000 litres** -- and two farms of different sizes become
comparable. Then efficiency **divides** when you work backwards from the roots, and a
fixed allocation of 500,000 m3 waters **138 hectares by sprinkler and 225 by drip**.
**Efficiency does not save water on a farm, it grows more food with the water there
already is**, which is the Big Idea's question answered in one line.

**L2C34 then reverses L2P34 while keeping all of its figures**, which is the L3B21 move
at Level 2. Irrigation water is a **solution**: at 500 mg/L the sprinkler farm's 3,640 m3
brings **1,820 kg of salt a hectare a year**, and water leaves as vapour so **none of it
can follow**. The only exit is drainage -- the thing L2P34 called waste. At steady state
the share that must drain is `500 / 2,500 = 0.20`, so **the best possible efficiency is
80% and drip's 90% is already past it**. The sprinkler's inefficiency was doing **two**
jobs and only one was being measured. **An efficiency measured against one thing is not
an efficiency**, and that sentence is worth reaching for whenever a lesson scores
something out of 100.

**L2B34 derives a published constant instead of quoting one.** `threshold = cost of
spraying / what one pest costs` = `25 / (0.030 t x GBP 200)` = **4.2 aphids per ear**,
and the figure cereal farmers actually use, from years of field trials, is about **5**.
The arithmetic never saw it and landed on it. That is worth far more than being handed
the 5, and it is the opposite of the L2C22 failure -- here the constant is *derived* and
the measurement *confirms* it.

**Three process notes.** A **shell** heredoc has the Python-heredoc newline trap too: a
line break typed inside a `hint:` string went in as a real newline, and `check-syntax`
reported it on the first run, which is the fourth time that family has been caught before
CI rather than by it. **Two explore bullets named dial values the sliders cannot reach**
-- 1,500 mg/L for a five-year failure that really needs 950, and a GBP 167 grain price on
a dial that steps by 25 -- both found by enumerating the reachable set, which is now
routine and has never once come back empty. And **L2B34's money bars were scaled to the
dial's maximum**, which left both of them as slivers at the setting a learner starts on;
scaling to whichever bar is taller keeps the ratio, which is the only thing the picture
is for.

**Big Idea 33's Level 2 predates the *still standing* convention, so there was nothing to
answer and the trio had to be mined instead of read.** What worked was to find the
quantity each Level 2 lesson gave a **single number** to -- an efficiency, a decomposition
dial, a species count -- and ask what was inside it. All three turned out to hold more
than one thing, and **in all three the quantity Level 2 counted was the abundant one while
the scarce one did the deciding.** That is a usable method for any Big Idea built before
the confessions started.

**L3P33 opens the number and finds the three losses go to different places.** Ecological
efficiency is `eaten x absorbed x built`, and what is never eaten and what leaves as
droppings both go to the **decomposers**, while only respiration leaves -- L3P3's one-way
trip. On a square metre of meadow at 40/40/40 that is **16,800 kJ into the ground against
1,280 up the chain**, so the decomposers get thirteen times what the next level does and
**there is no dial setting at which that reverses**. The food chain in the textbook diagram
is the thin branch. It also corrects L2P33 gently: its **2% to 20%** were *production*
efficiencies, one of the three, so a warm-blooded link is nearer **0.4%** than 2%. Its limit
is that the chain ends where the **map** ends -- the energy never reaches zero, but a fifth
level needs **350 km2** for a population of fifty.

**L3C33's handover is a number rather than a claim, which is rarer and better.** The
break-even `C:N = 25` is the decomposer's own C:N of 10 divided by the share of carbon it
builds into itself, **0.40 -- which is L3P33's third fraction, inherited rather than
invented.** The same figure does energetics in one lesson and stoichiometry in the next.
CLAUDE.md already had the rule for inheriting a figure from the level below (L3B6's 41 cm3);
this is the same move **sideways, between disciplines**, and it is worth looking for. Its
limit is the one no ratio fixes: **lignin** is irregular where cellulose is regular, and the
fungi that cut it need oxygen -- so a waterlogged bog ignores C:N entirely, and **draining a
peat bog does its damage by letting the air in** rather than by warming or feeding it.

**L3B33's ceiling came from taking the mechanism to its limit, not from adding a formula.**
Split each species' year-to-year swing into a part shared with every other species and a
part of its own: **the private parts average away and the shared part never does**, because
averaging a number with itself leaves the number. By L2B16's rule -- spreads add through
their squares, which L3B26 used for degree-days -- the floor is one species' swing times
`root r`, so the species count has a **ceiling of 1/r**. Half-shared bad years cap an
orchard at **two species' worth of steadiness whether it has five pollinators or five
hundred**, and 12 species measure 1.85. **A diminishing return still rewards the next
species; a ceiling does not**, and the only dial that moves a ceiling is *difference* --
which is why more hives of the same bee is the one purchase that changes neither dial.

Four process findings, three of them in labs built after the rules that cover them.

**The ratio-averaging trap changes the decision, not just the figure.** Straw at C:N 80
with grass at 15, half and half, is **26.3** and not the average 47.5 -- add the carbons and
add the nitrogens, then divide. The wrong method says *well above 25, add far more grass*
where the right one says *you are already there*, and following it builds a heap at C:N 18
that turns to slime. **A checkpoint is worth most when the wrong method produces a wrong
action rather than a wrong number.**

**The break-even sat exactly on a reachable dial position and fell in the wrong band.**
`locks = balance < 0` put C:N exactly 25 -- the setting the lesson *sends the learner to* --
into the *below 25, the plant is fed* branch, when nothing moves at all there. A third band
fixed it. That is the threshold rule for the third time, now in a lab written after the rule
was already in this file.

**Both new labs composed themselves into the bottom quarter of the stage on the first
render**, because the ground was pinned to `artBase` and everything above it carried a fixed
pixel cap -- 86px of plant in a 419px stage. Deriving every height from
`avail = soilTop - artTop - 2` fixed both, and it is the rule CLAUDE.md already states for
*scale artwork to the height available*, failing in a new way: **a cap chosen for a phone
becomes a floor on a desktop.**

**And the one that actually broke the build was none of those: an ALL-CAPS constant used
and never declared.** L3C33's colour ternary read `even ? MUTED : locks ? TAKE : GREEN`
and the file had no `MUTED`. Every checker passed it -- `check-syntax` sees balanced
braces, `check-strings` sees closed quotes, and **`check-unused` was looking for the
opposite defect**, a symbol declared and never used. tsc answered *Cannot find name*.
`check-unused.py` now also reports an ALL-CAPS name used in a lab and declared nowhere in
it, and the two traps getting it to **0 across 832 files** are worth recording. It reads
only the code **above the component's JSX**, because JSX text is prose full of capitalised
words; and it must not treat the colon of a **ternary** as a declaration, which the loose
`NAME\s*:` pattern did -- so the first version silently missed the exact line it was
written for. It is **scoped to `components/visuals/`**, because the shared `strip()`
mangles apostrophes inside double-quoted lesson prose and 14 lesson files then report
`ATP`, `SET_VISUAL` and `THAT`, every one legal.

**And the second red build was a second thing no checker looked for, in a class the same
checker already covered.** `const blades = 7` gives tsc the literal type `7`, so
`blades === 1` is **TS2367** -- the identical rejection `check-unused.py` had been
catching for two years in its ternary form (`const puffs = warmer ? 5 : 2` compared with
1). The union case was checked and the **one-literal** case was not. It is now, and the
trap in writing it is that the left operand must be the **whole** side: a naive match
reads `(i + 1) % perRow !== 0` as `perRow !== 0` and reports a legal line. Python's
lookbehind is fixed-width, so the prefix has to be read and tested rather than matched.
**When a checker catches a shape, ask what the degenerate case of that shape looks
like** -- one literal is the degenerate case of two, and it is the commoner mistake.

**An arrow placed between two objects has to clear the larger one at its largest
setting.** L3C33's nitrogen arrow ran from the heap to the plant and collided with the
plant's highest leaf, whose reach grows with the plant -- invisible in the file, obvious in
the render. It now goes over the top of both, which is also the clearer picture. This is the
same class as the converging-label defect, with the moving thing being the *art* rather than
the label.

**Four closing biology lessons now turn on a shape rather than a fact**, and each
says so: L3B18's two curves gave a **ratio** that collapses, L3B19's two factors a
**product** that peaks, L3B20's a **reciprocal** that turns a steady decline into a
sudden event, and L3B21 **amplification by scarcity** — read the small pool, and
the signal is magnified by exactly the ratio of the two. A learner who recognises
the fourth shape from the first three has gained more than any of the four
results, which is why each lesson names its shape and lists the earlier ones.

Level 2 stays Quantity-dominant, which is correct — its verb *is* Calculate — but
its three Big Idea 18 lessons chain rather than sit side by side: L2P18's
discharge is an input to L2C18's load, and L2B18's percent saturation is L2P18's
flow wearing a different hat.

Level 2 being Quantity-dominant is correct: its verb *is* Calculate. Level 3 is
**Big Idea 27 is the first trio whose three lessons are a length, a number and a
ratio** -- and the ratio is the only one of the three that says whether the body
works. L2P27 divides a length by a speed and finds food spends 4.2 hours in the small
intestine; its real result is a *gap*, because the squeezing wave runs at 3 cm/s while
the food advances at 0.04, so 74 parts in 75 of the muscle's motion go into **mixing**
rather than carrying. L2C27 counts what C27 only gestured at: 5.6 x 10²² bonds in one
slice of bread, which **one** amylase molecule cutting 1,000 a second would need 130
ages of the universe to finish, and which 3 mg of it finishes in 29 minutes. Not a
faster cutter -- 3 x 10¹⁶ ordinary ones. L2B27 divides the first by the second and gets
a margin of **8.6**, then asks the better question: the job needs only **69.5 cm** of
the 600, so what is the other 530 cm for?

**It is for the bad days, and the dials prove it rather than asserting it.** Half the
usual enzyme is *invisible* at 600 cm (margin 4.3) and leaves 28% of the meal uncut at
100 cm (margin 0.72). The length cuts nothing; it is what makes an enzyme shortage
**survivable**, which is why a shortened bowel and a tired pancreas present as the same
problem.

**And Big Idea 27 closes by discovering that its first lesson was the condition of its
second.** L2C27's formula is only true *while every enzyme is busy every second* -- an
enzyme with no starch near it makes zero cuts, not 1,000 -- and L2P27's 75-fold speed
gap is exactly the mechanism that keeps the two mixed. The curiosity in the physics
turned out to be the fine print of the chemistry, and neither lesson could see it
alone. A wave that merely *carried* food would empty the tube in three minutes: a
margin of 0.1. **When a Level 2 lesson notices something it cannot use, check whether a
later lesson's formula quietly depends on it.**

It also had to stay clear of **Big Idea 2**, which owns surface-area-to-volume and the
villi, so L2B27 says plainly that one organ is solving two problems: **area** gets
glucose across the wall, and **length** buys the time to make the glucose at all. A
lesson that counts only one of a shared organ's two jobs should name the other.

the one to watch, and **73 of its 81 lessons already carry Mechanism or Limit
reasoning**. The 8 that are Quantity alone each pass the third test — L3C15's ICE
tables, L3P14's sampling rate, L3B14's 138 silent swaps all change a decision.

L3P15 was wrongly flagged as failing the test on the strength of its header,
which reads as a bare correction formula. Its body is a Limit lesson: it states
that θ²/16 is only the first term of an endless series, tabulates where that
correction *itself* fails (2.6 points out by 90°), and costs a clock 123 s a day
for a swing that widened five degrees. Judge a lesson by its body.

`docs/big-ideas.md` holds the Big Idea table. `docs/curriculum-roadmap.md` and
`docs/cross-discipline-sprint.md` hold the planning behind it.

## Writing a Level 3 biology lesson

**A reader reviewing the Level 3 biology lessons said they were too mathematical and
that biology students would be lost. Measuring it showed the complaint was righter than
it sounded, and about something different.** L3B is *not* more arithmetic-dense than
L3P -- 194 digits per 1,000 words against 211, and fewer printed relations. What it is,
is nearly **empty of biology**: counting words that name a structure, a shape or what
something is *for*, **19 of 27 L3B lessons carried fewer than 5 per thousand, and four
carried none at all** (L3B5, L3B6, L3B11, L3B16). They are quantitative-reasoning
lessons wearing biological nouns.

**So the lever is not subtracting the arithmetic, it is adding the biology.** The same
density a physics student reads as *the point* lands on a biology student as the *whole
lesson*, because there is nothing else in it. Numbers are fine in biology; numbers with
no biology around them are the defect.

`scripts/check-biology.py` enforces the standard, scoped to **L3B only** -- Level 2's
verb is Calculate, so L2B27's fifteen printed formulas are correct rather than a fault:

| | |
|---|---|
| **structure** | **≥ 10** structural or functional words per 1,000, which is where L3B22, L3B23 and L3B2 already sit -- the three that read as biology |
| **formulas** | **at most 2** printed `=` relations; Level 3's rule is Mechanism first, and a third means the lesson has become a derivation |

It reported **26 of 27 failing** when first written, and **21 of 27** now. `--selftest`
guards both directions with an arithmetic-only lesson and the same subject explained.

**The four zero-biology lessons are done, and they were the right four to take first.**
L3B5 (sweat), L3B6 (the swim bladder), L3B11 (immune memory) and L3B16 (magnetic
navigation) were rebuilt in Big Ideas nothing else was touching, so nothing shifted
underneath them. What they taught, in order of how much it transfers:

**Ask what the sense or the organ is physically able to report, and the lesson writes
itself.** L3B16 was a weighted average that searched splits of a vote. The simplification
worth removing was one L2B16 had named without noticing: it treated *the magnetic sense*
as one black box returning a bearing. There is no needle in a bird -- there is a
**magnetite** crystal feeling a **torque**, and **cryptochrome** in the **retina** whose
**radical pair** yield the field alters, and *neither can report north*, because
**a torque and an angle both fail to distinguish a thing from its opposite**. That single
observation gives the inclination compass, the cage experiment, the failure at the
magnetic equator, and the reason the stars must be a **reference** rather than a second
vote. **A Limit that follows from what a structure can feel is worth more than a Limit
that follows from an error budget.**

**The deepest structural fact is often the one the arithmetic was standing on.** L3B11
raced memory cells through `doublings = log (target / start) / log 2` and never said what
a memory cell *is*. One level down is **clonal selection**: a lymphocyte carries thousands
of copies of **one receptor** shape, the body builds millions of shapes at random in the
**bone marrow** *before* meeting any germ, so **nothing is designed and the germ's role is
to pick**. The head start survives intact, and a vaccine turns out to teach nothing at
all. **Look for the thing the numbers presuppose.**

**A lesson whose dial is hypersensitive at one end is telling you where its mechanism
lives.** L3B6's swim bladder needs 4 units of gas at the surface and 84 at 200 m, because
pressure works in ratios -- so the instability is worst *shallowest*, which is the
opposite of the intuition, and it is why a **gas gland** is required rather than merely
useful.

**And two of the four found the structure by asking where the work is NOT done.** L3B5's
sweat gland and duct do no cooling whatever -- the cooling happens when a molecule leaves
the film, in the air -- so sweat that runs off has already failed, and a fan restores a
gradient rather than removing heat. L3B16's bird does no measuring of north. **Naming the
place the thing does not happen is often the clearest way to say what the structure is
for.**

**Replacing an L3B lesson costs more outside it than inside it.** Each of the four needed
its Big Idea's Level 3 assessment opened and its biology questions rebuilt -- five for
Big Idea 11, four for 16 -- because every one was arithmetic on the removed formula and
**not one checker can see that**. Two also left pointers behind: L3C11 and L3C16 both end
by announcing what the biology lesson will do, and `l3b24`'s header credited *the L3B16
device: try values, find the bottom*, which no longer exists. Grep the corpus for the
lesson's **id**, its **formula** and its **title** before committing.

**L3B27 is the pattern to copy.** It made its closing argument with `contacts =
(length/speed) x rate` and said *2,500* sixteen times; the rewrite reaches the identical
conclusion through anatomy. An enzyme is a **folded protein** whose active site is a
**pocket**; an α-1,4 join lies along the chain and an α-1,6 sticks out sideways, so **a
different enzyme means a differently shaped pocket** -- which is enzyme specificity in
one sentence and explains why no quantity of amylase helps. That pocket is **anchored in
the membrane** beside the **transporter** that carries glucose in, studding the
**microvilli** of the **brush border**, so the last cut and the uptake happen in one
place: **put the last step of a process where the product is needed.** Because it is
anchored it cannot go to its food, which is what L3P27's non-travelling contractions are
for -- the same reversal as before, now earned by structure. And **coeliac disease is the
proof that structure is not a detail**: flatten the microvilli and the positions vanish
while every molecule stays perfect. *A free enzyme's usefulness is its quantity; an
anchored one's is its position.*

Measured: structural words **34 -> 231** (11.4 -> 70.6 per 1k), printed formulas
**11 -> 0**, digits **443 -> 100**. The old version is whole in `docs/level4/`, and its
two arithmetic assessment questions were rewritten structurally rather than deleted.

**A reader's confusion about one word can be a diagnosis of the whole lesson.** The
question asked of L3B15 was *what does `c` mean?* -- its gloss read *how much of a new
lynx a caught hare pays for*, which is unreadable. But `c` is a **conversion
efficiency**, 0.02 of a lynx per hare, and the reason no gloss works is that it is a
ratio of two things that are not the same kind of thing. **A quantity with no everyday
handle is a sign the lesson is in the wrong slot**, and the same reader's second
sentence said so outright: *the formulas are too complex for L3, perhaps L4.* They were
right. The period of small oscillations about a Lotka-Volterra fixed point needs the
eigenvalues of a Jacobian, so `2 pi / sqrt(r m)` could only be **accepted** -- the recipe
the second test exists to catch.

**The replacement swapped a differential equation for a time budget, and lost nothing.**
A lynx's year goes into **searching**, which the wood controls and which halves whenever
the hares double, or **handling**, which is anatomy: the jaw, the claws, the carry, the
meal, the **gut**. A stomach does not hold a whole hare, so the animal caches the rest
and returns over two or three days, and **a lynx on a kill is not hunting**. The catch
therefore saturates at `365 / handling days`, and L2B15's borrowed 30 turns out to be
10 days plus 2, worked out in a wood of exactly 1,000 hares -- *a rule fitted at one
density is a rule about that density*. **Where a model needs machinery the level does
not own, look for the same result in a budget of something countable.**

And it answers the Big Idea better than the equations did. A pendulum pushed further
gets a **bigger** push back and so does a reaction pushed from balance; a wood pushed up
gets a **smaller** one, because the predators are running out of hours. So the balance
point is a **ridge**: 840 born against 798 taken at 1,400 hares, 480 against 503 at 800.
**Systems do not find balance -- systems whose restoring push grows with the departure
find balance**, which is a condition no lesson in the Big Idea had stated.

**A word list written for one scale of biology is blind to another.** `check-biology.py`
was built against enzymes, membranes and receptors, so L3B17 -- *What the hollow bone is
really worth* -- scored **4.5**, because `bone` was not a word it knew. 18 organismal
terms were added (stomach, gut, digest, litter, gestation, jaw, claw, lung, bone, leaf
...), and only **two** lessons changed status, both true positives. **When widening a
checker, measure which rows flip before trusting the new total.**

Widening it exposed the matcher. A plain `low.count(k)` made `liver` match **deliver**,
**delivery** and **delivered** -- 23 of its 39 corpus hits were a verb about moving
things. It is now anchored at a word **start** only, `(?<![a-z])`, so a prefix still
carries its inflections (`digest` takes digestion, `evolv` takes evolved) while a word
buried inside another does not count. Both directions are in `--selftest`, and so is the
fixture that broke: the arithmetic-only lesson used to say *gut*, which the widened list
now counts correctly, so **the fixture moved rather than the list moving back**.

**Do not empty the slot to fix this.** Moving all 27 L3B lessons out at once would leave
every Big Idea without a closing biology lesson, orphan roughly 100 assessment questions,
and dangle every L3P and L3C *still standing* line that hands over to them. Rewrite one,
park its predecessor, move on.

**Every substance a chemistry lesson names gets its formula, and every reaction it
describes gets a balanced equation.** A reader asked for this on L3C31 -- *ammonium,
nitrate, sulfide need formulas, making hydrogen sulfide requires a balanced chemical
equation* -- and the audit behind it found the gap was wider than one lesson: of 65
chemistry lessons at Levels 2 and 3, **twelve named three or more substances and printed
no formula at all.** The worst were the ones describing a balanced equation in words and
never writing it: L2C15 said *three hydrogen molecules and one nitrogen make two ammonia*
without ever printing **N₂ + 3H₂ ⇌ 2NH₃**, and L2C25 set out the chlorine-ozone chain as
three numbered sentences with no **Cl + O₃ → ClO + O₂** anywhere.

All twelve are fixed, and two of the additions turned out to be worth more than the
formulas themselves. **L2C25's net equation is the lesson's own punchline**: add its two
steps, cancel the ClO, and **O₃ + O → 2O₂** is left with *the chlorine not in the net
equation at all* -- which is what being handed back means, and names the word catalyst.
And **L3C32's net equation IS the lesson.** Summing the three photochemical steps gives
nothing, every species cancelling; swap a peroxy radical into step 3 and the same sum
leaves **RO₂ + O₂ → RO + O₃** -- one ozone made, with the nitrogen oxides gone from the
answer entirely. That single line says more than the three paragraphs around it.

**Verify equations with a balancer rather than by eye.** `scratchpad/bal.py` parses
formulas including bracket groups (`Ca(OH)₂`) and free electrons, checks atoms **and
charge**, and a companion pulls every bolded reaction arrow out of the corpus and balances
it. That sweep reports **33 real chemical equations across the lessons, 0 unbalanced** --
which is the calibration that matters, because it covers the pre-existing ones as well as
the new. Two cautions learned building it: splitting a reaction on a bare `+` tears the
charge off `4H⁺`, and a filter tight enough to reject *Light energy → Electrical energy*
will also reject real equations if it forgets that `->` contains a `>`.

**And the Python-heredoc newline trap caught me again, for the fourth time in this file's
history.** Writing `\n` inside a normal Python string makes a **real** newline, so two
summary-table edits put literal line breaks inside `content:` strings in L3C31 and L3C32.
Braces balanced, every quote closed, and `check-lessons` passed all three -- but
`check-syntax` and `check-strings` both reported it immediately, which is the system
working exactly as designed. **The rule stands: escape it as `\\n`, or rewrite by hand.**

**A glob prefix is not a lesson id.** `glob.glob('l2c3*.ts')` matches **l2c3, l2c30, l2c31,
l2c32 and l2c33**, and `[0]` picks whichever the filesystem offers first -- so a scripted
edit aimed at L2C3 can silently open L2C30. It threw an assertion here rather than
corrupting anything, and only because every replacement asserted `count == 1` first.
**Use the full filename for a scripted lesson edit**, and keep the assertion.

## Writing a lesson

**A lesson can be correct and still be too much to read.** A reader went through Big
Idea 32's Level 2 trio and said: *while calculations and content are good, I felt
exhausted reading through L2 P32, C32, B32. Too many numbers to understand. No way a
middle schooler will have the attention span or the grasping power to go through the 3
parts.* Measuring it showed the complaint was right and that **the drift is recent**:
the Level 2 median is **1,876 words**, and the twelve longest lessons are almost all
from Big Ideas 26-32, at **3,100 to 3,950**.

Five causes, in the order they cost the most:

| | |
|---|---|
| every node introducing new numbers | a learner cannot hold a figure met in `worked` to use in `checkpoint` |
| decimals where fractions would do | **9 in 10** past the gut, **3 in 10** past the liver, not 0.90 and 0.28 |
| `discovery` + `complete` as pure recap | a quarter of the lesson repeating the other three quarters |
| second-order ideas carried at full weight | a true finding that is not this lesson's finding |
| tables used for one-sentence facts | a table is a promise of a comparison |

Big Idea 30's Level 2 trio was rebuilt against that list: **9,035 words to 5,583, 103
numbers to 57, 37 tables to 22, with every finding kept.** The method that did it was
not cutting sentences -- it was **carrying one example the whole way**. L2P30 followed
four drugs and now follows morphine from the first node to the last, which removed a
third of the words by itself and lost nothing, because the three shares it multiplies
are the same three shares whichever drug you pick.

**Check what the cut leaves dangling.** Replacing the figures left L3C30 still quoting
*morphine from 7.6 mg to 8.4* -- the exact numbers the simplification had replaced with
8 and 9. No checker can see it: the text is well-formed and every word still appears in
some lesson. Grep the corpus for the **old figures** as well as the lesson id. The
twenty other Level 3 back-references survived untouched, and the reason is worth
knowing: they lean on **claims** -- *a divider is not a ceiling*, *nobody aims a
medicine* -- rather than on numbers. **A cross-reference to an argument survives a
rewrite; a cross-reference to a figure does not.**

**Content**
- Grade-appropriate language; bold key terms; define every term before using it.
- No jargon the lesson does not define. *Doping* and *n/p-type* were rejected as
  too advanced for Level 1; *lux* was rejected as an unexplained unit.
- **No examples involving eating animals**, cattle especially.
- A summary table in the `complete` node.
- The biology lesson ties all three disciplines together.

**A lesson's thesis must be on the main path, and the node graph walk will not catch
it.** A reader called L3B22 confusing and asked a question the lesson should have
answered in its first screen: *is an echo good or bad -- do we want it all reflected or
not?* The answer was in the lesson. It was in **`math_wrong`**. A learner who answered
the checkpoint correctly went straight from `math_check` to `explore` and never read
that **ultrasound works because its echoes are faint** -- which is the entire point of
the lesson and the reversal the Big Idea closes on. Every node was reachable, so the
graph walk passed; the defect is that **answering correctly gave you the worse lesson**,
exactly as L2C1 once hid its definitions on the misconception branch.

So the rule is sharper than *reachable from both branches*: **anything the `discovery`
node claims you found must be explained somewhere a learner who answers correctly
actually reads.** A rough scan for that -- a bolded claim that `discovery` states, which
only a wrong-answer node explains -- reports **87 candidates in 55 lessons**, but it
matches sentence fragments often enough that it is not yet trustworthy enough to wire
in. It is worth refining before it is believed, and worth believing once refined.

**And give a lesson's verdict before its numbers.** L3B22 had six boundaries tabulated
with a reflected percentage and no column saying whether each was good. The repair was
one paragraph and one column: a scan needs **some** of the pulse back or the boundary is
invisible, and **nearly all** of it to carry on or there is nothing left for what lies
deeper, so what it wants is a whisper. Then the matrix of all 64 pairs makes the point
by itself -- **only 6 of them are any use**, and every one is a pair of soft tissues
differing by about one per cent. The lab's five verdict bands now partition the same 64
pairs identically, which is a cross-check worth building in: 8 invisible, 6 ideal, 14 a
strong edge, 20 a shadow, 16 a wall.

**Whatever is not reflected is transmitted, not absorbed.** The reader reached for
*absorbed*, and it is the natural word, but absorption is a separate loss that happens
as sound crosses a material rather than at the boundary. The two shares that add to
100% at a boundary are **reflected** and **passed on**.

**Every directional quantity must state its frame of reference.** This is the
single most common defect found in review — a flux with no reservoir named, a
"sink" defined against a different reservoir than its own fluxes, "in" and "out"
with no referent. The science was right every time; the frame was unstated.

**Every acronym is expanded at its first use in each lesson** — in the prose a
learner reads, not in a file comment, and per lesson rather than once per
curriculum, because a lesson has to stand on its own. *ASCII* appeared in L2P14
with no expansion; *DNA* was unexpanded in all 14 lessons that used it. A
lesson that leans on an earlier lesson's expansion still restates it: L3C13
used *HDPE* because C13 had spelled it out.

**A dial's label must be explained by the time the learner reads it.** The
visual appears as soon as the node that sets it is reached -- usually `root` --
so a term first defined in `defining` has already been read off a slider. L2P16
described both of its ideas in `root` ("points steeply **into** the ground",
"**magnetic north** ... not the same place as the **North Pole**") and named
neither, while the two dials named them and described neither: the learner met
the idea and the label in different places. Name the term where the idea is
introduced, and say which dial it is. `scripts/check-clarity.py` finds these.

**A round constant is still an unfamiliar constant.** L2C22 first gave a spectral
line's energy as `E = 1240 / wavelength` in **electronvolts**, and justified the
1240 as "two constants multiplied together -- the speed of light and the Planck
constant". A grades 6-8 learner has met neither, so the lesson was leaning on
something it could not explain, dressed up as a round number. **Switching the unit
does not help**: joules needs the Planck constant *explicitly* and turns a readable
2.105 into 3.37 x 10-19. The fix was to drop the energy number from Level 2
altogether. The chemistry survives intact -- a line is one electron dropping
between fixed rungs, so position names the element -- and every calculation became
**nanometres divided by nanometres**, so the units cancel and the answer is a plain
number with no constant anywhere: *how many times bigger* is the longer wavelength
over the shorter, and *resolving power* is the wavelength over the smallest gap.
Electronvolts and the 1240 now arrive in **L3C22**, which is grades 9-12, where they
are on the syllabus and where they earn their keep by calculating the wavelengths
Level 2 had to borrow.

**Ask what Level 2 can reach with what it owns**, and let the level below say
honestly what it could not do: L2C22's *still standing* now reads that the jumps
have only been **compared**, never sized. Carrying the units through a division is
worth teaching in its own right -- it disqualified two of three wrong answers in
that lesson's check without any appeal to the answer key.

**A derivation that bottoms out on an unexplained constant has not derived
anything -- it has only chosen where to stop.** L2P32's table of settling speeds
was printed with no working at all; asked where `0.030 mm/s` came from, the repair
derived every row from `3.011 mm/s at 10 micrometres` by squaring, and the reader
came straight back: *how did 3.011 come for the 10 micrometre particle? Can it be
4.012? Then all numbers will relatively change.* **Both halves of that are right**,
and the second is the lesson. The fix was not another row of algebra but a
**measurement with the measuring described** -- a particle released 2.5 m up and
timed to the floor at 830 s, so `2,500 mm / 830 s = 3.0 mm/s` -- followed by the
reader's own question asked in the lesson's voice: *what if the stopwatch had said
something else?* At 600 s it is 4.2 mm/s, **every row moves and no conclusion
does**. So **the stopwatch sets the scale and the squaring sets the shape**, and
only the shape is reasoned to at Level 2.

Three things that generalise. **Ask of any printed figure not whether it is right
but whether it could have been otherwise, and whether the lesson says what would
change** -- that question is what a *still standing* line is for, and it is the one
a reader asks first. **A constant quoted to more figures than its source earns is a
computation wearing a measurement's clothes**: 3.011 was Stokes' law to four
figures while the lesson called it measured, which is the same fault as the 1240,
in smaller print -- two significant figures is what a stopwatch buys, and nothing
downstream may carry more. And **the scale-free half of a result is usually the
teachable half**, so where a level cannot reach the absolute number, say which
*ratios* survive; L2P32 loses every figure and keeps every claim.

**Every formula must state its condition.** `Q = mcΔT` holds within one state of
matter. `pV/T` describes an ideal gas. `1 − (1−p)ⁿ` assumes independence. Say so
where the formula is introduced, not only at the end.

**Controls** — one per lab at Level 1, two at Levels 2 and 3. Always a real unit
where a real quantity exists. A percentage is only correct when the quantity
genuinely is a proportion, and even then prefer something picturable: Big Idea 49
uses "30 spoonfuls in every bucket" rather than a percentage.

**A dial must be at least as fine as the grain its own value function rounds to, and
nothing in this repo could see that it was not.** A reader found L3P28's second dial
frozen: an `<input type="range">` defaults to a **step of 1**, and that dial runs 0.15 to
0.30 s, so it had **exactly one reachable position**. The file compiles, every checker
passed, and the lab draws correctly at the one setting it can reach -- which is why
reading it never showed anything. It was not one dial: **forty-seven more could only land
on `min + k`** while their own `xOf` rounded to halves, quarters, twentieths or
hundredths, and **five were frozen outright**. `LabCanvas` now takes `controlStep` and
`control2.step`, and every step was **derived from the rounding in that dial's own value
function** rather than chosen, so the two cannot disagree. The same sweep found L2C27's
dial could never reach its own 6 mg maximum.

**The fix had to be per-dial, because sixteen labs are right to step by 1** -- they count
children, days, layers, rolls, and a single global fine step would have made one read
*3.47 children*. The **96 legacy Level 1 labs own their own `<input>`** and were already
correct: their authors wrote `step` where the range needed it, so all 133 of those sliders
reach at least eight positions. LabCanvas was the one that never offered a step at all.

`check-visual.py` gains `dial_scan`, which reports a dial coarser than its own value
function and a bound the slider can never land on; its `--selftest` pins both directions,
a grain written as a **named constant** (which is how L2C27 hid -- reading only literals
missed four dials, L3B28's opening 5.3 kPa among them) and a whole-thing counter that is
right to step by 1.

**And the same reader asked what `best at 171, zero at 300` meant -- seconds or beats?**
It named neither the quantity nor the unit, and `check-visual`'s unit rule could not see
it, because that rule only judges the tail after an `=`. Both landmarks move with the
squeeze dial, so both now read in full and in the same shape: `most out: 171 beats a
minute` against `none out: 300 beats a minute`. The first wording, *most blood out: 171
beats a minute*, renders at **10px** on a 240px panel -- **measure the replacement, since
the obvious phrasing is usually a character or two too long.** A sweep for the same fault
found L2P24's *no help above 40* (now *street A stops at 40 L/min*, the lesson's own
phrasing) and L3P24's *smallest cut: 12*. **L2C30 was deliberately left alone: one `pH`
already governs both of its numbers**, exactly as one `mL` governs *48 of 110 mL*, and a
second would push the line under the 11px floor.

**Node graph** — `root` branches to `misconception` or straight on. Anything a
learner must see belongs on the **main path**, reachable from both branches.
L2C1 once hid both its definitions on the misconception branch, so answering
correctly gave you the worse lesson.

## Writing a lab

Canvas scenes anchor to `stageTop`/`stageBottom`, never canvas height. Nothing
above y=70; text may sit at y 74–122; scenes `return { meter, note }` rather than
drawing their own footer; label type 13–16px.

**`stageTop` is the constant 124, and a scene's own two text lines sit *above*
it** at y 94 and 118, in the band between the header and the stage. Artwork
belongs below `stageTop` — not alongside that text.

**Scale artwork to the height available, and centre it in the stage.** Pinning a
scene near `stageTop` at a fixed pixel size crowds the writing above it and
leaves the lower half of the stage empty: L3C14 drew a 58px molecule at
`stageTop + 52` with ~200px unused beneath it. Derive sizes from
`stageBottom - stageTop`, and where a size depends on a control, measure the
composition at its largest setting so it holds place instead of drifting as the
dial moves. Attach a label to the thing it describes rather than to a fixed
offset.

**A layout cannot be checked by reading it, and there is no browser here.**
Verify one by replicating the geometry in Python across several canvas widths
and heights with both controls at their extremes, asserting that nothing reaches
the text band above or the footer lines below. That is how the relayout above
was confirmed.

`LabCanvas` owns sizing, the animation loop, the control panel and the heading
and footer bands. Its three-zone layout exists to make overlap impossible — most
of the rules above came from a defect found on screen.

**Draw the thing the lesson is about.** A reader looked at L2P30 and said it plainly:
*if the lesson is talking about some calculation involving liver, show the pic of liver;
if it is a sewer line, show the sewer line. Just showing a graph and some lines and
circles don't connect with the learner.* They were right, and L2P30 was the worst case
in the corpus -- **the liver was a grey vertical line with the word *liver* under it.**
The gut in L2C30 was three rectangles. L2B30 was two identical grids of dots that only
somebody who had already read the lesson could tell apart. A label is not a drawing: it
tells a reader what they would have known anyway and tells everyone else nothing.

`src/features/sciverse/components/visuals/objects.ts` holds the silhouettes -- liver,
stomach, intestine, lungs, heart, kidney, bone, tablet, a length of sewer, a pipe seen
end on. Each takes a centre and a box to fit, so a scene sizes it from the stage rather
than pinning it at a pixel count; each takes its own fill and ink, so a lab keeps its
accent; and **none of them prints a word**, because only the lesson knows which word it
has defined. They are meant to be reused: the heart drawn for L2B30 now serves L3P28,
L3B30 and P11, and the next lab that needs a liver gets the same liver.

**There is now a way to look at a drawing, and it should be used before committing one.**
`scripts/canvaspng.py` is enough of the 2D context to evaluate a scene's path calls and
write a PNG -- no browser and no imaging library needed. Transcribe the scene into
Python, render it, and look. **Keep the transcription in a scratchpad and never beside
the lab**: two copies of one drawing drift, and a drift there means checking a picture
nobody sees. Six defects in ten labs came out of looking rather than reading, including
three nobody would ever have found by reading.

**The fix is often a locator rather than a redraw.** L3C30 draws two real lipid
bilayers, which is the correct picture at that scale -- but the two are identical, and
which is which is the whole lesson. A coil of gut over one pane and a kidney over the
other fixed it without touching the science. Same for L3B31, whose magnified slice
through a pipe wall is three stripes until the pipe is drawn end on beside it with a box
on the piece of wall the strip came from. **When the drawing is right but could be
anything, add the object it is a piece of, in a corner, with no new words.**

**An over-long label never fails loudly.** `outlineText` answers by shrinking to its
8px floor, so *inside a pipe*, centred under a locator, was quietly rendering at 9.6px
rather than complaining. Right-aligning it to the art's edge fitted it at full size.
This is the same silent-shrink trap `check-visual.py`'s standing string count exists
for, now met in a new place: a string added at the edge of the art is the one most
likely to be shrunk.

**Auditing which labs need this cannot be done by grep.** Counting labs that draw no
curve reports **301 of 347**, and that figure is an upper bound rather than a worklist:
B13 already draws a leaf with a midrib and veins, B1 draws an arm, and two plain circles
is the **right** picture when the lesson compares a solid rod with a tube, which is why
L2B17 and L3B17 were checked and left alone. What works is reading each lab's **own
header comment** against what it draws, which separates *draws its object* from *draws a
chart about its object*. Done over Big Ideas 25-32 that took one pass and produced a
real list.

**A visual has to stand on its own.** A reader who skims the lesson and looks only
at the canvas should still get the point -- that is the standard, and it is what
`check-visual.py` is for. It already asked five questions (a plain-language
takeaway, a named quantity, a complete meter, dialled units, word labels on the
artwork) and answered them for 184 labs; it now also checks the three things that
were silently failing anyway:

| | Budget | Why |
|---|---|---|
| footer `note` | **220 chars** | four 11px lines at the 400px panel; past it, an ellipsis |
| meter `caption` | **33 chars** | 14px bold on a 330px panel |
| strings on the stage | **10** | the corpus median is 5; 14 is a wall of text |

Its `est_len` measures the **longest rendering path**, collapsing each
`(cond ? A : B)` to the longer branch -- counting both overstated every note with a
verdict in it and would have had me trim good ones.

**The footer `note` holds about 150 characters at 12px, and the rest was being thrown
away.** `fitText` shrinks to a 10px floor and then splits into exactly **two**
lines, so everything past roughly 120 characters was drawn off the sides of the
canvas and clipped -- silently, mid-word. **110 of 123 notes exceeded that**
(median 193 characters, and two over 690). `wrapNote` now wraps to three lines
and ends in an ellipsis if it still will not fit, so a long note is visibly cut
rather than invisibly lost; it fits in the 46px between the meter's end labels
and the bottom of the canvas, with 12px of clearance. **Three lines is about 150
characters at the common 400px panel width** -- the note is a caption, not a
paragraph. Explanation belongs in the lesson, which has room for it.

**A length cannot show a small percentage -- count instead.** L3B21's point is
that a **1%** fall in ATP is a **10%** rise in ADP. Drawn as two bars on one
shared scale -- which is honest -- that 1% is 1.3px on a 150px bar: a hairline,
so the drawing could not show the one thing the lesson is about, and captions,
travelling dots and a hatched block were piled on to compensate. Nine strings on
screen and the mechanism still had to be taken on trust. **Counting fixed it
exactly.** One dot is 0.05 mM, so ATP is 100 dots, a 1% fall is precisely one
dot, and the learner reads *lost 1 of 100, gained 1 of 10* off the screen. No
scale, no metaphor, and the arithmetic is exact rather than approximated. Where
the interesting quantity is a small share of a big pool, make the dial values
divide the pool into whole countable units and let the learner count.

**A metaphor on the canvas is a technical term with no definition.** *Slice* in
L3B21 and *ceiling* in L2B18 were both invented by the lab, and both were read
off the screen by a learner who had been given no way to know what they meant.
The word-presence check passes them, because the lesson echoes them once. If a
word on the canvas is not the plain name of the thing, it is jargon -- say
*share*, or name the quantity.

**A gauge whose two ends name two different nouns cannot be read at all.** L2C33's bar
ran `Sink: losing` against `Source: gaining`, and a reader asked the only question
available: *which one is the sink?* Both ends were true and neither said what the bar was
measuring, because **sink** and **source** are two nouns rather than two ends of one
quantity. The rule already in this file -- both ends say the same kind of thing -- is not
only about sentence shape: it means they must be **the same quantity, differing in one
word**. The repair names the quantity in the caption and lets the ends be the two
directions it can go: `Which Way the Carbon Goes`, `to the plants` against `to the air`.
The words *sink* and *source* keep their job in the line underneath, where each can say
what it means -- `a carbon sink: the air loses` -- and that is where a verdict belongs.

**And the same reader's second complaint was a word the canvas said six times without
ever defining: *job*.** L2B33's lab was *the job*, *Species Doing the Job*, *Chance the
Job Still Gets Done* -- an abstraction standing where the lesson had a concrete example
all along. The lesson's job is **pollination**, so the canvas says that, the twelve dots
are drawn as **bees**, and the note names a **honeybee**, a **bumblebee** and a
**hoverfly**. **A lab that generalises further than its lesson does has lost something
for nothing**: the formula is still general, and only the picture had to be specific.

Cutting that lab's abstraction also cleared two standing findings for free. L2C33 was at
**13 strings on the stage**, three of which said what the picture already said -- the
arrows point out of the air and into it, and the gauge now reads *to the plants* against
*to the air* in the same words. Dropping them took it to 10 and removed the wall-of-text
finding, and shortening two footers took the readability backlog from 340 to 337.
**A string that duplicates the geometry is the cheapest one to cut**, and it is usually
the one a reader was tripping over.

**A gauge end is a scale marking, not a teaching slot -- and the rule below needs that
qualification or it produces the opposite of clarity.** A reader looked at L3P37's bar
reading `54%: half lost` against `90%: the machines` and asked the only question
available: *what is the % and what is the connection with the word?* Both glosses are
true and neither can be decoded without having read the lesson -- 54% returned is 46%
lost, which is "about half" only after a subtraction, and "the machines" is three words
standing in for a paragraph about two conversions at 95%. They then said something
sharper: **"you have a tendency to write more than needed which adds to confusion, not
clarity. I see a pattern."**

They were right, and it was measurable. Of the twelve gauges in Big Ideas 36 and 37,
**seven had the shape `<number>: <gloss>` and five had `<number><unit> <noun>`** -- and
the five were exactly the ones no reader had ever queried. The working shape is the
plain one:

| | |
|---|---|
| works | `0 colonies` / `60 colonies`, `0 mg/L added` / `6.5 mg/L added`, `0% alive` / `100% alive` |
| does not | `54%: half lost`, `10%: nothing is`, `1.2 Wh: under an AA`, `bacteria only` |

All seven were rewritten to number, unit, noun -- `54% back` / `90% back`, `0% lithium` /
`10% lithium`, `1 of 4 germs` / `3 of 4 germs` -- and every pair came in at 16 to 31
characters against the 33 budget, so the plain version is **shorter** as well as clearer.

**And the same reader immediately found the next layer of it: the caption had already
said the word.** `54% back` sits under a caption reading **Electricity Returned** -- so
*back* is the quantity named twice, in a slot 33 characters wide. *"54% is enough. 90% is
enough."* Checking the other eleven, **every single one repeated its caption at both
ends**: `0 colonies` under *Colonies on the Filter*, `0% alive` under *How Much of the
Clump Is Alive*, `50 m³ made` under *Water Made in One Run*. All twelve are now the value
and its unit alone, and the pairs fell from 16-31 characters to **3-17**.

**The rule is that the caption and the ends must name the quantity ONCE, between them.**
`check-visual`'s end-label check was demanding a word at the ends regardless of the
caption, which is what put the duplication there -- it now accepts a bare value when the
caption names the thing, and reports only when **neither** does. Both directions are
pinned in `--selftest`, and the corpus returns to its standing count with nothing else
quieted. **A checker that enforces half a rule will enforce it in the wrong half.**

**So the verdict belongs at the ends only where the direction is genuinely not obvious.**
An echo is such a case: L3B22's `faint: you see deeper` against `total: no scan` earns
its words because a reader cannot guess that faint is the good end. A percentage returned,
a share alive, a count of colonies -- these carry their own direction, and a gloss on them
is noise wearing a teacher's hat. **Where the reader can tell which end is better by
looking at the number, say only what the number is.**

**A gauge must say what is good, not just how big.** "Reflects 99.90%" tells a
visual-only learner nothing about whether that is success or failure -- and in
L3B22 it is failure, because nothing gets past and there is no scan, while the
0.0037% that looks like nothing is what makes imaging work at all. The meter's
`low` and `high` are the place for this, because they cost no extra strings:

| | `low` | `high` |
|---|---|---|
| L3B22, echo | `faint: you see deeper` | `total: no scan` |
| L2C22, resolving power | `too blunt to trust` | `sharp enough to trust` |
| L2B22, depth | `at the skin` | `25 cm deep` |

**Only two of those carry a verdict, and that is deliberate.** Echo strength and
resolving power have a direction that matters; a depth, a tide height and a
wavelength do not. **Never invent a good end for a neutral quantity** -- say what
the extremes *are* instead. `check-visual.py` checks the mechanical half of this:
a gauge whose `low` and `high` are both bare numbers says neither, and it reported
**74 of 143** when first written. All 74 are now worded.

Two things that made the backlog tractable. **Validate the wording against the
lesson before writing it**, because every word on the canvas must appear in the
lesson -- a small helper that lists the missing words turned 74 edits into three
batches with five retries instead of 74 word-check failures. And some lessons have
only a 300-word vocabulary, so *all*, *most* and *help* are genuinely absent from
L2P5: pull the lesson's own word list and choose from it rather than guessing.
Keep each pair under about 340px, since `low` and `high` share one 13px line.

**An arbitrary unit is a division with nothing to divide.** A reader asked how L3B6's
canvas got *4 units of gas squeezed into a sac of 4*, and could not find the calculation
on the lesson side either. Both halves were real defects and they had one cause. The dial
counted nameless *units*, so the sac and the gas shared a scale with no quantity behind
it -- `gas / pressure` was arithmetically fine and physically unreadable, because nothing
said what one unit was. And the lesson had dropped Boyle's law (correctly: the parked
version was `p1 V1 = p2 V2` and scored zero biology) **without putting anything in its
place**, so the rule the picture ran was written down nowhere.

**The fix was not to re-add the formula but to inherit the level below's number.** L2B6
already works it out: a **1,000 g** fish whose body is 1.07 g/cm³ hovers in seawater on
**41 cm³** of gas. That is the same fish, and Level 3's whole job is to remove the
assumption that 41 cm³ *stays* 41 cm³. So the sac is in cm³ and the gas in **cm³ measured
at the surface** -- a quantity of gas has no volume until you say what presses on it --
and the footers can then print the division itself, long form, with every number named:

```
footer 1   gas 861 cm³, squeezed 21x
footer 2   sac = 861 / 21 = 41
```

**A level that inherits a figure rather than inventing one makes the handover visible.**
41 cm³ at the surface, 82 at 10 m, 410 at 90 m, **861 at 200 m** -- same fish, same sac,
twenty-one times the gas, which is also what the gas gland is working against.

Three things came out of the same edit. **A species table is the cheapest biology there
is**: five rows -- carp, herring, perch, cod, shark -- with each one's depth range and the
gas column that range costs, and the designs sort themselves, because a gulper has to live
within one breath of the surface while the shark's column is **empty** and it alone has no
depth limit. **A question whose answer is printed in another question's stem is not a
question**: Q8 asked *why does a swim bladder break L3P6's result that the buoyant force
does not change with depth*, which hands Q9 its answer. And **10 of 12 correct answers sat
at index 0**, so always picking the first option scored 83% -- the same defect as Big Idea
28's, now spread 3/3/3/3 with every answer verified in place.

**Widening a word list can break a pass that was never real.** `check-plainness.py` had
been quiet about *open-ocean* only because a DEFINING verb happened to fall inside the 140
characters after it; inserting a bullet *after* that sentence pushed the verb out of range
and the word reported. The word is everyday, so `ocean` went into `ORDINARY_STEMS` -- which
is what `compound_ordinary()` reads, since its `len <= 4` shortcut stops at four letters --
and the corpus backlog fell from **453 to 423** undefined words in **154** lessons, every
one a true positive. Both directions are in `--selftest`: *open-ocean* must go quiet and
*enteric-coated* must not.

**And give it its unit, which is usually the same job.** A reader read L3B6's footer --
`sac = 100 / 6.5 = 15.4` -- and asked what 15.4 was 15.4 **of**. Nothing on the canvas
said. **A number with no unit is not a smaller defect than a number with no name**, because
for most of what these labs draw the unit *is* the name. The repair was both halves at
once: `sac size = 41 cm³`, naming the quantity on the left and carrying its unit on the
right.

`check-visual.py` now checks it, narrowly so that it reports results rather than formulas:
the string must print a **value** (so `Q = m x c x dT` and `echo = (difference / sum)²` name
themselves and are exempt); only the tail after the **last** `=` is judged; and a unit, a
superscript, `%`, `x`/`times`/`per`, or any naming word of three letters satisfies it, so
**2,500 presses** and **8.6x** both pass -- a count's noun is its unit. It found **12
candidates in 11 labs**, of which five were real:

| | was | now |
|---|---|---|
| L2P26 | `8 hPa over 200 km = 4.0` | `8 hPa / 200 km` then `= 4.0 hPa per 100 km` |
| L3P24 | `cut = 7 + 5 = 12` | `cut = 7 + 5 = 12 L/min` |
| L2C25 | `chain length = 100,000` | `chain length = 100,000 ozone` |
| L2B27 | `69.5 cm / 8.1 cm = 8.6` | `... = 8.6x` -- a ratio's unit is *times* |
| L3C24 | `6200/(8.314 x 318) = 3.86` | `6200 J/mol / (R x 318 K)` |

**L3C24 was two defects wearing one coat**: the 6200 had no unit *and* 8.314 was an
unnamed constant, which is the L2C22 lesson again. Its exponent is legitimately
dimensionless -- the lesson says outright that you cannot raise e to a power with units --
so naming R and uniting the 6200 fixed it without inventing a unit for the answer.

**The other seven are dimensionless by definition and already named, so a unit would be a
lie.** They are allowlisted *with a reason each*: resolving power is nm/nm and the
cancelling is the point, friction/upkeep is a ratio of two costs, `g` is genes per gene,
`b` is an exponent, `n` numbers the rungs, a slope is one quantity over itself. **A dead
allowlist entry silently disarms the check**, so the selftest asserts every entry still
flags without it -- which caught L3C24's becoming dead the moment its footer was fixed.

Two traps cost a rewrite each, and both are about *not* reporting a lab that is fine.
`str.isalnum()` is **true for the superscript digits**, so Python's `\b` broke `\bmm\b`
inside `mm⁴` and every mm⁴/cm³ result read as unitless. And the tail is often a
parenthesised ternary -- `(done ? ', all 20 cut' : ' of 20')` -- whose words a placeholder
collapse throws away, so every branch's literals are now read.

**`bad` was already the selftest's failure counter.** Naming a new fixture after it did not
fail a check -- it replaced the counter with a string, so `bad += 1` threw and the whole
run reported a single meaningless failure. Same class as naming a local after a `LabScene`
field, in a new place: **a selftest that cannot count is worse than no selftest**, because
it looks like it ran.

**Name what a derived number IS, not just its value.** The notch lab now parked in
`docs/level4/` printed `K = 1 + 2 x 1.0 = 3.0` with nothing saying what K was, and drew a notch without
marking which direction was *across* the pull and which was *along* it -- so the
division had two unexplained inputs and an unexplained output. The caption now
carries the definition (`K = how many times the notch beats the average`), both
lengths are **measured on the notch with ticks** and named with their own arrow
glyph (`↕ a 3.0 across, ↔ b 1.0 along`), and the footers run the chain:
`K = 1 + 2 x 3.0/1.0 = 7.0` then `7.0 x 100 N/mm² = 700 N/mm²`.

**A ratio dial should have a real denominator.** The dial used to read "3.0 across
for 1 along", which is a bare ratio with nothing to point at. Holding **b at 1.0 mm**
makes the dial's reading *be* a in millimetres, so a/b in the footer divides two
numbers the drawing labels. **Where a control sets a ratio, fix the other side at a
real value and let the dial read a real quantity.**

**Simulate how far labels are from EACH OTHER, not just whether each is in the
stage.** A reader sent a screenshot of L2B23 with two captions printed on top of
one another, and every one of them was inside `artBottom` -- the bounds check that
has caught so much else is blind to this. The cause is placing one label from the
**artwork** (it moves as the drawing grows) and the next from the **band** (it does
not), so they converge: 150 of 588 combinations put them within 11px, two of them
2px apart. **Give labels below the artwork fixed, separated slots** rather than
following the thing they describe.

A scan for the pattern across the corpus flagged 31 labs by structure and only
**4 genuinely collided** -- the structure is common and harmless unless the second
label's unclamped value can rise **above** the first. L2B23, L3B23, L2C23 and
L2B22 are fixed; the rest were checked and are clear. When a heuristic flags
dozens, simulate each one before touching any of them.

**Two labels will not share a 240px line.** `safeRight` is 240 at the common 400px
desktop panel *and* on a phone, so a pair of side-by-side labels at 11px overlapped
by 29px. Merging them into one centred string -- 198px of the 216px available -- fixed
it. Check a label pair against `safeRight - 24` before splitting it in two.

**So 216px is the design width, and that is about thirty characters at 12px.** The
240px case is not an edge case -- it is the common one, and `outlineText` shrinks
only to **8px**, which is unreadable. So an over-long string does not fail loudly,
it quietly becomes illegible: Big Idea 24's first draft had five strings needing up
to 310px of 216, and the simulation reported 1092 failures where reading the file
had shown nothing. **Budget 30 characters at 12px and 26 at 13px**, simulate the
shrink rather than the nominal size, and treat anything that renders below 11px as a
failure. Shortening is usually free -- `street A 25 + street B 20 = 45 L/min` became
`streets 25 + 20 = 45 L/min`, which is also the lesson's own phrase for them.

**Derive the number of label rows from the height available; never assume it.** A
phone-height canvas leaves a 128px stage, and at 340px tall only 88px, which cannot
hold a drawing and three label rows however carefully they are placed. Computing
`fit = floor((usable - 24) / 15)` and dropping rows **from the bottom up** -- least
useful first, since a verdict row is already carried by colour and by the meter
note -- turned four separate overlap failures into zero across six labs. The
specific bug to watch for is a **floor on the drawing's height**: `Math.max(20,
usable - rows)` silently exceeds the space it is being fitted into, and
`Math.max(24, usable)` is worse. Floor the drawing low and cap it by what is left.
The same mistake appeared three times in one sitting, in three different labs.

**Simulate every dial position, not just the extremes -- a lesson about a threshold
will have a dial setting exactly on it, and that is the setting most likely to be
broken.** This has now bitten twice running. L3P25's lab misreported the one value
its whole lesson is built on, r = 3.00. L3C26's lab would have **crashed** at a rate
of exactly 5.5: `stable` was written `rate < SAT` and `outright` is `rate > DRY`, so
5.5 fell between both branches and the footer called `toFixed` on a null. Neither
appears at a dial extreme, and both appear the moment the sweep steps through the
whole range. **Where a value splits the dial into bands, test the boundary itself**,
and prefer `<=` on the side where the degenerate case belongs.

**Check the model at the exact value the lesson emphasises.** L3P25's lab works out
whether a population settles, 2-cycles, 4-cycles or goes chaotic by iterating the map
and looking for a repeat. It was right everywhere except **r = 3.00**, where it
reported *no pattern at all* -- and r = 3 is the threshold the whole lesson is built
on, the one dial position a learner is told to stop at. The cause is ordinary: at the
threshold the slope is exactly -1, so the approach is far too slow to detect in any
number of iterations a canvas can afford. **A numerical method is weakest exactly
where the mathematics is marginal, which is exactly where a lesson plants its flag.**
It is named there now rather than computed. Sweep every value the dial can actually
reach and check the ones the prose singles out.

**A dimension floored to a minimum will exceed the space it is being fitted into.**
`Math.max(20, usable - rows)`, `Math.max(24, usable)` and `Math.max(26, usable)` have
now overrun a phone-height stage in **six** labs across **three** Big Ideas -- the
last one after this rule was already written down here, which is worth admitting.
Every time it is the same mechanism: the floor wins when the space is smaller than
the floor. The habit that actually prevents it is to write the floor **below any
stage height that renders**, around 12, and never to reach for a number that looks
like a comfortable minimum. Floor low and **cap by what
is left**. The subtler version is two dimensions defined through each other -- L3B25
capped a dot's radius by the inset and derived the inset from the radius, so a small
inset let the dots overflow the band and a large one let two rows touch. **Settle one
of them from the band alone, then derive the other from it.**

**Encode the arithmetic in the geometry and the picture needs no caption to be
believed.** Three of Big Idea 24's labs make their rule true by construction rather
than asserting it: pipe **width** is capacity, so the eye compares the trunk against
the two streets *stacked*; the burner's two outgoing streams are drawn at one scale
from one total, so they **sum to the inlet by construction** -- which is the whole
contrast with the pipes, and the simulation asserts it in all 896 settings; and the
two cost curves are plotted so that *friction is half the upkeep* is visibly one
curve at half the height of the other. A learner who only looks has still been told.

**Verify a theorem before teaching it.** L3P24 claims the smallest cut equals the
most that can flow. That was checked against an actual max-flow computation over all
**2116 dial settings** before a word of the lesson was written -- and the same sweep
confirmed that all four cuts are the binding one somewhere on the grid, which is
what makes the lab worth moving. Picking the network so that every case is reachable
is a design decision, and it needs a search rather than a guess.

**A formula on the canvas must only use numbers the picture has already shown.**
L3C22 drew a ladder of rungs labelled `n=1` to `n=8` -- numbers, with no energies --
and then printed `13.6 x (1/2² - 1/6²) = 3.022 eV, so 1240/3.022 = 410.3 nm`. Two
constants appeared from nowhere and the difference being taken was invisible,
because the picture never showed either rung's energy. A learner working from the
visual alone had no way in.

The repair was not more words but **putting the subtracted numbers beside the rungs
they belong to**, and then writing the arithmetic as what it actually is:

```
caption        rung n: 13.6 / n2 eV below free
beside rung 6  0.378 eV          beside rung 2  3.400 eV
footer 1       gap = 3.400 - 0.378 = 3.022 eV
footer 2       1240 eV nm / 3.022 eV = 410.3 nm
```

Every number in footer 1 is written beside its own rung; footer 2 divides eV nm by
eV, which **cancels to nm**; and 13.6 is named by the caption and anchored by the
n=1 rung, which reads 13.600 eV. **Prefer the long form that can be followed over
the compact form that cannot** -- a Rydberg-style expression is elegant and it hides
exactly the step the picture was meant to supply.

Removing a label can be the fix: the old gap label beside the arrow duplicated
footer 1's answer, and dropping it brought the stage back under the ten-string
budget, which `check-visual.py` had started flagging.

**A formula line on the canvas must be dimensionally correct, and the naming
exemption is exactly where that goes wrong.** Formula lines are exempt from the
rule below because their symbols name themselves -- which is how L2B22 came to
print `depth = 0.77 mm x 245 us = 189 mm`. The answer was right and the arithmetic
shown was nonsense: millimetres times microseconds cannot be millimetres. The 0.77
was a **rate**, mm per us, with the factor of 2 already folded into it, so printing
it as a plain multiplier was wrong twice over -- the units did not work, and it
**hid the halving the lesson is about**. It now prints two honest steps whose units
cancel:

```
1.54 mm per us x 245 us = 377 mm there and back
half of 377 mm = 189 mm, so 18.9 cm down
```

**A constant with a factor folded into it is a shortcut, not a quantity to put on
screen.** Keep the shortcut in the lesson, where it can be explained, and show the
working on the canvas. `check-visual.py` now checks this: a printed
`A unitX x B unitY = C unitX` with unitY different is flagged unless the first term
is a rate, it is regression-tested against this exact line, and it reports 0 across
the corpus.

**A catchy title is not an orientation, and the FIRST place it has to stop being catchy
is the title itself.** The entry below fixed L3P28 by rewriting its `note`, and left the
headline reading *The Beat That Cannot Fill* -- so a later reader looked at L3C31 and said
the same thing again: *nothing in the visual or at first glance tells me this rung and
ladder are in a sewer pipe. Why this mystery? This seems to be your style in all lessons.*
They were right that it is a style, and the audit found it everywhere.

**So the rule is now: the title names the thing you are looking at.** Not the insight, not
the paradox -- the object. *Falling Down the Ladder* became **A Sewer Runs Out of Oxygen**,
*The Beat That Cannot Fill* became **A Heart Filling Between Beats**, *The Fourth Power*
became **A Hollow Bone's Stiffness**, and *Why 6/L Was Not the Whole Story* became **The
Size Limit on a Cell**. Sixty-eight titles were rewritten. A reader who sees only the
headline should be able to say what the subject is, and the insight still has the whole
lesson to arrive in.

**It is also measurable, which is how it stopped being a matter of taste.** `fitText` draws
the title starting at 22px and floors at 10, across 216px at the 240px panel -- so
**32 characters is the point at which a headline drops below the 11px readability floor**,
and **28 titles were already under it**, one of them at 50 characters. Shortening and
naming the subject turn out to be the same edit nine times out of ten.

**And the audit turned up a second fault nobody had looked for: 101 labs had
`completeSubtitle` set to their own lab title.** It is supposed to carry the **Big Idea's**
title -- the question shared by all three of its lessons -- which is exactly why
`check-lessons` does not word-check it. So the completion screen was repeating the lab
heading instead of telling the learner which of the fifty questions they had just
finished, in every lab of Big Ideas 1 to 17. The registry already holds the right string
in `bigIdeaTitle`, so the repair was mechanical and verifiable.

`check-visual.py` now has `heading_scan`, which reports both: a title over 32 characters,
and a `completeSubtitle` that is not its Big Idea's title (saying so explicitly when it is
the lab title instead). It reports **0 across 190 labs**, and its `--selftest` pins a short
correct heading as quiet, an over-long one as reported, and an echoed subtitle as reported
-- because a scan that reads real files and finds nothing proves nothing until it has been
shown to fail.

**A catchy title is not an orientation, and the canvas has to supply one.** A reader
looking at L3P28 asked the question the whole lab had assumed away: *The Beat That Cannot
Fill -- filling with WHAT?* Nothing on that canvas said **heart** or **blood**. The
labels read `squeeze 0.20 s`, `98 of 110 mL a beat`, `too fast to fill` -- every one of
them intelligible only to somebody who had already read the lesson on the right. **A
visual learner was being handed a riddle.**

So a canvas has to answer four questions on its own, and the slots already exist:

| | the question | where it goes |
|---|---|---|
| 1 | **what am I looking at?** | the `note`'s first sentence, and the `readout` |
| 2 | **what do the parts mean?** | labels that name real things, not abstractions |
| 3 | **why does it move?** | the rest of the `note` |
| 4 | **is this good or bad?** | the meter's `low` and `high` |

**The note is the only slot with room for a sentence**, because `wrapNote` lays it out
across the **whole canvas width** in three lines -- about 200 characters at the narrow
panel, far more at a desktop. So **the note's first sentence must be a standing statement
of what the picture is, before any dialled value.** L3P28's now opens *One second of a
beating heart: each beat is a fixed squeeze, then whatever time is left to fill with
blood*, and the rest of the canvas was renamed to match: `blood out`, `blood in`,
`a heart at 100 beats a minute`, `too fast: beats half empty`.

`check-visual.py` counts the notes that open on a reading instead, and the first honest
run found **161 of 165**. It prints as a standing count that should only ever go down.
**It is a floor, not a guarantee** -- a value-free sentence can still say nothing, which
is why `ORIENT_MIN` rejects a 14-character stub. Its scanner had to splice **literal +
literal** joins first, or every note wrapped over two source lines reads as though it
opened on a value: L3B28 reported while plainly orienting the reader.

**An over-long string is now measured rather than merely budgeted.** CLAUDE.md has said
to budget 30 characters at 12px since Big Idea 24, and nothing checked it until L3B22
turned up with five of its seven strings rendering at 8-10px. `check-visual.py` computes
the size each string will really render at and prints a **standing count**, because the
first honest run found **340 strings in 149 labs** -- far too many to report per lab
without drowning the 16 real findings. The number should only ever go down.

**Its estimator had to be fixed before the count could be trusted.** `est_len` collapsed
the pattern `' + expr + '`, so an interpolation with no literal *after* it --
`'best at ' + Math.round(r)` -- kept its **source text** and counted as twenty characters
instead of five. That over-reported by **35 strings** and would have had me shorten lines
that were already fine. It now splits on top-level `+` and measures each operand as its
literal or as five. Fixing it also exposed a genuine 224-character note in L3P16 that the
under-count had been hiding, which is the useful direction for a checker error to go.

**And the halving had to be drawn, not asserted.** The old picture said "the probe
sends and listens, so halve the journey" in a caption and showed one arrow. The new
one draws **two arrows of equal length** side by side, down and back, so the factor
of 2 is visible before any text is read -- the same lesson as L3B21, where the
encoding had to carry the point instead of the captions compensating for it.

**A canvas string must resolve on its own, and the test is a pronoun.** Five findings
in three labs, all from the same reader and all after those labs had already been
revised: *best at 171, zero at 300* (no quantity, no unit), *cutting here RAISES the
ozone* (cutting **what**), *the arrow points the way **it** moves* (the city), *the cell
closes around **it**" (the grain), and a graph whose axes were named only in a sentence
below it. Every one was true, fitted its budget, and passed every checker. **The test
they all fail is: can a reader who sees only this line name every thing it refers to?**

Three habits produce them, and the third is the one to watch:

| | |
|---|---|
| a **pronoun** whose noun is in another row | *it*, *them*, *here* -- say the noun in both branches of the ternary |
| a quantity named **somewhere else** on the stage | a landmark, a verdict or an axis read off a dial's label instead of the drawing |
| a **budget trim** that removes a noun | L3C32's bare *it* existed only to get the note two characters under 220 |

**A sentence under a chart is not a labelled axis.** L3C32 had a row reading *across
nitrogen oxides, up ozone* and a reader still said they had no idea what the graph
showed -- correctly, because that is not where anyone looks, and the chart had no
upright axis at all to hang a name on. Draw both axes and label them: the across-name
under the baseline, the up-name turned through -90 degrees in the left margin, which
nothing else uses. Five labs already use `ctx.rotate`, so it is an established move.

**And a cycle animated through one object is invisible.** L3B32 played engulf, fail,
die, release through a single macrophage over sixteen seconds, so a still frame -- which
is what a glance is -- showed one cell and one dot. Drawing all four stations at once,
left to right with a return arrow, put the whole loop in the frame, and made the lesson's
central fact true by construction: **the same grain is drawn at the same size at every
station**, including inside the cell that is bursting. Where a lesson's finding is a
sequence, lay the sequence out; where it is a repetition, draw the thing being repeated
identically each time, and let the eye do the comparing.

**Trimming to a budget is where clarity goes, and the note is the slot it happens in.**
`wrapNote`'s 220 characters and `ORIENT_MIN`'s 25-character opening clause both bit
within three commits: the first took *the city* out of a sentence and left *it*, the
second opened *The whole loop at once:* which ends at its colon three characters short.
**Rewrite the sentence rather than deleting a noun from it** -- the replacements came in
at 191 and 208 with every noun kept.

**Two names for one thing is a defect even when both names are in the lesson.** A reader
asked of L3B32 whether *particle size* meant a dust particle, because the heading said
**dust grain** and the dial said **Particle**. Every other lab in Big Idea 32 says
*particle*, all six of its lessons say *particle* -- fifty times in L3B32 alone -- and
above 15 micrometres the thing on screen is a **fibre** rather than a grain, so *grain*
was wrong at half the dial positions as well as inconsistent. A scan for synonym pairs
printed by one lab (particle/grain/speck, film/skin/layer, pipe/tube/duct, sac/alveolus)
reports **3 of 92**, of which one is real: **L3B31's footer said *skin* where its own band
label said *film, oxygen in***. The other two name two different things with one word and
are right. Strip comments before believing such a scan -- the entry *explaining* the fix
quotes the word it removed.

**An unexplained shape is read as a broken diagram.** The same reader asked why *the loop
under the picture doesn't close*. It was not a loop: it was the alveolus, drawn as a ring
with its mouth open and no label, sitting under a row of four stations. Nothing said what
it was, so the only available reading was that the cycle above had failed to join up --
**the locator pattern fails the moment the object is both unnamed and the same shape as
something else on the stage.** The repair was to stop making it a footnote and make it the
**container**: the four stations now sit inside one air sac whose stroke IS the collagen,
thickening from a hairline to 18px as the patching mounts. That answered the reader's
other question -- *what is the collagen bar at the bottom?* -- without a word, because the
bar and the wall now move together. **Where a drawing and a meter carry the same quantity,
draw them as the same thing.**

**And the `explore` node had to be rewritten with the drawing.** It still said *runs the
cycle* and *watch the loop turn* from the animated version two commits earlier, and sent
the learner to *the clearance indicator*, which is a line of text. Nothing checks it: the
words are all in the lesson and the canvas prints none of them. This is the rings-against-
rows defect for the third Big Idea running, and it is now cheapest to treat the `explore`
node as **part of the lab** -- rewrite it in the same commit as the scene, every time.

**Every number the canvas prints must be named by a word beside it.** A unit is
not a name: `0.9` and `3.0` on two atoms were electronegativities with nothing
on screen saying so, and `104.5°` was a bond angle. Either name the quantity in
the same string (`bond angle 104.5°`, `torque 12.5 N m`) or in a caption that
clearly governs it. Formula lines (`Q = 300 g x c x 20 °C`) already name
themselves through their symbols.

**A lesson's accent is set in two places and nothing checks they agree with its
discipline.** L2P27 was written with `accent="rose"` in the lab and
`accentColor: 'rose'` in the `index.ts` registry row -- a physics lesson in biology's
colour, in both places, which compiles cleanly because rose is a legal member of the
union. The discipline is right there in the same registry row (`discipline: 'physics'`),
so the pair is checkable, and `check-visual.py` now checks it -- across all 313
registry rows and all 163 wired labs, reporting 0. Its `--selftest` pins the real
failure and the corrected row, and asserts the row shape still parses, because a
registry format change that silently stopped matching would disarm the scan rather
than fail it.

**The label counter was blind to two ordinary ways of writing a label.**
`drawn_labels` took the first argument of `outlineText` with `[^,]+`, which stops at
the **comma inside `toFixed(1)`**, and it only looked at an argument that *began* with
a quote -- so a label behind a ternary was invisible too. Both are completely normal,
so the check reported labs whose artwork is fully labelled: L3B26's new lab drew three
labels and was counted as one. It now scans the real argument with a paren- and
string-aware `first_arg`, and counts any string literal inside the expression, ternary
branches included, as the one label it draws. The corpus went from 17 findings to 16 --
the one false positive and nothing else. **A false positive is as damaging as a miss**,
so the fix belongs in the checker rather than in a contorted label.

The scanner itself had the classic bug on the first attempt: it skipped to the closing
quote and never consumed it, so the next pass reopened on that quote and ran to the end
of the file. Its `--selftest` now pins a `toFixed` label, a ternary label, a bare
variable, a wordless number, and a comma inside a string.

**A checker whose output you truncate is not read.** L2C30 shipped with rose `#fb7185`
text -- brightness **0.614**, inside the haloed band -- and a reader sent a screenshot of
the hollow glyphs. `check-visual.py` **had already caught it**: the per-lab list named the
colour, the brightness and the string. The final run before committing was piped through
`tail -5`, which showed the two standing backlogs and cut off the line above them. The
count went **16 to 17** and nobody looked.

So the rule that mattered was not about colour at all. CLAUDE.md already says a checker
that is not in the list is not run; the corollary is that **a checker read through `tail`
is not run either**, because its verdict sits in the middle of the output with the
standing counts printed after it. `check-visual.py` now repeats the verdict as its **last**
line -- `RESULT: clean` or `RESULT: FAIL -- n problem(s) to fix` -- so a truncated read
still shows it. Prefer `| tail -3` over `| tail -1` when reading any of the others, and
never pipe a checker through `head`.

The colour fix is the one CLAUDE.md already prescribes: **the pale shade stays for the
drawing and the words get a dark shade of the same hue.** `ACID = '#fb7185'` still fills
the acidic stretch of gut, where pale is right, and `ACID_INK = '#9f1239'` (brightness
**0.253**) paints the words.

**A mid-tone is unreadable as text, and the halo that was meant to help is what
destroys it.** A reader sent a screenshot of L3B11 in which two lines were hollow
outlines rather than letters, and the font was not the problem -- the same monospace
renders perfectly in the lines above and below them. `outlineText` paints a **near-black
halo** behind any colour brighter than **0.6**, so that a pale fill shows up on a light
background, and that halo is **2-4px** wide. White survives it, because a white fill is
maximally contrasting against a dark outline, which is exactly what the feature is for.
A **mid-tone does not**: slate `#94a3b8` sits at brightness **0.631**, just over the
threshold, so it is given the dark halo and then has no contrast left to show through
it. At 11-13px the halo meets in the middle of every stem and the glyphs go hollow.

It was the text colour in **five** labs -- L3B11, L3B16, L3B26, L3C14 and L2C16 -- plus
an amber `MAGNET` in P35 and a rose ellipsis in L2B25. The fix keeps the colour
association and makes it legible: use a **darker shade of the same hue** for the words
and leave the pale one for the drawing. `#475569` is the muted ink the five now share.

`check-visual.py` flags any text colour in the band **0.6 to 0.78** -- bright enough to
be haloed, too dark to survive it. It parses the colour argument properly (it is usually
a ternary over named constants, so literals and resolvable const names are both
collected) and its `--selftest` guards both directions: slate is caught, while white,
near-black ink, the pale yellow C50 prints on a dark space background, and the
replacement are all quiet. **A band wide enough to pass white-on-dark must still catch
the mid-tone**, or it has disarmed itself. It reports 0 across the corpus.

**A constant string that reads as a verdict will eventually be false.** A reader
dialling L3B22 said the words never changed and the canvas insisted there was no echo.
Its second footer was hardcoded -- *equal on both sides and there is no echo at all* --
printed whatever the dials said, so at the opening setting of soft tissue against liver
it flatly contradicted the line above it reading **0.0037%**. There is an echo in **56
of the 64** dial combinations; only the 8 where both sides pick the same tissue have
none. **A line that states the current state must be computed from the dials**, and the
giveaway is a sentence in the present tense with no ternary in it. The permanent lines
are the ones that are true at every setting -- *echo = (difference / sum)²* is fine.

**And the same lab was a wall of illegible type, which no checker could see.** CLAUDE.md
has said to budget 30 characters at 12px since Big Idea 24, but nothing measured it.
`outlineText` and `fitText` shrink until a string fits and **stop at 8px**, so an
over-long line does not fail -- it goes quietly unreadable. At the common 240px panel
**five of L3B22's seven strings rendered at 8-10px** and two still overflowed.

`check-visual.py` now computes the size each string will actually render at, using
`est_len` so an interpolation counts as five characters and a ternary takes its longer
branch, and reports the total as a standing count rather than as per-lab problems --
because it found **371 strings in 158 labs**, which would drown the 16 real findings.
**The number should only ever go down.** Its `--selftest` pins the real failure at 8px,
its replacement at 12, and the fact that `fullW` and `half` are deliberately not
resolved, since they depend on each lab's own layout: the count is a floor, not a total.

**Both ends of a gauge must say the same kind of thing.** L3B5 read `none: the sweat
stays` against `dry: the water leaves` -- two subjects, two sentence shapes, and a noun
("water") that could as easily have meant the water already in the air. The reader asked
*where does it leave?* and the gauge could not say. The repair came out of the lesson's own
distinction: sweat leaves **as liquid** or **as vapour**, and only the second takes heat.
So both ends read `sweat as liquid` and `sweat as vapour` -- same subject, same shape, one
word of difference -- and the two verdict lines above became parallel too.

**Then the measurable half, corpus-wide: 30 of 164 gauges had a pair that cannot fit.**
`low` is drawn left-aligned at the bar's left edge and `high` right-aligned at its right,
both bold 13px monospace, across `Math.min(W - 48, 620)` -- **272px on a 320px phone**. So
a pair needing more than that **overlaps**, and the stage-bounds check is blind to it
because the footer band is not the stage. L3P28's pair wanted 400px of 272. **Budget 33
characters for the pair**, both ends together.

Four of the thirty were wrong rather than merely long, and only the measuring found them:
L2B26's bar is temperature across 5-40 °C and **both** ends said the cricket was outside
its usable range; L2B28's top of the bar is the 200 mL hard ceiling, not "a working
muscle"; L3B16 read `level: no poleward`, a sentence with its noun missing; and L3B18 read
`0%` against `100% of the 12 °C spare`. `check-visual.py` now measures the pair and reports
**0 across 226 labs**.

**`Accent` is a closed union: `indigo | emerald | rose`** (physics/chemistry/
biology). Anything else is a type error, not a fallback.

**`readout` receives only `v` and `raw`** — its parameter is
`Pick<LabScene, 'v' | 'raw'>`, so a second slider's `raw2` is not available
there. Put anything that depends on both controls in `drawScene` or the meter
note instead. Destructuring `raw2` in a readout compiles nowhere and reached CI
twice in Big Idea 14.

**Never name a local after a `LabScene` field** (`t`, `v`, `W`, `H`, `raw`).
Legal, but it has produced real bugs and the checker treats it as a fault.

**Colour must agree with the sign.** If a readout can go negative, the colour
that marks it must follow the arithmetic, not a value judgement — and if green
would read as approval where it should not, say so in the lesson.

## Before every commit

```
python3 scripts/check-lessons.py            # every lesson
python3 scripts/check-lessons.py l2p1 l3c2  # named ones
python3 scripts/check-clarity.py            # is every visual term explained?
python3 scripts/check-unused.py             # unused symbols in changed TypeScript
python3 scripts/check-strings.py             # string literals that will not parse
python3 scripts/check-syntax.py              # will it parse: open strings, stray braces
python3 scripts/check-legacy-visuals.py      # the 96 pairs check-lessons cannot see
python3 scripts/check-plainness.py           # hard words a lesson never defines
python3 scripts/check-visual.py              # can the visual be read on its own?
python3 scripts/check-biology.py             # does the biology lesson contain biology?
```

**`check-visual.py` was missing from this list** and had fallen out of the routine,
which is how 110 clipped notes and seven overflowing captions survived. A checker
that is not in the list is not run.

It pairs lessons to labs through `extendedLabs.ts`, so it needs no argument
list. It checks bracket balance, scene params referenced-but-not-destructured
and destructured-but-unused, helpers called-but-not-imported, implicit `any`,
declaration order, the `Accent` union, required dialog nodes, the summary table,
that each `controlLabel` is named in its lesson, and that **every word the canvas
prints appears in the lesson first**.

`check-clarity.py` asks the harder question `check-lessons.py` cannot: not
whether a printed word *appears* in the lesson, but whether it is **defined**,
and whether it is defined **before the learner sees it**. A control label passes
the word-presence test just by being echoed once. Gauge end labels
("Almost none", "Full") are qualitative by design and are exempt; a term counts
as technical only where the lesson itself bolds it.

`completeSubtitle` is deliberately **not** word-checked: it carries the Big Idea's
own title, shared by all three of its lessons, so requiring its words in each one
flagged *ecosystems*, *human* and *life* against a physics lesson. `note`,
`caption`, `low`, `high`, `completeNote`, `completeTitle`, `title` and `display`
are all still checked, and a real defect still fails -- C35's canvas prints
*melted*, *ruined* and *solid* where its lesson uses none of them.

`check-legacy-visuals.py` covers the pairs `check-lessons.py` structurally
cannot. check-lessons finds a lesson's lab through `extendedLabs.ts`, which lists
only the LabCanvas labs; the 96 Level 1 labs that predate LabCanvas are paired in
a chain of ternaries in `LessonShell.tsx`, so for a long time nobody asked
whether their printed words appeared in their lessons. 178 did not. It parses
`check-lessons.py`'s own `STOP` list rather than keeping a second copy, because
two hand-kept lists drift until the checkers disagree about the same word.

`check-plainness.py` asks whether a long or latinate word is ever **defined**.
Word length alone is the wrong test -- *mutation* and *corrosion* are the subject
-- so it matches an everyday-word list through inflections, possessives and
hyphenated compounds, which is why *germ-killing* passes and *enteric-coated*
does not. **Both of these carry a `--selftest`, and it guards both directions**:
a list wide enough to quiet *grandmother* must not also quiet *homeostasis*. Run
it after touching either word list.

**`check-plainness.py` had never read a single Level 2 or Level 3 lesson.** Its file
filter was `^[pcb]\d+-`, which matches `c27-...` and nothing else -- so the checker that
asks *is every hard word defined* had been running against 150 Level 1 files and
skipping the **163** Level 2 and Level 3 ones for as long as those levels have existed.
Passing it `l2p27 l2c27 l2b27` reported `0 lesson(s)`, which is why it was never
noticed: **the trap below is not just about paths, it is about anything that matches no
file.** The filter is now `^(l[23])?[pcb]\d+-` and lives in one constant that `main()`
and `--selftest` share, and the summary line reads `0 of 3 lesson(s) scanned` so an
empty scan can no longer be mistaken for a pass -- an id that matches nothing now
prints what it missed and **exits 1**.

Widening it exposed four gaps in the inflection matcher, all of them words whose plain
form the list already knew: `ably`->`able` (*comfortably*), `ative`->`ation`
(*informative*), the **number words**, which were absent altogether so neither half of
*twenty-four* was known, and a possessive, because `ordinary()` strips `'s` and
`defines()` did not -- so a term the lesson defines reported as undefined the moment it
took an apostrophe. All four are in `--selftest` in both directions, together with the
assertion that `l2c27-...ts` is still matched and that `-ative` and `-ably` do not quiet
*qualitative*.

**The number words went into the wrong list first.** There are two: `ORDINARY`, which
`hard_words()` consults as a whole-word skip list, and `ORDINARY_STEMS`, which
`ordinary()` consults and which `compound_ordinary()` reaches *through* `ordinary()`. A
word added to the first is invisible to inflection and compound matching, so
*twenty-four* kept reporting. New everyday words belong in `ORDINARY_STEMS`.

It now reports **161 lessons and 453 undefined hard words** across all three levels,
against 24 and 36 for Level 1 alone. That backlog is unexamined: a grades 9-12 lesson
may legitimately use a latinate word a grades 3-5 lesson may not, so the Level 2 and
Level 3 findings need reading before they need fixing, and some of them will want the
word list rather than the prose.

**`check-plainness.py` takes lesson ids, not paths.** `check-plainness.py b21 c21`,
never `.../lessons/b21-respiration-cycle.ts` -- a path matches no lesson, the scan
reports `0 lesson(s)`, and an empty scan reads as a pass. That is the same trap the
other scripts have when their no-argument default diffs an already-pushed commit,
and it cost a pass that had checked nothing. Its inflection matching also has no
`able`/`ible` suffix and no `re`/`un` prefix, so *rechargeable* reports even though
*charge* is ordinary. That one was worth rewording rather than exempting -- a
grades 3-5 lesson is better off with *a cell charges it up* -- but a real false
positive belongs in the word list with a `--selftest` line, not in the prose.

**Level 1 was not written for Level 1.** Big Ideas 27-30 were pitched years above
their readers: P30 handed a nine-year-old Fick's Law as `flux = -D x (concentration
difference / distance)`, P28 gave `blood pressure = cardiac output x total
peripheral resistance`, B29 gave the herd-immunity threshold as `1 - 1/R0`, and
P15 carried `Period = 2 pi root(L/g)` -- four formulas in the level whose rule is
*no formulas*. C27 ran on activation energy, denaturation and the Arrhenius
principle; B30 on Brownian motion, van der Waals forces and monoclonal
antibodies. All are rewritten, and the good results were kept by making them
reachable instead: halve a vessel's width and a sixteenth gets through because
2x2x2x2 = 16; the herd-immunity threshold is *how many of R0 people may still be
catchable, and it must be under 1*, which gives 67%, 80% and measles' 93% by
counting. **Check a Level 1 lesson for formulas before trusting its level.**
Roughly 43 Level 1 lessons still carry a hard word they never define.

C29 explained contact time with a steak in a hot pan, against the standing rule
about examples involving eating animals. A corpus scan found no others: b18's
salmon are wildlife in a river, l3c17's *ribs* are the ridges rolled onto a
reinforcing bar, and b7's *sausage-shaped* describes a shape.

It verifies **mechanics, not meaning**. Every genuine content problem found in
review — a boot where a bat belonged, an undefined term, "in" with no
referent — passed every check cleanly.

Also worth running by hand: walk the node graph from `root` and confirm nothing
is unreachable.

## Environment

**There is no Node runtime on this machine.** `node`, `npm` and `npx` are all
absent, so `tsc`, `vitest` and `vite build` cannot run locally. CI is the only
type-check available, and six separate type errors have reached CI this way —
`noUnusedLocals` twice, use-before-declaration, a closed union, tuple widening,
and a narrow level union. Installing Node would remove that entire failure class.

**Rewriting the contents of a single-quoted string is how a build breaks.**
`lens: 'A magnet's pull ...'` closes the string at the apostrophe, leaves the
rest of the line as bare text, and tsc answers with twenty "',' expected" on one
line. No lesson checker parses TypeScript, so all three passed a file that could
not compile. `check-strings.py` looks for exactly this: a property whose
single-quoted value holds an unescaped apostrophe, plus strings left open at a
newline. It knows to ignore JSX text (`You've mastered`) and union types
(`target: 'plant' | 'puppy'`), and both exclusions are regression-tested against
the real failure so they cannot silently disarm it.

**And the apostrophe check had a hole in it the whole time: it could only see one property
per line.** `bad_property_quotes` is anchored `^key: 'value',$`, which fits a lesson file
and fits nothing else -- so when a **registry row** got a new subtitle reading
`subtitle: 'A cell's tiny energy store'`, one line carrying a dozen quoted properties, the
pattern never matched and **CI went red on the exact failure this checker exists to
prevent**. The single fixture that existed was a one-property line and had passed happily
for months.

`inline_property_quotes` now walks a line string-aware and applies the rule that works
inside one: **when a single-quoted value closes, look at the next character.** A real
delimiter is followed by punctuation, a pipe, a plus or the end of the line; if it is
followed by a **letter or a digit**, the quote closed in the middle of a word, which is
what a stray apostrophe does and what nothing legal does.

**Getting it to zero false positives took two passes and both were instructive.** The first
version reported **59** findings across the source tree, every one of them legal: prose in
`//` and `/** */` **comments**, and apostrophes inside **template literals**, where a
backtick makes them perfectly fine. A checker that reports 59 legal lines is worse than one
that reports nothing, so it now skips comments and backtick spans and reports **0 across
816 files** -- which is the only calibration that counts, because CI is green.

**check-strings.py had no `--selftest` at all**, which is a large part of why the hole
survived. It has one now, pinning the lone-property failure, the registry-row failure, the
same row escaped, and seven shapes that must stay quiet: a union type, a concatenation, an
array of ids, a line comment, a doc comment, a template literal and JSX text. **Every
checker that has ever let something reach CI should be the next one to get a selftest.**

**Quoting prose inside a lesson string is the third way to break the build, and
the best hidden.** L3C18 reached CI with `content: "... chooses between "nearly
pure" and "barely thinner"."` The bare quotes close the literal early and then
**re-pair**, so the line is still quote-balanced at the newline and the braces are
untouched: `check-syntax.py` read it as clean, and tsc answered with ten
"',' expected" on one line. `check-strings.py` now checks double-quoted properties
the same way it checks single-quoted ones, and the fix in the prose is simply not
to quote — say *a river whose flood water is nearly pure* instead.

**The fourth way, and the first that was not about quoting: a conditional whose
else branch was deleted.** Trimming L3P14SampleLab's note cut a bare
`captured ? \`...\`` after its first branch. Braces balanced, every string closed,
and `check-syntax.py` had nothing that knew a `?` needs a `:` -- so tsc answered
"':' expected" and CI went red. It now checks exactly that, on property values
only (`note`, `caption`, `low`, `high`, `display`, `readout`, `label`), skipping
`?.`, `??` and nested conditionals, and reports **0 across 672 files**. The real
failure and four legal shapes are in its `--selftest`.

**`return 'rgb('` was a false positive in two checkers at once.** An apostrophe
opens a string only where a value is expected, and both `check-syntax.py` and
`check-strings.py` tested that with a set of **punctuation** -- `:=(,[{?&|+;<>`.
A value is also expected after a **keyword**, so `return 'rgb('` was read as prose,
and the `(` inside the string then counted as an unclosed bracket. Both now share
the same short keyword list (`return`, `from`, `case`, `typeof`, `new`, ...).

**Widening that list is where it got interesting.** Including `in` and `of` broke
it the other way: the regex matches the tail of a hyphenated name, so
`from './l2p19-will-the-rain-soak-in'` had its **closing** quote read as an opener
and the scanner ran to the newline. So `in`, `of` and `as` are deliberately out,
and a candidate keyword must be preceded by whitespace rather than a hyphen. Both
shapes are pinned in `check-syntax.py --selftest`, and both scanners report **0
across 686 files** -- which is the only calibration that counts, because CI is
green. **A false positive is as damaging as a miss**: it teaches you to commit past
the output, which is how the string family reached CI three times.

**The deeper lesson is about the trim, not the checker.** An automated edit that
deletes trailing text will cut a conditional in half and will orphan the variables
the deleted text used -- `ending`, `maxSize`, `bracket` all became unused, which is
the `noUnusedLocals` class. It also cost three notes their conclusion, because
several put the payload last. **Run `check-unused.py` and `check-syntax.py` after
any scripted edit to a lot of files**, and prefer rewriting by hand where the text
carries a result.

All three quoting failures in this family share one cause: prose was rewritten from
a Python heredoc, where `\n` becomes a real newline and `\"` becomes a bare quote.

`check-syntax.py` answers the one question that has broken this build three
times: will the file parse? It walks a file string- and comment-aware and reports
a quoted string left open at a newline, or an unbalanced brace. It is not a
parser. It exists because `check-strings.py` looks at strings and not at
structure, and Big Idea 18 failed CI twice in a row through the gap: first a real
newline inside a `content:` string, then -- in the script that repaired it -- the
file's closing braces swallowed into the last `content:` string, which has no
trailing comma because it ends the object. That second state was quote-balanced,
and every other checker passed it. Both failures are in its `--selftest`, along
with the JSX apostrophe (`You've mastered`) that must stay quiet. Repo-wide it
reports **0 across 625 files**, which is the calibration that matters: CI is
green here, so any finding on untouched code is a bug in the scan.

**Run the checks as the last thing before committing, not merely at some point
before it.** Big Idea 18's Level 2 broke CI this way: `check-strings.py` ran clean,
then two more edits went in, and one of them inserted a real newline into a
double-quoted `content:` string. tsc answered with an unterminated string literal
and ten "',' expected" on one line -- exactly the failure class the checker exists
for, and the checker catches it on a two-line repro. It was never run again after
the edit. An edit after the last check is an unchecked edit.

Rewriting a lesson string from a Python heredoc is the specific trap: inside a
normal Python string, `\n` is a real newline, so it lands in the file as a line
break rather than as the two characters TypeScript needs. Escape it as `\\n`, or
write the replacement with a raw string.

Pass these scripts explicit paths when the work is already committed -- their
no-argument default diffs against `origin/main`, which is empty once pushed, and
an empty scan reads as a pass.

`check-unused.py` stands in for the type-check that cannot run here. It scans
everything changed against `origin/main` for unused consts at any depth, unused
function parameters, destructured scene fields that are never read, and unused
imports -- export-aware, so `export const Component` is not reported. It is
regression-tested against the two real failures: the `HARDEST` const and the
`lesson` parameter left behind when the string using it was rewritten.

**`noUnusedLocals` applies at every depth, including module level.** The second
failure was a module-level `const HARDEST = 900000` in a lab, declared for the
top of a range and never read. A hand-written scan that only walks `drawScene`
looks straight past it, so check declarations at every nesting depth — and make
the scan **export-aware**, or every `export const Component` reports as unused.

## Deploying

`.github/workflows/deploy.yml` publishes to the `gh-pages` branch on merge to
`main`. The unit-test gate is **on** (`needs: [test]`).

To confirm a deploy actually landed, three steps rather than one:

1. Job-level conclusion of **Publish GitHub Pages** for that SHA — not the run
   conclusion.
2. `git ls-remote origin gh-pages` moved, **and** the new head's message names
   your SHA (it reads `deploy: <full sha>`). **A commit that changes nothing under
   `src/` will not move it**, and that is correct: `peaceiris/actions-gh-pages`
   compares the built `dist/` and skips the commit when it is identical, while the
   job still reports success. So a docs-only commit leaves gh-pages naming the last
   commit that changed the site. Expect step 2 to fail for those, and check the
   diff before reading it as a broken deploy.
3. Fetch the site's hashed JS bundle and grep for the strings you added **and
   the ones you removed**. New text being present does not prove old text is
   gone.

**Step 1 is first for a reason: a cancelled publish job is indistinguishable
from a slow one if you only watch gh-pages.** `a584ac1` type-checked, built and
passed its tests, and then the publish job was **cancelled** by GitHub itself --
*the job was not acquired by Runner of type hosted even after multiple
attempts*. From the gh-pages side that looks exactly like a deploy still in
flight, so a watcher polling `git ls-remote` waits forever and reports *pending*.
Nothing was wrong with the code; an empty commit re-triggered it and it went
green. **If gh-pages has not moved, read the job conclusion rather than waiting
longer** -- and note that the API watcher can hit GitHub's rate limit, which also
reads as *pending* and is worth distinguishing before reporting a state.

**A reader's screenshot may be of a build you have already fixed.** A report arrived
that L3B16's labels were still hollow, after the halo fix had been pushed and verified.
They were -- in the bundle that reader's browser was holding. The way to settle it in one
step is to read the colour out of **both** deployed bundles: the minified call still
carries the ternary, `d?Gp:yh`, and resolving `Gp` gives `#475569` in the current build
and `#94a3b8` in the one before it. **Resolve the minified variable in the current and
the previous `gh-pages` bundle before changing anything**, because re-fixing a fixed
thing is how a second bug gets introduced. `git log --format=%H FETCH_HEAD -3` gives the
earlier deploys to compare against.

Every deep link returns HTTP 404 from GitHub Pages — Pages has no SPA rewrite,
so the deploy copies `index.html` to `404.html` and React Router takes over. The
status code is expected; check the body.

## History

The project began from a friend's portfolio codebase and was cut free in
September 2026. Nothing of it remains: the portfolio shell, the Matter.js
kinematics demo and its two permanently-failing test suites all went together,
which is what allowed the test gate to be turned back on.
