import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawBee } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A reader asked what "the job" was, and the canvas could not say -- it said job six
// times and never once said what the job WAS. It is pollination, the lesson's own
// example, so the canvas says that word instead; and the twelve species are drawn as
// bees rather than as dots, because a dot is not a species either.
const MAX_SPECIES = 12;
const INK = '#9d174d';         // brightness 0.21
const MUTED = '#475569';       // brightness 0.33

export const L2B33BackupLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const n = Math.max(1, Math.round(raw));
        const p = Math.max(1, Math.round(raw2)) / 100;
        const survives = 1 - Math.pow(1 - p, n);

        // The species that can do this one job
        const iconTop = stageTop + 34;
        const perRow = 6;
        const cell = Math.min(46, (safeRight - 60) / perRow);
        for (let i = 0; i < MAX_SPECIES; i++) {
            const cx = safeRight / 2 - (perRow * cell) / 2 + (i % perRow) * cell + cell / 2;
            const cy = iconTop + Math.floor(i / perRow) * (cell + 4) + cell / 2;
            const present = i < n;
            ctx.globalAlpha = present ? 1 : 0.16;
            // the darker the bee, the better its chance -- the same encoding the dots
            // carried, now on something a reader can name
            drawBee(ctx, cx, cy, cell * 0.82, cell * 0.64,
                present ? `rgba(190,24,93,${0.22 + p * 0.65})` : '#cbd5e1',
                INK, i % 3 === 0);
            ctx.globalAlpha = 1;
        }
        outlineText(ctx, `${n} species, each ${Math.round(p * 100)}%`,
            safeRight / 2, iconTop + 2 * (cell + 4) + 26, 'bold 13px monospace', '#0f172a', 'center', safeRight - 30);

        // How the answer grows as species are added
        const gTop = iconTop + 2 * (cell + 4) + 44;
        const gBottom = stageBottom - 30;
        const gH = Math.max(60, gBottom - gTop);
        // the left margin has to hold the turned axis name AND the per-cent ticks, so
        // the chart starts further right than it used to: at gX 62 the two overlapped
        const gX = 84;
        const gW = Math.max(60, safeRight - gX - 24);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(gX, gTop);
        ctx.lineTo(gX, gBottom);
        ctx.lineTo(gX + gW, gBottom);
        ctx.stroke();
        ctx.strokeStyle = '#be185d';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 1; i <= MAX_SPECIES; i++) {
            const px = gX + (gW * (i - 1)) / (MAX_SPECIES - 1);
            const py = gBottom - (1 - Math.pow(1 - p, i)) * gH;
            if (i === 1) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        const dotX = gX + (gW * (n - 1)) / (MAX_SPECIES - 1);
        const dotY = gBottom - survives * gH;
        ctx.fillStyle = '#be185d';
        ctx.beginPath();
        ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#475569';
        ctx.font = '11px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('100%', gX - 6, gTop + 10);
        ctx.fillText('0%', gX - 6, gBottom);
        ctx.textAlign = 'center';
        // both axes named, and the upright one turned into the left margin -- a
        // sentence under a chart is not a labelled axis
        outlineText(ctx, 'pollinator species', gX + gW / 2, gBottom + 18,
            'bold 11px monospace', MUTED, 'center', gW);
        ctx.save();
        ctx.translate(gX - 30, gTop + gH / 2);
        ctx.rotate(-Math.PI / 2);
        outlineText(ctx, 'chance of pollination', 0, 0, 'bold 11px monospace',
            MUTED, 'center', gH - 8);
        ctx.restore();

        fitText(ctx, `${(survives * 100).toFixed(1)}% chance of pollination`,
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'Independent defences, not names',
            safeRight / 2, 118, safeRight - 24, 13);

        // the note is the slot with room for a sentence, so it is where the species
        // get named: a reader asked for one and the canvas had none
        const note = n === 1
            ? 'Twelve bees that could all pollinate this meadow -- a honeybee, a bumblebee, a hoverfly. Only one is present, so the pollination is exactly as fragile as that one species.'
            : survives > 0.95
                ? 'Twelve bees that could all pollinate this meadow -- a honeybee, a bumblebee, a hoverfly. Very safe now: each extra species barely moves it, which is diminishing returns.'
                : 'Twelve bees that could all pollinate this meadow -- a honeybee, a bumblebee, a hoverfly. Each extra species multiplies the remaining failure down again.';
        return {
            meter: {
                fraction: survives,
                caption: 'Chance of Pollination',
                low: 'almost never',
                high: 'almost certain',
            },
            note,
        };
    };

    return (
        <LabCanvas
            title="Pollinators in a Meadow"
            readout={({ raw }) => `${Math.max(1, Math.round(raw))} pollinator species`}
            controlLabel="Pollinator Species"
            controlKey="speciesCount"
            controlMin={1}
            controlMax={MAX_SPECIES}
            controlInitial={1}
            controlDisplay={raw => `${Math.max(1, Math.round(raw))} species`}
            control2={{
                label: 'Chance Each One Survives',
                key: 'survivalChance',
                min: 10,
                max: 90,
                initial: 30,
                display: raw => `${Math.round(raw)}% chance each`,
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do Ecosystems Support Human Life?"
            completeNote="Independent defences, not names!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
