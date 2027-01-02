import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The readings themselves, one dot each, scattered either side of the true value. The
// band they fall in is the wobble, drawn to scale, and the row of marks along the foot
// counts the readings the average is made of -- so the two costs of the trade are both
// lengths on the same picture: a narrow band against a long row.
const DOTS = 18;
const INK = '#0f172a';
const TRUE = '#047857';
const DOT = '#0f766e';
const BAND = '#99f6e4';
const COST = '#b45309';
const MUTED = '#475569';

const packetsOf = (dial: number): number =>
    Math.max(100, Math.min(10000, Math.round(dial / 100) * 100));
const avgOf = (dial: number): number => Math.max(1, Math.min(100, Math.round(dial)));

export const L3C38NoiseLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const packets = packetsOf(raw);
        const avg = avgOf(raw2);
        const one = Math.round((100 / Math.sqrt(packets)) * 100) / 100;
        const wobble = Math.round((one / Math.sqrt(avg)) * 100) / 100;
        const late = avg - 1;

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

        if (roomy && avail >= 56) {
            const costY = artBase - 10;
            const midY = artTop + 6 + (costY - 14 - artTop) / 2;
            const span = Math.max(10, Math.min((costY - 20 - artTop) / 2, 70));
            const px = span / 10;                   // 10% of wobble fills the half-band

            ctx.fillStyle = BAND;
            ctx.fillRect(left, midY - wobble * px, fullW, wobble * px * 2);

            // the readings, on a fixed scatter so a count is stable as the dials move
            for (let i = 0; i < DOTS; i++) {
                const j = Math.sin(i * 12.9898) * 43758.5453;
                const r = (j - Math.floor(j)) * 2 - 1;
                const x = left + (fullW * (i + 0.5)) / DOTS;
                ctx.fillStyle = DOT;
                ctx.beginPath();
                ctx.arc(x, midY - r * wobble * px, 2.6, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.strokeStyle = TRUE;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(left, midY);
            ctx.lineTo(left + fullW, midY);
            ctx.stroke();

            // the cost: one mark for each reading the average is made of
            const marks = Math.min(avg, 40);
            const mw = Math.min((fullW - 4) / 40, 6);
            ctx.fillStyle = COST;
            for (let i = 0; i < marks; i++) {
                ctx.fillRect(left + i * mw, costY, Math.max(1.5, mw - 1.4), 7);
            }

            outlineText(ctx, 'the true value', left + 4, midY - 6,
                'bold 11px monospace', TRUE, 'left', fullW * 0.5);
            outlineText(ctx, avg + (avg === 1 ? ' reading' : ' readings'),
                left + fullW - 4, costY + 6, 'bold 11px monospace', COST, 'right',
                fullW * 0.5);
            if (fit >= 1) {
                outlineText(ctx, 'the readings fall in the band', safeRight / 2,
                    artBase + 13, 'bold 11px monospace', MUTED, 'center',
                    safeRight - 24);
            }
        }

        outlineText(ctx, '100 / √' + packets + ' = ' + one + '%', safeRight / 2,
            stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, one + ' / √' + avg + ' = ' + wobble + '%', safeRight / 2,
            stageBottom - 14, 'bold 12px monospace', DOT, 'center', safeRight - 30);

        fitText(ctx, 'the reading wobbles ' + wobble + '%', safeRight / 2, 94,
            safeRight - 24, 16);
        fitText(ctx, 'and arrives ' + late + ' steps late', safeRight / 2, 118,
            safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, 1 - (wobble - 0.1) / 9.9)),
                caption: 'Wobble in the Reading',
                low: '10%',
                high: '0.1%',
                stops: [COST, '#fcd34d', TRUE] as [string, string, string],
            },
            note: 'A sensor\'s readings, one dot each, scattered either side of the true '
                + 'value. The band is how far they stray; the row of marks along the '
                + 'foot counts the readings the average is made from.',
        };
    };

    return (
        <LabCanvas
            title="The Price of a Steady Reading"
            readout={({ raw }) => packetsOf(raw) + ' packets counted'}
            controlLabel="How Much Light Arrives"
            controlKey="noisePackets"
            controlMin={100}
            controlMax={10000}
            controlInitial={400}
            controlStep={100}
            controlDisplay={raw => packetsOf(raw) + ' packets'}
            control2={{
                label: 'How Many Readings You Average',
                key: 'noiseAvg',
                min: 1,
                max: 100,
                initial: 1,
                step: 1,
                display: raw => avgOf(raw) + (avgOf(raw) === 1 ? ' reading' : ' readings'),
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Robots Sense and Act?"
            completeNote="Steady costs late!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
