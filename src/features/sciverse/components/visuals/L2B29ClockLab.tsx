import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// One case's spreading, drawn as a block split by the day symptoms begin. The pale part
// happens before anybody knows; the dark part is what isolation removes, so it is drawn
// struck through. Underneath, what survives is laid against a marked line at 1.
//
// A reader asked what R nought actually is, having met it only as a dial. So the top band
// now DRAWS it: one ill figure on the left, an arrow, and the people that one case
// infects -- whole figures for the whole part and a small one for the fraction, because
// a fraction is exactly what an average of people means. Nothing has to be read to see
// that 3.0 is three people, or that 1.0 is one.
//
// The comparison is the whole lesson, so it is built into the geometry: the surviving
// bar and the threshold line are drawn on one scale from one total, so 'above 1' is
// something the eye settles before any text is read. The colour follows the arithmetic
// rather than a judgement -- it turns at 1.00, where the sign of the outcome turns.
const BEFORE = '#fda4af';      // spreading nobody can see
const AFTER = '#94a3b8';       // spreading isolation reaches
const SAFE = '#047857';
const ALARM = '#b91c1c';
const INK = '#1f2937';
const LINE = '#1f2937';
const HOLD = '#b45309';
const CASE = '#9f1239';     // the one ill person R nought counts from
const CAUGHT = '#fb7185';   // the people that one case infects

const shareOf = (dial: number): number => Math.max(0, Math.min(60, Math.round(dial / 5) * 5));
const r0Of = (dial: number): number => Math.max(10, Math.min(60, Math.round(dial / 5) * 5)) / 10;

export const L2B29ClockLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const pct = shareOf(raw);
        const r0 = r0Of(raw2);
        const rIso = r0 * pct / 100;
        const threshold = 100 / r0;              // the share at which rIso reaches 1
        // Four dial pairs land exactly on 1.00 -- R0 2.0 with 50%, 2.5 with 40%, 4.0 with
        // 25%, 5.0 with 20% -- and 1 is the one value the whole lesson is about. At
        // exactly 1 an outbreak neither grows nor dies, so it gets its own state rather
        // than falling into whichever branch the comparison happens to pick.
        const held = Math.abs(rIso - 1) < 0.005;
        const grows = !held && rIso > 1;
        const verdict = held ? HOLD : grows ? ALARM : SAFE;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = Math.max(8, artBottom - artTop);
        const fit = Math.max(0, Math.min(2, Math.floor((band - 24) / LBL)));
        const artH = Math.max(12, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        // The R nought band is the explanation, so it is the LAST thing dropped: only a
        // stage too short to hold a figure loses it, and the dial's own label still
        // defines R nought there.
        const r0H = artH >= 108 ? Math.max(14, artH * 0.2) : 0;
        if (r0H > 0) {
            const cy = artTop + 2 + r0H / 2;
            const fr = Math.max(3, Math.min(r0H * 0.3, 9));
            const sickX = left + fr + 2;
            // the one ill case
            ctx.fillStyle = CASE;
            ctx.beginPath();
            ctx.arc(sickX, cy, fr, 0, Math.PI * 2);
            ctx.fill();
            // an arrow across to the people it infects
            const fanL = sickX + fr + Math.max(10, fullW * 0.06);
            ctx.strokeStyle = CASE;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(sickX + fr + 3, cy);
            ctx.lineTo(fanL - 4, cy);
            ctx.lineTo(fanL - 9, cy - 3.5);
            ctx.moveTo(fanL - 4, cy);
            ctx.lineTo(fanL - 9, cy + 3.5);
            ctx.stroke();
            // one figure per whole case, and a small one for the fraction
            const whole = Math.floor(r0 + 1e-9);
            const frac = r0 - whole;
            const slot = Math.max(fr * 2.3, Math.min((left + fullW - fanL - 4) / 6, fr * 3.4));
            for (let k = 0; k < whole; k++) {
                ctx.fillStyle = CAUGHT;
                ctx.beginPath();
                ctx.arc(fanL + fr + k * slot, cy, fr, 0, Math.PI * 2);
                ctx.fill();
            }
            if (frac > 0.01) {
                ctx.fillStyle = CAUGHT;
                ctx.globalAlpha = 0.55;
                ctx.beginPath();
                ctx.arc(fanL + fr + whole * slot, cy, Math.max(2, fr * frac), 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
            outlineText(ctx, 'one case infects ' + r0.toFixed(1), left + 2, cy + r0H / 2 + 1,
                'bold 11px monospace', INK, 'left', fullW - 6);
        }

        // ---- the middle: one case's spreading, split by the day symptoms begin
        const topH = Math.max(6, (artH - r0H) * 0.46);
        const topY = artTop + 2 + r0H;
        const splitX = left + fullW * pct / 100;
        ctx.fillStyle = BEFORE;
        ctx.fillRect(left, topY, Math.max(0, splitX - left), topH);
        ctx.fillStyle = AFTER;
        ctx.fillRect(splitX, topY, Math.max(0, left + fullW - splitX), topH);
        // isolation removes the dark part, so it is struck through
        ctx.strokeStyle = SAFE;
        ctx.lineWidth = 1.4;
        const strikes = 7;
        for (let k = 0; k <= strikes; k++) {
            const x = splitX + (left + fullW - splitX) * k / strikes;
            ctx.beginPath();
            ctx.moveTo(x, topY);
            ctx.lineTo(Math.max(splitX, x - topH * 0.5), topY + topH);
            ctx.stroke();
        }
        // the day symptoms begin
        ctx.strokeStyle = LINE;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(splitX, topY - 2);
        ctx.lineTo(splitX, topY + topH + 2);
        ctx.stroke();

        // ---- the bottom half: what survives, against a marked line at 1 case
        const barTop = topY + topH + Math.max(8, artH * 0.16);
        // floored at 2, not 5: a 5px floor overran a 168px stage by a hair
        const barH = Math.max(2, Math.min(artH * 0.26, artBase - barTop - 4));
        const SCALE = 3.6;                       // cases across the full width
        const oneX = left + fullW / SCALE;
        ctx.fillStyle = verdict;
        ctx.fillRect(left, barTop, Math.max(1, fullW * Math.min(rIso, SCALE) / SCALE), barH);
        ctx.strokeStyle = LINE;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(oneX, barTop - 4);
        ctx.lineTo(oneX, barTop + barH + 4);
        ctx.stroke();
        // a travelling dot on the surviving bar, so it reads as spreading
        if (rIso > 0.02) {
            ctx.fillStyle = '#ffffff';
            const runW = fullW * Math.min(rIso, SCALE) / SCALE;
            ctx.beginPath();
            ctx.arc(left + ((t * 24) % Math.max(4, runW)), barTop + barH / 2,
                Math.max(1, barH * 0.2), 0, Math.PI * 2);
            ctx.fill();
        }

        // ---- labels inside the things they name
        if (splitX - left > 58) {
            outlineText(ctx, 'before symptoms', left + 4, topY + topH / 2 + 3,
                'bold 11px monospace', '#7f1d1d', 'left', Math.max(20, splitX - left - 8));
        }
        if (left + fullW - splitX > 70) {
            outlineText(ctx, 'after: isolated', left + fullW - 4, topY + topH / 2 + 3,
                'bold 11px monospace', INK, 'right', Math.max(20, left + fullW - splitX - 8));
        }
        outlineText(ctx, '1 case', oneX + 3, barTop - 6, 'bold 11px monospace', INK,
            'left', Math.max(24, left + fullW - oneX - 6));

        const rowY = (i: number) => artBase + 12 + i * LBL;
        if (fit >= 1) {
            outlineText(ctx, held ? 'exactly 1 case: it holds steady'
                : grows ? 'above 1 case: it keeps growing' : 'under 1 case: it dies out',
                safeRight / 2, rowY(0), 'bold 11px monospace', verdict, 'center', safeRight - 24);
        }
        if (fit >= 2) {
            outlineText(ctx, 'above 1 grows, below 1 dies out',
                safeRight / 2, rowY(1), 'bold 11px monospace', INK, 'center', safeRight - 24);
        }

        outlineText(ctx, r0.toFixed(1) + ' x ' + pct + '% = ' + rIso.toFixed(2) + ' cases',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', verdict, 'center', safeRight - 30);
        outlineText(ctx, 'threshold 1/R0 = ' + threshold.toFixed(0) + '%',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', INK, 'center', safeRight - 30);

        fitText(ctx, rIso.toFixed(2) + ' new cases each', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'One case, after isolating', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, rIso / 2)),
                caption: 'Cases Left After Isolating',
                low: 'dies out',
                high: 'keeps growing',
                stops: [SAFE, '#fcd34d', ALARM] as [string, string, string],
            },
            note: 'One case and all the spreading it does, split by the day symptoms begin: '
                + 'isolating removes the struck part and nothing else. ' + r0.toFixed(1)
                + ' x ' + pct + '% leaves ' + rIso.toFixed(2) + ', and the line marks 1 case.',
        };
    };

    return (
        <LabCanvas
            title="Spreading Before Symptoms"
            readout={({ raw }) => shareOf(raw) + '% spread before symptoms'}
            controlLabel="Spread Before Symptoms"
            controlKey="b29Share"
            controlMin={0}
            controlMax={60}
            controlInitial={44}
            controlDisplay={raw => shareOf(raw) + '%'}
            control2={{
                label: 'R Nought: Cases From One Case',
                key: 'b29R0',
                min: 10,
                max: 60,
                initial: 30,
                display: raw => r0Of(raw).toFixed(1) + ' new cases',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do Diseases Spread and Stop?"
            completeNote="The tissue sets the clock!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
