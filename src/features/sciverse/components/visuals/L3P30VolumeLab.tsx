import { LabCanvas, fitText, outlineText } from './LabCanvas';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// One idea, and the geometry has to carry it: the apparent volume is bigger than the
// patient. So the stage is a row of slots EACH ONE BODY WIDE -- 70 litres -- and the
// shaded length is the apparent volume at that same scale. The first slot is outlined
// heavily and named as the patient, so the comparison needs no caption to be believed:
// seven slots shaded against one slot outlined is the whole lesson.
//
// Drawing it any other way loses the point. A bar against an axis would make 500 L look
// like a number rather than an absurdity, and the absurdity IS the discovery.
const BODY_L = 70;             // a 70 kg adult, mostly water
const SLOTS = 11;              // 1500 / 2 = 750 L = 10.7 bodies, so eleven is the cap
const INK = '#0f172a';
const VOL = '#4338ca';         // brightness 0.30 -- safe for text
const VOLFILL = '#c7d2fe';     // pale, drawing only
const MUTED = '#475569';       // brightness 0.33
const WARN = '#b45309';        // brightness 0.41

const doseOf = (dial: number): number => Math.max(250, Math.min(1500, Math.round(dial / 250) * 250));
const concOf = (dial: number): number => Math.max(2, Math.min(20, Math.round(dial)));

export const L3P30VolumeLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const dose = doseOf(raw);
        const conc = concOf(raw2);
        const vd = dose / conc;
        const bodies = vd / BODY_L;
        const held = vd <= 20;
        const inside = vd <= BODY_L;

        const artTop = stageTop + 18;
        const artBottom = stageBottom - 52;
        const LBL = 15;
        const left = 26;
        const fullW = Math.max(80, safeRight - 52);
        // A stage shorter than this cannot hold a drawing at all, and a floored
        // dimension would overrun it rather than shrink into it -- the mistake logged
        // nine times in CLAUDE.md. So draw nothing and let the footers carry the lab.
        const band = artBottom - artTop;
        const roomy = band >= 24;
        // Derive the number of label rows from the height, never assume it, and drop
        // from the bottom up -- the verdict row goes first because the meter carries it.
        const fit = roomy ? Math.max(0, Math.min(3, Math.floor((band - 24) / LBL))) : 0;
        // Floor LOW and cap by what is left. A comfortable-looking minimum here has
        // overrun a phone stage in six labs across three Big Ideas.
        const artH = Math.max(2, band - fit * LBL - 4);

        const gap = 2;
        const slotW = Math.max(3, (fullW - (SLOTS - 1) * gap) / SLOTS);
        const slotH = Math.max(2, Math.min(artH - 4, 150));
        const slotY = artTop + 2 + (artH - slotH) / 2;
        const slotX = (i: number) => left + i * (slotW + gap);

        if (roomy) {
        // the empty slots: eleven bodies' worth of room to be absurd in
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#cbd5e1';
        for (let i = 0; i < SLOTS; i++) {
            ctx.strokeRect(slotX(i), slotY, slotW, slotH);
        }

        // the apparent volume, shaded across whole slots and a part slot
        ctx.fillStyle = VOLFILL;
        let remaining = bodies;
        for (let i = 0; i < SLOTS && remaining > 0; i++) {
            const share = Math.min(1, remaining);
            ctx.fillRect(slotX(i), slotY + slotH * (1 - share), slotW, slotH * share);
            remaining -= share;
        }
        ctx.strokeStyle = VOL;
        ctx.lineWidth = 1.4;
        for (let i = 0; i < Math.ceil(bodies) && i < SLOTS; i++) {
            ctx.strokeRect(slotX(i), slotY, slotW, slotH);
        }

        // the reference: slot one is the patient, at the same scale as everything else
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.4;
        ctx.strokeRect(slotX(0), slotY, slotW, slotH);

        // a travelling mark along the shaded length, so the eye is pulled across it
        const span = Math.min(SLOTS, bodies) * (slotW + gap);
        const march = (t * 26) % Math.max(10, span);
        ctx.fillStyle = VOL;
        ctx.beginPath();
        ctx.arc(left + march, slotY + slotH + 4, 1.8, 0, Math.PI * 2);
        ctx.fill();

        const rowY = (i: number) => slotY + slotH + 14 + i * LBL;
        if (fit >= 1) {
            outlineText(ctx, 'one slot is the patient, 70 L', safeRight / 2, rowY(0),
                'bold 11px monospace', INK, 'center', safeRight - 24);
        }
        if (fit >= 2) {
            outlineText(ctx, 'shaded: ' + bodies.toFixed(1) + ' bodies',
                safeRight / 2, rowY(1), 'bold 11px monospace', VOL, 'center', safeRight - 24);
        }
        if (fit >= 3) {
            outlineText(ctx, held ? 'held in the blood'
                : inside ? 'inside the body, so far'
                    : 'almost all of it has left',
                safeRight / 2, rowY(2), 'bold 11px monospace',
                inside ? MUTED : WARN, 'center', safeRight - 24);
        }
        }

        // the division itself, long form, with every number named and united
        outlineText(ctx, dose.toLocaleString() + ' ug / ' + conc + ' ug per L',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'apparent volume = ' + Math.round(vd).toLocaleString() + ' L',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace',
            inside ? VOL : WARN, 'center', safeRight - 30);

        fitText(ctx, bodies.toFixed(1) + ' whole bodies', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, inside ? 'the patient could hold this'
            : 'too big for the patient', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, vd / 750)),
                caption: 'Apparent Volume',
                low: 'in the blood',
                high: 'in the tissues',
                stops: ['#e0e7ff', VOLFILL, VOL] as [string, string, string],
            },
            note: 'Each slot holds 70 litres, the whole patient, and the shaded length is '
                + 'the volume the dose behaves as if it had. '
                + dose.toLocaleString() + ' ug measured at ' + conc + ' ug per L is '
                + Math.round(vd).toLocaleString() + ' L, or ' + bodies.toFixed(1) + ' bodies.',
        };
    };

    return (
        <LabCanvas
            title="The Volume That Cannot Exist"
            readout={({ raw }) => doseOf(raw).toLocaleString() + ' ug injected'}
            controlLabel="Dose Injected"
            controlKey="volumeDose"
            controlMin={250}
            controlMax={1500}
            controlInitial={1000}
            controlDisplay={raw => doseOf(raw).toLocaleString() + ' ug'}
            control2={{
                label: 'Blood Concentration Measured',
                key: 'volumeConc',
                min: 2,
                max: 20,
                initial: 2,
                display: raw => concOf(raw) + ' ug per L',
            }}
            accent="indigo"
            sky={['#eef2ff', '#f8fafc']}
            completeTitle="Level 3 Complete!"
            completeSubtitle="How Do Medicines Reach the Right Place?"
            completeNote="An impossible volume is a measurement!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
