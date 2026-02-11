"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-primary to-secondary">

      {/* BACKGROUND TECH ICONS */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* top area */}
        <div className="absolute top-8 left-10 text-white/20 text-4xl">⚙️</div>
        <div className="absolute top-16 right-24 text-white/25 text-5xl">💻</div>
        <div className="absolute top-32 left-1/3 text-white/20 text-3xl">🧠</div>
        <div className="absolute top-20 right-1/2 text-white/15 text-4xl">📡</div>

        {/* middle area */}
        <div className="absolute top-1/2 left-10 text-white/15 text-5xl">🔧</div>
        <div className="absolute top-1/2 right-16 text-white/20 text-4xl">📱</div>
        <div className="absolute top-[55%] left-1/2 text-white/10 text-6xl">💾</div>

        {/* bottom area */}
        <div className="absolute bottom-24 left-20 text-white/20 text-4xl">🔌</div>
        <div className="absolute bottom-32 right-32 text-white/25 text-5xl">🖥️</div>
        <div className="absolute bottom-16 left-1/3 text-white/15 text-3xl">📘</div>
        <div className="absolute bottom-10 right-1/2 text-white/20 text-4xl">📊</div>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="order-1 text-center lg:text-left text-white"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            EduTech Studio
          </h1>

          <p className="text-lg md:text-xl opacity-90 mb-6">
            Academic & Digital Solutions
          </p>

          <ul className="space-y-2 mb-6">
            <li className="text-lg">
              💻 Website & Mobile App <strong>starting from Rp50.000*</strong>
            </li>
            <li className="text-lg">
              📚 Academic Services <strong>starting from Rp5.000*</strong>
            </li>
            <li className="text-sm opacity-80">
              *Price adjusts according to difficulty level & deadline
            </li>
          </ul>

          <a
            href="/order"
            className="inline-block px-8 py-3 bg-white text-primary font-semibold rounded-lg shadow-lg hover:scale-105 transition-transform"
          >
            order now
          </a>
        </motion.div>

        {/* VISUAL */}
        <div className="order-2 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md flex flex-col items-center">

            {/* ICON MOBILE (TOP LEFT) */}
            <motion.div
              className="absolute -top-6 left-8 z-30"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
            >
              <div className="w-14 h-14 bg-white/90 text-primary rounded-xl flex items-center justify-center shadow-lg text-2xl">
                📱
              </div>
            </motion.div>

            {/* ICON LAPTOP (TOP RIGHT - HIGHER) */}
            <motion.div
              className="absolute -top-16 right-4 z-20"
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 6 }}
            >
              <div className="w-16 h-16 bg-white/90 text-secondary rounded-xl flex items-center justify-center shadow-lg text-2xl">
                💻
              </div>
            </motion.div>

            {/* VS CODE MAIN */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 6 }}
              className="relative z-40 mt-12"
            >
              <Image
                src="/hero/vscode.png"
                alt="Coding with VS Code"
                width={360}
                height={220}
                className="rounded-xl shadow-2xl"
              />
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
