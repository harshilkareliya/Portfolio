import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { personal } from "@/data/portfolio";
import { GradientButton } from "@/components/portfolio/GradientButton";

const codeSnippets = [
  "model.fit(X_train, y_train)",
  "chain = prompt | llm | parser",
  "embeddings = OpenAIEmbeddings()",
  "tokens = tokenizer(text)",
  "loss.backward()",
];

function TypingTitle() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = personal.roles[i % personal.roles.length];
    const speed = del ? 50 : 90;
    const t = setTimeout(() => {
      const next = del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1);
      setText(next);
      if (!del && next === word) setTimeout(() => setDel(true), 1400);
      else if (del && next === "") {
        setDel(false);
        setI((p) => p + 1);
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <span className="text-gradient">
      {text}
      <span className="ml-1 inline-block h-[1em] w-[2px] -mb-1 animate-pulse-glow bg-cyan-400 align-middle" />
    </span>
  );
}

function NeuralNetwork() {
  const nodes = Array.from({ length: 18 }, (_, i) => ({
    x: 20 + (i % 6) * 60,
    y: 30 + Math.floor(i / 6) * 80,
  }));
  return (
    <svg
      viewBox="0 0 400 280"
      className="absolute inset-0 h-full w-full opacity-40"
      aria-hidden
    >
      <defs>
        <linearGradient id="nn-line" x1="0" x2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {nodes.map((n, i) =>
        nodes.slice(i + 1).map((m, j) => {
          if (Math.abs(n.x - m.x) > 80 || Math.abs(n.y - m.y) > 90) return null;
          return (
            <line
              key={`${i}-${j}`}
              x1={n.x}
              y1={n.y}
              x2={m.x}
              y2={m.y}
              stroke="url(#nn-line)"
              strokeWidth="0.6"
            />
          );
        }),
      )}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r="3.5" fill="#22d3ee">
          <animate
            attributeName="r"
            values="2.5;4.5;2.5"
            dur={`${2 + (i % 4)}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pt-32 pb-20 sm:px-6 lg:px-8"
    >
      <div className="absolute inset-0 grid-bg opacity-30" aria-hidden />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="min-w-0"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/80 backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
            Available for AI Engineer roles & internships
          </motion.div>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
            Hi, I'm <span className="text-gradient">{personal.name}</span>
            <br />
            <span className="text-white/90">a </span>
            <TypingTitle />
          </h1>

          <p className="mt-6 max-w-xl text-base text-white/70 sm:text-lg">
            {personal.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <GradientButton
              as="a"
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View Projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </GradientButton>
            <GradientButton as="a" href={personal.resumeUrl} download target="_blank" rel="noreferrer" variant="ghost">
              <Download className="h-4 w-4" /> Download Resume
            </GradientButton>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:scale-110 hover:border-white/30"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:scale-110 hover:border-white/30"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:scale-110 hover:border-white/30"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-brand opacity-20 blur-2xl" />
          <div className="glass-strong relative h-full w-full overflow-hidden rounded-[2rem] p-6 shadow-glow">
            <NeuralNetwork />

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative grid h-28 w-28 place-items-center rounded-3xl bg-gradient-brand shadow-glow animate-float">
                <span className="font-display text-3xl font-bold text-white">HK</span>
                <span className="absolute inset-0 rounded-3xl ring-2 ring-white/30 animate-pulse-glow" />
              </div>
            </div>

            {codeSnippets.map((c, i) => (
              <motion.div
                key={c}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.12 }}
                style={{
                  top: `${[8, 70, 16, 78, 44][i]}%`,
                  left: `${[6, 8, 60, 58, 76][i]}%`,
                }}
                className="absolute rounded-lg border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-cyan-200 backdrop-blur animate-float"
              >
                {c}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
