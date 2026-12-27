import { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { ToastContainer } from "react-toastify";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Lab from "./components/Lab";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const getInitialTheme = () => {
  try {
    const saved = window.localStorage.getItem("portfolio-theme");
    return saved === "light" || saved === "dark" ? saved : "dark";
  } catch {
    return "dark";
  }
};

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Ignore storage errors (e.g., private browsing restrictions)
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "light" ? "#F5F2EB" : "#0F0F11");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen surface-bg text-ink theme-trans">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Lab />
          <Contact />
        </main>

        <Footer />

        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme={theme}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
