import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The robot's path over its line, seen from above: the line runs across the stage and
// the robot's position after each correction is a dot, joined so the walk is visible.
// Which side of the line each dot falls on IS the finding -- a gain under 1 never
// crosses, a gain over 1 crosses every time -- so the picture carries the argument
// without a caption, and the dots are countable.
const STEPS = 6;
const INK = '#0f172a';
const LINE = '#44403c';
const BOT = '#4338ca';
const PATH = '#6366f1';
const GOOD = '#15803d';
const BAD = '#b45309';
const MUTED = '#475569';

const gainOf = (dial: number): number =>
    Math.max(0.1, Math.min(2.5, Math.round(dial * 10) / 10));
const driftOf = (dial: number): number => Math.max(2, Math.min(20, Math.round(dial)));

export const L2P38RobotLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const gain = gainOf(raw);
        const drift = driftOf(raw2);
        // round what is printed before anything is taken from it
        const first = Math.round(gain * drift * 10) / 10;
        const after = Math.round((drift - first) * 10) / 10;
        const path = [drift];
        for (let i = 0; i < STEPS; i++) path.push(path[path.length - 1] * (1 - gain));
        const ended = Math.round(Math.abs(path[STEPS]) * 10) / 10;
        const verdict = gain < 1 ? 'creeps in, one side'
            : gain === 1 ? 'lands on the line'
            : gain < 2 ? 'zigzags in'
            : gain === 2 ? 'never settles' : 'runs away';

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
            const midY = artTop + 6 + avail / 2;
            // scaled to the biggest swing the dials can ask for, so nothing clips
            const span = Math.max(14, Math.min(avail / 2 - 14, 80));
            const worst = Math.max(drift, Math.abs(path[1]), Math.abs(path[2]));
            const px = span / Math.max(1, worst);

            ctx.strokeStyle = LINE;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(left, midY);
            ctx.lineTo(left + fullW, midY);
            ctx.stroke();

            // the path starts clear of the line's label rather than under it
            const lead = 58;
            const dx = (fullW - lead - 10) / STEPS;
            ctx.strokeStyle = PATH;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            for (let i = 0; i <= STEPS; i++) {
                const x = left + lead + dx * i;
                const y = midY - Math.max(-span, Math.min(span, path[i] * px));
                if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.stroke();
            for (let i = 0; i <= STEPS; i++) {
                const x = left + lead + dx * i;
                const y = midY - Math.max(-span, Math.min(span, path[i] * px));
                ctx.fillStyle = i === STEPS ? BOT : PATH;
                ctx.beginPath();
                ctx.arc(x, y, i === STEPS ? 5 : 3, 0, Math.PI * 2);
                ctx.fill();
            }

            outlineText(ctx, 'the line', left + 4, midY - 6, 'bold 11px monospace',
                LINE, 'left', fullW * 0.4);
            outlineText(ctx, 'the robot', left + fullW - 4,
                Math.max(artTop + 11, midY - span - 8), 'bold 11px monospace', BOT,
                'right', fullW * 0.5);
            if (fit >= 1) {
                outlineText(ctx, 'one dot for each correction', safeRight / 2,
                    artBase + 13, 'bold 11px monospace', MUTED, 'center',
                    safeRight - 24);
            }
        }

        outlineText(ctx, gain + ' x ' + drift + ' = ' + first + ' cm',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center',
            safeRight - 30);
        outlineText(ctx, drift + ' - ' + first + ' = ' + after + ' cm left',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', PATH, 'center',
            safeRight - 30);

        fitText(ctx, ended + ' cm after ' + STEPS, safeRight / 2, 94,
            safeRight - 24, 16);
        fitText(ctx, verdict, safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, 1 - Math.min(ended, 20) / 20)),
                caption: 'How Close After 6 Goes',
                low: '20 cm',
                high: '0 cm',
                stops: [BAD, '#fcd34d', GOOD] as [string, string, string],
            },
            note: 'A robot on its line, seen from above, with one dot for each '
                + 'correction it makes. Which side of the line a dot lands on is the '
                + 'whole finding: under a gain of 1 it never crosses, over 1 it always '
                + 'does.',
        };
    };

    return (
        <LabCanvas
            title="How Hard to Correct"
            readout={({ raw }) => 'it fixes ' + Math.round(gainOf(raw) * 100)
                + '% each go'}
            controlLabel="How Hard You Correct"
            controlKey="botGain"
            controlMin={0.1}
            controlMax={2.5}
            controlInitial={0.5}
            controlStep={0.1}
            controlDisplay={raw => 'gain ' + gainOf(raw)}
            control2={{
                label: 'How Far Off You Start',
                key: 'botDrift',
                min: 2,
                max: 20,
                initial: 10,
                step: 1,
                display: raw => driftOf(raw) + ' cm',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do Robots Sense and Act?"
            completeNote="Weaving means too much!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
