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

/**
 * The outline of the heart's muscle on its own, without the vessels and without
 * painting it. A caller that wants to show the chamber part-full of blood clips to
 * this and then fills a level into it, which is the only honest way to draw filling.
 */
export const heartPath = (ctx: Ctx, cx: number, cy: number, w: number, h: number) => {
    const x = cx - w / 2;
    const y = cy - h / 2;
    ctx.beginPath();
    ctx.moveTo(x + w * 0.18, y + h * 0.32);
    ctx.bezierCurveTo(x + w * 0.22, y + h * 0.06, x + w * 0.56, y, x + w * 0.72, y + h * 0.14);
    ctx.bezierCurveTo(x + w * 0.94, y + h * 0.30, x + w * 0.98, y + h * 0.56, x + w * 0.80, y + h * 0.74);
    ctx.bezierCurveTo(x + w * 0.64, y + h * 0.90, x + w * 0.46, y + h * 1.02, x + w * 0.30, y + h * 0.98);
    ctx.bezierCurveTo(x + w * 0.18, y + h * 0.84, x + w * 0.10, y + h * 0.56, x + w * 0.18, y + h * 0.32);
    ctx.closePath();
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

    heartPath(ctx, cx, cy, w, h);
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

/**
 * A long bone standing upright: the shaft, and the flared ends it grips its joints
 * with. Drawn as one outline rather than a shaft plus four knobs, so filling it leaves
 * no seams inside. A rounded rectangle is what most of these labs had, and a rounded
 * rectangle is a brick.
 */
export const drawBone = (ctx: Ctx, cx: number, cy: number, w: number, h: number,
    fill: string, ink: string, lw?: number) => {
    const y = cy - h / 2;
    const sh = w * 0.17;                 // half the width of the shaft
    ctx.beginPath();
    ctx.moveTo(cx - sh, y + h * 0.16);
    ctx.bezierCurveTo(cx - w * 0.46, y + h * 0.14, cx - w * 0.50, y + h * 0.02, cx - w * 0.30, y + h * 0.015);
    ctx.bezierCurveTo(cx - w * 0.16, y, cx - w * 0.06, y + h * 0.06, cx, y + h * 0.055);
    ctx.bezierCurveTo(cx + w * 0.06, y + h * 0.06, cx + w * 0.16, y, cx + w * 0.30, y + h * 0.015);
    ctx.bezierCurveTo(cx + w * 0.50, y + h * 0.02, cx + w * 0.46, y + h * 0.14, cx + sh, y + h * 0.16);
    ctx.lineTo(cx + sh, y + h * 0.84);
    ctx.bezierCurveTo(cx + w * 0.46, y + h * 0.86, cx + w * 0.50, y + h * 0.98, cx + w * 0.30, y + h * 0.985);
    ctx.bezierCurveTo(cx + w * 0.16, y + h, cx + w * 0.06, y + h * 0.94, cx, y + h * 0.945);
    ctx.bezierCurveTo(cx - w * 0.06, y + h * 0.94, cx - w * 0.16, y + h, cx - w * 0.30, y + h * 0.985);
    ctx.bezierCurveTo(cx - w * 0.50, y + h * 0.98, cx - w * 0.46, y + h * 0.86, cx - sh, y + h * 0.84);
    ctx.closePath();
    // the shell is a real thickness in B17, where it is what the calcium dial sets
    paint(ctx, fill, ink, lw === undefined ? Math.max(1, w * 0.025) : lw);
};

/**
 * A pipe seen end on, with its film lining the bore: the locator for a lab that draws a
 * magnified slice through the wall. A slice with nothing to locate it is a stripe, and
 * a reader has to be told in words what they are looking at.
 *
 * `mark` is drawn as a box on the bore at the nine o'clock position, which is where the
 * magnified strip is taken from.
 */
export const drawPipeSection = (ctx: Ctx, cx: number, cy: number, r: number,
    wall: string, water: string, film: string) => {
    const t = Math.max(1.6, r * 0.20);
    ctx.fillStyle = wall;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = water;
    ctx.beginPath();
    ctx.arc(cx, cy, r - t, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = film;
    ctx.lineWidth = Math.max(1.2, r * 0.10);
    ctx.beginPath();
    ctx.arc(cx, cy, r - t - ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.stroke();
    // the box saying which piece of the wall the magnified strip comes from
    const m = Math.max(3, r * 0.34);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(cx - r - m * 0.2, cy - m / 2, m, m);
};

/**
 * A kidney, hilum to the left, with the ureter leaving it: the locator for a lab whose
 * real subject is one wall of one tubule inside it. Drawn facing right, because these
 * labs put it on the right-hand side of the stage.
 */
export const drawKidney = (ctx: Ctx, cx: number, cy: number, w: number, h: number,
    fill: string, ink: string) => {
    const x = cx - w / 2;
    const y = cy - h / 2;
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1.4, w * 0.07);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + w * 0.26, y + h * 0.50);
    ctx.lineTo(x - w * 0.10, y + h * 0.72);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + w * 0.78, y + h * 0.06);
    ctx.bezierCurveTo(x + w * 1.06, y + h * 0.22, x + w * 1.06, y + h * 0.78, x + w * 0.78, y + h * 0.94);
    ctx.bezierCurveTo(x + w * 0.50, y + h * 1.06, x + w * 0.14, y + h * 0.86, x + w * 0.16, y + h * 0.62);
    ctx.bezierCurveTo(x + w * 0.18, y + h * 0.54, x + w * 0.32, y + h * 0.52, x + w * 0.32, y + h * 0.50);
    ctx.bezierCurveTo(x + w * 0.32, y + h * 0.48, x + w * 0.18, y + h * 0.46, x + w * 0.16, y + h * 0.38);
    ctx.bezierCurveTo(x + w * 0.14, y + h * 0.14, x + w * 0.50, y - h * 0.06, x + w * 0.78, y + h * 0.06);
    ctx.closePath();
    paint(ctx, fill, ink, Math.max(1, w * 0.03));
};

/**
 * A cluster of alveoli on the end of an airway: the grape-bunch the bronchial tree
 * finishes in. Drawn from a centre and a sac radius so a lab can size it against the
 * stage, and with the stalk pointing back up at the branch it hangs from.
 */
export const drawAlveoli = (ctx: Ctx, cx: number, cy: number, r: number,
    fill: string, ink: string) => {
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(0.8, r * 0.22);
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 2.1);
    ctx.lineTo(cx, cy - r * 0.9);
    ctx.stroke();
    // six round the rim and one in the middle, so the bunch reads as a bunch at any size
    const sacs: Array<[number, number]> = [[0, 0]];
    for (let k = 0; k < 6; k++) {
        sacs.push([Math.cos(k * Math.PI / 3) * r * 1.15, Math.sin(k * Math.PI / 3) * r * 1.15]);
    }
    sacs.forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2);
        paint(ctx, fill, ink, Math.max(0.7, r * 0.18));
    });
};

/**
 * A city seen from the side: blocks of varying height on a ground line, with one
 * chimney. The locator for any lab whose quantity starts at a town -- a plume running
 * downwind, a smog ridge -- where the drawing is otherwise a curve with no place in it.
 */
export const drawCity = (ctx: Ctx, x: number, baseY: number, w: number, h: number,
    fill: string, ink: string) => {
    const blocks: Array<[number, number]> = [
        [0.00, 0.52], [0.17, 0.78], [0.36, 0.40], [0.50, 0.95], [0.69, 0.62], [0.85, 0.34],
    ];
    blocks.forEach(([fx, fh], i) => {
        const bw = w * (i === blocks.length - 1 ? 0.15 : 0.16);
        const bh = h * fh;
        ctx.beginPath();
        ctx.rect(x + w * fx, baseY - bh, bw, bh);
        paint(ctx, fill, ink, 1);
    });
    // the chimney, taller and thinner than anything it stands beside
    const chX = x + w * 0.50 + w * 0.16 * 0.5;
    ctx.beginPath();
    ctx.rect(chX - w * 0.030, baseY - h * 1.26, w * 0.060, h * 1.26);
    paint(ctx, fill, ink, 1);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.lineTo(x + w, baseY);
    ctx.stroke();
};

/**
 * The outline of a macrophage: a cell that crawls, so it is lobed rather than round.
 * Takes the same (centre, radius, start, end) as ctx.arc so a lab can swap one for the
 * other, and leaves the path open for the caller to fill, stroke or both. A partial
 * sweep draws a cell that has not closed around what it is trying to eat.
 */
export const macrophagePath = (ctx: Ctx, cx: number, cy: number, r: number,
    a0: number, a1: number) => {
    const steps = Math.max(24, Math.round(Math.abs(a1 - a0) * 14));
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
        const a = a0 + (a1 - a0) * (i / steps);
        const rr = r * (1 + 0.17 * Math.sin(a * 5) + 0.07 * Math.sin(a * 9 + 1.3));
        const x = cx + Math.cos(a) * rr;
        const y = cy + Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
};

/**
 * A patch of fibrous filter seen in cross-section: the fibres run across the view, so
 * most are cut through and show as discs, and the air threads between them. The
 * locator for a lab whose drawing is a capture curve and whose subject is a filter.
 */
export const drawFilterMat = (ctx: Ctx, cx: number, cy: number, w: number, h: number,
    fill: string, ink: string) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(cx - w / 2, cy - h / 2, w, h);
    ctx.clip();
    const r = Math.max(1.2, Math.min(w, h) * 0.085);
    // a fixed scatter, not a random one: the picture must not change between frames
    const spots: Array<[number, number]> = [
        [0.12, 0.18], [0.38, 0.09], [0.66, 0.22], [0.88, 0.12],
        [0.22, 0.46], [0.52, 0.38], [0.78, 0.52], [0.06, 0.70],
        [0.34, 0.74], [0.62, 0.66], [0.90, 0.80], [0.46, 0.92],
    ];
    spots.forEach(([fx, fy]) => {
        ctx.beginPath();
        ctx.arc(cx - w / 2 + fx * w, cy - h / 2 + fy * h, r, 0, Math.PI * 2);
        paint(ctx, fill, ink, Math.max(0.6, r * 0.3));
    });
    ctx.restore();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(cx - w / 2, cy - h / 2, w, h);
};

/** The sun: a disc with rays, for a lab whose reaction only runs in daylight. */
export const drawSun = (ctx: Ctx, cx: number, cy: number, r: number,
    fill: string, ink: string) => {
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1, r * 0.13);
    ctx.lineCap = 'round';
    for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r * 1.35, cy + Math.sin(a) * r * 1.35);
        ctx.lineTo(cx + Math.cos(a) * r * 1.75, cy + Math.sin(a) * r * 1.75);
        ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    paint(ctx, fill, ink, Math.max(1, r * 0.13));
};

/**
 * A tuft of grass growing out of the ground: blades fanning from one point, longer in
 * the middle. Takes the ground line rather than a centre, because grass stands ON
 * something. For any lab whose producer is a plant rather than a curve.
 */
export const drawGrassTuft = (ctx: Ctx, cx: number, baseY: number, w: number, h: number,
    ink: string) => {
    ctx.strokeStyle = ink;
    ctx.lineCap = 'round';
    const blades = 7;
    for (let k = 0; k < blades; k++) {
        const f = k / (blades - 1) - 0.5;                           // -0.5 .. 0.5
        const tall = h * (1 - Math.abs(f) * 0.85);
        ctx.lineWidth = Math.max(0.9, w * 0.035);
        ctx.beginPath();
        ctx.moveTo(cx, baseY);
        ctx.bezierCurveTo(cx + f * w * 0.5, baseY - tall * 0.55,
            cx + f * w * 1.1, baseY - tall * 0.80,
            cx + f * w * 1.5, baseY - tall);
        ctx.stroke();
    }
};

/**
 * A grasshopper seen from the side: a long body, a head, one folded wing, and the big
 * back leg that is the whole reason anybody recognises one. Drawn facing right.
 */
export const drawGrasshopper = (ctx: Ctx, cx: number, cy: number, w: number, h: number,
    fill: string, ink: string) => {
    const lw = Math.max(0.7, h * 0.07);
    ctx.beginPath();
    ctx.ellipse(cx, cy, w * 0.40, h * 0.26, 0, 0, Math.PI * 2);
    paint(ctx, fill, ink, lw);
    ctx.beginPath();
    ctx.ellipse(cx + w * 0.42, cy - h * 0.06, w * 0.15, h * 0.20, 0, 0, Math.PI * 2);
    paint(ctx, fill, ink, lw);
    ctx.strokeStyle = ink;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    // the folded wing along the back
    ctx.beginPath();
    ctx.moveTo(cx - w * 0.34, cy - h * 0.12);
    ctx.lineTo(cx + w * 0.22, cy - h * 0.18);
    ctx.stroke();
    // the jumping leg: up to the knee, then down to the foot
    ctx.beginPath();
    ctx.moveTo(cx + w * 0.10, cy + h * 0.14);
    ctx.lineTo(cx - w * 0.16, cy - h * 0.34);
    ctx.lineTo(cx - w * 0.44, cy + h * 0.44);
    ctx.stroke();
    // two walking legs and an antenna
    ctx.lineWidth = Math.max(0.6, lw * 0.75);
    ctx.beginPath();
    ctx.moveTo(cx + w * 0.10, cy + h * 0.20);
    ctx.lineTo(cx + w * 0.26, cy + h * 0.46);
    ctx.moveTo(cx - w * 0.10, cy + h * 0.22);
    ctx.lineTo(cx - w * 0.02, cy + h * 0.46);
    ctx.moveTo(cx + w * 0.52, cy - h * 0.18);
    ctx.lineTo(cx + w * 0.80, cy - h * 0.42);
    ctx.stroke();
};

/**
 * A plant with a few leaves on a stem, rooted at baseY. The leaf fill is the caller's,
 * because the whole point in some labs is that the leaves go yellow.
 */
export const drawLeafyPlant = (ctx: Ctx, cx: number, baseY: number, w: number, h: number,
    leaf: string, ink: string) => {
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(1, w * 0.05);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, baseY);
    ctx.lineTo(cx, baseY - h);
    ctx.stroke();
    const lw = Math.max(0.6, w * 0.035);
    [[0.80, -1], [0.58, 1], [0.34, -1]].forEach(([f, side]) => {
        const ly = baseY - h * f;
        const len = w * 0.52 * (0.7 + f * 0.4);
        ctx.beginPath();
        ctx.moveTo(cx, ly);
        ctx.bezierCurveTo(cx + side * len * 0.4, ly - h * 0.16,
            cx + side * len * 0.9, ly - h * 0.12, cx + side * len, ly + h * 0.02);
        ctx.bezierCurveTo(cx + side * len * 0.8, ly + h * 0.12,
            cx + side * len * 0.35, ly + h * 0.10, cx, ly);
        ctx.closePath();
        paint(ctx, leaf, ink, lw);
    });
};

/**
 * A bee from above: a striped oval body, a head, two wings and a pair of antennae.
 * `furry` roughens the body outline, because a furred thorax and a smooth one are what
 * make two bees respond to a cold morning differently -- so a lab that is about the
 * species being unalike can draw them unalike.
 */
export const drawBee = (ctx: Ctx, cx: number, cy: number, w: number, h: number,
    fill: string, ink: string, furry: boolean) => {
    const lw = Math.max(0.6, h * 0.06);
    ctx.strokeStyle = ink;
    ctx.fillStyle = '#ffffff';
    // wings first, so the body sits over them
    [-1, 1].forEach(side => {
        ctx.beginPath();
        ctx.ellipse(cx - w * 0.05, cy + side * h * 0.34, w * 0.26, h * 0.20,
            side * 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = Math.max(0.5, lw * 0.7);
        ctx.stroke();
    });
    ctx.beginPath();
    if (furry) {
        const steps = 36;
        for (let i = 0; i <= steps; i++) {
            const a = (i / steps) * Math.PI * 2;
            const rr = 1 + 0.10 * Math.sin(a * 11);
            const x = cx + Math.cos(a) * w * 0.40 * rr;
            const y = cy + Math.sin(a) * h * 0.30 * rr;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
    } else {
        ctx.ellipse(cx, cy, w * 0.40, h * 0.30, 0, 0, Math.PI * 2);
    }
    paint(ctx, fill, ink, lw);
    // stripes across the abdomen
    ctx.lineWidth = Math.max(0.8, h * 0.08);
    [-0.10, 0.12].forEach(f => {
        ctx.beginPath();
        ctx.moveTo(cx + w * f, cy - h * 0.24);
        ctx.lineTo(cx + w * f, cy + h * 0.24);
        ctx.stroke();
    });
    ctx.beginPath();
    ctx.arc(cx + w * 0.45, cy, h * 0.17, 0, Math.PI * 2);
    paint(ctx, ink, ink, lw);
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(0.5, lw * 0.7);
    ctx.lineCap = 'round';
    [-1, 1].forEach(side => {
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.52, cy + side * h * 0.08);
        ctx.lineTo(cx + w * 0.72, cy + side * h * 0.28);
        ctx.stroke();
    });
};

/** A cloud: three overlapping lobes on a flat base, for anything that rains. */
export const drawCloud = (ctx: Ctx, cx: number, cy: number, w: number, h: number,
    fill: string, ink: string) => {
    const r = h * 0.5;
    ctx.beginPath();
    ctx.moveTo(cx - w / 2, cy + r);
    ctx.lineTo(cx + w / 2, cy + r);
    ctx.arc(cx + w * 0.26, cy + r * 0.1, r * 0.78, 0.2, Math.PI * 1.25, true);
    ctx.arc(cx, cy - r * 0.30, r * 0.95, Math.PI * 1.8, Math.PI * 1.1, true);
    ctx.arc(cx - w * 0.28, cy + r * 0.1, r * 0.72, Math.PI * 1.85, Math.PI * 0.8, true);
    ctx.closePath();
    paint(ctx, fill, ink, Math.max(0.9, h * 0.05));
};

/**
 * An ear of wheat: a central stem with grains in two offset columns and an awn off
 * each one, which is the silhouette anybody recognises. Rooted at baseY.
 */
export const drawWheatEar = (ctx: Ctx, cx: number, baseY: number, w: number, h: number,
    fill: string, ink: string) => {
    const lw = Math.max(0.8, w * 0.045);
    ctx.strokeStyle = ink;
    ctx.lineWidth = lw * 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, baseY);
    ctx.lineTo(cx, baseY - h);
    ctx.stroke();
    const rows = 7;
    const earTop = baseY - h;
    const earBot = baseY - h * 0.42;
    const gw = w * 0.22;
    const gh = (earBot - earTop) / rows * 1.5;
    for (let k = 0; k < rows; k++) {
        const y = earTop + ((earBot - earTop) * (k + 0.5)) / rows;
        const taper = 0.45 + 0.55 * Math.min(1, k / (rows - 1) + 0.25);
        [-1, 1].forEach(side => {
            ctx.beginPath();
            ctx.ellipse(cx + side * gw * 0.6 * taper, y, gw * taper, gh * 0.5,
                side * 0.45, 0, Math.PI * 2);
            paint(ctx, fill, ink, lw);
            ctx.strokeStyle = ink;
            ctx.lineWidth = lw * 0.7;
            ctx.beginPath();
            ctx.moveTo(cx + side * gw * taper, y - gh * 0.25);
            ctx.lineTo(cx + side * gw * taper * 2.1, y - gh * 1.3);
            ctx.stroke();
        });
    }
};

/** A ladybird from above: a round shell, a line down it, spots, and a head. */
export const drawLadybird = (ctx: Ctx, cx: number, cy: number, r: number,
    fill: string, ink: string) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    paint(ctx, fill, ink, Math.max(0.8, r * 0.1));
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(0.8, r * 0.11);
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx, cy + r);
    ctx.stroke();
    ctx.fillStyle = ink;
    [[-0.45, -0.30], [0.45, -0.30], [-0.42, 0.38], [0.42, 0.38]].forEach(([fx, fy]) => {
        ctx.beginPath();
        ctx.arc(cx + fx * r, cy + fy * r, r * 0.17, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.92, r * 0.42, Math.PI, Math.PI * 2);
    ctx.fill();
};

/**
 * A thermometer: a bulb, a stem, and mercury filling it to `fill` of its length. The
 * caller gives the fill rather than a temperature, because only the lab knows its scale.
 */
export const drawThermometer = (ctx: Ctx, cx: number, baseY: number, h: number,
    fill: number, liquid: string, ink: string) => {
    const r = Math.max(3, h * 0.085);
    const w = r * 0.86;
    const top = baseY - h;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(cx - w / 2, top + w / 2);
    ctx.arc(cx, top + w / 2, w / 2, Math.PI, 0);
    ctx.lineTo(cx + w / 2, baseY - r * 1.4);
    ctx.arc(cx, baseY - r, r, -Math.PI * 0.38, Math.PI * 1.38);
    ctx.closePath();
    paint(ctx, '#ffffff', ink, Math.max(0.9, r * 0.2));
    // the liquid: the bulb always, then up the stem by the fill
    const stemTop = top + w / 2;
    const stemBot = baseY - r * 1.4;
    ctx.fillStyle = liquid;
    ctx.beginPath();
    ctx.arc(cx, baseY - r, r * 0.68, 0, Math.PI * 2);
    ctx.fill();
    const level = stemBot - Math.max(0, Math.min(1, fill)) * (stemBot - stemTop);
    ctx.fillRect(cx - w * 0.2, level, w * 0.4, stemBot - level + 2);
    // a few scale marks, so it reads as a thermometer rather than a tube
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(0.6, r * 0.12);
    for (let k = 1; k <= 4; k++) {
        const y = stemBot - (k / 5) * (stemBot - stemTop);
        ctx.beginPath();
        ctx.moveTo(cx + w / 2, y);
        ctx.lineTo(cx + w * 0.9, y);
        ctx.stroke();
    }
};
