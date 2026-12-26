import ClosingSky from "@/components/sections/ClosingSky";
import { offerLine } from "@/data/monadOs";

/** The close of the homepage: the sky gathers into the Monad behind the final Join button. */
const FinalCTA = () => (
  <ClosingSky>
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
  </ClosingSky>
);

export default FinalCTA;
