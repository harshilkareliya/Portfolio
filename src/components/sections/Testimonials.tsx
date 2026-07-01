import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Section } from "@/components/portfolio/Section";
import { SectionTitle } from "@/components/portfolio/SectionTitle";
import { GlassCard } from "@/components/portfolio/GlassCard";
import { testimonials } from "@/data/portfolio";

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionTitle
        eyebrow="Testimonials"
        title="What people say"
        description="Feedback from engineers and leads I've worked with."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <GlassCard glow className="h-full">
              <Quote className="h-6 w-6 text-cyan-300/70" />
              <p className="mt-4 text-sm leading-relaxed text-white/85">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-brand font-display text-sm font-bold text-white">
                  {t.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">{t.name}</div>
                  <div className="truncate text-xs text-white/60">{t.role}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
