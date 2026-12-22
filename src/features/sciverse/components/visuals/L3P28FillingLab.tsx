import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawHeart, heartPath } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// Three blocks, and the arithmetic is in the geometry of the first one.
//
// The top bar is ONE SECOND of the heart's life drawn to scale, with the beats laid end
// to end inside it: one at 60, three at 180, five at 300. Each beat is a solid squeeze
// of a FIXED 0.20 s and a pale filling of whatever is left, so raising the rate visibly
// packs in more beats while draining the pale part out of every one of them. At 300 the
// bar is five solid blocks with no pale anywhere, which is the lesson's zero.
//
// Below it is the heart itself, with blood standing in it at whatever level the filling
// time managed, and below that the output against the best this heart could do -- so a
// reader who only looks sees the rate rise, the beats multiply, the filling vanish and
// the output fall.
//
// The middle row was a bar, and a reader asked the question the whole lab had assumed
// away: filling with WHAT? A bar labelled 'blood in' answers that only for somebody who
// has already read the lesson. Drawing the organ and standing the blood inside it
// answers it before any word is read, and the bar beside it keeps the exact number.
const SQUEEZE = '#4338ca';
const FILLING = '#c7d2fe';
const ENOUGH = '#bbf7d0';    // the refill is at least the 0.15 s a full beat needs
const BLOOD = '#be123c';
const GOOD = '#15803d';
const INK = '#0f172a';
const MUTED = '#475569';
const FULL_FILL = 0.15;      // s of filling a complete 110 mL needs
const SV_MAX = 110;          // mL

const rateOf = (dial: number): number => Math.max(60, Math.min(300, Math.round(dial / 5) * 5));
const squeezeOf = (dial: number): number =>
    Math.max(0.15, Math.min(0.30, Math.round(dial * 100) / 100));

export const L3P28FillingLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const rate = rateOf(raw);
        const squeeze = squeezeOf(raw2);
        const cycle = 60 / rate;
        const fill = Math.max(0, cycle - squeeze);
        const frac = Math.min(1, fill / FULL_FILL);
        const sv = SV_MAX * frac;
        const out = rate * sv / 1000;
        const bestRate = 60 / (squeeze + FULL_FILL);
        const bestOut = bestRate * SV_MAX / 1000;
        const deadRate = 60 / squeeze;
        // exhaustive: every rate lands in exactly one of the three
        const dead = fill <= 0;
        const topped = !dead && frac >= 1;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const usable = Math.max(6, artBottom - artTop);
        const left = 24;
        const fullW = Math.max(90, safeRight - 48);
        // three blocks out of the height that exists; no floor, so the layout can never
        // claim more room than it was given
        const unit = usable / 3;
        const showLbl = unit >= 26;
        const barTop = showLbl ? 12 : 1;
        const barH = Math.max(2, Math.min(18, unit - barTop - 4));
        const blockY = (i: number) => artTop + i * unit;

        const tag = (s: string, x: number, y: number, align: 'left' | 'right' | 'center', c: string) =>
            outlineText(ctx, s, x, y, 'bold 10px monospace', c, align, fullW - 6);

        // ---- block 0: one second, with the beats laid end to end inside it
        const y0 = blockY(0);
        const beatW = fullW * cycle;              // one second spans the whole width
        const sqW = fullW * squeeze;
        ctx.save();
        ctx.beginPath();
        ctx.rect(left, y0 + barTop, fullW, barH);
        ctx.clip();
        for (let k = 0; k * beatW < fullW + beatW; k++) {
            const bx = left + k * beatW;
            ctx.fillStyle = topped ? ENOUGH : FILLING;
            ctx.fillRect(bx, y0 + barTop, beatW, barH);
            ctx.fillStyle = SQUEEZE;
            ctx.fillRect(bx, y0 + barTop, Math.min(sqW, beatW), barH);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(bx, y0 + barTop);
            ctx.lineTo(bx, y0 + barTop + barH);
            ctx.stroke();
        }
        ctx.restore();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.4;
        ctx.strokeRect(left, y0 + barTop, fullW, barH);
        if (showLbl) {
            tag('squeeze ' + squeeze.toFixed(2) + ' s', left, y0 + 10, 'left', SQUEEZE);
            tag('refill ' + fill.toFixed(2) + ' s', left + fullW, y0 + 10, 'right', MUTED);
        }

        // ---- block 1: the heart, with the blood standing in it at the level this
        // filling time managed, and the same number as a bar beside it
        const y1 = blockY(1);
        // tied to showLbl, not just to a height: without the 12px label strip the
        // vessels on top of the heart reach up into the bar above it
        const hH = Math.min(unit - barTop - 2, 64);
        const heart = showLbl && hH >= 14;
        const hW = hH * 0.95;
        const hX = left + hW / 2;
        const hY = y1 + barTop + hH / 2;
        if (heart) {
            drawHeart(ctx, hX, hY, hW, hH, '#ffffff', BLOOD);
            ctx.save();
            heartPath(ctx, hX, hY, hW, hH);
            ctx.clip();
            ctx.fillStyle = BLOOD;
            ctx.fillRect(hX - hW, hY + hH / 2 - hH * frac, hW * 2, hH * frac);
            ctx.restore();
            drawHeart(ctx, hX, hY, hW, hH, 'rgba(0,0,0,0)', BLOOD);
        }
        const barL = heart ? left + hW + 10 : left;
        const barW = left + fullW - barL;
        ctx.strokeStyle = 'rgba(15,23,42,0.35)';
        ctx.lineWidth = 1;
        ctx.strokeRect(barL, y1 + barTop, barW, barH);
        ctx.fillStyle = BLOOD;
        ctx.fillRect(barL, y1 + barTop, Math.max(0, barW * frac), barH);
        if (showLbl) {
            tag('blood in: ' + Math.round(sv) + ' of ' + SV_MAX + ' mL',
                barL + barW / 2, y1 + 10, 'center', BLOOD);
        }

        // ---- block 2: the output against the best this heart could do
        const y2 = blockY(2);
        ctx.strokeStyle = 'rgba(15,23,42,0.35)';
        ctx.lineWidth = 1;
        ctx.strokeRect(left, y2 + barTop, fullW, barH);
        ctx.fillStyle = topped ? GOOD : MUTED;
        ctx.fillRect(left, y2 + barTop, Math.max(0, fullW * Math.min(1, out / bestOut)), barH);
        // the best, marked, so the fall past it is visible rather than asserted
        ctx.strokeStyle = GOOD;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(left + fullW, y2 + barTop);
        ctx.lineTo(left + fullW, y2 + barTop + barH);
        ctx.stroke();
        if (showLbl) {
            tag('blood out: ' + out.toFixed(1) + ' of ' + bestOut.toFixed(1) + ' L/min',
                left + fullW / 2, y2 + 10, 'center', topped ? GOOD : MUTED);
        }

        outlineText(ctx, 'most out: ' + Math.round(bestRate) + ' beats a minute',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', GOOD, 'center', safeRight - 30);
        outlineText(ctx, 'none out: ' + Math.round(deadRate) + ' beats a minute',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', MUTED, 'center', safeRight - 30);

        fitText(ctx, 'blood out: ' + out.toFixed(1) + ' L/min', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, dead ? 'No time to refill at all'
            : topped ? 'Every beat fills right up' : 'Beating too fast to refill',
            safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, out / bestOut)),
                caption: 'Blood Out, Against the Best',
                low: 'no blood out',
                high: 'all 110 mL a beat',
                stops: [MUTED, '#a5b4fc', GOOD] as [string, string, string],
            },
            // the opening sentence says what the picture IS, before any dialled value,
            // so a reader who never looks at the lesson still knows what is filling
            note: 'One second of a beating heart: each beat is a fixed squeeze, then whatever time is left'
                + ' to fill with blood. ' + (dead
                    ? 'At ' + rate + ' the squeeze fills the whole second, so no blood goes in and none comes out.'
                    : topped
                        ? 'There is ' + fill.toFixed(2) + ' s to fill, over the ' + FULL_FILL
                          + ' s a full 110 mL needs, so faster is pure gain to ' + Math.round(bestRate) + '.'
                        : 'Only ' + fill.toFixed(2) + ' s is left of the ' + FULL_FILL
                          + ' s a full beat needs, so each carries ' + Math.round(sv) + ' mL and the output falls.'),
        };
    };

    return (
        <LabCanvas
            title="A Heart Filling Between Beats"
            readout={({ raw }) => 'a heart at ' + rateOf(raw) + ' beats a minute'}
            controlLabel="Heart Rate"
            controlKey="beatRate"
            controlMin={60}
            controlMax={300}
            controlInitial={100}
            controlDisplay={raw => rateOf(raw) + ' a minute'}
            control2={{
                label: 'Squeeze Time',
                key: 'squeezeTime',
                min: 0.15,
                max: 0.3,
                initial: 0.2,
                step: 0.01,
                display: raw => squeezeOf(raw).toFixed(2) + ' s',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Body Systems Work Together?"
            completeNote="The rate sets the volume!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
