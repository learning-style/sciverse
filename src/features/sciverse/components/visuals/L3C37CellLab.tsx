import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The cell weighed out as a bar of its real parts, in order: the lithium that actually
// shuttles, the graphite cage that holds it, and everything else. The bar is the cell's
// whole mass, so the lithium's share is a LENGTH rather than a claim -- and at every
// setting a learner can reach it is a sliver you have to look for.
const AH_PER_MOL = 26.8;     // amp-hours carried by one mole of electrons
const LI = 6.94;             // relative atomic mass of lithium
const C6 = 72.07;            // six carbons, the graphite that holds one lithium
const INK = '#0f172a';
const LITH = '#be123c';
const GRAPH = '#44403c';
const REST = '#cbd5e1';
const SHELL = '#064e3b';
const MUTED = '#475569';
const BAD = '#b45309';

const ahOf = (dial: number): number =>
    Math.max(0.5, Math.min(20, Math.round(dial * 2) / 2));
const massOf = (dial: number): number =>
    Math.max(20, Math.min(500, Math.round(dial / 10) * 10));

export const L3C37CellLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const ah = ahOf(raw);
        const mass = massOf(raw2);
        const moles = ah / AH_PER_MOL;
        // round each printed mass before the shares are taken from it
        const li = Math.round(moles * LI * 100) / 100;
        const graph = Math.round(moles * C6 * 10) / 10;
        const impossible = li + graph > mass;
        const rest = Math.round((mass - li - graph) * 10) / 10;
        const share = Math.round((li / mass) * 1000) / 10;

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

        if (roomy && avail >= 50) {
            const mid = artTop + 6 + avail / 2;
            const barH = Math.max(18, Math.min(avail * 0.42, 120));
            const barY = mid - barH / 2;
            const barW = fullW;

            if (impossible) {
                ctx.fillStyle = REST;
                ctx.fillRect(left, barY, barW, barH);
                ctx.strokeStyle = BAD;
                ctx.lineWidth = 2;
                ctx.strokeRect(left, barY, barW, barH);
                outlineText(ctx, 'no cell can be this light', left + barW / 2,
                    barY + barH / 2 + 4, 'bold 12px monospace', BAD, 'center',
                    barW - 10);
            } else {
                const liW = Math.max(1.5, (li / mass) * barW);
                const grW = (graph / mass) * barW;
                ctx.fillStyle = LITH;
                ctx.fillRect(left, barY, liW, barH);
                ctx.fillStyle = GRAPH;
                ctx.fillRect(left + liW, barY, grW, barH);
                ctx.fillStyle = REST;
                ctx.fillRect(left + liW + grW, barY, barW - liW - grW, barH);
                ctx.strokeStyle = SHELL;
                ctx.lineWidth = 2;
                ctx.strokeRect(left, barY, barW, barH);
                // a leader from the sliver out to where a label will fit
                ctx.strokeStyle = LITH;
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.moveTo(left + liW / 2, barY);
                ctx.lineTo(left + liW / 2, barY - 10);
                ctx.lineTo(left + 30, barY - 10);
                ctx.stroke();
                if (grW >= 62) {
                    outlineText(ctx, 'graphite', left + liW + grW / 2,
                        barY + barH / 2 + 4, 'bold 11px monospace', '#f5f5f4',
                        'center', grW - 6);
                }
                if (barW - liW - grW >= 110) {
                    outlineText(ctx, 'everything else',
                        left + liW + grW + (barW - liW - grW) / 2, barY + barH / 2 + 4,
                        'bold 11px monospace', MUTED, 'center',
                        barW - liW - grW - 6);
                }
                outlineText(ctx, 'lithium ' + li + ' g', left + 30, barY - 14,
                    'bold 11px monospace', LITH, 'left',
                    Math.min(fullW - 30, 150));
            }

            if (fit >= 1) {
                outlineText(ctx, 'the bar is the cell: ' + mass + ' g',
                    safeRight / 2, artBase + 13, 'bold 11px monospace', SHELL,
                    'center', safeRight - 24);
            }
            if (fit >= 2 && !impossible) {
                outlineText(ctx, graph + ' g of graphite holds it', safeRight / 2,
                    artBase + 28, 'bold 11px monospace', MUTED, 'center',
                    safeRight - 24);
            }
        }

        outlineText(ctx, ah + ' Ah is ' + Math.round(moles * 1000) / 1000 + ' mol',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center',
            safeRight - 30);
        outlineText(ctx, impossible ? 'needs ' + Math.round(li + graph) + ' g of parts'
            : rest + ' g stores nothing', safeRight / 2, stageBottom - 14,
            'bold 12px monospace', impossible ? BAD : MUTED, 'center', safeRight - 30);

        fitText(ctx, impossible ? 'not a cell that exists' : li + ' g of lithium',
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, impossible ? 'too much charge for the mass'
            : share + '% of the cell', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, share / 10)),
                caption: 'Share That Stores',
                low: '0%: all packaging',
                high: '10%: nothing is',
                stops: [MUTED, '#fda4af', LITH] as [string, string, string],
            },
            note: 'A lithium cell drawn as a bar of its parts: the lithium that '
                + 'shuttles, the graphite cage that holds it still, and everything '
                + 'else. The whole bar is the cell, so the sliver is its real share.',
        };
    };

    return (
        <LabCanvas
            title="The Lithium in a Phone Battery"
            readout={({ raw }) => ahOf(raw) + ' Ah moves '
                + Math.round((ahOf(raw) / AH_PER_MOL) * 1000) / 1000 + ' mol'}
            controlLabel="Charge on the Label"
            controlKey="liAh"
            controlMin={0.5}
            controlMax={20}
            controlInitial={4}
            controlStep={0.5}
            controlDisplay={raw => ahOf(raw) + ' Ah'}
            control2={{
                label: 'What the Cell Weighs',
                key: 'liMass',
                min: 20,
                max: 500,
                initial: 60,
                step: 10,
                display: raw => massOf(raw) + ' g',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do We Store Energy for Later?"
            completeNote="Two per cent lithium!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
