import { motion } from "framer-motion";

const skillGroups = [
  {
    num: "01",
    title: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    num: "02",
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "FastAPI",
      "WebSockets",
    ],
  },
  {
    num: "03",
    title: "Databases & Tools",
    skills: ["MongoDB", "PostgreSQL", "MySQL", "Git", "GitHub"],
  },
];

const totalSkills = skillGroups.reduce(
  (sum, group) => sum + group.skills.length,
  0
);

const Skills = () => {
  return (
    <section id="skills" className="line-b surface-bg theme-trans">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              Technical Spec
            </p>
            <h2 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
              Toolkit &amp; Stack
            </h2>
          </div>

          <p className="max-w-sm text-[13.5px] leading-6 text-muted">
            Core technologies used across full-stack web applications and API
            services.
          </p>
        </motion.div>

        {/* 3-row Technical Spec Ledger */}
        <div className="line-y">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              viewport={{ once: true, amount: 0.2 }}
              className={`grid grid-cols-1 items-baseline gap-4 py-6 md:grid-cols-12 ${
                idx < skillGroups.length - 1 ? "line-b" : ""
              }`}
            >
              <div className="flex items-baseline gap-3 md:col-span-4">
                <span className="font-mono text-xs text-accent theme-trans">
                  {group.num}
                </span>
                <h3 className="font-serif text-2xl text-ink">{group.title}</h3>
              </div>

              <ul className="flex flex-wrap gap-2 md:col-span-8">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="line-all surface-alt px-3 py-1.5 font-mono text-[11.5px] text-ink theme-trans"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-faint">
          <span>
            {String(skillGroups.length).padStart(2, "0")} Categories ·{" "}
            {totalSkills} Tools
          </span>
          <span>Always learning, building, and improving</span>
        </div>
      </div>
    </section>
  );
};

export default Skills;
