import { useState, useEffect } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { FiSun, FiMoon } from "react-icons/fi";

const navLinks = ["home", "about", "skills", "projects", "lab", "contact"];

const Navbar = ({ theme, onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    let rafId = null;

    const updateNav = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const atBottom =
        docHeight > 0 &&
        Math.ceil(scrollY + window.innerHeight) >=
          document.documentElement.scrollHeight - 4;

      if (atBottom) {
        setActive(navLinks[navLinks.length - 1]);
        return;
      }

      let current = "home";
      for (const id of navLinks) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      setActive(current);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateNav);
      }
    };

    updateNav();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 line-b surface-bg theme-trans">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 lg:px-8"
      >
        {/* Left: Sharp NK monogram + name */}
        <a
          href="#home"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <span
            className="flex h-9 w-9 items-center justify-center font-mono text-xs font-semibold tracking-wider theme-trans"
            style={{ backgroundColor: "var(--ink)", color: "var(--bg)" }}
          >
            NK
          </span>
          <span className="leading-none">
            <span className="block font-serif text-[21px] text-ink">
              Nikhil Kaintura
            </span>
            <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-[0.15em] text-faint">
              Full-Stack Dev
            </span>
          </span>
        </a>

        {/* Center: Desktop scroll-spy links */}
        <ul className="hidden items-center gap-6 md:flex lg:gap-7">
          {navLinks.map((link) => {
            const isActive = active === link;
            return (
              <li key={link}>
                <a
                  href={`#${link}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block py-1 font-mono text-[11px] uppercase tracking-[0.14em] theme-trans focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                    isActive
                      ? "text-accent"
                      : "text-muted hover:text-[var(--ink)]"
                  }`}
                >
                  {link}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-200 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Theme toggle + Resume + Mobile menu trigger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="btn-outline inline-flex h-9 items-center gap-1.5 px-2.5 font-mono text-[10.5px] uppercase tracking-[0.1em] cursor-pointer focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {theme === "dark" ? (
              <>
                <FiSun aria-hidden="true" className="text-[13px]" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <FiMoon aria-hidden="true" className="text-[13px]" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline hidden h-9 items-center gap-1.5 px-3.5 font-mono text-[11px] uppercase tracking-[0.12em] focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:inline-flex"
          >
            Resume <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="btn-outline inline-flex h-9 w-9 items-center justify-center text-lg cursor-pointer md:hidden focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {menuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </nav>

      {/* Slide-down mobile drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`overflow-hidden surface-bg theme-trans md:hidden ${
          menuOpen
            ? "max-h-[440px] border-t border-[var(--line)] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
        style={{
          transition: "max-height 0.24s ease, opacity 0.2s ease",
        }}
      >
        <ul className="mx-auto max-w-6xl px-6 py-2 font-mono text-[11px] uppercase tracking-[0.14em]">
          {navLinks.map((link, idx) => {
            const isActive = active === link;
            const isLast = idx === navLinks.length - 1;
            return (
              <li key={link} className={isLast ? "" : "line-b"}>
                <a
                  href={`#${link}`}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={closeMenu}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex items-center justify-between py-3.5 theme-trans ${
                    isActive ? "text-accent" : "text-muted hover:text-[var(--ink)]"
                  }`}
                >
                  <span>{link}</span>
                  {isActive && <span aria-hidden="true">→</span>}
                </a>
              </li>
            );
          })}

          <li className="line-t py-3.5">
            <a
              href="/resume.pdf"
              download="Nikhil_Kaintura_Resume.pdf"
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
              className="btn-primary flex w-full items-center justify-center gap-2 py-3 text-[11px] uppercase tracking-[0.12em]"
            >
              Download Resume <span aria-hidden="true">→</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
