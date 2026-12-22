import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawPipeRun, drawManhole } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The sewer itself, seen from the side: the concrete crown along the top, the sewage
// running along the bottom, and the air space an open channel always has between them.
// The sewage is coloured by which rung of the ladder the bacteria are on, so the
// lesson's real finding is true by construction -- the oxygen stretch is a sliver and
// the sulfate stretch is everything else, and 'the interesting chemistry is over in the
// first half hour' is something you see rather than something a caption claims.
//
// It was a plain segmented bar, and a reader said so: nothing in the visual told them
// the rung and the ladder were in a sewer pipe. Drawing the pipe also gives the sulfide
// somewhere to go -- up into the air space and onto the wet crown, which is where it
// does its damage and which no bar chart has room for.
//
// The axis is fixed at 0 to 8 hours so the run of pipe grows against a steady scale --
// if it always filled the width, the stretches' real durations would be hidden.
const O2 = 2.0;                // mg/L dissolved in sewage entering the pipe
const RATE = 6.0;              // mg/L per hour the bacteria consume
const PER_N = 2.86;            // one mg of nitrate nitrogen does the work of 2.86 mg of oxygen
const AXIS = 8;                // hours drawn
const INK = '#0f172a';
const AIR = '#047857';         // brightness 0.37 -- rung one
const NITR = '#1d4ed8';        // brightness 0.26 -- rung two
const SULF = '#b45309';        // brightness 0.41 -- rung three
const MUTED = '#475569';
const WALL = '#94a3b8';        // the concrete, drawing only
const AIRSPACE = '#f1f5f9';    // the air an open channel always has above the sewage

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
        const pipeH = Math.max(10, Math.min(artH * 0.52, 60));
        const manhole = Math.max(5, Math.min(artH * 0.20, 18));
        const pipeY = artTop + 2 + Math.max(0, (artH - pipeH - manhole * 1.3) / 2) + manhole * 1.3;

        if (roomy) {
            const [boreY, boreH] = drawPipeRun(ctx, left, pipeY, fullW, pipeH, WALL, AIRSPACE);
            drawManhole(ctx, left + fullW * 0.08, pipeY, manhole * 1.5, manhole, WALL);

            // the sewage along the floor of the pipe, coloured by the rung it is on
            const flowH = boreH * 0.46;
            const flowY = boreY + boreH - flowH;
            const seg = (a: number, b: number, colour: string) => {
                const x0 = xOf(Math.min(a, hours));
                const x1 = xOf(Math.min(b, hours));
                if (x1 > x0 + 0.2) {
                    ctx.fillStyle = colour;
                    ctx.fillRect(x0, flowY, x1 - x0, flowH);
                }
            };
            seg(0, o2End, AIR);
            seg(o2End, no3End, NITR);
            seg(no3End, hours, SULF);

            // the sulfide leaving the sewage for the air space, and the crown it eats
            if (sulfide) {
                const x0 = xOf(no3End);
                const x1 = xOf(hours);
                ctx.strokeStyle = SULF;
                ctx.lineWidth = 1.4;
                for (let k = 0; k < 7; k++) {
                    const gx = x0 + (x1 - x0) * (k + 0.5) / 7;
                    const rise = ((t * 0.5 + k / 7) % 1);
                    ctx.globalAlpha = 0.35 + 0.5 * (1 - rise);
                    ctx.beginPath();
                    ctx.arc(gx, flowY - rise * (flowY - boreY) * 0.9, 1.8, 0, Math.PI * 2);
                    ctx.stroke();
                }
                ctx.globalAlpha = 1;
                ctx.fillStyle = SULF;
                ctx.fillRect(x0, boreY - Math.max(2, pipeH * 0.07), x1 - x0,
                    Math.max(2, pipeH * 0.07));
            }

            // the two parts a reader has to be able to name, inside the pipe and under
            // it, each gated on the band really having room for an 11px line
            if (boreH * 0.54 >= 14) {
                outlineText(ctx, 'air space', left + fullW * 0.68, boreY + boreH * 0.42,
                    'bold 11px monospace', MUTED, 'center', fullW * 0.5);
            }
            if (pipeY + pipeH + 15 <= artBase - 1) {
                outlineText(ctx, 'sewage', left + fullW * 0.22, pipeY + pipeH + 12,
                    'bold 11px monospace', MUTED, 'center', fullW * 0.5);
            }

            // where the journey ends
            ctx.strokeStyle = INK;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(xOf(hours), pipeY - 4);
            ctx.lineTo(xOf(hours), pipeY + pipeH + 4);
            ctx.stroke();

            // sewage moving along the pipe
            const f = (t * 0.2) % 1;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(left + (xOf(hours) - left) * f, flowY + flowH / 2, 2, 0, Math.PI * 2);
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
                outlineText(ctx, sulfide ? 'sulfide attacks the crown' : 'no sulfide yet',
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
            controlStep={0.25}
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
