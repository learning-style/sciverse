import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// One person breathing towards you, and the room's air around you both.
//
// A reader said the first version was losing them: it printed two shares, 0.83% against
// 3.95%, and asked the eye to compare them. Two small percentages side by side are a
// calculation, not a picture -- neither number means anything on its own and the
// comparison has to be done in your head. So the arithmetic has gone to the lesson and
// the canvas now carries the DECISION it leads to, in words: who is the problem where
// you are standing, and what to do about it.
//
// What remains numeric is deliberately the intuitive part. A RATIO -- their breath is
// two times the room, or the room is five times their breath -- is something a reader
// feels immediately, where 0.83% is not. And the distance is in centimetres, which
// everybody owns.
const JET = '#1e3a8a';
const ROOMC = '#0e7490';
const CONE = '#bfdbfe';
const DOTS = '#67e8f9';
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
        const jet = Math.pow(MOUTH / widthAt, 2) * 100;          // their breath, as a share
        const room = (co2 - 420) / BREATH * 100;                 // the room's, already mixed
        const crossover = room > 0 ? (MOUTH / Math.sqrt(room / 100) - MOUTH) / SPREAD : null;
        const theyWin = crossover === null || dist < crossover;
        // a ratio is what a reader can feel; two small percentages are not
        const ratio = theyWin ? jet / Math.max(room, 1e-9) : room / Math.max(jet, 1e-9);
        const times = ratio >= 100 ? '100+' : ratio.toFixed(ratio < 10 ? 1 : 0);

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = Math.max(8, artBottom - artTop);
        const fit = Math.max(0, Math.min(2, Math.floor((band - 24) / LBL)));
        const artH = Math.max(12, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        // ---- the room's air, as dots filling the whole stage: more of them when stuffier
        const nDots = Math.round(room / 6.45 * 36);
        for (let k = 0; k < nDots; k++) {
            const px = left + fullW * ((k * 0.173 + 0.04) % 0.95);
            const py = artTop + 6 + ((k * 0.317 + 0.08) % 0.9) * Math.max(4, artH - 12);
            ctx.fillStyle = DOTS;
            ctx.beginPath();
            ctx.arc(px, py + Math.sin(t * 0.5 + k) * 1.2, Math.max(1.1, artH * 0.012), 0, Math.PI * 2);
            ctx.fill();
        }

        // ---- their breath, as a cone widening across the room
        const coneH = Math.max(8, artH * 0.56);
        const axisY = artTop + 2 + artH * 0.42;
        const toX = (cm: number) => left + fullW * 0.1 + fullW * 0.86 * (cm / 300);
        const halfAt = (cm: number) => (MOUTH + SPREAD * cm) / 2 / (MOUTH + SPREAD * 300) * coneH;
        ctx.fillStyle = CONE;
        ctx.beginPath();
        ctx.moveTo(toX(0), axisY - halfAt(0));
        ctx.lineTo(toX(300), axisY - halfAt(300));
        ctx.lineTo(toX(300), axisY + halfAt(300));
        ctx.lineTo(toX(0), axisY + halfAt(0));
        ctx.closePath();
        ctx.fill();
        for (let k = 0; k < 14; k++) {
            const along = ((t * 46 + k * 21) % 300);
            const off = Math.sin(k * 2.3) * halfAt(along) * 0.8;
            ctx.fillStyle = JET;
            ctx.globalAlpha = Math.max(0.14, Math.pow(MOUTH / (MOUTH + SPREAD * along), 0.7));
            ctx.beginPath();
            ctx.arc(toX(along), axisY + off, Math.max(0.9, coneH * 0.035), 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = HEAD;
        ctx.beginPath();
        ctx.arc(toX(0) - Math.max(4, fullW * 0.04), axisY, Math.max(3, coneH * 0.2), 0, Math.PI * 2);
        ctx.fill();

        // ---- you, at the distance on the dial, coloured by who the problem is
        const youR = Math.max(4, coneH * 0.22);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(toX(dist), axisY, youR, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = theyWin ? JET : ROOMC;
        ctx.lineWidth = 3;
        ctx.stroke();

        // ---- where it switches over, marked on the floor in plain words
        const floorY = Math.min(artBase - 2, axisY + coneH * 0.62 + 10);
        if (crossover !== null && crossover <= 300 && crossover >= 10) {
            ctx.strokeStyle = ROOMC;
            ctx.lineWidth = 1.6;
            ctx.setLineDash([3, 3]);
            ctx.beginPath();
            ctx.moveTo(toX(crossover), axisY - coneH * 0.6);
            ctx.lineTo(toX(crossover), floorY);
            ctx.stroke();
            ctx.setLineDash([]);
            // 'room worse past here' is 20 characters, which needs 132px at 11px --
            // so the guard is its own rendered width rather than a round number
            if (left + fullW - toX(crossover) - 8 > 140) {
                outlineText(ctx, 'room worse past here', toX(crossover) + 4, floorY - 1,
                    'bold 11px monospace', ROOMC, 'left',
                    Math.max(24, left + fullW - toX(crossover) - 8));
            }
        }

        // ---- labels: plain names for the two things on screen, and for you
        outlineText(ctx, 'their breath', toX(0) + Math.max(8, fullW * 0.06),
            axisY - coneH * 0.33, 'bold 11px monospace', JET, 'left', fullW * 0.5);
        outlineText(ctx, "the room's air", left + fullW - 3, artTop + 13,
            'bold 11px monospace', ROOMC, 'right', fullW - 10);
        // below the marker where there is room, above it where there is not: on a
        // 340px-tall canvas the stage is 168px and 'below' ran past the bottom
        const youLabelY = axisY + youR + 12 <= artBase - 2
            ? axisY + youR + 12
            : Math.max(artTop + 11, axisY - youR - 4);
        outlineText(ctx, 'you', toX(dist), youLabelY,
            'bold 11px monospace', theyWin ? JET : ROOMC, 'center', 60);

        const rowY = (i: number) => artBase + 12 + i * LBL;
        if (fit >= 1) {
            outlineText(ctx, crossover === null ? 'outdoors: only their breath'
                : theyWin ? 'close: they are the problem'
                    : 'far off: the room is the problem',
                safeRight / 2, rowY(0), 'bold 11px monospace',
                theyWin ? JET : ROOMC, 'center', safeRight - 24);
        }

        outlineText(ctx, theyWin ? times + ' times the room'
            : times + ' times their breath',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace',
            theyWin ? JET : ROOMC, 'center', safeRight - 30);
        outlineText(ctx, crossover === null || crossover > 300
            ? 'worse at every distance'
            : 'worse closer than ' + crossover.toFixed(0) + ' cm',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', INK, 'center', safeRight - 30);

        fitText(ctx, theyWin ? 'Their breath is worse' : 'The room is worse',
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, theyWin ? 'So step back from them' : 'So open a window',
            safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, jet / Math.max(0.0001, jet + room))),
                caption: 'Who Is the Problem Here',
                low: 'the room is',
                high: 'the person is',
                stops: [ROOMC, '#a5b4fc', JET] as [string, string, string],
            },
            note: 'One person breathing straight at you, and the air everybody shares: the cone'
                + ' is their breath thinning as it spreads, and the specks everywhere are the'
                + ' mixed air. Step back and the cone thins. The mixed air does not.',
        };
    };

    return (
        <LabCanvas
            title="How Far the Jet Still Matters"
            readout={({ raw }) => distOf(raw) + ' cm from them'}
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
