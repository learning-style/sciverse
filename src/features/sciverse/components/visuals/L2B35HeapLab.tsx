import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawThermometer } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A compost heap in a yard with a thermometer in the middle of it, drawn at the size the
// dial sets -- so the heap that cannot reach 55 C is visibly the small one. The bands
// are what the temperature can DO rather than how big it is, which is the only thing a
// gardener wants from a number.
const YARD = 15;               // °C around the heap
const RISE_1M = 45;            // °C a well-aired 1 m heap sits above the yard, measured
const AIRLESS = 1 / 16;        // the share of the energy without oxygen
const KILLS = 55;              // °C that kills weed seeds and plant diseases
const COOKS = 70;              // °C above which the decomposers themselves die
const INK = '#0f172a';
const HEAP = '#a16207';        // brightness 0.42 -- the heap's ink
const HEAP_FILL = '#d6c08a';
const GRASS = '#15803d';       // brightness 0.35
const HOT = '#b91c1c';         // brightness 0.30
const OK = '#047857';          // brightness 0.37
const COLD = '#1d4ed8';        // brightness 0.42
const MUTED = '#475569';

const sizeOf = (dial: number): number => Math.max(0.2, Math.min(2, Math.round(dial * 10) / 10));
const airOf = (dial: number): number => Math.max(0, Math.min(100, Math.round(dial / 5) * 5));

export const L2B35HeapLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const size = sizeOf(raw);
        const air = airOf(raw2) / 100;
        const factor = AIRLESS + (1 - AIRLESS) * air;
        const rise = RISE_1M * size * factor;
        const temp = YARD + rise;
        const kills = temp >= KILLS;
        const cooks = temp > COOKS;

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
            const groundY = artBase - Math.max(8, Math.min(artH * 0.10, 26));
            ctx.strokeStyle = GRASS;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(left, groundY);
            ctx.lineTo(left + fullW, groundY);
            ctx.stroke();

            // the heap, drawn at the size the dial sets so the small one looks small
            const avail = Math.max(24, groundY - artTop - 18);
            const hH = Math.max(10, (size / 2) * avail);
            const hW = Math.min(hH * 1.9, fullW * 0.56);
            const hX = left + fullW * 0.36;
            ctx.fillStyle = HEAP_FILL;
            ctx.beginPath();
            ctx.moveTo(hX - hW / 2, groundY);
            ctx.bezierCurveTo(hX - hW * 0.36, groundY - hH * 1.28,
                hX + hW * 0.36, groundY - hH * 1.28, hX + hW / 2, groundY);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = HEAP;
            ctx.lineWidth = 1.3;
            ctx.stroke();
            // a few bits of material, so it reads as a heap of scraps
            ctx.lineWidth = 1;
            [[-0.26, 0.40], [0.02, 0.62], [0.26, 0.34], [-0.08, 0.20]].forEach(([fx, fy]) => {
                ctx.beginPath();
                ctx.moveTo(hX + fx * hW - hW * 0.08, groundY - hH * fy);
                ctx.lineTo(hX + fx * hW + hW * 0.08, groundY - hH * fy * 1.1);
                ctx.stroke();
            });

            // the thermometer, in the middle of the heap where the reading is taken
            const tH = Math.max(26, Math.min(hH * 1.5, avail * 0.72, 120));
            const liquid = cooks ? HOT : kills ? OK : COLD;
            drawThermometer(ctx, hX + hW * 0.40, groundY - 4, tH,
                Math.max(0, Math.min(1, (temp - YARD) / (COOKS + 15 - YARD))), liquid, INK);

            outlineText(ctx, size.toFixed(1) + ' m across', hX, groundY + 13,
                'bold 11px monospace', HEAP, 'center', fullW * 0.46);
            outlineText(ctx, Math.round(temp) + ' °C in the middle',
                hX + hW * 0.40, groundY - 4 - tH - 7, 'bold 11px monospace',
                liquid, 'center', fullW * 0.50);
            outlineText(ctx, 'the yard is ' + YARD + ' °C', left + 2, artTop + 12,
                'bold 11px monospace', MUTED, 'left', fullW * 0.44);

            if (fit >= 1) {
                outlineText(ctx, cooks ? 'past 70 °C the decomposers die'
                    : kills ? 'hot enough to kill weed seeds'
                        : 'under 55 °C: weed seeds survive',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    cooks ? HOT : kills ? OK : COLD, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, '45 x ' + size.toFixed(1) + ' x ' + factor.toFixed(2)
            + ' = ' + Math.round(rise) + ' °C',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, YARD + ' + ' + Math.round(rise) + ' = ' + Math.round(temp) + ' °C',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            cooks ? HOT : kills ? OK : COLD, 'center', safeRight - 30);

        fitText(ctx, Math.round(temp) + ' °C in the middle', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'one compost heap in a yard', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, (temp - YARD) / (COOKS - YARD))),
                caption: 'Middle of the Heap',
                low: '15 °C, the yard',
                high: '70 °C, too hot',
                stops: ['#bfdbfe', '#86efac', HOT] as [string, string, string],
            },
            note: 'One compost heap in a 15 °C yard, with a thermometer in the middle. '
                + 'Heat is made all through it and lost only at its surface, so a bigger '
                + 'heap settles hotter and a small one never gets there.',
        };
    };

    return (
        <LabCanvas
            title="A Compost Heap in a Yard"
            readout={({ raw }) => sizeOf(raw).toFixed(1) + ' m across'}
            controlLabel="How Big the Heap Is"
            controlKey="heapSize"
            controlMin={0.2}
            controlMax={2}
            controlInitial={1}
            controlStep={0.1}
            controlDisplay={raw => sizeOf(raw).toFixed(1) + ' m'}
            control2={{
                label: 'Air in the Heap',
                key: 'heapAir',
                min: 0,
                max: 100,
                initial: 100,
                step: 5,
                display: raw => airOf(raw) + '%',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Can We Turn Waste Into Resources?"
            completeNote="The waste is already the resource!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
