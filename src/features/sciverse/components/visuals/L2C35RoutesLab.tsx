import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The two routes to the same kilogram of material, side by side and to one scale: the
// long one that starts at the rock and the short one that starts at the bin. The bars
// ARE the energy, so the saving is something a reader sees rather than something the
// caption claims -- and switching to plastic brings the two bars together while the
// chains below come out shorter, which is the whole of downcycling in one move.
interface Material {
    name: string;
    ore: number;        // kWh per kg from the ground
    scrap: number;      // kWh per kg from the bin
    item: number;       // kg in one of them
    thing: string;
    chains: boolean;    // does melting shorten the chains?
}
const MATERIALS: Material[] = [
    { name: 'aluminium', ore: 14, scrap: 0.7, item: 0.013, thing: 'cans', chains: false },
    { name: 'steel', ore: 6, scrap: 1.2, item: 0.030, thing: 'cans', chains: false },
    { name: 'plastic', ore: 2, scrap: 0.5, item: 0.020, thing: 'bottles', chains: true },
];
const BULB_W = 10;             // watts, the LED the saving is measured against
const INK = '#0f172a';
const ORE = '#b45309';         // brightness 0.41 -- the long route
const SCRAP = '#047857';       // brightness 0.37 -- the short route
const MUTED = '#475569';       // brightness 0.33
const CHAIN = '#9f1239';       // brightness 0.25

const matOf = (dial: number): number => Math.max(0, Math.min(2, Math.round(dial)));
const countOf = (dial: number): number => Math.max(1, Math.min(100, Math.round(dial)));

export const L2C35RoutesLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const mat = MATERIALS[matOf(raw)];
        const count = countOf(raw2);
        const kg = count * mat.item;
        const newE = kg * mat.ore;
        const oldE = kg * mat.scrap;
        const saved = newE - oldE;
        const hours = saved * 1000 / BULB_W;
        const share = (mat.ore - mat.scrap) / mat.ore;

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
            const chainRoom = mat.chains ? Math.min(artH * 0.22, 64) : 0;
            const baseY = artBase - 18 - chainRoom;
            const top = artTop + 20;
            // one scale across every material, so switching the dial moves the bars
            // honestly instead of rescaling under the reader
            const tallest = 100 * MATERIALS[0].item * MATERIALS[0].ore;
            const toPx = (baseY - top) / tallest;
            const barW = Math.min(fullW * 0.22, 84);
            const oreX = left + fullW * 0.28;
            const scrapX = left + fullW * 0.72;

            const bar = (cx: number, kwh: number, colour: string) => {
                const h = Math.max(2, kwh * toPx);
                ctx.fillStyle = colour;
                ctx.fillRect(cx - barW / 2, baseY - h, barW, h);
                ctx.strokeStyle = INK;
                ctx.lineWidth = 1;
                ctx.strokeRect(cx - barW / 2, baseY - h, barW, h);
                return baseY - h;
            };
            const oreTop = bar(oreX, newE, ORE);
            const scrapTop = bar(scrapX, oldE, SCRAP);
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(left, baseY);
            ctx.lineTo(left + fullW, baseY);
            ctx.stroke();

            outlineText(ctx, 'from rock ' + newE.toFixed(2) + ' kWh', oreX, oreTop - 7,
                'bold 11px monospace', ORE, 'center', fullW * 0.46);
            outlineText(ctx, 'from the bin ' + oldE.toFixed(2) + ' kWh', scrapX, scrapTop - 7,
                'bold 11px monospace', SCRAP, 'center', fullW * 0.46);

            // the chains, drawn only for the material whose chains break
            if (mat.chains && chainRoom >= 20) {
                const cy = baseY + 26;
                ctx.strokeStyle = CHAIN;
                ctx.lineWidth = 2;
                ctx.lineCap = 'round';
                const linkR = Math.max(2.4, Math.min(fullW * 0.012, 6));
                const drawChain = (cx: number, n: number) => {
                    for (let i = 0; i < n; i++) {
                        ctx.beginPath();
                        ctx.arc(cx - (n / 2 - i) * linkR * 2.1, cy, linkR, 0, Math.PI * 2);
                        ctx.stroke();
                    }
                };
                drawChain(oreX, 10);
                drawChain(scrapX - barW * 0.22, 4);
                drawChain(scrapX + barW * 0.30, 5);
                outlineText(ctx, 'the chains snap when melted', left + fullW / 2, cy + 24,
                    'bold 11px monospace', CHAIN, 'center', fullW - 10);
            }

            if (fit >= 1) {
                outlineText(ctx, mat.chains ? 'melting it again makes it weaker'
                    : 'it melts back to the same metal',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    mat.chains ? CHAIN : SCRAP, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, count + ' ' + mat.name + ' ' + mat.thing + ', ' + kg.toFixed(2) + ' kg',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, saved.toFixed(2) + ' kWh = ' + Math.round(hours) + ' bulb hours',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', SCRAP, 'center', safeRight - 30);

        fitText(ctx, Math.round(share * 100) + '% of the energy saved',
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'two routes to the same metal', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, share)),
                caption: 'How Much Energy Is Saved',
                low: 'a small saving',
                high: 'nearly all of it',
                stops: ['#fed7aa', '#fcd34d', SCRAP] as [string, string, string],
            },
            note: 'Two routes to the same kilogram, drawn to one scale: from the rock on '
                + 'the left, where a reaction has to be undone, and from the bin on the '
                + 'right, where the metal only has to be melted.',
        };
    };

    return (
        <LabCanvas
            title="Two Routes to the Same Metal"
            readout={({ raw }) => MATERIALS[matOf(raw)].name + ', from rock or from the bin'}
            controlLabel="What the Can Is Made Of"
            controlKey="routeMat"
            controlMin={0}
            controlMax={2}
            controlInitial={0}
            controlDisplay={raw => MATERIALS[matOf(raw)].name}
            control2={{
                label: 'How Many Cans',
                key: 'routeCount',
                min: 1,
                max: 100,
                initial: 1,
                display: raw => countOf(raw) + ' of them',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Can We Turn Waste Into Resources?"
            completeNote="The saving is the job you are not doing again!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
