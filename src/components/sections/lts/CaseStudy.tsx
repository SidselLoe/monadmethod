import { VideoCard } from "@/components/sections/MoreFromFounders";
import barrierCover from "@/assets/testimonials/sarah-lts-03-the-barrier-was-me-cover.jpg";
import loneliestCover from "@/assets/testimonials/sarah-lts-01-the-loneliest-job-cover.jpg";
import rootCover from "@/assets/testimonials/sarah-lts-02-the-root-not-the-fire-cover.jpg";
import aiCover from "@/assets/testimonials/sarah-lts-05-ai-in-the-business-cover.jpg";

interface CaseStudyEntry {
  headingBold: string;
  headingRest: string;
  /** Name shown on the video cards; "\n" splits first and last name. */
  name: string;
  company: string;
  attribution: string;
  paragraphs: string[];
  pullQuote: string;
  smallQuote: string;
  mainVideo: { localVideo: string; cover: string };
  clips: { title: string; localVideo: string; cover: string }[];
}

// Add another entry here to show a further case study below the first.
const caseStudies: CaseStudyEntry[] = [
  {
    headingBold: "Two years",
    headingRest: "with Sarah",
    name: "Sarah\nMontgomery",
    company: "CEO and Co-Founder, Infyos",
    attribution: "Sarah Montgomery, CEO and Co-Founder, Infyos",
    paragraphs: [
      "When we started, Sarah had been running Infyos for a few years and was holding most of it alone. She had worked with several business coaches. The sessions kept going to the fire of the week, and she could feel something underneath that nobody was touching.",
      "She stopped pushing through and started protecting her time and energy. From there we built the outside to match: the team, the structure, and AI across the business. Infyos has gone from a small kernel to a company consistently recognized in its industry.",
    ],
    pullQuote: "The biggest opportunity for where I wanted to get the business, and the biggest barrier, was ultimately myself.",
    smallQuote: "I am doing it from a place of feeling a lot more grounded than I ever have before.",
    mainVideo: { localVideo: "/videos/sarah-lts-03-the-barrier-was-me.mp4", cover: barrierCover },
    clips: [
      { title: "The loneliest job", localVideo: "/videos/sarah-lts-01-the-loneliest-job.mp4", cover: loneliestCover },
      { title: "The root, not the fire", localVideo: "/videos/sarah-lts-02-the-root-not-the-fire.mp4", cover: rootCover },
      { title: "AI in the business", localVideo: "/videos/sarah-lts-05-ai-in-the-business.mp4", cover: aiCover },
    ],
  },
];

const CaseStudy = () => (
  <section className="bg-surface border-b border-border py-16 md:py-[100px] px-4 sm:px-8">
    <div className="max-w-[1100px] mx-auto space-y-20 md:space-y-28">
      {caseStudies.map((cs) => (
        <article key={cs.headingBold + cs.headingRest} data-testid="case-study">
          <p className="text-[13px] uppercase font-semibold tracking-[0.18em] text-mint mb-5">Case study</p>
          <h2 className="text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em]">
            <span className="font-extrabold">{cs.headingBold}</span> {cs.headingRest}
          </h2>

          <div className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-12 lg:gap-16 items-start">
            <div className="md:sticky md:top-24" data-testid="case-study-main-video">
              <VideoCard
                name={cs.name}
                company={cs.company}
                localVideo={cs.mainVideo.localVideo}
                poster={cs.mainVideo.cover}
                cover={cs.mainVideo.cover}
                compact
                plainCover
              />
            </div>

            <div className="min-w-0">
              <p className="text-[15px] font-semibold text-foreground">{cs.attribution}</p>
              <div className="mt-5 space-y-5 text-[18px] text-body leading-[1.7]">
                {cs.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-10">
                <span aria-hidden className="block h-9 select-none font-playfair text-[64px] font-bold italic leading-none text-mint">
                  {"\u201C"}
                </span>
                <blockquote className="mt-3 text-[24px] md:text-[30px] leading-[1.35] tracking-[-0.01em] text-foreground">
                  {cs.pullQuote}
                </blockquote>
                <div className="mt-7 h-px w-10 bg-mint" />
                <blockquote className="mt-5 font-editorial italic text-[17px] leading-[1.6] text-foreground">
                  {cs.smallQuote}
                </blockquote>
              </div>

              <ul
                data-testid="case-study-clips"
                className="mt-12 -mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0"
              >
                {cs.clips.map((clip) => (
                  <li key={clip.localVideo} className="w-[62%] shrink-0 snap-start sm:w-auto">
                    <VideoCard
                      name={cs.name}
                      company={cs.company}
                      localVideo={clip.localVideo}
                      poster={clip.cover}
                      cover={clip.cover}
                      small
                      hideLabel
                      plainCover
                    />
                    <p className="mt-3 text-[15px] font-semibold leading-[1.35] text-foreground">{clip.title}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default CaseStudy;
