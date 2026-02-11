import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* BRAND */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">
            EduTech Studio
          </h3>
          <p className="text-sm leading-relaxed text-slate-400">
            A digital and academic solution studio helping students and
            professionals with websites, applications, and academic assistance
            through a clear and structured process.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-white font-semibold mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#services" className="hover:text-white transition">
                Services
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-white transition">
                Projects
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-white transition">
                About
              </a>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-white transition">
                Reviews
              </a>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-white font-semibold mb-4">
            Contact
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <span className="text-slate-400">Email:</span>{" "}
              <a
                href="mailto:studioedutech@gmail.com"
                className="hover:text-white transition"
              >
                studioedutech@gmail.com
              </a>
            </li>
            <li>
              <span className="text-slate-400">WhatsApp:</span>{" "}
              <a
                href="https://wa.me/6285176700253"
                target="_blank"
                className="hover:text-white transition"
              >
                +62 851-7670-0253
              </a>
            </li>
          </ul>

          <Link
            href="/order"
            className="inline-block mt-6 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:opacity-90 transition"
          >
            Start a Project
          </Link>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} EduTech Studio. All rights reserved.
      </div>
    </footer>
  );
}
