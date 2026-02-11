"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    start: "★★★★",
    name: "Mahasiswa Informatika",
    role: "University Student",
    review:
      "Awalnya bingung sama tugasnya, tapi setelah dibantu jadi lebih paham. Penjelasannya enak dan nggak ribet.",
  },
  {
    start: "★★★★★",
    name: "Client Freelance",
    role: "Web Project Client",
    review:
      "Responnya cepat dan hasilnya sesuai request. Revisi juga dilayanin dengan baik.",
  },
  {
    start: "★★★",
    name: "Mahasiswa",
    role: "Final Project Assistance",
    review:
      "Sangat membantu untuk ngerjain tugas akhir. Nggak cuma jadi, tapi dijelasin juga alurnya.",
  },
  {
    start: "★★★",
    name: "Business Owner",
    role: "Website Development",
    review:
      "Website selesai tepat waktu dan sesuai kebutuhan. Komunikasinya jelas dari awal sampai akhir.",
  },
  {
    start: "★★★★★",
    name: "Mahasiswa Sistem Informasi",
    role: "Coding Assignment",
    review:
      "Coding-nya rapi dan gampang dipelajari. Cocok buat yang masih belajar.",
  },
];

export default function TestimonialSection() {
  const loopTestimonials = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="relative py-24 px-6 bg-white overflow-hidden">

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/50 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-secondary/20 rounded-full blur-3xl" />
      </div>
      {/* Heading */}
      <div className="max-w-5xl mx-auto text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          What Our Clients Say
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Honest feedback from students and clients who have used our services
          for academic assistance and digital projects.
        </p>
      </div>

      {/* INFINITE TESTIMONIAL STRIP */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-6"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            repeat: Infinity,
            duration: 50,
            ease: "linear",
          }}
        >
          {loopTestimonials.map((item, i) => (
            <div
              key={i}
              className="min-w-[300px] bg-slate-50 rounded-2xl p-6 shadow-md hover:shadow-xl transition"
            >
              {/* Stars */}
              <div className="flex mb-3 text-yellow-400">
                "{item.start || "★★★★☆"}"
              </div>

              {/* Review */}
              <p className="text-sm text-gray-600 italic mb-4">
                “{item.review}”
              </p>

              {/* Author */}
              <div className="text-sm font-semibold">
                {item.name}
              </div>
              <div className="text-xs text-gray-500">
                {item.role}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Trust Note */}
      <p className="text-center text-sm text-gray-500 mt-12">
        Reviews are based on real experiences from Indonesian students and clients.
      </p>
    </section>
  );
}
