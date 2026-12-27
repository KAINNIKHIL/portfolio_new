import { motion } from "framer-motion";
import labExperiments from "../data/lab";

const OrcaTerminalPreview = () => (
  <div className="flex h-full w-full select-none flex-col justify-between bg-[#09090B] p-3.5 font-mono text-[#F3F0E8]">
    <div className="flex items-center justify-between border-b border-white/15 pb-1.5 text-[9px] text-white/55">
      <span>$ orca example.orca</span>
      <span>Python</span>
    </div>

    <div className="my-1.5 space-y-0.5 text-[9.5px] leading-[1.55]">
      <div>
        <span className="text-white/40">&gt;</span> fn add(a, b) &#123; return a
        + b; &#125;
      </div>
      <div>
        <span className="text-white/40">&gt;</span> print(add(10, 20));
      </div>
      <div className="text-emerald-400">30</div>
      <div className="pt-0.5 text-[#F87171]">
        Error [line 8]: Undefined &apos;x&apos;
      </div>
      <div className="text-white/80">&nbsp;&nbsp;print(x);</div>
      <div className="text-[#F87171]">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;^</div>
    </div>

    <div className="flex items-center justify-between border-t border-white/15 pt-1.5 text-[8.5px] text-white/45">
      <span>Lexer · Parser · AST</span>
      <span>Diagnostics</span>
    </div>
  </div>
);

const DesktopCompanionPreview = () => (
  <div
    className="relative flex h-full w-full select-none flex-col justify-between overflow-hidden bg-[#09090B] p-3.5 font-mono text-[#F3F0E8]"
    role="img"
    aria-label="Desktop Companion abstract code-rendered window preview"
  >
    {/* Subtle dotted desktop canvas */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-25"
      style={{
        backgroundImage:
          "radial-gradient(rgba(243,240,232,0.45) 1px, transparent 1px)",
        backgroundSize: "14px 14px",
      }}
    />

    {/* Top bar */}
    <div className="relative flex items-center justify-between border-b border-white/15 pb-1.5 text-[9px] text-white/55">
      <span>desktop-companion</span>
      <span className="text-[#60A5FA]">idle</span>
    </div>

    {/* Minimal floating companion widget illustration */}
    <div className="relative my-2 flex flex-1 items-center justify-center gap-4">
      {/* Companion avatar frame (pure CSS/SVG geometry) */}
      <div className="flex flex-col items-center gap-1.5">
        <svg
          viewBox="0 0 88 88"
          className="h-[74px] w-[74px]"
          aria-hidden="true"
        >
          {/* Floating shell */}
          <rect
            x="10"
            y="14"
            width="68"
            height="54"
            fill="#151518"
            stroke="rgba(243,240,232,0.28)"
            strokeWidth="1.2"
          />
          {/* Top accent bar */}
          <line
            x1="10"
            y1="24"
            x2="78"
            y2="24"
            stroke="rgba(243,240,232,0.16)"
            strokeWidth="1"
          />
          {/* Eyes */}
          <rect x="29" y="38" width="8" height="10" fill="#60A5FA" />
          <rect x="51" y="38" width="8" height="10" fill="#60A5FA" />
          {/* Smile / waveform line */}
          <path
            d="M34 56 H54"
            stroke="rgba(243,240,232,0.6)"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          {/* Base shadow bar */}
          <line
            x1="22"
            y1="77"
            x2="66"
            y2="77"
            stroke="rgba(96,165,250,0.45)"
            strokeWidth="1.5"
          />
        </svg>
        <span className="text-[8px] uppercase tracking-[0.14em] text-white/45">
          companion.ui
        </span>
      </div>

      {/* Minimal status card */}
      <div className="hidden w-[112px] border border-white/15 bg-[#121215]/95 p-2 text-[8.5px] leading-[1.6] sm:block">
        <div className="border-b border-white/10 pb-1 text-[7.5px] uppercase tracking-[0.12em] text-white/45">
          Surface
        </div>
        <div className="mt-1.5 flex justify-between text-white/75">
          <span>Overlay</span>
          <span className="text-[#60A5FA]">on</span>
        </div>
        <div className="flex justify-between text-white/75">
          <span>Dock</span>
          <span className="text-white/55">corner</span>
        </div>
        <div className="flex justify-between text-white/75">
          <span>Repo</span>
          <span className="text-white/55">init</span>
        </div>
      </div>
    </div>

    {/* Minimal taskbar strip */}
    <div className="relative flex items-center justify-between border-t border-white/15 pt-1.5 text-[8.5px] text-white/45">
      <div className="flex items-center gap-1.5">
        <span className="inline-block h-1.5 w-1.5 bg-[#60A5FA]" />
        <span className="inline-block h-1.5 w-5 bg-white/15" />
        <span className="inline-block h-1.5 w-3 bg-white/15" />
      </div>
      <span>Code-rendered preview</span>
    </div>
  </div>
);

const renderPreview = (item) => {
  if (item.previewType === "terminal") return <OrcaTerminalPreview />;
  if (item.previewType === "desktop-companion") {
    return <DesktopCompanionPreview />;
  }
  return (
    <img
      src={item.image}
      alt={item.imageAlt}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover saturate-[0.88] transition-all duration-300 group-hover:scale-[1.015] group-hover:saturate-100"
    />
  );
};

const Lab = () => {
  return (
    <section id="lab" className="line-b surface-alt theme-trans">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              Side Builds
            </p>
            <h2 className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
              Lab &amp; Experiments
            </h2>
          </div>

          <p className="max-w-xs text-xs leading-5 text-muted sm:text-right">
            Language tooling, multiplayer game prototypes, and desktop
            experiments outside main web apps.
          </p>
        </motion.div>

        {/* Balanced 3-column card grid on desktop */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {labExperiments.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              viewport={{ once: true, amount: 0.2 }}
              className="group flex flex-col line-all surface-bg p-5 theme-trans hover:border-[var(--accent)]"
            >
              {/* Meta row */}
              <div className="mb-4 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                <span className="shrink-0 text-accent theme-trans">
                  {item.code}
                </span>
                <span className="truncate text-right">{item.meta}</span>
              </div>

              {/* Matte-framed preview */}
              <div className="mb-5 line-all surface-frame p-2 theme-trans">
                <div className="aspect-[16/10] w-full overflow-hidden line-all">
                  {renderPreview(item)}
                </div>
              </div>

              {/* Title & description */}
              <h3 className="font-serif text-2xl leading-tight text-ink sm:text-[26px]">
                {item.title}
              </h3>

              <p className="mt-2.5 flex-1 text-[13.5px] leading-6 text-muted">
                {item.description}
              </p>

              {item.tech.length > 0 && (
                <p className="mt-4 font-mono text-[10.5px] text-faint">
                  {item.tech.join(" · ")}
                </p>
              )}

              {/* Footer links / note */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 line-t pt-3.5 font-mono text-[11px]">
                {item.github ? (
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uppercase tracking-[0.1em] text-accent underline-offset-4 hover:underline"
                  >
                    Source Code ↗
                  </a>
                ) : (
                  <span className="text-faint">{item.note}</span>
                )}

                {item.live && (
                  <a
                    href={item.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uppercase tracking-[0.1em] text-accent underline-offset-4 hover:underline"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Lab;
