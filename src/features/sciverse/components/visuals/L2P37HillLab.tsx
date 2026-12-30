import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The hill with its lake on top, drawn in section: the upper lake, the hill, the lower
// lake, and the drop between the two water surfaces marked -- because that difference is
// the only part that does any work. The lake's width follows the water dial and the
// hill's height follows the other, so the picture carries both factors of the
// multiplication and the gauge carries their product.
const PER_MT_M = 2722.2;     // kWh stored per million tonnes per metre of lift
const HOME = 10;             // kWh in one home's evening
const INK = '#0f172a';
const WATER = '#0369a1';
const WATER_PALE = '#bae6fd';
const ROCK = '#a8a29e';
const ROCK_INK = '#44403c';
const MUTED = '#475569';

const dropOf = (dial: number): number =>
    Math.max(20, Math.min(500, Math.round(dial / 10) * 10));
const waterOf = (dial: number): number =>
    Math.max(0.1, Math.min(10, Math.round(dial * 10) / 10));

export const L2P37HillLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const drop = dropOf(raw);
        const water = waterOf(raw2);
        // round what is printed before anything is derived from it
        const kwh = Math.round(water * drop * PER_MT_M);
        const homes = Math.round(kwh / HOME);
        const gwh = Math.round(kwh / 1000) / 1000;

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

        if (roomy && avail >= 60) {
            // from the floor up: the lower lake, then the hill, then the upper lake,
            // then whatever is left for the label above it
            const groundY = artBase - 4;
            const lowH = Math.max(6, Math.min(avail * 0.11, 18));
            const lowTop = groundY - lowH;
            // 32 reserves the upper lake AND the label that sits above it; at 16 the
            // label was clamped down onto the lake it was naming
            const headroom = 32;
            const hillMax = avail - lowH - headroom;
            const hillH = Math.max(14, hillMax * (0.26 + 0.74 * (drop - 20) / 480));
            const hillTop = lowTop - hillH;
            const lakeH = Math.max(4, Math.min(hillH * 0.22, 14));
            const lakeW = Math.max(14, fullW * (0.14 + 0.44 * (water - 0.1) / 9.9));

            // the lower lake, which is where the water comes from and goes back to
            ctx.fillStyle = WATER_PALE;
            ctx.fillRect(left, lowTop, fullW, lowH);
            ctx.strokeStyle = WATER;
            ctx.lineWidth = 1.2;
            ctx.strokeRect(left, lowTop, fullW, lowH);

            // the hill, as a flat-topped mound wide enough to carry its lake
            const topHalf = lakeW / 2 + 10;
            const cx = left + fullW * 0.46;
            ctx.fillStyle = ROCK;
            ctx.beginPath();
            ctx.moveTo(Math.max(left, cx - topHalf - hillH * 0.75), lowTop);
            ctx.lineTo(cx - topHalf, hillTop);
            ctx.lineTo(cx + topHalf, hillTop);
            ctx.lineTo(Math.min(left + fullW, cx + topHalf + hillH * 0.75), lowTop);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = ROCK_INK;
            ctx.lineWidth = 1.4;
            ctx.stroke();

            // the upper lake, sitting in the flat top
            ctx.fillStyle = WATER_PALE;
            ctx.fillRect(cx - lakeW / 2, hillTop - lakeH, lakeW, lakeH);
            ctx.strokeStyle = WATER;
            ctx.lineWidth = 1.4;
            ctx.strokeRect(cx - lakeW / 2, hillTop - lakeH, lakeW, lakeH);

            // the drop: measured surface to surface, which is the whole point
            const dx = Math.min(left + fullW - 6, cx + topHalf + hillH * 0.75 + 12);
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1;
            ctx.setLineDash([3, 3]);
            ctx.beginPath();
            ctx.moveTo(cx + lakeW / 2, hillTop - lakeH + 1);
            ctx.lineTo(dx, hillTop - lakeH + 1);
            ctx.moveTo(left + fullW * 0.6, lowTop + 1);
            ctx.lineTo(dx, lowTop + 1);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.strokeStyle = INK;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(dx, hillTop - lakeH + 1);
            ctx.lineTo(dx, lowTop + 1);
            ctx.moveTo(dx - 3, hillTop - lakeH + 5);
            ctx.lineTo(dx, hillTop - lakeH + 1);
            ctx.lineTo(dx + 3, hillTop - lakeH + 5);
            ctx.moveTo(dx - 3, lowTop - 3);
            ctx.lineTo(dx, lowTop + 1);
            ctx.lineTo(dx + 3, lowTop - 3);
            ctx.stroke();

            outlineText(ctx, water + ' Mt of water', cx,
                Math.max(artTop + 11, hillTop - lakeH - 6), 'bold 11px monospace',
                WATER, 'center', Math.min(fullW * 0.72, 150));
            if (lowH >= 14) {
                outlineText(ctx, 'the lower lake', left + 5, lowTop + lowH - 4,
                    'bold 11px monospace', WATER, 'left', fullW * 0.52);
            }
            // on the rock itself: the gap beside the dimension line is only 12px
            // wide, and a label squeezed into it hits the 8px floor and spills back
            // over the hill. The hill at mid height is always wider than the string.
            const rockRoom = topHalf * 2 + hillH * 0.75 - 8;
            if (hillH >= 34 && rockRoom >= 70) {
                outlineText(ctx, drop + ' m drop', cx, (hillTop + lowTop) / 2 + 4,
                    'bold 11px monospace', ROCK_INK, 'center', rockRoom);
            }
            if (fit >= 1) {
                outlineText(ctx, 'the drop is lake to lake', safeRight / 2,
                    artBase + 13, 'bold 11px monospace', MUTED, 'center',
                    safeRight - 24);
            }
        }

        outlineText(ctx, water + ' Mt x ' + drop + ' m', safeRight / 2,
            stageBottom - 34, 'bold 12px monospace', WATER, 'center', safeRight - 30);
        outlineText(ctx, 'stores ' + gwh + ' GWh', safeRight / 2, stageBottom - 14,
            'bold 12px monospace', INK, 'center', safeRight - 30);

        fitText(ctx, homes.toLocaleString() + ' homes for an evening', safeRight / 2,
            94, safeRight - 24, 16);
        fitText(ctx, 'each home uses 10 kWh', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, kwh / 13611000)),
                caption: 'Energy in the Upper Lake',
                low: "a town's evening",
                high: 'a million homes',
                stops: ['#bae6fd', '#38bdf8', WATER] as [string, string, string],
            },
            note: 'A hill with a lake on top of it, and the lower lake the water is pumped '
                + 'up from. The drop is measured from one lake to the other, because '
                + 'only that difference does any work.',
        };
    };

    return (
        <LabCanvas
            title="How Big a Lake You Need"
            readout={({ raw }) => '1 kg up ' + dropOf(raw) + ' m = '
                + Math.round(dropOf(raw) * 9.8) + ' J'}
            controlLabel="How High the Lake Is"
            controlKey="hillDrop"
            controlMin={20}
            controlMax={500}
            controlInitial={500}
            controlStep={10}
            controlDisplay={raw => dropOf(raw) + ' m'}
            control2={{
                label: 'How Much Water Is Up There',
                key: 'hillWater',
                min: 0.1,
                max: 10,
                initial: 6.7,
                step: 0.1,
                display: raw => waterOf(raw) + ' Mt',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do We Store Energy for Later?"
            completeNote="Gravity is a weak store!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
