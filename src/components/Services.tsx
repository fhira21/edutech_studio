"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const card = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};


export default function Services() {
  return (
    <section id="services" className="relative py-28 px-6 max-w-7xl mx-auto overflow-hidden">

      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/50 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />
      </div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative text-center mb-20"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          Our Services
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Flexible, professional academic and technology solutions, ready to assist with your various needs.
        </p>
      </motion.div>

      {/* Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative grid grid-cols-1 md:grid-cols-2 gap-12"
      >

        {/* DIGITAL */}
        <motion.div
          variants={card}
          whileHover={{ y: -8 }}
          className="group relative bg-white rounded-3xl p-10 shadow-md hover:shadow-2xl transition"
        >
          {/* Glow */}
          <div className="absolute inset-0 rounded-3xl bg-primary/10 opacity-0 group-hover:opacity-100 blur-2xl transition" />

          <div className="relative">
            <div className="w-16 h-16 mb-6 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-3xl">
              💻
            </div>

            <h3 className="text-2xl font-semibold mb-1">
              Digital & Tech Services
            </h3>

            <span className="inline-block text-sm text-primary font-medium mb-6">
              starting from Rp50.000
            </span>

            <ul className="space-y-3 text-gray-700">
              <li>✓ Website Development</li>
              <li>✓ Custom Website</li>
              <li>✓ Mobile App (Light Apps)</li>
              <li>✓ Bug Fixing & Coding Error</li>
            </ul>
          </div>
        </motion.div>

        {/* ACADEMIC */}
        <motion.div
          variants={card}
          whileHover={{ y: -8 }}
          className="group relative bg-white rounded-3xl p-10 shadow-md hover:shadow-2xl transition"
        >
          {/* Glow */}
          <div className="absolute inset-0 rounded-3xl bg-secondary/20 opacity-0 group-hover:opacity-100 blur-2xl transition" />

          <div className="relative">
            <div className="w-16 h-16 mb-6 rounded-2xl bg-secondary/20 text-secondary flex items-center justify-center text-3xl">
              📚
            </div>

            <h3 className="text-2xl font-semibold mb-1">
              Academic & Task Services
            </h3>

            <span className="inline-block text-sm text-secondary font-medium mb-6">
              starting from Rp5.000
            </span>

            <ul className="space-y-3 text-gray-700">
              <li>✓ PowerPoint</li>
              <li>✓ Paper & Report</li>
              <li>✓ Academic Writing Assistance</li>
              <li>✓ Skripsi Assistance</li>
              <li>✓ Coding Assignment</li>
            </ul>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
