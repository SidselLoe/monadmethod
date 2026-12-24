import { useEffect, useRef, useState } from "react";

export type LoopPart = { label: string; title: string; accent?: string; body: string };

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/**
 * The three parts of the method as one circle.
 *
 * The Monad symbol, flat and bold on a dark stage. As the visitor scrolls, the ring draws
 * itself once around the dot and the words change with it. Nothing else moves: no glow,
 * no markers, no steps. By the end the circle is whole.
 *
 * With reduced motion switched on, the three parts are listed under the finished symbol.
 */
const R = 43.25; // ring radius in a 100 × 100 box: outer diameter 100, stroke 13.5, dot 20 (logo ratios)

const Title = ({ part, className }: { part: LoopPart; className: string }) => {
  const i = part.accent ? part.title.lastIndexOf(part.accent) : -1;
  return (
    <h3 className={className}>
      {i < 0 ? part.title : (
        <>
          {part.title.slice(0, i)}
          <span className="text-mint">{part.accent}</span>
          {part.title.slice(i + part.accent!.length)}
        </>
      )}
    </h3>
  );
};

const MethodLoop = ({ parts }: { parts: LoopPart[] }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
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
    if (!track) return;

    let frame = 0;
    let running = false;
    let shown = -1;

    const target = () => {
      const rect = track.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      return distance > 0 ? clamp(-rect.top / distance) : 0;
    };

    const paint = (p: number) => {
      // The ring closes a little before the end, so the whole symbol gets a moment on screen.
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(1 - clamp(p / 0.92));
      const position = clamp(p / 0.92) * parts.length;
      textRefs.current.forEach((el, i) => {
        if (!el) return;
        const local = position - i;
        const fadeIn = i === 0 ? 1 : clamp((local + 0.08) / 0.16);
        const fadeOut = i === parts.length - 1 ? 1 : clamp((1 - local + 0.08) / 0.16);
        el.style.opacity = String(Math.min(fadeIn, fadeOut));
      });
    };

    const tick = () => {
      const goal = target();
      shown = shown < 0 ? goal : shown + (goal - shown) * 0.18;
      if (Math.abs(goal - shown) < 0.0005) shown = goal;
      paint(shown);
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
    paint(target());

    return () => {
      running = false;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [still, parts.length]);

  const symbol = (
    <svg viewBox="-1 -1 102 102" aria-hidden="true" className="mx-auto w-[min(30svh,52vw,300px)] shrink-0 text-mint">
      <circle cx="50" cy="50" r={R} fill="none" stroke="currentColor" strokeWidth="13.5" opacity="0.16" />
      <circle
        ref={ringRef}
        cx="50"
        cy="50"
        r={R}
        fill="none"
        stroke="currentColor"
        strokeWidth="13.5"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={still ? 0 : 1}
        transform="rotate(-90 50 50)"
      />
      <circle cx="50" cy="50" r="10" fill="currentColor" />
    </svg>
  );

  const titleClass = "text-[34px] leading-[1.08] sm:text-[52px] md:text-[60px] font-extrabold tracking-[-0.03em] text-ink-foreground";

  if (still) {
    return (
      <div className="bg-ink px-8 py-[100px]">
        {symbol}
        <div className="mx-auto mt-14 max-w-[720px] space-y-14 text-center">
          {parts.map((p) => (
            <div key={p.title}>
              <Title part={p} className={titleClass} />
              <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-[1.7] text-ink-foreground/75">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={trackRef} data-method-loop className="relative bg-ink" style={{ height: `calc(100svh + ${parts.length * 60}vh)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center px-8 pt-[72px]">
        {symbol}
        <div className="relative mt-[6svh] h-[38svh] max-h-[320px] min-h-[240px] w-full max-w-[760px]">
          {parts.map((p, i) => (
            <div
              key={p.title}
              ref={(el) => (textRefs.current[i] = el)}
              className="absolute inset-x-0 top-0 text-center"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <Title part={p} className={titleClass} />
              <p className="mx-auto mt-5 max-w-[560px] text-[15px] leading-[1.7] text-ink-foreground/75 sm:text-[17px]">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MethodLoop;
