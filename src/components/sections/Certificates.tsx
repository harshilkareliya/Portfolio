import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { Section } from "@/components/portfolio/Section";
import { SectionTitle } from "@/components/portfolio/SectionTitle";
import { certificates } from "@/data/portfolio";

export function Certificates() {
  return (
    <Section id="certificates">
      <SectionTitle
        eyebrow="Certificates"
        title="Continuous learning"
        description="Specialized certifications across AI, ML, Deep Learning, and Generative AI."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur transition-all hover:-translate-y-1 hover:border-white/20 hover:shadow-glow"
          >
            <div className="relative aspect-video overflow-hidden">
              <img
                src={c.image}
                alt={c.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/30 to-transparent" />
              <div className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-gradient-brand shadow-glow">
                <Award className="h-4 w-4 text-white" />
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-display text-base font-semibold text-white">{c.title}</h3>
              <p className="mt-1 text-xs text-white/60">{c.issuer}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
