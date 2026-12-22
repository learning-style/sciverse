import { LabCanvas, fitText, outlineText } from './LabCanvas';
import { drawCity } from './objects';
import type { LabScene } from './LabCanvas';

interface Props {
    state: Record<string, unknown>;
    onStateChange: (key: string, value: unknown) => void;
}

// A strip of map running downwind from the city, with the ozone drawn along it. The
// lesson's two findings are both built into the shape rather than asserted: the curve
// starts at the floor over the city, because fresh nitric oxide is destroying ozone
// there, and its hump sits at wind speed times build time, which the footers compute.
//
// The vertical scale is relative and the drawing says so -- the useful numbers here are
// the DISTANCE and the comparison between settings, not a concentration in parts per
// billion, which would need chemistry this level has not got.
const INK = '#0f172a';
const OZONE = '#047857';       // brightness 0.37
const PEAK = '#b45309';        // brightness 0.41
const CITY = '#475569';
const GROUND = '#d1fae5';
const CITY_FILL = '#e2e8f0';   // pale, the blocks themselves -- drawing only

const windOf = (dial: number): number => Math.max(5, Math.min(30, Math.round(dial / 5) * 5));
const hoursOf = (dial: number): number => Math.max(2, Math.min(4, Math.round(dial * 2) / 2));

export const L2C32PlumeLab = ({ state, onStateChange }: Props) => {
    const phase = (state.phase as string) || 'intro';

    const drawScene = ({ ctx, safeRight, t, raw, raw2, stageTop, stageBottom }: LabScene) => {
        const wind = windOf(raw);
        const hours = hoursOf(raw2);
        const peak = wind * hours;              // kilometres downwind
        const AXIS = 130;                       // km of map drawn
        // a slow wind spreads the same ozone through less air, so the hump is taller
        const height = Math.pow(15 / wind, 0.6);
        const close = peak <= 30;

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

        const xOf = (km: number) => left + Math.max(0, Math.min(1, km / AXIS)) * fullW;
        // rises from nothing at the source to a hump at the peak, then falls away
        const profile = (km: number) => {
            const u = km / peak;
            return u <= 0 ? 0 : height * u * Math.exp(1 - u);
        };
        const topVal = Math.max(1.0, height);
        // not 'v': that is a LabScene field, and naming a local after one is a fault
        const yOf = (val: number) => artBase - Math.max(0, Math.min(1, val / (topVal * 1.15))) * (artH - 4);

        if (roomy) {
            ctx.fillStyle = GROUND;
            ctx.fillRect(left, artBase - 4, fullW, 4);
            ctx.strokeStyle = CITY;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(left, artBase);
            ctx.lineTo(left + fullW, artBase);
            ctx.stroke();

            // The city the wind blows out of. It was three bare bars, which is a bar
            // chart rather than a town -- and the thing that matters here is that the
            // exhaust comes from somewhere, so the skyline carries a chimney. The
            // chimney stands 1.26 times the block height, so the height is capped
            // against the art rather than against the blocks.
            const cityW = Math.max(14, Math.min(fullW * 0.13, 76));
            const cityH = Math.max(6, Math.min(artH * 0.17, 44, (artH - 6) / 1.26));
            drawCity(ctx, left, artBase, cityW, cityH, CITY_FILL, CITY);

            // the ozone along the wind
            ctx.strokeStyle = OZONE;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            for (let k = 0; k <= 130; k++) {
                const km = (k / 130) * AXIS;
                const x = xOf(km), y = yOf(profile(km));
                if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // where the hump actually is
            if (peak <= AXIS) {
                ctx.strokeStyle = PEAK;
                ctx.lineWidth = 1.6;
                ctx.setLineDash([4, 3]);
                ctx.beginPath();
                ctx.moveTo(xOf(peak), yOf(profile(peak)));
                ctx.lineTo(xOf(peak), artBase);
                ctx.stroke();
                ctx.setLineDash([]);
            }

            // air travelling out of the city, at the dialled wind speed
            const f = (t * wind / 90) % 1;
            ctx.fillStyle = OZONE;
            ctx.beginPath();
            ctx.arc(left + f * fullW, artBase - 7, 2, 0, Math.PI * 2);
            ctx.fill();

            const rowY = (i: number) => artBase + 13 + i * LBL;
            if (fit >= 1) {
                outlineText(ctx, 'the city is on the left',
                    safeRight / 2, rowY(0), 'bold 11px monospace', CITY, 'center', safeRight - 24);
            }
            if (fit >= 2) {
                outlineText(ctx, 'lowest over the city',
                    safeRight / 2, rowY(1), 'bold 11px monospace', OZONE, 'center', safeRight - 24);
            }
            if (fit >= 3) {
                outlineText(ctx, close ? 'close in, and sharp' : 'far out, and flatter',
                    safeRight / 2, rowY(2), 'bold 11px monospace',
                    close ? PEAK : OZONE, 'center', safeRight - 24);
            }
        }

        outlineText(ctx, wind + ' km/h x ' + hours + ' h',
            safeRight / 2, stageBottom - 34, 'bold 12px monospace', INK, 'center', safeRight - 30);
        outlineText(ctx, 'peak at ' + peak + ' km downwind',
            safeRight / 2, stageBottom - 14, 'bold 12px monospace', PEAK, 'center', safeRight - 30);

        fitText(ctx, 'peak ' + peak + ' km downwind', safeRight / 2, 94, safeRight - 24, 16);
        fitText(ctx, 'the city reads lowest', safeRight / 2, 118, safeRight - 24, 13);

        return {
            meter: {
                fraction: Math.max(0, Math.min(1, (height - 0.6) / 1.1)),
                caption: 'How Sharp the Peak Is',
                low: 'far out, flat',
                high: 'close in, sharp',
                stops: ['#d1fae5', '#fcd34d', PEAK] as [string, string, string],
            },
            note: 'A strip of map running downwind from a city, with the ozone drawn along '
                + 'it: lowest over the traffic that made it, humped further out. '
                + wind + ' km/h for ' + hours + ' hours of building puts the peak '
                + peak + ' km away.',
        };
    };

    return (
        <LabCanvas
            title="Ozone Downwind of a City"
            readout={({ raw }) => 'Wind ' + windOf(raw) + ' km/h'}
            controlLabel="Wind Speed"
            controlKey="plumeWind"
            controlMin={5}
            controlMax={30}
            controlInitial={15}
            controlDisplay={raw => windOf(raw) + ' km/h'}
            control2={{
                label: 'Hours of Sunlight to Build',
                key: 'plumeHours',
                min: 2,
                max: 4,
                initial: 3,
                step: 0.5,
                display: raw => hoursOf(raw) + ' hours',
            }}
            accent="emerald"
            sky={['#ecfdf5', '#f8fafc']}
            completeTitle="Level 2 Complete!"
            completeSubtitle="How Does Air Quality Affect Breathing?"
            completeNote="The city makes it, the country breathes it!"
            phase={phase}
            onStateChange={onStateChange}
            drawScene={drawScene}
        />
    );
};
