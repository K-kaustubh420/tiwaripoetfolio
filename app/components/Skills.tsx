// src/components/Skills.tsx
'use client'
// src/components/Skills.tsx
import React from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
} from "recharts";

const radarData = [
  { value: 80 },
  { value: 75 },
  { value: 85 },
  { value: 70 },
  { value: 78 },
];

const scatterData = [
  { x: 10, y: 80 },
  { x: 25, y: 60 },
  { x: 40, y: 70 },
  { x: 60, y: 50 },
  { x: 70, y: 75 },
  { x: 85, y: 65 },
  { x: 50, y: 90 },
];

const skills = [
  "Python",
  "Machine Learning",
  "Data Analysis",
  "TensorFlow",
  "Scikit-Learn",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "SQL",
  "Power BI",
  "Tableau",
  "Git",
  "C++",
  "REST APIs",
  "Jupyter",
];

const colors = [
  "badge-primary",
  "badge-secondary",
  "badge-accent",
  "badge-success",
  "badge-info",
  "badge-warning",
];

const Skills: React.FC = () => {
  return (
    <section className="bg-emerald-950 text-white py-28 relative overflow-hidden">

      {/* HUGE BG WORD */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[18vw] font-black opacity-[0.03]">SKILLS</h1>
      </div>

      <div className="container mx-auto px-6 relative">

        <h2 className="text-7xl md:text-8xl font-black text-lime-400 tracking-tighter mb-20">
          skills
        </h2>

        {/* chart decoration */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">

          {/* RADAR */}
          <div className="absolute w-150 h-150t-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#a3e63555" />
                <Radar
                  dataKey="value"
                  stroke="#a3e635"
                  fill="#a3e635"
                  fillOpacity={0.2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* SCATTER */}
          <div className="absolute inset-0">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <XAxis type="number" dataKey="x" hide />
                <YAxis type="number" dataKey="y" hide />
                <Scatter data={scatterData} fill="#a3e635" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* SKILL BADGES */}
        <div className="relative z-10 flex flex-wrap gap-4 max-w-4xl animate-[fadeUp_1s_ease]">
          {skills.map((skill, i) => (
            <div
              key={i}
              className={`badge badge-soft ${colors[i % colors.length]} px-5 py-3 text-sm md:text-base hover:scale-110 transition-transform`}
            >
              {skill}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;