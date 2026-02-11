"use client";

import { projects } from "@/data/projects";
import { motion } from "framer-motion";

export default function ProjectSection() {
  // duplicate list biar seamless loop
  const loopProjects = [...projects, ...projects];

  return (
    <section id="projects" className="relative py-24 px-6 bg-slate-50 overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/50 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />
      </div>

      {/* Heading */}
      <div className="max-w-5xl mx-auto text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          Project Experience
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Has assisted with various website and application needs, as well as supporting student assignments. Projects continue to grow and develop.
        </p>
      </div>

      {/* STATS */}
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-14">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-2xl font-bold text-primary">20+</p>
          <p className="text-sm text-gray-600">Project Digital</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-2xl font-bold text-primary">50+</p>
          <p className="text-sm text-gray-600">Student Tasks</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-2xl font-bold text-primary">10+</p>
          <p className="text-sm text-gray-600">Website & App</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-2xl font-bold text-primary">Ongoing</p>
          <p className="text-sm text-gray-600">Growing Experience</p>
        </div>
      </div>

      {/* INFINITE SCROLL STRIP */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-6"
          animate={{ x: ["0%", "-200%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 60,
            ease: "linear",
          }}
        >
          {[...projects, ...projects].map((project, index) => (
            <div
              key={index}
              className="min-w-[320px] bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition"
            >
              <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
                {project.type}
              </span>

              <h3 className="text-lg font-semibold mb-2">
                {project.title}
              </h3>

              <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs bg-slate-100 px-2 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Trust Line */}
      <p className="text-center text-sm text-gray-500 mt-12">
        Projects continue to increase along with the needs of clients and students.
      </p>
    </section>
  );
}
