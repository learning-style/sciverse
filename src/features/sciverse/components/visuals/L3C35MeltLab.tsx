import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A furnace of molten aluminium with the iron drawn as countable dots. The dots never
// leave the picture however the dials are set, which is the lesson's claim made true by
// construction: melting is a change of state and a change of state removes nothing. One
// dot is 0.05% iron and the can-sheet limit is 0.50%, so the limit is exactly ten dots
// and a reader can count rather than read a percentage off a bar.
const PER_DOT = 0.05;          // % iron that one dot stands for
const LIMIT_DOTS = 10;         // 0.50% is what can sheet allows
const PRIMARY_FE = 0.05;       // % iron in metal straight from electrolysis
const ORE_KWH = 14;            // kWh per kg, primary
const MELT_KWH = 0.7;          // kWh per kg, scrap
const INK = '#0f172a';
const MELT = '#f59e0b';        // the glowing metal -- pale, so it is a fill only
const MELT_INK = '#92400e';    // brightness 0.26 -- the words
const IRON = '#334155';        // brightness 0.26 -- the iron dots
const OVER = '#b91c1c';        // brightness 0.31 -- dots past the limit
const WALL = '#475569';
// A fixed five-by-five lattice through the melt, filled in a scattered order, so
// the dots read as iron DISSOLVED among the aluminium rather than settled at the
// bottom -- which is what the lesson spends its misconception node denying. Any
// prefix of this order touches every row and every column.
const SLOTS = [12, 6, 18, 8, 16, 2, 22, 10, 14, 4, 20, 0, 24, 7, 17,
    11, 13, 1, 23, 5, 19, 3, 21, 9, 15];
const OK = '#15803d';

const scrapFeOf = (dial: number): number =>
    Math.max(0.05, Math.min(1.2, Math.round(dial * 20) / 20));
const shareOf = (dial: number): number => Math.max(0, Math.min(100, Math.round(dial / 5) * 5));

export const L3C35MeltLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const scrapFe = scrapFeOf(raw);
        const share = shareOf(raw2) / 100;
        // Round to the DOTS that get drawn, then derive the percentage from them, so the
        // number printed and the dots counted can never disagree.
        const dots = Math.max(1, Math.round((scrapFe * share + PRIMARY_FE * (1 - share)) / PER_DOT));
        const meltFe = dots * PER_DOT;
        const over = dots - LIMIT_DOTS;
        const kwh = share * MELT_KWH + (1 - share) * ORE_KWH;
        const saved = Math.round((ORE_KWH - kwh) * 100) / 100;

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

        // Built from the base upwards with explicit slots. The first version pinned
        // the pot to a fraction of artH and then floored the dot spacing, so on a
        // phone the top rows of iron were drawn 16px ABOVE the molten metal, and the
        // legend landed 5px from the verdict row.
        const avail = artBase - artTop - 4;
        const drawable = roomy && avail >= 52;
        if (drawable) {
            const showLegend = avail >= 70;
            const showChute = avail >= 118;
            const potBase = artBase - (showLegend ? 20 : 2);
            const potTop = artTop + (showChute ? 50 : 16);
            const potW = Math.min(fullW * 0.62, 236);
            const cx = left + fullW * 0.50;
            const halfTop = potW / 2;
            const halfBase = potW * 0.38;

            // the charge going in: one bar above the pot, scrap and new metal in the
            // proportion the second dial sets
            if (showChute) {
                const chuteW = Math.max(12, potW * 0.70);
                ctx.fillStyle = IRON;
                ctx.fillRect(cx - chuteW / 2, artTop + 6, chuteW * share, 7);
                ctx.fillStyle = '#cbd5e1';
                ctx.fillRect(cx - chuteW / 2 + chuteW * share, artTop + 6,
                    chuteW * (1 - share), 7);
                ctx.strokeStyle = WALL;
                ctx.lineWidth = 1;
                ctx.strokeRect(cx - chuteW / 2, artTop + 6, chuteW, 7);
                ctx.setLineDash([3, 3]);
                ctx.beginPath();
                ctx.moveTo(cx, artTop + 30);
                ctx.lineTo(cx, potTop - 2);
                ctx.stroke();
                ctx.setLineDash([]);
                outlineText(ctx, 'scrap | new metal', cx, artTop + 26,
                    'bold 11px monospace', WALL, 'center', fullW * 0.52);
            }

            // the molten metal
            ctx.fillStyle = MELT;
            ctx.beginPath();
            ctx.moveTo(cx - halfTop, potTop);
            ctx.lineTo(cx + halfTop, potTop);
            ctx.lineTo(cx + halfBase, potBase);
            ctx.lineTo(cx - halfBase, potBase);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = WALL;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(cx - halfTop, potTop);
            ctx.lineTo(cx - halfBase, potBase);
            ctx.lineTo(cx + halfBase, potBase);
            ctx.lineTo(cx + halfTop, potTop);
            ctx.stroke();

            // the iron: the lattice always spans the whole melt and the dots fill it
            // scattered, so the picture reads as a concentration. Spacing is derived
            // from the pot rather than floored, so no row can climb out of the metal.
            const latTop = potTop + 14;
            const gapY = Math.max(3, (potBase - 14 - latTop) / 4);
            const gapX = Math.max(5, potW * 0.72 / 4);
            const dr = Math.max(2, Math.min(gapX * 0.30, gapY * 0.34, 7));
            for (let i = 0; i < dots; i++) {
                const slot = SLOTS[i];
                const y = latTop + Math.floor(slot / 5) * gapY;
                // the pot tapers, so a row near the base is narrower than the top
                const wide = 0.76 + 0.24 * ((potBase - y) / Math.max(1, potBase - potTop));
                const x = cx + ((slot % 5) - 2) * gapX * wide;
                ctx.fillStyle = i < LIMIT_DOTS ? IRON : OVER;
                ctx.beginPath();
                ctx.arc(x, y, dr, 0, Math.PI * 2);
                ctx.fill();
            }

            outlineText(ctx, 'molten aluminium 660 C', cx, potTop - 7,
                'bold 11px monospace', MELT_INK, 'center', fullW * 0.76);
            if (showLegend) {
                outlineText(ctx, 'one dot = ' + PER_DOT.toFixed(2) + '% iron', cx,
                    artBase - 4, 'bold 11px monospace', IRON, 'center', fullW * 0.76);
            }

            if (fit >= 1) {
                outlineText(ctx, over < 0 ? 'under the ten-dot limit'
                    : over === 0 ? 'exactly on the ten-dot limit'
                    : over + ' dots over the limit',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    over <= 0 ? OK : OVER, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, 'iron ' + dots + ' dots = ' + meltFe.toFixed(2) + '%',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'saves ' + saved.toFixed(1) + ' of 13.3 kWh per kg',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            over <= 0 ? OK : OVER, 'center', safeRight - 30);

        fitText(ctx, 'metal takes ' + kwh.toFixed(2) + ' kWh per kg', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'can sheet allows 0.50% iron', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, (ORE_KWH - kwh) / (ORE_KWH - MELT_KWH))),
                caption: 'Energy Saved Against Ore',
                low: 'nothing saved',
                high: '13.3 kWh saved',
                stops: ['#fecaca', '#fcd34d', OK] as [string, string, string],
            },
            note: 'A furnace of molten aluminium with the iron drawn as dots: melting is '
                + 'a change of state, so every dot that goes in stays in. More scrap in '
                + 'the charge is cheaper and brings more iron with it.',
        };
    };

    return (
        <LabCanvas
            title="Iron in an Aluminium Melt"
            readout={({ raw }) => 'scrap at ' + scrapFeOf(raw).toFixed(2) + '% iron'}
            controlLabel="Iron in the Scrap"
            controlKey="meltScrapFe"
            controlMin={0.05}
            controlMax={1.2}
            controlInitial={0.95}
            controlStep={0.05}
            controlDisplay={raw => scrapFeOf(raw).toFixed(2) + '%'}
            control2={{
                label: 'Share of Scrap in the Melt',
                key: 'meltShare',
                min: 0,
                max: 100,
                initial: 50,
                step: 5,
                display: raw => shareOf(raw) + '% scrap',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Can We Turn Waste Into Resources?"
            completeNote="A change of state removes nothing!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
