import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// One speck of river grit magnified, with the bacteria attached to it drawn as a block
// of cells, and the petri dish beside it. Solid cells are alive; hollow ones are the
// outer layers the chlorine reached before the clump ate it all. The dish is the point
// of the picture and it is true by construction: it draws ONE dot at every setting of
// both dials, whether the block beside it holds 1 cell or 121.
const INK = '#0f172a';
const GRIT = '#a8a29e';
const GRIT_INK = '#57534e';
const ALIVE = '#be123c';
const ALIVE_INK = '#881337';
const EMPTY = '#ffffff';
const JELLY = '#fde68a';
const DISH = '#92400e';

const widthOf = (dial: number): number => Math.max(1, Math.min(11, Math.round(dial)));
const reachOf = (dial: number): number => Math.max(0, Math.min(5, Math.round(dial)));

export const L3B36ClumpLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const wide = widthOf(raw);
        const reach = reachOf(raw2);
        const cells = wide * wide;
        const core = Math.max(0, wide - 2 * reach);
        const alive = core * core;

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
            // the speck on the left, the dish on the right, each sized from the room
            // left after the other has taken its share -- and the pair is CENTRED in
            // the stage rather than stood on its floor, which left the whole picture
            // in the bottom third with 180px of nothing above it
            const gritW = Math.max(54, Math.min(fullW * 0.52, 176));
            const gritH = Math.max(34, Math.min(avail - 24, gritW * 1.05));
            const mid = artTop + 8 + avail / 2;
            const gx = left + gritW / 2;
            const gy = mid;

            // the speck itself: an irregular lump, drawn once and never labelled with
            // a number, because the number belongs to the cells on it
            ctx.fillStyle = GRIT;
            ctx.beginPath();
            const lobes = 9;
            for (let i = 0; i <= lobes; i++) {
                const a = (i / lobes) * Math.PI * 2;
                const rr = (gritW / 2) * (0.78 + 0.17 * Math.sin(i * 2.7));
                const px = gx + Math.cos(a) * rr;
                const py = gy + Math.sin(a) * rr * (gritH / gritW);
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = GRIT_INK;
            ctx.lineWidth = 1.4;
            ctx.stroke();

            // the cells, as a square block. One drawn circle is one bacterium, so the
            // learner counts rather than reads a share off a bar.
            // 0.60 keeps every cell inside the speck's narrowest lobe: the whole
            // claim is that the bacteria are ON the particle, so none may hang off it
            const blockMax = Math.min(gritW * 0.60, gritH * 0.60);
            const step = blockMax / wide;
            const rad = Math.max(1.4, step * 0.38);
            const bx = gx - blockMax / 2;
            const by = gy - blockMax / 2;
            for (let r = 0; r < wide; r++) {
                for (let c = 0; c < wide; c++) {
                    const inCore = r >= reach && r < wide - reach
                        && c >= reach && c < wide - reach;
                    const cx = bx + step * (c + 0.5);
                    const cy = by + step * (r + 0.5);
                    ctx.beginPath();
                    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
                    if (inCore) {
                        ctx.fillStyle = ALIVE;
                        ctx.fill();
                        ctx.strokeStyle = ALIVE_INK;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    } else {
                        ctx.fillStyle = EMPTY;
                        ctx.fill();
                        ctx.strokeStyle = GRIT_INK;
                        ctx.lineWidth = 1.1;
                        ctx.stroke();
                    }
                }
            }

            // the dish, which draws exactly one dot however large the block is
            const dishR = Math.max(12, Math.min((fullW - gritW) * 0.42,
                (avail - 26) / 2, 50));
            const dx = left + fullW - dishR - 4;
            const dy = mid;
            ctx.fillStyle = JELLY;
            ctx.beginPath();
            ctx.arc(dx, dy, dishR, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = DISH;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(dx, dy, dishR, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = ALIVE;
            ctx.beginPath();
            ctx.arc(dx, dy, Math.max(2.4, dishR * 0.11), 0, Math.PI * 2);
            ctx.fill();

            outlineText(ctx, 'one speck of grit', gx, gy - gritH / 2 - 6,
                'bold 11px monospace', GRIT_INK, 'center',
                Math.min(fullW * 0.74, 150));
            outlineText(ctx, 'the dish', dx, dy - dishR - 6,
                'bold 11px monospace', DISH, 'center', dishR * 2 + 34);
            if (dishR >= 30) {
                outlineText(ctx, '1 colony', dx, dy + dishR * 0.45,
                    'bold 11px monospace', DISH, 'center', dishR * 1.7);
            }
            if (fit >= 1) {
                outlineText(ctx, 'one dot at every setting', safeRight / 2,
                    artBase + 13, 'bold 11px monospace', DISH, 'center',
                    safeRight - 24);
            }
        }

        outlineText(ctx, wide + ' x ' + wide + ' = ' + cells + ' cells',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center',
            safeRight - 30);
        outlineText(ctx, core + ' x ' + core + ' = ' + alive + ' alive',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', ALIVE, 'center',
            safeRight - 30);

        fitText(ctx, cells + ' cells, ' + alive + ' still alive', safeRight / 2, 94,
            safeRight - 24, 16);
        fitText(ctx, 'solid = alive, empty = killed', safeRight / 2, 118,
            safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, alive / Math.max(1, cells))),
                caption: 'Cells the Chlorine Never Reached',
                low: 'none of them left',
                high: 'all of them left',
                stops: ['#15803d', '#fcd34d', ALIVE] as [string, string, string],
            },
            note: 'One speck of river grit magnified, with the bacteria attached to it '
                + 'and the petri dish beside it. Solid cells are alive; hollow ones were '
                + 'reached by chlorine before the clump ate it all.',
        };
    };

    return (
        <LabCanvas
            title="Germs Clumped on a Particle"
            readout={({ raw }) => widthOf(raw) * widthOf(raw) + ' cells on the speck'}
            controlLabel="Cells Across the Clump"
            controlKey="clumpWide"
            controlMin={1}
            controlMax={11}
            controlInitial={7}
            controlStep={1}
            controlDisplay={raw => widthOf(raw) + ' across'}
            control2={{
                label: 'How Far the Chlorine Reaches',
                key: 'clumpReach',
                min: 0,
                max: 5,
                initial: 1,
                step: 1,
                display: raw => reachOf(raw) + (reachOf(raw) === 1 ? ' layer' : ' layers'),
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do We Make Water Safe to Drink?"
            completeNote="The dish counts lumps!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
