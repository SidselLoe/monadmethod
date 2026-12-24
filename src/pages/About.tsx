import headshotPhoto from "@/assets/sidsel-headshot.webp";
import { Link } from "react-router-dom";
import usePageMeta from "@/hooks/usePageMeta";
import Navigation from "@/components/Navigation";
import Footer from "@/components/sections/Footer";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import brandonCover from "@/assets/testimonials/brandon-cover.jpg";
import jessicaCover from "@/assets/testimonials/jessica-cover-v2.webp";
import backstoryPhoto from "@/assets/backstory-sidsel.webp";
import LineageSection from "@/components/sections/about/LineageSection";
import BlogCard from "@/components/blog/BlogCard";
import { blogPosts } from "@/data/blogPosts";
import speakerPhoto from "@/assets/sidsel-loschenkohl-living-from-the-heart-speaker.webp";
import bookCover from "@/assets/book-cover-power-of-unwavering-belief.jpg";
import alexandraCover from "@/assets/testimonials/alexandra-cover.jpg";
import MonadMark from "@/components/MonadMark";
import { VideoCard } from "@/components/sections/MoreFromFounders";
import sabrinaAboutCover from "@/assets/testimonials/sabrina-about-cover.jpg";
import giacomoAboutCover from "@/assets/testimonials/giacomo-about-cover.jpg";
import galeenAboutCover from "@/assets/testimonials/galeen-about-cover.jpg";
import philipAboutCover from "@/assets/testimonials/philip-about-cover.jpg";
import { Button } from "@/components/ui/button";

const socialProofQuotes = [
  { quote: "Once you see it, you can't unsee it.", name: "Alexandra", role: "Business Owner", avatar: alexandraCover },
  { quote: "It's not about the actions we're taking, but where the action's coming from.", name: "Brandon", role: "Business Owner", avatar: brandonCover },
  { quote: "She doesn't coddle, but she's uniquely supportive in helping you carve an authentic path that actually fits you.", name: "Jessica", role: "Business Owner and Creator", avatar: jessicaCover },
];

// Clips where clients talk about working with Sidsel.
const workingWithClips = [
  { name: "Sabrina\nKennedy", company: "Singer, Songwriter and Actress", localVideo: "/videos/sabrina-about-v2.mp4", poster: "/videos/sabrina-about-poster.jpg", cover: sabrinaAboutCover },
  { name: "Giacomo\nGallazzi", company: "Student and Podcast Host", localVideo: "/videos/giacomo-about-v3.mp4", poster: "/videos/giacomo-about-poster.jpg", cover: giacomoAboutCover },
  { name: "Galeen\nMegerditchian", company: "Paid Media and Brand Marketing Manager", localVideo: "/videos/galeen-about-v2.mp4", poster: "/videos/galeen-about-poster.jpg", cover: galeenAboutCover },
  { name: "Philip\nChristiansen", company: "Business Owner and Hypnotist", localVideo: "/videos/philip-about-v3.mp4", poster: "/videos/philip-about-poster.jpg", cover: philipAboutCover },
];

const values = [
  { title: "I'll tell you what I see", description: "If a pattern is running you, I'll name it. With care, and without cushioning, because that's what moves things." },
  { title: "The answers come from you", description: "I won't hand you a playbook. I hold up the mirror so you can see what's been running you, and choose what comes next." },
  { title: "I've done it first", description: "Everything I ask of you, I've done myself. I still do the work every week." },
  { title: "No one is coming to save you", description: "That's the good news. What you've been looking for was never missing, and the work is how you recover it." },
];


const About = () => {
  usePageMeta(
    "About Sidsel Løschenkohl — The Monad Method",
    "Sidsel Løschenkohl helps founders and high achievers upgrade the operating system they're running on. Her story, lineage and the philosophy behind the Monad Method.",
    { canonical: "https://www.monadmethod.com/about", ogType: "website" }
  );
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="h-16" />

      {/* Hero */}
      <section className="bg-background py-16 md:py-24 px-4 sm:px-8">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-14">
          <div>
            <p className="text-[13px] uppercase font-semibold text-foreground mb-5">ABOUT</p>
            <h1 className="text-[40px] md:text-[clamp(34px,5.2vw-6px,56px)] font-normal text-foreground leading-[1.1] tracking-[-0.025em]">
              <span className="font-extrabold block">Everything I offer,</span>{" "}
              <span className="font-normal block">I lived first</span>
            </h1>
            <p className="mt-7 text-[20px] text-body font-normal leading-[1.7]">
              I help people update the operating system they've been running on.
            </p>
            <Button asChild className="mt-8 bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-[0.3px] px-6 py-2.5 h-auto rounded-full hover:bg-accent/90">
              <Link to="/apply">APPLY NOW</Link>
            </Button>
          </div>
          <img src={headshotPhoto} alt="Sidsel Løschenkohl" className="w-full aspect-[4/5] rounded-2xl object-cover object-top" />
        </div>
      </section>

      {/* 5. BACKSTORY */}
      <section className="bg-surface py-16 md:py-[100px] px-4 sm:px-8">
        <div className="max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-[50px] items-start">
            <div>
              <h2 className="text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em]">
                <span className="font-extrabold">The back</span> story
              </h2>
              <div className="mt-7 space-y-5 text-[18px] text-body leading-[1.7]">
                <p>
                  For years I thought happiness was something I'd reach once I sold the company and could finally do what I actually cared about: advising and helping people. Ironic, I know.
                </p>
                <p>
                  Then in 2023 a serious head injury and a detached retina forced the stop I wasn't willing to choose. The identity I'd built my whole life around fell apart, and I had to find out who I am without it.
                </p>
                <p>
                  Slowly, the pattern showed itself. I'd put my worth in a finish line outside me, so I had to keep earning my way toward it. I studied NLP, trained in energy work, quit alcohol overnight and tried everything on myself first. What actually worked became the Monad Method.
                </p>
              </div>
            </div>
            <div className="md:mt-[calc(48px*1.15+28px)]">
              <img
                src={backstoryPhoto}
                alt="Sidsel Løschenkohl"
                className="w-full aspect-[4/5] rounded-2xl object-cover object-top"
                
              />
            </div>
          </div>

          {/* Quote strip — Component E */}
          <div className="mt-14 bg-mint-light rounded-2xl py-[52px] px-8 sm:px-14 text-center">
            <p className="font-normal text-[24px] md:text-[32px] text-foreground max-w-[900px] mx-auto leading-[1.55]">
              "Building a business is a spiritual act. It asks you to become the person who can hold what you are here to create."
            </p>
            <span className="block mt-5 text-[14px] font-normal text-foreground/70">
              Sidsel Løschenkohl
            </span>
          </div>
        </div>
      </section>

      {/* What I do now */}
      <section className="bg-surface py-16 md:py-[100px] px-4 sm:px-8">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em] text-center">
            <span className="font-extrabold">My mission:</span>{" "}<span className="font-normal">help people return to the clearest expression of who they are</span>
          </h2>
          <div className="mt-10 space-y-6 text-[18px] leading-[1.7] font-normal text-body max-w-[640px] mx-auto text-center">
            <p>I work with people whose business, career or creative work comes from who they are, at the point where the next chapter is asking for something different.</p>
            <p>The work starts inside. Activations, workbooks and strategic sessions clear what keeps the old identity in place, and as that changes, the way you build changes too, because the person building it has changed. Same you, same results.</p>
            <p>A lot of the people I work with end up building something of their own. When you live from the clearest expression of who you are, you want to create, and building someone else's vision stops being enough. That's part of why Monad LTS exists, for when the work comes from you and the business keeps growing. You don't need to run anything to do this work. For a lot of people, it's just where living in alignment leads.</p>
          </div>
        </div>
      </section>

      {/* In their words */}
      <section className="bg-background py-16 md:py-[100px] px-4 sm:px-8">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em] text-center mb-12">
            <span className="font-extrabold">In their</span>{" "}<span className="font-normal">words</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {socialProofQuotes.map((item) => (
              <div key={item.name} className="bg-card border border-border rounded-2xl p-7 flex flex-col">
                <p className="text-[18px] text-foreground font-normal leading-[1.7] flex-1">"{item.quote}"</p>
                <div className="flex items-start gap-3 mt-8">
                  <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full object-cover shrink-0" />
                  <div>
                    <p className="text-[16px] font-extrabold text-foreground">{item.name}</p>
                    <p className="text-[14px] text-body leading-[1.7]">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-16 text-[13px] uppercase font-semibold text-foreground text-center">What it's like to work with me</p>
          <div className="mt-6 max-w-[760px] mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3">
            {workingWithClips.map((c) => (
              <VideoCard key={c.localVideo} {...c} small />
            ))}
          </div>
        </div>
      </section>

      <LineageSection />

      {/* 4. VALUES */}
      <section className="bg-background py-16 md:py-[100px] px-4 sm:px-8">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em] text-center mb-14">
            <span className="font-extrabold">How</span> I work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {values.map((value) => (
              <div key={value.title} className="bg-card border border-border rounded-2xl p-8">
                <h3 className="text-[20px] font-extrabold text-foreground mb-3">{value.title}</h3>
                <p className="text-[18px] leading-[1.7] text-body">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SPEAKING & FACILITATION */}
      <section className="bg-surface py-16 md:py-[100px] px-4 sm:px-8">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center mb-16">
            <span className="text-[13px] font-bold tracking-[0.12em] uppercase text-foreground">
              Speaking & Workshops
            </span>
            <h2 className="mt-4 text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em]">
              <span className="font-extrabold">I speak on alignment,</span> energy and the future of leadership
            </h2>
            <p className="mt-5 text-[18px] leading-[1.7] text-body max-w-[700px] mx-auto">
              Inviting founders, creators, and communities to reconnect with intuition, truth, and embodied intelligence in an increasingly disembodied world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-[50px] items-start mb-20">
            <div>
              <img
                src={speakerPhoto}
                alt="Sidsel Løschenkohl speaking on living from the heart in the age of AI"
                className="w-full rounded-2xl object-cover aspect-[4/3]"
              />
            </div>
            <div>
              <h3 className="text-[28px] font-extrabold text-foreground leading-[1.3]">
                Living from the Heart in the Age of AI
              </h3>
              <div className="mt-5 space-y-5 text-[18px] leading-[1.7] text-body">
                <p>
                  My talks sit at the intersection of identity, spirituality, and strategy. I explore embodied intelligence, the patterns that shape how people lead, and why AI amplifies the signal you bring. The clearer and more coherent the human behind the tool, the more powerful the result.
                </p>
                <p>
                  In Living from the Heart in the Age of AI, I explore what becomes possible when technology meets presence. What does it look like to lead with both precision and intuition? And why is the most overlooked variable in any AI strategy the person behind it?
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em] mb-14">
            <span className="font-extrabold">Topics I</span> speak on
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                title: "THE INTERNAL OPERATING SYSTEM",
                body: "Why people who are doing everything right still hit ceilings. The layer beneath strategy that determines what you can actually hold.",
              },
              {
                title: "STATE ENGINEERING",
                body: "Why your state is not separate from your strategy. Energy, coherence, and how your internal state shapes everything you build.",
              },
              {
                title: "PUSH VS. PULL: THE IDENTITY SHIFT",
                body: "Why so many people build from pressure, proof, or survival, and what it takes to shift into a more purposeful way of creating.",
              },
              {
                title: "AI, SIGNAL, AND THE HUMAN EDGE",
                body: "AI does not create signal. It amplifies it. Why authentic human intelligence is becoming the real competitive advantage.",
              },
            ].map((topic) => (
              <div
                key={topic.title}
                className="bg-card border border-border rounded-2xl p-8"
              >
                <span className="text-[13px] font-bold tracking-[0.12em] uppercase text-foreground">
                  {topic.title}
                </span>
                <p className="mt-3 text-[18px] leading-[1.7] text-body">
                  {topic.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 bg-mint-light rounded-2xl px-10 py-6 sm:px-12 sm:py-8 flex flex-col md:flex-row items-center gap-8">
            <MonadMark />
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-extrabold text-foreground">
                Interested in having me speak at your event or conference?
              </h3>
              <p className="mt-3 text-[16px] text-foreground leading-[1.75]">
                I speak at conferences, retreats, and private events on alignment, identity, and the future of leadership.
              </p>
            </div>
            <Button asChild className="flex-shrink-0 inline-flex bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-[0.3px] px-6 py-2.5 rounded-full hover:bg-accent/90 transition-colors"
            >
              <a href="mailto:sidsel@loschenkohl.com">Get in Touch</a>
            </Button>
          </div>
        </div>
      </section>

      {/* 7. THE BOOK */}
      <section className="bg-ink text-ink-foreground py-16 md:py-[100px] px-4 sm:px-8 overflow-hidden">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] items-center gap-12 md:gap-16">
          <div className="relative flex justify-center">
            <div aria-hidden="true" className="absolute inset-0 m-auto w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-full bg-mint/20 blur-3xl" />
            <div className="relative w-[220px] md:w-[280px] -rotate-3">
              <div aria-hidden="true" className="absolute top-[4px] bottom-[4px] -right-[7px] w-[9px] rounded-r-[3px] bg-[#ece7dc] bg-[repeating-linear-gradient(90deg,rgba(0,0,0,0.08)_0px,rgba(0,0,0,0.08)_1px,transparent_1px,transparent_3px)] shadow-[0_20px_40px_rgba(0,0,0,0.45)]" />
              <div className="relative overflow-hidden rounded-l-[3px] rounded-r-[6px] shadow-[0_30px_60px_rgba(0,0,0,0.55),0_8px_16px_rgba(0,0,0,0.35)]">
                <img
                  src={bookCover}
                  alt="The Power of Unwavering Belief by Sidsel Løschenkohl"
                  className="block w-full"
                  loading="lazy"
                />
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[8%] bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
                <span aria-hidden="true" className="absolute inset-y-0 left-[5.5%] w-px bg-white/15" />
                <span aria-hidden="true" className="absolute inset-y-0 left-[6.2%] w-px bg-black/25" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-black/20" />
              </div>
            </div>
          </div>
          <div className="text-center md:text-left">
            <span className="text-[13px] font-bold tracking-[0.12em] uppercase text-mint">The book</span>
            <h2 className="mt-4 text-[32px] md:text-[48px] font-normal leading-[1.1] tracking-[-0.025em]">
              <span className="font-extrabold">The Power</span> of Unwavering Belief
            </h2>
            <p className="mt-6 text-[18px] leading-[1.7] text-ink-foreground/85">
              A book about how reality changes when belief stops being abstract and becomes lived. On identity, inner state, and the unseen laws behind what we create.
            </p>
            <a
              href="https://thepowerofunwaveringbelief.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-8 bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-[0.3px] px-6 py-2.5 rounded-full hover:bg-accent/90 transition-colors"
            >
              Explore the book
            </a>
          </div>
        </div>
      </section>

      {/* 8. BLOG */}
      <section className="bg-surface py-16 md:py-[100px] px-4 sm:px-8">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em]">
            <span className="font-extrabold">Blog</span>
          </h2>
          <p className="mt-3 text-[18px] text-body leading-[1.7] max-w-[700px]">
            Writing on identity, state, and building from alignment.
          </p>
          <Carousel
            opts={{ align: "start", loop: false }}
            className="mt-12"
          >
            <CarouselContent className="-ml-6">
              {blogPosts.map((post) => (
                <CarouselItem
                  key={post.href}
                  className="pl-6 basis-full sm:basis-1/2 md:basis-1/3"
                >
                  <BlogCard post={post} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-10 flex items-center justify-between">
              <Link
                to="/blog"
                className="text-[14px] font-medium text-foreground hover:underline transition-colors"
              >
                View all blog posts →
              </Link>
              <div className="flex items-center gap-3">
                <CarouselPrevious className="static translate-y-0 h-11 w-11 border-mint text-foreground hover:bg-mint hover:text-foreground" />
                <CarouselNext className="static translate-y-0 h-11 w-11 border-mint text-foreground hover:bg-mint hover:text-foreground" />
              </div>
            </div>
          </Carousel>
        </div>
      </section>

      {/* 9. CTA */}
      <section className="bg-background py-16 md:py-[100px] px-4 sm:px-8">
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl bg-mint-light p-8 sm:p-10 flex flex-col">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-foreground/70">Feel it first</p>
            <h3 className="mt-3 text-[26px] font-extrabold text-foreground leading-[1.25]">Come to a Monad Activation</h3>
            <p className="mt-3 text-[16px] text-foreground leading-[1.7] flex-1">Lie down at home, close your eyes and receive. 90 minutes, online, £44.</p>
            <Link to="/activations" className="mt-7 self-start inline-flex border border-foreground/20 text-foreground text-xs font-semibold uppercase tracking-[0.3px] px-6 py-2.5 rounded-full hover:bg-background transition-colors">
              See how it works
            </Link>
          </div>
          <div className="rounded-xl bg-ink text-ink-foreground p-8 sm:p-10 flex flex-col">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-mint">Go all in</p>
            <h3 className="mt-3 text-[26px] font-extrabold leading-[1.25]">Start Monad OS</h3>
            <p className="mt-3 text-[16px] text-ink-foreground/85 leading-[1.7] flex-1">30 days, one to one with me. You can start any week.</p>
            <Link to="/" className="mt-7 self-start inline-flex bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-[0.3px] px-6 py-2.5 rounded-full hover:bg-accent/90 transition-colors">
              See Monad OS
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
