import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The contact tank seen from above: a channel folded back on itself, with the water's
// path drawn through it and chlorine shown as dots along the way. The product is encoded
// rather than asserted -- the path drawn is as long as the time dialled, the dots are as
// close together as the chlorine is strong, so the DOTS ON SCREEN are Ct, one dot to
// every 10 mg.min/L. Under it runs a scale on which each step is a multiplication by
// ten, because the organisms span a factor of three hundred thousand.
const PER_DOT = 10;                // mg.min/L that one drawn dot stands for
const LEGS = 6;                    // folds in the channel
// The gauge's left end reads 'bacteria only', so the bacteria have to be ON the
// scale for a reader to have anywhere to look. E. coli's Ct is 0.05, which needs
// two decades below 1 -- hence a seven-step scale rather than a five-step one.
const DEC_LO = -2;                 // the scale starts at Ct 0.01 ...
const DEC_SPAN = 7;                // ... and runs to 100,000, seven steps of ten
const NEED = [
    { name: 'bacteria', ct: 0.05 },
    { name: 'viruses', ct: 6 },
    { name: 'Giardia', ct: 100 },
    { name: 'Cryptosporidium', ct: 15000 },
];
const INK = '#0f172a';
const TANK = '#065f46';
const WATER = '#5eead4';
const CHLOR = '#047857';
const MUTED = '#475569';
const MISS = '#b45309';

const doseOf = (dial: number): number =>
    Math.max(0.5, Math.min(4, Math.round(dial * 2) / 2));
const minsOf = (dial: number): number =>
    Math.max(10, Math.min(120, Math.round(dial / 10) * 10));

export const L3C36TankLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const dose = doseOf(raw);
        const mins = minsOf(raw2);
        const ct = Math.round(dose * mins * 10) / 10;
        const dots = Math.max(1, Math.round(ct / PER_DOT));
        const cleared = NEED.filter(n => ct >= n.ct).length;

        const artTop = stageTop + 16;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = artBottom - artTop;
        const roomy = band >= 30;
        const fit = roomy ? Math.max(0, Math.min(2, Math.floor((band - 30) / LBL))) : 0;
        const artH = Math.max(12, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;
        const avail = artBase - artTop - 4;

        if (roomy && avail >= 44) {
            // from the floor up: one row per organism, then the scale, then whatever
            // is left above goes to the tank. The scale and its names are the first
            // things to go when the stage is short, because the tank is the object.
            const ladder = avail >= 130;
            const rowsH = ladder ? NEED.length * 13 + 2 : 0;
            const scaleY = artBase - rowsH - 6;
            const scaleX = left + 4;
            const scaleW = fullW - 8;
            const tankTop = artTop + 14;
            const tankH = Math.max(26, Math.min(
                (ladder ? scaleY - 24 : artBase) - tankTop, 180));
            const tankY = tankTop;
            const tankW = fullW;

            ctx.strokeStyle = TANK;
            ctx.lineWidth = 1.8;
            ctx.strokeRect(left, tankY, tankW, tankH);

            // the folded path, as a polyline of LEGS vertical runs joined at the ends
            const inset = Math.max(5, Math.min(tankH * 0.14, 12));
            const pts: Array<[number, number]> = [];
            for (let i = 0; i < LEGS; i++) {
                const x = left + (tankW * (i + 0.5)) / LEGS;
                const top = tankY + inset;
                const bot = tankY + tankH - inset;
                pts.push(i % 2 === 0 ? [x, top] : [x, bot]);
                pts.push(i % 2 === 0 ? [x, bot] : [x, top]);
            }
            // baffles between the legs, which is what makes the path long
            ctx.strokeStyle = TANK;
            ctx.lineWidth = 1.2;
            for (let i = 1; i < LEGS; i++) {
                const x = left + (tankW * i) / LEGS;
                const fromTop = i % 2 === 1;
                ctx.beginPath();
                ctx.moveTo(x, fromTop ? tankY : tankY + tankH);
                ctx.lineTo(x, fromTop ? tankY + tankH - inset * 1.6
                    : tankY + inset * 1.6);
                ctx.stroke();
            }

            // how far the water has got: the share of the path the dialled time buys
            let total = 0;
            for (let i = 1; i < pts.length; i++) {
                total += Math.abs(pts[i][0] - pts[i - 1][0])
                    + Math.abs(pts[i][1] - pts[i - 1][1]);
            }
            const want = total * (mins / 120);
            ctx.strokeStyle = WATER;
            ctx.lineWidth = Math.max(4, Math.min(inset * 1.3, 11));
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(pts[0][0], pts[0][1]);
            let gone = 0;
            const walked: Array<[number, number]> = [[pts[0][0], pts[0][1]]];
            for (let i = 1; i < pts.length && gone < want; i++) {
                const seg = Math.abs(pts[i][0] - pts[i - 1][0])
                    + Math.abs(pts[i][1] - pts[i - 1][1]);
                const f = Math.min(1, (want - gone) / Math.max(1, seg));
                const x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f;
                const y = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f;
                ctx.lineTo(x, y);
                walked.push([x, y]);
                gone += seg;
            }
            ctx.stroke();
            ctx.lineCap = 'butt';

            // the chlorine, spaced along the wetted path: as many dots as there are
            // tens of mg.min/L, so the picture counts the product it is drawing
            let wlen = 0;
            for (let i = 1; i < walked.length; i++) {
                wlen += Math.abs(walked[i][0] - walked[i - 1][0])
                    + Math.abs(walked[i][1] - walked[i - 1][1]);
            }
            const shown = Math.min(dots, 48);
            ctx.fillStyle = CHLOR;
            for (let d = 0; d < shown; d++) {
                let along = (wlen * (d + 0.5)) / shown;
                for (let i = 1; i < walked.length; i++) {
                    const seg = Math.abs(walked[i][0] - walked[i - 1][0])
                        + Math.abs(walked[i][1] - walked[i - 1][1]);
                    if (along <= seg || i === walked.length - 1) {
                        const f = Math.max(0, Math.min(1, along / Math.max(1, seg)));
                        ctx.beginPath();
                        ctx.arc(walked[i - 1][0] + (walked[i][0] - walked[i - 1][0]) * f,
                            walked[i - 1][1] + (walked[i][1] - walked[i - 1][1]) * f,
                            2.1, 0, Math.PI * 2);
                        ctx.fill();
                        break;
                    }
                    along -= seg;
                }
            }

            // the scale: every step along it is a multiplication by ten
            if (ladder) {
                ctx.strokeStyle = MUTED;
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.moveTo(scaleX, scaleY);
                ctx.lineTo(scaleX + scaleW, scaleY);
                ctx.stroke();
                const at = (value: number) =>
                    scaleX + scaleW * Math.max(0, Math.min(1,
                        (Math.log(value) / Math.LN10 - DEC_LO) / DEC_SPAN));
                ctx.fillStyle = CHLOR;
                ctx.fillRect(scaleX, scaleY - 6, Math.max(2, at(ct) - scaleX), 6);
                for (const n of NEED) {
                    const x = at(n.ct);
                    ctx.strokeStyle = ct >= n.ct ? CHLOR : MISS;
                    ctx.lineWidth = 1.8;
                    ctx.beginPath();
                    ctx.moveTo(x, scaleY - 11);
                    ctx.lineTo(x, scaleY + 5);
                    ctx.stroke();
            }
            ctx.font = 'bold 11px monospace';
            NEED.forEach((n, i) => {
                const x = at(n.ct);
                const rowY = scaleY + 15 + i * 13;
                const half = ctx.measureText(n.name).width / 2;
                const cx = Math.max(scaleX + half,
                    Math.min(x, scaleX + scaleW - half));
                const col = ct >= n.ct ? CHLOR : MISS;
                ctx.strokeStyle = col;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(x, scaleY + 5);
                ctx.lineTo(x, rowY - 9);
                ctx.lineTo(cx, rowY - 9);
                ctx.stroke();
                outlineText(ctx, n.name, cx, rowY, 'bold 11px monospace', col,
                    'center', scaleW);
            });
            }
        }

        outlineText(ctx, dose + ' mg/L x ' + mins + ' min',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', TANK, 'center',
            safeRight - 30);
        outlineText(ctx, 'Ct = ' + ct + ' mg·min/L',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', INK, 'center',
            safeRight - 30);

        fitText(ctx, cleared + ' of 4 germs cleared', safeRight / 2, 94,
            safeRight - 24, 16);
        fitText(ctx, 'a dot is 10 mg·min/L', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, (cleared - 1) / 2)),
                caption: 'Germs the Tank Clears',
                low: 'bacteria only',
                high: 'Giardia as well',
                stops: ['#b45309', '#fcd34d', '#047857'] as [string, string, string],
            },
            note: 'A contact tank seen from above, with the water folded back and forth '
                + 'past the baffles and the chlorine drawn as dots along its path. The '
                + 'scale below multiplies by ten at every step, because the germs do.',
        };
    };

    return (
        <LabCanvas
            title="A Chlorine Contact Tank"
            readout={({ raw }) => 'chlorine left: ' + doseOf(raw) + ' mg/L'}
            controlLabel="Chlorine Left in the Water"
            controlKey="tankDose"
            controlMin={0.5}
            controlMax={4}
            controlInitial={2}
            controlStep={0.5}
            controlDisplay={raw => doseOf(raw) + ' mg/L'}
            control2={{
                label: 'Time in the Tank',
                key: 'tankMins',
                min: 10,
                max: 120,
                initial: 60,
                step: 10,
                display: raw => minsOf(raw) + ' min',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do We Make Water Safe to Drink?"
            completeNote="A price list, not a strength!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
