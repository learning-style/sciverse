import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The pipe between the two lakes, with the lesson's finding true by construction: the
// head PAID going up is drawn above the upper lake's surface and the head COLLECTED
// coming down is drawn below it, both from the same friction band, so one pipe is
// visibly charged on both journeys. Those two bars are the numerator and denominator of
// the round trip, and the eye compares them without being told to.
const HF_FULL = 25;          // metres of head the pipe eats at full flow
const MACHINE = 0.9025;      // motor x generator, 0.95 each, the ceiling before friction
const INK = '#0f172a';
const WATER = '#0369a1';
const WATER_PALE = '#bae6fd';
const ROCK = '#a8a29e';
const LOSS = '#b45309';
const GOOD = '#15803d';
const MUTED = '#475569';

const shareOf = (dial: number): number =>
    Math.max(10, Math.min(100, Math.round(dial / 5) * 5));
const dropOf = (dial: number): number =>
    Math.max(100, Math.min(600, Math.round(dial / 25) * 25));

export const L3P37PipeLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const share = shareOf(raw);
        const drop = dropOf(raw2);
        // friction grows with the SQUARE of the flow while power grows only with it
        const hf = Math.round(HF_FULL * (share / 100) * (share / 100) * 100) / 100;
        const paid = Math.round((drop + hf) * 10) / 10;
        const got = Math.round((drop - hf) * 10) / 10;
        // derive the verdict from the two numbers the canvas prints, not from the raw
        const trip = Math.round((got / paid) * MACHINE * 1000) / 10;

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

        if (roomy && avail >= 64) {
            const baseY = artBase - 4;
            const headroom = 14;
            const tall = Math.max(24, avail - headroom);
            // the picture is scaled to the BIGGEST head the dial can ask for, so the
            // drop does not silently clamp at the top of the range
            const px = tall / (600 + HF_FULL);
            const upperY = baseY - drop * px;
            const lakeH = Math.max(4, Math.min(tall * 0.07, 12));
            const barW = Math.max(10, Math.min(fullW * 0.12, 30));

            // the two lakes and the hill between them
            ctx.fillStyle = ROCK;
            ctx.beginPath();
            ctx.moveTo(left, baseY);
            ctx.lineTo(left + fullW * 0.30, upperY);
            ctx.lineTo(left + fullW * 0.62, upperY);
            ctx.lineTo(left + fullW * 0.62, baseY);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1.2;
            ctx.stroke();
            ctx.fillStyle = WATER_PALE;
            ctx.fillRect(left + fullW * 0.32, upperY - lakeH, fullW * 0.26, lakeH);
            ctx.strokeStyle = WATER;
            ctx.lineWidth = 1.3;
            ctx.strokeRect(left + fullW * 0.32, upperY - lakeH, fullW * 0.26, lakeH);
            ctx.fillStyle = WATER_PALE;
            ctx.fillRect(left, baseY - lakeH, fullW * 0.30, lakeH);
            ctx.strokeStyle = WATER;
            ctx.strokeRect(left, baseY - lakeH, fullW * 0.30, lakeH);

            // the pipe, running down the slope from one lake to the other
            ctx.strokeStyle = WATER;
            ctx.lineWidth = Math.max(3, Math.min(barW * 0.3, 8));
            ctx.beginPath();
            ctx.moveTo(left + fullW * 0.33, upperY - 1);
            ctx.lineTo(left + fullW * 0.30, upperY);
            ctx.lineTo(left + fullW * 0.04, baseY - lakeH);
            ctx.stroke();

            // the two bars: what is PAID going up and what is COLLECTED coming down,
            // both measured from the lower lake, with the friction band on each
            const bx = left + fullW - barW - 4;
            const cx = bx - barW - 10;
            const paidTop = baseY - paid * px;
            const gotTop = baseY - got * px;
            ctx.fillStyle = WATER_PALE;
            ctx.fillRect(cx - barW, paidTop, barW, baseY - paidTop);
            ctx.fillStyle = LOSS;
            ctx.fillRect(cx - barW, paidTop, barW, Math.max(1.5, hf * px));
            ctx.strokeStyle = WATER;
            ctx.lineWidth = 1.2;
            ctx.strokeRect(cx - barW, paidTop, barW, baseY - paidTop);

            ctx.fillStyle = WATER_PALE;
            ctx.fillRect(bx, gotTop, barW, baseY - gotTop);
            ctx.fillStyle = LOSS;
            ctx.fillRect(bx, upperY, barW, Math.max(1.5, hf * px));
            ctx.strokeStyle = WATER;
            ctx.strokeRect(bx, gotTop, barW, baseY - gotTop);

            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(left, baseY);
            ctx.lineTo(left + fullW, baseY);
            ctx.stroke();

            const clear = Math.max(40, cx - barW - left - 8);
            outlineText(ctx, 'the upper lake', left + clear / 2,
                Math.max(artTop + 11, upperY - lakeH - 6), 'bold 11px monospace',
                WATER, 'center', clear);
            if (fit >= 1) {
                outlineText(ctx, 'paid ' + paid + ' m, got ' + got + ' m',
                    safeRight / 2, artBase + 13, 'bold 11px monospace', INK,
                    'center', safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, 'the loss is the same pipe', safeRight / 2,
                    artBase + 28, 'bold 11px monospace', LOSS, 'center',
                    safeRight - 24);
            }
        }

        outlineText(ctx, 'friction ' + hf + ' m, both ways', safeRight / 2,
            stageBottom - 34, 'bold 12px monospace', LOSS, 'center', safeRight - 30);
        outlineText(ctx, got + ' / ' + paid + ' x 0.9025', safeRight / 2,
            stageBottom - 14, 'bold 12px monospace', INK, 'center', safeRight - 30);

        fitText(ctx, trip + '% comes back', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'of the electricity put in', safeRight / 2, 118,
            safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, (trip - 50) / 42)),
                caption: 'Electricity Returned',
                low: '54%: half lost',
                high: '90%: the machines',
                stops: [LOSS, '#fcd34d', GOOD] as [string, string, string],
            },
            note: 'The two lakes and the pipe between them, with the head paid going up and '
                + 'the head collected coming down drawn as two bars. The loss marked on '
                + 'each is the same pipe, charged once on each journey.',
        };
    };

    return (
        <LabCanvas
            title="The Pipe Between Two Lakes"
            readout={({ raw }) => 'friction goes as flow²: ' + shareOf(raw) + '%'}
            controlLabel="How Hard the Station Is Working"
            controlKey="pipeShare"
            controlMin={10}
            controlMax={100}
            controlInitial={100}
            controlStep={5}
            controlDisplay={raw => shareOf(raw) + '% of full power'}
            control2={{
                label: 'The Drop Between the Lakes',
                key: 'pipeDrop',
                min: 100,
                max: 600,
                initial: 500,
                step: 25,
                display: raw => dropOf(raw) + ' m',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do We Store Energy for Later?"
            completeNote="The pipe is paid twice!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
