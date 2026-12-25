import MonadMark from "@/components/MonadMark";

const MethodActivationStrip = () => {
  return (
    <section className="bg-surface py-[60px] px-8">
      <div className="max-w-[1100px] mx-auto">
        <div className="bg-mint-light rounded-xl px-10 py-6 sm:px-12 sm:py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <MonadMark className="h-8 w-8 text-white" />
          <p className="text-[18px] font-normal text-foreground leading-[1.5] text-center sm:text-left">
            10 Monad Activations every month, online.
            <br />
            Included in Monad OS and every engagement that follows.
          </p>
          <a
            href="https://luma.com/monadmethod"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-[0.3px] px-6 py-2.5 rounded-full hover:bg-accent/90 transition-colors"
          >
            View Upcoming Sessions
          </a>
        </div>
      </div>
    </section>
  );
};

export default MethodActivationStrip;
