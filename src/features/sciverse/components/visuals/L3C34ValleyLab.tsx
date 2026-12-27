import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A valley seen from above: the river runs left to right and narrows as each farm
// consumes its share, which is drawn as a field block above the bank. The dashed lines
// are the width the river can never go below -- the salt arriving has to leave in SOME
// water, so a fixed fraction of the flow is spoken for whatever the farms do. Encoding
// the ceiling as a line the taper approaches makes the lesson true by construction
// rather than asserted in a caption.
const CMAX = 2500;             // mg/L the crop cannot drink past, from L2C34
const FARMS = 4;               // drawn, and the footers add exactly these four
const INK = '#0f172a';
const WATER = '#0369a1';       // brightness 0.32
const WATER_PALE = '#bae6fd';
const FIELD = '#15803d';       // brightness 0.35
const FIELD_PALE = '#bbf7d0';
const SALT = '#b45309';        // brightness 0.36
const BANK = '#78716c';

const saltOf = (dial: number): number =>
    Math.max(200, Math.min(CMAX, Math.round(dial / 50) * 50));
const takeOf = (dial: number): number => Math.max(20, Math.min(70, Math.round(dial / 5) * 5));

export const L3C34ValleyLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const salt = saltOf(raw);
        const take = takeOf(raw2) / 100;
        // Each farm must leach C/CMAX of what it diverts, so it consumes the rest. The
        // shares are rounded to the whole per cent the canvas prints and the total is
        // the sum of those printed figures, so a reader who adds them up gets the total.
        const shares: number[] = [];
        const flows: number[] = [1];
        let q = 1;
        for (let i = 0; i < FARMS; i++) {
            const c = salt / q;
            const used = Math.max(0, take * q * (1 - Math.min(1, c / CMAX)));
            shares.push(Math.round(used * 100));
            q -= used;
            flows.push(q);
        }
        const total = shares.reduce((a, b) => a + b, 0);
        const ceiling = Math.round((1 - salt / CMAX) * 100);
        const outSalt = Math.round(salt / q);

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

        if (roomy && avail >= 56) {
            // Built upwards from the labels under the bank. The first version gave
            // the fields every pixel above the river and squashed the river -- which is
            // the subject -- into a 44px band at the bottom, so the farms read as bars
            // on a chart rather than as fields beside a river.
            const labelY = artBase - 4;
            const maxHalf = Math.max(5, Math.min(avail * 0.20, 34));
            const riverY = labelY - 18 - maxHalf;
            const roomAbove = riverY - maxHalf - artTop;
            const stem = Math.max(4, Math.min(12, roomAbove * 0.22));
            const vapH = Math.max(0, Math.min(roomAbove * 0.30, 34));
            const fieldH = Math.max(6, Math.min(roomAbove - stem - vapH - 6, avail * 0.24, 44));
            const fieldBase = riverY - maxHalf - stem;
            const fieldTop = fieldBase - fieldH;
            const segW = fullW / (FARMS + 1);

            // the river, as a band that narrows a step at each farm
            for (let i = 0; i <= FARMS; i++) {
                const h = maxHalf * flows[Math.min(i, FARMS)];
                ctx.fillStyle = WATER_PALE;
                ctx.fillRect(left + i * segW, riverY - h, segW, h * 2);
                ctx.strokeStyle = WATER;
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(left + i * segW, riverY - h);
                ctx.lineTo(left + (i + 1) * segW, riverY - h);
                ctx.moveTo(left + i * segW, riverY + h);
                ctx.lineTo(left + (i + 1) * segW, riverY + h);
                ctx.stroke();
                if (i > 0) {
                    const prev = maxHalf * flows[i - 1];
                    ctx.beginPath();
                    ctx.moveTo(left + i * segW, riverY - prev);
                    ctx.lineTo(left + i * segW, riverY - h);
                    ctx.moveTo(left + i * segW, riverY + prev);
                    ctx.lineTo(left + i * segW, riverY + h);
                    ctx.stroke();
                }
            }

            // the width the river can never drop below: the salt has to leave in water
            const floorHalf = maxHalf * (salt / CMAX);
            ctx.strokeStyle = SALT;
            ctx.lineWidth = 1.2;
            ctx.setLineDash([5, 4]);
            [-1, 1].forEach(sgn => {
                ctx.beginPath();
                ctx.moveTo(left, riverY + sgn * floorHalf);
                ctx.lineTo(left + fullW, riverY + sgn * floorHalf);
                ctx.stroke();
            });
            ctx.setLineDash([]);

            // each farm above its stretch of bank, as wide as the share it consumes --
            // drawn against the FIRST farm, so the dial's effect on who gets what is
            // what the eye compares, while the river's taper carries the fixed total
            shares.forEach((sh, i) => {
                const w = Math.max(2, segW * 0.92 * (sh / Math.max(1, shares[0])));
                const cx = left + (i + 1.0) * segW;
                ctx.fillStyle = FIELD_PALE;
                ctx.fillRect(cx - w / 2, fieldTop, w, fieldH);
                ctx.strokeStyle = FIELD;
                ctx.lineWidth = 1.2;
                ctx.strokeRect(cx - w / 2, fieldTop, w, fieldH);
                ctx.beginPath();
                ctx.moveTo(cx, fieldBase);
                ctx.lineTo(cx, riverY - maxHalf * flows[i]);
                ctx.stroke();
                // what the farm consumed leaves upwards, as vapour carrying no salt --
                // the one step in the whole picture that takes water and not salt, and
                // the reason the river below is more concentrated than the river above
                if (vapH > 6 && sh > 0) {
                    ctx.strokeStyle = WATER;
                    ctx.lineWidth = 1.4;
                    ctx.beginPath();
                    ctx.moveTo(cx, fieldTop - 2);
                    ctx.lineTo(cx, fieldTop - 2 - vapH * (sh / Math.max(1, shares[0])));
                    ctx.stroke();
                    const ty = fieldTop - 2 - vapH * (sh / Math.max(1, shares[0]));
                    ctx.beginPath();
                    ctx.moveTo(cx - 4, ty + 6);
                    ctx.lineTo(cx, ty);
                    ctx.lineTo(cx + 4, ty + 6);
                    ctx.stroke();
                }
            });

            ctx.strokeStyle = BANK;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(left, riverY + maxHalf + 3);
            ctx.lineTo(left + fullW, riverY + maxHalf + 3);
            ctx.stroke();

            outlineText(ctx, 'in ' + salt + ' mg/L', left, labelY,
                'bold 11px monospace', WATER, 'left', fullW * 0.40);
            outlineText(ctx, 'out ' + outSalt + ' mg/L', left + fullW, labelY,
                'bold 11px monospace', SALT, 'right', fullW * 0.40);
            outlineText(ctx, 'water that must leave: ' + (100 - ceiling) + '%',
                left + fullW * 0.5, riverY - floorHalf - 4, 'bold 11px monospace',
                SALT, 'center', fullW * 0.92);
            if (fieldTop - artTop >= 16) {
                outlineText(ctx, vapH > 6 ? 'farms: water leaves as vapour' : 'farms',
                    left + fullW * 0.5, fieldTop - vapH - 8,
                    'bold 11px monospace', FIELD, 'center', fullW * 0.92);
            }

            if (fit >= 1) {
                outlineText(ctx, ceiling <= 0 ? 'already too salty to irrigate'
                    : total >= ceiling ? 'these four have taken it all'
                    : (ceiling - total) + '% is left for farms below',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    total >= ceiling ? SALT : FIELD, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, 'water taken: ' + shares.join(', ') + '%',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', FIELD, 'center', safeRight - 30);
        outlineText(ctx, total + '% of the river, ' + ceiling + '% allowed',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', INK, 'center', safeRight - 30);

        fitText(ctx, ceiling + '% of the river usable', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'nothing destroys salt', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, ceiling / 100)),
                caption: 'Water the Valley Can Use',
                low: 'none at all',
                high: 'nearly all the water',
                stops: [SALT, '#fcd34d', FIELD] as [string, string, string],
            },
            note: 'A valley of farms seen from above: the river runs left to right and '
                + 'narrows as each farm takes its share. The dashed lines are the width '
                + 'it can never drop below, because the salt has to leave dissolved in '
                + 'water.',
        };
    };

    return (
        <LabCanvas
            title="Farms Along One River"
            readout={({ raw }) => 'river at ' + saltOf(raw) + ' mg/L'}
            controlLabel="Salt in the River"
            controlKey="valleySalt"
            controlMin={200}
            controlMax={2500}
            controlInitial={500}
            controlStep={50}
            controlDisplay={raw => saltOf(raw) + ' mg/L'}
            control2={{
                label: 'How Much Each Farm Takes',
                key: 'valleyTake',
                min: 20,
                max: 70,
                initial: 50,
                step: 5,
                display: raw => takeOf(raw) + '% of the water',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Farms Feed a Growing World?"
            completeNote="The ceiling belongs to the valley!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
