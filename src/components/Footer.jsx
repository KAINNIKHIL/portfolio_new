import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="surface-bg theme-trans">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <p className="font-serif text-2xl leading-none tracking-tight text-ink">
              Nikhil{" "}
              <span className="italic text-accent theme-trans">Kaintura</span>
            </p>
            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
              Full-Stack Developer
            </p>
          </div>

          <p className="font-mono text-[11px] text-faint">
            © {new Date().getFullYear()} Nikhil Singh Kaintura. All rights
            reserved.
          </p>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/KAINNIKHIL"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="btn-outline flex h-10 w-10 items-center justify-center text-[15px] focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/nikhil-singh-kaintura"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="btn-outline flex h-10 w-10 items-center justify-center text-[15px] focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <FaLinkedin />
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="btn-primary flex h-10 w-10 items-center justify-center font-mono text-sm focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              ↑
            </a>
          </div>
        </div>

        <div className="mt-7 line-t pt-5 text-center">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-faint">
            Built with React &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
