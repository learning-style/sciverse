import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// The end of a sorting belt seen from the side, with the floor marked in centimetres.
// An eddy-current separator throws every piece; aluminium lands 70-120 cm out and the
// junk lands in a band of its own, and the DIVIDER is the wall the reader moves. Both
// of L2P35's dials are read off this one wall, so the picture makes the lesson's claim
// true by construction: the two bands and one divider are all there is.
const TOTAL = 1000;            // kg of mixed waste reaching the separator
const TARGET = 100;            // kg of it that is aluminium
const SELLS = 95;             // the purity a buyer wants, in whole per cent
const AL_LO = 70;              // where aluminium starts landing, cm
const AL_HI = 120;             // where it stops
const SPAN = 50;               // both bands are 50 cm wide
const FAR = 132;               // the far edge of the drawn floor, cm
const INK = '#0f172a';
const METAL = '#4338ca';       // brightness 0.30 -- the aluminium band
const METAL_PALE = '#c7d2fe';
const JUNK = '#b45309';        // brightness 0.41 -- the junk band
const JUNK_PALE = '#fed7aa';
const BELT = '#475569';        // brightness 0.33
const OK = '#15803d';          // brightness 0.35

const junkLoOf = (dial: number): number => Math.max(0, Math.min(70, Math.round(dial / 5) * 5));
const cutOf = (dial: number): number => Math.max(50, Math.min(120, Math.round(dial / 5) * 5));
const overlapOf = (dial: number): number => Math.max(0, junkLoOf(dial) + SPAN - AL_LO);

export const L3P35DividerLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const junkLo = junkLoOf(raw);
        const junkHi = junkLo + SPAN;
        const cut = cutOf(raw2);
        const overlap = Math.max(0, junkHi - AL_LO);

        // Round to the kilograms the canvas prints, THEN divide, so a reader who checks
        // the arithmetic on screen gets the answer on screen.
        const got = Math.round(TARGET * Math.max(0, Math.min(1, (AL_HI - cut) / SPAN)));
        const junk = Math.round((TOTAL - TARGET) * Math.max(0, Math.min(1, (junkHi - cut) / SPAN)));
        const bale = got + junk;
        const shown = bale > 0 ? Math.round((got / bale) * 100) : 0;
        const dead = overlap >= SPAN;   // the two bands lie on top of one another
        const sells = bale > 0 && shown >= SELLS;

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
        const xAt = (cm: number) => left + fullW * (cm / FAR);

        // Everything is derived from the band that is left and built from the FLOOR
        // UPWARDS, so a short stage shrinks the bands instead of pushing the drawing
        // off the top. The first render put the whole picture in the bottom third of
        // the stage and had three labels on top of one another.
        const avail = artBase - artTop - 4;
        const drawable = roomy && avail >= 40;
        if (drawable) {
            const tight = avail < 110;
            const baleRoom = tight ? 6 : 20;
            const labelGap = 16;
            // 18 is held back for the aluminium label above the top band. Without
            // it a phone stage spent everything on the bands and left the band the
            // lesson is about as the only unlabelled thing on the screen.
            const barH = Math.max(5, Math.min(avail * 0.24, 60,
                (avail - baleRoom - 8 - labelGap - 18) / 2));
            const floorY = artBase - baleRoom;
            const junkY = floorY - 8 - barH;
            const alY = junkY - labelGap - barH;
            const roomAbove = alY - artTop;

            // the floor, with the bale's end of it shaded
            ctx.fillStyle = '#f1f5f9';
            ctx.fillRect(xAt(cut), floorY, Math.max(0, xAt(FAR) - xAt(cut)), 8);
            ctx.strokeStyle = BELT;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(left, floorY);
            ctx.lineTo(xAt(FAR), floorY);
            ctx.stroke();

            // the two landing bands. What lies PAST the divider is solid -- it is going
            // into the bale -- and what lies short of it is pale. Pieces are marked
            // along each band so it reads as where things landed, not as a bar chart.
            const drawBand = (lo: number, hi: number, y: number, solid: string, pale: string) => {
                const keptFrom = Math.max(lo, Math.min(hi, cut));
                ctx.fillStyle = pale;
                ctx.fillRect(xAt(lo), y, Math.max(0, xAt(keptFrom) - xAt(lo)), barH);
                ctx.fillStyle = solid;
                ctx.fillRect(xAt(keptFrom), y, Math.max(0, xAt(hi) - xAt(keptFrom)), barH);
                ctx.strokeStyle = solid;
                ctx.lineWidth = 1.2;
                ctx.strokeRect(xAt(lo), y, Math.max(1, xAt(hi) - xAt(lo)), barH);
                const pw = Math.max(3, Math.min(barH * 0.34, 9));
                for (let i = 0; i < 6; i++) {
                    const cm = lo + (SPAN * (i + 0.5)) / 6;
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(xAt(cm) - pw / 2, y + barH / 2 - pw / 2, pw, pw);
                    ctx.strokeStyle = solid;
                    ctx.lineWidth = 0.9;
                    ctx.strokeRect(xAt(cm) - pw / 2, y + barH / 2 - pw / 2, pw, pw);
                }
            };
            drawBand(junkLo, junkHi, junkY, JUNK, JUNK_PALE);
            drawBand(AL_LO, AL_HI, alY, METAL, METAL_PALE);

            // the divider: an upright wall standing on the floor, through both bands
            const wallTop = roomAbove >= 38 ? alY - 14 : alY - 6;
            ctx.strokeStyle = INK;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(xAt(cut), floorY + 8);
            ctx.lineTo(xAt(cut), wallTop);
            ctx.stroke();

            // the end of the belt, its magnet drum, and the two throws, so the bands
            // read as landing places rather than as bars
            if (roomAbove >= 62) {
                const drumR = Math.max(5, Math.min(avail * 0.06, 13));
                const drumCy = alY - 44;
                ctx.strokeStyle = BELT;
                ctx.lineWidth = 2.4;
                ctx.beginPath();
                ctx.moveTo(left - 2, drumCy - drumR);
                ctx.lineTo(xAt(0) + drumR, drumCy - drumR);
                ctx.stroke();
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.arc(xAt(0) + drumR, drumCy, drumR, 0, Math.PI * 2);
                ctx.stroke();
                ctx.lineWidth = 1.1;
                ctx.setLineDash([4, 4]);
                ([[AL_LO + SPAN / 2, alY, METAL], [junkLo + SPAN / 2, junkY, JUNK]] as
                    [number, number, string][]).forEach(([cm, y, col]) => {
                    ctx.strokeStyle = col;
                    ctx.beginPath();
                    ctx.moveTo(xAt(0) + drumR * 2, drumCy);
                    ctx.bezierCurveTo(xAt(cm) * 0.5 + xAt(0) * 0.5, drumCy - 18,
                        xAt(cm), drumCy + 4, xAt(cm), y - 2);
                    ctx.stroke();
                });
                ctx.setLineDash([]);
            }

            if (roomAbove >= 18) {
                outlineText(ctx, 'aluminium ' + AL_LO + '-' + AL_HI + ' cm',
                    xAt((AL_LO + AL_HI) / 2), alY - 5, 'bold 11px monospace', METAL,
                    'center', fullW * 0.46);
            }
            if (roomAbove >= 38) {
                // clamped, because at 120 cm a centred 'divider 120 cm' runs past
                // safeRight on a 320px phone -- 240 of the 9,450 swept settings
                outlineText(ctx, 'divider ' + cut + ' cm',
                    Math.max(left + 46, Math.min(xAt(cut), safeRight - 50)), alY - 24,
                    'bold 11px monospace', INK, 'center', fullW * 0.38);
            }
            outlineText(ctx, 'junk ' + junkLo + '-' + junkHi + ' cm',
                xAt((junkLo + junkHi) / 2), junkY - 5, 'bold 11px monospace',
                JUNK, 'center', fullW * 0.42);
            if (!tight) {
                outlineText(ctx, 'the bale', xAt(FAR) - 4, floorY + 16,
                    'bold 11px monospace', sells ? OK : JUNK, 'right', fullW * 0.30);
            }

            if (fit >= 1) {
                outlineText(ctx, dead ? 'the divider changes nothing'
                    : bale === 0 ? 'nothing lands in the bale'
                    : sells ? 'clean enough to sell' : 'under 95%: the bale is rejected',
                    safeRight / 2, artBase + 13, 'bold 11px monospace',
                    sells ? OK : JUNK, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, 'aluminium ' + got + ' of 100 kg',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'junk ' + junk + ' kg: bale ' + shown + '%',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            sells ? OK : JUNK, 'center', safeRight - 30);

        fitText(ctx, overlap + ' cm of overlap', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'one wall sets both numbers', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, shown / 100)),
                caption: 'Aluminium in the Bale',
                low: 'mostly junk',
                high: 'clean aluminium',
                stops: ['#fed7aa', '#fcd34d', OK] as [string, string, string],
            },
            note: 'The end of a sorting belt seen from the side: the magnet drum throws '
                + 'every piece and the floor is marked in centimetres. Aluminium lands '
                + '70 to 120 cm out, the junk in its own band, and the divider decides '
                + 'the bale.',
        };
    };

    return (
        <LabCanvas
            title="A Divider on a Sorting Belt"
            readout={({ raw }) => overlapOf(raw) === 0 ? 'the two bands do not overlap'
                : overlapOf(raw) + ' cm of overlap'}
            controlLabel="How Far the Junk Flies"
            controlKey="dividerJunk"
            controlMin={0}
            controlMax={70}
            controlInitial={40}
            controlStep={5}
            controlDisplay={raw => 'lands ' + junkLoOf(raw) + '-' + (junkLoOf(raw) + SPAN) + ' cm'}
            control2={{
                label: 'Where the Divider Goes',
                key: 'dividerCut',
                min: 50,
                max: 120,
                initial: 90,
                step: 5,
                display: raw => cutOf(raw) + ' cm out',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Can We Turn Waste Into Resources?"
            completeNote="The overlap decides, not the machine!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
