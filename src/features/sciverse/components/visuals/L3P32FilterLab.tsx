import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawFilterMat } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// Two curves falling away in opposite directions, with their sum beneath them and the
// lowest point of that sum marked. The lesson's finding -- that the hardest size is in
// the middle -- is then the shape of the drawing rather than a claim in the caption, and
// the learner can see that the minimum is where the SUM dips, not where the two curves
// cross, which the lesson makes a point of.
//
// The horizontal axis is a log of size, because 0.01 um and 10 um cannot share a linear
// one. Capture is a relative score, not a percentage: the two mechanisms' absolute
// strengths are measured, and saying so is what keeps this honest.
const LO = 0.01;
const HI = 10;
const INK = '#0f172a';
const IMPACT = '#b45309';      // brightness 0.41 -- catches the big ones
const DIFFUSE = '#1d4ed8';     // brightness 0.26 -- catches the small ones
const TOTAL = '#0f172a';
const MUTED = '#475569';
const FIBRE = '#e2e8f0';       // pale, the cut fibres of the locator -- drawing only

const sizeOf = (dial: number): number => {
    // the dial is a power of ten, in tenths, so 0.3 and 0.2 are both reachable
    const e = Math.max(-2, Math.min(1, Math.round(dial * 10) / 10));
    return Math.round(Math.pow(10, e) * 1000) / 1000;
};
const speedOf = (dial: number): number => Math.max(2, Math.min(30, Math.round(dial / 2) * 2));

// Relative capture scores. Diffusion falls as the particle grows and as the air speeds
// up (it needs time); impaction rises with both. Their sum therefore dips in the middle.
const diffuse = (um: number, v: number): number => 0.9 / (um * v);
const impact = (um: number, v: number): number => um * um * v * 0.5;
const totalOf = (um: number, v: number): number => diffuse(um, v) + impact(um, v);

export const L3P32FilterLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const size = sizeOf(raw);
        const speed = speedOf(raw2);
        // the worst size, found by sweeping the same axis the picture draws
        let worst = LO, worstScore = Infinity;
        for (let k = 0; k <= 300; k++) {
            const um = Math.pow(10, -2 + (k / 300) * 3);
            const sc = totalOf(um, speed);
            if (sc < worstScore) { worstScore = sc; worst = um; }
        }
        const here = totalOf(size, speed);
        const easy = here > worstScore * 2.5;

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

        const xOf = (um: number) =>
            left + (Math.log10(um) - Math.log10(LO)) / (Math.log10(HI) - Math.log10(LO)) * fullW;
        // one vertical scale for all three curves, so their heights are comparable
        const top = Math.max(totalOf(LO, speed), totalOf(HI, speed));
        const yOf = (s: number) => artBase - Math.max(0, Math.min(1, s / top)) * (artH - 4);

        if (roomy) {
            const curve = (fn: (um: number) => number, colour: string, width: number) => {
                ctx.strokeStyle = colour;
                ctx.lineWidth = width;
                ctx.beginPath();
                for (let k = 0; k <= 120; k++) {
                    const um = Math.pow(10, -2 + (k / 120) * 3);
                    const x = xOf(um), y = yOf(fn(um));
                    if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
                }
                ctx.stroke();
            };
            curve(um => diffuse(um, speed), DIFFUSE, 1.4);
            curve(um => impact(um, speed), IMPACT, 1.4);
            curve(um => totalOf(um, speed), TOTAL, 2.4);

            // the weak point: where the SUM is lowest, not where the two curves cross
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1.2;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.moveTo(xOf(worst), artTop + 2);
            ctx.lineTo(xOf(worst), artBase);
            ctx.stroke();
            ctx.setLineDash([]);

            // where the dial is sitting on that curve
            const bob = Math.sin(t * 2) * 1.4;
            ctx.fillStyle = easy ? DIFFUSE : IMPACT;
            ctx.beginPath();
            ctx.arc(xOf(size), yOf(here) + bob, 3.4, 0, Math.PI * 2);
            ctx.fill();

            // The curve is the right picture here -- the finding IS the shape, and the
            // lowest point of the sum is what the lesson is about -- but a curve alone
            // never says what is doing the catching. A patch of the filter in
            // cross-section does, in a corner, with no new words: the fibres are cut
            // across, and the air threads between them.
            const matW = Math.min(fullW * 0.16, artH * 0.30, 72);
            const matH = matW * 0.72;
            if (matW >= 26) {
                // the sum is high at BOTH ends and dips in the middle, so neither top
                // corner is reliably empty: measure the curve across each candidate and
                // take the one it sits furthest below
                const boxBottom = artTop + 2 + matH;
                const clearance = (x0: number) => {
                    let lowest = Infinity;
                    for (let k = 0; k <= 12; k++) {
                        const frac = ((x0 + (matW * k) / 12) - left) / fullW;
                        const um = Math.pow(10, Math.log10(LO)
                            + frac * (Math.log10(HI) - Math.log10(LO)));
                        lowest = Math.min(lowest, yOf(totalOf(um, speed)));
                    }
                    return lowest - boxBottom;
                };
                const rightX = left + fullW - matW - 4;
                const leftX = left + 4;
                const x0 = clearance(rightX) >= clearance(leftX) ? rightX : leftX;
                if (clearance(x0) > 8) {
                    drawFilterMat(ctx, x0 + matW / 2, artTop + 2 + matH / 2,
                        matW, matH, FIBRE, MUTED);
                }
            }

            const rowY = (i: number) => artBase + 13 + i * LBL;
            if (fit >= 1) {
                outlineText(ctx, 'diffusion left, impaction right', safeRight / 2, rowY(0),
                    'bold 11px monospace', MUTED, 'center', safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, 'hardest size ' + worst.toFixed(2) + ' micrometres',
                    safeRight / 2, rowY(1), 'bold 11px monospace', INK, 'center', safeRight - 24);
            }
            if (fit >= 3) {
                outlineText(ctx, easy ? 'this size is caught easily' : 'this size is the hardest',
                    safeRight / 2, rowY(2), 'bold 11px monospace',
                    easy ? DIFFUSE : IMPACT, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, size + ' micrometres at ' + speed + ' cm/s',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'hardest = ' + worst.toFixed(2) + ' micrometres',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', IMPACT, 'center', safeRight - 30);

        fitText(ctx, 'hardest: ' + worst.toFixed(2) + ' um', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'two mechanisms, one gap', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, worstScore / Math.max(here, 1e-9))),
                caption: 'How Easily This Size Is Caught',
                low: 'caught easily',
                high: 'slips through',
                stops: ['#dbeafe', '#fcd34d', IMPACT] as [string, string, string],
            },
            note: 'Two ways a filter catches a particle, by its size: diffusion falls away '
                + 'to the right, impaction to the left, and the heavy line is their sum. At '
                + speed + ' cm/s the sum dips lowest at ' + worst.toFixed(2) + ' micrometres.',
        };
    };

    return (
        <LabCanvas
            title="What a Filter Catches"
            readout={({ raw }) => sizeOf(raw) + ' micrometres across'}
            controlLabel="Particle Size"
            controlKey="filterSize"
            controlMin={-2}
            controlMax={1}
            controlInitial={-0.5}
            controlStep={0.1}
            controlDisplay={raw => sizeOf(raw) + ' micrometres'}
            control2={{
                label: 'Air Speed Through the Filter',
                key: 'filterSpeed',
                min: 2,
                max: 30,
                initial: 6,
                display: raw => speedOf(raw) + ' cm/s',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Does Air Quality Affect Breathing?"
            completeNote="The hardest size is in the middle!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
