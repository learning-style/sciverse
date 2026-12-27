import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';
import { drawSun, drawLeafyPlant } from './objects';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// One square metre of field under the sun, seen from the side. The arrow coming down is
// the net radiation; the season's water is drawn as a column whose height IS the depth in
// millimetres, split into the part the rain brings and the part the farmer must find.
// Drawing the two parts on one column makes the lesson's amplification true by
// construction: the rain's block never moves, so every extra millimetre of demand lands
// on the farmer's block and nowhere else.
const MJ_PER_MM = 2.4;         // L2B5's 2,400 J/g, as MJ to evaporate 1 mm from 1 m2
const RAIN = 250;              // mm a season, L2P34's figure
const EFF = 0.9;               // drip, L2P34's figure
const ALLOC = 500000;          // m3 of allocation, L2P34's figure
// the most the two dials can ask the farmer for: 16 MJ across 180 days is 1,201 mm
// of demand, less the 250 the rain brings. The gauge was scaled to 500 and so sat
// pinned at full for every setting above it.
const MAX_FIND = 950;
const INK = '#0f172a';
const SUNC = '#f59e0b';
const SUN_INK = '#92400e';     // brightness 0.29 -- the words
const WATER = '#2563eb';       // brightness 0.35 -- the farmer's share
const RAINC = '#93c5fd';       // pale -- the rain's share, a fill only
const RAIN_INK = '#1e40af';    // brightness 0.35
const LEAF = '#15803d';
const SOIL = '#78716c';

const mjOf = (dial: number): number => Math.max(4, Math.min(16, Math.round(dial * 2) / 2));
const daysOf = (dial: number): number => Math.max(60, Math.min(180, Math.round(dial / 5) * 5));

export const L3P34DemandLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const mj = mjOf(raw);
        const days = daysOf(raw2);
        // Round to the millimetres the canvas prints, THEN divide, so a reader checking
        // the arithmetic on screen gets the answer that is on screen.
        const perDay = Math.round((mj / MJ_PER_MM) * 100) / 100;
        const need = Math.round(perDay * days);
        const fromFarmer = Math.max(0, need - RAIN);
        const pump = Math.round(fromFarmer / EFF);
        const hectares = pump > 0 ? Math.round(ALLOC / (pump * 10)) : 0;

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

        if (roomy && avail >= 50) {
            const groundY = artBase - 16;
            const colW = Math.max(16, Math.min(fullW * 0.17, 64));
            const colX = left + fullW * 0.70;
            // The column is a DEPTH on a fixed scale, so the bar grows with the dial
            // instead of being renormalised. The scale reaches 1,200 mm, which is the
            // most the two dials can ask for, so the column is never silently clamped.
            const topRoom = groundY - artTop - 18;
            const pxPerMm = topRoom / 1200;
            // the rain block is the rain the crop USES, so in a short cool season the
            // column is the need and not a 250 mm block taller than the need itself
            const rainUsed = Math.min(RAIN, need);
            const rainH = rainUsed * pxPerMm;
            const farmH = fromFarmer * pxPerMm;

            ctx.strokeStyle = SOIL;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(left, groundY);
            ctx.lineTo(left + fullW, groundY);
            ctx.stroke();

            // the sun and the energy arriving, drawn as an arrow whose length is the dial
            const sunR = Math.max(7, Math.min(avail * 0.09, 20));
            const sunX = left + fullW * 0.16;
            const sunY = artTop + sunR + 4;
            drawSun(ctx, sunX, sunY, sunR, SUNC, SUN_INK);
            const rayTop = sunY + sunR + 6;
            const rayLen = Math.max(10, (groundY - 26 - rayTop) * (mj / 16));
            ctx.strokeStyle = SUN_INK;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(sunX, rayTop);
            ctx.lineTo(sunX, rayTop + rayLen);
            ctx.lineTo(sunX - 5, rayTop + rayLen - 7);
            ctx.moveTo(sunX, rayTop + rayLen);
            ctx.lineTo(sunX + 5, rayTop + rayLen - 7);
            ctx.stroke();

            // the crop the energy lands on
            const plantH = Math.max(14, Math.min(groundY - rayTop - 14, avail * 0.34));
            drawLeafyPlant(ctx, sunX, groundY, Math.max(14, colW * 0.9), plantH, LEAF, SOIL);

            // the season's water as one column: rain at the bottom, farmer's share above
            ctx.fillStyle = RAINC;
            ctx.fillRect(colX - colW / 2, groundY - rainH, colW, rainH);
            ctx.fillStyle = WATER;
            ctx.fillRect(colX - colW / 2, groundY - rainH - farmH, colW, farmH);
            ctx.strokeStyle = INK;
            ctx.lineWidth = 1.4;
            ctx.strokeRect(colX - colW / 2, groundY - rainH - farmH, colW, rainH + farmH);

            outlineText(ctx, mj.toFixed(1) + ' MJ a day', sunX, groundY + 13,
                'bold 11px monospace', SUN_INK, 'center', fullW * 0.46);
            if (rainH >= 13) {
                outlineText(ctx, 'rain ' + rainUsed, colX, groundY - rainH / 2 + 4,
                    'bold 11px monospace', RAIN_INK, 'center', colW + 26);
            }
            if (farmH >= 13) {
                outlineText(ctx, 'pump ' + fromFarmer, colX, groundY - rainH - farmH / 2 + 4,
                    'bold 11px monospace', '#ffffff', 'center', colW + 26);
            }
            outlineText(ctx, 'water for the season', colX, groundY - rainH - farmH - 7,
                'bold 11px monospace', INK, 'center', fullW * 0.80);

            if (fit >= 1) {
                outlineText(ctx, fromFarmer === 0 ? 'the rain covers the crop'
                    : hectares + ' hectares on the allocation',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    fromFarmer === 0 ? LEAF : INK, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, mj.toFixed(1) + ' / 2.4 = ' + perDay.toFixed(2) + ' mm a day',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'x ' + days + ' days = ' + need + ' mm',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', WATER, 'center', safeRight - 30);

        fitText(ctx, 'crop needs ' + need + ' mm of water', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, '1 mm of water takes 2.4 MJ', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, fromFarmer / MAX_FIND)),
                caption: 'What the Farmer Must Find',
                low: '0 mm to pump',
                high: MAX_FIND + ' mm to pump',
                stops: [LEAF, '#fcd34d', WATER] as [string, string, string],
            },
            note: 'One square metre of field under the sun: the energy arriving has to go '
                + 'somewhere, and evaporating water is the easiest route. The column is '
                + "the season's water as a depth, rain at the bottom and pumping above.",
        };
    };

    return (
        <LabCanvas
            title="A Field Under a Summer Sun"
            readout={({ raw }) => (mjOf(raw) / MJ_PER_MM).toFixed(2) + ' mm a day'}
            controlLabel="Energy Arriving"
            controlKey="demandMj"
            controlMin={4}
            controlMax={16}
            controlInitial={9}
            controlStep={0.5}
            controlDisplay={raw => mjOf(raw).toFixed(1) + ' MJ a day'}
            control2={{
                label: 'Days in the Season',
                key: 'demandDays',
                min: 60,
                max: 180,
                initial: 120,
                step: 5,
                display: raw => daysOf(raw) + ' days',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Farms Feed a Growing World?"
            completeNote="The sky set the demand, not the crop!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
