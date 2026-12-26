import { useEffect, useRef, useState } from "react";
import { buildStars, drawSky, placeSymbol, ss } from "@/lib/monadSky";

/**
 * Why it's called the Monad, shown instead of explained.
 *
 * A dark sky of slowly turning galaxies. As the visitor scrolls, every star spirals in
 * and the sky becomes one sharp Monad symbol. One line stays with it throughout.
 *
 * With reduced motion switched on, the finished symbol and the line are shown still.
 */
type Beat = { title: string; accent: string; body: string };

const beats: Beat[] = [
  {
    title: "The whole universe, mirrored in you",
    accent: "mirrored in you",
    body: "Monad comes from the Greek word for one. In this work, the one is you.",
  },
];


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
      const view = { W, H, dpr, cx: W / 2, cy: H * 0.36, sc: Math.min(W * 0.3, H * 0.17) };
      drawSky(ctx, stars, view, t, p);
      placeSymbol(symbolRef.current, view, p);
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
    <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mint">Why it's called the Monad</h2>
  );

  if (still) {
    return (
      <div className="bg-foreground px-8 pt-[100px] pb-10 text-center">
        {eyebrow}
        <Symbol className="mx-auto mt-10 w-[min(52vw,260px)]" />
        <div className="mx-auto mt-14 max-w-[720px] space-y-14">
          {beats.map((b) => (
            <div key={b.title}>
              <Title beat={b} className={titleClass} />
              <p className="mx-auto mt-5 max-w-[520px] text-[16px] leading-[1.7] text-mint-light">{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={trackRef} data-monad-cosmos className="relative bg-foreground" style={{ height: "calc(100svh + 240vh)" }}>
      <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <svg ref={symbolRef} viewBox="-1 -1 102 102" aria-hidden="true" className="absolute" style={{ opacity: 0 }}>
          <circle cx="50" cy="50" r="43.25" fill="none" stroke="#7ec8c8" strokeWidth="13.5" />
          <circle cx="50" cy="50" r="10" fill="#7ec8c8" />
        </svg>
        <div className="absolute inset-x-6 top-[62%] mx-auto max-w-[760px]">
          <div className="absolute inset-x-0 -top-11 text-center">{eyebrow}</div>
          {beats.map((b, i) => (
            <div
              key={b.title}
              ref={(el) => (textRefs.current[i] = el)}
              className="absolute inset-x-0 top-0 text-center"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <Title beat={b} className={titleClass} />
              <p className="mx-auto mt-4 max-w-[520px] text-[15px] leading-[1.65] text-mint-light sm:text-[17px]">{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MonadCosmos;
