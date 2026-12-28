import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The filter bed seen from above, drawn on a FIXED ground scale with a tennis court
// beside it. The scale is fixed on purpose: the whole finding is that the finest stage
// needs 250 times the area, and a square that renormalised itself would hide exactly
// that. The court is there because 15,625 m2 means nothing and sixty tennis courts does.
const PER_PERSON = 150;        // litres a person a day
const COURT_L = 23.77;         // a tennis court, metres
const COURT_W = 10.97;
const COURT = 261;             // its area, m2, rounded
const GROUND = 260;            // metres across the drawing, fixed
const INK = '#0f172a';
const BED = '#4338ca';         // brightness 0.30
const BED_PALE = '#c7d2fe';
const COURT_INK = '#15803d';   // brightness 0.35
const GRASS = '#bbf7d0';
const MUTED = '#475569';

const STAGES = [
    { name: 'screens', hole: '1 mm', lmh: 20000 },
    { name: 'sand filter', hole: '20 um', lmh: 5000 },
    { name: 'micro-filter', hole: '0.1 um', lmh: 100 },
    { name: 'osmosis', hole: '0.0001 um', lmh: 20 },
];

const peopleOf = (dial: number): number =>
    Math.max(5000, Math.min(200000, Math.round(dial / 5000) * 5000));
const stageOf = (dial: number): number => Math.max(0, Math.min(3, Math.round(dial)));

export const L2P36BedLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const people = peopleOf(raw);
        const stage = STAGES[stageOf(raw2)];
        const perHour = Math.round((people * PER_PERSON) / 24);
        // round to the square metres the canvas prints, then take the side from THAT,
        // so a reader who squares the printed side gets the printed area back
        const area = Math.max(0.1, Math.round((perHour / stage.lmh) * 10) / 10);
        const side = Math.sqrt(area);
        const courts = area / COURT;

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
        const avail = artBase - artTop - 4;

        if (roomy && avail >= 50) {
            // metres per pixel is fixed, so the square really is 250 times the area at
            // the far end of the dial rather than being redrawn to fit
            const groundY = artBase - 18;
            const usable = Math.min(fullW * 0.88, groundY - artTop - 34);
            const pxPerM = usable / GROUND;
            const cx = left + fullW * 0.46;

            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(left, groundY + 4);
            ctx.lineTo(left + fullW, groundY + 4);
            ctx.stroke();

            // the tennis court, in the corner, at the same scale as the bed
            const cw = COURT_L * pxPerM;
            const ch = COURT_W * pxPerM;
            const courtX = left + fullW - cw - 2;
            const courtY = groundY - ch;
            ctx.fillStyle = GRASS;
            ctx.fillRect(courtX, courtY, cw, ch);
            ctx.strokeStyle = COURT_INK;
            ctx.lineWidth = 1;
            ctx.strokeRect(courtX, courtY, cw, ch);
            ctx.beginPath();
            ctx.moveTo(courtX + cw / 2, courtY);
            ctx.lineTo(courtX + cw / 2, courtY + ch);
            ctx.stroke();

            // the bed. Floored at 3px so the smallest settings stay visible, which is
            // under a metre of distortion on a 260 m drawing.
            const bedPx = Math.max(3, Math.min(side * pxPerM, usable));
            const bedX = cx - bedPx / 2;
            const bedY = groundY - bedPx;
            ctx.fillStyle = BED_PALE;
            ctx.fillRect(bedX, bedY, bedPx, bedPx);
            ctx.strokeStyle = BED;
            ctx.lineWidth = 1.6;
            ctx.strokeRect(bedX, bedY, bedPx, bedPx);
            // a hatch, so the square reads as a bed of filter and not as a blank box
            ctx.lineWidth = 0.8;
            const step = Math.max(5, bedPx / 7);
            for (let g = step; g < bedPx; g += step) {
                ctx.beginPath();
                ctx.moveTo(bedX, bedY + g);
                ctx.lineTo(bedX + bedPx, bedY + g);
                ctx.stroke();
            }

            outlineText(ctx, 'tennis court', left + fullW, groundY + 14,
                'bold 11px monospace', COURT_INK, 'right', fullW * 0.46);
            outlineText(ctx, 'the filter bed', cx, Math.max(artTop + 11, bedY - 18),
                'bold 11px monospace', BED, 'center', fullW * 0.56);
            outlineText(ctx, side.toFixed(1) + ' m a side', cx,
                Math.max(artTop + 24, bedY - 5), 'bold 11px monospace', INK, 'center',
                fullW * 0.46);

            if (fit >= 1) {
                outlineText(ctx, courts < 1 ? 'smaller than a tennis court'
                    : Math.round(courts) + ' tennis courts of filter',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    courts < 1 ? COURT_INK : BED, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, perHour.toLocaleString() + ' L an hour / ' + stage.lmh.toLocaleString(),
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, '= ' + area.toLocaleString() + ' m² of bed',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', BED, 'center', safeRight - 30);

        fitText(ctx, area.toLocaleString() + ' m² of ' + stage.name, safeRight / 2, 94,
            safeRight - 24, 16);
        fitText(ctx, stage.lmh.toLocaleString() + ' litres through 1 m² an hour',
            safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, area / 62500)),
                caption: 'Filter Bed the Town Needs',
                low: '0 m² of bed',
                high: '62,500 m² of bed',
                stops: [COURT_INK, '#fcd34d', BED] as [string, string, string],
            },
            note: 'A water plant’s filter bed seen from above, drawn to scale on the '
                + 'ground with a tennis court beside it. Finer holes pass less water '
                + 'through every square metre, so the same town needs a bigger bed.',
        };
    };

    return (
        <LabCanvas
            title="A Filter Bed Seen From Above"
            readout={({ raw }) => peopleOf(raw).toLocaleString() + ' people to supply'}
            controlLabel="People Served"
            controlKey="bedPeople"
            controlMin={5000}
            controlMax={200000}
            controlInitial={50000}
            controlStep={5000}
            controlDisplay={raw => peopleOf(raw).toLocaleString() + ' people'}
            control2={{
                label: 'Which Filter',
                key: 'bedStage',
                min: 0,
                max: 3,
                initial: 1,
                step: 1,
                display: raw => STAGES[stageOf(raw)].name + ', ' + STAGES[stageOf(raw)].hole,
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do We Make Water Safe to Drink?"
            completeNote="Each stage is sized by what it hands the next!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
