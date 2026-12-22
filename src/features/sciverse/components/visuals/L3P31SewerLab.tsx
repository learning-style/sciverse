import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A side view, because the lesson is about a quantity you can only see from the side:
// depth. The ground runs along the top, the pipe runs away beneath it, and the 6 metre
// trench limit is a line the pipe either crosses or does not. The verdict is therefore
// a crossing rather than a caption, and the counter-intuitive result -- that the BIGGER
// pipe is the SHALLOWER trench -- is something the eye gets before the words.
//
// The vertical scale is depth, not elevation, so down the screen is down the hole. The
// slopes are the published minimums rather than anything computed here, which is what
// the lesson says of them.
const SLOPES: Array<[number, number]> = [
    [200, 0.0040],
    [300, 0.0022],
    [450, 0.0012],
    [600, 0.0008],
    [900, 0.00046],
];
const START_DEPTH = 1.2;       // clear of frost and the other services
const LIMIT = 6.0;             // the practical trench depth
const DEEP = 12;               // bottom of the drawn scale
const INK = '#0f172a';
const GROUND = '#475569';      // brightness 0.33
const PIPE = '#4338ca';        // brightness 0.30
const SOIL = '#e2e8f0';
const WARN = '#b45309';        // brightness 0.41

const diaOf = (dial: number): number =>
    SLOPES.reduce((best, s) => (Math.abs(s[0] - dial) < Math.abs(best - dial) ? s[0] : best), SLOPES[0][0]);
const slopeOf = (dia: number): number => (SLOPES.find(s => s[0] === dia) as [number, number])[1];
// Out to 12 km, because a 900 mm sewer does not reach the 6 m trench limit until
// 10.4 km and the lesson sends the learner there. A dial that stops short of a figure
// the prose singles out is the defect this sweep exists to catch.
const distOf = (dial: number): number => Math.max(0.5, Math.min(12, Math.round(dial * 2) / 2));

export const L3P31SewerLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const dia = diaOf(raw);
        const slope = slopeOf(dia);
        const dist = distOf(raw2);
        const fall = dist * 1000 * slope;
        const depth = START_DEPTH + fall;
        const over = depth > LIMIT;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = artBottom - artTop;
        const roomy = band >= 24;
        const fit = roomy ? Math.max(0, Math.min(3, Math.floor((band - 24) / LBL))) : 0;
        const artH = Math.max(2, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        const yOf = (m: number) => artTop + 2 + (m / DEEP) * artH;

        if (roomy) {
            // the soil, with the ground along the top
            ctx.fillStyle = SOIL;
            ctx.fillRect(left, yOf(0), fullW, artBase - yOf(0));
            ctx.strokeStyle = GROUND;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(left, yOf(0));
            ctx.lineTo(left + fullW, yOf(0));
            ctx.stroke();

            // the trench limit: a line the pipe must not cross
            ctx.strokeStyle = WARN;
            ctx.lineWidth = 1.2;
            ctx.setLineDash([6, 4]);
            ctx.beginPath();
            ctx.moveTo(left, yOf(LIMIT));
            ctx.lineTo(left + fullW, yOf(LIMIT));
            ctx.stroke();
            ctx.setLineDash([]);

            // the pipe, running away and down. It never goes back up, and there is no
            // dial setting that draws it doing so.
            const endY = yOf(Math.min(DEEP, depth));
            ctx.strokeStyle = over ? WARN : PIPE;
            ctx.lineWidth = Math.max(2, Math.min(dia / 110, 7));
            ctx.beginPath();
            ctx.moveTo(left, yOf(START_DEPTH));
            ctx.lineTo(left + fullW, endY);
            ctx.stroke();

            // sewage travelling along it at the same 0.6 m/s every pipe runs at
            const f = (t * 0.22) % 1;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(left + fullW * f, yOf(START_DEPTH) + (endY - yOf(START_DEPTH)) * f,
                Math.max(1.4, Math.min(dia / 300, 2.6)), 0, Math.PI * 2);
            ctx.fill();

            const rowY = (i: number) => artBase + 13 + i * LBL;
            if (fit >= 1) {
                outlineText(ctx, 'ground on top, 6 m limit line', safeRight / 2, rowY(0),
                    'bold 11px monospace', GROUND, 'center', safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, dia + ' mm pipe, slope 1 in ' + Math.round(1 / slope),
                    safeRight / 2, rowY(1), 'bold 11px monospace', PIPE, 'center', safeRight - 24);
            }
            if (fit >= 3) {
                outlineText(ctx, over ? 'needs a pumping station' : 'reaches the far side',
                    safeRight / 2, rowY(2), 'bold 11px monospace',
                    over ? WARN : PIPE, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, dist + ' km x 1 in ' + Math.round(1 / slope),
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'depth = ' + depth.toFixed(1) + ' m',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            over ? WARN : PIPE, 'center', safeRight - 30);

        fitText(ctx, depth.toFixed(1) + ' m deep', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, over ? 'past the trench limit' : 'clear of the trench limit',
            safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, depth / DEEP)),
                caption: 'Depth at the Far Side',
                low: 'shallower trench',
                high: 'too deep to dig',
                stops: ['#e0e7ff', '#fcd34d', WARN] as [string, string, string],
            },
            note: 'A sewer seen from the side: the ground along the top, the pipe running '
                + 'away beneath it, and the 6 m trench limit dashed across. A ' + dia
                + ' mm pipe over ' + dist + ' km falls ' + fall.toFixed(1)
                + ' m, finishing ' + depth.toFixed(1) + ' m down.',
        };
    };

    return (
        <LabCanvas
            title="A Sewer Cannot Climb"
            readout={({ raw }) => diaOf(raw) + ' mm pipe'}
            controlLabel="Pipe Diameter"
            controlKey="sewerDia"
            controlMin={200}
            controlMax={900}
            controlInitial={200}
            controlDisplay={raw => diaOf(raw) + ' mm'}
            control2={{
                label: 'Distance Across the City',
                key: 'sewerDist',
                min: 0.5,
                max: 12,
                initial: 2,
                step: 0.5,
                display: raw => distOf(raw) + ' km',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Cities Move Water and Waste?"
            completeNote="Depth is what runs out!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
