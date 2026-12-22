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

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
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
            // the alveolus, with the scarring thickening its wall as the years mount
            const cx = left + fullW * 0.42;
            const cy = artTop + 2 + artH * 0.45;
            const rad = Math.max(10, Math.min(fullW * 0.26, artH * 0.40, 62));
            const wall = Math.max(1.4, Math.min(1.4 + scar * 0.11, rad * 0.30));
            // An alveolus is a sac that OPENS onto an air duct and sits against its
            // neighbours; a bare circle is a bubble, and says neither. The mouth is
            // left open at the top with the duct walls running up out of it, and two
            // neighbouring sacs are arced in at the sides.
            ctx.strokeStyle = SCAR;
            ctx.lineWidth = wall;
            ctx.lineCap = 'round';
            const mouth = 0.62;                       // half-width of the opening, radians
            ctx.beginPath();
            ctx.arc(cx, cy, rad, -Math.PI / 2 + mouth, -Math.PI / 2 - mouth + Math.PI * 2);
            ctx.stroke();
            [-1, 1].forEach(sd => {
                ctx.beginPath();
                ctx.moveTo(cx + sd * Math.sin(mouth) * rad, cy - Math.cos(mouth) * rad);
                ctx.lineTo(cx + sd * Math.sin(mouth) * rad * 1.12, artTop + 4);
                ctx.stroke();
            });
            ctx.lineWidth = Math.max(1, wall * 0.5);
            [-1, 1].forEach(sd => {
                ctx.beginPath();
                // both arcs face THIS sac, so both are 1.5 radians wide: written the
                // other way round the right-hand one swept 2*PI - 1.5 and drew a whole
                // neighbouring bubble over the sac the lesson is about
                // 1.86 = 1 + 0.78 and a little: any closer and the neighbour's arc
                // curves INSIDE this sac and reads as detail within it
                ctx.arc(cx + sd * rad * 1.86, cy + rad * 0.22, rad * 0.78,
                    sd < 0 ? -1.0 : Math.PI - 1.0, sd < 0 ? 1.0 : Math.PI + 1.0);
                ctx.stroke();
            });

            // the macrophage, and the four steps of the loop it is somewhere inside
            const step = Math.floor((t / 1.6) % 4);     // engulf, fail, die, released
            const mr = Math.max(5, Math.min(rad * 0.46, 26));
            const alive = step < 2;
            if (alive) {
                ctx.fillStyle = CELL;
                macrophagePath(ctx, cx, cy, mr, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = CELL_INK;
                ctx.lineWidth = 1.2;
                if (enclosed) {
                    ctx.stroke();
                } else {
                    // wrapped and never closed: the membrane is drawn with a gap
                    macrophagePath(ctx, cx, cy, mr, 0.6, Math.PI * 2 - 0.6);
                    ctx.stroke();
                }
            } else if (step === 2) {
                // dying: the enzymes going out into the tissue
                ctx.strokeStyle = CELL_INK;
                ctx.lineWidth = 1.2;
                for (let k = 0; k < 8; k++) {
                    const a = (k / 8) * Math.PI * 2;
                    ctx.beginPath();
                    ctx.moveTo(cx + Math.cos(a) * mr * 0.8, cy + Math.sin(a) * mr * 0.8);
                    ctx.lineTo(cx + Math.cos(a) * mr * 1.5, cy + Math.sin(a) * mr * 1.5);
                    ctx.stroke();
                }
            }

            // THE PARTICLE. Same size on every pass, at every setting, for ever.
            ctx.fillStyle = GRAIN;
            const gl = Math.max(3, Math.min(len / MAC_UM * mr * 0.9, rad * 0.95));
            const gw = Math.max(2.4, Math.min(mr * 0.34, 8));
            if (enclosed) {
                ctx.beginPath();
                ctx.arc(cx, cy, Math.max(2.4, gw), 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(cx - gl / 2, cy - gw / 2, gl, gw);
            }

            const rowY = (i: number) => artBase + 13 + i * LBL;
            if (fit >= 1) {
                outlineText(ctx, enclosed ? 'the cell closes around it'
                    : 'too long to enclose',
                    safeRight / 2, rowY(0), 'bold 11px monospace',
                    enclosed ? CELL_INK : SCAR, 'center', safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, cycles + ' macrophages, one particle',
                    safeRight / 2, rowY(1), 'bold 11px monospace', MUTED, 'center', safeRight - 24);
            }
            if (fit >= 3) {
                outlineText(ctx, overloaded ? 'past overload: clearing stops'
                    : 'the clearing is holding',
                    safeRight / 2, rowY(2), 'bold 11px monospace',
                    overloaded ? SCAR : CELL_INK, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, years + ' years x ' + perYear + ' per year',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, scar + ' turns of repair',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', SCAR, 'center', safeRight - 30);

        fitText(ctx, cycles + ' cells, 1 particle', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'the grain never gets smaller', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, scar / 160)),
                caption: 'Collagen Laid Down',
                low: 'little collagen',
                high: 'much collagen',
                stops: ['#fecdd3', '#fcd34d', SCAR] as [string, string, string],
            },
            note: 'One alveolus, a macrophage in it, and a grain of dust inside the cell, '
                + 'running the loop: engulf, fail, die, release, be engulfed again. Over '
                + years + ' years that is ' + cycles + ' macrophages and one particle, unchanged.',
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
