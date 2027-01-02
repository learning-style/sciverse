import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The same path L2P38 drew, with the corrections still in flight shown as hollow dots
// between the robot and the line. The count of hollow dots IS the delay, so a learner
// can see how many decisions are in the pipe at any moment -- which is the one thing
// that turns a working gain into a broken one.
const STEPS = 12;
const CEIL = [1.99, 0.97, 0.59, 0.42];   // the highest workable gain, per step of delay
const INK = '#0f172a';
const LINE = '#44403c';
const BOT = '#4338ca';
const PATH = '#6366f1';
const FLIGHT = '#a5b4fc';
const GOOD = '#15803d';
const BAD = '#b45309';
const MUTED = '#475569';

const gainOf = (dial: number): number =>
    Math.max(0.1, Math.min(2.5, Math.round(dial * 10) / 10));
const lagOf = (dial: number): number => Math.max(0, Math.min(3, Math.round(dial)));

export const L3P38DelayLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const gain = gainOf(raw);
        const lag = lagOf(raw2);
        const ceiling = CEIL[lag];
        const path: number[] = [];
        for (let i = 0; i <= lag; i++) path.push(100);
        for (let i = 0; i < STEPS; i++) {
            path.push(path[path.length - 1] - gain * path[path.length - 1 - lag]);
        }
        const ended = Math.round(Math.abs(path[path.length - 1]));
        const settles = gain <= ceiling;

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
            const span = Math.max(14, Math.min(avail / 2 - 16, 78));
            const px = span / 150;
            const shown = Math.min(path.length, STEPS);
            const dx = (fullW - 16) / shown;

            ctx.strokeStyle = LINE;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(left, midY);
            ctx.lineTo(left + fullW, midY);
            ctx.stroke();

            const yOf = (err: number) =>
                midY - Math.max(-span, Math.min(span, err * px));
            ctx.strokeStyle = PATH;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            for (let i = 0; i < shown; i++) {
                const x = left + 8 + dx * i;
                if (i === 0) ctx.moveTo(x, yOf(path[i])); else ctx.lineTo(x, yOf(path[i]));
            }
            ctx.stroke();
            for (let i = 0; i < shown; i++) {
                const x = left + 8 + dx * i;
                ctx.fillStyle = PATH;
                ctx.beginPath();
                ctx.arc(x, yOf(path[i]), 2.6, 0, Math.PI * 2);
                ctx.fill();
            }

            // the corrections still in the pipe: one hollow dot for each step of delay
            const bx = left + 8 + dx * (shown - 1);
            ctx.fillStyle = BOT;
            ctx.beginPath();
            ctx.arc(bx, yOf(path[shown - 1]), 5, 0, Math.PI * 2);
            ctx.fill();
            for (let i = 0; i < lag; i++) {
                ctx.strokeStyle = FLIGHT;
                ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.arc(bx + 9 + i * 11, midY, 4, 0, Math.PI * 2);
                ctx.stroke();
            }

            outlineText(ctx, 'the line', left + 4, midY - 6, 'bold 11px monospace',
                LINE, 'left', fullW * 0.36);
            if (lag > 0) {
                outlineText(ctx, lag + ' in the pipe', left + fullW - 4,
                    Math.max(artTop + 11, midY - span - 8), 'bold 11px monospace',
                    MUTED, 'right', fullW * 0.62);
            }
            if (fit >= 1) {
                outlineText(ctx, 'hollow dots: still in flight',
                    safeRight / 2, artBase + 13, 'bold 11px monospace', MUTED,
                    'center', safeRight - 24);
            }
        }

        outlineText(ctx, 'ceiling at ' + lag + ' late: ' + ceiling, safeRight / 2,
            stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'gain ' + gain + (settles ? ' is under it' : ' is over it'),
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            settles ? GOOD : BAD, 'center', safeRight - 30);

        fitText(ctx, ended + ' left after ' + STEPS, safeRight / 2, 94,
            safeRight - 24, 16);
        fitText(ctx, settles ? 'it settles' : 'it never settles', safeRight / 2, 118,
            safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, 1 - Math.min(ended, 150) / 150)),
                caption: 'How Close After 12 Steps',
                low: '150',
                high: '0',
                stops: [BAD, '#fcd34d', GOOD] as [string, string, string],
            },
            note: 'The robot\'s path over its line again, with the corrections it has '
                + 'decided but not yet felt drawn as hollow dots beside it. Count them: '
                + 'that is the delay, and it is what the gain has to be paid against.',
        };
    };

    return (
        <LabCanvas
            title="When the Correction Is Late"
            readout={({ raw }) => 'it fixes ' + Math.round(gainOf(raw) * 100)
                + '% each go'}
            controlLabel="How Hard You Correct"
            controlKey="lagGain"
            controlMin={0.1}
            controlMax={2.5}
            controlInitial={0.8}
            controlStep={0.1}
            controlDisplay={raw => 'gain ' + gainOf(raw)}
            control2={{
                label: 'How Late the Correction Arrives',
                key: 'lagSteps',
                min: 0,
                max: 3,
                initial: 1,
                step: 1,
                display: raw => lagOf(raw) === 0 ? 'no delay'
                    : lagOf(raw) + (lagOf(raw) === 1 ? ' step late' : ' steps late'),
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Robots Sense and Act?"
            completeNote="Delay halves the gain!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
