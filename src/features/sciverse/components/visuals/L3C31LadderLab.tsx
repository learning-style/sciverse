import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The journey drawn as a timeline, segmented by which rung of the ladder the bacteria
// are on. Drawing it this way makes the lesson's real finding true by construction: the
// oxygen segment is a sliver and the sulfate segment is everything else, so 'the
// interesting chemistry is over in the first half hour' is something you see rather
// than something the caption claims.
//
// The axis is fixed at 0 to 8 hours so the journey bar grows against a steady scale --
// if the bar always filled the width, the segments' real durations would be hidden.
const O2 = 2.0;                // mg/L dissolved in sewage entering the pipe
const RATE = 6.0;              // mg/L per hour the bacteria consume
const PER_N = 2.86;            // one mg of nitrate nitrogen does the work of 2.86 mg of oxygen
const AXIS = 8;                // hours drawn
const INK = '#0f172a';
const AIR = '#047857';         // brightness 0.37 -- rung one
const NITR = '#1d4ed8';        // brightness 0.26 -- rung two
const SULF = '#b45309';        // brightness 0.41 -- rung three
const MUTED = '#475569';

const timeOf = (dial: number): number => Math.max(0.25, Math.min(6, Math.round(dial * 4) / 4));
const nitrateOf = (dial: number): number => Math.max(0, Math.min(15, Math.round(dial)));

export const L3C31LadderLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const hours = timeOf(raw);
        const nitrate = nitrateOf(raw2);
        const o2End = O2 / RATE;
        const no3End = o2End + (PER_N * nitrate) / RATE;
        // Boundaries are reachable settings, so the comparison has to pick a side and
        // keep it. A journey ending exactly as a rung runs out is still ON that rung.
        const rung = hours <= o2End ? 1 : hours <= no3End ? 2 : 3;
        const sulfide = rung === 3;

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

        const xOf = (h: number) => left + Math.max(0, Math.min(1, h / AXIS)) * fullW;
        const barH = Math.max(6, Math.min(artH * 0.42, 48));
        const barY = artTop + 2 + (artH - barH) / 2;

        if (roomy) {
            // the empty journey, as far as the axis goes
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 1;
            ctx.strokeRect(left, barY, fullW, barH);

            // the journey so far, segmented by rung
            const seg = (a: number, b: number, colour: string) => {
                const x0 = xOf(Math.min(a, hours));
                const x1 = xOf(Math.min(b, hours));
                if (x1 > x0 + 0.2) {
                    ctx.fillStyle = colour;
                    ctx.fillRect(x0, barY, x1 - x0, barH);
                }
            };
            seg(0, o2End, AIR);
            seg(o2End, no3End, NITR);
            seg(no3End, hours, SULF);

            // where the journey ends
            ctx.strokeStyle = INK;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(xOf(hours), barY - 5);
            ctx.lineTo(xOf(hours), barY + barH + 5);
            ctx.stroke();

            // sewage moving along the journey
            const f = (t * 0.2) % 1;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(left + (xOf(hours) - left) * f, barY + barH / 2, 2, 0, Math.PI * 2);
            ctx.fill();

            const rowY = (i: number) => artBase + 13 + i * LBL;
            if (fit >= 1) {
                outlineText(ctx, 'oxygen, nitrate, then sulfate', safeRight / 2, rowY(0),
                    'bold 11px monospace', MUTED, 'center', safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, 'oxygen lasts ' + Math.round(o2End * 60) + ' minutes',
                    safeRight / 2, rowY(1), 'bold 11px monospace', AIR, 'center', safeRight - 24);
            }
            if (fit >= 3) {
                outlineText(ctx, sulfide ? 'making hydrogen sulfide' : 'no sulfide yet',
                    safeRight / 2, rowY(2), 'bold 11px monospace',
                    sulfide ? SULF : NITR, 'center', safeRight - 24);
            }
        }

        const stock = O2 + PER_N * nitrate;
        outlineText(ctx, '2 + 2.86 x ' + nitrate + ' = ' + stock.toFixed(1) + ' mg/L',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'lasts ' + stock.toFixed(1) + ' / 6 = ' + no3End.toFixed(2) + ' hours',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            sulfide ? SULF : NITR, 'center', safeRight - 30);

        fitText(ctx, 'on rung ' + rung + ' of 4', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, sulfide ? 'sulfate: it eats the crown' : 'still above sulfate',
            safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, (rung - 1) / 2)),
                caption: 'Rung the Bacteria Are On',
                low: 'on oxygen',
                high: 'making sulfide',
                stops: ['#d1fae5', '#bfdbfe', SULF] as [string, string, string],
            },
            note: 'The journey along a time bar, shaded by which acceptor the '
                + 'bacteria are using at each moment. With ' + nitrate
                + ' mg/L of nitrate the top two rungs last ' + no3End.toFixed(2)
                + ' hours, and this journey takes ' + hours + '.',
        };
    };

    return (
        <LabCanvas
            title="A Sewer Runs Out of Oxygen"
            readout={({ raw }) => 'A journey of ' + timeOf(raw) + ' hours'}
            controlLabel="Journey Time"
            controlKey="ladderHours"
            controlMin={0.25}
            controlMax={6}
            controlInitial={3}
            controlDisplay={raw => timeOf(raw) + ' hours'}
            control2={{
                label: 'Nitrate Dosed In',
                key: 'ladderNitrate',
                min: 0,
                max: 15,
                initial: 0,
                display: raw => nitrateOf(raw) + ' mg/L',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Cities Move Water and Waste?"
            completeNote="Choose what they eat with!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
