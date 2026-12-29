import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The dish on the bench the next morning: the round filter lying on its jelly, with one
// colony for every germ the sample happened to hold, and the sample bottle beside it drawn
// to the volume tested. The dots are COUNTABLE on purpose -- the lesson turns on there
// being no such thing as half a colony, so the picture has to be a count and not a bar.
const TNTC = 60;               // past this a laboratory reports 'too many to count'
const LIMIT_ML = 100;          // the volume the standard is written on
const INK = '#0f172a';
const JELLY = '#fde68a';
const DISH = '#92400e';        // brightness 0.29
const GERM = '#be123c';        // brightness 0.33 -- the colonies
const WATER = '#0369a1';
const WATER_PALE = '#bae6fd';
const OK = '#15803d';

const volOf = (dial: number): number =>
    Math.max(10, Math.min(1000, Math.round(dial / 10) * 10));
const perLitreOf = (dial: number): number =>
    Math.max(0, Math.min(120, Math.round(dial / 5) * 5));

export const L2B36DishLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const vol = volOf(raw);
        const perLitre = perLitreOf(raw2);
        // whole germs only: a sample holding 0.5 of one holds none, which is the whole
        // point of the lesson, so this floors rather than rounds
        const dots = Math.floor((perLitre * vol) / 1000);
        const tooMany = dots > TNTC;
        const fails = dots >= 1;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = artBottom - artTop;
        const roomy = band >= 24;
        const fit = roomy ? Math.max(0, Math.min(1, Math.floor((band - 24) / LBL))) : 0;
        const artH = Math.max(2, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;
        const avail = artBase - artTop - 4;

        if (roomy && avail >= 54) {
            const benchY = artBase - 16;
            const r = Math.max(10, Math.min(fullW * 0.26, avail * 0.40, 74,
                (benchY - 4 - (artTop + 17)) / 2));
            const cx = left + fullW * 0.38;
            const cy = benchY - r - 4;

            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(left, benchY + 4);
            ctx.lineTo(left + fullW, benchY + 4);
            ctx.stroke();

            // the dish: jelly, then the filter disc lying on it
            ctx.fillStyle = JELLY;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = DISH;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = DISH;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
            ctx.stroke();

            // the colonies, scattered on a fixed spiral so a count is stable as the
            // dials move -- a dot that jumps about cannot be counted twice over
            const shown = Math.min(dots, TNTC);
            const dr = Math.max(1.6, Math.min(r * 0.075, 5));
            for (let i = 0; i < shown; i++) {
                const ang = i * 2.39996;
                const rad = r * 0.76 * Math.sqrt((i + 0.5) / Math.max(1, shown));
                ctx.fillStyle = GERM;
                ctx.beginPath();
                ctx.arc(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, dr, 0, Math.PI * 2);
                ctx.fill();
            }

            // the sample bottle, filled to the volume tested
            const bw = Math.max(12, Math.min(fullW * 0.13, 38));
            const bh = Math.max(20, Math.min(r * 1.5, 72));
            const bx = left + fullW - bw - 6;
            const by = benchY - bh;
            ctx.strokeStyle = WATER;
            ctx.lineWidth = 1.6;
            ctx.strokeRect(bx, by, bw, bh);
            const fillH = bh * Math.max(0.05, vol / 1000);
            ctx.fillStyle = WATER_PALE;
            ctx.fillRect(bx + 1, benchY - fillH, bw - 2, fillH - 1);

            outlineText(ctx, 'the filter', cx, Math.max(artTop + 11, cy - r - 6),
                'bold 11px monospace', DISH, 'center', fullW * 0.58);
            outlineText(ctx, vol + ' mL tested', left + fullW, benchY + 14,
                'bold 11px monospace', WATER, 'right', fullW * 0.56);

            if (fit >= 1) {
                outlineText(ctx, tooMany ? 'too many to count'
                    : fails ? 'fails: the limit is 0 in 100 mL'
                    : 'passes: no colonies at all',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    fails ? GERM : OK, 'center', safeRight - 24);
            }
        }

        // the conversion gets its own line: the bottle is labelled in millilitres
        // and the dial in germs a litre, and a reader should not have to hold the
        // step between them in their head
        outlineText(ctx, vol + ' mL is ' + (vol / 1000).toFixed(2) + ' litres',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK,
            'center', safeRight - 30);
        outlineText(ctx, perLitre + ' x ' + (vol / 1000).toFixed(2) + ' = '
            + dots + (dots === 1 ? ' germ' : ' germs'),
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', GERM, 'center',
            safeRight - 30);

        fitText(ctx, dots + (dots === 1 ? ' colony' : ' colonies') + ' on the filter',
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'each colony grew from one germ', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, Math.min(dots, TNTC) / TNTC)),
                caption: 'Colonies on the Filter',
                low: '0 colonies',
                high: '60 colonies',
                stops: [OK, '#fcd34d', GERM] as [string, string, string],
            },
            note: 'The dish on the bench the next morning: the round filter lying on '
                + 'its jelly. Every germ caught overnight grew into a colony of millions, '
                + 'big enough to see and to count. The bottle is drawn to the volume '
                + 'poured through.',
        };
    };

    return (
        <LabCanvas
            title="A Filter on Its Jelly"
            readout={({ raw }) => 'cannot see below '
                + Math.round((1000 / volOf(raw)) * 10) / 10 + ' a litre'}
            controlLabel="How Much Water You Test"
            controlKey="dishVol"
            controlMin={10}
            controlMax={1000}
            controlInitial={LIMIT_ML}
            controlStep={10}
            controlDisplay={raw => volOf(raw) + ' mL'}
            control2={{
                label: 'Germs in the Water',
                key: 'dishPerLitre',
                min: 0,
                max: 120,
                initial: 10,
                step: 5,
                display: raw => perLitreOf(raw) + ' a litre',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do We Make Water Safe to Drink?"
            completeNote="Zero is short for a volume!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
