import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/70 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        {/* Logo */}

        <a
          href="#hero"
          className="text-2xl font-bold text-white tracking-wide"
        >
          AKHIL
          <span className="text-cyan-400">.</span>
        </a>

        {/* Navigation */}

        <ul className="hidden md:flex items-center gap-10 text-white font-medium">

          <li>
            <a
              href="#about"
              className="hover:text-cyan-400 transition"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="hover:text-cyan-400 transition"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="hover:text-cyan-400 transition"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#certifications"
              className="hover:text-cyan-400 transition"
            >
              Certifications
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-cyan-400 transition"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Resume Button */}

        <a
          href="/resume.pdf"
          download
          className="hidden md:block px-6 py-2 rounded-full bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
        >
          Resume
        </a>

      </div>
    </nav>
  );
};

export default Navbar;