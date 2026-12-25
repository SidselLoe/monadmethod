import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { upgrade } from "@/data/upgrade2027";

type Props = { tone?: "light" | "dark"; id?: string; className?: string };

/**
 * Email signup for The 2027 Upgrade. Sends the address to Kit, the same way the
 * newsletter signup does, then takes the visitor to the thank-you page.
 */
const UpgradeSignup = ({ tone = "light", id, className = "" }: Props) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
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
      const body = new URLSearchParams({ email_address: value });
      if (upgrade.kitTagId) body.append("tags[]", upgrade.kitTagId);
      await fetch(`https://app.kit.com/forms/${upgrade.kitFormId}/subscriptions`, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      navigate(upgrade.thankYouPath);
    } catch {
      setState("error");
    }
  };

  return (
    <div id={id} className={`scroll-mt-28 ${className}`}>
      <form onSubmit={submit} className="flex flex-col items-center justify-center gap-3 sm:flex-row" noValidate>
        <label className="sr-only" htmlFor={`upgrade-email-${tone}`}>Email</label>
        <input
          id={`upgrade-email-${tone}`}
          type="email"
          autoComplete="email"
          placeholder="Your email"
          maxLength={255}
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (state === "error") setState("idle"); }}
          className={`h-12 w-full rounded-full px-6 text-[15px] outline-none sm:w-[300px] ${dark ? "bg-mint/10 text-primary-foreground placeholder:text-mint-light border border-mint-light/40 focus:border-mint" : "bg-white text-foreground border border-border focus:border-mint"}`}
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="h-12 w-full whitespace-nowrap rounded-full bg-accent px-7 text-[13px] font-semibold uppercase tracking-[0.3px] text-accent-foreground transition-colors hover:bg-accent/90 disabled:opacity-60 sm:w-auto"
        >
          {state === "sending" ? "Sending" : "Send me the workbook"}
        </button>
      </form>
      {state === "error" && (
        <p className="mt-3 text-center text-[13px] text-accent" role="alert">Please enter a valid email and try again.</p>
      )}
    </div>
  );
};

export default UpgradeSignup;
