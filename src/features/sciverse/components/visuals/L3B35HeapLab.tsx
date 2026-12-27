import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A compost heap cut in half, so the middle can be seen. L2B35's rule -- 45 C above the
// yard for every metre -- is drawn with the term it was missing: the share of the heap's
// decomposers still alive. Past 70 C the enzymes denature, so a bigger heap cannot be
// hotter and grows a sterile middle instead. Drawing that middle as a grey disc inside
// the working band makes the finding true by construction rather than asserted.
const PER_METRE = 45;          // C above the yard for every metre of heap, from L2B35
const CAP = 70;                // C the decomposers cannot work past
const KILL = 55;               // C a weed seed needs
const WARM = 45;               // C where thermophiles take over from mesophiles
const INK = '#0f172a';
const COOL = '#93c5fd';
const COOL_INK = '#1e40af';    // brightness 0.35
const MID = '#fcd34d';
const HOT = '#f87171';
const HOT_INK = '#991b1b';     // brightness 0.27
const DEAD = '#cbd5e1';
const MUTED = '#475569';       // brightness 0.25
const GROUND = '#78716c';
const OK = '#15803d';

const sizeOf = (dial: number): number =>
    Math.max(0.3, Math.min(3, Math.round(dial * 10) / 10));
const yardOf = (dial: number): number => Math.max(0, Math.min(30, Math.round(dial)));

export const L3B35HeapLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const size = sizeOf(raw);
        const yard = yardOf(raw2);
        // The ceiling is a hard one, so the core is either the rule's answer or exactly
        // 70 -- and the share is derived from the temperature the canvas prints, never
        // from the unrounded figure behind it.
        const uncapped = yard + PER_METRE * size;
        const capped = uncapped > CAP;
        const core = capped ? CAP : Math.round(uncapped);
        const share = capped ? Math.round((100 * (CAP - yard)) / (PER_METRE * size)) : 100;
        const kills = core >= KILL;
        const hot = core >= WARM;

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

        // The ground sits a row above artBase so the skin label has a slot of its
        // own, and the radius is capped by the room above the dome rather than
        // floored at a comfortable minimum. The first version put the community
        // name, 'cooked out' and the skin label all within a few pixels of the
        // ground line, where two of the three overlapped.
        const avail = artBase - artTop - 4;
        const drawable = roomy && avail >= 56;
        if (drawable) {
            const groundY = artBase - 20;
            const maxR = Math.min(fullW * 0.40, Math.max(8, groundY - artTop - 40));
            const R = Math.max(Math.min(14, maxR), maxR * (size / 3));
            const cx = left + fullW * 0.46;

            ctx.strokeStyle = GROUND;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(left, groundY);
            ctx.lineTo(left + fullW, groundY);
            ctx.stroke();

            // the heap itself, a dome cut flat by the ground
            const dome = (r: number) => {
                ctx.beginPath();
                ctx.moveTo(cx - r, groundY);
                ctx.arc(cx, groundY, r, Math.PI, 0);
                ctx.closePath();
            };
            ctx.fillStyle = hot ? (capped ? HOT : MID) : COOL;
            dome(R);
            ctx.fill();
            ctx.strokeStyle = GROUND;
            ctx.lineWidth = 1.8;
            dome(R);
            ctx.stroke();

            // the sterile middle: its AREA is the share that has cooked out, so the
            // radius is R x root(1 - share), and the picture carries the finding
            // rather than the caption asserting it
            const deadR = capped ? R * Math.sqrt(Math.max(0, 1 - share / 100)) : 0;
            if (deadR > 4) {
                ctx.fillStyle = DEAD;
                dome(deadR);
                ctx.fill();
                ctx.strokeStyle = MUTED;
                ctx.lineWidth = 1;
                dome(deadR);
                ctx.stroke();
            }

            // the skin, which never leaves yard temperature whatever the middle does
            ctx.strokeStyle = COOL;
            ctx.lineWidth = Math.max(2, R * 0.12);
            ctx.beginPath();
            ctx.arc(cx, groundY, R * 0.94, Math.PI, 0);
            ctx.stroke();

            // steam, drawn only while the middle is hot enough to raise it
            if (kills) {
                ctx.strokeStyle = MUTED;
                ctx.lineWidth = 1.2;
                [-0.34, 0, 0.34].forEach(f => {
                    const sx = cx + R * f * 0.8;
                    ctx.beginPath();
                    ctx.moveTo(sx, groundY - R - 3);
                    ctx.bezierCurveTo(sx - 7, groundY - R - 10, sx + 7, groundY - R - 15,
                        sx, groundY - R - 22);
                    ctx.stroke();
                });
            }

            outlineText(ctx, hot ? 'thermophiles' : 'mesophiles', cx,
                groundY - R - (kills ? 30 : 10), 'bold 11px monospace',
                hot ? HOT_INK : COOL_INK, 'center', fullW * 0.46);
            if (deadR > 18) {
                outlineText(ctx, 'cooked out', cx, groundY - deadR * 0.42,
                    'bold 11px monospace', MUTED, 'center', deadR * 1.7);
            }
            outlineText(ctx, 'skin at ' + yard + ' C', cx, artBase - 4,
                'bold 11px monospace', COOL_INK, 'center', fullW * 0.52);

            if (fit >= 1) {
                outlineText(ctx, capped ? 'the middle is cooking itself out'
                    : kills ? 'hot enough to kill weed seeds'
                    : 'too cool to kill weed seeds',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    capped ? HOT_INK : kills ? OK : COOL_INK, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, 'a ' + size.toFixed(1) + ' m heap, yard ' + yard + ' C',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, share + '% of the heap alive',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            share === 100 ? OK : HOT_INK, 'center', safeRight - 30);

        fitText(ctx, core + ' C in the middle', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, '45 C a metre says ' + Math.round(uncapped) + ' C',
            safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, core / CAP)),
                caption: 'How Hot the Middle Gets',
                low: 'seeds survive',
                high: '70 C ceiling',
                stops: [COOL, MID, HOT] as [string, string, string],
            },
            note: 'A compost heap cut in half so the middle shows: the heat is made by '
                + 'bacteria and fungi feeding inside, and lost through the surface. A '
                + 'bigger heap holds more in, until the middle cooks the decomposers '
                + 'that are making it.',
        };
    };

    return (
        <LabCanvas
            title="A Compost Heap Cut in Half"
            readout={({ raw }) => 'a heap ' + sizeOf(raw).toFixed(1) + ' m across'}
            controlLabel="How Big the Heap Is"
            controlKey="heapSize"
            controlMin={0.3}
            controlMax={3}
            controlInitial={1}
            controlStep={0.1}
            controlDisplay={raw => sizeOf(raw).toFixed(1) + ' m'}
            control2={{
                label: 'Yard Temperature',
                key: 'heapYard',
                min: 0,
                max: 30,
                initial: 15,
                step: 1,
                display: raw => yardOf(raw) + ' C',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Can We Turn Waste Into Resources?"
            completeNote="The heat is made by what the heat kills!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
