import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// One hundred dots in a 10 x 10 grid, one for each breath taken in the room. The dark
// ones have already been inside somebody else.
//
// Counting rather than measuring is deliberate. The share runs from 0 to 6.5%, and a
// share that small drawn as a length is a hairline -- the same trap L3B21 fell into with
// its 1% fall in ATP. With exactly 100 dots the share IS the count: 800 ppm is one dot,
// 2,000 ppm is four, and the learner reads the arithmetic off the screen instead of
// trusting a bar.
const PALE = '#bae6fd';        // air from outdoors
const THEIRS = '#1e3a8a';      // air that has been through a person
const INK = '#1e293b';
const ROOM = '#64748b';
const OUT = 420;               // ppm, outdoor air -- measured, not assumed
const BREATH = 40000;          // ppm, air leaving human lungs
const RATE = 8;                // litres a minute, sitting still

const co2Of = (dial: number): number => Math.max(420, Math.min(3000, Math.round(dial / 20) * 20));
const minsOf = (dial: number): number => Math.max(5, Math.min(120, Math.round(dial / 5) * 5));

export const L2P29AirLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const co2 = co2Of(raw);
        const mins = minsOf(raw2);
        const excess = co2 - OUT;
        const share = excess / BREATH;                 // ppm over ppm cancels to a share
        const litres = share * RATE * mins;
        const dark = Math.round(share * 100);          // one dot is one breath in a hundred

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        const band = Math.max(8, artBottom - artTop);
        // rows come out of the height available, dropped from the bottom up
        const fit = Math.max(0, Math.min(2, Math.floor((band - 24) / LBL)));
        const artH = Math.max(12, band - fit * LBL - 4);
        const artBase = artTop + 2 + artH;

        // ---- the room, with a window on the right the air can leave through
        ctx.strokeStyle = ROOM;
        ctx.lineWidth = 1.4;
        ctx.strokeRect(left, artTop + 2, fullW, artH);
        const openness = Math.max(0, Math.min(1, (3000 - co2) / 2580));
        const winH = Math.max(4, artH * 0.3 * openness);
        if (winH > 5) {
            ctx.strokeStyle = PALE;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(left + fullW, artTop + 2 + artH * 0.2);
            ctx.lineTo(left + fullW, artTop + 2 + artH * 0.2 + winH);
            ctx.stroke();
        }

        // ---- the hundred dots, in a 10 x 10 grid filling the room
        const cols = 10;
        const rows = 10;
        const padX = Math.max(6, fullW * 0.08);
        const padY = Math.max(6, artH * 0.1);
        const gw = (fullW - padX * 2) / cols;
        const gh = (artH - padY * 2) / rows;
        const r = Math.max(1.2, Math.min(gw, gh) * 0.3);
        for (let k = 0; k < cols * rows; k++) {
            const cx = left + padX + gw * (k % cols) + gw / 2;
            const cy = artTop + 2 + padY + gh * Math.floor(k / cols) + gh / 2;
            const drift = Math.sin(t * 0.8 + k * 0.4) * Math.min(1.6, gh * 0.12);
            const mine = k < dark;
            ctx.fillStyle = mine ? THEIRS : PALE;
            ctx.beginPath();
            ctx.arc(cx, cy + drift, mine ? r * 1.35 : r, 0, Math.PI * 2);
            ctx.fill();
        }

        // ---- labels, each inside the thing it names
        const rowY = (i: number) => artBase + 12 + i * LBL;
        if (fit >= 1) {
            outlineText(ctx, dark + ' of 100 breaths were theirs', safeRight / 2, rowY(0),
                'bold 11px monospace', THEIRS, 'center', safeRight - 24);
        }
        if (fit >= 2) {
            outlineText(ctx, winH > 5 ? 'a window open on the right' : 'no fresh air coming in',
                safeRight / 2, rowY(1), 'bold 11px monospace', ROOM, 'center', safeRight - 24);
        }

        outlineText(ctx, co2 + ' - 420 = ' + excess + ' ppm',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, excess + ' / 40,000 = ' + (share * 100).toFixed(2) + '%',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', THEIRS, 'center', safeRight - 30);

        fitText(ctx, (share * 100).toFixed(2) + '% of each breath', safeRight / 2, 94,
            safeRight - 24, 16);
        fitText(ctx, 'Each dot is one breath', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, share / 0.065)),
                caption: 'Air That Came From Lungs',
                low: 'outdoors: none',
                high: 'a sealed bus',
                stops: [PALE, '#60a5fa', THEIRS] as [string, string, string],
            },
            note: 'One hundred dots, one for each breath you take in this room: the dark ones have'
                + ' already been inside somebody else. At ' + co2 + ' ppm that is ' + dark
                + ' of them, and ' + litres.toFixed(1) + ' litres over ' + mins + ' minutes.',
        };
    };

    return (
        <LabCanvas
            title="What a Monitor Really Tells You"
            readout={({ raw }) => co2Of(raw) + ' ppm on the wall'}
            controlLabel="Room Carbon Dioxide"
            controlKey="p29Co2"
            controlMin={420}
            controlMax={3000}
            controlInitial={2000}
            controlDisplay={raw => co2Of(raw) + ' ppm'}
            control2={{
                label: 'Minutes in the Room',
                key: 'p29Minutes',
                min: 5,
                max: 120,
                initial: 60,
                display: raw => minsOf(raw) + ' min',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 2 Physics Complete!"
            completeSubtitle="How Do Diseases Spread and Stop?"
            completeNote="A contact has a size!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
