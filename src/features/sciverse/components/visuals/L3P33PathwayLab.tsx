import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawGrassTuft, drawGrasshopper } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// One square metre of meadow for a year, drawn as the meadow rather than as a chart:
// the grass at the left, the soil underneath, the animal at the right, and the year's
// 20,000 kJ running between them as a ribbon that forks three times.
//
// The ribbon's THICKNESS is the energy, so the arithmetic is true by construction --
// what peels off at each fork is drawn at the same scale as what carries on, and the
// two wedges going into the soil are visibly larger than everything else put together.
// A learner who only looks has still been told the lesson's finding.
const BASE = 20000;            // kJ of grass grown on a square metre in a year
const ABSORB = 0.40;           // the middle fraction, held fixed and drawn
const INK = '#0f172a';
const FLOW = '#4338ca';        // brightness 0.30 -- the energy still travelling
const SOIL = '#78350f';        // brightness 0.27 -- the words on the soil
const SOIL_FILL = '#e7d5c0';
const GRASS = '#15803d';       // brightness 0.35
const HEAT = '#b45309';        // brightness 0.41
const BODY = '#bbf7d0';        // pale, the animal -- drawing only
const MUTED = '#475569';       // brightness 0.33

const eatenOf = (dial: number): number => Math.max(5, Math.min(60, Math.round(dial)));
const builtOf = (dial: number): number => Math.max(1, Math.min(40, Math.round(dial)));

export const L3P33PathwayLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const eaten = eatenOf(raw) / 100;
        const built = builtOf(raw2) / 100;
        const eff = eaten * ABSORB * built;
        const neverEaten = BASE * (1 - eaten);
        const droppings = BASE * eaten * (1 - ABSORB);
        const heat = BASE * eaten * ABSORB * (1 - built);
        const animal = BASE * eff;
        const toSoil = neverEaten + droppings;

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
            // The ground is pinned to the floor of the stage and the ribbon block is
            // centred in what is left, so the picture fills the height it is given
            // rather than sitting in the bottom third of it.
            const soilH = Math.max(10, Math.min(artH * 0.20, 42));
            const soilTop = artBase - soilH;
            const avail = Math.max(24, soilTop - artTop - 2);
            const heatRise = Math.max(14, Math.min(avail * 0.26, 60));
            const thick = Math.max(6, Math.min(avail * 0.30, 76));   // 20,000 kJ in pixels
            const gap = Math.max(10, Math.min(avail * 0.22, 46));
            const blockTop = artTop + 2 + Math.max(0, (avail - heatRise - thick - gap) / 2);
            const flowY = blockTop + heatRise + thick / 2;
            const px = (kj: number) => Math.max(1.4, (kj / BASE) * thick);

            // the ground, hatched so it reads as soil rather than as a bar
            ctx.fillStyle = SOIL_FILL;
            ctx.fillRect(left, soilTop, fullW, soilH);
            ctx.strokeStyle = SOIL;
            ctx.lineWidth = 0.8;
            for (let x = left + 5; x < left + fullW; x += 11) {
                ctx.beginPath();
                ctx.moveTo(x, soilTop + soilH);
                ctx.lineTo(x + 5, soilTop + 1);
                ctx.stroke();
            }
            ctx.strokeStyle = SOIL;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(left, soilTop);
            ctx.lineTo(left + fullW, soilTop);
            ctx.stroke();

            const grassX = left + fullW * 0.10;
            const bugX = left + fullW * 0.60;
            const forkA = left + fullW * 0.30;
            const forkB = left + fullW * 0.74;
            const forkC = left + fullW * 0.86;

            // the grass that grew, standing on the ground it grew out of and reaching
            // the ribbon, so the energy visibly comes OUT of the plant
            drawGrassTuft(ctx, grassX, soilTop, Math.min(fullW * 0.09, 34),
                soilTop - flowY + thick / 2 + 10, GRASS);

            // THE RIBBON. Thickness is energy, drawn to one scale from the first
            // segment to the last, so what peels off is comparable with what carries on.
            const seg = (x0: number, x1: number, h: number) => {
                ctx.fillStyle = FLOW;
                ctx.fillRect(x0, flowY - h / 2, x1 - x0, h);
            };
            // a column of the same thickness leaving the ribbon and going down into the
            // soil, with a head on it -- a widening wedge read as a funnel instead
            const intoSoil = (x: number, h: number) => {
                ctx.fillStyle = SOIL;
                ctx.fillRect(x - h / 2, flowY, h, soilTop - flowY - 6);
                const head = Math.max(5, Math.min(h * 0.85, h / 2 + 10));
                ctx.beginPath();
                ctx.moveTo(x, soilTop + soilH * 0.42);
                ctx.lineTo(x - head, soilTop - 7);
                ctx.lineTo(x + head, soilTop - 7);
                ctx.closePath();
                ctx.fill();
            };

            seg(grassX + 10, forkA, px(BASE));
            intoSoil(forkA, px(neverEaten));
            seg(forkA, bugX, px(BASE * eaten));
            seg(bugX, forkB, px(BASE * eaten));
            intoSoil(forkB, px(droppings));
            seg(forkB, forkC, px(BASE * eaten * ABSORB));
            seg(forkC, left + fullW - 4, px(animal));

            // the heat, rising and gone -- the only one of the three that leaves
            const hh = px(heat);
            ctx.fillStyle = HEAT;
            const hTop = blockTop;
            ctx.fillRect(forkC - hh / 2, hTop + 7, hh, flowY - hTop - 7);
            const hHead = Math.max(5, hh * 0.85);
            ctx.beginPath();
            ctx.moveTo(forkC, hTop);
            ctx.lineTo(forkC - hHead, hTop + 8);
            ctx.lineTo(forkC + hHead, hTop + 8);
            ctx.closePath();
            ctx.fill();

            // the animal the ribbon is passing through
            const bugW = Math.min(fullW * 0.24, 104);
            const bugH = Math.min(bugW * 0.56, thick * 1.5);
            drawGrasshopper(ctx, bugX, flowY, bugW, bugH, BODY, INK);

            // Labels. Each names the thing beside it and carries its own number, so a
            // reader who looks at one line alone can still say what it refers to.
            const small = fullW < 230;
            outlineText(ctx, 'never eaten', forkA, flowY - px(BASE) / 2 - 6,
                'bold 11px monospace', SOIL, 'center', fullW * 0.30);
            if (!small) {
                outlineText(ctx, 'droppings', forkB, flowY - px(BASE * eaten) / 2 - 6,
                    'bold 11px monospace', SOIL, 'center', fullW * 0.26);
            }
            outlineText(ctx, 'heat ' + Math.round(heat).toLocaleString() + ' kJ',
                forkC - 7, hTop + 11, 'bold 11px monospace', HEAT, 'right', fullW * 0.46);
            outlineText(ctx, 'absorbed 40%', bugX, flowY + bugH * 0.62 + 14,
                'bold 11px monospace', MUTED, 'center', fullW * 0.34);
            outlineText(ctx, 'to the soil ' + Math.round(toSoil).toLocaleString() + ' kJ',
                left + fullW / 2, soilTop + soilH - 5, 'bold 11px monospace',
                SOIL, 'center', fullW - 10);

            if (fit >= 1) {
                outlineText(ctx, eatenOf(raw) + '% eaten, ' + builtOf(raw2) + '% built',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    INK, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, eaten.toFixed(2) + ' x 0.40 x ' + built.toFixed(2)
            + ' = ' + (eff * 100).toFixed(1) + '%',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'soil ' + Math.round(toSoil).toLocaleString() + ' kJ of 20,000',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', SOIL, 'center', safeRight - 30);

        fitText(ctx, Math.round(animal).toLocaleString() + ' kJ reaches the animal',
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'one square metre of meadow, one year',
            safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, eff / 0.20)),
                caption: 'Energy That Reaches the Animal',
                low: 'almost none',
                high: 'one in five',
                stops: ['#e0e7ff', '#a5b4fc', FLOW] as [string, string, string],
            },
            note: 'One square metre of meadow for a year: the grass at the left, and the '
                + 'energy it grew forking three times on its way to the animal. Two of the '
                + 'three losses fall to the soil, and only the heat leaves.',
        };
    };

    return (
        <LabCanvas
            title="A Meadow's Year of Energy"
            readout={({ raw }) => eatenOf(raw) + '% of the grass eaten'}
            controlLabel="Share Eaten"
            controlKey="pathEaten"
            controlMin={5}
            controlMax={60}
            controlInitial={40}
            controlDisplay={raw => eatenOf(raw) + '%'}
            control2={{
                label: 'Share Built Into Body',
                key: 'pathBuilt',
                min: 1,
                max: 40,
                initial: 40,
                display: raw => builtOf(raw) + '%',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Ecosystems Support Human Life?"
            completeNote="The decomposers get thirteen times what the next level does!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
