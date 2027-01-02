"use client";

import { useEffect, useRef } from "react";

// Build circular cross sections along a trefoil, perpendicular to its tangent.
function trefoil(segments: number, sides: number) {
  const points = [];
  const tau = 2 * Math.PI;
  for (let i = 0; i < segments; i++) {
    const t = tau * i / segments;
    const x = Math.sin(t) + 2 * Math.sin(2*t);
    const y = Math.cos(t) - 2 * Math.cos(2*t);
    const z = -Math.sin(3*t);
    const dx = Math.cos(t) + 4 * Math.cos(2*t);
    const dy = -Math.sin(t) + 4 * Math.sin(2*t);
    const dz = -3 * Math.cos(3*t);
    const flat = Math.hypot(dx, dy);
    const length = Math.hypot(flat, dz);
    for (let j = 0; j < sides; j++) {
      const a = tau * j / sides;
      const u = Math.cos(a), v = Math.sin(a);
      const nx = (-dy*u - dx*dz*v/length) / flat;
      const ny = (dx*u - dy*dz*v/length) / flat;
      const nz = flat*v / length;
      points.push({
        x: x + .72*nx, y: y + .72*ny, z: z + .72*nz,
        light: Math.max(.07, .36 + .45*nz - .22*ny - .14*nx),
        jitterX: Math.random() - .5, jitterY: Math.random() - .5,
      });
    }
  }
  return points;
}

export default function PointCloud() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let points: ReturnType<typeof trefoil> = [];
    let pointScale = 1;
    let visible = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    let frame = 0, targetX = 0, targetY = 0, tiltX = 0, tiltY = 0;

    function draw() {
      frame = 0;
      if (!visible) return;
      const width = canvas.clientWidth;
      const size = Math.min(1200, Math.round(width * 2));
      if (!size) return;
      if (canvas.width !== size) canvas.width = canvas.height = size;
      const compact = width < 440;
      const scale = compact ? 1.4 : 1;
      if (!points.length || pointScale !== scale) {
        points = compact ? trefoil(224, 40) : trefoil(320, 56);
        pointScale = scale;
      }
      const still = reduced.matches || document.documentElement.dataset.motion === "off";
      const progress = still ? 1 : Math.min(1, (performance.now()-start)/1500);
      const spread = 6 * (1-progress)**4;
      tiltX += (targetX-tiltX)*.12;
      tiltY += (targetY-tiltY)*.12;
      const ax = still ? 0 : tiltX;
      const ay = still ? 0 : tiltY;
      const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
      ctx.clearRect(0,0,size,size);
      ctx.setTransform(size/8,0,0,size/8,size/2,size/2);
      ctx.rotate(-.38);
      ctx.fillStyle = getComputedStyle(canvas).color;
      for (const p of points) {
        const depth = p.z*cx - p.x*sx;
        const x = p.x*cx + p.z*sx + spread*p.jitterX;
        const y = p.y*cy + depth*sy + spread*p.jitterY;
        ctx.globalAlpha = Math.min(1, p.light * (.74 + .28*depth));
        const r = (.03 + .005*depth) * pointScale;
        ctx.fillRect(x,y,r,r);
      }
      ctx.resetTransform();
      if (!still && (progress < 1 || Math.abs(targetX-tiltX)+Math.abs(targetY-tiltY) > .001)) schedule();
    }
    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }
    function move(event: PointerEvent) {
      if (event.pointerType === "touch" || reduced.matches || document.documentElement.dataset.motion === "off") return;
      targetX = (event.offsetX/canvas.clientWidth - .5)*.8;
      targetY = (event.offsetY/canvas.clientHeight - .5)*.8;
      schedule();
    }
    function reset() {
      targetX = targetY = 0;
      schedule();
    }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    visibility.observe(canvas);
    const resize = new ResizeObserver(schedule);
    resize.observe(canvas);
    const observer = new MutationObserver(schedule);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-motion"] });
    reduced.addEventListener("change", reset);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resize.disconnect();
      observer.disconnect();
      reduced.removeEventListener("change", reset);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <figure className="cloud">
      <canvas ref={ref} width="300" height="300" role="img" aria-label="A trefoil knot formed from a cloud of points" />
      <figcaption>Fig. 01 &nbsp; / &nbsp; Trefoil knot</figcaption>
    </figure>
  );
}
