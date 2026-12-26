import { useRef, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/sections/Footer";
import ClosingSky from "@/components/sections/ClosingSky";
import MethodLoop from "@/components/sections/MethodLoop";
import MonadMark from "@/components/MonadMark";
import SplitHeading from "@/components/SplitHeading";
import UpgradeSignup from "@/components/sections/upgrade/UpgradeSignup";
import usePageMeta from "@/hooks/usePageMeta";
import { upgrade, workshopOpen } from "@/data/upgrade2027";

const sidselPhoto = "https://hciqvcspehfitlgclhud.supabase.co/storage/v1/object/public/sidsel/Headshot%201.jpg";

const ceilings = [
  {
    title: "You did a lot, and nothing moved",
    body: "Same effort, same hours, same ceiling. On paper it was a full year. It still feels like the last one.",
  },
  {
    title: "New year, same problem",
    body: "The thing you promised yourself last January is still on the list.",
  },
  {
    title: "It all runs through you",
    body: "You're the one holding it all together, and you can't switch off. Not even between Christmas and New Year.",
  },
  {
    title: "You're ready, and it hasn't started",
    body: "You can feel the next chapter. You've been able to feel it for a while.",
  },
];

// The three parts while the live workshop is still ahead.
const liveParts = [
  {
    label: "The workbook",
    title: "See what ran your year",
    accent: "ran your year",
    body: "On your own, in your own time. Two parts, answered out loud in one voice note. You look back at the year, see the pattern that ran it, and choose who you are from here.",
  },
  {
    label: "The live workshop",
    title: "Act as who you're becoming",
    accent: "becoming",
    body: `${upgrade.workshopDay}, ${upgrade.workshopStart}, live with me. This is where it becomes real: intentions that are aligned, the action that follows from them, and how you start acting as that person now.`,
  },
  {
    label: "The Monad Activation",
    title: "Shift your state",
    accent: "state",
    body: `Right after, at ${upgrade.activationTime}. You lie down at home and receive, guided by music. This is how you work with your energy to become the person your goals are already true for. It's included when you join the workshop.`,
  },
];

// The same three parts once the workshop has passed: nothing on the page points at a date.
const laterParts = [
  liveParts[0],
  {
    label: "Living it",
    title: "Act as who you're becoming",
    accent: "becoming",
    body: "Then you live it. Intentions that are aligned, the action that follows from them, and acting as that person now, before anything outside has changed.",
  },
  {
    label: "Monad Activations",
    title: "Shift your state",
    accent: "state",
    body: "Live group sessions online. You lie down at home and receive, guided by music. This is how you work with your energy to become the person your goals are already true for.",
  },
];

const inside = [
  {
    label: "Part one: Look back",
    items: [
      "Walk the year, month by month",
      "Score where you are, across your whole life",
      "Find the pattern that ran your year",
      "Put down what you're done carrying",
      "Name the lessons, and what you want more and less of",
    ],
  },
  {
    label: "Part two: Look ahead",
    items: [
      "Who you're becoming, in how you think, act and feel",
      "Three goals, said as already true",
      "One page that holds what you're calling in",
      "How it feels when it's already here",
      "A prompt that plays your own words back to you",
    ],
  },
];

const h2Class = "text-3xl sm:text-4xl md:text-[48px] font-normal text-foreground text-center tracking-[-0.025em]";
const eyebrowClass = "text-[13px] font-bold uppercase tracking-[0.12em] text-foreground text-center mb-4";

const Upgrade2027 = () => {
  usePageMeta(
    "The 2027 Upgrade | Sidsel Løschenkohl",
    "A free workbook. Look back on the year you lived, put down what you're done carrying, and choose who you are from here.",
    { canonical: "https://www.monadmethod.com/2027", ogType: "website" }
  );
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const open = workshopOpen();
  const parts = open ? liveParts : laterParts;

  return (
    <div className="min-h-screen">
      <Navigation ctaLabel="Get the workbook" ctaHref="#signup" />

      {/* Hero */}
      <section className="bg-background pt-[170px] pb-[100px] px-8">
        <div className="max-w-[1100px] mx-auto text-center">
          <p className="inline-flex flex-wrap items-center justify-center gap-x-2 mb-10 rounded-full border border-border bg-mint-light px-4 py-1.5 text-[13px] text-foreground">
            <span className="font-extrabold">Free workbook</span>
            <span>{open ? `Live workshop ${upgrade.workshopShort}` : "About 90 minutes"}</span>
          </p>

          <SplitHeading
            as="h1"
            first="The 2027 Upgrade."
            rest="Look back to look forward."
            className="text-[clamp(36px,10.6vw,52px)] sm:text-[56px] md:text-[72px] leading-[1.1] md:leading-none text-foreground [&>span]:block [&>span]:[text-wrap:balance]"
          />

          <p className="mt-8 text-[20px] text-foreground font-normal max-w-[720px] mx-auto leading-[1.7] [text-wrap:pretty]">
            You don't need a new year to change. You need to decide. This is the hour and a half where you see what ran your year, put down what you're done carrying, and choose who you are from here.
          </p>

          <UpgradeSignup id="signup" className="mt-10" />
          <p className="mt-4 text-[14px] text-foreground">
            Free. You'll also get my writing by email. You can unsubscribe at any time.
          </p>
        </div>

        {upgrade.videoSrc && (
          <div
            className="max-w-[900px] mx-auto mt-16 aspect-video rounded-xl overflow-hidden relative bg-ink cursor-pointer"
            onClick={() => { if (!playing) { setPlaying(true); setTimeout(() => videoRef.current?.play(), 0); } }}
          >
            {playing ? (
              <video ref={videoRef} src={upgrade.videoSrc} poster={upgrade.videoPoster || undefined} controls playsInline className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <>
                {upgrade.videoPoster && (
                  <img src={upgrade.videoPoster} alt="Sidsel on The 2027 Upgrade" className="testimonial-media absolute inset-0 w-full h-full object-cover" loading="lazy" />
                )}
                <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute left-5 bottom-5 sm:left-8 sm:bottom-7 flex items-center gap-4 text-left text-white">
                  <span className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white/80 flex items-center justify-center bg-black/20 backdrop-blur-sm">
                    <span className="ml-1 h-0 w-0 border-b-[8px] border-l-[13px] border-t-[8px] border-b-transparent border-l-white border-t-transparent" />
                  </span>
                  <span>
                    <span className="block text-[18px] sm:text-[26px] font-extrabold tracking-[-0.01em] leading-tight">Why look back first</span>
                    <span className="block text-[13px] sm:text-[15px] text-white mt-0.5">One minute</span>
                  </span>
                </span>
              </>
            )}
          </div>
        )}
      </section>

      {/* The year that repeats */}
      <section className="bg-surface py-[100px] px-8">
        <div className="max-w-[1100px] mx-auto">
          <h2 className={h2Class}>
            <span className="font-extrabold">Change happens</span> when you decide
          </h2>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-4">
            {ceilings.map((c) => (
              <div key={c.title} className="bg-card border border-border rounded-xl p-7 sm:p-8">
                <h3 className="text-[20px] font-extrabold text-foreground">{c.title}</h3>
                <p className="mt-2 text-[15px] text-body leading-[1.7]">{c.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[18px] text-body text-center max-w-[820px] mx-auto leading-[1.7]">
            You don't need a new year to change any of that. You need to decide who you are from here, and commit. Sitting down with this is the first step.
          </p>
        </div>
      </section>

      {/* What you get */}
      <section className="bg-background pt-[100px] pb-[80px] px-8">
        <div className="max-w-[1100px] mx-auto">
          <p className={eyebrowClass}>The 2027 Upgrade</p>
          <h2 className={h2Class}>
            <span className="font-extrabold">Everything you need</span> to step into 2027
          </h2>
          <div className="mt-8 max-w-[820px] mx-auto space-y-5 text-[18px] text-body text-center leading-[1.7]">
            <p>
              {open
                ? `Seeing your year clearly is the start. Then you have to live it. So you do the workbook on your own, before ${upgrade.workshopShort}, and then we meet live, where I help you make sure the change actually happens.`
                : "Seeing your year clearly is the start. Then you have to live it. The workbook is yours to do on your own, in your own time. What comes after is how the change actually happens."}
            </p>
          </div>
        </div>
      </section>

      <MethodLoop parts={parts} />

      {/* Inside the workbook */}
      <section className="bg-background py-[100px] px-8">
        <div className="max-w-[1100px] mx-auto">
          <p className={eyebrowClass}>Inside the workbook</p>
          <h2 className={h2Class}>
            <span className="font-extrabold">Look back</span> to look forward
          </h2>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-5">
            {inside.map((col) => (
              <div key={col.label} className="bg-card border border-border rounded-xl p-8">
                <h3 className="text-[20px] font-extrabold text-foreground mb-5">{col.label}</h3>
                <ul className="space-y-4">
                  {col.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] text-body leading-[1.7]">
                      <MonadMark className="mt-[3px] h-5 w-5 shrink-0 text-mint" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[18px] text-body text-center max-w-[820px] mx-auto leading-[1.7]">
            <span className="font-extrabold text-foreground">Your time:</span> about 90 minutes, in one sitting or two. You answer out loud, because when you type, you tidy.
          </p>
        </div>
      </section>

      {/* Sidsel */}
      <section className="bg-surface py-[100px] px-8">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-[50px] items-center">
          <div className="aspect-[4/3] rounded-lg overflow-hidden">
            <img src={sidselPhoto} alt="Sidsel Løschenkohl" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-[48px] font-normal text-foreground tracking-[-0.025em]">
              <span className="font-extrabold">Hey,</span> I'm Sidsel
            </h2>
            <p className="mt-6 text-[18px] text-body leading-[1.7] max-w-[700px]">
              I was visiting my grandpa in his 80s, and I was more tired than him. I was wearing sunglasses inside. Something was wrong, and in 2023 my health collapsed and forced a full stop.
            </p>
            <p className="mt-4 text-[16px] text-body leading-[1.75] max-w-[700px]">
              Rebuilding meant trying everything, on myself first, and keeping only what actually worked. These are the questions I ask my clients, and the ones I ask myself before every new year.
            </p>
          </div>
        </div>
      </section>

      <ClosingSky>
        <h2 className="text-[34px] leading-[1.08] sm:text-[52px] font-extrabold tracking-[-0.03em] text-ink-foreground [text-wrap:balance]">
          <span className="block">Same you, same results.</span> <span className="block text-mint">You are the upgrade.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[460px] text-[16px] sm:text-[18px] leading-[1.6] text-mint-light">
          <span className="block">Change starts when you commit.</span>
          <span className="block">This is the first step.</span>
        </p>
        <a
          href="#signup"
          className="mt-7 inline-flex bg-accent text-accent-foreground text-[13px] font-semibold uppercase tracking-[0.3px] px-7 py-3.5 rounded-full hover:bg-accent/90 transition-colors"
        >
          Send me the workbook
        </a>
      </ClosingSky>

      <Footer showNewsletter={false} />
    </div>
  );
};

export default Upgrade2027;
