import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawLungs, drawHeart } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The lungs and the heart, with a hundred of each one's cells drawn beneath it and the
// same drug arriving at both along the same blood. The cells answering light up, and the
// counts are the arithmetic.
//
// Counting rather than measuring, because the interesting quantity is a small share of a
// big pool: with exactly 100 cells a side, the number lit IS the percentage, and a
// learner reads 'twenty lungs answering, one heart' off the screen. No scale, no bar, and
// the twentyfold selectivity is something you can count rather than take on trust.
//
// The organ above each grid is what says which hundred cells these are. Without it the
// panels are two identical grids of dots, and only somebody who had already read the
// lesson could tell which was which.
const LUNG = '#047857';
const HEART = '#b91c1c';
const LUNG_FILL = '#a7f3d0';
const HEART_FILL = '#fca5a5';
const BLOOD = '#6366f1';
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

        // ---- the organ, then a hundred of its cells, so the count IS the percentage
        const gridW = Math.max(20, fullW * 0.42);
        const gap = fullW - gridW * 2;
        const organH = artH >= 86 ? Math.min(artH * 0.30, gridW * 0.52, 62) : 0;
        // Floored at 1.2, not 2: a 2px floor on a 24px-tall stage made a grid that did
        // not fit, and then its name ran past the bottom. Floor low, cap by what is left.
        const cell = Math.min(gridW / 10, Math.max(1.2, (artH - 28 - organH) / 10));
        const gridH = cell * 10;
        const organY = artTop + 2 + Math.max(2, (artH - gridH - organH - 20) / 2);
        const topY = organY + organH + (organH > 0 ? 6 : 0);
        const roomForNames = topY + gridH + 13 <= artBase - 1;

        // ---- one blood supply running between the two organs, drawn first so each
        // organ is painted over its end and the vessel reads as arriving rather than
        // stopping short. Above the organs it would leave the stage on a tall canvas.
        if (organH > 0) {
            const vy = organY + organH * 0.5;
            const xa = left + gridW / 2;
            const xb = left + gridW + gap + gridW / 2;
            ctx.strokeStyle = BLOOD;
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(xa, vy);
            ctx.lineTo(xb, vy);
            ctx.stroke();
            for (let k = 0; k < 5; k++) {
                const f = (t * 0.3 + k / 5) % 1;
                ctx.fillStyle = BLOOD;
                ctx.beginPath();
                ctx.arc(xa + (xb - xa) * f, vy, 2.6, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const panel = (ox: number, lit: number, colour: string, name: string,
            organ: (cx: number, cy: number, w: number, h: number) => void) => {
            if (organH > 0) organ(ox + gridW / 2, organY + organH / 2, organH * 1.15, organH);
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
        panel(left, lungLit, LUNG, 'lung cells',
            (cx, cy, w, h) => drawLungs(ctx, cx, cy, w, h, LUNG_FILL, LUNG));
        panel(left + gridW + gap, heartLit, HEART, 'heart cells',
            (cx, cy, w, h) => drawHeart(ctx, cx, cy, w * 0.82, h, HEART_FILL, HEART));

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
            note: 'The lungs and the heart, with a hundred of their cells under each and the'
                + ' same blood reaching both: the lit ones are answering, so the count is the'
                + ' percentage. ' + dose + ' ug is felt by the heart as ' + heartFelt.toFixed(0) + ' ug.',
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
