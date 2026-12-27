import { motion } from "framer-motion";

const specRows = [
  { label: "Location", value: "Noida, Uttar Pradesh" },
  {
    label: "Education",
    value: "MCA '25 · BCA '23",
  },
  {
    label: "Primary Stack",
    value: "React · Node.js · Express · PostgreSQL · MongoDB",
  },
  {
    label: "Availability",
    value: "Open to Full-Stack / SDE roles",
    accent: true,
  },
];

const focusAreas = [
  {
    num: "01",
    title: "Full Stack Development",
    description:
      "Building responsive interfaces and connecting them cleanly with backend APIs.",
  },
  {
    num: "02",
    title: "Backend & Databases",
    description:
      "Working with Node.js, Express, REST APIs, MongoDB, MySQL, and PostgreSQL.",
  },
  {
    num: "03",
    title: "Continuous Learning",
    description:
      "Strengthening problem-solving and engineering fundamentals through real projects and side experiments.",
  },
];

const About = () => {
  return (
    <section id="about" className="line-b surface-bg theme-trans">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-8 lg:py-24">
        {/* Left: Intro & Resume */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
            About
          </p>

          <h2 className="font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">
            Developer by curiosity.{" "}
            <span className="italic text-accent theme-trans">
              Builder by practice.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-[14.5px] leading-[1.72] text-muted">
            I&apos;m Nikhil Kaintura, a Full Stack Developer based in Noida with
            an MCA background and a focus on building useful web applications. I
            enjoy turning ideas into responsive interfaces and connecting them
            to reliable backend services.
          </p>

          <p className="mt-4 max-w-xl text-[14.5px] leading-[1.72] text-muted">
            Through personal projects and my full-stack internship at Global
            Next Consulting India Pvt Ltd, I&apos;ve worked with React, Next.js,
            Node.js, Express, REST APIs, real-time features, and relational and
            NoSQL databases.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="/resume.pdf"
              download="Nikhil_Kaintura_Resume.pdf"
              className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Download Resume <span aria-hidden="true">↗</span>
            </a>

            <a
              href="#projects"
              className="font-mono text-xs uppercase tracking-[0.12em] text-muted underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
            >
              Selected Work →
            </a>
          </div>
        </motion.div>

        {/* Right: Spec Sheet & Core Focus */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-9"
        >
          <dl className="line-y">
            {specRows.map((row, idx) => (
              <div
                key={row.label}
                className={`flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline ${
                  idx < specRows.length - 1 ? "line-b" : ""
                }`}
              >
                <dt className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.14em] text-faint">
                  {row.label}
                </dt>
                <dd
                  className={`text-[13.5px] font-medium sm:text-right ${
                    row.accent ? "text-accent theme-trans" : "text-ink"
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <div>
            <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-faint">
              Core Focus
            </p>
            <div className="line-y">
              {focusAreas.map((item, idx) => (
                <div
                  key={item.num}
                  className={`flex gap-4 py-4 ${
                    idx < focusAreas.length - 1 ? "line-b" : ""
                  }`}
                >
                  <span className="pt-0.5 font-mono text-xs text-accent theme-trans">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-[14px] font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-6 text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
