// src/components/ProfileCard.tsx
import React from "react";
import { MapPin, Mail, Github, Linkedin, GraduationCap } from "lucide-react";

const ProfileCard: React.FC = () => {
  return (
    <div className="relative group">

      <div
        className="
        bg-[#e7d3b5]
        text-black
        rounded-3xl
        shadow-2xl
        p-10
        max-w-md
        mx-auto
        rotate-[-2deg]
        transition-all
        duration-500
        group-hover:rotate-0
        group-hover:scale-105
      "
      >

        {/* accent bar */}
        <div className="h-2 w-16 bg-lime-500 rounded-full mb-6"></div>

        {/* profile image */}
        <div className="flex justify-center mb-6">
          <img
            src="/about.jpeg"
            alt="Abhay Tiwari"
            className="w-36 h-36 rounded-full object-cover border-4 border-white shadow-xl"
          />
        </div>

        {/* name */}
        <h3 className="text-3xl font-black text-center tracking-tight">
          Abhay Tiwari
        </h3>

        {/* role */}
        <p className="text-center text-sm font-medium mt-1 opacity-80">
          Data Analytics • Machine Learning
        </p>

        {/* university */}
        <div className="flex items-center justify-center gap-2 mt-2 text-sm opacity-80">
          <GraduationCap size={16} />
          <span>SRM IST — CSE (CGPA 7.84)</span>
        </div>

        {/* divider */}
        <div className="h-px bg-black/20 my-6"></div>

        {/* info */}
        <div className="space-y-3 text-sm">

          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>Chennai, Tamil Nadu</span>
          </div>

          <div className="flex items-center gap-2">
            <Mail size={16} />
            <span className="truncate">
              abhaytiwari8807qp@gmail.com
            </span>
          </div>

        </div>

        {/* skill chips */}
        <div className="flex flex-wrap gap-2 justify-center mt-6 text-xs">
          <span className="px-3 py-1 bg-black/10 rounded-full">Python</span>
          <span className="px-3 py-1 bg-black/10 rounded-full">ML</span>
          <span className="px-3 py-1 bg-black/10 rounded-full">SQL</span>
          <span className="px-3 py-1 bg-black/10 rounded-full">Data Analysis</span>
        </div>

        {/* socials */}
        <div className="flex justify-center gap-6 mt-6">

          <a
            href="https://github.com/"
            className="p-2 rounded-full bg-black text-[#e7d3b5] hover:scale-110 transition-transform"
          >
            <Github size={18} />
          </a>

          <a
            href="https://linkedin.com/"
            className="p-2 rounded-full bg-black text-[#e7d3b5] hover:scale-110 transition-transform"
          >
            <Linkedin size={18} />
          </a>

        </div>

        {/* availability badge */}
        <div className="mt-6 text-xs font-semibold bg-black text-[#e7d3b5] px-4 py-1 rounded-full w-fit mx-auto">
          Open to Internships
        </div>

      </div>

      {/* glow behind card */}
      <div className="absolute inset-0 bg-lime-400 blur-3xl opacity-20 -z-10 scale-110"></div>

    </div>
  );
};

export default ProfileCard;