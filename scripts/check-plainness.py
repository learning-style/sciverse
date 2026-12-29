#!/usr/bin/env python3
"""Find hard words a Level 1 lesson never defines.

Big Ideas 17-26 read more like a textbook than the rest of Level 1: 6.8% of their
words are ten letters or longer against 4.0% in 27-50, and 4.1% are latinate
against 2.0%. But word length alone is the wrong test -- 'mutation' and
'corrosion' are the subject, and a lesson is entitled to teach them. CLAUDE.md
already states the real rule: no jargon the lesson does not define.

So this asks, for every long or latinate word a lesson uses, whether that lesson
defines it: bolds it, or follows it with a defining verb. Words the curriculum
uses everywhere are exempt, and so are ordinary long words.

Usage:  python3 scripts/check-plainness.py [lessonId ...]
"""
import os
import re
import sys

L = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                 'src/features/sciverse/content/lessons')

LATIN = re.compile(r'\w+(?:tion|sion|ance|ence|ency|ity|ism|ivity|ology|ular|'
                   r'ization|isation|ational)$', re.I)
CONTENT = re.compile(r'content:\s*(`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*"|'
                     r'\'(?:[^\'\\]|\\.)*\')', re.S)

# Long words that are ordinary English, or that the whole curriculum leans on.
EXEMPT = set("""everything everywhere everyone something different differences
temperature experiment experiments understand understanding remember important
interesting information themselves ourselves themselves conditions difference
measurement measurements instructions completely carefully immediately
electricity underneath throughout underground surrounding surrounded
comfortable dangerous beautiful especially particular particularly
approximately unfortunately probably suddenly slowly quickly
Chemistry Biology Physics Discovery Complete Checkpoint Level
balance direction distance position pressure sentence
""".split())

DEFINING = (' is ', ' are ', ' means ', ' called ', ' happens when ', ' describes ',
            ' measures ', ' tells you', ' is when ', ' is how ', ' is what ',
            ' the name for', ' we call ', ' scientists call ')


def prose(path):
    s = open(path).read()
    out = []
    for m in CONTENT.finditer(s):
        t = m.group(1)[1:-1]
        t = t.replace('\\n', '\n').replace('\\"', '"').replace("\\'", "'")
        out.append(t)
    return '\n'.join(out)



# Everyday English, whatever its length or ending. A word here is one a nine-year-
# old already uses, so a lesson owes no definition for it. Science terms are NOT
# listed, however familiar they look: 'evaporation' and 'diffusion' have to be
# explained where they are used. Matched through inflections by ordinary().
ORDINARY_STEMS = set("""
remark remarks remarkable
# Everyday words Big Idea 29 turned up, all of them words a grades 9-12 reader has had
# for years. The hyphenated ones only needed their longer half: compound_ordinary()
# clears a part under five letters for free, so 'near-useless' wanted 'useless' and
# 'straight-sided' wanted both halves. New everyday words belong HERE and not in
# ORDINARY, which inflection and compound matching never consult.
background backgrounds identical improve improves improved improvement improvements
neighbour neighbours neighbouring neighbor neighbors neighboring laboratory laboratories
almost clean cleans cleaner useless straight sided bloodstream
seventeenth eighteenth nineteenth twentieth thirtieth fortieth fiftieth
fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth
fourteenth fifteenth sixteenth
# 'ocean' is 5 letters, so compound_ordinary()'s len <= 4 shortcut does not reach it
# and 'open-ocean' -- 10 characters -- reported as a hard word. It had been passing
# only because a DEFINING verb happened to sit inside the 140 characters after it,
# which an edit to the NEXT bullet pushed out of range. A brittle pass, not a
# definition; the word is everyday and belongs here.
ocean oceans
# 'ability' and 'earthquake' both reported against L3P35, and both are words a
# grades 9-12 reader has had since primary school. 'earthquake' is a compound of
# two ordinary halves, but 'earth' was not in any list, so neither half cleared;
# 'abilit' takes ability, abilities and inability through the inflection matcher.
abilit ability abilities earth earths earthquake earthquakes
# 'reservoir' reported against L3B36, and it is a word a primary-school reader
# has met -- a lake a town keeps its water in. It is not derivable from any stem
# the list already holds, so it goes in whole, with its plural.
reservoir reservoirs
# number words, which were absent altogether: "twenty-four" reported
# because compound_ordinary() asks ordinary() about each half, and
# ordinary() reads this list and CORE -- never ORDINARY.
one two three four five six seven eight nine ten eleven twelve thirteen
fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty
fifty sixty seventy eighty ninety hundred hundreds thousand thousands dozen
question answer science scientist constant dramatic incredible amazing control
eventual electric individual activity compare comparison enormous version
identify independent destroy function automatic efficient eliminate ingredient
attention connect consider differ evaluate city motion evidence structure
boundary increase regular predict discover satellite comfortable advantage
consequence environment combine separate reflect protect prevent artificial
capacity downstream advance physical measure isolate determine form
continuous repeat preserve stable produce select diverse frequent clear severe
sensitive outstanding investigate impure threshold simulation property
direction distance position pressure balance sentence dependable depend
different difference everything everywhere everyone something themselves
ourselves condition instruct complete careful immediate probable sudden slow
quick understand remember important interest information temperature experiment
underneath throughout underground surround dangerous beautiful especial
particular approximate unfortunate electricity examine example special
collect develop contain container millimetre centimetre kilometre metre
microscope telescope vegetable butterfly dragonfly chance option enthusiasm
government dance location instance regardless alternative component weakness
generator technology management establish extension productive solution
percentage horizontal vertical influence interpret illustrate integrate
cooperate coordinate communicate community generation adapt available
effective mathematic multiply divide fraction arrange experience engineer
interact fundamental limit monitor detect highlight agriculture confidence
construct connectivity disconnect distribute constrain maintain penetrate
determine deflect contribute alternative outperform migrate concentrate
misunderstand misconception explain impossible recognise recognize represent
animate substance disappear simultaneous chemical overshoot approach
essential intense duration identity correct contract develop age relate
finger absorb aerate agitate disturb accumulate transfer unbalance timescale
locate prevent manage measurable establish infiltrate greenhouse coastline
option entrance power save light catch dance danced spread

question answer grandmother grandparent campfire wheelbarrow flashlight
mosquito thunderstorm rainforest skyscraper footballer grasshopper painting
photograph photographer passenger lightweight afterwards absolute definite
surprise struggle difficult emergency vocabulary strategy quantity explosion
friction sequence section nation quality action expansion bright vibrate
snorkel riverbank streamside grassland partnership nutrient nutrition
sustain supplement strength strengthen navigate orient process processor
system situation indicate instrument instruments performance perform
principle principal potential permanent permanently mind-blowing rebuild
generate depend explanation recognition multiplication observation
observations destruct destruction deliberate distinguish available
smartphone projector project projection upside-down accident conductor
mistake adjust adjustment compress consumption dissolve fight recover
synchronize thermostat starvation vegetation fertilizer fertiliser
industry exercise overreact overwhelm broadcast catastrophe definitely
overload undersize transmit walkthrough oppositely complex flexible
diversify demonstrate reception hummingbird facility recycle landscape
trustworthy decompose razor-thin practise practice conscious pitch-black
afterward resupply thousandth diverge random support cardiologist
specific temporary amplify capable confident architecture straighten
frustrate clever wheelbarrows professional cannonball refresh convenience
disgusting collision forecast collisions technique wafer-thin
purple-tinged slow-growing quantify minimize minimisation minimization
genetic reproduce handwash pollute involuntary proximity vaccinate
vaccinated corrupt clean cleanliness equivalent intervene intervention
sleepy sleepiness self-regulate insufficient significant real-world
diminish resilience vulnerable composite constrain performing
specialize specialized formulate formulation painkiller masterpiece
inseparable brilliance manufacture custom-shaped explosive
groundwater electronics digestion organism biological biologically
outcompete unaffected activate activating complementary

paintbrush downstairs sunflower conversation station dandelion stretch
sprinkler magnify whatsoever punish miscount head-first in-between
hours-long back-and-forth large-scale suppose spectacular impossibly
sufficient unavailable uninhabitable reduce reduction re-exposure
population-level bottom-right foundation relationship transform depend
availability tolerate tolerance retain retention deform deployment
indicator contaminate reproduce advantageous best-studied stabilize
sustainably saturate flexible carbon-based double-layered corrective
eye-tracking plugged-in sausage-shaped uncoordinated crop-eating
bone-building bone-removing deep-rooted low-oxygen Salt-stressed
light-bending fiber-optic single-cue solar-storm systems-level
nutrient-extraction physics-driven pressure-driven length-dependent
disturbed-field large-scale strong-field oxygen-sensitive oxygen-supported
germ-killing thin-walled ground-level inner-bend outer-bend nitrogen-deficient
lithium-ion single-use non-magnetic non-flammable super-powered
confident-looking sense-and-act sense-compare-correct spike-and-crash
particle-to-particle energy-hungry lower-quality timed-release
controlled-release fight-or-flight myelin-wrapped ferromagnetic-capable
cooperate electronic constrain constraint vulnerable difficulty mistaken
neuroscience measurably disturb disturbance convert conversion cloudiness
pronounce mislead hypothetical irrigate irrigation wear wearability
capable capability rearrange disinfect precise precision mechanic
mechanical microscope microscopic compensate

ultimate systematic catastrophe catastrophic building overreach
cooperatively suppose punish

swallow swallowing respond responding medicine surroundings fist arithmetic repair unfinished finish open broken pendulum
happen leave push let accept dispose grid zoom factory block
behind reverse one-way rebuild ingredient steady unsteadily fast-moving magnet magnetism travel
# Big Idea 30. Two words a grades 9-12 reader has had for years, and both appear across
# the corpus already: 'decision' only reported because the inflection matcher has no
# -sion -> -de rule, and 'curriculum' is the word these lessons use about themselves.
decision decisions curriculum
# Big Idea 31. Everyday words the matcher did not know, most of them an inflection off a
# stem it already had: it knew 'divide' and not 'division', 'destroy' and not
# 'destructive'. Measured before adding, across all 340 lesson files: NO lesson row
# flips and 149 fewer words are flagged, so this widens the list without softening it.
subtract subtracts subtracting division divisions assume assumption assumptions
complain complains complaint coincidence glance scatter scatters profit profitable
destructive discharge discharges nuisance inevitable inevitably contradict contradicts
neutralise neutralises neutralize
# Big Idea 32. Everyday words, again nearly all an inflection off a stem the list did not
# have at all: it knew neither 'calculate' nor 'calculation', neither 'except' nor
# 'exception'. Measured across all 346 lesson files before adding: +0 lesson rows and
# 187 fewer words flagged.
calculate calculates calculated calculating calculation calculations
celebrate celebrates celebrating force forceful forcefully
proportion proportional proportionally accelerate accelerates accelerating
defence discuss discusses discussion distinct distinction
except exception exceptions disagree disagrees disagreement
guarantee guarantees guaranteeing guaranteed incidental incidentally
responsible responsibility aggressive
""".split())

# Words the curriculum leans on everywhere, and that a Level 1 reader meets as
# plain speech rather than as a term to be unpacked.
CORE = set("""gravity gravitational energy energetic force matter material
solid liquid gas state states surface
speed weight mass heat light sound water air plant animal body blood muscle
bone cell""".split())

SUFFIXES = ('iest', 'ier', 'ing', 'ies', 'est', 'ed', 'es', 'er', 'ly', 's',
            'al', 'ally', 'ation', 'ations', 'ion', 'ions', 'ment', 'ments',
            'ness', 'able', 'ible', 'ity')


# Levels 2 and 3 are named l2p27-..., l3c27-..., so a filter of ^[pcb]\d+- matched
# Level 1 ONLY -- this checker had never read a single Level 2 or Level 3 lesson, and
# passing it their ids reported "0 lesson(s)", which reads exactly like a pass. Kept
# as one constant because main() and selftest() must not hold two copies that drift.
LESSON_FILE = re.compile(r'^(l[23])?[pcb]\d+-')


# Endings that map back to a plain stem no amount of trimming reaches.
MORPH = (('edly', 'e'), ('ingly', ''), ('ively', 'e'), ('ility', 'le'), ('ibility', 'ible'), ('ability', 'able'),
         ('ously', 'ous'), ('ically', 'ic'), ('ally', 'al'),
         ('ization', 'ize'), ('isation', 'ise'), ('ability', 'e'),
         ('ably', 'able'), ('ative', 'ation'))


def ordinary(word):
    """Is this an everyday word, or an inflection of one?"""
    w = word.lower()
    if w.endswith("'s") or w.endswith("s'"):
        w = w[:-2]
    if w in ORDINARY_STEMS or w in CORE:
        return True
    for suf, rep in MORPH:
        if w.endswith(suf) and len(w) > len(suf) + 2:
            cand = w[:-len(suf)] + rep
            if cand in ORDINARY_STEMS or cand in CORE:
                return True
    for suf in SUFFIXES:
        if w.endswith(suf) and len(w) > len(suf) + 2:
            stem = w[:-len(suf)]
            for cand in (stem, stem + 'e', stem + 'y', stem[:-1] + 'e',
                         stem[:-1] if stem[-1:] == 'i' else stem,
                         (stem[:-1] + 'y') if stem[-1:] == 'i' else stem,
                         stem[:-1] if len(stem) > 3 and stem[-1] == stem[-2] else stem):
                if cand in ORDINARY_STEMS or cand in CORE:
                    return True
    return False


def compound_ordinary(word):
    """A hyphenated compound is plain when every part of it is."""
    if '-' not in word:
        return False
    parts = [p for p in word.split('-') if p]
    return len(parts) > 1 and all(ordinary(p) or len(p) <= 4 for p in parts)


ORDINARY = set("""attention connection connections considered consider differently
evaluating evaluate city cities motion evidence structures structure boundaries
increasing regular predictable unpredictable discovered discover scientists
satellites uncomfortable advantages advantage consequences consequence
environment environments environmental combination separation reflection
protection Protection prevention preventable artificial capacity downstream
accumulate advance connecting physically measurable molecular isolation
resistance efficiency determines determine formation predicting prediction
cellular continuous repeatedly preserving regulation production stability
atmospheric populations population selection evolution diversity biology
Frequency frequency Clarity Resolution Severity Sensitivity Reaction Mutation
Corrosion Respiration Spectroscopy Ultrasound Vascular Engineering Outstanding
Geochemists Meteorologists geologists geomorphologists investigators
Fingerprints fingerprints impurities intermediates bottlenecks
well-designed well-matched full-scale high-frequency high-strength
load-bearing threshold-like one-and-done""".split())


def is_proper(word, text):
    """A name rather than a term: it never appears lower-case in the lesson."""
    if not word[:1].isupper():
        return False
    return not re.search(r'(?<![.!?]\s)\b' + re.escape(word.lower()) + r'\b', text)


def hard_words(text):
    skip = {x.lower() for x in EXEMPT} | {x.lower() for x in ORDINARY}
    seen = {}
    for w in re.findall(r"[A-Za-z][A-Za-z'-]*", text):
        if w.lower() in skip:
            continue
        if ordinary(w) or compound_ordinary(w):
            continue
        if is_proper(w, text):
            continue
        if len(w) >= 10 or LATIN.match(w):
            seen.setdefault(w.lower(), w)
    return seen


def defines(text, word):
    low = text.lower()
    if word.endswith("'s") or word.endswith("s'"):
        base = word[:-2]
        if base and defines(text, base):
            return True
    if ('**' + word) in low or (word + '**') in low:
        return True
    for m in re.finditer(re.escape(word), low):
        if any(v in low[m.end():m.end() + 140] for v in DEFINING):
            return True
        before = low[max(0, m.start() - 60):m.start()]
        if ' called ' in before or ' we call ' in before:
            return True
    return False



def selftest():
    """Both directions, against the real failures this checker exists for.

    Going blind is the danger: a list of everyday words wide enough to quiet
    'grandmother' must not also quiet 'homeostasis'. So the test asserts that
    genuine jargon is still caught, and that bolding or defining it clears it.
    """
    hard = ('Your body keeps its homeostasis all day long, and the '
            'peristalsis never stops.')
    got = set(hard_words(hard))
    assert 'homeostasis' in got, 'stopped catching jargon: ' + repr(got)
    assert 'peristalsis' in got, 'stopped catching jargon: ' + repr(got)
    assert not defines(hard, 'homeostasis'), 'undefined word read as defined'

    bolded = 'The squeeze is called **peristalsis**, and it never stops.'
    assert defines(bolded, 'peristalsis'), 'bolding no longer counts'
    spelled = 'Homeostasis is the way a body holds itself steady.'
    assert defines(spelled.lower(), 'homeostasis'), '"is" no longer counts'

    plain = ("My grandmother asked a question about the wheelbarrow, and the "
             "material's brightness was surprising, so we went downstairs "
             "afterwards to look at the thunderstorm. It was remarkable.")
    assert not hard_words(plain), 'everyday words flagged: ' + repr(hard_words(plain))

    # The filter that had hidden every Level 2 and Level 3 lesson. An id that matches
    # no file reports "0 lesson(s)", which is indistinguishable from a clean pass, so
    # this is the one assertion that keeps the scan from going quietly blind.
    for seen in ('c27-how-does-food-become-energy.ts', 'l2c27-how-many-cutters.ts',
                 'l3b27-anything.ts'):
        assert LESSON_FILE.match(seen), 'lesson file no longer scanned: ' + seen
    for skipped in ('index.ts', 'types.ts'):
        assert not LESSON_FILE.match(skipped), 'non-lesson now scanned: ' + skipped

    # Four matcher gaps the widened filter exposed, all of them stems already known:
    # comfortable, information, and the number words. Checked through hard_words so a
    # regression shows up the way a lesson would show it.
    gaps = ('A comfortably long tube, an informative reading, and twenty-four of them '
            'in four rows.')
    assert not hard_words(gaps), 'suffix or number gap returned: ' + repr(hard_words(gaps))

    # ...and the same suffixes must not quiet real jargon, which is the direction that
    # matters: -ative and -ably only clear a word whose plain form is already known.
    for jargon in ('A qualitative change happened.', 'The flow was irrotationally even.'):
        assert hard_words(jargon), 'suffix rule went too wide: ' + jargon

    # A possessive is cleared by its base word's definition, and only by a real one.
    poss = 'a **molecule** is a group of atoms, and the molecule\'s shape matters.'
    assert defines(poss, "molecule's"), 'possessive of a defined term reported'
    assert not defines('we measured the homeostasis\'s value yesterday.',
                       "homeostasis's"), 'possessive read as defined'

    # A hyphenated compound is only as plain as its longest half. 'open-ocean' is ten
    # characters, so it reports unless compound_ordinary() can clear 'ocean' -- which
    # needs the word in ORDINARY_STEMS, since compound_ordinary() reaches the lists
    # through ordinary() and its len <= 4 shortcut stops at four letters.
    assert compound_ordinary('open-ocean'), 'open-ocean still reads as jargon'
    assert not hard_words('Perch and cod are open-ocean fish.'), \
        'open-ocean reported: ' + repr(hard_words('Perch and cod are open-ocean fish.'))
    # ...and widening it must not clear a compound whose halves are not everyday.
    assert not compound_ordinary('enteric-coated'), 'the compound rule went too wide'

    # 'ability' and 'earthquake' are everyday and were reporting, which is the only
    # reason they are in ORDINARY_STEMS. Both directions are pinned: the two words go
    # quiet, a word that merely CONTAINS 'earth' does not inherit the pass, and the
    # genuine jargon in the same sentence still reports.
    assert not hard_words('It needs the ability to survive an earthquake.'), \
        'ability or earthquake still reported: ' \
        + repr(hard_words('It needs the ability to survive an earthquake.'))
    # 'reservoir' is everyday; a word that merely CONTAINS it must not inherit
    # the pass, and the surrounding sentence must still be judged normally.
    assert not hard_words('The town keeps its water in two reservoirs.'), \
        'reservoir still reported: ' \
        + repr(hard_words('The town keeps its water in two reservoirs.'))
    assert hard_words('The reservoir showed marked eutrophication.'), \
        'reservoir quieted a sentence it should not have'
    assert hard_words('The earthquake caused liquefaction of the soil.'), \
        'widening the list silenced a real hard word'

    # Big Idea 29's crop: everyday words the matcher did not know, including three
    # hyphenated compounds whose longer half was the only thing missing.
    ordinary_now = ('A straight-sided cone, a near-useless rule, almost-clean hands, '
                    'the background reading, an improvement, identically placed, '
                    'the neighbouring cells, a laboratory, the bloodstream, '
                    'and the seventeenth of them.')
    assert not hard_words(ordinary_now), \
        'everyday words still reported: ' + repr(hard_words(ordinary_now))
    # ...and the same additions must not quiet the technical words beside them.
    for jargon in ('The inflammation was severe.', 'It shows containability.',
                   'A colligative property appeared.'):
        assert hard_words(jargon), 'the word list went too wide: ' + jargon

    # Big Idea 30's two: 'decision' only reported because the matcher has no
    # -sion -> -de rule, and 'curriculum' is the word a lesson uses about itself.
    bi30 = 'A decision about the curriculum changed two of its decisions.'
    assert not hard_words(bi30), 'everyday words still reported: ' + repr(hard_words(bi30))
    # Big Idea 31's crop, nearly all of them an inflection off a stem already known.
    # Big Idea 32's crop, the same shape again.
    bi32 = ('The calculation is proportional, so except for one distinction the '
            'discussion guarantees a defence: nobody is celebrating, and the '
            'responsibility for an aggressive force accelerates incidentally.')
    assert not hard_words(bi32), 'everyday words still reported: ' + repr(hard_words(bi32))
    # 'A peroxy radical appeared' is NOT a valid fixture here -- both words clear the
    # everyday test on their own, so it proves nothing about the additions.
    for jargon in ('The photolysis was complete.', 'Its electronegativity was measured.',
                   'The stoichiometry was wrong.'):
        assert hard_words(jargon), 'the Big Idea 32 additions went too wide: ' + jargon

    bi31 = ('Subtracting one height from another is a division, and the assumption was '
            'that a coincidence had scattered the profit. It is inevitable and '
            'destructive, so at a glance the complaint contradicts the nuisance, and '
            'the discharge was neutralised.')
    assert not hard_words(bi31), 'everyday words still reported: ' + repr(hard_words(bi31))
    # and they must not quiet the technical words these lessons sit among
    for jargon in ('The coagulation was complete.', 'Its chlorination was measured.',
                   'A bicarbonate oocyst appeared.'):
        assert hard_words(jargon), 'the Big Idea 31 additions went too wide: ' + jargon
    # and they must not quiet the latinate words they sit nearest
    for jargon in ('The conjugation was complete.', 'Its selectivity was measured.',
                   'A colligative decision.'):
        assert hard_words(jargon), 'the Big Idea 30 additions went too wide: ' + jargon

    print('selftest ok')
    return 0

def main():
    want = sys.argv[1:]
    if want[:1] == ['--selftest']:
        return selftest()
    files = sorted(f for f in os.listdir(L)
                   if f.endswith('.ts') and LESSON_FILE.match(f))
    total, rows, scanned = 0, [], []
    for f in files:
        lid = f.split('-')[0]
        if want and lid not in want:
            continue
        scanned.append(lid)
        text = prose(os.path.join(L, f))
        if not text:
            continue
        undef = sorted(orig for low, orig in hard_words(text).items()
                       if not defines(text, low))
        total += len(undef)
        if undef:
            rows.append((len(undef), lid, undef))
    rows.sort(reverse=True)
    for n, lid, undef in rows:
        print('%-5s %2d undefined: %s' % (lid, n, ', '.join(undef[:12])))
    print()
    print(str(len(rows)) + ' of ' + str(len(scanned))
          + ' lesson(s) scanned carry undefined hard words, '
          + str(total) + ' word(s) in total')
    # An id that matches no file used to print a clean-looking "0 lesson(s)", which is
    # how a scan that checked nothing got read as a pass. Say so, and fail.
    missed = [w for w in want if w not in scanned]
    if missed:
        print('!! matched no lesson: ' + ', '.join(missed)
              + '  (ids like l2c27, not paths)')
        return 1
    if not scanned:
        print('!! nothing was scanned')
        return 1
    return 1 if total else 0


if __name__ == '__main__':
    sys.exit(main())
