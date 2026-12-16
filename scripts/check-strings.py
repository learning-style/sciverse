#!/usr/bin/env python3
"""Find string literals that do not close before end of line.

Rewriting the contents of a single-quoted string with text containing an
apostrophe ends the string early: lens: 'A magnet's pull ...' is a syntax error,
and tsc reports a cascade of "',' expected" on that one line. No lesson checker
parses TypeScript, so a file that cannot compile passed all of them.

Usage:  python3 scripts/check-strings.py [file ...]
With no arguments it scans everything changed against origin/main.
"""
import os
import re
import subprocess
import sys


def changed():
    out = subprocess.run(['git', 'diff', '--name-only', 'origin/main...HEAD'],
                         capture_output=True, text=True).stdout
    out += subprocess.run(['git', 'diff', '--name-only'],
                          capture_output=True, text=True).stdout
    return sorted({f for f in out.split()
                   if f.endswith(('.ts', '.tsx')) and os.path.exists(f)})


VALUE_WORDS = ('return', 'from', 'case', 'typeof', 'new', 'delete', 'void',
               'await', 'yield', 'throw', 'default', 'instanceof')


def _keyword_tail(prev):
    """True if `prev` ends in a keyword after which a string literal may start."""
    m = re.search(r'(^|[^\w$-])([A-Za-z_$][\w$]*)$', prev)
    return bool(m) and m.group(2) in VALUE_WORDS


def unterminated(path):
    """Lines where a ' or " string is still open at the newline."""
    bad = []
    in_block = False
    in_tick = False
    for no, line in enumerate(open(path), 1):
        i, quote = 0, None
        stripped = line
        while i < len(stripped):
            c = stripped[i]
            if in_block:
                if stripped.startswith('*/', i):
                    in_block = False
                    i += 2
                    continue
                i += 1
                continue
            if in_tick:
                if c == '\\':
                    i += 2
                    continue
                if c == '`':
                    in_tick = False
                i += 1
                continue
            if quote is None:
                if stripped.startswith('//', i):
                    break
                if stripped.startswith('/*', i):
                    in_block = True
                    i += 2
                    continue
                if c == '`':
                    in_tick = True
                elif c == '"':
                    quote = c
                elif c == "'":
                    # An apostrophe only opens a string where a value is
                    # expected. In JSX text -- >Outstanding! You've mastered --
                    # it follows a letter and is ordinary punctuation.
                    prev = stripped[:i].rstrip()
                    # A string may follow an arrow, so '>' belongs here: without it
                    #   display: raw => 'b = ' + f(raw)
                    # reads as prose after "b =" and reports a false unterminated
                    # string. check-syntax.py already allowed it.
                    #
                    # A value is also expected after a keyword, and this missed it:
                    #   return 'rgb(' + tone + ',' + ...
                    # read as prose and reported a false unterminated string. The
                    # keyword list is short on purpose, and must not match the tail
                    # of a hyphenated name -- see check-syntax.py for why 'in' and
                    # 'of' are left out.
                    if not prev or prev[-1] in ':=(,[{?&|+;<>!*/%-' \
                            or _keyword_tail(prev):
                        quote = c
                i += 1
                continue
            # inside a ' or " string
            if c == '\\':
                i += 2
                continue
            if c == quote:
                quote = None
            i += 1
        if quote is not None:
            bad.append((no, line.rstrip()[:120]))
    return bad


def bad_property_quotes(path):
    """key: 'value' where the value holds an unescaped apostrophe.

    This is the shape that actually broke: replacing the contents of a
    single-quoted property with prose containing an apostrophe closes the string
    early, leaves the rest of the line as bare text, and still looks
    quote-balanced at the newline -- so the unterminated check cannot see it.
    """
    out = []
    pat = re.compile(r"^\s*([A-Za-z_]\w*)\s*:\s*'(.*)'\s*,?\s*$")
    for no, line in enumerate(open(path), 1):
        m = pat.match(line.rstrip('\n'))
        if not m:
            continue
        value = m.group(2)
        # Split on unescaped apostrophes. A union type -- target: 'a' | 'b' --
        # leaves only whitespace and pipes between the quotes; prose does not.
        parts, buf, i = [], '', 0
        while i < len(value):
            if value[i] == '\\':
                buf += value[i:i + 2]
                i += 2
                continue
            if value[i] == "'":
                parts.append(buf)
                buf = ''
                i += 1
                continue
            buf += value[i]
            i += 1
        parts.append(buf)
        if len(parts) == 1:
            continue
        # Splitting the value on apostrophes alternates inside-string and
        # outside-string text, starting inside, so the segments that are
        # genuinely outside the quotes are the odd-numbered ones. Looking at
        # the even ones as well is what made a three-part concatenation --
        # 'At ' + degC + ' °C and ' + PERCENT + '% left' -- report falsely.
        between = parts[1::2]
        # A union type -- target: 'a' | 'b' -- leaves only whitespace and pipes.
        if all(re.fullmatch(r'[\s|]*', b) for b in between):
            continue
        # A concatenation -- high: '100% of the ' + REF + ' °C margin' -- leaves a
        # + and an expression between the quotes. Those apostrophes really are
        # string delimiters, so the line is legal and must not be reported. Prose
        # with a stray apostrophe never contains a +, which is what keeps the real
        # failure (lens: 'A magnet's pull ...') visible.
        if all(re.search(r'\+', b) for b in between):
            continue
        out.append((no, m.group(1), line.strip()[:110]))
    out.extend(inline_property_quotes(path))
    return out


def inline_property_quotes(path):
    """The same fault on a line carrying MANY properties.

    The pattern above is anchored to a whole line, so it cannot see a registry
    row -- one line holding a dozen quoted values. `subtitle: 'A cell's tiny
    store', discipline: 'biology'` never matched `^key: 'value',$` and sailed
    straight past into a broken build, while the one-property-per-line fixture
    passed the entire time.

    The rule that works inside a line: walk it string-aware, and when a
    single-quoted value closes, look at the next character. A real delimiter is
    followed by punctuation, a pipe, a plus or the end of the line. If it is
    followed by a letter or a digit, the quote closed in the middle of a word --
    which is exactly what a stray apostrophe does and what nothing legal does.
    """
    out = []
    in_block = False
    for no, raw in enumerate(open(path), 1):
        line = raw.rstrip('\n')
        # Block comments carry prose, and prose carries apostrophes.
        if in_block:
            if '*/' in line:
                in_block = False
                line = line.split('*/', 1)[1]
            else:
                continue
        if '/*' in line and '*/' not in line.split('/*', 1)[1]:
            in_block = True
            line = line.split('/*', 1)[0]
        # the whole-line form is already covered above
        if re.match(r"^\s*[A-Za-z_]\w*\s*:\s*'(.*)'\s*,?\s*$", line):
            continue
        i = 0
        while i < len(line):
            c = line[i]
            if c == '/' and line[i:i + 2] == '//':
                break                          # a line comment: prose, not code
            if c == '/' and line[i:i + 2] == '/*':
                j = line.find('*/', i + 2)
                if j < 0:
                    break
                i = j + 2
                continue
            if c in '"`':                      # skip a double-quoted or template span
                q = c
                i += 1
                while i < len(line) and line[i] != q:
                    i += 2 if line[i] == '\\' else 1
                i += 1
                continue
            if c != "'":
                i += 1
                continue
            j = i + 1
            while j < len(line) and line[j] != "'":
                j += 2 if line[j] == '\\' else 1
            if j >= len(line):
                break
            nxt = line[j + 1] if j + 1 < len(line) else ''
            if nxt.isalnum():
                out.append((no, 'inline', line.strip()[:110]))
                break
            i = j + 1
    return out


def bad_double_quotes(path):
    """key: "value" where the value holds a bare, unescaped double quote.

    The mirror image of the apostrophe case, and it hides better. Prose quoted
    inside a double-quoted string -- chooses between "nearly pure" and "barely
    thinner" -- closes the literal early and then *re-pairs*, so the line stays
    quote-balanced at the newline and the braces are untouched. check-syntax.py
    reads it as clean, and tsc reports ten "',' expected" on one line. That is how
    L3C18 reached CI.
    """
    out = []
    pat = re.compile(r'^\s*([A-Za-z_]\w*)\s*:\s*"(.*)"\s*,?\s*$')
    for no, line in enumerate(open(path), 1):
        m = pat.match(line.rstrip('\n'))
        if not m:
            continue
        value = m.group(2)
        parts, buf, i = [], '', 0
        while i < len(value):
            if value[i] == '\\':
                buf += value[i:i + 2]
                i += 2
                continue
            if value[i] == '"':
                parts.append(buf)
                buf = ''
                i += 1
                continue
            buf += value[i]
            i += 1
        parts.append(buf)
        if len(parts) == 1:
            continue
        between = parts[1::2]
        if all(re.fullmatch(r'[\s|]*', b) for b in between):
            continue
        if all(re.search(r'\+', b) for b in between):
            continue
        out.append((no, m.group(1), line.strip()[:110]))
    return out


def selftest():
    """Both directions, on the shapes that have actually broken this build.

    This checker had no selftest until a registry row slipped past it: one line
    holding a dozen quoted properties, with a bare apostrophe in the middle of
    one of them. The whole-line pattern could not see it, the single fixture
    that existed was a one-property line, and CI went red.
    """
    import tempfile
    bad = 0

    def want(label, got, expect):
        nonlocal bad
        if got != expect:
            bad += 1
            print('  FAIL %s: got %r, wanted %r' % (label, got, expect))

    def run(body):
        with tempfile.NamedTemporaryFile('w', suffix='.ts', delete=False) as fh:
            fh.write(body)
            name = fh.name
        return len(unterminated(name)) + len(bad_property_quotes(name)) \
            + len(bad_double_quotes(name))

    # the original failure: one property on its own line
    want('a bare apostrophe in a lone property is caught',
         run("export const x = {\n    lens: 'A magnet's pull is strong',\n};\n") > 0, True)
    # the one that got through: many properties on one line
    row = ("export const L = [\n    { id: 'l2b21', title: 'How Much?', "
           "subtitle: 'A cell's tiny store', discipline: 'biology', level: 2 },\n];\n")
    want('a bare apostrophe in a REGISTRY ROW is caught', run(row) > 0, True)
    ok = row.replace("A cell's", "A cell\\'s")
    want('the same row, escaped, is quiet', run(ok), 0)

    # and the shapes that must stay quiet, all of them legal
    quiet = {
        'a union type': "    target: 'plant' | 'puppy',\n",
        'a concatenation': "    note: 'At ' + degC + ' C and ' + pct + '% left',\n",
        'an array of ids': "    crossLinks: ['b21', 'l2c21'],\n",
        'a line comment': "    // The fish's density against the water's\n",
        'a doc comment': "/** The page's own thread, left out of the row. */\n",
        'a template literal': "    note: `the model home's 10 kWh`,\n",
        'JSX text': "            <p>You've mastered this</p>\n",
        'a double-quoted prop': '    title="A Sewer Runs Out of Oxygen"\n',
    }
    for label, body in quiet.items():
        want(label + ' stays quiet', run('export const x = {\n' + body + '};\n'), 0)

    print('selftest ok' if not bad else 'selftest FAILED (' + str(bad) + ')')
    return 1 if bad else 0


def main():
    if '--selftest' in sys.argv:
        return selftest()
    files = sys.argv[1:] or changed()
    files = [f for f in files if f.endswith(('.ts', '.tsx'))]
    if not files:
        print('no changed TypeScript files to scan')
        return 0
    total = 0
    for f in files:
        bad = unterminated(f)
        props = bad_property_quotes(f)
        dquotes = bad_double_quotes(f)
        total += len(bad) + len(props) + len(dquotes)
        n = len(bad) + len(props) + len(dquotes)
        flag = '' if not n else '   <-- will not parse'
        print(f.split('/')[-1] + ': ' + str(n) + ' problem(s)' + flag)
        for no, txt in bad:
            print('    line ' + str(no) + ': unterminated: ' + txt)
        for no, key, txt in props:
            print('    line ' + str(no) + ": unescaped apostrophe in '" + key + "': " + txt)
        for no, key, txt in dquotes:
            print('    line ' + str(no) + ": unescaped double quote in '" + key + "': " + txt)
    print()
    print(str(len(files)) + ' file(s) scanned, ' + str(total) + ' problem(s)')
    return 1 if total else 0


if __name__ == '__main__':
    sys.exit(main())
