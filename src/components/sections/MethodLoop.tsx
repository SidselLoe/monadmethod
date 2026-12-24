import { useEffect, useRef, useState } from "react";

export type LoopPart = { label: string; title: string; body: string };

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * The three parts of the method as one continuous circle.
 *
 * A single light travels once around the Monad ring as the visitor scrolls, and the
 * words change with it. There are no markers, steps or segments on the ring: it is one
 * unbroken line, and by the end it has become the Monad symbol.
 *
 * With reduced motion switched on, the three parts are simply listed under a still symbol.
 */
const MethodLoop = ({ parts }: { parts: LoopPart[] }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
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
      const angle = p * 360;
      if (lightRef.current) lightRef.current.style.transform = `rotate(${angle}deg)`;
      if (glowRef.current) glowRef.current.style.transform = `rotate(${angle}deg)`;
      // The ring fills in behind the light, and the center arrives with it.
      if (ringRef.current) ringRef.current.style.opacity = String(0.22 + 0.78 * ease(p));
      if (dotRef.current) {
        dotRef.current.style.opacity = String(0.25 + 0.75 * ease(p));
        dotRef.current.style.transform = `scale(${0.4 + 0.6 * ease(p)})`;
      }
      const position = p * parts.length;
      textRefs.current.forEach((el, i) => {
        if (!el) return;
        const local = position - i; // 0 → 1 while this part is on stage
        const fadeIn = i === 0 ? 1 : clamp((local + 0.12) / 0.24);
        const fadeOut = i === parts.length - 1 ? 1 : clamp((1 - local + 0.12) / 0.24);
        const visible = ease(Math.min(fadeIn, fadeOut));
        el.style.opacity = String(visible);
        el.style.transform = `translateY(${(1 - visible) * (local < 0.5 ? 14 : -14)}px)`;
        el.style.pointerEvents = visible > 0.5 ? "auto" : "none";
      });
    };

    const tick = () => {
      const goal = target();
      shown = shown < 0 ? goal : shown + (goal - shown) * 0.14;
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
    <div className="relative mx-auto aspect-square w-[min(40svh,62vw,400px)] shrink-0" aria-hidden="true">
      {/* The ring: one unbroken line */}
      <div ref={ringRef} className="method-loop-ring absolute inset-0 rounded-full" style={{ opacity: still ? 1 : 0.22 }} />
      {!still && (
        <>
          <div ref={glowRef} className="method-loop-light method-loop-glow absolute inset-[-10px] rounded-full" />
          <div ref={lightRef} className="method-loop-light absolute inset-0 rounded-full" />
        </>
      )}
      <div className="absolute inset-0 flex items-center justify-center">
        <div ref={dotRef} className="h-[17%] w-[17%] rounded-full bg-mint" style={still ? undefined : { opacity: 0.25, transform: "scale(0.4)" }} />
      </div>
    </div>
  );

  if (still) {
    return (
      <div className="mt-14">
        {symbol}
        <div className="mx-auto mt-12 max-w-[620px] space-y-10 text-center">
          {parts.map((p) => (
            <div key={p.title}>
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-foreground/70">{p.label}</p>
              <h3 className="mt-3 text-[24px] font-extrabold text-foreground">{p.title}</h3>
              <p className="mt-3 text-[16px] text-body leading-[1.7]">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={trackRef} data-method-loop className="relative" style={{ height: `calc(100svh + ${parts.length * 60}vh)` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center pt-[72px]">
        {symbol}
        <div className="relative mt-[5svh] w-full max-w-[620px] h-[40svh] max-h-[300px] min-h-[230px]">
          {parts.map((p, i) => (
            <div
              key={p.title}
              ref={(el) => (textRefs.current[i] = el)}
              className="absolute inset-x-0 top-0 text-center will-change-[opacity,transform]"
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-foreground/70">{p.label}</p>
              <h3 className="mt-3 text-[24px] sm:text-[30px] font-extrabold text-foreground tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-4 text-[15px] sm:text-[17px] text-body leading-[1.7]">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MethodLoop;
