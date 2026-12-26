import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawWheatEar, drawLadybird } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The ear with its aphids on it, the ladybird that eats them, and the two sums side by
// side as bars. Whichever bar is taller is the decision, so a learner who only looks has
// still been told -- and the ladybird is drawn only while the field is not being sprayed,
// which is the cost that appears in neither bar.
const SPRAY = 25;              // pounds a hectare to spray
const PER_APHID_T = 0.030;     // tonnes a hectare lost per aphid per ear
const INK = '#0f172a';
const EAR = '#fde68a';         // pale, drawing only
const EAR_INK = '#b45309';     // brightness 0.41
const APHID = '#15803d';       // brightness 0.35
const SPRAY_COL = '#475569';   // brightness 0.33
const BUG = '#9f1239';         // brightness 0.25
const MUTED = '#475569';

const aphidsOf = (dial: number): number => Math.max(0, Math.min(20, Math.round(dial)));
const priceOf = (dial: number): number => Math.max(50, Math.min(400, Math.round(dial / 25) * 25));

export const L2B34ThresholdLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const aphids = aphidsOf(raw);
        const price = priceOf(raw2);
        const perAphid = PER_APHID_T * price;           // pounds per aphid per ear
        const damage = aphids * perAphid;
        const threshold = SPRAY / perAphid;
        const worth = damage > SPRAY;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = artBottom - artTop;
        const roomy = band >= 24;
        const fit = roomy ? Math.max(0, Math.min(1, Math.floor((band - 24) / LBL))) : 0;
        const artH = Math.max(2, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        if (roomy) {
            // the ear on the left, the two money bars on the right
            const earX = left + fullW * 0.20;
            const earH = Math.min(artH * 0.80, 220);
            const earBase = artTop + 2 + (artH - earH) / 2 + earH;
            const earW = Math.min(fullW * 0.26, 82);
            drawWheatEar(ctx, earX, earBase, earW, earH, EAR, EAR_INK);

            // the aphids, on the ear, one drawn per aphid -- so the dial is countable
            const ar = Math.max(2, Math.min(earW * 0.07, 5));
            ctx.fillStyle = APHID;
            for (let i = 0; i < aphids; i++) {
                const side = i % 2 ? 1 : -1;
                const row = Math.floor(i / 2);
                const y = earBase - earH * (0.96 - row * 0.052);
                ctx.beginPath();
                ctx.ellipse(earX + side * earW * (0.30 + (i % 4) * 0.055), y,
                    ar * 1.25, ar, side * 0.4, 0, Math.PI * 2);
                ctx.fill();
            }
            // the ladybird, present only while nobody has sprayed
            if (!worth) {
                drawLadybird(ctx, earX + earW * 0.08, earBase - earH * 0.26,
                    Math.max(5, Math.min(earW * 0.20, 13)), '#f87171', BUG);
            }

            const barsX = left + fullW * 0.56;
            const barsW = fullW * 0.40;
            const barW = Math.min(barsW * 0.34, 54);
            const barBase = earBase;
            // scaled to whichever bar is taller, because the comparison is the whole
            // point and a fixed scale set by the dial's maximum left both bars as
            // slivers at the settings a learner actually starts on
            const topGbp = Math.max(SPRAY, damage) * 1.25;
            const scale = (earH - 22) / topGbp;
            const dmgX = barsX + barsW * 0.28;
            const sprX = barsX + barsW * 0.72;
            const column = (cx: number, gbp: number, colour: string) => {
                const h = Math.max(2, gbp * scale);
                ctx.fillStyle = colour;
                ctx.fillRect(cx - barW / 2, barBase - h, barW, h);
                return barBase - h;
            };
            const dTop = column(dmgX, damage, APHID);
            const sTop = column(sprX, SPRAY, SPRAY_COL);
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(barsX, barBase);
            ctx.lineTo(barsX + barsW, barBase);
            ctx.stroke();

            outlineText(ctx, 'damage', dmgX, dTop - 7, 'bold 11px monospace',
                APHID, 'center', barsW * 0.5);
            outlineText(ctx, 'the spray', sprX, sTop - 7, 'bold 11px monospace',
                SPRAY_COL, 'center', barsW * 0.5);
            outlineText(ctx, aphids + ' on this ear', earX, earBase + 12,
                'bold 11px monospace', INK, 'center', fullW * 0.40);

            if (fit >= 1) {
                outlineText(ctx, worth ? 'spray: the damage is worth more'
                    : 'do not spray: the damage is less',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    worth ? EAR_INK : APHID, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, 'damage £' + damage.toFixed(0) + ' of £' + SPRAY,
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'spray above ' + threshold.toFixed(1) + ' aphids',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', EAR_INK, 'center', safeRight - 30);

        fitText(ctx, '£' + damage.toFixed(0) + ' of grain a hectare', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'one ear, one hectare of wheat', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                // The bar used to repeat the first dial -- aphids, from none to twenty --
                // which says how big and never says what to do, and this lesson is a
                // decision. It now measures the damage against the GBP 25 spray, so the
                // break-even sits at the MIDDLE of the bar and both dials move it: more
                // aphids push right, and so does a higher grain price.
                fraction: Math.max(0, Math.min(1, damage / (2 * SPRAY))),
                caption: 'What the Spray Is Worth',
                low: 'spraying loses',
                high: 'spraying pays',
                stops: ['#d1fae5', '#fcd34d', EAR_INK] as [string, string, string],
            },
            note: 'One ear of wheat with its aphids, and the two costs next to it: what the '
                + 'aphids are drinking, against what a spray would cost. The taller bar is '
                + 'the decision, and the ladybird leaves when you spray.',
        };
    };

    return (
        <LabCanvas
            title="An Ear of Wheat and Its Aphids"
            readout={({ raw }) => aphidsOf(raw) + ' aphids on each ear'}
            controlLabel="Aphids on Each Ear"
            controlKey="thrAphids"
            controlMin={0}
            controlMax={20}
            controlInitial={2}
            controlDisplay={raw => aphidsOf(raw) + ' aphids'}
            control2={{
                label: 'What the Grain Sells For',
                key: 'thrPrice',
                min: 50,
                max: 400,
                initial: 200,
                step: 25,
                display: raw => '£' + priceOf(raw) + ' a tonne',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do Farms Feed a Growing World?"
            completeNote="Every input has a point where it stops helping!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
