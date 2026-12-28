import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The contact tank at the works, water running left to right. The chlorine added is one
// column at the inlet, split into the part the water EATS and the part LEFT OVER -- and
// only the left-over part is drawn again at the outlet. Drawing the same bar twice, with
// the eaten piece missing the second time, makes 'dose = demand + residual' true by
// construction instead of asserted underneath the picture.
const CUBIC = 7500;            // m3 a day, L2P36's town
const MAX_DOSE = 6.5;          // the two dials' largest sum, for the column's scale
const INK = '#0f172a';
const WATER = '#0369a1';       // brightness 0.32
const WATER_PALE = '#bae6fd';
const EATEN = '#b45309';       // brightness 0.36 -- the chlorine the water takes
const LEFT = '#15803d';        // brightness 0.35 -- the chlorine that still works
const WALL = '#475569';

const demandOf = (dial: number): number =>
    Math.max(0.5, Math.min(5, Math.round(dial * 2) / 2));
const residualOf = (dial: number): number =>
    Math.max(0.2, Math.min(1.5, Math.round(dial * 10) / 10));

export const L2C36TankLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const demand = demandOf(raw);
        const residual = residualOf(raw2);
        // round to the dose the canvas prints, then weigh THAT, so the kilograms on
        // screen are the printed dose times the printed volume
        const dose = Math.round((demand + residual) * 10) / 10;
        const kg = Math.round(dose * CUBIC / 1000);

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
        const avail = artBase - artTop - 4;

        if (roomy && avail >= 54) {
            const tankBase = artBase - 16;
            const tankH = Math.max(18, Math.min(avail * 0.42, 86));
            const tankTop = tankBase - tankH;
            const tankX = left + fullW * 0.16;
            const tankW = fullW * 0.68;
            const colW = Math.max(12, Math.min(fullW * 0.13, 42));
            // the columns are on one fixed scale, so the eaten block really is four
            // times the size at 4.0 mg/L that it is at 1.0
            const colRoom = Math.max(14, tankTop - artTop - 20);
            const pxPerMg = colRoom / MAX_DOSE;

            // the tank, with water in it
            ctx.fillStyle = WATER_PALE;
            ctx.fillRect(tankX, tankTop, tankW, tankH);
            ctx.strokeStyle = WALL;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(tankX, tankTop);
            ctx.lineTo(tankX, tankBase);
            ctx.lineTo(tankX + tankW, tankBase);
            ctx.lineTo(tankX + tankW, tankTop);
            ctx.stroke();
            // the flow through it
            ctx.strokeStyle = WATER;
            ctx.lineWidth = 1.4;
            [0.3, 0.6].forEach(f => {
                const y = tankTop + tankH * f;
                ctx.beginPath();
                ctx.moveTo(tankX + 6, y);
                ctx.lineTo(tankX + tankW - 10, y);
                ctx.lineTo(tankX + tankW - 16, y - 4);
                ctx.moveTo(tankX + tankW - 10, y);
                ctx.lineTo(tankX + tankW - 16, y + 4);
                ctx.stroke();
            });

            // the dose going in: eaten at the bottom, left over on top
            const inX = tankX + tankW * 0.12;
            const eatenPx = demand * pxPerMg;
            const leftPx = residual * pxPerMg;
            ctx.fillStyle = EATEN;
            ctx.fillRect(inX - colW / 2, tankTop - eatenPx, colW, eatenPx);
            ctx.fillStyle = LEFT;
            ctx.fillRect(inX - colW / 2, tankTop - eatenPx - leftPx, colW, leftPx);
            ctx.strokeStyle = INK;
            ctx.lineWidth = 1.2;
            ctx.strokeRect(inX - colW / 2, tankTop - eatenPx - leftPx, colW, eatenPx + leftPx);

            // and what is still there at the outlet: the left-over part alone
            const outX = tankX + tankW * 0.86;
            ctx.fillStyle = LEFT;
            ctx.fillRect(outX - colW / 2, tankTop - leftPx, colW, leftPx);
            ctx.strokeStyle = INK;
            ctx.strokeRect(outX - colW / 2, tankTop - leftPx, colW, leftPx);

            if (eatenPx >= 13) {
                outlineText(ctx, 'eaten ' + demand.toFixed(1), inX,
                    tankTop - eatenPx / 2 + 4, 'bold 11px monospace', '#ffffff',
                    'center', colW + 34);
            }
            outlineText(ctx, 'added ' + dose.toFixed(1) + ' mg/L', inX,
                tankTop - eatenPx - leftPx - 5, 'bold 11px monospace', INK, 'center',
                fullW * 0.46);
            outlineText(ctx, 'left ' + residual.toFixed(1) + ' mg/L', outX,
                tankTop - leftPx - 5, 'bold 11px monospace', LEFT, 'center', fullW * 0.44);
            outlineText(ctx, 'the contact tank', tankX + tankW / 2, tankBase + 12,
                'bold 11px monospace', WALL, 'center', fullW * 0.62);

            if (fit >= 1) {
                outlineText(ctx, kg + ' kg of chlorine a day',
                    safeRight / 2, artBase + 13, 'bold 11px monospace', EATEN, 'center',
                    safeRight - 24);
            }
        }

        outlineText(ctx, demand.toFixed(1) + ' + ' + residual.toFixed(1)
            + ' = ' + dose.toFixed(1) + ' mg/L', safeRight / 2, stageBottom - 34,
            'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'x 7,500 m³ = ' + kg + ' kg a day',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', EATEN, 'center',
            safeRight - 30);

        fitText(ctx, 'dose ' + dose.toFixed(1) + ' mg/L', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'the eaten part protects nothing', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, dose / MAX_DOSE)),
                caption: 'Chlorine the Works Must Add',
                low: '0 mg/L added',
                high: '6.5 mg/L added',
                stops: [LEFT, '#fcd34d', EATEN] as [string, string, string],
            },
            note: 'The contact tank at a water works: water is flowing left to right, '
                + 'the column going in is the chlorine added, split into what the water '
                + 'eats and what is left over. Only the left-over part reaches the '
                + 'outlet.',
        };
    };

    return (
        <LabCanvas
            title="Chlorine in a Contact Tank"
            readout={({ raw }) => 'the water eats ' + demandOf(raw).toFixed(1) + ' mg/L'}
            controlLabel="How Much the Water Eats"
            controlKey="tankDemand"
            controlMin={0.5}
            controlMax={5}
            controlInitial={1}
            controlStep={0.5}
            controlDisplay={raw => demandOf(raw).toFixed(1) + ' mg/L'}
            control2={{
                label: 'Residual Wanted',
                key: 'tankResidual',
                min: 0.2,
                max: 1.5,
                initial: 0.5,
                step: 0.1,
                display: raw => residualOf(raw).toFixed(1) + ' mg/L',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do We Make Water Safe to Drink?"
            completeNote="Only what survives the demand can kill anything!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
