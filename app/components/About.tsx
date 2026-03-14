// src/components/About.tsx
import React from "react";

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="bg-emerald-950 text-white py-24 md:py-32 relative overflow-hidden"
    >
      {/* huge background word */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[16vw] font-black text-white opacity-[0.03] tracking-tighter">
          ANALYTICS
        </h1>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
          <h2 className="text-7xl md:text-8xl font-black text-lime-400 tracking-tighter">
            about
          </h2>

          <a
            href="mailto:abhaytiwari8807qp@gmail.com"
            className="btn btn-outline btn-lg border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black rounded-full px-10 transition-all"
          >
            Contact → 
          </a>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* TEXT */}
          <div className="lg:col-span-7 text-xl md:text-2xl leading-relaxed text-neutral-300 max-w-3xl animate-[fadeUp_1s_ease]">
            I’m <span className="text-lime-400 font-bold">Abhay Tiwari</span>, a
            Computer Science undergraduate at SRM Institute of Science and
            Technology with a strong interest in
            <span className="text-white font-semibold">
              {" "}Data Analytics, Machine Learning and AI systems.
            </span>
            <br />
            <br />
            I enjoy transforming raw data into meaningful insights using modern
            machine learning tools and analytical techniques. Through internships
            and academic projects, I’ve worked on predictive models, scalable
            data pipelines, and intelligent systems that solve real-world
            problems.
            <br />
            <br />
            My goal is to build data-driven solutions that make complex
            information easier to understand and more useful for decision-making.
          </div>

          {/* TECH CIRCLE */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-80 h-80 md:w-96 md:h-96 group">

              {/* rotating outer text */}
              <div className="absolute inset-0 flex items-center justify-center text-lime-400 font-bold text-xs md:text-sm tracking-[0.35em] opacity-80 animate-spin-slow">
                PYTHON • ML • DATA • ANALYTICS • SQL • AI • PYTHON • ML • DATA •
                ANALYTICS •
              </div>

              {/* circle */}
              <div className="absolute inset-4 border-8 border-lime-400 rounded-full flex items-center justify-center overflow-hidden bg-emerald-900">

                <img
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&auto=format&fit=crop"
                  alt="Data science workspace"
                  className="w-4/5 h-4/5 object-contain transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* glow */}
              <div className="absolute inset-0 rounded-full bg-lime-400 opacity-10 blur-3xl" />

            </div>
          </div>
        </div>
      </div>

      {/* animations */}
      <style>
        {`
        @keyframes fadeUp {
          from {
            opacity:0;
            transform:translateY(30px);
          }
          to {
            opacity:1;
            transform:translateY(0px);
          }
        }

        .animate-spin-slow {
          animation: spin 30s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        `}
      </style>
    </section>
  );
};

export default About;