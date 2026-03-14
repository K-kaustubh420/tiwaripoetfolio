// src/components/Hero.tsx
import React from "react";
import ProfileCard from "./Profile";
import { Github, Linkedin, Mail } from "lucide-react";
import { Mouse, ChevronDown } from "lucide-react";
const Hero: React.FC = () => {
  return (
    <div className="hero min-h-screen bg-lime-300 text-black relative overflow-hidden">

      {/* subtle grid */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00000022_1px,transparent_1px)] bg-size-[40px_40px]" />

      {/* HUGE background text (anti-design element) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[18vw] font-black tracking-tighter text-black opacity-[0.03] whitespace-nowrap">
          DATA ANALYTICS
        </h1>
      </div>

      {/* floating gradient blob */}
      <div className="absolute -top-32 -left-32 w-125 h-125 bg-pink-400 rounded-full blur-[140px] opacity-30 animate-pulse" />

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
          <div className="flex gap-8 mt-12">

  <a
    href="https://github.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="p-3 rounded-full border border-black/30 hover:bg-black hover:text-lime-300 transition-all hover:scale-110"
  >
    <Github size={26} />
  </a>

  <a
    href="https://linkedin.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="p-3 rounded-full border border-black/30 hover:bg-black hover:text-lime-300 transition-all hover:scale-110"
  >
    <Linkedin size={26} />
  </a>

  <a
    href="mailto:abhaytiwari8807qp@gmail.com"
    className="p-3 rounded-full border border-black/30 hover:bg-black hover:text-lime-300 transition-all hover:scale-110"
  >
    <Mail size={26} />
  </a>

</div>
        </div>

        {/* RIGHT */}
        <div className="relative group">

  <ProfileCard />


          {/* floating card */}
          <div className="absolute -bottom-28 right-16 md:right-12 bg-white p-7 rounded-3xl max-w-xs shadow-xl text-lg font-medium leading-tight
          transition-transform duration-500 group-hover:-translate-y-2">

            Turning raw data into
            <span className="font-black"> meaningful insights</span>
            through machine learning, analytics and intelligent systems.

          </div>

        </div>

      </div>

      {/* scroll indicator */}
       <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-xs tracking-widest">

  <Mouse className="opacity-80" size={26} />

  <ChevronDown
    size={20}
    className="mt-2 animate-bounce"
  />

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