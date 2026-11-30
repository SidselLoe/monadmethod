import { useEffect, useRef, useState } from "react";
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

const stepSchemas = [
  schema.pick({ name: true, email: true, whatsapp_number: true }),
  schema.pick({ lts_building: true }),
  schema.pick({ lts_help: true }),
];

const labelClass = "block text-[14px] font-normal text-foreground";
const fieldClass = "mt-2 rounded-xl border-border bg-card text-[18px]";
const ctaClass = "inline-flex justify-center bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-[0.3px] px-6 py-2.5 rounded-full hover:bg-accent/90 transition-colors disabled:opacity-60";

const MonadLTSApply = () => {
  usePageMeta("Apply to Monad LTS | Sidsel Løschenkohl", "The Monad LTS application, for people who've done Monad OS and want to keep going.", { canonical: "https://www.monadmethod.com/monad-lts/apply", ogType: "website" });
  const [form, setForm] = useState<Form>({ lts_building: "", lts_help: "", name: "", email: "", whatsapp_number: "" });
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [sent, setSent] = useState(false);
  const textRef = useRef<HTMLTextAreaElement | null>(null);
  const firstRef = useRef<HTMLInputElement | null>(null);
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setForm({ ...form, [k]: e.target.value }); setError(""); };

  useEffect(() => {
    if (step === 1) firstRef.current?.focus();
    if (step === 2 || step === 3) textRef.current?.focus();
  }, [step]);

  const validateStep = (s: number) => {
    const parsed = stepSchemas[s - 1].safeParse(form);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Please answer this question."); return false; }
    setError("");
    return true;
  };

  const stepReady = (s: number) => {
    const values = s === 1 ? [form.name, form.email, form.whatsapp_number] : s === 2 ? [form.lts_building] : [form.lts_help];
    return values.every((v) => v.trim().length > 0);
  };

  const advance = () => {
    if (step >= 3 || !validateStep(step)) return;
    setStep(step + 1);
  };

  const onTextAreaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); advance(); }
  };

  const submit = async () => {
    const parsed = schema.safeParse(form);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Please check your details."); return; }
    setSaving(true); setError("");
    const id = crypto.randomUUID();
    const token = crypto.randomUUID();
    const payload: TablesInsert<"applications"> = { id, edit_token: token, status: "started", program: "lts", name: parsed.data.name, email: parsed.data.email, whatsapp_number: parsed.data.whatsapp_number, lts_building: parsed.data.lts_building, lts_help: parsed.data.lts_help };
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
              <form onSubmit={(e) => { e.preventDefault(); if (step < 3) { advance(); return; } void submit(); }} className="space-y-5">
                <div className="space-y-2">
                  <p className="text-[13px] uppercase font-semibold text-foreground">Step {step} of 3</p>
                  <div className="h-[2px] w-full bg-border"><div className="h-[2px] bg-foreground transition-all duration-300" style={{ width: `${(step / 3) * 100}%` }} /></div>
                </div>
                {step === 1 && (
                  <>
                    <label className={labelClass}>First name<Input ref={firstRef} autoComplete="given-name" maxLength={100} value={form.name} onChange={set("name")} className={`${fieldClass} h-12`} /></label>
                    <label className={labelClass}>Email<Input type="email" autoComplete="email" maxLength={255} value={form.email} onChange={set("email")} className={`${fieldClass} h-12`} /></label>
                    <label className={labelClass}>WhatsApp number<Input type="tel" autoComplete="tel" placeholder="include country code" maxLength={40} value={form.whatsapp_number} onChange={set("whatsapp_number")} className={`${fieldClass} h-12`} /></label>
                  </>
                )}
                {step === 2 && (
                  <label className={labelClass}>What are you building right now, and what are you trying to grow?<Textarea ref={textRef} rows={2} maxLength={4000} value={form.lts_building} onChange={set("lts_building")} onKeyDown={onTextAreaKeyDown} className={fieldClass} /></label>
                )}
                {step === 3 && (
                  <label className={labelClass}>What do you want help with over the next few months?<Textarea ref={textRef} rows={2} maxLength={4000} value={form.lts_help} onChange={set("lts_help")} onKeyDown={onTextAreaKeyDown} className={fieldClass} /></label>
                )}
                {error && <p role="alert" className="text-[14px] text-foreground">{error}</p>}
                <button type="submit" disabled={saving || (step < 3 && !stepReady(step))} className={`${ctaClass} w-full`}>{step === 3 ? "Send application" : "Continue"}</button>
              </form>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default MonadLTSApply;
