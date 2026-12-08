import sarahPhoto from "@/assets/testimonials/sarah-montgomery-method-portrait.jpg";

// Add a second entry here and the cards sit side by side on desktop.
const testimonials = [
  {
    name: "Sarah Montgomery",
    role: "CEO and Co-Founder, Infyos",
    tag: "Monad LTS",
    img: sarahPhoto,
    quote:
      "I think every founder should have a coach, because it is probably one of the loneliest jobs out there. What makes this different is that you can really grow with it. I achieved what we said I would achieve that year, and it opened up the possibility of even more. It feels natural to keep working together.",
  },
];

const PartnershipTestimonials = () => {
  const single = testimonials.length === 1;
  return (
    <section className="bg-background pt-16 md:pt-[100px] px-4 sm:px-8">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em] text-center">
          <span className="font-extrabold">From the</span> partnership
        </h2>
        <div className={`mt-12 grid grid-cols-1 gap-6 ${single ? "" : "lg:grid-cols-2"}`}>
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="bg-card border border-border rounded-xl overflow-hidden flex flex-col sm:flex-row"
            >
              <div className={`w-full aspect-[4/5] sm:aspect-auto shrink-0 overflow-hidden ${single ? "sm:w-[300px] md:w-[340px]" : "sm:w-[220px]"}`}>
                <img src={t.img} alt={t.name} loading="lazy" className="w-full h-full object-cover object-top" />
              </div>
              <div className={`flex flex-1 flex-col justify-center p-6 pb-7 ${single ? "md:p-12" : "md:p-8"}`}>
                <span className="self-start rounded-full bg-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-mint">
                  {t.tag}
                </span>
                <blockquote className={`mt-5 font-editorial italic text-foreground leading-[1.6] ${single ? "text-[18px] md:text-[20px]" : "text-[17px]"}`}>
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-7">
                  <div className="h-px w-10 bg-mint" />
                  <p className="mt-4 text-[16px] font-medium text-foreground">{t.name}</p>
                  <p className="text-[14px] text-body leading-[1.7]">{t.role}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnershipTestimonials;
