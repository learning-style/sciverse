import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { macrophagePath } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// One air sac with the whole futile cycle running inside it: engulf, fail, die, release,
// be engulfed again. The particle is drawn at the same size at every station, because the
// whole lesson is that it is never consumed -- there is no dial setting at which it gets
// smaller, and the counters only ever climb.
//
// The length dial decides whether the cell can close around it at all. A macrophage is
// about 15 micrometres, so a longer fibre is wrapped and never enclosed, and the enzymes
// leak continuously instead of once per death. Shape, not quantity.
const MAC_UM = 15;             // a macrophage is about 15 micrometres across
const INK = '#0f172a';
const CELL = '#fecdd3';        // pale, the macrophage body
const CELL_INK = '#9f1239';    // brightness 0.25
const PARTICLE = '#475569';    // brightness 0.33
const SCAR = '#b45309';        // brightness 0.41 -- the collagen
const AIR = '#fff7ed';         // the air inside the sac -- drawing only
const MUTED = '#475569';
const WALL_MAX = 18;           // the thickest the collagen wall is ever drawn

const lengthOf = (dial: number): number => Math.max(1, Math.min(30, Math.round(dial)));
const yearsOf = (dial: number): number => Math.max(1, Math.min(40, Math.round(dial)));

/** The air sac itself: a rounded outline whose stroke IS the wall being thickened. */
const sacPath = (ctx: CanvasRenderingContext2D,
    x0: number, y0: number, x1: number, y1: number, cr: number) => {
    ctx.beginPath();
    ctx.moveTo(x0 + cr, y0);
    ctx.lineTo(x1 - cr, y0);
    ctx.arc(x1 - cr, y0 + cr, cr, -Math.PI / 2, 0);
    ctx.lineTo(x1, y1 - cr);
    ctx.arc(x1 - cr, y1 - cr, cr, 0, Math.PI / 2);
    ctx.lineTo(x0 + cr, y1);
    ctx.arc(x0 + cr, y1 - cr, cr, Math.PI / 2, Math.PI);
    ctx.lineTo(x0, y0 + cr);
    ctx.arc(x0 + cr, y0 + cr, cr, Math.PI, Math.PI * 1.5);
    ctx.closePath();
};

export const L3B32CycleLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    // no `t`: the four stations are all on screen at once, so nothing animates --
    // which is the point, because a glance has to show the whole cycle
    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const len = lengthOf(raw);
        const years = yearsOf(raw2);
        const enclosed = len <= MAC_UM;
        // a cell that never closes leaks its enzymes the whole time rather than at its death
        const perYear = enclosed ? 1 : 4;
        const scar = years * perYear;
        const cycles = years * 12;              // a macrophage lives about a month with it
        const overloadAt = enclosed ? 20 : 6;
        const overloaded = years >= overloadAt;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = artBottom - artTop;
        const roomy = band >= 24;
        const fit = roomy ? Math.max(0, Math.min(2, Math.floor((band - 24) / LBL))) : 0;
        const artH = Math.max(2, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        if (roomy) {
            // THE AIR SAC, AND THE LOOP INSIDE IT. A reader asked two questions of the
            // old drawing that it could not answer: what is the collagen bar measuring,
            // and why does the loop under the picture never close? They were the same
            // defect. The thing under the loop was an alveolus drawn with its mouth
            // open, unnamed -- so it read as a broken circle, and the collagen it was
            // carrying had nothing on screen saying so.
            //
            // It is now the container the whole cycle happens in, which is where the
            // cycle really happens, and its stroke IS the collagen: the wall thickens
            // from a hairline to 18px as the patching mounts, next to the bar that
            // counts it. Nothing floats unexplained.
            const wall = Math.max(2, Math.min(2 + scar * 0.16, WALL_MAX));
            const sacL = left + WALL_MAX / 2;
            const sacR = left + fullW - WALL_MAX / 2;
            const sacW = sacR - sacL;
            const interiorW = Math.max(40, sacW - 24);
            const panelW = interiorW / 4;
            const iconR = Math.max(6, Math.min(panelW * 0.30, artH * 0.15, 30));
            const labelled = panelW >= 54 && artH >= 96;
            const backGap = labelled ? 26 : 12;
            const contentH = iconR * 2 + backGap;
            const sacH = Math.min(artH - 4,
                Math.max(contentH + 64, Math.min(fullW * 0.75, 340)));
            const sacCy = artTop + 2 + artH / 2;
            const sacTop = sacCy - sacH / 2;
            const sacBot = sacCy + sacH / 2;

            ctx.fillStyle = AIR;
            sacPath(ctx, sacL, sacTop, sacR, sacBot, Math.min(sacW, sacH) * 0.30);
            ctx.fill();
            ctx.strokeStyle = SCAR;
            ctx.lineWidth = wall;
            sacPath(ctx, sacL, sacTop, sacR, sacBot, Math.min(sacW, sacH) * 0.30);
            ctx.stroke();

            // The four stations, left to right. The particle is drawn at the SAME size
            // and shape at every one, including inside the cell that is bursting, which
            // is the lesson's central fact made true by construction rather than claimed.
            const cxOf = (k: number) => sacL + 12 + panelW * (k + 0.5);
            const iconY = sacCy - backGap / 2;
            const gw = Math.max(2.2, Math.min(iconR * 0.30, 7));
            const gl = Math.max(gw, Math.min(len / MAC_UM * iconR * 0.95, iconR * 2.6));
            const particle = (gx: number, gy: number) => {
                ctx.fillStyle = PARTICLE;
                if (enclosed) {
                    ctx.beginPath();
                    ctx.arc(gx, gy, gw, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    ctx.fillRect(gx - gl / 2, gy - gw / 2, gl, gw);
                }
            };
            const cell = (ccx: number, closed: boolean) => {
                ctx.fillStyle = CELL;
                macrophagePath(ctx, ccx, iconY, iconR, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = CELL_INK;
                ctx.lineWidth = 1.2;
                if (closed) {
                    ctx.stroke();
                } else {
                    macrophagePath(ctx, ccx, iconY, iconR, 0.6, Math.PI * 2 - 0.6);
                    ctx.stroke();
                }
            };

            // 1: engulfed. 2: the lysosome empties into it and nothing happens.
            cell(cxOf(0), enclosed);
            particle(cxOf(0), iconY);

            cell(cxOf(1), enclosed);
            ctx.strokeStyle = SCAR;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(cxOf(1) - iconR * 0.52, iconY - iconR * 0.42, iconR * 0.30, 0, Math.PI * 2);
            ctx.stroke();
            particle(cxOf(1), iconY);

            // 3: it dies, and the acid goes into the tissue. THAT is the injury, so the
            // spokes are drawn in the colour the collagen is drawn in.
            ctx.strokeStyle = CELL_INK;
            ctx.lineWidth = 1;
            for (let k = 0; k < 10; k++) {
                const a = (k / 10) * Math.PI * 2 + 0.3;
                ctx.beginPath();
                ctx.moveTo(cxOf(2) + Math.cos(a) * iconR * 0.55, iconY + Math.sin(a) * iconR * 0.55);
                ctx.lineTo(cxOf(2) + Math.cos(a) * iconR * 1.35, iconY + Math.sin(a) * iconR * 1.35);
                ctx.stroke();
            }
            ctx.strokeStyle = SCAR;
            ctx.lineWidth = 1.2;
            macrophagePath(ctx, cxOf(2), iconY, iconR * 0.62, 0.5, Math.PI * 2 - 0.5);
            ctx.stroke();
            particle(cxOf(2), iconY);

            // 4: the particle, alone, exactly as it started
            particle(cxOf(3), iconY);

            // the arrows along the row, then the one that goes back
            ctx.strokeStyle = MUTED;
            ctx.lineWidth = 1.4;
            ctx.lineCap = 'round';
            const arrow = (x0: number, y0: number, x1: number, y1: number) => {
                const a = Math.atan2(y1 - y0, x1 - x0);
                ctx.beginPath();
                ctx.moveTo(x0, y0);
                ctx.lineTo(x1, y1);
                ctx.moveTo(x1 - Math.cos(a - 0.4) * 6, y1 - Math.sin(a - 0.4) * 6);
                ctx.lineTo(x1, y1);
                ctx.lineTo(x1 - Math.cos(a + 0.4) * 6, y1 - Math.sin(a + 0.4) * 6);
                ctx.stroke();
            };
            for (let k = 0; k < 3; k++) {
                arrow(cxOf(k) + iconR + 3, iconY, cxOf(k + 1) - iconR - 3, iconY);
            }
            const backY = iconY + iconR + backGap;
            ctx.beginPath();
            ctx.moveTo(cxOf(3), iconY + iconR + 2);
            ctx.lineTo(cxOf(3), backY);
            ctx.lineTo(cxOf(0), backY);
            ctx.stroke();
            arrow(cxOf(0) + 14, backY, cxOf(0), iconY + iconR + 2);

            if (labelled) {
                const names = ['engulfed', 'no enzyme', 'dies, spills', 'handed back'];
                names.forEach((n, k) => {
                    outlineText(ctx, n, cxOf(k), iconY + iconR + 13, 'bold 11px monospace',
                        k === 2 ? CELL_INK : MUTED, 'center', panelW + 2);
                });
            }

            // the wall's own name, inside the sac and just clear of the wall it names --
            // so the word sits beside the thing the bar on the right is counting
            const nameY = sacBot - wall / 2 - 8;
            if (nameY - backY >= 12) {
                outlineText(ctx, 'air sac wall: collagen', left + fullW / 2, nameY,
                    'bold 11px monospace', SCAR, 'center', fullW);
            }

            const rowY = (i: number) => artBase + 13 + i * LBL;
            if (fit >= 1) {
                // both branches name the particle, and both use the lesson's own word
                outlineText(ctx, enclosed ? 'particle enclosed by the cell'
                    : 'particle too long to be enclosed',
                    safeRight / 2, rowY(0), 'bold 11px monospace',
                    enclosed ? CELL_INK : SCAR, 'center', safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, overloaded ? 'past overload: clearing stops'
                    : 'the clearing is holding',
                    safeRight / 2, rowY(1), 'bold 11px monospace',
                    overloaded ? SCAR : CELL_INK, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, years + ' years x ' + perYear + ' a year',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'wall patched ' + scar + ' times',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', SCAR, 'center', safeRight - 30);

        // 'grain' here against the dial's 'particle' was two names for one thing, and a
        // reader asked which. Every other lab in this Big Idea says particle, and above
        // 15 micrometres the thing on screen is a fibre rather than a grain anyway.
        fitText(ctx, cycles + ' cells, 1 particle', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'the particle never gets smaller', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, scar / 160)),
                caption: 'Stiff Collagen on the Wall',
                low: 'little collagen',
                high: 'cannot expand now',
                stops: ['#fecdd3', '#fcd34d', SCAR] as [string, string, string],
            },
            // the opening clause has to stand on its own past ORIENT_MIN, and it now
            // names the sac, because the wall and its collagen are half the picture
            note: 'One air sac, and one cycle step by step: a macrophage engulfs the dust '
                + 'particle, finds no enzyme for it, dies and spills its acid, and hands '
                + 'the same particle on. Each round of injury is patched with collagen.',
        };
    };

    return (
        <LabCanvas
            title="A Macrophage and Dust"
            readout={({ raw }) => lengthOf(raw) + ' micrometres long'}
            controlLabel="Dust Particle Length"
            controlKey="cycleLength"
            controlMin={1}
            controlMax={30}
            controlInitial={4}
            controlDisplay={raw => lengthOf(raw) + ' micrometres'}
            control2={{
                label: 'Years of Exposure',
                key: 'cycleYears',
                min: 1,
                max: 40,
                initial: 10,
                display: raw => yearsOf(raw) + ' years',
            }}
            accent="rose"
            sky={['#fff1f2', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Does Air Quality Affect Breathing?"
            completeNote="The inflammation is the damage!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
