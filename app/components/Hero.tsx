// src/components/Hero.tsx
import React from "react";

const Hero: React.FC = () => {
  return (
    <div className="hero min-h-screen bg-lime-300 text-black relative overflow-hidden">

      {/* subtle grid */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00000022_1px,transparent_1px)] [background-size:40px_40px]" />

      {/* HUGE background text (anti-design element) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[18vw] font-black tracking-tighter text-black opacity-[0.03] whitespace-nowrap">
          DATA ANALYTICS
        </h1>
      </div>

      {/* floating gradient blob */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-pink-400 rounded-full blur-[140px] opacity-30 animate-pulse" />

      <div className="hero-content container mx-auto px-6 pt-24 pb-32 grid lg:grid-cols-2 gap-16 relative z-10">

        {/* LEFT */}
        <div className="animate-[fadeIn_1s_ease]">

          <p className="uppercase tracking-widest text-sm font-bold mb-6">
            SRM CSE • DATA ANALYTICS
          </p>

          <h1 className="text-7xl md:text-8xl font-black leading-none tracking-tighter">
            ABHAY
            <br />
            TIWARI
          </h1>

          <p className="mt-8 text-xl md:text-2xl font-medium max-w-lg">
            Building intelligent systems with
            <span className="font-black"> Machine Learning</span>,
            <span className="font-black"> Data Analytics</span>,
            and real-world datasets.
          </p>

          {/* socials */}
          <div className="flex gap-8 mt-12 text-3xl">
            <a
              href="https://github.com/"
              className="hover:scale-125 transition-transform"
              target="_blank"
              rel="noopener noreferrer"
            >
              💻
            </a>

            <a
              href="https://linkedin.com/"
              className="hover:scale-125 transition-transform"
              target="_blank"
              rel="noopener noreferrer"
            >
              🔗
            </a>

            <a
              href="mailto:abhaytiwari8807qp@gmail.com"
              className="hover:scale-125 transition-transform"
            >
              ✉️
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative group">

          <img
            src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&auto=format&fit=crop"
            alt="Data analytics workspace"
            className="w-full rounded-3xl shadow-2xl border-8 border-white object-cover aspect-[4/5]
            transition-transform duration-700 group-hover:scale-105"
          />

          {/* floating card */}
          <div className="absolute -bottom-10 right-6 md:right-12 bg-white p-7 rounded-3xl max-w-xs shadow-xl text-lg font-medium leading-tight
          transition-transform duration-500 group-hover:-translate-y-2">

            Turning raw data into
            <span className="font-black"> meaningful insights</span>
            through machine learning, analytics and intelligent systems.

          </div>

        </div>

      </div>

      {/* scroll indicator */}
      <div className="absolute bottom-10 left-1/2 flex flex-col items-center text-sm tracking-widest">
        <span>SCROLL</span>
        <div className="w-0.5 h-12 bg-black mt-2 animate-pulse" />
      </div>

      {/* keyframes */}
      <style>
        {`
        @keyframes fadeIn {
          from {
            opacity:0;
            transform:translateY(30px);
          }
          to {
            opacity:1;
            transform:translateY(0px);
          }
        }
        `}
      </style>

    </div>
  );
};

export default Hero;