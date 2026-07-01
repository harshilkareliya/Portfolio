import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Download, Mail, MapPin, Send, Github, Linkedin } from "lucide-react";
import { toast } from "sonner";
import { Section } from "@/components/portfolio/Section";
import { SectionTitle } from "@/components/portfolio/SectionTitle";
import { GlassCard } from "@/components/portfolio/GlassCard";
import { personal, emailjsConfig } from "@/data/portfolio";

const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80),
  email: z.string().trim().email("Invalid email").max(120),
  message: z.string().trim().min(10, "Message is too short").max(2000),
});
type FormData = z.infer<typeof schema>;

export function Contact() {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      // ============================================================
      // EmailJS integration:
      // 1) bun add @emailjs/browser
      // 2) Replace IDs in src/data/portfolio.ts (emailjsConfig)
      // 3) Uncomment the block below:
      //
      // import emailjs from "@emailjs/browser";
      // await emailjs.send(
      //   emailjsConfig.serviceId,
      //   emailjsConfig.templateId,
      //   { from_name: data.name, from_email: data.email, message: data.message },
      //   { publicKey: emailjsConfig.publicKey },
      // );
      // ============================================================
      void emailjsConfig;
      await new Promise((r) => setTimeout(r, 800));
      toast.success("Message sent!", {
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
      reset();
    } catch (e) {
      toast.error("Failed to send", {
        description: "Please try again or email me directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="contact">
      <SectionTitle
        eyebrow="Contact"
        title="Let's build something together"
        description="Open to AI Engineer internships, full-time roles, and impactful collaborations."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <GlassCard className="h-full">
          <h3 className="font-display text-xl font-semibold text-white">Get in touch</h3>
          <p className="mt-2 text-sm text-white/70">
            Have an idea, role, or research collaboration? Drop a message — I read every email.
          </p>

          <div className="mt-6 space-y-3">
            <ContactRow icon={Mail} label="Email" value={personal.email} href={`mailto:${personal.email}`} />
            <ContactRow icon={MapPin} label="Location" value={personal.location} />
            <ContactRow icon={Github} label="GitHub" value="harshilkareliya" href={personal.github} />
            <ContactRow icon={Linkedin} label="LinkedIn" value="harshil-kareliya" href={personal.linkedin} />
          </div>

          <a
            href={personal.resumeUrl}
            download
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <Download className="h-4 w-4" /> Download Resume
          </a>
        </GlassCard>

        <GlassCard className="h-full">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Field label="Name" error={errors.name?.message}>
              <input
                {...register("name")}
                type="text"
                placeholder="Your name"
                className="input-style"
                aria-invalid={!!errors.name}
              />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <input
                {...register("email")}
                type="email"
                placeholder="you@example.com"
                className="input-style"
                aria-invalid={!!errors.email}
              />
            </Field>
            <Field label="Message" error={errors.message?.message}>
              <textarea
                {...register("message")}
                rows={5}
                placeholder="Tell me about your project, role, or idea…"
                className="input-style resize-none"
                aria-invalid={!!errors.message}
              />
            </Field>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Sending…
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" /> Send Message
                </>
              )}
            </button>
          </form>
        </GlassCard>
      </div>

      <style>{`
        .input-style {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          color: white;
          border-radius: 14px;
          padding: 12px 14px;
          font-size: 14px;
          transition: all .2s ease;
          outline: none;
        }
        .input-style::placeholder { color: rgba(255,255,255,0.4); }
        .input-style:focus {
          border-color: rgba(34,211,238,0.6);
          box-shadow: 0 0 0 4px rgba(34,211,238,0.12);
        }
      `}</style>
    </Section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-white/70">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-400">{error}</span>}
    </label>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const Inner = (
    <>
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-brand text-white shadow-glow">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-widest text-cyan-300">
          {label}
        </div>
        <div className="truncate text-sm text-white/90">{value}</div>
      </div>
    </>
  );
  const cls =
    "flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 transition hover:border-white/20 hover:bg-white/10";
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>
      {Inner}
    </a>
  ) : (
    <div className={cls}>{Inner}</div>
  );
}
