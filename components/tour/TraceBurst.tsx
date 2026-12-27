"use client";

import * as React from "react";

/**
 * A half-dome of fine lines fanning out from one point on the bottom edge, slowly turning in 3D.
 * Small sparks travel inward along some lines, back to the centre: many sales, traced to one source.
 *
 * Drawn on a 2D canvas: every frame is a handful of batched strokes plus one gradient pass,
 * so it stays smooth. It pauses when off screen or in a background tab, and
 * renders a single still frame for reduced-motion users.
 */

type Ray = { x: number; y: number; z: number; len: number; dot: boolean; spark: number; sparkSpeed: number };

const RAYS = 230;
const SPARKS = 26;

function makeRays(): Ray[] {
  // Seeded so the shape is identical on every visit.
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const rays: Ray[] = [];
  for (let i = 0; i < RAYS; i++) {
    const az = rnd() * Math.PI * 2;
    // Bias toward the horizon a little, like a dome seen from the side.
    const el = 0.05 + Math.pow(rnd(), 1.15) * (Math.PI / 2 - 0.08);
    const c = Math.cos(el);
    rays.push({
      x: c * Math.cos(az),
      y: Math.sin(el),
      z: c * Math.sin(az),
      len: 0.55 + rnd() * 0.45,
      dot: rnd() < 0.62,
      spark: i < SPARKS ? rnd() : -1,
      sparkSpeed: 0.12 + rnd() * 0.16,
    });
  }
  // Spread the sparks across the dome instead of the first N rays.
  for (let i = 0; i < SPARKS; i++) {
    const j = Math.floor(rnd() * RAYS);
    [rays[i].spark, rays[j].spark] = [rays[j].spark, rays[i].spark];
    [rays[i].sparkSpeed, rays[j].sparkSpeed] = [rays[j].sparkSpeed, rays[i].sparkSpeed];
  }
  return rays;
}

export default function TraceBurst({
  anchorRef,
  side = "bottom",
  className,
}: {
  /**
   * side="bottom": the burst rises from the bottom edge, centred under this element.
   * side="right": the burst sprays in from the right edge, level with the top of this element.
   */
  anchorRef?: React.RefObject<HTMLElement>;
  side?: "bottom" | "right";
  className?: string;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const glowRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rays = makeRays();
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    let w = 0, h = 0, ox = 0, oy = 0, R = 0, dpr = 1;
    let grad: CanvasGradient | null = null;

    const layout = () => {
      const r = canvas.getBoundingClientRect();
      dpr = 1; // like Stripe: hairlines at 1x look the same on Retina and cost a quarter of the pixels
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const a = anchorRef?.current?.getBoundingClientRect();
      if (side === "right") {
        // The canvas only needs to be as tall as the fan.
        ox = w + 1;
        oy = a ? a.top - r.top : h / 2;
        R = Math.min(w * 0.9, 640);
      } else {
        ox = a ? a.left + a.width / 2 - r.left : w / 2;
        oy = h - 1;
        R = Math.min(h * 0.66, w * 0.4, 620);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, R);
      grad.addColorStop(0, "#ff8a3d");
      grad.addColorStop(0.22, "#ff7a8a");
      grad.addColorStop(0.5, "#b05cff");
      grad.addColorStop(0.8, "rgba(107,77,255,0.85)");
      grad.addColorStop(1, "rgba(77,91,255,0.25)");
      if (glowRef.current) {
        glowRef.current.style.left = `${ox}px`;
        glowRef.current.style.top = side === "right" ? `${oy}px` : "";
        glowRef.current.style.width = `${side === "right" ? R * 1.25 : R * 3.1}px`;
        glowRef.current.style.height = `${side === "right" ? R * 3.1 : R * 1.25}px`;
      }
    };

    const WIDE = 1.45; // a low, wide dome
    const TILT = 0.2; // camera looks slightly down onto the dome
    const ct = Math.cos(TILT), st = Math.sin(TILT);
    const buckets: Path2D[] = [];
    const sparkPath = { p: new Path2D() };

    const draw = (t: number, grow: number) => {
      ctx.clearRect(0, 0, w, h);
      const rot = t * 0.045; // radians per second: one turn every ~2.3 minutes
      const cr = Math.cos(rot), sr = Math.sin(rot);
      buckets[0] = new Path2D(); // back
      buckets[1] = new Path2D(); // middle
      buckets[2] = new Path2D(); // front
      sparkPath.p = new Path2D();

      for (const r of rays) {
        const x = r.x * cr - r.z * sr;
        const z = r.x * sr + r.z * cr;
        const yy = r.y * ct + z * st;
        const zz = z * ct - r.y * st; // depth toward the viewer
        if (yy < 0.015) continue; // would dip below the line
        const persp = 1 / (1 - zz * 0.22);
        const L = r.len * R * grow * persp;
        // "along" runs out from the edge, "across" spreads along it
        const along = yy * L, across = x * L * WIDE;
        const tx = side === "right" ? ox - along : ox + across;
        const ty = side === "right" ? oy + across : oy - along;
        const b = zz < -0.3 ? 0 : zz < 0.3 ? 1 : 2;
        const p = buckets[b];
        p.moveTo(ox, oy);
        p.lineTo(tx, ty);
        if (r.dot && grow > 0.98) {
          const dr = b === 2 ? 1.9 : b === 1 ? 1.5 : 1.1;
          p.moveTo(tx + dr, ty);
          p.arc(tx, ty, dr, 0, Math.PI * 2);
        }
        if (r.spark >= 0 && grow > 0.98 && !reduced) {
          // travels inward, tip -> centre, then starts again
          const f = 1 - ((r.spark + t * r.sparkSpeed) % 1);
          const sx = ox + (tx - ox) * f;
          const sy = oy + (ty - oy) * f;
          sparkPath.p.moveTo(sx + 2.2, sy);
          sparkPath.p.arc(sx, sy, 2.2, 0, Math.PI * 2);
        }
      }

      // Draw everything in one ink, then colour it in a single pass:
      // warm at the centre, violet toward the tips, fading out at the very ends.
      ctx.globalCompositeOperation = "source-over";
      ctx.lineWidth = 0.75;
      ctx.strokeStyle = "#000";
      ctx.fillStyle = "#000";
      const alphas = [0.28, 0.55, 0.9];
      for (let b = 0; b < 3; b++) {
        ctx.globalAlpha = alphas[b];
        ctx.stroke(buckets[b]);
        ctx.fill(buckets[b]);
      }
      ctx.globalAlpha = 1;
      ctx.fill(sparkPath.p);
      ctx.globalCompositeOperation = "source-in";
      ctx.fillStyle = grad!;
      ctx.fillRect(0, 0, w, h);
      // Sparks get a soft white core so they read as light.
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 0.7;
      ctx.fillStyle = "#fff";
      ctx.fill(sparkPath.p);
      ctx.globalAlpha = 1;
    };

    layout();

    let raf = 0;
    let running = false;
    let visible = true;
    const start = performance.now();
    const GROW_MS = 1600;

    let last = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      // The motion is slow, so ~30 redraws a second look identical and leave the page room to scroll at 60.
      if (now - last < 30) return;
      last = now;
      const el = now - start;
      const g = Math.min(1, el / GROW_MS);
      const grow = 1 - Math.pow(1 - g, 3);
      draw(el / 1000, grow);
    };
    const play = () => {
      if (running || reduced) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    if (reduced) draw(8, 1);
    else play();

    const ro = new ResizeObserver(() => {
      layout();
      if (reduced || !running) draw(reduced ? 8 : (performance.now() - start) / 1000, 1);
    });
    ro.observe(canvas);
    if (anchorRef?.current) ro.observe(anchorRef.current);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !document.hidden) play();
      else stop();
    });
    io.observe(canvas);

    const onVis = () => (document.hidden || !visible ? stop() : play());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [anchorRef, side]);

  return (
    <div aria-hidden className={className}>
      {/* Soft dusk glow behind the lines (static, so it costs nothing per frame) */}
      <div
        ref={glowRef}
        className={
          side === "right"
            ? "absolute -translate-x-[62%] -translate-y-1/2 rounded-[50%]"
            : "absolute bottom-0 -translate-x-1/2 translate-y-[38%] rounded-[50%]"
        }
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,150,110,0.55), rgba(255,140,190,0.38) 38%, rgba(190,160,255,0.28) 66%, rgba(190,160,255,0) 100%)",
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
