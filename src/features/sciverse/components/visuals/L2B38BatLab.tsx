import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A bat and a moth with the air between them, drawn to the distance dialled. The shaded
// strip in front of the bat is its blind zone -- the distance inside which an echo would
// arrive while the call is still going -- so the lesson's two quantities are a length
// you can compare by eye: the gap to the moth against the strip.
const V = 343;         // metres a second
const INK = '#0f172a';
const BAT = '#9f1239';
const MOTH = '#92400e';
const SOUND = '#0369a1';
const BLIND = '#fecdd3';
const MUTED = '#475569';
const GOOD = '#15803d';

const distOf = (dial: number): number =>
    Math.max(0.2, Math.min(5, Math.round(dial * 10) / 10));
const callOf = (dial: number): number =>
    Math.max(0.2, Math.min(10, Math.round(dial * 10) / 10));

export const L2B38BatLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const dist = distOf(raw);
        const call = callOf(raw2);
        // round each printed figure before the next is taken from it
        const delay = Math.round((2 * dist / V) * 1000 * 10) / 10;   // ms
        const blind = Math.round((V * call / 1000 / 2) * 100) / 100; // m
        const rate = Math.round(1000 / delay);
        const heard = dist > blind;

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

        if (roomy && avail >= 56) {
            const rowY = artTop + 8 + avail / 2;
            // scaled to the furthest the dial reaches, so the moth never clips
            const px = (fullW - 56) / 5;
            const bx = left + 22;
            const mx = bx + dist * px;

            // the blind zone, drawn first so everything else sits on it
            const bw = Math.min(blind * px, fullW - 30);
            ctx.fillStyle = BLIND;
            ctx.fillRect(bx, rowY - 16, bw, 32);

            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(left, rowY + 20);
            ctx.lineTo(left + fullW, rowY + 20);
            ctx.stroke();

            // the call going out and the echo coming back
            ctx.strokeStyle = SOUND;
            ctx.lineWidth = 1.6;
            for (let i = 1; i <= 3; i++) {
                const r = 6 + i * 6;
                ctx.beginPath();
                ctx.arc(bx, rowY, r, -0.9, 0.9);
                ctx.stroke();
            }
            if (heard) {
                ctx.setLineDash([3, 3]);
                for (let i = 1; i <= 2; i++) {
                    ctx.beginPath();
                    ctx.arc(mx, rowY, 6 + i * 6, Math.PI - 0.9, Math.PI + 0.9);
                    ctx.stroke();
                }
                ctx.setLineDash([]);
            }

            // the bat and the moth
            ctx.fillStyle = BAT;
            ctx.beginPath();
            ctx.moveTo(bx - 8, rowY);
            ctx.lineTo(bx + 6, rowY - 9);
            ctx.lineTo(bx + 2, rowY);
            ctx.lineTo(bx + 6, rowY + 9);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = MOTH;
            ctx.beginPath();
            ctx.ellipse(mx, rowY, 7, 4.5, 0, 0, Math.PI * 2);
            ctx.fill();

            outlineText(ctx, 'the bat', bx, Math.max(artTop + 11, rowY - 24),
                'bold 11px monospace', BAT, 'center', 70);
            // once the moth is close the two labels would share a row; the moth is
            // unmistakable at that range, so its label is the one that goes
            if (mx - bx >= 70) {
                outlineText(ctx, 'the moth', Math.min(mx, left + fullW - 30),
                    Math.max(artTop + 11, rowY - 24), 'bold 11px monospace', MOTH,
                    'center', 76);
            }
            if (avail >= 70) {
                outlineText(ctx, 'blind inside ' + blind + ' m', bx, rowY + 32,
                    'bold 11px monospace', BAT, 'left', fullW - 24);
            }
            if (fit >= 1) {
                outlineText(ctx, heard ? 'the echo gets through'
                    : 'the echo arrives in the shout', safeRight / 2, artBase + 13,
                    'bold 11px monospace', heard ? GOOD : BAT, 'center',
                    safeRight - 24);
            }
        }

        outlineText(ctx, '2 x ' + dist + ' / 343 = ' + delay + ' ms', safeRight / 2,
            stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, '1000 / ' + delay + ' = ' + rate + ' a second', safeRight / 2,
            stageBottom - 14, 'bold 12px monospace', SOUND, 'center', safeRight - 30);

        fitText(ctx, 'at most ' + rate + ' calls a second', safeRight / 2, 94,
            safeRight - 24, 16);
        fitText(ctx, 'the echo takes ' + delay + ' ms', safeRight / 2, 118,
            safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, (rate - 34) / 799)),
                caption: 'Calls a Second at Most',
                low: '34',
                high: '833',
                stops: ['#bae6fd', '#38bdf8', SOUND] as [string, string, string],
            },
            note: 'A bat and a moth with the air between them. The shaded strip in front '
                + 'of the bat is its blind zone, where an echo would arrive while the '
                + 'call is still going, so compare the strip with the gap.',
        };
    };

    return (
        <LabCanvas
            title="A Bat's Call and Its Echo"
            readout={({ raw }) => 'the echo travels ' + Math.round(distOf(raw) * 2 * 10)
                / 10 + ' m'}
            controlLabel="How Far Away the Moth Is"
            controlKey="batDist"
            controlMin={0.2}
            controlMax={5}
            controlInitial={3}
            controlStep={0.1}
            controlDisplay={raw => distOf(raw) + ' m'}
            control2={{
                label: 'How Long Each Call Is',
                key: 'batCall',
                min: 0.2,
                max: 10,
                initial: 3,
                step: 0.1,
                display: raw => callOf(raw) + ' ms',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do Robots Sense and Act?"
            completeNote="The target sets the rate!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
