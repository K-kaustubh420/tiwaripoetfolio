// src/components/Works.tsx
import React from "react";

const works = [
  {
    year: 2025,
    title: "Python Development Intern — NIC",
    description:
      "Developed an AI-based passenger search module for the IVFRT system. Improved search speed through optimized Python algorithms and assisted in AI integration, debugging, and automation.",
    highlight: true,
  },
  {
    year: 2025,
    title: "Machine Learning Intern — Gulf Medical University",
    description:
      "Built an end-to-end stroke prediction model using Python and machine learning. Improved performance through hyperparameter tuning and evaluated models using accuracy, precision, and recall.",
    highlight: false,
  },
  {
    year: 2025,
    title: "Brain Stroke Prediction System",
    description:
      "Developed a machine learning model to predict stroke risk using health parameters. Applied feature engineering, data preprocessing and evaluated multiple ML models for optimal accuracy.",
    highlight: false,
  },
  {
    year: 2025,
    title: "Hospital Management System",
    description:
      "Built a Java + SQL based system to manage patient, doctor, and staff records. Designed relational database schema and implemented efficient record management modules.",
    highlight: false,
  },
];

const Works: React.FC = () => {
  return (
    <section
      id="works"
      className="bg-emerald-950 text-white py-24 md:py-32 relative overflow-hidden"
    >
      {/* Huge anti-design background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[18vw] font-black text-white opacity-[0.03] tracking-tighter">
          PROJECTS
        </h1>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
          <h2 className="text-7xl md:text-8xl font-black text-lime-400 tracking-tighter">
            work
          </h2>

          <a
            href="mailto:abhaytiwari8807qp@gmail.com"
            className="btn btn-outline btn-lg rounded-full px-10 border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black"
          >
            Contact →
          </a>
        </div>

        <p className="text-neutral-400 text-lg md:text-xl max-w-xl mb-16">
          A collection of internships, machine learning systems, and software
          projects focused on building data-driven applications and intelligent
          solutions.
        </p>

        {/* Timeline */}
        <div className="space-y-16 md:space-y-20">
          {works.map((work, i) => (
<div
  key={i}
  className={`p-8 md:p-10 rounded-3xl border border-neutral-800 transition-all duration-500 hover:scale-[1.02] ${
    work.highlight ? "bg-lime-300 text-black border-none" : ""
  }`}
>
  <div className="grid md:grid-cols-[140px_1fr_auto] gap-8 items-start">

    {/* YEAR */}
    <div className="text-5xl md:text-6xl font-black text-lime-400 leading-none">
      {work.year}
    </div>

    {/* TEXT */}
    <div>
      <h3 className="text-3xl md:text-4xl font-semibold mb-4">
        {work.title}
      </h3>

      <p
        className={`text-lg md:text-xl ${
          work.highlight ? "text-neutral-900" : "text-neutral-300"
        }`}
      >
        {work.description}
      </p>
    </div>

    {/* BUTTON */}
    <button
      className={`btn rounded-full px-8 md:px-10 ${
        work.highlight ? "btn-neutral" : "btn-outline border-white"
      }`}
    >
      Details
    </button>

  </div>
</div>
          ))}
        </div>

        {/* Project previews */}
        <div className="mt-28">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-7xl md:text-8xl font-black text-lime-400 tracking-tighter">
              previews
            </h2>

            <a
              href="mailto:abhaytiwari8807qp@gmail.com"
              className="btn btn-outline btn-lg rounded-full px-10"
            >
              More →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
              "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
              "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
            ].map((src, i) => (
              <div
                key={i}
                className="aspect-video rounded-3xl overflow-hidden shadow-2xl group"
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Works;