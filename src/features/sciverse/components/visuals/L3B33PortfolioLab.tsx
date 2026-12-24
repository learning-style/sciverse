import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawBee } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The pollinators across the top and eight years of harvest underneath. The bars are
// the quantity the lesson is about -- a ragged row is an orchard nobody can plan around
// -- and the bees above say how many species are sharing the job.
//
// The bees are drawn UNALIKE when their bad years are unalike and converge on one shape
// as the dial rises, because that is what the dial means. At the far end sixteen bees
// are sixteen copies of one bee, and the bars are as ragged as a single species'.
const ONE_SWING = 0.40;        // the year-to-year swing of one species, as a share
const YEARS: number[] = [0.9, -1.3, 0.4, 1.2, -0.7, -1.1, 0.6, 0.0];   // fixed, never random
const RMS = 0.877;             // the root mean square of YEARS, so the swing scales right
const SIZES: number[] = [0.22, -0.18, 0.10, -0.26, 0.18, -0.10, 0.26, -0.22,
    0.14, -0.14, 0.20, -0.20, 0.08, -0.08, 0.24, -0.24];
const INK = '#0f172a';
const BEE = '#fde68a';         // pale, drawing only
const BAR = '#9f1239';         // brightness 0.25
const BAR_FILL = '#fecdd3';    // pale, drawing only
const MUTED = '#475569';       // brightness 0.33

const speciesOf = (dial: number): number => Math.max(1, Math.min(16, Math.round(dial)));
const alikeOf = (dial: number): number =>
    Math.max(0, Math.min(1, Math.round(dial * 20) / 20));

export const L3B33PortfolioLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const n = speciesOf(raw);
        const alike = alikeOf(raw2);
        // the shared part of each species' ups and downs never averages away, so the
        // count behaves like a smaller count -- and at the limit like 1 over alike
        const effective = n / (1 + (n - 1) * alike);
        const swing = ONE_SWING / Math.sqrt(effective);
        const floor = ONE_SWING * Math.sqrt(alike);
        const ceiling = alike > 0 ? 1 / alike : 0;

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

        if (roomy) {
            // the bees take the top third, the harvest years the rest
            const beeBand = Math.max(16, Math.min(artH * 0.34, 108));
            const beeTop = artTop + 2;
            const rows = n > 8 ? 2 : 1;
            const perRow = Math.ceil(n / rows);
            const cellW = fullW / perRow;
            const cellH = beeBand / rows;
            const bw = Math.min(cellW * 0.78, cellH * 0.92, 46);

            for (let i = 0; i < n; i++) {
                const r = Math.floor(i / perRow);
                const c = i - r * perRow;
                const d = (1 - alike) * SIZES[i];
                const w = bw * (1 + d);
                drawBee(ctx, left + cellW * (c + 0.5), beeTop + cellH * (r + 0.5),
                    w, w * 0.78, BEE, INK, (1 - alike) * Math.abs(SIZES[i]) > 0.14);
            }
            outlineText(ctx, n + ' pollinator species', left + fullW / 2,
                beeTop + beeBand + 14, 'bold 11px monospace', MUTED, 'center', fullW - 8);

            // eight years of harvest. Mean height fixed, raggedness set by the swing,
            // so the only thing that changes across the row is evenness.
            const barTop = beeTop + beeBand + 21;
            const barBase = artBase - 14;
            const barH = Math.max(10, barBase - barTop);
            const slot = fullW / YEARS.length;
            const meanY = barBase - barH * 0.58;
            for (let i = 0; i < YEARS.length; i++) {
                const f = 1 + swing * YEARS[i] / RMS;
                const h = Math.max(2, Math.min(barH, barH * 0.58 * f));
                ctx.fillStyle = BAR_FILL;
                ctx.fillRect(left + slot * i + slot * 0.18, barBase - h, slot * 0.64, h);
                ctx.strokeStyle = BAR;
                ctx.lineWidth = 1.1;
                ctx.strokeRect(left + slot * i + slot * 0.18, barBase - h, slot * 0.64, h);
            }
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1.2;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.moveTo(left, meanY);
            ctx.lineTo(left + fullW, meanY);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(left, barBase);
            ctx.lineTo(left + fullW, barBase);
            ctx.stroke();
            outlineText(ctx, 'eight years of harvest', left + fullW / 2, barBase + 11,
                'bold 11px monospace', MUTED, 'center', fullW - 8);
            // the upright direction named where a reader looks for it: a sentence
            // under a chart is not a labelled axis
            ctx.save();
            ctx.translate(left - 9, barTop + barH / 2);
            ctx.rotate(-Math.PI / 2);
            outlineText(ctx, 'harvest', 0, 0, 'bold 11px monospace', MUTED, 'center',
                barH - 8);
            ctx.restore();

            if (fit >= 1) {
                outlineText(ctx, alike > 0
                    ? 'ceiling: ' + ceiling.toFixed(0) + ' species is the most'
                    : 'no ceiling: each species helps',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    alike > 0 ? BAR : MUTED, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, 'swing ' + (swing * 100).toFixed(1) + '%, floor '
            + (floor * 100).toFixed(1) + '%',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'like ' + effective.toFixed(1) + ' of ' + n + ' species',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', BAR, 'center', safeRight - 30);

        fitText(ctx, (swing * 100).toFixed(1) + '% swing in the harvest',
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'eight years of one orchard', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, 1 - swing / ONE_SWING)),
                caption: 'How Steady the Harvest Is',
                low: 'swings by 40%',
                high: 'almost even',
                stops: ['#fecdd3', '#fcd34d', '#15803d'] as [string, string, string],
            },
            note: 'Eight years of one orchard, with its pollinator species above: the more '
                + 'species, and the less alike their bad years, the more even the bars. The '
                + 'shared part of the bad years never averages away.',
        };
    };

    return (
        <LabCanvas
            title="An Orchard and Its Pollinators"
            readout={({ raw }) => speciesOf(raw) + ' species sharing the job'}
            controlLabel="How Many Species"
            controlKey="portfolioN"
            controlMin={1}
            controlMax={16}
            controlInitial={1}
            controlDisplay={raw => speciesOf(raw) + ' species'}
            control2={{
                label: 'How Alike Their Bad Years Are',
                key: 'portfolioAlike',
                min: 0,
                max: 1,
                initial: 0,
                step: 0.05,
                display: raw => alikeOf(raw).toFixed(2),
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Ecosystems Support Human Life?"
            completeNote="The ceiling is one over how alike they are!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
