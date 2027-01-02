import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The bat's middle ear -- the chain of three bones with the stapedius gripping the last
// of them -- and beside it the two ceilings on the loop drawn as bars. The SHORTER bar
// is the one in charge, which is the whole finding, so the comparison needs no caption:
// walk the moth in and watch the air's bar grow past the muscle's.
const V = 343;
const INK = '#0f172a';
const BONE = '#fcd34d';
const BONE_INK = '#92400e';
const MUSCLE = '#be123c';
const AIR = '#0369a1';
const MUTED = '#475569';

const distOf = (dial: number): number =>
    Math.max(0.2, Math.min(5, Math.round(dial * 10) / 10));
const rateOf = (dial: number): number =>
    Math.max(50, Math.min(300, Math.round(dial / 10) * 10));

export const L3B38EarLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const dist = distOf(raw);
        const muscle = rateOf(raw2);
        const air = Math.round(V / (2 * dist));
        const looks = Math.min(air, muscle);
        const cross = Math.round((V / (2 * muscle)) * 100) / 100;
        const muscleRules = muscle < air;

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

        if (roomy && avail >= 60) {
            const baseY = artBase - 4;
            const earW = Math.max(60, Math.min(fullW * 0.40, 120));
            const earY = artTop + 14 + Math.min(avail * 0.30, 52) / 2;
            const ex = left + earW / 2;

            // the chain of three bones, with the stapedius gripping the last
            const bw = Math.max(9, Math.min(earW * 0.17, 24));
            for (let i = 0; i < 3; i++) {
                const bxc = ex - earW * 0.26 + i * earW * 0.26;
                ctx.fillStyle = BONE;
                ctx.beginPath();
                ctx.ellipse(bxc, earY, bw * 0.5, bw * 0.72, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = BONE_INK;
                ctx.lineWidth = 1.3;
                ctx.stroke();
            }
            const sx = ex + earW * 0.26;
            ctx.strokeStyle = MUSCLE;
            ctx.lineWidth = Math.max(2.5, bw * 0.3);
            ctx.beginPath();
            ctx.moveTo(sx, earY + bw * 0.72);
            ctx.lineTo(sx + earW * 0.18, earY + bw * 1.5);
            ctx.stroke();

            // the two ceilings, drawn on one scale so the shorter bar is visible
            const barL = left + earW + 14;
            const barW = Math.max(20, left + fullW - barL - 4);
            const barH = Math.max(8, Math.min(avail * 0.13, 17));
            const top = baseY - barH * 3 - 12;
            const px = barW / 600;
            ctx.fillStyle = AIR;
            ctx.fillRect(barL, top, Math.min(air * px, barW), barH);
            ctx.fillStyle = MUSCLE;
            ctx.fillRect(barL, top + barH + 9, Math.min(muscle * px, barW), barH);
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1;
            ctx.strokeRect(barL, top, barW, barH);
            ctx.strokeRect(barL, top + barH + 9, barW, barH);

            outlineText(ctx, 'the ear bones', ex,
                Math.max(artTop + 11, earY - bw * 0.72 - 7), 'bold 11px monospace',
                BONE_INK, 'center', earW + 20);
            outlineText(ctx, 'the muscle', left + 2, earY + bw * 1.6 + 11,
                'bold 11px monospace', MUSCLE, 'left',
                Math.max(40, barL - left - 10));
            outlineText(ctx, 'air ' + air + '/s', barL + 3, top + barH - 3,
                'bold 11px monospace', '#f0f9ff', 'left', barW - 6);
            outlineText(ctx, 'muscle ' + muscle + '/s', barL + 3,
                top + barH * 2 + 6, 'bold 11px monospace', '#fff1f2', 'left',
                barW - 6);
            if (fit >= 1) {
                outlineText(ctx, 'the shorter bar is in charge', safeRight / 2,
                    artBase + 13, 'bold 11px monospace', MUTED, 'center',
                    safeRight - 24);
            }
        }

        outlineText(ctx, '343 / (2 x ' + dist + ') = ' + air + '/s', safeRight / 2,
            stageBottom - 34, 'bold 12px monospace', AIR, 'center', safeRight - 30);
        outlineText(ctx, 'they cross at ' + cross + ' m', safeRight / 2,
            stageBottom - 14, 'bold 12px monospace',
            muscleRules ? MUSCLE : INK, 'center', safeRight - 30);

        fitText(ctx, looks + ' looks a second', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, muscleRules ? 'the muscle is the limit' : 'the air is the limit',
            safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, (looks - 34) / 266)),
                caption: 'Looks a Second',
                low: '34',
                high: '300',
                stops: ['#fecdd3', '#fcd34d', AIR] as [string, string, string],
            },
            note: 'The three bones of a bat\'s middle ear with the stapedius gripping '
                + 'the last of them, and beside them the two ceilings on its loop. The '
                + 'shorter bar is the one deciding how often the bat can look.',
        };
    };

    return (
        <LabCanvas
            title="The Muscle That Deafens a Bat"
            readout={({ raw }) => 'the echo takes '
                + Math.round((2 * distOf(raw) / V) * 1000 * 10) / 10 + ' ms'}
            controlLabel="How Far Away the Moth Is"
            controlKey="earDist"
            controlMin={0.2}
            controlMax={5}
            controlInitial={3}
            controlStep={0.1}
            controlDisplay={raw => distOf(raw) + ' m'}
            control2={{
                label: 'How Fast the Muscle Can Work',
                key: 'earMuscle',
                min: 50,
                max: 300,
                initial: 200,
                step: 10,
                display: raw => rateOf(raw) + ' a second',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Robots Sense and Act?"
            completeNote="It must shout to see!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
