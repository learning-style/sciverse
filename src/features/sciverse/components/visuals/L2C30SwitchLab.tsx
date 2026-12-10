import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A tablet travelling the gut, with the pH it meets written along the way, and the
// coating opening at the first place that pH reaches its release pH.
//
// The picture decides the answer rather than restating it: the three stretches carry
// their own pH, the coating's release pH is drawn as a line across them, and wherever the
// pH first rises above that line is where the tablet is drawn opening. Set a release pH
// nothing reaches and the tablet is drawn travelling the whole way sealed, which is the
// silent failure the lesson is about.
const PILL = '#065f46';
const OPEN = '#f59e0b';
const ACID = '#fb7185';     // the acidic stretch, as a fill
// Words need a DARK shade of the same hue. outlineText haloes anything brighter
// than 0.6 in near-black, and ACID sits at 0.614 -- bright enough to be haloed and
// too dark to show through it, so the glyphs came out hollow. A reader sent a
// screenshot of exactly that. Same colour family, readable weight.
const ACID_INK = '#9f1239';
const NEUTRAL = '#6ee7b7';
const INK = '#1f2937';
const LINE = '#1f2937';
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

        // ---- the gut as three stretches, coloured by how acidic each is
        const tubeH = Math.max(8, artH * 0.34);
        const tubeY = artTop + 2 + artH * 0.1;
        const segW = fullW / 3;
        for (let k = 0; k < 3; k++) {
            const ph = stretches[k][1];
            const acidness = Math.max(0, Math.min(1, (7.4 - ph) / 5.9));
            ctx.fillStyle = acidness > 0.5 ? ACID : NEUTRAL;
            ctx.globalAlpha = 0.35 + acidness * 0.45;
            ctx.fillRect(left + k * segW, tubeY, segW, tubeH);
            ctx.globalAlpha = 1;
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 1;
            ctx.strokeRect(left + k * segW, tubeY, segW, tubeH);
            // 'intestine pH 6.0' is 16 characters, which needs 106px at 11px
            if (segW > 118) {
                outlineText(ctx, stretches[k][0] + ' pH ' + ph.toFixed(1),
                    left + k * segW + segW / 2, tubeY + tubeH + 13,
                    'bold 11px monospace', INK, 'center', segW - 6);
            }
        }

        // ---- the tablet, drawn where it opens, or at the end still sealed
        const pr = Math.max(4, Math.min(tubeH * 0.3, 11));
        const px = never ? left + fullW - pr - 4 : left + where * segW + segW / 2;
        const py = tubeY + tubeH / 2;
        ctx.fillStyle = never ? PILL : OPEN;
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
        if (!never) {
            // the core spilling out, so 'opens' is something you can see
            ctx.strokeStyle = OPEN;
            ctx.lineWidth = 1.6;
            for (let k = 0; k < 6; k++) {
                const a = k / 6 * Math.PI * 2 + t * 0.6;
                const r1 = pr * 1.25;
                const r2 = pr * (1.6 + 0.3 * Math.sin(t * 2 + k));
                ctx.beginPath();
                ctx.moveTo(px + Math.cos(a) * r1, py + Math.sin(a) * r1);
                ctx.lineTo(px + Math.cos(a) * r2, py + Math.sin(a) * r2);
                ctx.stroke();
            }
        } else {
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(px, py, pr * 0.55, 0, Math.PI * 2);
            ctx.stroke();
        }

        // ---- the release pH, as a line across all three stretches
        const scaleY = (ph: number) => tubeY + tubeH + 28
            + (7.6 - ph) / 6.2 * Math.max(10, artBase - tubeY - tubeH - 34);
        const ry = scaleY(release);
        if (ry > tubeY + tubeH + 26 && ry < artBase - 2) {
            ctx.strokeStyle = LINE;
            ctx.lineWidth = 1.8;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.moveTo(left, ry);
            ctx.lineTo(left + fullW, ry);
            ctx.stroke();
            ctx.setLineDash([]);
            outlineText(ctx, 'opens at pH ' + release.toFixed(1), left + fullW - 3, ry - 3,
                'bold 11px monospace', LINE, 'right', fullW - 10);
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
            note: 'A tablet going along the gut, with the pH of each stretch written under it: the'
                + ' coating opens at the first place the pH reaches its own release pH. A stomach at '
                + stomach.toFixed(1) + ' against a coating that needs ' + release.toFixed(1) + '.',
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
