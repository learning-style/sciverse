import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The journey of a swallowed dose, drawn as a stream whose WIDTH is the amount. It
// narrows once at the gut wall and again at the liver, and whatever is left flows on to
// the body.
//
// The arithmetic is the geometry: the two cuts are two narrowings on one scale from one
// starting width, so a learner sees that the liver's cut is the big one without reading a
// number. And the shape stays the same at every dose, which is the lesson -- the barriers
// set a share, so the stream scales rather than changing form.
const DRUG = '#4338ca';
const LOST = '#cbd5e1';
const WALL = '#6b7280';
const LIVER = '#9a3412';
const INK = '#1e293b';
const GUT = 0.90;              // the share of a dissolved dose that crosses the gut wall

const doseOf = (dial: number): number => Math.max(5, Math.min(500, Math.round(dial / 5) * 5));
const liverOf = (dial: number): number => Math.max(1, Math.min(95, Math.round(dial)));

export const L2P30TollLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const dose = doseOf(raw);
        const liver = liverOf(raw2);
        const afterGut = dose * GUT;
        const arrives = afterGut * liver / 100;
        const share = arrives / dose * 100;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = Math.max(8, artBottom - artTop);
        const fit = Math.max(0, Math.min(2, Math.floor((band - 24) / LBL)));
        const artH = Math.max(12, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        // the stream: full width of the dose at the left, narrowing at each barrier
        const maxH = Math.max(6, artH * 0.5);
        const midY = artTop + 2 + artH * 0.42;
        const wOf = (mg: number) => Math.max(1, maxH * mg / 500);
        const x0 = left + fullW * 0.02;
        const xGut = left + fullW * 0.34;
        const xLiv = left + fullW * 0.64;
        const xEnd = left + fullW * 0.98;

        const seg = (xa: number, xb: number, ha: number, hb: number, fill: string) => {
            ctx.fillStyle = fill;
            ctx.beginPath();
            ctx.moveTo(xa, midY - ha / 2);
            ctx.lineTo(xb, midY - hb / 2);
            ctx.lineTo(xb, midY + hb / 2);
            ctx.lineTo(xa, midY + ha / 2);
            ctx.closePath();
            ctx.fill();
        };
        // what is lost is drawn behind, in pale, so the cut is visible as a step
        seg(x0, xEnd, wOf(dose), wOf(dose), LOST);
        seg(x0, xGut, wOf(dose), wOf(dose), DRUG);
        seg(xGut, xLiv, wOf(afterGut), wOf(afterGut), DRUG);
        seg(xLiv, xEnd, wOf(arrives), wOf(arrives), DRUG);

        // the two barriers
        [[xGut, WALL], [xLiv, LIVER]].forEach(([x, col]) => {
            ctx.strokeStyle = col as string;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x as number, midY - maxH * 0.62);
            ctx.lineTo(x as number, midY + maxH * 0.62);
            ctx.stroke();
        });
        // drug travelling along, so the stream reads as a flow
        for (let k = 0; k < 9; k++) {
            const f = ((t * 0.22 + k / 9) % 1);
            const px = x0 + (xEnd - x0) * f;
            const h = px < xGut ? wOf(dose) : px < xLiv ? wOf(afterGut) : wOf(arrives);
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(px, midY + Math.sin(k * 2.1) * h * 0.25, Math.max(0.9, h * 0.1), 0, Math.PI * 2);
            ctx.fill();
        }

        const labY = midY + maxH * 0.62 + 12;
        if (labY <= artBase - 1) {
            outlineText(ctx, 'swallowed', x0, labY, 'bold 11px monospace', INK, 'left', 90);
            outlineText(ctx, 'gut wall', xGut, labY, 'bold 11px monospace', WALL, 'center', 86);
            outlineText(ctx, 'the liver', xLiv, labY, 'bold 11px monospace', LIVER, 'center', 86);
            outlineText(ctx, 'to the body', xEnd, labY, 'bold 11px monospace', DRUG, 'right', 96);
        }

        const rowY = (i: number) => artBase + 12 + i * LBL;
        if (fit >= 1) {
            outlineText(ctx, 'the width is the amount',
                safeRight / 2, rowY(0), 'bold 11px monospace', INK, 'center', safeRight - 24);
        }
        if (fit >= 2) {
            outlineText(ctx, liver < 40 ? 'the liver cuts more'
                : 'the gut wall cuts more',
                safeRight / 2, rowY(1), 'bold 11px monospace',
                liver < 40 ? LIVER : WALL, 'center', safeRight - 24);
        }

        outlineText(ctx, dose + ' mg x 90% x ' + liver + '%',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, '= ' + arrives.toFixed(1) + ' mg arrives',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', DRUG, 'center', safeRight - 30);

        fitText(ctx, arrives.toFixed(1) + ' mg arrives', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'Two tolls on one journey', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, share / 100)),
                caption: 'Share of the Dose Arriving',
                low: 'almost none',
                high: 'almost all',
                stops: [LOST, '#a5b4fc', DRUG] as [string, string, string],
            },
            note: 'A swallowed dose on its way to the body, drawn so the width of the stream is the'
                + ' amount: it narrows at the gut wall and again at the liver. ' + dose
                + ' mg leaves as ' + arrives.toFixed(1) + ' mg, which is ' + share.toFixed(0) + '%.',
        };
    };

    return (
        <LabCanvas
            title="What Arrives Is Not What You Swallowed"
            readout={({ raw }) => doseOf(raw) + ' mg swallowed'}
            controlLabel="Dose Swallowed"
            controlKey="p30Dose"
            controlMin={5}
            controlMax={500}
            controlInitial={30}
            controlDisplay={raw => doseOf(raw) + ' mg'}
            control2={{
                label: 'Share the Liver Lets Through',
                key: 'p30Liver',
                min: 1,
                max: 95,
                initial: 28,
                display: raw => liverOf(raw) + '%',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 2 Physics Complete!"
            completeSubtitle="How Do Medicines Reach the Right Place?"
            completeNote="Remove a toll, do not improve it!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
