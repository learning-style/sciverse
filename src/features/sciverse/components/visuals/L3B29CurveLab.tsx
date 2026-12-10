import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The viral load curve across one infection, with the transmission threshold drawn as a
// horizontal line and the day symptoms begin as a vertical one. The part of the tent
// above the threshold is shaded, and the shading changes colour at the symptom line.
//
// The share is the RATIO OF THE TWO SHADED AREAS, drawn on one scale from one tent, so
// the learner reads it off the picture rather than taking it from a formula -- which is
// the point, because L2B29 could only quote the figure. Sliding the peak across the
// symptom line moves area from one colour to the other without changing the tent's
// shape, so what the dial does is visible.
const BEFORE = '#fda4af';      // infectious, and nobody knows
const AFTER = '#94a3b8';       // infectious, and isolation can reach it
const CURVE = '#9f1239';
const INK = '#1f2937';
const SAFE = '#047857';
const ALARM = '#b91c1c';
const HOLD = '#b45309';
const RISE = 1.0;              // decades of load gained a day while the virus is winning
const FALL = 0.35;             // decades lost a day once the immune response is under way
const HEIGHT = 1.8;            // decades the peak reaches above the threshold

// 0.1 day steps, because the lesson stops at -0.7 d (the measured COVID peak, 45%)
// and at -0.26 d, where the share crosses 1/R0 for R0 = 3. A dial that cannot reach
// the value its lesson plants a flag on is the one defect worth most here.
const peakOf = (dial: number): number => Math.max(-30, Math.min(30, Math.round(dial))) / 10;
const r0Of = (dial: number): number => Math.max(10, Math.min(60, Math.round(dial / 5) * 5)) / 10;

export const L3B29CurveLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const peak = peakOf(raw);            // days the peak sits after symptoms (negative = before)
        const r0 = r0Of(raw2);
        const upStart = peak - HEIGHT / RISE;        // crosses the threshold on the way up
        const downEnd = peak + HEIGHT / FALL;        // and on the way down
        // infectiousness above the threshold, in decades; areas by the trapezium rule
        const inf = (x: number) => x < upStart || x > downEnd ? 0
            : x <= peak ? RISE * (x - upStart) : FALL * (downEnd - x);
        let total = 0;
        let before = 0;
        const STEP = 0.02;
        for (let x = upStart; x < downEnd; x += STEP) {
            const a = inf(x + STEP / 2) * STEP;
            total += a;
            if (x + STEP / 2 < 0) before += a;
        }
        const share = total > 0 ? before / total : 0;
        const rIso = r0 * share;
        const held = Math.abs(rIso - 1) < 0.005;
        const grows = !held && rIso > 1;
        const verdict = held ? HOLD : grows ? ALARM : SAFE;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const x0 = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = Math.max(8, artBottom - artTop);
        const fit = Math.max(0, Math.min(2, Math.floor((band - 24) / LBL)));
        const artH = Math.max(12, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        // ---- the plot: days -6..+10 across, decades above the threshold up
        const DAY0 = -6;
        const DAY1 = 10;
        const toX = (d: number) => x0 + fullW * (d - DAY0) / (DAY1 - DAY0);
        const topY = artTop + 2;
        const threshY = topY + artH * 0.72;
        const toY = (dec: number) => threshY - dec / (HEIGHT * 1.15) * (threshY - topY);

        // the two shaded areas, drawn as one tent split at the symptom line
        const shade = (from: number, to: number, fill: string) => {
            if (to <= from) return;
            ctx.fillStyle = fill;
            ctx.beginPath();
            ctx.moveTo(toX(from), threshY);
            for (let x = from; x <= to + 1e-9; x += 0.05) {
                ctx.lineTo(toX(x), toY(inf(x)));
            }
            ctx.lineTo(toX(to), threshY);
            ctx.closePath();
            ctx.fill();
        };
        shade(Math.max(upStart, DAY0), Math.min(0, downEnd), BEFORE);
        shade(Math.max(upStart, 0), Math.min(downEnd, DAY1), AFTER);

        // the tent's outline
        ctx.strokeStyle = CURVE;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(toX(Math.max(upStart, DAY0)), toY(inf(Math.max(upStart, DAY0))));
        for (let x = Math.max(upStart, DAY0); x <= Math.min(downEnd, DAY1); x += 0.05) {
            ctx.lineTo(toX(x), toY(inf(x)));
        }
        ctx.stroke();

        // the threshold, and the day symptoms begin
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x0, threshY);
        ctx.lineTo(x0 + fullW, threshY);
        ctx.stroke();
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(toX(0), topY);
        ctx.lineTo(toX(0), artBase);
        ctx.stroke();

        // ---- what survives, laid against a marked line at 1 case
        const barTop = Math.min(artBase - 8, threshY + Math.max(8, artH * 0.09));
        const barH = Math.max(4, Math.min(artH * 0.11, artBase - barTop - 3));
        const SCALE = 3.0;
        ctx.fillStyle = verdict;
        ctx.fillRect(x0, barTop, Math.max(1, fullW * Math.min(rIso, SCALE) / SCALE), barH);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x0 + fullW / SCALE, barTop - 3);
        ctx.lineTo(x0 + fullW / SCALE, barTop + barH + 3);
        ctx.stroke();

        // ---- labels, each inside or beside the thing it names
        if (toX(0) - x0 > 70) {
            outlineText(ctx, 'nobody knows', x0 + 4, threshY - 4,
                'bold 11px monospace', '#7f1d1d', 'left', Math.max(20, toX(0) - x0 - 8));
        }
        outlineText(ctx, 'symptoms', toX(0) + 3, topY + 12, 'bold 11px monospace', INK,
            'left', Math.max(24, x0 + fullW - toX(0) - 6));
        outlineText(ctx, 'can pass it on above here', x0 + fullW - 3, threshY + 13,
            'bold 11px monospace', INK, 'right', fullW - 10);
        outlineText(ctx, '1 case', x0 + fullW / SCALE + 3, barTop - 5,
            'bold 11px monospace', INK, 'left', Math.max(24, fullW - fullW / SCALE - 6));

        const rowY = (i: number) => artBase + 12 + i * LBL;
        if (fit >= 1) {
            outlineText(ctx, held ? 'exactly 1 case: it holds steady'
                : grows ? 'above 1 case: it keeps growing' : 'under 1 case: it dies out',
                safeRight / 2, rowY(0), 'bold 11px monospace', verdict, 'center', safeRight - 24);
        }
        if (fit >= 2) {
            outlineText(ctx, 'pale: what isolating misses',
                safeRight / 2, rowY(1), 'bold 11px monospace', INK, 'center', safeRight - 24);
        }

        outlineText(ctx, (share * 100).toFixed(0) + '% of it before symptoms',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, r0.toFixed(1) + ' x ' + (share * 100).toFixed(0) + '% = '
            + rIso.toFixed(2) + ' cases',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', verdict, 'center', safeRight - 30);

        fitText(ctx, rIso.toFixed(2) + ' new cases each', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'Pale: nobody knows yet', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, rIso / 2)),
                caption: 'Cases Left After Isolating',
                low: 'dies out',
                high: 'keeps growing',
                stops: [SAFE, '#fcd34d', ALARM] as [string, string, string],
            },
            note: 'The viral load of one infection, shaded where it can pass on and cut by the'
                + ' day symptoms begin: the pale part is what nobody can act on. R nought '
                + r0.toFixed(1) + ' means one case infects ' + r0.toFixed(1) + ', and '
                + (share * 100).toFixed(0) + '% of it is invisible.',
        };
    };

    return (
        <LabCanvas
            title="The Curve Behind the Share"
            readout={({ raw }) => {
                const p = peakOf(raw);
                return p < 0 ? 'peak ' + (-p).toFixed(1) + ' d before symptoms'
                    : p > 0 ? 'peak ' + p.toFixed(1) + ' d after symptoms'
                        : 'peak on the day symptoms start';
            }}
            controlLabel="Peak Day, Against Symptoms"
            controlKey="b29cPeak"
            controlMin={-30}
            controlMax={30}
            controlInitial={-7}
            controlDisplay={raw => peakOf(raw).toFixed(1) + ' days'}
            control2={{
                label: 'R Nought: Cases From One Case',
                key: 'b29cR0',
                min: 10,
                max: 60,
                initial: 30,
                display: raw => r0Of(raw).toFixed(1) + ' new cases',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Diseases Spread and Stop?"
            completeNote="The pleasant disease is the dangerous one!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
