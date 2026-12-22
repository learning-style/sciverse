import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A division drawn as COUNTING, the way L3B21's dots were. One square is one litre of
// river, and the lesson's answer is how many squares one litre of discharge demands --
// so the learner counts rows of ten rather than reading a ratio off a bar. A bar would
// make 33 look like a length; a grid makes it look like thirty-three.
//
// The single discharge litre is drawn at the same square size on the left, so the
// comparison is one square against a block of them, true by construction.
const PER_ROW = 10;
const MAX_SQ = 50;             // the dials are chosen so the count never passes this
const INK = '#0f172a';
const RIVER = '#047857';       // brightness 0.37
const RIVERFILL = '#a7f3d0';   // pale, drawing only
const WASTE = '#b45309';       // brightness 0.41

const bodOf = (dial: number): number => Math.max(5, Math.min(300, Math.round(dial / 5) * 5));
const oxyOf = (dial: number): number => Math.max(6, Math.min(12, Math.round(dial * 2) / 2));

export const L2C31RiverLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const bod = bodOf(raw);
        const oxy = oxyOf(raw2);
        const litres = bod / oxy;
        const whole = Math.min(MAX_SQ, Math.floor(litres));
        const part = Math.min(1, Math.max(0, litres - whole));
        const adds = litres < 1;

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

        // the grid is sized so five rows of ten fit the band, and the lone discharge
        // square is the SAME size, which is what makes the comparison honest
        const gridW = Math.max(30, fullW * 0.72);
        const gridX = left + fullW - gridW;
        const byW = gridW / PER_ROW;
        const rows = Math.ceil(MAX_SQ / PER_ROW);
        const byH = Math.max(2, (artH - 6) / rows);
        const sq = Math.max(2, Math.min(byW, byH, 20));
        const gap = Math.max(0.5, sq * 0.12);
        const cell = sq - gap;
        const gridTop = artTop + 2 + Math.max(0, (artH - rows * sq) / 2);

        if (roomy) {
            // the one litre of discharge, on the left, at the same scale
            ctx.fillStyle = WASTE;
            ctx.fillRect(left, gridTop, cell, cell);

            // the river it demands, counted in squares of ten
            for (let i = 0; i < whole; i++) {
                const cx = gridX + (i % PER_ROW) * sq;
                const cy = gridTop + Math.floor(i / PER_ROW) * sq;
                ctx.fillStyle = RIVERFILL;
                ctx.fillRect(cx, cy, cell, cell);
                ctx.strokeStyle = RIVER;
                ctx.lineWidth = 0.8;
                ctx.strokeRect(cx, cy, cell, cell);
            }
            if (part > 0.01 && whole < MAX_SQ) {
                const cx = gridX + (whole % PER_ROW) * sq;
                const cy = gridTop + Math.floor(whole / PER_ROW) * sq;
                ctx.fillStyle = RIVERFILL;
                ctx.fillRect(cx, cy + cell * (1 - part), cell, cell * part);
                ctx.strokeStyle = RIVER;
                ctx.lineWidth = 0.8;
                ctx.strokeRect(cx, cy, cell, cell);
            }

            // a drop crossing from the discharge square into the block it costs
            const span = Math.max(14, gridX - left - cell);
            const march = (t * 34) % span;
            ctx.fillStyle = WASTE;
            ctx.beginPath();
            ctx.arc(left + cell + march, gridTop + cell / 2, 1.8, 0, Math.PI * 2);
            ctx.fill();

            const rowY = (i: number) => artBase + 13 + i * LBL;
            if (fit >= 1) {
                // Full width, centred. Tucked under the discharge square this had about
                // 47px to render 22 characters in, so it came out at 8px -- the column
                // beside a grid that takes 72% of the width is not a place for a label.
                outlineText(ctx, 'one litre of discharge, left', safeRight / 2, rowY(0),
                    'bold 11px monospace', WASTE, 'center', safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, 'one square is a litre of river', safeRight / 2, rowY(1),
                    'bold 11px monospace', RIVER, 'center', safeRight - 24);
            }
            if (fit >= 3) {
                outlineText(ctx, adds ? 'cleaner than the river it enters'
                    : litres < 5 ? 'a brook could pay this'
                        : 'this needs a river',
                    safeRight / 2, rowY(2), 'bold 11px monospace',
                    adds || litres < 5 ? RIVER : WASTE, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, bod + ' mg/L / ' + oxy + ' mg/L',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, '= ' + litres.toFixed(1) + ' litres of river',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            litres < 5 ? RIVER : WASTE, 'center', safeRight - 30);

        fitText(ctx, litres.toFixed(1) + ' litres of river', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'for every litre of discharge', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, litres / MAX_SQ)),
                caption: 'River Spent per Litre',
                low: 'a brook is enough',
                high: 'a whole river',
                stops: [RIVERFILL, '#fcd34d', WASTE] as [string, string, string],
            },
            note: 'One litre of discharge on the left, and the river it leaves stripped of '
                + 'oxygen counted out beside it, a square to the litre. A demand of '
                + bod + ' mg/L against a river holding ' + oxy + ' leaves '
                + litres.toFixed(1) + ' litres spent.',
        };
    };

    return (
        <LabCanvas
            title="River Spent per Litre of Sewage"
            readout={({ raw }) => 'Oxygen demand ' + bodOf(raw) + ' mg/L'}
            controlLabel="Oxygen Demand of the Discharge"
            controlKey="riverBod"
            controlMin={5}
            controlMax={300}
            controlInitial={300}
            controlDisplay={raw => bodOf(raw) + ' mg/L'}
            control2={{
                label: 'Oxygen the River Holds',
                key: 'riverOxy',
                min: 6,
                max: 12,
                initial: 9,
                step: 0.5,
                display: raw => oxyOf(raw) + ' mg/L',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do Cities Move Water and Waste?"
            completeNote="It is food, not dirt!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
