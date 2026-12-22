import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The airway as a branching tree, with the ciliated part shaded as an escalator and the
// alveoli at the end left bare. A particle lands where its size sends it, so crossing out
// of the shaded region is something the learner watches rather than reads -- and the
// lesson's peak at 2.5 micrometres shows up as the landing point going deepest there and
// coming back towards the escalator on either side.
const DEPOSIT: Array<[number, number]> = [   // measured share reaching the alveoli
    [20, 0.01], [10, 0.05], [5, 0.12], [2.5, 0.30], [1, 0.22], [0.5, 0.15],
];
const PM = 50;                 // micrograms per cubic metre, a bad air day
const BREATH = 8;              // litres a minute at rest, L2P29's figure
const HALF = 400;              // day half-life for a particle that does not dissolve
const INK = '#0f172a';
const CILIA = '#a7f3d0';       // pale, the escalator region
const CILIA_INK = '#047857';   // brightness 0.37
const DEEP = '#9f1239';        // brightness 0.25 -- no escalator down here
const MUTED = '#475569';

const sizeOf = (dial: number): number => {
    const v = Math.max(0.5, Math.min(20, dial));
    return v < 3 ? Math.round(v * 10) / 10 : Math.round(v * 2) / 2;
};
const hoursOf = (dial: number): number => Math.max(0.5, Math.min(16, Math.round(dial * 2) / 2));

const shareOf = (um: number): number => {
    const pts = DEPOSIT.slice().sort((a, b) => a[0] - b[0]);
    if (um <= pts[0][0]) return pts[0][1];
    if (um >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
    for (let i = 0; i < pts.length - 1; i++) {
        const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
        if (um >= x0 && um <= x1) return y0 + (y1 - y0) * (um - x0) / (x1 - x0);
    }
    return pts[0][1];
};

export const L2B32TreeLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const size = sizeOf(raw);
        const hours = hoursOf(raw2);
        const share = shareOf(size);
        const cubic = BREATH * 60 * hours / 1000;
        const inhaled = cubic * PM;
        const deep = inhaled * share;
        const yearOn = deep * Math.pow(0.5, 365 / HALF);
        // how far down the tree this size reaches: the share is the depth
        const reach = Math.max(0.08, Math.min(1, share / 0.30));
        const pastCilia = share >= 0.18;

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

        if (roomy) {
            const cx = left + fullW / 2;
            const topY = artTop + 4;
            const botY = artBase - 2;
            const span = Math.max(6, botY - topY);
            const ciliaEnd = topY + span * 0.72;     // the escalator reaches this far

            // the shaded escalator region, and the bare alveolar region below it
            ctx.fillStyle = CILIA;
            ctx.fillRect(left, topY, fullW, ciliaEnd - topY);
            ctx.strokeStyle = CILIA_INK;
            ctx.lineWidth = 1;
            ctx.strokeRect(left, topY, fullW, ciliaEnd - topY);

            // the branching tree, three generations drawn
            ctx.strokeStyle = MUTED;
            const trunk = Math.max(1.4, Math.min(fullW * 0.016, 5));
            const branch = (x: number, y: number, w: number, depth: number) => {
                const dy = span / 4.4;
                ctx.lineWidth = Math.max(0.8, trunk * Math.pow(0.68, 3 - depth));
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x, y + dy);
                ctx.stroke();
                if (depth <= 0) return;
                const spread = w / 2;
                [-1, 1].forEach(s => {
                    ctx.beginPath();
                    ctx.moveTo(x, y + dy);
                    ctx.lineTo(x + s * spread, y + dy);
                    ctx.stroke();
                    branch(x + s * spread, y + dy, spread, depth - 1);
                });
            };
            branch(cx, topY, Math.max(8, fullW * 0.42), 3);

            // where this size lands
            const pr = Math.max(2.4, Math.min(fullW * 0.016, 5));
            // capped: at the deepest reach the dot was hanging below the band
            const landY = Math.min(topY + span * reach * 0.95, artBase - pr - 2);
            ctx.fillStyle = pastCilia ? DEEP : CILIA_INK;
            const drift = Math.sin(t * 1.7) * Math.min(4, fullW * 0.02);
            ctx.beginPath();
            ctx.arc(cx + drift, landY, pr, 0, Math.PI * 2);
            ctx.fill();

            const rowY = (i: number) => artBase + 13 + i * LBL;
            if (fit >= 1) {
                outlineText(ctx, 'shaded: the escalator reaches',
                    safeRight / 2, rowY(0), 'bold 11px monospace', CILIA_INK, 'center', safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, Math.round(share * 100) + '% of what is inhaled',
                    safeRight / 2, rowY(1), 'bold 11px monospace', INK, 'center', safeRight - 24);
            }
            if (fit >= 3) {
                outlineText(ctx, pastCilia ? 'past the end of the escalator'
                    : 'the escalator can reach this',
                    safeRight / 2, rowY(2), 'bold 11px monospace',
                    pastCilia ? DEEP : CILIA_INK, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, inhaled.toFixed(0) + ' ug x ' + Math.round(share * 100) + '%',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'lands deep = ' + deep.toFixed(0) + ' micrograms',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            pastCilia ? DEEP : CILIA_INK, 'center', safeRight - 30);

        fitText(ctx, deep.toFixed(0) + ' ug lands deep', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, yearOn.toFixed(0) + ' ug still there a year on',
            safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, share / 0.30)),
                caption: 'Share Reaching the Alveoli',
                low: 'caught coming in',
                high: 'past the cilia',
                stops: ['#d1fae5', '#fcd34d', DEEP] as [string, string, string],
            },
            note: 'The airway as a branching tree: the shaded part has cilia that sweep it '
                + 'clear within a day, and the alveoli below have none. A '
                + size + ' micrometre particle sends '
                + Math.round(share * 100) + '% deep, which over ' + hours
                + ' hours is ' + deep.toFixed(0) + ' micrograms.',
        };
    };

    return (
        <LabCanvas
            title="Where a Particle Lands"
            readout={({ raw }) => sizeOf(raw) + ' micrometres across'}
            controlLabel="Particle Size"
            controlKey="treeSize"
            controlMin={0.5}
            controlMax={20}
            controlInitial={2.5}
            controlStep={0.1}
            controlDisplay={raw => sizeOf(raw) + ' micrometres'}
            control2={{
                label: 'Hours Outside',
                key: 'treeHours',
                min: 0.5,
                max: 16,
                initial: 8,
                step: 0.5,
                display: raw => hoursOf(raw) + ' hours',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Does Air Quality Affect Breathing?"
            completeNote="The escalator stops at the alveoli!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
