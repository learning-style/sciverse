import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawIntestine, drawKidney } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// Two walls that want opposite things, drawn side by side so the contradiction is the
// composition rather than a sentence. On the left the gut wall, which the drug has to get
// THROUGH; on the right the kidney tubule wall, which it has to stay OUT of. Each is a
// real membrane -- two rows of heads with greasy tails packed between them -- and the
// molecule is drawn at both at once.
//
// Each pane also carries the organ that wall is inside -- a coil of gut over the left,
// a kidney over the right -- in the corner away from the molecule. A bilayer is the
// right picture at this scale and it is genuinely the object, but one bilayer looks
// exactly like another, so without the organ only the two words say which is which.
//
// The arithmetic is true by construction, and that is what makes the lab worth building:
// sweep the greasiness dial the whole way with no groups bolted on and the verdict 'in
// through the gut, out through the kidney' NEVER appears. The liver is not optional, and
// the picture proves it rather than asserting it.
const PER_GROUP = 2.0;         // one conjugated group lowers log P by about two
const IN_GATE = 0.5;           // above this it crosses a membrane readily
// The two gates must not overlap. At OUT_GATE 0.5 a log P of exactly 0.5 passed BOTH,
// so the lesson's claim that no drug gets in and out unaided was false at one dial
// position -- a boundary is always the setting most likely to be broken.
const OUT_GATE = 0.0;          // at or below this the kidney can keep it in the urine
const INK = '#0f172a';
const TAIL = '#a7f3d0';        // pale, drawing only
const HEAD = '#047857';        // brightness 0.37
const MUTED = '#475569';
const GOOD = '#047857';
const STUCK = '#b45309';       // brightness 0.41

const logOf = (dial: number): number => Math.max(-1, Math.min(4, Math.round(dial * 2) / 2));
const groupsOf = (dial: number): number => Math.max(0, Math.min(2, Math.round(dial)));

export const L3C30GateLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const logP = logOf(raw);
        const groups = groupsOf(raw2);
        const logOut = logP - PER_GROUP * groups;
        const getsIn = logP >= IN_GATE;
        const getsOut = logOut <= OUT_GATE;
        const trim = (x: number) => x.toFixed(1);

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        // A stage shorter than this cannot hold a drawing, and a floored dimension
        // would overrun it rather than shrink into it. Draw nothing instead.
        const band = artBottom - artTop;
        const roomy = band >= 24;
        const fit = roomy ? Math.max(0, Math.min(3, Math.floor((band - 24) / LBL))) : 0;
        const artH = Math.max(2, band - fit * LBL - 4);

        const paneW = Math.max(26, (fullW - 14) / 2);
        const paneX = [left, left + paneW + 14];
        const wallH = Math.max(2, Math.min(artH * 0.4, 34));
        const wallY = artTop + 2 + (artH - wallH) / 2;
        // The artwork region, so the molecule's excursion above and below the membrane
        // can be clamped into it. Without this the molecule grew with wallH while the
        // label row below grew more slowly, and the two met -- the defect CLAUDE.md
        // warns about: one thing placed from the artwork, the next from the band.
        const artBase = artTop + 2 + artH;
        const rMol = Math.max(2.2, Math.min(wallH * 0.3, 6));

        // a membrane: two rows of water-loving heads with the greasy tails between them
        const membrane = (x: number) => {
            ctx.fillStyle = TAIL;
            ctx.fillRect(x, wallY, paneW, wallH);
            const step = Math.max(5, paneW / 9);
            ctx.strokeStyle = HEAD;
            ctx.lineWidth = 1.1;
            for (let px = x + step / 2; px < x + paneW - 1; px += step) {
                ctx.beginPath();
                ctx.arc(px, wallY + 2.2, 2.2, 0, Math.PI * 2);
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(px, wallY + wallH - 2.2, 2.2, 0, Math.PI * 2);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(px, wallY + 4.4);
                ctx.lineTo(px, wallY + wallH - 4.4);
                ctx.stroke();
            }
            ctx.strokeStyle = HEAD;
            ctx.lineWidth = 1;
            ctx.strokeRect(x, wallY, paneW, wallH);
        };
        if (roomy) {
        membrane(paneX[0]);
        membrane(paneX[1]);

        // the organ each wall is inside, in the corner of its pane. The molecule sits at
        // the pane's centre and can rise to the top of the art, so the locator goes to
        // the outer edge and is dropped when the pane is too narrow to keep them apart.
        const locR = Math.min(artH * 0.14, paneW * 0.16, 20);
        const locY = artTop + 2 + locR;
        if (locR >= 8 && paneW / 2 - 2 * locR - rMol > 6 && locY + locR < wallY - 3) {
            drawIntestine(ctx, paneX[0] + 2, locY - locR * 0.8, locR * 2, locR * 1.6,
                MUTED, Math.max(2.2, locR * 0.30), 2);
            drawKidney(ctx, paneX[1] + paneW - locR - 2, locY, locR * 1.7, locR * 2,
                '#fde68a', MUTED);
        }

        // the molecule, with a dot per bolted-on group so the second dial is visible
        const molecule = (cx: number, cy: number, crossing: boolean) => {
            const r = rMol;
            ctx.fillStyle = crossing ? GOOD : STUCK;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fill();
            for (let g = 0; g < groups; g++) {
                ctx.beginPath();
                ctx.arc(cx + (g === 0 ? -r - 2.4 : r + 2.4), cy - r * 0.5,
                    Math.max(1.3, r * 0.42), 0, Math.PI * 2);
                ctx.fill();
            }
        };

        // left pane: the drug tries to cross INTO the blood. Greasy gets through.
        const swing = (Math.sin(t * 1.6) + 1) / 2;
        const inX = paneX[0] + paneW / 2;
        const inY = getsIn ? wallY + wallH * (0.15 + 0.7 * swing)
            : Math.max(artTop + 2 + rMol, wallY - rMol - 3);
        molecule(inX, inY, getsIn);

        // right pane: the drug is in the urine. Watery stays; greasy crosses back.
        const outX = paneX[1] + paneW / 2;
        const outY = getsOut ? Math.min(artBase - rMol, wallY + wallH + rMol + 3)
            : wallY + wallH * (0.85 - 0.7 * swing);
        molecule(outX, outY, getsOut);

        // Fixed slots measured from the band, which is what `fit` reserved them out of.
        const rowY = (i: number) => artBase + 13 + i * LBL;
        if (fit >= 1) {
            outlineText(ctx, 'gut wall', paneX[0] + paneW / 2, rowY(0),
                'bold 11px monospace', MUTED, 'center', paneW);
            outlineText(ctx, 'kidney tubule', paneX[1] + paneW / 2, rowY(0),
                'bold 11px monospace', MUTED, 'center', paneW);
        }
        if (fit >= 2) {
            outlineText(ctx, getsIn ? 'crosses in' : 'stays out',
                paneX[0] + paneW / 2, rowY(1), 'bold 11px monospace',
                getsIn ? GOOD : STUCK, 'center', paneW);
            outlineText(ctx, getsOut ? 'leaves' : 'crosses back',
                paneX[1] + paneW / 2, rowY(1), 'bold 11px monospace',
                getsOut ? GOOD : STUCK, 'center', paneW);
        }
        if (fit >= 3) {
            outlineText(ctx, groups === 0 ? 'no groups bolted on'
                : groups + (groups === 1 ? ' group bolted on' : ' groups bolted on'),
                safeRight / 2, rowY(2), 'bold 11px monospace', HEAD, 'center', safeRight - 24);
        }
        }

        outlineText(ctx, 'P = 10^' + trim(logP) + ' = ' + Math.round(10 ** logP).toLocaleString() + 'x in fat',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        // 'log P 3.0 - 2 = log P -1.0' estimates at 33 characters, which renders at 10px.
        // The arrow form is 20, names the quantity once for both numbers, and the size of
        // each step is already on the stage as the groups label and in the lesson.
        outlineText(ctx, 'log P ' + trim(logP) + ' to ' + trim(logOut),
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            getsIn && getsOut ? GOOD : STUCK, 'center', safeRight - 30);

        fitText(ctx, getsIn && getsOut ? 'gets in and leaves'
            : getsIn ? 'gets in, cannot leave'
                : 'leaves, never got in',
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'greasy gets in, watery out', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, (logOut + 1) / 5)),
                caption: 'How Easily It Leaves',
                low: 'leaves the body',
                high: 'cannot leave',
                stops: ['#d1fae5', TAIL, STUCK] as [string, string, string],
            },
            note: 'Two walls that want opposite things: a drug must dissolve in grease to '
                + 'cross the gut wall on the left, and in water to stay in the urine on the '
                + 'right. At log P ' + trim(logP) + ' it '
                + (getsIn ? 'crosses in' : 'stays out') + ' and '
                + (getsOut ? 'leaves' : 'cannot leave') + '.',
        };
    };

    return (
        <LabCanvas
            title="A Drug's Two Walls"
            readout={({ raw }) => 'log P ' + logOf(raw).toFixed(1)}
            controlLabel="How Greasy the Drug Is"
            controlKey="gateLogP"
            controlMin={-1}
            controlMax={4}
            controlInitial={3}
            controlStep={0.5}
            controlDisplay={raw => 'log P ' + logOf(raw).toFixed(1)}
            control2={{
                label: 'Water-Soluble Groups the Liver Bolts On',
                key: 'gateGroups',
                min: 0,
                max: 2,
                initial: 0,
                display: raw => groupsOf(raw) + (groupsOf(raw) === 1 ? ' group' : ' groups'),
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Medicines Reach the Right Place?"
            completeNote="The liver is the exit, not a toll booth!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
