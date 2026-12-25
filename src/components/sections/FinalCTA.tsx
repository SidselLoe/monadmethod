import { useEffect, useRef } from "react";
import { offerLine } from "@/data/monadOs";
import { buildStars, drawSky, placeSymbol } from "@/lib/monadSky";

// Seconds the galaxies turn before they gather, and how long the gathering takes.
const TURN = 2;
const GATHER = 6;

/**
 * The close of the page. When it comes into view the galaxies turn, then gather into
 * the Monad on their own. The button is there from the first moment.
 * With reduced motion switched on, the finished symbol is shown still.
 */
const FinalCTA = () => {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const symbolRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!stage || !canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 640;
    const stars = buildStars(small ? 3200 : 4400, small ? 450 : 900);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let clock = 0;
    const draw = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const view = { W, H, dpr, cx: W / 2, cy: H * 0.33, sc: Math.min(W * 0.27, H * 0.165) };
      const p = still ? 1 : Math.min(1, Math.max(0, (clock - TURN) / GATHER));
      drawSky(ctx, stars, view, clock, p);
      placeSymbol(symbolRef.current, view, p);
    };
    const size = () => {
      canvas.width = stage.clientWidth * dpr;
      canvas.height = stage.clientHeight * dpr;
      draw();
    };
    size();
    window.addEventListener("resize", size);
    if (still) return () => window.removeEventListener("resize", size);

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      // The clock only runs while the section is on screen.
      clock += last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        last = 0;
        if (entry.isIntersecting) frame = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );
    observer.observe(stage);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", size);
    };
  }, []);

  return (
    <section ref={stageRef} data-closing-sky className="relative h-[88svh] min-h-[600px] max-h-[900px] overflow-hidden bg-ink">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <svg ref={symbolRef} viewBox="-1 -1 102 102" aria-hidden="true" className="absolute" style={{ opacity: 0 }}>
        <circle cx="50" cy="50" r="43.25" fill="none" stroke="#7ec8c8" strokeWidth="13.5" />
        <circle cx="50" cy="50" r="10" fill="#7ec8c8" />
      </svg>
      {/* Quiets the stars behind the words so the price stays easy to read. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[46%]"
        style={{ background: "radial-gradient(ellipse 60% 55% at 50% 48%, hsl(var(--ink) / 0.82), hsl(var(--ink) / 0))" }}
      />
      <div className="absolute inset-x-6 top-[59%] mx-auto max-w-[760px] text-center">
        <h2 className="text-[34px] leading-[1.08] sm:text-[52px] font-extrabold tracking-[-0.03em] text-ink-foreground [text-wrap:balance]">
          Your next chapter <span className="text-mint">starts this week</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[460px] text-[16px] sm:text-[18px] leading-[1.6] text-mint-light">
          {offerLine().split(/(?<=\.) /).map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </p>
        <a
          href="#offer"
          className="mt-7 inline-flex bg-accent text-accent-foreground text-[13px] font-semibold uppercase tracking-[0.3px] px-7 py-3.5 rounded-full hover:bg-accent/90 transition-colors"
        >
          Join Monad OS
        </a>
      </div>
    </section>
  );
};

export default FinalCTA;
