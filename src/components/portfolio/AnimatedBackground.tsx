export function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-blue-500/25 blur-3xl animate-blob" />
      <div
        className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-purple-500/25 blur-3xl animate-blob"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-cyan-500/20 blur-3xl animate-blob"
        style={{ animationDelay: "6s" }}
      />
      <div className="noise-overlay" />
    </div>
  );
}
