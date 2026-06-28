import React, { useRef, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import heroVideo from "../assets/about/hero-video/akhil-intro.MP4";

const Hero = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out",
    });
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden bg-black"
    >

      {/* Background Video */}

      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-contain bg-black"
      >
        <source src={heroVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/85 z-10"></div>

      {/* Hero Content */}

<div className="absolute inset-0 z-20 flex items-center pt-16">
<div className="max-w-2xl ml-8 md:ml-24">
          <h2
            data-aos="fade-up"
            className="text-white text-xl md:text-2xl font-medium"
          >
            Hello, I'm
          </h2>

          <h1
            data-aos="fade-up"
            data-aos-delay="100"
className="text-5xl md:text-7xl font-black leading-tight mt-2"          >
            <span className="text-white">
              Akhil
            </span>

            <br />

            <span className="text-cyan-400">
              Dangeti
            </span>

          </h1>

          <h3
            data-aos="fade-up"
            data-aos-delay="250"
            className="text-xl md:text-3xl text-white font-semibold mt-6"
          >
            AI & Machine Learning Engineer
          </h3>

          <p
            data-aos="fade-up"
            data-aos-delay="400"
            className="mt-8 text-gray-200 text-base md:text-lg leading-8"
          >
            Passionate about Artificial Intelligence,
            Machine Learning, Cloud Computing and
            Full Stack Development.

            <br />
            <br />

            I enjoy building intelligent, scalable
            applications that solve real-world
            problems through innovative technology.
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="600"
            className="flex flex-wrap gap-5 mt-10"
          >

            <a href="#projects">

              <button className="px-7 py-3 rounded-full bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition duration-300">

                View Projects

              </button>

            </a>

            <a href="/resume.pdf" download>

              <button className="px-7 py-3 rounded-full border border-white text-white hover:bg-white hover:text-black transition duration-300">

                Download Resume

              </button>

            </a>

          </div>

        </div>

      </div>

            {/* Scroll Indicator */}

      <div
        data-aos="fade-up"
        data-aos-delay="900"
        className="hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2 z-30"
      >
        <div className="animate-bounce">

          <svg
            className="w-7 h-7 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M12 5v14" />
            <path d="M19 12l-7 7-7-7" />
          </svg>

        </div>
      </div>

    </section>
  );
};

export default Hero;