import { motion } from "framer-motion";
import { Github, GitCommit, Star, Users, Folder } from "lucide-react";
import { Section } from "@/components/portfolio/Section";
import { SectionTitle } from "@/components/portfolio/SectionTitle";
import { GlassCard } from "@/components/portfolio/GlassCard";
import { githubStats, personal } from "@/data/portfolio";

function Heatmap() {
  // Deterministic mock heatmap (no Math.random to keep SSR stable)
  const cells = Array.from({ length: 7 * 26 }, (_, i) => {
    const v = (Math.sin(i * 1.7) + 1) / 2;
    const level = v < 0.15 ? 0 : v < 0.4 ? 1 : v < 0.65 ? 2 : v < 0.85 ? 3 : 4;
    return level;
  });
  const colors = [
    "bg-white/5",
    "bg-blue-500/30",
    "bg-blue-500/55",
    "bg-cyan-400/70",
    "bg-cyan-300",
  ];
  return (
    <div className="grid grid-flow-col grid-rows-7 gap-1">
      {cells.map((c, i) => (
        <div key={i} className={`h-2.5 w-2.5 rounded-[3px] ${colors[c]}`} />
      ))}
    </div>
  );
}

function ActivityChart() {
  const data = githubStats.activity;
  const max = Math.max(...data);
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * 100;
      const y = 100 - (v / max) * 90;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-32 w-full">
      <defs>
        <linearGradient id="act" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        points={`0,100 ${points} 100,100`}
        fill="url(#act)"
        stroke="none"
      />
      <polyline points={points} fill="none" stroke="#22d3ee" strokeWidth="1.5" />
    </svg>
  );
}

const statCards = [
  { icon: GitCommit, label: "Total Commits", value: githubStats.totalCommits },
  { icon: Folder, label: "Repositories", value: githubStats.totalRepos },
  { icon: Star, label: "Stars", value: githubStats.totalStars },
  { icon: Users, label: "Followers", value: githubStats.followers },
];

export function GithubDashboard() {
  return (
    <Section id="github">
      <SectionTitle
        eyebrow="GitHub"
        title="My developer dashboard"
        description="A snapshot of my open-source activity, languages, and momentum."
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-white">Contribution Heatmap</h3>
            <span className="text-xs text-white/60">Last 6 months</span>
          </div>
          <div className="mt-5 overflow-x-auto">
            <Heatmap />
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-white/60">
            Less
            <span className="h-2.5 w-2.5 rounded-[3px] bg-white/5" />
            <span className="h-2.5 w-2.5 rounded-[3px] bg-blue-500/30" />
            <span className="h-2.5 w-2.5 rounded-[3px] bg-blue-500/55" />
            <span className="h-2.5 w-2.5 rounded-[3px] bg-cyan-400/70" />
            <span className="h-2.5 w-2.5 rounded-[3px] bg-cyan-300" />
            More
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-display text-lg font-semibold text-white">Top Languages</h3>
          <div className="mt-5 space-y-3">
            {githubStats.topLanguages.map((l) => (
              <div key={l.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/90">{l.name}</span>
                  <span className="font-mono text-xs text-white/60">{l.percent}%</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${l.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9 }}
                    className="h-full rounded-full"
                    style={{ background: l.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {statCards.map((s) => (
          <GlassCard key={s.label}>
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-brand text-white shadow-glow">
                <s.icon className="h-4 w-4" />
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-white/60">{s.label}</div>
              </div>
            </div>
          </GlassCard>
        ))}

        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-white">Coding Activity</h3>
            <span className="text-xs text-white/60">Last 12 weeks</span>
          </div>
          <ActivityChart />
        </GlassCard>
      </div>

      <div className="mt-8 text-center">
        <a
          href={personal.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-105"
        >
          <Github className="h-4 w-4" /> View GitHub Profile
        </a>
      </div>
    </Section>
  );
}
