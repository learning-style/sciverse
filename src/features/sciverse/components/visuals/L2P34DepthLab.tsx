import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawCloud, drawGrassTuft } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// One hectare of field with the season's water standing on it as a DEPTH, which is the
// lesson's whole idea made into a picture. Two columns to the same scale: what the crop
// needs, part rain and part irrigation, and what the pump has to send to deliver that
// irrigation. The irrigation band is drawn at the same height in both, so a learner can
// see that moving the efficiency dial never moves the crop's share -- it only trims the
// pale loss stacked on top.
const NEED = 450;              // mm a wheat crop needs across a season
const ALLOC = 500000;          // m3 a year the farm may take from the river
const INK = '#0f172a';
const RAIN = '#60a5fa';        // pale, drawing only
const RAIN_INK = '#1d4ed8';    // brightness 0.42
const GOT = '#4338ca';         // brightness 0.30 -- the water that reaches the roots
const LOST = '#c7d2fe';        // pale, drawing only
const SOIL = '#78350f';        // brightness 0.27
const SOIL_FILL = '#e7d5c0';
const GRASS = '#15803d';       // brightness 0.35
const MUTED = '#475569';       // brightness 0.33

const effOf = (dial: number): number => Math.max(40, Math.min(95, Math.round(dial / 5) * 5));
const rainOf = (dial: number): number => Math.max(0, Math.min(400, Math.round(dial / 25) * 25));

export const L2P34DepthLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const eff = effOf(raw) / 100;
        const rain = rainOf(raw2);
        const irr = Math.max(0, NEED - rain);
        const pumped = irr / eff;
        const lost = pumped - irr;
        const perHa = pumped * 10;                      // 1 mm over 1 ha is 10 m3
        const hectares = perHa > 0 ? ALLOC / perHa : 0;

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

        if (roomy) {
            const soilH = Math.max(10, Math.min(artH * 0.16, 36));
            const soilTop = artBase - soilH;
            const avail = Math.max(30, soilTop - artTop - 2);
            // one scale for both columns, set by the tallest stack either can reach
            const topMm = NEED / 0.40;
            const mmToPx = (avail - 26) / topMm;
            const colW = Math.min(fullW * 0.22, 84);
            const needX = left + fullW * 0.30;
            const pumpX = left + fullW * 0.70;

            ctx.fillStyle = SOIL_FILL;
            ctx.fillRect(left, soilTop, fullW, soilH);
            ctx.strokeStyle = SOIL;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(left, soilTop);
            ctx.lineTo(left + fullW, soilTop);
            ctx.stroke();
            drawGrassTuft(ctx, left + fullW * 0.06, soilTop,
                Math.min(fullW * 0.06, 22), Math.min(avail * 0.30, 60), GRASS);

            const bar = (cx: number, y0: number, mm: number, fill: string, ink: string) => {
                const h = mm * mmToPx;
                ctx.fillStyle = fill;
                ctx.fillRect(cx - colW / 2, y0 - h, colW, h);
                ctx.strokeStyle = ink;
                ctx.lineWidth = 1;
                ctx.strokeRect(cx - colW / 2, y0 - h, colW, h);
                return y0 - h;
            };
            // what the crop needs: rain at the bottom, irrigation on top of it
            const rainTop = bar(needX, soilTop, rain, RAIN, RAIN_INK);
            bar(needX, rainTop, irr, GOT, INK);
            // what has to be pumped: the same irrigation, with the loss stacked above
            const gotTop = bar(pumpX, soilTop, irr, GOT, INK);
            bar(pumpX, gotTop, lost, LOST, MUTED);

            // the rain's own source, just above the column it fills rather than pinned
            // to the top of the stage, where it read as a detached decoration
            const cw = Math.min(colW * 1.1, 70);
            const needTop = soilTop - NEED * mmToPx;
            if (avail > 90) {
                drawCloud(ctx, needX, Math.max(artTop + 2 + cw * 0.23, needTop - 38),
                    cw, cw * 0.46, '#ffffff', RAIN_INK);
            }

            // A reader followed the lesson's own chain -- needs 450, rain gives 250,
            // so pump 200, which at 55% is 364 -- and could not find the 200 anywhere
            // on the picture. The drawing jumped from 450 to 364 with the step that
            // explains it missing. So the need is a line across both columns, each
            // band carries its own number, and the row underneath is the subtraction.
            ctx.strokeStyle = INK;
            ctx.lineWidth = 1.2;
            ctx.setLineDash([5, 4]);
            ctx.beginPath();
            ctx.moveTo(left, needTop);
            ctx.lineTo(left + fullW, needTop);
            ctx.stroke();
            ctx.setLineDash([]);
            outlineText(ctx, 'the crop needs ' + NEED + ' mm', left + fullW / 2,
                needTop - 6, 'bold 11px monospace', INK, 'center', fullW - 8);

            // the pumped total, in a fixed slot at the top right rather than riding its
            // own column. Following the column made it collide with the need line
            // wherever the two happen to top out together -- near rain = 450 x (1 - eff),
            // which is 25 of the 204 reachable settings -- and suppressing it there lost
            // the headline figure on an eighth of the dial.
            if (avail > 90) {
                outlineText(ctx, 'pump ' + Math.round(pumped) + ' mm', left + fullW - 2,
                    artTop + 12, 'bold 11px monospace', MUTED, 'right', fullW * 0.44);
            }

            // each band says what it is and how big, inside its own column's width
            const inBand = (cx: number, mid: number, mm: number, text: string, col: string) => {
                if (mm * mmToPx < 13) return;
                outlineText(ctx, text, cx, mid + 4, 'bold 11px monospace', col,
                    'center', fullW * 0.36);
            };
            inBand(needX, soilTop - rain * mmToPx / 2, rain, 'rain ' + rain, RAIN_INK);
            inBand(needX, rainTop - irr * mmToPx / 2, irr, 'short ' + irr, '#ffffff');
            inBand(pumpX, soilTop - irr * mmToPx / 2, irr, 'same ' + irr, '#ffffff');
            inBand(pumpX, gotTop - lost * mmToPx / 2, lost,
                'lost ' + Math.round(lost), MUTED);

            if (fit >= 1) {
                outlineText(ctx, NEED + ' - ' + rain + ' = ' + irr + ' mm to pump',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    GOT, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, irr + ' / ' + eff.toFixed(2) + ' = ' + Math.round(pumped) + ' mm',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'waters ' + Math.round(hectares) + ' hectares',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', GOT, 'center', safeRight - 30);

        fitText(ctx, Math.round(pumped * 10).toLocaleString() + ' m3 a hectare',
            safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'one hectare for one season', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, 1 - eff)),
                caption: 'Share Lost on the Way',
                low: 'almost none lost',
                high: 'most of it lost',
                stops: ['#e0e7ff', '#a5b4fc', '#1e1b4b'] as [string, string, string],
            },
            note: 'One hectare of field with a season of water standing on it as a depth: '
                + 'what the crop needs on the left, part rain, and what the pump must send '
                + 'on the right. The dark band is the same in both.',
        };
    };

    return (
        <LabCanvas
            title="A Season of Water on a Field"
            readout={({ raw }) => effOf(raw) + '% reaches the roots'}
            controlLabel="Irrigation Efficiency"
            controlKey="depthEff"
            controlMin={40}
            controlMax={95}
            controlInitial={55}
            controlStep={5}
            controlDisplay={raw => effOf(raw) + '%'}
            control2={{
                label: 'Rain This Season',
                key: 'depthRain',
                min: 0,
                max: 400,
                initial: 250,
                step: 25,
                display: raw => rainOf(raw) + ' mm',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Do Farms Feed a Growing World?"
            completeNote="Efficiency buys land, not water!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
