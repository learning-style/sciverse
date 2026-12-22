// Silhouettes of the things the lessons are actually about.
//
// Organs so far, and a length of sewer: whatever a lesson names and a lab would
// otherwise draw as a rectangle.
//
// A lab that draws a liver as a grey vertical line labelled "liver" has told a reader
// who already knows the lesson what they already knew, and told everybody else nothing.
// These are the real objects, simplified to what survives at 40 pixels: a liver has two
// lobes and a notch, a stomach has an inlet at the top and a narrow outlet at the side,
// an intestine is one tube folded back on itself.
//
// Every one takes a centre and a box to fit, so a scene can size it from the stage
// rather than pinning it at a fixed number of pixels, and every one takes its own fill
// and ink so a lab keeps its accent. None of them print any words: a label is the
// caller's business, because only the lesson knows which word it has defined.

type Ctx = CanvasRenderingContext2D;

const paint = (ctx: Ctx, fill: string, ink: string, lw: number) => {
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = lw;
    ctx.stroke();
};

/** The liver: a wide wedge, the big right lobe, and the notch between the two lobes. */
export const drawLiver = (ctx: Ctx, cx: number, cy: number, w: number, h: number,
    fill: string, ink: string) => {
    const x = cx - w / 2;
    const y = cy - h / 2;
    ctx.beginPath();
    ctx.moveTo(x, y + h * 0.45);
    ctx.bezierCurveTo(x + w * 0.10, y + h * 0.08, x + w * 0.45, y - h * 0.02, x + w * 0.72, y + h * 0.08);
    ctx.bezierCurveTo(x + w * 0.92, y + h * 0.16, x + w, y + h * 0.40, x + w * 0.96, y + h * 0.62);
    ctx.bezierCurveTo(x + w * 0.90, y + h * 0.88, x + w * 0.72, y + h, x + w * 0.56, y + h * 0.94);
    ctx.lineTo(x + w * 0.51, y + h * 0.52);
    ctx.lineTo(x + w * 0.42, y + h * 0.92);
    ctx.bezierCurveTo(x + w * 0.28, y + h * 0.88, x + w * 0.08, y + h * 0.74, x, y + h * 0.45);
    ctx.closePath();
    paint(ctx, fill, ink, Math.max(1, w * 0.02));
};

/** The stomach: the pouch, the tube coming in at the top, the outlet at the side. */
export const drawStomach = (ctx: Ctx, cx: number, cy: number, w: number, h: number,
    fill: string, ink: string) => {
    const x = cx - w / 2;
    const y = cy - h / 2;
    const lw = Math.max(1, w * 0.03);
    ctx.lineCap = 'round';
    // the oesophagus arriving, and the outlet leaving -- both drawn first, so the
    // pouch is painted over their ends and they read as joined rather than stuck on
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(2, w * 0.10);
    ctx.beginPath();
    ctx.moveTo(x + w * 0.38, y - h * 0.22);
    ctx.lineTo(x + w * 0.38, y + h * 0.12);
    ctx.moveTo(x + w * 0.90, y + h * 0.52);
    ctx.lineTo(x + w * 1.18, y + h * 0.52);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + w * 0.28, y + h * 0.02);
    ctx.bezierCurveTo(x - w * 0.02, y + h * 0.32, x, y + h * 0.86, x + w * 0.38, y + h * 0.98);
    ctx.bezierCurveTo(x + w * 0.68, y + h * 1.08, x + w * 0.96, y + h * 0.84, x + w * 0.96, y + h * 0.46);
    ctx.lineTo(x + w * 0.78, y + h * 0.42);
    ctx.bezierCurveTo(x + w * 0.76, y + h * 0.58, x + w * 0.58, y + h * 0.56, x + w * 0.46, y + h * 0.42);
    ctx.bezierCurveTo(x + w * 0.38, y + h * 0.32, x + w * 0.44, y + h * 0.18, x + w * 0.52, y + h * 0.02);
    ctx.closePath();
    paint(ctx, fill, ink, lw);
};

/**
 * The small intestine: one tube folded back on itself, which is the only thing about
 * its shape a reader needs. Returns the point the tube ends at, so a caller can join
 * whatever comes next to it rather than guessing.
 */
export const drawIntestine = (ctx: Ctx, x: number, y: number, w: number, h: number,
    ink: string, bore: number, rows: number): [number, number] => {
    const n = Math.max(1, Math.round(rows));
    const dy = h / n;
    const turn = Math.min(dy / 2, w / 2);
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1.5, bore);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    let endX = x;
    let endY = y;
    for (let r = 0; r < n; r++) {
        const yy = y + dy * r + dy / 2;
        const rightwards = r % 2 === 0;
        const from = rightwards ? x : x + w;
        const to = rightwards ? x + w - turn : x + turn;
        if (r === 0) ctx.moveTo(from, yy);
        ctx.lineTo(to, yy);
        if (r < n - 1) {
            ctx.arc(to, yy + turn, turn, -Math.PI / 2, Math.PI / 2, !rightwards);
        }
        endX = to;
        endY = yy;
    }
    ctx.stroke();
    return [endX, endY];
};

/** The lungs: the windpipe, where it forks, and a lobe on each side. */
export const drawLungs = (ctx: Ctx, cx: number, cy: number, w: number, h: number,
    fill: string, ink: string) => {
    const x = cx - w / 2;
    const y = cy - h / 2;
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1.6, w * 0.06);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, y);
    ctx.lineTo(cx, y + h * 0.30);
    ctx.moveTo(cx, y + h * 0.30);
    ctx.lineTo(x + w * 0.26, y + h * 0.46);
    ctx.moveTo(cx, y + h * 0.30);
    ctx.lineTo(x + w * 0.74, y + h * 0.46);
    ctx.stroke();

    const lobe = (left: boolean) => {
        const sx = left ? x + w * 0.30 : x + w * 0.70;
        const dir = left ? -1 : 1;
        ctx.beginPath();
        ctx.moveTo(sx, y + h * 0.26);
        ctx.bezierCurveTo(sx + dir * w * 0.34, y + h * 0.34,
            sx + dir * w * 0.36, y + h * 0.82, sx + dir * w * 0.16, y + h * 0.98);
        ctx.bezierCurveTo(sx + dir * w * 0.04, y + h * 1.02,
            sx - dir * w * 0.02, y + h * 0.74, sx, y + h * 0.26);
        ctx.closePath();
        paint(ctx, fill, ink, Math.max(1, w * 0.02));
    };
    lobe(true);
    lobe(false);
};

/** The heart: the muscle tapering to its apex, with the great vessels on top. */
export const drawHeart = (ctx: Ctx, cx: number, cy: number, w: number, h: number,
    fill: string, ink: string) => {
    const x = cx - w / 2;
    const y = cy - h / 2;
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1.6, w * 0.07);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.30, y + h * 0.18);
    ctx.lineTo(x + w * 0.26, y - h * 0.10);
    ctx.moveTo(x + w * 0.54, y + h * 0.10);
    ctx.bezierCurveTo(x + w * 0.56, y - h * 0.18, x + w * 0.88, y - h * 0.14, x + w * 0.84, y + h * 0.18);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + w * 0.18, y + h * 0.32);
    ctx.bezierCurveTo(x + w * 0.22, y + h * 0.06, x + w * 0.56, y, x + w * 0.72, y + h * 0.14);
    ctx.bezierCurveTo(x + w * 0.94, y + h * 0.30, x + w * 0.98, y + h * 0.56, x + w * 0.80, y + h * 0.74);
    ctx.bezierCurveTo(x + w * 0.64, y + h * 0.90, x + w * 0.46, y + h * 1.02, x + w * 0.30, y + h * 0.98);
    ctx.bezierCurveTo(x + w * 0.18, y + h * 0.84, x + w * 0.10, y + h * 0.56, x + w * 0.18, y + h * 0.32);
    ctx.closePath();
    paint(ctx, fill, ink, Math.max(1, w * 0.025));
};

/** A tablet, seen edge on: the capsule shape, with a scored line across it. */
export const drawTablet = (ctx: Ctx, cx: number, cy: number, w: number, h: number,
    fill: string, ink: string) => {
    const r = Math.min(h / 2, w / 2);
    ctx.beginPath();
    ctx.moveTo(cx - w / 2 + r, cy - h / 2);
    ctx.arcTo(cx + w / 2, cy - h / 2, cx + w / 2, cy + h / 2, r);
    ctx.arcTo(cx + w / 2, cy + h / 2, cx - w / 2, cy + h / 2, r);
    ctx.arcTo(cx - w / 2, cy + h / 2, cx - w / 2, cy - h / 2, r);
    ctx.arcTo(cx - w / 2, cy - h / 2, cx + w / 2, cy - h / 2, r);
    ctx.closePath();
    paint(ctx, fill, ink, Math.max(1, h * 0.09));
    ctx.beginPath();
    ctx.moveTo(cx, cy - h * 0.30);
    ctx.lineTo(cx, cy + h * 0.30);
    ctx.stroke();
};

/**
 * A length of sewer seen from the side: the concrete crown along the top, the invert
 * along the bottom, and the bore between them. Returns the bore's top and height, so a
 * caller can fill the sewage into it without recomputing the wall thickness.
 */
export const drawPipeRun = (ctx: Ctx, x: number, y: number, w: number, h: number,
    wall: string, inside: string): [number, number] => {
    const t = Math.max(2, h * 0.11);
    ctx.fillStyle = inside;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = wall;
    ctx.fillRect(x, y, w, t);
    ctx.fillRect(x, y + h - t, w, t);
    return [y + t, h - 2 * t];
};

/** A manhole standing on the crown of a pipe: the shaft, and the cover on top of it. */
export const drawManhole = (ctx: Ctx, cx: number, crown: number, w: number, h: number,
    wall: string) => {
    const cap = Math.max(2, h * 0.26);
    ctx.fillStyle = wall;
    ctx.fillRect(cx - w * 0.24, crown - h, w * 0.48, h);
    ctx.fillRect(cx - w / 2, crown - h - cap, w, cap);
};
