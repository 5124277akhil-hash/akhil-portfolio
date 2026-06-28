import React from "react";
import stackImage from "../assets/about/image.png";
import reactImage from "../assets/about/react.png";
import nodeImage from "../assets/about/node.png";
import mongoImage from "../assets/about/mongodb.png";

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#0B1120] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">

        {/* Left Side */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">

          <div data-aos="drop-bounce" className="relative flex justify-center w-full">

            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-gray-800 transform -translate-x-1/2"></div>

            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-400 rounded border border-gray-500 transform -translate-x-1/2 z-10"></div>

            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-2xl relative z-20 transform -rotate-3 hover:rotate-0 transition duration-500">

              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black rounded-full"></div>
              </div>

              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl">
                <img
                  src={stackImage}
                  alt="Akhil"
                  className="w-full h-full object-cover"
                />
              </div>

            </div>

          </div>

        </div>

        {/* Right Side */}

        <div
          data-aos="fade-left"
          data-aos-delay="200"
          className="flex-1 text-white mt-8 md:mt-0"
        >

          <h2 className="text-5xl font-black text-cyan-400 mb-6">
            About Me
          </h2>

          <p className="text-lg leading-9 text-gray-300">

            Hi, I'm
            <span className="text-white font-bold"> Akhil Dangeti</span>,
            a Computer Science Engineering student passionate about
            Artificial Intelligence, Machine Learning, Cloud Computing,
            and Full Stack Development.

            <br /><br />

            I enjoy building intelligent applications that solve
            real-world problems using modern technologies. My interests
            include Deep Learning, Computer Vision, Cloud Platforms,
            Docker, and scalable web applications.

            <br /><br />

            I continuously improve my skills through hands-on projects,
            certifications, hackathons, and industry training while
            preparing for Software Engineering and AI/ML roles.

          </p>

          {/* Technologies */}

          <div className="flex items-center gap-10 mt-12">

            <img
              data-aos="zoom-in"
              data-aos-delay="300"
              src={reactImage}
              alt="React"
              className="w-20 h-20 hover:scale-110 transition"
            />

            <img
              data-aos="zoom-in"
              data-aos-delay="500"
              src={nodeImage}
              alt="Node"
              className="w-20 h-20 hover:scale-110 transition"
            />

            <img
              data-aos="zoom-in"
              data-aos-delay="700"
              src={mongoImage}
              alt="MongoDB"
              className="w-20 h-20 hover:scale-110 transition"
            />

          </div>

        </div>

      </div>

      {/* Divider */}

      <div className="absolute bottom-0 left-0 w-full">

        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-14 fill-white"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>

      </div>

    </section>
  );
};

export default About;