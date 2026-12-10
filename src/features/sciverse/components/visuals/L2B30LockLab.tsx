import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A hundred lung cells and a hundred heart cells, side by side, with the same drug
// reaching both. The ones answering light up, and the counts are the arithmetic.
//
// Counting rather than measuring, because the interesting quantity is a small share of a
// big pool: with exactly 100 cells a side, the number lit IS the percentage, and a
// learner reads 'twenty lungs answering, one heart' off the screen. No scale, no bar, and
// the twentyfold selectivity is something you can count rather than take on trust.
const LUNG = '#047857';
const HEART = '#b91c1c';
const QUIET = '#e2e8f0';
const INK = '#1f2937';
const SCALE = 20;              // cells lit per 100 ug at the target receptor

const doseOf = (dial: number): number => Math.max(100, Math.min(4000, Math.round(dial / 100) * 100));
const selOf = (dial: number): number => Math.max(1, Math.min(50, Math.round(dial)));

export const L2B30LockLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const dose = doseOf(raw);
        const sel = selOf(raw2);
        const lungLit = Math.min(100, Math.round(dose / 100 * SCALE));
        const heartFelt = dose / sel;
        const heartLit = Math.min(100, Math.round(heartFelt / 100 * SCALE));

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = Math.max(8, artBottom - artTop);
        const fit = Math.max(0, Math.min(2, Math.floor((band - 24) / LBL)));
        const artH = Math.max(12, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        // ---- two 10 x 10 grids, so the count lit IS the percentage
        const gridW = Math.max(20, fullW * 0.42);
        const gap = fullW - gridW * 2;
        // Floored at 1.2, not 2: a 2px floor on a 24px-tall stage made a grid that did
        // not fit, and then its name ran past the bottom. Floor low, cap by what is left.
        const cell = Math.min(gridW / 10, Math.max(1.2, (artH - 28) / 10));
        const gridH = cell * 10;
        const topY = artTop + 2 + Math.max(2, (artH - gridH - 20) / 2);
        const roomForNames = topY + gridH + 13 <= artBase - 1;
        const roomForDrug = topY - Math.max(4, cell * 0.8) - 4 >= artTop;
        const panel = (ox: number, lit: number, colour: string, name: string) => {
            for (let k = 0; k < 100; k++) {
                const cx = ox + (k % 10) * cell + cell / 2;
                const cy = topY + Math.floor(k / 10) * cell + cell / 2;
                const on = k < lit;
                ctx.fillStyle = on ? colour : QUIET;
                ctx.beginPath();
                ctx.arc(cx, cy, Math.max(1, cell * (on ? 0.38 : 0.3)), 0, Math.PI * 2);
                ctx.fill();
            }
            if (roomForNames) {
                outlineText(ctx, name, ox + gridW / 2, topY + gridH + 13,
                    'bold 11px monospace', colour, 'center', gridW + gap * 0.4);
            }
        };
        panel(left, lungLit, LUNG, 'lung cells');
        panel(left + gridW + gap, heartLit, HEART, 'heart cells');

        // drug arriving at both, equally -- the same blood reaches each
        for (let k = 0; roomForDrug && k < 7; k++) {
            const f = (t * 0.3 + k / 7) % 1;
            ctx.fillStyle = '#6366f1';
            ctx.beginPath();
            ctx.arc(left + fullW * (0.04 + 0.92 * f),
                topY - Math.max(4, cell * 0.8) - 2 + Math.sin(t * 2 + k) * 2,
                Math.max(1, cell * 0.16), 0, Math.PI * 2);
            ctx.fill();
        }

        const rowY = (i: number) => artBase + 12 + i * LBL;
        if (fit >= 1) {
            outlineText(ctx, 'the same drug reaches both',
                safeRight / 2, rowY(0), 'bold 11px monospace', INK, 'center', safeRight - 24);
        }
        if (fit >= 2) {
            outlineText(ctx, heartLit === 0 ? 'the heart is not answering'
                : heartLit < 10 ? 'the heart hardly answers'
                    : 'the heart is answering too',
                safeRight / 2, rowY(1), 'bold 11px monospace',
                heartLit < 10 ? LUNG : HEART, 'center', safeRight - 24);
        }

        outlineText(ctx, 'lung ' + lungLit + ' of 100 answering',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', LUNG, 'center', safeRight - 30);
        outlineText(ctx, 'heart ' + heartLit + ' of 100 answering',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', HEART, 'center', safeRight - 30);

        fitText(ctx, heartFelt.toFixed(0) + ' ug at the heart',
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'One drug, two kinds of lock', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, heartLit / 100)),
                caption: 'Heart Cells Answering',
                low: 'heart quiet',
                high: 'heart racing',
                stops: [LUNG, '#fcd34d', HEART] as [string, string, string],
            },
            note: 'A hundred lung cells and a hundred heart cells, with the same drug reaching both:'
                + ' the lit ones are answering, so the count is the percentage. ' + dose
                + ' ug is felt by the heart as ' + heartFelt.toFixed(0) + ' ug.',
        };
    };

    return (
        <LabCanvas
            title="The Wrong Lock Fits Too"
            readout={({ raw }) => doseOf(raw) + ' ug given'}
            controlLabel="Dose Given"
            controlKey="b30Dose"
            controlMin={100}
            controlMax={4000}
            controlInitial={100}
            controlDisplay={raw => doseOf(raw) + ' ug'}
            control2={{
                label: 'How Selective the Molecule Is',
                key: 'b30Sel',
                min: 1,
                max: 50,
                initial: 20,
                display: raw => selOf(raw) + ' times',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do Medicines Reach the Right Place?"
            completeNote="Three multipliers, not three guarantees!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
