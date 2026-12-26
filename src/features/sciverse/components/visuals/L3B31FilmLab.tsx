import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawPipeSection } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A slice through the pipe wall, magnified, because the lesson's finding is a DEPTH:
// oxygen reaches about a tenth of a millimetre into a living layer and stops. Drawing
// the film to scale against that penetration makes the result true by construction --
// grow the film and a dark band appears from the bottom and spreads, with nothing about
// the water having changed.
//
// Penetration goes as the square root of the oxygen outside, which is why the lesson
// can say that more oxygen buys a slightly deeper skin and nothing more: four times the
// oxygen doubles the skin, and the skin was a tenth of a millimetre.
const PEN_AT_9 = 0.1;          // mm of oxygen penetration at 9 mg/L in the water
const MAX_MM = 2.2;            // top of the drawn scale
const INK = '#0f172a';
const WALL = '#475569';        // brightness 0.33
const AEROBIC = '#a7f3d0';     // pale, drawing only
const AEROBIC_INK = '#047857'; // brightness 0.37 -- the words
const DARK = '#9f1239';        // brightness 0.25 -- the anaerobic layer
const WATERFILL = '#dbeafe';
const WATER_INK = '#1d4ed8';   // brightness 0.42 -- the words on the pale water
const ON_DARK = '#ffffff';     // white survives outlineText's halo; a mid-tone does not

const filmOf = (dial: number): number => Math.max(0.05, Math.min(2, Math.round(dial * 20) / 20));
const oxyOf = (dial: number): number => Math.max(0, Math.min(12, Math.round(dial)));

export const L3B31FilmLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const film = filmOf(raw);
        const oxy = oxyOf(raw2);
        const pen = PEN_AT_9 * Math.sqrt(oxy / 9);
        // Rounded to the two decimals the canvas prints BEFORE anything is derived from
        // it, so the subtraction and the percentage on screen are the ones a reader
        // doing them by hand would get. Computing the share from the unrounded skin
        // disagreed with the printed millimetres in 177 of the 520 settings.
        const aerobic = Math.round(Math.min(film, pen) * 100) / 100;
        const anaerobic = Math.max(0, film - aerobic);
        const share = film > 0 ? anaerobic / film : 0;
        const sulfide = anaerobic > 0.001;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = artBottom - artTop;
        const roomy = band >= 24;
        const fit = roomy ? Math.max(0, Math.min(1, Math.floor((band - 24) / LBL))) : 0;   // one row now, so the other two rows' height goes back to the drawing
        const artH = Math.max(2, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        const wallH = Math.max(3, Math.min(artH * 0.16, 18));
        const filmBase = artBase - wallH;
        const mmToPx = (artH - wallH - 2) / MAX_MM;
        const yOfMm = (mm: number) => filmBase - mm * mmToPx;

        if (roomy) {
            // the water flowing past, above everything
            ctx.fillStyle = WATERFILL;
            ctx.fillRect(left, artTop + 2, fullW, Math.max(1, yOfMm(film) - artTop - 2));

            // the pipe wall at the bottom, hatched so it reads as solid
            ctx.fillStyle = WALL;
            ctx.fillRect(left, filmBase, fullW, wallH);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 0.8;
            for (let x = left + 4; x < left + fullW; x += 8) {
                ctx.beginPath();
                ctx.moveTo(x, filmBase + wallH);
                ctx.lineTo(x + 4, filmBase);
                ctx.stroke();
            }

            // the film: anaerobic from the wall up, then the aerobic skin on top
            if (anaerobic > 0) {
                ctx.fillStyle = DARK;
                ctx.fillRect(left, yOfMm(anaerobic), fullW, anaerobic * mmToPx);
            }
            ctx.fillStyle = AEROBIC;
            ctx.fillRect(left, yOfMm(film), fullW, Math.max(0.6, aerobic * mmToPx));
            ctx.strokeStyle = AEROBIC_INK;
            ctx.lineWidth = 1;
            ctx.strokeRect(left, yOfMm(film), fullW, film * mmToPx);

            // the pipe this slice was cut out of, with a box on the piece of wall the
            // strip is magnified from. Without it the drawing is three stripes, and only
            // the words say a pipe is involved at all.
            const locR = Math.min(artH * 0.17, fullW * 0.09, 26);
            const locY = artTop + 2 + locR + 3;
            // the gate counts the label too, or it prints down into the film
            if (locR >= 9 && locY + locR + 14 < yOfMm(film) - 2) {
                drawPipeSection(ctx, left + fullW - locR - 6, locY, locR,
                    WALL, WATERFILL, AEROBIC_INK);
                // right-aligned to the art's edge: centred under the locator it runs
                // 20px past it at a 240px panel, and outlineText answers by shrinking
                // the line to 9.6px rather than by complaining
                outlineText(ctx, 'inside a sewer', left + fullW - 2,
                    locY + locR + 12, 'bold 11px monospace', WALL, 'right', fullW * 0.6);
            }

            // The four bands, each named where it is. 'the dark layer makes sulfide'
            // named a layer by its COLOUR, which tells a learner reading only the
            // picture nothing at all -- and the other three were named only in a grey
            // sentence below the artwork, or not named anywhere.
            //
            // Placed top-down with a running floor so two names can never converge:
            // the skin is a hairline at the default setting (0.10 mm of 2.2), so its
            // name sits just above the film instead of inside it.
            const waterTop = artTop + 2;
            const filmTop = yOfMm(film);
            const skinBase = yOfMm(film - aerobic);
            let lastY = waterTop - 99;
            const name = (s: string, y: number, colour: string, floorY: number) => {
                if (y > floorY - 2 || y < waterTop + 9 || y - lastY < 13) return;
                outlineText(ctx, s, left + 4, y, 'bold 11px monospace',
                    colour, 'left', fullW * 0.62);
                lastY = y;
            };
            // 'no oxygen' names a CONDITION, and a reader asked the obvious question
            // back: no oxygen where -- the skin, the water, or something else? So each
            // name says what the band IS, and the two film layers share the word 'film'
            // because they are one film split by a depth, not two materials.
            name('the sewage', waterTop + 11, WATER_INK, filmTop);
            name('film, oxygen in', filmTop - 4, AEROBIC_INK, filmTop + 2);
            if (anaerobic * mmToPx >= 14) {
                name('film, no oxygen', (skinBase + filmBase) / 2 + 4, ON_DARK, filmBase);
            }
            if (wallH >= 13) {
                name('sewer pipe wall', filmBase + wallH - 5, ON_DARK, artBase);
            }

            // oxygen arriving from the water and getting no further than the skin
            const cols = Math.max(3, Math.floor(fullW / 42));
            ctx.strokeStyle = AEROBIC_INK;
            ctx.lineWidth = 1.2;
            for (let i = 0; i < cols; i++) {
                const x = left + (i + 0.5) * (fullW / cols);
                const drop = ((t * 22 + i * 13) % 26);
                const y0 = Math.max(artTop + 2, yOfMm(film) - 24 + drop);
                const y1 = Math.min(yOfMm(film - aerobic), y0 + 6);
                if (y1 > y0) {
                    ctx.beginPath();
                    ctx.moveTo(x, y0);
                    ctx.lineTo(x, y1);
                    ctx.stroke();
                }
            }

            // one row, not three: the bands carry their own names now, and the
            // penetration figure is already printed below as 'skin 0.10 mm'
            if (fit >= 1) {
                outlineText(ctx, sulfide ? 'the anaerobic part makes sulfide'
                    : 'oxygen reaches it all',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    sulfide ? DARK : AEROBIC_INK, 'center', safeRight - 24);
            }
        }

        // 'skin' is the lesson's word for the aerobic part, but the band above calls the
        // same thing 'film, oxygen in' -- two names on one canvas for one layer, which
        // is what a reader asked about in L3B32. The canvas keeps the plain one.
        // one 'mm' governs both numbers, exactly as L2C30's one 'pH' does -- which is
        // what keeps this inside the width a 240px panel really has
        outlineText(ctx, 'oxygen in ' + aerobic.toFixed(2) + ' of ' + film.toFixed(2) + ' mm',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'no oxygen in ' + anaerobic.toFixed(2) + ' mm',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            sulfide ? DARK : AEROBIC_INK, 'center', safeRight - 30);

        fitText(ctx, 'film: ' + Math.round(share * 100) + '% has no oxygen',
            safeRight / 2, 94, safeRight - 24, 16);
        // the title already names the object, so this row says what the PICTURE is:
        // a magnified cross-section, which is the other half of 'what pipe?'
        fitText(ctx, 'a slice through a sewer wall', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, share)),
                caption: 'Film With No Oxygen',
                low: 'fully oxygenated',
                high: 'mostly anaerobic',
                stops: ['#d1fae5', '#fcd34d', DARK] as [string, string, string],
            },
            note: 'A slice through the wall of a sewer: sewage above, the pipe wall '
                + 'below, and the living film between them. Oxygen reaches ' + pen.toFixed(2)
                + ' mm into a film ' + film.toFixed(2) + ' mm thick, so '
                + Math.round(share * 100) + '% of it has none.',
        };
    };

    return (
        <LabCanvas
            title="The Living Film in a Sewer"
            readout={({ raw }) => 'Film ' + filmOf(raw).toFixed(2) + ' mm thick'}
            controlLabel="Film Thickness"
            controlKey="filmThick"
            controlMin={0.05}
            controlMax={2}
            controlInitial={1}
            controlStep={0.05}
            controlDisplay={raw => filmOf(raw).toFixed(2) + ' mm'}
            control2={{
                label: 'Oxygen in the Water Flowing Past',
                key: 'filmOxy',
                min: 0,
                max: 12,
                initial: 9,
                display: raw => oxyOf(raw) + ' mg/L',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Cities Move Water and Waste?"
            completeNote="The water does no living!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
