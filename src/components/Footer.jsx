import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#050816] text-white py-20 px-6 md:px-12 border-t border-slate-800">

      <div className="max-w-7xl mx-auto">

        {/* Top */}

        <div className="grid md:grid-cols-3 gap-10 mb-20">

          <div>
<h3 className="text-3xl font-extrabold text-cyan-400 mb-4">              Akhil Dangeti
            </h3>

            <p className="text-gray-400 leading-8">
              AI & Machine Learning Engineer
              <br />
              Full Stack Developer
              <br />
              Cloud Computing Enthusiast
            </p>
          </div>

          <div>

            <h4 className="text-lg font-semibold mb-4">
              Quick Links
            </h4>

            <div className="flex flex-col gap-3">

              <a href="#hero" className="hover:text-cyan-400 transition">
                Home
              </a>

              <a href="#about" className="hover:text-cyan-400 transition">
                About
              </a>

              <a href="#skills" className="hover:text-cyan-400 transition">
                Skills
              </a>

              <a href="#projects" className="hover:text-cyan-400 transition">
                Projects
              </a>

              <a href="#contact" className="hover:text-cyan-400 transition">
                Contact
              </a>

            </div>

          </div>

          <div>

            <h4 className="text-lg font-semibold mb-4">
              Connect
            </h4>

            <div className="flex flex-col gap-3">

              <a
                href="mailto:5124277akhil@gmail.com"
                className="hover:text-cyan-400 transition"
              >
                5124277akhil@gmail.com
              </a>

              <a
                href="https://www.linkedin.com/in/akhildangeti01"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-400 transition"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/5124277akhil-hash"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-400 transition"
              >
                GitHub
              </a>

            </div>

          </div>

        </div>

        {/* Center */}

        <div className="text-center mb-16">

          <h1 className="text-[14vw] md:text-[9vw] font-black tracking-tight text-white">
            AKHIL
          </h1>

          <>
  <p className="text-cyan-400 tracking-[0.35em] uppercase mt-2">
    Building Intelligent Solutions
  </p>

  <p className="text-gray-400 mt-4 text-lg">
    AI • Machine Learning • Full Stack • Cloud
  </p>
</>

        </div>

        {/* Bottom */}

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Akhil Dangeti. All Rights Reserved.
          </p>

          <p className="text-gray-500 text-sm">
            Built with React • Vite • Tailwind CSS
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;