import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/sections/Footer";
import SplitHeading from "@/components/SplitHeading";
import usePageMeta from "@/hooks/usePageMeta";
import { upgrade, workshopOpen } from "@/data/upgrade2027";

const ctaClass =
  "inline-flex bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-[0.3px] px-6 py-2.5 rounded-full hover:bg-accent/90 transition-colors";
const linkClass = "text-[14px] font-semibold text-foreground underline underline-offset-4 decoration-[#7ec8c8] hover:decoration-2";
const h2Class = "text-3xl sm:text-4xl md:text-[48px] font-normal text-foreground text-center tracking-[-0.025em]";

const Upgrade2027ThankYou = () => {
  usePageMeta(
    "You're in | The 2027 Upgrade",
    "Your workbook for The 2027 Upgrade, and what to do next.",
    { ogType: "website", robots: "noindex, nofollow" }
  );
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`https://www.${upgrade.shareUrl}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const open = workshopOpen();

  const steps: { title: string; body: string; link?: { label: string; href: string } }[] = [
    {
      title: "Confirm your email",
      body: `I've sent you one email with the workbook in it. Press the button there, so ${open ? "the workshop link and my notes" : "my notes"} can reach you. If it isn't there in 15 minutes, look in spam or promotions.`,
    },
    {
      title: "Block 90 minutes",
      body: `Do the workbook on your own, ${open ? `any time before ${upgrade.workshopShort}` : "this week"}. Put it in your calendar now. All you need is your phone, and a pen and one sheet of paper for part two.`,
    },
    open
      ? {
          title: `Keep ${upgrade.workshopDay} free`,
          body: `The live workshop is ${upgrade.workshopTime}, online and free. It's where what you saw becomes how you live. Stay for the Monad Activation at ${upgrade.activationTime}. It's included when you join the workshop.`,
          link: upgrade.workshopUrl ? { label: "Save my seat", href: upgrade.workshopUrl } : undefined,
        }
      : {
          title: "Come to a Monad Activation",
          body: "Seeing it is the first half. A Monad Activation is where you work with your energy to become the person your goals are already true for. Live, online, and you lie down at home.",
          link: { label: "How an activation works", href: "/activations" },
        },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="bg-background pt-[170px] pb-[100px] px-8">
        <div className="max-w-[1100px] mx-auto text-center">
          <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-foreground mb-6">The 2027 Upgrade</p>
          <SplitHeading
            as="h1"
            first="You're in."
            rest="Your workbook is ready."
            className="text-[clamp(36px,10.6vw,52px)] sm:text-[56px] md:text-[72px] leading-[1.1] md:leading-none text-foreground [&>span]:block [&>span]:[text-wrap:balance]"
          />
          <p className="mt-8 text-[20px] text-foreground max-w-[720px] mx-auto leading-[1.7] [text-wrap:pretty]">
            All you need to do today is open it, and decide when you'll sit down with it.
          </p>
          {upgrade.workbookUrl && (
            <a href={upgrade.workbookUrl} target="_blank" rel="noopener noreferrer" className={`${ctaClass} mt-10`}>
              Open the workbook
            </a>
          )}
        </div>
      </section>

      <section className="bg-surface py-[100px] px-8">
        <div className="max-w-[1100px] mx-auto">
          <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-foreground text-center mb-4">What to do now</p>
          <h2 className={h2Class}>
            <span className="font-extrabold">Get the most</span> out of it
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            {steps.map((step, i) => (
              <div key={step.title} className="bg-card border border-border rounded-xl p-7">
                <span className="text-[42px] font-extrabold leading-none text-foreground">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-[20px] font-extrabold text-foreground leading-[1.35]">{step.title}</h3>
                <p className="mt-3 text-[15px] text-body leading-[1.7]">{step.body}</p>
                {step.link && (
                  <a href={step.link.href} {...(step.link.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })} className={`${linkClass} mt-4 inline-block`}>
                    {step.link.label}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-[100px] px-8">
        <div className="max-w-[820px] mx-auto text-center">
          <h2 className={h2Class}>
            <span className="font-extrabold">Do it</span> with someone
          </h2>
          <p className="mt-8 text-[18px] text-body leading-[1.7]">
            Send this to one person you want to walk into 2027 with. A partner, a friend, a co-founder. Do it in the same week, then tell each other what you saw. It's harder to hide from someone who knows you.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <span className="inline-flex h-11 items-center rounded-full border border-border bg-white px-6 text-[14px] text-foreground">{upgrade.shareUrl}</span>
            <button
              type="button"
              onClick={copy}
              className="h-11 rounded-full border border-foreground px-6 text-xs font-semibold uppercase tracking-[0.3px] text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              {copied ? "Copied" : "Copy link"}
            </button>
          </div>
        </div>
      </section>

      <section className="bg-surface py-[100px] px-8">
        <div className="max-w-[820px] mx-auto text-center">
          <h2 className={h2Class}>
            <span className="font-extrabold">A note from me,</span> every week
          </h2>
          <p className="mt-8 text-[18px] text-body leading-[1.7]">
            Through January you'll get one short email a week from me, to keep you with what you saw and what you chose. Add sidsel@loschenkohl.com to your contacts so it doesn't get lost.
          </p>
          <p className="mt-8 text-[22px] sm:text-[26px] text-foreground leading-[1.4]">
            <span className="font-extrabold">You are the upgrade.</span>
          </p>
          <p className="mt-2 text-[18px] text-body">Sidsel</p>
        </div>
      </section>

      <Footer showNewsletter={false} />
    </div>
  );
};

export default Upgrade2027ThankYou;
