import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A filter bed cut down the middle, with the water one run makes standing beside it.
// The bed is drawn AT THE END of its run -- it always holds its full 1,500 g/m2 -- so
// what the speed dial changes is how DEEP that dirt sits, because faster water drives it
// further in. The column beside it is the lesson's finding made true by construction:
// its height is capacity / dirt, which has no speed in it, so dragging the speed dial
// moves the bed and the clock and leaves the column exactly where it was.
const CAP = 1500;        // g of solids a square metre holds before the head loss stops it
const WASH = 5;          // m3 a square metre spends on one backwash
const VOL_MAX = 300;     // CAP / the cleanest water the dial offers, for the column scale
const INK = '#0f172a';
const SAND = '#fde68a';
const SAND_INK = '#92400e';
const DIRT = '#44403c';
const WATER = '#0369a1';
const WATER_PALE = '#bae6fd';
const MUTED = '#475569';

const fluxOf = (dial: number): number => Math.max(2, Math.min(20, Math.round(dial)));
const dirtOf = (dial: number): number => Math.max(5, Math.min(30, Math.round(dial)));

export const L3P36BedLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const flux = fluxOf(raw);
        const dirt = dirtOf(raw2);
        // round each printed number before anything is derived from it, so the
        // arithmetic on the screen is the arithmetic the screen did
        const arriving = flux * dirt;                               // g/m2/h, a whole number
        const run = Math.round((CAP / arriving) * 10) / 10;         // hours
        const vol = Math.round(CAP / dirt);                         // m3 per m2 in one run
        const share = Math.round((WASH / vol) * 1000) / 10;         // per cent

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
            // slots from the floor up: the ground line, then the bed, then whatever
            // room is left above it for the inflow arrows and their label
            const groundY = artBase - 2;
            const bedW = Math.max(60, Math.min(fullW * 0.54, 190));
            const colW = Math.max(16, Math.min(fullW * 0.17, 46));
            const bedX = left;
            const colX = left + fullW - colW;
            // the inflow arrows and their label want room above the bed; where the
            // stage cannot spare it they are dropped rather than drawn into the text
            const headroom = avail >= 96 ? 26 : 4;
            const bedH = Math.max(28, Math.min(avail - headroom, 190));
            const bedY = groundY - bedH;
            const waterH = Math.max(8, bedH * 0.26);
            const sandY = bedY + waterH;
            const sandH = bedH - waterH;

            // standing water above the sand -- the 2.5 m of head that does the pushing
            ctx.fillStyle = WATER_PALE;
            ctx.fillRect(bedX, bedY, bedW, waterH);
            // the sand itself
            ctx.fillStyle = SAND;
            ctx.fillRect(bedX, sandY, bedW, sandH);
            // the dirt. Its MASS is always the full capacity; what the speed dial
            // changes is how far into the bed it has been driven, so the band grows
            // deeper and paler together and the area it covers stays the same.
            const deep = Math.max(0.10, Math.min(0.85, flux / 20));
            const dirtH = sandH * deep;
            const rows = Math.max(2, Math.min(14, Math.round(dirtH / 5)));
            for (let i = 0; i < rows; i++) {
                const y = sandY + (dirtH * i) / rows;
                ctx.globalAlpha = 0.85 * (1 - i / rows) + 0.12;
                ctx.fillStyle = DIRT;
                ctx.fillRect(bedX, y, bedW, Math.max(1, dirtH / rows - 0.6));
            }
            ctx.globalAlpha = 1;
            ctx.strokeStyle = SAND_INK;
            ctx.lineWidth = 1.6;
            ctx.strokeRect(bedX, bedY, bedW, bedH);
            ctx.beginPath();
            ctx.moveTo(bedX, sandY);
            ctx.lineTo(bedX + bedW, sandY);
            ctx.stroke();

            // the water arriving, drawn as arrows whose number follows the speed
            const inflow = bedY - 18 > artTop + 11;
            const arrows = inflow ? Math.max(2, Math.min(7, Math.round(flux / 3) + 1)) : 0;
            ctx.strokeStyle = WATER;
            ctx.lineWidth = 1.4;
            for (let i = 0; i < arrows; i++) {
                const x = bedX + (bedW * (i + 0.5)) / arrows;
                const y0 = bedY - 13;
                ctx.beginPath();
                ctx.moveTo(x, y0);
                ctx.lineTo(x, bedY - 2);
                ctx.moveTo(x - 3, bedY - 5);
                ctx.lineTo(x, bedY - 2);
                ctx.lineTo(x + 3, bedY - 5);
                ctx.stroke();
            }

            // the water one run makes. Its height is capacity / dirt, so the speed
            // dial cannot move it -- which is the whole finding, drawn rather than said.
            const colBase = groundY;
            const colH = Math.max(6, (vol / VOL_MAX) * bedH);
            const colY = colBase - colH;
            ctx.fillStyle = WATER_PALE;
            ctx.fillRect(colX, colY, colW, colH);
            const washH = Math.max(2, (WASH / VOL_MAX) * bedH);
            ctx.fillStyle = WATER;
            ctx.fillRect(colX, colBase - washH, colW, washH);
            ctx.strokeStyle = WATER;
            ctx.lineWidth = 1.4;
            ctx.strokeRect(colX, colY, colW, colH);

            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(left, groundY);
            ctx.lineTo(left + fullW, groundY);
            ctx.stroke();

            if (inflow) {
                outlineText(ctx, flux + ' m³/m²/h', bedX + bedW / 2, bedY - 16,
                    'bold 11px monospace', WATER, 'center', bedW - 6);
            }
            if (waterH >= 15) {
                outlineText(ctx, 'dirt ' + dirt + ' mg/L', bedX + bedW - 5, bedY + 13,
                    'bold 11px monospace', WATER, 'right', bedW - 8);
            }
            outlineText(ctx, 'sand', bedX + 5, sandY + sandH - 5,
                'bold 11px monospace', SAND_INK, 'left', bedW * 0.5);
            if (dirtH >= 11) {
                outlineText(ctx, 'dirt ' + CAP + ' g/m²', bedX + bedW - 5, sandY + 11,
                    'bold 11px monospace', '#f5f5f4', 'right', bedW - 8);
            }
            if (fit >= 1) {
                outlineText(ctx, vol + ' m³ per m²', left + fullW,
                    artBase + 13, 'bold 11px monospace', WATER, 'right',
                    Math.min(safeRight - 24, 150));
            }
            if (fit >= 2) {
                outlineText(ctx, 'washing takes ' + WASH + ' of them',
                    safeRight / 2, artBase + 28, 'bold 11px monospace', MUTED,
                    'center', safeRight - 24);
            }
        }

        outlineText(ctx, flux + ' x ' + dirt + ' = ' + arriving + ' g/m²/h',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center',
            safeRight - 30);
        outlineText(ctx, 'run = ' + CAP + ' / ' + arriving + ' = ' + run + ' h',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', SAND_INK, 'center',
            safeRight - 30);

        fitText(ctx, 'a filter run: ' + run + ' hours', safeRight / 2, 94,
            safeRight - 24, 16);
        fitText(ctx, vol + ' m³ from every m² of bed', safeRight / 2, 118,
            safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, (share - 1.6) / 8.5)),
                caption: 'Water Spent Washing',
                low: '1.7%: almost none',
                high: '10%: one in ten',
                stops: ['#15803d', '#fcd34d', '#b45309'] as [string, string, string],
            },
            note: 'A filter bed cut down the middle, with all the dirt it can hold, and the '
                + 'water one run makes standing beside it. Faster water drives the dirt '
                + 'deeper. Dirtier water shortens the run and the column together.',
        };
    };

    return (
        <LabCanvas
            title="A Filter Bed Fills Up"
            readout={({ raw }) => 'each m² passes ' + fluxOf(raw) * 1000 + ' L an hour'}
            controlLabel="Water Through Each Square Metre"
            controlKey="bedFlux"
            controlMin={2}
            controlMax={20}
            controlInitial={5}
            controlStep={1}
            controlDisplay={raw => fluxOf(raw) + ' m³/m²/h'}
            control2={{
                label: 'How Dirty the Water Is',
                key: 'bedDirt',
                min: 5,
                max: 30,
                initial: 5,
                step: 1,
                display: raw => dirtOf(raw) + ' mg/L',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do We Make Water Safe to Drink?"
            completeNote="The flow cancels out!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
