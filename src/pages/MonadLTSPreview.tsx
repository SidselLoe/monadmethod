import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/sections/Footer";
import MonadMark from "@/components/MonadMark";
import usePageMeta from "@/hooks/usePageMeta";
import SarahCaseStudy from "@/components/sections/lts/SarahCaseStudy";
import PartnershipTestimonials from "@/components/sections/lts/PartnershipTestimonials";

const cards = [
  { title: "The state keeps clearing", body: "The activations and the voice-note inquiry don't stop. As the business grows, the next level asks you to hold more, and the work keeps naming and clearing what's in the way before it becomes your next ceiling." },
  { title: "Strategy from full context", body: "Partner-level sparring across the whole of it: who to hire, the hard conversations, what to stop carrying, where to grow. Not advice handed down. A mirror held up by someone who already knows the full picture." },
  { title: "Systems, structure and AI", body: "Once the inside is steady, we build the outside to match. The delegation, the systems and the AI that take the hundred things off you, so the business runs on the full force of who you are instead of on how much of yourself you're willing to spend." },
  { title: "Private access", body: "WhatsApp between sessions, for the decisions and the moments that won't wait. Real accountability, real follow-through." },
];

const forYou = [
  "You've completed Monad OS and the shift has held",
  "Your work comes from you, and it's growing faster than your current way of operating can carry",
  "You want a long-term partner who already knows your patterns and won't let you quietly go back to being the bottleneck",
  "You're ready to build the systems, team and AI that let it run without you in every loop",
];

const notForYou = [
  "You haven't done Monad OS",
  "You want someone to run your strategy for you",
  "You're looking for a lighter-touch check-in",
];

const ctaClass =
  "inline-flex bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-[0.3px] px-6 py-2.5 rounded-full hover:bg-accent/90 transition-colors";

const MonadLTSPreview = () => {
  usePageMeta(
    "Monad LTS | Sidsel Løschenkohl",
    "Monad LTS is the long-term partnership that comes after Monad OS, for founders building from who they've become, with the systems, team and AI around it.",
    { ogType: "website", robots: "noindex, nofollow" }
  );
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="h-16" />

      <section className="bg-background py-16 md:py-24 px-4 sm:px-8">
        <div className="max-w-[1100px] mx-auto text-center">
          <p className="text-[13px] uppercase font-semibold text-foreground mb-5">MONAD LTS · LONG-TERM PARTNERSHIP</p>
          <h1 className="text-[40px] md:text-[64px] font-normal text-foreground leading-[1.1] tracking-[-0.025em]">
            <span className="font-extrabold block">You made the shift.</span>{" "}
            <span className="font-normal block">Now you build from it.</span>
          </h1>
          <p className="mt-7 text-[20px] text-body leading-[1.7] max-w-[800px] mx-auto">
            Monad LTS is what comes after Monad OS, for founders whose business has started to outgrow the way they've been running it. The inner work keeps going, and this time we build the outside to match it: the systems, the team, the AI.
          </p>
          <Link to="/monad-lts/apply" className={`${ctaClass} mt-8`}>Continue the work</Link>
          <p className="mt-4 text-[15px] text-body">After Monad OS. You can apply to keep going.</p>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-[100px] px-4 sm:px-8">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-[50px] items-start">
          <h2 className="text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em]">
            <span className="font-extrabold">What Monad LTS</span> actually is
          </h2>
          <div className="space-y-5 text-[18px] text-body leading-[1.7]">
            <p>You finished Monad OS, and something moved. You can feel it in how you make decisions, how you hold pressure, how you show up with the people around you. The question stops being how do I change the way I operate, and becomes how do I build from here, at the scale this is asking for, without quietly going back to carrying all of it myself.</p>
            <p>That's the work of Monad LTS. It's not a program and it's not maintenance. It's an ongoing partnership with someone who already knows your patterns, your business and the version of you underneath the one running the show, so there's no ramp-up and no explaining the background. We keep going, at the level you're actually operating at now.</p>
          </div>
        </div>
      </section>

      <SarahCaseStudy />

      <section className="bg-background py-16 md:py-[100px] px-4 sm:px-8">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em] text-center">
            <span className="font-extrabold">How the work</span> compounds
          </h2>
          <p className="mt-6 text-[18px] text-body leading-[1.7] max-w-[800px] mx-auto text-center">
            At this level it's not a metaphor. What you build can only grow as far as you can hold, so your capacity is the actual ceiling. The work is to keep expanding what you can hold, while the structure around you carries more of the weight.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {cards.map((c) => (
              <div key={c.title} className="bg-card border border-border rounded-2xl p-8">
                <h3 className="text-[20px] font-extrabold text-foreground mb-3">{c.title}</h3>
                <p className="text-[18px] leading-[1.7] text-body">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-[100px] px-4 sm:px-8">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em] text-center">
            <span className="font-extrabold">Who</span> it's for
          </h2>
          <div className="mt-6 space-y-5 text-[18px] text-body leading-[1.7] max-w-[800px] mx-auto text-center">
            <p>Monad LTS is for founders who've done Monad OS and whose work comes from them, at the point where the business is ready to grow and the only thing in the way is how much still runs through them.</p>
            <p>You don't have to be a founder. An operator, an executive, a creator carrying something that depends on them, the work is the same. But if you're building something of your own and you can feel it straining against the edge of what you can hold, this is the room for that.</p>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: "This is for you if", items: forYou, color: "text-mint" },
              { label: "This is not for you if", items: notForYou, color: "text-accent" },
            ].map((col) => (
              <div key={col.label} className="bg-card border border-border rounded-2xl p-8">
                <h3 className="text-[20px] font-extrabold text-foreground mb-5">{col.label}</h3>
                <ul className="space-y-4">
                  {col.items.map((item) => (
                    <li key={item} className="flex gap-3 text-[17px] text-body leading-[1.7]">
                      <MonadMark className={`mt-1.5 h-5 w-5 shrink-0 ${col.color}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnershipTestimonials />

      <section className="bg-background py-16 md:py-[100px] px-4 sm:px-8">
        <div className="max-w-[820px] mx-auto text-center">
          <h2 className="text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em]">
            <span className="font-extrabold">This begins</span> with a conversation
          </h2>
          <p className="mt-6 text-[18px] text-body leading-[1.7]">
            Monad LTS picks up after Monad OS. If you've done the 30 days and you want to keep going, you can apply. Places are limited, because the partnership only works when the context is already deep.
          </p>
          <Link to="/monad-lts/apply" className={`${ctaClass} mt-9`}>Continue the work</Link>
          <p className="mt-4 text-[15px] text-body">Monad OS graduates. Applications reviewed personally.</p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MonadLTSPreview;
