import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A breath leaving a mouth as a widening cone, with a marker at your distance and two
// bars comparing what reaches you from the one person against what reaches you from the
// whole room.
//
// The cone is drawn to the measured 0.2 of width per metre travelled, so the widening on
// screen IS the geometry the 1/d^2 comes from -- a learner can see the circle growing
// rather than be told its area does. The two bars share one scale from one total, so the
// crossover is something the eye settles before any text is read, and the marker changes
// colour at it.
const JET = '#1e3a8a';
const ROOMC = '#0e7490';
const CONE = '#bfdbfe';
const HEAD = '#475569';
const INK = '#1e293b';
const MOUTH = 2;               // cm across, the gap a breath leaves through
const SPREAD = 0.2;            // cm of extra width per cm travelled -- measured
const BREATH = 40000;          // ppm, air leaving human lungs

const distOf = (dial: number): number => Math.max(10, Math.min(300, Math.round(dial / 5) * 5));
const co2Of = (dial: number): number => Math.max(420, Math.min(3000, Math.round(dial / 20) * 20));

export const L3P29JetLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const dist = distOf(raw);
        const co2 = co2Of(raw2);
        const widthAt = MOUTH + SPREAD * dist;
        const jet = Math.pow(MOUTH / widthAt, 2) * 100;          // % of your breath, theirs
        const room = (co2 - 420) / BREATH * 100;                 // % from everybody, mixed
        // where the two are equal: (MOUTH / (MOUTH + SPREAD d))^2 = room
        const crossover = room > 0 ? (MOUTH / Math.sqrt(room / 100) - MOUTH) / SPREAD : null;
        const inside = crossover === null || dist < crossover;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = Math.max(8, artBottom - artTop);
        const fit = Math.max(0, Math.min(2, Math.floor((band - 24) / LBL)));
        const artH = Math.max(12, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        // The two bars are settled from the band first and the cone takes what is left.
        // Deriving both from artH independently let a Math.max floor win on a 340px-tall
        // canvas and push the bars past the stage -- the overrun CLAUDE.md has logged six
        // times. So: floor low, cap by what remains.
        const barH = Math.max(2, Math.min(7, artH * 0.1));
        const barsH = barH * 2 + 3;
        const barGap = Math.max(4, artH * 0.08);
        // ---- the cone: 300 cm of room mapped across the drawing's width
        const coneH = Math.max(6, artH - barsH - barGap);
        const axisY = artTop + 2 + coneH / 2;
        const toX = (cm: number) => left + fullW * 0.1 + fullW * 0.88 * (cm / 300);
        const halfAt = (cm: number) => (MOUTH + SPREAD * cm) / 2 / (MOUTH + SPREAD * 300) * coneH;
        ctx.fillStyle = CONE;
        ctx.beginPath();
        ctx.moveTo(toX(0), axisY - halfAt(0));
        ctx.lineTo(toX(300), axisY - halfAt(300));
        ctx.lineTo(toX(300), axisY + halfAt(300));
        ctx.lineTo(toX(0), axisY + halfAt(0));
        ctx.closePath();
        ctx.fill();
        // specks of breath travelling out, thinning as the cone widens
        for (let k = 0; k < 16; k++) {
            const along = ((t * 46 + k * 19) % 300);
            const spread = halfAt(along);
            const off = Math.sin(k * 2.3) * spread * 0.8;
            ctx.fillStyle = JET;
            ctx.globalAlpha = Math.max(0.12, Math.pow(MOUTH / (MOUTH + SPREAD * along), 0.7));
            ctx.beginPath();
            ctx.arc(toX(along), axisY + off, Math.max(0.8, coneH * 0.035), 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        // the head doing the breathing
        ctx.fillStyle = HEAD;
        ctx.beginPath();
        ctx.arc(toX(0) - Math.max(4, fullW * 0.035), axisY, Math.max(3, coneH * 0.22), 0, Math.PI * 2);
        ctx.fill();
        // your face, at the dialled distance
        ctx.strokeStyle = inside ? JET : ROOMC;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(toX(dist), axisY, Math.max(3, coneH * 0.2), 0, Math.PI * 2);
        ctx.stroke();
        // the crossover, marked on the axis
        if (crossover !== null && crossover <= 300) {
            ctx.strokeStyle = ROOMC;
            ctx.lineWidth = 1.4;
            ctx.setLineDash([3, 3]);
            ctx.beginPath();
            ctx.moveTo(toX(crossover), axisY - coneH * 0.6);
            ctx.lineTo(toX(crossover), axisY + coneH * 0.6);
            ctx.stroke();
            ctx.setLineDash([]);
        }

        // ---- two bars on one scale, so the comparison is drawn rather than claimed
        const barTop = artTop + 2 + coneH + barGap;
        const SCALE = 8;                      // per cent across the full width
        const bw = (pc: number) => Math.max(1, fullW * Math.min(pc, SCALE) / SCALE);
        ctx.fillStyle = JET;
        ctx.fillRect(left, barTop, bw(jet), barH);
        ctx.fillStyle = ROOMC;
        ctx.fillRect(left, barTop + barH + 3, bw(room), barH);

        if (bw(jet) > 46) {
            outlineText(ctx, 'their jet', left + 4, barTop + barH - 2,
                'bold 11px monospace', '#ffffff', 'left', bw(jet) - 8);
        }
        if (bw(room) > 42) {
            outlineText(ctx, 'the room', left + 4, barTop + barH * 2 + 1,
                'bold 11px monospace', '#ffffff', 'left', bw(room) - 8);
        }

        const rowY = (i: number) => artBase + 12 + i * LBL;
        if (fit >= 1) {
            outlineText(ctx, crossover === null ? 'outdoors: only the jet'
                : inside ? 'inside the crossover: step back'
                    : 'past the crossover: open a window',
                safeRight / 2, rowY(0), 'bold 11px monospace',
                inside ? JET : ROOMC, 'center', safeRight - 24);
        }
        if (fit >= 2) {
            outlineText(ctx, 'the cone widens 0.2 cm per cm',
                safeRight / 2, rowY(1), 'bold 11px monospace', INK, 'center', safeRight - 24);
        }

        outlineText(ctx, 'jet ' + jet.toFixed(2) + '% + room ' + room.toFixed(2) + '%',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, crossover === null ? 'no crossover: distance is all'
            : 'crossover at ' + crossover.toFixed(0) + ' cm',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', ROOMC, 'center', safeRight - 30);

        fitText(ctx, 'their jet ' + jet.toFixed(2) + '%', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'The cone widens as it goes', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, jet / Math.max(0.0001, jet + room))),
                caption: 'Share That Is Their Jet',
                low: 'the room wins',
                high: 'the person wins',
                stops: [ROOMC, '#a5b4fc', JET] as [string, string, string],
            },
            note: 'One breath leaving a mouth as a widening cone, with your face in it: the bars'
                + ' compare that one jet against the whole room. At ' + dist + ' cm the jet is '
                + jet.toFixed(2) + '% of your next breath and the room is ' + room.toFixed(2) + '%.',
        };
    };

    return (
        <LabCanvas
            title="How Far the Jet Still Matters"
            readout={({ raw }) => distOf(raw) + ' cm from the mouth'}
            controlLabel="Distance From the Mouth"
            controlKey="p29jDist"
            controlMin={10}
            controlMax={300}
            controlInitial={100}
            controlDisplay={raw => distOf(raw) + ' cm'}
            control2={{
                label: 'Room Carbon Dioxide',
                key: 'p29jCo2',
                min: 420,
                max: 3000,
                initial: 2000,
                display: raw => co2Of(raw) + ' ppm',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 3 Physics Complete!"
            completeSubtitle="How Do Diseases Spread and Stop?"
            completeNote="They are not alternatives!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
