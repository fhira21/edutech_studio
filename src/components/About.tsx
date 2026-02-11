"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6 bg-white overflow-hidden">
      
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/50 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-extrabold mb-6"
        >
          About EduTech Studio
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-700 max-w-3xl mx-auto leading-relaxed mb-10"
        >
          EduTech Studio is a digital and academic solution studio that helps
          students and professionals complete projects efficiently — from
          websites and lightweight applications to academic assistance and
          programming guidance. We focus on clarity, structure, and practical
          results.
        </motion.p>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14"
        >
          <div className="bg-slate-50 rounded-2xl p-6 shadow-sm">
            <p className="text-xl font-bold text-primary mb-2">
              Practical Approach
            </p>
            <p className="text-sm text-gray-600">
              We focus on solutions that are clear, efficient, and easy to
              understand.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 shadow-sm">
            <p className="text-xl font-bold text-primary mb-2">
              Flexible & Supportive
            </p>
            <p className="text-sm text-gray-600">
              Every project is handled with open communication and flexible
              adjustments.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-6 shadow-sm">
            <p className="text-xl font-bold text-primary mb-2">
              Growing Experience
            </p>
            <p className="text-sm text-gray-600">
              From academic tasks to digital products, our experience keeps
              growing with each project.
            </p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <a
            href="/order"
            className="inline-block px-10 py-4 bg-primary text-white font-semibold rounded-xl shadow-lg hover:scale-105 transition-transform"
          >
            Start Your Project Now
          </a>
          <p className="text-xs text-gray-500 mt-3">
            Tell us your needs and we’ll help you find the right solution.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
