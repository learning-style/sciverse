import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawLeafyPlant } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The root zone of one hectare, with the salt the irrigation water left behind drawn in
// it. Water arrives at the top and leaves as vapour; the salt cannot follow, so the
// grains only ever accumulate. The crop beside the field is the verdict -- it greens,
// yellows and goes bare -- because that is what a farmer actually sees.
const WATER_M3 = 3640;         // m3 a hectare a year, L2P34's sprinkler farm
const SOIL_T = 8400;           // tonnes of soil in the top 60 cm of a hectare
const DRAIN_MGL = 2500;        // what the drainage may carry before the crop suffers
const STRESS = 0.20;           // per cent of the soil's mass at which a crop struggles
const BARE = 0.40;             // and at which nothing grows
const INK = '#0f172a';
const SOIL = '#78350f';        // brightness 0.27
const SOIL_FILL = '#e7d5c0';
const SALT = '#64748b';        // the grains -- drawing only
const VAPOUR = '#93c5fd';      // pale, drawing only
const WATER_INK = '#1d4ed8';   // brightness 0.42
const OK = '#15803d';          // brightness 0.35
const BAD = '#b45309';         // brightness 0.41
const LEAF_OK = '#86efac';
const LEAF_BAD = '#fde68a';

const saltOf = (dial: number): number => Math.max(100, Math.min(1500, Math.round(dial / 50) * 50));
const yearsOf = (dial: number): number => Math.max(1, Math.min(30, Math.round(dial)));

export const L2C34SaltLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const mgl = saltOf(raw);
        const years = yearsOf(raw2);
        const perYear = WATER_M3 * mgl / 1000;          // kg of salt a hectare a year
        const total = perYear * years;                  // kg
        const share = total / (SOIL_T * 1000) * 100;    // per cent of the soil's mass
        const leach = mgl / DRAIN_MGL;
        const ceiling = Math.max(0, 1 - leach);
        const dying = share >= BARE;
        const stressed = share >= STRESS;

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
            // the root zone takes the lower half, the air above it the upper
            const zoneTop = artTop + 2 + Math.max(20, Math.min((artH - 4) * 0.42, 150));
            const zoneH = Math.max(18, artBase - zoneTop);
            ctx.fillStyle = SOIL_FILL;
            ctx.fillRect(left, zoneTop, fullW, zoneH);
            ctx.strokeStyle = SOIL;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(left, zoneTop);
            ctx.lineTo(left + fullW, zoneTop);
            ctx.stroke();

            // The salt. One dot is a fixed mass, so the count IS the arithmetic and a
            // learner can read the build-up off the picture -- but only if something
            // says what a dot is worth, which a reader asked for. A tonne a dot keeps
            // the lattice legible across the whole dial: 2 dots after a year at 500
            // mg/L, and 164 at the dial's worst corner. In kg, like the footer.
            const perGrain = 1000;                       // kg of salt per drawn dot
            const grains = Math.max(0, Math.min(260, Math.round(total / perGrain)));
            const gr = Math.max(1.4, Math.min(zoneH * 0.035, 4));
            // rows packed to the dots' own size, but never so tall that the deepest
            // row would be cut off by the legend at the foot of the zone
            const rowStep = Math.max(5, Math.min(gr * 3.2, (zoneH - 34) / 13));
            ctx.fillStyle = SALT;
            for (let i = 0; i < grains; i++) {
                // a fixed lattice, never random: the picture must not change per frame
                const col = i % 20;
                const row = Math.floor(i / 20);
                const x = left + 8 + (col + 0.5) * ((fullW - 16) / 20)
                    + (row % 2 ? (fullW - 16) / 40 : 0);
                const y = zoneTop + 7 + row * rowStep;
                if (y > artBase - 26) break;
                ctx.beginPath();
                ctx.arc(x, y, gr, 0, Math.PI * 2);
                ctx.fill();
            }

            // the crop, which is the verdict
            const plantX = left + fullW * 0.84;
            const plantW = Math.min(fullW * 0.20, 72);
            const plantH = Math.min((zoneTop - artTop) * 0.62, 110);
            if (plantH > 24 && !dying) {
                drawLeafyPlant(ctx, plantX, zoneTop, plantW, plantH,
                    stressed ? LEAF_BAD : LEAF_OK, stressed ? BAD : OK);
            } else if (plantH > 24) {
                // nothing grows: a bare stump, which is what a salted field looks like
                ctx.strokeStyle = BAD;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(plantX, zoneTop);
                ctx.lineTo(plantX, zoneTop - plantH * 0.26);
                ctx.stroke();
            }

            // water arriving and leaving again as vapour, which is why the salt stays.
            // Nothing is drawn across the crop, so its own label stays legible.
            const cols = Math.max(3, Math.floor(fullW / 60));
            const clearOfPlant = (x: number) => Math.abs(x - plantX) > plantW * 0.7;
            ctx.lineCap = 'round';
            for (let i = 0; i < cols; i++) {
                const x = left + (i + 0.5) * (fullW / cols);
                if (!clearOfPlant(x)) continue;
                ctx.strokeStyle = WATER_INK;
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.moveTo(x, artTop + 22);
                ctx.lineTo(x, zoneTop - 6);
                ctx.stroke();
                ctx.strokeStyle = VAPOUR;
                ctx.lineWidth = 2.4;
                ctx.beginPath();
                ctx.moveTo(x + 9, zoneTop - 6);
                ctx.bezierCurveTo(x + 16, zoneTop - 26, x + 2, zoneTop - 40,
                    x + 13, artTop + 22);
                ctx.stroke();
            }

            // Every part of the picture named where it is. A reader watching dots
            // appear had to assume they were salt, and the one label that said so sat
            // at the bottom of the zone while the dots fill from the top.
            outlineText(ctx, 'water in', left + fullW * 0.16, artTop + 12,
                'bold 11px monospace', WATER_INK, 'center', fullW * 0.30);
            outlineText(ctx, 'vapour out', left + fullW * 0.52, artTop + 12,
                'bold 11px monospace', WATER_INK, 'center', fullW * 0.30);
            if (plantH > 24) {
                const cropTop = zoneTop - (dying ? plantH * 0.26 : plantH);
                outlineText(ctx, 'the crop', plantX, cropTop - 7,
                    'bold 11px monospace', dying || stressed ? BAD : OK, 'center',
                    fullW * 0.30);
            }
            outlineText(ctx, 'the root zone', left + fullW / 2, artBase - 19,
                'bold 11px monospace', SOIL, 'center', fullW - 10);
            outlineText(ctx, 'one dot = 1,000 kg of salt', left + fullW / 2,
                artBase - 5, 'bold 11px monospace', SOIL, 'center', fullW - 10);

            if (fit >= 1) {
                outlineText(ctx, dying ? 'nothing grows here now'
                    : stressed ? 'the crop is struggling' : 'the crop is fine so far',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    dying || stressed ? BAD : OK, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, Math.round(total).toLocaleString() + ' kg in ' + years + ' years',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'leaching ' + leach.toFixed(2) + ', at most '
            + Math.round(ceiling * 100) + '%',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', BAD, 'center', safeRight - 30);

        fitText(ctx, share.toFixed(2) + '% of the soil is salt', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'the root zone of one hectare', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, share / BARE)),
                caption: 'Salt in the Root Zone',
                low: 'clean soil',
                high: 'nothing grows',
                stops: ['#d1fae5', '#fcd34d', BAD] as [string, string, string],
            },
            note: 'The root zone of one hectare, with the salt the irrigation water left '
                + 'behind. Water arrives at the top and leaves as vapour, which carries no '
                + 'salt, so the grains below only ever build up.',
        };
    };

    return (
        <LabCanvas
            title="Salt in an Irrigated Field"
            readout={({ raw }) => saltOf(raw) + ' mg of salt in every litre'}
            controlLabel="Salt in the Water"
            controlKey="saltMgl"
            controlMin={100}
            controlMax={1500}
            controlInitial={500}
            controlStep={50}
            controlDisplay={raw => saltOf(raw) + ' mg/L'}
            control2={{
                label: 'Years of Irrigating',
                key: 'saltYears',
                min: 1,
                max: 30,
                initial: 1,
                display: raw => yearsOf(raw) + ' years',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do Farms Feed a Growing World?"
            completeNote="The waste was doing a second job!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
