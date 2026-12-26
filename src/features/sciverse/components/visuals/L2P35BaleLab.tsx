import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// One sorting line seen from the side: mixed waste on a belt, the sorter over it, and
// the two things that come out -- the bale it kept and the rejects it let go. The bale
// is drawn as a block with the junk share filled in, to scale, so a reader can see that
// a 2% mistake on the big pile is a fifth of a small bale without doing any arithmetic.
const TOTAL = 1000;            // kg of mixed waste on the belt
const TARGET = 100;            // kg of it that is aluminium
const SELLS = 0.95;            // the purity a buyer wants
const INK = '#0f172a';
const METAL = '#4338ca';       // brightness 0.30 -- the aluminium
const JUNK = '#b45309';        // brightness 0.41 -- everything else
const JUNK_PALE = '#fed7aa';
const BELT = '#475569';        // brightness 0.33
const OK = '#15803d';          // brightness 0.35

const catchOf = (dial: number): number => Math.max(50, Math.min(100, Math.round(dial / 5) * 5));
const junkOf = (dial: number): number => Math.max(0, Math.min(10, Math.round(dial * 2) / 2));

export const L2P35BaleLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const r = catchOf(raw) / 100;
        const c = junkOf(raw2) / 100;
        // Every figure is computed from the KILOGRAMS THE CANVAS PRINTS, not from the
        // exact values behind them. A reader asked how 59% came from 'aluminium 70 of
        // 120 kg', and it did not: the junk was really 49.5 kg, so the purity was
        // 70/119.5 while the screen showed 70 and 120. In 31 of the 231 reachable
        // settings the printed numbers could not reproduce the printed answer.
        const got = Math.round(TARGET * r);
        const junk = Math.round((TOTAL - TARGET) * c);
        const bale = got + junk;
        const purity = bale > 0 ? got / bale : 0;
        // and the verdict follows the percentage that is SHOWN, so a bale reading 95%
        // never says it is rejected
        const shown = Math.round(purity * 100);
        const sells = shown >= SELLS * 100;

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
            const beltY = artTop + 2 + Math.max(24, Math.min(artH * 0.30, 96));
            // the belt the mixed waste rides in on
            ctx.strokeStyle = BELT;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(left, beltY);
            ctx.lineTo(left + fullW * 0.60, beltY);
            ctx.stroke();
            const rr = Math.max(3, Math.min(fullW * 0.016, 7));
            [0.02, 0.22, 0.42, 0.58].forEach(f => {
                ctx.beginPath();
                ctx.arc(left + fullW * f, beltY + rr, rr, 0, Math.PI * 2);
                ctx.stroke();
            });
            // the mixed waste on it: one in ten pieces is the target, which is the
            // ratio the whole lesson turns on
            const pw = Math.max(4, Math.min(fullW * 0.022, 10));
            for (let i = 0; i < 20; i++) {
                ctx.fillStyle = i % 10 === 4 ? METAL : JUNK_PALE;
                const x = left + 6 + i * (fullW * 0.56 / 20);
                ctx.fillRect(x, beltY - pw - 2, pw, pw);
                ctx.strokeStyle = i % 10 === 4 ? METAL : JUNK;
                ctx.lineWidth = 0.8;
                ctx.strokeRect(x, beltY - pw - 2, pw, pw);
            }

            // Both outputs stand on the same floor, because they are two piles the
            // line produced. Drawn from the belt down, the rejects pile became a
            // 276px spike -- honest about being 89% of the stream and unreadable as a
            // heap, which is what it is.
            const floorY = artBase - 16;
            ctx.strokeStyle = BELT;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(left, floorY);
            ctx.lineTo(left + fullW, floorY);
            ctx.stroke();

            // the bale: one block, with the junk share filled in to scale
            const baleW = Math.min(fullW * 0.24, 86);
            const baleH = Math.max(18, Math.min((floorY - beltY) * 0.70, 96));
            const baleX = left + fullW * 0.80;
            const baleY = floorY - baleH;
            ctx.fillStyle = METAL;
            ctx.fillRect(baleX - baleW / 2, baleY, baleW, baleH);
            const junkH = baleH * (bale > 0 ? junk / bale : 0);
            ctx.fillStyle = JUNK;
            ctx.fillRect(baleX - baleW / 2, baleY, baleW, junkH);
            ctx.strokeStyle = INK;
            ctx.lineWidth = 1.4;
            ctx.strokeRect(baleX - baleW / 2, baleY, baleW, baleH);
            // straps, so the block reads as a bale rather than as a bar chart
            ctx.lineWidth = 1;
            [0.3, 0.7].forEach(f => {
                ctx.beginPath();
                ctx.moveTo(baleX - baleW / 2, baleY + baleH * f);
                ctx.lineTo(baleX + baleW / 2, baleY + baleH * f);
                ctx.stroke();
            });

            // the rejects, as a heap on the same floor
            const rejects = TOTAL - bale;
            const rw = Math.min(fullW * 0.34, 132);
            const rh = Math.max(5, Math.min((floorY - beltY) * 0.42, 62) * (rejects / TOTAL));
            const rx = left + fullW * 0.30;
            ctx.fillStyle = JUNK_PALE;
            ctx.beginPath();
            ctx.moveTo(rx - rw / 2, floorY);
            ctx.bezierCurveTo(rx - rw * 0.30, floorY - rh * 1.45,
                rx + rw * 0.30, floorY - rh * 1.45, rx + rw / 2, floorY);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = JUNK;
            ctx.lineWidth = 1.1;
            ctx.stroke();

            // the two chutes off the end of the belt, so the flow reads
            ctx.strokeStyle = BELT;
            ctx.lineWidth = 1.2;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.moveTo(left + fullW * 0.60, beltY);
            ctx.lineTo(baleX, baleY - 14);
            ctx.moveTo(left + fullW * 0.60, beltY);
            ctx.lineTo(rx, floorY - rh * 1.45 - 6);
            ctx.stroke();
            ctx.setLineDash([]);

                        outlineText(ctx, 'mixed waste', left + fullW * 0.26, beltY - pw - 10,
                'bold 11px monospace', BELT, 'center', fullW * 0.44);
            outlineText(ctx, 'the bale', baleX, baleY - 7,
                'bold 11px monospace', INK, 'center', fullW * 0.32);
            // A reader asked where the word aluminium was, and it was nowhere on the
            // canvas -- the bands said 'metal', which could have been any of them, and
            // the whole point is that steel in an aluminium bale is junk. The bands now
            // name what they are and the footer carries the kilograms, because a band
            // the width of the bale cannot hold both at a 240px panel.
            if (junkH >= 13) {
                outlineText(ctx, 'junk', baleX, baleY + junkH / 2 + 4,
                    'bold 11px monospace', '#ffffff', 'center', fullW * 0.34);
            }
            if (baleH - junkH >= 13) {
                outlineText(ctx, 'aluminium', baleX,
                    baleY + junkH + (baleH - junkH) / 2 + 4, 'bold 11px monospace',
                    '#ffffff', 'center', fullW * 0.34);
            }
            outlineText(ctx, 'rejects ' + rejects + ' kg', rx,
                floorY - rh * 1.45 - 16, 'bold 11px monospace', JUNK, 'center', fullW * 0.46);

            if (fit >= 1) {
                outlineText(ctx, sells ? 'clean enough to sell'
                    : 'under 95%: the bale is rejected',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    sells ? OK : JUNK, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, 'aluminium ' + got + ' of ' + bale + ' kg',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'purity ' + shown + '% of the 95% wanted',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            sells ? OK : JUNK, 'center', safeRight - 30);

        fitText(ctx, shown + '% aluminium', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'a bale is a block to sell', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, purity)),
                caption: 'Aluminium in the Bale',
                low: 'mostly junk',
                high: 'clean aluminium',
                stops: ['#fed7aa', '#fcd34d', OK] as [string, string, string],
            },
            note: 'One sorting line seen from the side: mixed waste on the belt, and the '
                + 'bale it kept on the right -- a crushed block a factory will buy. One '
                + 'piece in ten is aluminium; steel, plastic and all the rest is junk here.',
        };
    };

    return (
        <LabCanvas
            title="A Bale From a Sorting Line"
            readout={({ raw }) => catchOf(raw) + '% of the metal caught'}
            controlLabel="How Much the Sorter Catches"
            controlKey="baleCatch"
            controlMin={50}
            controlMax={100}
            controlInitial={90}
            controlStep={5}
            controlDisplay={raw => catchOf(raw) + '%'}
            control2={{
                label: 'How Much Junk Comes With It',
                key: 'baleJunk',
                min: 0,
                max: 10,
                initial: 2,
                step: 0.5,
                display: raw => junkOf(raw).toFixed(1) + '%',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Can We Turn Waste Into Resources?"
            completeNote="Purity is bought with recovery!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
