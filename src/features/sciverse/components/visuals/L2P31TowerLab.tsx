import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The arithmetic has to be the geometry here, because the lesson's whole point is that a
// pressure IS a height. So the tower and the building are drawn to ONE vertical scale,
// the water surface is a line ruled across both, and the pressure at the tap is the gap
// between that line and the tap -- something measured with the eye rather than read off
// a caption. When the tap is above the line the gap is negative and the drawing simply
// shows the water stopping below it, which is what actually happens in the riser.
const LEGS = 30;               // metres of empty steel: pressure, and no storage
const TANK = 10;               // metres of water depth: storage, and a falling pressure
const SHOWER = 10;             // metres of water a shower needs to work
const INK = '#0f172a';
const STEEL = '#475569';       // brightness 0.33
const WATER = '#4338ca';       // brightness 0.30
const WATERFILL = '#c7d2fe';   // pale, drawing only
const WARN = '#b45309';        // brightness 0.41

const tapOf = (dial: number): number => Math.max(0, Math.min(45, Math.round(dial)));
const tankOf = (dial: number): number => Math.max(0, Math.min(TANK, Math.round(dial)));

export const L2P31TowerLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const tap = tapOf(raw);
        const tank = tankOf(raw2);
        const surface = LEGS + tank;
        const press = surface - tap;
        const dry = press < 0;
        const weak = press >= 0 && press < SHOWER;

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

        // one vertical scale for everything, so a gap on screen is a gap in metres
        const TOP_M = 50;
        const yOf = (m: number) => artBase - (m / TOP_M) * artH;
        const towerX = left + fullW * 0.26;
        const bldgX = left + fullW * 0.70;
        const bldgW = Math.max(10, Math.min(fullW * 0.26, 70));
        const tankW = Math.max(12, Math.min(fullW * 0.30, 84));

        if (roomy) {
            // ground
            ctx.strokeStyle = STEEL;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(left, artBase);
            ctx.lineTo(left + fullW, artBase);
            ctx.stroke();

            // the legs: empty steel, which is why they add no storage
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(towerX - tankW * 0.28, artBase);
            ctx.lineTo(towerX - tankW * 0.16, yOf(LEGS));
            ctx.moveTo(towerX + tankW * 0.28, artBase);
            ctx.lineTo(towerX + tankW * 0.16, yOf(LEGS));
            ctx.stroke();

            // the tank, with the water sitting in the bottom of it
            const tankTopY = yOf(LEGS + TANK);
            const tankBotY = yOf(LEGS);
            ctx.strokeStyle = STEEL;
            ctx.lineWidth = 1.4;
            ctx.strokeRect(towerX - tankW / 2, tankTopY, tankW, tankBotY - tankTopY);
            if (tank > 0) {
                ctx.fillStyle = WATERFILL;
                ctx.fillRect(towerX - tankW / 2 + 1, yOf(surface), tankW - 2, yOf(LEGS) - yOf(surface));
            }

            // the building, with its tap
            ctx.strokeStyle = STEEL;
            ctx.lineWidth = 1.4;
            ctx.strokeRect(bldgX - bldgW / 2, yOf(45), bldgW, artBase - yOf(45));
            ctx.fillStyle = dry ? WARN : WATER;
            ctx.beginPath();
            ctx.arc(bldgX, yOf(tap), Math.max(2, Math.min(bldgW * 0.09, 4)), 0, Math.PI * 2);
            ctx.fill();

            // the riser: water climbs to the surface level and no further
            const reach = Math.min(tap, surface);
            ctx.strokeStyle = WATER;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(bldgX, artBase);
            ctx.lineTo(bldgX, yOf(reach));
            ctx.stroke();

            // THE SURFACE LINE, ruled across both -- the pressure is the gap to the tap
            ctx.strokeStyle = WATER;
            ctx.lineWidth = 1.2;
            ctx.setLineDash([5, 4]);
            ctx.beginPath();
            ctx.moveTo(left, yOf(surface));
            ctx.lineTo(left + fullW, yOf(surface));
            ctx.stroke();
            ctx.setLineDash([]);

            // the gap itself, drawn as the thing being measured
            if (!dry && artH > 40) {
                ctx.strokeStyle = WARN;
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(bldgX + bldgW * 0.62, yOf(surface));
                ctx.lineTo(bldgX + bldgW * 0.62, yOf(tap));
                ctx.stroke();
            }

            // a drop travelling down the surface line, so the eye follows it
            const march = (t * 30) % Math.max(12, fullW);
            ctx.fillStyle = WATER;
            ctx.beginPath();
            ctx.arc(left + march, yOf(surface), 1.8, 0, Math.PI * 2);
            ctx.fill();

            const rowY = (i: number) => artBase + 13 + i * LBL;
            if (fit >= 1) {
                outlineText(ctx, 'water surface ' + surface + ' m', safeRight / 2, rowY(0),
                    'bold 11px monospace', WATER, 'center', safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, 'tap ' + tap + ' m above the ground', safeRight / 2, rowY(1),
                    'bold 11px monospace', STEEL, 'center', safeRight - 24);
            }
            if (fit >= 3) {
                outlineText(ctx, dry ? 'the water stops below the tap'
                    : weak ? 'too little for a shower' : 'enough for a shower',
                    safeRight / 2, rowY(2), 'bold 11px monospace',
                    dry || weak ? WARN : WATER, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, 'surface ' + surface + ' m - tap ' + tap + ' m',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'pressure = ' + press + ' m of water',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            dry || weak ? WARN : WATER, 'center', safeRight - 30);

        fitText(ctx, press + ' m of water', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, dry ? 'no water reaches the tap'
            : weak ? 'a dribble, not a shower' : 'the shower works',
            safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, press / 40)),
                caption: 'Pressure at the Tap',
                low: 'no water at all',
                high: 'a proper shower',
                stops: [WARN, '#fcd34d', WATER] as [string, string, string],
            },
            note: 'A water tower and a building drawn to one scale, with the water surface '
                + 'ruled across both: the pressure at the tap is the gap down to it. '
                + 'Surface ' + surface + ' m less a tap at ' + tap + ' m leaves '
                + press + ' m, and a shower needs 10.',
        };
    };

    return (
        <LabCanvas
            title="A Water Tower and a Tall Tap"
            readout={({ raw }) => 'Tap ' + tapOf(raw) + ' m above the ground'}
            controlLabel="Height of the Tap"
            controlKey="towerTap"
            controlMin={0}
            controlMax={45}
            controlInitial={25}
            controlDisplay={raw => tapOf(raw) + ' m up'}
            control2={{
                label: 'Water Left in the Tank',
                key: 'towerTank',
                min: 0,
                max: 10,
                initial: 10,
                display: raw => tankOf(raw) + ' m deep',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do Cities Move Water and Waste?"
            completeNote="Height buys pressure, volume buys time!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
