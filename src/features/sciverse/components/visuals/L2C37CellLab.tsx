import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The cell itself, drawn as a battery with its two label numbers on it and its energy
// shown as how full it is. In the corner stands the hill from L2P37 with the water that
// would hold the same energy, labelled in kilograms -- a locator rather than a second
// subject, so the comparison the lesson turns on needs no caption.
const WH_PER_KG = 250;       // what a modern lithium cell manages, casing included
const LIFT = 100;            // the hill the water comparison is made against, in metres
const INK = '#0f172a';
const CELL = '#047857';
const CELL_PALE = '#6ee7b7';
const SHELL = '#064e3b';
const WATER = '#0369a1';
const WATER_PALE = '#bae6fd';
const ROCK = '#a8a29e';
const MUTED = '#475569';

const ahOf = (dial: number): number => Math.max(1, Math.min(100, Math.round(dial)));
// step 0.1, not 0.2: at 0.2 from a 1.2 minimum the dial lands on 3.6 and 3.8 and
// can never reach 3.7, which is the figure the whole lesson is written on
const voltOf = (dial: number): number =>
    Math.max(1.2, Math.min(4, Math.round(dial * 10) / 10));

export const L2C37CellLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const ah = ahOf(raw);
        const volts = voltOf(raw2);
        // round the printed energy first, then derive the mass and the water from it
        const wh = Math.round(ah * volts * 10) / 10;
        const grams = Math.round((wh / WH_PER_KG) * 1000);
        const waterKg = Math.round((wh * 3600) / (9.8 * LIFT));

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
            const cellW = Math.max(40, Math.min(fullW * 0.44, 118));
            // a cell is about twice as tall as it is wide; at 1.25 the cap was
            // binding and left 44% of the stage empty above it
            const cellH = Math.max(34, Math.min(avail - 20, cellW * 2.0, 170));
            const cx = left + cellW / 2 + 4;
            const cellTop = baseY - cellH;

            // the cell: a body, a terminal on top, and a fill that follows the energy
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(cx - cellW / 2, cellTop, cellW, cellH);
            const fillH = cellH * Math.max(0.04, Math.min(1, wh / 400));
            ctx.fillStyle = CELL_PALE;
            ctx.fillRect(cx - cellW / 2, baseY - fillH, cellW, fillH);
            ctx.strokeStyle = SHELL;
            ctx.lineWidth = 2;
            ctx.strokeRect(cx - cellW / 2, cellTop, cellW, cellH);
            const tw = Math.max(8, cellW * 0.22);
            ctx.fillStyle = SHELL;
            ctx.fillRect(cx - tw / 2, cellTop - 5, tw, 5);

            // the two label numbers, printed on the cell where a label really is
            outlineText(ctx, ah + ' Ah', cx, cellTop + 15, 'bold 12px monospace',
                SHELL, 'center', cellW - 8);
            outlineText(ctx, volts + ' V', cx, cellTop + 30, 'bold 12px monospace',
                SHELL, 'center', cellW - 8);

            // the locator: L2P37's hill, small, with the water that holds the same
            const hillW = Math.max(26, Math.min(fullW - cellW - 18, 94));
            const hx = left + fullW - hillW / 2 - 4;
            const hillH = Math.max(16, Math.min(cellH * 0.62, 62));
            ctx.fillStyle = ROCK;
            ctx.beginPath();
            ctx.moveTo(hx - hillW / 2, baseY);
            ctx.lineTo(hx - hillW * 0.17, baseY - hillH);
            ctx.lineTo(hx + hillW * 0.17, baseY - hillH);
            ctx.lineTo(hx + hillW / 2, baseY);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1.2;
            ctx.stroke();
            const pondW = hillW * 0.34;
            const pondH = Math.max(3, Math.min(hillH * 0.2, 9));
            ctx.fillStyle = WATER_PALE;
            ctx.fillRect(hx - pondW / 2, baseY - hillH - pondH, pondW, pondH);
            ctx.strokeStyle = WATER;
            ctx.lineWidth = 1.2;
            ctx.strokeRect(hx - pondW / 2, baseY - hillH - pondH, pondW, pondH);

            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(left, baseY);
            ctx.lineTo(left + fullW, baseY);
            ctx.stroke();

            outlineText(ctx, grams + ' g', cx, Math.max(artTop + 11, cellTop - 10),
                'bold 11px monospace', CELL, 'center', cellW + 30);
            outlineText(ctx, waterKg + ' kg of water', hx,
                Math.max(artTop + 11, baseY - hillH - pondH - 6),
                'bold 11px monospace', WATER, 'center',
                Math.min(fullW * 0.64, 140));
            if (fit >= 1) {
                outlineText(ctx, 'both hold the same energy', safeRight / 2,
                    artBase + 13, 'bold 11px monospace', MUTED, 'center',
                    safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, 'water lifted ' + LIFT + ' m', safeRight / 2,
                    artBase + 28, 'bold 11px monospace', MUTED, 'center',
                    safeRight - 24);
            }
        }

        outlineText(ctx, ah + ' Ah x ' + volts + ' V', safeRight / 2,
            stageBottom - 34, 'bold 12px monospace', SHELL, 'center', safeRight - 30);
        outlineText(ctx, 'energy = ' + wh + ' Wh', safeRight / 2, stageBottom - 14,
            'bold 12px monospace', INK, 'center', safeRight - 30);

        fitText(ctx, wh + ' Wh in ' + grams + ' g', safeRight / 2, 94,
            safeRight - 24, 16);
        fitText(ctx, 'or ' + waterKg + ' kg of lifted water', safeRight / 2, 118,
            safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, wh / 400)),
                caption: 'Energy on the Label',
                low: '1.2 Wh: under an AA',
                high: '400 Wh: a car',
                stops: ['#a7f3d0', '#34d399', CELL] as [string, string, string],
            },
            note: 'A battery with the two numbers that are printed on every label, and '
                + 'behind it the hill from L2P37 holding exactly the same energy in '
                + 'lifted water. Only the two numbers multiplied together is energy.',
        };
    };

    return (
        <LabCanvas
            title="What a Battery Label Means"
            readout={({ raw }) => ahOf(raw) * 1000 + ' mAh on the label'}
            controlLabel="Charge on the Label"
            controlKey="cellAh"
            controlMin={1}
            controlMax={100}
            controlInitial={4}
            controlStep={1}
            controlDisplay={raw => ahOf(raw) + ' Ah'}
            control2={{
                label: 'Volts on the Label',
                key: 'cellVolts',
                min: 1.2,
                max: 4,
                initial: 3.7,
                step: 0.1,
                display: raw => voltOf(raw) + ' V',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do We Store Energy for Later?"
            completeNote="Charge is not energy!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
