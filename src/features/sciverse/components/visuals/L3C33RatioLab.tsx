import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawLeafyPlant } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// One square metre of garden, drawn as a garden: the material you dug in heaped on the
// soil at the left, a vegetable plant at the right, and an arrow between them pointing
// whichever way the nitrogen is really moving.
//
// The verdict is carried by the plant rather than by a word -- yellow leaves are what a
// gardener actually sees -- and the arrow's thickness is the size of the transfer, so
// the two dials separate visibly: the ratio decides the direction and the mass decides
// how much.
const C_SHARE = 0.50;          // carbon as a share of the dry mass, held fixed and drawn
const BODY_CN = 10;            // a decomposer's own carbon to nitrogen ratio
const BUILT = 0.40;            // L3P33's built fraction: the rest is respired
const SOIL_N_YEAR = 5.2;       // grams a square metre of topsoil releases in a year
const INK = '#0f172a';
const SOIL = '#78350f';        // brightness 0.27
const SOIL_FILL = '#e7d5c0';
const HEAP = '#d6c08a';
const GREEN = '#15803d';       // brightness 0.35
const LEAF_OK = '#86efac';     // pale, drawing only
const LEAF_BAD = '#fde68a';    // pale, drawing only
const TAKE = '#b45309';        // brightness 0.41
const MUTED = '#475569';       // brightness 0.33 -- the words at break-even

const cnOf = (dial: number): number => Math.max(10, Math.min(400, Math.round(dial / 5) * 5));
const massOf = (dial: number): number => Math.max(0.2, Math.min(2.8, Math.round(dial * 5) / 5));

export const L3C33RatioLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const cn = cnOf(raw);
        const mass = massOf(raw2);
        const carbon = mass * 1000 * C_SHARE;
        const brought = carbon / cn;
        const needed = carbon * BUILT / BODY_CN;
        const balance = brought - needed;           // positive: the soil gains
        const years = Math.abs(balance) / SOIL_N_YEAR;
        // Exactly 25 is a dial position the lesson sends the learner to, and it is
        // neither of the two verdicts: the material carries plenty of nitrogen and
        // releases none of it. Without a third band the picture calls it a release.
        const even = Math.abs(balance) < 0.05;
        const locks = balance < 0;
        const verdict = even ? 'moved' : locks ? 'taken' : 'released';
        const moved = even ? 'nothing moves: ' : locks ? 'takes ' : 'gives ';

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
            // The ground is pinned to the floor of the stage and the heap, the plant
            // and the arrow are all sized from what is left, so the picture fills the
            // height it is given instead of sitting in the bottom quarter of it.
            const soilH = Math.max(10, Math.min(artH * 0.20, 46));
            const soilTop = artBase - soilH;
            const avail = Math.max(30, soilTop - artTop - 2);

            ctx.fillStyle = SOIL_FILL;
            ctx.fillRect(left, soilTop, fullW, soilH);
            ctx.strokeStyle = SOIL;
            ctx.lineWidth = 0.8;
            for (let x = left + 5; x < left + fullW; x += 11) {
                ctx.beginPath();
                ctx.moveTo(x, soilTop + soilH);
                ctx.lineTo(x + 5, soilTop + 1);
                ctx.stroke();
            }
            ctx.strokeStyle = SOIL;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(left, soilTop);
            ctx.lineTo(left + fullW, soilTop);
            ctx.stroke();

            // the heap you dug in: its size is the mass, so the mass dial is visible
            const heapW = Math.min(fullW * (0.20 + 0.12 * (mass / 2.8)), fullW * 0.34);
            const heapH = Math.min(avail * (0.13 + 0.15 * (mass / 2.8)), avail * 0.34, 110);
            const heapX = left + fullW * 0.24;
            const heapTop = soilTop - heapH * 1.25;
            ctx.fillStyle = HEAP;
            ctx.beginPath();
            ctx.moveTo(heapX - heapW / 2, soilTop);
            ctx.bezierCurveTo(heapX - heapW * 0.34, heapTop,
                heapX + heapW * 0.34, heapTop, heapX + heapW / 2, soilTop);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = SOIL;
            ctx.lineWidth = 1.1;
            ctx.stroke();
            // a few pieces on the heap, so it reads as material rather than as a hump
            ctx.lineWidth = 0.9;
            [[-0.26, 0.42], [0.04, 0.62], [0.28, 0.36]].forEach(([fx, fy]) => {
                ctx.beginPath();
                ctx.moveTo(heapX + fx * heapW - heapW * 0.11, soilTop - heapH * fy);
                ctx.lineTo(heapX + fx * heapW + heapW * 0.11, soilTop - heapH * fy * 1.12);
                ctx.stroke();
            });

            // the vegetable, whose leaves are the verdict
            const plantX = left + fullW * 0.80;
            const plantH = Math.min(avail * 0.62, 190);
            drawLeafyPlant(ctx, plantX, soilTop, Math.min(fullW * 0.28, 100), plantH,
                locks ? LEAF_BAD : LEAF_OK, locks ? TAKE : GREEN);

            // the arrow, thick in proportion to how much nitrogen is on the move. It
            // runs OVER the top of both objects: placed between them it collided with
            // the plant's highest leaf, whose reach grows with the plant.
            const aw = Math.max(2, Math.min(Math.abs(balance) / 40 * 22, 22));
            const aY = Math.max(artTop + 26,
                Math.min(heapTop, soilTop - plantH) - 22 - aw / 2);
            const x0 = heapX;
            const x1 = plantX;
            const from = locks ? x1 : x0;
            const to = locks ? x0 : x1;
            if (!even) {
                ctx.strokeStyle = locks ? TAKE : GREEN;
                ctx.lineWidth = aw;
                ctx.lineCap = 'butt';
                ctx.beginPath();
                ctx.moveTo(from, aY);
                ctx.lineTo(to - Math.sign(to - from) * 9, aY);
                ctx.stroke();
                ctx.fillStyle = locks ? TAKE : GREEN;
                ctx.beginPath();
                ctx.moveTo(to, aY);
                ctx.lineTo(to - Math.sign(to - from) * 11, aY - aw * 0.75 - 4);
                ctx.lineTo(to - Math.sign(to - from) * 11, aY + aw * 0.75 + 4);
                ctx.closePath();
                ctx.fill();
            }

            outlineText(ctx, cn + ' carbon per 1 nitrogen', left + fullW * 0.30,
                heapTop - 7, 'bold 11px monospace', SOIL, 'center', fullW * 0.58);
            outlineText(ctx, even ? 'no nitrogen moves at all'
                : locks ? 'nitrogen out of the soil' : 'nitrogen into the soil',
                (x0 + x1) / 2, aY - aw / 2 - 7, 'bold 11px monospace',
                even ? MUTED : locks ? TAKE : GREEN, 'center', fullW * 0.62);
            outlineText(ctx, 'this soil gives 5.2 g a year', left + fullW / 2,
                soilTop + soilH - 5, 'bold 11px monospace', SOIL, 'center', fullW - 10);

            if (fit >= 1) {
                outlineText(ctx, even ? 'at 25: nothing moves at all'
                    : locks ? 'above 25: the plant goes short'
                        : 'below 25: the plant is fed',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    even ? MUTED : locks ? TAKE : GREEN, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, 'brought ' + brought.toFixed(1) + ' g, needs ' + needed.toFixed(1) + ' g',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, moved + Math.abs(balance).toFixed(1)
            + ' g, ' + years.toFixed(1) + ' years',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            even ? MUTED : locks ? TAKE : GREEN, 'center', safeRight - 30);

        fitText(ctx, Math.abs(balance).toFixed(1) + ' g of nitrogen ' + verdict,
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'one square metre of garden', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, locks ? years / 10 : 0)),
                caption: 'Years of Nitrogen Locked Up',
                low: 'none locked up',
                high: '10 years locked up',
                stops: ['#d1fae5', '#fcd34d', TAKE] as [string, string, string],
            },
            note: 'One square metre of garden: the material you dug in on the left, '
                + 'a vegetable plant on the right, and an arrow for the nitrogen. Above 25 '
                + 'carbon per nitrogen it moves into the heap, and the leaves go yellow.',
        };
    };

    return (
        <LabCanvas
            title="A Mulch on a Garden Bed"
            readout={({ raw }) => cnOf(raw) + ' carbon to 1 nitrogen'}
            controlLabel="Carbon to Nitrogen Ratio"
            controlKey="ratioCN"
            controlMin={10}
            controlMax={400}
            controlInitial={400}
            controlStep={5}
            controlDisplay={raw => cnOf(raw) + ' to 1'}
            control2={{
                label: 'How Much You Dig In',
                key: 'ratioMass',
                min: 0.2,
                max: 2.8,
                initial: 1,
                step: 0.2,
                display: raw => massOf(raw).toFixed(1) + ' kg',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Ecosystems Support Human Life?"
            completeNote="The element there is least of sets the rate!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
