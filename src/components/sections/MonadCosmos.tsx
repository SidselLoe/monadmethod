import { useEffect, useRef, useState } from "react";

/**
 * Why it's called the Monad, shown instead of explained.
 *
 * A dark sky of slowly turning galaxies. As the visitor scrolls, every star spirals in
 * and the sky becomes one sharp Monad symbol. Three lines change with it.
 *
 * With reduced motion switched on, the finished symbol and the three lines are shown still.
 */
type Beat = { title: string; accent: string; body: string };

const beats: Beat[] = [
  {
    title: "Everything came from one",
    accent: "one",
    body: "The Pythagoreans called it the monad: the one that every number, and then everything else, unfolds from.",
  },
  {
    title: "The whole universe, mirrored in you",
    accent: "mirrored in you",
    body: "Leibniz wrote that every being reflects the entire universe from its own point of view. He called each one a monad.",
  },
  {
    title: "It was never missing",
    accent: "never missing",
    body: "In this work, the monad is you.",
  },
];

const TAU = Math.PI * 2;
const ss = (a: number, b: number, v: number) => {
  v = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return v * v * (3 - 2 * v);
};

type Galaxy = { cx: number; cy: number; cz: number; size: number; ti: number; tz: number; w: number; arms: number };
type Star = {
  stay?: boolean; sx?: number; sy?: number; sz?: number;
  tx?: number; ty?: number; d?: number; g?: Galaxy; rr?: number; a0?: number; h?: number;
  fx?: number; fy?: number; fz?: number;
  ph: number; tw: number; r: number; teal: boolean;
};

const galaxies: Galaxy[] = [
  { cx: -0.15, cy: -0.1, cz: 0.2, size: 2.5, ti: 1.12, tz: 0.38, w: 0.42, arms: 2 },
  { cx: 1.35, cy: 3.1, cz: 1.2, size: 1.55, ti: 0.75, tz: -0.7, w: -0.36, arms: 3 },
  { cx: -1.5, cy: 4.4, cz: 0.9, size: 1.25, ti: 1.3, tz: 1.0, w: 0.5, arms: 2 },
  { cx: 1.5, cy: -2.0, cz: 2.6, size: 0.95, ti: 0.5, tz: 0.3, w: 0.4, arms: 2 },
];

const buildStars = (count: number, far: number) => {
  let s = 23;
  const rnd = () => ((s = (s * 16807) % 2147483647), (s - 1) / 2147483646);
  const stars: Star[] = [];
  for (let i = 0; i < count; i++) {
    // Where this star ends up: the dot (12%) or the ring, in the logo's own proportions.
    const a = rnd() * TAU;
    const r = i < count * 0.12 ? Math.sqrt(rnd()) * 0.231 : Math.sqrt(0.712 + rnd() * (1.336 - 0.712));
    const q: Star = { tx: Math.cos(a) * r, ty: Math.sin(a) * r, ph: rnd() * TAU, tw: 0.6 + rnd() * 2.2, d: rnd(), teal: rnd() < 0.3, r: 0 };
    const big = rnd();
    q.r = big > 0.985 ? 2.0 : big > 0.9 ? 1.3 : 0.65 + rnd() * 0.5;
    if (rnd() < 0.9) {
      const g = galaxies[Math.min(galaxies.length - 1, Math.floor(Math.pow(rnd(), 1.15) * galaxies.length))];
      const core = rnd() < 0.22;
      q.g = g;
      q.rr = core ? Math.pow(rnd(), 1.6) * 0.22 * g.size : (0.12 + Math.pow(rnd(), 0.75) * 0.88) * g.size;
      q.a0 = Math.floor(rnd() * g.arms) * (TAU / g.arms) + (q.rr / g.size) * 4.6 + (rnd() - 0.5) * (core ? TAU : 0.42);
      q.h = (rnd() - 0.5) * 0.1 * g.size * (core ? 1.6 : 1);
      if (core && rnd() < 0.5) q.r += 0.35;
    } else {
      q.fx = (rnd() - 0.5) * 8;
      q.fy = (rnd() - 0.5) * 11;
      q.fz = (rnd() - 0.5) * 7;
    }
    stars.push(q);
  }
  for (let i = 0; i < far; i++) {
    stars.push({ stay: true, sx: (rnd() - 0.5) * 13, sy: (rnd() - 0.5) * 17, sz: 2 + rnd() * 8, ph: rnd() * TAU, tw: 0.5 + rnd() * 2, r: 0.3 + rnd() * 0.5, teal: rnd() < 0.2 });
  }
  return stars;
};

const Title = ({ beat, className }: { beat: Beat; className: string }) => {
  const i = beat.title.lastIndexOf(beat.accent);
  return (
    <h3 className={className}>
      {beat.title.slice(0, i)}
      <span className="text-mint">{beat.accent}</span>
      {beat.title.slice(i + beat.accent.length)}
    </h3>
  );
};

const Symbol = ({ className }: { className?: string }) => (
  <svg viewBox="-1 -1 102 102" aria-hidden="true" className={className}>
    <circle cx="50" cy="50" r="43.25" fill="none" stroke="#7ec8c8" strokeWidth="13.5" />
    <circle cx="50" cy="50" r="10" fill="#7ec8c8" />
  </svg>
);

const MonadCosmos = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const symbolRef = useRef<SVGSVGElement | null>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (still) return;
    const track = trackRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!track || !stage || !canvas || !ctx) return;

    const small = window.innerWidth < 640;
    const stars = buildStars(small ? 3200 : 4400, small ? 450 : 900);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    const size = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
    };
    size();
    window.addEventListener("resize", size);

    const target = () => {
      const rect = track.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      return distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0;
    };

    const draw = (t: number, raw: number) => {
      // The symbol is whole a little before the end, so it gets a moment on screen.
      const p = Math.min(1, raw / 0.9);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H * 0.36;
      const sc = Math.min(W * 0.3, H * 0.17);
      const kx = Math.max(1, (W / H) * 1.7); // spread the sky sideways on wide screens
      const fin = ss(0.92, 1, p);
      const cyB = Math.cos(t * 0.02);
      const syB = Math.sin(t * 0.02);
      const drift = t * 0.035;

      const glow = 1 - ss(0.05, 0.55, p);
      if (glow > 0) {
        for (const g of galaxies) {
          const X = g.cx * kx + Math.sin(drift + g.cz) * 0.25;
          const pr = 4 / (4 + g.cz);
          const px = cx + X * sc * pr;
          const py = cy + g.cy * sc * pr;
          const R = g.size * sc * pr * 0.55;
          const gr = ctx.createRadialGradient(px, py, 0, px, py, R);
          gr.addColorStop(0, `rgba(210,240,240,${0.3 * glow})`);
          gr.addColorStop(0.25, `rgba(126,200,200,${0.12 * glow})`);
          gr.addColorStop(1, "rgba(126,200,200,0)");
          ctx.globalAlpha = 1;
          ctx.fillStyle = gr;
          ctx.beginPath();
          ctx.arc(px, py, R, 0, TAU);
          ctx.fill();
        }
      }

      for (const q of stars) {
        const tw = 0.72 + 0.28 * Math.sin(t * q.tw + q.ph);
        if (q.stay) {
          const X = q.sx! * cyB + q.sz! * syB;
          const Z = -q.sx! * syB + q.sz! * cyB + 6;
          const pr = 4 / (4 + Z);
          ctx.globalAlpha = 0.3 + 0.35 * tw;
          ctx.fillStyle = q.teal ? "#7ec8c8" : "#ffffff";
          ctx.beginPath();
          ctx.arc(cx + X * sc * pr * 1.4 * kx, cy + q.sy! * sc * pr * 1.4 + H * 0.12, q.r, 0, TAU);
          ctx.fill();
          continue;
        }
        if (fin >= 1) continue;
        let X: number, Y: number, Z: number;
        if (q.g) {
          const g = q.g;
          const ang = q.a0! + (g.w * t) / (0.35 + q.rr! / g.size);
          const lx = Math.cos(ang) * q.rr!;
          const lz = Math.sin(ang) * q.rr!;
          const y1 = q.h! * Math.cos(g.ti) - lz * Math.sin(g.ti);
          const z1 = q.h! * Math.sin(g.ti) + lz * Math.cos(g.ti);
          X = g.cx * kx + lx * Math.cos(g.tz) - y1 * Math.sin(g.tz) + Math.sin(drift + g.cz) * 0.25;
          Y = g.cy + lx * Math.sin(g.tz) + y1 * Math.cos(g.tz);
          Z = g.cz + z1;
        } else {
          X = q.fx! * kx + Math.sin(t * 0.1 + q.ph) * 0.2;
          Y = q.fy!;
          Z = q.fz!;
        }
        // Gather: each star spirals in toward its place in the symbol.
        const e = ss(0, 1, p * 1.4 - q.d! * 0.4);
        const sw = (1 - e) * (1 - e) * 3.2;
        const cs = Math.cos(sw);
        const sn = Math.sin(sw);
        X += (q.tx! * cs - q.ty! * sn - X) * e;
        Y += (q.tx! * sn + q.ty! * cs - Y) * e;
        Z += (0 - Z) * e;
        const pr = 4 / (4 + Math.max(-3.2, Z));
        const px = cx + X * sc * pr;
        const py = cy + Y * sc * pr;
        if (px < -20 || px > W + 20 || py < -20 || py > H + 20) continue;
        const al = Math.min(1, (0.78 + 0.22 * e) * (0.55 + 0.45 * Math.min(1.4, pr)) * (e > 0.8 ? 1 : tw)) * (1 - fin);
        const rad = (q.r + (1.5 - q.r) * e) * Math.min(1.5, pr);
        ctx.fillStyle = q.teal || e > 0.55 ? "#7ec8c8" : "#ffffff";
        if (q.r > 1.5 && e < 0.5) {
          ctx.globalAlpha = al * 0.13;
          ctx.beginPath();
          ctx.arc(px, py, rad * 3.4, 0, TAU);
          ctx.fill();
        }
        ctx.globalAlpha = al;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, TAU);
        ctx.fill();
      }

      // The stars hand over to the real symbol, so the ending is sharp.
      const sym = symbolRef.current;
      if (sym) {
        const d = sc * 2 * 1.156;
        sym.style.width = `${d}px`;
        sym.style.height = `${d}px`;
        sym.style.left = `${cx - d / 2}px`;
        sym.style.top = `${cy - d / 2}px`;
        sym.style.opacity = String(ss(0.9, 0.985, p));
      }
      const position = p * beats.length;
      textRefs.current.forEach((el, i) => {
        if (!el) return;
        const local = position - i;
        const fadeIn = i === 0 ? 1 : ss(-0.02, 0.12, local);
        const fadeOut = i === beats.length - 1 ? 1 : 1 - ss(0.84, 0.97, local);
        el.style.opacity = String(Math.min(fadeIn, fadeOut));
      });
    };

    let frame = 0;
    let running = false;
    let shown = -1;
    const start = performance.now();
    const tick = () => {
      const goal = target();
      shown = shown < 0 ? goal : shown + (goal - shown) * 0.14;
      if (Math.abs(goal - shown) < 0.0005) shown = goal;
      draw((performance.now() - start) / 1000, shown);
      if (running) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        frame = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });
    observer.observe(track);
    draw(0, target());

    return () => {
      running = false;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", size);
    };
  }, [still]);

  const titleClass = "text-[32px] leading-[1.08] sm:text-[48px] md:text-[56px] font-extrabold tracking-[-0.03em] text-ink-foreground";
  const eyebrow = (
    <h2 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-ink-foreground/60">Why it's called the Monad</h2>
  );

  if (still) {
    return (
      <div className="bg-ink px-8 pt-[100px] pb-10 text-center">
        {eyebrow}
        <Symbol className="mx-auto mt-10 w-[min(52vw,260px)]" />
        <div className="mx-auto mt-14 max-w-[720px] space-y-14">
          {beats.map((b) => (
            <div key={b.title}>
              <Title beat={b} className={titleClass} />
              <p className="mx-auto mt-5 max-w-[520px] text-[16px] leading-[1.7] text-ink-foreground/75">{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={trackRef} data-monad-cosmos className="relative bg-ink" style={{ height: "calc(100svh + 240vh)" }}>
      <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <svg ref={symbolRef} viewBox="-1 -1 102 102" aria-hidden="true" className="absolute" style={{ opacity: 0 }}>
          <circle cx="50" cy="50" r="43.25" fill="none" stroke="#7ec8c8" strokeWidth="13.5" />
          <circle cx="50" cy="50" r="10" fill="#7ec8c8" />
        </svg>
        <div className="absolute inset-x-0 top-[92px] text-center">{eyebrow}</div>
        <div className="absolute inset-x-6 top-[62%] mx-auto max-w-[760px]">
          {beats.map((b, i) => (
            <div
              key={b.title}
              ref={(el) => (textRefs.current[i] = el)}
              className="absolute inset-x-0 top-0 text-center"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <Title beat={b} className={titleClass} />
              <p className="mx-auto mt-4 max-w-[520px] text-[15px] leading-[1.65] text-ink-foreground/75 sm:text-[17px]">{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MonadCosmos;
