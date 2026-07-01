import { motion } from "framer-motion";
import { Section } from "@/components/portfolio/Section";
import { SectionTitle } from "@/components/portfolio/SectionTitle";
import { GlassCard } from "@/components/portfolio/GlassCard";
import { skillCategories } from "@/data/portfolio";



export function Skills() {
  return (
    <Section id="skills">
      <SectionTitle
        eyebrow="Skills"
        title="My technical toolbox"
        description="A modern AI stack — from core Python and ML to LLMs, RAG, and production deployment."
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, idx) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
          >
            <GlassCard glow className="h-full">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-white">{cat.category}</h3>
                <span className={`h-2 w-12 rounded-full bg-gradient-to-r ${cat.accent}`} />
              </div>

              <div className="mt-5 grid gap-3">
                {cat.skills.map((s) => {
                  const Icon = s.icon;

                  return (
                    <div
                      key={s.name}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/90 shadow-sm transition hover:-translate-y-0.5 hover:bg-white/10"
                    >
                      <Icon className="h-5 w-5 text-cyan-300" />
                      <span>{s.name}</span>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
