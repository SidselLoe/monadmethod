const items = [
  { title: "Two sessions a month", line: "90 minutes, every two weeks. Each one books the next." },
  { title: "Two-week sprints", line: "Every sprint ends with something done, tracked on a private board. I hold you to what you said you'd do." },
  { title: "A workbook each sprint", line: "Answered as a voice note. About decisions and action, with the inner work inside it." },
  { title: "Monad Activations, included", line: "The inner work keeps going alongside the business." },
  { title: "WhatsApp between sessions", line: "Plus review and feedback on what you're working on: a pitch, a proposal, a hire." },
  { title: "A quarterly check-in", line: "Where you are, what's next, and the intentions for the next three months." },
];

const RhythmOfWork = () => (
  <section className="bg-background border-t border-border py-16 md:py-[100px] px-4 sm:px-8">
    <div className="max-w-[1100px] mx-auto">
      <h2 className="text-[32px] md:text-[48px] font-normal text-foreground leading-[1.1] tracking-[-0.025em] text-center">
        <span className="font-extrabold">The rhythm</span> of the work
      </h2>
      <p className="mt-6 text-[18px] text-body leading-[1.7] max-w-[800px] mx-auto text-center">
        It's a business partnership. I sit beside you as your strategic partner, for your business and for you, because the two can't be separated. You build it. I take you through every step, in the leanest, AI-native way, so your time goes to what only you can do.
      </p>
      <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-7 md:gap-y-9">
        {items.map((item) => (
          <li key={item.title} className="border-t-2 border-mint pt-5">
            <h3 className="text-[19px] font-extrabold text-foreground leading-[1.3]">{item.title}</h3>
            <p className="mt-2 text-[17px] text-body leading-[1.65]">{item.line}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default RhythmOfWork;
