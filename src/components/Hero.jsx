import { motion } from "framer-motion";
import projects from "../data/projects";

const Hero = () => {
  return (
    <section id="home" className="line-b surface-bg theme-trans">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-6 pb-20 pt-32 md:grid-cols-[1.15fr_0.85fr] md:gap-16 lg:px-8 lg:pb-24 lg:pt-36">
        {/* Left: Editorial headline (exact original tagline preserved) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
            Noida, IN · Full-Stack Developer
          </p>

          <h1 className="font-serif text-[42px] leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[62px]">
            Turning Ideas Into{" "}
            <span className="italic text-accent theme-trans">
              Web Solutions.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-[15px] leading-[1.72] text-muted">
            Hey, I&apos;m{" "}
            <span className="font-medium text-ink">Nikhil Kaintura</span>. I
            build responsive web applications using React, Node.js, Express, and
            databases, with a focus on practical features and clean user
            experiences.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="btn-primary inline-flex items-center gap-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              View Selected Work <span aria-hidden="true">↓</span>
            </a>
            <a
              href="#contact"
              className="btn-outline inline-flex items-center gap-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Contact Me <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="mt-11 flex flex-wrap items-center gap-x-4 gap-y-2 line-t pt-5 font-mono text-[11px] text-faint">
            <span>MCA &apos;25</span>
            <span aria-hidden="true">·</span>
            <span>React · Node.js · PostgreSQL</span>
            <span aria-hidden="true">·</span>
            <a
              href="https://github.com/KAINNIKHIL"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
            >
              github.com/KAINNIKHIL
            </a>
          </div>
        </motion.div>

        {/* Right: Compact Selected Work Index */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
          className="self-end line-t pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="mb-3 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.16em] text-faint">
            <span>Selected Work</span>
            <span>{String(projects.length).padStart(2, "0")} Web Apps</span>
          </div>

          <ul className="line-y">
            {projects.map((project, index) => (
              <li key={project.id} className="line-b">
                <a
                  href={`#project-${project.id}`}
                  className="group flex items-baseline justify-between gap-3 py-4 transition-all hover:pl-1.5"
                >
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-accent theme-trans">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[15px] font-medium text-ink transition-colors group-hover:text-[var(--accent)]">
                        {project.title}
                      </span>
                    </div>
                    <p className="mt-1 pl-7 font-mono text-[10.5px] text-faint">
                      {project.tech.slice(0, 4).join(" · ")}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-faint transition-colors group-hover:text-[var(--accent)]"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}

            <li>
              <a
                href="#lab"
                className="group flex items-baseline justify-between gap-3 py-3.5 transition-all hover:pl-1.5"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint">
                    +
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-[var(--accent)]">
                    Lab &amp; Experiments
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="font-mono text-xs text-faint transition-colors group-hover:text-[var(--accent)]"
                >
                  ↓
                </span>
              </a>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
