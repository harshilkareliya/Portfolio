import { motion } from "framer-motion";
import { Brain, Code2, Sparkles, GraduationCap } from "lucide-react";
import { Section } from "@/components/portfolio/Section";
import { SectionTitle } from "@/components/portfolio/SectionTitle";
import { GlassCard } from "@/components/portfolio/GlassCard";
import { personal, stats, interests } from "@/data/portfolio";

export function About() {
  return (
    <Section id="about">
      <SectionTitle eyebrow="About" title="Engineering the future with AI" />

      <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-sm"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-brand opacity-30 blur-2xl" />
          <div className="glass-strong relative h-full w-full overflow-hidden rounded-3xl">
            <div className="absolute inset-0 grid-bg opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="relative grid h-44 w-44 place-items-center rounded-full bg-gradient-brand shadow-glow animate-float">
                <span className="font-display text-5xl font-bold text-white">HK</span>
                <span className="absolute inset-0 rounded-full ring-2 ring-white/30 animate-pulse-glow" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-black/40 p-3 backdrop-blur">
              <div className="text-sm font-semibold text-white">{personal.fullName}</div>
              <div className="text-xs text-cyan-300">{personal.title} · {personal.location}</div>
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          <GlassCard>
            <div className="flex items-center gap-2 text-cyan-300">
              <Sparkles className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-widest">About Me</span>
            </div>
            <p className="mt-3 text-base text-white/80">
              I'm an AI Engineer focused on shipping production-grade ML and Generative AI
              systems. I love turning research into real products — from RAG pipelines
              and LLM agents to computer vision models and end-to-end APIs.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Code2, label: "AI Engineer" },
                { icon: Brain, label: "Python Developer" },
                { icon: GraduationCap, label: "ML Enthusiast" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80"
                >
                  <Icon className="h-4 w-4 text-cyan-300" />
                  {label}
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
                Education
              </div>
              <div className="mt-2 text-sm text-white/80">
                Completed AI Engineering Program
              </div>
            </div>

            <div className="mt-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
                Interests
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {interests.map((i) => (
                  <span
                    key={i}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-2xl p-4 text-center transition hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="font-display text-2xl font-bold text-gradient">{s.value}</div>
                <div className="mt-1 text-xs text-white/70">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
