import { useState } from "react";

// Kit form "Newsletter (website)". Every signup on the site lands in this one form.
const KIT_FORM_ID = "10379975";

type Props = { tone?: "light" | "dark"; className?: string };

/**
 * Email signup that sends straight to Kit. Kit then emails a confirmation link,
 * so nobody is added to the list without confirming.
 */
const NewsletterSignup = ({ tone = "light", className = "" }: Props) => {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const dark = tone === "dark";

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setState("error");
      return;
    }
    setState("sending");
    try {
      await fetch(`https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ email_address: value }).toString(),
      });
      setState("done");
    } catch {
      setState("error");
    }
  };

  const heading = dark ? "text-primary-foreground" : "text-foreground";
  const body = dark ? "text-primary-foreground/70" : "text-body";

  return (
    <div className={className}>
      <p className={`text-[20px] font-extrabold tracking-[-0.01em] ${heading}`}>Get my writing by email</p>
      <p className={`mt-2 text-[14px] leading-[1.6] ${body}`}>
        One email when I publish something new. You can unsubscribe at any time.
      </p>
      {state === "done" ? (
        <p className={`mt-4 text-[14px] font-semibold ${dark ? "text-mint" : "text-foreground"}`} role="status">
          Check your inbox and confirm your email to finish signing up.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-4 flex flex-col gap-3 sm:flex-row" noValidate>
          <label className="sr-only" htmlFor={`newsletter-email-${tone}`}>Email</label>
          <input
            id={`newsletter-email-${tone}`}
            type="email"
            autoComplete="email"
            placeholder="Your email"
            maxLength={255}
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (state === "error") setState("idle"); }}
            className={`h-11 w-full rounded-full px-5 text-[14px] outline-none sm:w-[280px] ${dark ? "bg-white/10 text-primary-foreground placeholder:text-primary-foreground/50 border border-white/20 focus:border-mint" : "bg-white text-foreground border border-border focus:border-mint"}`}
          />
          <button
            type="submit"
            disabled={state === "sending"}
            className="h-11 rounded-full bg-accent px-6 text-xs font-semibold uppercase tracking-wide text-accent-foreground transition-colors hover:bg-accent/90 disabled:opacity-60"
          >
            {state === "sending" ? "Sending" : "Sign up"}
          </button>
        </form>
      )}
      {state === "error" && (
        <p className="mt-2 text-[13px] text-accent" role="alert">Please enter a valid email and try again.</p>
      )}
    </div>
  );
};

export default NewsletterSignup;
