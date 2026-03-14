// src/components/Contact.tsx
import React from "react";

const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="bg-lime-300 text-black py-24 md:py-32 relative overflow-hidden"
    >
      {/* huge background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[18vw] font-black tracking-tighter opacity-[0.05]">
          CONTACT
        </h1>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-7xl md:text-9xl font-black tracking-tighter mb-16 md:mb-24">
          GET IN TOUCH
        </h2>

        <div className="max-w-md mx-auto group">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&auto=format&fit=crop"
            alt="Developer workspace"
            className="w-64 md:w-80 mx-auto mb-12 rounded-3xl shadow-2xl -rotate-3
            transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105"
          />

          <a
            href="mailto:abhaytiwari8807qp@gmail.com"
            className="btn btn-neutral text-xl md:text-2xl px-12 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-105"
          >
            Send a message →
          </a>
        </div>

        {/* quick navigation */}
        <div className="mt-20 text-sm opacity-70 flex justify-center gap-8 flex-wrap">
          <a href="#about" className="hover:underline">About</a>
          <a href="#works" className="hover:underline">Projects</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </div>

        {/* footer name */}
        <div className="mt-10 text-4xl md:text-5xl font-black tracking-widest opacity-50">
          ABHAY TIWARI
        </div>
      </div>
    </section>
  );
};

export default Contact;