import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// Two hands with a hundred germ patches on them, and the lather spreading across the
// skin. The germs left at the end are drawn as the patches the lather never reached.
//
// The arithmetic is in the geometry rather than in a caption: the DROPS dial changes
// the soap drawn in the corner and nothing else, because one drop is already 160
// million times more soap than the job needs. A learner who only moves that dial sees
// the count refuse to budge, which is the lesson. The coverage dial moves everything.
//
// The uncovered patches are placed where a real quick wash misses -- thumbs,
// fingertips and the webs between the fingers -- so the drawing arrives at the
// published advice rather than restating it.
const SKIN = '#fcd9bd';
const LATHER = '#a7f3d0';
const GERM = '#047857';
const LEFT_GERM = '#b91c1c';
const INK = '#1f2937';
const START = 1000000;         // germs on two hands after an ordinary morning

const dropsOf = (dial: number): number => Math.max(1, Math.min(10, Math.round(dial)));
const coverOf = (dial: number): number => Math.max(40, Math.min(100, Math.round(dial / 5) * 5));

export const L2C29SoapLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const drops = dropsOf(raw2);
        const cover = coverOf(raw);
        const missed = 100 - cover;
        const germsLeft = Math.round(START * missed / 100);

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = Math.max(8, artBottom - artTop);
        const fit = Math.max(0, Math.min(2, Math.floor((band - 24) / LBL)));
        const artH = Math.max(12, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        // ---- a hand: palm and four fingers and a thumb, drawn twice
        const handW = Math.max(14, Math.min(fullW * 0.34, 150));
        const handH = Math.max(16, Math.min(artH * 0.82, handW * 1.25));
        const palmH = handH * 0.46;
        const topY = artTop + 2 + (artH - handH) / 2;

        // the 100 patches, ordered so the LAST ones are the places a wash misses
        // (fingertips, thumbs, webs) -- so 'missed' lights up exactly those
        const patches: Array<[number, number, number]> = [];
        for (let hand = 0; hand < 2; hand++) {
            const hx = left + fullW * (hand === 0 ? 0.22 : 0.72) - handW / 2;
            // Exactly 50 patches a hand, so the two hands carry 100 and the dial's
            // percentage IS the count. Palm first (25), then the finger segments and
            // thumb (17), then the webs (3), then the tips (5) -- so the share missed
            // lights up the thumbs, tips and webs, in that order.
            for (let row = 0; row < 5; row++) {
                for (let col = 0; col < 5; col++) {
                    patches.push([hx + handW * (0.16 + col * 0.17),
                        topY + handH - palmH + palmH * (0.16 + row * 0.17), 0]);
                }
            }
            for (let f = 0; f < 4; f++) {
                const fx = hx + handW * (0.22 + f * 0.19);
                for (let seg = 0; seg < 4; seg++) {
                    patches.push([fx, topY + handH - palmH - handH * (0.08 + seg * 0.09), 1]);
                }
                patches.push([fx, topY + handH * 0.09, 3]);
            }
            for (let w = 0; w < 3; w++) {
                patches.push([hx + handW * (0.31 + w * 0.19), topY + handH - palmH - 1, 2]);
            }
            const tx = hx + handW * (hand === 0 ? -0.02 : 1.02);
            patches.push([tx, topY + handH - palmH * 0.9, 1]);
            patches.push([tx, topY + handH - palmH * 1.4, 3]);
        }
        const order = patches
            .map((pt, i) => ({ pt, key: pt[2] * 100 + i }))
            .sort((a, b) => a.key - b.key)
            .map(o => o.pt);

        // ---- the hand shapes
        for (let hand = 0; hand < 2; hand++) {
            const hx = left + fullW * (hand === 0 ? 0.22 : 0.72) - handW / 2;
            ctx.fillStyle = SKIN;
            ctx.beginPath();
            ctx.roundRect(hx, topY + handH - palmH, handW, palmH, Math.max(2, handW * 0.14));
            ctx.fill();
            for (let f = 0; f < 4; f++) {
                const fx = hx + handW * (0.15 + f * 0.19);
                ctx.beginPath();
                ctx.roundRect(fx, topY + handH * 0.04, handW * 0.14,
                    handH - palmH - handH * 0.02, Math.max(1.5, handW * 0.06));
                ctx.fill();
            }
            const tw = handW * 0.15;
            const tx = hx + (hand === 0 ? -tw * 0.7 : handW - tw * 0.3);
            ctx.beginPath();
            ctx.roundRect(tx, topY + handH - palmH * 1.5, tw, palmH * 0.8,
                Math.max(1.5, handW * 0.06));
            ctx.fill();
        }

        // ---- the lather, covering the first `cover` patches' worth of skin
        const washed = Math.round(cover);
        const pr = Math.max(1.1, Math.min(handW * 0.05, 5));
        for (let k = 0; k < 100; k++) {
            const [px, py] = order[k];
            const done = k < washed;
            if (done) {
                ctx.fillStyle = LATHER;
                ctx.beginPath();
                ctx.arc(px, py, pr * 1.5, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = done ? GERM : LEFT_GERM;
            ctx.beginPath();
            ctx.arc(px, py, done ? pr * 0.5 : pr, 0, Math.PI * 2);
            ctx.fill();
        }

        // ---- the soap in the corner: the one thing the drops dial changes
        const sr = Math.max(1.4, Math.min(artH * 0.035, 5));
        for (let d = 0; d < drops; d++) {
            ctx.fillStyle = LATHER;
            ctx.beginPath();
            ctx.arc(left + 6 + sr + (d % 5) * sr * 2.4,
                artTop + 6 + sr + Math.floor(d / 5) * sr * 2.4
                    + Math.sin(t * 1.2 + d) * 0.8, sr, 0, Math.PI * 2);
            ctx.fill();
        }

        const rowY = (i: number) => artBase + 12 + i * LBL;
        if (fit >= 1) {
            outlineText(ctx, missed > 0 ? missed + ' of 100 patches missed'
                : 'every patch reached', safeRight / 2, rowY(0),
                'bold 11px monospace', missed > 0 ? LEFT_GERM : GERM, 'center', safeRight - 24);
        }
        if (fit >= 2) {
            outlineText(ctx, 'thumbs, fingertips and webs last',
                safeRight / 2, rowY(1), 'bold 11px monospace', INK, 'center', safeRight - 24);
        }

        outlineText(ctx, missed + '% missed of 1,000,000',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, '= ' + germsLeft.toLocaleString() + ' germs left',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            missed > 0 ? LEFT_GERM : GERM, 'center', safeRight - 30);

        fitText(ctx, germsLeft.toLocaleString() + ' germs left', safeRight / 2, 94,
            safeRight - 24, 16);
        fitText(ctx, 'A million germs to start', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, cover / 100)),
                caption: 'Share of the Hand Covered',
                low: 'most skin missed',
                high: 'all reached',
                stops: [LEFT_GERM, '#fcd34d', GERM] as [string, string, string],
            },
            note: 'Two hands cut into a hundred patches of skin, and the lather that spreads over them:'
                + ' a red patch is one it never reached. ' + drops + ' drops hold 160 million'
                + ' times the soap the job needs, so only the covering moves the count.',
        };
    };

    return (
        <LabCanvas
            title="Why More Soap Does Not Help"
            readout={({ raw }) => coverOf(raw) + '% of the hand covered'}
            controlLabel="Share of the Hand Covered"
            controlKey="c29Cover"
            controlMin={40}
            controlMax={100}
            controlInitial={85}
            controlDisplay={raw => coverOf(raw) + '%'}
            control2={{
                label: 'Drops of Soap',
                key: 'c29Drops',
                min: 1,
                max: 10,
                initial: 1,
                display: raw => dropsOf(raw) + ' drops',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 2 Chemistry Complete!"
            completeSubtitle="How Do Diseases Spread and Stop?"
            completeNote="Reach, not strength!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
