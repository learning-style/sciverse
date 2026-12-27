#!/usr/bin/env python3
"""Does a biology lesson contain any biology?

A reader reviewing the Level 3 biology lessons said they were too mathematical and
that biology students would be lost. Measuring it showed the complaint was righter
than it sounded: L3B is NOT more arithmetic-dense than L3P (194 digits per 1k words
against 211), but it is nearly empty of biology. Nineteen of twenty-seven L3B
lessons carried fewer than five structural or functional biology words per thousand,
and four carried none at all -- so the same arithmetic a physics student reads as
the point lands on a biology student as the whole lesson.

So this checks the thing that was missing rather than the thing that was blamed:

  STRUCTURE  how often the lesson names a structure, a shape, or what something is
             FOR -- the floor is 10 per 1,000 words, which is where l3b22, l3b23
             and l3b2 already sit, and those are the three that read as biology
  FORMULAS   at most 2 printed '=' relations; the Level 3 rule is Mechanism first,
             and a third formula means the lesson has become a derivation

Level 3 biology only. Level 2's verb is Calculate, so its formulas are the point.

It deliberately does NOT cap digits. Numbers are fine in biology; numbers with no
biology around them are the defect.
"""
import os
import re
import sys

L = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                 '..', 'src', 'features', 'sciverse', 'content', 'lessons')

# Words that name a structure, a shape, or a function. Deliberately concrete: these
# are what a biology lesson says when it is explaining a thing rather than counting it.
# The first list was written against molecular and cellular biology -- enzymes,
# membranes, receptors -- and was blind to a lesson about a whole animal. L3B17 is
# called 'What the hollow bone is really worth' and scored 4.5, because 'bone' was not
# a word it knew. The second group is organismal anatomy and life history, which names
# a structure or what it is for exactly as the first group does.
STRUCTURE = (
    'structure', 'shape', 'shaped', 'fold', 'folded', 'folding', 'unfold', 'protein',
    'membrane', 'cell wall', 'organelle', 'active site', 'enzyme', 'receptor', 'tissue',
    'organ', 'fibre', 'fiber', 'capillary', 'vessel wall', 'pocket', 'binds', 'binding',
    'bound', 'unbound', 'anchored', 'embedded', 'lining', 'surface of', 'villi',
    'villus', 'microvilli', 'brush border', 'evolv', 'adapt', 'selection', 'species',
    'gland', 'hormone', 'muscle', 'nerve', 'stalk', 'pore', 'channel', 'transporter',
    'strand', 'chain of',
    # organismal
    'stomach', 'gut', 'digest', 'litter', 'gestation', 'jaw', 'claw', 'beak', 'lung',
    'gill', 'bone', 'skeleton', 'anatom', 'leaf', 'seed', 'kidney', 'liver', 'heart',
    # microbial, which the list was blind to in exactly the way it was once blind to
    # 'bone': L3B31 is about where organisms attach, what they secrete and how the
    # layer they build is structured, and scored 8.6 for it. Measured before adding:
    # of 31 L3B lessons, ONE row flips, and it is that one, 8.6 -> 17.5. 'colonis'
    # and 'coloniz' were dropped from the set, because neither matched anything and
    # a dead entry quietly weakens the list it is meant to widen.
    'biofilm', 'attach', 'secrete', 'matrix', 'microb', 'bacteri',
    # development and insect anatomy, which the list had never met: L3B34 is about
    # WHY an aphid's generation is days and a ladybird's is a year, and every word
    # it uses to say so -- instar, pupa, parthenogenesis, viviparous -- was
    # invisible, so it scored 1.4. These name a stage, a part or what it is for,
    # exactly as 'seed' and 'bone' do. Organism NAMES are deliberately not here:
    # a lesson that merely says 'aphid' sixty times has not explained anything.
    # Measured before adding: of 34 L3B lessons, ONE row flips, and it is L3B34.
    # 'molt' was left out because it would match 'molten'.
    'larva', 'instar', 'pupa', 'metamorphosis', 'parthenogen', 'viviparous',
    'parasitoid', 'moult', 'abdomen', 'thorax', 'cuticle', 'exoskeleton',
    'antenna', 'stylet', 'embryo', 'ovar', 'egg', 'wing', 'host', 'mummy',
    'mummies',
)
FLOOR = 10.0          # structural words per 1,000 words
MAX_FORMULAS = 2

LESSON_FILE = re.compile(r'^(l[23])?[pcb]\d+-')


def prose(path):
    """Only what a learner reads: the content of the dialog nodes."""
    src = open(path).read()
    cut = src.index('export function') if 'export function' in src else 0
    return ' '.join(re.findall(r"content: [\"'](.*?)[\"'],\n", src[cut:], re.S))


def score(text):
    low = text.lower()
    words = len(re.findall(r"[A-Za-z']+", text))
    # Anchored at a word start, not anywhere in a word. A plain substring count made
    # 'liver' match DELIVER, DELIVERY and DELIVERED -- 23 of its 39 hits across the
    # corpus were a verb about moving things. Only the START is anchored, so a prefix
    # still carries its inflections: 'digest' takes digestion, 'evolv' takes evolved.
    hits = sum(len(re.findall(r'(?<![a-z])' + re.escape(k), low)) for k in STRUCTURE)
    # a printed relation, not an inline 'x = 5' aside: both sides carry something
    formulas = len(re.findall(r'\*\*[^*]{0,80}=[^*]{0,80}\*\*', text))
    per_k = hits / max(1, words) * 1000
    return words, hits, round(per_k, 1), formulas


def selftest():
    bad = 0

    def want(label, got, expect):
        nonlocal bad
        if got != expect:
            bad += 1
            print('  FAIL %s: got %r, wanted %r' % (label, got, expect))

    # A lesson that counts biological nouns without explaining any biology. It used to
    # say 'gut', which the widened list now counts -- correctly, so the fixture moved to
    # a word that names no structure rather than the list moving back.
    counting = ('content: "The tube moves 600 cm of food at 0.04 cm/s, so the time is '
                '15,000 s. The rate is 10 a minute, so the total is 2,500. '
                '**contacts = time x rate**",\n')
    w, h, perk, f = score(counting)
    want('arithmetic-only lesson is under the floor', perk < FLOOR, True)

    # the same subject, explained
    explained = ('content: "The enzyme is a protein embedded in the membrane, with its '
                 'active site facing out. Its pocket is shaped to fit one bond, so a '
                 'join facing sideways does not bind. Anchored in the brush border, it '
                 'sits beside the transporter that carries the sugar in.",\n')
    w2, h2, perk2, f2 = score(explained)
    want('explained lesson clears the floor', perk2 >= FLOOR, True)
    want('explained lesson has no formulas', f2, 0)

    # The development additions, both directions. A lesson that explains WHY one
    # animal's generation is days and another's is a year must clear the floor; a
    # passage that merely names insects a great many times must not, which is why
    # organism names were kept out of the list.
    develop = ('content: "The young are born as miniature animals rather than laid '
               'as eggs, and inside a newborn there are already developing daughters '
               'carrying granddaughters of their own. The predator has the full set '
               'of stages instead: an egg, four larval instars and then a pupa, so '
               'its abdomen is producing one generation a year against thirty.",\n')
    w5, h5, perk5, f5 = score(develop)
    want('development structure clears the floor', perk5 >= FLOOR, True)
    # Naming the animals is not explaining them. This passage says 'aphid' and
    # 'ladybird' throughout and names no stage, no part and no function.
    named = ('content: "The aphid count was 5 and the ladybird count was 2, so the '
             'ratio was 2.5 to 1. A week later the aphid count was 20 and the '
             'ladybird count was 3, so the ratio was 6.7 to 1, which is 2.7 times '
             'the first figure. Over the three weeks the aphid count went 5, 20, 80 '
             'and the ladybird count went 2, 3, 4, so the aphid figure multiplied by '
             '16 while the ladybird figure doubled. Dividing 16 by 2 gives 8, and 8 '
             'is how many times worse the ratio became across the period.",\n')
    w6, h6, perk6, f6 = score(named)
    want('naming animals is not explaining them', perk6 < FLOOR, True)

    # The microbial additions, both directions. A lesson about where bacteria live
    # and what they build must clear the floor; arithmetic wearing one microbial noun
    # must not, or the widening has turned the list into a rubber stamp.
    microbial = ('content: "The cells attach to the surface of the wall and secrete '
                 'long strands into a matrix, so the biofilm is a structure rather '
                 'than a smear. Anchored cells deeper in are short of oxygen, and a '
                 'slow-growing bacterium resists what kills a dividing one.",\n')
    w3, h3, perk3, f3 = score(microbial)
    want('microbial structure clears the floor', perk3 >= FLOOR, True)
    # Long enough to be a fair test: one microbial noun cannot carry a passage that
    # is otherwise all arithmetic. A two-line fixture would pass on density alone.
    thin = ('content: "One bacterium divides every 20 minutes, so after 6 hours the '
            'count has doubled 18 times and 2 to the 18th is 262,144. Over a working '
            'day of 8 hours that is 24 doublings, or 16.8 million, and over 12 hours '
            'it is 36 doublings, which comes to 68.7 billion. Divide the final count '
            'by the starting count and the answer is always a power of two, so the '
            'only quantity that matters is how many 20 minute periods have gone by. '
            'At 30 minutes a doubling the same 12 hours gives 24 doublings instead '
            'of 36, and the total falls from 68.7 billion to 16.8 million, which is '
            'a factor of 4,096, or 2 to the 12th, exactly as the difference of 12 '
            'doublings predicts.",\n')
    want('arithmetic with one microbial noun stays under', score(thin)[2] < FLOOR, True)

    # The matcher is anchored at a word start, in both directions: a verb that merely
    # contains a structural word must not count, and a prefix must still take its
    # inflections, or the widening has broken what was already working.
    want('deliver is not a liver',
         score('content: "the vessel delivers and delivered and delivery",\n')[1], 0)
    want('a liver is a liver',
         score('content: "the liver and the kidney",\n')[1], 2)
    want('digestion counts as digest',
         score('content: "digestion begins",\n')[1], 1)
    want('unfolded still counts',
         score('content: "the protein unfolded",\n')[1], 2)
    want('a hollow bone counts',
         score('content: "the bone is hollow, and bones are light",\n')[1], 2)

    # formulas are counted only when printed as a relation
    want('one printed relation counts',
         score('content: "so **rate = mass / time** and that is all",\n')[3], 1)
    want('an inline aside does not count',
         score('content: "the value a=5 appears in passing",\n')[3], 0)

    # the file filter must still see every level
    for seen in ('b27-digestion-biology.ts', 'l3b27-anything.ts', 'l2c28-x.ts'):
        want('scanned: ' + seen, bool(LESSON_FILE.match(seen)), True)
    want('index.ts not scanned', bool(LESSON_FILE.match('index.ts')), False)
    # and the scan itself must take only the Level 3 biology slot
    l3b = re.compile(r'^l3b\d+-')
    want('l3b taken', bool(l3b.match('l3b27-x.ts')), True)
    want('l2b left alone', bool(l3b.match('l2b27-x.ts')), False)
    want('l3c left alone', bool(l3b.match('l3c27-x.ts')), False)

    print('selftest ok' if not bad else 'selftest FAILED (%d)' % bad)
    return 1 if bad else 0


def main():
    want = sys.argv[1:]
    if want[:1] == ['--selftest']:
        return selftest()
    files = sorted(f for f in os.listdir(L)
                   if f.endswith('.ts') and LESSON_FILE.match(f))
    rows, scanned = [], []
    for f in files:
        lid = f.split('-')[0]
        if want and lid not in want:
            continue
        # Level 3 biology only. Level 2's verb is Calculate, so a dozen printed
        # formulas there is correct rather than a defect -- L2B27 has fifteen and
        # should. The slot with the problem is the one whose rule is Model.
        if not re.match(r'^l3b\d+-', f):
            continue
        scanned.append(lid)
        text = prose(os.path.join(L, f))
        if not text:
            continue
        w, hits, per_k, formulas = score(text)
        if per_k < FLOOR or formulas > MAX_FORMULAS:
            rows.append((per_k, lid, w, hits, per_k, formulas))
    rows.sort()
    for _, lid, w, hits, per_k, formulas in rows:
        notes = []
        if per_k < FLOOR:
            notes.append('%.1f structural words per 1k, floor is %.0f' % (per_k, FLOOR))
        if formulas > MAX_FORMULAS:
            notes.append('%d printed formulas, at most %d' % (formulas, MAX_FORMULAS))
        print('%-7s %5d words, %2d structural -- %s' % (lid, w, hits, '; '.join(notes)))
    print()
    print('%d of %d biology lesson(s) scanned need more biology or less algebra'
          % (len(rows), len(scanned)))
    missed = [x for x in want if x not in scanned]
    if missed:
        print('!! matched no biology lesson: ' + ', '.join(missed))
        return 1
    if not scanned:
        print('!! nothing was scanned')
        return 1
    return 1 if rows else 0


if __name__ == '__main__':
    sys.exit(main())
