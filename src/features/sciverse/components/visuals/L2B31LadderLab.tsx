import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The whole lesson is that the infectious doses are spread over seven orders of
// magnitude, so a linear scale cannot draw it and a bar would be a lie. The ladder is
// the honest shape: one rung per organism at its own dose, a line that rises with what
// you have swallowed, and the reading is WHICH RUNGS THE LINE HAS PASSED -- counted,
// not measured. The spacing between rungs is the point, so the rungs are placed by
// their real doses rather than evenly.
const GERMS: Array<[string, number]> = [
    ['shigella', 10],
    ['crypto', 30],
    ['campylo', 500],
    ['norovirus', 1400],
    ['salmonella', 1000000],
    ['cholera', 100000000],
];
const LO = 1;                  // bottom of the scale, one germ
const HI = 1e9;                // top, comfortably above cholera
const INK = '#0f172a';
const SAFE = '#047857';        // brightness 0.37
const RUNG = '#475569';        // brightness 0.33
const CROSSED = '#9f1239';     // brightness 0.25
const LINE = '#be123c';        // brightness 0.31

// The dial is a WHOLE power of ten. Half steps gave 10^0.5 = 3.1622776601683795 germs
// per litre, which is not a quantity anybody wants to read and printed as thirty-odd
// characters at 9px. A log dial should move in decades.
const concOf = (dial: number): number => Math.pow(10, Math.max(-2, Math.min(8, Math.round(dial))));
const litresOf = (dial: number): number => Math.max(0.5, Math.min(5, Math.round(dial * 2) / 2));

// Powers of ten below 10,000 read better written out; above it, as a power.
const show = (n: number): string => {
    if (n >= 10000) {
        const e = Math.floor(Math.log10(n));
        const m = Math.round((n / Math.pow(10, e)) * 10) / 10;
        return (m === 1 ? '' : m + ' x') + '10^' + e;
    }
    return String(Math.round(n * 100) / 100);
};

export const L2B31LadderLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const conc = concOf(raw);
        const litres = litresOf(raw2);
        const swallowed = conc * litres;
        const crossed = GERMS.filter(([, d]) => swallowed >= d).length;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = artBottom - artTop;
        const roomy = band >= 24;
        // No label rows: six rung names plus two footers and the two heading lines is
        // already the ten-string stage budget, and the names are the lesson. The count
        // of rungs passed is carried by the heading line instead, so the whole band is
        // the ladder.
        const artH = Math.max(2, band - 4);
        const artBase = artTop + 2 + artH;

        // a log scale, because the doses span seven decades and nothing else can show it
        const yOf = (n: number) => {
            const f = (Math.log10(Math.max(LO, n)) - Math.log10(LO)) / (Math.log10(HI) - Math.log10(LO));
            return artBase - Math.max(0, Math.min(1, f)) * artH;
        };
        const railX = left + fullW * 0.30;
        const showNames = artH >= 70 && fullW >= 150;

        if (roomy) {
            // the rail
            ctx.strokeStyle = RUNG;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(railX, artBase);
            ctx.lineTo(railX, artTop + 2);
            ctx.stroke();

            // the rungs, placed at their real doses so the gaps are the lesson
            GERMS.forEach(([name, dose]) => {
                const y = yOf(dose);
                const hit = swallowed >= dose;
                ctx.strokeStyle = hit ? CROSSED : RUNG;
                ctx.lineWidth = hit ? 2.2 : 1.2;
                ctx.beginPath();
                ctx.moveTo(railX, y);
                ctx.lineTo(railX + Math.max(8, fullW * 0.14), y);
                ctx.stroke();
                if (showNames) {
                    outlineText(ctx, name, railX + Math.max(10, fullW * 0.14) + 4, y + 3.5,
                        'bold 11px monospace', hit ? CROSSED : RUNG, 'left',
                        Math.max(30, fullW * 0.5));
                }
            });

            // how much has been swallowed, as a line rising up the same scale
            const sy = yOf(Math.max(1, swallowed));
            ctx.strokeStyle = LINE;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(left, sy);
            ctx.lineTo(railX + Math.max(8, fullW * 0.14), sy);
            ctx.stroke();
            const bob = Math.sin(t * 2) * 1.6;
            ctx.fillStyle = LINE;
            ctx.beginPath();
            ctx.arc(left + 4, sy + bob, 2.4, 0, Math.PI * 2);
            ctx.fill();

        }

        outlineText(ctx, show(conc) + ' per litre x ' + litres + ' L',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, '= ' + show(swallowed) + ' germs swallowed',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            crossed === 0 ? SAFE : CROSSED, 'center', safeRight - 30);

        fitText(ctx, crossed + ' of 6 rungs passed', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'each rung is one germ dose', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: crossed / GERMS.length,
                caption: 'Rungs the Dose Has Passed',
                low: 'none crossed',
                high: 'all six crossed',
                stops: ['#d1fae5', '#fcd34d', CROSSED] as [string, string, string],
            },
            note: 'A ladder with one rung per organism, each at the dose that makes half '
                + 'of those who swallow it ill, and a line that rises with what you drink. '
                + show(conc) + ' per litre in ' + litres + ' L is ' + show(swallowed)
                + ', past ' + crossed + ' of the 6.',
        };
    };

    return (
        <LabCanvas
            title="How Many Germs in a Glass?"
            readout={({ raw }) => show(concOf(raw)) + ' per litre'}
            controlLabel="Germs per Litre"
            controlKey="ladderConc"
            controlMin={-2}
            controlMax={8}
            controlInitial={2}
            controlDisplay={raw => show(concOf(raw)) + ' per litre'}
            control2={{
                label: 'Litres Drunk a Day',
                key: 'ladderLitres',
                min: 0.5,
                max: 5,
                initial: 2,
                step: 0.5,
                display: raw => litresOf(raw) + ' litres',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do Cities Move Water and Waste?"
            completeNote="The smallest dose sets the limit!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
