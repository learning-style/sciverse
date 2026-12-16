import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The germ count falling as you scrub, on a scale where every step down is a tenfold
// fall. A first-order process is a STRAIGHT LINE on that scale, and its steepness is
// 1/D -- so the claim of the lesson is the shape of the drawing rather than a caption.
//
// Changing the starting count slides the line up and down WITHOUT tilting it, which is
// the finding: dirty hands and clean hands need the same twenty seconds. The learner can
// see the slope refuse to change.
const LINE = '#065f46';
const GRID = '#a7f3d0';
const INK = '#1f2937';
const MARK = '#b45309';
const D = 7;                   // seconds for a tenfold fall, soap and water on skin
const TOPLOG = 7;              // the top of the scale: 10^7 germs
const DECADES = 10;            // how far down the scale runs

const secsOf = (dial: number): number => Math.max(0, Math.min(60, Math.round(dial)));
const startOf = (dial: number): number => Math.max(3, Math.min(7, Math.round(dial / 10) * 10 / 10));

export const L3C29DecadeLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const secs = secsOf(raw);
        const startLog = startOf(raw2);
        const falls = secs / D;
        const endLog = startLog - falls;
        const left = Math.round(Math.pow(10, endLog));
        const below = endLog < 0;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const padL = 46;
        const x0 = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = Math.max(8, artBottom - artTop);
        const fit = Math.max(0, Math.min(2, Math.floor((band - 24) / LBL)));
        const artH = Math.max(12, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;
        const plotL = x0 + padL;
        const plotW = Math.max(30, fullW - padL);

        // ---- the decade grid: every step down is a tenfold fall
        const yOf = (lg: number) => artTop + 2 + (TOPLOG - lg) / DECADES * artH;
        const xOf = (s: number) => plotL + plotW * s / 60;
        ctx.lineWidth = 1;
        for (let k = 0; k <= DECADES; k++) {
            const lg = TOPLOG - k;
            ctx.strokeStyle = lg === 0 ? INK : GRID;
            ctx.beginPath();
            ctx.moveTo(plotL, yOf(lg));
            ctx.lineTo(plotL + plotW, yOf(lg));
            ctx.stroke();
            if (artH / DECADES >= 13 && lg >= 0) {
                outlineText(ctx, lg === 0 ? '1' : '10^' + lg, plotL - 4, yOf(lg) + 3,
                    'bold 11px monospace', INK, 'right', padL - 6);
            }
        }

        // ---- the decay line: straight, because the process is first order
        ctx.strokeStyle = LINE;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(xOf(0), yOf(startLog));
        ctx.lineTo(xOf(60), yOf(startLog - 60 / D));
        ctx.stroke();
        // where you have scrubbed to
        ctx.fillStyle = MARK;
        ctx.beginPath();
        ctx.arc(xOf(secs), yOf(endLog), Math.max(2.4, artH * 0.022), 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = MARK;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(xOf(secs), yOf(endLog));
        ctx.lineTo(xOf(secs), artBase);
        ctx.stroke();
        ctx.setLineDash([]);
        // the 21 second target, which is three decades
        const tx = xOf(21);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(tx, artTop + 2);
        ctx.lineTo(tx, artBase);
        ctx.stroke();
        if (plotW > 150) {
            outlineText(ctx, '21 s target', tx + 3, artTop + 13,
                'bold 11px monospace', INK, 'left', Math.max(24, plotL + plotW - tx - 6));
        }

        const rowY = (i: number) => artBase + 12 + i * LBL;
        if (fit >= 1) {
            outlineText(ctx, below ? 'under one germ: now it is odds'
                : 'equal times, equal falls',
                safeRight / 2, rowY(0), 'bold 11px monospace', below ? MARK : LINE,
                'center', safeRight - 24);
        }
        if (fit >= 2) {
            outlineText(ctx, 'each step down is a tenfold fall',
                safeRight / 2, rowY(1), 'bold 11px monospace', INK, 'center', safeRight - 24);
        }

        outlineText(ctx, secs + ' s / 7 s = ' + falls.toFixed(2) + ' falls',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, below ? '1 in ' + Math.round(1 / Math.pow(10, endLog)) + ' chance one survived'
            : left.toLocaleString() + ' germs left',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            below ? LINE : MARK, 'center', safeRight - 30);

        fitText(ctx, falls.toFixed(2) + ' tenfold falls', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'Straight line, first order', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, falls / (60 / D))),
                caption: 'Tenfold Falls So Far',
                low: 'no falls yet',
                high: 'over eight',
                stops: ['#fef2f2', '#fcd34d', LINE] as [string, string, string],
            },
            note: 'The germ count falling as you scrub, on a scale where every step down is a'
                + ' tenfold fall, so a straight line means a fixed share goes each second. '
                + secs + ' s is ' + falls.toFixed(2) + ' falls from 10^' + startLog + '.',
        };
    };

    return (
        <LabCanvas
            title="Germs Left After Washing"
            readout={({ raw }) => secsOf(raw) + ' s of scrubbing'}
            controlLabel="Seconds of Scrubbing"
            controlKey="c29dSecs"
            controlMin={0}
            controlMax={60}
            controlInitial={20}
            controlDisplay={raw => secsOf(raw) + ' s'}
            control2={{
                label: 'Germs at the Start',
                key: 'c29dStart',
                min: 30,
                max: 70,
                initial: 60,
                display: raw => '10^' + startOf(raw) + ' germs',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 3 Chemistry Complete!"
            completeSubtitle="How Do Diseases Spread and Stop?"
            completeNote="A share, never a number!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
