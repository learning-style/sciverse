import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A lamp facing a sensor, with the scale of wavelengths they both sit on running
// underneath. The threshold is drawn rather than asserted: the cut-off is a wall on the
// scale, the light is a mark, and the sensor lights up only while the mark is on the
// short side of the wall. Every step along the scale multiplies by ten, because the
// wavelengths in this lesson span thirty to one.
// the dials reach 400 to 12,000 nm, so the scale is drawn to just contain them --
// at a decade either side the marks all huddled in the middle third
const DEC_LO = 2.45;   // the scale starts just under 300 nm ...
const DEC_SPAN = 1.75; // ... and runs to about 16,000
const INK = '#0f172a';
const LAMP = '#b45309';
const SENSOR = '#047857';
const DARK = '#64748b';
const WALL = '#be123c';
const MUTED = '#475569';

const waveOf = (dial: number): number =>
    Math.max(400, Math.min(12000, Math.round(dial / 20) * 20));
const cutOf = (dial: number): number =>
    Math.max(500, Math.min(6000, Math.round(dial / 50) * 50));

export const L2C38SensorLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const wave = waveOf(raw);
        const cut = cutOf(raw2);
        const ratio = Math.round((cut / wave) * 100) / 100;
        const responds = ratio >= 1;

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

        if (roomy && avail >= 64) {
            // from the floor up: the scale and its two marks, then the lamp and the
            // sensor above whatever room is left
            const scaleY = artBase - 26;
            const scaleX = left + 4;
            const scaleW = fullW - 8;
            const rowY = artTop + 14 + (scaleY - 34 - (artTop + 14)) / 2;
            // capped so the label above each object still clears artTop + 11
            const boxH = Math.max(16, Math.min(avail * 0.30, 52,
                2 * (rowY - artTop - 18)));

            // the lamp on the left, throwing light at the sensor on the right
            const bw = Math.max(20, Math.min(fullW * 0.17, 44));
            const lx = left + bw / 2;
            const sx = left + fullW - bw / 2;
            ctx.fillStyle = LAMP;
            ctx.beginPath();
            ctx.arc(lx, rowY, bw * 0.42, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = INK;
            ctx.lineWidth = 1.3;
            ctx.stroke();
            ctx.strokeStyle = responds ? LAMP : DARK;
            ctx.lineWidth = 2;
            for (let i = 0; i < 3; i++) {
                const y = rowY - 7 + i * 7;
                ctx.beginPath();
                ctx.moveTo(lx + bw * 0.5, y);
                ctx.lineTo(sx - bw * 0.55, y);
                ctx.stroke();
            }
            ctx.fillStyle = responds ? SENSOR : '#ffffff';
            ctx.beginPath();
            ctx.rect(sx - bw / 2, rowY - boxH / 2, bw, boxH);
            ctx.fill();
            ctx.strokeStyle = responds ? SENSOR : DARK;
            ctx.lineWidth = 2;
            ctx.stroke();

            // the scale, with every step a multiplication by ten
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(scaleX, scaleY);
            ctx.lineTo(scaleX + scaleW, scaleY);
            ctx.stroke();
            const at = (nm: number) => scaleX + scaleW * Math.max(0, Math.min(1,
                (Math.log(nm) / Math.LN10 - DEC_LO) / DEC_SPAN));
            // the cut-off is a wall: everything to the right of it is dead
            const wx = at(cut);
            ctx.fillStyle = '#fecdd3';
            ctx.fillRect(wx, scaleY - 9, scaleX + scaleW - wx, 9);
            ctx.strokeStyle = WALL;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(wx, scaleY - 13);
            ctx.lineTo(wx, scaleY + 5);
            ctx.stroke();
            const lwx = at(wave);
            ctx.fillStyle = responds ? LAMP : DARK;
            ctx.beginPath();
            ctx.arc(lwx, scaleY - 4, 4, 0, Math.PI * 2);
            ctx.fill();

            // spaced off whichever of the two objects is taller, not just the box
            const labY = rowY - Math.max(boxH / 2, bw * 0.42) - 7;
            outlineText(ctx, 'the lamp', lx, labY, 'bold 11px monospace', LAMP,
                'center', bw + 40);
            outlineText(ctx, 'the sensor', sx, labY, 'bold 11px monospace', SENSOR,
                'center', bw + 44);
            outlineText(ctx, 'cut-off ' + cut + ' nm', Math.min(wx + 5, scaleX + scaleW),
                scaleY + 16, 'bold 11px monospace', WALL,
                wx > scaleX + scaleW * 0.55 ? 'right' : 'left', scaleW * 0.6);
            if (fit >= 1) {
                outlineText(ctx, 'nothing past the cut-off', safeRight / 2,
                    artBase + 13, 'bold 11px monospace', MUTED, 'center',
                    safeRight - 24);
            }
        }

        outlineText(ctx, cut + ' / ' + wave + ' = ' + ratio, safeRight / 2,
            stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, responds ? 'it responds' : 'nothing at all',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            responds ? SENSOR : WALL, 'center', safeRight - 30);

        fitText(ctx, 'light at ' + wave + ' nm', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, responds ? 'short enough to get in'
            : 'too long to free an electron', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, ratio / 2)),
                caption: 'Cut-Off Over Wavelength',
                low: '0.04',
                high: '2 or more',
                stops: [WALL, '#fcd34d', SENSOR] as [string, string, string],
            },
            note: 'A lamp facing a sensor, with the wavelengths they both sit on drawn '
                + 'underneath. The red wall is the cut-off, and the sensor works only '
                + 'while the light\'s mark is on the short side of it.',
        };
    };

    return (
        <LabCanvas
            title="Why a Camera Sees a Remote"
            readout={({ raw }) => waveOf(raw) >= 700 ? 'your eye cannot see this'
                : 'your eye can see this'}
            controlLabel="The Light's Wavelength"
            controlKey="senWave"
            controlMin={400}
            controlMax={12000}
            controlInitial={940}
            controlStep={20}
            controlDisplay={raw => waveOf(raw) + ' nm'}
            control2={{
                label: "The Sensor's Cut-Off",
                key: 'senCut',
                min: 500,
                max: 6000,
                initial: 1100,
                step: 50,
                display: raw => cutOf(raw) + ' nm',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do Robots Sense and Act?"
            completeNote="A door, not a dimmer!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
