import { useState } from "react";
import { z } from "zod";
import Navigation from "@/components/Navigation";
import Footer from "@/components/sections/Footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import usePageMeta from "@/hooks/usePageMeta";
import { supabase } from "@/integrations/supabase/client";
import type { TablesInsert } from "@/integrations/supabase/types";

const schema = z.object({
  lts_building: z.string().trim().min(1, "Please tell me what you're building.").max(4000),
  lts_help: z.string().trim().min(1, "Please tell me what you want help with.").max(4000),
  name: z.string().trim().min(1, "Please add your first name.").max(100),
  email: z.string().trim().email("Please add a valid email.").max(255),
  whatsapp_number: z.string().trim().min(7, "Please add your WhatsApp number with country code.").max(40),
});
type Form = z.infer<typeof schema>;

const labelClass = "block text-[14px] font-normal text-foreground";
const fieldClass = "mt-2 rounded-xl border-border bg-card text-[18px]";
const ctaClass = "inline-flex justify-center bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-[0.3px] px-6 py-2.5 rounded-full hover:bg-accent/90 transition-colors disabled:opacity-60";

type Exchange = { question: string; answer?: string; unanswered?: boolean };

const Helper = ({ onPass, passed }: { onPass: (q: string) => void; passed: string[] }) => {
  const [question, setQuestion] = useState("");
  const [log, setLog] = useState<Exchange[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const ask = async () => {
    const q = question.trim();
    if (q.length < 2 || busy) return;
    setBusy(true); setError("");
    const { data, error: fnError } = await supabase.functions.invoke("lts-helper", { body: { question: q.slice(0, 500) } });
    setBusy(false);
    if (fnError || !data || data.error) { setError("The helper couldn't answer right now. You can still add your question to your application."); setLog((l) => [...l, { question: q, unanswered: true }]); setQuestion(""); return; }
    setLog((l) => [...l, data.answered ? { question: q, answer: data.answer } : { question: q, unanswered: true }]);
    setQuestion("");
  };
  return (
    <div className="bg-card border border-border rounded-2xl p-6 sm:p-8">
      <h2 className="text-[20px] font-extrabold text-foreground">Questions before you apply?</h2>
      <p className="mt-2 text-[16px] text-body leading-[1.7]">Ask about Monad LTS. If it can't be answered here, you can send it to me with your application.</p>
      <div className="mt-5 space-y-5">
        {log.map((x, i) => (
          <div key={i} className="text-[16px] leading-[1.7]">
            <p className="font-semibold text-foreground">{x.question}</p>
            {x.answer ? <p className="mt-1 text-body">{x.answer}</p> : (
              <div className="mt-1 text-body">
                <p>That's one for me to answer personally.</p>
                {passed.includes(x.question)
                  ? <p className="mt-1 font-semibold text-foreground">Added to your application.</p>
                  : <button type="button" onClick={() => onPass(x.question)} className="mt-1 underline text-foreground">Add this question to my application</button>}
              </div>
            )}
          </div>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); void ask(); }} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Input aria-label="Your question" placeholder="e.g. Do I need to have done Monad OS?" maxLength={500} value={question} onChange={(e) => setQuestion(e.target.value)} className="h-12 rounded-xl border-border bg-background text-[16px]" />
        <button type="submit" disabled={busy} className={ctaClass}>{busy ? "Thinking…" : "Ask"}</button>
      </form>
      {error && <p role="alert" className="mt-3 text-[14px] text-foreground">{error}</p>}
    </div>
  );
};

const MonadLTSApply = () => {
  usePageMeta("Apply to Monad LTS | Sidsel Løschenkohl", "The Monad LTS application, for people who've done Monad OS and want to keep going.", { canonical: "https://www.monadmethod.com/monad-lts/apply", ogType: "website" });
  const [form, setForm] = useState<Form>({ lts_building: "", lts_help: "", name: "", email: "", whatsapp_number: "" });
  const [passed, setPassed] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [sent, setSent] = useState(false);
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setForm({ ...form, [k]: e.target.value }); setError(""); };

  const submit = async () => {
    const parsed = schema.safeParse(form);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Please check your details."); return; }
    setSaving(true); setError("");
    const id = crypto.randomUUID();
    const token = crypto.randomUUID();
    const payload: TablesInsert<"applications"> = { id, edit_token: token, status: "started", program: "lts", name: parsed.data.name, email: parsed.data.email, whatsapp_number: parsed.data.whatsapp_number, lts_building: parsed.data.lts_building, lts_help: parsed.data.lts_help, helper_questions: passed.length ? passed.slice(0, 10).map((q) => q.slice(0, 500)) : null };
    const { error: saveError } = await supabase.from("applications").insert(payload);
    if (saveError) { setSaving(false); setError("Your application could not be saved. Please try again."); return; }
    await supabase.functions.invoke("notify-application", { body: { applicationId: id, token, stage: "lts" } });
    setSaving(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="h-16" />
      <section className="bg-background py-16 md:py-24 px-4 sm:px-8">
        <div className="max-w-[640px] mx-auto">
          <div className="text-center">
            <p className="text-[13px] uppercase font-semibold text-foreground mb-5">MONAD LTS</p>
            <h1 className="text-[40px] md:text-[64px] font-normal text-foreground leading-[1.1] tracking-[-0.025em]"><span className="font-extrabold">Apply</span> to continue</h1>
            <p className="mt-6 text-[20px] text-body leading-[1.7]">A few questions so I know where you are before we talk.</p>
          </div>
          <div className="mt-12 bg-card border border-border rounded-2xl p-6 sm:p-8">
            {sent ? (
              <div className="text-center">
                <h2 className="text-[20px] font-extrabold text-foreground">Thank you, {form.name.trim()}.</h2>
                <p className="mt-3 text-[18px] text-body leading-[1.7]">Your application is in. I review every one personally.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); void submit(); }} className="space-y-5">
                <label className={labelClass}>What are you building right now, and what are you trying to grow?<Textarea rows={4} maxLength={4000} value={form.lts_building} onChange={set("lts_building")} className={fieldClass} /></label>
                <label className={labelClass}>What do you want help with over the next few months?<Textarea rows={4} maxLength={4000} value={form.lts_help} onChange={set("lts_help")} className={fieldClass} /></label>
                <label className={labelClass}>First name<Input autoComplete="given-name" maxLength={100} value={form.name} onChange={set("name")} className={`${fieldClass} h-12`} /></label>
                <label className={labelClass}>Email<Input type="email" autoComplete="email" maxLength={255} value={form.email} onChange={set("email")} className={`${fieldClass} h-12`} /></label>
                <label className={labelClass}>WhatsApp number<Input type="tel" autoComplete="tel" placeholder="include country code" maxLength={40} value={form.whatsapp_number} onChange={set("whatsapp_number")} className={`${fieldClass} h-12`} /></label>
                {passed.length > 0 && <p className="text-[14px] text-foreground">Your {passed.length === 1 ? "question" : `${passed.length} questions`} from the helper will be sent with this.</p>}
                {error && <p role="alert" className="text-[14px] text-foreground">{error}</p>}
                <button type="submit" disabled={saving} className={`${ctaClass} w-full`}>Send application</button>
              </form>
            )}
          </div>
          {!sent && <div className="mt-8"><Helper passed={passed} onPass={(q) => setPassed((p) => (p.includes(q) || p.length >= 10 ? p : [...p, q]))} /></div>}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default MonadLTSApply;
