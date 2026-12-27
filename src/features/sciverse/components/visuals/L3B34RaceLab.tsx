import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';
import { drawWheatEar, drawLadybird } from './objects';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// Three ears of wheat laid out left to right: the day of the spray, the day the aphids
// are back to the threshold, and the day the predators finally return. The sequence is
// drawn rather than animated, because a glance is a still frame -- and the aphids are
// drawn as countable dots on the ear so the growth is read rather than asserted. The
// shaded strip beneath is the time nothing is eating the aphids, which is the finding.
const START = 0.25;            // aphids per ear left by a 95% kill of 5 per ear
const THRESH = 4.2;            // L2B34's spray threshold
const BACK = 5;                // the population the spray was aimed at
const CROWD = 50;              // past this an ear crowds and winged forms leave
const DOTS_MAX = 24;
// the widest gap the two dials can open: the slowest predators (35 days) against
// the fastest aphids (back in 9). The gauge's top label is read off this, so the
// number printed and the number divided by cannot drift apart.
const MAX_WINDOW = 26;
const INK = '#0f172a';
const APHID = '#15803d';       // brightness 0.35 -- the aphids
const EAR = '#fcd34d';
const EAR_INK = '#92400e';     // brightness 0.29
const FREE = '#fecaca';
const FREE_INK = '#991b1b';    // brightness 0.27
const BUG = '#dc2626';
const MUTED = '#475569';

const dblOf = (dial: number): number =>
    Math.max(2, Math.min(6, Math.round(dial * 2) / 2));
const retOf = (dial: number): number => Math.max(10, Math.min(35, Math.round(dial)));

export const L3B34RaceLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const dbl = dblOf(raw);
        const ret = retOf(raw2);
        // Round to the days the canvas prints, then take the window and the population
        // from those, so the arithmetic on screen is the arithmetic that was done.
        const rec = Math.round(Math.log2(BACK / START) * dbl);
        const window = ret - rec;
        const raw3 = window > 0 ? BACK * Math.pow(2, window / dbl) : 0;
        const crowded = raw3 >= CROWD;
        const finalPop = window > 0 ? Math.min(CROWD, Math.round(raw3)) : 0;
        const dots = window > 0 ? Math.min(DOTS_MAX, Math.max(1, Math.round(finalPop / 2))) : 0;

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
            const stripH = 14;
            const dayY = artBase - 6;              // the day labels, on their own row
            const stripY = dayY - 13 - stripH;     // the unguarded strip
            const earBase = stripY - 6;
            const earH = Math.max(16, Math.min(earBase - artTop - 6, avail * 0.78));
            const earW = Math.max(10, Math.min(fullW * 0.17, 52));
            const slot = fullW / 3;

            // the time strip: shaded from the spray until the predators are back
            ctx.fillStyle = '#f1f5f9';
            ctx.fillRect(left, stripY, fullW, stripH);
            const freeW = window > 0 ? fullW * Math.max(0, Math.min(1, ret / 36)) : 0;
            if (freeW > 2) {
                ctx.fillStyle = FREE;
                ctx.fillRect(left, stripY, freeW, stripH);
            }
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1;
            ctx.strokeRect(left, stripY, fullW, stripH);

            // the three ears, each carrying its own count as dots
            const earDots = [0, BACK, dots];
            [0, 1, 2].forEach(i => {
                const cx = left + slot * (i + 0.5);
                drawWheatEar(ctx, cx, earBase, earW, earH, EAR, EAR_INK);
                const n = earDots[i];
                for (let k = 0; k < n; k++) {
                    const row = Math.floor(k / 2);
                    const side = k % 2 === 0 ? -1 : 1;
                    const y = earBase - earH * 0.18 - row * Math.max(5, earH * 0.055);
                    if (y < earBase - earH * 0.86) break;
                    ctx.fillStyle = APHID;
                    ctx.beginPath();
                    ctx.arc(cx + side * earW * 0.22, y, Math.max(1.6, earW * 0.075), 0, Math.PI * 2);
                    ctx.fill();
                }
                if (i === 2) {
                    // by this ear the predators are back, whatever the aphids did
                    drawLadybird(ctx, cx + earW * 0.62, earBase - earH * 0.72,
                        Math.max(3, earW * 0.17), BUG, INK);
                }
            });

            const days = [0, rec, ret];
            days.forEach((d, i) => {
                outlineText(ctx, 'day ' + d, left + slot * (i + 0.5), dayY,
                    'bold 11px monospace', i === 2 ? FREE_INK : MUTED, 'center', slot - 8);
            });
            // the long form where the strip is wide enough for it, the short one
            // otherwise -- but the aphids are named either way, never 'them'
            if (window > 0 && freeW > 160) {
                outlineText(ctx, 'nothing eats the aphids', left + freeW / 2,
                    stripY + 11, 'bold 11px monospace', FREE_INK, 'center', freeW - 8);
            } else if (window > 0 && freeW > 105) {
                outlineText(ctx, 'no aphids eaten', left + freeW / 2, stripY + 11,
                    'bold 11px monospace', FREE_INK, 'center', freeW - 8);
            }

            if (fit >= 1) {
                // 37 characters would not reach 11px on a 320px phone
                outlineText(ctx, window <= 0 ? 'the predators get back first'
                    : crowded ? 'crowded: winged aphids leave'
                    : finalPop + ' aphids an ear, threshold ' + THRESH,
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    window <= 0 ? APHID : FREE_INK, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, 'back to 5 aphids in ' + rec + ' days',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, window > 0 ? 'then ' + window + ' days unguarded'
            : 'predators back after ' + ret + ' days',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            window > 0 ? FREE_INK : APHID, 'center', safeRight - 30);

        fitText(ctx, window > 0 ? finalPop + ' aphids an ear' : 'aphids held under 5 an ear',
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'aphid threshold ' + THRESH + ' an ear', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, window > 0 ? window / MAX_WINDOW : 0)),
                caption: 'Days Nothing Eats the Aphids',
                // a count, so both ends are the same quantity at its two values --
                // 'aphids always eaten' against '26 days free' was a state against
                // a number, which is two different kinds of thing on one bar
                low: '0 days free',
                high: MAX_WINDOW + ' days free',
                stops: [APHID, '#fcd34d', BUG] as [string, string, string],
            },
            note: 'Three ears of wheat after a spray: the day it was sprayed, the day the '
                + 'aphids are back to where they started, and the day the ladybirds fly '
                + 'in again. The shaded strip is the time with nothing eating the aphids.',
        };
    };

    return (
        <LabCanvas
            title="Aphids Racing Their Predators"
            readout={({ raw }) => 'doubling every ' + dblOf(raw).toFixed(1) + ' days'}
            controlLabel="How Fast the Aphids Double"
            controlKey="raceDbl"
            controlMin={2}
            controlMax={6}
            controlInitial={3}
            controlStep={0.5}
            controlDisplay={raw => dblOf(raw).toFixed(1) + ' days'}
            control2={{
                label: 'How Long the Predators Take',
                key: 'raceRet',
                min: 10,
                max: 35,
                initial: 21,
                step: 1,
                display: raw => retOf(raw) + ' days',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Farms Feed a Growing World?"
            completeNote="A flat count is two fast rates cancelling!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
