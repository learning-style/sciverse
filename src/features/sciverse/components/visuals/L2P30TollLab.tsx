import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawLiver, drawStomach, drawIntestine, drawTablet } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The journey of a swallowed dose, drawn through the organs it actually passes: the
// tablet, the stomach, the folded gut, the liver, and out to the body.
//
// The arithmetic is the geometry. The pipe between one organ and the next is as THICK as
// the amount still travelling, so it is fat leaving the stomach, thinner leaving the gut
// and thinner again leaving the liver -- a learner sees that the liver's cut is the big
// one without reading a number. The shape stays the same at every dose, which is the
// lesson: the barriers set a share, so the stream scales rather than changing form.
//
// The organs are drawn from `organs.ts` and sized from the stage, so they shrink with it
// rather than crowding the writing above. Below about 34px of stage there is no room for
// a recognisable organ at all, and the scene falls back to the bare tapering pipe.
const DRUG = '#4338ca';
const LOST = '#cbd5e1';
const WALL = '#8a5a2b';
const LIVER = '#9a3412';
const LIVER_FILL = '#e9a989';
const GUT_FILL = '#fcd9bd';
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

        // the organs sit on one line, and the pipe between them is the amount still going
        const organs = artH >= 34;
        const midY = artTop + 2 + artH * (organs ? 0.44 : 0.42);
        const organH = Math.min(artH * 0.56, fullW * 0.22, 78);
        // the full-dose width, kept well under the organs so the stream runs through
        // them rather than swallowing them
        const maxH = organs ? Math.max(6, Math.min(artH * 0.30, organH * 0.48, 34))
            : Math.max(6, artH * 0.5);
        // the full width is the dose swallowed, so the two cuts can be seen at 5 mg as
        // well as at 500 -- which is the lesson, since the barriers set a share and not
        // an amount. The tablet is what grows with the dose.
        const wOf = (mg: number) => Math.max(1.5, maxH * mg / dose);
        const organW = organH * 0.92;

        const xTab = left + fullW * 0.05;
        const xSto = left + fullW * 0.19;
        const gutA = left + fullW * 0.36;
        const gutB = left + fullW * 0.58;
        const xLiv = left + fullW * 0.78;
        const xEnd = left + fullW * 0.99;

        const pipe = (xa: number, xb: number, mg: number, fill: string) => {
            const hh = wOf(mg);
            ctx.fillStyle = fill;
            ctx.fillRect(xa, midY - hh / 2, Math.max(0, xb - xa), hh);
        };

        if (organs) {
            // what the dose would have been, in pale, so each cut reads as a step down.
            // Only where the drug itself is drawn: a pale band through the gut would
            // read as a pipe running past the organ rather than through it.
            pipe(gutB, xEnd, dose, LOST);
            pipe(xSto, gutA, dose, DRUG);
            pipe(gutB, xLiv, afterGut, DRUG);
            pipe(xLiv, xEnd, arrives, DRUG);

            drawIntestine(ctx, gutA, midY - organH * 0.34, gutB - gutA, organH * 0.68,
                WALL, Math.max(3, organH * 0.13), 3);
            drawStomach(ctx, xSto, midY, organW * 0.9, organH * 0.9, GUT_FILL, WALL);
            drawLiver(ctx, xLiv, midY, organW * 1.38, organH * 0.82, LIVER_FILL, LIVER);
            const tw = organW * (0.30 + 0.22 * dose / 500);
            drawTablet(ctx, xTab, midY, tw, tw * 0.62, '#ffffff', INK);
        } else {
            pipe(xTab, xEnd, dose, LOST);
            pipe(xTab, gutA, dose, DRUG);
            pipe(gutA, xLiv, afterGut, DRUG);
            pipe(xLiv, xEnd, arrives, DRUG);
        }

        // drug travelling along, so the pipe reads as a flow rather than a bar chart
        for (let k = 0; k < 9; k++) {
            const f = ((t * 0.22 + k / 9) % 1);
            const px = xSto + (xEnd - xSto) * f;
            const h = px < gutA ? wOf(dose) : px < xLiv ? wOf(afterGut) : wOf(arrives);
            if (organs && px > gutA && px < gutB) continue;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(px, midY + Math.sin(k * 2.1) * h * 0.25, Math.max(0.9, h * 0.1), 0, Math.PI * 2);
            ctx.fill();
        }

        // Four names will not share a 240px line: 'the liver' and 'to the body' overlap
        // by 23px there, and the three that remain are left 2.5px apart. Each name's
        // centre is fixed by the organ it belongs to, so the only thing that can give is
        // the names themselves -- short ones on a narrow panel, and the note says where
        // the stream is going.
        const CH = 6.6;                 // one character of 11px monospace
        const roomy = safeRight >= 330;
        const liverName = roomy ? 'the liver' : 'liver';
        // 'to the body' is right-aligned at the end of the stream, so it needs its own
        // width, half the liver's name and a gap between them. At 768px wide that comes
        // to 110px against the 90px there is, and the two print over each other.
        const destFits = xEnd - xLiv >= (11 + liverName.length / 2) * CH + 8;
        const labY = midY + (organs ? organH * 0.62 : maxH * 0.62) + 12;
        if (labY <= artBase - 1) {
            outlineText(ctx, 'stomach', xSto, labY, 'bold 11px monospace', WALL, 'center', 86);
            outlineText(ctx, roomy ? 'gut wall' : 'gut', (gutA + gutB) / 2, labY,
                'bold 11px monospace', WALL, 'center', 86);
            outlineText(ctx, liverName, xLiv, labY,
                'bold 11px monospace', LIVER, 'center', 86);
            if (destFits) {
                outlineText(ctx, 'to the body', xEnd, labY, 'bold 11px monospace', DRUG, 'right', 96);
            }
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
            note: 'A swallowed tablet on its way through the stomach, the gut and the liver, with the'
                + ' stream between them drawn so its width is the amount still going. ' + dose
                + ' mg leaves as ' + arrives.toFixed(1) + ' mg, which is ' + share.toFixed(0) + '%.',
        };
    };

    return (
        <LabCanvas
            title="How Much of a Tablet Arrives"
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
