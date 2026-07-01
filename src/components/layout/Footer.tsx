import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { navLinks, personal } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-10 border-t border-white/5 bg-black/20 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-brand font-display text-sm font-bold text-white shadow-glow">
                HK
              </span>
              <div>
                <div className="font-display font-semibold text-white">{personal.fullName}</div>
                <div className="text-xs text-muted-foreground">{personal.title}</div>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Building production-grade AI applications. Available for internships and full-time AI Engineer roles.
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-cyan-300">Navigation</div>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-cyan-300">Connect</div>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                aria-label="GitHub"
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:scale-110 hover:border-white/30"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                aria-label="LinkedIn"
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:scale-110 hover:border-white/30"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                aria-label="Email"
                href={`mailto:${personal.email}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:scale-110 hover:border-white/30"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{personal.location}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-muted-foreground sm:flex-row">
          <div>© {year} {personal.fullName}. All rights reserved.</div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-white transition hover:bg-white/10"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
