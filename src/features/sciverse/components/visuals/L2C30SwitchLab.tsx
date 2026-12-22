import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawStomach, drawIntestine, drawTablet } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A tablet travelling the real gut -- the stomach pouch, then the small intestine folded
// back on itself, then the lower gut -- with the pH each stretch holds written under it,
// and the coating opening at the first stretch whose pH reaches its release pH.
//
// The picture decides the answer rather than restating it. Each stretch is coloured by
// how acidic it is, the tablet is drawn where it opens, and the core is drawn spilling
// out of it. Set a release pH nothing reaches and the tablet travels the whole tract
// sealed, which is the silent failure the lesson is about.
const PILL = '#065f46';
const OPEN = '#f59e0b';
const ACID = '#fb7185';     // the acidic stretch, as a fill
// Words need a DARK shade of the same hue. outlineText haloes anything brighter
// than 0.6 in near-black, and ACID sits at 0.614 -- bright enough to be haloed and
// too dark to show through it, so the glyphs came out hollow. A reader sent a
// screenshot of exactly that. Same colour family, readable weight.
const ACID_INK = '#9f1239';
const NEUTRAL = '#34d399';
const INK = '#1f2937';
const DUO = 6.0;               // pH at the start of the small intestine
const ILEUM = 7.4;             // pH further down it

const releaseOf = (dial: number): number => Math.max(40, Math.min(75, Math.round(dial / 5) * 5)) / 10;
const stomachOf = (dial: number): number => Math.max(15, Math.min(60, Math.round(dial / 5) * 5)) / 10;

export const L2C30SwitchLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const release = releaseOf(raw);
        const stomach = stomachOf(raw2);
        const stretches: Array<[string, number]> = [
            ['stomach', stomach], ['intestine', DUO], ['lower gut', ILEUM],
        ];
        // the first stretch whose pH reaches the release pH is where it opens
        let where = -1;
        for (let k = 0; k < 3; k++) {
            if (stretches[k][1] >= release) { where = k; break; }
        }
        const never = where < 0;
        const inStomach = where === 0;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = Math.max(8, artBottom - artTop);
        const fit = Math.max(0, Math.min(2, Math.floor((band - 24) / LBL)));
        const artH = Math.max(12, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        const hueOf = (ph: number) => (7.4 - ph) / 5.9 > 0.5 ? ACID : NEUTRAL;
        const segW = fullW / 3;
        const organs = artH >= 40;
        const midY = artTop + 2 + artH * 0.40;
        const organH = Math.min(artH * 0.62, segW * 0.78, 76);
        // where the tablet is drawn in each stretch, filled in as each one is drawn
        const spot: Array<[number, number]> = [[0, 0], [0, 0], [0, 0]];

        if (organs) {
            // ---- the stomach, filled by how acid it is
            const sx = left + segW * 0.46;
            drawStomach(ctx, sx, midY, organH * 0.84, organH * 0.84, hueOf(stomach), ACID_INK);
            spot[0] = [sx, midY];

            // ---- the small intestine, and then the lower gut, each folded back on itself.
            // Three rows rather than two, so the tube enters on the left and leaves on the
            // right: with an even number it leaves on the same side it came in, and the
            // three stretches read as three separate objects instead of one gut.
            const coilH = Math.min(organH * 0.72, artH * 0.5);
            const coilW = segW * 0.74;
            const bore = Math.max(3, coilH * 0.12);
            let from: [number, number] = [sx + organH * 0.49, midY + organH * 0.02];
            const coil = (k: number): [number, number] => {
                const x = left + segW * k + segW * 0.12;
                const top = midY - coilH / 2;
                const enter: [number, number] = [x, top + coilH / 6];
                // the tube arriving from the stretch before it, so the gut is continuous
                ctx.strokeStyle = hueOf(stretches[k][1]);
                ctx.lineWidth = bore;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(from[0], from[1]);
                ctx.lineTo(enter[0], enter[1]);
                ctx.stroke();
                const [ex, ey] = drawIntestine(ctx, x, top, coilW, coilH,
                    hueOf(stretches[k][1]), bore, 3);
                from = [ex, ey];
                return [x + coilW * 0.5, midY];
            };
            spot[1] = coil(1);
            spot[2] = coil(2);
        } else {
            for (let k = 0; k < 3; k++) {
                const tubeH = Math.max(6, artH * 0.4);
                ctx.fillStyle = hueOf(stretches[k][1]);
                ctx.globalAlpha = 0.6;
                ctx.fillRect(left + k * segW, midY - tubeH / 2, segW, tubeH);
                ctx.globalAlpha = 1;
                spot[k] = [left + k * segW + segW / 2, midY];
            }
        }

        // ---- the names and the pH each stretch holds
        // 'intestine pH 6.0' is 16 characters and needs 106px at 11px, which a third of a
        // 240px panel does not have. The pH is the half that cannot be dropped, since the
        // names are in the note and the number is what the dials are set against.
        const labY = midY + (organs ? organH * 0.58 : artH * 0.26) + 13;
        if (labY <= artBase - 1) {
            for (let k = 0; k < 3; k++) {
                outlineText(ctx, (segW > 106 ? stretches[k][0] + ' ' : '')
                    + 'pH ' + stretches[k][1].toFixed(1),
                    left + k * segW + segW / 2, labY,
                    'bold 11px monospace', INK, 'center', segW - 6);
            }
        }

        // ---- the tablet, drawn where it opens, or at the end of the gut still sealed
        const [px, py] = never ? spot[2] : spot[where];
        const pr = Math.max(5, Math.min(organH * 0.26, 13));
        drawTablet(ctx, px, py, pr * 2, pr * 1.3, never ? PILL : OPEN, never ? '#ffffff' : INK);
        if (!never) {
            // the core spilling out, so 'opens' is something you can see
            ctx.strokeStyle = OPEN;
            ctx.lineWidth = 1.8;
            for (let k = 0; k < 6; k++) {
                const a = k / 6 * Math.PI * 2 + t * 0.6;
                const r1 = pr * 1.4;
                const r2 = pr * (1.8 + 0.3 * Math.sin(t * 2 + k));
                ctx.beginPath();
                ctx.moveTo(px + Math.cos(a) * r1, py + Math.sin(a) * r1);
                ctx.lineTo(px + Math.cos(a) * r2, py + Math.sin(a) * r2);
                ctx.stroke();
            }
        }

        const rowY = (i: number) => artBase + 12 + i * LBL;
        if (fit >= 1) {
            outlineText(ctx, never ? 'it never opens at all'
                : inStomach ? 'it opens in the stomach'
                    : 'it opens past the stomach',
                safeRight / 2, rowY(0), 'bold 11px monospace',
                never || inStomach ? ACID_INK : PILL, 'center', safeRight - 24);
        }

        outlineText(ctx, 'stomach pH ' + stomach.toFixed(1) + ', needs ' + release.toFixed(1),
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, never ? 'no pH in the gut is high enough'
            : inStomach ? 'the stomach is high enough'
                : 'the stomach is too acid',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            never || inStomach ? ACID_INK : PILL, 'center', safeRight - 30);

        fitText(ctx, never ? 'Never opens' : inStomach ? 'Opens in the stomach'
            : 'Opens in the intestine', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'A switch, not a clock', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, (release - stomach) / 4)),
                caption: 'Margin Over the Stomach',
                low: 'opens too early',
                high: 'a wide margin',
                stops: [ACID, '#fcd34d', PILL] as [string, string, string],
            },
            note: 'A tablet going along the gut -- the stomach, and then the small intestine --'
                + ' with the pH of each stretch written under it: the coating opens at the first'
                + ' place the pH reaches ' + release.toFixed(1) + '.',
        };
    };

    return (
        <LabCanvas
            title="A Coating That Knows Where It Is"
            readout={({ raw }) => 'opens at pH ' + releaseOf(raw).toFixed(1)}
            controlLabel="Release pH of the Coating"
            controlKey="c30Release"
            controlMin={40}
            controlMax={75}
            controlInitial={60}
            controlDisplay={raw => 'pH ' + releaseOf(raw).toFixed(1)}
            control2={{
                label: 'Stomach pH',
                key: 'c30Stomach',
                min: 15,
                max: 60,
                initial: 15,
                display: raw => 'pH ' + stomachOf(raw).toFixed(1),
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 2 Chemistry Complete!"
            completeSubtitle="How Do Medicines Reach the Right Place?"
            completeNote="The margin is the design!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
