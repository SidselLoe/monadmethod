const cards = [
  {
    heading: "The fog lifts",
    body: "\"It's almost like a fog has been lifted away. It's just now it's me.\"",
    name: "Jessica",
  },
  {
    heading: "Your energy comes back",
    body: "\"In 30 days my energy went from 1 to 9.\"",
    name: "Galeen",
  },
  {
    heading: "Years come down in a month",
    body: "\"It's allowed me to bring down years and years of conditioning in a span of a month.\"",
    name: "Sabrina",
  },
  {
    heading: "The fuel comes back",
    body: "\"Ten times more motivated. Before, I was completely directionless.\"",
    name: "Brandon",
  },
  {
    heading: "You stop waiting",
    body: "\"I was stuck before the month. Now I've restarted my project.\"",
    name: "Giacomo",
  },
  {
    heading: "It comes to you",
    body: "\"Within that following week, three came to me. It wasn't like I had to do outreach.\"",
    name: "Bianca",
  },
];

const WhyThisWorks = () => {
  return (
    <section className="bg-background py-[100px] px-8">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-[48px] font-normal text-foreground text-center tracking-[-0.025em]">
          <span className="font-extrabold">When the pattern clears,</span>{" "}<br className="hidden md:block" />the path was there all along
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          {cards.map((c) => (
            <figure
              key={c.heading}
              className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-warm px-8 pb-7 pt-6 shadow-card transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-card-hover"
            >
              <span
                aria-hidden
                className="block h-12 select-none text-[110px] font-extrabold leading-none text-mint-light"
              >
                {"\u201C"}
              </span>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mint">
                {c.heading}
              </p>
              <div className="flex flex-1 items-center py-3">
                <blockquote className="text-[22px] leading-[1.55] text-foreground">
                  {c.body}
                </blockquote>
              </div>
              <figcaption className="pt-1">
                <div className="h-px w-10 bg-mint" />
                <p className="mt-3 text-[13px] font-medium text-foreground">
                  {c.name}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyThisWorks;
