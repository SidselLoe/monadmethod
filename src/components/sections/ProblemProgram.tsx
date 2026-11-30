
const ProblemProgram = () => {
  return (
    <section className="bg-surface py-[100px] px-8">
      <div className="max-w-[1100px] mx-auto">
        {/* Problem statement */}
        <h2 className="text-3xl sm:text-4xl md:text-[48px] font-normal text-foreground text-center tracking-[-0.025em]">
          <span className="font-extrabold">Different ceilings,</span> same root
        </h2>

        {/* Asymmetric bento grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Big card - left, spans full height */}
          <div className="bg-card border border-border rounded-xl overflow-hidden flex flex-col">
            <div className="p-7 sm:p-8">
              <h3 className="text-[20px] font-extrabold text-foreground">You keep doing more, and nothing moves</h3>
              <p className="mt-3 text-[15px] text-body leading-[1.7]">
                Same effort, same hours, same ceiling, no matter how hard you push at it.
              </p>
            </div>
          </div>

          {/* Top right card */}
          <div className="bg-card border border-border rounded-xl p-7 sm:p-8">
              <h3 className="text-[20px] font-extrabold text-foreground">New people, same problem</h3>
              <p className="mt-2 text-[15px] text-body leading-[1.7]">
                A different relationship, a different hire, a different year, and you end up in the same place.
              </p>
          </div>

          {/* Bottom right card */}
          <div className="bg-card border border-border rounded-xl p-7 sm:p-8">
              <h3 className="text-[20px] font-extrabold text-foreground">It all runs through you</h3>
              <p className="mt-2 text-[15px] text-body leading-[1.7]">
                You're the one holding it all together, you can't switch off, and it doesn't feel safe to let anyone else carry it.
              </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-7 sm:p-8">
              <h3 className="text-[20px] font-extrabold text-foreground">It's working, and it still feels empty</h3>
              <p className="mt-2 text-[15px] text-body leading-[1.7]">
                From the outside you've made it, you hit the things you were chasing, and quietly none of it lands the way you thought it would.
              </p>
          </div>
        </div>

        <p className="mt-10 text-[18px] text-body text-center max-w-[820px] mx-auto leading-[1.7]">
          It's the old operating system, the patterns and beliefs that got you here. It built what you have, and it's also what sets the ceiling.
        </p>
      </div>
    </section>
  );
};

export default ProblemProgram;
