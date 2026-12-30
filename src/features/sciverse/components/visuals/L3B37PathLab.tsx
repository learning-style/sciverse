import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The journey, laid out left to right, because the lesson's finding is a DISTANCE rather
// than a rate: the fat tissue, the five steps a fatty acid has to pass, and the muscle.
// The glycogen granule is drawn INSIDE the muscle with nothing between it and the work,
// which is the whole argument made by position. Under the muscle a single bar splits what
// it is spending into what each store is supplying.
const GLY_KJ = 8500;         // 500 g of glycogen at 17 kJ/g, inherited from L2B37
const FAT_KJ_G = 37;
const STEPS = 5;
const INK = '#0f172a';
const FAT = '#f59e0b';
const FAT_INK = '#92400e';
const GLY = '#be123c';
const MUSCLE = '#fda4af';
const MUSCLE_INK = '#9f1239';
const MUTED = '#475569';
const GOOD = '#15803d';

const paceOf = (dial: number): number =>
    Math.max(30, Math.min(120, Math.round(dial / 5) * 5));
const deliveryOf = (dial: number): number =>
    Math.max(0.3, Math.min(1.2, Math.round(dial * 10) / 10));

export const L3B37PathLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const pace = paceOf(raw);
        const gPerMin = deliveryOf(raw2);
        // round the printed supply before the deficit is taken from it
        const fromFat = Math.round(gPerMin * FAT_KJ_G * 10) / 10;
        const deficit = Math.round((pace - fromFat) * 10) / 10;
        const covered = deficit <= 0;
        const wall = covered ? 0 : Math.round(GLY_KJ / deficit);
        const watts = Math.round((fromFat * 1000) / 60);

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
            const barH = Math.max(9, Math.min(avail * 0.16, 20));
            const barY = artBase - barH - 2;
            const rowY = artTop + 14 + (barY - 16 - (artTop + 14)) / 2;
            // the 50px cap was binding on a desktop stage and left a gap between the
            // journey and the bar; both are now derived from the room available
            const blobW = Math.max(22, Math.min(fullW * 0.24, 70));
            const blobH = Math.max(18, Math.min(avail * 0.34, 92));

            // the fat tissue on the left, drawn as a cluster of droplets
            const fxc = left + blobW / 2;
            ctx.fillStyle = FAT;
            for (let i = 0; i < 5; i++) {
                const a = (i / 5) * Math.PI * 2;
                ctx.beginPath();
                ctx.arc(fxc + Math.cos(a) * blobW * 0.19,
                    rowY + Math.sin(a) * blobH * 0.19,
                    Math.max(3, blobW * 0.17), 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.strokeStyle = FAT_INK;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(fxc, rowY, blobW * 0.46, 0, Math.PI * 2);
            ctx.stroke();

            // the muscle on the right, with the glycogen granule already inside it
            const mxc = left + fullW - blobW / 2;
            ctx.fillStyle = MUSCLE;
            ctx.beginPath();
            ctx.ellipse(mxc, rowY, blobW * 0.48, blobH * 0.46, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = MUSCLE_INK;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.fillStyle = GLY;
            ctx.beginPath();
            ctx.arc(mxc, rowY, Math.max(3, blobW * 0.15), 0, Math.PI * 2);
            ctx.fill();

            // the five steps between them, each a gate the fatty acid has to pass
            const gapL = left + blobW + 8;
            const gapR = left + fullW - blobW - 8;
            const span = Math.max(12, gapR - gapL);
            ctx.strokeStyle = FAT_INK;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(gapL, rowY);
            ctx.lineTo(gapR, rowY);
            ctx.stroke();
            for (let i = 0; i < STEPS; i++) {
                const x = gapL + (span * (i + 0.5)) / STEPS;
                ctx.strokeStyle = MUTED;
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(x, rowY - blobH * 0.26);
                ctx.lineTo(x, rowY + blobH * 0.26);
                ctx.stroke();
            }

            // the bar: what the muscle is spending, split by where it comes from
            const fatW = fullW * Math.max(0, Math.min(1, fromFat / pace));
            ctx.fillStyle = FAT;
            ctx.fillRect(left, barY, fatW, barH);
            ctx.fillStyle = GLY;
            ctx.fillRect(left + fatW, barY, fullW - fatW, barH);
            ctx.strokeStyle = INK;
            ctx.lineWidth = 1.2;
            ctx.strokeRect(left, barY, fullW, barH);

            outlineText(ctx, 'fat tissue', fxc,
                Math.max(artTop + 11, rowY - blobH * 0.5 - 6), 'bold 11px monospace',
                FAT_INK, 'center', blobW + 46);
            outlineText(ctx, 'the muscle', mxc,
                Math.max(artTop + 11, rowY - blobH * 0.5 - 6), 'bold 11px monospace',
                MUSCLE_INK, 'center', blobW + 46);
            // clear of the blobs rather than tucked under the line between them:
            // they reach rowY + 0.46 blobH, and at 0.26 the label sat on top of both
            const stepY = rowY + blobH * 0.5 + 14;
            if (stepY + 6 < barY) {
                outlineText(ctx, STEPS + ' steps to cross', (gapL + gapR) / 2, stepY,
                    'bold 11px monospace', MUTED, 'center', span + 40);
            }
            if (fit >= 1) {
                outlineText(ctx, 'glycogen is already inside', safeRight / 2,
                    artBase + 13, 'bold 11px monospace', GLY, 'center',
                    safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, 'the bar is the muscle demand', safeRight / 2,
                    artBase + 28, 'bold 11px monospace', MUTED, 'center',
                    safeRight - 24);
            }
        }

        outlineText(ctx, 'fat supplies ' + fromFat + ' kJ/min', safeRight / 2,
            stageBottom - 34, 'bold 12px monospace', FAT_INK, 'center',
            safeRight - 30);
        outlineText(ctx, covered ? 'glycogen supplies none'
            : 'glycogen supplies ' + deficit + ' kJ/min', safeRight / 2,
            stageBottom - 14, 'bold 12px monospace', covered ? GOOD : GLY, 'center',
            safeRight - 30);

        fitText(ctx, covered ? 'fat alone covers it' : 'the wall at ' + wall + ' min',
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'fat tops out at ' + watts + ' W', safeRight / 2, 118,
            safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, fromFat / pace)),
                caption: 'Share the Fat Supplies',
                low: '9%: glycogen pays',
                high: '100%: no wall',
                stops: [GLY, '#fcd34d', GOOD] as [string, string, string],
            },
            note: 'The journey a fatty acid makes from fat tissue to a working muscle, '
                + 'with the five steps it has to cross. The glycogen is drawn inside '
                + 'the muscle, because that is where the body keeps it.',
        };
    };

    return (
        <LabCanvas
            title="The Path From Fat to Muscle"
            readout={({ raw }) => 'working at ' + Math.round((paceOf(raw) * 1000) / 60)
                + ' W'}
            controlLabel="How Hard You Are Working"
            controlKey="pathPace"
            controlMin={30}
            controlMax={120}
            controlInitial={80}
            controlStep={5}
            controlDisplay={raw => paceOf(raw) + ' kJ/min'}
            control2={{
                label: 'How Fast Your Fat Can Be Delivered',
                key: 'pathFat',
                min: 0.3,
                max: 1.2,
                initial: 0.7,
                step: 0.1,
                display: raw => deliveryOf(raw) + ' g/min',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do We Store Energy for Later?"
            completeNote="A tap, not a tank!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
