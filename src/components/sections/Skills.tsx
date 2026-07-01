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

              <div className="mt-5 space-y-4">
                {cat.skills.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/90">{s.name}</span>
                      <span className="font-mono text-xs text-white/60">{s.level}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${cat.accent}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
