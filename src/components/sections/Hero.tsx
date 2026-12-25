import rudiAvatar from "@/assets/testimonials/rudi-avatar.jpg";
import jessicaAvatar from "@/assets/testimonials/jessica-cover-v2.webp";
import brandonAvatar from "@/assets/testimonials/brandon-cover.jpg";
import ellaAvatar from "@/assets/testimonials/ella-cane-founder.webp";
import alexandraAvatar from "@/assets/testimonials/alexandra-cover.jpg";
import AnimatedFounderCount from "@/components/AnimatedFounderCount";
import SplitHeading from "@/components/SplitHeading";
import { currentStep, deadlineLabel, formatPrice, timeLeftLabel } from "@/data/monadOs";

const APPLY_URL = "/apply";

const avatars = [
  { src: rudiAvatar, alt: "Rudi Adigbli" },
  { src: jessicaAvatar, alt: "Jessica Rainey" },
  { src: brandonAvatar, alt: "Brandon Hadwin" },
  { src: ellaAvatar, alt: "Ella Cane" },
  { src: alexandraAvatar, alt: "Alexandra Feldman" },
];

const Hero = () => {
  const deadline = deadlineLabel();
  return (
    <section className="bg-background pt-[170px] pb-[120px] px-8">
      <div className="max-w-[1100px] mx-auto text-center">
        {deadline && (
          <a
            href="#offer"
            className="inline-flex flex-wrap items-center justify-center gap-x-2 mb-10 rounded-full border border-border bg-mint-light px-4 py-1.5 text-[13px] text-foreground hover:border-[#7ec8c8] transition-colors"
          >
            <span className="font-extrabold">{formatPrice(currentStep().price)} until {deadline}</span>
            <span>{timeLeftLabel()}</span>
          </a>
        )}

        <SplitHeading as="h1" first="You know how to do it." rest="So why isn't it moving?" className="text-[clamp(36px,12.3vw,52px)] sm:text-[56px] md:text-[72px] leading-[1.1] md:leading-none text-foreground [&>span]:block [&>span]:[text-wrap:balance]" />

        <p className="mt-8 text-[20px] text-foreground font-normal max-w-[720px] mx-auto leading-[1.7] [text-wrap:pretty]">
          It was never the strategy. It's the pattern running underneath, and it shows up in your work, your money, your health and your relationships. Monad OS connects you with yourself in 30 days, one to one with me.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <a
            href="#offer"
            className="inline-flex bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-[0.3px] px-6 py-2.5 rounded-full hover:bg-accent/90 transition-colors"
          >
            Join Monad OS
          </a>
          <a href={APPLY_URL} className="text-[14px] font-semibold text-foreground underline underline-offset-4 decoration-[#7ec8c8] hover:decoration-2">
            Talk to me first
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <div className="flex shrink-0">
            {avatars.map((avatar, i) => (
              <img
                key={i}
                src={avatar.src}
                alt={avatar.alt}
                className="w-8 h-8 rounded-full object-cover border-2 border-background shadow-sm"
                style={{ marginLeft: i > 0 ? "-10px" : "0" }}
                loading="lazy"
              />
            ))}
          </div>
          <span className="text-[14px] text-foreground"><AnimatedFounderCount /> people have experienced the work.</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
