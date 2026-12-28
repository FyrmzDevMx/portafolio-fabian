import {useEffect, useRef, type KeyboardEvent, type PointerEvent} from 'react';

export interface WineSpec {
  id: string;
  index: string;
  name: string;
  labelLine1: string;
  labelLine2: string;
  varietal: string;
  vintage: string;
  abv: string;
  temp: string;
  altitude: string;
  lot: string;
  stageBg: string;
  ink: string;
  mutedInk: string;
  isDarkStage: boolean;
  glassDark: string;
  glassMid: string;
  glassHighlight: string;
  liquidBase: string;
  liquidBright: string;
  foilBase: string;
  foilHighlight: string;
  labelBg: string;
  labelInk: string;
  labelAccent: string;
  motif: 'citrus' | 'mountain' | 'wind' | 'coral' | 'bubbles' | 'oak';
  hasBubbles?: boolean;
  notes: string;
  pairing: string;
  pairings: string[];
  stats: {
    cuerpo: number;
    acidez: number;
    tanino: number;
    aromatico: number;
  };
  priceMxn: number;
}

interface BottleStage360Props {
  wine: WineSpec;
  spinNonce: number;
  onAngleChange: (deg: number) => void;
}

function normalizeAngle(rad: number): number {
  const twoPi = Math.PI * 2;
  return ((rad % twoPi) + twoPi) % twoPi;
}

function buildLabelCanvas(wine: WineSpec): HTMLCanvasElement {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  // Base paper fill with subtle warm texture
  ctx.fillStyle = wine.labelBg;
  ctx.fillRect(0, 0, width, height);

  // Subtle horizontal paper grain lines
  ctx.save();
  ctx.globalAlpha = 0.035;
  ctx.fillStyle = '#000000';
  for (let y = 0; y < height; y += 6) {
    ctx.fillRect(0, y, width, 1);
  }
  ctx.restore();

  // Top & bottom crisp hairline borders
  ctx.strokeStyle = wine.labelAccent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.lineTo(width, 14);
  ctx.moveTo(0, height - 14);
  ctx.lineTo(width, height - 14);
  ctx.stroke();

  // Side vertical seam divider separating front (x: 0..512) and back (x: 512..1024)
  ctx.strokeStyle = wine.labelInk;
  ctx.globalAlpha = 0.14;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(24, 34);
  ctx.lineTo(24, height - 34);
  ctx.moveTo(488, 34);
  ctx.lineTo(488, height - 34);
  ctx.moveTo(536, 34);
  ctx.lineTo(536, height - 34);
  ctx.moveTo(1000, 34);
  ctx.lineTo(1000, height - 34);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // === FRONT LABEL (centered around x = 256) ===
  const fx = 256;

  // Top micro header
  ctx.fillStyle = wine.labelInk;
  ctx.textAlign = 'center';
  ctx.font = '600 17px "JetBrains Mono", monospace';
  ctx.fillText(`CASA BRUMA  ·  ${wine.vintage}`, fx, 64);

  // Art-directed vector motif per wine
  ctx.save();
  ctx.translate(fx, 298);
  if (wine.motif === 'citrus') {
    // Bold halftone orange/sun circle echoing packaging poster art
    ctx.fillStyle = wine.labelAccent;
    ctx.beginPath();
    ctx.arc(0, 0, 86, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = wine.labelBg;
    for (let ry = -70; ry <= 70; ry += 16) {
      for (let rx = -70; rx <= 70; rx += 16) {
        if (rx * rx + ry * ry < 76 * 76) {
          const r = 3.2 + (ry + 70) / 52;
          ctx.beginPath();
          ctx.arc(rx, ry, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.strokeStyle = wine.labelInk;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, 92, 0.25, Math.PI * 1.45);
    ctx.stroke();
    // Leaf
    ctx.fillStyle = wine.labelInk;
    ctx.beginPath();
    ctx.moveTo(8, -76);
    ctx.quadraticCurveTo(54, -110, 74, -68);
    ctx.quadraticCurveTo(36, -54, 8, -76);
    ctx.fill();
  } else if (wine.motif === 'mountain') {
    // Topographic valley contour lines
    ctx.strokeStyle = wine.labelAccent;
    ctx.lineWidth = 3.5;
    for (let i = 0; i < 6; i++) {
      const y = -45 + i * 20;
      ctx.beginPath();
      ctx.moveTo(-140, y + 30);
      ctx.bezierCurveTo(-70, y - 48 + i * 4, 20, y - 34 + i * 3, 70, y - 8 + i * 2);
      ctx.bezierCurveTo(105, y + 8, 125, y + 20, 140, y + 28);
      ctx.stroke();
    }
    ctx.fillStyle = wine.labelInk;
    ctx.beginPath();
    ctx.arc(-62, -62, 18, 0, Math.PI * 2);
    ctx.fill();
  } else if (wine.motif === 'wind') {
    // Clean breeze arcs
    ctx.strokeStyle = wine.labelAccent;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const y = -52 + i * 32;
      ctx.beginPath();
      ctx.moveTo(-125 + i * 10, y);
      ctx.quadraticCurveTo(-20, y - 34, 65, y);
      ctx.quadraticCurveTo(115, y + 18, 130 - i * 8, y - 10);
      ctx.stroke();
    }
    ctx.fillStyle = wine.labelInk;
    ctx.beginPath();
    ctx.arc(82, -62, 11, 0, Math.PI * 2);
    ctx.fill();
  } else if (wine.motif === 'coral') {
    // Layered organic petals
    ctx.fillStyle = wine.labelAccent;
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.ellipse(0, -48, 22, 44, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = wine.labelBg;
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = wine.labelInk;
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.fill();
  } else if (wine.motif === 'bubbles') {
    // Constellation bubbles
    const circles = [
      [-60, -40, 26],
      [25, -58, 14],
      [68, -12, 30],
      [-28, 24, 18],
      [18, 46, 12],
      [-86, 36, 10],
      [0, -10, 8],
    ];
    ctx.strokeStyle = wine.labelAccent;
    ctx.lineWidth = 4;
    for (const [cx, cy, r] of circles) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = wine.labelAccent;
    ctx.beginPath();
    ctx.arc(25, -58, 6, 0, Math.PI * 2);
    ctx.arc(-60, -40, 8, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Concentric oak rings
    ctx.strokeStyle = wine.labelAccent;
    for (let i = 1; i <= 7; i++) {
      ctx.lineWidth = i % 2 === 0 ? 3 : 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, i * 16, i * 13, 0.14, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = wine.labelAccent;
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Giant bold wine name on front label
  ctx.fillStyle = wine.labelInk;
  ctx.font = '800 58px "Syne", sans-serif';
  ctx.fillText(wine.labelLine1, fx, 134);
  ctx.font = '700 32px "Syne", sans-serif';
  ctx.fillStyle = wine.labelAccent;
  ctx.fillText(wine.labelLine2, fx, 174);

  // Bottom specs
  ctx.fillStyle = wine.labelInk;
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(wine.varietal, fx, 434);
  ctx.font = '500 15px "JetBrains Mono", monospace';
  ctx.globalAlpha = 0.78;
  ctx.fillText(`750 ML  ·  ${wine.abv} ALC. VOL.  ·  ${wine.altitude}`, fx, 468);
  ctx.globalAlpha = 1;

  // === BACK LABEL (centered around x = 768) ===
  const bx = 768;
  ctx.textAlign = 'left';
  ctx.fillStyle = wine.labelAccent;
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText('CONTRAETIQUETA  ·  NOTAS DE CATA', 572, 70);

  ctx.fillStyle = wine.labelInk;
  ctx.font = '700 34px "Syne", sans-serif';
  ctx.fillText(`${wine.labelLine1} ${wine.labelLine2}`, 572, 118);

  // Wrapped tasting note text
  ctx.font = '400 19px "Plus Jakarta Sans", sans-serif';
  const words = wine.notes.split(' ');
  let line = '';
  let ty = 162;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 392) {
      ctx.fillText(line, 572, ty);
      line = w;
      ty += 28;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 572, ty);

  // Spec box divider
  ctx.strokeStyle = wine.labelInk;
  ctx.globalAlpha = 0.18;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(572, 266);
  ctx.lineTo(964, 266);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Sommelier specs
  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillStyle = wine.labelAccent;
  ctx.fillText('SERVICIO', 572, 300);
  ctx.fillText('ALTITUD', 710, 300);
  ctx.fillText('LOTE', 862, 300);

  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillStyle = wine.labelInk;
  ctx.fillText(wine.temp, 572, 330);
  ctx.fillText(wine.altitude, 710, 330);
  ctx.fillText(wine.lot, 862, 330);

  ctx.font = '600 14px "JetBrains Mono", monospace';
  ctx.fillStyle = wine.labelAccent;
  ctx.fillText('MARIDAJE SUGERIDO', 572, 376);
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = wine.labelInk;
  ctx.fillText(wine.pairing, 572, 406);

  // Minimalist barcode
  const barcodeX = 572;
  const barcodeY = 428;
  ctx.fillStyle = wine.labelInk;
  let bxCursor = barcodeX;
  const pattern = [3, 1, 2, 1, 4, 1, 1, 2, 3, 2, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 2, 2, 1, 3, 1, 2];
  for (let i = 0; i < pattern.length; i++) {
    const w = pattern[i] * 3;
    if (i % 2 === 0) ctx.fillRect(bxCursor, barcodeY, w, 36);
    bxCursor += w + 2;
  }
  ctx.textAlign = 'right';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText(`CB-${wine.index.replace(/\s+/g, '')}-24`, 964, 456);

  return canvas;
}

// Normalized bottle silhouette radius r(t) where t=0 is top rim, t=1 is bottom base
function bottleRadius(t: number): number {
  if (t < 0.025) return 0.255 + (t / 0.025) * 0.03; // lip
  if (t < 0.048) return 0.285 - ((t - 0.025) / 0.023) * 0.04; // under-lip groove
  if (t < 0.27) return 0.245 + ((t - 0.048) / 0.222) * 0.04; // neck slight flare
  if (t < 0.435) {
    // smooth Bordeaux/Burgundy hybrid shoulder
    const u = (t - 0.27) / 0.165;
    const ease = 0.5 - 0.5 * Math.cos(u * Math.PI);
    return 0.285 + Math.pow(ease, 0.85) * 0.715;
  }
  if (t < 0.945) return 1.0; // main body cylinder
  // slight rounded heel at bottom
  const u = (t - 0.945) / 0.055;
  return 1.0 - Math.pow(u, 2.2) * 0.075;
}

export function BottleStage360({wine, spinNonce, onAngleChange}: BottleStage360Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelTexRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    angle: 0,
    velocity: 0,
    tilt: 0.035,
    dragging: false,
    lastX: 0,
    visible: true,
    rafId: 0,
    bubbles: Array.from({length: 26}, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      r: 1.4 + (i % 3) * 0.9,
      speed: 0.002 + (i % 4) * 0.0008,
    })),
  });
  const wineRef = useRef(wine);
  wineRef.current = wine;

  const didMountRef = useRef(false);
  // Rebuild offscreen wrap-around texture whenever wine changes
  useEffect(() => {
    labelTexRef.current = buildLabelCanvas(wine);
    if (didMountRef.current) {
      // Give a gentle settling nudge when switching bottles after initial mount
      stateRef.current.velocity += 0.055;
      kickLoop();
    } else {
      didMountRef.current = true;
      drawFrame();
    }
  }, [wine]);

  // Handle "GÍRALA" button spin impulse (180° flip between front & back label)
  const prevNonceRef = useRef(spinNonce);
  useEffect(() => {
    if (spinNonce === prevNonceRef.current) return;
    prevNonceRef.current = spinNonce;
    // Target impulse roughly rotates ~180° with satisfying easing
    stateRef.current.velocity = 0.255;
    kickLoop();
  }, [spinNonce]);

  function drawFrame() {
    const canvas = canvasRef.current;
    const labelTex = labelTexRef.current;
    if (!canvas || !labelTex) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.clientWidth || 440;
    const h = canvas.clientHeight || 580;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const st = stateRef.current;
    const current = wineRef.current;

    const centerX = w * 0.5;
    const bottleH = Math.min(h * 0.84, 520);
    const maxR = Math.min(w * 0.22, bottleH * 0.175);
    const topY = (h - bottleH) * 0.44;
    const bottomY = topY + bottleH;

    // Grounded elliptical cast shadow on stage floor
    ctx.save();
    const shadowGrad = ctx.createRadialGradient(
      centerX + 26,
      bottomY + 12,
      maxR * 0.2,
      centerX + 26,
      bottomY + 12,
      maxR * 1.65,
    );
    shadowGrad.addColorStop(0, current.isDarkStage ? 'rgba(0,0,0,0.52)' : 'rgba(20,16,12,0.34)');
    shadowGrad.addColorStop(0.55, current.isDarkStage ? 'rgba(0,0,0,0.2)' : 'rgba(20,16,12,0.12)');
    shadowGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(centerX + 26, bottomY + 12, maxR * 1.55, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Dynamic bottle tilt responds slightly to spin velocity
    const dynamicTilt = st.tilt + Math.max(-0.08, Math.min(0.08, st.velocity * 0.3));
    ctx.save();
    ctx.translate(centerX, topY + bottleH * 0.5);
    ctx.rotate(dynamicTilt);
    ctx.translate(-centerX, -(topY + bottleH * 0.5));

    // Build smooth bottle outline path
    const samples = 88;
    const buildOutline = () => {
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const y = topY + t * bottleH;
        const r = bottleRadius(t) * maxR;
        if (i === 0) ctx.moveTo(centerX - r, y);
        else ctx.lineTo(centerX - r, y);
      }
      // Slight curved punt bottom edge
      ctx.quadraticCurveTo(centerX, bottomY + 12, centerX + bottleRadius(1) * maxR, bottomY);
      for (let i = samples; i >= 0; i--) {
        const t = i / samples;
        const y = topY + t * bottleH;
        const r = bottleRadius(t) * maxR;
        ctx.lineTo(centerX + r, y);
      }
      ctx.closePath();
    };

    // Clip to glass silhouette
    ctx.save();
    buildOutline();
    ctx.clip();

    // 1. Glass base horizontal cylindrical gradient
    const glassGrad = ctx.createLinearGradient(centerX - maxR, 0, centerX + maxR, 0);
    glassGrad.addColorStop(0, current.glassDark);
    glassGrad.addColorStop(0.22, current.glassMid);
    glassGrad.addColorStop(0.42, current.glassHighlight);
    glassGrad.addColorStop(0.68, current.glassMid);
    glassGrad.addColorStop(0.92, current.glassDark);
    glassGrad.addColorStop(1, '#080706');
    ctx.fillStyle = glassGrad;
    ctx.fillRect(centerX - maxR - 4, topY - 4, maxR * 2 + 8, bottleH + 22);

    // 2. Internal wine liquid body (subtle meniscus tilt with angular velocity)
    const liquidTop = topY + bottleH * 0.34;
    const meniscus = Math.max(-12, Math.min(12, st.velocity * 46));
    const liqGrad = ctx.createLinearGradient(centerX - maxR, liquidTop, centerX + maxR, bottomY);
    liqGrad.addColorStop(0, current.liquidBase);
    liqGrad.addColorStop(0.35, current.liquidBright);
    liqGrad.addColorStop(0.7, current.liquidBase);
    liqGrad.addColorStop(1, '#0c0605');
    ctx.save();
    ctx.globalAlpha = 0.72;
    ctx.fillStyle = liqGrad;
    ctx.beginPath();
    ctx.moveTo(centerX - maxR - 4, liquidTop + meniscus);
    ctx.quadraticCurveTo(centerX, liquidTop - meniscus * 0.6 + 6, centerX + maxR + 4, liquidTop - meniscus);
    ctx.lineTo(centerX + maxR + 4, bottomY + 18);
    ctx.lineTo(centerX - maxR - 4, bottomY + 18);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Animated rising bubbles for sparkling wine
    if (current.hasBubbles) {
      ctx.save();
      ctx.fillStyle = 'rgba(255, 250, 224, 0.55)';
      for (const b of st.bubbles) {
        const bx = centerX - maxR * 0.72 + b.x * maxR * 1.44;
        const by = liquidTop + 16 + b.y * (bottomY - liquidTop - 30);
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 3. Punt concavity highlight near base
    const puntGrad = ctx.createRadialGradient(centerX, bottomY - 4, 4, centerX, bottomY - 4, maxR * 0.9);
    puntGrad.addColorStop(0, 'rgba(255,255,255,0.22)');
    puntGrad.addColorStop(0.45, 'rgba(0,0,0,0.42)');
    puntGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = puntGrad;
    ctx.beginPath();
    ctx.ellipse(centerX, bottomY - 2, maxR * 0.85, 26, 0, 0, Math.PI * 2);
    ctx.fill();

    // 4. Cylindrical wrap-around label projection (strips for smooth 3D curvature!)
    const labelTop = topY + bottleH * 0.485;
    const labelH = bottleH * 0.36;
    const bodyR = maxR;
    const texW = labelTex.width;
    const texH = labelTex.height;
    const strips = 96;

    for (let i = 0; i < strips; i++) {
      // Angle around cylinder front hemisphere (-PI/2 .. +PI/2)
      const phi0 = -Math.PI * 0.5 + (i / strips) * Math.PI;
      const phi1 = -Math.PI * 0.5 + ((i + 1) / strips) * Math.PI;
      const phiMid = (phi0 + phi1) * 0.5;

      const x0 = centerX + Math.sin(phi0) * bodyR;
      const x1 = centerX + Math.sin(phi1) * bodyR;
      const stripW = Math.max(1, x1 - x0 + 0.65);

      // Map visible phi to texture U coordinate offset by bottle rotation angle
      // Texture x=256 (u=0.25) is centered front label, x=768 (u=0.75) is back label
      const uRaw = (phiMid + st.angle) / (Math.PI * 2) + 0.25;
      const u = ((uRaw % 1) + 1) % 1;
      const sx = u * texW;
      const sw = Math.max(1, (Math.PI / strips / (Math.PI * 2)) * texW);

      // Subtle cylindrical barrel curve on vertical label edges
      const edgeCurve = (1 - Math.cos(phiMid)) * 5.5;
      ctx.drawImage(
        labelTex,
        Math.min(sx, texW - 1),
        0,
        Math.min(sw + 1, texW - Math.min(sx, texW - 1)),
        texH,
        x0,
        labelTop + edgeCurve,
        stripW,
        labelH - edgeCurve * 0.3,
      );

      // Directional diffuse shading across curved paper label
      const light = Math.cos(phiMid + 0.35);
      if (light < 0.85) {
        const shade = Math.max(0, (0.85 - light) * 0.42);
        ctx.fillStyle = `rgba(12, 10, 8, ${shade.toFixed(3)})`;
        ctx.fillRect(x0, labelTop + edgeCurve, stripW, labelH - edgeCurve * 0.3);
      } else {
        const sheen = (light - 0.85) * 0.48;
        ctx.fillStyle = `rgba(255, 255, 255, ${sheen.toFixed(3)})`;
        ctx.fillRect(x0, labelTop + edgeCurve, stripW, labelH - edgeCurve * 0.3);
      }
    }

    // 5. Metallic foil capsule covering top neck
    const capsuleH = bottleH * 0.165;
    const capGrad = ctx.createLinearGradient(centerX - maxR * 0.32, 0, centerX + maxR * 0.32, 0);
    capGrad.addColorStop(0, current.foilBase);
    capGrad.addColorStop(0.28, current.foilHighlight);
    capGrad.addColorStop(0.55, current.foilBase);
    capGrad.addColorStop(0.85, '#11100f');
    capGrad.addColorStop(1, current.foilBase);
    ctx.fillStyle = capGrad;
    ctx.fillRect(centerX - maxR * 0.35, topY - 2, maxR * 0.7, capsuleH);

    // Subtle capsule embossed band rotating slightly with angle
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(centerX - maxR * 0.35, topY + capsuleH - 5, maxR * 0.7, 2.5);

    // 6. Dual studio softbox specular highlight streaks on glass
    ctx.save();
    const spec1 = ctx.createLinearGradient(centerX - maxR * 0.78, 0, centerX - maxR * 0.32, 0);
    spec1.addColorStop(0, 'rgba(255,255,255,0)');
    spec1.addColorStop(0.45, 'rgba(255,255,255,0.42)');
    spec1.addColorStop(0.7, 'rgba(255,255,255,0.12)');
    spec1.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spec1;
    ctx.fillRect(centerX - maxR * 0.78, topY + bottleH * 0.06, maxR * 0.46, bottleH * 0.88);

    const spec2 = ctx.createLinearGradient(centerX + maxR * 0.56, 0, centerX + maxR * 0.86, 0);
    spec2.addColorStop(0, 'rgba(255,255,255,0)');
    spec2.addColorStop(0.5, 'rgba(255,255,255,0.22)');
    spec2.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spec2;
    ctx.fillRect(centerX + maxR * 0.56, topY + bottleH * 0.25, maxR * 0.3, bottleH * 0.68);

    // Subtle curved shoulder highlight crescent
    ctx.strokeStyle = 'rgba(255,255,255,0.34)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(centerX - maxR * 0.22, topY + bottleH * 0.29);
    ctx.quadraticCurveTo(
      centerX - maxR * 0.66,
      topY + bottleH * 0.36,
      centerX - maxR * 0.72,
      topY + bottleH * 0.44,
    );
    ctx.stroke();
    ctx.restore();

    ctx.restore(); // end clip

    // Crisp rim outline around bottle silhouette
    buildOutline();
    ctx.strokeStyle = current.isDarkStage ? 'rgba(255,250,240,0.22)' : 'rgba(20,16,12,0.26)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.restore(); // end tilt
    ctx.restore(); // end dpr scale
  }

  function tick() {
    const st = stateRef.current;
    if (!st.visible) {
      st.rafId = 0;
      return;
    }

    if (!st.dragging) {
      st.angle += st.velocity;
      st.velocity *= 0.945;
      if (Math.abs(st.velocity) < 0.0005) st.velocity = 0;
    }

    if (wineRef.current.hasBubbles) {
      for (const b of st.bubbles) {
        b.y -= b.speed;
        if (b.y < 0) b.y = 1;
      }
    }

    drawFrame();

    const deg = Math.round((normalizeAngle(st.angle) * 180) / Math.PI);
    onAngleChange(deg);

    const needsMore =
      st.dragging || Math.abs(st.velocity) > 0 || Boolean(wineRef.current.hasBubbles);
    if (needsMore) {
      st.rafId = window.requestAnimationFrame(tick);
    } else {
      st.rafId = 0;
    }
  }

  function kickLoop() {
    if (!stateRef.current.rafId && stateRef.current.visible) {
      stateRef.current.rafId = window.requestAnimationFrame(tick);
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const io = new IntersectionObserver(
      entries => {
        const entry = entries[0];
        stateRef.current.visible = Boolean(entry?.isIntersecting);
        if (stateRef.current.visible) {
          drawFrame();
          kickLoop();
        }
      },
      {threshold: 0.05},
    );
    io.observe(canvas);
    const ro = new ResizeObserver(() => drawFrame());
    ro.observe(canvas);

    return () => {
      io.disconnect();
      ro.disconnect();
      if (stateRef.current.rafId) window.cancelAnimationFrame(stateRef.current.rafId);
    };
  }, []);

  function onPointerDown(e: PointerEvent<HTMLCanvasElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    stateRef.current.dragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.velocity = 0;
    kickLoop();
  }

  function onPointerMove(e: PointerEvent<HTMLCanvasElement>) {
    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.lastX;
    stateRef.current.lastX = e.clientX;
    const deltaAngle = -dx * 0.011;
    stateRef.current.angle += deltaAngle;
    stateRef.current.velocity = deltaAngle;
    kickLoop();
  }

  function onPointerUp(e: PointerEvent<HTMLCanvasElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    stateRef.current.dragging = false;
    kickLoop();
  }

  function onKeyDown(e: KeyboardEvent<HTMLCanvasElement>) {
    const step = (15 * Math.PI) / 180;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stateRef.current.angle += step;
      stateRef.current.velocity = 0;
      drawFrame();
      onAngleChange(Math.round((normalizeAngle(stateRef.current.angle) * 180) / Math.PI));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stateRef.current.angle -= step;
      stateRef.current.velocity = 0;
      drawFrame();
      onAngleChange(Math.round((normalizeAngle(stateRef.current.angle) * 180) / Math.PI));
    } else if (e.key === 'Home') {
      e.preventDefault();
      stateRef.current.angle = 0;
      stateRef.current.velocity = 0;
      drawFrame();
      onAngleChange(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      stateRef.current.angle = Math.PI;
      stateRef.current.velocity = 0;
      drawFrame();
      onAngleChange(180);
    }
  }

  const deg = Math.round((normalizeAngle(stateRef.current.angle) * 180) / Math.PI);

  return (
    <canvas
      ref={canvasRef}
      className="bodega-bottle-canvas"
      role="slider"
      tabIndex={0}
      aria-label={`Botella interactiva 360 grados de ${wine.name}. Arrastra o usa las flechas para girar entre etiqueta frontal y contraetiqueta.`}
      aria-valuemin={0}
      aria-valuemax={360}
      aria-valuenow={deg}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    />
  );
}
