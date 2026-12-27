import { useState } from "react";
import { motion } from "framer-motion";
import projects from "../data/projects";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "tradeoffs", label: "Trade-offs" },
];

const FlowDiagram = ({ id, steps }) => {
  const n = steps.length;
  const boxW = 136;
  const gap = 24;
  const pad = 8;
  const boxH = 54;
  const y = 10;
  const totalW = pad * 2 + n * boxW + (n - 1) * gap;
  const totalH = boxH + 20;
  const markerId = `flow-arrow-${id}`;

  return (
    <svg
      viewBox={`0 0 ${totalW} ${totalH}`}
      className="h-auto w-full"
      role="img"
      aria-label="Architecture flow diagram"
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)" />
        </marker>
      </defs>

      {steps.map((step, i) => {
        const x = pad + i * (boxW + gap);
        const cy = y + boxH / 2;
        return (
          <g key={step.title}>
            <rect
              x={x}
              y={y}
              width={boxW}
              height={boxH}
              fill="var(--frame-bg)"
              stroke="var(--line-strong)"
              strokeWidth="1"
            />
            <text
              x={x + 12}
              y={y + 23}
              fill="var(--ink)"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "11.5px",
                fontWeight: 600,
              }}
            >
              {step.title}
            </text>
            <text
              x={x + 12}
              y={y + 40}
              fill="var(--ink-faint)"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9px",
              }}
            >
              {step.sub}
            </text>
            {i < n - 1 && (
              <line
                x1={x + boxW + 2}
                y1={cy}
                x2={x + boxW + gap - 4}
                y2={cy}
                stroke="var(--accent)"
                strokeWidth="1.2"
                markerEnd={`url(#${markerId})`}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};

const Projects = () => {
  const [activeTabs, setActiveTabs] = useState(() =>
    Object.fromEntries(projects.map((p) => [p.id, "overview"]))
  );

  const setProjectTab = (projectId, tabId) => {
    setActiveTabs((prev) => ({ ...prev, [projectId]: tabId }));
  };

  return (
    <section id="projects" className="line-b surface-bg theme-trans">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-9 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              Selected Work
            </p>
            <h2 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              Projects I&apos;ve Built
            </h2>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            {String(projects.length).padStart(2, "0")} Web Apps
          </span>
        </motion.div>

        {/* Full-width numbered ledger rows */}
        <div className="line-y">
          {projects.map((project, index) => {
            const currentTab = activeTabs[project.id] || "overview";
            const isLast = index === projects.length - 1;
            const availableTabs = tabs.filter((t) => {
              if (t.id === "architecture") return Boolean(project.architecture);
              if (t.id === "tradeoffs") return Boolean(project.tradeoffs);
              return true;
            });

            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true, amount: 0.15 }}
                className={`group grid scroll-mt-24 grid-cols-1 items-start gap-8 py-10 md:grid-cols-12 md:gap-10 ${
                  isLast ? "" : "line-b"
                }`}
              >
                {/* Left: Matte-framed real screenshot */}
                <div className="md:col-span-5">
                  <a
                    href={project.live || project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="block line-all surface-frame p-2 theme-trans"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden line-all">
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top saturate-[0.85] transition-all duration-300 group-hover:scale-[1.015] group-hover:saturate-100"
                      />
                    </div>
                  </a>

                  <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                    <span>{project.meta}</span>
                    {project.status && <span>{project.status}</span>}
                  </div>
                </div>

                {/* Right: Ledger content & tabs */}
                <div className="md:col-span-7">
                  <div className="mb-3.5 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent theme-trans">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif text-3xl leading-none text-ink">
                      {project.title}
                    </h3>
                  </div>

                  {/* Interactive tabs */}
                  <div
                    className="mb-4 flex items-center gap-5 line-b"
                    role="tablist"
                    aria-label={`${project.title} details`}
                  >
                    {availableTabs.map((tab) => {
                      const isActive = currentTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setProjectTab(project.id, tab.id)}
                          className={`relative cursor-pointer pb-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] theme-trans focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                            isActive
                              ? "text-accent"
                              : "text-faint hover:text-[var(--ink)]"
                          }`}
                        >
                          {tab.label}
                          {isActive && (
                            <span className="absolute -bottom-px left-0 h-[1.5px] w-full bg-accent" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Tab content */}
                  <div className="min-h-[86px]">
                    {currentTab === "overview" && (
                      <div>
                        <p className="text-[13.5px] leading-[1.68] text-muted">
                          {project.description}
                        </p>
                        <p className="mt-3 font-mono text-[11px] text-faint">
                          {project.tech.join(" · ")}
                        </p>
                      </div>
                    )}

                    {currentTab === "architecture" && (
                      <div className="space-y-3">
                        {project.flow && project.flow.length > 0 && (
                          <div className="overflow-x-auto">
                            <FlowDiagram id={project.id} steps={project.flow} />
                          </div>
                        )}
                        <p className="text-[13px] leading-[1.65] text-muted">
                          {project.architecture}
                        </p>
                      </div>
                    )}

                    {currentTab === "tradeoffs" && (
                      <p className="text-[13.5px] leading-[1.68] text-muted">
                        {project.tradeoffs}
                      </p>
                    )}
                  </div>

                  {/* Exact preserved links */}
                  <div className="mt-5 flex flex-wrap items-center gap-5 font-mono text-[11px]">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent underline-offset-4 hover:underline"
                      >
                        Source Code ↗
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent underline-offset-4 hover:underline"
                      >
                        Live Demo ↗
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-8 flex justify-end">
          <a
            href="https://github.com/KAINNIKHIL?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
          >
            All repositories on GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
