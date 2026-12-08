import VideoCard from "@/components/VideoCard";
import sarahPhoto from "@/assets/testimonials/sarah-montgomery-method-portrait.jpg";

const h2Class = "text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em]";
const posterAlt = "Sarah Montgomery, CEO and Co-Founder of Infyos";

const parts = [
  {
    title: "Where she was",
    text: "When we started, Sarah had been running Infyos for a few years. There was early traction, and a growing gap between what she expected running a company to be and what it was. She was holding most of it alone.",
    quote: "There were continuing cycles of burnout. Taking time off, recovering, pushing forward, then losing energy and burning out again.",
  },
  {
    title: "The turn",
    text: "She had worked with several business coaches before. The sessions kept going to the fire of the week, and she could feel something underneath that nobody was touching.",
    quote: "There was this niggling feeling that there must be an underlying root reason these issues kept coming up.",
  },
  {
    title: "What changed",
    text: "She stopped pushing through and started protecting her time and energy. From there we built the outside to match: the team, the structure, and AI across the business.",
    quote: "Prioritizing myself, my time and my energy gives me the energy to show up to the important parts of the business in a much better way.",
  },
  {
    title: "Where she is now",
    text: "Infyos has gone from a small kernel to a company consistently recognized in its industry for its expertise. Sarah leads it without riding every high and low.",
    quote: "I am doing it from a place of feeling a lot more grounded than I ever have before.",
  },
];

// Add `videoSrc` to any clip once its film is ready.
const clips: { title: string; quote: string; videoSrc?: string }[] = [
  { title: "The loneliest job", quote: "As a founder, one of the hardest parts is that you are often very alone." },
  { title: "Why the last coaches did not work", quote: "I was using the sessions just to firefight." },
  { title: "Putting herself first", quote: "I thought growing the business meant pushing through as much as possible." },
  { title: "What the activations do", quote: "You show up and do nothing, and I go into the week with a lot more clarity, ease and focus." },
  { title: "Strategy, the day to day and her", quote: "You work across all three, and you really know the business." },
  { title: "AI in the business", quote: "Without it we would probably be two, if not three, times the team to do the same output." },
];

const SarahCaseStudy = () => (
  <>
    {/* A: Inside the work */}
    <section className="bg-background py-16 md:py-[100px] px-4 sm:px-8">
      <div className="max-w-[1100px] mx-auto">
        <div className="max-w-[760px]">
          <p className="text-[13px] uppercase font-semibold tracking-[0.18em] text-mint mb-5">Case study</p>
          <h2 className={h2Class}>
            <span className="font-extrabold block">Inside the work</span>{" "}
            <span className="font-normal block">with Sarah</span>
          </h2>
          <p className="mt-6 text-[18px] text-body leading-[1.7]">
            Sarah Montgomery is the co-founder and CEO of Infyos. We have worked together for two years. This is her story, in her words.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-14 items-center">
          <VideoCard
            size="lg"
            poster={sarahPhoto}
            posterAlt={posterAlt}
            caption="Sarah Montgomery, CEO and Co-Founder, Infyos"
          />
          <div>
            <span aria-hidden className="block h-9 select-none font-playfair text-[64px] font-bold italic leading-none text-mint">
              {"\u201C"}
            </span>
            <blockquote className="mt-3 text-[24px] md:text-[30px] leading-[1.35] tracking-[-0.01em] text-foreground">
              The biggest opportunity for where I wanted to get the business, and the biggest barrier, was ultimately myself.
            </blockquote>
            <div className="mt-8 h-px w-10 bg-mint" />
            <blockquote className="mt-6 font-editorial italic text-[17px] leading-[1.6] text-foreground">
              There is a distance now between the business succeeding and me feeling like I am succeeding.
            </blockquote>
          </div>
        </div>
      </div>
    </section>

    {/* B: Her story in four parts */}
    <section className="bg-surface py-16 md:py-[100px] px-4 sm:px-8">
      <div className="max-w-[1100px] mx-auto">
        <h2 className={`${h2Class} text-center`}>
          <span className="font-extrabold">Her story</span> in four parts
        </h2>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-14">
          {parts.map((p, i) => (
            <article key={p.title} className="border-t border-mint-border pt-7">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-mint">{`0${i + 1}`}</p>
              <h3 className="mt-3 text-[24px] font-extrabold leading-[1.2] text-foreground">{p.title}</h3>
              <p className="mt-4 text-[18px] leading-[1.7] text-body">{p.text}</p>
              <blockquote className="mt-6 border-l-2 border-mint pl-5 font-editorial italic text-[18px] leading-[1.6] text-foreground">
                {p.quote}
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* C: In her words */}
    <section className="bg-background py-16 md:py-[100px] px-4 sm:px-8">
      <div className="max-w-[1100px] mx-auto">
        <h2 className={`${h2Class} text-center`}>
          <span className="font-extrabold">In her</span> words
        </h2>
        <p className="mt-6 text-[18px] text-body leading-[1.7] text-center">Short clips from Sarah's story.</p>
        <div className="mt-12 -mx-4 px-4 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-12 sm:overflow-visible lg:grid-cols-3">
          {clips.map((c) => (
            <VideoCard
              key={c.title}
              className="w-[82%] shrink-0 snap-center sm:w-auto"
              poster={sarahPhoto}
              posterAlt={posterAlt}
              videoSrc={c.videoSrc}
              title={c.title}
              quote={c.quote}
            />
          ))}
        </div>
      </div>
    </section>
  </>
);

export default SarahCaseStudy;
