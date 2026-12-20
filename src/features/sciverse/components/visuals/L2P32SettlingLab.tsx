import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The lesson's correction is that the two forces are EQUAL, always, so the drawing has to
// make that true by construction rather than claim it. Weight and drag are drawn as two
// arrows from the same particle, computed from the same number, so they are the same
// length at every dial setting -- grow one and the other grows with it. P32's picture of
// a contest with a winner has no setting on this canvas.
//
// What changes with size is the SPEED at which they balance, so the clock is the readout
// and the arrows are the constant.
const RHO = 1000;              // kg/m3, a water-like particle
const G = 9.81;
const ETA = 1.81e-5;           // Pa s, air
const INK = '#0f172a';
const WEIGHT = '#4338ca';      // brightness 0.30
const DRAG = '#b45309';        // brightness 0.41
const MUTED = '#475569';
const AIR = '#eef2ff';

// 0.5 to 100 um, in steps fine enough to reach 5 um where the clock first passes an hour
const sizeOf = (dial: number): number => {
    const v = Math.max(0.5, Math.min(100, dial));
    return v < 10 ? Math.round(v * 2) / 2 : Math.round(v / 5) * 5;
};
const heightOf = (dial: number): number => Math.max(0.5, Math.min(3, Math.round(dial * 2) / 2));
const speedOf = (um: number): number => RHO * Math.pow(um * 1e-6, 2) * G / (18 * ETA);

export const L2P32SettlingLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const size = sizeOf(raw);
        const height = heightOf(raw2);
        const speed = speedOf(size);            // metres per second
        const secs = height / speed;
        const mins = secs / 60;
        const clock = secs < 90 ? Math.round(secs) + ' s'
            : mins < 90 ? Math.round(mins) + ' min'
                : (mins / 60).toFixed(1) + ' h';
        const slow = secs > 3600;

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

        if (roomy) {
            // the room the particle is falling through
            ctx.fillStyle = AIR;
            ctx.fillRect(left, artTop + 2, fullW, artH);
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(left, artBase);
            ctx.lineTo(left + fullW, artBase);
            ctx.stroke();

            // THE TWO ARROWS. One length, drawn twice -- down for weight, up for drag.
            // Both the arrow and the particle have to be sized from the band BEFORE the
            // travel is worked out, or the arrows hang off each end: the particle was
            // crossing the whole height and then adding 40px of arrow to both sides.
            const arm = Math.max(4, Math.min(artH * 0.16, 40));
            // 100 um against 0.5 um cannot both be drawn to scale, so the radius is a
            // log of the size, capped by what the band can hold
            const r = Math.max(2, Math.min(2.5 + Math.log10(size / 0.5) * 3.2, 11, artH * 0.12));
            const cx = left + fullW * 0.42;
            // it falls, loops, and falls again, at a pace set by the real settling time
            const loop = Math.max(2.5, Math.min(secs / 900, 26));
            const f = (t / loop) % 1;
            const travel = Math.max(2, artH - 2 * (r + arm) - 4);
            const cy = artTop + 2 + r + arm + 2 + f * travel;
            const arrow = (dir: number, colour: string) => {
                ctx.strokeStyle = colour;
                ctx.lineWidth = 2.4;
                ctx.beginPath();
                ctx.moveTo(cx, cy + dir * r);
                ctx.lineTo(cx, cy + dir * (r + arm));
                ctx.moveTo(cx - 4, cy + dir * (r + arm - 5));
                ctx.lineTo(cx, cy + dir * (r + arm));
                ctx.lineTo(cx + 4, cy + dir * (r + arm - 5));
                ctx.stroke();
            };
            arrow(1, WEIGHT);
            arrow(-1, DRAG);

            ctx.fillStyle = INK;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fill();

            if (arm >= 14) {
                outlineText(ctx, 'drag', cx + 7, cy - r - arm * 0.5,
                    'bold 11px monospace', DRAG, 'left', Math.max(28, fullW * 0.3));
                outlineText(ctx, 'weight', cx + 7, cy + r + arm * 0.5 + 4,
                    'bold 11px monospace', WEIGHT, 'left', Math.max(34, fullW * 0.3));
            }

            const rowY = (i: number) => artBase + 13 + i * LBL;
            if (fit >= 1) {
                outlineText(ctx, 'the arrows are always equal', safeRight / 2, rowY(0),
                    'bold 11px monospace', MUTED, 'center', safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, 'falling ' + height.toFixed(1) + ' m in still air',
                    safeRight / 2, rowY(1), 'bold 11px monospace', INK, 'center', safeRight - 24);
            }
            if (fit >= 3) {
                outlineText(ctx, slow ? 'waiting will not clear this' : 'this one lands',
                    safeRight / 2, rowY(2), 'bold 11px monospace',
                    slow ? DRAG : WEIGHT, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, height.toFixed(1) + ' m / ' + (speed * 1000).toFixed(3) + ' mm/s',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'settles in ' + clock,
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            slow ? DRAG : WEIGHT, 'center', safeRight - 30);

        fitText(ctx, 'settles in ' + clock, safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, size + ' micrometres across', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, Math.log10(Math.max(1, secs)) / 5)),
                caption: 'How Long It Stays Up',
                low: 'lands at once',
                high: 'still up tomorrow',
                stops: ['#e0e7ff', '#fcd34d', DRAG] as [string, string, string],
            },
            note: 'One particle let go in still air, with its weight drawn down and the drag '
                + 'of the air drawn up. The two arrows are the same length at every setting. '
                + 'At ' + size + ' micrometres it balances at ' + (speed * 1000).toFixed(3)
                + ' mm/s, so ' + height.toFixed(1) + ' m takes ' + clock + '.',
        };
    };

    return (
        <LabCanvas
            title="A Particle Falling Through Air"
            readout={({ raw }) => sizeOf(raw) + ' micrometres across'}
            controlLabel="Particle Size"
            controlKey="settleSize"
            controlMin={0.5}
            controlMax={100}
            controlInitial={10}
            controlDisplay={raw => sizeOf(raw) + ' micrometres'}
            control2={{
                label: 'Height It Must Fall',
                key: 'settleHeight',
                min: 0.5,
                max: 3,
                initial: 2.5,
                display: raw => heightOf(raw).toFixed(1) + ' m',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Does Air Quality Affect Breathing?"
            completeNote="Nothing wins — the speed is what differs!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
