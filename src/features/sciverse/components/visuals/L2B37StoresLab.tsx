import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The two stores drawn side by side AS THE BODY CARRIES THEM -- so the glycogen block is
// four parts, one of glycogen and three of the water bound to it, and the shading says so
// without a caption. The blocks are scaled by MASS CARRIED rather than by energy, because
// the lesson's finding is that those two rankings disagree.
const GLY_G = 500;           // grams of glycogen, the figure L2B21 already states
const GLY_KJ = 17;           // kJ per gram of glycogen
const FAT_KJ = 37;           // kJ per gram of fat
const WATER_PER_G = 3;       // grams of water bound to each gram of glycogen
const INK = '#0f172a';
const FAT = '#f59e0b';
const FAT_INK = '#92400e';
const GLY = '#be123c';
const WET = '#bae6fd';
const WATER_INK = '#0369a1';
const MUTED = '#475569';

const fatOf = (dial: number): number => Math.max(5, Math.min(30, Math.round(dial)));
const paceOf = (dial: number): number =>
    Math.max(10, Math.min(100, Math.round(dial / 5) * 5));

export const L2B37StoresLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const fatKg = fatOf(raw);
        const pace = paceOf(raw2);
        const glyKj = GLY_G * GLY_KJ;
        const fatKj = fatKg * 1000 * FAT_KJ;
        const glyH = Math.round((glyKj / pace / 60) * 10) / 10;
        const fatH = Math.round(fatKj / pace / 60);
        const glyCarried = (GLY_G * (1 + WATER_PER_G)) / 1000;   // kg on the body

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
            const baseY = artBase - 4;
            const headroom = 14;
            const tall = Math.max(20, avail - headroom);
            const colW = Math.max(18, Math.min(fullW * 0.26, 70));
            const gx = left + fullW * 0.22;
            const fx = left + fullW * 0.72;

            // both blocks on ONE mass scale, so the eye compares what is carried
            const px = tall / 30;
            const fatH2 = Math.max(6, fatKg * px);
            const glyH2 = Math.max(5, glyCarried * px);

            // the glycogen block: a quarter of it is glycogen, three quarters water
            const dry = glyH2 / (1 + WATER_PER_G);
            ctx.fillStyle = WET;
            ctx.fillRect(gx - colW / 2, baseY - glyH2, colW, glyH2 - dry);
            ctx.fillStyle = GLY;
            ctx.fillRect(gx - colW / 2, baseY - dry, colW, dry);
            ctx.strokeStyle = GLY;
            ctx.lineWidth = 1.4;
            ctx.strokeRect(gx - colW / 2, baseY - glyH2, colW, glyH2);

            ctx.fillStyle = FAT;
            ctx.fillRect(fx - colW / 2, baseY - fatH2, colW, fatH2);
            ctx.strokeStyle = FAT_INK;
            ctx.lineWidth = 1.4;
            ctx.strokeRect(fx - colW / 2, baseY - fatH2, colW, fatH2);

            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(left, baseY);
            ctx.lineTo(left + fullW, baseY);
            ctx.stroke();

            outlineText(ctx, 'glycogen', gx, Math.max(artTop + 11, baseY - glyH2 - 6),
                'bold 11px monospace', GLY, 'center', Math.min(fullW * 0.44, 110));
            outlineText(ctx, 'fat', fx, Math.max(artTop + 11, baseY - fatH2 - 6),
                'bold 11px monospace', FAT_INK, 'center', Math.min(fullW * 0.44, 110));
            if (glyH2 - dry >= 11) {
                outlineText(ctx, 'water', gx, baseY - dry - 4, 'bold 11px monospace',
                    WATER_INK, 'center', colW + 20);
            }
            if (fit >= 1) {
                outlineText(ctx, glyH + ' hours against ' + fatH, safeRight / 2,
                    artBase + 13, 'bold 11px monospace', INK, 'center',
                    safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, 'drawn by what they weigh', safeRight / 2,
                    artBase + 28, 'bold 11px monospace', MUTED, 'center',
                    safeRight - 24);
            }
        }

        outlineText(ctx, 'glycogen: ' + glyKj.toLocaleString() + ' kJ',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', GLY, 'center',
            safeRight - 30);
        outlineText(ctx, 'fat: ' + fatKj.toLocaleString() + ' kJ',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', FAT_INK,
            'center', safeRight - 30);

        fitText(ctx, 'fat lasts ' + fatH + ' hours', safeRight / 2, 94,
            safeRight - 24, 16);
        fitText(ctx, 'glycogen lasts ' + glyH + ' hours', safeRight / 2, 118,
            safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, (fatKj / glyKj - 10) / 120)),
                caption: 'Fat Against Glycogen',
                low: '22x the glycogen',
                high: '130x the glycogen',
                stops: ['#fde68a', '#fbbf24', FAT] as [string, string, string],
            },
            note: 'The two stores drawn as the body actually carries them, on one scale '
                + 'of weight. Three quarters of the glycogen block is the water bound to '
                + 'it, and none of that water holds any energy at all.',
        };
    };

    return (
        <LabCanvas
            title="The Body's Two Fuel Stores"
            readout={({ raw }) => fatOf(raw) + ' kg of fat on board'}
            controlLabel="How Much Fat You Carry"
            controlKey="storeFat"
            controlMin={5}
            controlMax={30}
            controlInitial={12}
            controlStep={1}
            controlDisplay={raw => fatOf(raw) + ' kg'}
            control2={{
                label: 'How Hard You Are Working',
                key: 'storePace',
                min: 10,
                max: 100,
                initial: 60,
                step: 5,
                display: raw => paceOf(raw) + ' kJ/min',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do We Store Energy for Later?"
            completeNote="Glycogen carries water!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
