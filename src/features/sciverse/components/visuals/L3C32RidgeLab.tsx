import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawCity, drawSun } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The ozone plotted against the oxides of nitrogen, at whatever amount of organic vapour
// the second dial sets -- so the ridge is a hill on screen and walking over it is a
// thing you do with a slider rather than a claim in the text. Cutting the nitrogen
// oxides moves the marker LEFT, and the lesson's whole point is that the curve rises
// before it falls.
//
// The second dial moves the hill: more organic vapour makes it taller and pushes its
// top to the right, because the ridge sits at a roughly constant ratio of the two.
const A = 4.0;                 // scales the curve to ppb that look like real ozone
const RATIO = 8;               // the ridge sits near VOC/NOx = 8
const INK = '#0f172a';
const CURVE = '#047857';       // brightness 0.37
const RICH = '#b45309';        // brightness 0.41 -- radical-starved side
const POOR = '#1d4ed8';        // brightness 0.26 -- nitrogen-starved side
const MUTED = '#475569';
const PALE = '#e2e8f0';        // the locator's blocks -- drawing only
const SUNFILL = '#fde68a';     // the locator's disc -- drawing only

const NOX_MAX = 140;
const noxOf = (dial: number): number => Math.max(5, Math.min(NOX_MAX, Math.round(dial / 5) * 5));
const vocOf = (dial: number): number => Math.max(50, Math.min(600, Math.round(dial / 50) * 50));
const ozoneOf = (nox: number, voc: number): number =>
    A * nox / (1 + Math.pow(nox / (voc / RATIO), 2));

export const L3C32RidgeLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const nox = noxOf(raw);
        const voc = vocOf(raw2);
        const ridge = voc / RATIO;              // the nitrogen oxides at the top of the hill
        const here = ozoneOf(nox, voc);
        const starved = nox > ridge;            // radical-starved: cutting NOx raises ozone

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = artBottom - artTop;
        const roomy = band >= 24;
        const fit = roomy ? Math.max(0, Math.min(3, Math.floor((band - 24) / LBL))) : 0;
        const artH = Math.max(2, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        const xOf = (n: number) => left + Math.max(0, Math.min(1, n / NOX_MAX)) * fullW;
        // one scale across the whole dial, so raising the organic vapour visibly lifts
        // the hill rather than silently rescaling it
        const top = ozoneOf(600 / RATIO, 600);
        const yOf = (o: number) => artBase - Math.max(0, Math.min(1, o / top)) * (artH - 4);

        if (roomy) {
            // Both axes, drawn and NAMED. A reader said they had no idea what the graph
            // showed, and they were right twice over: there was no upright axis at all,
            // and the only hint of what either direction meant was a sentence in the
            // row band below, which is not where anyone looks for an axis name.
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(left, artBase);
            ctx.lineTo(left + fullW, artBase);
            ctx.moveTo(left, artBase);
            ctx.lineTo(left, artTop + 2);
            ctx.stroke();
            // turned up the left margin, which nothing else uses
            ctx.save();
            ctx.translate(left - 9, artTop + 2 + artH / 2);
            ctx.rotate(-Math.PI / 2);
            outlineText(ctx, 'ozone', 0, 0, 'bold 11px monospace', MUTED, 'center', artH - 8);
            ctx.restore();

            // the hill
            ctx.strokeStyle = CURVE;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            for (let k = 0; k <= 140; k++) {
                const n = (k / 140) * NOX_MAX;
                const x = xOf(n), y = yOf(ozoneOf(Math.max(0.5, n), voc));
                if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // the top of the ridge
            if (ridge <= NOX_MAX) {
                ctx.strokeStyle = MUTED;
                ctx.lineWidth = 1.2;
                ctx.setLineDash([4, 3]);
                ctx.beginPath();
                ctx.moveTo(xOf(ridge), yOf(ozoneOf(ridge, voc)));
                ctx.lineTo(xOf(ridge), artBase);
                ctx.stroke();
                ctx.setLineDash([]);
            }

            // The hill is the right picture -- walking over the ridge with a slider is
            // the lesson -- but a curve says nothing about where the ozone comes from.
            // The city and the sun do, in a corner, with no new words: this reaction
            // only runs in daylight, over a town.
            const cityW = Math.min(fullW * 0.15, artH * 0.34, 72);
            const cityH = Math.min(cityW * 0.46, artH * 0.17);
            const sr = Math.max(4, Math.min(cityH * 0.34, 11));
            if (cityW >= 26 && cityH >= 8) {
                const baseY = artTop + 2 + cityH * 1.30;
                const boxW = cityW + 4 + sr * 3.65;
                // the ridge's top moves with the second dial, so a corner that is empty
                // at one setting has the curve running through it at another: take
                // whichever side the curve is furthest below, and neither if it is close
                const clearance = (x0: number) => {
                    let lowest = Infinity;
                    for (let k = 0; k <= 12; k++) {
                        const n = ((x0 + (boxW * k) / 12) - left) / fullW * NOX_MAX;
                        lowest = Math.min(lowest, yOf(ozoneOf(Math.max(0.5, n), voc)));
                    }
                    return lowest - baseY;
                };
                const rightX = left + fullW - boxW;
                const leftX = left + 2;
                const useRight = clearance(rightX) >= clearance(leftX);
                const x0 = useRight ? rightX : leftX;
                if (clearance(x0) > 8) {
                    drawCity(ctx, x0 + sr * 3.65, baseY, cityW, cityH, PALE, MUTED);
                    drawSun(ctx, x0 + sr * 1.75, baseY - cityH * 1.05, sr, SUNFILL, RICH);
                }
            }

            // where this city is standing, and which way is downhill from it
            const bob = Math.sin(t * 2) * 1.4;
            ctx.fillStyle = starved ? RICH : POOR;
            ctx.beginPath();
            ctx.arc(xOf(nox), yOf(here) + bob, 3.6, 0, Math.PI * 2);
            ctx.fill();
            const arrowLen = Math.max(8, Math.min(fullW * 0.08, 22));
            ctx.strokeStyle = starved ? RICH : POOR;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(xOf(nox), yOf(here) - 10);
            ctx.lineTo(xOf(nox) - arrowLen, yOf(here) - 10);
            ctx.moveTo(xOf(nox) - arrowLen + 5, yOf(here) - 14);
            ctx.lineTo(xOf(nox) - arrowLen, yOf(here) - 10);
            ctx.lineTo(xOf(nox) - arrowLen + 5, yOf(here) - 6);
            ctx.stroke();

            // A reader asked what CUTTING means here, and the drawing could not say --
            // because nothing on it named the axes. 'Cutting' is a city cutting its
            // nitrogen oxides, which is a move to the LEFT, and that is unreadable
            // until the across-axis is named. So the rows run in order of what a
            // reader needs: what the axes are, what cutting does, then where the top
            // of the ridge sits -- a figure that was itself unreadable without the
            // first row, since '75' was 75 of nothing in particular.
            const rowY = (i: number) => artBase + 13 + i * LBL;
            if (fit >= 1) {
                outlineText(ctx, 'nitrogen oxides a city produces',
                    safeRight / 2, rowY(0), 'bold 11px monospace', MUTED, 'center', safeRight - 24);
            }
            if (fit >= 2) {
                // 'cutting them' still defers: a reader has to carry the noun down from
                // the row above. Say the noun, and say it is the AMOUNT being cut --
                // a city producing less nitrogen oxide, not a line being cut anywhere.
                outlineText(ctx, starved ? 'cutting the oxides: ozone RISES'
                    : 'cutting the oxides: ozone falls',
                    safeRight / 2, rowY(1), 'bold 11px monospace',
                    starved ? RICH : POOR, 'center', safeRight - 24);
            }
            if (fit >= 3) {
                outlineText(ctx, 'top of the ridge at ' + Math.round(ridge) + ' ppb',
                    safeRight / 2, rowY(2), 'bold 11px monospace', INK, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, voc + ' / ' + nox + ' = ratio ' + (voc / nox).toFixed(1),
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'ozone = ' + here.toFixed(0) + ' ppb',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            starved ? RICH : POOR, 'center', safeRight - 30);

        fitText(ctx, here.toFixed(0) + ' ppb of ozone', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, starved ? 'radical-starved side' : 'nitrogen-starved side',
            safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, here / top)),
                caption: 'Ozone at This Setting',
                low: 'little ozone',
                high: 'the ridge top',
                stops: ['#d1fae5', '#fcd34d', RICH] as [string, string, string],
            },
            // the note is the only slot with room for a sentence, and the budget is 220
            // The axes carry their own names now, so the note need not describe them --
            // it defines the one word the picture cannot show instead. Trimming 'the
            // city' out of this to save two characters is what produced a bare 'it'.
            note: 'The ozone a city makes in sunlight, for each amount of nitrogen oxides '
                + 'it produces. Cutting means making less of them, so the arrow shows '
                + 'which way the city moves. This city is on the '
                + (starved ? 'radical-starved' : 'nitrogen-starved') + ' side.',
        };
    };

    return (
        <LabCanvas
            title="The Ozone Ridge"
            readout={({ raw }) => noxOf(raw) + ' ppb of nitrogen oxides'}
            controlLabel="Oxides of Nitrogen"
            controlKey="ridgeNox"
            controlMin={5}
            controlMax={140}
            controlInitial={80}
            controlDisplay={raw => noxOf(raw) + ' ppb'}
            control2={{
                label: 'Volatile Organic Compounds',
                key: 'ridgeVoc',
                min: 50,
                max: 600,
                initial: 400,
                display: raw => vocOf(raw) + ' ppb',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Does Air Quality Affect Breathing?"
            completeNote="It gets worse before it gets better!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
