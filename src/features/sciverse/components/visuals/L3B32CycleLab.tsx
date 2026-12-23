import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { macrophagePath } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// One alveolus with a macrophage in it and a particle inside the cell, and the loop
// running: engulf, fail, die, release, be engulfed again. The particle is drawn at the
// same size on every pass, because the whole lesson is that it is never consumed -- there
// is no dial setting at which it gets smaller, and the counters only ever climb.
//
// The length dial decides whether the cell can close around it at all. A macrophage is
// about 15 micrometres, so a longer fibre is wrapped and never enclosed, and the enzymes
// leak continuously instead of once per death. Shape, not quantity.
const MAC_UM = 15;             // a macrophage is about 15 micrometres across
const INK = '#0f172a';
const CELL = '#fecdd3';        // pale, the macrophage body
const CELL_INK = '#9f1239';    // brightness 0.25
const GRAIN = '#475569';       // brightness 0.33
const SCAR = '#b45309';        // brightness 0.41 -- the collagen
const MUTED = '#475569';

const lengthOf = (dial: number): number => Math.max(1, Math.min(30, Math.round(dial)));
const yearsOf = (dial: number): number => Math.max(1, Math.min(40, Math.round(dial)));

export const L3B32CycleLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    // no `t`: the four stations are all on screen at once now, so nothing animates --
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
        const fit = roomy ? Math.max(0, Math.min(3, Math.floor((band - 24) / LBL))) : 0;
        const artH = Math.max(2, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        if (roomy) {
            // THE LOOP, DRAWN AS A LOOP. A reader said this lab was not explained by its
            // picture, and a still frame proved them right: one cell, one dot, and a wall
            // that thickens too slowly to notice. The whole lesson is a cycle -- engulf,
            // fail, die and spill, hand the grain back -- and a cycle animated through
            // one cell over sixteen seconds is invisible to anyone who glances.
            //
            // So all four stations are on screen at once, left to right, with a return
            // arrow under them. The grain is drawn at the SAME size and shape at every
            // station, including inside the cell that is bursting, which is the lesson's
            // central fact made true by construction rather than claimed in a caption.
            const panelW = fullW / 4;
            const iconR = Math.max(6, Math.min(panelW * 0.30, artH * 0.20, 32));
            const iconY = artTop + 4 + iconR;
            const labelled = panelW >= 54 && artH >= 96;
            const cxOf = (k: number) => left + panelW * (k + 0.5);

            // the grain: one size, one shape, every station -- never consumed
            const gw = Math.max(2.2, Math.min(iconR * 0.30, 7));
            const gl = Math.max(gw, Math.min(len / MAC_UM * iconR * 0.95, iconR * 2.6));
            const grain = (gx: number, gy: number) => {
                ctx.fillStyle = GRAIN;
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
            grain(cxOf(0), iconY);

            cell(cxOf(1), enclosed);
            ctx.strokeStyle = SCAR;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(cxOf(1) - iconR * 0.52, iconY - iconR * 0.42, iconR * 0.30, 0, Math.PI * 2);
            ctx.stroke();
            grain(cxOf(1), iconY);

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
            grain(cxOf(2), iconY);

            // 4: the grain, alone, exactly as it started
            grain(cxOf(3), iconY);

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
            const backY = Math.min(iconY + iconR + (labelled ? 26 : 12), artBase - 4);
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
                        k === 2 ? CELL_INK : MUTED, 'center', panelW - 4);
                });
            }

            // the alveolus this happens in, with the collagen thickening its wall --
            // drawn under the loop where there is room for it, as the locator
            // The alveolus the loop runs inside, carrying the collagen on its wall. Its
            // duct walls are left off here: at locator size they ran up THROUGH the
            // return arrow and the sac read as a balloon tied to it. The mouth gap alone
            // still says sac, and the wall is what this drawing is for.
            const alvR = Math.min((artBase - backY - 18) * 0.42, fullW * 0.10, 38);
            if (alvR >= 13) {
                const acx = left + fullW / 2;
                const acy = backY + 16 + alvR;
                const wall = Math.max(1.6, Math.min(1.6 + scar * 0.13, alvR * 0.40));
                ctx.strokeStyle = SCAR;
                ctx.lineWidth = wall;
                const mouth = 0.5;
                ctx.beginPath();
                ctx.arc(acx, acy, alvR, -Math.PI / 2 + mouth, -Math.PI / 2 - mouth + Math.PI * 2);
                ctx.stroke();
            }

            const rowY = (i: number) => artBase + 13 + i * LBL;
            if (fit >= 1) {
                // 'closes around it' and 'too long to enclose' both leave a reader to
                // supply the noun. Say the grain, in both branches.
                outlineText(ctx, enclosed ? 'the cell closes around the grain'
                    : 'the grain is too long to enclose',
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

        // 'particle' here against 'grain' everywhere else is two names for one thing
        fitText(ctx, cycles + ' cells, 1 grain', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'the grain never gets smaller', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, scar / 160)),
                caption: 'Stiff Collagen on the Wall',
                low: 'little collagen',
                high: 'cannot expand now',
                stops: ['#fecdd3', '#fcd34d', SCAR] as [string, string, string],
            },
            // the opening clause has to stand on its own past ORIENT_MIN, and 'The whole
            // loop at once' ended at its colon 3 characters short of it
            note: 'One cycle, step by step, left to right: a macrophage engulfs the '
                + 'grain, finds no enzyme for it, dies and spills its acid, and hands the '
                + 'same grain on. Over ' + years + ' years that is ' + cycles
                + ' macrophages and one grain.',
        };
    };

    return (
        <LabCanvas
            title="A Macrophage and a Dust Grain"
            readout={({ raw }) => 'Particle ' + lengthOf(raw) + ' micrometres long'}
            controlLabel="Particle Length"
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
