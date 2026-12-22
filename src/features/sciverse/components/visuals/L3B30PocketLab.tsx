import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawLungs, drawHeart } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// COUNTING, not percentages. The lesson's point is that two saturating curves close the
// gap between them as the dose rises, and a pair of bars on a shared scale cannot show
// that -- the same defect L3B21 had, where a 1% change was a hairline. So twenty pockets
// are drawn per tissue and the learner counts the filled ones: 10 and 1 at two puffs,
// 18 and 7 at twenty. Ten times the dose buys the airway eight pockets and the heart six,
// and that is read off the screen rather than taken on trust.
//
// The aim printed at the top is computed from the DRAWN counts, not from the exact
// shares, so a reader who counts the circles gets the number the canvas states. The
// lesson's own 10.5 and 2.7 are derived on the lesson side, where they can be explained.
//
// Each row also carries the muscle it belongs to at its left end -- the lungs over the
// airway's pockets, the heart over the heart's. Twenty circles labelled 'airway muscle'
// and twenty labelled 'heart muscle' are the same picture twice to anyone who has not
// read the lesson, and which of the two matters is the whole lesson.
const POCKETS = 20;
const SELS = [1, 2, 5, 10, 20, 50, 100];
const AIR = '#0f766e';         // brightness 0.34 -- the wanted effect
const HRT = '#b45309';         // brightness 0.41 -- the one you were not aiming at
const EMPTY = '#cbd5e1';
const MUTED = '#475569';

const puffsOf = (dial: number): number => Math.max(1, Math.min(20, Math.round(dial)));
const selOf = (dial: number): number =>
    SELS.reduce((best, s) => (Math.abs(s - dial) < Math.abs(best - dial) ? s : best), SELS[0]);
const filledOf = (ratio: number): number => Math.round(ratio / (1 + ratio) * POCKETS);

export const L3B30PocketLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const puffs = puffsOf(raw);
        const sel = selOf(raw2);
        // two puffs puts the airway at one grip number, so its ratio is puffs / 2
        const airRatio = puffs / 2;
        const hrtRatio = airRatio / sel;
        const airFull = filledOf(airRatio);
        const hrtFull = filledOf(hrtRatio);
        const aim = hrtFull > 0 ? airFull / hrtFull : 0;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        // A stage shorter than this cannot hold two rows; draw nothing rather than
        // let a floored circle overrun the band.
        const band = artBottom - artTop;
        const roomy = band >= 24;
        const half = band / 2;
        // Settle the circle from the band and the width, then derive everything from it.
        // Two dimensions defined through each other let a small stage overflow (L3B25).
        // the organ at each row's left end, with the pockets starting clear of it. It
        // is dropped rather than shrunk when that would squeeze the pockets below 4px,
        // because the counting is the lesson and the organ is the orientation.
        const loc = Math.min(half * 0.40, fullW * 0.10, 34);
        const useLoc = loc >= 12 && (fullW - loc - 8) / POCKETS >= 4;
        const rowLeft = useLoc ? left + loc + 8 : left;
        const rowW = left + fullW - rowLeft;
        const byWidth = (rowW - (POCKETS - 1) * 2) / POCKETS;
        const showLabels = half >= 26;
        // 22, not 16: at 16 the bottom of row 0's circles landed exactly on row 1's
        // label slot, which the stage-bounds check cannot see because both are inside
        // the band. Each tissue owns a fixed half, so this clearance holds at every size.
        const dia = Math.max(2, Math.min(byWidth, half - (showLabels ? 22 : 4), 13));
        const drawRows = roomy && dia >= 2;
        const gap = Math.max(1, (rowW - POCKETS * dia) / (POCKETS - 1));

        // Each tissue owns a fixed half of the band, so its label and its row can never
        // converge however the counts move -- fixed separated slots, not following art.
        const row = (idx: number, colour: string, full: number, label: string,
            organ: (ox: number, oy: number) => void) => {
            const top = artTop + idx * half;
            if (showLabels) {
                outlineText(ctx, label, safeRight / 2, top + 11,
                    'bold 11px monospace', MUTED, 'center', safeRight - 24);
            }
            const cy = top + (showLabels ? 16 : 2) + (half - (showLabels ? 16 : 2)) / 2;
            if (useLoc) organ(left + loc / 2, cy);
            for (let i = 0; i < POCKETS; i++) {
                const cx = rowLeft + dia / 2 + i * (dia + gap);
                ctx.beginPath();
                ctx.arc(cx, cy, dia / 2, 0, Math.PI * 2);
                if (i < full) {
                    ctx.fillStyle = colour;
                    ctx.fill();
                } else {
                    ctx.strokeStyle = EMPTY;
                    ctx.lineWidth = 1.2;
                    ctx.stroke();
                }
            }
            // one molecule arriving and leaving again, because nothing sticks
            if (full > 0 && full < POCKETS && dia >= 5) {
                const k = Math.floor((t * 1.8) % full);
                const cx = rowLeft + dia / 2 + k * (dia + gap);
                ctx.strokeStyle = colour;
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.arc(cx, cy, dia / 2 + 2 + Math.sin(t * 3) * 1.2, 0, Math.PI * 2);
                ctx.stroke();
            }
        };
        if (drawRows) {
            row(0, AIR, airFull, 'airway muscle',
                (ox, oy) => drawLungs(ctx, ox, oy, loc, loc * 0.92, '#99f6e4', AIR));
            row(1, HRT, hrtFull, 'heart muscle',
                (ox, oy) => drawHeart(ctx, ox, oy, loc * 0.86, loc * 0.92, '#fed7aa', HRT));
        }

        outlineText(ctx, 'airway ' + airFull + ' of 20 full',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', AIR, 'center', safeRight - 30);
        outlineText(ctx, 'heart ' + hrtFull + ' of 20 full',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', HRT, 'center', safeRight - 30);

        fitText(ctx, hrtFull === 0 ? 'heart still empty'
            : 'aim: ' + (aim >= 10 ? aim.toFixed(0) : aim.toFixed(1)) + 'x the heart',
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, '20 pockets on each muscle', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, hrtRatio / (1 + hrtRatio))),
                caption: 'Pockets Full on the Heart',
                low: 'heart empty',
                high: 'heart filling up',
                stops: ['#ccfbf1', '#fcd34d', HRT] as [string, string, string],
            },
            note: 'Twenty receptor pockets on an airway muscle and twenty on the heart: a '
                + 'filled circle is a pocket with drug in it. '
                + puffs + (puffs === 1 ? ' puff fills ' : ' puffs fill ') + airFull
                + ' on the airway and ' + hrtFull + ' on the heart. '
                + 'Raise the dose and the rows close up.',
        };
    };

    return (
        <LabCanvas
            title="Receptors: Airway and Heart"
            readout={({ raw }) => puffsOf(raw) + (puffsOf(raw) === 1 ? ' puff' : ' puffs')}
            controlLabel="Dose, in Puffs"
            controlKey="pocketPuffs"
            controlMin={1}
            controlMax={20}
            controlInitial={2}
            controlDisplay={raw => puffsOf(raw) + (puffsOf(raw) === 1 ? ' puff' : ' puffs')}
            control2={{
                label: 'How Selective the Molecule Is',
                key: 'pocketSel',
                min: 1,
                max: 100,
                initial: 20,
                display: raw => selOf(raw) + 'x the grip on the airway',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Medicines Reach the Right Place?"
            completeNote="Aiming is what a small dose allows!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
