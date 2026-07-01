import { motion } from "framer-motion";
import { Section } from "@/components/portfolio/Section";
import { SectionTitle } from "@/components/portfolio/SectionTitle";
import { timeline } from "@/data/portfolio";

export function Experience() {
  return (
    <Section id="experience">
      <SectionTitle
        eyebrow="Journey"
        title="My experience timeline"
        description="From first lines of Python to shipping production AI systems."
      />

      <div className="relative mx-auto max-w-4xl">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/60 via-blue-500/40 to-purple-500/0 md:left-1/2 md:-translate-x-1/2" />

        <div className="space-y-10">
          {timeline.map((item, i) => {
            const left = i % 2 === 0;
            return (
              <motion.div
                key={`${item.year}-${item.title}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className={`relative grid grid-cols-[2rem_1fr] gap-4 md:grid-cols-2 md:gap-10 ${
                  left ? "" : "md:[&>*:first-child]:order-2"
                }`}
              >
                <div
                  className={`hidden md:block ${left ? "text-right" : "text-left"}`}
                >
                  {left && <TimelineCard item={item} align="right" />}
                </div>

                <div className="absolute left-4 top-2 grid h-4 w-4 -translate-x-1/2 place-items-center md:left-1/2">
                  <span className="absolute h-4 w-4 rounded-full bg-cyan-400/30 animate-pulse-glow" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-brand shadow-glow" />
                </div>

                <div className={`pl-10 md:pl-0 ${left ? "md:pl-10" : "md:pr-10"}`}>
                  <div className="md:hidden">
                    <TimelineCard item={item} align="left" />
                  </div>
                  <div className="hidden md:block">
                    {!left && <TimelineCard item={item} align="left" />}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function TimelineCard({
  item,
  align,
}: {
  item: { year: string; title: string; description: string };
  align: "left" | "right";
}) {
  return (
    <div className="glass rounded-2xl p-5 transition hover:-translate-y-1 hover:shadow-glow">
      <div
        className={`text-xs font-semibold uppercase tracking-widest text-cyan-300 ${
          align === "right" ? "md:text-right" : ""
        }`}
      >
        {item.year}
      </div>
      <div
        className={`mt-1 font-display text-lg font-semibold text-white ${
          align === "right" ? "md:text-right" : ""
        }`}
      >
        {item.title}
      </div>
      <p
        className={`mt-2 text-sm text-white/70 ${
          align === "right" ? "md:text-right" : ""
        }`}
      >
        {item.description}
      </p>
    </div>
  );
}
